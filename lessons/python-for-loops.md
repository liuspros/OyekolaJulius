---
title: "For loops: packing a big order at Amaka's bakery"
slug: python-for-loops
course: python-with-amaka
language: python
order: 2
level: beginner
summary: "Learn Python for loops by helping Amaka pack and total a big bakery order without writing the same line again and again."
tags: [python, for-loop, range, lists, beginner]
readingMinutes: 6
prerequisites: [python-lists]
nextLesson: python-functions
story: "Amaka's bakery"
updated: 2026-11-25
---

# For loops: packing a big order at Amaka's bakery

## The situation

Amaka's bakery in Surulere has just won its first big order: a church committee wants bread, buns and meat pies for a Sunday event. Amaka has already put the items on a tray in her program, but she is packing them by writing one `print` line per item.

With three items that's fine. Then the committee phones to say the list is growing to fifty. Her brother Chinedu, a software engineer, watches her copy and paste the same line again and again.

"You don't need fifty lines," Chinedu says. "You need to say 'do this for every item on the tray' once."

## What Amaka needs to learn

- How a `for` loop repeats the same steps for every item in a list
- How a loop can keep a running total as it goes
- How `range` makes a loop run a set number of times

## Scene 1: Do this for every item on the tray

Chinedu types a short program. Amaka's tray is a list of three things.

**Amaka:** "What's `item` doing there? I never made it."

**Chinedu:** "The loop makes it for you. On each round, `item` is a drawer that holds the next thing from the tray. Programmers call this a **for loop**."

```python
tray = ["bread", "buns", "meat pie"]
for item in tray:
    print("Packing", item)
```

**Output:**

```text
Packing bread
Packing buns
Packing meat pie
```

### Why this output?

The loop picks up the tray's items one at a time, in order. First `item` is bread, then buns, then meat pie. The indented line runs once for each, so we get three lines.

**After each round**

| Round | `item` holds | What happened |
| --- | --- | --- |
| 1 | "bread" | printed "Packing bread" |
| 2 | "buns" | printed "Packing buns" |
| 3 | "meat pie" | printed "Packing meat pie" |

> **Tip:** The indented lines under `for` are the steps the loop repeats. Indentation is how Python knows what belongs inside.

## Scene 2: Keeping a running total

The committee wants to know the bill. Amaka has a list of prices: ₦700 for the bread, ₦250 for the buns and ₦400 for the meat pie. She wants the total, but she can't add a list in her head.

**Amaka:** "Can the loop remember something between rounds?"

**Chinedu:** "Yes, if you make a drawer *before* the loop starts. Start `total` at zero, and add one price to it each round."

```python
prices = [700, 250, 400]
total = 0
for price in prices:
    total = total + price
    print("Running total:", total)
print("Order total: ₦" + str(total))
```

**Output:**

```text
Running total: 700
Running total: 950
Running total: 1350
Order total: ₦1350
```

### Why this output?

`total` starts at 0. Adding 700 gives 700, adding 250 gives 950, and adding 400 gives 1350. The indented `print` runs every round. The last line is not indented, so it runs once, after the loop.

**After each round**

| Round | `price` holds | `total` holds | What happened |
| --- | --- | --- | --- |
| start | not made yet | 0 | `total` created before the loop |
| 1 | 700 | 700 | 0 + 700 |
| 2 | 250 | 950 | 700 + 250 |
| 3 | 400 | 1350 | 950 + 400 |

The last line sits outside the loop because it isn't indented, so it runs once, after the loop ends.

> **Tip:** Make the total drawer before the loop and update it inside. If you make it inside, it resets to zero every round.

## Scene 3: Do it exactly this many times

Amaka wants to label the trays she bakes, numbered 1, 2 and 3. There's no list this time, just a count.

**Amaka:** "Do I have to build a list of numbers first?"

**Chinedu:** "No. `range` hands the loop a counting sequence. `range(1, 4)` gives it 1, 2, 3."

```python
for tray_number in range(1, 4):
    print("Baking tray", tray_number)
```

**Output:**

```text
Baking tray 1
Baking tray 2
Baking tray 3
```

### Why this output?

`range(1, 4)` gives 1, 2 and 3. It starts at the first number and stops before the second, so there is no tray 4.

**After each round**

| Round | `tray_number` holds | What happened |
| --- | --- | --- |
| 1 | 1 | printed "Baking tray 1" |
| 2 | 2 | printed "Baking tray 2" |
| 3 | 3 | printed "Baking tray 3" |

> **Tip:** `range(1, 4)` starts at 1 and stops before 4.

## Common mix-ups

**Amaka thought:** "`range(1, 4)` should give me 1, 2, 3 and 4."

It stops one short of the second number. That's why the output above ends at tray 3. If she wanted four trays, she'd write `range(1, 5)`.

**Amaka thought:** "I'll set `total = 0` inside the loop so it's tidy."

Then the total starts from zero on every round, and the last price is the only one that survives. Always make the running total before the loop.

## Try it yourself

**1. Predict first.** What do you think this prints? Write your guess before you run it, in a new file.

```python
count = 0
for loaf in ["bread", "bread", "buns"]:
    count = count + 1
print(count)
```

<details>
<summary>Show the answer</summary>

It prints `3`. The loop runs once for each item in the list, and each round adds 1 to `count`. It never looks at what the loaf is, only that there's one more.

**Output:**

```text
3
```

</details>

**2. Extend the story.** The committee adds a fourth item: puff-puff at ₦300. Add it to the `prices` list and print the new order total.

<details>
<summary>Show a solution</summary>

```python
prices = [700, 250, 400, 300]
total = 0
for price in prices:
    total = total + price
print("Order total: ₦" + str(total))
```

**Output:**

```text
Order total: ₦1650
```

### Why this output?

The four prices are added one after another: 700, 950, 1350, then 1650. Only the final total shows because `print` is outside the loop.

</details>

## Chinedu's recap notes

- If you want to do the same steps for every item in a list, use a `for` loop.
- If the loop needs to remember something between rounds, make a drawer before the loop and update it inside.
- If you want something to run an exact number of times, use `for ... in range(...)`.
- If the second number in `range` is 4, the loop stops at 3.
- If a line is indented under `for`, it repeats. If it isn't, it runs once, after the loop.

## Where to go next

Amaka's code now handles an order of any size, but she copies the whole total calculation into the program for every new order. Next lesson, Chinedu shows her how to turn it into a recipe she can reuse: a function.

## What we left out on purpose

- `while` loops, which repeat until something changes rather than once per item.
- Shortcuts like `total += price` and the built-in `sum()`. They come once the long way feels natural.

## References

- [Python docs: `for` statements](https://docs.python.org/3/tutorial/controlflow.html#for-statements)
- [Python docs: the `range()` function](https://docs.python.org/3/tutorial/controlflow.html#the-range-function)
