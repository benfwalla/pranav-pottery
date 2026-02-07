"use client";

import { useState, useEffect, useCallback } from "react";
import studios from "@/data/studios.json";
import { Studio, ItineraryItem, ViewMode } from "@/lib/types";
import { getItinerary, saveItinerary, addToItinerary, removeFromItinerary, updateItineraryItem } from "@/lib/storage";
import { generateWeeks, Week } from "@/lib/weeks";
import StudioCard from "@/components/StudioCard";
import ItineraryView from "@/components/ItineraryView";
import ProgressView from "@/components/ProgressView";
import AddClassModal from "@/components/AddClassModal";

const ALL_TAGS = [
  "beginner-friendly", "drop-in", "date-night", "multi-week", "membership",
  "wheel-throwing", "hand-building", "glazing", "sculpting",
  "affordable", "advanced", "community", "intimate"
];

export default function Home() {
  const [view, setView] = useState<ViewMode>("studios");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [modalStudio, setModalStudio] = useState<Studio | null>(null);
  const weeks = generateWeeks();

  useEffect(() => {
    setItinerary(getItinerary());
  }, []);

  const refreshItinerary = useCallback(() => {
    setItinerary(getItinerary());
  }, []);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredStudios = (studios as Studio[]).filter((s) => {
    if (activeTags.length === 0) return true;
    return activeTags.some((tag) => s.tags.includes(tag) || s.classTypes.includes(tag));
  });

  const handleAddClass = (item: Omit<ItineraryItem, "id">) => {
    addToItinerary(item);
    refreshItinerary();
    setModalStudio(null);
  };

  const handleToggleComplete = (id: string) => {
    const item = itinerary.find((i) => i.id === id);
    if (item) {
      updateItineraryItem(id, { completed: !item.completed });
      refreshItinerary();
    }
  };

  const handleRemove = (id: string) => {
    removeFromItinerary(id);
    refreshItinerary();
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    updateItineraryItem(id, { notes });
    refreshItinerary();
  };

  const completedCount = itinerary.filter((i) => i.completed).length;

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: "0 16px 100px" }}>
      {/* Header */}
      <header className="fade-up" style={{ paddingTop: 48, paddingBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "2.4rem",
            color: "var(--earth-dark)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}>
            Clay Days
          </h1>
          <span style={{ fontSize: "1.6rem" }}>🏺</span>
        </div>
        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9rem",
          color: "var(--clay)",
          fontWeight: 400,
          lineHeight: 1.4,
        }}>
          Pranav&apos;s 10-week pottery adventure across NYC
        </p>
        {itinerary.length > 0 && (
          <div style={{
            marginTop: 12,
            display: "flex",
            gap: 16,
            fontSize: "0.8rem",
            color: "var(--clay-light)",
          }}>
            <span>{itinerary.length} class{itinerary.length !== 1 ? "es" : ""} planned</span>
            <span>{completedCount} completed</span>
          </div>
        )}
      </header>

      {/* Navigation */}
      <nav className="fade-up" style={{
        display: "flex",
        gap: 4,
        background: "var(--cream-dark)",
        borderRadius: "var(--radius)",
        padding: 4,
        marginBottom: 20,
        animationDelay: "100ms",
      }}>
        {([
          { key: "studios", label: "Studios", icon: "🏠" },
          { key: "itinerary", label: "Calendar", icon: "📅" },
          { key: "progress", label: "Progress", icon: "✨" },
        ] as const).map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setView(key)}
            style={{
              flex: 1,
              padding: "10px 8px",
              border: "none",
              borderRadius: "var(--radius-sm)",
              background: view === key ? "var(--white)" : "transparent",
              color: view === key ? "var(--earth-dark)" : "var(--clay-light)",
              fontFamily: "var(--font-body)",
              fontSize: "0.82rem",
              fontWeight: view === key ? 600 : 400,
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: view === key ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
            }}
          >
            {icon} {label}
          </button>
        ))}
      </nav>

      {/* Studios View */}
      {view === "studios" && (
        <div className="fade-in">
          {/* Tag filters */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 20,
            paddingBottom: 16,
            borderBottom: "1px solid var(--sand)",
          }}>
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  padding: "5px 12px",
                  border: activeTags.includes(tag) ? "1.5px solid var(--terracotta)" : "1.5px solid var(--sand)",
                  borderRadius: 20,
                  background: activeTags.includes(tag) ? "var(--terracotta)" : "transparent",
                  color: activeTags.includes(tag) ? "var(--white)" : "var(--clay)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {tag.replace(/-/g, " ")}
              </button>
            ))}
            {activeTags.length > 0 && (
              <button
                onClick={() => setActiveTags([])}
                style={{
                  padding: "5px 12px",
                  border: "none",
                  borderRadius: 20,
                  background: "transparent",
                  color: "var(--terracotta)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                clear
              </button>
            )}
          </div>

          {/* Studio list */}
          <div className="stagger" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filteredStudios.map((studio) => (
              <StudioCard
                key={studio.id}
                studio={studio}
                onAddClass={() => setModalStudio(studio)}
                scheduledCount={itinerary.filter((i) => i.studioId === studio.id).length}
              />
            ))}
            {filteredStudios.length === 0 && (
              <p style={{ textAlign: "center", color: "var(--clay-light)", padding: 40, fontSize: "0.9rem" }}>
                No studios match those filters. Try removing some tags.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Itinerary View */}
      {view === "itinerary" && (
        <ItineraryView
          weeks={weeks}
          itinerary={itinerary}
          onToggleComplete={handleToggleComplete}
          onRemove={handleRemove}
          onUpdateNotes={handleUpdateNotes}
        />
      )}

      {/* Progress View */}
      {view === "progress" && (
        <ProgressView itinerary={itinerary} />
      )}

      {/* Add Class Modal */}
      {modalStudio && (
        <AddClassModal
          studio={modalStudio}
          weeks={weeks}
          onAdd={handleAddClass}
          onClose={() => setModalStudio(null)}
        />
      )}
    </div>
  );
}
