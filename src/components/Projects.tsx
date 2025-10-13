import { ExternalLink, Github, Cpu, Camera, Bot, BarChart } from 'lucide-react';

function Projects() {
  const projects = [
    {
      icon: Camera,
      title: 'Real-Time Object Detection System',
      description: 'Advanced computer vision system for real-time object detection and tracking with high accuracy and low latency.',
      tags: ['PyTorch', 'OpenCV', 'YOLO', 'Python'],
    },
    {
      icon: Bot,
      title: 'Intelligent Automation Platform',
      description: 'AI-powered automation tool that learns from user behavior and optimizes workflows automatically.',
      tags: ['TensorFlow', 'NLP', 'React', 'FastAPI'],
    },
    {
      icon: BarChart,
      title: 'Predictive Analytics Engine',
      description: 'Machine learning system for forecasting trends and patterns using advanced statistical models.',
      tags: ['Scikit-learn', 'Pandas', 'Time Series', 'Docker'],
    },
    {
      icon: Cpu,
      title: 'Deep Learning Framework',
      description: 'Custom neural network framework optimized for edge devices with minimal resource consumption.',
      tags: ['C++', 'Python', 'CUDA', 'Optimization'],
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl top-1/3 right-1/3 animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-white">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Projects that matter — from real-time detection systems to intelligent automation tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass-effect border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-500 animate-fade-in-up hover:transform hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-2 bg-gradient-to-r from-white/50 to-white/10"></div>

              <div className="p-8">
                <div className="w-16 h-16 glass-effect-strong rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:bg-white transition-all duration-300 group-hover:rotate-6">
                  <project.icon className="text-white group-hover:text-black transition-colors duration-300" size={32} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 glass-effect-strong text-gray-300 rounded-full text-sm border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white text-black hover:bg-gray-200 rounded-lg transition-all duration-300 transform hover:scale-105">
                    <ExternalLink size={18} />
                    <span>View Project</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 glass-effect border border-white/30 hover:bg-white/10 rounded-lg transition-all duration-300">
                    <Github size={18} />
                    <span>Code</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
