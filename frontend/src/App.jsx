import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";

// Layout
import Navbar from "./components/Layout/Navbar.jsx";
import Footer from "./components/Layout/Footer.jsx";

// Home Sections
import Home from "./components/Home/Home.jsx";
import HeroSection from "./components/Home/HeroSection.jsx";
import HowItWorks from "./components/Home/HowItWorks.jsx";
import PopularCategories from "./components/Home/PopularCategories.jsx";
import PopularCompanies from "./components/Home/PopularCompanies.jsx";

// Auth
import Login from "./components/Auth/Login.jsx";
import Register from "./components/Auth/Register.jsx";

// Jobs
import Jobs from "./components/Job/Jobs.jsx";
import JobDetails from "./components/Job/JobDetails.jsx";
import PostJob from "./components/Job/PostJob.jsx";
import MyJobs from "./components/Job/MyJobs.jsx";

// Applications
import Application from "./components/Application/Application.jsx";
import MyApplications from "./components/Application/MyApplications.jsx";

// AI
import JobAdvisor from "./components/AI/JobAdvisor.jsx";

// 404
import NotFound from "./components/NotFound/NotFound.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))] transition-colors">
        <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-slate-50/80 via-white/60 to-blue-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <Navbar />
          <main className="container flex-1 px-4 pb-16 pt-8 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/job/getall" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/post-job" element={<PostJob />} />
              <Route path="/job/post" element={<PostJob />} />
              <Route path="/my-jobs" element={<MyJobs />} />
              <Route path="/job/me" element={<MyJobs />} />
              <Route path="/apply/:id" element={<Application />} />
              <Route path="/ai-advisor" element={<JobAdvisor />} />
              <Route path="/my-applications" element={<MyApplications />} />
              <Route path="/applications/me" element={<MyApplications />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;