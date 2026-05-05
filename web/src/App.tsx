import { Route, Routes } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Beranda from "./pages/beranda"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
    </Routes>
  )
}

export default App
