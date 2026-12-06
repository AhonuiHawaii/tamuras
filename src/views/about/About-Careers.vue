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
      Join Our Team
    </h1>

    <p class="text-body-large text-center mx-auto mb-10 careers__intro">
      We are looking for positive, professional and customer-oriented people. If you embrace our company’s values
      we invite you to join our team here at Tamura Super Market.
    </p>

    <h2 class="text-center text-title-large font-weight-bold text-teal-darken-4 mb-4">
      Current Positions Available
    </h2>

    <v-row>
      <v-col
        v-for="position in positions"
        :key="position.title"
        cols="12"
        sm="6"
      >
        <v-card class="h-100 pa-2" color="teal-lighten-5" rounded="xl" variant="flat">
          <v-card-item>
            <v-card-title class="font-weight-bold">{{ position.title }}</v-card-title>
            <v-card-subtitle>Full-Time: Waianae, Hawaii</v-card-subtitle>
          </v-card-item>

          <v-card-actions>
            <v-btn
              append-icon="mdi-open-in-new"
              color="primary"
              :href="position.href"
              rel="noopener noreferrer"
              target="_blank"
              variant="text"
            >
              View Position and Apply
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="mt-8 pa-4 pa-md-6 text-center" color="teal-lighten-5" rounded="xl" variant="flat">
      <div class="text-title-medium font-weight-bold mb-2">Submit Application &amp; Resume via email to</div>

      <v-btn
        color="primary"
        href="mailto:hr@tamurasupermarket.com"
        prepend-icon="mdi-email-outline"
        rounded="pill"
        size="large"
        variant="flat"
      >
        hr@tamurasupermarket.com
      </v-btn>

      <p class="text-body-large mt-6 mx-auto careers__intro">
        Once you have completed our application process, your application will be reviewed and we will contact you
        if your skills, experience and availability are consistent with our needs.
      </p>

      <p class="text-body-large mt-3">
        Thank you and we appreciate your interest in Tamura Super Market.
      </p>

      <p class="text-body-medium font-italic mt-3">
        *Minimum age requirement varies by position. Please review job descriptions*
      </p>

      <p class="text-body-medium mt-3">
        You may find a hard copy at our courtesy counter located in the front of the store.
        A printable application is also available:
      </p>

      <v-btn
        class="mt-3"
        color="primary"
        :href="applicationPdf"
        prepend-icon="mdi-file-download-outline"
        rel="noopener noreferrer"
        rounded="pill"
        size="large"
        target="_blank"
        variant="outlined"
      >
        Application
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup>
  // Content from the current site's Careers page. Links still point at the current site until these pages exist here.
  const positions = [
    { title: 'Stock Supervisor', href: 'https://www.tamurasupermarket.com/careers-stock-supervisor' },
    { title: 'Deli Line Cook', href: 'https://www.tamurasupermarket.com/careers-deli-line-cook' },
    { title: 'Meat Clerk & Pricer', href: 'https://www.tamurasupermarket.com/career-meat-clerk-pricer' },
    { title: 'Rotisserie Prep', href: 'https://www.tamurasupermarket.com/careers-rotisserie-prep' },
  ]

  const applicationPdf = 'https://www.tamurasupermarket.com/_files/ugd/0657f8_206312924b6a4e25af9870dd416af674.pdf'
</script>

<style scoped>
.careers__intro {
  max-width: 760px;
}
</style>
