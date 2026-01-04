import { useState, useEffect } from "react";
import Card from "./Card";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function List() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState(""); // Search
  const [debouncedSearch, setDebouncedSearch] = useState(""); // Debounced value
  const [totalResults, setTotalResults] = useState(0);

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
        setTotalResults(response.data.pagination.totalItems);
      } catch (error) {
        console.error("Failed to fetch games", error);
      }
    };

    fetchGames();
  }, [page, debouncedSearch]);

  return (
    <>
      {/* Navbar */}
      <nav className="px-6 py-3 flex items-center justify-between">
        {/* Left side: Logo + Search */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src="logo.png" alt="logo icon" className="w-16" />
            <span className="text-2xl font-bold text-white">eneba</span>
          </div>

          {/* Search */}
          <div className="relative flex border p-2 50 md:w-100 gap-2">
            <img src="search.svg" alt="search icon" className="w-8" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full max-w-md focus:outline-none"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer"
              >
                <img src="x.svg" alt="clear search button" className="w-8" />
              </button>
            )}
          </div>

          {/* Language / currency */}
          <div className="flex items-center gap-1 text-sm text-white">
            <img src="lithuania.svg" alt="flag" className="w-4 h-4" />
            <span>English EU | EUR</span>
          </div>
        </div>

        {/* Favorites, Cart, Profile */}
        <div className="flex items-center gap-4">
          <button className="relative">
            <img src="heart.svg" alt="favorites" className="w-6 h-6" />
          </button>

          <button className="relative">
            <img src="cart.svg" alt="cart" className="w-6 h-6" />
          </button>

          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-300">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </nav>
      {/* Main */}
      <main>
        {/* Results count */}
        <div className="px-4 mt-4 text-sm">Results found: {totalResults}</div>
        {/* Cards */}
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
