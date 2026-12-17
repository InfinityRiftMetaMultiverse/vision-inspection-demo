# Damage review contract

[Overview](../README.md) · [Rules](../rules.js)

## Accept the model at or above

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 50% confidence | 80% confidence | 95% confidence | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "V-901",
  "in": "Roof photo",
  "s": {
    "hail damage": 91,
    "wear": 7
  },
  "b": 140
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "V-901",
  "result": "done",
  "out": "Report line added: hail damage",
  "why": "91% meets the 80% bar"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
