<template>
  <v-footer class="footer d-flex flex-column align-center justify-center ga-1 py-3" color="primary">
    <div class="d-flex ga-2">
      <v-btn
        v-for="link in links"
        :key="link.title"
        :aria-label="link.title"
        color="white"
        :href="link.href"
        icon
        rel="noopener noreferrer"
        size="large"
        target="_blank"
        variant="text"
      >
        <v-icon v-if="link.icon" :icon="link.icon" />
        <!-- Yelp has no icon in MDI, so the logo file is drawn as a white shape -->
        <span
          v-else
          class="footer__logo"
          :style="{ maskImage: `url('${link.image}')` }"
        />
      </v-btn>
    </div>

    <div class="text-label-small">{{ year }} - Tamura Super Market</div>
  </v-footer>
</template>

<script setup>
  import yelpLogo from '@/assets/yelp_sm_logo.png'

  const year = new Date().getFullYear()

  const links = [
    { title: 'Yelp', image: yelpLogo, href: 'https://www.yelp.com/biz/tamura-super-market-waianae-2' },
    { title: 'Facebook', icon: 'mdi-facebook', href: 'https://www.facebook.com/TamuraSuperMarket' },
    { title: 'Instagram', icon: 'mdi-instagram', href: 'https://www.instagram.com/tamurasupermarket/' },
  ]
</script>

<style scoped>
.footer {
  background-image: linear-gradient(to bottom, #5fc4c0, #3fb0ad);
}
.footer__logo {
  display: block;
  width: 22px;
  height: 22px;
  background-color: #fff;
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}
</style>
