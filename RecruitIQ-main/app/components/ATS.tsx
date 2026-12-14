import React from 'react'

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

interface ATSProps {
  score: number;
  suggestions: Suggestion[];
}

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
  // Determine background gradient based on score
  const gradientClass = score > 69
    ? 'from-green-100'
    : score > 49
      ? 'from-yellow-100'
      : 'from-red-100';

  // Determine icon based on score
  const iconSrc = score > 69
    ? '/icons/ats-good.svg'
    : score > 49
      ? '/icons/ats-warning.svg'
      : '/icons/ats-bad.svg';

  // Determine subtitle based on score
  const subtitle = score > 69
    ? 'Great Job!'
    : score > 49
      ? 'Good Start'
      : 'Needs Improvement';

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradientClass} to-white rounded-3xl shadow-2xl w-full p-8 border border-white/20`}>
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-full translate-y-12 -translate-x-12"></div>

      {/* Top section with icon and headline */}
      <div className="relative flex items-center gap-6 mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-2xl blur-sm"></div>
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg">
            <img src={iconSrc} alt="ATS Score Icon" className="w-12 h-12" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              ATS Score
            </h2>
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
              <span className="text-2xl font-bold text-gray-800">{score}/100</span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-white/30 rounded-full h-3 shadow-inner">
            <div 
              className={`h-3 rounded-full bg-gradient-to-r transition-all duration-1000 ease-out shadow-sm ${
                score >= 80 ? 'from-emerald-400 to-green-500' :
                score >= 60 ? 'from-yellow-400 to-orange-500' :
                'from-red-400 to-pink-500'
              }`}
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Description section */}
      <div className="relative mb-8">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30">
          <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {subtitle}
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            This score represents how well your resume is likely to perform in Applicant Tracking Systems used by employers.
          </p>
        </div>
      </div>

      {/* Enhanced Suggestions list */}
      <div className="relative mb-8">
        <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Optimization Tips
        </h4>
        <div className="space-y-4">
          {suggestions.map((suggestion, index) => (
            <div 
              key={index} 
              className={`flex items-start gap-4 p-4 rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl hover:scale-[1.01] ${
                suggestion.type === "good" 
                  ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200/50" 
                  : "bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200/50"
              }`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                suggestion.type === "good" 
                  ? "bg-gradient-to-r from-green-400 to-emerald-500" 
                  : "bg-gradient-to-r from-amber-400 to-orange-500"
              }`}>
                {suggestion.type === "good" ? (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <p className={`font-medium leading-relaxed ${
                  suggestion.type === "good" ? "text-green-800" : "text-amber-800"
                }`}>
                  {suggestion.tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced closing encouragement */}
      <div className="relative">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/50 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-blue-900 mb-2">Keep Improving!</h4>
              <p className="text-blue-800 leading-relaxed">
                Keep refining your resume to improve your chances of getting past ATS filters and into the hands of recruiters. 
                Every small improvement brings you closer to your dream job.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating decorative dots */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full"></div>
      <div className="absolute top-8 right-8 w-1 h-1 bg-white/60 rounded-full"></div>
      <div className="absolute bottom-6 left-6 w-1.5 h-1.5 bg-white/30 rounded-full"></div>
    </div>
  )
}

export default ATS
