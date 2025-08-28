import {defineStore} from 'pinia';
import {ref, computed} from 'vue';

export const useApartmentDetailsStore = defineStore('apartmentDetails', () => {
    const apartment = ref(null);

    const setActive = (index) => {
        activeIndex.value = index;
    };

    const house_details= ref([
        {
            id: 1,
            title: "Cozy Apartment",
            description: "A cozy apartment in the city center.",
            price: 120,
            location: "New York",
            amenities: ["Wi-Fi", "Air Conditioning", "Parking"]
        },
        {
            id: 2,
            title: "Beachfront Condo",
            description: "A beautiful condo with ocean views.",
            price: 200,
            location: "Miami",
            amenities: ["Wi-Fi", "Pool", "Gym"]
        },
        {
            id: 3,
            title: "Mountain Cabin",
            description: "A rustic cabin in the mountains.",
            price: 150,
            location: "Aspen",
            amenities: ["Wi-Fi", "Fireplace", "Ski-in/Ski-out"]
        }
    ]);

    return {apartment, setApartment, getApartment};
}
);