"use client";

import { BarChart3, BookOpen, Calendar, Home, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-20 bg-gray-900 text-gray-400 flex flex-col items-center py-4 h-screen flex-shrink-0">
      <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-6 shadow-lg shadow-primary-500/20">
        B
      </div>
      <nav className="flex flex-col gap-2 flex-1">
        <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-gray-800 transition text-gray-500">
          <Home size={20} />
        </button>
        <button className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary-500 text-white shadow-md">
          <BookOpen size={20} />
        </button>
        <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-gray-800 transition text-gray-500">
          <Calendar size={20} />
        </button>
        <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-gray-800 transition text-gray-500">
          <BarChart3 size={20} />
        </button>
      </nav>
      <div className="flex flex-col gap-3 items-center mt-auto">
        <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-gray-800 transition text-gray-500">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-bold text-xs flex items-center justify-center">
          EM
        </div>
      </div>
    </aside>
  );
}

