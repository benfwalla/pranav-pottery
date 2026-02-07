import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  studios: defineTable({
    name: v.string(),
    neighborhood: v.string(),
    address: v.string(),
    description: v.string(),
    classTypes: v.array(v.string()),
    tags: v.array(v.string()),
    priceRange: v.string(),
    vibe: v.string(),
    website: v.string(),
    image: v.string(),
  }).index("by_neighborhood", ["neighborhood"]),

  itineraryItems: defineTable({
    studioId: v.string(),
    studioName: v.string(),
    classType: v.string(),
    date: v.string(),
    time: v.string(),
    notes: v.string(),
    completed: v.boolean(),
    rating: v.optional(v.number()),
  })
    .index("by_date", ["date"])
    .index("by_studio", ["studioId"]),
});
