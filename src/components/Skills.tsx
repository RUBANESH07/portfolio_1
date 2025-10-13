import { Brain, Eye, MessageSquare, TrendingUp, Code, Database } from 'lucide-react';

function Skills() {
  const skillCategories = [
    {
      icon: Brain,
      title: 'Deep Learning',
      skills: ['Neural Networks', 'PyTorch', 'TensorFlow', 'Model Optimization'],
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      skills: ['Object Detection', 'Image Segmentation', 'Real-time Processing', 'OpenCV'],
    },
    {
      icon: MessageSquare,
      title: 'Natural Language Processing',
      skills: ['Transformers', 'LLMs', 'Text Analysis', 'Sentiment Analysis'],
    },
    {
      icon: TrendingUp,
      title: 'Predictive Modeling',
      skills: ['Time Series', 'Forecasting', 'Statistical Analysis', 'ML Pipelines'],
    },
    {
      icon: Code,
      title: 'Programming',
      skills: ['Python', 'JavaScript', 'TypeScript', 'React'],
    },
    {
      icon: Database,
      title: 'Data & Tools',
      skills: ['SQL', 'MongoDB', 'Docker', 'Git'],
    },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl bottom-1/4 right-1/4 animate-pulse"></div>
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-white">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Passionate about learning — always exploring new ways to make AI more meaningful and accessible
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group glass-effect border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-500 animate-fade-in-up hover:transform hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 glass-effect-strong rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:bg-white group-hover:border-white transition-all duration-300 group-hover:rotate-6">
                <category.icon className="text-white group-hover:text-black transition-colors duration-300" size={32} />
              </div>

              <h3 className="text-xl font-bold mb-4 text-white transition-colors duration-300">
                {category.title}
              </h3>

              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="flex items-center gap-2 text-gray-400 group-hover:text-gray-300 transition-colors duration-300"
                  >
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
