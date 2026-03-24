import { useState } from "react";
import {
  GripVertical,
  Plus,
  Trash2,
  X,
  Search,
  RefreshCw,
  ChevronDown,
} from "lucide-react";

// Hardcoded mock data
const MOCK_ROWS = [
  {
    id: "row-1",
    type: "pinned" as const,
    collection: {
      title: "Most Watched Movies",
      library: "Movies",
      thumb: "https://image.tmdb.org/t/p/w300/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    },
    posters: [
      "https://image.tmdb.org/t/p/w300/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
      "https://image.tmdb.org/t/p/w300/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      "https://image.tmdb.org/t/p/w300/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
      "https://image.tmdb.org/t/p/w300/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
      "https://image.tmdb.org/t/p/w300/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
    ],
  },
  {
    id: "row-2",
    type: "group" as const,
    group: {
      name: "Action Collections",
      collections: [
        { title: "Marvel Universe", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
        { title: "DC Extended", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/8Y43POKjjKDGI9MH89NW0NAzzp8.jpg" },
        { title: "Fast & Furious", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/bOFaAXmWWXC3Rbv4u4uM9ZSzRXP.jpg" },
      ],
      rotationInfo: "Rotates 2 collections every 12 hours",
    },
  },
  {
    id: "row-3",
    type: "pinned" as const,
    collection: {
      title: "4K Collection",
      library: "Movies",
      thumb: "https://image.tmdb.org/t/p/w300/gPbM0MK8CP8A174rmUwGsADNYKD.jpg",
    },
    posters: [
      "https://image.tmdb.org/t/p/w300/gPbM0MK8CP8A174rmUwGsADNYKD.jpg",
      "https://image.tmdb.org/t/p/w300/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",
      "https://image.tmdb.org/t/p/w300/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg",
    ],
  },
  {
    id: "row-4",
    type: "add" as const,
  },
];

const MOCK_LIBRARIES = ["Movies", "TV Shows", "Anime"];

const MOCK_COLLECTIONS = [
  { title: "Trending This Week", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg" },
  { title: "Oscar Winners", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { title: "New Releases", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/d5NXSklXo0qyIYkgV94XAgMIckC.jpg" },
  { title: "Classic Films", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg" },
  { title: "Sci-Fi Essentials", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/sv1xJUazXeYqALzczSZ3O6nkH75.jpg" },
  { title: "Comedy Favorites", library: "Movies", thumb: "https://image.tmdb.org/t/p/w300/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
];

const MOCK_GROUPS = [
  { name: "Action Collections", collectionsCount: 5 },
  { name: "Holiday Rotations", collectionsCount: 8 },
  { name: "Genre Mix", collectionsCount: 12 },
];

type Row = (typeof MOCK_ROWS)[number];

export default function HomescreenEditorMockup() {
  const [mode, setMode] = useState<"homescreen" | "recommendations">("homescreen");
  const [selectedLibrary, setSelectedLibrary] = useState(MOCK_LIBRARIES[0]);
  const [rows] = useState<Row[]>(MOCK_ROWS);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [hasUnsavedChanges] = useState(true);
  const [pickerTab, setPickerTab] = useState<"collections" | "groups">("collections");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white font-sans">
      {/* Background subtle gradient - Plex dark gray */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#1f1f1f] via-[#242424] to-[#1a1a1a] pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center py-12 px-4">
        {/* Page Title */}
        <div className="w-full max-w-5xl mb-8 text-center">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Homescreen Editor
          </h1>
          <p className="mt-2 text-gray-400 text-base">
            Design and arrange your Plex homescreen.
          </p>
        </div>

        {/* Controls Bar */}
        <div className="w-full max-w-5xl mb-4">
          <div className="flex items-center justify-between gap-4 bg-[#282828]/90 backdrop-blur-sm border border-white/5 rounded-xl px-4 py-3">
            {/* Left: Mode toggle */}
            <div className="flex items-center gap-2">
              <div className="flex bg-[#1a1a1a] rounded-lg p-1">
                <button
                  onClick={() => setMode("homescreen")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    mode === "homescreen"
                      ? "bg-[#e5a00d] text-black"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Homescreen
                </button>
                <button
                  onClick={() => setMode("recommendations")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    mode === "recommendations"
                      ? "bg-[#e5a00d] text-black"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Recommendations
                </button>
              </div>

              {/* Library dropdown (only in recommendations mode) */}
              {mode === "recommendations" && (
                <div className="relative ml-2">
                  <select
                    value={selectedLibrary}
                    onChange={(e) => setSelectedLibrary(e.target.value)}
                    className="appearance-none bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-2 pr-10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#e5a00d]/50"
                  >
                    {MOCK_LIBRARIES.map((lib) => (
                      <option key={lib} value={lib}>
                        {lib}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              )}
            </div>

            {/* Right: Apply button */}
            <button
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
                hasUnsavedChanges
                  ? "bg-[#e5a00d] hover:bg-[#cc8f0c] text-black"
                  : "bg-[#1a1a1a] text-gray-500 cursor-not-allowed"
              }`}
            >
              <RefreshCw className="w-4 h-4" />
              Apply to Plex
              {hasUnsavedChanges && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              )}
            </button>
          </div>
        </div>

        {/* TV Frame Container */}
        <div className="relative w-full max-w-5xl">
          {/* Ambient glow behind TV */}
          <div className="absolute inset-0 -z-10 blur-3xl opacity-20">
            <div className="absolute inset-x-[10%] inset-y-[5%] bg-gradient-to-b from-[#e5a00d]/20 via-[#e5a00d]/5 to-transparent rounded-3xl" />
          </div>

          {/* TV Bezel */}
          <div className="relative bg-[#181818] rounded-2xl border border-[#2a2a2a] shadow-2xl">
            {/* Top bezel highlight */}
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Inner bezel */}
            <div className="p-3">
              {/* Screen - Plex background */}
              <div className="relative bg-[#1f1f1f] rounded-lg overflow-hidden">
                {/* Vignette effect */}
                <div className="absolute inset-0 pointer-events-none z-20">
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.3)]" />
                </div>

                {/* Screen content */}
                <div className="relative z-10 p-6 space-y-4">
                  {/* Header bar - Plex style */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#e5a00d] flex items-center justify-center">
                        <span className="text-black font-bold text-sm">P</span>
                      </div>
                      <span className="text-lg font-semibold text-white/90">Home</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Search</span>
                      <span>Library</span>
                      <div className="w-8 h-8 rounded-full bg-[#3d3d3d]" />
                    </div>
                  </div>

                  {/* Rows */}
                  <div className="space-y-6">
                    {rows.map((row) => (
                      <div
                        key={row.id}
                        className="relative group"
                        onMouseEnter={() => setHoveredRow(row.id)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        {/* Pinned row */}
                        {row.type === "pinned" && (
                          <div className="relative">
                            {/* Row header */}
                            <div className="flex items-center gap-2 mb-3">
                              {/* Drag handle - visible on hover */}
                              <div
                                className={`transition-opacity duration-200 ${
                                  hoveredRow === row.id ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                <GripVertical className="w-5 h-5 text-gray-500 cursor-grab" />
                              </div>
                              <h3 className="text-sm font-medium text-white/90">
                                {row.collection.title}
                              </h3>
                              <span className="text-xs text-gray-400 bg-[#2a2a2a] px-2 py-0.5 rounded">
                                {row.collection.library}
                              </span>
                              {/* Delete button - visible on hover */}
                              <button
                                className={`ml-auto p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-200 ${
                                  hoveredRow === row.id ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            {/* Poster carousel */}
                            <div className="flex gap-3 overflow-hidden">
                              {row.posters.map((poster, i) => (
                                <div
                                  key={i}
                                  className="flex-shrink-0 w-28 aspect-[2/3] rounded-md overflow-hidden bg-[#2a2a2a] hover:ring-2 hover:ring-[#e5a00d] transition-all cursor-pointer"
                                >
                                  <img
                                    src={poster}
                                    alt=""
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              ))}
                              {/* Fade out indicator */}
                              <div className="flex-shrink-0 w-12 bg-gradient-to-r from-transparent to-[#1f1f1f]" />
                            </div>
                          </div>
                        )}

                        {/* Group row */}
                        {row.type === "group" && (
                          <div className="relative">
                            {/* Row header */}
                            <div className="flex items-center gap-2 mb-3">
                              {/* Drag handle - visible on hover */}
                              <div
                                className={`transition-opacity duration-200 ${
                                  hoveredRow === row.id ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                <GripVertical className="w-5 h-5 text-gray-500 cursor-grab" />
                              </div>
                              <h3 className="text-sm font-medium text-white/90">
                                {row.group.name}
                              </h3>
                              <span className="text-xs text-[#e5a00d] bg-[#e5a00d]/15 px-2 py-0.5 rounded">
                                Group
                              </span>
                              <span className="text-xs text-gray-500">
                                {row.group.rotationInfo}
                              </span>
                              {/* Delete button - visible on hover */}
                              <button
                                className={`ml-auto p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-200 ${
                                  hoveredRow === row.id ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            {/* Collection thumbnails */}
                            <div className="flex gap-3">
                              {row.group.collections.map((col, i) => (
                                <div
                                  key={i}
                                  className="flex-shrink-0 w-24 aspect-[2/3] rounded-md overflow-hidden bg-[#2a2a2a] relative group/thumb hover:ring-2 hover:ring-[#e5a00d] transition-all cursor-pointer"
                                >
                                  <img
                                    src={col.thumb}
                                    alt=""
                                    className="w-full h-full object-cover opacity-80"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                  <span className="absolute bottom-2 left-2 right-2 text-xs text-white/90 truncate">
                                    {col.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Add row */}
                        {row.type === "add" && (
                          <button
                            onClick={() => setShowPicker(true)}
                            className="w-full py-8 border-2 border-dashed border-[#3d3d3d] rounded-xl hover:border-[#e5a00d]/50 hover:bg-[#e5a00d]/5 transition-all group/add"
                          >
                            <div className="flex items-center justify-center gap-2 text-gray-500 group-hover/add:text-[#e5a00d]">
                              <Plus className="w-5 h-5" />
                              <span className="text-sm font-medium">Add collection or group</span>
                            </div>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bezel with power LED */}
            <div className="flex items-center justify-center pb-3">
              <div className="w-2 h-2 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            </div>
          </div>

          {/* TV Stand */}
          <div className="flex justify-center mt-1">
            <div className="w-48 h-3 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-b-lg" />
          </div>
        </div>
      </div>

      {/* Collection/Group Picker Modal */}
      {showPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowPicker(false)}
          />

          {/* Modal */}
          <div className="relative bg-[#282828] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <h2 className="text-lg font-semibold">Add to Homescreen</h2>
              <button
                onClick={() => setShowPicker(false)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-2 mx-4 mt-4 bg-[#1a1a1a] rounded-lg w-fit">
              <button
                onClick={() => setPickerTab("collections")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  pickerTab === "collections"
                    ? "bg-[#e5a00d] text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Collections
              </button>
              <button
                onClick={() => setPickerTab("groups")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  pickerTab === "groups"
                    ? "bg-[#e5a00d] text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Groups
              </button>
            </div>

            {/* Search */}
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder={`Search ${pickerTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#e5a00d]/50"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-4 pt-0 overflow-y-auto max-h-96">
              {pickerTab === "collections" && (
                <div className="grid grid-cols-2 gap-3">
                  {MOCK_COLLECTIONS.map((col, i) => (
                    <button
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-white/5 hover:border-[#e5a00d]/30 transition-all text-left group"
                    >
                      <div className="w-12 h-18 rounded-md overflow-hidden flex-shrink-0 bg-[#3d3d3d]">
                        <img
                          src={col.thumb}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate group-hover:text-[#e5a00d]">
                          {col.title}
                        </p>
                        <p className="text-xs text-gray-500">{col.library}</p>
                      </div>
                      <Plus className="w-5 h-5 text-gray-500 group-hover:text-[#e5a00d] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              )}

              {pickerTab === "groups" && (
                <div className="space-y-2">
                  {MOCK_GROUPS.map((group, i) => (
                    <button
                      key={i}
                      className="flex items-center gap-4 w-full p-4 rounded-xl bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-white/5 hover:border-[#e5a00d]/30 transition-all text-left group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#e5a00d]/15 flex items-center justify-center">
                        <div className="w-5 h-5 rounded bg-[#e5a00d]/50" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white group-hover:text-[#e5a00d]">
                          {group.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {group.collectionsCount} collections
                        </p>
                      </div>
                      <Plus className="w-5 h-5 text-gray-500 group-hover:text-[#e5a00d] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
