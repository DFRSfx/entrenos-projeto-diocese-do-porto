<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <div
    :class="
      cn(
        'rounded-xl border border-slate-200/80 bg-white text-slate-900 shadow-xs transition-shadow',
        props.class
      )
    "
  >
    <slot />
  </div>
</template>
