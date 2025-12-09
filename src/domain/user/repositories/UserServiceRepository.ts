import axios from 'axios'
import { UserDTO } from '../dto/UserDTO'
import type { IUserRepository } from './UserRepository'

export class UserServiceRepository implements IUserRepository {
  async getUserById(id: number): Promise<UserDTO> {
    const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)

    return new UserDTO(data)
  }
}
