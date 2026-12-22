---
title: 'Binary Search Notes'
date: '2026-12-20'
description: 'Boundary handling and common mistakes in binary search.'
tags: ['algorithm', 'notes']
---

Binary search looks simple, but boundary conditions are easy to get wrong.

## Basic Template

Use `left <= right` with inclusive bounds:

- initialize `left = 0`, `right = length - 1`;
- compute `mid = left + floor((right - left) / 2)`;
- if `nums[mid] === target`, return `mid`;
- if less, `left = mid + 1`; else `right = mid - 1`.

## Common Mistakes

- mixing up inclusive and half-open intervals;
- off-by-one updates on `left` and `right`;
- overflow when using `(left + right) / 2`.

> Define the interval and loop invariant before writing binary search.

## Variants

1. find first position equal to target;
2. find last position equal to target;
3. find first position greater than or equal to target;
4. search in rotated sorted array.

See also [Astro Blog Setup Notes](/library/notes/blog-system/astro-setup/).
