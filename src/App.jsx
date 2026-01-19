import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Menu, } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  // Projects data - easily customizable
  const projects = [
    {
      id: 1,
      title: "MoviHub",
      description: "A modern movie browsing application with search functionality, movie details, and responsive design for seamless user experience.",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=500&fit=crop",
      tech: ["React", "Tailwind CSS"],
      liveLink: "https://movihubb.netlify.app/",
      githubLink: "https://github.com/zunair-exe"
    },
    {
      id: 2,
      title: "Voltic E-commerce",
      description: "A fully responsive e-commerce website featuring product listings, shopping cart, and modern UI/UX design for online shopping.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
      tech: ["React", "Tailwind CSS"],
      liveLink: "https://voltic-ecom.vercel.app/",
      githubLink: "https://github.com/zunair-exe"
    },
    {
      id: 3,
      title: "Cookie Shop",
      description: "An interactive cookie shop website built with vanilla JavaScript, featuring dynamic content and smooth animations.",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=500&fit=crop",
      tech: ["JavaScript", "HTML", "CSS"],
      liveLink: "https://cookies0.netlify.app/",
      githubLink: "https://github.com/zunair-exe"
    }
  ];

  // Social links - easily customizable
  const socialLinks = [
    { icon: Github, url: "https://github.com/zunair-exe", label: "GitHub" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/muhammad-zunair-70bb5b284/", label: "LinkedIn" },
    { icon: Mail, url: "mailto:memonzunair520@gmail.com", label: "Email" }
  ];

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observers = [];
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    elements.forEach(el => observer.observe(el));
    observers.push(observer);

    return () => observers.forEach(obs => obs.disconnect());
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-black via-red-950 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-red-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-linear-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              MyPortfolio
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-colors ${
                    activeSection === item.toLowerCase()
                      ? 'text-red-500'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md">
            <div className="px-4 pt-2 pb-4 space-y-2">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 rounded-md hover:bg-red-600/20"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-red-500 via-white to-red-500 bg-clip-text text-transparent animate-glow">
            Hi, I'm Muhammad Zunair
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Front-end Web Developer | Computer Science Student | Aspiring Full-stack Developer
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            A passionate front-end developer from Hyderabad, Pakistan, building exceptional digital experiences with modern web technologies.
          </p>
          <div className="flex justify-center gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-red-600/30 transition-all hover:scale-110"
                aria-label={social.label}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-5xl mx-auto animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">About Me</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Introduction Card */}
            <div className="md:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4 text-red-500">Introduction</h3>
              <p className="text-lg text-gray-300 mb-4">
                I'm <span className="text-red-500 font-semibold">Zunair</span>, a passionate Front-end Web Developer 
                based in <span className="text-red-500">Hyderabad, Pakistan</span>. I am currently in my 3rd year of 
                Computer Science at the University of Sindh.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                While I am proficient in HTML, CSS, JavaScript, React, and Tailwind CSS, I am actively expanding my 
                horizons toward becoming a Full-stack Web Developer.
              </p>
              <p className="text-lg text-gray-300">
                I love turning complex problems into simple, beautiful, and intuitive designs that provide exceptional 
                user experiences.
              </p>
            </div>

            {/* Communication Skills Card */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4 text-red-500">Languages</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">English</span>
                    <span className="text-red-500">Intermediate</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-red-600 to-red-500 h-2 rounded-full" style={{width: '70%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Urdu</span>
                    <span className="text-red-500">Native/Fluent</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-red-600 to-red-500 h-2 rounded-full" style={{width: '100%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="md:col-span-2 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6 text-red-500">Education</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-red-600 pl-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <h4 className="text-xl font-semibold text-white">Bachelor of Science in Computer Science</h4>
                    <span className="text-red-500 text-sm md:text-base">2022 - Present</span>
                  </div>
                  <p className="text-gray-400 mb-1">University of Sindh, Jamshoro</p>
                  <p className="text-gray-500 text-sm">Currently in 3rd Year</p>
                </div>
                
                <div className="border-l-2 border-red-600 pl-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <h4 className="text-xl font-semibold text-white">Intermediate (Pre-Engineering)</h4>
                    <span className="text-red-500 text-sm md:text-base">Completed</span>
                  </div>
                  <p className="text-gray-400">Govt. SAL College, Mirpurkhas</p>
                </div>

                 <div className="border-l-2 border-red-600 pl-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <h4 className="text-xl font-semibold text-white">Matriculation</h4>
                    <span className="text-red-500 text-sm md:text-base">Completed</span>
                  </div>
                  <p className="text-gray-400">Shaheen Public High School, Mirpurkhas</p>
                </div>

              </div>
            </div>

            {/* Technical Skills Card */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6 text-red-500">Skills</h3>
              <div className="space-y-3">
                {['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'].map((skill, index) => (
                  <div
                    key={index}
                    className="bg-red-600/20 rounded-lg p-3 text-center hover:bg-red-600/30 transition-colors border border-red-500/30"
                  >
                    {skill}
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-sm text-gray-400 text-center">
                    Expanding towards Full-stack Development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            My Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-500/20 group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-red-600/20 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.liveLink}
                      className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
                    >
                      <Github size={18} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto text-center animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Get In Touch</h2>
          <p className="text-lg text-gray-300 mb-8">
            I'm always open to new opportunities and interesting projects. 
            Feel free to reach out if you'd like to work together!
          </p>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-8">
            <p className="text-gray-400 mb-2">Email me at:</p>
            <a 
              href="mailto:memonzunair520@gmail.com"
              className="text-2xl font-semibold text-red-500 hover:text-red-400 transition-colors"
            >
              memonzunair520@gmail.com
            </a>
          </div>
          <div className="flex justify-center gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/10 rounded-full hover:bg-red-600/30 transition-all hover:scale-110"
                aria-label={social.label}
              >
                <social.icon size={28} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-red-900/30 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2026 Zunair. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(40px);
        }
        
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        @keyframes glow {
          0%, 100% {
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.4)) 
                    drop-shadow(0 0 20px rgba(239, 68, 68, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 0 30px rgba(239, 68, 68, 0.4));
          }
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;