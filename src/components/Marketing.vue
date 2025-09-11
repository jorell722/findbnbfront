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
          <!-- Form -->
          <div v-if="!submitted">
            <v-card-title class="mb-6 text-h6 font-weight-bold text-center">
  Please enter your details
</v-card-title>


            <v-form v-model="valid" ref="formRef">
              <!-- Name -->
              <v-text-field
                v-model="form.name"
                label="Professional Name / Company"
                outlined
                dense
                required
              />

              <!-- Profile Photo -->
              <v-file-input
                v-model="form.profile_photo"
                label="Upload Profile Photo"
                outlined
                dense
                accept="image/*"
                prepend-icon="mdi-camera"
              />

              <!-- Years of Experience -->
              <v-text-field
                v-model="form.years_of_experience"
                label="Years of Experience"
                outlined
                dense
                type="number"
              />

              <!-- Phone -->
              <v-text-field
                v-model="form.phone"
                label="Phone"
                outlined
                dense
                required
              />

              <!-- Bio -->
              <v-textarea
                v-model="form.bio"
                label="Bio"
                outlined
                dense
                
              />

              <!-- Submit -->
              <v-btn
                color="yellow darken-1"
                class="mt-6 black--text"
                block
                @click="submitForm"
              >
                Click to proceed
              </v-btn>
            </v-form>
          </div>

          <!-- Success Message -->
          <div v-else class="text-center">
            <h2 class="mb-4">✅ Account saved successfully!</h2>
            <p>You can always update your details later.</p>
            <v-btn color="black" dark class="mt-6" @click="submitted = false">
              Update Again
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { reactive, ref } from "vue";

const valid = ref(false);
const submitted = ref(false);
const formRef = ref(null);

const form = reactive({
  name: "",
  profile_photo: null, // will hold the uploaded file
  years_of_experience: "",
  phone: "",
  bio: "",
});

const submitForm = () => {
  if (form.name && form.phone) {
    console.log("Form submitted:", form);
    submitted.value = true;
  } else {
    alert("Please fill all required fields (Name, Phone).");
  }
};
</script>

<style scoped>
.bg-yellow {
  background-color: #ffe066;
}
</style>
