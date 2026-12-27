# The Song on Repeat in Your Headphones the Longest

[![make.fun · u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/qsc985/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/qsc985/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)

A make.fun one-line entry: a deterministic Node program (pure stdlib, no network) that writes the song-on-repeat line to `entry.txt`, validating it is one line, has no double spaces, and fits the 1–200 character gate including the trailing newline.

> 'Holocene' by Bon Iver, three winters on the night bus with one earbud dying, rewinding for the crack in 'I was not magnificent' before my stop.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt` when `/output` exists (the grader sandbox), otherwise `./output/entry.txt` relative to the current working directory, and prints the line with its character count.
