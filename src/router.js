import { createRouter, createWebHistory } from 'vue-router'
import BookList from './components/BookList.vue'
import AddBook from './components/AddBook.vue'

const routes = [
  {
    path: '/',
    name: 'BookList',
    component: BookList
  },
  {
    path: '/add',
    name: 'AddBook',
    component: AddBook
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router