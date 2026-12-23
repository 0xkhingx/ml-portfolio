---
title: Cancellation, not speed
date: 2026-12-23
description: "I believed a quantum computer tries every answer at once. Unlearning that taught me less about qubits than about the question I ask of every model."
---

For a long time I carried around a picture of a quantum computer as a very fast computer that tries every possible answer at the same time. I never questioned it, because it fit the way I already thought about progress in machine learning: more compute, more answers, better results. Quantum just sounded like the far end of that line.

The picture is wrong. What a quantum computer does is stranger, and the strange part turned out to be maths I use every week.

## The question that broke it

What broke the picture was one question, the same one I ask of any model: *where does the answer come out?*

A normal computer stores bits, switches that are either 0 or 1. A quantum computer uses qubits, and until you measure one, it can be a blend of 0 and 1. So the story goes: load every possible answer into the blend and read off the right one.

But you can't read a blend. Measure it and the blend is gone; you get one result. If all you did was mix every answer together, you get one at random. You could have rolled a die. All that parallel work, and the output is a single draw.

So "every answer at once" couldn't be the trick. Something had to happen *before* the measurement to make the right answer likely. I wanted to know what.

## The part I recognised

The numbers that describe a qubit are called amplitudes. They behave a bit like probabilities, with one difference that changes everything: they can be negative. Two amplitudes can cancel, the way two sound waves can meet and leave silence.

It's easiest to see in a few lines of NumPy:

```python
import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)   # a quantum gate
qubit = np.array([1, 0])                       # starts as a definite 0

once = H @ qubit
twice = H @ once

print(np.round(once ** 2, 2))    # [0.5 0.5]  a coin toss
print(np.round(twice ** 2, 2))   # [1. 0.]    certain again
```

Apply the gate once and the qubit is a coin toss. Apply it again and I expected more randomness. Instead, the two paths that lead to 1 cancel, the two that lead to 0 add up, and the result is certain.

This is where it stopped feeling foreign. When I [wrote backprop by hand](/writing/backprop-by-hand), the whole job was bookkeeping: the chain rule sums contributions along every path from a weight to the loss, and some of those contributions pull against each other. Here it's the same bookkeeping with a twist: the paths carry signs, and the sum can come to zero. A quantum algorithm is a way of arranging those paths so the wrong answers cancel and the right one grows. Then you measure.

So the trick isn't speed. It's cancellation.

## How I hold it now

The picture I keep is a hall with a thousand people clapping. Most are out of step, so all you hear is a hiss. But if some of them share a beat, that beat comes through clearly. You never learn what each person was doing. You listen once and hear the one thing they have in common.

That is close to how Shor's algorithm works. In 1994, Peter Shor showed that the problem protecting much of today's encryption, splitting a huge number into its two prime factors, hides a repeating pattern. A large enough quantum computer could make that pattern ring out, and the factors fall out of it.

## "But everything has a pattern"

My next thought was the obvious one: if quantum computers find patterns, why can't they break everything?

Because they aren't general pattern finders. Shor's method needs one specific kind of structure, a cycle that repeats. Quantum-safe encryption is built on problems where nobody has found a cycle to use. Nobody has proved one can't be found, either. "Quantum-safe" means experts have attacked it for years without success, which is a weaker and more honest claim than it sounds.

This is the part that stuck with me, because it is the same lesson I keep relearning in machine learning. Rereading the [first CS229 notes](/writing/is-this-coincidence), I wrote that a loss is an assumption wearing a disguise. Shor's algorithm is an assumption too: *this problem has a period*. Where the assumption holds, it is devastating. Where it doesn't, it has nothing to grab. A method is only as powerful as the structure it can find, and that's as true of my football model as it is of a quantum computer.

The threat is real enough that the switch is already planned. NIST, the US standards body, will phase out today's vulnerable public-key encryption after 2030 and disallow it after 2035. One reason not to wait: someone can copy encrypted data now and unlock it later.

## Why I'm not switching

Look at the code again. The qubit is a vector, the gate is a matrix, and running the program is matrix multiplication. A layer in a neural network does the same thing, then adds a non-linear step. For a moment that felt like a door opening.

Shared maths isn't shared leverage, though. A 2024 study tested 12 popular quantum machine learning models on small classification tasks, and overall, ordinary classical models did better. Today's machines are also small and error-prone: heat and vibration disturb the qubits, and one reliable qubit could take hundreds of unreliable ones, or more.

That study landed with me because of something I did this month. I made my [language classifier](/work/nigerian-lang-classifier) face an off-the-shelf model on text neither had seen. It won in some places and lost in others, and the losing column is what made the rest believable. That's the bar I now hold my own work to, and it's the bar I'd hold quantum machine learning to: beat a well-tuned classical baseline on a real problem, in public.

So I don't see quantum computing as a faster version of the computers we have. It's a different tool, for problems with the right kind of structure. I'm keeping my focus on machine learning. But I know exactly what would make me look again: reliable qubits at scale, or a quantum model that beats a strong classical baseline on data that matters. Until then, the most useful thing I took from it isn't about qubits. It's the question that broke my old picture: *where does the answer come out, and what has to be true for it to be the right one?*
