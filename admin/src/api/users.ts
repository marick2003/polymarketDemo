import type { AdminUser } from '../types'

const mockUsers: AdminUser[] = [
  {
    id: 1,
    name: 'Alice Chen',
    email: 'alice@example.com',
    role: 'Admin',
    active: true,
    joinedAt: '2025-11-02',
  },
  {
    id: 2,
    name: 'Bob Lin',
    email: 'bob@example.com',
    role: 'Operator',
    active: true,
    joinedAt: '2026-01-18',
  },
  {
    id: 3,
    name: 'Cathy Wu',
    email: 'cathy@example.com',
    role: 'Viewer',
    active: false,
    joinedAt: '2026-03-30',
  },
]

export function fetchUsers(): Promise<AdminUser[]> {
  return new Promise((resolve) => setTimeout(() => resolve(mockUsers), 500))
}

export function setUserActive(id: number, active: boolean): Promise<AdminUser> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find((u) => u.id === id)
      if (!user) {
        reject(new Error(`user ${id} not found`))
        return
      }
      user.active = active
      resolve(user)
    }, 400)
  })
}
