<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  note?: string
  section?: string
}>()

const { $frontmatter } = useSlideContext()

const noteText = computed(() => props.note || $frontmatter?.note || '')
const sectionText = computed(() => props.section || $frontmatter?.section || '')
</script>

<template>
  <div class="slidev-layout ft-statement">
    <div class="ft-statement-inner">
      <div class="ft-statement-body">
        <slot />
      </div>
      <p v-if="noteText" class="ft-statement-note">
        {{ noteText }}
      </p>
    </div>
    <SlideFooter :section="sectionText" />
  </div>
</template>

<style scoped>
.ft-statement {
  height: 100%;
  padding: 3rem 4.5rem 3.75rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--ft-bg);
}

.ft-statement-inner {
  max-width: 46rem;
  padding-left: 1.75rem;
  border-left: 4px solid var(--ft-accent);
}

.ft-statement-body :deep(h1) {
  font-size: 2.6rem;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: 0.005em;
  margin-bottom: 0.65rem;
}

.ft-statement-body :deep(h1 + p) {
  font-size: 1.14rem;
  color: var(--ft-ink-muted);
  margin-bottom: 0;
}

.ft-statement-note {
  margin-top: 1.25rem;
  font-size: 0.92rem;
  color: var(--ft-ink-subtle);
}
</style>
