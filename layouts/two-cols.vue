<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  ratio?: '1:1' | '3:2' | '2:3' | '5:7' | '7:5'
  divider?: boolean
  section?: string
}>()

const { $frontmatter } = useSlideContext()

const sectionText = computed(() => props.section || $frontmatter?.section || '')
const hasDivider = computed(() => props.divider ?? Boolean($frontmatter?.divider))

const gridTemplateColumns = computed(() => {
  const ratio = props.ratio || $frontmatter?.ratio || '1:1'
  switch (ratio) {
    case '3:2':
      return '3fr 2fr'
    case '2:3':
      return '2fr 3fr'
    case '5:7':
      return '5fr 7fr'
    case '7:5':
      return '7fr 5fr'
    default:
      return '1fr 1fr'
  }
})
</script>

<template>
  <div class="slidev-layout ft-two-cols">
    <div v-if="$slots.header" class="ft-two-cols-header">
      <slot name="header" />
    </div>

    <div
      class="ft-two-cols-grid"
      :class="{ 'ft-two-cols-grid--divided': hasDivider }"
      :style="{ gridTemplateColumns }"
    >
      <div class="ft-col ft-col-left">
        <slot />
      </div>
      <div class="ft-col ft-col-right">
        <slot name="right" />
      </div>
    </div>

    <SlideFooter :section="sectionText" />
  </div>
</template>

<style scoped>
.ft-two-cols {
  height: 100%;
  padding: 2.25rem 3.5rem 3.5rem;
  display: flex;
  flex-direction: column;
  background: var(--ft-bg);
}

.ft-two-cols-header {
  padding-bottom: 0.6rem;
  margin-bottom: 1.15rem;
  border-bottom: 1px solid var(--ft-border);
}

.ft-two-cols-header :deep(h1) {
  margin-bottom: 0.25rem;
}

.ft-two-cols-header :deep(h1 + p) {
  margin-top: 0.25rem;
  margin-bottom: 0;
}

.ft-two-cols-grid {
  flex: 1 1 auto;
  display: grid;
  gap: 2rem;
  align-items: start;
  min-height: 0;
}

.ft-two-cols-grid--divided {
  gap: 0;
}

.ft-two-cols-grid--divided .ft-col-left {
  padding-right: 1.5rem;
}

.ft-two-cols-grid--divided .ft-col-right {
  padding-left: 1.5rem;
  border-left: 1px solid var(--ft-border);
}

.ft-col {
  min-width: 0;
}
</style>
