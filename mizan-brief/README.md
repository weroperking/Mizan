# Mizan Brief Pack

Everything Google AI Studio (Build mode, Max) needs to build the Mizan platform end to end.

## How to use
1. Unzip this folder.
2. In AI Studio, set `01_SYSTEM_INSTRUCTIONS.md` as the system instructions.
3. Add the whole folder to the project (upload the files, keeping the folder names). If AI Studio will not take a folder, upload the files one by one and put the `docs/`, `starter/` and `reference/` files in the project under the same names.
4. Paste the contents of `00_MASTER_PROMPT.md` as the first message and run.
5. If the run stops early, send: `Continue. Read docs/07_PROGRESS_LOG.md and resume from the first unchecked item. Do not rewrite finished work.`

## Contents
| File | Purpose |
|---|---|
| 00_MASTER_PROMPT.md | The build command (paste as first message) |
| 01_SYSTEM_INSTRUCTIONS.md | Standing rules for the whole build |
| docs/02_ARCHITECTURE.md | Folder structure, data schema, engine spec |
| docs/03_DESIGN_SYSTEM.md | Colors, type, layout, iso geometry, motion |
| docs/04_CURRICULUM.md | All modules and lessons: metaphor, steps, interaction |
| docs/05_CONTENT_REFERENCE.md | Facts, hedges, disagreements per topic |
| docs/06_ACCEPTANCE_CHECKLIST.md | What "done" means |
| docs/07_PROGRESS_LOG.md | Build tracker the agent updates and resumes from |
| starter/types.ts | TypeScript schema (use as is) |
| starter/iso.ts | Isometric projection helpers |
| starter/lesson-2-1-murabaha.example.ts | Gold-standard lesson data file |
| starter/glossary.seed.json | 55 glossary terms to start from |
| reference/algo-lab-mechanics.md | How the Algo Lab site works (mechanics only, do NOT clone its look) |
| reference/sharia-comparative-transcript.md | Long research transcript (source material) |

## Before publishing
Have someone with fiqh / Islamic finance knowledge review every item listed under `verify` in lesson files, especially Mirath, Zakat thresholds, and the history lessons.
