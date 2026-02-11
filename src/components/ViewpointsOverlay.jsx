"use client";
import { viewpoints } from "../config/viewpoints";

export function ViewpointsOverlay({ currentView, onSelectPoint }) {
    if (currentView !== "interior") return null;

    return (
        <div className="absolute top-1/2 right-6 -translate-y-1/2 z-50 flex flex-col gap-4">
            {viewpoints
                .filter((vp) => vp.view === "interior")
                .map((vp) => (
                    <button
                        key={vp.name}
                        onClick={() => onSelectPoint(vp)}
                        className="group relative flex items-center justify-end"
                    >
                        <span className="absolute right-full mr-4 bg-black/70 text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {vp.name}
                        </span>
                        <div className="w-4 h-4 rounded-full bg-white/50 border-2 border-white hover:bg-white hover:scale-125 transition-all shadow-lg" />
                    </button>
                ))}
        </div>
    );
}
