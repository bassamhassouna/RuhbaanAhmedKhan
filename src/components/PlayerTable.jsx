import React, { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

export default function PlayerTable({ user, onAdd }) {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  // simple UI-state (same behavior as before)
  const [search, setSearch] = useState("");
  const [team, setTeam] = useState("ALL");
  const [isGK, setIsGK] = useState("ALL"); // "ALL" | "true" | "false"
  const [sortBy, setSortBy] = useState("name"); // "name" | "team"

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      const snap = await getDocs(collection(db, "players"));
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setPlayers(list);
      setLoading(false);
    };
    run();
  }, []);

  const teams = useMemo(
    () => ["ALL", ...Array.from(new Set(players.map(p => p.team)))],
    [players]
  );

  const filtered = useMemo(() => {
    let list = players;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (team !== "ALL") list = list.filter(p => p.team === team);
    if (isGK !== "ALL") list = list.filter(p => !!p.isGK === (isGK === "true"));

    if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "team") list = [...list].sort((a, b) => a.team.localeCompare(b.team));

    return list;
  }, [players, search, team, isGK, sortBy]);

  return (
    <section className="ff-section py-8">
      <div className="ff-card overflow-hidden">
        {/* Header / controls */}
        <div className="bg-fplPurple text-white px-4 py-3 flex flex-col md:flex-row gap-3 md:items-end">
          <div className="flex-1">
            <label className="block text-xs text-white/70 mb-1">Search</label>
            <input
              className="w-full rounded-md px-3 py-2 text-black"
              placeholder="Search player name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs text-white/70 mb-1">Team</label>
            <select
              className="rounded-md px-3 py-2 text-black min-w-[180px]"
              value={team}
              onChange={(e) => setTeam(e.target.value)}
            >
              {teams.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-white/70 mb-1">Position</label>
            <select
              className="rounded-md px-3 py-2 text-black min-w-[180px]"
              value={isGK}
              onChange={(e) => setIsGK(e.target.value)}
            >
              <option value="ALL">All</option>
              <option value="true">Goalkeepers</option>
              <option value="false">Outfield</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-white/70 mb-1">Sort</label>
            <select
              className="rounded-md px-3 py-2 text-black min-w-[160px]"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Name (A–Z)</option>
              <option value="team">Team (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-black/5">
              <tr className="text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Team</th>
                <th className="p-3">Value</th>
                <th className="p-3">Position</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="p-4" colSpan="5">Loading players…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td className="p-4" colSpan="5">No players match your filters.</td></tr>
              ) : (
                filtered.map(p => (
                  <tr key={p.id} className="border-t hover:bg-black/[.03]">
                    <td className="p-3 font-semibold">{p.name}</td>
                    <td className="p-3">{p.team}</td>
                    <td className="p-3">£{Number(p.value).toFixed(1)}m</td>
                    <td className="p-3">
                      <span className={`badge ${p.isGK ? "bg-green-200 text-green-900" : "bg-purple-200 text-purple-900"}`}>
                        {p.isGK ? "GK" : "Outfield"}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {user ? (
                        <button className="ff-btn" onClick={() => onAdd?.(p)}>
                          Add to Squad
                        </button>
                      ) : (
                        <span className="text-sm text-gray-500">Login to pick</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
