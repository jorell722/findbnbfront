<template>
  <v-container fluid>
    <v-row>
      <v-col
        v-for="(marketer, index) in marketers"
        :key="index"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="profile-card pa-4 d-flex align-center" elevation="3">
          <!-- Profile Photo -->
          <v-avatar size="70" class="mr-4">
            <v-img :src="marketer.photo" alt="Marketer Photo" />
          </v-avatar>

          <!-- Info -->
          <div class="flex-grow-1">
            <div class="text-h6 font-weight-bold">{{ marketer.name }}</div>
            <div class="text-body-2 text-grey">
              Location: {{ marketer.location }}
            </div>
            <div class="text-body-2 text-grey">
              Specialty: {{ marketer.specialty }}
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

const marketers = ref([]);

onMounted(async () => {
  try {
    const response = await api.get("/marketers");
    marketers.value = response.data;
  } catch (error) {
    console.error("Error fetching marketers:", error);
  }
});
</script>

<style scoped>
.profile-card {
  border-radius: 16px;
  background-color: #ffffffee;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.profile-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
}
</style>
