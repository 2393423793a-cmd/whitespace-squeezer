# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/2393423793a-cmd/whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/2393423793a-cmd/whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Entry for the make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36

`main.ts` reads the single `/input/<id>.in` file and writes
`/output/<id>.out`: every run of spaces/tabs between other characters of a
line becomes one space, runs at line starts/ends are removed, and LF line
structure is preserved exactly. One byte-class table pass over the input
buffer, two bytes at a time, with a run-skipping loop for blank-heavy
inputs.
