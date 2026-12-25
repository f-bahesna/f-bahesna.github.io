<template>
  <div class="app flex min-h-screen flex-col bg-page font-sans text-ink" :class="mode">
    <Navbar :mode="mode" @toggle="toggle" />
    <main class="flex-1">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script>
import Navbar from "./components/base/Navbar.vue";
import Footer from "./components/base/Footer.vue";
export default {
  components: { Navbar, Footer },
  data() {
    return {
      mode: localStorage.getItem("display") ?? "light"
    }
  },
  created() {
    window.addEventListener('keyup', this.keyPress)
  },
  beforeUnmount() {
    window.removeEventListener('keyup', this.keyPress)
  },
  methods: {
    keyPress(e) {
      if (e.key === 't' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        this.toggle()
      }
    },
    toggle() {
      this.mode = this.mode === "dark" ? "light" : "dark"
      localStorage.setItem("display", this.mode)
    }
  }
}
</script>
