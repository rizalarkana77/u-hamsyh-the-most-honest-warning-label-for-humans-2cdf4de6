# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rizalarkana77/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rizalarkana77/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the make.fun competition "The Most Honest Warning Label for Humans":
one warning label for the human box, one plain-text line, max 25 words —
funny, painfully accurate, and instantly recognisable.

## The entry

> Warning: brain reads the instructions only after assembling the furniture wrong.

80 characters, 11 words, plain ASCII, single line, no trailing newline.

## Why this label works

- **Reads as a warning for humans.** It starts with "Warning:" and describes a
  defect shipped inside the box: a brain with a known usage order problem.
- **Painfully accurate.** The manual is consulted only after the build fails;
  the extra screws are discovered at the end, not the beginning.
- **Recognisable.** Everyone has assembled flat-pack furniture with one panel
  backwards and blamed the diagram. The label names that exact moment.
- **Short enough to be a label.** Eleven words fit on the box; the joke lands
  before the reader has time to deny it.

## How to verify

Run the entry program (Node 22, standard library only):

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

The program writes the label to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then validates
the competition gate on a byte-level read-back: 1–180 characters, at most 25
words, plain ASCII only, single line, not whitespace-only, and the file bytes
must equal the label exactly (no trailing newline). Any gate failure throws an
error instead of silently writing a bad entry. Running it twice produces
byte-identical output (sha256 `27454b452edf6c1e8da080fea1d6dbc7a9f084179ef70ed1271e6686275475ed`).

## License

MIT — see [LICENSE](LICENSE).
