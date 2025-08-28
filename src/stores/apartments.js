// stores/apartments.js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useApartmentsStore = defineStore("apartments", () => {
  const activeIndex = ref(null);

  const setActive = (index) => {
    activeIndex.value = index;
  };

  const houses = ref([
    {
      price: "Ksh.7,000,000",
      address: "Sepal Gardens Kileleshwa",
      status: "Available",
      bed: 1,
      bath: 1,
      area: 160,
      img: "public/pexels-anna-filyaeva-1223955-2370932.jpg"
    },
    {
      price: "Ksh.12,000,000",
      address: "Marina Bay Apartments",
      status: "Sold",
      bed: 2,
      bath: 2,
      area: 200,
      img: "public/pexels-bluerhinomedia-3663530.jpg"
    },
    {
      price: "Ksh.20,000,000",
      address: "Valley Heights Apartments",
      status: "Sold",
      bed: 3,
      bath: 4,
      area: 360,
      img: "public/pexels-fotoaibe-1571460.jpg"
    },
    {
      price: "Ksh.15,000,000",
      address: "Himalaya Heights",
      status: "Available",
      bed: 3,
      bath: 3,
      area: 320,
      img: "public/pexels-houzlook-3797991.jpg"
    },
    {
      price: "Ksh.20,000,000",
      address: "Wilma Apartments",
      status: "Available",
      bed: 3,
      bath: 4,
      area: 360,
      img: "public/pexels-jvdm-1454805.jpg"
    },
    {
      price: "Ksh.20,000,000",
      address: "Orchid Residency by Kaisa",
      status: "Available",
      bed: 3,
      bath: 4,
      area: 360,
      img: "public/pexels-sevenstormphotography-439391.jpg"
    }
  ]);

  return { houses, activeIndex, setActive };
});
