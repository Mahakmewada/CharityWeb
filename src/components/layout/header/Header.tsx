  'use client'
  import Image from "next/image";
  import NavMenu from "./NavMenu";
  import MobileMenu from "./MobileMenu";
  import { Globe, Menu } from "lucide-react";
  import Button from "../../common/Button";
  import { useState } from "react";
  import { useRouter } from "next/navigation";
  import { useGetBranding } from "@/src/hooks/branding.hooks";
  import { getImageUrl } from "@/src/lib/utils/getImageUrl";

  export default function Header() {
    const [openMenu, setOpenMenu] = useState(false);
    const router = useRouter();
    const { data } = useGetBranding();
    const navbarLogo = getImageUrl(data?.navbarLogo);
    return (
      <nav className="bg-white relative z-50 ">

        <div className="max-w-7xl mx-auto px-4">

          <div className="flex items-center justify-between h-20">

            <div className="flex items-center gap-3">

              <button
                className="lg:hidden"
                onClick={() => setOpenMenu(true)}
              >
                <Menu size={20} />
              </button>

              <Image
                src={ navbarLogo || "/images/initiativeLogo.png"}
                alt="Logo"
                width={110}
                height={65}
                className="w-[52px] h-[50px] md:w-[93px] md:h-[60px]"
                priority
                onClick={()=>{router.push('/')}}
              />

              <div className="hidden lg:block ml-6">
                <NavMenu />
              </div>

            </div>


            <div className="flex items-center gap-2 md:gap-5">

              {/* <button className="flex items-center gap-1 sm:gap-2 font-semibold hover:text-red-600 text-sm sm:text-base">
                <Globe size={18} />
                Eng
              </button> */}

              <button onClick={() => router.push('/login')} className="font-semibold hover:text-red-600 text-sm sm:text-base">
                Sign In
              </button>
              <div className="w-[1px] h-6 bg-text"></div>

              <Button
                variant="primary"
                icon={
                  <img
                    src="/images/drop.png"
                    alt="give"
                    className="w-3 h-4"
                  />
                }
                onClick={() => router.push('/give')}
              
              >
                Give
              </Button>

            </div>

          </div>

        </div>

        <MobileMenu open={openMenu} setOpen={setOpenMenu} />

      </nav>
    );
  }
