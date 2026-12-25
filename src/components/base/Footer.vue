<template>
  <footer class="border-t border-line bg-surface py-6 text-sm text-muted">
    <div class="shell flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="max-w-md">
          "Bad programmers worry about the code. Good programmers worry about data structures and their relationships."
          Linus Torvalds
        </p>
        <p class="mt-2">Designed &amp; built from scratch with vue.js and caffeine by Frada</p>
      </div>
      <ul class="flex gap-5">
        <li v-for="link in links" :key="link.label">
          <a :href="link.url" target="_blank" rel="noopener" class="text-link inline-block py-2">{{ link.label }}</a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
  data() {
    return {
      links: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/fradabahesna' },
        { label: 'GitHub', url: 'https://github.com/f-bahesna' },
        { label: 'Twitter', url: 'https://twitter.com/bahesnanana' },
      ]
    }
  }
}
</script>
