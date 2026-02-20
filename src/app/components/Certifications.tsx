import { Award, ExternalLink } from 'lucide-react';

export function Certifications() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
            Certifications
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Certification Card */}
        <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-3xl p-10 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-3 transition-all duration-500">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
              <Award className="w-10 h-10 text-white" />
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Google Data Analytics Certificate
              </h3>
              <p className="text-gray-400 mb-6 text-base lg:text-lg leading-relaxed">
                Professional certification demonstrating proficiency in data analysis, visualization, 
                and insights generation using industry-standard tools and methodologies.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-2 bg-white/10 text-gray-300 rounded-xl text-sm font-medium border border-white/10 hover:border-blue-400/50 transition-colors">
                  Data Analysis
                </span>
                <span className="px-4 py-2 bg-white/10 text-gray-300 rounded-xl text-sm font-medium border border-white/10 hover:border-purple-400/50 transition-colors">
                  Visualization
                </span>
                <span className="px-4 py-2 bg-white/10 text-gray-300 rounded-xl text-sm font-medium border border-white/10 hover:border-indigo-400/50 transition-colors">
                  SQL
                </span>
                <span className="px-4 py-2 bg-white/10 text-gray-300 rounded-xl text-sm font-medium border border-white/10 hover:border-pink-400/50 transition-colors">
                  Google Certified
                </span>
              </div>
              <button className="flex items-center gap-2 text-blue-400 hover:text-purple-400 transition-colors duration-300 font-semibold">
                View Certificate
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}