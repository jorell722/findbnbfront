<template>
  <v-container fluid class="pa-0 colr">
    <!-- Hero Section -->
    <v-sheet dark height="300px" class="d-flex flex-column align-center justify-center colr">
      <h1 class="text-h2 font-weight-bold mb-2">Contact Us</h1>
      <p class="text-subtitle-1 text-center px-6" style="max-width: 700px;">
        Have questions, feedback, or partnership ideas? Reach out to the FindBnB team — 
        we’d love to hear from you.
      </p>
    </v-sheet>

    <!-- Contact Form + Info -->
    <v-container class="my-12">
      <v-row>
        <!-- Contact Form -->
        <v-col cols="12" md="7">
          <v-card elevation="3" class="rounded-xl pa-6">
            <h2 class="text-h5 font-weight-bold mb-6">Send Us a Message</h2>
            <v-form v-model="formValid" @submit.prevent="submitForm">
              <v-text-field
                v-model="form.name"
                label="Your Name"
                :rules="[rules.required]"
                outlined dense class="mb-4"
              />
              <v-text-field
                v-model="form.email"
                label="Your Email"
                type="email"
                :rules="[rules.required, rules.email]"
                outlined dense class="mb-4"
              />
              <v-text-field
                v-model="form.subject"
                label="Subject"
                :rules="[rules.required]"
                outlined dense class="mb-4"
              />
              <v-textarea
                v-model="form.message"
                label="Message"
                rows="5"
                :rules="[rules.required]"
                outlined dense class="mb-6"
              />
              <v-btn :disabled="!formValid" color="primary" type="submit" size="large" class="rounded-pill">
                Send Message
              </v-btn>
            </v-form>
          </v-card>
        </v-col>

        <!-- Contact Info -->
        <v-col cols="12" md="5">
          <v-card elevation="2" class="rounded-xl pa-6">
            <h2 class="text-h5 font-weight-bold mb-6">Get in Touch</h2>

            <v-list density="comfortable">
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-email</v-icon>
                </v-list-item-icon>
                <v-list-item-title>findbnbke@gmail.com</v-list-item-title>
              </v-list-item>

              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-phone</v-icon>
                </v-list-item-icon>
                <v-list-item-title>+254 701 829 620</v-list-item-title>
              </v-list-item>

              
            </v-list>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Map Placeholder -->
    
  </v-container>
</template>

<script setup>
import { ref } from "vue"

const formValid = ref(false)
const form = ref({
  name: "",
  email: "",
  subject: "",
  message: ""
})

const rules = {
  required: (value) => !!value || "This field is required",
  email: (value) =>
    /.+@.+\..+/.test(value) || "E-mail must be valid",
}

const submitForm = () => {
  if (formValid.value) {
    console.log("Form submitted:", form.value)
    alert("Thank you for contacting us! We’ll get back to you soon.")
    form.value = { name: "", email: "", subject: "", message: "" }
  }
}
</script>

<style scoped>
h1, h2 {
  font-family: "Poppins", sans-serif;
}
.colr{
    background: linear-gradient(to right, rgb(178, 121, 37) 0%, rgba(255, 255, 255, 0.5) 100%)
}
</style>
