<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  author?: string
  affiliation?: string
  event?: string
  date?: string
}>()

const { $frontmatter, $slidev } = useSlideContext()

const authorText = computed(
  () => props.author || $frontmatter?.author || $slidev.configs.author || '',
)
const affiliationText = computed(() => props.affiliation || $frontmatter?.affiliation || '')
const eventText = computed(() => props.event || $frontmatter?.event || '')
const dateText = computed(() => props.date || $frontmatter?.date || '')

const hasMeta = computed(
  () => Boolean(authorText.value || affiliationText.value || eventText.value || dateText.value),
)
</script>

<template>
  <div class="slidev-layout ft-cover">
    <div class="ft-cover-main">
      <slot />
    </div>

    <footer v-if="hasMeta" class="ft-cover-footer">
      <div class="ft-cover-speaker">
        <span v-if="authorText" class="ft-cover-author">{{ authorText }}</span>
        <span v-if="affiliationText" class="ft-cover-affiliation">{{ affiliationText }}</span>
      </div>
      <div class="ft-cover-event">
        <span v-if="eventText" class="ft-cover-event-name">{{ eventText }}</span>
        <span v-if="dateText" class="ft-cover-date">{{ dateText }}</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.ft-cover {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 3rem 4rem 2.75rem 4.75rem;
  background: var(--ft-dark);
  color: var(--ft-on-dark);
}

.ft-cover::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 12px;
  background: var(--ft-accent);
}

/* Title fills the top half and sits on the midline; subtitle starts just below it */
.ft-cover-main {
  position: absolute;
  inset: 1.5rem 4rem 0 4.75rem;
  height: calc(50% - 1.5rem + 0.2rem);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.ft-cover-main :deep(h1) {
  font-size: 4.6rem;
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: -0.005em;
  color: var(--ft-on-dark);
  text-wrap: balance;
  margin: 0;
}

.ft-cover-main :deep(h1 + p) {
  position: absolute;
  top: calc(100% + 0.9rem);
  left: 0;
  font-size: 1.22rem;
  line-height: 1.48;
  color: var(--ft-on-dark-accent);
  max-width: 42rem;
  margin-bottom: 0;
  padding-left: 0.9rem;
  border-left: 2px solid var(--ft-on-dark-line);
}

.ft-cover-footer {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  padding-top: 1.15rem;
  border-top: 1px solid rgba(255, 196, 107, 0.18);
}

.ft-cover-speaker,
.ft-cover-event {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.ft-cover-event {
  text-align: right;
  font-family: var(--ft-font-sans);
}

.ft-cover-author {
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--ft-on-dark);
}

.ft-cover-affiliation {
  font-size: 0.84rem;
  color: var(--ft-on-dark-muted);
}

.ft-cover-event-name {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--ft-on-dark-muted);
}

.ft-cover-date {
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  color: var(--ft-on-dark-muted);
}
</style>
