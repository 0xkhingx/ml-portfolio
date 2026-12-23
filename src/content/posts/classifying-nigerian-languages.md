---
title: classifying nigerian languages
date: 2026-06-28
description: "Character n-grams, five languages, and a 99.4% that turned out to measure the wrong thing."
---

*Updated December 2026: the original post reported 99.4% accuracy. I retested on text the model had never seen, and this version tells that story instead.*

Most NLP tools barely know Yoruba, Igbo, Hausa, and Nigerian Pidgin. Drop a sentence of any of them into a language detector and it will often guess wrong, confidently. I wanted a small fix rather than a grand one: a classifier that tells English, Yoruba, Igbo, Hausa, and Pidgin apart. The first version scored 99.4% on a held-out test set. The interesting part of the project is why that number was wrong.

The core design decision was character-level over word-level. Yoruba and Igbo are morphologically rich: word boundaries carry less signal and morphology carries more. Character n-grams, TF-IDF weighted and feeding logistic regression, capture the texture of a language (its digraphs, its tone marks, its borrowings) without a tokenizer that assumes spaces mean what they mean in English. Word-level features would have needed vocabulary decisions per language; character n-grams treat all five the same way.

## The 99.4% that measured the wrong thing

The first model trained on Nigerian tweets (NaijaSenti) for four of the languages and Gutenberg books for English, then tested on a random 20% of that same pool. That test can't separate *which language is this?* from *is this a tweet or a book?* A model can score 99% by learning style.

So I tested it where it had never been. News articles from MasakhaNEWS, random Wikipedia sentences in all five languages, and ordinary English tweets. I also ran GlotLID, an open model that covers more than 2,000 languages, on every set as the bar to beat.

On English tweets, the original model scored 76.8%. A quarter of plain English got called something else.

## v2, and a scoreboard with a losing column

The second version trains on news and tweets as well as books, on one-to-four-word snippets, and on Yoruba and Igbo typed without tone marks, the way people actually type them. Then the same tests:

| Test | v1 | v2 | GlotLID |
|---|---|---|---|
| Wikipedia, never seen by any model | 94.8% | **97.1%** | 95.2% |
| Pidgin, Wikipedia | 80.4% | **92.6%** | 79.6% |
| English tweets | 76.8% | 93.4% | **100%** |
| First word only, Wikipedia | 42.9% | 60.4% | **60.8%** |

Pidgin is where a small local model beats a 2,000-language one, by 13 points. English tweets are where it still loses: tweets full of names and hashtags ("Melania Trump writing her inauguration speech") get called Pidgin, which makes sense, since Pidgin is built on English words. On one or two words, v2 and GlotLID are tied, and both are close to a coin toss. Code-switched sentences, completely normal in Lagos conversation, still get a single label.

## What I'd tell myself in June

A headline number is only as good as the test behind it. Mine was honest about the split and dishonest about the source, and I didn't notice because the number was so high. The new table has a column where I lose. It's more convincing for it.

Next: English vs Pidgin on social media, which is the hardest pair, and a way to label mixed sentences instead of forcing one answer. The code, the test sets and the full results are in the [repo](https://github.com/0xkhingx/nigerian-lang-classifier).
