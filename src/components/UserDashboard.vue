<template>
  <v-container fluid class="pa-6">
    <!-- Top bar -->
    <v-row justify="space-between" align="center" class="mb-6">
      <v-col cols="auto">
        <h2 class="font-weight-bold">Welcome, {{ userName }}</h2>
        <p class="text-grey">{{ today }}</p>
      </v-col>
      <v-col cols="auto">
       
      </v-col>
    </v-row>

    <!-- Profile Card -->
    <v-card elevation="2" class="pa-6">
      <v-row align="center" class="mb-6">
        <v-col cols="auto">
          <
        </v-col>
        <v-col>
          <h3 class="mb-1">{{ userName }}</h3>
          <p class="text-grey">{{ userEmail }}</p>
        </v-col>
      </v-row>

      <!-- Profile fields -->
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field
            v-model="userName"
            label="Full Name"
            placeholder="Enter full name"
          />
        </v-col>

        <v-col cols="12" md="6">
          <v-select
            v-model="gender"
            label="Gender"
            :items="['Male', 'Female', 'Rather Not Say']"
            placeholder="Select gender"
          />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field
            v-model="dob"
            label="Date of Birth"
            type="date"
          />
        </v-col>
      </v-row>

      <!-- Role selection -->
      <v-divider class="my-6"></v-divider>
      <h4 class="mb-3">Pick a Role</h4>

      <v-row>
        <v-col cols="12" md=4>
            <v-btn to="/start-hosting" color="primary" rounded>
              Continue as Host
            </v-btn>
        </v-col>
        <v-col cols="12" md=4>
            <v-btn to="/become-a-supplier" color="primary" rounded>
              Continue as Supplier
            </v-btn>
        </v-col>
        <v-col cols="12" md=4>
            <v-btn to="/offer-a-service" color="primary" rounded>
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
          <small class="text-grey">1 month ago</small>
        </v-col>
      </v-row>
      
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

// simulate values from login/session
const userName = ref("Amanda")
const userEmail = ref("amanda@example.com")

// profile fields
const gender = ref("")
const dob = ref("")
const role = ref("")

// show today's date
const today = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric",
})

const goToRolePage = () => {
  if (role.value === "Host") {
    router.push("/start-hosting")
  } else if (role.value === "Supply") {
    router.push("/become-a-supplier")
  } else if (role.value === "Offer a Service") {
    router.push("/offer-a-service")
  }
}
</script>
