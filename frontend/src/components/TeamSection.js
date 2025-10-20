// components/TeamSection.js
import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Your Name",
      role: "Project Lead & Full Stack Developer",
      photo: "#",
      contribution: "Led the project development, implemented core features, and managed the backend infrastructure.",
      resumeUrl: "/resumes/your-name.pdf"
    },
    {
      id: 2,
      name: "Friend 1 Name",
      role: "Frontend Developer & UI/UX Designer",
      photo: "#",
      contribution: "Designed the user interface, implemented responsive layouts, and optimized user experience.",
      resumeUrl: "/resumes/friend1.pdf"
    },
    {
      id: 3,
      name: "Friend 2 Name",
      role: "Backend Developer & Database Architect",
      photo: "#",
      contribution: "Developed the backend API, designed the database schema, and implemented authentication systems.",
      resumeUrl: "/resumes/friend2.pdf"
    }
  ];

  const handleViewResume = (resumeUrl, memberName) => {
    alert(`This would open ${memberName}'s resume from: ${resumeUrl}`);
  };

  const isDark = false;
  return (
    <section className={`py-16 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-b from-cream-50 to-cream-100'}`} id='team'>
      <div className="max-w-6xl mx-auto px-4">
        <h2 className={`text-4xl font-extrabold mb-4 text-center drop-shadow-lg ${isDark ? 'text-blue-200' : 'text-[#b57261]'}`}>
          Meet Our Team
        </h2>
        <p className={`text-center mb-12 text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          The talented individuals behind LaundryMate who are dedicated to making your laundry experience exceptional
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-cream-100'} rounded-xl shadow-md overflow-hidden group transition-all duration-200 hover:shadow-lg`}>
              {/* Profile Image */}
              <div className={`h-56 flex items-center justify-center ${isDark ? 'bg-gray-800' : 'bg-cream-50'}`}>
                <img 
                  src={member.photo} 
                  alt={member.name}
                  className="w-32 h-32 object-cover rounded-full border-4 border-cream-200 shadow-sm group-hover:scale-105 transition-transform duration-200"
                  style={{background: '#f3e9e5'}}
                />
              </div>
              {/* Content */}
              <div className="p-5">
                <h3 className={`text-lg font-bold mb-1 text-center ${isDark ? 'text-blue-200' : 'text-gray-800'}`}>{member.name}</h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-cream-300'} font-medium mb-3 text-center`}>{member.role}</p>
                <div className="mb-4">
                  <h4 className={`text-xs font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Contribution</h4>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} text-xs leading-relaxed text-center`}>{member.contribution}</p>
                </div>
                <button
                  onClick={() => handleViewResume(member.resumeUrl, member.name)}
                  className={`${isDark ? 'bg-blue-700 text-white hover:bg-blue-600' : 'bg-cream-300 text-white hover:bg-cream-200 hover:text-gray-800'} w-full py-2 px-3 rounded-lg transition-colors duration-200 font-semibold shadow`}
                >
                  View Resume
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;