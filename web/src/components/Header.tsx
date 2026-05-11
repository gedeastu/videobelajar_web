import { ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"
import { Button, buttonVariants } from "./ui/button"

type HeaderProps = {
  imgUrl?: string
  title?: string
  profileUrl?: string
  isLoggedIn?: boolean
}

const Header = ({ imgUrl, title, profileUrl, isLoggedIn = false }: HeaderProps) => {
  return (
    <header className="h-[80px] flex items-center border-b border-[#0000002A] bg-white py-[14px] px-[20px] lg:px-[120px]">
      {title ? (
        <Link
          to="/"
          className={buttonVariants({
            variant: "link",
          })}
        >
          <ArrowLeft />
          <p>{title}</p>
        </Link>
      ) : (
        <div className="flex w-full items-center justify-between">
          <img src={imgUrl} alt="logo" className="w-32 lg:w-[193px]" />

          {isLoggedIn ? (
            <div className="flex items-center space-between">
              <Link
                to="/category"
                className={buttonVariants({
                  variant: "link",
                  className: "text-[#1D2433]/70",
                })}
              >
                Kategori
              </Link>
              <Link
                to="/profile"
                className={buttonVariants({
                  variant: "link",
                })}
              >
                <img src={profileUrl} alt="profile" className="h-[44px] w-[44px]" />
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/category"
                className={buttonVariants({
                  variant: "link",
                })}
              >
                Kategori
              </Link>
              <Button variant={"default"} className={`bg-[#3ECF4C] text-white text-[16px] p-5`}>
                Login
              </Button>
              <Button variant={"outline"} className={`border-[#3ECF4C] text-[#3ECF4C] text-[16px] p-5`}>
                Register
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export default Header
