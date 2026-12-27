<template>
  <section class="shell flex items-start justify-between gap-5 py-8 sm:items-center sm:py-12">
    <div class="min-w-0">
      <h1 class="font-serif text-3xl font-bold sm:text-5xl">Hi! I'm Frada</h1>
      <p class="mt-2 text-lg font-medium sm:text-xl">Software Engineer | 6+ years in Fintech & Backend Systems</p>
      <p class="mt-1 max-w-xl text-muted">
        Currently working using Golang as a Middle Backend Engineer at Inosoft, Indonesia.
        Passionate about Web Development, Microservices, and Domain-Driven Design (DDD).
      </p>
      <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href="https://www.linkedin.com/in/fradabahesna" target="_blank" rel="noopener"
          class="rounded-md bg-blue-700 px-5 py-2.5 font-medium text-white transition-colors hover:bg-blue-800">Get in touch</a>
        <router-link :to="{ name: 'About' }" class="text-link py-2.5">Work experience</router-link>
      </div>
    </div>
    <img src="https://res.cloudinary.com/jadikaya-9/image/upload/c_fill,g_face,w_400,h_480,q_auto,f_auto/v1654046018/fbahesna/frada_plpkkn.jpg"
      alt="Portrait of Frada" width="400" height="480"
      class="h-auto w-20 shrink-0 rounded-md bg-line sm:w-44">
  </section>
</template>

<script>
export default {
  name: "Hero"
}
</script>
