import React from "react";
import { X } from "lucide-react";

const ResumeModal = ({ imageUrl, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-600 shadow hover:bg-white"
          aria-label="Close resume"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={imageUrl}
          alt="resume preview"
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
};

export default ResumeModal;
