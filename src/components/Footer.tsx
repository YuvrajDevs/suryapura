"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-emerald-600 text-white p-2 rounded-xl">
                <ShieldCheck size={24} className="stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white leading-tight">
                  Suryapura
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400">
                  Digital Gov
                </span>
              </div>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">{t.footer.services}</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.apply_id}</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.subsidies}</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.complaint}</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.tender}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">{t.footer.resources}</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.ledger}</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.map}</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.news}</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium transition-colors">{t.footer.directory}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider text-sm">{t.footer.contact}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm font-medium">
                <MapPin size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Gram Panchayat Bhawan, Suryapura, District Rohtas, Bihar 802226</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400 text-sm font-medium">
                <Phone size={18} className="text-emerald-600 shrink-0" />
                <span>+91 1800-123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400 text-sm font-medium">
                <Mail size={18} className="text-emerald-600 shrink-0" />
                <span>contact@suryapura.gov.in</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            {t.footer.rights}
          </p>
          <div className="flex gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
            <Link href="#" className="hover:text-emerald-600 transition-colors">{t.footer.privacy}</Link>
            <Link href="#" className="hover:text-emerald-600 transition-colors">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
