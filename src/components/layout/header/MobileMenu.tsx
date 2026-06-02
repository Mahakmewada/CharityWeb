"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, User, Globe } from "lucide-react";
import { useState } from "react";
import { useGetPublicMenu } from "@/src/hooks/page.hooks";
import { useRouter } from "next/navigation";
import { useGetBranding } from "@/src/hooks/branding.hooks";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";

interface Props {
  open: boolean;
  setOpen: (val: boolean) => void;
}

export default function MobileMenu({ open, setOpen }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const { data: menuData = [], isLoading } = useGetPublicMenu();
  const router = useRouter();
  const { data } = useGetBranding();
  const navbarLogo = getImageUrl(data?.navbarLogo);
  if (!open) return null;

  const toggle = (id: string) => {
    setActive(active === id ? null : id);
  };

  return (
    <div className="fixed inset-0 bg-[#F7EEFA] z-[999] overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300 bg-white">
        <div className="flex flex-row items-center">
          <button onClick={() => setOpen(false)} className="me-3">
            <X size={28} />
          </button>

          <Image
            src={navbarLogo || "/images/initiativeLogo.png"}
            alt="logo"
            width={93}
            height={60}
          />
        </div>

        <div className="flex items-center gap-3">
          {/* <button className="flex items-center gap-1 text-sm font-medium">
            <Globe size={16} />
            Eng
          </button> */}

          <button className="text-sm font-medium whitespace-nowrap">
            Sign In
          </button>

          <div className="w-[1px] h-5 bg-gray-400"></div>

          <button className="bg-red-600 text-white px-3 py-1.5 rounded-md text-sm font-semibold flex items-center gap-1">
            Give
            <img
              src="/images/drop.png"
              alt="give"
              className="w-3 h-4"
            />
          </button>
        </div>
      </div>

      <div className="px-5 py-6 space-y-4">
        {isLoading ? (
          <div className="text-sm text-gray-500">Loading...</div>
        ) : (
          menuData.map((menu) => (
            <div key={menu._id}>
              {menu.children?.length > 0 ? (
                <>
                  <button
                    onClick={() => toggle(menu._id)}
                    className="w-full flex justify-between items-center py-3 border-b border-gray-400 text-left"
                  >
                    <span className="font-medium text-sm">{menu.title}</span>

                    <span className="w-7 h-7 flex items-center justify-center border border-text rounded-full">
                      {active === menu._id ? (
                        <Minus size={16} />
                      ) : (
                        <Plus size={16} />
                      )}
                    </span>
                  </button>

                  {active === menu._id && (
                    <div className="pl-3 pt-3 space-y-3">
                      {menu.children.map((sub) => (
                        <Link
                          key={sub._id}
                          href={`/${sub.slug}`}
                          onClick={() => setOpen(false)}
                          className="block text-gray-700"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={`/${menu.slug}`}
                  onClick={() => setOpen(false)}
                  className="w-full block py-3 border-b border-gray-400 text-left font-medium text-sm"
                >
                  {menu.title}
                </Link>
              )}
            </div>
          ))
        )}
      </div>

      <div className="px-5 pb-6 space-y-4">
        <div className="flex items-center mm gap-3 sm:gap-2 text-gray-700">
          <User size={18} />
          <span
            onClick={() => router.push('/login')}
            className="text-xs text-text whitespace-nowrap"
          >
            Sign in
          </span>
        </div>

        <div className="flex items-center gap-3 text-gray-700">
          <Image
            src="/images/mail.png"
            alt="Logo"
            width={14}
            height={12}
            priority
          />
          <span className="text-xs text-text">
            Get our emails to stay in the know
          </span>
        </div>
      </div>
    </div>
  );
}