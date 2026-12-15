---
title: Why p99 latency matters more than the average
description: Notes from DDIA chapter 1 on describing performances, and why averages hide your slowest users
tag: Systems
date: 2026-12-16
---
# Why p99 latency matters more than the average
"Our average response time is 200ms. So why are people saying the app feels slow?"

I've heard some version of this question more than once, and chapter 1 of *Designing Data-Intensive Applications* has an answer: **The average is the wrong number to look at**.

## Response time is a distribution
If you send the same request a thousand times, you get a thousand different response times. Most are fast. A few are slow because of several reasons like a lost network packet, a cold cache, or a busy disk. So the response time is not one value. It's a spread of values, and the question is which part of the distribution you care about.

The average (mean) blends everything together. So one 10-second request can hide behind hundreds of fast ones. It also doesn't tell how many users actually had a bad experience.

![Percentile curves for two simulated services with the same 100ms average. The steady one stays near 100ms all the way to p99 (135ms). The spiky one sits around 51ms at p50 but jumps to 1,230ms at p99.](./same-mean-different-tail.png)

## Percentiles answer a better question: "how slow is it for X% of requests?"

| Metric       | Meaning                                |
| ------------ | -------------------------------------- |
| p50 (median) | Half of requests are faster than this  |
| p95          | 1 in 20 requests is slower than this   |
| p99          | 1 in 100 requests is slower than this  |
| p999         | 1 in 1000 requests is slower than this |

The median tells you what a typical user sees. The high percentiles, often called tail latency, tell you about the unlucky ones.

## Why the tail matters more than it looks
**The slowest requests often belong to your best customers**. The author's example is Amazon, which set targets at p99.9. The customers with the slowest requests are often the ones with the most data on their account, because they've bought the most.

**Tails add up when one page makes many calls.** If loading a page calls five backend services in parallel, the page is only as fast as the slowest call. Even if each service is slow just 1% of the time, the chance that at least one call is slow is much higher than 1%. This is called tail latency amplification, and it's why a backend that looks fine in isolation can still produce a slow page.

**Measure from the client side**. A server can report fast times while requests sit in a queue before it even starts working on them (head-of-line blocking). What the user waits for is what counts.
## The trade-off
If the tail matters so much, why not fix all of it? Because each step further into the tail costs more and gives back less.

| Target  | What it covers                | Cost to improve                                        |
| ------- | ----------------------------- | ------------------------------------------------------ |
| p50     | The typical request           | Usually cheap: fix the obvious slow query or endpoint   |
| p99     | Your heavy users and edge cases | Moderate: needs real measurement and targeted fixes   |
| p99.99  | The rarest, randomest delays  | Expensive: often caused by things outside your control |

Amazon drew the line at p99.9. Going to p99.99 was judged too expensive for what it gave back. The right line depends on who is in your tail and what it costs them to wait.

There's also a cost in measuring. You can't take the p99 from each server, or each minute, and average them. The result is meaningless. You have to keep the full distribution (a histogram) and merge those instead. That's why monitoring tools store histograms and not just a single number per interval.

## In the wild
At Medpace, I worked on an essential regulatory documents dashboard. It was paginated and loaded 10 rows at a time. For that default view, and for smaller studies in general, it loaded in 1 to 2 seconds. Nobody had a problem with it.

The problem was "show all." For a large study, that meant about 4,000 rows, and it took around 50 seconds. I measured it in the browser dev tools against UAT, which had production-sized data. I loaded it 10 to 15 times and averaged the results.

There were two causes:

- **An N+1 query.** Each document triggered its own lookups. I fixed it with `Include` in some places and by batching the rest of the lookups into a single query.
- **No trackBy on the Angular `ngFor`.** When the row count changed, say from 10 to 20, Angular re-rendered every row instead of only adding the new ones.

After both fixes, the same scenario loaded in about 3 seconds. I fixed both at the same time and didn't measure them separately, so I can't give you an exact split. Most of the gain was probably the N+1 fix, since trackBy only helps when a list re-renders, not when 4,000 rows are drawn for the first time.

Looking back with DDIA in mind, this was a tail problem. The common case was fast, and the slow case was hidden behind fast defaults. If we had averaged load times across all users, the number would have looked fine. And I only knew about the 50 seconds because I went and measured that one scenario by hand.

If I did it again, I'd track p95 and p99 load times from real users, split by study size. A slow "show all" on large studies would show up there on its own, without anyone having to open dev tools.

## How I'd explain it in an interview
- Response time is a distribution, not one number. I use the median for the typical case and p95/p99 for the tail.
- The tail matters because heavy users tend to land in it, and because fan-out amplifies it: five calls that are each slow 1% of the time make about 5% of pages slow.
- Measure from the client, because queueing and head-of-line blocking don't show up in server timings.
- Pick a percentile target based on cost, and aggregate histograms, never averaged percentiles.

## Takeaway
The average tells you how the system is doing on paper. The median and p99 tell you how your users are actually doing.
