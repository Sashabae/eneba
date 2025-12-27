import { useState, useEffect } from "react";
import Card from "./Card";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function List() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState(""); // Search
  const [debouncedSearch, setDebouncedSearch] = useState(""); // Debounced value

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Debounce search (wait 300ms after user stops typing)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset page when search changes
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        let endpoint = `${API_URL}/list?page=${page}&limit=9`;

        if (debouncedSearch)
          endpoint += `&search=${encodeURIComponent(debouncedSearch)}`;

        const response = await axios.get(endpoint);
        setGames(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      } catch (error) {
        console.error("Failed to fetch games", error);
      }
    };

    fetchGames();
  }, [page, debouncedSearch]);

  return (
    <>
      <div className="navbar flex gap-2">
        <div className="flex flex-2 items-center">
          <img src="logo.png" alt="logo icon" className="w-16" />
          <a className="text-2xl pr-10 font-bold">eneba</a>
          <div className="flex border p-2 50 md:w-100 gap-2">
            <img src="search.svg" alt="seach icon" className="w-8" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full max-w-md focus:outline-none"
            />
          </div>
        </div>
        <div className="dropdown dropdown-end">
          <div
            tabIndex="0"
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <main>
        {games.length === 0 ? (
          <div className="text-center text-lg">No games available</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
            {games.map((game) => (
              <Card key={game.id} game={game} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="btn btn-outline disabled:opacity-50"
          >
            Previous
          </button>
          <span className="self-center">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            className="btn btn-outline disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </main>
    </>
  );
}
