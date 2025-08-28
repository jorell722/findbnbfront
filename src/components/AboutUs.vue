<template>
  <v-container fluid class="pa-0 colr">
    <!-- Hero Section -->
    <v-sheet dark height="400px" class="d-flex flex-column align-center justify-center colr">
      <h1 class="text-h2 font-weight-bold mb-4">About FindBnB</h1>
      <p class="text-subtitle-1 text-center px-6" style="max-width: 700px;">
        At FindBnB, we make the process of starting your hosting journey easy and accessible, while being as seamless as possible.
      </p>
    </v-sheet>

    <!-- Mission + Vision -->
    <v-container class="my-12">
      <v-row align="stretch" justify="center" dense>
        <v-col cols="12" md="6">
          <v-card elevation="2" class="rounded-xl pa-6">
            <h2 class="text-h5 font-weight-bold mb-4">Our Mission</h2>
            <p>
             To take away the fear of missing out from aspiring hosts, who still are not sure of how to start their hosting journey by providing a platform that is easy to use, reliable and secure.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card elevation="2" class="rounded-xl pa-6">
            <h2 class="text-h5 font-weight-bold mb-4">Our Vision</h2>
            <p>
              To be Kenya's leading short-term rental platform, empowering hosts to design their short-term rentals just as they would please.
            </p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Team Section -->
    <v-container class="my-12">
      <h2 class="text-h4 font-weight-bold text-center mb-10">Meet the Team</h2>
      <v-row justify="center" align="stretch" dense>
        <v-col cols="12" sm="6" md="4" v-for="(member, i) in team" :key="i">
          <v-card elevation="3" class="rounded-xl pa-4 text-center">
            <v-avatar size="120" class="mx-auto mb-4">
              <v-img :src="member.image"></v-img>
            </v-avatar>
            <h3 class="text-h6 font-weight-bold">{{ member.name }}</h3>
            <p class="text-subtitle-2 mb-2">{{ member.role }}</p>
            <p class="text-body-2">{{ member.bio }}</p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- CTA -->
    <v-sheet color="grey-lighten-4" class="py-12">
      <v-container>
        <v-row justify="center" align="center">
          <v-col cols="12" md="8" class="text-center">
            <h2 class="text-h4 font-weight-bold mb-6">Ready to Start Hosting?</h2>
            <p class="text-subtitle-1 mb-6">
              Join Findbnb today and be part of a growing community of hosts, service providers and suppliers.
            </p>
            <v-btn color="primary" size="large" class="rounded-pill mr-4" href="/start-hosting">Start Hosting</v-btn>
            
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>
  </v-container>
</template>

<script setup>
const team = [
  {
    name: "Jorell Macharia",
    role: "Founder & Creative Lead",
    bio: "Drives the vision of FindBnB, focusing on storytelling, brand growth, and client management.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Peter Mwangi",
    role: "Operations Manager",
    bio: "Ensures smooth onboarding of hosts, handling logistics and customer experience.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "David Otieno",
    role: "Tech Lead",
    bio: "Builds and scales the Findbnb platform, making hosting and booking effortless.",
    image: "https://randomuser.me/api/portraits/men/76.jpg"
  }
]
</script>

<style scoped>
h1, h2, h3 {
  font-family: "Poppins", sans-serif;
}
.colr{
    background: linear-gradient(to right, rgb(138, 188, 220) 0%, rgba(255, 255, 255, 0.5) 100%)
}
</style>
