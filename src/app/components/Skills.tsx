import { Figma, Image, Brush, PenTool, Code, Database } from 'lucide-react';

export function Skills() {
  const toolSkills = [
    { name: 'Figma', level: 95, icon: Figma, color: 'from-purple-500 to-blue-500' },
    { name: 'Photoshop', level: 85, icon: Image, color: 'from-blue-500 to-indigo-500' },
    { name: 'Illustrator', level: 80, icon: Brush, color: 'from-pink-500 to-purple-500' },
    { name: 'Canva', level: 90, icon: PenTool, color: 'from-violet-500 to-purple-500' },
  ];

  const technicalSkills = [
    { name: 'HTML', level: 90, icon: Code, color: 'from-orange-500 to-red-500' },
    { name: 'CSS', level: 88, icon: Code, color: 'from-blue-500 to-cyan-500' },
    { name: 'SQL', level: 75, icon: Database, color: 'from-cyan-500 to-blue-500' },
    { name: 'Responsive Design', level: 92, icon: Code, color: 'from-green-500 to-emerald-500' },
  ];

  const SkillCard = ({ title, skills }: { title: string; skills: typeof toolSkills }) => (
    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-3xl p-10 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-10 text-center">{title}</h3>
      <div className="space-y-7">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div key={index} className="space-y-3 group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <Icon className="w-6 h-6 text-gray-300 group-hover:text-blue-400 transition-colors" />
                  <span className="text-white font-semibold text-lg">{skill.name}</span>
                </div>
                <span className="text-gray-400 font-semibold text-lg">{skill.level}%</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out shadow-lg`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
            Skills & Tools
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          <SkillCard title="Design Tools" skills={toolSkills} />
          <SkillCard title="Technical Skills" skills={technicalSkills} />
        </div>
      </div>
    </section>
  );
}