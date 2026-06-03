import React from "react";

export default function StatsGrid({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-neutral-900/80 p-5 shadow-sm transition-colors hover:border-white/20"
          >
            <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
              <Icon className="h-5 w-5" />
            </div>

            <p className="text-sm text-neutral-400">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {item.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}