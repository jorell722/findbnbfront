<template>
  \
  <v-container fluid class="fill-height home-container pa-0">
    <v-row no-gutters class="fill-height align-center justify-center">
      <!-- Main content area with gradient background -->
      <v-col cols="12" class="fill-height d-flex flex-column home-content pa-md-10" style="background: linear-gradient(to right, rgba(230, 245, 255, 1) 0%, rgba(255, 255, 255, 0.5) 100%);">
        <v-container class="flex-grow-1 d-flex flex-column justify-center pa-0">
          <v-row>
            <!-- Left side content -->
            <v-col cols="12" md="7" class="d-flex flex-column justify-center align-start pa-4 pa-md-0">
              <h1 class="text-h4 text-sm-h3 text-md-h2 font-weight-bold" style="line-height: 1.2;">
                <span style="color: #ff8e42;">Join the short-term</span><br>
                <span style="color: #333;">rental community today!</span><br>
                
              </h1>
              <p class="mt-4 text-subtitle-1" style="color: #666;">
                Are you a host (aspiring or active), service provider or product supplier?<br>
              List with us!</p>
              <v-btn  href="/sign-up"  rounded depressed class="mt-8 pa-8 pb-12" color="#333" style="color: white; ">
               Get Started
              </v-btn>

             
            </v-col>

            <!-- Right side image (hidden on mobile) -->
            <v-col cols="12" md="5"  class="d-none d-md-flex align-end justify-end">
              <v-img src="../../public/Screenshot_2025-08-12_131254-removebg-preview.png"
                     alt="A modern suburban house"
                     contain
                     max-height="90vh"
                     class="house-image"
                     style="border-radius: 20px;">
                <template v-slot:placeholder>
                  <v-row class="fill-height ma-0" align="center" justify="center">
                    <v-progress-circular indeterminate color="grey lighten-5"></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
            </v-col>
          </v-row>
        </v-container>
      </v-col>
    </v-row>

    
    
  </v-container>
</template>

<script>
export default {
  name: 'Home',
};
</script>

<style scoped>
.home-container {
  position: relative;
}

.home-content {
  position: relative;
  overflow: hidden;
}

.social-buttons {
  position: absolute;
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
  z-index: 10;
  display: none; /* Hide by default, show on desktop */
}

@media (min-width: 960px) {
  .social-buttons {
    display: flex;
  }
}
</style>
