---
title: "Arrays: the repair queue"
slug: javascript-arrays
course: javascript-with-tunde
language: javascript
order: 4
level: beginner
summary: "Learn JavaScript arrays by turning Tunde's waiting phones into a queue."
readingMinutes: 4
nextLesson: javascript-objects
updated: 2026-12-10
---

# Arrays: the repair queue

## The situation

Three phones are waiting. Tunde has a variable for each, and a fourth customer is walking in.

## Scene 1: One list

An **array** is an ordered list. Counting starts at 0.

```js
const queue = ["Tecno", "Infinix", "iPhone"];
console.log(queue[0]);
console.log(queue.length);
```

Output:

```
Tecno
3
```

## Scene 2: People come and go

`push` adds to the end. `shift` removes from the front and hands that item back.

```js
const queue = ["Tecno", "Infinix"];
queue.push("Samsung");
const next = queue.shift();
console.log(next);
console.log(queue.join(", "));
```

Output:

```
Tecno
Infinix, Samsung
```

**Tunde:** "The list is `const`, but it changed!"

**Kemi:** "The padlock stops you swapping the whole list. You can still change what is inside."

> **Tip:** The last item is at `queue.length - 1`.

## Try it yourself

Start with two phones, add a Nokia, then print the last item.

<details>
<summary>Show a solution</summary>

```js
const queue = ["Tecno", "Infinix"];
queue.push("Nokia");
console.log(queue[queue.length - 1]); // Nokia
```

</details>

## Kemi's recap notes

Arrays keep things in order. Index 0 is first, `push` adds, `shift` serves the front.

## References

- [MDN: Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
