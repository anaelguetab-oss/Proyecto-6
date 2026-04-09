import { ref, onMounted } from 'vue'
import { loadBooks, deleteBook as removeBook } from '../services/bookStorage'

export function useBookListViewModel() {
  const books = ref([])

  const load = () => {
    books.value = loadBooks()
  }

  const deleteBook = (id) => {
    removeBook(id)
    load()
  }

  onMounted(load)

  return {
    books,
    deleteBook
  }
}
