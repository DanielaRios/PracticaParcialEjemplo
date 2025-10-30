<template>
  <div class="container-fluid mt-3">
    <div class="card">
      <header class="card-header">
        <h1>Ejemplo-Parcial Dani</h1>
      </header>
      <main class="card-body">
        <br>
        <Navbar />
        <RouterView />

      </main>
    </div>
  </div>
</template>


<script>
import Navbar from './components/Navbar.vue'

export default {
  name: 'app',
  components: {
    Navbar
  }
}
</script>


<style scoped>

.card-header {
  background-color: #91488c;
  color: white;
}

</style>
