<template>
  <v-app>
    <v-main>
      <v-container class="hero-background" fluid> 
        <!-- Hero Section -->
        <section class="hero-section d-flex flex-column align-center justify-center">
        <!-- Heading -->
        <h1 class="hero-heading text-center">
          Let's start by finding you an apartment!
        </h1>

        <!-- View All Apartments Button -->
        <v-btn
          class="view-all-btn"
          color="black"
          dark
          large
          elevation="0"
          href="/apartments"
        >
          View All Apartments
        </v-btn>

        <!-- Search Bar -->
        <v-card class="search-bar d-flex align-center px-4 py-2 mt-6" flat>
          <!-- Location -->
           <v-autocomplete
           prepend-inner-icon="mdi-map-marker-outline"
  label="Location"
  :items="['Kilimani', 'Ruaka', 'Nairobi West', 'Kileleshwa', 'Westlands', 'Parklands', 'Lavington', 'Karen', 'Runda', 'Langata','Mombasa']"
  variant="plain"
  clearable
  class="flex-grow-1"
  hide-details
></v-autocomplete>
          

          <!-- Type of Unit -->
           <v-select
  label="Type of Unit"
  :items="['Studio', 'One-bedroom', 'Two-bedroom', 'Three-bedroom', 'Four-bedroom', 'Other']"
  variant="plain"
  clearable
  class="flex-grow-1"
  prepend-inner-icon="mdi-home-outline"
  hide-details
></v-select>

          
          
          <!-- Desired Amenities -->
            <v-autocomplete
           
  label="Desired amenities"
  :items="['Swimming Pool', 'Bar', 'Grill', 'Gym', 'Restaurant', 'Kids Playing Area', 'Shop/Store']"
  variant="plain"
  clearable
  class="flex-grow-1"
  hide-details
></v-autocomplete>

          

          <!-- Search Button -->
          <v-btn
            color="#d3b496"
            class="search-btn"
            elevation="0"
          >
            Search
          </v-btn>
        </v-card>
      </section>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.hero-section {
  
  color: white;
  text-align: center;
  padding: 100px 20px;
}

.hero-heading {
  font-size: 2rem;
  font-weight: 500;
  margin-bottom: 100px;
}

.view-all-btn {
  margin-top: 10px;
  padding: 10px 30px;
  text-transform: none;
  font-weight: bold;
}

.search-bar {
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  width: 1000px;
  margin: auto;
  margin-bottom: 100px;
}

.search-btn {
  color: white;
  font-weight: bold;
  padding: 0 20px;
}
.hero-background{
    background-image: url(../../public/pexels-ben-mack-6775268.jpg);
   background-size: cover; /* Show full image */
  background-repeat: no-repeat;
  background-position: center;
  height: 800px;
  width: auto;
}
</style>
