---
title: The limitations section was the roadmap
date: 2026-12-08
description: "In 1988 a van learned to steer itself with 29 hidden neurons. The most valuable part of the paper wasn't the result. It was the list of things that didn't work yet."
---

In the autumn of 1988, a Chevy van crept along a 400-metre path through the woods at Carnegie Mellon. Half a metre per second, slower than you walk. Nobody was steering it. A neural network was.

It was called ALVINN, and its builder, a grad student named Dean Pomerleau, wrote it up in a short NIPS paper. I went back to read it expecting a prophecy. I found something I needed more: a researcher being honest about what he hadn't done yet. The results have aged. The list of open problems hasn't, and reading it made me look hard at how I write about my own work.

## How small it was

![ALVINN's network: a 30 by 32 camera image and an 8 by 32 laser range image feed 29 hidden units, which drive 45 steering outputs shaped like a hill that peaks at the chosen direction](/images/writing/alvinn/network.svg)

A 30×32 camera image (blue channel only, because blue separated road from not-road best), an 8×32 laser depth image, 29 hidden units, and 45 outputs, each one a steering curvature. The target wasn't one correct unit but a smooth hill of activation centred on the right direction. About 37,000 weights in all. A modern driving model has billions.

The twist: it never trained on a real road. Pomerleau wrote a simulator, generated 1,200 synthetic scenes, trained for 40 passes, then put it in the van.

## What it actually showed

Throwback posts usually skip this part. I don't want to.

| The claim | What the paper shows |
|---|---|
| "It drove itself" | One wooded path, on campus, sunny weather, 0.5 m/s |
| "90% accurate" | On new *simulated* images, within two of 45 steering units |
| "Built in half an hour" | Once the simulator existed, which was the real work |
| "Fuses camera and laser" | Blanking the laser input changed nothing visible |

None of that is a takedown. Pomerleau said most of it himself. ALVINN didn't prove networks could drive. It proved a tiny one, trained only on simulated pictures, could steer a real vehicle at all.

## The programmer didn't disappear

The paper's boldest claim is that the data, not the programmer, decides which features matter. Partly true: the hidden units organised themselves into road detectors without being told to.

But a human chose the colour channel, the resolution, the output shape, what "correct" meant, and wrote the simulator that produced every image the network ever saw. The programmer moved upstream, from writing features to designing data. I recognised myself in that. When I built [Matchday](/work/matchday), the model was the easy afternoon. The weeks went into deciding what a feature was allowed to know before kickoff.

## Four lines that became fields

**Sim-to-real.** The simulated roads only fooled the network because its eyes were so blurry. Higher resolutions, the paper admits, were never tried. That one sentence is the whole sim-to-real problem every autonomy team fights today.

**Learning to recover.** Pomerleau saw that a network trained on good drivers never learns what to do once it drifts, because good drivers never drift. Twenty-two years later, Ross and Bagnell at the same university showed those errors compound, and DAgger became the standard fix. *A model trained only on success is fragile exactly when it matters.*

**More than one right answer.** At a fork, ALVINN wanted left and right at once, and the van hesitated. Average two good answers and you drive into the tree. Perception can list the options; something else has to choose.

**Which inputs earn their place.** The expensive laser was doing almost nothing for road following. Nobody would have known without switching it off and watching.

## What happened next

| Year | |
|---|---|
| 1992 | Trained by watching a human, ALVINN drives 21 miles of highway at up to 55 mph |
| 1995 | A *different* CMU system steers all but 50 of 2,850 miles across America |
| 2011 | DAgger formalises the recovery problem Pomerleau flagged |
| 2016 | NVIDIA maps raw pixels to steering and cites ALVINN as its ancestor |

What changed in 28 years wasn't the idea. It was the data, the compute, and the convolutions Pomerleau had listed as future work.

## Turning it on myself

ALVINN isn't remembered for predicting the future. Plenty of 1988 papers did that confidently and we never reread them. It's remembered for being exact about the present. So I reread my own READMEs.

The [language classifier](/work/nigerian-lang-classifier) says it's close to a coin toss on one or two words, can't handle code-switching, and still loses to an off-the-shelf model on English tweets. Matchday says, in a table, that it still loses to the bookmaker over a full season. Those lines used to feel like confessions. After ALVINN, they read like the most useful thing I've written, because they're the only parts that tell me, or anyone, what to build next.

What I'm keeping from this:

- **Be specific about what's broken.** "More work is needed" helps no one. "It oscillates at forks" is a gift to whoever comes next, including me in six months.
- **Test where it will fail.** One sunny path is a demo. Ask about the rain, the fork, the first mistake.
- **Switch inputs off.** Your model may be ignoring something you're paying for.
- **Own the data decisions.** "Let the data decide" means whoever built the data decided.
- **Train on recovery.** A model that only saw things go right has ALVINN's blind spot, whether it drives or writes code.

A van at walking pace looks quaint now. Its to-do list is still on every autonomy whiteboard. Next time I ship something, I'll spend as long on "what doesn't work yet" as on "results". In 1988 that section was the roadmap. Mine might be too.
