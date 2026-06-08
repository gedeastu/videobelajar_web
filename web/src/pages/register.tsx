import { useState } from 'react'
import { Link } from 'react-router-dom'
import logoImage from '@/assets/logo.png'
import { Eye, EyeOff, ChevronDown } from 'lucide-react'

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [gender, setGender] = useState('')
  const [phoneCode, setPhoneCode] = useState('+62')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: implement register logic
  }

  /* Shared input style */
  const inputClass =
    'w-full border border-[#0000001A] py-2 px-3 rounded-lg font-dmsans text-[14px] text-[#222325] placeholder:text-[#222325]/70 focus:border-[#3ECF4C] focus:outline-none transition-colors'

  return (
    <div className="min-h-screen bg-[#FFFDF3]">

      {/* ── Logo header ── */}
      <div className="px-7 py-8 shadow-lg bg-white md:px-10">
        <Link to="/">
          <img src={logoImage} alt="videobelajar" className="w-40 md:w-40" />
        </Link>
      </div>

      {/* ── Centered card ── */}
      <main className="flex items-start justify-center px-5 pt-8 pb-16 md:pt-14 lg:pt-16">
        <div className="w-full max-w-md rounded-2xl border border-[#0000001A] bg-white px-6 py-8 shadow-sm md:max-w-lg md:px-10 md:py-10">

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="font-poppins text-[22px] font-semibold text-[#222325] md:text-[26px]">
              Pendaftaran Akun
            </h1>
            <p className="mt-2 font-dmsans text-[14px] text-[#333333AD]">
              Yuk, daftarkan akunmu sekarang juga!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* ── Nama Lengkap ── */}
            <div className="flex flex-col gap-1.5">
              <label className="font-dmsans text-[13px] text-[#333333AD]">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nadin Amizah"
                required
                className={inputClass}
              />
            </div>

            {/* ── E-Mail ── */}
            <div className="flex flex-col gap-1.5">
              <label className="font-dmsans text-[13px] text-[#333333AD]">
                E-Mail <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="babymonster@yg.co.id"
                required
                className={inputClass}
              />
            </div>

            {/* ── No. Hp ── */}
            <div className="flex flex-col gap-1.5">
              <label className="font-dmsans text-[13px] text-[#333333AD]">
                No. Hp <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3">
                {/* Country code selector */}
                <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#0000001A] px-2.5 py-2">
                  {/* Indonesian flag */}
                  <span className="flex h-4 w-6 overflow-hidden rounded-[2px]">
                    <span className="h-1/2 w-full bg-red-600 block" />
                    <span className="h-1/2 w-full bg-white block" />
                  </span>
                  <select
                    value={phoneCode}
                    onChange={(e) => setPhoneCode(e.target.value)}
                    className="appearance-none bg-transparent pr-4 font-dmsans text-[13px] text-[#222325] focus:outline-none"
                  >
                    <option value="+62">+62</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+81">+81</option>
                    <option value="+82">+82</option>
                  </select>
                  <ChevronDown size={14} className="pointer-events-none -ml-3 text-[#333333AD]" />
                </div>

                {/* Phone number input */}
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="897774547878"
                  required
                  className="min-w-0 flex-1 rounded-lg border border-[#0000001A] px-3 py-2 font-dmsans text-[14px] text-[#222325] placeholder:text-[#222325]/70 focus:border-[#3ECF4C] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* ── Kata Sandi ── */}
            <div className="flex flex-col gap-1.5">
              <label className="font-dmsans text-[13px] text-[#333333AD]">
                Kata Sandi <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  required
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-1.5 top-1.5 p-1 text-[#333333AD] transition-colors hover:text-[#222325]"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            {/* ── Konfirmasi Kata Sandi ── */}
            <div className="flex flex-col gap-1.5">
              <label className="font-dmsans text-[13px] text-[#333333AD]">
                Konfirmasi Kata Sandi <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••"
                  required
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-1.5 top-1.5 p-1 text-[#333333AD] transition-colors hover:text-[#222325]"
                  aria-label={showConfirmPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            {/* Lupa Password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="font-dmsans text-[13px] text-[#333333AD] transition-colors hover:text-[#3ECF4C]"
              >
                Lupa Password?
              </Link>
            </div>

            {/* Daftar button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#3ECF4C] py-3 font-dmsans text-[15px] font-semibold text-white transition-colors hover:bg-[#35b842] active:scale-[0.98]"
            >
              Daftar
            </button>

            {/* Masuk button */}
            <Link
              to="/login"
              className="flex w-full items-center justify-center rounded-lg bg-[#E2FCD9CC] py-2.5 font-dmsans text-[15px] font-semibold text-[#3ECF4C] transition-colors hover:bg-[#3ECF4C]/5 active:scale-[0.98]"
            >
              Masuk
            </Link>

            {/* Divider "atau" */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[#0000001A]" />
              <span className="font-dmsans text-[13px] text-[#333333AD]">atau</span>
              <div className="h-px flex-1 bg-[#0000001A]" />
            </div>

            {/* Google sign up */}
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#0000001A] py-3 font-dmsans text-[14px] font-medium text-[#222325] transition-colors hover:bg-[#f5f5f5] active:scale-[0.98]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Daftar dengan Google
            </button>

          </form>
        </div>
      </main>
    </div>
  )
}

export default RegisterPage
