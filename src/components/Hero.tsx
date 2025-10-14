import { Sparkles, ChevronDown } from 'lucide-react';

interface HeroProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

function Hero({ activeSection, setActiveSection }: HeroProps) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="heading max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-fade-in-up">
          <div className="space-y-4">


            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Hello, I'm{' '}
              <span className="bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent animate-gradient">
                Rubanesh
              </span>
            </h1>

            <p className="text-2xl md:text-3xl text-gray-300 font-light">
              An AI Engineer passionate about creating{' '}
              <span className="text-white font-medium">intelligent, meaningful,</span>
              <br />
              and{' '}
              <span className="text-white font-medium">beautifully designed</span>{' '}
              technology.
            </p>
          </div>

          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
            I believe Artificial Intelligence isn't just about machines thinking — it's about making life{' '}
            <span className="text-gray-200 font-medium">smarter, simpler, and more human.</span>
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                const projectsSection = document.getElementById("projects");
                if (projectsSection) {
                  projectsSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-8 py-4 bg-white text-black hover:bg-gray-200 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/50"
            >
              View My Work
            </button>
            <button
              onClick={() => {
                // Update nav bar active state
                setActiveSection("contact");

                // Scroll smoothly to the Contact section
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-8 py-4 glass-effect border-2 border-white/30 hover:bg-white/10 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </button>

          </div>
        </div>

        <div className="flex justify-center lg:justify-end animate-fade-in-up delay-200">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-300 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>

            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 animate-spin-slow">
                <div className="absolute inset-0 bg-gradient-to-r from-white via-gray-300 to-white opacity-10 rounded-full blur-xl"></div>
              </div>

              <div className="absolute inset-0 animate-rotate-diamond">
                <div className="w-full h-full glass-effect-strong transform rotate-45 rounded-3xl shadow-2xl shadow-white/20 border-4 border-white/30 overflow-hidden">
                  <div className="w-full h-full transform -rotate-45 scale-150 flex items-center justify-center">
                    <img
                      src="\src\images\bg_image_1.jpg"
                      alt="Rubanesh"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -inset-4 border-2 border-white/20 transform rotate-45 rounded-3xl animate-pulse-border"></div>
              <div className="absolute -inset-8 border border-white/10 transform rotate-45 rounded-3xl animate-pulse-border delay-500"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white" size={32} />
      </div>
    </section>
  );
}

export default Hero;
