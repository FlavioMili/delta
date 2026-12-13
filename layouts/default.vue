<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  section?: string
}>()

const { $frontmatter } = useSlideContext()

const sectionText = computed(() => props.section || $frontmatter?.section || '')
</script>

<template>
  <div class="slidev-layout ft-default">
    <div class="ft-default-content">
      <slot />
    </div>
    <SlideFooter :section="sectionText" />
  </div>
</template>

<style scoped>
.ft-default {
  height: 100%;
  padding: 2.25rem 3.5rem 3.5rem;
  display: flex;
  flex-direction: column;
  background: var(--ft-bg);
}

.ft-default-content {
  flex: 1 1 auto;
  min-height: 0;
}

.ft-default-content :deep(> h1:first-child) {
  padding-bottom: 0.6rem;
  margin-bottom: 1.1rem;
  border-bottom: 1px solid var(--ft-border);
}

.ft-default-content :deep(> h1:first-child + p) {
  margin-top: -0.35rem;
  margin-bottom: 1.15rem;
}
</style>
