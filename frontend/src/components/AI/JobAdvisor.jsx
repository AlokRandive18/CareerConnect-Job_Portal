import React, { useContext, useMemo, useState } from "react";
import { Sparkles, UploadCloud, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.mjs?url";

import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Context } from "../../main";

const keywordMap = [
  {
    keywords: ["react", "frontend", "javascript", "typescript", "nextjs"],
    role: "Senior Frontend Engineer (React)",
    summary:
      "Build performant design systems, collaborate with product designers, and ship accessible UI workflows.",
  },
  {
    keywords: ["node", "express", "backend", "api", "microservice"],
    role: "Backend Engineer (Node.js)",
    summary:
      "Own service architecture, API contracts, and observability for event-driven hiring experiences.",
  },
  {
    keywords: ["python", "ml", "ai", "tensorflow", "pytorch", "data"],
    role: "Machine Learning Engineer",
    summary:
      "Prototype ranking models, run offline evaluations, and deploy GPU-backed inference pipelines.",
  },
  {
    keywords: ["ui/ux", "design", "figma", "prototype"],
    role: "Product Designer",
    summary:
      "Partner with research and engineering to craft multi-platform job discovery flows.",
  },
];

const heuristicsSuggestion = (resumeText) => {
  if (!resumeText) return [];
  const text = resumeText.toLowerCase();

  const matches = keywordMap.filter(({ keywords }) =>
    keywords.some((keyword) => text.includes(keyword))
  );

  if (matches.length > 0) {
    return matches.map(({ role, summary }) => ({
      role,
      summary,
      confidence: "high",
      source: "smart-matcher",
    }));
  }

  return [
    {
      role: "Generalist Product Engineer",
      summary:
        "Blend product intuition with full-stack skills. Help us ship delightful hiring experiences end-to-end.",
      confidence: "medium",
      source: "smart-matcher",
    },
  ];
};

const parseAIAssistantResponse = (content) => {
  try {
    const maybeJSON = JSON.parse(content);
    if (Array.isArray(maybeJSON)) {
      return maybeJSON;
    }
  } catch (error) {
    // not json, attempt to split lines
  }

  return content
    .split("\n")
    .filter(Boolean)
    .map((line) => ({
      role: line.replace(/^-/, "").trim(),
      summary: "Suggested by AI agent based on résumé match.",
      confidence: "medium",
      source: "openai",
    }));
};

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const JobAdvisor = () => {
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();
  const [resumeText, setResumeText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resumeWordCount = useMemo(() => {
    if (!resumeText) return 0;
    return resumeText.trim().split(/\s+/).length;
  }, [resumeText]);

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");

    try {
      if (file.type.startsWith("text/") || file.type === "application/json") {
        const text = await file.text();
        setResumeText(text);
        return;
      }

      if (file.type === "application/pdf") {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let extracted = "";
        for (let pageNumber = 1; pageNumber <= Math.min(pdf.numPages, 5); pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const content = await page.getTextContent();
          extracted += content.items.map((item) => item.str).join(" ") + "\n";
        }
        setResumeText(extracted);
        return;
      }

      setError("Unsupported file type. Please upload PDF, TXT, or JSON.");
    } catch (err) {
      console.error(err);
      setError("Unable to read the resume. Please try a different file.");
    }
  };

  const generateSuggestions = async () => {
    if (!resumeText.trim()) {
      setError("Please paste your resume or upload a file first.");
      return;
    }
    setError("");
    setLoading(true);

    const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
    const OPENAI_MODEL = import.meta.env.VITE_OPENAI_MODEL || "gpt-4o-mini";

    if (!OPENAI_API_KEY) {
      setSuggestions(heuristicsSuggestion(resumeText));
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          messages: [
            {
              role: "system",
              content:
                "You are an AI career copilot specialized in job recommendations. Respond with a JSON array of objects shaped { role, summary, confidence }.",
            },
            {
              role: "user",
              content: `Résumé:\n${resumeText}\n\nGenerate 3 tailored job suggestions with 1-2 sentence summaries.`,
            },
          ],
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        throw new Error("OpenAI request failed");
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || "";
      const parsed = parseAIAssistantResponse(content);
      setSuggestions(parsed);
    } catch (err) {
      console.error(err);
      setError("AI agent is currently unavailable. Showing heuristic suggestions instead.");
      setSuggestions(heuristicsSuggestion(resumeText));
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthorized) {
    navigateTo("/login");
    return null;
  }

  return (
    <section className="space-y-6 py-4">
      <div className="space-y-3 text-center">
        <Badge className="mx-auto w-max bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-200">
          AI career copilot
        </Badge>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
          Let our agentic assistant scout jobs for you
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Paste your résumé or upload a file. The assistant will match your strengths with the
          hottest roles on CareerConnect.
        </p>
      </div>

      <Card className="space-y-4 dark:bg-slate-900/60">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1 space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Paste résumé text
            </label>
            <textarea
              className="min-h-[200px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              placeholder="Ctrl + V your latest résumé or career summary..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Word count: {resumeWordCount}
            </p>
          </div>
          <div className="w-full space-y-3 rounded-2xl border border-dashed border-slate-300 p-4 text-center dark:border-slate-700 md:w-64">
            <UploadCloud className="mx-auto h-8 w-8 text-blue-500" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Upload résumé file
            </p>
            <Input
              type="file"
              accept=".pdf,.txt,.json"
              onChange={handleFileUpload}
              className="cursor-pointer text-sm"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Supported: PDF, TXT, JSON
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            AI requests run client-side. Provide <code>VITE_OPENAI_API_KEY</code> for ChatGPT-grade
            suggestions or rely on our smart matcher fallback.
          </p>
          <Button
            onClick={generateSuggestions}
            disabled={loading}
            className="inline-flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Thinking
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Ask the agent
              </>
            )}
          </Button>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </Card>

      {suggestions.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <span>Personalized suggestions</span>
            <Badge variant="neutral" className="dark:bg-slate-800 dark:text-slate-300">
              {suggestions.length} matches
            </Badge>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {suggestions.map((suggestion, index) => (
              <Card key={`${suggestion.role}-${index}`} className="space-y-3 dark:bg-slate-900/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      {suggestion.role}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Confidence: {suggestion.confidence || "medium"}
                    </p>
                  </div>
                  <Badge className="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-200">
                    {suggestion.source === "openai" ? "AI Copilot" : "Smart match"}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {suggestion.summary}
                </p>
                <Button variant="outline" size="sm" className="w-full dark:border-slate-700">
                  Save to shortlist
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default JobAdvisor;

