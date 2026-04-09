<template>
  <div id="app">
    <div class="content-wrapper">
      <nav>
        <router-link to="/">Lista de Libros</router-link> |
        <router-link to="/add">Agregar Libro</router-link>
      </nav>
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
html {
  box-sizing: border-box;
}
*, *::before, *::after {
  box-sizing: inherit;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  min-height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)),
    url('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1500&q=80')
      center/cover no-repeat;
  background-attachment: fixed;
  padding: 40px 16px;
}

.content-wrapper {
  background: rgba(255, 255, 255, 0.94);
  width: min(95vw, 900px);
  margin: 0 auto;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}

nav {
  margin-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

nav a {
  margin: 0;
  text-decoration: none;
  color: #42b883;
}

nav a.router-link-active {
  font-weight: bold;
}

@media (max-width: 900px) {
  #app {
    padding: 32px 14px;
  }

  .content-wrapper {
    padding: 24px;
  }
}

@media (max-width: 700px) {
  .content-wrapper {
    width: 98vw;
    padding: 20px;
    border-radius: 14px;
  }

  nav {
    gap: 8px;
  }
}

@media (max-width: 500px) {
  #app {
    padding: 24px 10px;
  }

  .content-wrapper {
    padding: 16px;
  }

  nav {
    gap: 6px;
  }
  
  nav a {
    width: 100%;
  }
}
</style>
