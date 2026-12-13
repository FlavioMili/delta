---
theme: ./
colorSchema: light dark   # opens light; the ☾ button in the controls switches to dark
title: Delta
author: Flavio Milinanni
affiliation: A Slidev theme for technical talks
event: Theme showcase
date: "2026"
---

# Delta: a Slidev theme for technical talks

Graphite, violet and two sharp accents. Built for code, numbers and before/after stories.

---
layout: section
number: '01'
section: Type & colour
image: /contours.png
imagePosition: 50% 50%
caption: contour map in the theme palette
---

# Type & colour

Every colour has one job

---
layout: default
section: Type & colour
---

# A palette with roles

<div class="grid grid-cols-5 gap-3 mt-2">
  <div class="swatch" style="--c:#33312e"><b>Graphite</b><span>#33312e</span><em>dark slides, code, text</em></div>
  <div class="swatch" style="--c:#7d53de"><b>Violet</b><span>#7d53de</span><em>the theme: bars, emphasis</em></div>
  <div class="swatch light" style="--c:#d8cbef"><b>Lavender</b><span>#d8cbef</span><em>footer, chips, tables</em></div>
  <div class="swatch light" style="--c:#ffc46b"><b>Amber</b><span>#ffc46b</span><em>detail: “before”, removed</em></div>
  <div class="swatch light" style="--c:#d6ff79"><b>Lime</b><span>#d6ff79</span><em>detail: “after”, added</em></div>
</div>

- **Violet is the theme.** The left bar of title slides, the footer, inline `code`, the table gradient
- **Amber and lime are detail colours,** used only where something needs to stand out: code panels, diffs, the <mark>highlighter</mark>, section numbers. Amber means before / removed, lime after / added
- **Graphite carries structure.** Cover, section and end slides, and every code block

<style>
.swatch { display: flex; flex-direction: column; gap: 0.15rem; padding: 4.2rem 0.75rem 0.65rem; border-radius: 6px; background: var(--c); color: #f5f3ee; font-size: 0.8rem; line-height: 1.3; }
.swatch.light { color: #33312e; }
html.dark .swatch { box-shadow: inset 0 0 0 1px rgba(245, 243, 238, 0.14); }
.swatch b { font-family: var(--ft-font-display); font-weight: 400; font-size: 1.05rem; color: inherit; }
.swatch span { opacity: 0.8; font-variant-numeric: tabular-nums; }
.swatch em { font-style: normal; opacity: 0.8; }
</style>

---
layout: default
section: Type & colour
---

# Three fonts, three jobs

<div class="grid grid-cols-2 gap-10">
<div>

## Cal Sans for titles

### Rubik for everything you read

Body text is set in Rubik: friendly, open and legible at a distance.
JetBrains Mono appears **only** where text is code: `inline_code()` and code blocks.

- Lists use violet square markers
- Emphasis uses weight, not colour
- A <mark>lime highlighter</mark> is available for the one number that matters

</div>
<div>

Maths renders with KaTeX:

$$
S(p) = \frac{T_1}{T_p} \qquad E(p) = \frac{S(p)}{p}
$$

$$
\text{Amdahl:}\quad S(p) \le \frac{1}{(1 - f) + f/p}
$$

<Callout title="Tip" variant="indigo">
Headings with <code>inline code</code> keep the chip proportional to the title.
</Callout>

</div>
</div>

---
layout: default
section: Type & colour
---

# Tables that point at the result

Columns get a stronger violet towards the right, so the eye lands on the last column: usually the result.

| threads | 1 | 2 | 4 | 8 | speed-up |
|---|---|---|---|---|---|
| `static` | 2.60 s | 1.34 s | 0.695 s | 0.474 s | 5.5× |
| `dynamic,1` | 2.60 s | 1.31 s | 0.662 s | **0.372 s** | **7.0×** |
| `guided` | 2.61 s | 1.33 s | 0.671 s | 0.399 s | 6.5× |

Label/value tables can skip the header row: it is hidden automatically.

| | |
|---|---|
| instructions | 9.1 G · IPC 0.95 |
| time | **3.05 s** |

---
layout: section
number: '02'
section: Code
---

# Code

Night blocks, before/after panels and diffs

---
layout: default
section: Code · before / after
zoom: 0.8
---

# `<BeforeAfter>`: compare two versions

<BeforeAfter before-label="positional flags" after-label="explicit options">
<template #before>

```ts
async function fetchReport(
  id: string,
  force: boolean,
  silent: boolean,
) {
  if (!force && cache.has(id))
    return cache.get(id)
  return request(id, { silent })
}

await fetchReport('r-42', true, false)
```

| | |
|---|---|
| call site | unreadable |
| new option | breaks callers |

</template>
<template #after>

```ts
interface FetchOptions {
  cache?: 'prefer-cache' | 'network-only'
  errors?: 'throw' | 'suppress'
}

async function fetchReport(
  id: string,
  opts: FetchOptions = {},
) {
  if (opts.cache !== 'network-only' && cache.has(id))
    return cache.get(id)
  return request(id, opts)
}

await fetchReport('r-42', { cache: 'network-only' })
```

| | |
|---|---|
| call site | **self-documenting** |
| new option | **backwards compatible** |

</template>
</BeforeAfter>

---
layout: default
section: Code · diffs
zoom: 0.88
---

# Inline diffs

End a line with `// [!code ++]` or `// [!code --]`: the marker disappears and the line becomes an addition or a removal.

```c
for (i = 0; i < n; i++)
  for (j = 0; j < n; j++) {         // [!code --]
    acc = 0;                        // [!code --]
    for (k = 0; k < n; k++)         // [!code --]
      acc += A[i*n + k] * B[k*n + j]; // [!code --]
    C[i*n + j] = acc;               // [!code --]
  }                                 // [!code --]
  for (k = 0; k < n; k++) {         // [!code ++]
    const float a = A[i*n + k];     // [!code ++]
    for (j = 0; j < n; j++)         // [!code ++]
      C[i*n + j] += a * B[k*n + j]; // [!code ++]
  }                                 // [!code ++]
```

<Callout title="Same colours as the panels" variant="indigo">
Removed lines are amber like the “before” tab, added lines lime like the “after” tab.
</Callout>

---
layout: default
section: Code · magic move
---

# Step-by-step evolution

Unchanged tokens stay anchored while each edit tightens the contract.

````md magic-move
```ts
function parseBudget(raw: any) {
  if (!raw) return 0
  const n = Number(raw)
  return n > 0 ? n : 0
}
```
```ts
function parseBudget(raw: unknown): number | null {
  if (typeof raw !== 'string' && typeof raw !== 'number')
    return null
  const n = Number(raw)
  return Number.isFinite(n) && n > 0 ? n : null
}
```
```ts
type BudgetResult =
  | { ok: true, value: number }
  | { ok: false, reason: 'invalid-type' | 'non-positive' }

export function parseBudget(raw: unknown): BudgetResult {
  if (typeof raw !== 'string' && typeof raw !== 'number')
    return { ok: false, reason: 'invalid-type' }
  const value = Number(raw)
  if (!Number.isFinite(value) || value <= 0)
    return { ok: false, reason: 'non-positive' }
  return { ok: true, value }
}
```
````

---
layout: two-cols
ratio: '3:2'
divider: true
section: Code · line focus
---

::header::
# Spotlight lines without losing context

::default::

```ts {1-3|5-11|all}
export class BoundedCache<K, V> {
  private readonly items = new Map<K, V>()
  constructor(private readonly maxSize: number) {}

  set(key: K, value: V): void {
    if (this.items.has(key)) {
      this.items.delete(key)
    } else if (this.items.size >= this.maxSize) {
      const oldest = this.items.keys().next().value!
      this.items.delete(oldest)
    }
    this.items.set(key, value)
  }
}
```

::right::

1. **Lines 1–3: insertion-ordered storage**
   `Map` keeps insertion order, so it doubles as an LRU list.

2. <div v-click="1">

   **Lines 5–11: eviction**
   Re-inserting moves a key to the tail; otherwise the head is evicted.

   </div>

3. <div v-click="2">

   **Whole class: 14 lines**
   Small invariants are easy to check in a review.

   </div>

---
layout: default
section: Layout · zoom
zoom: 0.75
---

# Dense slides can zoom out, the footer stays put

This slide uses `zoom: 0.75` in its frontmatter. The content shrinks to fit; the footer and its progress bar keep exactly the same size as on every other slide.

| frontmatter | effect |
|---|---|
| `layout: cover · section · default · two-cols · statement · end` | the six layouts |
| `section: "Code · diffs"` | text shown in the footer |
| `image: /picture.png` + `caption:` | picture on the right of a section slide |
| `number: '02'` | small label above a section title |
| `zoom: 0.8` | fit more content, footer unaffected |
| `colorSchema: dark` | in the headmatter: the whole deck in dark mode |
| `colorSchema: light dark` | opens light, with a light/dark toggle in the controls |
| `signature: false` | on the `end` slide: hide the “Slidev theme · Delta” button |

<Callout title="Components" variant="indigo">
<code>&lt;BeforeAfter&gt;</code> for two-column comparisons, <code>&lt;Callout&gt;</code> for one key message per slide.
</Callout>

---
layout: default
section: Contribute
---

# Make it yours, then tell us

Delta is MIT-licensed. Both of these are very welcome.

<div class="grid grid-cols-2 gap-8 mt-4">
<div>

### Fork it

- Change the palette in `styles/theme.css`, swap the fonts, add layouts
- Keep the name or give your fork a new one
- Improvements that fit everyone? A pull request is welcome

</div>
<div>

### Add your talk to `TALKS.md`

Gave a talk with Delta (or a fork)? Get it listed, either way works:

- **Open an issue** with the talk title, event, date and links to the slides or recording
- **Open a pull request** adding one row to `TALKS.md`

</div>
</div>

<Callout title="Why it matters">
Every listed talk is a real example for the next speaker, and a link back to yours.
</Callout>

---
layout: statement
section: Takeaway
note: Every colour, font and line in this theme has exactly one job.
---

# “Simplicity is prerequisite for reliability.”

Edsger W. Dijkstra

---
layout: end
author: Flavio Milinanni
github: FlavioMili
linkedin: flaviomilinanni
website: flaviomi.li
---

# Thanks!

Use it, fork it, make talks with it, then add yours to <a href="https://github.com/FlavioMili/delta/blob/main/TALKS.md" target="_blank">TALKS.md</a>.
