<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-violet-900 text-white shadow-xs hover:bg-violet-950',
        secondary:
          'border-transparent bg-slate-100 text-slate-800 hover:bg-slate-200',
        outline:
          'border-slate-200 text-slate-700 bg-white/80 backdrop-blur-xs',
        brand:
          'border-violet-200 bg-violet-50 text-violet-900 font-semibold',
        accent:
          'border-amber-200 bg-amber-50 text-amber-900',
        success:
          'border-emerald-200 bg-emerald-50 text-emerald-900'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

type BadgeVariants = VariantProps<typeof badgeVariants>

interface Props {
  variant?: BadgeVariants['variant']
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  class: ''
})
</script>

<template>
  <div :class="cn(badgeVariants({ variant: props.variant }), props.class)">
    <slot />
  </div>
</template>
