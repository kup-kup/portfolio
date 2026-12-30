---
title: Clustering Customer Emails at Agoda
image: agoda-email-clustering.jpg
tags: [Python, SQL, NLP, Clustering, Sentence Transformers]
order: 2
summary: "A three-stage pipeline that groups customer support emails by issue, built during my data analyst internship at Agoda."
---

In short: I found that 3% of total email handle time went to emails that agents closed without taking any action, which makes them candidates for self-service.

## Problem

Customer emails are free text, high in volume and written in many languages. A team was already automating replies, but there was no structured, big-picture view of what the emails were about, which issues kept coming back or which were worth automating next.

## My role

I was a data analyst intern in the Customer Experience group for 10 weeks, and built this to support the email automation team.

## What I built

- **Text cleaning.** I pulled the emails with SQL and cleaned them with regex rules, so the output is reproducible and explainable.
- **Three-stage clustering**, from most to least confident:
  1. Known subject-line patterns and exact subject matches.
  2. MinHash with locality-sensitive hashing to catch near-duplicate bodies, such as templated emails.
  3. Multilingual sentence embeddings with DBSCAN for the rest. I did not know the number of topics, and DBSCAN can leave unclear emails unassigned.
- **Cluster labels** written by an LLM from sample emails.
- **A spike alert in SQL** that compares each cluster's daily volume with its rolling average.
- **A Metabase dashboard** tracking volume, handle time, trend, no-action share and automation coverage by cluster.

My first attempt, tree-based models on email metadata, found little signal. The information was in the subject and body, so I switched to text methods.

## Results

- The email automation team added the top self-service clusters to its roadmap and uses the alert.
- In a backtest on past incidents, the alert would have flagged them 3x faster than they were actually noticed.

The 3% figure relies on "closed with no action" as a stand-in for self-serviceable. I had no labelled evaluation set, so I judged clusters using cluster count, noise share, silhouette score and reading random samples.

## What I learned

Put cheap, reliable methods first and keep expensive models for what is left. Next time I would hand-label a small evaluation set early, so tuning can be measured.
