<template>
  <v-footer class="footer d-flex flex-column align-center justify-center ga-1 py-3" color="primary">
    <div class="d-flex ga-2">
      <v-btn
        v-for="link in links"
        :key="link.title"
        :aria-label="link.title"
        color="white"
        :href="link.href"
        :icon="link.icon"
        rel="noopener noreferrer"
        size="large"
        target="_blank"
        variant="text"
      />
    </div>

    <div class="text-label-small">{{ year }} - Tamura Super Market</div>
  </v-footer>
</template>

<script setup>
  const year = new Date().getFullYear()

  const links = [
    { title: 'Yelp', icon: 'mdi-yelp', href: 'https://www.yelp.com/biz/tamura-super-market-waianae-2' },
    { title: 'Facebook', icon: 'mdi-facebook', href: 'https://www.facebook.com/TamuraSuperMarket' },
    { title: 'Instagram', icon: 'mdi-instagram', href: 'https://www.instagram.com/tamurasupermarket/' },
  ]
</script>

<style scoped>
.footer {
  background-image: linear-gradient(to bottom, #5fc4c0, #3fb0ad);
}
</style>
