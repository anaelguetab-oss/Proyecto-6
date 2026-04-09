<template>
  <div>
    <h1>BookList</h1>
    <form @submit.prevent>
      <div class="form-row">
        <label for="title">Título:</label>
        <input
          id="title"
          v-model="form.title"
          :class="{ invalid: errors.title }"
          placeholder="Escribe el título"
        />
        <p v-if="errors.title" class="error">{{ errors.title }}</p>
        <p class="hint">Caracteres: {{ form.title.length }}</p>
      </div>

      <div class="form-row">
        <label for="author">Autor:</label>
        <input
          id="author"
          v-model="form.author"
          :class="{ invalid: errors.author }"
          placeholder="Escribe el autor"
        />
        <p v-if="errors.author" class="error">{{ errors.author }}</p>
      </div>

      <div class="form-row">
        <label for="category">Categoría:</label>
        <select
          id="category"
          v-model="form.category"
          :class="{ invalid: errors.category }"
        >
          <option value="">Selecciona una categoría</option>
          <option value="Ficción">Ficción</option>
          <option value="No Ficción">No Ficción</option>
          <option value="Misterio">Misterio</option>
          <option value="Ciencia Ficción">Ciencia Ficción</option>
          <option value="Fantasía">Fantasía</option>
          <option value="Educativo">Educativo</option>
        </select>
        <p v-if="errors.category" class="error">{{ errors.category }}</p>
      </div>

      <button type="button" :disabled="!isValid" @click="addBook">Agregar</button>
    </form>

    <section class="preview">
      <h2>Vista previa</h2>
      <p><strong>Título:</strong> {{ form.title || 'Sin título' }}</p>
      <p><strong>Autor:</strong> {{ form.author || 'Sin autor' }}</p>
      <p><strong>Categoría:</strong> {{ form.category || 'Sin categoría' }}</p>
    </section>
  </div>
</template>

<script>
import { useAddBookViewModel } from '../viewmodels/AddBookViewModel'

export default {
  name: 'AddBook',
  setup() {
    return useAddBookViewModel()
  }
}
</script>

<style scoped>
form {
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
}

.form-row {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input,
select {
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 6px;
}

input.invalid,
select.invalid {
  border-color: #f44336;
}

button {
  background: #04cfb1;
  color: rgb(1, 2, 12);
  border: none;
  padding: 12px 18px;
  cursor: pointer;
  border-radius: 6px;
  min-width: 140px;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #f44336;
  margin: 4px 0 0;
  font-size: 0.9em;
}

.hint {
  margin: 4px 0 0;
  color: #0c0101;
  font-size: 0.85em;
}

.preview {
  width: 100%;
  max-width: 700px;
  margin: 30px auto 0;
  padding: 18px;
  background: #bbf6eb;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: left;
}

.preview h2 {
  margin-top: 0;
}

@media (max-width: 900px) {
  button {
    width: 100%;
    min-width: 0;
  }
}

@media (max-width: 700px) {
  form {
    padding: 0 8px;
  }

  .preview {
    padding: 14px;
  }
}
</style>