'use client';

import { ChevronDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGetPublicMenu } from "@/src/hooks/page.hooks";

export default function NavMenu() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const { data: menuData = [], isLoading } = useGetPublicMenu();

  const toggleDropdown = (id: string) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current) return;

      if (!menuRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="hidden md:flex items-center space-x-8">
        <div className="text-sm text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div ref={menuRef} className="hidden md:flex items-center space-x-8">
      {menuData.map((menu) => (
        <div key={menu._id} className="relative">
          {menu.children?.length > 0 ? (
            <>
              <button
                onClick={() => toggleDropdown(menu._id)}
                className="
                  relative flex items-center gap-1 font-medium
                  after:absolute after:left-0 after:-bottom-1
                  after:h-[2px] after:w-0
                  after:bg-primary
                  after:transition-all after:duration-300
                  hover:after:w-full
                "
              >
                {menu.title}
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${openDropdown === menu._id ? "rotate-180" : ""
                    }`}
                />
              </button>

              {openDropdown === menu._id && (
                <div className="absolute left-0 mt-3 w-72 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
                  {menu.children.map((sub, index) => (
                    <Link
                      key={sub._id}
                      href={`/${sub.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className={`
                        block px-4 py-3 transition hover:bg-gray-50
                        ${index !== menu.children.length - 1
                          ? "border-b border-gray-200"
                          : ""
                        }
                      `}
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex-1">
                          <span
                            className="inline-block font-medium text-gray-900 cursor-pointer"
                            onMouseEnter={() => setHoveredTitle(sub._id)}
                            onMouseLeave={() => setHoveredTitle(null)}
                          >
                            {sub.title}
                          </span>

                          {sub.description && hoveredTitle === sub._id && (
                            <p className="mt-1 text-sm text-gray-500">
                              {sub.description}
                            </p>
                          )}
                        </div>

                        <ArrowRight size={18} className="text-primary mt-1" />
                      </div>

                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <Link
              href={`/${menu.slug}`}
              className="font-medium hover:text-primary"
            >
              {menu.title}
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}