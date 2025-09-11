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

          <!-- RIGHT SIDE: LOGIN -->
          <v-col cols="12" md="6" class="d-flex align-center justify-center">
            <v-card class="pa-10 login-card" elevation="8" max-width="500">
               <h2 class="text-center text-success mb-6 coll">Welcome back!</h2>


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
                class="mb-6"
              ></v-text-field>
             


              <v-btn
                color="brown"
                block
                large
                class="mb-4"
                
                href="/user-dashboard"
              >
                Log In
              </v-btn>





              <v-spacer></v-spacer>
              <v-spacer></v-spacer>

              <div class="text-center">
                <span>Don't have an account? </span>
                <a href="/sign-up" class="font-weight-bold">Sign Up</a>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"

const router = useRouter()

const email = ref("")
const password = ref("")
const loading = ref(false)
const error = ref("")

const login = async () => {
  loading.value = true
  error.value = ""

  try {
    const { data } = await axios.post("/login", {
      email: email.value,
      password: password.value,
    })

    // save token & user
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))

    router.push("/user-dashboard")
  } catch (err) {
    error.value =
      err.response?.data?.message || "Login failed. Please try again."
  } finally {
    loading.value = false
  }
}
</script>



<style scoped>
.contact-side {
  background: url("public/pexels-pixabay-275484.jpg") center/cover no-repeat;
}

.login-card {
  border: 2px solid #2196f3; /* Blue outline */
  border-radius: 12px;
  width: 5000px;
  height: 400px
}

.colr{
    color:#000
}

a {
  text-decoration: none;
  color: #000;
}
.coll{
    color:bisque;
}
</style>


