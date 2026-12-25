<template>
  <div class="shell py-8 sm:py-12">
    <h1 class="font-serif text-3xl font-bold sm:text-4xl">Hi, I'm Frada</h1>
    <p class="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
      A Fullstack AI Engineer passionate about Web Development, Microservices, and Domain-Driven Design (DDD).
      I believe great software should be simple, reliable, and easy to grow.
    </p>

    <h2 class="section-title mt-8">Work experience</h2>
    <ol class="mt-3 divide-y divide-line border-y border-line">
      <li v-for="exp in experiences" :key="exp.id" class="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[9rem_1fr]">
        <p class="text-sm font-medium text-muted sm:pt-0.5">{{ exp.year }}</p>
        <div>
          <h3 class="font-semibold">{{ exp.role }}, {{ exp.company }}</h3>
          <p class="text-sm text-muted">{{ exp.location }}</p>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed">{{ exp.description }}</p>
        </div>
      </li>
    </ol>

    <a href="https://www.linkedin.com/in/fradabahesna" target="_blank" rel="noopener"
      class="mt-6 inline-block rounded-md bg-blue-700 px-5 py-2.5 font-medium text-white transition-colors hover:bg-blue-800">Get in touch</a>
  </div>
</template>

<script>
export default {
  name: "About",
  data() {
    return {
      experiences: [
        {
          id: 1,
          year: "Present",
          company: "Inosoft",
          location: "Remote - Surabaya",
          role: "Middle Golang Backend Engineer",
          description: "Build the Go and PostgreSQL backend of a supply chain platform for oil and gas pipe, from demand planning to warehouse stock counts, transfers, and scrap handling. Fixed race conditions behind duplicate stock counts, cut redundant queries in stock transactions, and rolled out role-based access control across core modules."
        },
        {
          id: 2,
          year: "Recent",
          company: "Strategic Asia Pte Ltd",
          location: "Remote - Singapore",
          role: "Full Stack Engineer",
          description: "High-impact, 3-month project-based contract. Designed and scaled end-to-end project systems, collaborating closely with the Solution Architect, product, and business teams to deliver scalable, high-performance, and maintainable solutions across the stack."
        },
        {
          id: 3,
          year: "2020 - 2025",
          company: "Ammana.id",
          location: "Remote - South Jakarta",
          role: "Backend Developer",
          description: "Worked for about five years. Explored deeper how Laravel can be customized for different business needs. Learned about clean code, design patterns, and how to make systems more efficient and scalable."
        },
        {
          id: 4,
          year: "2019 - 2020",
          company: "Koinworks.com",
          location: "Yogyakarta",
          role: "Junior Backend Software Engineer",
          description: "Began career here. Contributed to develop Backoffice project, building internal tools and features using Laravel, Jquery and PostgreSQL. Collaborated with product managers and connected data from Core API."
        }
      ]
    }
  }
}
</script>
