<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
  as?: string
}

const props = withDefaults(defineProps<Props>(), {
  as: 'h3',
  class: ''
})
</script>

<template>
  <component
    :is="as"
    :class="cn('text-xl font-bold leading-snug tracking-tight text-slate-900', props.class)"
  >
    <slot />
  </component>
</template>
