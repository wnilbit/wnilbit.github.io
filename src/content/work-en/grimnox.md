---
title: "Grimnox"
summary: "Local notes app for Windows and Linux: Markdown notes, folders and calendar. One codebase on Tauri."
year: "2026"
role: "Idea, scenarios, acceptance"
stack: ["Tauri 2", "Rust", "React", "TypeScript", "BlockNote"]
status: "Working build · Windows, Linux"
cover: "/covers/grimnox.jpg"
featured: true
order: 4
links: []
kicker: "Notes and knowledge base"
tagline: "Notes, folders and a calendar in one window — fast, local, no cloud."
chips: ["Windows · Linux", "Tauri + Rust", "Local data", "No subscription"]
caption: "Screenshot from the app · demo data"
---

## The problem

Cloud notes need an account, an internet connection and a subscription, and the notes themselves live on someone else's server. I needed a notebook that opens instantly, keeps everything as plain files and doesn't get in the way: folders, search, attachments, calendar.

## What I did

- Thought through the storage: notes and attachments on disk, a transaction journal, recovery after a crash — the agent implemented it.
- Described the React + BlockNote interface: folders, quick search, a calendar by note dates — and checked the scenarios.
- Specified a native Tauri 2 + Rust window — one codebase, installers for Windows and Linux.

![Note editor and note list](/shots/grimnox-notes.jpg)

![Notes calendar](/shots/grimnox-calendar.jpg)

![Note links graph](/shots/grimnox-graph.jpg)

![Board with cards](/shots/grimnox-board.jpg)

*Screenshots use demo data — personal notes are not published.*

## Result

Used every day: about 1,900 notes, attachments, export. No cloud, no subscription — all data stays under control.
