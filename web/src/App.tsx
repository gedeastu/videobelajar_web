import { Route, Routes } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Beranda from "./pages/beranda"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"
import SemuaProduk from "./pages/semua-produk"
import DetailProduk from "./pages/detail-produk"
import MetodePage from "./pages/metode"
import BayarPage from "./pages/bayar"
import UbahMetodePage from "./pages/ubah-metode"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/semua-produk" element={<SemuaProduk />} />
        <Route path="/detail-produk" element={<DetailProduk />} />
        <Route path="/metode" element={<MetodePage />} />
        <Route path="/bayar" element={<BayarPage />} />
        <Route path="/ubah-metode" element={<UbahMetodePage />} />
      </Route>
    </Routes>
  )
}

export default App
