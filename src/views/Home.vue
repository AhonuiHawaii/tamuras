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
    <v-container class="py-4" max-width="1800">
      <v-row dense>
        <v-col
          v-for="link in quickLinks"
          :key="link.title"
          cols="12"
          :md="link.yelp ? 'auto' : true"
          sm="6"
        >
          <!-- Yelp rating: stars and a link, no third-party script -->
          <v-card
            v-if="link.yelp"
            class="h-100"
            :href="yelp.href"
            rel="noopener noreferrer"
            rounded="lg"
            target="_blank"
            variant="flat"
          >
            <v-list-item class="py-3">
              <template #prepend>
                <v-avatar
                  color="primary"
                  rounded="lg"
                  size="52"
                  variant="tonal"
                >
                  <!-- Small Yelp logo drawn as a teal shape, like the other tile icons -->
                  <span
                    aria-label="Yelp"
                    class="home__yelp"
                    role="img"
                    :style="{ maskImage: `url('${yelpSmLogo}')` }"
                  />
                </v-avatar>
              </template>

              <v-rating
                class="ms-n1"
                color="primary"
                density="compact"
                :model-value="yelp.rating"
                readonly
                size="small"
              />

              <div class="d-flex flex-nowrap align-center ga-1 text-no-wrap text-body-medium">
                {{ yelp.reviews }} reviews on
                <v-img
                  alt="Yelp"
                  class="flex-grow-0 mb-1"
                  height="18"
                  :src="yelpLogo"
                  width="47"
                />
              </div>

              <template #append>
                <v-icon icon="mdi-chevron-right" />
              </template>
            </v-list-item>
          </v-card>

          <v-card
            v-else
            class="h-100"
            :href="link.href"
            rounded="lg"
            variant="flat"
          >
            <v-list-item class="py-3">
              <template #prepend>
                <v-avatar
                  color="primary"
                  :icon="link.icon"
                  rounded="lg"
                  size="52"
                  variant="tonal"
                />
              </template>

              <v-list-item-title class="text-wrap">{{ link.title }}</v-list-item-title>
              <v-list-item-subtitle class="text-wrap">{{ link.subtitle }}</v-list-item-subtitle>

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
  import yelpLogo from '@/assets/yelp_logo.png'
  import yelpSmLogo from '@/assets/yelp_sm_logo.png'

  // Update these by hand from the Yelp page when they change
  const yelp = {
    rating: 4,
    reviews: 171,
    href: 'https://www.yelp.com/biz/tamura-super-market-waianae-2',
  }

  const quickLinks = [
    { title: 'Weekly Savings', subtitle: 'This Week\'s Specials', icon: 'mdi-cart-outline', href: '#/savings' },
    { title: 'Ohana Rewards', subtitle: 'Shop • Earn • Save', icon: 'mdi-account-group-outline', href: '#/rewards' },
    { title: 'Deli/Catering', subtitle: 'Fresh Made Daily', icon: 'mdi-silverware-fork-knife', href: '#/deli' },
    { title: 'Yelp', yelp: true },
    { title: 'Contact Us', subtitle: 'Questions & Orders', icon: 'mdi-phone-outline', href: '#/contact' },
  ]
</script>

<style scoped>
.home__yelp {
  display: block;
  width: 30px;
  height: 30px;
  background-color: rgb(var(--v-theme-primary));
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}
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
