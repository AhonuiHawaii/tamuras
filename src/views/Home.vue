<template>
  <v-sheet color="white" rounded="0">
    <!-- Hero: collage background with centered card -->
    <div
      class="position-relative d-flex flex-column align-center justify-center px-4 py-8 hero"
      :style="{ backgroundImage: `url('${collage}')` }"
    >
      <div class="position-relative text-center hero__content">
        <!-- One single box: logo, heading, buttons and tagline -->
        <v-card
          border="primary thin"
          class="hero__card pt-2 pb-5 px-4 px-md-8"
          color="rgba(255, 255, 255, 0.9)"
          rounded="xl"
        >
          <!-- Logo with accent lines beside it -->
          <div class="d-flex align-center ga-4 mt-n6 mb-n6">
            <v-divider color="primary" thickness="2" />

            <h1 class="ma-0 flex-shrink-0">
              <v-img
                alt="Tamura Super Market"
                contain
                height="180"
                src="@/assets/Logo.png"
                width="320"
              />
            </h1>

            <v-divider color="primary" thickness="2" />
          </div>

          <div class="d-flex flex-wrap justify-center ga-3 my-5">
            <v-btn
              color="primary"
              href="#/savings"
              prepend-icon="mdi-tag-outline"
              rounded="pill"
              size="large"
              variant="flat"
            >
              View Weekly Savings
            </v-btn>

            <v-btn
              color="primary"
              href="#/rewards"
              prepend-icon="mdi-account-group-outline"
              rounded="pill"
              size="large"
              variant="outlined"
            >
              Join Ohana Rewards
            </v-btn>
          </div>

          <div class="d-flex align-center justify-center ga-3">
            <v-divider class="d-none d-sm-flex" color="primary" thickness="2" />

            <div class="text-title-medium font-italic font-weight-bold text-center text-sm-no-wrap text-teal-darken-4 flex-shrink-0">
              A family tradition of serving you.
            </div>

            <v-divider class="d-none d-sm-flex" color="primary" thickness="2" />
          </div>
        </v-card>
      </div>
    </div>

    <!-- Quick links -->
    <v-container class="py-4" max-width="1200">
      <v-row dense>
        <v-col
          v-for="link in quickLinks"
          :key="link.title"
          cols="12"
          md="3"
          sm="6"
        >
          <v-card class="h-100" :href="link.href" rounded="lg" variant="flat">
            <v-list-item
              class="py-3"
              :subtitle="link.subtitle"
              :title="link.title"
            >
              <template #prepend>
                <v-avatar
                  color="primary"
                  :icon="link.icon"
                  rounded="lg"
                  size="52"
                  variant="tonal"
                />
              </template>

              <template #append>
                <v-icon icon="mdi-chevron-right" />
              </template>
            </v-list-item>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<script setup>
  import collage from '@/assets/Home - Tile - 1440p.png'

  const quickLinks = [
    { title: 'Weekly Savings', subtitle: 'This Week\'s Specials', icon: 'mdi-cart-outline', href: '#/savings' },
    { title: 'Ohana Rewards', subtitle: 'Shop • Earn • Save', icon: 'mdi-account-group-outline', href: '#/rewards' },
    { title: 'Deli/Catering', subtitle: 'Fresh Made Daily', icon: 'mdi-silverware-fork-knife', href: '#/deli' },
    { title: 'Contact Us', subtitle: 'Questions & Orders', icon: 'mdi-phone-outline', href: '#/contact' },
  ]
</script>

<style scoped>
.hero {
  min-height: 600px;
  overflow: hidden;
  background-color: #fff;
  /* One collage at the full width of the page (no tiling); the hero shows a horizontal band of it */
  background-repeat: no-repeat;
  background-position: center 30%;
  background-size: 100% auto;
}
.hero__content {
  width: 100%;
  max-width: 760px;
}
</style>
