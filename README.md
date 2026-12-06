# Engineering Portfolio

Static portfolio website for **Aditya Kashyap** — mechanical / aerospace / gas-turbine MRO engineer.

The site has an animated, aeronautical-themed background (gears, drifting clouds, wind streamlines, an airspeed indicator, and a passing aircraft) and a project page for a **Landing Gear Dynamics** simulation that renders live results from `results.json`.

**Live (after enabling GitHub Pages):** https://adityakashyap912.github.io/Engineering-Portfolio/

## Folder structure

```
├── index.html                        # home page
├── README.md
├── assets/
│   ├── css/style.css                 # site stylesheet
│   └── js/script.js                  # background canvas animation + reveal-on-scroll
└── projects/
    └── landing-gear-dynamics/
        ├── index.html                # project page (reads results/results.json)
        ├── landing_gear.py           # the simulation script
        ├── requirements.txt          # numpy, scipy, matplotlib, pillow
        ├── README.md                 # how to run the simulation
        └── results/                  # generated outputs
            ├── 1_design_comparison.png
            ├── 2_energy_accounting.png
            ├── 3_robustness.png
            ├── landing_gear_animation.gif
            ├── scenario_results.csv
            └── results.json          # live metrics consumed by the project page
```

## Landing Gear Dynamics

A 1-DOF oleo-pneumatic main-gear model that compares three strut designs — **A** fixed orifice, **B** metering pin, and **C** metering pin + longer gas column — at the design landing, across off-design scenarios, and a 120-case Monte Carlo study.

The project page loads `results/results.json` with a **relative** path, so it works both locally and on GitHub Pages. Numbers are never hard-coded — re-running the simulation regenerates `results/` and refreshes the charts and tables automatically.

## Run locally

No build step is needed. Open `index.html` in a browser.

To load the results data, serve the folder over HTTP (browsers block `fetch()` on the `file://` protocol):

```bash
python -m http.server 8000
```

Then open http://localhost:8000

## Re-run the simulation

```bash
cd projects/landing-gear-dynamics
pip install -r requirements.txt
python landing_gear.py
```

## Tech

- HTML / CSS / vanilla JavaScript (canvas animations)
- Python — NumPy, SciPy, Matplotlib, Pillow

## Contact

Aditya Kashyap — kashyapaditya0912@gmail.com · [LinkedIn](https://www.linkedin.com/in/aditya-kashyap-b93141292)
