---
title: Java runbooks
description: Hands-on runbooks on how the JVM, the Java language and Spring really work, each one run end to end on JDK 25.
draft: false
sidebar: { order: 0, label: Overview }
---
The Java track is the other half of what I do every day: the runtime under the services the AWS and Homelab tracks deploy. Each runbook takes one question an experienced Java developer should be able to answer step by step, shows what actually happens, and gives you a small program to prove it on your own machine.

## How these differ from the platform runbooks

- **Nothing to clean up and nothing to pay.** You need a JDK and a terminal; some later runbooks use Docker for PostgreSQL.
- **Every step is backed by the spec.** Each runbook links the JLS, JVMS, JDK documentation or JEP it relies on in **Sources**.
- **Interactive diagrams.** Click a participant to follow its messages, or open the diagram full screen. On a phone you get a still image.

## What's covered

| Runbook | Question |
|---|---|
| [J01 — From `java -cp` to `main`](/runbooks/java/j01-class-path-and-class-loading/) | What does `java -cp 'app.jar:lib/*' com.acme.Main` do, step by step, and what is in a class file? |

## Diagrams

Thirty interactive flow diagrams of how the machinery works, each with a short explanation and its sources:

| Page | What's in it |
|---|---|
| [JVM runtime](/runbooks/java/diagrams-jvm/) | Memory areas, class initialisation, allocation, G1 and ZGC cycles, tiered JIT |
| [Concurrency](/runbooks/java/diagrams-concurrency/) | Thread states, virtual threads, happens-before, ThreadPoolExecutor, work stealing, AQS |
| [Language and collections](/runbooks/java/diagrams-language/) | HashMap, ConcurrentHashMap, streams, try-with-resources, lambdas, dynamic proxies |
| [Spring](/runbooks/java/diagrams-spring/) | Bean lifecycle, Boot startup, MVC request, Security filter chain, `@Transactional`, Spring Data |
| [Persistence](/runbooks/java/diagrams-persistence/) | Entity states, flush and dirty checking, lazy loading, optimistic locking, PostgreSQL MVCC, HikariCP |

More follow as I finish them: the object model, generics, collections, streams, concurrency and virtual threads, garbage collection, the JIT, then Spring and Hibernate internals.
