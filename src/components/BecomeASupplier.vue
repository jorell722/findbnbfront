<template>
  <v-container class="d-flex flex-column align-center offer-bg" fluid>
    <h1 class="offer-title mb-8">What would you like to supply?</h1>
    <v-row justify="center" class="w-100">
      <v-col cols="12" md="3" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/cleaning-services">
          <div class="icon-circle mb-6">
            <img src="../../public/cleaning (1).png" alt="cleaning image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">Furniture</v-card-title>
          <v-card-text class="offer-card-text">
            Provide high-quality furniture for short-term rental units, including beds, sofas, and dining sets.
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="3" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/house-management">
          <div class="icon-circle mb-6">
            <img src="../../public/property.png" alt="property image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">Cloths</v-card-title>
          <v-card-text class="offer-card-text">
            Supply towels, bedsheets and all other types of cloths.
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="3" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/marketing">
          <div class="icon-circle mb-6">
            <img src="../../public/photography.png" alt="photography image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">Electronics</v-card-title>
          <v-card-text class="offer-card-text">
            Supply electronic appliances from commonly-used ones to unique gadgets.
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="3" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/house-management">
          <div class="icon-circle mb-6">
            <img src="../../public/property.png" alt="property image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">Extra Supplies</v-card-title>
          <v-card-text class="offer-card-text">
            Provide supplies such as key lock boxes and more.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.offer-bg {
  background: linear-gradient(
  135deg,
  #f2ede4 0%,    /* pale beige */
  #e1dacb 40%,   /* light tan */
  #ebdec3 100%   /* warm beige */
);

  height: 500px;
}
.offer-title {
  color: #5a4a2d;
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  font-family: 'Poppins', 'Montserrat', Arial, sans-serif;
}
.offer-card {
  background: linear-gradient(135deg, #e2cfa2 0%, #e3e1dd 40%, #dfceb3 100%);
  color: #fff;
  border-radius: 16px;
  min-height: 350px;
  box-shadow: 0 8px 32px rgba(44, 29, 16, 0.12);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
}
.offer-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 16px 40px rgba(44, 29, 16, 0.18);
}
.icon-circle {
  background: #fff;
  border-radius: 50%;
  width: 90px;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: 0 2px 12px rgba(44, 29, 16, 0.10);
}
.offer-card-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #000000;
  font-family: 'Poppins', 'Montserrat', Arial, sans-serif;
}
.offer-card-text {
  color: #32799c;
  font-size: 1.05rem;
  font-family: 'Poppins', 'Montserrat', Arial, sans-serif;
}
@media (max-width: 960px) {
  .offer-title {
    font-size: 2rem;
  }
  .offer-card {
    min-height: 280px;
    padding: 1.5rem !important;
  }
  .icon-circle {
    width: 64px;
    height: 64px;
  }
}
</style>