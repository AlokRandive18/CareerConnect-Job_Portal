import React, { useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { Context } from "../../main";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const categories = [
  "Graphics & Design",
  "Mobile App Development",
  "Frontend Web Development",
  "Business Development Executive",
  "Account & Finance",
  "Artificial Intelligence",
  "Video Animation",
  "MEAN Stack Development",
  "MERN Stack Development",
  "Data Entry Operator",
];

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");
  const [salaryFrom, setSalaryFrom] = useState("");
  const [salaryTo, setSalaryTo] = useState("");
  const [fixedSalary, setFixedSalary] = useState("");
  const [salaryType, setSalaryType] = useState("default");

  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setCountry("");
    setCity("");
    setLocation("");
    setSalaryFrom("");
    setSalaryTo("");
    setFixedSalary("");
    setSalaryType("default");
  };

  const handleJobPost = async (e) => {
    e.preventDefault();

    if (salaryType === "default") {
      toast.error("Please choose a salary type.");
      return;
    }

    const payload =
      salaryType === "Fixed Salary"
        ? {
          title,
          description,
          category,
          country,
          city,
          location,
          fixedSalary,
        }
        : {
          title,
          description,
          category,
          country,
          city,
          location,
          salaryFrom,
          salaryTo,
        };

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/job/post",
        payload,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      toast.success(res.data.message);
      resetForm();
      navigateTo("/my-jobs");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to post job");
    }
  };

  if (!isAuthorized || user?.role !== "Employer") {
    navigateTo("/");
    return null;
  }

  return (
    <section className="py-4">
      <div className="glass-panel mx-auto max-w-4xl rounded-3xl p-8 shadow-xl">
        <div className="mb-8 space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Post a job
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Share your next opening
          </h2>
          <p className="text-sm text-slate-500">
            Detail the role, salary philosophy, and working style to attract the
            right people.
          </p>
        </div>
        <form className="space-y-5" onSubmit={handleJobPost}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Job title"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Country"
              required
            />
            <Input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              required
            />
          </div>
          <Input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Office / Remote context"
            required
          />
          <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <label className="text-sm font-semibold text-slate-800">
              Compensation details
            </label>
            <select
              value={salaryType}
              onChange={(e) => setSalaryType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Select salary type</option>
              <option value="Fixed Salary">Fixed salary</option>
              <option value="Ranged Salary">Salary range</option>
            </select>
            {salaryType === "Fixed Salary" && (
              <Input
                type="number"
                placeholder="Enter fixed salary (per year)"
                value={fixedSalary}
                onChange={(e) => setFixedSalary(e.target.value)}
                required
              />
            )}
            {salaryType === "Ranged Salary" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  type="number"
                  placeholder="Salary from"
                  value={salaryFrom}
                  onChange={(e) => setSalaryFrom(e.target.value)}
                  required
                />
                <Input
                  type="number"
                  placeholder="Salary to"
                  value={salaryTo}
                  onChange={(e) => setSalaryTo(e.target.value)}
                  required
                />
              </div>
            )}
            {salaryType === "default" && (
              <p className="text-xs text-slate-500">
                Choosing a salary philosophy improves candidate conversion by
                40%.
              </p>
            )}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-800">
              Role summary
            </label>
            <textarea
              rows="6"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe responsibilities, tooling, reporting lines, and team rituals."
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <Button type="submit" size="lg" className="w-full">
            Create job
          </Button>
        </form>
      </div>
    </section>
  );
};

export default PostJob;

