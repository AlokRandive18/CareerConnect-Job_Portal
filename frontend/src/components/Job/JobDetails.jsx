import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CalendarDays, MapPin, Briefcase } from "lucide-react";

import { Context } from "../../main";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigateTo = useNavigate();

  const { isAuthorized, user } = useContext(Context);

  useEffect(() => {
    const controller = new AbortController();
    const fetchJob = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/v1/job/${id}`,
          {
            withCredentials: true,
            signal: controller.signal,
          }
        );
        setJob(res.data.job);
      } catch (error) {
        if (error?.code !== "ERR_CANCELED") {
          navigateTo("/notfound");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchJob();

    return () => controller.abort();
  }, [id, navigateTo]);

  if (!isAuthorized) {
    navigateTo("/login");
    return null;
  }

  const salaryDisplay = job?.fixedSalary
    ? `₹${job.fixedSalary}`
    : job
      ? `₹${job.salaryFrom || "N/A"} - ₹${job.salaryTo || "N/A"}`
      : "";

  return (
    <section className="py-4">
      <Card className="mx-auto max-w-4xl space-y-6 rounded-3xl p-8 dark:bg-slate-900/60">
        {loading ? (
          <div className="flex min-h-[200px] items-center justify-center text-slate-500 dark:text-slate-400">
            Fetching job details…
          </div>
        ) : !job ? (
          <div className="text-center text-slate-500 dark:text-slate-400">
            Job could not be found.
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-widest text-blue-600 dark:text-blue-300">
                  {job.category}
                </p>
                <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
                  {job.title}
                </h1>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <MapPin className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  {job.city}, {job.country} &middot; {job.location}
                </p>
              </div>
              <div className="space-y-2 text-right">
                <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Compensation
                </p>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {salaryDisplay}
                </p>
                <Badge variant="neutral" className="ml-auto dark:bg-slate-800 dark:text-slate-200">
                  {job.positionType || "Full time"}
                </Badge>
              </div>
            </div>
            <div className="grid gap-4 rounded-2xl bg-slate-50/80 p-4 dark:bg-slate-800/40 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Category
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {job.category}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {job.city}, {job.country}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Posted on
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {job.jobPostedOn
                      ? new Date(job.jobPostedOn).toLocaleDateString()
                      : "Recently"}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                What you’ll do
              </h2>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                {job.description || "Description will be available soon."}
              </p>
            </div>
            {user?.role !== "Employer" && (
              <Button size="lg" asChild className="dark:bg-blue-500 dark:hover:bg-blue-400">
                <Link to={`/apply/${job._id}`}>Apply now</Link>
              </Button>
            )}
          </>
        )}
      </Card>
    </section>
  );
};

export default JobDetails;
