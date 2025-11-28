import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <img
        src="/notfound.png"
        alt="not found"
        className="h-64 w-auto object-contain"
      />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold text-slate-900">
          That page packed its bags.
        </h1>
        <p className="text-sm text-slate-500">
          The link you followed either never existed or has been archived.
        </p>
      </div>
      <Link
        to="/"
        className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
      >
        Return to home
      </Link>
    </section>
  );
};

export default NotFound;
