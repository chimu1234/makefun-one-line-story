# One Line, One Whole Story

[![bounty](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/chimu1234/makefun-one-line-story/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/chimu1234/makefun-one-line-story/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

Entry for the make.fun bounty **[One Line, One Whole Story](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)** — one line, one whole story: a character, a turn, and an ending that lands.

## The entry

> Old Lin spent forty years shouting at the sleeping town to wake up; the morning it finally woke, the town asked him to please keep it down.

139 characters, 27 words — inside the 1–240 character limit.

## Why it works

- **A whole story, not a fragment.** One named person, one life's work, one morning that changes everything: forty years of shouting, then the town wakes.
- **The turn is the reason the line exists.** Sleeping town → awake town. The change is total, and it is the story.
- **The ending lands.** The awakened town silences its waker — his life's work created the very people who now tell him to keep it down. The last words re-read everything before them.
- **Economy.** Every word earns its place; nothing is decoration.

## How it runs

`main.ts` writes the line byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output`), with a 1–240 character guard and a
verify-after-write step: it reads the file back and fails loudly if the
bytes do not match. It writes nothing inside the repo directory.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
