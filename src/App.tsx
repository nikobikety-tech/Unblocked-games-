/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, X, Maximize2, Search, Info } from 'lucide-react';
import gamesData from './games.json';
import { Game } from './types';

export default function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // In a real app, this might be a fetch call to an API or local JSON
    setGames(gamesData as Game[]);
  }, []);

  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    game.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-500 rounded-lg">
                <Gamepad2 className="w-6 h-6 text-zinc-950" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">
                UNBLOCKED<span className="text-emerald-500">GAMES</span>
              </h1>
            </div>

            <div className="relative flex-1 max-w-md mx-8 hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-zinc-400 hover:text-white transition-colors">
                <Info className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Search */}
        <div className="relative mb-8 sm:hidden">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
          />
        </div>

        {/* Hero Section */}
        <div className="mb-12 relative overflow-hidden rounded-3xl bg-emerald-500 p-8 sm:p-12 text-zinc-950">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-black mb-4 leading-tight">
              PLAY YOUR FAVORITE GAMES ANYWHERE.
            </h2>
            <p className="text-lg font-medium opacity-80 mb-8">
              A curated collection of the best unblocked games, optimized for schools and workplaces.
            </p>
            <button className="bg-zinc-950 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              Browse All Games
            </button>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden lg:block">
             <Gamepad2 className="w-full h-full -rotate-12 translate-x-1/4" />
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <motion.div
              key={game.id}
              layoutId={game.id}
              onClick={() => setSelectedGame(game)}
              className="group cursor-pointer bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all"
              whileHover={{ y: -4 }}
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="bg-emerald-500 p-3 rounded-full text-zinc-950 scale-0 group-hover:scale-100 transition-transform duration-300">
                      <Maximize2 className="w-6 h-6" />
                   </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 group-hover:text-emerald-500 transition-colors">
                  {game.title}
                </h3>
                <p className="text-zinc-400 text-sm line-clamp-2">
                  {game.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex p-4 bg-zinc-900 rounded-full mb-4">
              <Search className="w-8 h-8 text-zinc-700" />
            </div>
            <h3 className="text-xl font-bold mb-2">No games found</h3>
            <p className="text-zinc-500">Try searching for something else.</p>
          </div>
        )}
      </main>

      {/* Game Modal */}
      <AnimatePresence>
        {selectedGame && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedGame(null)}
              className="absolute inset-0 bg-zinc-950/95 backdrop-blur-sm"
            />
            
            <motion.div
              layoutId={selectedGame.id}
              className="relative w-full max-w-6xl aspect-video bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800"
            >
              <div className="absolute top-0 left-0 right-0 h-12 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800 flex items-center justify-between px-4 z-10">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-emerald-500" />
                  <span className="font-bold text-sm">{selectedGame.title}</span>
                </div>
                <button
                  onClick={() => setSelectedGame(null)}
                  className="p-1 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="w-full h-full pt-12">
                <iframe
                  src={selectedGame.iframeUrl}
                  className="w-full h-full border-none"
                  title={selectedGame.title}
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="border-t border-zinc-900 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
            <Gamepad2 className="w-5 h-5" />
            <span className="font-bold tracking-tight">UNBLOCKEDGAMES</span>
          </div>
          <p className="text-zinc-500 text-sm">
            &copy; 2026 Unblocked Games Hub. All games are property of their respective owners.
          </p>
        </div>
      </footer>
    </div>
  );
}
