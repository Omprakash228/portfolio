---
title: Could my URL shortener run on two functions?
description: I built a tiny database in Go with just a set and a get, timed it with a million links, and ended up writing an index.
tag: Systems
date: 2026-12-31
draft: false
---

Whenever I read about databases, I ran into the same words: B-tree, index, query optimizer. They made databases seem very complex. They are, but it also meant I never tried to understand what was going on inside one.

Then I started reading Designing Data-Intensive Applications, and it introduces a database that is just two functions. `db_set` saves a key and a value. `db_get` gives you the value back. That's the whole thing.

I didn't know you could call that a database. It also looked familiar. I built a URL shortener called [Shortly](https://short-ly-delta.vercel.app/), and most of what it does is save a short code with a URL, then look up the URL by its code. That's a set and a get.

So I wanted to see how far two functions could go.

## The two functions

The book's version is written in Bash. I wrote mine in Go.

```go
func dbSet(key, value string) error {
	f, err := os.OpenFile(file, os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0644)
	if err != nil {
		return err
	}
	defer f.Close()

	_, err = fmt.Fprintf(f, "%s,%s\n", key, value)
	return err
}

func dbGet(key string) (string, error) {
	f, err := os.Open(file)
	if err != nil {
		return "", err
	}
	defer f.Close()

	prefix := []byte(key + ",")
	var latest []byte
	scanner := bufio.NewScanner(f)
	for scanner.Scan() {
		if value, ok := bytes.CutPrefix(scanner.Bytes(), prefix); ok {
			latest = append(latest[:0], value...)
		}
	}
	return string(latest), scanner.Err()
}
```

`dbSet` adds a line to the end of a file. It never changes a line that's already there. If I save `gh` twice, the file has both:

```
gh,https://github.com/old
blog,https://omprakash-l.dev
gh,https://github.com/Omprakash228
```

The last one is the current value, so `dbGet` goes through the file and returns the last match.

## Reading from the top

I filled the file with a million links and timed `dbGet` for a few different keys. One of them, `updated`, is saved ten times, like a link that keeps changing.

| Key | Time |
|---|---|
| Newest link | 148 ms |
| Updated link | 143 ms |
| Middle of the file | 147 ms |
| Oldest link | 144 ms |
| Doesn't exist | 144 ms |

It takes about 145 ms every time. Even the oldest link, which is on the very first line, is slow. `dbGet` can't stop when it finds it, because there could be a newer value further down.

That's a lot of time just to find out where to redirect someone, and it gets worse with every link I add.

## Reading from the bottom

My first thought was, why not read from the bottom? The newest value is always closest to the end, so I can stop at the first match.

| Key | From the top | From the bottom |
|---|---|---|
| Newest link | 148 ms | 0.11 ms |
| Updated link | 143 ms | 11 ms |
| Middle of the file | 147 ms | 39 ms |
| Oldest link | 144 ms | 73 ms |
| Doesn't exist | 144 ms | 75 ms |

This is much better for new links. But the time now depends on where the link is. For an old link, or one that doesn't exist, it still reads the whole file.

(Both versions read the whole file for the oldest link, but the top one is still slower. That's most likely because Go's scanner reads the file in smaller pieces than my bottom version does. So it's not about the direction. Look at how each column changes instead.)

The code for this got longer too, because files are made to be read forwards. It's in [the repo](https://github.com/Omprakash228/two-function-db) if you want to see it.

## Remembering where things are

Both versions have the same problem: they search. What if I already knew where each link was?

So I kept a map in memory, from each key to the position in the file where its newest line starts.

```go
var index = map[string]int64{}
```

`dbSet` now also saves the position of the line it just wrote. `dbGet` looks up the position, jumps straight to it and reads one line.

| Key | Top | Bottom | Map |
|---|---|---|---|
| Newest link | 148 ms | 0.11 ms | 0.07 ms |
| Updated link | 143 ms | 11 ms | 0.06 ms |
| Middle of the file | 147 ms | 39 ms | 0.06 ms |
| Oldest link | 144 ms | 73 ms | 0.06 ms |
| Doesn't exist | 144 ms | 75 ms | too fast to measure |

It doesn't matter where the link is anymore. If the link doesn't exist, it doesn't even open the file.

It isn't free, though. Every write now has to update the map as well.

These are averages over several runs on my PC, with the file already in memory. Reading from disk would be slower.

## What would break next

I stopped here, but this is still far from a real database. The book goes through these problems one at a time, and each fix is simpler than I expected.

**A restart wipes the map.** It only lives in memory, so I have to read the whole file to build it again. With a million links, that took 1.1 seconds. The fix is to save a snapshot of the map to disk, so it can be loaded instead of rebuilt.

**The file keeps growing.** Every time a link changes, the old line stays. The fix is to start a new file once the current one reaches a certain size, then merge the old ones in the background and keep only the newest value for each key. Each file gets its own map, and a lookup checks the newest file first. It's the same idea as reading from the bottom.

**I can't delete anything.** The file only allows adding lines. So a delete is also a new line, a special one called a tombstone that says this key is gone. The old values are dropped during the next merge.

Some problems don't go away with these fixes. Every key has to fit in memory, and there's no quick way to ask for something like all the codes that start with "a".

## So, could it?

For the basic part, yes. Saving a link is one new line in a file, and finding it again takes about 0.06 ms, even with a million links. It would need the fixes above before I'd trust it with real links, but the idea works.

I wasn't trying to replace anything in Shortly. I was reading about these two functions, they reminded me of something I had already built, and I wanted to try it. It made the idea much easier to understand than just reading about it.

What I liked most is what the map turned out to be. It's extra data I keep on the side so that I don't have to search the whole file. That's an index, one of the words that made databases feel so complex to me. A B-tree is another kind of index. It works differently, but it's there for the same reason.

Databases are still complex. But now I can see that a lot of it comes from fixing one small problem, and then the next one.