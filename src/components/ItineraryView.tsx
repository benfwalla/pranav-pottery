"use client";

import { ItineraryItem } from "@/lib/types";
import { Week } from "@/lib/weeks";

interface Props {
  weeks: Week[];
  itinerary: ItineraryItem[];
  onToggleComplete: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

export default function ItineraryView({ weeks, itinerary, onToggleComplete, onRemove, onUpdateNotes }: Props) {
  const getItemsForWeek = (week: Week) => {
    return itinerary
      .filter((item) => item.date >= week.startDate && item.date <= week.endDate)
      .sort((a, b) => a.date.localeCompare(b.date));
  };

  if (itinerary.length === 0) {
    return (
      <div className="fade-in" style={{
        textAlign: "center",
        padding: "60px 20px",
        color: "var(--clay-light)",
      }}>
        <p style={{ fontSize: "2.5rem", marginBottom: 12 }}>📅</p>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", color: "var(--earth-dark)", marginBottom: 8 }}>
          No classes scheduled yet
        </p>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.5 }}>
          Browse studios and add classes to start<br />building your pottery itinerary.
        </p>
      </div>
    );
  }

  return (
    <div className="fade-in stagger" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {weeks.map((week) => {
        const weekItems = getItemsForWeek(week);
        return (
          <div key={week.number} style={{
            background: weekItems.length > 0 ? "var(--white)" : "transparent",
            borderRadius: "var(--radius-lg)",
            padding: weekItems.length > 0 ? 16 : "8px 0",
            border: weekItems.length > 0 ? "1px solid var(--sand)" : "none",
            opacity: weekItems.length > 0 ? 1 : 0.5,
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: weekItems.length > 0 ? 12 : 0,
            }}>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.05rem",
                color: "var(--earth-dark)",
              }}>
                Week {week.number}
              </h3>
              <span style={{ fontSize: "0.75rem", color: "var(--clay-light)" }}>
                {week.label}
              </span>
            </div>

            {weekItems.map((item) => (
              <div key={item.id} style={{
                padding: "12px 0",
                borderTop: "1px solid var(--cream-dark)",
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}>
                <button
                  onClick={() => onToggleComplete(item.id)}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    border: item.completed ? "none" : "2px solid var(--sand)",
                    background: item.completed ? "var(--sage)" : "transparent",
                    cursor: "pointer",
                    flexShrink: 0,
                    marginTop: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--white)",
                    fontSize: "0.7rem",
                    transition: "all 0.15s ease",
                  }}
                >
                  {item.completed && "✓"}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    color: item.completed ? "var(--clay-light)" : "var(--earth-dark)",
                    textDecoration: item.completed ? "line-through" : "none",
                    marginBottom: 2,
                  }}>
                    {item.studioName}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--clay-light)", marginBottom: 4 }}>
                    {item.classType.replace(/-/g, " ")} · {new Date(item.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    {item.time && ` · ${item.time}`}
                  </div>
                  {item.notes && (
                    <p style={{
                      fontSize: "0.78rem",
                      color: "var(--clay)",
                      fontStyle: "italic",
                      marginTop: 4,
                    }}>
                      &ldquo;{item.notes}&rdquo;
                    </p>
                  )}
                  {item.completed && !item.notes && (
                    <button
                      onClick={() => {
                        const note = prompt("Add a note about this class:");
                        if (note) onUpdateNotes(item.id, note);
                      }}
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--terracotta)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "var(--font-body)",
                        marginTop: 4,
                        padding: 0,
                      }}
                    >
                      + add notes
                    </button>
                  )}
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--clay-light)",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    padding: "4px",
                    opacity: 0.5,
                    transition: "opacity 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
