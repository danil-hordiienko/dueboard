# User Guide

## Overview

The overview shows open deadlines, coursework due in the next seven calendar days, hours due in that period and overdue coursework. Dates use Europe/Dublin. Completed coursework is excluded from active totals.

## Add coursework

1. Choose Add deadline.
2. Enter a coursework name and module.
3. Choose a deadline date. The date does not include a time; keep the exact submission time in notes.
4. Estimate the hours still required, using half-hour increments between 0.5 and 500.
5. Choose Not started, In progress or Completed.
6. Optionally add notes, then choose Save deadline.

Required values are checked before saving and again by the server. Incorrect values receive messages near their fields. Failed saves retain the form values. After a timeout, check the list before trying to create the same entry again.

## Find and organise

Open All deadlines. Search by coursework or module name. Select a progress filter, including Completed or Overdue. Sort by Priority, Deadline date or Remaining hours. Clear filters if no entries match.

## Edit and complete

Choose Edit on an entry, change its details and save. Update remaining hours as work progresses. Choose Completed when finished. Completed entries remain stored and can be found with the list filter.

## Delete

Choose Delete on the required entry. Read the confirmation. Keep deadline cancels; Delete deadline removes it permanently. A failed deletion leaves the entry available and shows an error.

## How priority works

Completed coursework is excluded. The order is overdue, due today, high workload, then other upcoming work. Estimated daily work equals remaining hours divided by the calendar days left including today. More than two hours per day is considered high workload. Within each group, higher daily workload comes first, followed by earlier dates and then names.

Example: nine hours due two calendar days from today gives nine divided by three, or three hours per day. This is a simple planning heuristic. It is not a prediction, and separate tasks can still compete for the same study time.

## Seven-day chart

Each bar groups the remaining hours of open coursework by its deadline date. The period is today plus six days. The bars show when work is due, not when it should be done.

## Troubleshooting and limits

Use Try again after a loading failure. Check the server and database connection if requests keep failing. There are no user accounts or reminders, and all users of the same running instance share the same data. The application is intended to run locally. Keep official assignment instructions available independently.
