<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  number?: string
  section?: string
  image?: string
  imagePosition?: string
  caption?: string
}>()

const { $frontmatter } = useSlideContext()

const sectionNumber = computed(() => props.number || $frontmatter?.number || '')
const sectionText = computed(() => props.section || $frontmatter?.section || '')
const imageSrc = computed(() => {
  const src = props.image || $frontmatter?.image || ''
  // `/picture.png` means public/picture.png: prefix the deploy base (e.g. GitHub Pages /repo/)
  return src.startsWith('/') && !src.startsWith('//')
    ? import.meta.env.BASE_URL + src.slice(1)
    : src
})
const imagePos = computed(() => props.imagePosition || $frontmatter?.imagePosition || 'center')
const captionText = computed(() => props.caption || $frontmatter?.caption || '')
</script>

<template>
  <div class="slidev-layout ft-section" :class="{ 'ft-section--image': imageSrc }">
    <figure v-if="imageSrc" class="ft-section-figure">
      <img :src="imageSrc" alt="" :style="{ objectPosition: imagePos }">
      <figcaption v-if="captionText">{{ captionText }}</figcaption>
    </figure>
    <div class="ft-section-inner">
      <div v-if="sectionNumber" class="ft-section-number">{{ sectionNumber }}</div>
      <div class="ft-section-body">
        <slot />
      </div>
    </div>
    <SlideFooter :section="sectionText" />
  </div>
</template>

<style scoped>
.ft-section {
  position: relative;
  height: 100%;
  padding: 3rem 4rem calc(var(--ft-footer-height) + 2rem) 4.75rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--ft-dark);
  color: var(--ft-on-dark);
  overflow: hidden;
}

.ft-section::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 12px;
  background: var(--ft-accent);
}

/* Title fills the top half and sits on the midline; subtitle starts just below it */
.ft-section-inner {
  position: absolute;
  top: 1.5rem;
  left: 4.75rem;
  right: 4rem;
  height: calc(50% - 1.5rem + 0.2rem);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.ft-section--image .ft-section-inner {
  right: calc(40% + 2.5rem);
}

.ft-section-body {
  position: relative;
}

.ft-section-number {
  font-family: var(--ft-font-sans);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  color: var(--ft-lime);
  margin-bottom: 0.65rem;
}

.ft-section-body :deep(h1) {
  font-size: 5.4rem;
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: -0.005em;
  text-wrap: balance;
  margin: 0;
  color: var(--ft-on-dark);
}

.ft-section-body :deep(h1 + p) {
  position: absolute;
  top: calc(100% + 0.9rem);
  left: 0;
  right: 0;
  font-size: 1.12rem;
  line-height: 1.5;
  color: var(--ft-on-dark-accent);
  margin-bottom: 0;
  padding-left: 0.9rem;
  border-left: 2px solid var(--ft-on-dark-line);
}

.ft-section-figure {
  position: absolute;
  top: 0;
  right: 0;
  bottom: var(--ft-footer-height);
  width: 40%;
  margin: 0;
}

.ft-section-figure::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 4px;
  background: var(--ft-on-dark-line);
  z-index: 1;
}

.ft-section-figure img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ft-section-figure figcaption {
  position: absolute;
  right: 0.9rem;
  bottom: 0.8rem;
  padding: 0.25rem 0.55rem;
  font-size: 0.68rem;
  letter-spacing: 0.03em;
  color: var(--ft-on-dark);
  background: rgba(51, 49, 46, 0.82);
  border-radius: 2px;
}
</style>
