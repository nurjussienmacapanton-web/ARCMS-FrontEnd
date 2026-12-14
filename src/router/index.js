import { defineComponent, h } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/auth/Login.vue'
import AdminLogin from '../pages/auth/AdminLogin.vue'
import Register from '../pages/auth/Register.vue'
import AdminDashboard from '../pages/admin/AdminDashboard.vue'
import AccreditorDashboard from '../pages/accreditor/AccreditorDashboard.vue'
import FacultyDashboard from '../pages/faculty/FacultyDashboard.vue'
import { getAuthToken, getStoredUser } from '../services/api'

const NotFound = defineComponent({
  name: 'NotFound',
  render() {
    return h('h1', '404 - Page Not Found')
  },
})

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/admin', redirect: '/admin/login' },
    { path: '/admin/login', component: AdminLogin },
    {
      path: '/admin/dashboard',
      component: AdminDashboard,
      meta: { requiresAdmin: true },
    },
    { path: '/accreditor/dashboard', component: AccreditorDashboard },
    { path: '/faculty/dashboard', component: FacultyDashboard },
    { path: '/:pathMatch(.*)*', component: NotFound },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAdmin) {
    const token = getAuthToken()
    const user = getStoredUser()
    if (!token || user?.role !== 'ADMIN') {
      return '/admin/login'
    }
  }
  return true
})

export default router
