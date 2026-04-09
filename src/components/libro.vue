<template>
  <div>
    <h1>Lista de Libros</h1>
    <ul v-if="books.length">
      <li v-for="book in books" :key="book.id">
        <strong>{{ book.title }}</strong> por {{ book.author }}
        <button @click="deleteBook(book.id)">Eliminar</button>
      </li>
    </ul>
    <p v-else>No hay libros en la lista.</p>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'BookList',
  setup() {
    const books = ref([])

    const loadBooks = () => {
      const storedBooks = localStorage.getItem('books')
      if (storedBooks) {
        books.value = JSON.parse(storedBooks)
      }
    }

    const deleteBook = (id) => {
      books.value = books.value.filter(book => book.id !== id)
      localStorage.setItem('books', JSON.stringify(books.value))
    }

    onMounted(() => {
      loadBooks()
    })

    return {
      books,
      deleteBook
    }
  }
}
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}

li {
  margin: 10px 0;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}

button {
  margin-left: 10px;
  background: #f44336;
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
}

button:hover {
  background: #d32f2f;
}
</style>