const BASE = import.meta.env.VITE_REDIRECT_URL;

export default function UrlTable({ urls, onDelete }) {
  if (!urls.length) {
    return <p className="text-center text-gray-400 mt-8 text-sm">No URLs shortened yet.</p>;
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-700">All Shortened URLs</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-3 text-left">Original URL</th>
              <th className="px-6 py-3 text-left">Short Link</th>
              <th className="px-6 py-3 text-center">Clicks</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {urls.map((url) => (
              <tr key={url._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 max-w-xs truncate text-gray-600">{url.originalUrl}</td>
                <td className="px-6 py-3">
                  <a
                    href={`${BASE}/${url.shortCode}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-violet-600 hover:underline font-medium"
                  >
                    {BASE}/{url.shortCode}
                  </a>
                </td>
                <td className="px-6 py-3 text-center">
                  <span className="bg-violet-100 text-violet-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                    {url.clicks}
                  </span>
                </td>
                <td className="px-6 py-3 text-center">
                  <button
                    onClick={() => onDelete(url._id)}
                    className="text-red-400 hover:text-red-600 transition-colors text-xs font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
