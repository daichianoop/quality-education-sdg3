// Simple hardcoded admin authentication
const ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USERNAME || "admin",
  password: process.env.ADMIN_PASSWORD || "Admin123",
}

export interface AdminSession {
  isAuthenticated: boolean
  username?: string
  loginTime?: number
}

export function authenticateAdmin(username: string, password: string): boolean {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password
}

export function setAdminSession(): void {
  const session: AdminSession = {
    isAuthenticated: true,
    username: ADMIN_CREDENTIALS.username,
    loginTime: Date.now(),
  }
  localStorage.setItem("admin_session", JSON.stringify(session))
}

export function getAdminSession(): AdminSession {
  if (typeof window === "undefined") {
    return { isAuthenticated: false }
  }

  try {
    const sessionData = localStorage.getItem("admin_session")
    if (!sessionData) {
      return { isAuthenticated: false }
    }

    const session: AdminSession = JSON.parse(sessionData)

    // Check if session is expired (24 hours)
    const twentyFourHours = 24 * 60 * 60 * 1000
    if (session.loginTime && Date.now() - session.loginTime > twentyFourHours) {
      clearAdminSession()
      return { isAuthenticated: false }
    }

    return session
  } catch {
    return { isAuthenticated: false }
  }
}

export function clearAdminSession(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("admin_session")
  }
}

export function isAdminAuthenticated(): boolean {
  return getAdminSession().isAuthenticated
}
