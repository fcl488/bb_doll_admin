import Vue from 'vue'
import VueRouter from 'vue-router'
import { getToken } from '@/utils/token'
import login from '@/pages/login'
import home from '@/pages/home'
import dashboard from '@/pages/dashboard'
import brand from '@/pages/brand'
import category from '@/pages/category'
import carousel from '@/pages/carousel'
import productList from '@/pages/product/list'
import productAdd from '@/pages/product/create'
import productUpdate from '@/pages/product/update'
import orderList from '@/pages/order/list'
import orderInfo from '@/pages/order/info'
import issueOrder from '@/pages/order/issueOrder'
import issueOrderDetail from '@/pages/order/issueOrderInfo'
import comment from '@/pages/comment'
import user from '@/pages/user'

Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      component: login,
    },
    {
      path: '/home',
      component: home,
      redirect: '/dashboard',
      children: [
        {
          path: '/dashboard',
          component: dashboard,
        },
        {
          path: '/brand',
          component: brand,
        },
        {
          path: '/categoryList',
          component: category,
        },
        {
          path: '/carousel',
          component: carousel,
        },
        {
          path: '/product',
          component: productList,
        },
        {
          path: '/product/add',
          component: productAdd,
        },
        {
          path: '/product/update',
          component: productUpdate,
        },
        {
          path: '/order',
          component: orderList,
        },
        {
          path: '/order/detail',
          component: orderInfo,
        },
        {
          path: '/issueOrder',
          component: issueOrder,
        },
        {
          path: '/issueOrder/detail',
          component: issueOrderDetail,
        },
        {
          path: '/comment',
          component: comment,
        },
        {
          path: '/user',
          component: user,
        },
        {
          path: '/nursing/category',
          component: () => import('@/pages/nursing/category'),
        },
        {
          path: '/nursing/project/list',
          component: () => import('@/pages/nursing/project/list'),
        },
        {
          path: '/nursing/project/edit',
          component: () => import('@/pages/nursing/project/edit'),
        },
        {
          path: '/nursing/medic',
          component: () => import('@/pages/nursing/medic'),
        },
        {
          path: '/nursing/order/list',
          component: () => import('@/pages/nursing/order/list'),
        },
        {
          path: '/nursing/order/info',
          component: () => import('@/pages/nursing/order/info'),
        },
        {
          path: '/nursing/comment',
          component: () => import('@/pages/nursing/comment'),
        },
      ],
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (to.path === '/login') return next()
  const token = getToken()
  if (!token) {
    return next('/login')
  }
  next()
})

export default router
