import {Link} from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import {useEffect, useState} from "react";
import {usePuterStore} from "~/lib/puter";

const ResumeCard = ({ resume: { id, companyName, jobTitle, feedback, imagePath } }: { resume: Resume }) => {
    const { fs } = usePuterStore();
    const [resumeUrl, setResumeUrl] = useState('');

    useEffect(() => {
        const loadResume = async () => {
            const blob = await fs.read(imagePath);
            if(!blob) return;
            let url = URL.createObjectURL(blob);
            setResumeUrl(url);
        }

        loadResume();
    }, [imagePath]);

    return (
        <Link to={`/resume/${id}`} className="group block animate-in fade-in duration-1000">
      <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-lg hover:shadow-2xl border border-white/30 overflow-hidden transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-2">
        
        {/* Decorative background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-60"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-200/30 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
        
        {/* Header Section */}
        <div className="relative p-6 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0 space-y-2">
              {/* Company name with enhanced styling */}
              {companyName && (
                <div className="flex items-center gap-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
                  <h2 className="text-xl font-bold text-gray-800 break-words leading-tight group-hover:text-indigo-700 transition-colors duration-300">
                    {companyName}
                  </h2>
                </div>
              )}
              
              {/* Job title with icon */}
              {jobTitle && (
                <div className="flex items-center gap-2 ml-5">
                  <svg className="w-4 h-4 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6M8 8v6a2 2 0 002 2h4a2 2 0 002-2V8M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                  <h3 className="text-lg text-gray-600 break-words group-hover:text-gray-700 transition-colors duration-300">
                    {jobTitle}
                  </h3>
                </div>
              )}
              
              {/* Default title when no company/job */}
              {!companyName && !jobTitle && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Resume
                  </h2>
                </div>
              )}
            </div>
            
            {/* Enhanced score circle container */}
            <div className="flex-shrink-0 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full opacity-20 blur-lg scale-110"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-white/40">
                <ScoreCircle score={feedback.overallScore} />
              </div>
            </div>
          </div>
          
          {/* Status indicator */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-500">Ready for review</span>
            </div>
            <div className="text-xs text-gray-400">
              Click to analyze
            </div>
          </div>
        </div>

        {/* Resume Preview Section */}
        {resumeUrl && (
          <div className="relative mx-6 mb-6">
            <div className="relative overflow-hidden rounded-2xl shadow-xl border-2 border-white/40 bg-gradient-to-br from-gray-50 to-white">
              {/* Preview overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Enhanced image with overlay effects */}
              <div className="relative overflow-hidden">
                <img
                  src={resumeUrl}
                  alt="resume preview"
                  className="w-full h-[350px] max-sm:h-[200px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover overlay with actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-white/40 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Analysis
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Corner ribbon */}
              <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Analyzed
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Floating decorative elements */}
        <div className="absolute bottom-4 left-4 w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-1/3 right-6 w-1 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-40"></div>
        
        {/* Bottom gradient accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </div>
    </Link>
    )
}
export default ResumeCard
