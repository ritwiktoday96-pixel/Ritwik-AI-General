#!/usr/bin/env python3
"""Deterministic metrics for a LinkedIn post. Usage: analyze_post.py <file|-> ; prints JSON."""
import json
import re
import sys

BUZZWORDS = ["leverage", "synergy", "disrupt", "game-changer", "game changer", "unlock"]
AI_TELLS = [
    "in today's rapidly evolving", "it's important to note", "it is important to note",
    "moral of the story", "that's the power of", "let's dive in", "in conclusion",
    "excited to share", "thrilled to share", "happy to share", "delve", "navigating the",
    "ever-evolving", "in the realm of",
]
EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
SEE_MORE_MOBILE, SEE_MORE_DESKTOP = 140, 210  # practitioner approximations


def syllables(word):
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return 0
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    return max(1, len(re.findall(r"[aeiouy]{1,2}", w)))


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "-"
    text = sys.stdin.read() if src == "-" else open(src, encoding="utf-8").read()
    text = text.replace("hashtag#", "#").strip()

    lines = [l.strip() for l in text.splitlines()]
    content_lines = [l for l in lines if l]
    words = re.findall(r"[A-Za-z0-9'’%₹$.-]+", text)
    words = [w for w in words if re.search(r"[A-Za-z0-9]", w)]
    sentences = [s for s in re.split(r"[.!?]+[\s\n]+|\n+", text) if re.search(r"[A-Za-z]", s)]

    # paragraphs = blocks separated by blank lines; length in lines
    paras, cur = [], 0
    for l in lines:
        if l:
            cur += 1
        elif cur:
            paras.append(cur)
            cur = 0
    if cur:
        paras.append(cur)

    n_words = len(words) or 1
    n_sent = len(sentences) or 1
    n_syl = sum(syllables(w) for w in words)
    flesch = round(206.835 - 1.015 * (n_words / n_sent) - 84.6 * (n_syl / n_words), 1)

    wpl = [len(re.findall(r"\S+", l)) for l in content_lines]
    lower = text.lower()
    hook = content_lines[0] if content_lines else ""
    hook2 = " ".join(content_lines[:2])

    result = {
        "word_count": len(words),
        "char_count": len(text),
        "line_count": len(content_lines),
        "hook_line": hook,
        "hook_word_count": len(hook.split()),
        "hook_char_count": len(hook),
        "visible_before_see_more_mobile": text[:SEE_MORE_MOBILE],
        "visible_before_see_more_desktop": text[:SEE_MORE_DESKTOP],
        "hook_fits_mobile_cutoff": len(hook2) <= SEE_MORE_MOBILE,
        "starts_with_I": bool(re.match(r"^I\b", hook)),
        "flesch_reading_ease": flesch,
        "avg_words_per_line": round(sum(wpl) / len(wpl), 1) if wpl else 0,
        "max_words_per_line": max(wpl) if wpl else 0,
        "longest_paragraph_lines": max(paras) if paras else 0,
        "word_count_in_150_250": 150 <= len(words) <= 250,
        "has_ps": bool(re.search(r"^\s*P\.?\s?S\.?", text, re.M)),
        "hashtags": re.findall(r"#\w+", text),
        "emoji_count": len(EMOJI_RE.findall(text)),
        "banned_buzzwords": [b for b in BUZZWORDS if re.search(r"\b" + re.escape(b) + r"\b", lower)],
        "ai_tell_phrases": [p for p in AI_TELLS if p in lower.replace("’", "'")],
        "numbers_found": re.findall(r"\b\d[\d,.]*\s?%?|₹\s?\d[\d,.]*", text),
        "question_count": text.count("?"),
        "ends_with_question": bool(content_lines) and content_lines[-1].rstrip().endswith("?"),
        "source_markers": re.findall(r"(?i)\b(according to|source:|study|report|survey|research|data from)\b", text),
        "quote_marks": len(re.findall(r"[\"“”]", text)) // 2,
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
