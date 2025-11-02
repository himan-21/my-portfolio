import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Menu, X, Calendar, Award, Code, Heart, HeartIcon, Instagram } from 'lucide-react';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const projects = [
    {
      title: "SG-RECON - Enterprise Reconciliation Platform",
      description: "Built a reconciliation platform for FOBO, Cash & Securities using Java Spring Boot microservices and React.js with PostgreSQL. Developed configuration migration module enabling seamless transfer across environments, reducing production failures significantly.",
      tech: ["Spring Boot", "React.js", "PostgreSQL", "Docker", "Kubernetes"],
      achievements: "Team won Best Team Award"
    },
    {
      title: "Tableau Reporting Automation",
      description: "Automated manual Tableau reporting process by integrating Tableau Server APIs with Spring Boot application. Transformed a previously manual process into an automated workflow.",
      tech: ["Spring Boot", "Tableau APIs", "Automation"],
      achievements: "7 days of effort saved monthly"
    },
    {
      title: "Electronic Health Record (EHR) System",
      description: "Spearheaded EHR system development using Java in a 10-member agile team at Edvak Inc. Collaborated with ML engineers to integrate AI chatbot and voice-controlled navigation functionality.",
      tech: ["React.js", "Nest.js", "Java", "ML Integration"],
      achievements: "40% faster patient data access, 80% voice navigation"
    },
    {
      title: "Finmo Payment Solutions",
      description: "Contributed to secure fintech payment solutions and built the official API documentation portal. Developed and tested API interfaces for seamless merchant onboarding.",
      tech: ["React.js", "API Development", "Documentation"],
      link: "https://docs.finmo.net"
    }
  ];

  const experiences = [
    {
      company: "Société Générale Global Solution Centre",
      role: "Software Engineer",
      period: "July 2023 - Present",
      location: "Bengaluru, Karnataka, India",
      description: "Building enterprise-grade reconciliation platforms for FOBO, Cash & Securities using Spring Boot microservices and React.js with PostgreSQL. Developed configuration migration modules and RESTful APIs making third-party recon migrations 55% faster. Led critical infrastructure projects including JFrog migration (achieving 100% security from dependency threats), JDK migration from Oracle to OpenJDK (100% license cost savings), and re-engineered file transfer flows reducing service costs by 90%. Hands-on experience deploying microservices with Docker/Kubernetes and implementing CI/CD pipelines using Jenkins/GitHub Actions.",
      highlights: ["Best Team Award Winner", "Annual SPOT Award for Excellence"]
    },
    {
      company: "Edvak Inc",
      role: "Software Development Engineer Intern",
      period: "May 2022 - July 2022",
      location: "Hyderabad, Telangana, India",
      description: "Spearheaded Electronic Health Record (EHR) portal development using React.js and Nest.js for US clients. Collaborated with ML engineers to integrate AI chatbot functionality and voice-controlled application features. Boosted patient data access speed by 40% through backend optimization.",
      highlights: ["40% performance improvement", "80% voice navigation coverage"]
    },
    {
      company: "Finmo",
      role: "Software Development Engineer",
      period: "October 2021 - February 2022",
      location: "Bengaluru, Karnataka, India",
      description: "Built secure fintech payment solutions using React.js. Worked on the official API documentation portal and developed API interfaces for seamless merchant onboarding.",
      highlights: ["API Documentation Portal"]
    },
  ];

  const skills = {
    "Programming Languages": ["Java", "JavaScript", "C++", "Python"],
    "Frameworks & Libraries": ["Spring Boot", "React.js", "Node.js", "Nest.js"],
    "DevOps & Tools": ["Docker", "Kubernetes", "Jenkins", "Git", "JFrog", "Nexus", "PostgreSQL"],
    "Visualization": ["Tableau", "Microsoft Power BI"],
    "Core CS": ["System Design", "DSA", "REST APIs", "Microservices", "OOP", "Multithreading"]
  };

  const gallery = [
    { id: 1, caption: "chilling", path: "/assets/img1.png" },
    { id: 2, caption: "chilling", path: "/assets/img2.png" },
    { id: 3, caption: "chilling", path: "/assets/img3.png" },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Himanshu Pal</h1>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8">
              {['about', 'projects', 'experience', 'skills', 'gallery', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === section ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              {['about', 'projects', 'experience', 'skills', 'gallery', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="capitalize text-left text-slate-600 hover:text-blue-600 font-medium"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero/About Section */}
      <section id="about" className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0 flex items-center justify-center text-white text-4xl sm:text-5xl md:text-6xl font-bold shadow-xl">
              <img src="/assets/HimanshuPal.jpg" alt="Himanshu Pal" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 mb-3 sm:mb-4">Hi, I'm Himanshu Pal</h2>
              <p className="text-base sm:text-lg md:text-xl text-blue-600 font-medium mb-4 sm:mb-6">
                Software Engineer @ Société Générale | Ex-Finmo, Edvak | IITR'23
              </p>
              <p className="text-sm sm:text-base text-slate-600 mb-3 sm:mb-4">
                Full Stack Developer with over 2 years of experience specializing in building and deploying 
                scalable web applications using Java Spring Boot and React.js. I focus on driving performance 
                optimization and cost efficiency, demonstrated by re-engineering file transfer flows to achieve 
                a 90% reduction in service cost, and boosting patient data access speed by 40% through backend 
                optimization.
              </p>
              <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-6">
                Proficient in modern DevOps practices, including deploying microservices via Docker and Kubernetes, 
                and setting up seamless CI/CD pipelines using Jenkins/GitHub Actions. My experience includes critical 
                security and architecture updates, such as leading the JFrog Migration to ensure applications are 
                100% secure from dependency threats.
              </p>
              <div className="flex gap-3 sm:gap-4 mb-4 sm:mb-6 justify-center md:justify-start">
                <a href="https://www.linkedin.com/in/himanshupal23" target="_blank" rel="noopener noreferrer" className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Linkedin size={20} className="sm:w-6 sm:h-6" />
                </a>
                <a href="mailto:hpal895@gmail.com" className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                  <Mail size={20} className="sm:w-6 sm:h-6" />
                </a>
                <a href='https://www.instagram.com/himan_shu__p/' target="_blank" rel="noopener noreferrer" className="p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors">
                    <Instagram size={20} className="sm:w-6 sm:h-6" />
                </a>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center md:justify-start">
                <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-50 border border-amber-200 rounded-lg">
                  <Award size={16} className="text-amber-600 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-medium text-amber-700">SPOT Award @ Socgen</span>
                </div>
                {/* <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-green-50 border border-green-200 rounded-lg">
                  <Award size={16} className="text-green-600 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-medium text-green-700">Best Team Award</span>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8 sm:mb-12">Featured Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3">{project.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 mb-3 sm:mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 sm:px-3 py-0.5 sm:py-1 bg-blue-50 text-blue-600 text-xs sm:text-sm rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.achievements && (
                  <div className="flex items-start gap-2 p-2 sm:p-3 bg-green-50 rounded-lg">
                    <Award size={14} className="text-green-600 mt-0.5 flex-shrink-0 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm text-green-700 font-medium">{project.achievements}</span>
                  </div>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 mt-2 sm:mt-3">
                    <ExternalLink size={16} className="sm:w-5 sm:h-5" />
                    <span className="text-xs sm:text-sm">View Documentation</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8 sm:mb-12">Experience</h2>
          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="border-l-4 border-blue-600 pl-4 sm:pl-6 pb-6 sm:pb-8">
                <div className="flex flex-col gap-2 mb-2 sm:mb-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{exp.role}</h3>
                    <p className="text-base sm:text-lg text-blue-600 font-medium">{exp.company}</p>
                    <p className="text-xs sm:text-sm text-slate-500">{exp.location}</p>
                  </div>
                  <span className="flex items-center gap-2 text-slate-500 text-xs sm:text-sm">
                    <Calendar size={14} className="sm:w-4 sm:h-4" />
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 mb-2 sm:mb-3">{exp.description}</p>
                {exp.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {exp.highlights.map((highlight, i) => (
                      <span key={i} className="px-2 sm:px-3 py-0.5 sm:py-1 bg-purple-50 text-purple-700 text-xs sm:text-sm rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="mt-8 sm:mt-12 pt-8 sm:pt-12 border-t border-slate-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6 sm:mb-8">Education</h3>
            <div className="border-l-4 border-green-600 pl-4 sm:pl-6">
              <h4 className="text-lg sm:text-xl font-bold text-slate-800">Bachelor of Technology - Civil Engineering</h4>
              <p className="text-base sm:text-lg text-green-600 font-medium">Indian Institute of Technology, Roorkee</p>
              <p className="text-sm sm:text-base text-slate-600">CGPA: 8.05/10 • July 2019 - May 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8 sm:mb-12">Technical Skills</h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="border border-slate-200 rounded-xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-3 sm:mb-4 flex items-center gap-2">
                  <Code size={18} className="text-blue-600 sm:w-5 sm:h-5" />
                  {category}
                </h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {items.map((skill, idx) => (
                    <span key={idx} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-100 text-slate-700 rounded-lg text-xs sm:text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8 sm:mb-12">Gallery</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {gallery.map((item) => (
              <div key={item.id} className="relative aspect-square bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg overflow-hidden shadow-md">
                <img src={item.path} alt={item.caption} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-slate-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Get In Touch</h2>
          <p className="text-slate-300 text-base sm:text-lg mb-6 sm:mb-8 px-2">
            I'm always open to discussing new projects, opportunities in software engineering, or collaborations 
            in system design and full-stack development.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-4 sm:px-0">
            <a
              href="mailto:hpal895@gmail.com"
              className="px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base"
            >
              Send Email
            </a>
            <a
              href="https://www.linkedin.com/in/himanshupal23"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-2.5 sm:py-3 border border-white text-white rounded-lg hover:bg-white hover:text-slate-800 transition-colors font-medium text-sm sm:text-base"
            >
              Connect on LinkedIn
            </a>
          </div>
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-700">
            <p className="text-slate-400 text-xs sm:text-sm">© 2025 Himanshu Pal. Built with <HeartIcon className="inline-block w-4 h-4 text-red-500" /></p>
          </div>
        </div>
      </section>
    </div>
  );
}