# Damage detection from photos

Inspectors sorted hundreds of photos by hand. A tuned vision model finds likely damage, scores it and sends the doubtful or serious ones to an inspector.

**What it changes:** Problems are caught sooner, and inspectors look at the photos that matter.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/vision-inspection)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Photo uploaded"] --> S1
  S1["Check focus"] --> S2
  S2["Find damage"] --> S3
  S3["Score it"] --> S4
  S4["Route"] --> S5
  S5["Learn from reviews"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Accept the model at or above" set to 80% confidence:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| V-901 | Roof photo | Done | Report line added: hail damage | 91% meets the 80% bar |
| V-902 | Siding photo | Needs a person | Inspector picks: dent or shadow | 62% is under the 80% bar |
| V-903 | Blurry window photo | Stopped | Asked for a new photo | Focus score 18 is under 50, so no result is given |
| V-904 | Beam photo | Needs a person | Inspector alerted: structural crack | Structural findings always go to a person |
| V-905 | Door photo | Done | Report line added: no damage | 96% meets the 80% bar |

Move the slider on the page and the results change.

## Rules it never breaks

- Blurry photos get no result
- Structural findings always reach an inspector
- Reviewed photos become training examples

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used PyTorch, TorchVision, OpenCV, Faster R-CNN, CUDA, FastAPI, Docker, MLflow. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
