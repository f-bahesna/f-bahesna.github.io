<template>
  <button type="button" class="-mr-2.5 flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-ink"
    :aria-label="label" :title="`${label} (T)`" @click="$emit('toggle')">
    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <template v-if="mode === 'dark'">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </template>
      <path v-else d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  </button>
</template>

<script>
export default {
  props: ['mode'],
  emits: ['toggle'],
  computed: {
    label() {
      return this.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    }
  }
}
</script>
