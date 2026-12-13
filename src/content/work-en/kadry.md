---
title: "HR Department"
summary: "HR records for a polyclinic: employee cards, education, military records, vacations, orders and reports."
year: "2026"
role: "Idea, scenarios, acceptance"
stack: ["Tauri 2", "Rust", "Vue 3", "TypeScript", "Element Plus", "SQLite"]
status: "Working build · Windows, portable"
cover: "/covers/kadry.jpg"
featured: true
order: 5
links: []
kicker: "HR records"
tagline: "Employee cards, orders and reports — HR records without Excel and paper cards."
chips: ["Windows", "Tauri + Vue", "SQLite", "Portable"]
caption: "Employee names are hidden"
---

## The problem

HR records at a district polyclinic lived on paper cards and in Excel: about 500 employees, passport data, education, family, military records, seniority, vacations and orders. Reports were assembled by hand, and finding a record meant flipping through folders.

## What I did

- Thought through the database structure and migrations, and the employee card with tabs for personal data, education, family, employment history, vacations, military records and documents — and described to the agent what each screen should contain.
- Thought through the department and position hierarchy, the calendar, orders, a report builder and printed forms — the personal card and hiring/transfer orders.
- Added Excel/CSV import, automatic staffing-table filling and reminders about qualification categories.
- Kept the app portable: the exe and the "Data" folder move on a flash drive, updates are just a file replacement.

## Result

A working app for the HR department: employee cards, orders and reports in one place, without manually merging spreadsheets. The project taught working with schema migrations, printed forms and real-world record-keeping requirements.
