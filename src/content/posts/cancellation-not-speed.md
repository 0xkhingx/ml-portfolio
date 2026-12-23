---
title: Cancellation, not speed
date: 2026-12-23
description: "A quantum computer doesn't try every answer at once. It makes wrong answers cancel out, and the maths behind that is the same maths I use in machine learning."
---

I used to think a quantum computer was a very fast computer that tried every possible answer at the same time. That's the popular explanation, and it's wrong. What it really does is stranger, and most of the maths is maths I already use in machine learning.

## The problem with "every answer at once"

A normal computer stores bits, switches that are either 0 or 1. A quantum computer uses qubits, and until you measure one, it can be a blend of 0 and 1. So it sounds like you could load every possible answer into the blend and read off the right one.

You can't. When you measure, the blend is gone and you get one result. If all you did was mix every answer together, you get one at random. You could have rolled a die.

So mixing the answers isn't the trick. Something has to happen *before* the measurement to make the right answer likely.

## Numbers that can cancel

The numbers that describe a qubit are called amplitudes. They work a bit like probabilities, with one big difference: they can be negative. That means two of them can cancel out, the way two sound waves can meet and leave silence.

You can see it in a few lines of NumPy:

```python
import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)   # a quantum gate
qubit = np.array([1, 0])                       # starts as a definite 0

once = H @ qubit
twice = H @ once

print(np.round(once ** 2, 2))    # [0.5 0.5]  a coin toss
print(np.round(twice ** 2, 2))   # [1. 0.]    certain again
```

Apply the gate once and the qubit is a coin toss. Apply it again and you might expect more randomness. Instead, the two paths that lead to 1 cancel, the two that lead to 0 add up, and the result is certain.

This is the same bookkeeping as [backprop by hand](/writing/backprop-by-hand). There, the chain rule adds up contributions along every path from a weight to the loss. Here, the paths carry plus and minus signs, so the total can come to zero. A quantum algorithm arranges the paths so that wrong answers cancel and the right answer grows. Then you measure.

So the trick isn't speed. It's cancellation.

## A thousand people clapping

The picture that made it click for me is a hall with a thousand people clapping. Most of them are out of step, so you hear a hiss. But if some of them share a beat, that beat comes through clearly. You never find out what each person was doing. You listen once and learn the one thing they have in common.

This is close to how Shor's algorithm works. In 1994, Peter Shor showed that the problem protecting much of today's encryption, splitting a huge number into its two prime factors, hides a repeating pattern. A large enough quantum computer could pick out that pattern and recover the factors.

## "But everything has a pattern"

That was my next question. If quantum computers find patterns, why can't they break everything?

Because they aren't general pattern finders. Shor's method needs one specific kind of structure: a cycle that repeats. Quantum-safe encryption is built on problems where nobody has found a cycle to use. Nobody has proved that one can't be found, either. "Quantum-safe" means experts have attacked it for years without success.

Machine learning works the same way. In my notes on the [first CS229 lecture](/writing/is-this-coincidence), I wrote that a loss is an assumption wearing a disguise. Shor's algorithm also rests on an assumption: *this problem has a repeating cycle*. When the assumption is true, it works very well. When it isn't, it has nothing to use. A method can only find the kind of structure it was built to find. That applies to my football model as much as to a quantum computer.

The switch to new encryption is already planned. NIST, the US standards body, will phase out today's vulnerable public-key encryption after 2030 and disallow it after 2035. One reason not to wait is that someone can copy encrypted data now and unlock it later.

## Why I'm staying with machine learning

Look at the code again. The qubit is a vector, the gate is a matrix, and running the program is matrix multiplication. A layer in a neural network does the same thing, then adds a non-linear step.

Shared maths doesn't mean quantum computers are about to take over AI. A 2024 study tested 12 popular quantum machine learning models on small classification tasks. Overall, ordinary classical models did better. Today's machines are also small and make mistakes, because heat and vibration disturb the qubits. Building one reliable qubit could take hundreds of unreliable ones, or more.

I hold my own work to the same test. This month I compared my [language classifier](/work/nigerian-lang-classifier) with an off-the-shelf model on text neither had seen. Mine won on some tests and lost on others, and I published both. Quantum machine learning should meet the same bar: beat a well-tuned classical model on a real problem, in public.

So I don't see quantum computing as a faster replacement for the computers we have. It's a different tool, for problems with the right kind of structure. I'm keeping my focus on machine learning. Two things would make me look again: reliable qubits at a useful scale, or a quantum model that beats a strong classical model on real data.
