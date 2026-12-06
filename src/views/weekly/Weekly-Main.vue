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
      Tamura Super Market Ad
    </h1>

    <p class="text-body-large text-center mx-auto mb-2 weekly__intro">
      Come on down and get a hold of these awesome savings &amp; make your shopping easier!
    </p>

    <p class="text-body-large text-center mx-auto mb-8 weekly__intro">
      Pricing is available through these dates ONLY. Shop while supplies last.
    </p>

    <v-card
      border="primary thin"
      class="pa-6 text-center border-opacity-100"
      color="surface-variant"
      rounded="xl"
      variant="flat"
    >
      <div class="text-title-large font-weight-bold text-teal-darken-4">New Weekly AD Available</div>
      <div class="text-headline-medium font-weight-bold text-teal-darken-4 my-2">{{ adDates }}</div>

      <v-btn
        color="primary"
        :href="adPdf"
        prepend-icon="mdi-file-download-outline"
        rel="noopener noreferrer"
        rounded="pill"
        size="large"
        target="_blank"
        variant="flat"
      >
        Download File
      </v-btn>
    </v-card>

    <v-row class="mt-6">
      <v-col
        v-for="page in adPages"
        :key="page.src"
        cols="12"
        md="6"
      >
        <v-img
          :alt="page.alt"
          class="rounded-lg"
          :src="page.src"
        />
      </v-col>
    </v-row>

    <!-- Rewards graphic links to the Ohana Rewards page -->
    <a class="d-block mx-auto mt-6 weekly__rewards" href="#/rewards">
      <v-img
        alt="Tamura Ohana Rewards"
        class="rounded-lg"
        :src="rewardsImage"
      />
    </a>
  </v-container>
</template>

<script setup>
  import page1 from '@/assets/Dec 02 - Pg1.avif'
  import page2 from '@/assets/Dec 02 - Pg2.avif'
  import rewardsImage from '@/assets/Rewards 120226.avif'

  // Update these each week. Content comes from the current site's Current Ad page.
  // The PDF still points at the current site until it is added to this project.
  const adDates = '12/02/26 - 12/08/26'
  const adPdf = 'https://www.tamurasupermarket.com/_files/ugd/0657f8_cfde3336b445433ba7ad7ce7e683b65e.pdf'
  const adPages = [
    { alt: 'Weekly ad, page 1', src: page1 },
    { alt: 'Weekly ad, page 2', src: page2 },
  ]
</script>

<style scoped>
.weekly__intro {
  max-width: 760px;
}
.weekly__rewards {
  max-width: 720px;
}
</style>
