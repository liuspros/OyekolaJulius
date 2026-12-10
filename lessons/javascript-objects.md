---
title: "Objects: the job card"
slug: javascript-objects
course: javascript-with-tunde
language: javascript
order: 5
level: beginner
summary: "Learn JavaScript objects by giving every phone in Tunde's stall its own job card."
readingMinutes: 5
nextLesson: javascript-loops
updated: 2026-12-10
---

# Objects: the job card

## The situation

The queue says "Tecno", but whose is it? What is wrong with it? Tunde needs more than a name.

Ada returns and asks for her phone. There are two black Tecnos on the shelf. Tunde holds up one, then the other, and Ada folds her arms. Kemi slides a small card across the counter.

## Scene 1: A card with labels

An **object** keeps related facts together. Each fact has a name, called a **property**.

```js
const job = {
  owner: "Ada",
  fault: "screen",
  price: 8500,
  fixed: false
};
console.log(job.owner);
console.log(job.price);
```

Output:

```
Ada
8500
```

### Why this output?

`job.owner` means "on this card, read the line labelled owner", which says `Ada`. `job.price` reads the price line, `8500`. The other lines are still there; we did not ask for them.

## Scene 2: Updating the card

```js
const job = { owner: "Ada", fixed: false };
job.fixed = true;
console.log(job.owner + " fixed: " + job.fixed);
```

Output:

```
Ada fixed: true
```

### Why this output?

The card began with `fixed: false`. When Ada's screen was done, `job.fixed = true` crossed that out and wrote the new fact. The print happens after the change, so it joins the owner, the words and the new value into `Ada fixed: true`.

**Tunde:** "So the dot means 'look on this card for'?"

**Kemi:** "That is a good way to read it."

> **Tip:** Use an array for a list of things, and an object for facts about one thing.

## Try it yourself

Make a card for Bola's battery repair costing ₦4,000, then print the owner and price together.

<details>
<summary>Show a solution</summary>

```js
const job = { owner: "Bola", fault: "battery", price: 4000 };
console.log(job.owner + ": " + job.price); // Bola: 4000
```

</details>

## Kemi's recap notes

Objects name each fact. Read or change one with a dot.

## References

- [MDN: Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)
