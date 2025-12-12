<!-- copilot-instructions for 4x5webFrames -->
# AI coding agent guidance — 4x5webFrames

Purpose
- This repo is a small web app whose stated goal is: "a web app to add 4x5 borders to you pictures for posting on Instagram" (`README.md` at repo root).

How to get productive
- Start by listing the repo root for common web stacks: `package.json`, `requirements.txt`, `pyproject.toml`, `Pipfile`, `src/`, `app/`, `public/`, `static/` and `routes/`.
- Quick commands (PowerShell):
```
Get-ChildItem -File -Name package.json,requirements.txt,pyproject.toml,Pipfile -ErrorAction SilentlyContinue
Get-ChildItem -Directory -Name src,app,public,static,routes -ErrorAction SilentlyContinue
```
- If you don't find runtime manifests, search for likely image-processing libraries (these indicate where core logic lives):
```
Select-String -Path * -Pattern "sharp|Pillow|PIL|ImageMagick|imagemagick|gm|canvas" -SimpleMatch -List
```

Repository conventions and assumptions
- The only explicit file present is `README.md`. If other files are added, follow these discovery heuristics rather than making assumptions:
  - A `package.json` implies a Node.js frontend/backend. Look for `scripts.start`, `scripts.dev`, and dependencies like `sharp` or `canvas` for image work.
  - A `requirements.txt` / `pyproject.toml` implies Python; expect `Pillow` (PIL) or `wand` for ImageMagick bindings.
  - Look for `static/`, `public/`, or `assets/` for example images and CSS; `src/` or `app/` for app code.

What to edit and tests
- When changing image-processing code, include a small set of sample images and a minimal end-to-end check that demonstrates the border behavior (input image -> output image with 4x5 border). Put samples under `testdata/` or `assets/sample/`.
- If there are tests, they will likely be `jest` (Node) or `pytest` (Python). Run the test runner discovered in package/manifests before adding tests.

Debugging and local run guidance
- If Node: run `npm install` then `npm run dev` or `npm start` depending on `package.json` scripts.
- If Python: create a venv and install `requirements.txt`:
```
python -m venv .venv; .\.venv\Scripts\Activate.ps1; pip install -r requirements.txt
```
- If a dev server isn't obvious, search for an `app`, `server`, or `index` entrypoint and run it directly.

Integration points & external dependencies to look for
- Image processing: `sharp`, `canvas`, `Pillow`, `ImageMagick` — search repository to find which one is used and how CLI/worker/image libs are invoked.
- Storage/hosting: look for `uploads/`, `s3`, or `cloud` mentions in code or env files.
- Frontend routing: look for React/Vue/Next/Express/Flask conventions to identify where transformations occur (client vs server).

Editing rules for AI agents (practical constraints)
- Prefer small, focused commits: one change per PR with clear rationale and a runnable verification step.
- Do not assume frameworks or test runners — detect manifest files first and follow the project's chosen toolchain.
- When adding or modifying image transformations, include a reproducible example (input file, command or script, and expected output) in the PR description.

Files to check first (in this order)
- `package.json`, `requirements.txt`, `pyproject.toml`
- `src/`, `app/`, `routes/`, `server/`
- `public/`, `static/`, `assets/`, `testdata/`
- `README.md` (project purpose and any quickstart hints)

When merging/updating this file
- If `.github/copilot-instructions.md` already exists, preserve any project-specific instructions and merge new detectible facts (manifests, libraries) instead of overwriting wholesale.

Contact
- For missing context, open a short PR with proposed changes and include a runnable check so reviewers can validate behavior quickly.

---
Reference: `README.md` (root)
