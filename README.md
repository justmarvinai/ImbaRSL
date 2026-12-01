# Raid account plan

A personal progression planner for one RAID: Shadow Legends account (level 27, 117 champions), researched on
1 December 2026 for patch 11.90. It is a static site: no server, no database, no environment variables. Your ticks,
ranks and stock are saved in the browser (localStorage); use the Backup page to move them between devices.

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Deploy to Vercel (free Hobby plan)

The project is a plain Vite + React build, so it fits the Hobby plan with room to spare.

**From GitHub (recommended)**

1. Create a new GitHub repository and push this folder to it.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite. The included `vercel.json` already sets the build command (`npm run build`) and the output
   folder (`dist`). Select **Deploy**.

Every later `git push` redeploys automatically.

**From the command line**

```bash
npx vercel        # first run links the folder to your Vercel account and makes a preview
npx vercel --prod # publishes to your production address
```

## What is where

| Path | Contents |
| --- | --- |
| `src/data/champions.json` | Your 117 champions with Ayumilove's 33 area ratings, kit summary, builds and blessings |
| `src/data/plan.ts` | The verdict for every champion (core, next, later, situational, don't invest) and HellHades build data |
| `src/data/teams.ts` | Every team: slots, reasons, speeds, alternates, notes, sources |
| `src/data/roadmap.ts` | The seven-stage roadmap, daily and weekly routine, events, level unlocks |
| `src/data/resources.ts` | Your starting stock, XP tables, build queue, tome plan |
| `src/data/gear.ts` | Set locations and where to spend energy |
| `src/data/sources.ts` | Every source with the date read and what it was used for |
| `src/sim.ts` | Spends your stock along the build queue (brews, Feasts, chickens, crafted food) |

To update the plan after a balance patch, edit the data files and redeploy. Your saved progress is keyed by champion
and task ids, so it survives data edits as long as the ids stay the same.

## Build a single-file version

```bash
npm run build:single
```

Writes `dist-single/index.html`, the whole site in one file (useful for sharing or hosting anywhere static).

## Sources

HellHades, Ayumilove, DeadwoodJedi, Plarium and the official RAID site, plus RSLTools and Gestal for tools and skill
text. The Sources page in the site lists every page used. Unofficial fan project; RAID: Shadow Legends is a trademark of
Plarium.
