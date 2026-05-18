"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Sprout, Route, CheckCircle2, TrendingUp, AlertCircle, FileText, Landmark, Users, Camera, Clock, Quote, Fingerprint, CalendarDays, BarChart4, CloudSun } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { useLanguage } from "../context/LanguageContext";

const SectionWrapper = ({ id, title, subtitle, children, dark = false, noPadding = false }: { id: string, title: string, subtitle: string, children: React.ReactNode, dark?: boolean, noPadding?: boolean }) => (
  <section id={id} className={`${noPadding ? 'py-12 lg:py-16' : 'py-20 lg:py-28'} border-t ${dark ? 'bg-slate-900 text-white border-slate-800' : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800'}`}>
    <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
      <div className="mb-12 max-w-2xl">
        <h2 className={`text-3xl md:text-4xl font-bold tracking-tight mb-4 ${dark ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{title}</h2>
        <p className={`text-lg ${dark ? 'text-slate-400' : 'text-slate-600 dark:text-slate-400'}`}>{subtitle}</p>
      </div>
      {children}
    </div>
  </section>
);

export default function Dashboards() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col">

      {/* Mission / Story Section (Editorial Split) */}
      <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                {t.mission.title_pt1} <span className="text-emerald-600 dark:text-emerald-400 italic">{t.mission.title_pt2}</span>
              </h2>
              <div className="w-20 h-1 bg-amber-500 rounded-full my-6"></div>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                {t.mission.story}
              </p>
              <div className="pt-6 flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-emerald-500 overflow-hidden">
                  {/* Avatar placeholder */}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">{t.mission.leader}</p>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{t.mission.role}</p>
                </div>
              </div>
            </div>
            
            {/* Editorial Image Composition */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6 order-1 lg:order-2">
              <div className="space-y-4 lg:space-y-6 mt-12">
                <div className="h-48 lg:h-64 rounded-3xl bg-emerald-100 dark:bg-emerald-900/30 overflow-hidden relative shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent"></div>
                </div>
                <div className="h-32 lg:h-48 rounded-3xl bg-amber-100 dark:bg-amber-900/30 overflow-hidden relative shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent"></div>
                </div>
              </div>
              <div className="space-y-4 lg:space-y-6">
                <div className="h-64 lg:h-80 rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden relative shadow-lg">
                   <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/50"></div>
                </div>
                <div className="h-32 lg:h-48 rounded-3xl bg-blue-100 dark:bg-blue-900/30 overflow-hidden relative shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Education Dashboard */}
      <SectionWrapper 
        id="education" 
        title={t.education.title} 
        subtitle={t.education.subtitle}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-900/10 hover:shadow-emerald-100 dark:hover:shadow-none">
            <CardContent className="flex flex-col gap-4 py-8">
              <div className="p-3 w-fit bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">1,240</p>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t.education.total_students}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-amber-100 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-900/10">
            <CardContent className="flex flex-col gap-4 py-8">
              <div className="p-3 w-fit bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-xl">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">94%</p>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t.education.attendance_rate}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-100 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-900/10">
            <CardContent className="flex flex-col gap-4 py-8">
              <div className="p-3 w-fit bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl">
                <Users size={24} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">42</p>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t.education.active_teachers}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t.education.projects}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: t.education.proj1, progress: 100 },
                { name: t.education.proj2, progress: 65 },
                { name: t.education.proj3, progress: 15 },
              ].map((project, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-900 dark:text-white">{project.name}</span>
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{project.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${project.progress === 100 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </SectionWrapper>

      {/* Farmer Advisory Section (Creative Split Panel) */}
      <SectionWrapper 
        id="farmers" 
        title={t.farmers.title} 
        subtitle={t.farmers.subtitle}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
          
          {/* Left Panel: Stats */}
          <div className="lg:col-span-5 bg-emerald-600 dark:bg-emerald-700 text-white p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-10 -top-10 text-emerald-500/30">
              <Sprout size={200} />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">Agricultural Insights</h3>
              
              <div className="space-y-8">
                <div>
                  <p className="text-emerald-100 font-medium mb-1 flex items-center gap-2"><Landmark size={16}/> {t.farmers.subsidies}</p>
                  <p className="text-4xl font-bold tracking-tight">₹4.2M</p>
                </div>
                <div>
                  <p className="text-emerald-100 font-medium mb-1 flex items-center gap-2"><FileText size={16}/> {t.farmers.soil_tests}</p>
                  <p className="text-4xl font-bold tracking-tight">850</p>
                </div>
              </div>
            </div>

            <div className="mt-12 relative z-10 p-4 bg-emerald-800/40 rounded-2xl backdrop-blur-sm border border-emerald-500/30 flex items-center gap-4">
              <CloudSun size={32} className="text-amber-300" />
              <div>
                <p className="text-sm font-semibold">Weather Forecast</p>
                <p className="text-xs text-emerald-200">Clear skies, ideal for harvesting.</p>
              </div>
            </div>
          </div>
          
          {/* Right Panel: Advisories */}
          <div className="lg:col-span-7 p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-8">
              <AlertCircle className="text-emerald-600 dark:text-emerald-400" size={24} />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.farmers.advisories}</h3>
            </div>
            
            <div className="space-y-4">
              {[
                { title: t.farmers.adv1, date: "May 15", priority: "High" },
                { title: t.farmers.adv2, date: "May 12", priority: "Medium" },
                { title: t.farmers.adv3, date: "May 10", priority: "High" },
              ].map((advisory, idx) => (
                <div key={idx} className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 gap-4 transition-all hover:border-emerald-200 dark:hover:border-emerald-700 hover:shadow-md">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-lg group-hover:text-emerald-600 transition-colors">{advisory.title}</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-2 mt-2">
                      <Clock size={14} /> {t.farmers.issued} {advisory.date}
                    </p>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 ${
                    advisory.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                  }`}>
                    {advisory.priority} {t.farmers.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </SectionWrapper>

      {/* Roads Progress Section (Map-inspired) */}
      <SectionWrapper 
        id="roads" 
        title={t.roads.title} 
        subtitle={t.roads.subtitle}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-1 lg:col-span-1 flex flex-col gap-6">
            <div className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <Route size={120} />
              </div>
              <p className="text-slate-400 font-medium mb-2">{t.roads.completed}</p>
              <p className="text-5xl font-extrabold mb-6">18<span className="text-2xl text-slate-500">km</span></p>
              
              <p className="text-slate-400 font-medium mb-2 mt-8">{t.roads.in_progress}</p>
              <p className="text-4xl font-bold">12<span className="text-xl text-slate-500">km</span></p>
            </div>
          </div>
          
          <div className="col-span-1 lg:col-span-2">
            <Card className="h-full border-none shadow-lg shadow-slate-200/50 dark:shadow-none bg-white dark:bg-slate-800">
              <CardHeader className="border-b border-slate-100 dark:border-slate-700 pb-4">
                <CardTitle className="text-xl">{t.roads.ledger}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/50">
                        <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.roads.project_name}</th>
                        <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.roads.budget}</th>
                        <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.roads.timeline}</th>
                        <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">{t.roads.status}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {[
                        { name: t.roads.proj1, budget: "₹1.2Cr", status: t.roads.completed, timeline: "Jan - Apr" },
                        { name: t.roads.proj2, budget: "₹85L", status: t.roads.in_progress, timeline: "May - Aug" },
                        { name: t.roads.proj3, budget: "₹45L", status: t.roads.planning, timeline: "Sep - Nov" },
                      ].map((project, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/80 transition-colors">
                          <td className="px-6 py-5 font-semibold text-slate-900 dark:text-white">{project.name}</td>
                          <td className="px-6 py-5 text-slate-600 dark:text-slate-300 font-medium">{project.budget}</td>
                          <td className="px-6 py-5 text-slate-500 dark:text-slate-400">{project.timeline}</td>
                          <td className="px-6 py-5 text-right">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                              project.status === t.roads.completed ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' :
                              project.status === t.roads.in_progress ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' :
                              'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            }`}>
                              {project.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* Citizen Digital Identity Section (Elegant Modal Style) */}
      <section id="services" className="py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/40 via-transparent to-transparent"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-16 text-center shadow-2xl">
            <div className="inline-flex items-center justify-center p-5 bg-emerald-500 rounded-2xl mb-8 shadow-lg shadow-emerald-500/30">
              <Fingerprint size={48} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">{t.identity.title}</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              {t.identity.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-xl text-lg">
                {t.identity.register}
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white border border-white/30 rounded-xl font-bold hover:bg-white/20 transition-colors text-lg">
                {t.identity.login}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Campaign Showcase (Premium Export-Ready Cards) */}
      <section className="py-24 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{t.social.title}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">{t.social.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Social Card 1 */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-800 relative overflow-hidden aspect-square md:aspect-auto">
              <div className="absolute top-0 right-0 p-8">
                <div className="bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest uppercase">
                  Goal Reached
                </div>
              </div>
              <div className="h-full flex flex-col justify-end">
                <div className="bg-slate-900 dark:bg-slate-800 text-white p-8 rounded-2xl w-full">
                  <h3 className="text-3xl font-extrabold mb-2">100% Enrollment</h3>
                  <p className="text-emerald-400 font-medium mb-6">Mission Education Suryapura</p>
                  <div className="flex items-center justify-between border-t border-slate-700 pt-4">
                    <span className="text-slate-400 text-sm">{t.social.feed}</span>
                    <ShareButton />
                  </div>
                </div>
              </div>
            </div>

            {/* Social Card 2 */}
            <div className="bg-emerald-600 rounded-[2rem] p-8 shadow-xl shadow-emerald-600/20 relative overflow-hidden aspect-square md:aspect-auto">
              <div className="absolute -right-20 -top-20 opacity-20">
                <Sprout size={300} className="text-white" />
              </div>
              <div className="h-full flex flex-col justify-end relative z-10">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white p-8 rounded-2xl w-full">
                  <h3 className="text-3xl font-extrabold mb-2">Smart Farming</h3>
                  <p className="text-emerald-100 font-medium mb-6">Digital Advisory Live</p>
                  <div className="flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-emerald-100 text-sm">{t.social.feed}</span>
                    <ShareButton dark />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials (Staggered Grid) */}
      <SectionWrapper 
        id="testimonials" 
        title={t.social.voices} 
        subtitle={t.social.voices_subtitle}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800">
            <CardContent className="p-10 relative">
              <Quote className="text-emerald-200 dark:text-emerald-800 absolute top-6 right-8 rotate-180" size={64} />
              <p className="text-xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-8 relative z-10">
                {t.social.test1}
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 rounded-full bg-emerald-200 dark:bg-emerald-800"></div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">{t.social.test1_name}</p>
                  <p className="text-emerald-600 dark:text-emerald-400 font-medium">{t.social.test1_role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-0 md:mt-12 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
            <CardContent className="p-10 relative">
               <Quote className="text-slate-100 dark:text-slate-700 absolute top-6 right-8 rotate-180" size={64} />
              <p className="text-xl font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-8 relative z-10">
                {t.social.test2}
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">{t.social.test2_name}</p>
                  <p className="text-slate-500 dark:text-slate-400 font-medium">{t.social.test2_role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SectionWrapper>

    </div>
  );
}

function ShareButton({ dark = false }: { dark?: boolean }) {
  return (
    <button className={`p-2 rounded-full transition-colors ${dark ? 'hover:bg-white/20' : 'hover:bg-slate-700'}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
        <polyline points="16 6 12 2 8 6"></polyline>
        <line x1="12" y1="2" x2="12" y2="15"></line>
      </svg>
    </button>
  );
}
