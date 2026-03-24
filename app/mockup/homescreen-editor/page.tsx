"use client"

import { useState } from "react"
import { GripVertical, X, Pin, Layers, Plus, Search, Clock, TrendingUp, Sparkles } from "lucide-react"

// Placeholder poster data
const MOVIE_POSTERS = [
  { id: 1, title: "Dune: Part Two", color: "from-amber-900 to-amber-700" },
  { id: 2, title: "Oppenheimer", color: "from-gray-800 to-gray-600" },
  { id: 3, title: "The Batman", color: "from-red-950 to-red-800" },
  { id: 4, title: "Blade Runner 2049", color: "from-orange-900 to-orange-700" },
  { id: 5, title: "Interstellar", color: "from-blue-950 to-blue-800" },
  { id: 6, title: "Inception", color: "from-slate-800 to-slate-600" },
]

const TV_POSTERS = [
  { id: 1, title: "The Last of Us", color: "from-green-950 to-green-800" },
  { id: 2, title: "House of the Dragon", color: "from-red-900 to-red-700" },
  { id: 3, title: "Severance", color: "from-cyan-950 to-cyan-800" },
  { id: 4, title: "The Bear", color: "from-orange-900 to-orange-700" },
  { id: 5, title: "Shogun", color: "from-stone-800 to-stone-600" },
  { id: 6, title: "Fallout", color: "from-yellow-900 to-yellow-700" },
]

const COLLECTION_THUMBNAILS = [
  { id: 1, title: "John Wick Collection", color: "from-purple-900 to-purple-700" },
  { id: 2, title: "Mission Impossible", color: "from-red-900 to-red-700" },
  { id: 3, title: "Fast & Furious", color: "from-blue-900 to-blue-700" },
  { id: 4, title: "Die Hard Collection", color: "from-orange-900 to-orange-700" },
  { id: 5, title: "Mad Max Saga", color: "from-amber-900 to-amber-700" },
  { id: 6, title: "Terminator Series", color: "from-slate-800 to-slate-600" },
]

function PosterCard({ title, color }: { title: string; color: string }) {
  return (
    <div className="relative flex-shrink-0 w-[85px] h-[128px] rounded-md overflow-hidden group/poster cursor-pointer">
      <div className={`absolute inset-0 bg-gradient-to-br ${color}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute bottom-2 left-2 right-2">
        <p className="text-[10px] text-white/90 font-medium leading-tight line-clamp-2">{title}</p>
      </div>
      <div className="absolute inset-0 ring-1 ring-white/10 rounded-md" />
    </div>
  )
}

function CollectionCard({ title, color }: { title: string; color: string }) {
  return (
    <div className="relative flex-shrink-0 w-[140px] h-[85px] rounded-md overflow-hidden group/poster cursor-pointer">
      <div className={`absolute inset-0 bg-gradient-to-br ${color}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute bottom-2 left-2 right-2">
        <p className="text-[10px] text-white/90 font-medium leading-tight line-clamp-2">{title}</p>
      </div>
      <div className="absolute inset-0 ring-1 ring-white/10 rounded-md" />
      {/* Stacked effect */}
      <div className="absolute -bottom-1 -right-1 w-full h-full bg-white/5 rounded-md -z-10 translate-x-1 translate-y-1" />
    </div>
  )
}

function PinnedRow({ 
  name, 
  library, 
  posters, 
  icon: Icon 
}: { 
  name: string
  library: string
  posters: typeof MOVIE_POSTERS
  icon?: React.ElementType
}) {
  const [isHovered, setIsHovered] = useState(false)
  const IconComponent = Icon || Pin

  return (
    <div 
      className="group relative py-4 px-4 rounded-lg transition-colors hover:bg-white/[0.02]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Row Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <GripVertical className="w-4 h-4 text-white/40 cursor-grab" />
          </div>
          <div className="flex items-center gap-2">
            <IconComponent className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-sm font-medium text-white">{name}</span>
            <span className="px-2 py-0.5 text-[10px] font-medium text-white/50 bg-white/10 rounded-full">
              {library}
            </span>
            <span className="px-2 py-0.5 text-[10px] font-medium text-indigo-400/80 bg-indigo-500/10 rounded-full">
              Pinned
            </span>
          </div>
        </div>
        <button className={`p-1.5 rounded-md transition-all ${isHovered ? 'opacity-100 hover:bg-white/10' : 'opacity-0'}`}>
          <X className="w-4 h-4 text-white/40" />
        </button>
      </div>
      
      {/* Poster Strip */}
      <div className="flex gap-3 overflow-hidden pl-7">
        {posters.map((poster) => (
          <PosterCard key={poster.id} title={poster.title} color={poster.color} />
        ))}
      </div>
    </div>
  )
}

function GroupRow({ 
  name, 
  library, 
  collectionCount, 
  rotateInterval,
  collections 
}: { 
  name: string
  library: string
  collectionCount: number
  rotateInterval: string
  collections: typeof COLLECTION_THUMBNAILS
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="group relative py-4 px-4 rounded-lg transition-colors hover:bg-white/[0.02]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left accent */}
      <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-60" />
      
      {/* Row Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-3">
          <div className={`transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <GripVertical className="w-4 h-4 text-white/40 cursor-grab" />
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-sm font-medium text-white">{name}</span>
            <span className="px-2 py-0.5 text-[10px] font-medium text-white/50 bg-white/10 rounded-full">
              {library}
            </span>
            <span className="px-2 py-0.5 text-[10px] font-medium text-purple-400/80 bg-purple-500/10 rounded-full">
              Group
            </span>
          </div>
        </div>
        <button className={`p-1.5 rounded-md transition-all ${isHovered ? 'opacity-100 hover:bg-white/10' : 'opacity-0'}`}>
          <X className="w-4 h-4 text-white/40" />
        </button>
      </div>
      
      {/* Subtitle */}
      <p className="text-xs text-white/40 mb-3 pl-7">{collectionCount} collections · rotates every {rotateInterval}</p>
      
      {/* Collection Strip */}
      <div className="flex gap-3 overflow-hidden pl-7">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} title={collection.title} color={collection.color} />
        ))}
      </div>
    </div>
  )
}

function AddRow() {
  return (
    <div className="mx-4 py-6 border-2 border-dashed border-white/10 rounded-lg flex items-center justify-center gap-2 cursor-pointer hover:border-white/20 hover:bg-white/[0.02] transition-all group">
      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
        <Plus className="w-4 h-4 text-white/40 group-hover:text-white/60" />
      </div>
      <span className="text-sm text-white/40 group-hover:text-white/60">Add collection or group</span>
    </div>
  )
}

function TVFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Ambient glow behind TV */}
      <div className="absolute inset-0 -inset-x-20 -inset-y-10 bg-gradient-to-r from-indigo-500/20 via-purple-500/15 to-blue-500/20 blur-3xl opacity-50 -z-10" />
      <div className="absolute inset-0 -inset-x-10 -inset-y-5 bg-gradient-to-t from-indigo-600/10 to-transparent blur-2xl opacity-40 -z-10" />
      
      {/* TV outer bezel */}
      <div className="relative bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 rounded-2xl p-2 shadow-2xl shadow-black/50">
        {/* Top highlight */}
        <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        {/* Screen area */}
        <div className="relative bg-gradient-to-br from-slate-900 via-[#0f172a] to-slate-900 rounded-lg overflow-hidden" style={{ aspectRatio: '16/10' }}>
          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.4)_100%)] pointer-events-none z-10" />
          
          {/* Screen content */}
          <div className="relative h-full overflow-y-auto custom-scrollbar">
            {/* Plex watermark */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 opacity-30 z-20">
              <div className="w-5 h-5 rounded bg-[#e5a00d] flex items-center justify-center">
                <span className="text-[8px] font-bold text-black">P</span>
              </div>
              <span className="text-[10px] font-semibold text-white/80 tracking-wider">PLEX</span>
            </div>
            
            {children}
          </div>
          
          {/* Screen reflection */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
        </div>
        
        {/* Power LED */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-0.5">
          <div className="w-2 h-2 rounded-full bg-green-500/80 shadow-lg shadow-green-500/50" />
        </div>
      </div>
      
      {/* Shadow beneath TV */}
      <div className="absolute -bottom-4 inset-x-10 h-8 bg-black/30 blur-xl rounded-full" />
    </div>
  )
}

function Toolbar() {
  const [activeTab, setActiveTab] = useState<'homescreen' | 'recommendations'>('homescreen')
  const [hasUnsavedChanges] = useState(true)

  return (
    <div className="flex items-center justify-between mb-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4">
        {/* Tab Toggle */}
        <div className="flex bg-white/5 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('homescreen')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'homescreen'
                ? 'bg-white/10 text-white'
                : 'text-white/50 hover:text-white/70'
            }`}
          >
            Homescreen
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'recommendations'
                ? 'bg-white/10 text-white'
                : 'text-white/50 hover:text-white/70'
            }`}
          >
            Recommendations
          </button>
        </div>

        {/* Library Dropdown (only visible in recommendations) */}
        {activeTab === 'recommendations' && (
          <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
            <option>Movies</option>
            <option>TV Shows</option>
          </select>
        )}
      </div>

      {/* Apply Button */}
      <button className="relative flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/25">
        Apply to Plex
        {hasUnsavedChanges && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-[#0a0f1a] animate-pulse" />
        )}
      </button>
    </div>
  )
}

function SearchPicker({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search collections and groups..."
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>

        {/* Groups Section */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Groups</h3>
          <div className="space-y-2">
            {['Sci-Fi Collections', 'Award Winners', 'Classic Cinema'].map((group) => (
              <div key={group} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                <div className="w-10 h-10 rounded-md bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm text-white">{group}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Collections Section */}
        <div>
          <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Collections</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {['Marvel Cinematic Universe', 'Star Wars Saga', 'Harry Potter', 'Lord of the Rings', 'The Dark Knight Trilogy'].map((collection) => (
              <div key={collection} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                <div className="w-10 h-10 rounded-md bg-gradient-to-br from-slate-700 to-slate-600" />
                <span className="text-sm text-white">{collection}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomescreenEditorMockup() {
  const [showPicker, setShowPicker] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0f1a] py-8 px-6">
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>

      {/* Toolbar */}
      <Toolbar />

      {/* TV Frame with content */}
      <TVFrame>
        <div className="pt-14 pb-6 space-y-2">
          {/* Pinned Collection Row 1 */}
          <PinnedRow 
            name="Recently Added" 
            library="Movies" 
            posters={MOVIE_POSTERS}
            icon={Clock}
          />

          {/* Group Row */}
          <GroupRow 
            name="Action Collections" 
            library="Movies" 
            collectionCount={6}
            rotateInterval="6 hours"
            collections={COLLECTION_THUMBNAILS}
          />

          {/* Pinned Collection Row 2 */}
          <PinnedRow 
            name="Trending on Trakt" 
            library="TV Shows" 
            posters={TV_POSTERS}
            icon={TrendingUp}
          />

          {/* Pinned Collection Row 3 */}
          <PinnedRow 
            name="Recommended For You" 
            library="Movies" 
            posters={[...MOVIE_POSTERS].reverse()}
            icon={Sparkles}
          />

          {/* Add Row */}
          <div className="pt-2" onClick={() => setShowPicker(true)}>
            <AddRow />
          </div>
        </div>
      </TVFrame>

      {/* Search Picker Modal */}
      {showPicker && <SearchPicker onClose={() => setShowPicker(false)} />}
    </div>
  )
}
