# Barrel Room Demo

A static product demo for a restaurant queue, pre-order, and shared cart flow.

Barrel Room Demo shows how a high-demand venue can turn waiting time into a coordinated ordering flow. Guests join from a browser, build the first round together, and staff manage queue movement from one lightweight board.

## Live Demo

GitHub Pages URL: `https://<your-github-username>.github.io/sunset_flock/`

The app is fully static and does not require a hosted backend. A Pages workflow template is included at `docs/github/pages.yml`; copy it to `.github/workflows/pages.yml` after your GitHub token has the `workflow` scope, or create the same workflow through the GitHub UI.

## What It Demonstrates

- Guest queue join with a deterministic live wait state
- Menu browsing and shared pre-order cart
- Invite simulation for another diner joining the same cart
- Mock deposit capture that locks the pre-order
- Staff queue board with notify, seat, and remove controls
- Browser-local persistence so the flow survives refresh

Payments, messaging, kitchen handoff, and long-term storage are simulated. The goal is to communicate the product loop clearly from a public repository, not to process real transactions.

## Walkthrough

1. Open the guest demo and join the queue.
2. Build a pre-order from the menu.
3. Invite another diner or use the in-app simulation.
4. Pay the mock deposit to lock the first round.
5. Open the staff board.
6. Notify and seat the same party.
7. Return to the guest view to see the seated state.

For a tighter script, see [docs/demo-script.md](docs/demo-script.md).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5187`.

## Checks

```bash
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

The end-to-end suite starts the Vite dev server automatically.

## Project Structure

```text
src/demo-data.ts   Barrel Room venue, menu, and table data
src/store.ts       Typed browser-local demo state engine
src/app.ts         Static routes and UI interactions
src/styles.css     Barrel Room visual system
tests/             Unit and browser journey tests
docs/              Short demo script for visitors
```

## Screenshots

### Landing

![Barrel Room Demo landing page](docs/screenshots/landing.png)

### Staff Board

![Barrel Room staff queue board](docs/screenshots/staff-board.png)

### Mobile Guest View

![Barrel Room mobile guest queue view](docs/screenshots/mobile-guest.png)

## Design Notes

This repo is intentionally small and presentation-oriented. It avoids backend setup, secrets, operational history, and venue variants so a visitor can understand the product quickly.
