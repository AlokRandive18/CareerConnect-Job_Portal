import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";

export const Context = createContext({
  isAuthorized: false,
  setIsAuthorized: () => { },
  user: null,
  setUser: () => { },
  theme: "light",
  setTheme: () => { },
  toggleTheme: () => { },
});

const AppProvider = () => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [user, setUser] = useState(null);
  const [bootstrapping, setBootstrapping] = useState(true);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem("careerconnect-theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("careerconnect-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    const bootstrapSession = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/user/me",
          {
            withCredentials: true,
            signal: controller.signal,
          }
        );
        setUser(data?.user || null);
        setIsAuthorized(true);
      } catch (error) {
        if (error?.code === "ERR_CANCELED") return;
        setUser(null);
        setIsAuthorized(false);
      } finally {
        setBootstrapping(false);
      }
    };

    bootstrapSession();

    return () => controller.abort();
  }, []);

  const value = useMemo(
    () => ({
      isAuthorized,
      setIsAuthorized,
      user,
      setUser,
      theme,
      setTheme,
      toggleTheme,
    }),
    [isAuthorized, user, theme, toggleTheme]
  );

  if (bootstrapping) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
        <div className="space-y-4 text-center">
          <div className="mx-auto h-12 w-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin dark:border-slate-700" />
          <p className="text-base font-medium">Warming up CareerConnect…</p>
        </div>
      </div>
    );
  }

  return (
    <Context.Provider value={value}>
      <App />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont",
          },
        }}
      />
    </Context.Provider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider />
  </React.StrictMode>
); 4e3