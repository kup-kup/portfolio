---
title: AlphaZero Chess Engine with Heuristic Guidance
image: alphazero.jpg
tags: [Python, PyTorch, Reinforcement Learning, MCTS, Experiment Design]
order: 1
summary: "A chess engine built AlphaZero-style from scratch, used to test whether temporary hand-written guidance speeds up early training. It gained 430-507 Elo at four of five checkpoints, at about half the self-play throughput."
---

In short: adding fading chess heuristics to AlphaZero made it 430-507 Elo stronger than the standard version at matched checkpoints, but it produced about 54% fewer training positions per hour.

## Problem

AlphaZero starts from random weights, so early in training its move choices and position estimates carry little knowledge. I wanted to know whether temporary heuristic guidance could speed up this early stage on modest hardware.

## My role

This was a two-person senior project. I led it, was the main developer, ran the experiments and wrote most of the paper. I used Claude Code and OpenAI Codex for much of the implementation and tests, while I set the architecture and experiment design and checked the work with tests and evaluation runs.

## What I built

- **The full training system** in Python and PyTorch: an 18-block ResNet, Monte Carlo Tree Search, self-play, a replay buffer and checkpointing, with chess rules from OpenSpiel.
- **Faster self-play:** multiple worker processes sharing one inference server that batches network requests through shared memory.
- **The blended method:** a handwritten chess evaluator mixed into both the search's move priors and the value training target, with weights that fade as training goes on.
- **A controlled comparison:** standard and blended training from the same starting checkpoint, hardware, search settings and seed, about 96 hours each.
- **The evaluation:** a 1,500-game tournament with joint maximum-likelihood Elo ratings and 95% confidence intervals.

## Results

At the 25%, 50%, 75% and 100% checkpoints, the blended model led by +507, +493, +496 and +430 Elo, with every confidence interval above zero. At the 0% checkpoint the difference (+44) was not clearly different from zero. The cost was 10.9 million training positions against 23.5 million for the standard model.

The limits matter: there was one training run per condition, the two blending mechanisms were not tested separately, and the heuristic weight was still about 0.32 at the last checkpoint. So this does not show that the advantage lasts once the guidance is gone. These Elo ratings are also not comparable to human chess ratings.

## What I learned

A little domain knowledge can greatly speed up early reinforcement learning, but it costs compute. Much of the work was infrastructure: throughput, monitoring and evaluation. Next time I would run a four-condition ablation with several seeds.
