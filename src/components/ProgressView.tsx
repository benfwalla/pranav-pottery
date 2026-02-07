"use client";

import { ItineraryItem } from "@/lib/types";

interface Props {
  itinerary: ItineraryItem[];
}

export default function ProgressView({ itinerary }: Props) {
  const completed = itinerary.filter((i) => i.completed);
  const total = itinerary.length;
  const pct = total > 0 ? Math.round((completed.length / total) * 100) : 0;

  // Studios visited
  const studioSet = new Set(completed.map((i) => i.studioId));
  const classTypes = new Set(completed.map((i) => i.classType));

  if (total === 0) {
    return (
      <div className="fade-in" style={{
        textAlign: "center",
        padding: "60px 20px",
        color: "var(--clay-light)",
      }}>
        <p style={{ fontSize: "2.5rem", marginBottom: 12 }}>✨</p>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", color: "var(--earth-dark)", marginBottom: 8 }}>
          Your clay journey awaits
        </p>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.5 }}>
          Schedule some classes and come back<br />to track your progress.
        </p>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Progress bar */}
      <div style={{
        background: "var(--white)",
        borderRadius: "var(--radius-lg)",
        padding: 24,
        border: "1px solid var(--sand)",
        textAlign: "center",
      }}>
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: "3rem",
          color: "var(--terracotta)",
          lineHeight: 1,
          marginBottom: 4,
        }}>
          {pct}%
        </div>
        <p style={{ fontSize: "0.82rem", color: "var(--clay-light)", marginBottom: 16 }}>
          {completed.length} of {total} classes completed
        </p>
        <div style={{
          height: 8,
          background: "var(--cream-dark)",
          borderRadius: 4,
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${pct}%`,
            background: "linear-gradient(90deg, var(--terracotta), var(--terracotta-light))",
            borderRadius: 4,
            transition: "width 0.5s ease",
          }} />
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{
          background: "var(--white)",
          borderRadius: "var(--radius)",
          padding: 20,
          border: "1px solid var(--sand)",
          textAlign: "center",
        }}>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "2rem",
            color: "var(--earth-dark)",
          }}>
            {studioSet.size}
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--clay-light)" }}>studios visited</p>
        </div>
        <div style={{
          background: "var(--white)",
          borderRadius: "var(--radius)",
          padding: 20,
          border: "1px solid var(--sand)",
          textAlign: "center",
        }}>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "2rem",
            color: "var(--earth-dark)",
          }}>
            {classTypes.size}
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--clay-light)" }}>techniques tried</p>
        </div>
      </div>

      {/* Completed classes */}
      {completed.length > 0 && (
        <div>
          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.15rem",
            color: "var(--earth-dark)",
            marginBottom: 12,
          }}>
            Completed Classes
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {completed.map((item) => (
              <div key={item.id} style={{
                background: "var(--white)",
                borderRadius: "var(--radius)",
                padding: "14px 16px",
                border: "1px solid var(--sand)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}>
                <span style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "var(--sage)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--white)",
                  fontSize: "0.72rem",
                  flexShrink: 0,
                }}>
                  ✓
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.84rem", color: "var(--earth-dark)" }}>
                    {item.studioName}
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--clay-light)" }}>
                    {item.classType.replace(/-/g, " ")} · {new Date(item.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </div>
                  {item.notes && (
                    <p style={{ fontSize: "0.76rem", color: "var(--clay)", fontStyle: "italic", marginTop: 4 }}>
                      &ldquo;{item.notes}&rdquo;
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
