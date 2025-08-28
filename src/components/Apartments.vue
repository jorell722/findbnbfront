<template>
  <v-container fluid>
    <v-row>
      <v-col
        v-for="(house, index) in apartmentsStore.houses"
        :key="index"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card
          class="ma-3"
          elevation="6"
          :class="{ 'active-card': apartmentsStore.activeIndex === index }"
          @click="apartmentsStore.setActive(index)"
        >
          <v-img
            :src="house.img"
            height="200px"
            cover
          ></v-img>

          <v-card-text>
            <div class="text-h6 font-weight-bold">
              {{ house.price }}
            </div>
            <div class="text-caption text-grey">
              {{ house.address }}
            </div>

            <div
              :class="{
                'text-red': house.status === 'Sold',
                'text-green': house.status === 'Available',
                
              }"
              class="mt-1"
            >
              {{ house.status }}
            </div>

            <v-row class="mt-2" dense>
              <v-col cols="4" class="d-flex align-center">
                <v-icon size="18" class="mr-1">mdi-bed</v-icon>
                <span>{{ house.bed }}</span>
              </v-col>
              <v-col cols="4" class="d-flex align-center">
                <v-icon size="18" class="mr-1">mdi-shower</v-icon>
                <span>{{ house.bath }}</span>
              </v-col>
              <v-col cols="4" class="d-flex align-center">
                <v-icon size="18" class="mr-1">mdi-ruler-square</v-icon>
                <span>{{ house.area }}m</span>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useApartmentsStore } from "@/stores/apartments";

const apartmentsStore = useApartmentsStore();
</script>

<style scoped>
.active-card {
  background-color: #f5f5dc !important; /* Beige */
  transition: background-color 0.3s ease;
}
</style>
