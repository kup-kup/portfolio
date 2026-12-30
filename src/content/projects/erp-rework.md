---
title: ERP Web Application for CBA
image: cba.jpg
tags: [Vue 3, Express, PostgreSQL, Docker, System Design]
order: 6
summary: "A proof-of-concept rebuild of the ERP system at CBA, a student-run trading company, moving from PHP and AngularJS to Vue 3, Express and PostgreSQL."
---

In short: I started the rework, designed business flows for it and built its purchase order to receiving report backend. It is a proof of concept and is not in production.

## Problem

CBA is the student-run trading company of Chulalongkorn Business School. Its ERP was built on PHP and AngularJS, a framework that has reached end of life, and had become hard to maintain. As deputy manager of the information systems department, I led the team that kept it running through a peak sales period, which made its design gaps clear.

## My role

I pitched the rework to the board and analysed the existing system with them. Board members chose the stack: Vue 3, Vite and Pinia on the front end, Express and PostgreSQL on the back end, run with Docker Compose. I worked as developer and business-flow designer with two alumni board members, and continued as a volunteer after my term ended.

## What I built

- **Purchase order to receiving report flow.** One API call creates several receiving reports in a transaction, with endpoints to approve them, cancel a purchase order and list its items.
- **Task manager backend.**
- **Business rules in code**, to reduce manual database work.

## Where it stands

The purchase order and task manager work is merged. Most of the business flows I designed are not built yet.

## What I learned

A system maintained by students who change every year needs documentation, conventions and simple tools from the start. I would also get designs into working code earlier.
