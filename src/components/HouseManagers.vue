<template>
  <v-container fluid>
    <v-row>
      <v-col
        v-for="(manager, index) in houseManagers"
        :key="index"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card
          class="ma-3"
          elevation="6"
          :class="{ 'active-card': activeIndex === index }"
          @click="setActive(index)"
        >
          <v-img
            :src="manager.image_url || 'https://via.placeholder.com/400x200'"
            height="200px"
            cover
          ></v-img>

          <v-card-text>
            <div class="text-h6 font-weight-bold">
              {{ manager.name }}
            </div>
            <div class="text-caption text-grey">
              📍 {{ manager.location }}
            </div>
            <div class="mt-1 text-purple font-weight-medium">
              Managed Houses: {{ manager.managed_houses }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../axios";

const houseManagers = ref([]);
const activeIndex = ref(null);

const setActive = (index) => {
  activeIndex.value = index;
};

onMounted(async () => {
  try {
    const response = await api.get("/house-managers");
    houseManagers.value = response.data;
  } catch (error) {
    console.error("Error fetching house managers:", error);
  }
});
</script>

<style scoped>
.active-card {
  background-color: #f5f5dc !important;
  transition: background-color 0.3s ease;
}
</style>
