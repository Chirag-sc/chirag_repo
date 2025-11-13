import React, { useState } from 'react'
import './App.css'
import Aurora from './ui/Aurora'
import SplashCursor from './ui/SplashCursor'
import GooeyNav from './ui/GooeyNav'
import StarBorder from './ui/StarBorder'
import SpotlightCard from './ui/SpotlightCard'
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

function App() {
  const [, setActiveSection] = useState('home')

  const items = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href) => {
    const sectionId = href.replace('#', '');
    setActiveSection(sectionId);
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <>
    <Aurora
        colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
        blend={0.5}
        amplitude={1.0}
        speed={0.5} 
      />
      
      <SplashCursor SPLAT_RADIUS={0.006} />
      
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="container mx-auto px-6 py-4">
          <GooeyNav
            items={items}
            animationTime={600}
            pCount={15}
            minDistance={20}
            maxDistance={42}
            maxRotate={75}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            timeVariance={300}
            onClick={handleNavClick}
          />
        </div>
      </header>
      
      <main className="content-container relative z-10 w-full overflow-visible">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white tracking-tight leading-none animate-fade-in">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                Chirag S
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl mb-6 text-white/80 animate-slide-up">Full Stack MERN Developer</h2>
            <div className="hero-buttons animate-fade-in-delay">
              <StarBorder as="a" href="#contact" color="rgba(96, 165, 250, 0.7)">
                Contact Me
              </StarBorder>
              <StarBorder as="a" href="#projects" color="rgba(192, 132, 252, 0.7)" className="bg-transparent">
                View Projects
              </StarBorder>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 min-h-screen flex items-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-white">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <StarBorder as="div" className="p-0" color="rgba(139, 92, 246, 0.7)" speed="7s">
                <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.3)" className="p-8 rounded-2xl animate-fade-in">
                  <p className="text-lg text-white/80 leading-relaxed">
                    I'm a passionate full-stack developer specializing in the MERN stack with a strong 
                    focus on creating seamless, responsive web applications. With a deep understanding of 
                    both frontend and backend technologies, I build scalable solutions that deliver 
                    exceptional user experiences.
                  </p>
                  <p className="text-lg text-white/80 leading-relaxed mt-4">
                    I'm constantly exploring 
                    new technologies and methodologies to enhance my skill set and deliver cutting-edge solutions.
                  </p>
                </SpotlightCard>
              </StarBorder>
              <StarBorder as="div" className="p-0" color="rgba(236, 72, 153, 0.7)" speed="6s">
                <SpotlightCard spotlightColor="rgba(236, 72, 153, 0.3)" className="p-8 rounded-2xl animate-fade-in-delay">
                  <h3 className="text-2xl font-bold mb-4 text-white">Quick Facts</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center text-white/80"><span className="w-8 h-8 flex items-center justify-center bg-blue-500/20 rounded-full mr-3">🌐</span> 2+ years of web development experience</li>
                    {/* <li className="flex items-center text-white/80"><span className="w-8 h-8 flex items-center justify-center bg-purple-500/20 rounded-full mr-3">💼</span> Worked with startups and established companies</li> */}
                    <li className="flex items-center text-white/80"><span className="w-8 h-8 flex items-center justify-center bg-pink-500/20 rounded-full mr-3">🚀</span> Passionate about modern web technologies</li>
                    <li className="flex items-center text-white/80"><span className="w-8 h-8 flex items-center justify-center bg-green-500/20 rounded-full mr-3">🎓</span> Continuous learner and problem solver</li>
                    <li className="flex items-center text-white/80"><span className="w-8 h-8 flex items-center justify-center bg-yellow-500/20 rounded-full mr-3">🌱</span> Interested in sustainable tech solutions</li>
                  </ul>
                </SpotlightCard>
              </StarBorder>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 bg-gradient-to-b from-transparent to-black/30">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-white">Skills & Technologies</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StarBorder as="div" className="p-0" color="rgba(124, 58, 237, 0.7)" speed="7s">
                <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.3)" className="skill-card">
                  <h3 className="text-xl font-bold mb-4 text-white">Frontend</h3>
                  <ul className="space-y-2">
                    <li>React.js</li>
                    
                    <li>JavaScript (ES6+)</li>
                    <li>HTML5 & CSS3</li>
                    <li>Tailwind CSS</li>
                    
                    
                  </ul>
                </SpotlightCard>
              </StarBorder>
              <StarBorder as="div" className="p-0" color="rgba(59, 130, 246, 0.7)" speed="8s">
                <SpotlightCard spotlightColor="rgba(59, 130, 246, 0.3)" className="skill-card">
                  <h3 className="text-xl font-bold mb-4 text-white">Backend</h3>
                  <ul className="space-y-2">
                    <li>Node.js</li>
                    <li>Express.js</li>
                   
                    
                    <li>Authentication/Authorization</li>
                  
                    <li>WebSockets</li>
                  </ul>
                </SpotlightCard>
              </StarBorder>
              <StarBorder as="div" className="p-0" color="rgba(16, 185, 129, 0.7)" speed="6s">
                <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.3)" className="skill-card">
                  <h3 className="text-xl font-bold mb-4 text-white">Database</h3>
                  <ul className="space-y-2">
                    <li>MongoDB</li>
                    <li>Mongoose ODM</li>
                
                    <li>Database Design</li>
                    <li>Data Modeling</li>
                   
                  </ul>
                </SpotlightCard>
              </StarBorder>
              <StarBorder as="div" className="p-0" color="rgba(245, 158, 11, 0.7)" speed="9s">
                <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.3)" className="skill-card">
                  <h3 className="text-xl font-bold mb-4 text-white">DevOps & Tools</h3>
                  <ul className="space-y-2">
                    <li>Git & GitHub</li>
                    <li>Docker</li>
                    <li>CI/CD Pipelines</li>
                   
                    
                    <li>Vercel</li>
                    
                  </ul>
                </SpotlightCard>
              </StarBorder>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-white">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Project Card 1 */}
              <StarBorder as="div" className="p-0" color="rgba(96, 165, 250, 0.7)" speed="6s">
                <SpotlightCard spotlightColor="rgba(96, 165, 250, 0.3)" className="project-card p-0 flex flex-col min-h-[865px] justify-between">
                  <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 rounded-t-2xl flex items-center justify-center">
                    <span className="text-4xl">🪪</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <h3 className="text-xl font-bold mb-2 text-white">Gate Management System</h3>
                    <ul className="text-white/70 mb-4">
                    <li>Developed a smart Gate Management System to streamline visitor entry processes using advanced authentication methods. The system efficiently records and manages entries, ensuring enhanced security and real-time tracking. Key features:</li>
                    <li> </li>
                    <li>Visitor Registration & Approval: Automates visitor entry with an approval workflow.</li>
                    <li>Visitor Badge Generation: Issues unique visitor badges for easy identification and enhanced security.</li>
                    <li>Access Control & Logging: Tracks entries/exits with timestamps for security auditing. Built using the MERN stack, ensuring a responsive and scalable solution </li>
                    </ul>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="tech-tag">React</span>
                      <span className="tech-tag">Node.js</span>
                      <span className="tech-tag">Express</span>
                      <span className="tech-tag">MongoDB</span>
                      <span className="tech-tag">JWT</span>
                    </div>
                    <div className="flex justify-between mt-auto">
                      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">View Demo</a>
                      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">GitHub</a>
                    </div>
                  </div>
                </SpotlightCard>
              </StarBorder>
              
              {/* Project Card 2 */}
              <StarBorder as="div" className="p-0" color="rgba(16, 185, 129, 0.7)" speed="7s">
                <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.3)" className="project-card p-0 flex flex-col min-h-[500px] justify-between">
                  <div className="h-48 bg-gradient-to-br from-green-600 to-teal-600 rounded-t-2xl flex items-center justify-center">
                    <span className="text-4xl">👨‍🎓</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <h3 className="text-xl font-bold mb-2 text-white">Acad Sync-Academic Management System</h3>
                    <ul className="text-white/70 mb-4">
                    <li>Built a comprehensive role-based school management system using the MERN stack to streamline student, parent, and teacher interactions.Key features include:</li>
                    <li>Role-Based Dashboards: Distinct views for Students, Parents, and Teachers with secure JWT-based access.</li>
                    <li>Parent Dashboard: Displays real-time student performance, attendance, and announcements.</li>
                    <li>Student & Course Management: Supports student profiles, attendance tracking, and course assignments.</li>
                    <li>Announcement System: Teachers can post announcements; visible to relevant users.</li>
                    <li>File Uploads: Enables uploading of study materials and documents.</li>
                    <li>Clean Architecture: Modular backend with controllers, middleware, and services; scalable and maintainable frontend built with React and Vite.</li>
</ul>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="tech-tag">React</span>
                      <span className="tech-tag">Node.js</span>
                      <span className="tech-tag">Express</span>
                      <span className="tech-tag">MongoDB</span>
                      <span className="tech-tag">JWT</span>
                    </div>  
                    <div className="flex justify-between mt-auto">
                      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">View Demo</a>
                      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">GitHub</a>
                    </div>
                  </div>
                </SpotlightCard>
              </StarBorder>
              
              {/* Project Card 3 */}
              <StarBorder as="div" className="p-0" color="rgba(249, 115, 22, 0.7)" speed="8s">
                <SpotlightCard spotlightColor="rgba(249, 115, 22, 0.3)" className="project-card p-0 flex flex-col min-h-[865px] justify-between">
                  <div className="h-48 bg-gradient-to-br from-orange-600 to-red-600 rounded-t-2xl flex items-center justify-center">
                    <span className="text-4xl">📝</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <h3 className="text-xl font-bold mb-2 text-white">Text Utils</h3>
                    <ul className="text-white/70 mb-4">
                    <li>Developed a versatile Text Utils web application to perform various text-processing operations efficiently. The tool enhances productivity by providing quick and easy text transformations. Key features include:</li>
                    <li>Text Formatting: Convert text to uppercase, lowercase, or capitalize sentences.</li>
                    <li>Word & Character Count: Instantly analyze text length for readability and SEO optimization.</li>
                    <li>Whitespace & Extra Space Removal: Clean up unnecessary spaces for better text presentation.</li>
                    <li>Dark Mode Support: Enhances user experience with a customizable theme.</li>
                    <li>Real-Time Preview: Instantly see text modifications as you type.</li>
                    <li>Built using React.js, ensuring a smooth, interactive, and responsive user experience.</li>
</ul>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="tech-tag">React</span>
                      <span className="tech-tag">HTML</span>
                      <span className="tech-tag">CSS</span>
                      <span className="tech-tag">JavaScript</span>  
       
                    </div>
                    <div className="flex justify-between mt-auto">
                      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">View Demo</a>
                      <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">GitHub</a>
                    </div>
                  </div>
                </SpotlightCard>
              </StarBorder>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 bg-gradient-to-b from-black/30 to-transparent">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-white">Education & Certifications</h2>
            <div className="max-w-3xl mx-auto">
              <div className="timeline">
                {/* Education Item 1 */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <StarBorder as="div" className="p-0" color="rgba(124, 58, 237, 0.7)" speed="6s">
                    <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.3)" className="timeline-content">
                      <h3 className="text-xl font-bold text-white">Bachelor of Engineering in Artificial Intelligence and Data Science</h3>
                      <p className="text-white/60">Srinivas University of Technology, 2022-2026</p>
                      <p className="mt-2 text-white/80">Focused on software engineering and web development, with minor in data structures.</p>
                    </SpotlightCard>
                  </StarBorder>
                </div>
                
                {/* Education Item 2 */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <StarBorder as="div" className="p-0" color="rgba(236, 72, 153, 0.7)" speed="7s">
                    <SpotlightCard spotlightColor="rgba(236, 72, 153, 0.3)" className="timeline-content">
                      <h3 className="text-xl font-bold text-white">PCMC (Pre-University College)</h3>
                      <p className="text-white/60">ST Aloysius PU College, 2020-2022</p>
                      <p className="mt-2 text-white/80"></p>
                    </SpotlightCard>
                  </StarBorder>
                </div>
                
                {/* Certification Item 1 */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <StarBorder as="div" className="p-0" color="rgba(245, 158, 11, 0.7)" speed="8s">
                    <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.3)" className="timeline-content">
                      <h3 className="text-xl font-bold text-white">HTML 5 Application Development</h3>
                      <p className="text-white/60">ETHNOTECH, 2023</p>
                      <p className="mt-2 text-white/80"> Learned HTML 5, CSS 3 and JavaScript.</p>
                    </SpotlightCard>
                  </StarBorder>
                </div>
                
                {/* Certification Item 2 */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <StarBorder as="div" className="p-0" color="rgba(16, 185, 129, 0.7)" speed="9s">
                    <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.3)" className="timeline-content">
                      <h3 className="text-xl font-bold text-white">Database Management System </h3>
                      <p className="text-white/60">ETHNOTECH, 2023</p>
                      <p className="mt-2 text-white/80">Expertise in building applications using MongoDB's document data model and query language.</p>
                    </SpotlightCard>
                  </StarBorder>
                </div>
                {/* Certification Item 3 */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <StarBorder as="div" className="p-0" color="rgba(245, 158, 11, 0.7)" speed="10s">
                    <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.3)" className="timeline-content">
                      <h3 className="text-xl font-bold text-white">Artificial Intelligence</h3>
                      <p className="text-white/60">ETHNOTECH, 2024</p>
                      <p className="mt-2 text-white/80"> Learned about AI and its applications in the real world.</p>
                    </SpotlightCard>
                  </StarBorder>
                </div>

                {/* Certification Item 4 */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <StarBorder as="div" className="p-0" color="rgba(245, 158, 11, 0.7)" speed="10s">
                    <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.3)" className="timeline-content">
                      <h3 className="text-xl font-bold text-white">Data Analytics</h3>
                      <p className="text-white/60">ETHNOTECH, 2024</p>
                      <p className="mt-2 text-white/80">Learned about data analytics and its applications in the real world.</p>
                    </SpotlightCard>
                  </StarBorder>
                </div>
                
              </div>
            </div>
          </div>
        </section>

      
        <section id="contact" className="py-20 min-h-screen flex items-center justify-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-white">Get In Touch</h2>
            <div className="flex justify-center">
              <div className="w-full max-w-2xl md:max-w-3xl lg:max-w-4xl">
            
              <StarBorder as="div" className="p-0" color="rgba(124, 58, 237, 0.7)" speed="7s">
                <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.3)" className="p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3> 
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <span className="w-10 h-10 flex items-center justify-center bg-blue-500/20 rounded-full mr-4 mt-1">📧</span>
                      <div>
                        <h4 className="flex items-start text-white font-medium">Email</h4>
                        <p className="text-white/70">chiragsubhash269@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="w-10 h-10 flex items-center justify-center bg-purple-500/20 rounded-full mr-4 mt-1">📱</span>
                      <div>
                        <h4 className="flex items-start text-white font-medium">Phone</h4>
                        <p className="text-white/70">7259312034</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="w-10 h-10 flex items-center justify-center bg-green-500/20 rounded-full mr-4 mt-1">📍</span>
                      <div>
                        <h4 className="flex items-start text-white font-medium">Location</h4>
                        <p className="text-white/70">Mangalore,,India</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4 text-white">Follow Me</h3>
                    <div className="flex space-x-4">
                      <a href="https://github.com/Chirag-sc" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                        <span><GitHubIcon/></span>
                      </a>
                      <a href="https://www.linkedin.com/in/chirag-s-150168356/" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                        <span><LinkedInIcon/></span>
                      </a>
                      <a href="https://www.instagram.com/_chi.rag._/" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                        <span><InstagramIcon/></span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </StarBorder>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-6 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} Chirag S. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default App
