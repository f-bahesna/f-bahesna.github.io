<template>
  <section id="articles" class="border-t border-line py-8">
    <div class="shell">
      <div class="flex items-baseline justify-between gap-4">
        <h2 class="section-title">Articles</h2>
        <a :href="profileUrl" target="_blank" rel="noopener" class="text-link py-2 text-sm">All on Medium</a>
      </div>

      <ul v-if="loading" class="mt-3 divide-y divide-line" aria-label="Loading articles">
        <li v-for="i in 6" :key="i" class="py-3">
          <div class="h-6 w-2/3 rounded bg-line"></div>
        </li>
      </ul>

      <p v-else-if="!articles.length" class="mt-3 text-muted">
        Articles could not be loaded here. You can read them on Medium instead.
      </p>

      <ul v-else class="mt-3 divide-y divide-line">
        <li v-for="article in articles" :key="article.link">
          <a :href="article.link" target="_blank" rel="noopener"
            class="group grid gap-x-6 py-3 sm:grid-cols-[9rem_1fr]">
            <time :datetime="isoDate(article.pubDate)" class="text-sm text-muted sm:pt-0.5">{{ formatDate(article.pubDate) }}</time>
            <h3 class="font-medium group-hover:text-accent group-hover:underline underline-offset-4">{{ article.title }}</h3>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import { ref, onMounted } from 'vue'

const FEED_URL = 'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@fradabahesna'

export default {
  name: 'MediumArticles',
  setup() {
    const articles = ref([])
    const loading = ref(true)

    const fetchArticles = async () => {
      try {
        const response = await fetch(FEED_URL)
        const data = await response.json()
        if (data.status === 'ok') {
          articles.value = data.items.slice(0, 6)
        }
      } catch (error) {
        console.error('Error fetching Medium articles:', error)
      } finally {
        loading.value = false
      }
    }

    // The feed returns UTC dates as "2026-08-09 14:41:39".
    const isoDate = (date) => `${date.replace(' ', 'T')}Z`
    const formatDate = (date) =>
      new Date(isoDate(date)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

    onMounted(fetchArticles)

    return { articles, loading, isoDate, formatDate, profileUrl: 'https://medium.com/@fradabahesna' }
  }
}
</script>
