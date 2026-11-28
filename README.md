# Squeeze screenshots into the smallest PNG

[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/AllisonMuse/png-squeeze/rank.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/AllisonMuse/png-squeeze/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)

An entry for [make.fun's "Squeeze screenshots into the smallest PNG, 27 November 2026" bounty](https://make.fun/bounty/png-squeeze-01-run-20261127) ($100, 50 places paid). A lossless PNG encoder written from scratch: colour-type reduction (palette/grey/RGB/RGBA with tRNS), per-scanline filter search, and a best-of finish between tuned zlib level-9 runs and a custom lazy-LZ77 + dynamic-Huffman DEFLATE. Practice-set score 710,430 vs the house baseline's ~420,375.

## Safety

Every output PNG is decoded and compared pixel-for-pixel to the input; on any mismatch it falls back to the zlib stream.
