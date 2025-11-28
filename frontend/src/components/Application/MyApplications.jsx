import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FileText, MapPin, Phone, Trash2, Mail } from "lucide-react";

import { Context } from "../../main";
import ResumeModal from "./ResumeModal";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const MyApplications = () => {
  const { user, isAuthorized } = useContext(Context);
  const [applications, setApplications] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeImageUrl, setResumeImageUrl] = useState("");
  const [loading, setLoading] = useState(true);

  const navigateTo = useNavigate();
  const isEmployer = user?.role === "Employer";

  useEffect(() => {
    const controller = new AbortController();

    const fetchApplications = async () => {
      try {
        const url = isEmployer
          ? "http://localhost:4000/api/v1/application/employer/getall"
          : "http://localhost:4000/api/v1/application/jobseeker/getall";
        const res = await axios.get(url, {
          withCredentials: true,
          signal: controller.signal,
        });
        setApplications(res.data?.applications || []);
      } catch (error) {
        if (error?.code !== "ERR_CANCELED") {
          toast.error(
            error.response?.data?.message || "Unable to fetch applications"
          );
        }
      } finally {
        setLoading(false);
      }
    };

    if (isAuthorized) {
      fetchApplications();
    }

    return () => controller.abort();
  }, [isAuthorized, isEmployer]);

  if (!isAuthorized) {
    navigateTo("/");
    return null;
  }

  const deleteApplication = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/api/v1/application/delete/${id}`,
        {
          withCredentials: true,
        }
      );
      toast.success(res.data?.message || "Application removed");
      setApplications((prev) =>
        prev.filter((application) => application._id !== id)
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete");
    }
  };

  const openModal = (imageUrl) => {
    setResumeImageUrl(imageUrl);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const heading = isEmployer ? "Incoming applications" : "My applications";
  const description = isEmployer
    ? "Review every candidate’s story, resume, and contact details in one glance."
    : "Track the roles you’ve expressed interest in and keep resumes handy.";

  return (
    <section className="space-y-6 py-4">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
          {isEmployer ? "Recruiter view" : "Candidate view"}
        </p>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">{heading}</h1>
        <p className="text-slate-500 dark:text-slate-400">{description}</p>
      </div>

      {loading ? (
        <Card className="text-center dark:bg-slate-900/60">
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading applications…</p>
        </Card>
      ) : applications.length === 0 ? (
        <Card className="text-center dark:bg-slate-900/60">
          <p className="text-base font-semibold text-slate-700 dark:text-slate-200">
            No applications yet.
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {isEmployer
              ? "Jobs you post will appear here as soon as candidates apply."
              : "Once you submit your first application, it’ll be tracked here."}
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {applications.map((application) =>
            isEmployer ? (
              <EmployerCard
                key={application._id}
                element={application}
                openModal={openModal}
              />
            ) : (
              <JobSeekerCard
                key={application._id}
                element={application}
                deleteApplication={deleteApplication}
                openModal={openModal}
              />
            )
          )}
        </div>
      )}

      {modalOpen && (
        <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />
      )}
    </section>
  );
};

export default MyApplications;

const DetailRow = ({ label, value, icon: Icon }) => (
  <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
    {Icon && <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" />}
    <span className="font-semibold text-slate-800 dark:text-slate-200">{label}:</span>{" "}
    <span className="text-slate-600 dark:text-slate-300">{value}</span>
  </p>
);

const JobSeekerCard = ({ element, deleteApplication, openModal }) => (
  <Card className="flex flex-col gap-4 dark:bg-slate-900/60">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-lg font-semibold text-slate-900 dark:text-white">
          {element.job?.title || "Submitted application"}
        </p>
        <Badge
          variant="neutral"
          className="mt-2 dark:bg-slate-800 dark:text-slate-200"
        >
          {element.job?.company || "Pending review"}
        </Badge>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => openModal(element.resume?.url)}
        className="inline-flex items-center gap-2 dark:text-blue-200"
      >
        <FileText className="h-4 w-4" />
        View resume
      </Button>
    </div>
    <div className="space-y-2">
      <DetailRow label="Email" value={element.email} icon={Mail} />
      <DetailRow label="Phone" value={element.phone} icon={Phone} />
      <DetailRow label="Location" value={element.address} icon={MapPin} />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        <span className="font-semibold text-slate-800 dark:text-slate-100">
          Cover letter:
        </span>{" "}
        {element.coverLetter}
      </p>
    </div>
    <Button
      variant="destructive"
      size="sm"
      onClick={() => deleteApplication(element._id)}
      className="mt-2 inline-flex items-center gap-2"
    >
      <Trash2 className="h-4 w-4" />
      Withdraw application
    </Button>
  </Card>
);

const EmployerCard = ({ element, openModal }) => (
  <Card className="flex flex-col gap-4 dark:bg-slate-900/60">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-lg font-semibold text-slate-900 dark:text-white">
          {element.name}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Applied for {element.job?.title || "your role"}
        </p>
      </div>
      <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
        {element.job?.department || "Candidate"}
      </Badge>
    </div>
    <div className="space-y-2">
      <DetailRow label="Email" value={element.email} icon={Mail} />
      <DetailRow label="Phone" value={element.phone} icon={Phone} />
      <DetailRow label="Location" value={element.address} icon={MapPin} />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        <span className="font-semibold text-slate-800 dark:text-slate-100">
          Cover letter:
        </span>{" "}
        {element.coverLetter}
      </p>
    </div>
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => openModal(element.resume?.url)}
        className="inline-flex items-center gap-2"
      >
        <FileText className="h-4 w-4" />
        Preview resume
      </Button>
      <Button
        variant="ghost"
        size="sm"
        asChild
        className="text-blue-600 hover:text-blue-600"
      >
        <a href={`mailto:${element.email}`}>Reach out</a>
      </Button>
    </div>
  </Card>
);

