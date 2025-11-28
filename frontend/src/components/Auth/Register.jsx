import React, { useContext, useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLock2Fill } from "react-icons/ri";
import { FaPencilAlt } from "react-icons/fa";
import { FaPhoneFlip } from "react-icons/fa6";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import { Context } from "../../main";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Register = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const { isAuthorized, setIsAuthorized, setUser } = useContext(Context);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/user/register",
        { name, phone, email, role, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setUser(data?.user || null);
      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
      setRole("");
      setIsAuthorized(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to register");
    }
  };

  if (isAuthorized) {
    return <Navigate to={"/"} />;
  }

  return (
    <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <div className="glass-panel order-2 rounded-3xl p-8 shadow-xl lg:order-1">
        <div className="mb-8 space-y-3 text-center">
          <div className="flex items-center justify-center">
            <img
              src="/careerconnect-black.png"
              alt="logo"
              className="mx-auto h-12 w-auto dark:hidden"
            />
            <img
              src="/careerconnect-white.png"
              alt="logo"
              className="hidden h-12 w-auto dark:block"
            />
          </div>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
            Create an account
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Join thousands of ambitious builders hiring and getting hired on
            CareerConnect.
          </p>
        </div>
        <form className="grid gap-5" onSubmit={handleRegister}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Register as
            </label>
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-400"
              >
                <option value="">Select Role</option>
                <option value="Employer">Employer</option>
                <option value="Job Seeker">Job Seeker</option>
              </select>
              <FaRegUser className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Name
              </label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-11"
                />
                <FaPencilAlt className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Phone Number
              </label>
              <div className="relative">
                <Input
                  type="tel"
                  placeholder="Enter your phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-11"
                />
                <FaPhoneFlip className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Email address
              </label>
              <div className="relative">
                <Input
                  type="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-11"
                />
                <MdOutlineMailOutline className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Password
              </label>
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-11"
                />
                <RiLock2Fill className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full dark:bg-blue-500 dark:hover:bg-blue-400">
            Create account
          </Button>
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to={"/login"} className="font-semibold text-blue-600 dark:text-blue-300">
              Login now
            </Link>
          </p>
        </form>
      </div>
      <div className="relative order-1 hidden overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 lg:order-2 lg:block">
        <img
          src="/register.png"
          alt="register"
          className="h-full w-full object-cover opacity-80 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-white/70">
            Built for scale
          </p>
          <p className="text-2xl font-semibold">
            “We onboarded our entire hiring panel without developer support.”
          </p>
          <p className="text-sm text-white/60">— Nikhil, Head of People @ Lumen</p>
        </div>
      </div>
    </section>
  );
};

export default Register;
