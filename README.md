# Engine Room Command School

An objective-based promotion course for marine engineers:

- **3rd Engineer → 2nd Engineer** (12 modules)
- **2nd Engineer → Chief Engineer** (10 modules)

The syllabus covers STCW Table A-III/2 theory at management depth, then spends most of its time on the actual work of the rank you are promoting into: worklists, PMS you can defend, bunkering, overhauls, Oil Record Book discipline, and the job each officer does when PSC, class, flag, AMSA, USCG, SIRE 2.0, RightShip or CDI walk into the engine room.

Case studies are instructional composites drawn from published Europe-to-Asia inspection patterns. They are not named-ship reports.

This material does **not** replace a flag Administration approved CoC course, your company SMS, or the text of SOLAS, MARPOL, STCW and the ISM Code.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

The app listens on [http://127.0.0.1:43217](http://127.0.0.1:43217).

```bash
npm run build
npm start
```

## What is inside

| Path | Content |
| --- | --- |
| `/` | Course home and STCW function map |
| `/tracks/second` | 3rd → 2nd syllabus |
| `/tracks/chief` | 2nd → Chief syllabus |
| `/roles` | Chief, 2nd, 3rd, 4th, ETO and ratings — daily work and inspection work |
| `/inspections` | PSC MoUs, AMSA, USCG, class, flag, SIRE, RightShip, CDI |
| `/cases` | Europe–Asia teaching scenarios |
| `/assess` | Formative self-check |
| `/syllabus` | Printable outline |
| `/desk` | Field desk: findings, checklists, records, document packs |
| `/findings` | Sample deficiencies, detainable items and ISM/vetting NCs (19 teaching examples) |
| `/checklists` | Before/during/after lists for each inspection and each rank |
| `/records` | ORB, engine log, changeover, PMS, rest hours, permits, SEEMP |
| `/documents` | Ship and office document packs for 2nd and Chief |
| `/sources` | Bibliography used to write the course |

## How to use it on board

1. Pick the track that matches the next contract, not the last one.
2. Walk one module per week (or per sea passage).
3. Do not tick an objective until you can show the evidence on this ship.
4. Use the inspection desk before the next Australian, US, European or Asian port.
5. Finish the capstone with a takeover file (2nd) or a 30-day command file (Chief).

## Publish to Vercel

This is a standard Next.js app. No environment variables are required.

1. Push `main` to [tsogs66/Engine-Management-Guide](https://github.com/tsogs66/Engine-Management-Guide).
2. Open [vercel.com/new](https://vercel.com/new) and sign in with **GitHub** (the same account that owns the repo).
3. Import **Engine-Management-Guide**.
4. Leave the defaults: Framework **Next.js**, build `npm run build`, output the Next.js default.
5. Click **Deploy**. When it finishes, open the `*.vercel.app` URL.

Every later push to `main` rebuilds production automatically. Preview deployments are created for other branches.

You can also click **Publish** in this Cursor chat. That path signs you into Vercel from Cursor. For a personal GitHub repo, importing on vercel.com (steps above) is the simpler route and works on the Hobby plan.
