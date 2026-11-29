import UrlForm from "../components/UrlForm";
import UrlTable from "../components/UrlTable";
import useUrls from "../hooks/useUrls";

export default function Home() {
  const { urls, loading, error, success, shorten, remove } = useUrls();

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <UrlForm onShorten={shorten} loading={loading} error={error} success={success} />
      <UrlTable urls={urls} onDelete={remove} />
    </main>
  );
}
