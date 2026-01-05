import { createRouter, createWebHashHistory } from 'vue-router'
const router = createRouter({
  history: createWebHashHistory(), // hash模式：createWebHashHistory，history模式：createWebHistory
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/home', component: () => import('@/views/HomeItem.vue') },
    { path: '/goods/list', component: () => import('@/views/goods/GoodsList.vue') },
    { path: '/goods/add', component: () => import('@/views/goods/AddGoods.vue') },
    { path: '/goods/category', component: () => import('@/views/goods/GoodsCategory.vue') },
    { path: '/goods/brand', component: () => import('@/views/goods/GoodsBrand.vue') },
    { path: '/orders/list', component: () => import('@/views/orders/OrdersList.vue') },
    { path: '/orders/settings', component: () => import('@/views/orders/OrdersSettings.vue') },
    { path: '/orders/return', component: () => import('@/views/orders/ReturnOders.vue') },
    { path: '/orders/reason', component: () => import('@/views/orders/OrderReason.vue') },
    { path: '/sign', component: () => import('@/views/account/Sign.vue') },
    { path: '/login', component: () => import('@/views/account/Login.vue') },
  ],
})

export default router
