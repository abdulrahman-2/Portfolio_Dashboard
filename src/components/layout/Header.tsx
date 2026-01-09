"use client";

import { useEffect, useState } from "react";
import { menus } from "@/constant";
import ToggleMenu from "./ToggleMenu";
import { IAdmin } from "@/types";

const Header = () => {
  const [admin, setAdmin] = useState<IAdmin>();
  useEffect(() => {
    const adminData = localStorage.getItem("admin");
    if (adminData) {
      setAdmin(JSON.parse(adminData));
    }
  }, []);

  return (
    <div className="sticky top-0 z-40 bg-bg-dashboard p-3 sm:p-5 rounded-md shadow-md shadow-gray-200/20 mb-3 sm:mb-5">
      <h2 className="hidden md:block text-2xl font-semibold">
        Welcome,{" "}
        <span className="text-emerald-300 font-serif">
          {admin?.name.split(" ")[0]}
        </span>
      </h2>

      <div className="flex items-center justify-between mt-2 md:hidden">
        <h1 className="text-3xl font-serif font-bold text-emerald-300">
          Bitforge
        </h1>

        <ToggleMenu menus={menus} />
      </div>
    </div>
  );
};

export default Header;
