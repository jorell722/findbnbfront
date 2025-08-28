<template>
  <v-container class="d-flex flex-column align-center offer-bg" fluid>
    <h1 class="offer-title mb-8">Pick a service to offer.</h1>
    <v-row justify="center" class="w-100">
      <v-col cols="12" md="4" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/cleaning-services">
          <div class="icon-circle mb-6">
            <img src="../../public/cleaning (1).png" alt="cleaning image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">Cleaning Services</v-card-title>
          <v-card-text class="offer-card-text">
            Ensure cleanliness of the house and cloths is maintained in the unit(s).
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/marketing">
          <div class="icon-circle mb-6">
            <img src="../../public/photography.png" alt="photography image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">Marketing and Photography</v-card-title>
          <v-card-text class="offer-card-text">
            Drag traffic to the designated units, manage social media accounts and take and record professional footage of the house(s).
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4" class="pa-4">
        <v-card class="offer-card d-flex flex-column align-center text-center pa-8 h-80" elevation="8" to="/house-management">
          <div class="icon-circle mb-6">
            <img src="../../public/property.png" alt="property image" style="width: 48px; height: 48px;">
          </div>
          <v-card-title class="font-weight-bold offer-card-title">House Management</v-card-title>
          <v-card-text class="offer-card-text">
            Manage and oversee the unit's activities and other third parties after agreement with the host(s).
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

  min-height: 100vh;
}
.offer-title {
  color: #5a4a2d;
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  font-family: 'Poppins', 'Montserrat', Arial, sans-serif;
}
.offer-card {
  background: linear-gradient(135deg, #e2cfa2 0%, #b89d6a 40%, #2d1910 100%);
  color: #fff;
  border-radius: 16px;
  min-height: 350px;
  box-shadow: 0 8px 32px rgba(44, 29, 16, 0.12);
  transition: transform 0.2s, box-shadow 0.2s;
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
  color: #fff;
  font-family: 'Poppins', 'Montserrat', Arial, sans-serif;
}
.offer-card-text {
  color: #f5f5f5;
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