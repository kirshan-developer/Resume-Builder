import React from 'react';

export default function Preview({ data }) {
  return (
    <div className="bg-gray-100 p-4 rounded-2xl shadow-xl h-[82vh] overflow-y-auto flex justify-center items-start border border-gray-200">
      {/* A4 Sheet Container */}
      <div className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-2xl text-gray-800 flex flex-col justify-between print:shadow-none print:w-full print:p-0">
        <div>
          {/* Header */}
          <div className="border-b-2 border-blue-600 pb-5 mb-6">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{data.personal.fullName}</h1>
            <p className="text-xl font-semibold text-blue-600 mt-1">{data.personal.title}</p>
            <div className="text-xs text-gray-500 flex flex-wrap gap-3 mt-3">
              <span>📧 {data.personal.email}</span>
              <span>•</span>
              <span>📱 {data.personal.phone}</span>
              <span>•</span>
              <span>📍 {data.personal.location}</span>
            </div>
          </div>

          {/* Summary */}
          {data.personal.summary && (
            <div className="mb-6">
              <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest border-b pb-1 mb-2">Professional Summary</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{data.personal.summary}</p>
            </div>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest border-b pb-1 mb-2">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <span key={index} className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded font-medium border border-gray-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest border-b pb-1 mb-2">Experience</h3>
              {data.experience.map((exp, index) => (
                <div key={index} className="mb-3">
                  <div className="flex justify-between items-center font-bold text-sm text-gray-800">
                    <span>{exp.role}</span>
                    <span className="text-xs text-gray-500">{exp.duration}</span>
                  </div>
                  <p className="text-xs font-medium text-blue-600">{exp.company}</p>
                  <p className="text-xs text-gray-600 mt-1">{exp.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-center text-[10px] text-gray-400 border-t pt-3">
          Created with Lightning Resume Builder • 100% Free & Secure
        </div>
      </div>
    </div>
  );
}