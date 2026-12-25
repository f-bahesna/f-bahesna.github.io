<template>
  <Hero />
  <Portfolio />
  <MediumArticles />
</template>

<script>
import Hero from "./page/Hero.vue";
import Portfolio from "./Portfolio.vue";
import MediumArticles from "./MediumArticles.vue";
export default {
  name: "Home",
  components: { Hero, Portfolio, MediumArticles }
}
</script>
