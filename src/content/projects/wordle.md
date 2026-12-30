---
title: Wordle Reinforcement Learning Agent
image: wordle.png
tags: [Python, Information Theory, Reinforcement Learning, Gymnasium, Stable-Baselines3]
order: 5
summary: "A Wordle environment for building game-playing agents, with an information-gain solver and a first experiment in deep reinforcement learning."
---

In short: the information-gain solver won all 100 test games on one target word, in 3.56 guesses on average. My first DQN agent did not learn to play well.

## Problem

Wordle gives six guesses to find a five-letter word. Each guess returns colour feedback, so a good player picks words that rule out as many candidates as possible. I wanted a small environment where I could try different agents on this.

## What I built

- **A game engine** with a simple agent interface: an agent makes a guess and receives the feedback.
- **A random agent** as a baseline. It guesses any word still consistent with the feedback so far.
- **An information-gain agent.** For each candidate guess, it groups the remaining words by the feedback they would produce, then picks the guess expected to leave the fewest candidates. It estimates this from a sample of 10 possible answers to save time.
- **A Gymnasium wrapper**, used to train a DQN agent with Stable-Baselines3 for 100,000 steps.

## Results

Over 100 games with the answer fixed to "dense", the information-gain agent won every game, taking between 2 and 5 guesses (average 3.56). This measures how it behaves on one word, not how well it plays Wordle in general.

The DQN agent often repeated the same guess and did not reach a usable level of play.

## What I would do next

- Evaluate on every answer word, not just one.
- Give the DQN a better state and action design. It currently chooses from about 2,300 words and only receives a reward when the game ends.
