import React from "react";
import { FaMicrosoft, FaApple } from "react-icons/fa";
import { SiTesla } from "react-icons/si";

import { Card } from "../ui/card";
import { Button } from "../ui/button";

const companies = [
  {
    id: 1,
    title: "Microsoft",
    location: "Hybrid · Gurugram",
    openPositions: 10,
    icon: FaMicrosoft,
  },
  {
    id: 2,
    title: "Tesla",
    location: "Remote · Bengaluru",
    openPositions: 5,
    icon: SiTesla,
  },
  {
    id: 3,
    title: "Apple",
    location: "Onsite · Mumbai",
    openPositions: 20,
    icon: FaApple,
  },
];

const PopularCompanies = () => {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
          Top companies
        </p>
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">
          Teams leveling up their hiring game
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          Transparent hiring processes, inclusive benefits, and meaningful work.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {companies.map(({ id, title, location, openPositions, icon: Icon }) => (
          <Card key={id} className="flex h-full flex-col gap-6 dark:bg-slate-900/60">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">
                  {title}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{location}</p>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between rounded-2xl border border-dashed border-slate-200 p-3 dark:border-slate-700">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Open roles
                </p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">
                  {openPositions}
                </p>
              </div>
              <Button variant="outline" size="sm" className="dark:border-slate-600">
                View jobs
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PopularCompanies;
