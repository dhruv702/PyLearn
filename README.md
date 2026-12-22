# PyLearn
A static Python learning platform, with original course material, Python mini-labs, roadmaps, a coding playground, interactive DSA simulations, assessment rounds and locally generated certificates.

## Run locally
Serve the static files rather than opening them with file://:
```sh
python -m http.server 8000
```
Visit http://localhost:8000. The first Python run downloads Pyodide from jsDelivr; NumPy and Pandas exercises additionally load packages. Python execution happens in a Web Worker, not on a server.

## GitHub Pages
Upload the contents of this ZIP to the root of a new repository, or set up a workflow to deploy the dist artifact. Under Settings > Pages choose Deploy from a branch and select main/root. The relative asset paths support project sites.

## Known boundaries
- Google OAuth and authentication-backed data sync are **not configured**. Browser-local profiles store drafts, progress and assessments in localStorage. Export/import progress is supported; project ZIPs are stored separately in IndexedDB, local to the browser.
- A production multi-user platform needs authenticated persistence, protected grading, a project review queue, secure ZIP storage, restricted code execution, and server-side certificate verification. Static hosting cannot provide those capabilities by itself.
- Browser Python supports Python and compatible packages through Pyodide. Backend server frameworks, native desktop GUIs and GPU training require local projects.
- Course content is a foundational curriculum with selected tracks and exercises, not exhaustive documentation of every Python library.
- Assessments include authentic browser assertions, with visible tests, and a self-attested project checklist. Certificates record local completion, not independent certification.

All course explanations and exercises are original.
