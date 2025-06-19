'use client'

import { useState } from 'react'
import { Calendar, BookOpen, Target, GraduationCap, Plus, Trash2 } from 'lucide-react'

interface Course {
  id: string
  code: string
  name: string
  credits: number
  description: string
  prerequisites: string[]
  category: 'core' | 'major' | 'elective'
}

interface Semester {
  id: string
  name: string
  year: number
  courses: Course[]
}

interface CoursePlan {
  major: string
  graduationYear: number
  interests: string[]
  semesters: Semester[]
}

// Mock course data for Augustana College
const mockCourses: Course[] = [
  // Core Curriculum
  { id: '1', code: 'FYI-101', name: 'First-Year Inquiry', credits: 4, description: 'Introduction to liberal arts education', prerequisites: [], category: 'core' },
  { id: '2', code: 'ENG-101', name: 'College Writing', credits: 4, description: 'Academic writing and research', prerequisites: [], category: 'core' },
  { id: '3', code: 'MATH-101', name: 'College Algebra', credits: 4, description: 'Fundamental algebraic concepts', prerequisites: [], category: 'core' },
  { id: '4', code: 'SCI-101', name: 'Natural Science', credits: 4, description: 'Introduction to scientific inquiry', prerequisites: [], category: 'core' },
  { id: '5', code: 'HIST-101', name: 'World History', credits: 4, description: 'Global historical perspectives', prerequisites: [], category: 'core' },
  { id: '6', code: 'PHIL-101', name: 'Introduction to Philosophy', credits: 4, description: 'Critical thinking and ethics', prerequisites: [], category: 'core' },
  
  // Computer Science Major
  { id: '7', code: 'CS-101', name: 'Introduction to Programming', credits: 4, description: 'Python programming fundamentals', prerequisites: [], category: 'major' },
  { id: '8', code: 'CS-201', name: 'Data Structures', credits: 4, description: 'Advanced programming concepts', prerequisites: ['CS-101'], category: 'major' },
  { id: '9', code: 'CS-301', name: 'Algorithms', credits: 4, description: 'Algorithm design and analysis', prerequisites: ['CS-201'], category: 'major' },
  { id: '10', code: 'CS-401', name: 'Software Engineering', credits: 4, description: 'Team-based software development', prerequisites: ['CS-301'], category: 'major' },
  
  // Business Major
  { id: '11', code: 'BUS-101', name: 'Introduction to Business', credits: 4, description: 'Business fundamentals', prerequisites: [], category: 'major' },
  { id: '12', code: 'BUS-201', name: 'Accounting Principles', credits: 4, description: 'Financial accounting basics', prerequisites: ['BUS-101'], category: 'major' },
  { id: '13', code: 'BUS-301', name: 'Marketing Management', credits: 4, description: 'Marketing strategies and analysis', prerequisites: ['BUS-201'], category: 'major' },
  { id: '14', code: 'BUS-401', name: 'Strategic Management', credits: 4, description: 'Business strategy and planning', prerequisites: ['BUS-301'], category: 'major' },
  
  // Psychology Major
  { id: '15', code: 'PSY-101', name: 'Introduction to Psychology', credits: 4, description: 'Basic psychological concepts', prerequisites: [], category: 'major' },
  { id: '16', code: 'PSY-201', name: 'Research Methods', credits: 4, description: 'Psychological research design', prerequisites: ['PSY-101'], category: 'major' },
  { id: '17', code: 'PSY-301', name: 'Cognitive Psychology', credits: 4, description: 'Mental processes and behavior', prerequisites: ['PSY-201'], category: 'major' },
  { id: '18', code: 'PSY-401', name: 'Senior Seminar', credits: 4, description: 'Capstone psychology project', prerequisites: ['PSY-301'], category: 'major' },
  
  // Electives
  { id: '19', code: 'ART-101', name: 'Art Appreciation', credits: 4, description: 'Introduction to visual arts', prerequisites: [], category: 'elective' },
  { id: '20', code: 'MUS-101', name: 'Music Theory', credits: 4, description: 'Fundamentals of music', prerequisites: [], category: 'elective' },
  { id: '21', code: 'SPAN-101', name: 'Elementary Spanish', credits: 4, description: 'Beginning Spanish language', prerequisites: [], category: 'elective' },
  { id: '22', code: 'BIO-101', name: 'General Biology', credits: 4, description: 'Introduction to biological sciences', prerequisites: [], category: 'elective' },
]

export default function CoursePlanner() {
  const [plan, setPlan] = useState<CoursePlan>({
    major: '',
    graduationYear: new Date().getFullYear() + 4,
    interests: [],
    semesters: []
  })

  const [selectedMajor, setSelectedMajor] = useState('')
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])

  const majors = [
    'Computer Science',
    'Business Administration', 
    'Psychology',
    'Biology',
    'English',
    'History',
    'Mathematics',
    'Chemistry'
  ]

  const interests = [
    'Artificial Intelligence',
    'Web Development',
    'Data Science',
    'Marketing',
    'Finance',
    'Human Resources',
    'Clinical Psychology',
    'Research',
    'Creative Writing',
    'Environmental Science'
  ]

  const generatePlan = () => {
    if (!selectedMajor) return

    const majorCourses = mockCourses.filter(course => 
      course.category === 'major' || course.category === 'core'
    )

    const electiveCourses = mockCourses.filter(course => 
      course.category === 'elective'
    )

    // Create 8 semesters (4 years)
    const semesters: Semester[] = []
    const currentYear = new Date().getFullYear()

    for (let year = 0; year < 4; year++) {
      for (let semester = 0; semester < 2; semester++) {
        const semesterName = semester === 0 ? 'Fall' : 'Spring'
        const semesterYear = currentYear + year
        
        semesters.push({
          id: `${year}-${semester}`,
          name: semesterName,
          year: semesterYear,
          courses: []
        })
      }
    }

    // Distribute courses across semesters
    let courseIndex = 0
    let electiveIndex = 0

    semesters.forEach((semester, index) => {
      // Add 4-5 courses per semester
      const coursesToAdd = Math.min(5, majorCourses.length - courseIndex)
      
      for (let i = 0; i < coursesToAdd; i++) {
        if (courseIndex < majorCourses.length) {
          semester.courses.push(majorCourses[courseIndex])
          courseIndex++
        }
      }

      // Add 1-2 electives based on interests
      if (selectedInterests.length > 0 && electiveIndex < electiveCourses.length) {
        semester.courses.push(electiveCourses[electiveIndex % electiveCourses.length])
        electiveIndex++
      }
    })

    setPlan({
      major: selectedMajor,
      graduationYear: currentYear + 4,
      interests: selectedInterests,
      semesters
    })
  }

  const addCourseToSemester = (semesterId: string, course: Course) => {
    setPlan(prev => ({
      ...prev,
      semesters: prev.semesters.map(semester =>
        semester.id === semesterId
          ? { ...semester, courses: [...semester.courses, course] }
          : semester
      )
    }))
  }

  const removeCourseFromSemester = (semesterId: string, courseId: string) => {
    setPlan(prev => ({
      ...prev,
      semesters: prev.semesters.map(semester =>
        semester.id === semesterId
          ? { ...semester, courses: semester.courses.filter(c => c.id !== courseId) }
          : semester
      )
    }))
  }

  const getTotalCredits = (semester: Semester) => {
    return semester.courses.reduce((total, course) => total + course.credits, 0)
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Course Planning</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Major
            </label>
            <select
              value={selectedMajor}
              onChange={(e) => setSelectedMajor(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a major</option>
              {majors.map(major => (
                <option key={major} value={major}>{major}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Graduation Year
            </label>
            <input
              type="number"
              value={plan.graduationYear}
              onChange={(e) => setPlan(prev => ({ ...prev, graduationYear: parseInt(e.target.value) }))}
              min={new Date().getFullYear()}
              max={new Date().getFullYear() + 10}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Interests (Optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {interests.slice(0, 6).map(interest => (
                <button
                  key={interest}
                  onClick={() => {
                    if (selectedInterests.includes(interest)) {
                      setSelectedInterests(selectedInterests.filter(i => i !== interest))
                    } else {
                      setSelectedInterests([...selectedInterests, interest])
                    }
                  }}
                  className={`px-3 py-1 rounded-full text-sm ${
                    selectedInterests.includes(interest)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={generatePlan}
          disabled={!selectedMajor}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate 4-Year Plan
        </button>
      </div>

      {plan.semesters.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">
              {plan.major} - 4-Year Plan
            </h3>
            <div className="text-sm text-gray-600">
              Graduating {plan.graduationYear}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plan.semesters.map((semester) => (
              <div key={semester.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-lg">
                    {semester.name} {semester.year}
                  </h4>
                  <span className="text-sm text-gray-600">
                    {getTotalCredits(semester)} credits
                  </span>
                </div>

                <div className="space-y-2">
                  {semester.courses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{course.code}</div>
                        <div className="text-xs text-gray-600">{course.name}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">{course.credits} cr</span>
                        <button
                          onClick={() => removeCourseFromSemester(semester.id, course.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {semester.courses.length < 5 && (
                  <button
                    onClick={() => {
                      const availableCourses = mockCourses.filter(course =>
                        !plan.semesters.some(s => s.courses.some(c => c.id === course.id))
                      )
                      if (availableCourses.length > 0) {
                        addCourseToSemester(semester.id, availableCourses[0])
                      }
                    }}
                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add Course
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
} 