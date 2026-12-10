---
title: "Variables: the labelled drawers in Tunde's stall"
slug: javascript-variables
course: javascript-with-tunde
language: javascript
order: 1
level: beginner
summary: "Learn JavaScript variables by helping Tunde stop forgetting prices at his phone-repair stall: let, const, numbers, text and true/false."
tags: [javascript, variables, let, const, beginner]
readingMinutes: 6
prerequisites: []
nextLesson: javascript-functions
story: "Tunde's phone-repair stall"
updated: 2026-11-25
---

# Variables: the labelled drawers in Tunde's stall

## The situation

Tunde has just rented a small stall in Computer Village, Ikeja, to repair phones. On day one he keeps everything in his head: a screen replacement costs ₦8,500, three phones are waiting, and the stall is called "Tunde Fix".

By lunchtime he can't remember whether he quoted his second customer ₦8,500 or ₦9,500. His cousin Kemi, a web developer, finds him muttering numbers behind the counter.

"Your head is a bad drawer," Kemi says. "Let's give every fact its own labelled drawer, but in code."

## What Tunde needs to learn

- How to give a piece of information a name so the computer remembers it
- The difference between a drawer you can change and a drawer with a padlock
- The three kinds of things he'll store most: text, numbers and true/false

## Scene 1: A drawer with a label

Kemi opens a blank file on Tunde's laptop and types three lines. Each line puts one fact into its own drawer.

**Tunde:** "So `shopName` is the label on the drawer?"

**Kemi:** "Yes. The label is the name, and the thing inside is the value. Programmers call a labelled drawer a **variable**. The `=` sign means 'put this in the drawer'."

```js
const shopName = "Tunde Fix";
let screenPrice = 8500;
let phonesWaiting = 3;

console.log(shopName);
console.log(screenPrice);
console.log(phonesWaiting);
```

**Output:**

```text
Tunde Fix
8500
3
```

### Why this output?

Each `console.log` asks the computer to open one drawer and show what is inside. They run from top to bottom, so we see the stall's name, then the price, then the number of phones. The labels are not printed, only the contents.

**What the program remembers now**

| Drawer (variable) | Holds | Kind of thing |
| --- | --- | --- |
| shopName | "Tunde Fix" | text |
| screenPrice | 8500 | number |
| phonesWaiting | 3 | number |

> **Tip:** `=` puts a value into a drawer. It does not ask a question.

## Scene 2: The supplier raises the price

On Friday, Tunde's supplier raises the cost of screens. Tunde decides to charge ₦9,500. He also wants to rename the stall "Tunde Fix Ltd" because it sounds serious.

**Tunde:** "Why did you write `let` for the price but `const` for the name?"

**Kemi:** "`let` is a drawer you can reopen and change. `const` is a drawer with a padlock. I locked the name because it shouldn't change by accident. Try changing both."

Changing the price works:

```js
let screenPrice = 8500;
screenPrice = 9500;
console.log(screenPrice);
```

**Output:**

```text
9500
```

### Why this output?

The drawer first held 8500. The second line replaced it with 9500. A drawer holds one value at a time, so the old price is gone when we print.

Changing the padlocked name does not:

```js
const shopName = "Tunde Fix";
shopName = "Tunde Fix Ltd";
```

**Output:**

```text
TypeError: Assignment to constant variable.
```

### Why this output?

`shopName` was made with `const`, the padlocked drawer. The second line tries to put something new inside, so JavaScript stops and reports an error. The old name stays.

**Tunde:** "So the padlock stopped me."

**Kemi:** "Exactly. The error is the program telling you that you tried to change something you promised not to."

**What the program remembers now**

| Drawer (variable) | Holds | Kind of thing |
| --- | --- | --- |
| shopName | "Tunde Fix" (padlocked) | text |
| screenPrice | 9500 | number |
| phonesWaiting | 3 | number |

> **Tip:** Start with `const`. Switch to `let` only when you know the value will change.

## Scene 3: A customer brings two phones

A customer arrives with two cracked phones. Tunde needs the total bill, and he doesn't want to do sums in his head again.

**Tunde:** "Can I use the drawers in a calculation?"

**Kemi:** "That's the whole point. Use the label and the computer fetches whatever is inside."

```js
let screenPrice = 9500;
const phonesToFix = 2;
const total = screenPrice * phonesToFix;
console.log("Total bill: ₦" + total);
```

**Output:**

```text
Total bill: ₦19000
```

### Why this output?

The computer reads the two drawers, 9500 and 2, and multiplies them to get `19000`. The `+` then joins that number to the words "Total bill: ₦".

**What the program remembers now**

| Drawer (variable) | Holds | Kind of thing |
| --- | --- | --- |
| screenPrice | 9500 | number |
| phonesToFix | 2 (padlocked) | number |
| total | 19000 (padlocked) | number |

> **Tip:** Use the label, not the number, in your sums. When the price changes, every sum updates by itself.

## Scene 4: What kind of thing is in the drawer?

Tunde wants one more drawer to track whether a phone is fixed yet. Kemi explains that every value is a certain kind of thing, and JavaScript can tell you which.

**Tunde:** "Is a yes-or-no tick the same kind of thing as a price?"

**Kemi:** "No. A price is a **number**. A name is **text**, and text always goes inside quotes. A yes-or-no answer is a **boolean**: it can only be `true` or `false`."

```js
const shopName = "Tunde Fix";
let screenPrice = 9500;
let isFixed = false;

isFixed = true;

console.log(typeof shopName, typeof screenPrice, typeof isFixed);
console.log(isFixed);
```

**Output:**

```text
string number boolean
true
```

### Why this output?

`typeof` reports the kind of thing in each drawer: the name is a `string` (text), the price a `number`, and `isFixed` a `boolean` (true or false). The second line prints `true` because we changed it from `false` after the repair.

**What the program remembers now**

| Drawer (variable) | Holds | Kind of thing |
| --- | --- | --- |
| shopName | "Tunde Fix" (padlocked) | text (JavaScript calls it `string`) |
| screenPrice | 9500 | number |
| isFixed | true | boolean |

> **Tip:** Text goes in quotes, numbers don't, and `true` or `false` are their own kind of value.

## Common mix-ups

**Tunde thought:** "If I put quotes around 8500, it's still the number 8500."

Not quite. Quotes turn it into text, and `+` between text and a number glues them together instead of adding.

```js
console.log("8500" + 1);
console.log(8500 + 1);
```

**Output:**

```text
85001
8501
```

### Why this output?

`"8500"` has quotes, so it is text. `+` glues the 1 onto the end, giving `85001`. Without quotes, 8500 is a number, so `+` adds and gives `8501`. This is how a bill can silently go very wrong.

**Kemi:** "The first one is the text '8500' with a '1' stuck on the end. If you want to do sums, leave the quotes off."

## Try it yourself

**1. Predict first.** Two more phones arrive. What do you think this prints? Write your guess before you run it, in a new file.

```js
let phonesWaiting = 3;
phonesWaiting = phonesWaiting + 2;
console.log(phonesWaiting);
```

<details>
<summary>Show the answer</summary>

It prints `5`. The computer works out the right side first (3 + 2), then empties the drawer and puts the new value in.

**Output:**

```text
5
```

</details>

**2. Extend the story.** Tunde starts selling a screen guard for ₦1,500. Create two `const` drawers, `screenPrice` and `screenGuardPrice`, and print "Total bill: ₦" followed by the cost of one screen plus one guard.

<details>
<summary>Show a solution</summary>

```js
const screenPrice = 9500;
const screenGuardPrice = 1500;
const total = screenPrice + screenGuardPrice;
console.log("Total bill: ₦" + total);
```

**Output:**

```text
Total bill: ₦11000
```

### Why this output?

The screen is 9500 and the guard is 1500. Added as numbers they make `11000`, which is then joined to the words.

</details>

## Kemi's recap notes

- If a value will change later, use `let`. If it should never change, use `const`.
- If you name a drawer, name it after what it holds: `screenPrice`, not `x`.
- If you see `=`, read it as "put this in the drawer", not "is equal to".
- If a value is text, put it in quotes. If it's a number, don't.
- If you assign a new value to a drawer, the old value is gone.

## Where to go next

Tunde now remembers every price, but he types the same bill calculation again for every customer. Next lesson, Kemi shows him how to hire his first "worker" in code: a function that does one job whenever he calls its name.

## What we left out on purpose

- `var`, the older way of making drawers. You'll meet it in old code, and we'll cover it when it matters.
- How to show money with commas (₦19,000 instead of ₦19000). That comes after functions.
- Whether `const` fully freezes a list or an object. It doesn't, and we'll see why when we reach lists.

## References

- [MDN: `let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [MDN: `const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
- [MDN: `typeof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
