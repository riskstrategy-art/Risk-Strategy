<template>
  <div id="app">
    <header>
      <h1>Health Assessment Tool</h1>
    </header>
    <main>
      <Authentication />
      <!-- Your other components will go here -->
    </main>
  </div>
</template>

<script setup>
import Authentication from './components/Authentication.vue';
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
