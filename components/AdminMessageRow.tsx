"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { LeadMessage } from "@/lib/db";

export default function AdminMessageRow({ msg }: { msg: LeadMessage }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLongMessage = msg.message.length > 60;

  return (
    <tr className={`hover:bg-slate-50 transition-colors ${isExpanded ? "bg-slate-50" : ""}`}>
      <td
        className="px-6 py-4 whitespace-nowrap text-xs text-slate-500 align-top"
        suppressHydrationWarning
      >
        {new Date(msg.created_at).toLocaleDateString("en-AU")}
        <br />
        <span className="text-slate-400">
          {new Date(msg.created_at).toLocaleTimeString("en-AU")}
        </span>
      </td>
      <td className="px-6 py-4 text-sm font-semibold text-navy-900 align-top">
        <div>{msg.name}</div>
        <div className="text-xs font-normal text-slate-500">
          {msg.suburb || "No suburb"}
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-slate-600 align-top">
        <div className="font-medium text-navy-800">{msg.phone || "-"}</div>
        <div className="text-xs">{msg.email || "-"}</div>
      </td>
      <td className="px-6 py-4 text-sm text-navy-900 align-top space-y-1">
        <span className="inline-block bg-gold-50 border border-gold-200 text-gold-800 px-2 py-0.5 rounded text-xs font-semibold">
          {msg.service || msg.scope || "General"}
        </span>
        {msg.estimate_range && (
          <div className="text-xs font-medium text-emerald-700">
            Guide: {msg.estimate_range}
          </div>
        )}
        {msg.source && (
          <div className="text-[11px] text-slate-400">{msg.source}</div>
        )}
      </td>
      <td className="px-6 py-4 text-sm text-slate-600 align-top">
        <div className={isExpanded ? "" : "line-clamp-2"}>{msg.message}</div>
        {isLongMessage && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-gold-700 hover:text-gold-800 font-semibold mt-1 inline-flex items-center gap-1"
          >
            {isExpanded ? (
              <>
                Read Less <ChevronUp className="w-3 h-3" />
              </>
            ) : (
              <>
                Read More <ChevronDown className="w-3 h-3" />
              </>
            )}
          </button>
        )}
      </td>
    </tr>
  );
}
