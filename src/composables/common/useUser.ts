import { ref } from 'vue'
import { UserServiceRepository } from '@/domain/user/repositories/UserServiceRepository'
import type { UserDTO } from '@/domain/user/dto/UserDTO'

export function useUser() {
  const user = ref<UserDTO | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const userRepository = new UserServiceRepository()

  const loadUser = async (id: number) => {
    try {
      isLoading.value = true
      error.value = null

      const result = await userRepository.getUserById(id)
      user.value = result
    } catch (err) {
      console.error(err)
      error.value = 'Error al cargar el usuario'
      user.value = null
    } finally {
      isLoading.value = false
    }
  }

  return {
    user,
    isLoading,
    error,
    loadUser,
  }
}
