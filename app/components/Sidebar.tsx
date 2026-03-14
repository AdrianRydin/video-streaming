import {
  Home,
  TrendingUp,
  Video,
  Clock,
  ThumbsUp,
  Flame,
  Film,
  Tv,
  BookOpen,
  Music,
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const mainItems = [
    { icon: Home, label: "Home", active: true },
    { icon: TrendingUp, label: "Trending" },
    { icon: Video, label: "Subscription" },
  ];
  const libraryItems = [
    { icon: Clock, label: "Watch Later" },
    { icon: ThumbsUp, label: "Liked Videos" },
  ];

  const categories = [
    { icon: Flame, label: "Popular" },
    { icon: Film, label: "Movies" },
    { icon: Tv, label: "TV Shows" },
    { icon: BookOpen, label: "Documentary" },
    { icon: Music, label: "Music" },
  ];
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />

          <motion.aside
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            exit={{ x: -240 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-14 bottom-0 w-60 bg-[#0f0f0f] border-r border-gray-800 z-40 overflow-y-auto custom-scrollbar"
          >
            <div className="py-3">
              <nav className="space-y-1 px-3">
                {mainItems.map((item) => (
                  <button
                    key={item.label}
                    className={`w-full flex items-center space-x-6 px-3 py-2.5 rounded-lg transition-colors ${item.active ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="my-3 border-t border-gray-800" />

              <nav className="space-y-1 px-3">
                <div className="px-3 py-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Library
                </div>
                {libraryItems.map((item) => (
                  <button
                    key={item.label}
                    className="w-full flex items-center space-x-6 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="my-3 border-t border-gray-800" />

              <nav className="space-y-1 px-3">
                <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Explore
                </div>
                {categories.map((item) => (
                  <button
                    key={item.label}
                    className="w-full flex items-center space-x-6 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
