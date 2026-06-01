import { ArrowLeft, Menu } from "lucide-react"
import { Link } from "react-router-dom"
import { Button, buttonVariants } from "./ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "./ui/drawer"

type HeaderProps = {
  imgUrl?: string
  title?: string
  profileUrl?: string
  isLoggedIn?: boolean
}

const Header = ({ imgUrl, title, profileUrl, isLoggedIn = false }: HeaderProps) => {
  return (
    <header className="flex h-20 w-full items-center border-b border-[#0000002A] bg-white px-5 py-3.5 lg:px-30">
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
          <img src={imgUrl} alt="logo" className="w-40 lg:w-48.25" />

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
                <img src={profileUrl} alt="profile" className="h-11 w-11" />
              </Link>
            </div>
          ) : (
            <>
              <Drawer direction="right">
                <DrawerTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Buka menu"
                    className="shrink-0 text-[#1D2433] lg:hidden"
                  >
                    <Menu className="size-6"/>
                  </Button>
                </DrawerTrigger>
                <DrawerContent className="fixed inset-y-0 right-0 h-dvh border-l bg-white p-6 text-[#1D2433] shadow-xl data-[vaul-drawer-direction=right]:w-[85vw] data-[vaul-drawer-direction=right]:max-w-none data-[vaul-drawer-direction=right]:rounded-none sm:data-[vaul-drawer-direction=right]:max-w-none">
                  <DrawerHeader className="p-0 text-left">
                    <DrawerTitle className="text-lg font-bold">Menu</DrawerTitle>
                  </DrawerHeader>
                  <nav className="mt-6 flex flex-col items-start gap-2">
                    <DrawerClose asChild>
                      <Link
                        to="/category"
                        className={buttonVariants({
                          variant: "link",
                          className: "px-0 text-[#1D2433]/70",
                        })}
                      >
                        Kategori
                      </Link>
                    </DrawerClose>
                    <DrawerClose asChild>
                       <Link
                        to="/login"
                        className={buttonVariants({
                          variant: "link",
                          className: "w-full bg-[#3ECF4C] text-white",
                        })}
                      >
                        Login
                      </Link>
                    </DrawerClose>
                    <DrawerClose asChild>
                      <Link
                        to="/register"
                        className={buttonVariants({
                          variant: "outline",
                          className: "w-full border border-[#3ECF4C] text-[#3ECF4C]",
                        })}
                      >
                        Register
                      </Link>
                    </DrawerClose>
                  </nav>
                </DrawerContent>
              </Drawer>
              <div className="hidden items-center gap-2 lg:flex">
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
            </>
          )}
        </div>
      )}
    </header>
  )
}

export default Header
