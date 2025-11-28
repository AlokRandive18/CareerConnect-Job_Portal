import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Briefcase, Clock } from "lucide-react";

import { Context } from "../../main";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/v1/job/getall",
          {
            withCredentials: true,
            signal: controller.signal,
          }
        );
        setJobs(res.data?.jobs || []);
      } catch (error) {
        if (error?.code !== "ERR_CANCELED") {
          console.error(error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();

    return () => controller.abort();
  }, []);

  if (!isAuthorized) {
    navigateTo("/");
    return null;
  }

  return (
    <section className="space-y-6 py-4">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
          All open roles
        </p>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
          {jobs.length > 0 ? `${jobs.length} opportunities` : "Job board"}
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Filter-ready cards, responsive grid, and shadcn-powered badges for
          instant scanning.
        </p>
      </div>
      {loading ? (
        <div className="flex h-56 items-center justify-center">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <span className="h-4 w-4 animate-ping rounded-full bg-blue-500 dark:bg-blue-400" />
            Fetching the latest roles…
          </div>
        </div>
      ) : jobs.length === 0 ? (
        <Card className="text-center dark:bg-slate-900/60">
          <p className="text-lg font-medium text-slate-700 dark:text-slate-200">
            No jobs available right now.
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Check back soon—new roles land every hour.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {jobs.map((job) => (
            <Card key={job._id} className="flex h-full flex-col gap-4 dark:bg-slate-900/60">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">
                    {job.title}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{job.category}</p>
                </div>
                <Badge variant="neutral" className="text-xs dark:bg-slate-800 dark:text-slate-200">
                  {job.positionType || "Full time"}
                </Badge>
              </div>
              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  {job.country || "Remote friendly"}
                </p>
                <p className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  {job.salary ? `₹${job.salary} / year` : "Competitive salary"}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  {job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString()
                    : "Recently posted"}
                </p>
              </div>
              <Button variant="outline" className="mt-auto dark:border-slate-700" asChild>
                <Link to={`/jobs/${job._id}`}>View details</Link>
              </Button>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};

export default Jobs;
