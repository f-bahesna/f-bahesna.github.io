<template>
  <header class="sticky top-0 z-10 border-b border-line bg-surface">
    <nav class="shell flex h-14 items-center justify-between" aria-label="Main">
      <router-link to="/" class="font-serif text-xl font-bold">Frada</router-link>
      <div class="flex items-center gap-1 text-sm sm:gap-3 sm:text-base">
        <router-link v-for="link in links" :key="link.label" :to="link.to"
          class="px-1.5 py-2 text-muted transition-colors hover:text-ink">{{ link.label }}</router-link>
        <Toogle :mode="mode" @toggle="$emit('toggle')" />
      </div>
    </nav>
  </header>
</template>

<script>
import Toogle from "./Toogle.vue";
export default {
  name: "Navbar",
  components: { Toogle },
  props: ['mode'],
  emits: ['toggle'],
  data() {
    return {
      links: [
        { label: 'Projects', to: { path: '/', hash: '#portfolio' } },
        { label: 'Articles', to: { path: '/', hash: '#articles' } },
        { label: 'About', to: { name: 'About' } },
      ]
    }
  }
}
</script>
