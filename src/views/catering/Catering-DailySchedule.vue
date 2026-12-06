<template>
  <v-container class="py-8" max-width="1100">
    <v-img
      alt="Tamura Super Market"
      class="mx-auto mt-n6 mb-n4"
      contain
      height="180"
      src="@/assets/Logo.png"
      width="320"
    />

    <h1 class="text-center text-headline-large text-md-display-small font-italic font-weight-bold text-teal-darken-4">
      Daily Deli Menu
    </h1>

    <div class="text-center text-title-medium mt-2 mb-8">
      <div><span class="font-weight-bold">Grill Hours:</span> Monday-Sunday, 7am - 2pm</div>
      <div><span class="font-weight-bold">Deli Hours:</span> 7am - 4pm</div>
    </div>

    <!-- Days in the middle, a column of plate photos on each side (photos go below the days on small screens) -->
    <v-row>
      <v-col class="order-2 order-md-1 d-flex flex-column ga-4" cols="6" md="3">
        <v-img
          v-for="photo in leftPhotos"
          :key="photo.src"
          :alt="photo.alt"
          border="primary thin"
          class="flex-grow-1 border-opacity-100"
          cover
          min-height="160"
          rounded="lg"
          :src="photo.src"
        />
      </v-col>

      <v-col class="order-1 order-md-2" cols="12" md="6">
        <v-card
          v-for="day in days"
          :key="day.name"
          border="primary thin"
          class="mb-4 pa-2 text-center border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-italic font-weight-bold text-teal-darken-4">
            {{ day.name }}
          </v-card-title>

          <v-card-text class="text-body-large pt-0">
            <div v-for="item in day.items" :key="item">{{ item }}</div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col class="order-3 d-flex flex-column ga-4" cols="6" md="3">
        <v-img
          v-for="photo in rightPhotos"
          :key="photo.src"
          :alt="photo.alt"
          border="primary thin"
          class="flex-grow-1 border-opacity-100"
          cover
          min-height="160"
          rounded="lg"
          :src="photo.src"
        />
      </v-col>
    </v-row>

    <h2 class="text-center text-title-large font-weight-bold text-teal-darken-4 mt-6 mb-4">
      Pricing
    </h2>

    <v-row>
      <v-col
        v-for="plate in plates"
        :key="plate.title"
        cols="12"
        sm="6"
      >
        <v-card
          border="primary thin"
          class="h-100 pa-2 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-medium font-weight-bold text-teal-darken-4">
            {{ plate.title }}
          </v-card-title>

          <v-list bg-color="transparent" density="compact">
            <v-list-item
              v-for="item in plate.items"
              :key="item"
              prepend-icon="mdi-check-circle-outline"
              :title="item"
            />
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <p class="text-center text-body-large text-error mt-6">*Pricing subject to change without notice*</p>
  </v-container>
</template>

<script setup>
  import beefTomato from '@/assets/deli/Beef Tomato.avif'
  import pinakbet from '@/assets/deli/Edit_20pic_201_edited.avif'
  import bakedSpaghetti from '@/assets/deli/IMG_2219_edited_edited.avif'
  import roastBeef from '@/assets/deli/IMG_2221_edited.avif'
  import mahiMahi from '@/assets/deli/Mahi_20Mahi_20capers_20Edit_edited.avif'
  import mochikoChicken from '@/assets/deli/Mochiko_20Chicken_20Edit_edited.avif'
  import porkGisantes from '@/assets/deli/Pork_20Gisantes_20Edit_edited.avif'
  import porkChop from '@/assets/deli/Pork Chop 1.avif'
  import roastTurkey from '@/assets/deli/Roast Turkey Edit.avif'
  import spareribs from '@/assets/deli/Sweet & Sour Spareribs Edit.avif'

  // Text from the current site's Daily Deli Schedule page
  const days = [
    { name: 'Sunday', items: ['Kalbi Ribs', 'Oxtail Soup', 'Corn Beef w/cabbage', 'Pork Chop w/mushroom sauce'] },
    { name: 'Monday', items: ['Roast Beef', 'Chicken Tofu', 'Baked Spaghetti', '*Seafood Of The Day*'] },
    { name: 'Tuesday', items: ['Roast Pork', 'Mahi Mahi w/capers', 'Char Siu Chicken', 'Sweet & Sour Spare Ribs'] },
    { name: 'Wednesday', items: ['Beef Tomato', 'Oxtail Soup', 'Mochiko Chicken', 'Grilled Pork Chops', 'Fresh Cooked Turkey'] },
    { name: 'Thursday', items: ['Pinakbet', 'Pork Adobo', 'Pork w/blood', 'Pork Gisantes'] },
    { name: 'Friday', items: ['Chicken Katsu', 'Hawaiian Plates', 'Furikake Mahi Mahi', 'Kalua Pig & Cabbage'] },
    { name: 'Saturday', items: ['Meatloaf', 'Baked Ham', 'Garlic Shrimp', 'Stuffed Chicken'] },
  ]

  // Side photos, top to bottom as on the current page
  const leftPhotos = [
    { alt: 'Roast beef plate', src: roastBeef },
    { alt: 'Beef tomato plate', src: beefTomato },
    { alt: 'Mochiko chicken plate', src: mochikoChicken },
    { alt: 'Pork gisantes plate', src: porkGisantes },
    { alt: 'Sweet and sour spareribs plate', src: spareribs },
  ]

  const rightPhotos = [
    { alt: 'Baked spaghetti plate', src: bakedSpaghetti },
    { alt: 'Mahi mahi with capers plate', src: mahiMahi },
    { alt: 'Roast turkey plate', src: roastTurkey },
    { alt: 'Pork chop plate', src: porkChop },
    { alt: 'Pinakbet plate', src: pinakbet },
  ]

  const plates = [
    {
      title: 'Mini Plate',
      items: ['1 scoop Rice', '1 scoop Macaroni Salad', 'Choice of Entree'],
    },
    {
      title: '(1) One Choice Plate',
      items: ['2 scoop Rice', '1 scoop Macaroni Salad', 'Choice of Entree'],
    },
  ]
</script>
