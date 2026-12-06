<template>
  <v-app>
    <Header :active="path" />

    <v-main>
      <component :is="view" />
    </v-main>

    <Footer />
  </v-app>
</template>

<script setup>
  import { computed, onMounted, onUnmounted, ref } from 'vue'
  import Footer from '@/components/Footer.vue'
  import Header from '@/components/Header.vue'
  import AboutCareers from '@/views/about/About-Careers.vue'
  import AboutMain from '@/views/about/About-Main.vue'
  import AboutPolicies from '@/views/about/About-Policies.vue'
  import Home from '@/views/Home.vue'

  // Current page, taken from the URL hash (e.g. "#/about" -> "/about")
  const path = ref('/')

  function syncPath () {
    path.value = window.location.hash.replace(/^#/, '') || '/'
  }

  onMounted(() => {
    syncPath()
    window.addEventListener('hashchange', syncPath)
  })

  onUnmounted(() => {
    window.removeEventListener('hashchange', syncPath)
  })

  // Pages that exist so far; anything else falls back to Home
  const views = {
    '/': Home,
    '/about': AboutMain,
    '/about/careers': AboutCareers,
    '/about/policies': AboutPolicies,
  }

  const view = computed(() => views[path.value] ?? Home)
</script>
