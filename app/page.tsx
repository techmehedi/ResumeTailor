/**
 * Main page component for Resume Tailor
 * Contains the form for job description and resume bullet input,
 * and displays the improved results
 */

"use client";

import { useState } from "react";
import ResultCard from "@/components/ResultCard";

// Type for the API response
type ImproveResponse = {
  bullet1: string;
  bullet2: string;
  summaryLine: string;
  raw: string;
  error?: string;
};

export default function Home() {
  const [jobDescription, setJobDescription] = useState("");
  const [bullet, setBullet] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ImproveResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/improve-bullet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bullet,
          jobDescription,
        }),
      });

      const data: ImproveResponse = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      setResults(data);
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Cohere Resume Tailor
          </h1>
          <p className="text-lg text-gray-600">
            Paste a job description and one of your bullets. Get tailored,
            metric driven versions.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="space-y-6">
            {/* Job Description Input */}
            <div>
              <label
                htmlFor="jobDescription"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Job description
              </label>
              <textarea
                id="jobDescription"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
                placeholder="Paste the job description here..."
                required
              />
            </div>

            {/* Current Bullet Input */}
            <div>
              <label
                htmlFor="bullet"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Current resume bullet
              </label>
              <textarea
                id="bullet"
                value={bullet}
                onChange={(e) => setBullet(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
                placeholder="Paste your current resume bullet here..."
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-medium py-3 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors duration-150"
            >
              {loading ? "Generating..." : "Improve my bullet"}
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Results */}
        {results && !error && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Results</h2>
            
            <ResultCard
              title="Improved bullet 1"
              content={results.bullet1}
            />
            
            <ResultCard
              title="Improved bullet 2"
              content={results.bullet2}
            />
            
            <ResultCard
              title="Summary line"
              content={results.summaryLine}
            />
          </div>
        )}
      </div>
    </div>
  );
}

