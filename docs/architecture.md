# Damage review architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Inspectors sorted hundreds of photos by hand. A tuned vision model finds likely damage, scores it and sends the doubtful or serious ones to an inspector.

```mermaid
flowchart LR
  S0["Photo uploaded"] --> S1
  S1["Check focus"] --> S2
  S2["Find damage"] --> S3
  S3["Score it"] --> S4
  S4["Route"] --> S5
  S5["Learn from reviews"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **model confidence** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Blurry photos get no result
- Structural findings always reach an inspector
- Reviewed photos become training examples

## Integration boundary

The broader architecture involves PyTorch, TorchVision, OpenCV, Faster R-CNN, CUDA, FastAPI, Docker, MLflow. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
