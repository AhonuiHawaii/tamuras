/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  // Colors taken from the existing site (tamurasupermarket.com)
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          'primary': '#27A8A8', // Buttons and active navigation
          'secondary': '#00554F', // Headings and emphasized text
          'background': '#FAFAFA', // Page background
          'surface': '#FFFFFF', // Cards and expansion panels
          'surface-variant': '#F2F3F3', // Secondary content surfaces
          'outline': '#DDE2E2', // Card borders and dividers
          'on-surface': '#212121', // Body text
          'nav-active': '#5BA4B8',
        },
      },
    },
  },
})
