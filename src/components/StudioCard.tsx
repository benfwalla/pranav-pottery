"use client";

import { Studio } from "@/lib/types";

interface Props {
  studio: Studio;
  onAddClass: () => void;
  scheduledCount: number;
}

export default function StudioCard({ studio, onAddClass, scheduledCount }: Props) {
  return (
    <div style={{
      background: "var(--white)",
      borderRadius: "var(--radius-lg)",
      padding: 20,
      border: "1px solid var(--sand)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    }}>
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: "1.3rem" }}>{studio.image}</span>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.3rem",
              color: "var(--earth-dark)",
              lineHeight: 1.2,
            }}>
              {studio.name}
            </h3>
          </div>
          <p style={{
            fontSize: "0.78rem",
            color: "var(--terracotta)",
            fontWeight: 500,
          }}>
            {studio.neighborhood}
          </p>
        </div>
        {scheduledCount > 0 && (
          <span style={{
            background: "var(--sage-light)",
            color: "var(--white)",
            fontSize: "0.7rem",
            fontWeight: 600,
            padding: "3px 9px",
            borderRadius: 12,
          }}>
            {scheduledCount} booked
          </span>
        )}
      </div>

      {/* Description */}
      <p style={{
        fontSize: "0.84rem",
        color: "var(--ink-light)",
        lineHeight: 1.55,
        marginBottom: 12,
      }}>
        {studio.description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
        {studio.classTypes.map((ct) => (
          <span key={ct} style={{
            fontSize: "0.7rem",
            padding: "3px 9px",
            borderRadius: 10,
            background: "var(--cream-dark)",
            color: "var(--clay)",
            fontWeight: 500,
          }}>
            {ct.replace(/-/g, " ")}
          </span>
        ))}
      </div>

      {/* Price & vibe */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "0.78rem",
        color: "var(--clay-light)",
        marginBottom: 14,
        paddingTop: 10,
        borderTop: "1px solid var(--cream-dark)",
      }}>
        <span>{studio.priceRange}</span>
        <span style={{ fontStyle: "italic" }}>{studio.vibe}</span>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={onAddClass}
          style={{
            flex: 1,
            padding: "10px 16px",
            background: "var(--terracotta)",
            color: "var(--white)",
            border: "none",
            borderRadius: "var(--radius-sm)",
            fontFamily: "var(--font-body)",
            fontSize: "0.82rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background 0.15s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--terracotta-dark)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--terracotta)")}
        >
          + Add to Calendar
        </button>
        <a
          href={studio.website}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "10px 16px",
            background: "transparent",
            color: "var(--clay)",
            border: "1.5px solid var(--sand)",
            borderRadius: "var(--radius-sm)",
            fontFamily: "var(--font-body)",
            fontSize: "0.82rem",
            fontWeight: 500,
            cursor: "pointer",
            textDecoration: "none",
            transition: "border-color 0.15s ease",
          }}
        >
          Visit ↗
        </a>
      </div>
    </div>
  );
}
