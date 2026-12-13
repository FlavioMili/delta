<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const props = defineProps<{
  section?: string
}>()

const { currentPage, total } = useNav()
const { $slidev } = useSlideContext()

const talkTitle = computed(() => $slidev.configs.title || '')
const author = computed(() => $slidev.configs.author || '')
const leftText = computed(() => {
  if (props.section && talkTitle.value && props.section !== talkTitle.value) {
    return `${talkTitle.value} — ${props.section}`
  }
  return props.section || talkTitle.value
})
const progress = computed(() => {
  if (!total.value) return 0
  return Math.min(100, Math.max(0, (currentPage.value / total.value) * 100))
})
</script>

<template>
  <footer class="ft-footer">
    <div class="ft-progress-track" aria-hidden="true">
      <div class="ft-progress-bar" :style="{ width: `${progress}%` }" />
    </div>
    <div class="ft-footer-inner">
      <div class="ft-footer-left">
        <span v-if="leftText" class="ft-footer-title">{{ leftText }}</span>
      </div>
      <div class="ft-footer-right">
        <span v-if="author" class="ft-footer-author">{{ author }}</span>
        <span v-if="author" class="ft-footer-sep" aria-hidden="true" />
        <span class="ft-footer-page">{{ currentPage }} / {{ total }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/*
 * Fixed size on every slide: Slidev's per-slide `zoom` scales the whole
 * layout, so undo it here (width × zoom, then scale by 1 / zoom).
 */
.ft-footer {
  position: absolute;
  left: 0;
  bottom: 0;
  z-index: 10;
  width: calc(100% * var(--slidev-slide-zoom-scale, 1));
  height: var(--ft-footer-height);
  scale: calc(1 / var(--slidev-slide-zoom-scale, 1));
  transform-origin: bottom left;
  display: flex;
  flex-direction: column;
  pointer-events: none;
  user-select: none;
  background: var(--ft-accent-band);
  font-family: var(--ft-font-sans);
}

.ft-progress-track {
  position: relative;
  width: 100%;
  height: 4px;
  flex: 0 0 auto;
  background: var(--ft-accent-pending);
}

.ft-progress-bar {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--ft-accent-progress);
  transition: width 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ft-footer-inner {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 0 3.5rem;
  font-size: 0.7rem;
  line-height: 1;
  color: var(--ft-ink-muted);
}

.ft-footer-left {
  min-width: 0;
}

.ft-footer-title {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: 0.02em;
}

.ft-footer-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.ft-footer-author {
  color: var(--ft-ink);
  font-weight: 500;
}

.ft-footer-sep {
  width: 1px;
  height: 0.85em;
  background: color-mix(in srgb, var(--ft-accent-ink) 45%, transparent);
}

.ft-footer-page {
  color: var(--ft-accent-ink);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
</style>
