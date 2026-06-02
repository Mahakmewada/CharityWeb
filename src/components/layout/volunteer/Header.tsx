"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
 const [userName, setUserName] = useState("Volunteer");

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUserName(parsedUser?.name || "Volunteer");
      }
    } catch {
      setUserName("Volunteer");
    }
  }, []);
  const getContent = () => {
    switch (pathname) {
      case "/volunteer/log-hours":
        return {
          title: "Log Volunteer Hours",
          desc: "Fill out the details below to log your volunteer hours.",
        };

      case "/volunteer/view-hours":
        return {
          title: "View My Hours",
          desc: "Track and review your previously logged volunteer activities.",
        };

      default:
         return {
          title: `Welcome, ${userName}! 👋`,
          desc: "Track your volunteer hours, view upcoming events, and stay updated.",
        };
    }
  };

  const { title, desc } = getContent();

  return (
    <header className="fixed top-0 right-0 left-64 h-24 bg-white/90 backdrop-blur-sm z-40 px-10 flex flex-col justify-center border-b border-gray-100">

      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-canela font-semibold text-[#010101] transition-all duration-300">
          {title}
        </h1>
      </div>

      <p className="text-[#85878D] text-[18px] mt-1 font-canela transition-all duration-300">
        {desc}
      </p>

    </header>
  );
}