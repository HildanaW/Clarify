import React, { useState } from 'react';
import Link from 'next/link';
import { GraduationCap, AlertCircle, ArrowUpRight, ArrowDownRight, Download, Users, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, Legend } from 'recharts';

const NAVY = '#00274D';
const GOLD = '#FFCB05';
const SLATE = '#334155';
const BLUE = '#2563eb';

// Mock data
const departmentMajors: { [key: string]: string[] } = {
  STEM: [
    'Biology',
    'Chemistry and Biochemistry',
    'Environmental Studies',
    'Geography',
    'Geology',
    'Mathematics and Computer Science',
    'Physics, Engineering and Astronomy',
  ],
  'Social Sciences': [
    'Accounting',
    'Business Administration',
    'Communication Sciences & Disorders',
    'Data Analytics',
    'Economics',
    'Education',
    'Health & Physical Education',
    'Political Science',
    'Psychology & Neuroscience',
    'Public Health',
    'Sociology & Anthropology',
  ],
  'Arts & Communication': [
    'Art',
    'Communication Studies',
    'Music',
    'Theatre & Film',
  ],
  Humanities: [
    'Africana Studies',
    'American Studies',
    'Asian Studies',
    'Classics',
    'English',
    'FYI',
    'History',
    'Latin American Studies',
    'Philosophy',
    'Religion',
    'Women, Gender & Sexuality Studies',
    'World Languages, Literatures, and Cultures',
  ],
};
const departments = Object.keys(departmentMajors);

const clarityData = [
  { major: 'CS', percent: 92 },
  { major: 'ECON', percent: 78 },
  { major: 'BIO', percent: 65 },
  { major: 'ENGR', percent: 80 },
  { major: 'PSYC', percent: 55 },
];

const fillData = [
  { section: 'PSYC 101 A', fill: 100, seats: 30, planned: 30, trend: 'up', instructor: 'Dr. Smith', time: 'MWF 9am' },
  { section: 'PSYC 101 B', fill: 40, seats: 30, planned: 12, trend: 'down', instructor: 'Dr. Lee', time: 'MWF 10am' },
  { section: 'ECON 201', fill: 90, seats: 25, planned: 22, trend: 'up', instructor: 'Dr. Patel', time: 'TR 11am' },
  { section: 'BIO 110', fill: 60, seats: 20, planned: 12, trend: 'up', instructor: 'Dr. Kim', time: 'MWF 1pm' },
  { section: 'ENGR 210', fill: 30, seats: 20, planned: 6, trend: 'down', instructor: 'Dr. Chen', time: 'TR 2pm' },
];

const stackedBarData = [
  { major: 'CS', onTrack: 80, atRisk: 12 },
  { major: 'ECON', onTrack: 60, atRisk: 18 },
  { major: 'BIO', onTrack: 50, atRisk: 15 },
  { major: 'ENGR', onTrack: 70, atRisk: 10 },
  { major: 'PSYC', onTrack: 40, atRisk: 20 },
];

const redFlags = [
  {
    message: 'PSYC 101 Section A full, Section B under-enrolled',
    type: 'imbalance',
    severity: 'high',
    time: '2m ago',
    action: 'Acknowledge',
  },
  {
    message: '12 ENGR majors missing fall core course',
    type: 'bottleneck',
    severity: 'medium',
    time: '10m ago',
    action: 'Assign',
  },
  {
    message: 'Instructor-dependent course MUS 305 flagged',
    type: 'instructor',
    severity: 'high',
    time: '20m ago',
    action: 'Acknowledge',
  },
];

// Skills data for the Skill-Based Demand Graph
const skillDemandData = [
  { skill: 'Data Science Skills', students: 42, eligibleCourses: 2 },
  { skill: 'Artificial Intelligence Fluency', students: 35, eligibleCourses: 1 },
  { skill: 'Software Development and Programming Skills', students: 50, eligibleCourses: 3 },
  { skill: 'Emotional Intelligence', students: 28, eligibleCourses: 2 },
  { skill: 'Problem-Solving Abilities', students: 38, eligibleCourses: 2 },
  { skill: 'Creativity and Proactivity', students: 25, eligibleCourses: 1 },
  { skill: 'Leadership and Management', students: 30, eligibleCourses: 2 },
  { skill: 'Adaptability and Flexibility', students: 22, eligibleCourses: 1 },
  { skill: 'Critical Thinking', students: 40, eligibleCourses: 2 },
  { skill: 'Continuous Learning Agility', students: 33, eligibleCourses: 1 },
];

export default function AdminInsights() {
  const [selectedDept, setSelectedDept] = useState(departments[0]);
  const [selectedMajor, setSelectedMajor] = useState(departmentMajors[departments[0]][0]);
  const [includeGenEd, setIncludeGenEd] = useState(true);

  // Color scale for intent clarity (single blue, shade by percent)
  const getBarColor = (percent: number) => {
    // 50% = #dbeafe, 100% = #1e40af
    if (percent >= 90) return '#1e40af';
    if (percent >= 80) return '#2563eb';
    if (percent >= 70) return '#3b82f6';
    if (percent >= 60) return '#60a5fa';
    return '#dbeafe';
  };

  // Color scale for heatmap (darker = higher fill)
  const getHeatColor = (fill: number) => {
    if (fill >= 90) return '#1e293b'; // slate-900
    if (fill >= 70) return '#334155'; // slate-700
    if (fill >= 50) return '#64748b'; // slate-500
    return '#cbd5e1'; // slate-200
  };

  // Export CSV (mock)
  const handleExport = (type: string) => {
    alert(`Exporting ${type} data as CSV... (mock)`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="w-full px-4 py-3 flex items-center justify-between border-b border-slate-200" style={{ background: NAVY }}>
        <div className="flex items-center space-x-3">
          <GraduationCap className="h-9 w-9 text-yellow-400" />
          <span className="text-2xl font-bold tracking-tight" style={{ color: GOLD }}>Clarify</span>
        </div>
        <Link href="/dashboard" className="text-white hover:text-yellow-300 font-medium transition">Back to Dashboard</Link>
      </nav>

      {/* Filters & Summary */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        {/* Filters Card */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col gap-3 min-w-[260px] max-w-full md:max-w-xs">
          <div className="font-semibold text-slate-700 mb-1">Filters</div>
          <label className="flex items-center gap-2 text-slate-700 font-medium">
            <input type="checkbox" checked={includeGenEd} onChange={() => setIncludeGenEd(v => !v)} className="accent-blue-600" />
            Include Gen-Ed
          </label>
          <div className="flex flex-col gap-2">
            <select
              className="border border-slate-300 rounded px-3 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedDept}
              onChange={e => {
                setSelectedDept(e.target.value);
                setSelectedMajor(departmentMajors[e.target.value][0]);
              }}
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <select
              className="border border-slate-300 rounded px-3 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedMajor}
              onChange={e => setSelectedMajor(e.target.value)}
            >
              {departmentMajors[selectedDept].map((major: string) => (
                <option key={major} value={major}>{major}</option>
              ))}
            </select>
          </div>
        </div>
        {/* Summary Metrics Card */}
        <div className="flex-1 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-end">
          <div className="flex flex-1 flex-row gap-6 bg-white border border-slate-200 rounded-lg shadow-sm p-4 items-center justify-between min-w-[320px]">
            <div className="flex flex-col items-center flex-1">
              <Users className="h-6 w-6 text-blue-700 mb-1" />
              <div className="text-2xl font-bold text-blue-900">1,234</div>
              <div className="text-xs text-slate-500">Total Students Planned</div>
            </div>
            <div className="flex flex-col items-center flex-1">
              <AlertTriangle className="h-6 w-6 text-red-500 mb-1" />
              <div className="text-2xl font-bold text-red-600">7</div>
              <div className="text-xs text-slate-500">Sections at Risk</div>
            </div>
            <div className="flex flex-col items-center flex-1">
              <CheckCircle className="h-6 w-6 text-green-600 mb-1" />
              <div className="text-2xl font-bold text-green-700">82%</div>
              <div className="text-xs text-slate-500">Avg. On-Track Rate</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mt-2 md:mt-0">
            <Clock className="h-4 w-4" /> Last updated: 2 min ago
          </div>
        </div>
      </div>

      {/* Main Content: Two-column layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: charts */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Intent Clarity Score */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-semibold text-lg text-blue-900">Intent Clarity Score</div>
                <div className="text-xs text-slate-500">% of students with active course plans by major</div>
              </div>
              <button onClick={() => handleExport('Intent Clarity Score')} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-700">
                <Download className="h-4 w-4" /> Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={clarityData} barCategoryGap={24}>
                <XAxis dataKey="major" axisLine={false} tickLine={false} className="text-xs text-slate-500" />
                <YAxis hide domain={[0, 100]} />
                <RechartsTooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="percent" radius={[4, 4, 0, 0]}>
                  {clarityData.map((entry, idx) => (
                    <Cell key={idx} fill={getBarColor(entry.percent)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Section Fill Heatmap */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-semibold text-lg text-blue-900">Section Fill Heatmap</div>
                <div className="text-xs text-slate-500">Darker = higher fill. Hover for details.</div>
              </div>
              <button onClick={() => handleExport('Section Fill Heatmap')} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-700">
                <Download className="h-4 w-4" /> Export
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-2">
              {fillData.map((section, idx) => (
                <div
                  key={idx}
                  className="rounded border border-slate-300 p-4 flex flex-col items-start shadow-sm cursor-pointer transition-all hover:scale-[1.02]"
                  style={{ background: getHeatColor(section.fill) }}
                  title={`Section: ${section.section}\nPlanned: ${section.planned}\nSeats: ${section.seats}\nInstructor: ${section.instructor}\nTime: ${section.time}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-white text-sm">{section.section}</span>
                    {section.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-300" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-300" />
                    )}
                  </div>
                  <div className="text-xs text-slate-200 mb-1">{section.planned} / {section.seats} planned</div>
                  <div className="text-xs text-slate-300">{section.instructor} • {section.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stacked Bar: On Track vs At Risk */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-semibold text-lg text-blue-900">Cohort Progress by Major</div>
                <div className="text-xs text-slate-500">On Track vs At Risk</div>
              </div>
              <button onClick={() => handleExport('Cohort Progress')} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-700">
                <Download className="h-4 w-4" /> Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stackedBarData} barCategoryGap={24}>
                <XAxis dataKey="major" axisLine={false} tickLine={false} className="text-xs text-slate-500" />
                <YAxis hide domain={[0, 100]} />
                <Legend />
                <RechartsTooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="onTrack" stackId="a" fill="#2563eb" name="On Track" radius={[4, 4, 0, 0]} />
                <Bar dataKey="atRisk" stackId="a" fill="#fbbf24" name="At Risk" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Most In-Demand Skills (Skill-Based Demand Graph) */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-semibold text-lg text-blue-900">Most In-Demand Skills</div>
                <div className="text-xs text-slate-500">Students targeting each skill; click a bar for details</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={skillDemandData}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 40, bottom: 10 }}
              >
                <XAxis type="number" hide domain={[0, 60]} />
                <YAxis dataKey="skill" type="category" width={220} tick={{ fontSize: 12, fill: '#334155' }} />
                <RechartsTooltip
                  cursor={{ fill: '#e0e7ef' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const { students, eligibleCourses, skill } = payload[0].payload;
                      return (
                        <div className="bg-white border border-slate-200 rounded shadow p-3 text-xs text-slate-700">
                          <div className="font-semibold text-blue-900 mb-1">{skill}</div>
                          <div>{students} students targeting this skill</div>
                          <div>{eligibleCourses} eligible courses offered next term</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar
                  dataKey="students"
                  fill="#2563eb"
                  radius={[0, 8, 8, 0]}
                  onClick={(_, idx) => {
                    const skill = skillDemandData[idx];
                    alert(`${skill.skill}: ${skill.students} students targeting; ${skill.eligibleCourses} eligible courses next term.`);
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right column: Red Flag Feed & summary */}
        <div className="flex flex-col gap-8">
          {/* Red Flag Feed */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <AlertCircle className="h-6 w-6 text-red-500 mr-2" />
              <span className="font-bold text-lg text-blue-900">Red Flag Feed</span>
            </div>
            <div className="space-y-4">
              {redFlags.map((flag, idx) => (
                <div
                  key={idx}
                  className={`flex items-center border-l-4 rounded p-3 shadow-sm justify-between ${flag.severity === 'high' ? 'border-red-500 bg-red-50' : 'border-yellow-400 bg-yellow-50'}`}
                >
                  <div className="flex items-center gap-2">
                    <AlertCircle className={`h-5 w-5 ${flag.severity === 'high' ? 'text-red-500' : 'text-yellow-400'}`} />
                    <span className="text-slate-900 font-medium">{flag.message}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{flag.time}</span>
                    <button className="text-xs px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 font-medium text-slate-700 transition">{flag.action}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 