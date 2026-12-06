<template>
  <v-container class="py-8" max-width="1400">
    <v-img
      alt="Tamura Super Market"
      class="mx-auto mt-n6 mb-n4"
      contain
      height="180"
      src="@/assets/Logo.png"
      width="320"
    />

    <h1 class="text-center text-headline-large text-md-display-small font-italic font-weight-bold text-teal-darken-4">
      About Us
    </h1>

    <div class="text-center text-title-medium font-italic font-weight-bold text-teal-darken-4 mt-1 mb-6">
      A Family Tradition Of Serving You
    </div>

    <p class="text-body-large text-center mx-auto mb-8 about__intro">
      Started in the 1920s, Tamura Super Market has proudly been providing a shopping and meeting place for the
      leeward community with open arms and open hearts. However, our family and aloha spirit are still the same.
      We thank you for your business and hope you feel like part of our family!
    </p>

    <v-row>
      <v-col cols="12" md="5">
        <v-card
          border="primary thin"
          class="h-100 pa-4 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4 text-wrap">
            We Proudly Support
          </v-card-title>

          <v-list bg-color="transparent" density="comfortable">
            <v-list-item
              v-for="item in supports"
              :key="item"
              prepend-icon="mdi-check-circle-outline"
            >
              <v-list-item-title class="text-wrap">{{ item }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <v-col cols="12" md="7">
        <v-card
          border="primary thin"
          class="h-100 pa-4 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4 text-wrap">
            We Are a One-Stop Shop Supermarket That Provides
          </v-card-title>

          <v-list bg-color="transparent" density="comfortable">
            <v-list-item
              v-for="item in provides"
              :key="item"
              prepend-icon="mdi-check-circle-outline"
            >
              <v-list-item-title class="text-wrap">{{ item }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  // Text from the current site's About Us page
  const supports = [
    'Local Farms, Local Produce & Local Fishermen',
    'Local Made-In-Hawaii products',
    'The Waianae community',
  ]

  const provides = [
    'Everyday low prices on thousands of items.',
    'A produce department that provides the freshest fruits and vegetables while emphasizing a local whenever possible selection.',
    'A full kitchen that serves your breakfast, lunch, dinner and dessert needs.',
    'A catering department with an extensive menu of your favorite local dishes for any occasion.',
    'A full service seafood counter that serves different varieties of the freshest poke and seafood available.',
    'Fully stocked shelves that are full of all your everyday grocery needs.',
    'A liquor department that boasts a large selection of the coldest beers and a large assortment of spirits and wines with weekly rotating specials.',
    'A check cashing service where you can not only cash your checks but also use Money Gram™ to send and receive money.',
    'Purified Water Station',
    'Gift cards and many more!',
  ]
</script>

<style scoped>
.about__intro {
  max-width: 760px;
}
</style>
