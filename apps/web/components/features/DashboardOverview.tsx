import React from 'react'
import { BirthProfileResponse } from '../../types/api'

interface DashboardOverviewProps {
  data: BirthProfileResponse
  onNewProfile: () => void
  onViewChart: () => void
  onViewPredictions?: () => void
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  data,
  onNewProfile,
  onViewChart,
  onViewPredictions
}) => {
  const chart = data.master_evidence.canonical_chart
  const ascSign = chart.ascendant?.sign || 'Virgo'
  const moonPlacement = chart.placements?.Moon
  const sunPlacement = chart.placements?.Sun

  const moonSign = moonPlacement?.rashi?.sign || 'Cancer'
  const sunSign = sunPlacement?.rashi?.sign || 'Leo'
  const activeDasha = data.predictions?.active_dasha_summary || 'Jupiter Mahadasha (2023 - 2039)'

  const birthInput = data.birth_input

  const handleExportPdf = () => {
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
    const savedToken = sessionStorage.getItem('astro_jwt_token')

    fetch(`${API_BASE}/api/v1/export/pdf`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(savedToken ? { 'Authorization': `Bearer ${savedToken}` } : {})
      },
      body: JSON.stringify(birthInput)
    })
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${birthInput.name.replace(/\s+/g, '_')}_Celestial_Dossier.pdf`
        a.click()
      })
      .catch(() => alert('PDF export failed. Please ensure server is active.'))
  }

  const handleExportDocx = () => {
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
    const savedToken = sessionStorage.getItem('astro_jwt_token')

    fetch(`${API_BASE}/api/v1/export/docx`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(savedToken ? { 'Authorization': `Bearer ${savedToken}` } : {})
      },
      body: JSON.stringify(birthInput)
    })
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${birthInput.name.replace(/\s+/g, '_')}_Celestial_Dossier.docx`
        a.click()
      })
      .catch(() => alert('DOCX export failed. Please ensure server is active.'))
  }

  const handleExportJson = () => {
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
    const savedToken = sessionStorage.getItem('astro_jwt_token')

    fetch(`${API_BASE}/api/v1/export/gold-standard-json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(savedToken ? { 'Authorization': `Bearer ${savedToken}` } : {})
      },
      body: JSON.stringify(birthInput)
    })
      .then(res => res.json())
      .then(json => {
        const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${birthInput.name.replace(/\s+/g, '_')}_Gold_Standard.json`
        a.click()
      })
      .catch(() => alert('JSON export failed. Please ensure server is active.'))
  }

  const lifeAreas = [
    { title: 'Career', status: 'Growth Phase', icon: '💼', color: 'bg-purple-950/70 text-purple-300 border-purple-500/30' },
    { title: 'Finance', status: 'Positive Trends', icon: '💰', color: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30' },
    { title: 'Relationships', status: 'Deepening Bonds', icon: '💖', color: 'bg-rose-950/70 text-rose-300 border-rose-500/30' },
    { title: 'Health', status: 'Need Attention', icon: '🪴', color: 'bg-amber-950/70 text-amber-300 border-amber-500/30' },
    { title: 'Education', status: 'Favorable Period', icon: '📚', color: 'bg-blue-950/70 text-blue-300 border-blue-500/30' },
    { title: 'Travel', status: 'Opportunities', icon: '✈️', color: 'bg-cyan-950/70 text-cyan-300 border-cyan-500/30' },
    { title: 'Property', status: 'Good Prospects', icon: '🏡', color: 'bg-yellow-950/70 text-yellow-300 border-yellow-500/30' },
    { title: 'Spirituality', status: 'Inner Growth', icon: '🕉️', color: 'bg-indigo-950/70 text-indigo-300 border-indigo-500/30' }
  ]

  return (
    <div className="space-y-8 w-full select-none font-sans">
      {/* Top Banner Export Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0D1527]/90 border border-white/10 p-4 rounded-2xl backdrop-blur-2xl text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse"></span>
          <span className="font-bold text-[#F8FAFC]">Active Birth Profile: {birthInput.name || 'Subramanian T S'}</span>
          <span className="text-[#94A3B8]">({birthInput.place_name}, {birthInput.country})</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onNewProfile}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E5A832] text-[#050814] font-black text-xs uppercase tracking-wider shadow-md cursor-pointer"
          >
            ✦ New Profile
          </button>
          <button
            onClick={handleExportPdf}
            className="px-3 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] border border-[#F5B942]/30 text-[#F8FAFC] font-semibold text-xs transition cursor-pointer"
          >
            📄 PDF Treatise
          </button>
          <button
            onClick={handleExportDocx}
            className="px-3 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] border border-cyan-500/30 text-[#F8FAFC] font-semibold text-xs transition cursor-pointer"
          >
            📝 Word DOCX
          </button>
          <button
            onClick={handleExportJson}
            className="px-3 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] border border-slate-700 text-[#F8FAFC] font-semibold text-xs transition cursor-pointer"
          >
            {`{ }`} Gold JSON
          </button>
        </div>
      </div>

      {/* ROW 1: Your Cosmic Blueprint Hero Card + 4 Metric Pills */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Your Cosmic Blueprint Hero Banner (5 Cols) */}
        <div className="lg:col-span-4 p-8 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#050814] border border-[#F5B942]/30 shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-3 relative z-10">
            <span className="text-2xl text-[#F5B942]">✦</span>
            <h2 className="text-2xl md:text-3xl font-black text-[#F8FAFC] font-serif-heading tracking-wide">
              Your Cosmic Blueprint
            </h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Explore your unique natal chart, planetary dignities, and lifelong evolution journey.
            </p>
          </div>

          <div className="pt-4 relative z-10">
            <button
              onClick={onViewChart}
              className="py-3 px-6 rounded-2xl bg-gradient-to-r from-[#F5B942] to-[#E5A832] text-[#050814] font-black text-xs uppercase tracking-wider shadow-lg shadow-[#F5B942]/20 hover:scale-[1.02] transition cursor-pointer flex items-center gap-2"
            >
              View Birth Chart →
            </button>
          </div>
        </div>

        {/* 4 Quick Metric Cards (7 Cols) */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Card 1: Sun Sign */}
          <div className="p-6 rounded-3xl bg-[#0F172A]/80 border border-white/10 flex flex-col justify-between items-center text-center space-y-3 shadow-xl hover:border-[#F5B942]/40 transition">
            <span className="text-2xl text-[#F5B942]">☀️</span>
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Sun Sign</span>
            <p className="text-xl font-black text-[#F8FAFC] font-serif-heading">{sunSign}</p>
          </div>

          {/* Card 2: Moon Sign */}
          <div className="p-6 rounded-3xl bg-[#0F172A]/80 border border-white/10 flex flex-col justify-between items-center text-center space-y-3 shadow-xl hover:border-[#38BDF8]/40 transition">
            <span className="text-2xl text-[#38BDF8]">🌙</span>
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Moon Sign</span>
            <p className="text-xl font-black text-[#38BDF8] font-serif-heading">{moonSign}</p>
          </div>

          {/* Card 3: Ascendant */}
          <div className="p-6 rounded-3xl bg-[#0F172A]/80 border border-white/10 flex flex-col justify-between items-center text-center space-y-3 shadow-xl hover:border-[#34D399]/40 transition">
            <span className="text-2xl text-[#34D399]">⬆️</span>
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Ascendant</span>
            <p className="text-xl font-black text-[#34D399] font-serif-heading">{ascSign}</p>
          </div>

          {/* Card 4: Current Dasha */}
          <div className="p-6 rounded-3xl bg-[#0F172A]/80 border border-white/10 flex flex-col justify-between items-center text-center space-y-2 shadow-xl hover:border-[#C084FC]/40 transition">
            <span className="text-2xl text-[#C084FC]">🪐</span>
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">Current Dasha</span>
            <p className="text-sm font-bold text-[#C084FC]">{activeDasha}</p>
          </div>
        </div>
      </div>

      {/* ROW 2: Life Area Insights Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#F8FAFC] font-serif-heading flex items-center gap-2">
            <span className="text-[#F5B942]">🪷</span> Life Area Insights
          </h3>
          <button
            onClick={onViewPredictions}
            className="text-xs font-bold text-[#F5B942] hover:underline flex items-center gap-1 cursor-pointer"
          >
            View All 14 Domains →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {lifeAreas.map((area, idx) => (
            <div
              key={idx}
              onClick={onViewPredictions}
              className={`p-4 rounded-2xl border ${area.color} flex flex-col justify-between space-y-2 shadow-lg hover:scale-105 transition cursor-pointer`}
            >
              <span className="text-xl">{area.icon}</span>
              <div>
                <p className="font-bold text-xs text-white">{area.title}</p>
                <p className="text-[10px] opacity-80">{area.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ROW 3: 3 Executive Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Card 1: Current Transits */}
        <div className="p-7 rounded-3xl bg-[#0F172A]/80 border border-white/10 shadow-2xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F5B942]">
              <span>🪐</span> Current Transits
            </div>
            <h4 className="text-lg font-bold text-[#F8FAFC]">Jupiter in Taurus</h4>
            <span className="text-[11px] text-[#94A3B8] font-mono block">(May 2024 - May 2025)</span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Favorable for financial growth, property expansion, knowledge accumulation, and long-term stability.
            </p>
          </div>
          <button
            onClick={onViewPredictions}
            className="text-xs font-bold text-[#F5B942] hover:underline flex items-center gap-1 cursor-pointer pt-2"
          >
            View Details →
          </button>
        </div>

        {/* Card 2: Upcoming Key Periods */}
        <div className="p-7 rounded-3xl bg-[#0F172A]/80 border border-white/10 shadow-2xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F5B942]">
            <span>🪷</span> Upcoming Key Periods
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-[#050814] border border-white/5 space-y-1">
              <strong className="text-[#F8FAFC] block">Saturn Transit to Pisces</strong>
              <span className="text-[10px] text-[#94A3B8] font-mono block">Mar 2025 - Feb 2028</span>
              <p className="text-[11px] text-slate-300">Career restructuring and spiritual endurance.</p>
            </div>
            <div className="p-3 rounded-xl bg-[#050814] border border-white/5 space-y-1">
              <strong className="text-[#F8FAFC] block">Venus Mahadasha Phase</strong>
              <span className="text-[10px] text-[#94A3B8] font-mono block">2028 - 2048</span>
              <p className="text-[11px] text-slate-300">Relationships, creativity, assets, and prosperity.</p>
            </div>
          </div>
        </div>

        {/* Card 3: Today's Cosmic Guidance */}
        <div className="p-7 rounded-3xl bg-[#0F172A]/80 border border-white/10 shadow-2xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#38BDF8]">
              <span>🌙</span> Today's Cosmic Guidance
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              A day for reflection and Dharmic planning. The Moon's favorable position supports learning, spiritual practices, and meaningful conversations with mentors.
            </p>
          </div>
          <button
            onClick={onViewPredictions}
            className="text-xs font-bold text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer pt-2"
          >
            Read More →
          </button>
        </div>
      </div>
    </div>
  )
}
