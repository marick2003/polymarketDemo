export interface AdminUser {
  id: number
  name: string
  email: string
  role: 'Admin' | 'Operator' | 'Viewer'
  active: boolean
  joinedAt: string
}
