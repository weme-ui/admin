export interface AuthUser {
  id: string
  username: string
  avatar: string
  role: string
}

export function useAuthUser() {
  const user = computed<AuthUser>(() => ({
    id: '1234567890',
    username: '乐窝罗',
    avatar: 'https://avatars.githubusercontent.com/u/83773025?s=64&v=4',
    role: '管理员',
  }))

  return {
    user,
  }
}
