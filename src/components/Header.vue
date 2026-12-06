<template>
  <v-app-bar class="header" color="primary" flat height="132">
    <v-container class="d-flex align-center fill-height" max-width="1400">
      <a class="header__logo" href="#/">
        <v-img
          alt="Tamura Super Market"
          contain
          height="120"
          src="@/assets/Logo.png"
          width="180"
        />
      </a>

      <v-spacer />

      <!-- Desktop navigation -->
      <v-sheet v-if="!mobile" class="header__nav d-flex rounded" elevation="0" tile>
        <v-btn
          v-for="item in items"
          :key="item.to"
          :active="item.to === active"
          class="header__link"
          :color="item.to === active ? 'nav-active' : undefined"
          :href="`#${item.to}`"
          rounded="0"
          :variant="item.to === active ? 'flat' : 'text'"
        >
          {{ item.title }}
        </v-btn>
      </v-sheet>

      <!-- Mobile navigation -->
      <v-app-bar-nav-icon v-else color="white" @click="drawer = !drawer" />
    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-if="mobile" v-model="drawer" location="right" temporary>
    <v-list nav>
      <v-list-item
        v-for="item in items"
        :key="item.to"
        :active="item.to === active"
        color="nav-active"
        :href="`#${item.to}`"
        :title="item.title"
        @click="drawer = false"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { ref } from 'vue'
  import { useDisplay } from 'vuetify'

  defineProps({
    // Route path of the current page, e.g. '/about'
    active: { type: String, default: '/' },
  })

  const { mobile } = useDisplay()
  const drawer = ref(false)

  const items = [
    { title: 'Home', to: '/' },
    { title: 'About Us', to: '/about' },
    { title: 'Savings/Rewards', to: '/savings' },
    { title: 'Deli/Catering', to: '/deli' },
    { title: 'Contact Us', to: '/contact' },
  ]
</script>

<style scoped>
.header {
  background-image: linear-gradient(to bottom, #5fc4c0, #3fb0ad);
}
.header__nav {
  border-bottom: 1px solid #000;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}
.header__link {
  height: 76px !important;
  min-width: 171px;
  letter-spacing: normal;
  text-transform: none;
}
</style>
