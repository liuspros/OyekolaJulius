---
title: "If and else: do you have the part?"
slug: javascript-if-else
course: javascript-with-tunde
language: javascript
order: 3
level: beginner
summary: "Learn JavaScript if, else if and else as Tunde decides what to tell each customer."
readingMinutes: 5
nextLesson: javascript-arrays
updated: 2026-12-10
---

# If and else: do you have the part?

## The situation

A customer asks, "Can you fix it today?" The honest answer depends on two things: is the screen in stock, and has a deposit been paid?

Yesterday Tunde said "yes" to everyone. By evening Mr Okon was standing at the stall, waiting for a screen that was still in a shop across the market.

"Before you promise," says Kemi, "ask the same questions, in the same order, every time."

## Scene 1: Choosing a reply

`if` runs its steps only when a condition is true. `else if` checks another one, and `else` catches the rest. `&&` means **and**.

```js
function reply(inStock, paid) {
  if (inStock && paid) {
    return "Come back by 4pm";
  } else if (inStock) {
    return "Please pay a deposit";
  } else {
    return "I must order the screen";
  }
}
console.log(reply(true, true));
console.log(reply(true, false));
console.log(reply(false, true));
```

Output:

```
Come back by 4pm
Please pay a deposit
I must order the screen
```

### Why this output?

The three lines are three customers. The first has a screen in stock and has paid, so both sides of `&&` are true. The second has a screen in stock but no deposit, so the first test fails and `else if` catches it. The third has no screen: both tests fail, even with money paid, so `else` answers.

**Tunde:** "It stops at the first one that fits?"

**Kemi:** "Yes, so put the most specific question first."

> **Tip:** Use `===` to compare. A single `=` stores a value.

## Try it yourself

Write `discount(phones)` that returns 1500 for three or more phones, and 0 otherwise.

<details>
<summary>Show a solution</summary>

```js
function discount(phones) {
  if (phones >= 3) {
    return 1500;
  }
  return 0;
}
console.log(discount(3)); // 1500
```

</details>

## Kemi's recap notes

`if` asks a yes or no question. Only one branch of the chain runs.

## References

- [MDN: if...else](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else)
- [MDN: Logical AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)
