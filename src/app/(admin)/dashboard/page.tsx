"use client";

import Card from "@/components/common/Card";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

import imageTest from "@/assets/images/memoji-avatar-1.png";
import { HiHeart } from "react-icons/hi";

const Dashboard = () => {
  const router = useRouter();

  useEffect(() => {
    const adminData = localStorage.getItem("admin");
    if (!adminData) {
      router.push("/");
    }
  }, [router]);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Card className="p-5 md:p-10 flex justify-center items-center">
          <div className="text-2xl font-bold text-center flex flex-col gap-3">
            <p>
              Total <span className="text-emerald-300">Project</span>
            </p>
            <span className="text-gradient text-4xl">40</span>
          </div>
        </Card>
        <Card className="p-5 md:p-10 flex justify-center items-center">
          <div className="text-2xl font-bold text-center flex flex-col gap-3">
            <p>
              Total <span className="text-emerald-300">Project</span>
            </p>
            <span className="text-gradient text-4xl">40</span>
          </div>
        </Card>
        <Card className="p-5 md:p-10 flex justify-center items-center">
          <div className="text-2xl font-bold text-center flex flex-col gap-3">
            <p>
              Total <span className="text-emerald-300">Likes</span>
            </p>
            <span className="text-gradient text-4xl">40</span>
          </div>
        </Card>
      </div>

      {/* top liked projects */}
      <div className="mt-10">
        <h2 className="text-gradient text-2xl font-semibold tracking-widest">
          Top Liked Projects
        </h2>

        <div className="space-y-5 gap-5 mt-5 max-h-[500px] overflow-y-auto">
          {Array.from({ length: 35 }, (_, index) => (
            <Card key={index} className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src={imageTest}
                  alt="project"
                  width={50}
                  height={50}
                  className="object-cover rounded-full"
                />
                <h3 className="text-lg font-semibold"> Project {index + 1}</h3>
              </div>

              <div className="flex items-center gap-1">
                <HiHeart className="text-emerald-300" size={25} />
                <span className="text-lg"> 100 Likes</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
