---
title: "Loops: closing time"
slug: javascript-loops
course: javascript-with-tunde
language: javascript
order: 6
level: beginner
summary: "Learn JavaScript for...of loops as Tunde totals the day's money from his job cards."
readingMinutes: 4
updated: 2026-12-10
---

# Loops: closing time

## The situation

It is 7pm. Tunde has a pile of job cards and wants to know what he earned. Only fixed phones count.

## Scene 1: One card at a time

A `for...of` loop repeats its steps once for every item in an array.

```js
const jobs = [
  { owner: "Ada", price: 8500, fixed: true },
  { owner: "Bola", price: 4000, fixed: false },
  { owner: "Chidi", price: 6000, fixed: true }
];
let total = 0;
for (const job of jobs) {
  if (job.fixed) {
    total = total + job.price;
  }
}
console.log(total);
```

Output:

```
14500
```

**Tunde:** "Why is `total` made with `let`?"

**Kemi:** "Because it grows. It starts at 0 and adds each fixed job."

> **Tip:** Create the total before the loop, or it resets every round.

## Try it yourself

Print the owner of every phone that is still not fixed. `!` means **not**.

<details>
<summary>Show a solution</summary>

```js
const jobs = [{ owner: "Ada", fixed: true }, { owner: "Bola", fixed: false }];
for (const job of jobs) {
  if (!job.fixed) {
    console.log(job.owner); // Bola
  }
}
```

</details>

## Kemi's recap notes

A loop does the same steps for each item. With arrays, objects and `if`, you have a small repair tracker.

## References

- [MDN: for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
