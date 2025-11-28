import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { MapPin, PenSquare, Check, X, Trash2 } from "lucide-react";

import { Context } from "../../main";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const categoryOptions = [
  "Graphics & Design",
  "Mobile App Development",
  "Frontend Web Development",
  "MERN Stack Development",
  "Account & Finance",
  "Artificial Intelligence",
  "Video Animation",
  "MEAN Stack Development",
  "MEVN Stack Development",
  "Data Entry Operator",
];

const MyJobs = () => {
  const [myJobs, setMyJobs] = useState([]);
  const [editingMode, setEditingMode] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthorized, user } = useContext(Context);

  const navigateTo = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/job/getmyjobs",
          { withCredentials: true }
        );
        setMyJobs(data.myJobs || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to fetch jobs");
        setMyJobs([]);
      } finally {
        setLoading(false);
      }
    };
    if (isAuthorized && user?.role === "Employer") {
      fetchJobs();
    }
  }, [isAuthorized, user]);

  if (!isAuthorized || user?.role !== "Employer") {
    navigateTo("/");
    return null;
  }

  const handleEnableEdit = (jobId) => {
    setEditingMode(jobId);
  };

  const handleDisableEdit = () => {
    setEditingMode(null);
  };

  const handleUpdateJob = async (jobId) => {
    const updatedJob = myJobs.find((job) => job._id === jobId);
    try {
      const res = await axios.put(
        `http://localhost:4000/api/v1/job/update/${jobId}`,
        updatedJob,
        {
          withCredentials: true,
        }
      );
      toast.success(res.data?.message || "Job updated");
      setEditingMode(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update job");
    }
  };

  const handleDeleteJob = async (jobId) => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/api/v1/job/delete/${jobId}`,
        {
          withCredentials: true,
        }
      );
      toast.success(res.data?.message || "Job deleted");
      setMyJobs((prev) => prev.filter((job) => job._id !== jobId));
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete job");
    }
  };

  const handleInputChange = (jobId, field, value) => {
    setMyJobs((prevJobs) =>
      prevJobs.map((job) =>
        job._id === jobId ? { ...job, [field]: value } : job
      )
    );
  };

  const renderSalaryFields = (job) => {
    const isEditing = editingMode === job._id;
    return job.fixedSalary ? (
      <Input
        type="number"
        value={job.fixedSalary}
        disabled={!isEditing}
        onChange={(e) =>
          handleInputChange(job._id, "fixedSalary", e.target.value)
        }
      />
    ) : (
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          type="number"
          value={job.salaryFrom}
          disabled={!isEditing}
          onChange={(e) =>
            handleInputChange(job._id, "salaryFrom", e.target.value)
          }
        />
        <Input
          type="number"
          value={job.salaryTo}
          disabled={!isEditing}
          onChange={(e) =>
            handleInputChange(job._id, "salaryTo", e.target.value)
          }
        />
      </div>
    );
  };

  return (
    <section className="space-y-6 py-4">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          Employer console
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Your posted jobs
        </h1>
        <p className="text-slate-500">
          Manage live roles, update information, and keep compensation details
          fresh.
        </p>
      </div>

      {loading ? (
        <Card className="text-center">
          <p className="text-sm text-slate-500">Loading your jobs…</p>
        </Card>
      ) : myJobs.length === 0 ? (
        <Card className="text-center">
          <p className="text-base font-semibold text-slate-700">
            You haven’t posted any jobs yet.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Once you post roles, they’ll show up here for quick editing.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {myJobs.map((job) => {
            const isEditing = editingMode === job._id;
            return (
              <Card key={job._id} className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Role
                    </p>
                    <Input
                      type="text"
                      value={job.title}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(job._id, "title", e.target.value)
                      }
                      className="mt-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <>
                        <Button
                          size="icon"
                          className="bg-emerald-500 hover:bg-emerald-500/90"
                          onClick={() => handleUpdateJob(job._id)}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="secondary"
                          onClick={handleDisableEdit}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="inline-flex items-center gap-2"
                        onClick={() => handleEnableEdit(job._id)}
                      >
                        <PenSquare className="h-4 w-4" />
                        Edit
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDeleteJob(job._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Category
                    </p>
                    <select
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
                      value={job.category}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(job._id, "category", e.target.value)
                      }
                    >
                      {categoryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Status
                    </p>
                    <select
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
                      value={String(job.expired)}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(
                          job._id,
                          "expired",
                          e.target.value === "true"
                        )
                      }
                    >
                      <option value="false">Active</option>
                      <option value="true">Closed</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Country
                    </p>
                    <Input
                      type="text"
                      value={job.country}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(job._id, "country", e.target.value)
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      City
                    </p>
                    <Input
                      type="text"
                      value={job.city}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(job._id, "city", e.target.value)
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Salary
                    </p>
                    <div className="mt-1">{renderSalaryFields(job)}</div>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Description
                    </p>
                    <textarea
                      rows="4"
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
                      value={job.description}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(job._id, "description", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Work address
                    </p>
                    <textarea
                      rows="4"
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500"
                      value={job.location}
                      disabled={!isEditing}
                      onChange={(e) =>
                        handleInputChange(job._id, "location", e.target.value)
                      }
                    />
                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <MapPin className="h-4 w-4" />
                      Give context like onsite days, remote policy, or office
                      perks.
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default MyJobs;

