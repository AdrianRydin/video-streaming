"use client";

import { useState } from "react";
import { Search, Menu, X, User, Bell, Video } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function Header({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <section className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f0f] border-b border-gray-800">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="text-white hover:bg-white/10 p-2 rounded-full transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 rounded bg-linear-to-br from-[#ff4458] to-[#00d9ff] flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-semibold text-white hidden sm:block">
              StreamTube
            </h1>
          </motion.div>
        </div>

        <div className="flex-1 max-w-2xl mx-4">
          <div className="flex items-center">
            <div className="flex-1 flex items-center bg-[#1a1a1a] border border-gray-700 rounded-l-full hover:border-[#00d9ff] transition-colors">
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent px-4 py-2 text-white placeholder-gray-500 focus:outline-none w-full"
              />
            </div>
            <button className="bg-[#2a2a2a] border border-l-0 border-gray-700 rounded-r-full px-6 py-2 text-gray-300 hover:bg-[3a3a3a] transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="hidden sm:block text-white hover:bg-white/10 p-2 rounded-full transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button className="hidden sm:block text-white hover:bg-white/10 p-2 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#ff4458] rounded-full"></span>
          </button>
          <button className="text-white hover:bg-white/10 p-1 rounded-full transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Header;
