---
title: How I rebuilt my portfolio with AI agents
description: I rebuilt my Nuxt portfolio working with AI agents. Here is the method I followed, what really improved in SEO and accessibility, and what did not go well.
slug: how-i-rebuilt-my-portfolio-with-ai-agents
date: 2026-12-18
tags: AI, Nuxt, SEO, Accessibility
---

My portfolio had been sitting there for a while. It worked, but every time I opened it I saw things I would not let through in a code review: the English version existed and you could not reach it, the page of each company was not linked with real links, and adding a new job meant touching five files. So I decided to rebuild it, and I wanted to do it working with AI agents from start to finish, to see how far they could go with some order around them.

## The problem was not the AI, it was the context

The first thing I learned is that an agent without context improvises. Ask it to «improve the SEO» and it changes four things, tells you everything is perfect, and the next day it remembers nothing of what you decided together.

What I did was give the project a memory. The repository has a folder I call the brain, and it holds everything you cannot work out by reading the code: who the site is for, the audit of the starting point, the plan, and the decisions with their reasons. Every session ends with a journal entry that says what was done and what comes next, and the following one starts by reading a summary of about forty lines. No rebuilding the state from scratch each time.

## Measure first, decide later

Before touching a single line I measured how the site was doing. On mobile, Lighthouse gave the home page 90 in performance and 95 in accessibility, with a CLS of 0.153 and two accessibility failures that axe picked up. Not a disaster, but far from what I would ask of a team.

With that on the table we got a ten-step plan, each step with its acceptance criteria and the command that checks it. The important decisions were written down as ADRs: the stack, the code structure, SEO, accessibility, design tokens and testing. The priorities too, in this order: SEO, accessibility, clean code and performance. When two things clash, the one higher up wins, so neither the agent nor I have to argue about it every time.

## Let a machine check it

The rule that has helped me most is this one: whatever a machine does not check ends up broken. That is why every new page goes through a test that reads the generated HTML and checks that it has a single `h1`, a unique title and description within length, its canonical, its `hreflang` pair and its structured data. On top of that, axe goes through every route in the three themes, and there is a performance budget that fails if the site goes over it.

This changes how you work with an agent. I no longer ask it to be careful with SEO, I ask it to make the tests pass, which is something it can verify on its own before telling me it is done.

## What improved and what did not

When the ten steps were closed, the ten pages measured scored 100 in all four Lighthouse categories on mobile, CLS was 0 and axe found no violations. The site went from needing a Node server to being static, with 301 redirects from the old URLs, a content security policy and tests running on every change.

Not everything got better. JavaScript grew by 5% because of full language support and structured data, and the attempt to trim it caused hydration errors, so I dropped it. Some things are still not measured, such as how the site behaves with a screen reader. I would rather write that down than pretend it is not there.

## What I take away

Working with agents still makes me think, just at a different moment. I now spend more time deciding what I want, in what order and how it gets checked, and less time typing. And of course the decisions are still mine: the agent proposes, but whatever it writes starts as a draft until I validate it.

The repository is public, brain included, in case you want to see how it is put together: [Portfolio-Nuxt3 on GitHub](https://github.com/Andresws12/Portfolio-Nuxt3).
