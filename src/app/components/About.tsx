import { Palette, Layout, Pen, Layers, Type } from 'lucide-react';

export function About() {
  const skills = [
    { icon: Layout, title: 'UI Design', color: 'from-blue-500 to-blue-600' },
    { icon: Palette, title: 'UX Design', color: 'from-purple-500 to-purple-600' },
    { icon: Pen, title: 'Wireframing', color: 'from-indigo-500 to-indigo-600' },
    { icon: Layers, title: 'Prototyping', color: 'from-violet-500 to-violet-600' },
    { icon: Type, title: 'Color theory & typography', color: 'from-pink-500 to-pink-600' },
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
            About Me
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Bio */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-3xl p-10 md:p-14 mb-16 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
          <p className="text-lg lg:text-xl text-gray-300 leading-relaxed text-center max-w-4xl mx-auto">
            I'm a passionate UI/UX Designer with a BSc in Computer Science from Tamil Nadu, India. 
            I blend creativity with technical knowledge to design user-centered digital experiences. 
            My goal is to create interfaces that are not only visually stunning but also intuitive 
            and accessible. I love transforming complex problems into simple, beautiful, and functional 
            design solutions that delight users.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-3 transition-all duration-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${skill.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">{skill.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}