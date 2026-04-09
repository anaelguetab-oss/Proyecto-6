<template>
  <div>
    <h1>Lista de Libros</h1>
    <ul v-if="books.length">
      <li v-for="book in books" :key="book.id">
        <strong>{{ book.title }}</strong> por {{ book.author }}
        <span class="category">{{ book.category }}</span>
        <button @click="deleteBook(book.id)">Eliminar</button>
      </li>
    </ul>
    <p v-else>No hay libros en la lista.</p>
  </div>
</template>

<script>
import { useBookListViewModel } from '../viewmodels/BookListViewModel'

export default {
  name: 'BookList',
  setup() {
    return useBookListViewModel()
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
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.category {
  background: #2196f3;
  color: white;
  padding: 6px 10px;
  border-radius: 4px;
  font-size: 0.85em;
  margin: 0 10px;
}

button {
  margin-left: 10px;
  background: #f44336;
  color: white;
  border: none;
  padding: 8px 14px;
  cursor: pointer;
  border-radius: 6px;
}

button:hover {
  background: #d32f2f;
}

@media (max-width: 900px) {
  li {
    flex-wrap: wrap;
  }
}

@media (max-width: 700px) {
  li {
    flex-direction: column;
    align-items: stretch;
  }

  .category {
    margin: 10px 0 0;
  }

  button {
    width: 100%;
    margin-left: 0;
  }
}
</style>