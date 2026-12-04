---
title: Building apps that feel fast on budget Android phones
description: Most of your users are not on flagship phones. Here is how we test and tune apps for the devices people actually carry.
date: 2026-10-01
author: "[[Author name]]"
tags: [Mobile, Performance]
draft: true
---

Most people do not carry the latest flagship phone. If an app is only ever tested on a developer's fast device, the first time it meets a real user's phone can be the first time anyone notices it is slow.

## Test on the slowest phone you support

We keep budget Android devices on the desk and treat them as the reference. If a screen feels smooth there, it will feel smooth everywhere.

## Measure release builds, not debug builds

Debug builds include tools that make development easier but can make an app several times slower. Performance decisions should be based on release builds running on real hardware.

## Do less at start-up

Anything an app does before its first screen appears adds to the wait. We move set-up work, such as loading time-zone data or connecting to system services, to after the first frame, and start expensive services only when a feature is actually used.

## Warm up what you know is coming

If a user is likely to open a web page next, the app can start the browser and fetch the page in the background. The tap then feels instant.

*This is a draft post. [[Review, expand and add real measurements before publishing.]]*
