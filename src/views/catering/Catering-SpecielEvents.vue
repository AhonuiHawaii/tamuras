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
      Special Events Menus
    </h1>

    <div class="text-center text-title-medium mt-2 mb-8">
      <div>86-032 Farrington Hwy., Waianae, HI 96792</div>
      <div>Phone: <a class="text-primary" href="tel:+18086963321">(808) 696-3321</a></div>
    </div>

    <v-row>
      <v-col
        v-for="menu in menus"
        :key="menu.title"
        cols="12"
        md="6"
      >
        <v-card
          border="primary thin"
          class="h-100 pa-4 d-flex flex-column border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            {{ menu.title }}
          </v-card-title>

          <v-card-text class="pb-0">
            <div class="text-headline-small font-weight-bold">{{ menu.price }} per person</div>
            <div class="text-body-medium">(Minimum {{ menu.minimum }} people)</div>
          </v-card-text>

          <template v-for="section in menu.sections" :key="section.heading">
            <v-card-text class="text-title-medium font-weight-bold text-teal-darken-4 pb-0">
              {{ section.heading }}
            </v-card-text>

            <v-list bg-color="transparent" density="compact">
              <v-list-item
                v-for="item in section.items"
                :key="item.title"
                :subtitle="item.note"
                :title="item.title"
                title-wrap
              >
                <template v-if="item.price" #append>
                  <span class="text-body-medium font-weight-bold">{{ item.price }}</span>
                </template>
              </v-list-item>
            </v-list>
          </template>

          <v-card-text v-if="menu.footer" class="text-body-large font-weight-bold">
            {{ menu.footer }}
          </v-card-text>

          <v-spacer />

          <v-card-actions>
            <v-btn
              color="primary"
              :href="menu.pdf"
              prepend-icon="mdi-file-download-outline"
              rel="noopener noreferrer"
              rounded="pill"
              target="_blank"
              variant="flat"
            >
              Download
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <div class="text-body-large text-center mt-8">
      <p>Includes: plates, napkins, forks, knives &amp; chopsticks</p>
      <p class="mt-1">Delivery and set-up fees may apply</p>
      <p class="mt-1 text-error font-weight-bold">No substitutions allowed with these specials</p>
    </div>

    <div class="text-body-medium text-center font-italic mt-6">
      <p>**Price subject to change without notice**</p>
      <p class="mt-1">**Deposit required prior to requested order date**</p>
    </div>
  </v-container>
</template>

<script setup>
  // Text from the current site's Special Events Menus page. The PDFs still point at the current site
  // until they are added to this project.
  const menus = [
    {
      title: 'TSM Funeral Service Special Menu',
      price: '$14.95',
      minimum: 100,
      pdf: 'https://www.tamurasupermarket.com/_files/ugd/0657f8_76aa190da8cf4fabb519b09f41bed440.pdf',
      sections: [
        {
          heading: 'Special to include:',
          items: [
            { title: 'Tamura Fried Noodles' },
            { title: 'Chinese Chicken Salad' },
            { title: 'Macaroni Salad' },
            { title: 'Maki & Cone Sushi' },
            { title: 'Namasu' },
            { title: 'Nishime' },
            { title: 'Assorted Manju' },
            { title: 'Assorted Mochi' },
          ],
        },
        {
          heading: 'Choice of (1) entree (additional entree add $4.25 each):',
          items: [
            { title: 'Baked Ham' },
            { title: 'Sweet & Sour Spareribs' },
            { title: 'Hoki Fish', note: 'Options: furikake, panko or w/capers' },
            { title: 'Chicken Katsu' },
            { title: 'Shoyu Pork or Chicken' },
            { title: 'Boneless Fried Chicken', note: 'Options: garlic or Korean sauce' },
          ],
        },
      ],
      footer: 'Inquiry on special request',
    },
    {
      title: 'TSM Hawaiian Menu',
      price: '$13.95',
      minimum: 100,
      pdf: 'https://www.tamurasupermarket.com/_files/ugd/0657f8_2f2e276796cd473392ae56dbe0711d54.pdf',
      sections: [
        {
          heading: 'Special to include:',
          items: [
            { title: 'Chicken Long Rice' },
            { title: 'Kalua Pork Cabbage' },
            { title: 'Steamed White Rice' },
            { title: 'Steamed Sweet Potatoes' },
            { title: 'Lomi Lomi Salmon' },
            { title: 'Macaroni Salad' },
            { title: 'Haupia' },
          ],
        },
        {
          heading: 'Other items add:',
          items: [
            { title: 'Poi Portions', price: 'Add $2.50 each' },
            { title: 'Poke (Tako & Ahi)', price: 'Market price' },
            { title: 'Squid Luau', price: 'Add $5.75 per person' },
            { title: 'Beef Stew', price: 'Add $4.25 per person' },
            { title: 'Tripe Stew', price: 'Add $4.25 per person' },
            { title: 'Mini Lau Lau', note: 'Choice of pork, fish or chicken' },
          ],
        },
      ],
      footer: 'Call for pricing: Mahi Mahi (Macadamia or Caper) & Kalua Style Pork',
    },
  ]
</script>
