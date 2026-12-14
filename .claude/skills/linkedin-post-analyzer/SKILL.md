---
name: linkedin-post-analyzer
user-invocable: true
description: "Use this skill whenever Ritwik pastes a LinkedIn post (his draft or someone else's) and asks to analyse, score, audit, review, rate, critique or 'check' it — e.g. 'score this post', 'is this hook strong?', 'does this sound like me?', 'how AEO/GEO-friendly is this?', 'rate my draft before I publish'. Scores 5 dimensions: voice match, hook strength (urgency, lucrativeness, crispness), readability, audience relevance, and AEO/GEO/AIO relevance, then gives line-level fixes and stronger hook options. Use this for evaluating existing posts; use the linkedin-post skill for writing new ones."
---

# LinkedIn Post Analyzer — Ritwik Raj

Scores a LinkedIn post out of 100 and tells Ritwik exactly what to fix before publishing.

## Inputs

- **Required:** the post text.
- **Optional:** intended pillar, target reader, goal (reach / leads / authority), and whether it is Ritwik's own post or a competitor's.
- If the post is a competitor's, skip the Voice Match score (mark `N/A`) and re-weight the rest proportionally.
- If the goal is unclear and changes the verdict, ask one short question. Otherwise assume **goal = authority + reach**.

## Step 1 — Run the deterministic checks

Save the post to a temp file and run the script that ships inside this skill's folder (works in Claude Code and Cowork):

```bash
python3 <this skill's folder>/scripts/analyze_post.py <post.txt>
```

It returns JSON with: word/character counts, hook text and length, the text visible before the "…see more" cut-off, Flesch Reading Ease, average/max words per line, longest paragraph, banned buzzwords, AI-tell phrases, hashtag count, whether a P.S. exists, whether it starts with "I", and counts of numbers, questions and named sources.

Use these numbers as evidence. Do not re-derive them by eye. If code execution is unavailable, estimate the same metrics manually and label them "estimated".

## Step 2 — Score the 5 dimensions

Read the rubric in `references/scoring-rubric.md` and the voice profile in `references/voice-profile.md`. Score each sub-criterion 0–10 using the anchors there. Every score must cite evidence (a quoted line or a script metric).

| # | Dimension | Weight | Sub-criteria |
|---|-----------|--------|--------------|
| 1 | Voice match | 25 | Structure, rhythm, tone, vocabulary, authenticity |
| 2 | Hook strength | 20 | Urgency, lucrativeness, crispness (+ see-more fit) |
| 3 | Readability | 15 | Script metrics + scannability |
| 4 | Audience relevance | 20 | Persona fit, pillar fit, pain/payoff specificity |
| 5 | AEO / GEO / AIO relevance | 20 | Extractable claims, evidence density, entity clarity, query match, author signal, Google AI Overviews fit |

**Dimension score** = mean of its sub-scores (0–10). **Total** = Σ(dimension score × weight ÷ 10), out of 100.

Verdict bands:
- **85–100 — Publish.**
- **70–84 — Publish after quick fixes.**
- **50–69 — Rework the weak dimension(s).**
- **< 50 — Rewrite.**

**Hard fails** (cap total at 60 regardless of score): starts with "I"; contains a banned buzzword; reads as AI-generated per the voice profile's red flags; touches an avoided topic (geopolitics, right-wing ideologies).

## Step 3 — Output (BLUF, Indian English, markdown)

```
**Verdict: <score>/100 — <band>.** <One line: the single biggest fix.>

| Dimension | Score | Why (evidence) |
|---|---|---|
| Voice match | x/10 | ... |
| Hook — urgency / lucrativeness / crispness | x / x / x | ... |
| Readability | x/10 | Flesch 72, avg 9 words/line, ... |
| Audience relevance | x/10 | ... |
| AEO/GEO/AIO | x/10 | ... |

**Top 3 fixes** (ordered by impact on score)
1. Line "<quote>" → "<rewrite>" — why.
2. ...
3. ...

**3 stronger hooks** (Bold Statement / Personal Moment / Direct Question — each ≤ 140 characters)

**AEO/GEO add-ons:** 1–2 lines that would make the post quotable by AI answers (a crisp definition, a sourced stat, a named framework).
```

Rules:
- Keep it short. No preamble, no recap of the post.
- Never invent stats, sources or performance predictions. If you suggest adding a stat, write `[add sourced stat: …]` instead of making one up.
- Do not predict reach/impressions. Scores measure quality against this rubric, not guaranteed performance.
- Offer a full rewrite only if total < 70, and only once — ask before writing it. If he says yes, hand off to the `linkedin-post` skill's voice rules.

## Step 4 — Optional

- **Compare mode:** if 2+ posts are pasted, score each and show one comparison table plus "what A does better than B".
- **Learning loop:** if Ritwik shares actual performance (impressions, comments, saves), note it against the scores and suggest an edit to `references/voice-profile.md` or the rubric weights. Do not edit those files without his approval.

## Sources behind the rubric

See the "Evidence base" section at the bottom of `references/scoring-rubric.md`. Treat anything marked *heuristic* as practitioner judgement, not proven fact.
