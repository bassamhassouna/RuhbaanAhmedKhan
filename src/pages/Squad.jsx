// Squad builder: handles available players, pitch slots, budget calculation, and saving/loading to Firestore per user.
import PlayerCard from "../components/PlayerCard";
import Pitch from "../components/Pitch";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import React, { useEffect, useMemo, useState } from "react";

const SAMPLE_PLAYERS = [
  { id: "p1", name: "Trent Alexander-Arnold", position: "DEF", team: "Liverpool", price: 7.5, points: 110 },
  { id: "p2", name: "Mohamed Salah", position: "MID", team: "Liverpool", price: 12.5, points: 230 },
  { id: "p3", name: "Erling Haaland", position: "FWD", team: "Man City", price: 11.5, points: 200 },
  { id: "p4", name: "Alisson Becker", position: "GK", team: "Liverpool", price: 5.5, points: 90 },
  { id: "p5", name: "Kevin De Bruyne", position: "MID", team: "Man City", price: 10.5, points: 160 },
  { id: "p6", name: "Kieran Trippier", position: "DEF", team: "Newcastle", price: 6.0, points: 120 },
  { id: "p7", name: "Harry Kane", position: "FWD", team: "Bayern", price: 10.0, points: 150 },
  { id: "p8", name: "Bukayo Saka", position: "MID", team: "Arsenal", price: 8.0, points: 140 },
  { id: "p9", name: "Casemiro", position: "MID", team: "Man United", price: 5.5, points: 60 },
  { id: "p10", name: "Kepa", position: "GK", team: "Wolves", price: 4.5, points: 30 },
];

function emptySlots() {
  return {
    gk: [{ id: "gk1", player: null }, { id: "gk2", player: null }],
    defs: Array.from({ length: 5 }).map((_, i) => ({ id: `def${i+1}`, player: null })),
    mids: Array.from({ length: 5 }).map((_, i) => ({ id: `mid${i+1}`, player: null })),
    fwds: Array.from({ length: 3 }).map((_, i) => ({ id: `fwd${i+1}`, player: null })),
    bench: Array.from({ length: 4 }).map((_, i) => ({ id: `bench${i+1}`, player: null })),
  };
}

export default function SquadPage() {
  const { user } = useAuth();
  const [available, setAvailable] = useState(SAMPLE_PLAYERS);
  const [slots, setSlots] = useState(emptySlots);
  const [budgetCap] = useState(100.0);
  const [saving, setSaving] = useState(false);

  const spent = useMemo(() => {
    const players = [
      ...slots.gk, ...slots.defs, ...slots.mids, ...slots.fwds, ...slots.bench
    ].map(s => s.player).filter(Boolean);
    return players.reduce((s, p) => s + (p.price || 0), 0);
  }, [slots]);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      try {
        const d = doc(db, "users", user.uid);
        const snap = await getDoc(d);
        if (snap.exists()) {
          const data = snap.data();
          if (data?.squad) {
            setSlots(data.squad);
            const usedIds = new Set();
            Object.values(data.squad).flat().forEach(s => {
              if (s.player?.id) usedIds.add(s.player.id);
            });
            setAvailable(prev => prev.filter(p => !usedIds.has(p.id)));
          }
        }
      } catch (err) {
        console.error("failed to load squad", err);
      }
    };
    load();
  }, [user]);

  const onDragStartPlayer = (e, player) => {
    e.dataTransfer.setData("application/json", JSON.stringify({ type: "player", player }));
    e.dataTransfer.effectAllowed = "move";
  };

  const onDrop = (payload, slot) => {
    if (payload?.type === "player") {
      const player = payload.player;
      if (spent + (player.price || 0) > budgetCap) {
        alert("Budget exceeded. Remove some players or choose cheaper ones.");
        return;
      }
      setSlots(prev => {
        const next = JSON.parse(JSON.stringify(prev));
        for (const key of ["gk","defs","mids","fwds","bench"]) {
          const idx = next[key].findIndex(s => s.id === slot.id);
          if (idx !== -1) {
            next[key][idx].player = player;
            break;
          }
        }
        return next;
      });
      setAvailable(prev => prev.filter(p => p.id !== player.id));
    } else if (payload?.type === "slot") {
      const { fromId } = payload;
      setSlots(prev => {
        const next = JSON.parse(JSON.stringify(prev));
        let moved = null;
        for (const key of ["gk","defs","mids","fwds","bench"]) {
          const idx = next[key].findIndex(s => s.id === fromId);
          if (idx !== -1) {
            moved = next[key][idx].player;
            next[key][idx].player = null;
            break;
          }
        }
        for (const key of ["gk","defs","mids","fwds","bench"]) {
          const idx = next[key].findIndex(s => s.id === slot.id);
          if (idx !== -1) {
            next[key][idx].player = moved;
            break;
          }
        }
        return next;
      });
    }
  };

  const onDropFromList = (e, slot) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("application/json");
    if (!data) return;
    const payload = JSON.parse(data);
    onDrop(payload, slot);
  };

  const onDragStartFromSlot = (e, slot) => {
    e.dataTransfer.setData("application/json", JSON.stringify({ type: "slot", fromId: slot.id }));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleRemoveFromSlot = (slotId) => {
    setSlots(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      for (const key of ["gk","defs","mids","fwds","bench"]) {
        const idx = next[key].findIndex(s => s.id === slotId);
        if (idx !== -1) {
          const player = next[key][idx].player;
          next[key][idx].player = null;
          if (player) setAvailable(av => [...av, player]);
          break;
        }
      }
      return next;
    });
  };

  const handleSave = async () => {
    if (!user) {
      alert("You must be logged in to save your squad.");
      return;
    }
    setSaving(true);
    try {
      const dref = doc(db, "users", user.uid);
      await setDoc(dref, { squad: slots }, { merge: true });
      alert("Squad saved!");
    } catch (err) {
      console.error(err);
      alert("Failed to save squad.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="text-lg font-bold">Squad Builder</div>
          <div className="text-sm text-gray-600">Budget: £{budgetCap.toFixed(1)}</div>
          <div className="text-sm text-gray-600">Spent: £{spent.toFixed(1)}</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-purple-800 text-white rounded">
            {saving ? "Saving..." : "Save Squad"}
          </button>
        </div>
      </div>

      <Pitch slots={slots} onDrop={onDropFromList} />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="bg-white p-4 rounded shadow space-y-4">
            <div className="font-semibold">Available Players</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {available.map(p => (
                <div key={p.id}
                  draggable
                  onDragStart={(e) => onDragStartPlayer(e, p)}
                >
                  <PlayerCard player={p} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white p-4 rounded shadow space-y-4">
            <div className="font-semibold">Bench</div>
            <div className="space-y-2">
              {slots.bench.map(s => (
                <div key={s.id} className="flex items-center gap-2">
                  <div
                    draggable
                    onDragStart={(e) => onDragStartFromSlot(e, s)}
                    className="flex-1"
                  >
                    {s.player ? <PlayerCard player={s.player} /> : <div className="p-2 text-sm text-gray-500">Empty</div>}
                  </div>
                  {s.player && <button onClick={() => handleRemoveFromSlot(s.id)} className="text-red-500 text-sm">Remove</button>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
