import { Mail, MapPin, Linkedin, Github, Twitter, Send } from 'lucide-react';
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'rubanesh@aiengineering.com',
      link: 'mailto:rubanesh@aiengineering.com',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Available Worldwide',
      link: null,
    },
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', link: '#' },
    { icon: Github, label: 'GitHub', link: '#' },
    { icon: Twitter, label: 'Twitter', link: '#' },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl bottom-1/2 left-1/2 animate-pulse delay-300"></div>
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-white">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Let's collaborate on something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8 animate-fade-in-up delay-200">
            <div className="glass-effect border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 glass-effect-strong rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                      <item.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{item.label}</p>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-white hover:text-gray-300 transition-colors duration-300"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-gray-400 mb-4">Follow me on social media</p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      className="w-12 h-12 glass-effect-strong hover:bg-white rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 border border-white/20"
                      aria-label={social.label}
                    >
                      <social.icon className="text-white hover:text-black transition-colors duration-300" size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-effect border border-white/10 rounded-2xl p-8 animate-fade-in-up delay-300 hover:border-white/20 transition-all duration-500"
          >
            <h3 className="text-2xl font-bold mb-6 text-white">Send Me a Message</h3>

            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 glass-effect-strong border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors duration-300"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-400 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 glass-effect-strong border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors duration-300"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-400 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 glass-effect-strong border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-black hover:bg-gray-200 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/50 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </div>
          </form>
        </div>

        <div className="text-center mt-16 pt-8 border-t border-white/10 animate-fade-in-up delay-400">
          <p className="text-gray-400">
            Built with passion by Rubanesh • 2025
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
