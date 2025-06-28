import React from 'react';
import Link from 'next/link';
import { GraduationCap, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';

const NAVY = '#00274D';
const GOLD = '#FFCB05';

// Mock data
const clarityData = [
  { major: 'CS', percent: 92 },
  { major: 'ECON', percent: 78 },
  { major: 'BIO', percent: 65 },
  { major: 'ENGR', percent: 80 },
  { major: 'PSYC', percent: 55 },
];

const fillData = [
  { section: 'PSYC 101 A', fill: 100, seats: 30, planned: 30 },
  { section: 'PSYC 101 B', fill: 40, seats: 30, planned: 12 },
  { section: 'ECON 201', fill: 90, seats: 25, planned: 22 },
  { section: 'BIO 110', fill: 60, seats: 20, planned: 12 },
  { section: 'ENGR 210', fill: 30, seats: 20, planned: 6 },
];

const redFlags = [
  {
    message: 'PSYC 101 Section A full, Section B under-enrolled',
    type: 'imbalance',
  },
  {
    message: '12 ENGR majors missing fall core course',
    type: 'bottleneck',
  },
  {
    message: 'Instructor-dependent course MUS 305 flagged',
    type: 'instructor',
  },
];

const cohortData = [
  { name: 'On Track', value: 70, color: '#34d399' },
  { name: 'At Risk', value: 20, color: '#fbbf24' },
  { name: 'Off Track', value: 10, color: '#ef4444' },
];

export default function AdminInsights() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full px-4 py-3 flex items-center justify-between" style={{ background: NAVY }}>
        <div className="flex items-center space-x-3">
          <GraduationCap className="h-10 w-10 text-yellow-400" />
          <span className="text-2xl font-bold" style={{ color: GOLD }}>Clarify</span>
        </div>
        <Link href="/dashboard" className="text-white hover:text-yellow-300 font-medium transition">Back to Dashboard</Link>
      </nav>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Intent Clarity Score */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div className="flex items-center mb-4">
              <span className="font-bold text-lg text-blue-900 mr-2">Intent Clarity Score</span>
              <span className="ml-1 text-xs text-gray-400" title="Higher % = more confidence in demand forecast">ⓘ</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={clarityData}>
                <XAxis dataKey="major" axisLine={false} tickLine={false} />
                <YAxis hide domain={[0, 100]} />
                <RechartsTooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="percent" radius={[8, 8, 0, 0]}>
                  {clarityData.map((entry, idx) => (
                    <Cell key={idx} fill={['#2563eb', '#818cf8', '#38bdf8', '#fbbf24', '#f87171'][idx % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Section Fill Heatmap */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div className="flex items-center mb-4">
              <span className="font-bold text-lg text-blue-900 mr-2">Section Fill Heatmap</span>
              <span className="ml-1 text-xs text-gray-400" title="Hover for details">ⓘ</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-2">
              {fillData.map((section, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-4 flex flex-col items-center justify-center shadow-sm border cursor-pointer transition-all hover:scale-105`}
                  style={{
                    background:
                      section.fill >= 90
                        ? '#fee2e2' // red-100
                        : section.fill >= 70
                        ? '#fef9c3' // yellow-100
                        : section.fill >= 50
                        ? '#d1fae5' // green-100
                        : '#e0e7ef', // blue-50
                    borderColor:
                      section.fill >= 90
                        ? '#ef4444' // red-500
                        : section.fill >= 70
                        ? '#f59e42' // orange-400
                        : section.fill >= 50
                        ? '#10b981' // green-500
                        : '#2563eb', // blue-600
                  }}
                  title={`${section.planned} students planned / ${section.seats} seats`}
                >
                  <span className="font-semibold text-blue-900 text-sm mb-1">{section.section}</span>
                  <span className="text-lg font-bold">{section.fill}%</span>
                  <span className="text-xs text-gray-500">{section.planned} / {section.seats} seats</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cohort Completion Tracker */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div className="flex items-center mb-4">
              <span className="font-bold text-lg text-blue-900 mr-2">Cohort Completion Tracker</span>
              <span className="ml-1 text-xs text-gray-400" title="% of students on track to complete major/gen-ed by cohort">ⓘ</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={cohortData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  fill="#8884d8"
                  label={({ name, percent }) => `${name} (${Math.round((percent ?? 0) * 100)}%)`}
                >
                  {cohortData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Red Flag Feed (spans 2 columns on desktop) */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:col-span-2">
            <div className="flex items-center mb-4">
              <AlertCircle className="h-6 w-6 text-red-500 mr-2" />
              <span className="font-bold text-lg text-blue-900">Red Flag Feed</span>
            </div>
            <div className="space-y-4">
              {redFlags.map((flag, idx) => (
                <div
                  key={idx}
                  className="flex items-center bg-red-50 border-l-4 border-red-400 rounded-lg p-4 shadow-sm"
                >
                  <AlertCircle className="h-5 w-5 text-red-400 mr-3" />
                  <span className="text-gray-900 font-medium">{flag.message}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 