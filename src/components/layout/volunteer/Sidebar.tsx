"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useGetBranding } from "@/src/hooks/branding.hooks";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";
import { LogOut } from "lucide-react";
import toast from "react-hot-toast";

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { data } = useGetBranding();

  const navbarLogo = getImageUrl(data?.navbarLogo);

  const menuItems = [
    { name: "Log Hours", path: "/volunteer/log-hours", icon: "/icons/loghours.png" },
    { name: "View My Hours", path: "/volunteer/view-hours", icon: "/icons/hours.png" },
    { name: "Schedule", path: "/volunteer/schedule", icon: "/icons/schedule.png" },
    { name: "My Profile", path: "/volunteer/profile", icon: "/icons/profile.png" },
  ];

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully");
    router.push("/");
  };

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#F7EEFA]">
      <button
        onClick={() => router.push("/volunteer")}
        className="relative ms-2 h-[92px] rounded-bl-[47px] bg-[#FFFFFF] text-left shadow-sm outline-none"
      >
        <div className="flex h-full items-center justify-center">
          <Image
            src={navbarLogo || "/icons/logo.png"}
            alt="Logo"
            width={109}
            height={70}
            className="object-contain"
          />
        </div>
      </button>

      <nav className="mt-10 flex flex-col gap-4 ps-5">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex h-[42px] items-center gap-3 rounded-l-full ps-4 transition-all duration-200 ${
                isActive
                  ? "bg-[#0160BC] text-white shadow-sm"
                  : "text-black hover:bg-white/40"
              }`}
            >
              <Image
                src={item.icon}
                alt={item.name}
                width={18}
                height={18}
                className={isActive ? "brightness-0 invert" : "brightness-0"}
              />

              <span className="font-canela text-[18px] font-bold">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[#E3E3E3] bg-[#F7EEFA]">
        <button
          onClick={handleLogout}
          className="flex h-[78px] w-full items-center gap-4 px-8 text-left text-[#1F2A37] transition-colors duration-200 hover:bg-[#f1e5f5]"
        >
          <LogOut size={24} strokeWidth={2.2} className="text-[#667085]" />
          <span className="font-canela text-[18px] font-bold">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;