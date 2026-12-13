<script setup lang="ts">
withDefaults(
  defineProps<{
    beforeLabel?: string
    afterLabel?: string
  }>(),
  {
    beforeLabel: 'Before',
    afterLabel: 'After',
  },
)
</script>

<template>
  <div class="ft-before-after">
    <div class="ft-ba-col ft-ba-col--before">
      <div class="ft-ba-header ft-ba-header--before">{{ beforeLabel }}</div>
      <div class="ft-ba-content">
        <slot name="before" />
      </div>
    </div>

    <div class="ft-ba-col ft-ba-col--after">
      <div class="ft-ba-header ft-ba-header--after">{{ afterLabel }}</div>
      <div class="ft-ba-content">
        <slot name="after" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ft-before-after {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: start;
  margin-top: 0.4rem;
}

.ft-ba-col {
  min-width: 0;
}

.ft-ba-header {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--ft-font-display);
  font-size: 0.86rem;
  font-weight: 400;
  letter-spacing: 0.01em;
  line-height: 1;
  padding: 0.42rem 0.8rem 0.36rem;
  border-radius: 4px 4px 0 0;
  color: var(--ft-graphite);
}

.ft-ba-header::before {
  content: '';
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  flex: 0 0 auto;
  border: 1.5px solid var(--ft-graphite);
}

/* before: cream tab, empty dot · after: lime tab, filled dot */
.ft-ba-header--before {
  background: var(--ft-cream);
}

.ft-ba-header--after {
  background: var(--ft-lime);
}

.ft-ba-header--after::before {
  background: var(--ft-graphite);
}

.ft-ba-content :deep(.slidev-code-wrapper) {
  margin: 0 !important;
  border-top-left-radius: 0;
}

/* Code accents take the tab's colour: cream on the left, lime on the right.
   Matches Shiki's inline token colours (keywords, functions, literals). */
.ft-ba-col--before .ft-ba-content :deep(.slidev-code span:is([style*="#b99cf5" i], [style*="#d6ff79" i], [style*="#ffc46b" i])) {
  color: var(--ft-cream) !important;
}

.ft-ba-col--after .ft-ba-content :deep(.slidev-code span:is([style*="#b99cf5" i], [style*="#d6ff79" i], [style*="#ffc46b" i])) {
  color: var(--ft-lime) !important;
}
</style>
