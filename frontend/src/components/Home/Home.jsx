import React from "react";
import { useContext } from "react";
import { Context } from "../../main";
import { Navigate, Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import HeroSection from "./HeroSection";
import HowItWorks from "./HowItWorks";
import PopularCategories from "./PopularCategories";
import PopularCompanies from "./PopularCompanies";
import { Button } from "../ui/button";

const Home = () => {
  const { isAuthorized } = useContext(Context);
  if (!isAuthorized) {
    return <Navigate to={"/login"} />;
  }
  return (
    <div className="space-y-16 py-6 lg:py-10">
      <HeroSection />
      <HowItWorks />
      <PopularCategories />
      <PopularCompanies />
      <div className="glass-panel flex flex-col gap-4 rounded-3xl p-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
            <Sparkles className="h-4 w-4" /> AI copilot
          </p>
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Upload your résumé and let the agent shortlist roles for you.
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Our agentic workflow blends ChatGPT with in-house heuristics for
            explainable suggestions.
          </p>
        </div>
        <Button size="lg" asChild className="md:w-auto">
          <Link to="/ai-advisor" className="w-full">
            Launch AI Advisor
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default Home;
