---
title: Credit Scoring Competition (Aihack Thailand 2026)
image: aihack-credit-scoring.jpg
tags: [Python, LightGBM, CatBoost, PyTorch, Claude Code]
order: 3
summary: "Modelling and experiment tooling for a team of five in a one-week credit scoring competition, including an automated experiment loop."
---

In short: my team placed in the top 40 on the private leaderboard. The top 30 advanced, so we did not reach the final round.

## Problem

This was the online selection round of Aihack Thailand 2026, a credit scoring task measured by AUC. Most improvements were small and hard to tell apart from noise. With five people experimenting in parallel, we also needed comparable results and a record of what had been tried.

## My role

I worked on modelling and the team's experiment tooling. A teammate built the final submitted blend. My shared code, tooling and findings fed into it.

## What I built

- **An automated experiment loop** as a Claude Code skill. Each cycle reviews the current best model, brainstorms ideas, ranks them by likely upside against compute cost (a bandit-style rule), tries one or two and records the outcome. It uses a fixed, stratified 5-fold split so scores stay comparable. Teammates used it too.
- **Shared feature code** and a submission format check.
- **Written rules for coding agents**, such as working from data summaries only and not probing the leaderboard.
- **My own models:** tuned LightGBM, CatBoost and histogram gradient boosting, an MLP, a denoising autoencoder and rank-averaged ensembles.

## Results

- Outlier clipping and a log transform added about 0.02 cross-validation AUC.
- My eight-model rank ensemble gained 0.0012 over our earlier three-model blend, and was better on all 15 folds across three fold seeds.
- Adversarial validation could not tell the training and test sets apart, which suggested cross-validation was a fair guide.

Late gains were around 0.001, much smaller than the variation between folds. I compared models fold by fold and set a minimum gain for keeping a change. Several ideas did not work, including trainable meta-models, segment specialists and row augmentation.

## What I learned

When gains fall below the noise, more ensembling gives little. Next time I would spend more of the early week on features and understanding the domain. I also found two bugs in my own pipeline during audits, which cross-validation scores had not revealed.
