import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
            Experience
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Experience Card */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent rounded-full hidden md:block"></div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-3xl p-10 md:pl-24 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 relative">
            {/* Timeline Dot */}
            <div className="absolute left-5 top-10 w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-[#0a0a0f] shadow-lg hidden md:block"></div>

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                  Data Analyst Intern
                </h3>
                <div className="flex items-center gap-3 text-blue-400">
                  <Briefcase className="w-5 h-5" />
                  <span className="font-semibold text-lg">VDart</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">2024</span>
              </div>
            </div>

            <div className="space-y-4 text-gray-300">
              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-2 flex-shrink-0 shadow-lg shadow-blue-500/50"></div>
                <p className="text-base lg:text-lg leading-relaxed">Analyzed complex datasets to derive actionable insights and support business decision-making</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 bg-purple-500 rounded-full mt-2 flex-shrink-0 shadow-lg shadow-purple-500/50"></div>
                <p className="text-base lg:text-lg leading-relaxed">Created data visualizations and dashboards to communicate findings effectively</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0 shadow-lg shadow-indigo-500/50"></div>
                <p className="text-base lg:text-lg leading-relaxed">Collaborated with cross-functional teams to understand data requirements</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2.5 h-2.5 bg-pink-500 rounded-full mt-2 flex-shrink-0 shadow-lg shadow-pink-500/50"></div>
                <p className="text-base lg:text-lg leading-relaxed">Leveraged SQL and analytical tools to process and interpret large volumes of data</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}