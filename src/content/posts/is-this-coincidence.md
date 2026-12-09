---
title: Is this coincidence?
date: 2026-12-09
description: "Rereading the first set of CS229 notes, I found the question that explains half of what I build: why two very different models end up learning with the exact same rule."
---

Andrew Ng's first set of CS229 notes opens with 47 houses in Portland, Oregon. Living area on one axis, price on the other, and a question so plain it's almost a joke: given the size of a house, can you guess what it sold for?

I first read these notes when I started machine learning this year, mostly for the formulas. Going back now, a few shipped models later, I read them differently. The formulas were never the interesting part. The interesting part is a question Ng asks about twenty pages in, almost in passing, and then leaves hanging for three pages.

## The rule you learn first

The notes start with least squares. Draw a line through the houses, measure how wrong it is, then nudge every weight a little in the direction that makes it less wrong. Repeat. The nudge has a name, the LMS or Widrow-Hoff rule, and it reads almost like plain English: move each weight by *how wrong you were* times *how much that input was involved*.

Then comes the part I skimmed the first time. Ng asks why squared error at all, and answers: if you assume the noise around the line is Gaussian, then minimising squared error is exactly maximum likelihood. Least squares isn't a convention. It's a belief about how the world adds noise. He's careful to add that you don't *need* that belief for least squares to be reasonable. But it changed how I read every loss function after it. **A loss is an assumption wearing a disguise.**

## Then the same rule shows up again

Next comes classification. Prices become yes or no, the straight line becomes a sigmoid, and the model now outputs a probability. You do the calculus for its likelihood, and the update rule falls out looking identical to the one for houses.

Ng's reaction is the line I keep coming back to: "Is this coincidence, or is there a deeper reason behind this?"

It isn't a coincidence. The answer, a few pages on, is the generalised linear model.

![One update rule shared by three models: least squares with Gaussian noise, logistic regression with Bernoulli outcomes, and softmax regression over home, draw and away](/images/writing/cs229/one-update-rule.svg)

Pick a distribution for your target from the exponential family: Gaussian for a price, Bernoulli for yes or no, multinomial for one of several outcomes. Make the model's prediction that distribution's mean, linked to a weighted sum of the inputs. Do that, and the gradient of the log-likelihood always collapses to the same shape: *error times input*. Linear regression, logistic regression and softmax regression aren't three algorithms. They're one idea, three times.

## Where I'd already been using this without noticing

This is the part that got me.

[Matchday](/work/matchday) predicts home, draw or away for every fixture in Europe's top five leagues. The baseline I benchmark against is a multiclass logistic regression, which is exactly the softmax regression in the last section of these notes. And the number I publish, log-loss, is just the negative log-likelihood from that same multinomial. I'd been reporting the GLM's own score the whole time without once thinking of it that way.

Then the uncomfortable bit. On the locked 2024/25 test, 1,752 matches, my tuned XGBoost scored 0.9853. The plain softmax regression scored 0.9863. A model from the back of an introductory lecture got within 0.001 of a tree ensemble I'd spent far longer tuning. The model that serves today is a blend of the two, because the simple one kept earning its place.

I don't think that makes XGBoost pointless. I think it means most of my gains came from the features, and that I should have respected the baseline earlier than I did.

## Three smaller things I'd missed

**Some models carry their data around.** Locally weighted regression refits a line for every single prediction, weighted towards the nearby points. The notes call it non-parametric because you have to keep the whole training set to use it. I'd only ever thought of "parametric" as jargon. It's really a question about what you have to ship.

**The perceptron doesn't belong.** Swap the sigmoid for a hard step and you get the perceptron, the 1960s model of a neuron, with the same-looking update. But the notes point out that you can't give its outputs a meaningful probability, or derive it as maximum likelihood. It looks like family and isn't. Looking the same is not the same as being the same.

**Speed has a price tag.** Newton's method reaches the optimum in far fewer steps than gradient descent, but each step needs the full matrix of second derivatives, inverted. Cheap for a handful of features, hopeless for millions. Which optimiser is "better" depends on the shape of your problem, not on the optimiser.

## What I'm taking from it

The first time through, these notes were something to memorise. This time they read like an argument: pick your assumption about the noise, and the loss, the link and the learning rule all follow from it. Most of the models I've shipped since are some version of that sentence.

So before the next project, I want to write down the assumption first. Not "which model should I use?" but "what do I believe about how this data is wrong?" The notes asked whether it was a coincidence. It wasn't. It was the assumption all along.
