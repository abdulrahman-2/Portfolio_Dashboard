"use client";
import Card from "@/components/common/Card";
import { IAdmin } from "@/types";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const user: IAdmin = {
  name: "Abdulrahman Attallah",
  email: "abdoattallah3@gmail.com",
  password: "K8111824*",
};

const Login = () => {
  const router = useRouter();
  const [userData, setUserData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  // check if already logged in
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (admin) {
      router.push("/dashboard");
    }
  }, [router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (
        user.email === userData.email &&
        user.password === userData.password
      ) {
        localStorage.setItem(
          "admin",
          JSON.stringify({ ...userData, name: user.name })
        );
        toast.success("Login successful");
        router.push("/dashboard");
      } else {
        toast.error("Invalid credentials");
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="container min-h-screen flex items-center justify-center">
      <Card className="w-full md:w-[500px] p-5">
        <div className="text-center">
          <h1 className="font-serif text-4xl">Login</h1>
          <p className="text-white/60">Login to access your dashboard</p>
        </div>

        <div className="mt-5">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="text-gradient">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
                placeholder="example@example.com"
                className="p-3 rounded-lg bg-gray-900 w-full mt-2 focus:outline outline-2 outline-white/40"
                disabled={loading}
              />
            </div>
            <div>
              <label htmlFor="password" className="text-gradient">
                Password
              </label>
              <input
                name="password"
                type="password"
                value={userData.password}
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }
                placeholder="********"
                className="p-3 rounded-lg bg-gray-900 w-full mt-2 focus:outline outline-2 outline-white/40"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`bg-gradient-to-r from-emerald-400 to-sky-500 font-bold text-black p-3 rounded-lg w-full mt-4 
                ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default Login;
