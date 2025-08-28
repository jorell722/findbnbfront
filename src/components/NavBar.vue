<template>
  <div>
    <v-app-bar app flat class="px-md-10 clor" >
      <div class="d-flex align-center">
        <v-btn href="/">
          <v-icon color="#ffae42" size="24">mdi-home-outline</v-icon>
        </v-btn>
        <v-toolbar-title class="ml-2 font-weight-bold" style="color: #333;">FindBnB</v-toolbar-title>
      </div>

      <v-spacer></v-spacer>

      <!-- Desktop navigation -->
      <div class="d-flex align-center d-none d-md-flex">
        
        <v-btn text class="font-weight-regular" color="#555" href="/about-us">About Us</v-btn>

        <v-btn  href="/contact-us" rounded depressed class="ml-4 font-weight-regular" color="#f8f8f8" style="color: #333;">
          Contact
          <v-icon right>mdi-arrow-top-right</v-icon>
        </v-btn>
      </div>

      <!-- Mobile navigation toggle button -->
      
    </v-app-bar>

    <!-- Mobile navigation drawer -->
    
  </div>
</template>

<script>
export default {
  name: 'Navbar',
  data: () => ({
    drawer: false,
  }),
};
</script>

<style scoped>
.v-toolbar__title {
  font-size: 1.25rem;
}
.colr{
  background: linear-gradient(to right, rgba(230, 245, 255, 1) 0%, rgba(255, 255, 255, 0.5) 100%);
}
</style>
