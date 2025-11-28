import React from "react";
import { Sparkles, UserPlus, ClipboardCheck } from "lucide-react";

import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";

const steps = [
  {
    id: 1,
    title: "Create your profile",
    description:
      "Bring your experience to life with portfolios, case studies, and work styles that help employers understand you faster.",
    icon: UserPlus,
  },
  {
    id: 2,
    title: "Discover curated matches",
    description:
      "Our signal-based search surfaces roles that align with your skills, availability, and salary expectations.",
    icon: Sparkles,
  },
  {
    id: 3,
    title: "Apply or invite in one tap",
    description:
      "Respond to invites or submit your profile with context-rich messages that make it easy to start the conversation.",
    icon: ClipboardCheck,
  },
];

const HowItWorks = () => {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
          How it works
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          A modern recruiting flow for both sides of the table
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map(({ id, title, description, icon: Icon }) => (
          <Card key={id} className="h-full dark:bg-slate-900/60">
            <CardHeader className="space-y-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-200">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <CardTitle className="dark:text-white">{title}</CardTitle>
                <CardDescription className="dark:text-slate-300">
                  {description}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
