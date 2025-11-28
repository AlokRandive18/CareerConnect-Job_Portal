import axios from "axios";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

import { Context } from "../../main";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Application = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileError, setFileError] = useState("");

  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();
  const { id } = useParams();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFileError("");

    if (!file) {
      setResume(null);
      return;
    }

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setFileError("Please select a PNG, JPEG, or WEBP file");
      setResume(null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("File size should be under 2MB");
      setResume(null);
      return;
    }

    setResume(file);
  };

  const handleApplication = async (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !address || !coverLetter) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!resume) {
      setFileError("Please upload your resume");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("address", address);
    formData.append("coverLetter", coverLetter);
    formData.append("resume", resume);
    formData.append("jobId", id);

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/application/post",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setName("");
      setEmail("");
      setCoverLetter("");
      setPhone("");
      setAddress("");
      setResume(null);
      toast.success(data.message);
      navigateTo("/jobs");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Something went wrong. Please try again later.";
      toast.error(errorMessage);
      if (
        errorMessage.includes("Cloudinary") ||
        errorMessage.includes("api_key")
      ) {
        toast.error("File upload service is currently unavailable.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthorized || (user && user.role === "Employer")) {
    navigateTo("/");
    return null;
  }

  return (
    <section className="py-4">
      <div className="glass-panel mx-auto max-w-3xl space-y-6 rounded-3xl p-8 shadow-xl">
        <div className="space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-300">
            Apply now
          </p>
          <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">
            Submit your application
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Share your story and attach context to help the hiring team respond
            faster.
          </p>
        </div>
        <form className="space-y-5" onSubmit={handleApplication}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-12"
            />
            <Input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="h-12"
            />
            <Input
              type="text"
              placeholder="Current city"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="h-12"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Cover letter
            </label>
            <textarea
              placeholder="Share what excites you about the role..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              required
              className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-400"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Upload resume
              <span className="ml-2 text-xs font-normal text-slate-400">
                PNG, JPEG, WEBP — max 2MB
              </span>
            </label>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp"
              onChange={handleFileChange}
              className="w-full rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-5 file:py-2 file:text-sm file:font-semibold file:text-blue-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:file:bg-blue-500/20 dark:file:text-blue-100"
            />
            {fileError && (
              <p className="text-sm text-red-500" role="alert">
                {fileError}
              </p>
            )}
          </div>
          <Button
            type="submit"
            size="lg"
            className="w-full dark:bg-blue-500 dark:hover:bg-blue-400"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Send application"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Application;