"use client"

import type React from "react"

import { useState } from "react"
import { Search, Filter } from "lucide-react"

interface CourseFiltersProps {
  onSearch: (query: string) => void
  onCategoryFilter: (category: string) => void
  onLevelFilter: (level: string) => void
  onPriceFilter: (priceRange: string) => void
  categories: string[]
}

export function CourseFilters({
  onSearch,
  onCategoryFilter,
  onLevelFilter,
  onPriceFilter,
  categories,
}: CourseFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [selectedPriceRange, setSelectedPriceRange] = useState("all")

  const levels = ["Beginner", "Intermediate", "Advanced"]
  const priceRanges = [
    { label: "Free", value: "free" },
    { label: "Under $100", value: "under-100" },
    { label: "$100 - $300", value: "100-300" },
    { label: "Over $300", value: "over-300" },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    onCategoryFilter(category)
  }

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level)
    onLevelFilter(level)
  }

  const handlePriceChange = (priceRange: string) => {
    setSelectedPriceRange(priceRange)
    onPriceFilter(priceRange)
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-primary" />
        <h2 className="font-serif font-bold text-lg">Filters</h2>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </form>

      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="font-medium text-foreground mb-3">Category</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === "all"}
              onChange={() => handleCategoryChange("all")}
              className="mr-2 text-primary focus:ring-primary"
            />
            <span className="text-sm">All Categories</span>
          </label>
          {categories.map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={() => handleCategoryChange(category)}
                className="mr-2 text-primary focus:ring-primary"
              />
              <span className="text-sm">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Level Filter */}
      <div className="mb-6">
        <h3 className="font-medium text-foreground mb-3">Level</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="level"
              value="all"
              checked={selectedLevel === "all"}
              onChange={() => handleLevelChange("all")}
              className="mr-2 text-primary focus:ring-primary"
            />
            <span className="text-sm">All Levels</span>
          </label>
          {levels.map((level) => (
            <label key={level} className="flex items-center">
              <input
                type="radio"
                name="level"
                value={level}
                checked={selectedLevel === level}
                onChange={() => handleLevelChange(level)}
                className="mr-2 text-primary focus:ring-primary"
              />
              <span className="text-sm">{level}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="font-medium text-foreground mb-3">Price</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="price"
              value="all"
              checked={selectedPriceRange === "all"}
              onChange={() => handlePriceChange("all")}
              className="mr-2 text-primary focus:ring-primary"
            />
            <span className="text-sm">All Prices</span>
          </label>
          {priceRanges.map((range) => (
            <label key={range.value} className="flex items-center">
              <input
                type="radio"
                name="price"
                value={range.value}
                checked={selectedPriceRange === range.value}
                onChange={() => handlePriceChange(range.value)}
                className="mr-2 text-primary focus:ring-primary"
              />
              <span className="text-sm">{range.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
