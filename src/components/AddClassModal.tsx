"use client";

import { useState } from "react";
import { Studio, ItineraryItem } from "@/lib/types";
import { Week } from "@/lib/weeks";

interface Props {
  studio: Studio;
  weeks: Week[];
  onAdd: (item: Omit<ItineraryItem, "id">) => void;
  onClose: () => void;
}

export default function AddClassModal({ studio, weeks, onAdd, onClose }: Props) {
  const [classType, setClassType] = useState(studio.classTypes[0] || "wheel-throwing");
  const [weekIdx, setWeekIdx] = useState(0);
  const [dayOffset, setDayOffset] = useState(0);
  const [time, setTime] = useState("14:00");

  const selectedWeek = weeks[weekIdx];
  const selectedDate = new Date(selectedWeek.startDate);
  selectedDate.setDate(selectedDate.getDate() + dayOffset);
  const dateStr = selectedDate.toISOString().split("T")[0];

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const handleSubmit = () => {
    onAdd({
      studioId: studio.id,
      studioName: studio.name,
      classType,
      date: dateStr,
      time,
      notes: "",
      completed: false,
    });
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(44, 36, 22, 0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fade-up"
        style={{
          background: "var(--white)",
          borderRadius: "var(--radius-lg) var(--radius-lg) var(--radius) var(--radius)",
          padding: 24,
          width: "100%",
          maxWidth: 440,
          maxHeight: "80vh",
          overflow: "auto",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.4rem",
            color: "var(--earth-dark)",
          }}>
            {studio.image} {studio.name}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "1.2rem",
              cursor: "pointer",
              color: "var(--clay-light)",
              padding: 4,
            }}
          >
            ×
          </button>
        </div>

        {/* Class type */}
        <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clay)", display: "block", marginBottom: 6 }}>
          Class Type
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
          {studio.classTypes.map((ct) => (
            <button
              key={ct}
              onClick={() => setClassType(ct)}
              style={{
                padding: "7px 14px",
                border: classType === ct ? "1.5px solid var(--terracotta)" : "1.5px solid var(--sand)",
                borderRadius: 20,
                background: classType === ct ? "var(--terracotta)" : "transparent",
                color: classType === ct ? "var(--white)" : "var(--clay)",
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {ct.replace(/-/g, " ")}
            </button>
          ))}
        </div>

        {/* Week */}
        <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clay)", display: "block", marginBottom: 6 }}>
          Week
        </label>
        <select
          value={weekIdx}
          onChange={(e) => setWeekIdx(Number(e.target.value))}
          style={{
            width: "100%",
            padding: "10px 12px",
            border: "1.5px solid var(--sand)",
            borderRadius: "var(--radius-sm)",
            background: "var(--white)",
            fontFamily: "var(--font-body)",
            fontSize: "0.84rem",
            color: "var(--earth-dark)",
            marginBottom: 18,
            cursor: "pointer",
            appearance: "auto",
          }}
        >
          {weeks.map((w, i) => (
            <option key={i} value={i}>
              Week {w.number} — {w.label}
            </option>
          ))}
        </select>

        {/* Day */}
        <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clay)", display: "block", marginBottom: 6 }}>
          Day
        </label>
        <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
          {days.map((day, i) => (
            <button
              key={day}
              onClick={() => setDayOffset(i)}
              style={{
                flex: 1,
                padding: "8px 0",
                border: dayOffset === i ? "1.5px solid var(--terracotta)" : "1.5px solid var(--sand)",
                borderRadius: "var(--radius-sm)",
                background: dayOffset === i ? "var(--terracotta)" : "transparent",
                color: dayOffset === i ? "var(--white)" : "var(--clay)",
                fontFamily: "var(--font-body)",
                fontSize: "0.72rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Time */}
        <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clay)", display: "block", marginBottom: 6 }}>
          Time
        </label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            border: "1.5px solid var(--sand)",
            borderRadius: "var(--radius-sm)",
            background: "var(--white)",
            fontFamily: "var(--font-body)",
            fontSize: "0.84rem",
            color: "var(--earth-dark)",
            marginBottom: 24,
          }}
        />

        {/* Submit */}
        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "14px",
            background: "var(--terracotta)",
            color: "var(--white)",
            border: "none",
            borderRadius: "var(--radius)",
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background 0.15s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--terracotta-dark)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--terracotta)")}
        >
          Add to Calendar
        </button>
      </div>
    </div>
  );
}
