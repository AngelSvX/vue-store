import NavbarLayout from "@/layouts/NavbarLayout.vue"
import UserDetailView from "@/views/UserDetailView.vue"
import UsersView from "@/views/UsersView.vue"
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router"

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: NavbarLayout,
    children: [
      { path: 'users', component: UsersView, name: 'Users' },
      { path: 'users/:id', component: UserDetailView, name: 'UserDetail' },
    ]
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router