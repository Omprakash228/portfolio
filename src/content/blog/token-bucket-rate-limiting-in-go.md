---
title: Rate limiting a URL shortener with a token bucket in Go
description: How Shortly keeps one client from flooding it, and why the bucket has to move to Redis once you scale out.
tag: Go
date: 2026-12-14
draft: true
---

<!--
  This is a sample post to show the layout. It stays hidden on the live site
  while `draft: true`. Rewrite it in your own words, or delete this file.
-->

I built [Shortly](https://short-ly-delta.vercel.app/) to learn Go. One of the first things it needed was a way to stop a single client from flooding it with requests. This post walks through the token bucket I used and where it falls short.

## How a token bucket works

Picture a bucket that holds a fixed number of tokens and refills at a steady rate. Every request takes one token. When the bucket is empty, the request is rejected. Short bursts get through, but the average rate stays capped.

## The code

```go
type Bucket struct {
    mu       sync.Mutex
    tokens   float64
    capacity float64
    rate     float64 // tokens per second
    last     time.Time
}

func (b *Bucket) Allow() bool {
    b.mu.Lock()
    defer b.mu.Unlock()

    now := time.Now()
    elapsed := now.Sub(b.last).Seconds()
    b.tokens = math.Min(b.capacity, b.tokens+elapsed*b.rate)
    b.last = now

    if b.tokens < 1 {
        return false
    }
    b.tokens--
    return true
}
```

Refilling lazily on each call means there is no background goroutine ticking away. The bucket only does work when someone asks it a question.

## What I'd change next

Each bucket lives in memory, which only works for a single instance. Once there are several, the state has to move somewhere shared, like Redis, so every instance sees the same count.
