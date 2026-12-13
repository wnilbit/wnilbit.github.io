---
title: "Opus"
summary: "Shift schedule and payroll for support and piece-rate work: calendar, breaks, night and holiday pay, NCSAT and payouts."
year: "2026"
role: "Idea, scenarios, acceptance"
stack: ["Electron", "JavaScript", "CSS"]
status: "Working build · Windows"
cover: "/covers/opus.jpg"
featured: true
order: 2
links: []
kicker: "Shift schedule and payroll"
tagline: "Shifts, breaks and piece-rate pay — from the calendar to monthly totals in one window."
chips: ["Windows", "Electron + React", "Shift schedule", "Piece-rate pay"]
caption: "Screenshots use demo data"
---

## The problem

I worked shifts in support and on piece-rate pay, and all the math lived in spreadsheets: every schedule change meant re-checking columns and hours, and a mistake in night, holiday or bonus pay only surfaced in the payslip. I needed one app that shows both the shifts and the money.

## What I did

- Thought through the shift calendar: templates, "every N days" and "every Tuesday" repeats, breaks with alarms, vacations and sick leave — and handed the tasks to the AI agent.
- Designed the payroll table with 11 columns, two periods, per-column totals and Excel import.
- Added five bright themes, large fonts and Windows notifications, then checked the app was actually comfortable to use.

![Shift calendar and day card](/shots/opus-1.jpg)

![Payroll table for a period](/shots/opus-2.jpg)

*Screenshots use demo data — the real work schedule is not published.*

## Result

A working app: built, installed and verified with a self-test. All calculations live in one place instead of three spreadsheets, and the month is visible at a glance.
