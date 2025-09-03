// PlayerCard: small UI component that shows a player's brief info and points
import React from "react";
import { motion } from "framer-motion";

export default function PlayerCard({ player, draggableProps = {}, onClick }) {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded shadow p-2 flex items-center gap-3 cursor-pointer"
      onClick={onClick}
      {...draggableProps}
    >
      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
        {player?.position?.[0] || "?"}
      </div>
      <div className="flex-1">
        <div className="font-medium text-sm">{player.name}</div>
        <div className="text-xs text-gray-500">{player.team} • £{player.price?.toFixed?.(1) ?? "0.0"}</div>
      </div>
      <div className="text-sm font-bold">{player.points ?? "-"}</div>
    </motion.div>
  );
}
