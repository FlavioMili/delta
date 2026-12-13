<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    variant?: 'indigo' | 'teal' | 'crimson' | 'neutral'
  }>(),
  {
    title: '',
    variant: 'indigo',
  },
)
</script>

<template>
  <aside class="ft-callout" :class="`ft-callout--${variant}`">
    <span v-if="title" class="ft-callout-title">{{ title }}</span>
    <span class="ft-callout-body">
      <slot />
    </span>
  </aside>
</template>

<style scoped>
.ft-callout {
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
  border-left: 3px solid var(--ft-accent);
  border-radius: 3px;
  padding: 0.7rem 1rem;
  margin: 0.85rem 0;
  font-size: 0.94rem;
  line-height: 1.5;
  color: var(--ft-ink);
}

.ft-callout--indigo {
  border-left-color: var(--ft-accent);
}

.ft-callout--teal {
  border-left-color: var(--ft-accent);
}

.ft-callout--crimson {
  border-left-color: var(--ft-accent);
}

.ft-callout--neutral {
  border-left-color: var(--ft-accent);
}

.ft-callout-title {
  display: inline;
  font-weight: 600;
  color: var(--ft-ink);
  margin-right: 0.45rem;
}

.ft-callout-title::after {
  content: '—';
  margin-left: 0.45rem;
  color: var(--ft-ink-subtle);
  font-weight: 400;
}

.ft-callout-body {
  display: inline;
  color: var(--ft-ink-muted);
}

.ft-callout-body :deep(p) {
  display: inline;
  margin: 0;
}
</style>
