import React from "react";

export default function Squad({ squad = [], onRemove }) {
  const gks = squad.filter(p => p.isGK);
  const outfield = squad.filter(p => !p.isGK);

  return (
    <section className="ff-section py-8">
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-extrabold">My Squad</h2>
        <span className="text-sm text-white/70">{squad.length}/15 selected • max 2 GK</span>
      </header>

      <div className="pitch p-5 shadow-fpl">
        {/* Goalkeeper row */}
        <div className="flex justify-center gap-6 mb-6">
          {gks.length ? gks.map(p => <PlayerTile key={p.id} p={p} onRemove={onRemove} />) : <EmptySlot label="Goalkeeper" />}
        </div>

        {/* Outfield rows - simple auto grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {outfield.length ? outfield.map(p => (
            <PlayerTile key={p.id} p={p} onRemove={onRemove} />
          )) : (
            [...Array(10)].map((_, i) => <EmptySlot key={i} />)
          )}
        </div>
      </div>
    </section>
  );
}

function PlayerTile({ p, onRemove }) {
  return (
    <div className="text-center">
      <div className="h-14 w-14 mx-auto rounded-full bg-fplGreen flex items-center justify-center text-black font-extrabold shadow-lg">
        {p.name?.charAt(0) || "P"}
      </div>
      <div className="mt-2 bg-black/35 text-white px-2 py-1 rounded">
        <p className="text-sm font-semibold leading-tight">{p.name}</p>
        <p className="text-[11px] opacity-80">{p.team}</p>
        <p className="text-[11px] text-fplGreen">£{Number(p.value).toFixed(1)}m</p>
        <button
          onClick={() => onRemove?.(p.id)}
          className="mt-2 text-[11px] underline decoration-fplGreen/70 hover:text-fplGreen"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

function EmptySlot({ label = "Player" }) {
  return (
    <div className="text-center opacity-70">
      <div className="h-14 w-14 mx-auto rounded-full border-2 border-white/60" />
      <div className="mt-2 bg-black/20 text-white px-2 py-1 rounded text-xs">{label}</div>
    </div>
  );
}
