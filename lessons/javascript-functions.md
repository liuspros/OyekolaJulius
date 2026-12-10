---
title: "Functions: Tunde writes the price rule once"
slug: javascript-functions
course: javascript-with-tunde
language: javascript
order: 2
level: beginner
summary: "Learn JavaScript functions as Tunde stops redoing the same bill by hand."
readingMinutes: 5
nextLesson: javascript-if-else
updated: 2026-12-10
---

# Functions: Tunde writes the price rule once

## The situation

Every customer means the same sum: screen price times number of phones, minus a discount. Tunde keeps redoing it, and by evening one bill is wrong.

"Teach the computer the rule once," says Kemi. "Then just give it the numbers."

It starts at noon. Mrs Bello brings two phones and asks for "something off". Tunde scribbles on the back of a receipt, crosses it out and scribbles again. She watches him, then watches the door.

"Last time you charged my sister less," she says. Kemi looks up from her laptop.

## Scene 1: Saving the steps

A **function** is a named set of steps. The words in the brackets are **parameters**, the blanks to fill in. `return` hands back the answer.

```js
function bill(phones, discount) {
  return phones * 8500 - discount;
}
console.log(bill(1, 0));
console.log(bill(3, 1500));
```

Output:

```
8500
24000
```

### Why this output?

In the first call, `phones` is 1 and `discount` is 0, so the sum is 1 × 8500 − 0, which is `8500`. In the second, the blanks are 3 and 1500: 3 × 8500 is 25500, minus 1500 leaves `24000`. The rule stayed the same. Only the numbers changed.

**Tunde:** "So `bill(3, 1500)` means three phones with ₦1,500 off?"

**Kemi:** "Exactly. That is **calling** the function."

> **Tip:** Writing a function does not run it. It runs when you call it.

## Try it yourself

Write `change(paid, cost)` that returns Tunde's change. Test it with ₦10,000 paid for an ₦8,500 repair.

<details>
<summary>Show a solution</summary>

```js
function change(paid, cost) {
  return paid - cost;
}
console.log(change(10000, 8500)); // 1500
```

</details>

## Kemi's recap notes

Write a rule once, call it many times. Parameters take your values, and `return` gives the result back.

## References

- [MDN: Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [MDN: return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return)
