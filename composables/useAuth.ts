// Lightweight session state (persisted via cookie). No backend yet:
// it just flags "in / out" so the login screen is the real entry gate.
export const useAuth = () => {
  const loggedIn = useCookie<boolean>('cadencia_auth', {
    default: () => false,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  })

  const login = () => {
    loggedIn.value = true
  }
  const logout = () => {
    loggedIn.value = false
  }

  return { loggedIn, login, logout }
}
