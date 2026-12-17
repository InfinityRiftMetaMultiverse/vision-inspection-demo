# Damage review verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 50% confidence | 80% confidence | 95% confidence |
|---|---|---|---|---|
| V-901 | Roof photo | done | done | review |
| V-902 | Siding photo | done | review | review |
| V-903 | Blurry window photo | stop | stop | stop |
| V-904 | Beam photo | review | review | review |
| V-905 | Door photo | done | done | done |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **model confidence** panel fits.
2. Set **Accept the model at or above** to **95% confidence**. Confirm **V-901** shows “Inspector picks: hail damage or wear”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **80% confidence**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Send the uncertain dent classification to an inspector. Apply each setting, then compare the highlighted V-902 record with its corresponding card. Reset the batch before performing the next check.
