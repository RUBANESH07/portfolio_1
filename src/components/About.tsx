import { Heart, Code2, Lightbulb, Users } from 'lucide-react';

function About() {
  const highlights = [
    {
      icon: Lightbulb,
      title: 'AI Engineer with a creative edge',
      description: 'Blending innovation and artistry in every project',
    },
    {
      icon: Code2,
      title: 'Deep Technical Expertise',
      description: 'Deep Learning, Computer Vision, NLP, and Predictive Modeling',
    },
    {
      icon: Heart,
      title: 'Human-Centered AI',
      description: 'Technology that connects, not replaces',
    },
    {
      icon: Users,
      title: 'Vision for the Future',
      description: 'Build AI that inspires, empowers, and evolves with humanity',
    },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl top-1/2 left-1/4 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-white">Me</span>
          </h2>
          <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        <div className="glass-effect border border-white/10 rounded-3xl p-8 md:p-12 mb-12 animate-fade-in-up delay-200 hover:border-white/20 transition-all duration-500">
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            With a love for innovation, I build solutions that combine{' '}
            <span className="text-white font-medium">logic, creativity, and empathy.</span>
          </p>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            From deep learning models to real-time intelligent systems, my goal is to make AI feel alive —{' '}
            <span className="text-white font-medium">powerful yet personal, technical yet thoughtful.</span>
          </p>
          <p className="text-xl text-gray-300 leading-relaxed">
            Every line of code I write is a step toward shaping a future where{' '}
            <span className="text-white font-medium">technology understands us better than ever.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group glass-effect border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-500 animate-fade-in-up hover:transform hover:scale-105"
              style={{ animationDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="w-16 h-16 glass-effect-strong rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:border-white/40 transition-colors duration-300">
                <item.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
