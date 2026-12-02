import { useState } from "react";

export default function UrlForm({ onShorten, loading, error, success }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onShorten(input.trim());
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Shorten a URL</h1>
      <p className="text-gray-500 text-sm mb-6">Paste your long URL below and get a short link instantly.</p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="https://example.com/very/long/url"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          {loading ? "Shortening..." : "Shorten"}
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      {success && (
        <div className="mt-3 flex items-center gap-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
          <span>✓</span>
          <span>{success}</span>
          <a
            href={`${import.meta.env.VITE_REDIRECT_URL}/${success.split(": ")[1]}`}
            target="_blank"
            rel="noreferrer"
            className="ml-auto text-violet-600 underline font-medium"
          >
            Visit
          </a>
        </div>
      )}
    </div>
  );
}
