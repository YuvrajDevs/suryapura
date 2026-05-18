"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Activity, Users, Map, Fingerprint, Wifi, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  const metrics = [
    { label: t.hero.school_attendance, value: "94%", icon: Activity },
    { label: t.hero.farmers_supported, value: "1,240", icon: Users },
    { label: t.hero.roads_completed, value: "18 km", icon: Map },
    { label: t.hero.ids_issued, value: "312", icon: Fingerprint },
  ];

  return (
    <section id="home" className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/50 via-slate-50 to-slate-50 dark:from-emerald-900/20 dark:via-slate-900 dark:to-slate-900 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col space-y-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-semibold tracking-wide border border-emerald-200 dark:border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
                {t.hero.badge}
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                {t.hero.headline_pt1} <span className="text-emerald-600 dark:text-emerald-400">{t.hero.headline_pt2}</span>
              </h1>
              
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button className="flex items-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30">
                {t.hero.cta_primary}
                <ArrowRight size={18} />
              </button>
              <button className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm">
                {t.hero.cta_secondary}
              </button>
            </div>

            {/* Trust Metrics */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-wider">
                {t.hero.metrics_title}
              </p>
              <div className="grid grid-cols-2 gap-6">
                {metrics.map((metric, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="flex flex-col space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                      <metric.icon size={16} className="text-emerald-500" />
                      <span className="text-xl font-bold font-mono tracking-tight">{metric.value}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {metric.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:col-span-7 h-full min-h-[500px]"
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden border border-slate-200/50 dark:border-slate-700/50 shadow-2xl">
              <Image 
                src="/hero-bg.png" 
                alt="Smart Rural Governance Dashboard" 
                fill
                className="object-cover"
                priority
              />
              {/* Overlay Gradient for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Glass Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 left-10 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 dark:border-slate-700/50 shadow-xl max-w-xs flex items-center gap-4"
            >
              <div className="bg-emerald-500 p-2 rounded-full text-white">
                <Wifi size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{t.hero.float1_title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.hero.float1_desc}</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 right-10 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 dark:border-slate-700/50 shadow-xl max-w-xs flex items-center gap-4"
            >
              <div className="bg-amber-500 p-2 rounded-full text-white">
                <BookOpen size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{t.hero.float2_title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.hero.float2_desc}</p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
