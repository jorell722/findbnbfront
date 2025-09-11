import { createRouter, createWebHistory } from 'vue-router'
import StartHosting from '@/components/StartHosting.vue'
import OfferAService from '@/components/OfferAService.vue'
import Home from '@/components/Home.vue'
import Marketing from '@/components/Marketing.vue'
import BecomeASupplier from '@/components/BecomeASupplier.vue'
import Login from '@/components/Login.vue'
import SignUp from '@/components/SignUp.vue'
import CleaningServices from '@/components/CleaningServices.vue'
import HouseManagament from '@/components/HouseManagment.vue'
import Apartments from '@/components/Apartments.vue'

import UserDashboard from '@/components/UserDashboard.vue'
import AboutUs from '@/components/AboutUs.vue'
import ContactUs from '@/components/ContactUs.vue'
import Cleaners from '@/components/Cleaners.vue'
import Supplies from '@/components/Supplies.vue'
import HouseManagers from '@/components/HouseManagers.vue'
import Marketers from '@/components/Marketers.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  
    {
      path: '/offer-a-service',
      name: 'offer a service',
      component: OfferAService
    },
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/start-hosting',
      name: 'start hosting',
      component: StartHosting
    },
   
        {
          path: '/become-a-supplier',
          name: 'become a supplier',
          component: BecomeASupplier
        }
,{
  path: '/login',
  name: 'login',
  component: Login
},
{
  path: '/sign-up',
  name: 'sign up',
  component: SignUp
},
{
  path:'/cleaning-services',
  name:'cleaningservices',
  component: CleaningServices
},
{path: '/marketing',
  name:'marketing',
  component: Marketing

},
{
  path: '/house-management',
  name: 'housemanagement',
  component: HouseManagament
},
{
  path: '/apartments',
  name: 'apartments',
  component: Apartments
},

{
  path: '/user-dashboard',
  name: 'user-dashboard',
  component: UserDashboard
},
{
  path: '/about-us',
  name: 'about-us',
  component: AboutUs
},
{
  path: '/contact-us',
  name: 'contact-us',
  component: ContactUs
},
{
  path: '/cleaners',
  name: 'cleaners',
  component: Cleaners
},
{
  path: '/supplies',
  name: 'supplies',
  component: Supplies
},
{
  path: '/house-managers',
  name: 'house-managers',
  component: HouseManagers
},
{
  path: '/marketers',
  name: 'marketers',
  component: Marketers
}
  ],
})

export default router
