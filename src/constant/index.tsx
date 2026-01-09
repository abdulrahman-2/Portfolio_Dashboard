import { IoAddCircleOutline, IoStatsChart } from "react-icons/io5";
import { LuLogOut } from "react-icons/lu";
import { PiGear } from "react-icons/pi";
import { RiStackLine } from "react-icons/ri";
import { IMenus } from "../types";

export const menus: IMenus[] = [
  { name: "Dashboard", link: "/dashboard", icon: <IoStatsChart /> },
  { name: "My Projects", link: "/projects", icon: <RiStackLine /> },
  {
    name: "Create Project",
    link: "/create",
    icon: <IoAddCircleOutline />,
  },
  { name: "Setting", link: "/setting", icon: <PiGear /> },
  { name: "Logout", link: "/logout", icon: <LuLogOut /> },
];
