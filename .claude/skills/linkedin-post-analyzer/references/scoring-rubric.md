# Scoring Rubric

Score every sub-criterion 0–10. Anchors: **0–3 weak · 4–6 average · 7–8 strong · 9–10 exceptional**. Always quote evidence.

---

## 1. Voice match (weight 25)

Compare against `voice-profile.md`.

| Sub-criterion | 9–10 looks like | 0–3 looks like |
|---|---|---|
| Structure | Clear Moment → People → Meaning → Open Door; ends with P.S. holding the most honest thought | Generic intro → listicle → moral; no P.S. |
| Rhythm | One sentence per line, 8–12 words, white space, short punchy fragments ("Not a flex. Just reps.") | Paragraph blocks, long compound sentences |
| Tone | Slightly-older-peer: confident, warm, direct, no preaching | Guru / hype / corporate press-release |
| Vocabulary | Plain, specific nouns; triads; natural Indian-English phrasing | Buzzwords, AI tells, emoji bullets (✨) |
| Authenticity | Specific, lived detail only Ritwik could write (biomechanics, content-marketer-building-AI, real numbers from his work) | Could be posted by anyone; fictional "Anish the founder" parables |

## 2. Hook strength (weight 20)

The hook = first 1–2 lines, i.e. the text visible before "…see more" (script field `visible_before_see_more`).

| Sub-criterion | What it measures | 9–10 | 0–3 |
|---|---|---|---|
| **Urgency** | Why read *now*? Cost of scrolling past. Time-sensitivity, loss, tension, a stake. | "Waiting is no longer neutral." — implies loss today | Evergreen, no stake ("Content is important.") |
| **Lucrativeness** | What does the reader gain? Clear, concrete payoff — money, time, skill, status, insight. | Specific, desirable outcome for the target persona ("Cut a 10-hour brief process to 40 minutes.") | No payoff or vague ("Some thoughts on AI.") |
| **Crispness** | Brevity + specificity + zero filler. | ≤ 12 words line 1, concrete nouns/numbers, no throat-clearing | "Still buzzing from…", "Excited to share…", hedges, > 25 words |

**See-more fit (modifier, ±1 on crispness):** +1 if the core tension lands inside `visible_before_see_more`; −1 if the hook is cut off mid-idea. The ~140/210-character cut-off figure is a widely cited practitioner approximation (mobile/desktop), not an official LinkedIn spec — *heuristic*.

Hook auto-penalties: starts with "I" (−3 crispness); opens with "Excited/Thrilled/Happy to share" (−3 urgency); hook is a question that can be answered "no" and abandoned (−2 urgency).

## 3. Readability (weight 15)

Base score from script metrics, then adjust ±2 for scannability judgement.

| Metric | 10 | 7 | 4 | 1 |
|---|---|---|---|---|
| Flesch Reading Ease | ≥ 70 | 60–69 | 50–59 | < 50 |
| Avg words per line | ≤ 12 | 13–16 | 17–22 | > 22 |
| Longest paragraph (lines) | ≤ 2 | 3 | 4 | ≥ 5 |
| Word count (target 150–250) | in range | ±20% | ±40% | beyond |

Readability = mean of the four, then ±2 for: logical flow, one idea per line, no jargon without explanation, hashtags ≤ 3 and at the end.

Flesch Reading Ease is a standard formula (Flesch, 1948); it is a proxy and under-rates short punchy fragments only slightly — still use it.

## 4. Audience relevance (weight 20)

Primary audience: content marketers, early-stage founders, AI builders, healthcare and SaaS professionals. Pillars: Practical AI Builder · Content Intelligence · The Mentor Layer · Human Performance · Building in Public.

| Sub-criterion | 9–10 | 0–3 |
|---|---|---|
| Persona fit | A named persona would self-identify in the first 3 lines | Nobody in particular |
| Pillar fit | Clearly one pillar, ideally bridges two (e.g. biomechanics × productivity) | Off-pillar or event/networking-only |
| Pain/payoff specificity | Names a real struggle and a usable takeaway | Abstract motivation ("Consistency is key") |
| Engagement door | Ends with a genuine question/invitation that the persona can answer from experience | No door, or "Agree?" |

## 5. AEO / GEO / AIO relevance (weight 20)

Definitions used here:
- **AEO** (Answer Engine Optimisation): content that can be lifted as a direct answer to a question.
- **GEO** (Generative Engine Optimisation): content that LLM-based engines (ChatGPT, Perplexity, Gemini, Claude) are likely to cite or paraphrase.
- **AIO**: Google **AI Overviews** visibility. Google states AI Overviews use the same core ranking and quality systems as Search, with no special markup required — so a post must be (a) public and indexable, (b) helpful/people-first, and (c) clearly answer a searchable question.

Scope caveat: LinkedIn posts are partly gated and less consistently crawled than web pages. Treat this dimension as "how quotable and citation-ready is this post (and its repurposed blog/newsletter version)?", not a promise of AI visibility.

| Sub-criterion | 9–10 | 0–3 | Basis |
|---|---|---|---|
| Extractable claims | 1–2 self-contained, quotable sentences that answer a likely question without context ("A content brief is…") | Every line depends on the line before it | *heuristic* (AEO practice) |
| Evidence density | Specific statistics with a named source; a quotation from a named expert | No numbers, or unsourced numbers | **Princeton GEO study** — adding statistics, citations and quotations raised visibility in generative engine responses by up to ~40%; keyword stuffing did not help |
| Entity clarity | Named tools, frameworks, people, places, roles (Claude, n8n, "content brief", "biomechanics") — unambiguous | Pronouns and vague "this thing" | *heuristic* (entity-based search) |
| Query match | Post maps to a question someone actually asks ("how to…", "what is…", "X vs Y") — ideally stated in the post | No identifiable query | *heuristic* (AEO practice) |
| Author signal | Clear first-hand experience/credential tied to the claim ("I've built 12 agents as a non-CS content marketer") | No expertise signal | Google's E-E-A-T guidance (experience, expertise) |
| Google AIO fit | Searchable topic phrase appears in the first line (public LinkedIn post pages typically use the opening text as the page title — *heuristic*); post is public; answers one query fully | Hook is pure tease with no topic words; tag-list/thank-you post | Google Search Central, "AI features and your website" + *heuristic* |

Penalise: unsourced stats (−2 evidence density — also a credibility risk), clickbait with no answer (−2 extractable claims).

---

## Evidence base

| Source | What it supports | Confidence |
|---|---|---|
| Aggarwal et al., "GEO: Generative Engine Optimization", KDD 2024 (Princeton/IIT Delhi) — arxiv.org/abs/2311.09735 | Statistics, citations, quotations improve visibility in generative engines; keyword stuffing doesn't | Peer-reviewed |
| Google Search Central — "Creating helpful, reliable, people-first content" (E-E-A-T) | Author experience/expertise signals | Official guidance |
| Google Search Central — "AI features and your website" (developers.google.com/search/docs/appearance/ai-features) | AI Overviews use standard Search eligibility; no special optimisation required | Official guidance |
| Flesch Reading Ease formula (Flesch, 1948) | Readability metric | Standard |
| charlie947/social-media-skills `post-scorer` (GitHub) | Prior art: 5-criteria 1–10 scorer with hook + voice-file matching | Reference design only |
| See-more cut-off (~140 mobile / ~210 desktop chars), hook formulas, LinkedIn formatting norms | Hook and readability heuristics | *Heuristic* — practitioner consensus, not official |
