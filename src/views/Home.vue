<template>
  <v-container class="py-6" max-width="800">
    <div class="home">
      <!-- Diamond photo collage (whole image) -->
      <v-img
        alt=""
        aria-hidden="true"
        height="100%"
        src="@/assets/Home_Tile.png"
        width="100%"
      />

      <!-- Center panel -->
      <v-card class="home__panel" color="white" variant="flat">
        <h1 class="home__title text-center text-headline-large text-md-display-medium font-weight-bold py-4 px-2">
          Tamura Super Market
        </h1>

        <v-row class="ma-0" no-gutters>
          <v-col cols="4">
            <v-btn
              block
              class="home__cta"
              color="secondary"
              href="#/weekly/rewards"
              rounded="0"
              variant="flat"
            >
              <v-img
                alt="Tamura Ohana Rewards"
                height="100%"
                src="@/assets/Logo.png"
                width="100%"
              />
            </v-btn>
          </v-col>

          <v-col class="d-flex align-center justify-center text-center pa-2" cols="4">
            <span class="text-label-large text-md-title-medium">
              A family tradition of serving you
            </span>
          </v-col>

          <v-col cols="4">
            <v-btn
              block
              class="home__cta"
              color="primary"
              href="#/weekly"
              rounded="0"
              variant="flat"
            >
              Current Ad &gt;
            </v-btn>
          </v-col>
        </v-row>
      </v-card>
    </div>
  </v-container>
</template>

<style scoped>
.home {
  position: relative;
  width: 100%;
  aspect-ratio: 1151 / 1366;
}
/* The collage fills the top ~84% of the image, so center the panel there */
.home__panel {
  position: absolute;
  top: 42%;
  left: 50%;
  width: 74%;
  transform: translate(-50%, -50%);
  background: rgba(255, 255, 255, 0.85) !important;
  border: 2px solid #000;
}
.home__title {
  font-family: Georgia, 'Times New Roman', serif;
  line-height: 1.2;
}
.home__cta {
  height: 100% !important;
  min-height: 72px;
  border: 2px solid #000;
  letter-spacing: normal;
  text-transform: uppercase;
}
</style>
