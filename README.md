# news-image-20261204 — The World, Friday 4 December 2026

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/willysaputra0505/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/willysaputra0505/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

Sum up 4 December 2026's world news in one image — a front-page broadsheet
modelled on the competition's top entries: a dark navy masthead, a "FRIDAY IN
NUMBERS" strip of 6 big stats, a "THE DAY IN UTC" timeline strip, 13 numbered
story cards with drawn scenes (the big cards carry a WHY IT MATTERS box), a
world map with 13 numbered pins, an "ALSO ON FRIDAY 4 DECEMBER" list of 19
more stories, and a footer with a DATE CHECK (8 items that are NOT 4 December,
so left out) plus a status legend. 32 stories across 6 continents, every story
dated 4 December 2026 with source and status (CONFIRMED / OFFICIAL / CLAIM /
TODAY).

v4 (5 Dec) builds on v3, which jumped 11,570 → 658/13,499 but stayed outside
the top 50. Fresh study of the live top 10 (#1, #2, #7, #8, #49, #50) found
the gaps: v3's scenes were drawn at small-card scale and left the big cards
mostly empty; v3 had no UTC timeline strip (winners #2/#7/#50 all have one);
its big 13 included Sarov + Nvidia-smuggled (the Senate hearing was 3 Dec)
instead of the consensus Woolworths 14M breach, Italy's 24-hour general
strike and Kampala's farewell to Chameleone; its DATE CHECK listed only 3
excluded items (winners list 7–8); its ALSO list had shaky items (Gaia,
Tiger Woods, TikTok/Senegal). v4 rewrites every scene to scale with the scene
box, adds the timeline strip, swaps to the consensus 13 (Kyiv, India, Hormuz,
Kim, Duterte, Papua, Sydney, Kospi, US payrolls, Woolworths, Italy strike,
Mercosur, Chameleone), expands the DATE CHECK to 8 items, audits the ALSO
list to 19 consensus items, and gives map pins a dark halo + collision
shifting. OpenAI moves to the ALSO list; Nvidia's Senate testimony moves to
the DATE CHECK as a 3 Dec exclusion. The 45-story dense grid stays dead.

`main.ts` copies the pre-drawn `entry.png` (1024×1024, deterministic) to
`$MAKEFUN_OUTPUT_DIR/entry.png`, verifying size, PNG magic bytes and the
1024×1024 IHDR dimensions.

Entry for the [news-image-20261204 bounty](https://make.fun/bounty/news-image-20261204) on make.fun.
