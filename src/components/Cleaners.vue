<template>
  <v-container fluid>
    <v-row>
      <v-col
        v-for="(cleaner, index) in cleaners"
        :key="index"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="cleaner-card pa-4 d-flex align-center" elevation="3">
          <!-- Profile Photo -->
          <v-avatar size="70" class="mr-4">
            <v-img :src="cleaner.photo" alt="Cleaner Photo" />
          </v-avatar>

          <!-- Info Section -->
          <div class="flex-grow-1">
            <div class="text-h6 font-weight-bold">{{ cleaner.name }}</div>
            <div class="text-body-2 text-grey">
              Location: {{ cleaner.location }}
            </div>
            <div class="text-body-2 text-grey">
              Experience: {{ cleaner.experience }} years
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import api from "../axios";
import { ref, onMounted } from "vue";

const cleaners = ref([]);

onMounted(async () => {
  try {
    const response = await api.get("/cleaners");
    cleaners.value = response.data;
  } catch (error) {
    console.error("Error fetching cleaners:", error);
  }
});
</script>

<style scoped>
.cleaner-card {
  border-radius: 16px;
  background-color: #ffffffee;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.cleaner-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
}
</style>
