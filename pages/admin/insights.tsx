import React, { useState } from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

const NAVY = '#00274D';
const GOLD = '#FFCB05';

const risks = [
  {
    title: 'Likely Scheduling Conflict',
    description: 'PSYC 101: Section A is full, Section B under-enrolled. Likely a time or instructor preference conflict.',
  },
  {
    title: 'Bottleneck Expected Next Semester',
    description: 'ECON majors: 28 sophomores, only 15 seats in upper-level fall core. Triggers a warning if >10 unregistered students affected.',
  },
  {
    title: 'Course Waitlisted Early',
    description: 'SCI 320: Fully waitlisted by Week 1. Most students affected have "Graduate Early" as a goal.',
  },
  {
    title: 'Instructor-Dependent Course Over-Enrolled',
    description: 'MUS 305: 16 unregistered students, only one instructor qualified. System should recommend skill-equivalent alternatives.',
  },
];

export default function AdminInsights() {
  const [tab, setTab] = useState<'risks' | 'trends'>('risks');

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

      {/* Tabs */}
      <div className="max-w-5xl mx-auto mt-8">
        <div className="flex space-x-4 border-b-2 border-gray-200 mb-6">
          <button
            className={`px-4 py-2 text-lg font-semibold rounded-t-md focus:outline-none transition-all ${tab === 'risks' ? 'bg-white border-l border-t border-r border-gray-200 text-blue-900' : 'text-gray-500 hover:text-blue-900'}`}
            onClick={() => setTab('risks')}
          >
            Risks
          </button>
          <button
            className={`px-4 py-2 text-lg font-semibold rounded-t-md focus:outline-none transition-all ${tab === 'trends' ? 'bg-white border-l border-t border-r border-gray-200 text-blue-900' : 'text-gray-500 hover:text-blue-900'}`}
            onClick={() => setTab('trends')}
          >
            Trends
          </button>
        </div>

        {/* Tab Content */}
        {tab === 'risks' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {risks.map((risk, idx) => (
              <div
                key={idx}
                className="rounded-xl shadow-md bg-white p-6 border-l-8"
                style={{ borderColor: GOLD }}
              >
                <h3 className="text-xl font-bold mb-2 text-blue-900">{risk.title}</h3>
                <p className="text-gray-700">{risk.description}</p>
              </div>
            ))}
          </div>
        )}
        {tab === 'trends' && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <span className="text-2xl mb-2">📈</span>
            <span className="text-lg">Trends dashboard coming soon...</span>
          </div>
        )}
      </div>
    </div>
  );
} 