// Forma final que usará el frontend
export class UserDTO {
  id: number
  name: string
  email: string
  city: string

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  constructor(apiResponse: any) {
    this.id = apiResponse.id
    this.name = apiResponse.name
    this.email = apiResponse.email
    this.city = apiResponse.address?.city ?? 'Unknown'
  }
}
