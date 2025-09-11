<template>
  <v-app>
    <v-main>
      <v-container fluid class="pa-0 fill-height contact-side">
        <v-row no-gutters class="fill-height">
          <!-- LEFT SIDE: CONTACTS -->
          <v-col cols="12" md="6" class="d-flex flex-column justify-center pa-10">
            <div class="text-black mb-6">
              <h4 class="mb-4">Contacts</h4>
              <p class="mb-2 colr"><v-icon size="18" class="mr-2">mdi-map-marker</v-icon> Nairobi West</p>
              <p class="mb-2 colr"><v-icon size="18" class="mr-2">mdi-phone</v-icon> +254 701 829 620</p>
              <p class="mb-2 colr"><v-icon size="18" class="mr-2">mdi-email</v-icon> findbnke@gmail.com</p>
            </div>

            <div class="text-black">
              <h4 class="mb-4">Social Media</h4>
              <div class="d-flex align-center gap-4">
                <v-btn icon variant="text" href="https://tiktok.com/@findbnb_ke" target="_blank">
                  <v-icon href="../../public/tiktok-brands-solid-full.svg">mdi-facebook</v-icon>
                </v-btn>
                <v-btn icon variant="text" href="https://wa.me/0701829620" target="_blank">
                  <v-icon>mdi-whatsapp</v-icon>
                </v-btn>
                <v-btn icon variant="text" href="https://instagram.com/findbnb_ke" target="_blank">
                  <v-icon>mdi-instagram</v-icon>
                </v-btn>
              </div>
            </div>
          </v-col>

          <!-- RIGHT SIDE: SIGNUP -->
          <v-col cols="12" md="6" class="d-flex align-center justify-center">
            <v-card class="pa-10 login-card" elevation="8" max-width="500">
              <h2 class="text-center text-success mb-6 coll">Join Us Today!</h2>

              <v-text-field
                v-model="name"
                label="Full Name"
                variant="outlined"
                density="comfortable"
                class="mb-4"
              ></v-text-field>

              <v-text-field
                v-model="email"
                label="Email Address"
                variant="outlined"
                density="comfortable"
                class="mb-4"
              ></v-text-field>

              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                variant="outlined"
                density="comfortable"
                class="mb-4"
              ></v-text-field>

              <v-text-field
                v-model="confirmPassword"
                label="Confirm Password"
                type="password"
                variant="outlined"
                density="comfortable"
                class="mb-6"
              ></v-text-field>

              <v-btn
                color="brown"
                block
                large
                class="mb-4"
                @click="register"
              >
                Sign Up
              </v-btn>

              <v-spacer></v-spacer>
              <v-spacer></v-spacer>

              <div class="text-center">
                <span>Already have an account? </span>
                <a href="/login" class="font-weight-bold">Log In</a>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../axios"; // 👈 import axios instance

const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const router = useRouter();

const register = async () => {
  try {
    const response = await api.post("/register", {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: confirmPassword.value,
    });

    // save user to localStorage
    localStorage.setItem("user", JSON.stringify(response.data.user));

    console.log("Registration successful:", response.data);

    router.push("/user-dashboard");
  } catch (error) {
    console.error("Full error:", error);

    if (error.response) {
      console.error("Error response data:", error.response.data);
      alert(JSON.stringify(error.response.data, null, 2));
    } else {
      alert("Unexpected error: " + error.message);
    }
  }
};
</script>








<style scoped>
.contact-side {
  background: url("public/pexels-pixabay-275484.jpg") center/cover no-repeat;
}

.login-card {
  border: 2px solid #2196f3; /* Blue outline */
  border-radius: 12px;
  width: 5000px;
  height: 550px;
}

.colr {
  color: #000;
}

a {
  text-decoration: none;
  color: #000;
}

.coll {
  color: bisque;
}
</style>
