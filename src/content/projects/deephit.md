---
title: Predicting When Borrowers Default with DeepHit
image: deephit.jpg
tags: [Python, Survival Analysis, Deep Learning, Credit Risk, TensorFlow]
order: 4
summary: "A deep survival model that predicts when a loan will default, not only whether it will. The tuned model scored IBS 0.0859 and C-index 0.8659 on a held-out test set."
---

In short: on 2,500 loans, my tuned DeepHit model reached an Integrated Brier Score (IBS) of 0.0859 (lower is better) and a C-index of 0.8659 (higher is better) on a held-out test set.

## Problem

Credit risk depends on when a borrower defaults as well as how likely it is. The data had six features per borrower, such as income, credit score and delinquency history, plus the time to default or to the end of observation. DeepHit suits this: it can use borrowers who have not defaulted, it does not assume proportional hazards as the Cox model does, and it predicts a probability distribution over time.

## My role

This was a solo assignment for the course Machine Learning in Risk Analytics at Chulalongkorn University. It received an A.

## What I built

- **Data preparation:** exploratory analysis, scaling and a stratified split generator.
- **Evaluation metrics:** the library had no IBS, so I implemented it, and wrapped a weighted C-index. IBS checks the predicted probabilities over time; C-index checks ranking.
- **Reproducible training:** a freshly seeded, single-threaded TensorFlow session for every run, with early stopping on validation IBS.
- **Tuning:** a random search over 100 of 177,147 possible configurations.
- **Interpretation:** permutation feature importance for both metrics.

## Results

The tuned model scored IBS 0.0859 and C-index 0.8659 on the test set. Delinquency history, credit score and credit utilization mattered most; income and loan amount added almost nothing.

I do not claim an improvement figure over my untuned baseline. The baseline used cross-validation and the tuned model used a single split, so they are not directly comparable.

## What I learned

Reviewing the notebook after submission, I found errors. The reported baseline average was taken over the training epochs of one fold instead of across the folds, which made the gain from tuning look bigger. A reduced model also dropped a different column from the one my report described, and the report misstated the size of the search space. I now check summary numbers against raw values and compare models under the same evaluation procedure.
