import type { UserDTO } from '../dto/UserDTO'

export interface IUserRepository {
  getUserById(id: number): Promise<UserDTO>
}
