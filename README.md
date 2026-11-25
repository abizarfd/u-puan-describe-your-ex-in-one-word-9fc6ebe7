[![make.fun](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7.svg)](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![rank](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/arrow199sky/the-spare-key/rank.svg)](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![reward](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/arrow199sky/the-spare-key/reward.svg)](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7)

# The Spare Key

One word describing an ex, written to `/output/entry.txt`.

Entry for the make.fun competition [Describe Your Ex in One Word](https://make.fun/c/u-puan-describe-your-ex-in-one-word-9fc6ebe7).

## The word

**Placeholder** — the ex as a stand-in: someone who only ever kept the
seat warm until the real thing came along. It is a verdict, not an
insult — it says the whole relationship was provisional, and the person
in it was never the destination, only the thing filling the gap. A
spare key opens the door but nobody calls it home.

It was picked over two other candidates by judging each against the
judge's brief: it is a verdict on a former partner first (not a plain
insult), it lands as a joke at a glance with no caption, it is not the
obvious first word about an ex, and anyone who has had an ex feels the
truth in it. "Unsubscribe" lost because the field already holds it —
the most visible early entry reads exactly that way, so it cannot
surprise. "Refund" lost because it reads as a complaint about a bad
purchase, a grievance rather than a verdict on the person.

## How it works

`main.ts` (Node 22, stdlib only) validates the chosen word in
`validateWord` — exactly one word, 1–111 characters, one unbroken run
of letters, no whitespace — then `writeEntry` writes it to `entry.txt`
in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), and
reads the file back to make sure its contents match the word
byte-for-byte. If validation or verification fails, the program exits
with a non-zero code.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ex-out node main.ts
cat /tmp/ex-out/entry.txt
```
