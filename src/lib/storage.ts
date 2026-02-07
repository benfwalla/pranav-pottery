"use client";

import { ItineraryItem } from "./types";

const STORAGE_KEY = "pranav-pottery-itinerary";

export function getItinerary(): ItineraryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveItinerary(items: ItineraryItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addToItinerary(item: Omit<ItineraryItem, "id">): ItineraryItem {
  const items = getItinerary();
  const newItem: ItineraryItem = { ...item, id: crypto.randomUUID() };
  items.push(newItem);
  saveItinerary(items);
  return newItem;
}

export function removeFromItinerary(id: string) {
  const items = getItinerary().filter((i) => i.id !== id);
  saveItinerary(items);
}

export function updateItineraryItem(id: string, updates: Partial<ItineraryItem>) {
  const items = getItinerary().map((i) => (i.id === id ? { ...i, ...updates } : i));
  saveItinerary(items);
}
