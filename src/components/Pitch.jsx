// Pitch: visual layout for placing players by position. Drop-targets accept players dragged from the list.
import React from "react";

export default function Pitch({ slots, onDrop }) {
  // slots: { gk: [slot], defs: [...], mids: [...], fwds: [...] }
  return (
    <div className="max-w-3xl mx-auto bg-green-600 p-6 rounded-lg shadow-lg text-white">
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold">Pitch</h3>
        <p className="text-sm opacity-90">Drag players from the list to position them on the pitch</p>
      </div>

      <div className="space-y-6">
        <Row label="Goalkeepers" slots={slots.gk} onDrop={onDrop} />
        <Row label="Defenders" slots={slots.defs} onDrop={onDrop} />
        <Row label="Midfielders" slots={slots.mids} onDrop={onDrop} />
        <Row label="Forwards" slots={slots.fwds} onDrop={onDrop} />
      </div>
    </div>
  );
}

function Row({ label, slots, onDrop }) {
  return (
    <div>
      <div className="text-sm mb-2 font-semibold">{label}</div>
      <div className="flex gap-4 justify-center">
        {slots.map((slot, idx) => (
          <div
            key={slot.id}
            onDrop={(e) => {
              e.preventDefault();
              const data = e.dataTransfer.getData("application/json");
              if (!data) return;
              onDrop(JSON.parse(data), slot);
            }}
            onDragOver={(e) => e.preventDefault()}
            className="w-36 h-24 bg-white/10 rounded flex items-center justify-center border-2 border-white/20"
          >
            {slot.player ? (
              <div className="text-center">
                <div className="font-medium">{slot.player.name}</div>
                <div className="text-xs opacity-90">{slot.player.team}</div>
              </div>
            ) : (
              <div className="text-white/70 text-sm">Empty</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
