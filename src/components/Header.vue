<template>
  <v-app-bar
    color="primary"
    extended
    extension-height="88"
    flat
    height="48"
  >
    <!-- Top row (teal): never holds the logo -->
    <v-container class="d-flex align-center fill-height w-100" fluid>
      <v-spacer />

      <v-menu location="bottom end">
        <template #activator="{ props: menuProps }">
          <v-btn
            v-bind="menuProps"
            class="text-none"
            prepend-icon="mdi-clock-outline"
            variant="text"
          >
            Store Hours
          </v-btn>
        </template>

        <v-card min-width="300">
          <v-card-title class="text-title-medium">Store Department Hours</v-card-title>

          <v-list density="compact">
            <template v-for="(section, i) in hours" :key="section.title">
              <v-divider v-if="i > 0" />
              <v-list-subheader class="text-primary">{{ section.title }}</v-list-subheader>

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
      </v-menu>
    </v-container>

    <!-- Menu row (white): logo always, links on desktop only -->
    <template #extension>
      <v-sheet class="d-flex align-center px-4 w-100 h-100" rounded="0">
        <a href="#/">
          <v-img
            alt="Tamura Super Market"
            class="my-n4"
            contain
            height="142"
            src="@/assets/Logo.png"
            width="198"
          />
        </a>

        <div
          v-if="!mobile"
          class="text-title-medium font-italic font-weight-bold text-teal-darken-4 ms-2"
        >
          A family tradition of serving you.
        </div>

        <div v-if="!mobile" class="d-flex justify-center ga-6 flex-grow-1">
          <template v-for="item in items" :key="item.to">
            <v-menu v-if="item.children" open-on-hover>
              <template #activator="{ props: menuProps }">
                <v-btn
                  v-bind="menuProps"
                  :active="isActive(item)"
                  append-icon="mdi-chevron-down"
                  class="text-none"
                  :color="isActive(item) ? 'primary' : undefined"
                  :href="`#${item.to}`"
                  variant="text"
                >
                  {{ item.title }}
                </v-btn>
              </template>

              <v-list elevation="1">
                <v-list-item
                  v-for="child in item.children"
                  :key="child.to"
                  :active="child.to === active"
                  color="primary"
                  :href="`#${child.to}`"
                  :title="child.title"
                />
              </v-list>
            </v-menu>

            <v-btn
              v-else
              :active="isActive(item)"
              class="text-none"
              :color="isActive(item) ? 'primary' : undefined"
              :href="`#${item.to}`"
              variant="text"
            >
              {{ item.title }}
            </v-btn>
          </template>
        </div>

        <template v-else>
          <v-spacer />
          <v-app-bar-nav-icon @click="drawer = !drawer" />
        </template>
      </v-sheet>
    </template>
  </v-app-bar>

  <v-navigation-drawer v-if="mobile" v-model="drawer" location="right" temporary>
    <v-list nav>
      <template v-for="item in items" :key="item.to">
        <v-list-item
          :active="item.to === active"
          color="primary"
          :href="`#${item.to}`"
          :title="item.title"
          @click="drawer = false"
        />

        <v-list-item
          v-for="child in item.children"
          :key="child.to"
          :active="child.to === active"
          class="ps-8"
          color="primary"
          :href="`#${child.to}`"
          :title="child.title"
          @click="drawer = false"
        />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { ref } from 'vue'
  import { useDisplay } from 'vuetify'

  const props = defineProps({
    // Route path of the current page, e.g. '/about'
    active: { type: String, default: '/' },
  })

  // A parent item is active on its own page and on any of its sub-pages
  function isActive (item) {
    return item.to === props.active || (item.children?.some(child => child.to === props.active) ?? false)
  }

  const { mobile } = useDisplay()
  const drawer = ref(false)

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

  const items = [
    { title: 'Home', to: '/' },
    {
      title: 'About Us',
      to: '/about',
      children: [
        { title: 'Store Policies', to: '/about/policies' },
        { title: 'Careers', to: '/about/careers' },
      ],
    },
    { title: 'Weekly Savings', to: '/savings' },
    { title: 'Ohana Rewards', to: '/rewards' },
    {
      title: 'Deli/Catering',
      to: '/deli',
      children: [
        { title: 'Bento Menu', to: '/deli/bento' },
        { title: 'Event Catering Menu', to: '/deli/events' },
        { title: 'Special Events Menus', to: '/deli/special-events' },
        { title: 'Daily Deli Schedule', to: '/deli/schedule' },
      ],
    },
    { title: 'Contact Us', to: '/contact' },
  ]
</script>
