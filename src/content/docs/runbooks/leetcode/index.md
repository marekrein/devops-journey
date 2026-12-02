---
title: LeetCode runbooks
description: LeetCode problems solved by pattern, in modern Java, with the reasoning, a runnable check against brute force, and the sources behind each claim.
draft: false
sidebar: { order: 0, label: Overview }
---
I don't treat LeetCode as a numbers game. Each runbook takes one problem, names the pattern behind it, explains why the solution is correct, and gives you a small program that checks it against brute force on your own JDK. The goal is to recognise the pattern the next time it shows up under a different story.

## How each runbook is laid out

- **The challenge**, restated briefly, with a link to the original on LeetCode.
- **The explanation**: the key insight, why it is correct, the cost, and the wrong turns that look tempting.
- **An interactive diagram** of the solution and its pitfalls.
- **The runbook**: the files to create and the command to run, with my own output. The check runs the problem's examples, edge cases, a few thousand random inputs against a brute-force solver, and a maximum-size input.
- **Sources and further reading**, every link opened and checked.

A local check is not LeetCode's judge. The hidden tests have not been run unless a runbook says so.

## What you need

JDK 25 on your `PATH` and a terminal. Every runbook launches with `java Check.java`: the source launcher compiles the other `.java` files in the folder on its own ([JEP 458](https://openjdk.org/jeps/458)), and `Check.java` uses an instance `main` method ([JEP 512](https://openjdk.org/jeps/512)).

## Problems

| Runbook | Pattern | Difficulty |
|---|---|---|
| [1202 — Smallest String With Swaps](/runbooks/leetcode/lc1202-smallest-string-with-swaps/) | Union-find, connected components | Medium |
