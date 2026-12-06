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
      Bento Menu
    </h1>

    <v-row>
      <v-col
        v-for="bento in bentos"
        :key="bento.title"
        cols="12"
        sm="6"
      >
        <v-card
          border="primary thin"
          class="h-100 pb-2 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-img
            :alt="bento.title"
            border="primary thin"
            class="mx-4 mt-4 border-opacity-100"
            cover
            height="240"
            rounded="lg"
            :src="bento.image"
          />

          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            {{ bento.title }}
          </v-card-title>

          <v-list bg-color="transparent" density="compact">
            <v-list-item
              v-for="item in bento.items"
              :key="item"
              prepend-icon="mdi-check-circle-outline"
              :title="item"
            />
          </v-list>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6">
        <v-card
          border="primary thin"
          class="h-100 pa-4 d-flex flex-column justify-center border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            Custom Bentos
          </v-card-title>

          <v-card-text class="text-body-large">
            Created to meet your needs and budget. Contact our Deli Department for pricing and minimums.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <div class="text-body-medium text-center font-italic mt-8">
      <p>**Prices Subject to Change without Notice, Please call for Current Prices.**</p>
      <p class="mt-1">**Please call ahead of time to secure date and place deposit**</p>
    </div>
  </v-container>
</template>

<script setup>
  import miniBento from '@/assets/bento/Mini_20Bento_20Transparent_20_edited.avif'
  import miniPupu from '@/assets/bento/Mini Pupu Platter Transparent .avif'
  import smallBentoB from '@/assets/bento/Small Bento B.avif'
  import sushiBento from '@/assets/bento/Sushi Bento.avif'
  import tsmBento from '@/assets/bento/Tamura Bento Edit.avif'

  // Text from the current site's Bento Menu page
  const bentos = [
    {
      title: 'Mini Pupu Platter',
      image: miniPupu,
      items: ['4 Pieces Maki Sushi', '2 Small Cone Sushi', '2 Egg Rolls', '3 Wing Dings & Zings'],
    },
    {
      title: 'Mini Bento',
      image: miniBento,
      items: ['Rice w/ Furikake', 'Hot Dog', 'Spam', 'Egg Roll', 'Fried Chicken'],
    },
    {
      title: 'Small Bento B',
      image: smallBentoB,
      items: ['Rice', 'Fried Noodles', 'Spam', 'Fried Chicken'],
    },
    {
      title: 'Sushi Bento',
      image: sushiBento,
      items: ['2 Pieces Maki Sushi', '1 Cone Sushi', '4 Wing Dings'],
    },
    {
      title: 'TSM Bento',
      image: tsmBento,
      items: ['Rice w/ Furikake', 'Hot Dog', 'Spam', 'Egg Roll', 'Teri Beef', 'Fried Chicken', 'Panko Hoki Fish'],
    },
  ]
</script>
