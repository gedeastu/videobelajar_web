import Header from "@/components/Header"
import avatarImage from "@/assets/avatar.png"
import logoImage from "@/assets/logo.png"
import { Outlet, useLocation } from "react-router-dom"

const AUTH_ROUTES = new Set(["/login", "/register"])

const MainLayout = () => {
  const location = useLocation()
  const isAuthPage = AUTH_ROUTES.has(location.pathname)

  return (
    <div className="min-h-screen bg-white">
      {!isAuthPage && <Header imgUrl={logoImage} profileUrl={avatarImage} isLoggedIn={false} />}
      <Outlet />
    </div>
  )
}

export default MainLayout
