<template>
  <v-container fluid class="pa-0">
    <!-- Header -->
    <v-row class="bg-yellow pa-4 align-center">
      <v-col cols="12" md="6" class="d-flex align-center">
        <v-icon size="36">mdi-briefcase-outline</v-icon>
        <h2 class="ml-3 font-weight-bold">Build your portfolio in minutes</h2>
      </v-col>
    </v-row>

    <v-row>
      <!-- Left Side -->
      <v-col cols="12" md="6" class="d-flex flex-column justify-center align-center">
        <div
          class="rounded-circle d-flex flex-column align-center justify-center"
          style="background-color: black; width: 300px; height: 300px;"
        >
          <h3 class="white--text text-center">Build your <br />Portfolio instantly !!</h3>
        </div>
        <p class="mt-6">Start testing in minutes !</p>
      </v-col>

      <!-- Right Side -->
      <v-col cols="12" md="6">
        <v-card elevation="0" class="pa-6">
          <v-btn color="black" dark class="mb-6">Please enter your details</v-btn>

          <v-form v-model="valid" ref="form">
            <v-text-field
              v-model="form.fullName"
              label="Full Name"
              outlined
              dense
              required
            ></v-text-field>

            <v-textarea
              v-model="form.bio"
              label="Bio"
              outlined
              dense
              required
            ></v-textarea>

            <v-text-field
              v-model="form.contact"
              label="Contact"
              outlined
              dense
              required
            ></v-text-field>

            <v-btn
              color="yellow darken-1"
              class="mt-6 black--text"
              block
              @click="submitForm"
            >
              Click to proceed
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from "vue";

const valid = ref(false);
const form = ref({
  fullName: "",
  bio: "",
  contact: "",
});

const submitForm = () => {
  if (form.value.fullName && form.value.bio && form.value.contact) {
    alert("Form submitted: " + JSON.stringify(form.value, null, 2));
  } else {
    alert("Please fill all fields.");
  }
};
</script>

<style scoped>
.bg-yellow {
  background-color: #ffe066;
}
</style>
