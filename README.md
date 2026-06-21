# Sunset Flock PRD

Sunset Flock is the Barrel Room configuration of Flock: a mobile-first restaurant flow for waitlisted guests, pre-orders, shared party carts, seating handoff, and staff floor control.

## Product Summary

The Barrel Room has high-intent walk-in demand, limited host attention, and an opportunity to convert waiting time into a prepared first round. Flock gives guests a phone-native queue identity, lets the party build a pre-order before seating, and gives staff a single floor board for notify, seat, remove, and closeout actions.

## Target Venue

- Venue: The Barrel Room, Koramangala.
- Guest surface: queue join, status, pre-order, invite/share, seated table ordering.
- Staff surface: OTP sign-in, live queue, notify, seat by OTP, table state, history, operational controls.
- Manager phone for evaluation: `9000000002`.
- One-time code: `123456`.

## Problem

Busy venues lose revenue and guest confidence when the host desk, ordering, and table readiness are split across verbal updates, WhatsApp threads, and manual floor memory. Guests wait without a clear next action, while staff have to repeatedly answer status questions and re-key context when a table opens.

## Goals

- Make queue status feel transparent without requiring an app install.
- Turn waiting time into a structured pre-order and deposit-backed intent signal.
- Let multiple diners collaborate on a party cart from their own phones.
- Give staff a fast floor board that preserves OTP verification and table assignment.
- Keep the public repository focused enough for founder-profile review: one venue, one product story, no backend secrets, no unrelated operational archive.

## Guest Requirements

- A guest can open the Barrel Room surface and join the queue with name, phone, party size, seating preference, and notes.
- A guest receives a 6-digit OTP identity and a live status screen.
- A waiting guest can browse the Barrel Room menu and lock a pre-order with a deposit state.
- A guest can invite another diner into the party session through a share panel.
- A seated guest can browse the menu, build a shared table round, and view bill progress.
- Guest state persists in the browser across refreshes.

## Staff Requirements

- Staff can sign in with the configured Barrel Room manager phone and one-time code.
- Staff can see live waiting and seated parties.
- Staff can notify the next party and set a return window.
- Staff can seat a party only after OTP verification.
- Staff can update table state and review recent queue history.
- Staff can remove, cancel, reorder, and close entries from the floor board.

## Scope

Included:

- Original Flock web UI configured for The Barrel Room.
- Static browser-local adapter for the API routes needed by guest and staff flows.
- Barrel Room fixture data: venue settings, tables, staff identities, and menu.
- GitHub Pages-compatible routing for direct links under `/sunset_flock`.

Excluded:

- Production backend services, databases, secrets, payment processors, POS sync, and notification providers.
- Other venue configurations.
- Operational runbooks, migrations, logs, pitch materials, and private environment files.

## Product Principles

- Preserve the real Flock interaction model rather than replacing it with a simplified presentation shell.
- Be honest about public-repo boundaries: integrations are represented locally, while the product flow remains intact.
- Optimize for a reviewer who wants to understand readiness in under two minutes.
- Keep naming, metadata, and visible copy centered on Sunset Flock and The Barrel Room.

## Success Criteria

- A reviewer can understand the product loop from the first screen.
- Guest join, pre-order, invite/share, staff notify, and staff seat all work in a fresh browser.
- Refreshing guest or staff pages does not lose active local state.
- Mobile guest screens remain usable without clipping or horizontal overflow.
- The repository has no unrelated venue artifacts, private config, or operational clutter.

## Public Surface

Live product surface: [sunset_flock on GitHub Pages](https://aeroknight786.github.io/sunset_flock/)
