<template>
  <v-container fluid>
    <v-row>
      <v-col
        v-for="(supply, index) in supplies"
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
            :src="supply.image_url || 'https://via.placeholder.com/400x200'"
            height="200px"
            cover
          ></v-img>

          <v-card-text>
            <div class="text-h6 font-weight-bold">
              {{ supply.item_name }}
            </div>
            <div class="text-caption text-grey">
              Supplier: {{ supply.supplier_name }}
            </div>
            <div class="mt-1 text-orange font-weight-medium">
              Price: {{ supply.price }} KES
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

const supplies = ref([]);
const activeIndex = ref(null);

const setActive = (index) => {
  activeIndex.value = index;
};

onMounted(async () => {
  try {
    const response = await api.get("/supplies");
    supplies.value = response.data;
  } catch (error) {
    console.error("Error fetching supplies:", error);
  }
});
</script>

<style scoped>
.active-card {
  background-color: #f5f5dc !important;
  transition: background-color 0.3s ease;
}
</style>
