---
title: "Loops: closing time"
slug: javascript-loops
course: javascript-with-tunde
language: javascript
order: 6
level: beginner
summary: "Learn JavaScript for...of loops as Tunde totals the day's money from his job cards."
readingMinutes: 5
updated: 2026-12-10
---

# Loops: closing time

## The situation

It is 7pm. Tunde has a pile of job cards and wants to know what he earned. Only fixed phones count.

The generator is off and Computer Village is emptying. Tunde spreads the day's cards on the counter and starts adding on his fingers. He gets one answer, then a different one. Kemi opens the laptop again.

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

### Why this output?

Follow the cards. `total` starts at 0. Ada's phone is fixed, so it becomes 8500. Bola's is not fixed, so the `if` skips it and the total stays 8500. Chidi's is fixed, so 8500 + 6000 gives `14500`. It prints once because `console.log` sits after the loop, not inside it.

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
