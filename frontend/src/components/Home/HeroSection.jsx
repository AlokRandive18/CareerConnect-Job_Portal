import React from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Briefcase,
  UserCheck,
  Users,
  ArrowRight,
} from "lucide-react";

import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";

const stats = [
  {
    id: 1,
    title: "1,23,441",
    subTitle: "Live roles",
    icon: Briefcase,
  },
  {
    id: 2,
    title: "91,220",
    subTitle: "Hiring companies",
    icon: Building2,
  },
  {
    id: 3,
    title: "2,34,200",
    subTitle: "Active talents",
    icon: Users,
  },
  {
    id: 4,
    title: "1,03,761",
    subTitle: "Trusted employers",
    icon: UserCheck,
  },
];

const HeroSection = () => {
  return (
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <Badge className="w-max bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
          Built with Tailwind + shadcn/ui
        </Badge>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Find work that fuels your ambition.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            CareerConnect curates remote-friendly, inclusive opportunities from
            companies that care about culture and growth. Match with roles that
            celebrate your skills, not just your résumé.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link to="/jobs" className="inline-flex items-center gap-2">
              Browse openings <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link to="/post-job">Post a role</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map(({ id, title, subTitle, icon: Icon }) => (
            <Card key={id} className="flex items-center gap-4 dark:bg-slate-900/60">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-200">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {title}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{subTitle}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/60 dark:border-slate-800/70">
          <img
            src="/heroS.jpg"
            alt="Career growth"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-sm uppercase tracking-widest text-white/70">
              Spotlight
            </p>
            <p className="text-xl font-semibold">
              “We hired our entire product team through CareerConnect.”
            </p>
            <p className="text-sm text-white/70">— Mara, People Ops @ Imagix</p>
          </div>
        </div>
        <div className="absolute -right-6 -top-6 hidden rounded-2xl bg-white/90 p-4 shadow-2xl dark:bg-slate-900/80 sm:flex sm:flex-col">
          <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Match speed
          </p>
          <p className="text-3xl font-semibold text-slate-900 dark:text-white">4× faster</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            vs. traditional job boards
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
