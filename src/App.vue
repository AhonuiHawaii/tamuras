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
  import CateringBento from '@/views/catering/Catering-Bento.vue'
  import CateringDailySchedule from '@/views/catering/Catering-DailySchedule.vue'
  import CateringEvents from '@/views/catering/Catering-Events.vue'
  import CateringSpecialEvents from '@/views/catering/Catering-SpecielEvents.vue'
  import Contact from '@/views/Contact.vue'
  import Home from '@/views/Home.vue'
  import WeeklyMain from '@/views/weekly/Weekly-Main.vue'
  import WeeklyRewards from '@/views/weekly/Weekly-Rewards.vue'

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
    '/savings': WeeklyMain,
    '/rewards': WeeklyRewards,
    '/deli/bento': CateringBento,
    '/deli/events': CateringEvents,
    '/deli/special-events': CateringSpecialEvents,
    '/deli/schedule': CateringDailySchedule,
    '/contact': Contact,
  }

  const view = computed(() => views[path.value] ?? Home)
</script>
