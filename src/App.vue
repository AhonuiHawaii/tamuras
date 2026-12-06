<template>
  <v-app>
    <Header active="/" />

    <v-main>
      <Home />
    </v-main>

    <Footer />
  </v-app>
</template>

<script setup>
  import Footer from '@/components/Footer.vue'
  import Header from '@/components/Header.vue'
  import Home from '@/views/Home.vue'
</script>
