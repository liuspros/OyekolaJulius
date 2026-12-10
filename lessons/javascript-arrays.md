---
title: "Arrays: the repair queue"
slug: javascript-arrays
course: javascript-with-tunde
language: javascript
order: 4
level: beginner
summary: "Learn JavaScript arrays by turning Tunde's waiting phones into a queue."
readingMinutes: 5
nextLesson: javascript-objects
updated: 2026-12-10
---

# Arrays: the repair queue

## The situation

Three phones are waiting. Tunde has a variable for each, and a fourth customer is walking in.

"I was here first!" says the man with the Tecno. The woman with the Infinix disagrees. Tunde has written their phones on scraps of paper, and the fan has just blown them off the counter.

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

### Why this output?

The queue was written in the order people arrived: Tecno, Infinix, iPhone. Counting starts at 0, so `queue[0]` is the first one, `Tecno`. `length` counts the items, so it prints `3`, even though the last position is number 2.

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

### Why this output?

1. The queue starts as `Tecno, Infinix`.
2. `push` puts Samsung at the back: `Tecno, Infinix, Samsung`.
3. `shift` takes Tecno from the front and saves it in `next`, so the first line printed is `Tecno`.
4. Tecno has left the queue, so `join` prints the two still waiting: `Infinix, Samsung`.

Samsung came last, so it stands last. Nobody jumps the line.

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
