import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { addBook } from '../services/bookStorage'
import { Book } from '../models/book'

export function useAddBookViewModel() {
  const router = useRouter()

  const form = reactive({
    title: '',
    author: '',
    category: ''
  })

  const errors = reactive({
    title: '',
    author: '',
    category: ''
  })

  const isValid = computed(() => Book.validate(form))

  const validateForm = () => {
    errors.title = form.title ? '' : 'El título es requerido.'
    errors.author = form.author ? '' : 'El autor es requerido.'
    errors.category = form.category ? '' : 'La categoría es requerida.'
    return isValid.value
  }

  const addBookCommand = () => {
    if (!validateForm()) {
      return
    }

    const book = new Book({
      title: form.title,
      author: form.author,
      category: form.category
    })

    addBook(book)
    form.title = ''
    form.author = ''
    form.category = ''
    router.push('/')
  }

  return {
    form,
    errors,
    isValid,
    addBook: addBookCommand
  }
}
