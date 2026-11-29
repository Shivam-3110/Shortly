import { useState, useEffect, useCallback } from "react";
import { createUrl, getAllUrls, deleteUrl } from "../api/urlApi";

export default function useUrls() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchUrls = useCallback(async () => {
    try {
      const res = await getAllUrls();
      setUrls(res.data.data.allUrl);
    } catch {
      setError("Failed to fetch URLs");
    }
  }, []);

  useEffect(() => { fetchUrls(); }, [fetchUrls]);

  const shorten = async (url) => {
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const res = await createUrl(url);
      setSuccess(`Short code: ${res.data.data.shortCode}`);
      await fetchUrls();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => {
    try {
      await deleteUrl(id);
      setUrls((prev) => prev.filter((u) => u._id !== id));
    } catch {
      setError("Failed to delete URL");
    }
  };

  return { urls, loading, error, success, shorten, remove };
}
