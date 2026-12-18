<h1 align="center">BRIDGE</h1>

<p align="center">
  <strong>A research agent for evaluating cell-therapy products and improving differentiation.</strong>
</p>

<p align="center">
  <a href="https://github.com/starvingarc/BRIDGE/actions/workflows/ci.yml"><img src="https://github.com/starvingarc/BRIDGE/actions/workflows/ci.yml/badge.svg?branch=main" alt="Repository CI status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2E7B70" alt="MIT license"></a>
  <a href="docs/product-principles.md"><img src="https://img.shields.io/badge/use-research_only-7867A6" alt="Research use only"></a>
</p>

<p align="center">
  <a href="#latest-progress"><strong>Latest progress</strong></a> &nbsp;·&nbsp;
  <a href="#get-started">Get started</a> &nbsp;·&nbsp;
  <a href="examples/demo/README.md">Try the sample data</a> &nbsp;·&nbsp;
  <a href="docs/README.md">Documentation</a> &nbsp;·&nbsp;
  <a href="docs/validation/README.md">Validation</a>
</p>

---

BRIDGE helps researchers explore cell states in cell-therapy products using
single-cell data. The first use case is **hPSC-derived midbrain dopaminergic
products for Parkinson's disease research**.

> [!NOTE]
> **Why I’m Building BRIDGE**
>
> BRIDGE stands for *Brain-Referenced In vivo–to–in vitro Developmental Guidance and Evaluation*. It started with a simple idea—use how cells develop in the body to better understand and improve the cells we grow in the lab. Along the way, I realized there’s a gap between AI and cutting-edge research that we can’t close just by talking or writing more. A lot of scientific know-how lives in the work itself, in everyday experiments, discussions, and decisions. So I’m taking BRIDGE a step further, building it into a sci agent that works alongside researchers and turns those experiences, with their context, evidence, and outcomes, into material for training and evaluating models. The goal is for AI to learn from real research, then bring what it learns back into the lab.

## Latest progress

**December 18, 2026.** The current research build of BRIDGE is 0.4.4.

[![BRIDGE concept film preview](docs/assets/concept-film/film-preview.gif)](docs/assets/concept-film/bridge-concept-film.mp4)

**[Watch the 3-minute concept film](docs/assets/concept-film/bridge-concept-film.mp4)** · [Narration and sources](docs/assets/concept-film/README.md)

Two vials of cells for Parkinson's disease look alike. The film shows how BRIDGE
compares the cells inside them with the developing human brain. The vials and their
readings are illustrative.

### Open a sampling day from the protocol

Each dish above the timeline is one sampling day. Click it to see that day's cells.

![Protocol timeline with culture dishes and the day 25 sample panel](docs/assets/progress-2026-12-18/protocol-and-sample.jpg)

### See where the cells sit on the fetal reference

Each row is a cell group, placed by brain region, cell type and maturity in
gestational weeks.

![Day 25 cells mapped onto the fetal developmental reference](docs/assets/progress-2026-12-18/in-vitro-map.jpg)

### Compare protocols over time

![Floor plate lineage share of two protocols on days 16, 25 and 40](docs/assets/progress-2026-12-18/protocol-comparison.jpg)

### Ask about the cells you selected

The conversation stays beside the figure, and counts come from tools that read the
sample.

![Questions about a selected cell group beside its developmental tree](docs/assets/progress-2026-12-18/agent-beside-figure.jpg)

### Follow one selection across three views

![The same cells in the UMAP, the developmental tree and the embryo schematic](docs/assets/progress-2026-12-18/linked-views.jpg)

All screenshots use [public single-cell samples](docs/assets/progress-2026-12-18/README.md).

**Source in this repository.** The code here is the 0.3.0 snapshot from October 2026. It does
not yet include the 0.4 workbench shown above, and the developmental reference is not
distributed.

**Still in progress:** independent validation of mapped cell identities on held-out
donors, calibration of maturity, and reader review of written conclusions.

## Get started

Run BRIDGE as a **private, self-hosted Web application** with account-based login.
Internal multi-user testing is available through explicit configuration; this
source update does not establish a public hosted service.
The Python package is currently **`0.3.0`**; use the Git commit to identify the
source snapshot. See the [version policy](docs/RELEASE.md#当前开发版本). Requires **Python 3.12** and **Node.js 22.12+**; the supported
versions are maintained in [pyproject.toml](pyproject.toml) (`requires-python`) and
[frontend/package.json](frontend/package.json) (`engines.node`).

### 1. Install and build

```bash
git clone https://github.com/starvingarc/BRIDGE.git
cd BRIDGE

python -m pip install ".[qc,web,evidence,process,target-regional,developmental]"
npm --prefix frontend ci
npm --prefix frontend run build
```

### 2. Configure your private instance

Follow the [setup guide](docs/web-preview.md#start-a-private-instance) to
initialize account storage and configure a model provider and the built frontend. Store credentials in private runtime configuration outside the
repository.

Start the service, then open the address you configured:

```bash
bridge-web --config /absolute/path/web.env
```

### 3. Try the sample data

Try the [synthetic product and reference](examples/demo/README.md), a small
self-contained dataset for development and upload testing.
Synthetic inputs exercise the software and do not validate biological results.

For direct Python or CLI use, see the [tool guide](docs/tool-packages.md) and
[request examples](examples/README.md). Set the example paths and checksums
for your own files before running.

## Explore & contribute

[Documentation](docs/README.md) ·
[Research workflow](docs/assets/bridge-biological-workflow.svg) ·
[Scientific principles](docs/product-principles.md) ·
[Privacy & provenance](docs/privacy-and-provenance.md) ·
[Contributing](CONTRIBUTING.md) ·
[Issues](https://github.com/starvingarc/BRIDGE/issues)

---

<p align="center">
  <sub>Brain-Referenced In vivo-to-in vitro Developmental Guidance and Evaluation</sub><br>
  <sub>Open source under the <a href="LICENSE">MIT License</a>.</sub>
</p>

## Interested in trying BRIDGE?

We plan to offer limited early access after publication of the accompanying paper.
For research inquiries or to express interest in early access, contact the author
at [yxw391588@gmail.com](mailto:yxw391588@gmail.com).
