import Sidebar from "@/components/layout/Sidebar";
import { menus } from "@/constant";
import { Inter, Calistoga } from "next/font/google";
import type { Metadata } from "next";
import { twMerge } from "tailwind-merge";
import Header from "@/components/layout/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const calistoga = Calistoga({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Created with the help of Frontend Tribe",
};

export default function DashLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main lang="en">
      <div className={twMerge(inter.variable, calistoga.variable, "flex")}>
        <Sidebar menus={menus} />
        <div className="flex-1">
          <div className="p-3 sm:p-5">
            <Header />
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
