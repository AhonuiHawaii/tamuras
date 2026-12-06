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
      Contact Us
    </h1>

    <div class="text-center text-title-medium mt-2 mb-8">
      <div class="font-weight-bold">Mahalo For Shopping with Tamura Super Market</div>
      <div>Serving The Leeward Coast Since The 1920s</div>
    </div>

    <v-row>
      <!-- Visit -->
      <v-col cols="12" md="6">
        <v-card
          border="primary thin"
          class="h-100 pa-4 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            Visit
          </v-card-title>

          <v-card-text class="text-body-large pb-0">
            86-032 Farrington Hwy.<br>
            Waianae, HI 96792
          </v-card-text>

          <v-list bg-color="transparent" density="compact">
            <template v-for="(section, i) in hours" :key="section.title">
              <v-divider
                v-if="i > 0"
                class="border-opacity-100 my-3"
                color="primary"
                thickness="2"
              />

              <v-list-subheader class="text-title-medium font-weight-bold text-teal-darken-4">
                {{ section.title }}
              </v-list-subheader>

              <v-list-item
                v-for="line in section.lines"
                :key="line.label"
                :title="line.label"
              >
                <template #append>
                  <span class="text-body-medium">{{ line.time }}</span>
                </template>
              </v-list-item>
            </template>
          </v-list>
        </v-card>
      </v-col>

      <!-- Map -->
      <v-col cols="12" md="6">
        <iframe
          class="contact__map"
          loading="lazy"
          :src="mapUrl"
          title="Map to Tamura Super Market"
        />
      </v-col>

      <!-- Contact details and form -->
      <v-col cols="12">
        <v-card
          border="primary thin"
          class="pa-4 pa-md-6 border-opacity-100"
          color="surface-variant"
          rounded="xl"
          variant="flat"
        >
          <v-card-title class="text-title-large font-weight-bold text-teal-darken-4">
            Contact Us
          </v-card-title>

          <v-card-text class="text-body-large">
            For questions about any of our products or deli services don't hesitate to contact us:
            <div class="mt-2">
              Email: <a class="text-primary" href="mailto:customer@tamurasupermarket.com">customer@tamurasupermarket.com</a>
              &nbsp;/&nbsp;
              Phone: <a class="text-primary" href="tel:+18086963321">808-696-3321</a>
            </div>

            <div class="d-flex flex-wrap ga-2 mt-3">
              <a
                v-for="link in socials"
                :key="link.title"
                :aria-label="link.title"
                :href="link.href"
                rel="noopener noreferrer"
                target="_blank"
              >
                <v-icon v-if="link.icon" color="primary" :icon="link.icon" size="36" />
                <!-- Yelp has no icon in MDI, so the logo file is drawn as a teal shape -->
                <span
                  v-else
                  class="contact__logo"
                  :style="{ maskImage: `url('${link.image}')` }"
                />
              </a>
            </div>
          </v-card-text>

          <!-- No server on a static site, so Submit opens the visitor's email app with the message filled in -->
          <v-form class="mt-2" @submit.prevent="submit">
            <v-row dense>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.firstName" bg-color="white" label="First Name" />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field v-model="form.lastName" bg-color="white" label="Last Name" />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.email"
                  bg-color="white"
                  label="Email"
                  required
                  :rules="[rules.required, rules.email]"
                  type="email"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field v-model="form.phone" bg-color="white" label="Phone" type="tel" />
              </v-col>

              <v-col cols="12">
                <v-textarea
                  v-model="form.message"
                  bg-color="white"
                  label="Type your message here..."
                  rows="4"
                />
              </v-col>
            </v-row>

            <div class="d-flex align-center ga-4">
              <v-btn
                color="primary"
                prepend-icon="mdi-email-outline"
                rounded="pill"
                size="large"
                type="submit"
                variant="flat"
              >
                Submit
              </v-btn>

              <span class="text-body-small">This opens your email app with your message ready to send.</span>
            </div>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { reactive } from 'vue'
  import yelpLogo from '@/assets/yelp_sm_logo.png'

  const mapUrl = 'https://www.google.com/maps?q=86-032+Farrington+Hwy,+Waianae,+HI+96792&output=embed'
  const contactEmail = 'customer@tamurasupermarket.com'

  const socials = [
    { title: 'Facebook', icon: 'mdi-facebook', href: 'https://www.facebook.com/TamuraSuperMarket' },
    { title: 'Instagram', icon: 'mdi-instagram', href: 'https://www.instagram.com/tamurasupermarket/' },
    { title: 'Yelp', image: yelpLogo, href: 'https://www.yelp.com/biz/tamura-super-market-waianae-2' },
  ]

  // Hours from the current site's Contact page
  const hours = [
    {
      title: 'Store',
      lines: [{ label: 'Sunday-Saturday', time: '7am - 8pm' }],
    },
    {
      title: 'Departments',
      lines: [
        { label: 'Deli Counter', time: '7am - 4pm' },
        { label: 'Grill', time: '7am - 2pm' },
        { label: 'Poke Department', time: '8am - 7pm' },
        { label: 'Meat Phone Orders (Sun-Sat)', time: '7am - 12:30pm' },
      ],
    },
    {
      title: 'Check Cashing',
      lines: [
        { label: 'Sunday', time: 'CLOSED' },
        { label: 'Monday', time: '12pm - 6pm' },
        { label: 'Tuesday', time: '12pm - 6pm' },
        { label: 'Wednesday', time: '8:30am - 6pm' },
        { label: 'Thursday', time: '8:30am - 6pm' },
        { label: 'Friday', time: '12pm - 6pm' },
        { label: 'Saturday', time: '12pm - 6pm' },
      ],
    },
  ]

  const form = reactive({ firstName: '', lastName: '', email: '', phone: '', message: '' })

  const rules = {
    required: value => !!value || 'Email is required',
    email: value => /.[^\n\r@\u2028\u2029]*@.+\..+/.test(value) || 'Enter a valid email address',
  }

  async function submit (event) {
    const { valid } = await event
    if (!valid) return

    const name = `${form.firstName} ${form.lastName}`.trim()
    const body = [
      form.message,
      '',
      `Name: ${name || '(not given)'}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '(not given)'}`,
    ].join('\n')

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent('Message from tamurasupermarket website')}&body=${encodeURIComponent(body)}`
  }
</script>

<style scoped>
.contact__logo {
  display: block;
  width: 32px;
  height: 36px;
  background-color: rgb(var(--v-theme-primary));
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}
.contact__map {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 320px;
  border: 0;
  border-radius: 24px;
}
</style>
