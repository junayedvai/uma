import { useEffect, useState } from "react";
import { DEFAULT_SITE_CONTENT } from "@shared/site-content";

const STORAGE_KEY = "study-hub-admin-password";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [jsonValue, setJsonValue] = useState(JSON.stringify(DEFAULT_SITE_CONTENT, null, 2));
  const [status, setStatus] = useState("Enter admin password to load current content.");
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPassword(saved);
    }
  }, []);

  const loadContent = async () => {
    setIsBusy(true);
    setStatus("Loading content...");

    try {
      const response = await fetch("/api/content", {
        headers: {
          "x-admin-password": password,
        },
        cache: "no-store",
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.message || "Failed to load content");
      }

      setJsonValue(JSON.stringify(payload.content, null, 2));
      setStatus("Content loaded. Edit JSON and click Save.");
      window.localStorage.setItem(STORAGE_KEY, password);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to load content");
    } finally {
      setIsBusy(false);
    }
  };

  const saveContent = async () => {
    setIsBusy(true);
    setStatus("Saving content...");

    try {
      const parsed = JSON.parse(jsonValue);
      const response = await fetch("/api/content", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({ content: parsed }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.message || "Failed to save content");
      }

      setStatus("Content saved successfully. Refresh public pages to see updates.");
      window.localStorage.setItem(STORAGE_KEY, password);
    } catch (error) {
      if (error instanceof SyntaxError) {
        setStatus("JSON format error. Fix JSON and try again.");
      } else {
        setStatus(error instanceof Error ? error.message : "Failed to save content");
      }
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="bg-off-white min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-black mb-2">Admin Panel</h1>
        <p className="text-gray mb-6">Manage all website text and image URLs from one JSON file.</p>

        <div className="bg-white rounded-xl border-2 border-golden p-4 sm:p-6 mb-6">
          <label className="block text-sm font-semibold text-black mb-2">Admin Password</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              className="w-full px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden"
            />
            <button
              onClick={loadContent}
              disabled={isBusy || !password}
              className="px-6 py-3 bg-black text-white rounded-lg font-semibold disabled:opacity-60"
            >
              Load
            </button>
            <button
              onClick={saveContent}
              disabled={isBusy || !password}
              className="px-6 py-3 bg-gradient-to-r from-golden to-dark-golden text-black rounded-lg font-semibold disabled:opacity-60"
            >
              Save
            </button>
          </div>
          <p className="text-sm text-gray mt-3">{status}</p>
        </div>

        <div className="bg-white rounded-xl border-2 border-golden p-4 sm:p-6">
          <label className="block text-sm font-semibold text-black mb-2">Website Content JSON</label>
          <textarea
            value={jsonValue}
            onChange={(e) => setJsonValue(e.target.value)}
            className="w-full min-h-[500px] font-mono text-xs sm:text-sm px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden"
          />
        </div>
      </div>
    </div>
  );
}
