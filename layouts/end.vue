<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  author?: string
  email?: string
  github?: string
  linkedin?: string
  website?: string
}>()

const { $frontmatter, $slidev } = useSlideContext()

const authorText = computed(
  () => props.author || $frontmatter?.author || $slidev.configs.author || '',
)

// Theme signature, bottom right; `signature: false` hides it
// (frontmatter only: Vue would turn an absent boolean prop into `false`)
const showSignature = computed(() => $frontmatter?.signature !== false)

// Accept just the handle (`FlavioMili`, `flaviomilinanni`, `flaviomi.li`) or a full URL
const pick = (key: 'email' | 'github' | 'linkedin' | 'website') =>
  String(props[key] || $frontmatter?.[key] || '').trim()
const strip = (v: string) => v.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '')
const tail = (v: string) => strip(v).split('/').filter(Boolean).pop() || ''

type Kind = 'github' | 'linkedin' | 'website' | 'email'
interface Link { kind: Kind, href: string, text: string }

const links = computed<Link[]>(() => {
  const out: Link[] = []
  const gh = pick('github')
  if (gh) out.push({ kind: 'github', href: `https://github.com/${tail(gh)}`, text: tail(gh) })
  const li = pick('linkedin')
  if (li) out.push({ kind: 'linkedin', href: `https://www.linkedin.com/in/${tail(li)}`, text: tail(li) })
  const web = pick('website')
  if (web) out.push({ kind: 'website', href: /^https?:/.test(web) ? web : `https://${strip(web)}`, text: strip(web) })
  const mail = pick('email').replace(/^mailto:/, '')
  if (mail) out.push({ kind: 'email', href: `mailto:${mail}`, text: mail })
  return out
})

// Brand marks: Simple Icons (CC0); globe and mail are plain line icons
const icons: Record<Kind, { path: string, stroke?: boolean }> = {
  github: { path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
  linkedin: { path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  website: { path: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c2.7 2.7 4 6.1 4 10s-1.3 7.3-4 10c-2.7-2.7-4-6.1-4-10s1.3-7.3 4-10z', stroke: true },
  email: { path: 'M3 5h18v14H3zM3 6l9 7 9-7', stroke: true },
}
</script>

<template>
  <div class="slidev-layout ft-end">
    <div class="ft-end-inner">
      <div class="ft-end-body">
        <slot />
      </div>

      <div v-if="authorText || links.length" class="ft-end-meta">
        <div v-if="authorText" class="ft-end-author">{{ authorText }}</div>
        <div v-if="links.length" class="ft-end-links">
          <a
            v-for="link in links"
            :key="link.kind"
            class="ft-end-link"
            :href="link.href"
            target="_blank"
            rel="noopener"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              :fill="icons[link.kind].stroke ? 'none' : 'currentColor'"
              :stroke="icons[link.kind].stroke ? 'currentColor' : 'none'"
              stroke-width="1.8"
              stroke-linejoin="round"
            >
              <path :d="icons[link.kind].path" />
            </svg>
            <span>{{ link.text }}</span>
          </a>
        </div>
      </div>
    </div>

    <a
      v-if="showSignature"
      class="ft-end-signature"
      href="https://github.com/FlavioMili/delta"
      target="_blank"
      rel="noopener"
    >
      <span class="ft-end-signature-made">Slidev theme</span>
      <span class="ft-end-signature-dot" aria-hidden="true">·</span>
      <span class="ft-end-signature-name">
        <span class="ft-end-signature-delta" aria-hidden="true">Δ</span>
        Delta
      </span>
      <svg class="ft-end-signature-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  </div>
</template>

<style scoped>
.ft-end {
  position: relative;
  height: 100%;
  padding: 3rem 4rem 3rem 4.75rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--ft-dark);
  color: var(--ft-on-dark);
}

.ft-end::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 12px;
  background: var(--ft-accent);
}

.ft-end-inner {
  max-width: 44rem;
}

.ft-end-body :deep(h1) {
  font-size: 2.9rem;
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: 0.005em;
  color: var(--ft-on-dark);
  margin-bottom: 0.65rem;
}

.ft-end-body :deep(h1 + p) {
  font-size: 1.14rem;
  color: var(--ft-on-dark-muted);
  margin-bottom: 0;
}

.ft-end-meta {
  margin-top: 2.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(216, 203, 239, 0.18);
}

.ft-end-author {
  font-size: 1rem;
  font-weight: 600;
  color: var(--ft-on-dark);
  margin-bottom: 0.9rem;
}

.ft-end-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

/* Pill buttons: lavender outline, fill on hover */
.slidev-layout .ft-end-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem 0.45rem 0.75rem;
  border: 1px solid rgba(216, 203, 239, 0.35);
  border-radius: 999px;
  background: rgba(216, 203, 239, 0.06);
  color: var(--ft-on-dark);
  font-family: var(--ft-font-sans);
  font-size: 0.84rem;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
}

.slidev-layout .ft-end-link:hover {
  background: var(--ft-on-dark-line);
  border-color: var(--ft-on-dark-line);
  color: var(--ft-graphite);
}

.ft-end-link svg {
  width: 1rem;
  height: 1rem;
  flex: 0 0 auto;
}

/* Theme signature: quiet until hovered */
.slidev-layout .ft-end-signature {
  position: absolute;
  right: 2.25rem;
  bottom: 1.6rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.6rem 0.35rem 0.75rem;
  border: 1px solid rgba(216, 203, 239, 0.22);
  border-radius: 999px;
  color: var(--ft-on-dark-muted);
  font-family: var(--ft-font-sans);
  font-size: 0.68rem;
  line-height: 1;
  text-decoration: none;
  transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
}

.ft-end-signature-name {
  font-family: var(--ft-font-display);
  font-size: 0.8rem;
  color: var(--ft-on-dark-line);
  transition: color 160ms ease;
}

.ft-end-signature-name {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.ft-end-signature-dot {
  opacity: 0.6;
}

.ft-end-signature-delta {
  /* Inter's Δ is close to equilateral; only this glyph is loaded (styles/index.ts) */
  font-family: 'Inter', var(--ft-font-sans);
  font-weight: 700;
  font-size: 0.78rem;
  line-height: 1;
}

.ft-end-signature-arrow {
  width: 0.75rem;
  height: 0.75rem;
}

.slidev-layout .ft-end-signature:hover {
  background: var(--ft-on-dark-line);
  border-color: var(--ft-on-dark-line);
  color: var(--ft-graphite);
}

.slidev-layout .ft-end-signature:hover .ft-end-signature-name {
  color: var(--ft-graphite);
}
</style>
