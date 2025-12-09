<template>
  <section>
    <h2>User Info</h2>

    <div v-if="isLoading">Cargando usuario...</div>

    <div v-else-if="error">
      <p>{{ error }}</p>
    </div>

    <div v-else-if="user">
      <p><strong>ID:</strong> {{ user.id }}</p>
      <p><strong>Nombre:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Ciudad:</strong> {{ user.city }}</p>
    </div>

    <button class="mt-4 px-3 py-1 border rounded text-sm" @click="reload">
      Cargar otro usuario (random 1-10)
    </button>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUser } from '@/composables/common/useUser'

const { user, isLoading, error, loadUser } = useUser()

const reload = () => {
  const randomId = Math.floor(Math.random() * 10) + 1
  loadUser(randomId)
}

onMounted(() => {
  loadUser(1)
})
</script>
