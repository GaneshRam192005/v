import React from 'react';
import Footer from './Footer';
import Header from './Header';
import feesFlow from './assets/feeFlow.jpg'

const RegistrationTable = () => {
  const registrationData = [
    {
      category: "Students",
      earlyBirdIndian: "8,000",
      earlyBirdForeign: "60",
      regularIndian: "9,000",
      regularForeign: "75"
    },
    {
      category: "Academia, R&D, Industry delegates",
      earlyBirdIndian: "9,000",
      earlyBirdForeign: "100",
      regularIndian: "10,000",
      regularForeign: "125"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 relative overflow-hidden">
      {/* Animated Background Elements */}
           <Header/>
      <div className="max-w-7xl mx-auto py-5 relative z-10 px-4">
        
        {/* Paper Submission Guidelines Section */}
        <div className="mt-8 sm:mt-12 md:mt-20 mb-8">
          <div className="bg-white/95 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-sky-200/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/5 via-purple-400/5 to-emerald-400/5"></div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  Paper Submission Guidelines
                </h2>
                <div className="flex justify-center mb-4">
                  <div className="w-20 sm:w-32 h-2 bg-gradient-to-r from-sky-400 via-purple-400 to-sky-600 rounded-full shadow-lg"></div>
                </div>
              </div>

              {/* Guidelines Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Paper Format Section */}
                <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl p-6 border-2 border-sky-200/70 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white text-xl">📄</span>
                    </div>
                    <h3 className="text-xl font-bold text-sky-800">Paper Format</h3>
                  </div>
                  <ul className="space-y-3 text-sky-700">
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Language:</strong> Papers should be written in English</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Format:</strong> Use the conference template (link for paper format)</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Length:</strong> Minimum 10 pages (one column format) including figures, tables, and references</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>File Format:</strong> Submit in PDF format</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Submission:</strong> Use the conference's online submission system</span>
                    </li>
                  </ul>
                </div>

                {/* Paper Requirements Section */}
                <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border-2 border-purple-200/70 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white text-xl">✓</span>
                    </div>
                    <h3 className="text-xl font-bold text-purple-800">Paper Requirements</h3>
                  </div>
                  <ul className="space-y-3 text-purple-700">
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Originality:</strong> Must be original, not previously published or submitted elsewhere</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Content:</strong> Must be relevant to the conference theme and topics</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-emerald-500 font-bold mt-1">•</span>
                      <span><strong>Technical Quality:</strong> Should demonstrate technical soundness, clarity, and coherence</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Review Process Section */}
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 border-2 border-emerald-200/70 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white text-xl">🔍</span>
                  </div>
                  <h3 className="text-xl font-bold text-emerald-800">Review Process</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-emerald-700">
                  <div className="flex items-start space-x-3">
                    <span className="text-emerald-500 font-bold mt-1">•</span>
                    <span><strong>Peer Review:</strong> All papers undergo rigorous peer-review process</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-emerald-500 font-bold mt-1">•</span>
                    <span><strong>Review Criteria:</strong> Evaluated based on technical quality, originality, relevance, and presentation</span>
                  </div>
                </div>
              </div>

              {/* Important Note */}
              <div className="mt-6 bg-gradient-to-r from-sky-100 to-purple-100 rounded-xl p-4 border-l-4 border-sky-500">
                <p className="text-sky-800 font-semibold text-center">
                  📌 All submissions will be available through the conference's online submission system on the website
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Fees Flow Section */}
        <div className="text-center mb-8 mt-8 sm:mt-12 md:mt-20">
          <div className="bg-white/90 rounded-3xl p-4 sm:p-6 md:p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-400/5 via-emerald-400/5 to-purple-400/5  "></div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-sky-400 mb-4 sm:mb-6 py-5 drop-shadow-lg  ">Registration Process Flow</h2>
            <div className="relative z-10 flex justify-center">
              <div className="p-2 sm:p-4 bg-white/90 rounded-2xl text-center shadow-lg border border-sky-200/50 w-full">
                <img src={feesFlow} alt="Registration Process Flow" className="w-[80%] mx-auto h-auto rounded-xl" />
              </div>
            </div>
          </div>
        </div>
         {/* Paper Format Download Section */}
        <div className="mb-8 flex justify-center">
          <a 
            href="https://in.docworkspace.com/d/sIFKLybjpAcz298YG?lg=en-US&sa=601.1206&ps=1&fn=Paper%20format.docx"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center space-x-4 bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <div className="relative z-10 flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">📥</span>
              </div>
              <div className="text-left">
                <div className="text-lg sm:text-xl font-bold">Download Paper Format Template</div>
                <div className="text-xs sm:text-sm text-white/90">Microsoft Word (.docx)</div>
              </div>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:translate-x-1 transition-transform duration-300">
                <span className="text-xl">→</span>
              </div>
            </div>
          </a>
        </div>


        {/* Enhanced Header Section */}
        <div className="text-center mb-8 sm:mb-12 relative pt-8">
          <div className=""></div>
          <div className="relative z-10">
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent mb-4 sm:mb-6 drop-shadow-lg px-4">
              Fee Structure
            </h1>
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="w-20 sm:w-32 h-2 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-600 rounded-full shadow-lg"></div>
            </div>
            <p className="text-sky-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-4">
              Choose your registration category and take advantage of our early bird discounts for significant savings
            </p>
          </div>
        </div>

        {/* Enhanced Main Table Container */}
        <div className="relative mb-8">
          {/* Enhanced Background decoration */}
          <div className="absolute -inset-2 sm:-inset-4 md:-inset-6 bg-gradient-to-r from-sky-400/10 via-emerald-400/8 to-sky-600/10 rounded-3xl"></div>
          <div className="absolute -inset-1 sm:-inset-2 md:-inset-4 bg-gradient-to-br from-white/50 to-sky-100/50 rounded-3xl"></div>
          
          <div className="relative bg-white/95 rounded-3xl shadow-2xl border border-sky-200/50 overflow-hidden">
            {/* Enhanced Table Header Decoration */}
            <div className="h-2 sm:h-3 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-600 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-600 animate-pulse opacity-75"></div>
            </div>
            
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-sky-100/90 to-sky-50/90">
                    <th rowSpan="2" className="border-r border-sky-200/70 px-6 py-6 text-left font-bold text-sky-800 bg-white/80 align-middle min-w-[220px] relative group">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-10 bg-gradient-to-b from-sky-400 to-sky-600 rounded-full shadow-lg group-hover:scale-110 transition-all duration-300"></div>
                        <span className="text-xl">Category</span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-400 to-transparent"></div>
                    </th>
                    <th colSpan="2" className="border-r border-sky-200/70 px-6 py-6 text-center font-bold text-sky-800 bg-gradient-to-b from-emerald-50/80 to-emerald-100/60 relative group">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-4 h-4 bg-emerald-400 rounded-full animate-bounce shadow-lg"></div>
                          <span className="text-2xl font-bold">Early Bird</span>
                          <div className="w-4 h-4 bg-emerald-400 rounded-full animate-bounce delay-300 shadow-lg"></div>
                        </div>
                        <div className="text-sm text-emerald-600 font-bold bg-emerald-100 px-4 py-2 rounded-full shadow-md border border-emerald-200">
                          🎯 Limited Time Offer
                        </div>
                      </div>
                    </th>
                    <th colSpan="2" className="px-6 py-6 text-center font-bold text-sky-800 bg-gradient-to-b from-sky-100/80 to-sky-200/60 relative">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-4 h-4 bg-sky-500 rounded-full shadow-lg"></div>
                          <span className="text-2xl font-bold">Regular</span>
                          <div className="w-4 h-4 bg-sky-500 rounded-full shadow-lg"></div>
                        </div>
                        <div className="text-sm text-sky-600 font-bold bg-sky-100 px-4 py-2 rounded-full shadow-md border border-sky-200">
                          📅 Standard Rate
                        </div>
                      </div>
                    </th>
                  </tr>
                  <tr className="bg-gradient-to-r from-sky-50/90 to-white/90">
                    <th className="border-r border-sky-200/70 px-4 py-5 text-center font-semibold text-sky-700 text-sm bg-white/60">
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-3">
                          <span className="text-3xl drop-shadow-lg">🇮🇳</span>
                          <span className="font-bold text-base">Indian Delegates</span>
                        </div>
                        <div className="text-sm text-sky-600 bg-sky-100 px-3 py-1 rounded-lg font-bold shadow-sm">₹ INR</div>
                        <div className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-md">Until 31/12/2025</div>
                      </div>
                    </th>
                    <th className="border-r border-sky-200/70 px-4 py-5 text-center font-semibold text-sky-700 text-sm bg-white/60">
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-3">
                          <span className="text-3xl drop-shadow-lg">🌍</span>
                          <span className="font-bold text-base">Foreign Delegates</span>
                        </div>
                        <div className="text-sm text-sky-600 bg-sky-100 px-3 py-1 rounded-lg font-bold shadow-sm">$ USD</div>
                        <div className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-md">Until 31/01/2026</div>
                      </div>
                    </th>
                    <th className="border-r border-sky-200/70 px-4 py-5 text-center font-semibold text-sky-700 text-sm bg-white/60">
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-3">
                          <span className="text-3xl drop-shadow-lg">🇮🇳</span>
                          <span className="font-bold text-base">Indian Delegates</span>
                        </div>
                        <div className="text-sm text-sky-600 bg-sky-100 px-3 py-1 rounded-lg font-bold shadow-sm">₹ INR</div>
                        <div className="text-xs text-sky-600 font-bold bg-sky-50 px-2 py-1 rounded-md">After 31/01/2026</div>
                      </div>
                    </th>
                    <th className="px-4 py-5 text-center font-semibold text-sky-700 text-sm bg-white/60">
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-3">
                          <span className="text-3xl drop-shadow-lg">🌍</span>
                          <span className="font-bold text-base">Foreign Delegates</span>
                        </div>
                        <div className="text-sm text-sky-600 bg-sky-100 px-3 py-1 rounded-lg font-bold shadow-sm">$ USD</div>
                        <div className="text-xs text-sky-600 font-bold bg-sky-50 px-2 py-1 rounded-md">After 31/01/2026</div>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {registrationData.map((row, index) => (
                    <tr 
                      key={index} 
                      className={`group hover:bg-sky-50/70 hover:shadow-lg transition-all duration-300 ${
                        index % 2 === 0 ? "bg-white/80" : "bg-sky-25/50"
                      }`}
                    >
                      <td className="border-r border-sky-200/70 px-6 py-6 font-semibold text-sky-800 relative">
                        <div className="flex items-center space-x-4">
                          <div className={`w-2 h-12 rounded-full transition-all duration-300 group-hover:w-3 group-hover:scale-110 shadow-lg ${
                            index === 0 ? 'bg-gradient-to-b from-emerald-400 to-emerald-600' : 'bg-gradient-to-b from-sky-400 to-sky-600'
                          }`}></div>
                          <div>
                            <span className="text-lg font-bold">{row.category}</span>
                            {index === 0 && <div className="text-xs text-emerald-600 font-medium">Special Student Rates</div>}
                            {index === 1 && <div className="text-xs text-sky-600 font-medium">Professional Delegates</div>}
                          </div>
                        </div>
                      </td>
                      <td className="border-r border-sky-200/70 px-4 py-6 text-center relative group">
                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/80 rounded-xl p-4 border-2 border-emerald-200/70 transition-all duration-300 group-hover:shadow-2xl group-hover:scale-110 group-hover:border-emerald-300 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="text-3xl font-bold text-emerald-700 mb-1">₹{row.earlyBirdIndian}</div>
                            <div className="text-xs text-emerald-600 font-bold bg-emerald-200/50 px-2 py-1 rounded-full">Early Bird 🎯</div>
                          </div>
                        </div>
                      </td>
                      <td className="border-r border-sky-200/70 px-4 py-6 text-center relative group">
                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/80 rounded-xl p-4 border-2 border-emerald-200/70 transition-all duration-300 group-hover:shadow-2xl group-hover:scale-110 group-hover:border-emerald-300 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="text-3xl font-bold text-emerald-700 mb-1">${row.earlyBirdForeign}</div>
                            <div className="text-xs text-emerald-600 font-bold bg-emerald-200/50 px-2 py-1 rounded-full">Early Bird 🎯</div>
                          </div>
                        </div>
                      </td>
                      <td className="border-r border-sky-200/70 px-4 py-6 text-center relative group">
                        <div className="bg-gradient-to-br from-sky-50 to-sky-100/80 rounded-xl p-4 border-2 border-sky-200/70 transition-all duration-300 group-hover:shadow-2xl group-hover:scale-110 group-hover:border-sky-300 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-sky-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="text-3xl font-bold text-sky-700 mb-1">₹{row.regularIndian}</div>
                            <div className="text-xs text-sky-600 font-bold bg-sky-200/50 px-2 py-1 rounded-full">Regular 📅</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-6 text-center relative group">
                        <div className="bg-gradient-to-br from-sky-50 to-sky-100/80 rounded-xl p-4 border-2 border-sky-200/70 transition-all duration-300 group-hover:shadow-2xl group-hover:scale-110 group-hover:border-sky-300 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-sky-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="text-3xl font-bold text-sky-700 mb-1">${row.regularForeign}</div>
                            <div className="text-xs text-sky-600 font-bold bg-sky-200/50 px-2 py-1 rounded-full">Regular 📅</div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden p-4 sm:p-6 space-y-6">
              {registrationData.map((row, index) => (
                <div key={index} className="bg-white/95 rounded-2xl shadow-lg border border-sky-200 overflow-hidden">
                  {/* Category Header */}
                  <div className="bg-gradient-to-r from-sky-100 to-sky-50 p-4 sm:p-6 border-b border-sky-200">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className={`w-2 h-12 rounded-full shadow-lg ${
                        index === 0 ? 'bg-gradient-to-b from-emerald-400 to-emerald-600' : 'bg-gradient-to-b from-sky-400 to-sky-600'
                      }`}></div>
                      <div>
                        <span className="text-lg sm:text-xl font-bold text-sky-800">{row.category}</span>
                        {index === 0 && <div className="text-xs text-emerald-600 font-medium">Special Student Rates</div>}
                        {index === 1 && <div className="text-xs text-sky-600 font-medium">Professional Delegates</div>}
                      </div>
                    </div>
                  </div>

                  {/* Pricing Grid */}
                  <div className="p-4 sm:p-6 space-y-6">
                    {/* Early Bird Section */}
                    <div>
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-bounce"></div>
                        <h3 className="text-lg sm:text-xl font-bold text-emerald-700">Early Bird</h3>
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-bounce delay-300"></div>
                      </div>
                      <div className="text-center text-xs text-emerald-600 font-bold bg-emerald-100 px-3 py-1 rounded-full inline-block mb-4">
                        🎯 Limited Time Offer
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Indian Early Bird */}
                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/80 rounded-xl p-4 border-2 border-emerald-200/70 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="flex items-center justify-center space-x-2 mb-2">
                              <span className="text-2xl">🇮🇳</span>
                              <span className="font-bold text-sm text-sky-700">Indian</span>
                            </div>
                            <div className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-1">₹{row.earlyBirdIndian}</div>
                            <div className="text-xs text-emerald-600 font-bold">Until 31/12/2025</div>
                          </div>
                        </div>
                        {/* Foreign Early Bird */}
                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/80 rounded-xl p-4 border-2 border-emerald-200/70 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="flex items-center justify-center space-x-2 mb-2">
                              <span className="text-2xl">🌍</span>
                              <span className="font-bold text-sm text-sky-700">Foreign</span>
                            </div>
                            <div className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-1">${row.earlyBirdForeign}</div>
                            <div className="text-xs text-emerald-600 font-bold">Until 31/01/2026</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Regular Section */}
                    <div>
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-3 h-3 bg-sky-500 rounded-full"></div>
                        <h3 className="text-lg sm:text-xl font-bold text-sky-700">Regular</h3>
                        <div className="w-3 h-3 bg-sky-500 rounded-full"></div>
                      </div>
                      <div className="text-center text-xs text-sky-600 font-bold bg-sky-100 px-3 py-1 rounded-full inline-block mb-4">
                        📅 Standard Rate
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Indian Regular */}
                        <div className="bg-gradient-to-br from-sky-50 to-sky-100/80 rounded-xl p-4 border-2 border-sky-200/70 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-sky-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="flex items-center justify-center space-x-2 mb-2">
                              <span className="text-2xl">🇮🇳</span>
                              <span className="font-bold text-sm text-sky-700">Indian</span>
                            </div>
                            <div className="text-2xl sm:text-3xl font-bold text-sky-700 mb-1">₹{row.regularIndian}</div>
                            <div className="text-xs text-sky-600 font-bold">After 31/01/2026</div>
                          </div>
                        </div>
                        {/* Foreign Regular */}
                        <div className="bg-gradient-to-br from-sky-50 to-sky-100/80 rounded-xl p-4 border-2 border-sky-200/70 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-sky-200/20 to-transparent"></div>
                          <div className="relative z-10">
                            <div className="flex items-center justify-center space-x-2 mb-2">
                              <span className="text-2xl">🌍</span>
                              <span className="font-bold text-sm text-sky-700">Foreign</span>
                            </div>
                            <div className="text-2xl sm:text-3xl font-bold text-sky-700 mb-1">${row.regularForeign}</div>
                            <div className="text-xs text-sky-600 font-bold">After 31/01/2026</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Info Cards */}
        <div className="mt-8 sm:mt-12 md:mt-16 pb-8 sm:pb-12 md:pb-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-white/95 rounded-2xl p-6 sm:p-8 border border-sky-200/50 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-xl sm:text-2xl">⚡</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-sky-800">Early Bird Benefits</h3>
              </div>
              <p className="text-sky-600 leading-relaxed text-sm sm:text-base">Register early and save significantly on your conference fees. Limited time offer with extended deadlines for planning.</p>
              <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <div className="text-xs sm:text-sm font-bold text-emerald-700">💡 Save up to ₹1,000 / $25</div>
              </div>
            </div>
          </div>

          <div className="bg-white/95 rounded-2xl p-6 sm:p-8 border border-sky-200/50 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-xl sm:text-2xl">💰</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-sky-800">What's Included</h3>
              </div>
              <p className="text-sky-600 leading-relaxed text-sm sm:text-base">All prices include conference materials, meals, networking sessions, and official certificate of participation.</p>
              <div className="mt-4 p-3 bg-sky-50 rounded-lg border border-sky-200">
                <div className="text-xs sm:text-sm font-bold text-sky-700">📦 Complete Conference Package</div>
              </div>
            </div>
          </div>

          <div className="bg-white/95 rounded-2xl p-6 sm:p-8 border border-sky-200/50 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-xl sm:text-2xl">📋</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-sky-800">Tax Information</h3>
              </div>
              <p className="text-sky-600 leading-relaxed text-sm sm:text-base">All registration fees are inclusive of applicable taxes. No hidden charges or additional fees at checkout.</p>
              <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="text-xs sm:text-sm font-bold text-purple-700">✅ Tax Inclusive Pricing</div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Call to Action */}
        
      </div>
      <Footer/>
    </div>
  );
};
export default RegistrationTable;