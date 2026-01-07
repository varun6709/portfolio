 import { useState } from 'react'
import { Github, Linkedin, Mail, ExternalLink, Code, Palette, Zap, User, Briefcase, Send } from 'lucide-react'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const projects = [
    {
      title: "AI Project",
      description: "An innovative AI-powered application showcasing machine learning capabilities and intelligent automation features.",
      tech: ["JavaScript", "AI/ML", "React"],
      link: "https://ai-proj.netlify.app",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Google Clone",
      description: "A fully functional Google search engine clone with responsive design and real-time search capabilities.",
      tech: ["React", "API Integration", "CSS"],
      link: "https://googleclone-varun.netlify.app",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "LinkedIn Clone",
      description: "Professional networking platform clone featuring user profiles, connections, and social interactions.",
      tech: ["React", "Firebase", "Tailwind CSS"],
      link: "https://varun-linked.netlify.app",
      color: "from-blue-600 to-indigo-600"
    },
    {
      title: "YouTube Clone",
      description: "Video streaming platform replicating YouTube's core features with video playback and recommendations.",
      tech: ["React", "YouTube API", "Redux"],
      link: "https://youtude-varun.netlify.app",
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Instagram Clone",
      description: "Social media application inspired by Instagram with photo sharing and interactive features.",
      tech: ["React", "Firebase", "CSS3"],
      link: "https://varun-insta.netlify.app",
      color: "from-purple-500 to-pink-500"
    }
  ]

  const skills = [
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "HTML/CSS", level: 95 },
    { name: "Node.js", level: 75 },
    { name: "TypeScript", level: 70 },
    { name: "Git", level: 80 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Firebase", level: 75 }
  ]

  const scrollToSection = (section) => {
    setActiveSection(section)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className="text-white">Varun</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Kumar</span>
          </div>
          <div className="hidden md:flex gap-8">
            {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-all ${
                  activeSection === section 
                    ? 'text-purple-400 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {section}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <a href="https://github.com/varun6709" target="_blank" rel="noopener noreferrer" 
               className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/varun-kumar-0ba928340/" target="_blank" rel="noopener noreferrer"
               className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {activeSection === 'home' && (
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm">
                  Full Stack Developer
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Hi, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
                  Varun Kumar
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed">
                I craft beautiful, responsive web experiences. Specializing in React, JavaScript, 
                and modern web technologies to build innovative digital solutions.
              </p>
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                >
                  View Projects
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 border border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all"
                >
                  Contact Me
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-1 animate-pulse">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                    <User className="w-40 h-40 text-gray-400" />
                  </div>
                </div>
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      {activeSection === 'about' && (
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Me</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                  <Code className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Clean Code</h3>
                <p className="text-gray-400">Writing maintainable, scalable code following best practices and modern standards.</p>
              </div>
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <Palette className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3">UI/UX Design</h3>
                <p className="text-gray-400">Creating intuitive interfaces that provide excellent user experience and engagement.</p>
              </div>
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Performance</h3>
                <p className="text-gray-400">Optimizing applications for speed, efficiency, and seamless user experience.</p>
              </div>
            </div>
            <div className="bg-slate-900 p-10 rounded-2xl border border-slate-800">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                I'm a passionate web developer with expertise in building modern, responsive web applications. 
                My journey in development has been driven by curiosity and a desire to create impactful digital experiences.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                I specialize in front-end development with React and have successfully built multiple full-stack 
                projects including clones of popular platforms like Google, YouTube, LinkedIn, and Instagram. 
                I'm constantly learning new technologies and staying updated with industry trends.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {activeSection === 'projects' && (
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-5xl font-bold mb-4 text-center">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Projects</span>
            </h2>
            <p className="text-gray-400 text-center mb-12 text-lg">Click on any project to view it live</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, idx) => (
                <a 
                  key={idx}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-purple-500/50 transition-all hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
                >
                  <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-semibold group-hover:text-purple-400 transition-colors">
                        {project.title}
                      </h3>
                      <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 bg-slate-800 text-purple-300 text-sm rounded-full border border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {activeSection === 'skills' && (
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl font-bold mb-4 text-center">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Skills</span>
            </h2>
            <p className="text-gray-400 text-center mb-12 text-lg">Technologies and tools I work with</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <h3 className="text-2xl font-semibold mb-6 text-purple-400">Frontend</h3>
                <div className="space-y-5">
                  {skills.slice(0, 4).map((skill, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-2">
                        <span className="text-lg font-medium">{skill.name}</span>
                        <span className="text-purple-400 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                <h3 className="text-2xl font-semibold mb-6 text-blue-400">Backend & Tools</h3>
                <div className="space-y-5">
                  {skills.slice(4).map((skill, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-2">
                        <span className="text-lg font-medium">{skill.name}</span>
                        <span className="text-blue-400 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === 'contact' && (
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-4xl mx-auto w-full">
            <h2 className="text-5xl font-bold mb-4 text-center">
              Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Touch</span>
            </h2>
            <p className="text-gray-400 text-center mb-12 text-lg">
              Let's discuss your next project or just connect!
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a href="mailto:example@gmail.com" className="text-gray-400 hover:text-purple-400 transition-colors">
                        example@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Github className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">GitHub</h3>
                      <a href="https://github.com/varun6709" target="_blank" rel="noopener noreferrer" 
                         className="text-gray-400 hover:text-purple-400 transition-colors">
                        github.com/varun6709
                      </a>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                      <Linkedin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">LinkedIn</h3>
                      <a href="https://www.linkedin.com/in/varun-kumar-0ba928340/" target="_blank" rel="noopener noreferrer"
                         className="text-gray-400 hover:text-purple-400 transition-colors">
                        linkedin.com/in/varun-kumar-0ba928340
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-8 rounded-xl border border-slate-800">
                <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <textarea 
                    rows="4" 
                    placeholder="Your Message"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  ></textarea>
                  <button 
                    onClick={() => alert('Message sent! (This is a demo)')}
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">© 2026 Varun Kumar. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://github.com/varun6709" target="_blank" rel="noopener noreferrer" 
               className="text-gray-400 hover:text-purple-400 transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/varun-kumar-0ba928340/" target="_blank" rel="noopener noreferrer"
               className="text-gray-400 hover:text-purple-400 transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App