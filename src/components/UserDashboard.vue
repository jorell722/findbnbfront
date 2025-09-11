<template>
  <v-container fluid class="pa-6">
    <!-- Top bar -->
    <v-row justify="space-between" align="center" class="mb-6">
      <v-col cols="auto">
        <h2 class="font-weight-bold">Welcome, {{ userName }}</h2>
        <p class="text-grey">{{ today }}</p>
      </v-col>
    </v-row>

    <!-- Profile Card -->
    <v-card elevation="2" class="pa-6">
      <v-row align="center" class="mb-6">
        <v-col cols="auto">
          <v-avatar size="64">
            <v-icon large>mdi-account</v-icon>
          </v-avatar>
        </v-col>
        <v-col>
          <h3 class="mb-1">{{ userName }}</h3>
          <p class="text-grey">{{ userEmail }}</p>
        </v-col>
      </v-row>

      <!-- Portfolio Progress -->
      <v-divider class="my-6"></v-divider>
      <h4 class="mb-3">Your Hosting Progress</h4>
      <v-list dense>
        <v-list-item v-for="(item, index) in progress" :key="index">
          <v-list-item-icon>
            <v-icon :color="item.completed ? 'green' : 'grey'">
              {{ item.completed ? 'mdi-check-circle' : 'mdi-checkbox-blank-circle-outline' }}
            </v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>{{ item.task }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>

      <!-- Role selection -->
      <v-divider class="my-6"></v-divider>
      <h4 class="mb-3 text-center">Pick a Role</h4>

      <!-- Main Host Button -->
      <v-row justify="center" class="mb-4">
        <v-col cols="12" md="6" class="text-center">
          <v-btn
            to="/start-hosting"
            color="primary"
            rounded
            large
            class="ma-2"
          >
            Continue as Host
          </v-btn>
        </v-col>
      </v-row>

      <!-- Secondary Buttons -->
      <v-row justify="center">
        <v-col cols="12" md="4" class="text-center">
          <v-btn
            to="/become-a-supplier"
            color="grey lighten-2"
            rounded
            class="ma-2"
          >
            Continue as Supplier
          </v-btn>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <v-btn
            to="/offer-a-service"
            color="grey lighten-2"
            rounded
            class="ma-2"
          >
            Continue as Service Provider
          </v-btn>
        </v-col>
      </v-row>

      <!-- Email Section -->
      <v-divider class="my-6"></v-divider>
      <h4 class="mb-2">My email address</h4>
      <v-row align="center" class="mb-4">
        <v-col cols="auto">
          <v-icon color="primary">mdi-email</v-icon>
        </v-col>
        <v-col>
          <p class="mb-0">{{ userEmail }}</p>
          
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

// User info
const userName = ref("")
const userEmail = ref("")

// Today
const today = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric",
})

// Example progress data (you could fetch this from an API)
const progress = ref([
  { task: "Apartment secured", completed: true },
  { task: "Furniture ready", completed: false },
  { task: "Electronics ready", completed: false },
  { task: "Listing created", completed: false },
])

// Load user from localStorage
onMounted(() => {
  const storedUser = JSON.parse(localStorage.getItem("user"))
  if (storedUser) {
    userName.value = storedUser.name
    userEmail.value = storedUser.email

    // Optional: dynamically set progress based on user role
    // if (storedUser.role === 'host') { progress.value = hostProgress }
  } else {
    router.push("/login")
  }
})
</script>
