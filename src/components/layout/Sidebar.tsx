"use client";

import { HiMenuAlt3 } from "react-icons/hi";
import { useEffect, useState } from "react";
import LinkItem from "../common/LinkItem";
import useMediaQuery from "@/hooks/useMediaQuery";
import { cn } from "@/utils/cn";
import { IMenus } from "@/types";

const Sidebar = ({ menus }: { menus: IMenus[] }) => {
  const [open, setOpen] = useState(true);

  const isSmallScreen = useMediaQuery("(max-width: 1024px)");
  const isLargeScreen = useMediaQuery("(min-width: 1280px)");

  useEffect(() => {
    if (isSmallScreen) {
      setOpen(false);
    } else if (isLargeScreen) {
      setOpen(true);
    }
  }, [isSmallScreen, isLargeScreen]);

  return (
    <div
      className={cn(
        "relative z-50 hidden md:block min-h-screen shadow-lg shadow-gray-200/20 bg-bg-dashboard text-gray-100",
        open ? "w-72" : "w-16",
        "duration-300 px-4"
      )}
    >
      <div className="sticky inset-0">
        <div className="py-3 flex justify-between items-center">
          <h1
            className={cn(
              "text-3xl font-serif font-bold text-emerald-300",
              !open && "hidden"
            )}
          >
            Bitforge
          </h1>
          <HiMenuAlt3
            size={26}
            className="cursor-pointer"
            onClick={() => setOpen(!open)}
          />
        </div>
        <div className="mt-4 flex flex-col gap-5 relative">
          {menus.map((menu: any, i: number) => (
            <LinkItem key={i} menu={menu} i={i} open={open} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
