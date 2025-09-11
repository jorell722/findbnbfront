<template>
  <v-app>
    <!-- Background image wrapper -->
    <div class="background">
      <v-container class="d-flex flex-column align-center">
        <h1 class="text-h4 font-weight-bold mb-6 text-white">
          Explore Our Services
        </h1>

        <!-- Step cards -->
        <v-row class="d-flex flex-column align-center" style="width: 100%">
          <v-col
            cols="12"
            md="8"
            v-for="(step, index) in steps"
            :key="index"
          >
            <v-card
              class="step-card pa-4 d-flex align-center"
              elevation="2"
              :href="step.link"
            >
              <!-- Step number -->
              <div class="step-number mr-4">{{ index + 1 }}</div>

              <!-- Step text -->
              <div class="flex-grow-1">
                <div class="text-h6 font-weight-bold">
                  {{ step.title }}
                </div>
                <div class="text-body-2 text-grey">
                  {{ step.description }}
                </div>
              </div>

              <!-- Arrow icon -->
              <v-icon size="28" class="ml-auto text-grey">
                mdi-chevron-right
              </v-icon>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </v-app>
</template>

<script setup>
const steps = [
  {
    title: "View All Apartments",
    description: "Browse available apartments with prices and details.",
    link: "/apartments",
  },
  {
    title: "View All Cleaners",
    description: "Find professional cleaners with experience ratings.",
    link: "/cleaners",
  },
  {
    title: "View All House Managers",
    description: "Connect with reliable house managers.",
    link: "/house-managers",
  },
  {
    title: "View All Marketers",
    description: "Discover marketers who can help promote listings.",
    link: "/marketers",
  },
  {
    title: "View All Supplies",
    description: "Check available supplies and trusted suppliers.",
    link: "/supplies",
  },
];
</script>

<style scoped>
/* Background image */
.background {
  background: url("../../public/pexels-ben-mack-6775268.jpg")
    no-repeat center center/cover;
  min-height: 100vh; /* full screen at least */
  width: 100%;
  position: relative;
  padding: 60px 0; /* spacing top/bottom */
  height: auto; /* allow expansion with content */
}

/* Overlay (darken background slightly for text readability) */
.background::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
}

/* Ensure content stays above overlay */
v-container,
h1 {
  position: relative;
  z-index: 1;
}

/* Step cards */
.step-card {
  border-radius: 16px; /* curved edges */
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  background-color: #ffffffee; /* slightly transparent white */
}
.step-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
}

/* Step numbers */
.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: black;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
</style>
