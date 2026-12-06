<template>
  <v-container class="py-8" max-width="1000">
    <v-img
      alt="Tamura Super Market"
      class="mx-auto mt-n6 mb-n4"
      contain
      height="180"
      src="@/assets/Logo.png"
      width="320"
    />

    <h1 class="text-center text-headline-large text-md-display-small font-italic font-weight-bold text-teal-darken-4 mb-6">
      Tamura Ohana Rewards
    </h1>

    <div class="text-center mb-6">
      <v-btn
        color="primary"
        prepend-icon="mdi-ticket-percent-outline"
        rounded="pill"
        size="large"
        variant="flat"
        @click="couponsOpen = true"
      >
        Browse Digital Coupons
      </v-btn>
    </div>

    <v-stepper
      v-model="step"
      alt-labels
      bg-color="white"
      border="primary thin"
      class="border-opacity-100 rewards__stepper"
      editable
      elevation="0"
      :items="steps"
      rounded="xl"
      @focusin="paused = true"
      @focusout="paused = false"
      @mouseenter="paused = true"
      @mouseleave="paused = false"
    >
      <template v-for="(card, i) in cards" :key="card.title" #[`item.${i+1}`]>
        <v-list bg-color="transparent" density="comfortable">
          <v-list-item
            v-for="item in card.items"
            :key="item"
            prepend-icon="mdi-check-circle-outline"
            :title="item"
            title-wrap
          />
        </v-list>
      </template>
    </v-stepper>

    <!-- AppCard digital coupons, embedded the same way as the current site (loads only when opened) -->
    <v-dialog v-model="couponsOpen" :fullscreen="mobile" max-width="900" scrollable>
      <v-card>
        <v-toolbar color="primary" density="comfortable">
          <v-toolbar-title>Digital Coupons</v-toolbar-title>
          <v-btn aria-label="Close" icon="mdi-close" @click="couponsOpen = false" />
        </v-toolbar>

        <v-card-text class="pa-0">
          <iframe
            class="rewards__frame"
            :src="couponsUrl"
            title="Tamura Ohana Rewards digital coupons"
          />
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
  import { onMounted, onUnmounted, ref } from 'vue'
  import { useDisplay } from 'vuetify'

  const { mobile } = useDisplay()
  const couponsOpen = ref(false)
  const step = ref(1)

  // Auto-advance every 5 seconds; pauses while hovering/focusing the stepper or with the coupons popup open,
  // and is skipped entirely for visitors who prefer reduced motion
  const AUTO_STEP_MS = 5000
  const paused = ref(false)
  let timer

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => {
      if (!paused.value && !couponsOpen.value) {
        step.value = (step.value % cards.length) + 1
      }
    }, AUTO_STEP_MS)
  })

  onUnmounted(() => {
    clearInterval(timer)
  })

  // Same AppCard page the current site embeds
  const couponsUrl = 'https://appcard.com/offers/?storeId=8463&isFrame=true&autoResize=true'

  // Text from the current site's Tamura Ohana Rewards page
  const cards = [
    {
      title: 'Reward Benefits',
      icon: 'mdi-gift-outline',
      items: [
        'Free Membership',
        'Access to Digital Coupons',
        'Instant Savings',
        'Exclusive Shopper Rewards',
      ],
    },
    {
      title: 'Digital Coupons',
      icon: 'mdi-ticket-percent-outline',
      items: [
        'Instant access to digital coupons',
        'Easily clip coupons of your choice to apply onto your next visit with us',
      ],
    },
    {
      title: 'Earn Points',
      icon: 'mdi-star-circle-outline',
      items: [
        'One point for every dollar spent',
        '“Double Point Tuesdays” on all Private Label Items',
        '200 Sign-Up Bonus Points',
      ],
    },
    {
      title: 'Join Today',
      icon: 'mdi-account-plus-outline',
      items: [
        'Visit our store and Sign-Up with an associate TODAY',
        'Download the AppCard App',
      ],
    },
  ]

  // Stepper headers: one step per card
  const steps = cards.map(({ title, icon }) => ({ title, icon }))
</script>

<style scoped>
/* Step circles use the theme's surface-variant (dark grey); point it at the brand teal */
.rewards__stepper :deep(.v-stepper-item__avatar) {
  --v-theme-surface-variant: var(--v-theme-primary);
}
.rewards__frame {
  display: block;
  width: 100%;
  min-height: 900px;
  border: 0;
}
</style>
