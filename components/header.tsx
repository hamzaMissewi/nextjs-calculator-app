"use client";
import { useState } from "react";
import { Menu, X, Calculator, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HeaderPersonalLinks } from "./personal-links";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="relative overflow-hidden rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2 shadow-lg shadow-cyan-500/20 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:shadow-emerald-500/20">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Calculator className="h-6 w-6 text-cyan-600 dark:text-emerald-400" />
                </motion.div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Hamza Calculator
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Precision Meets Design
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-4">
              <HeaderPersonalLinks />

              {/* Chat Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsChatOpen(true)}
                className="relative overflow-hidden rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-medium text-cyan-700 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-cyan-400/30 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400 dark:shadow-emerald-500/20 dark:hover:border-emerald-400 dark:hover:bg-emerald-500/20 dark:hover:shadow-emerald-400/30"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat</span>
                </div>
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-0 transition-opacity duration-500 hover:opacity-100" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative overflow-hidden rounded-lg border border-slate-300/50 bg-slate-100 p-2 dark:border-slate-600/50 dark:bg-slate-800"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              ) : (
                <Menu className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              )}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-4 overflow-hidden"
              >
                <div className="space-y-4 border-t border-slate-200/50 pt-4 dark:border-slate-700/50">
                  <HeaderPersonalLinks />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsChatOpen(true)}
                    className="w-full relative overflow-hidden rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-medium text-cyan-700 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-cyan-400/30 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400 dark:shadow-emerald-500/20 dark:hover:border-emerald-400 dark:hover:bg-emerald-500/20 dark:hover:shadow-emerald-400/30"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      <span>Open Chat</span>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Chat Interface Placeholder */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsChatOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute right-4 top-4 h-[600px] w-[400px] max-w-[90vw] rounded-lg border border-slate-200/50 bg-white dark:border-slate-700/50 dark:bg-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex h-full flex-col">
                {/* Chat Header */}
                <div className="flex items-center justify-between border-b border-slate-200/50 p-4 dark:border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-cyan-600 dark:text-emerald-400" />
                    <h3 className="font-semibold text-slate-900 dark:text-slate-50">
                      Hamza Calculator Chat
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsChatOpen(false)}
                    className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                  </button>
                </div>

                {/* Chat Content */}
                <div className="flex-1 p-4">
                  <div className="flex h-full items-center justify-center text-slate-500 dark:text-slate-400">
                    <div className="text-center">
                      <MessageCircle className="mx-auto h-12 w-12 mb-4 text-cyan-600 dark:text-emerald-400" />
                      <p className="font-medium">Chat coming soon!</p>
                      <p className="text-sm mt-2">Get help with calculations or explore Hamza's projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
