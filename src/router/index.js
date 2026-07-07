import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import DashboardLayout from '../layouts/DashboardLayout.vue'

import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import TeamView from '../views/TeamView.vue'
import BlogView from '../views/BlogView.vue'
import BlogPostView from '../views/BlogPostView.vue'
import ContactView from '../views/ContactView.vue'
import MyOrdersView from '../views/MyOrdersView.vue'

import AdminOverview from '../views/admin/OverviewView.vue'
import AdminProducts from '../views/admin/ProductsView.vue'
import AdminInquiries from '../views/admin/InquiriesView.vue'
import AdminOrders from '../views/admin/OrdersView.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: HomeView
      },
      {
        path: 'products',
        name: 'products',
        component: ProductsView
      },
      {
        path: 'team',
        name: 'team',
        component: TeamView
      },
      {
        path: 'blog',
        name: 'blog',
        component: BlogView
      },
      {
        path: 'blog/:id',
        name: 'blog-post',
        component: BlogPostView
      },
      {
        path: 'contact',
        name: 'contact',
        component: ContactView
      },
      {
        path: 'orders',
        name: 'my-orders',
        component: MyOrdersView
      }
    ]
  },
  {
    path: '/admin',
    component: DashboardLayout,
    children: [
      {
        path: '',
        name: 'admin-overview',
        component: AdminOverview
      },
      {
        path: 'products',
        name: 'admin-products',
        component: AdminProducts
      },
      {
        path: 'inquiries',
        name: 'admin-inquiries',
        component: AdminInquiries
      },
      {
        path: 'orders',
        name: 'admin-orders',
        component: AdminOrders
      }
    ]
  },
  {
    path: '/dashboard',
    redirect: '/admin'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
