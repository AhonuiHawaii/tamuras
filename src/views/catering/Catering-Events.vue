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

    <h1 class="text-center text-headline-large text-md-display-small font-italic font-weight-bold text-teal-darken-4">
      Catering Menu
    </h1>

    <div class="text-center text-title-medium mt-2 mb-6">
      <div>86-032 Farrington Hwy., Waianae, HI 96792</div>
      <div>Phone: <a class="text-primary" href="tel:+18086963321">(808) 696-3321</a></div>
    </div>

    <div class="text-center mb-8">
      <v-btn
        color="primary"
        :href="menuPdf"
        prepend-icon="mdi-file-download-outline"
        rel="noopener noreferrer"
        rounded="pill"
        size="large"
        target="_blank"
        variant="flat"
      >
        Download
      </v-btn>
    </div>

    <v-row>
      <!-- Main entree -->
      <v-col cols="12" md="6">
        <v-card
          border="primary thin"
          class="h-100 pa-4 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            Main Entree: Choice of Any (2)
          </v-card-title>

          <v-list bg-color="transparent" density="comfortable">
            <v-list-item
              v-for="item in entrees"
              :key="item.title"
              :subtitle="item.note"
              :title="item.title"
              title-wrap
            />
          </v-list>

          <v-card-text class="text-body-large font-weight-bold">
            Add $2.75 more: Teri Beef, Roast Beef or BBQ Ribs
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Sides -->
      <v-col cols="12" md="6">
        <v-row dense>
          <v-col
            v-for="section in sides"
            :key="section.title"
            cols="12"
          >
            <v-card
              border="primary thin"
              class="pa-4 border-opacity-100"
              color="surface-variant"
              rounded="xl"
              variant="flat"
            >
              <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
                {{ section.title }}
              </v-card-title>

              <v-list bg-color="transparent" density="comfortable">
                <v-list-item
                  v-for="item in section.items"
                  :key="item.title"
                  :subtitle="item.note"
                  :title="item.title"
                  title-wrap
                />
              </v-list>

              <v-card-text v-if="section.extra" class="text-body-large font-weight-bold">
                {{ section.extra }}
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>

      <!-- Pricing -->
      <v-col cols="12" md="6">
        <v-card
          border="primary thin"
          class="h-100 pa-4 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            Pricing Are As Follows
          </v-card-title>

          <v-list bg-color="transparent" density="comfortable">
            <v-list-item
              v-for="line in pricing"
              :key="line"
              prepend-icon="mdi-check-circle-outline"
              :title="line"
              title-wrap
            />
          </v-list>
        </v-card>
      </v-col>

      <!-- Additional payments -->
      <v-col cols="12" md="6">
        <v-card
          border="primary thin"
          class="h-100 pa-4 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            Additional Payments
          </v-card-title>

          <v-list bg-color="transparent" density="comfortable">
            <v-list-item
              v-for="item in payments"
              :key="item.title"
              :subtitle="item.note"
              :title="item.title"
              title-wrap
            />
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <div class="text-body-medium text-center font-italic mt-8">
      <p>**Price subject to change without notice**</p>
      <p class="mt-1">**Deposit required prior to requested order date**</p>
    </div>
  </v-container>
</template>

<script setup>
  // Text from the current site's Event Catering Menu. The PDF still points at the current site
  // until it is added to this project.
  const menuPdf = 'https://www.tamurasupermarket.com/_files/ugd/0657f8_0c9fb88093364079940e266c0c5a375f.pdf'

  const entrees = [
    { title: 'Pork or Chicken Katsu', note: 'Served with katsu sauce' },
    { title: 'Teriyaki Pork or Chicken' },
    { title: 'Shoyu Ginger Pork or Chicken' },
    { title: 'Sweet & Sour Spare Ribs' },
    { title: 'Oven Roasted served w/ Homestyle Gravy', note: 'Choice of pork, chicken or turkey' },
    { title: 'Sliced Baked Ham', note: 'Served with mustard pineapple sauce' },
    { title: 'Kalbi (call for pricing)' },
    { title: 'Mochiko Chicken' },
    { title: 'Fried Chicken' },
    { title: 'Ahi Patty' },
    { title: 'Mahi Mahi w/ capers' },
    { title: 'Baked Furikake Mahi Mahi' },
    { title: 'Breaded Hoki Fish' },
  ]

  const sides = [
    {
      title: 'Starches: Choice of (1)',
      items: [
        { title: 'Steamed Rice (white or brown)' },
        { title: 'Fried Rice**' },
        { title: 'Mashed Potatoes' },
        { title: 'Garlic Roasted Potatoes**' },
        { title: 'Assorted Sushi*' },
      ],
    },
    {
      title: 'Noodles: Choice of (1)',
      items: [
        { title: 'Tamura Fried Noodles' },
        { title: 'Chow Mein Noodles', note: 'Choice of chicken or char siu' },
        { title: 'Chow Fun Noodles', note: 'Choice of chicken or char siu' },
      ],
    },
    {
      title: 'Salad: Choice of (2)',
      items: [
        { title: 'Tossed Green Salad', note: 'Served with assorted dressing' },
        { title: 'Chinese Chicken Salad', note: 'Served with Chinese style dressing' },
        { title: 'Macaroni Salad' },
        { title: 'Jello Mix Salad' },
      ],
      extra: 'Add $1.25 (per person): Seafood Pasta Salad, Red Potato Salad, Namasu or Cucumber and Imitation Crab Salad',
    },
  ]

  const pricing = [
    '$14.95 per person (minimum 100 people)',
    '$3.00 surcharge (for less than 100 people)',
    '$4.25 per additional Entree',
    '$1.50 per additional Salad unless otherwise specified',
    '*$2.95 more for Assorted Sushi (2 maki and small cone pp)',
    '**$1.50 more for Fried Rice or Garlic Roasted Potatoes pp',
  ]

  const payments = [
    {
      title: 'Delivery Charge: minimum $25.00 plus $1.5 a mile',
      note: 'w/ a minimum of $2,000 food total',
    },
    { title: 'Set-up Fee', note: 'Please inquire for additional fee' },
    { title: 'Payments & Deposits: noted on order form' },
  ]
</script>
