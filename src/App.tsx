import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Code,
  BarChart3,
  Database,
  Zap,
  Target,
  Users,
  X
} from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  details: string;
  skills: string[];
  period: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Industrial Basics and General Application",
    description: "Developed interactive Power BI dashboard with customer segmentation analysis",
    details: "Created a comprehensive Power BI dashboard that revolutionized customer data analysis. Implemented advanced slicers and filters for dynamic customer segmentation, revealing a 15% higher spend rate among loyal customers. This insight directly contributed to strategic marketing decisions and improved customer retention strategies.",
    skills: ["Power BI", "Data Analysis", "Customer Segmentation", "Dashboard Design"],
    period: "Jan 2023 - Jun 2023"
  }
];

const skills = [
  { name: "Power BI", level: 90, icon: BarChart3 },
  { name: "Tableau", level: 85, icon: BarChart3 },
  { name: "Microsoft Suite", level: 95, icon: Code },
  { name: "Python", level: 80, icon: Code },
  { name: "SQL", level: 85, icon: Database },
  { name: "Decision-Making", level: 90, icon: Target },
  { name: "Team Management", level: 88, icon: Users },
  { name: "Data Analysis", level: 92, icon: Zap }
];

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [currentRole, setCurrentRole] = useState(0);

  const roles = ["Financial Analyst", "Data Analyst", "Business Intelligence Specialist"];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.scroll-reveal');
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          section.classList.add('revealed');
        }
      });

      // Animate skill bars when skills section is visible
      const skillsSection = document.querySelector('#skills');
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          const skillBars = document.querySelectorAll('.skill-bar');
          skillBars.forEach((bar) => {
            bar.classList.add('animate');
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="logo-container group cursor-pointer flex items-center">
              <div className="relative">
                {/* Animated rings */}
                <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-emerald-400/30 animate-spin-slow"></div>
                <div className="absolute inset-1 w-10 h-10 rounded-full border-2 border-teal-400/40 animate-spin-reverse"></div>
                <div className="absolute inset-2 w-8 h-8 rounded-full border border-cyan-400/50 animate-pulse"></div>
                
                {/* Central logo */}
                <div className="relative w-12 h-12 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300">
                  <div className="text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                    SA
                  </div>
                  
                  {/* Glowing particles */}
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                  <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping opacity-60" style={{animationDelay: '0.5s'}}></div>
                  <div className="absolute top-0 left-1/2 w-1 h-1 bg-emerald-400 rounded-full animate-ping opacity-50" style={{animationDelay: '1s'}}></div>
                </div>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 w-12 h-12 rounded-full bg-gradient-to-r from-emerald-600/0 to-teal-600/0 group-hover:from-emerald-600/20 group-hover:to-teal-600/20 transition-all duration-500"></div>
              </div>
              
              {/* Animated text */}
              <div className="ml-4 flex flex-col">
                <div className="text-lg font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                  Suhani Agrawal
                </div>
                <div className="text-xs text-gray-400 group-hover:text-emerald-400 transition-colors duration-300">
                  Financial Analyst
                </div>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-emerald-400 transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-600/20 animate-pulse"></div>
          <div className="floating-shapes">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`floating-shape floating-shape-${i + 1}`}
                style={{
                  animationDelay: `${i * 0.5}s`,
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className={`text-center z-10 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
            SUHANI AGRAWAL
          </h1>
          <div className="text-2xl md:text-3xl mb-8 h-12">
            <span className="inline-block transform transition-all duration-500">
              {roles[currentRole]}
            </span>
          </div>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-gray-300 leading-relaxed">
            Dynamic professional leveraging data analytics and business intelligence to drive growth and innovation
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
            >
              Get In Touch
            </a>
            <a 
              href="#projects"
              className="px-8 py-4 border-2 border-purple-400 rounded-full font-semibold hover:bg-purple-400/10 transform hover:scale-105 transition-all duration-300"
            >
              View My Work
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative overflow-hidden scroll-reveal">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 via-slate-900/20 to-teal-900/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transforming data into strategic insights with passion for financial excellence and innovation
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Professional Summary Card */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-card p-10 group transform hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-cyan-400/10 to-emerald-400/10 rounded-full"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        Professional Summary
                      </h3>
                      <p className="text-gray-400 mt-1">Financial & Data Intelligence Expert</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <p className="text-gray-300 leading-relaxed text-lg">
                      Dynamic and innovative professional with a proven track record in <span className="text-emerald-400 font-semibold">financial analysis</span> and <span className="text-teal-400 font-semibold">business intelligence</span>. 
                      Passionate about transforming complex data into actionable insights that drive strategic decision-making and organizational growth.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
                        <span className="text-gray-300">Strategic Problem Solving</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"></div>
                        <span className="text-gray-300">Data-Driven Decision Making</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"></div>
                        <span className="text-gray-300">Cross-Functional Leadership</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
                        <span className="text-gray-300">Innovation & Growth Focus</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information Card */}
              <div className="glass-card p-8 group transform hover:scale-[1.02] transition-all duration-500">
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4 group-hover:rotate-6 transition-transform duration-300">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                    Get In Touch
                  </h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover/item:bg-emerald-500/30 transition-colors duration-300">
                      <MapPin className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Location</p>
                      <p className="text-gray-300 font-medium">Bulandshahr, UP</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center group-hover/item:bg-teal-500/30 transition-colors duration-300">
                      <Mail className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="text-gray-300 font-medium">asuhani104@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover/item:bg-cyan-500/30 transition-colors duration-300">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Phone</p>
                      <p className="text-gray-300 font-medium">8273424808</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="glass-card p-8 group transform hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                      Education
                    </h3>
                    <p className="text-gray-400">Academic Excellence</p>
                  </div>
                </div>
                
                <div className="space-y-8">
                  <div className="relative pl-6 border-l-2 border-emerald-400/30">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-emerald-500 rounded-full"></div>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-emerald-400/20 hover:border-emerald-400/40 transition-colors duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold text-emerald-400 text-lg">Master's in Business Administration</h4>
                        <Award className="w-5 h-5 text-emerald-400" />
                      </div>
                      <p className="text-gray-300 font-medium mb-2">Kiet Group of Institutions</p>
                      <div className="flex justify-between items-center">
                        <span className="text-emerald-400 font-bold text-xl">9.2 CGPA</span>
                        <span className="text-sm text-gray-400 bg-emerald-500/10 px-3 py-1 rounded-full">Sep 2024 - Present</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative pl-6 border-l-2 border-teal-400/30">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-teal-500 rounded-full"></div>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-teal-400/20 hover:border-teal-400/40 transition-colors duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold text-teal-400 text-lg">Bachelor's in Commerce (Hons.)</h4>
                        <Award className="w-5 h-5 text-teal-400" />
                      </div>
                      <p className="text-gray-300 font-medium mb-2">Bharati College, Delhi University</p>
                      <div className="flex justify-between items-center">
                        <span className="text-teal-400 font-bold text-xl">6.95 CGPA</span>
                        <span className="text-sm text-gray-400 bg-teal-500/10 px-3 py-1 rounded-full">2021 - 2024</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { number: "3+", label: "Years Experience", icon: Briefcase, color: "emerald" },
              { number: "15+", label: "Projects Completed", icon: Award, color: "teal" },
              { number: "90%", label: "Client Satisfaction", icon: Target, color: "cyan" },
              { number: "24/7", label: "Availability", icon: Zap, color: "emerald" }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="glass-card p-6 text-center group transform hover:scale-105 transition-all duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-6 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className={`text-3xl font-bold bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-500 bg-clip-text text-transparent mb-2`}>
                    {stat.number}
                  </div>
                  <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 relative overflow-hidden scroll-reveal">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Professional Journey
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transforming challenges into opportunities through innovation and strategic thinking
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-pink-400 rounded-full"></div>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 rounded-full opacity-30"></div>
            
            <div className="space-y-16">
              {[
                {
                  company: "Experimunt Medical Billing",
                  role: "HR & Operations Specialist",
                  period: "Jan 2025 - July 2025",
                  status: "Current",
                  color: "from-emerald-400 to-blue-400",
                  iconBg: "bg-emerald-500",
                  achievements: [
                    { 
                      title: "Talent Acquisition Excellence", 
                      description: "Revolutionized recruitment through LinkedIn, email campaigns, and advanced HRMS integration",
                      impact: "90% improvement in candidate quality"
                    },
                    { 
                      title: "Streamlined Onboarding", 
                      description: "Developed comprehensive screening and onboarding processes with ATS management",
                      impact: "50% reduction in time-to-hire"
                    },
                    { 
                      title: "Brand Innovation", 
                      description: "Created compelling HR visual content using Canva for employer branding initiatives",
                      impact: "3x increase in brand engagement"
                    }
                  ]
                },
                {
                  company: "Lernx",
                  role: "Business Development Associate",
                  period: "Aug 2023 - June 2024",
                  status: "Completed",
                  color: "from-purple-400 to-pink-400",
                  iconBg: "bg-purple-500",
                  achievements: [
                    { 
                      title: "Strategic Finance Support", 
                      description: "Provided critical support for finance and marketing strategic initiatives",
                      impact: "Enhanced financial efficiency"
                    },
                    { 
                      title: "Lead Generation Mastery", 
                      description: "Generated high-quality leads through various job portals and professional platforms",
                      impact: "200% increase in qualified leads"
                    },
                    { 
                      title: "Market Intelligence", 
                      description: "Conducted comprehensive market research and fostered client engagement strategies",
                      impact: "Improved client retention by 40%"
                    }
                  ]
                },
                {
                  company: "Zeiloch",
                  role: "Finance & Marketing Intern",
                  period: "Apr 2023 - Jul 2023",
                  status: "Foundation",
                  color: "from-blue-400 to-cyan-400",
                  iconBg: "bg-blue-500",
                  achievements: [
                    { 
                      title: "Dual Domain Expertise", 
                      description: "Gained foundational experience in both finance and marketing operations",
                      impact: "Built versatile skill foundation"
                    },
                    { 
                      title: "Platform Optimization", 
                      description: "Leveraged multiple job portals for effective lead generation strategies",
                      impact: "Established recruitment best practices"
                    },
                    { 
                      title: "Recruitment Innovation", 
                      description: "Developed hands-on expertise in recruitment tools and outreach methodologies",
                      impact: "Enhanced team recruitment capabilities"
                    }
                  ]
                }
              ].map((exp, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                    <div className={`w-16 h-16 ${exp.iconBg} rounded-full flex items-center justify-center shadow-2xl border-4 border-gray-900 group-hover:scale-110 transition-transform duration-300`}>
                      <Briefcase className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2">
                      <div className={`w-6 h-6 bg-gradient-to-r ${exp.color} rounded-full animate-ping`}></div>
                      <div className={`absolute top-0 right-0 w-6 h-6 bg-gradient-to-r ${exp.color} rounded-full`}></div>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16'}`}>
                    <div className="glass-card p-8 group hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
                      {/* Status Badge */}
                      <div className="flex items-center justify-between mb-6">
                        <div className={`px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${exp.color} text-white shadow-lg`}>
                          {exp.status}
                        </div>
                        <div className="text-right">
                          <div className={`text-sm font-medium bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                            {exp.period}
                          </div>
                        </div>
                      </div>

                      {/* Company Info */}
                      <div className="mb-6">
                        <h3 className={`text-3xl font-bold mb-2 bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                          {exp.company}
                        </h3>
                        <p className="text-gray-300 text-lg font-medium">{exp.role}</p>
                      </div>

                      {/* Achievements */}
                      <div className="space-y-6">
                        {exp.achievements.map((achievement, i) => (
                          <div key={i} className="group/achievement">
                            <div className="flex items-start space-x-4">
                              <div className={`w-3 h-3 bg-gradient-to-r ${exp.color} rounded-full mt-2 flex-shrink-0 group-hover/achievement:scale-125 transition-transform duration-300`}></div>
                              <div className="flex-1">
                                <h4 className="text-lg font-semibold text-white mb-2 group-hover/achievement:text-purple-400 transition-colors duration-300">
                                  {achievement.title}
                                </h4>
                                <p className="text-gray-300 mb-2 leading-relaxed">
                                  {achievement.description}
                                </p>
                                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${exp.color} bg-opacity-20 text-white border border-opacity-30`}>
                                  <Zap className="w-4 h-4 inline mr-1" />
                                  {achievement.impact}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Hover Effect Border */}
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none`}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 text-center">
            <div className="inline-block p-8 glass-card">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ready for the Next Challenge
              </h3>
              <p className="text-gray-300 mb-6 max-w-2xl">
                Passionate about driving innovation and creating impactful solutions that transform businesses and communities.
              </p>
              <div className="flex justify-center space-x-4">
                <div className="flex items-center space-x-2 text-purple-400">
                  <Target className="w-5 h-5" />
                  <span>Strategic Thinking</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-400">
                  <Users className="w-5 h-5" />
                  <span>Team Leadership</span>
                </div>
                <div className="flex items-center space-x-2 text-pink-400">
                  <Zap className="w-5 h-5" />
                  <span>Innovation Focus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative overflow-hidden scroll-reveal">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/10 via-slate-900/20 to-cyan-900/10"></div>
        <div className="absolute top-32 left-20 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1500"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Innovative solutions that showcase expertise in financial analysis and business intelligence
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"></div>
            </div>
          </div>

          <div className="space-y-12">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="group cursor-pointer"
                onClick={() => setActiveProject(project)}
              >
                <div className="glass-card p-10 transform hover:scale-[1.01] transition-all duration-500 relative overflow-hidden">
                  {/* Background Elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-full -translate-y-20 translate-x-20 group-hover:scale-110 transition-transform duration-700"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full translate-y-16 -translate-x-16 group-hover:scale-110 transition-transform duration-700"></div>
                  
                  <div className="relative z-10">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
                      <div className="flex-1 lg:mr-8">
                        <div className="flex items-center mb-6">
                          <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-6 group-hover:rotate-6 transition-transform duration-300">
                            <Code className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-cyan-400 group-hover:to-emerald-400 transition-all duration-300">
                              {project.title}
                            </h3>
                            <div className="flex items-center space-x-4">
                              <span className="text-sm text-gray-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-400/20">
                                {project.period}
                              </span>
                              <span className="text-sm text-emerald-400 font-medium">Featured Project</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <p className="text-gray-300 text-lg leading-relaxed">
                            {project.description}
                          </p>
                          
                          <div className="p-6 bg-slate-800/50 rounded-xl border border-teal-400/20 group-hover:border-teal-400/40 transition-colors duration-300">
                            <h4 className="text-lg font-semibold text-teal-400 mb-3 flex items-center">
                              <Target className="w-5 h-5 mr-2" />
                              Project Highlights
                            </h4>
                            <p className="text-gray-300 leading-relaxed">
                              {project.details}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {project.skills.map((skill, skillIndex) => (
                              <span 
                                key={skillIndex}
                                className="px-4 py-2 bg-gradient-to-r from-teal-600/20 to-cyan-600/20 border border-teal-400/30 rounded-full text-sm font-medium text-teal-400 hover:border-teal-400/50 hover:bg-gradient-to-r hover:from-teal-600/30 hover:to-cyan-600/30 transition-all duration-300"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:flex-shrink-0 mt-8 lg:mt-0">
                        <div className="flex flex-col space-y-4">
                          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                            <ExternalLink className="w-8 h-8 text-white" />
                          </div>
                          
                          <div className="text-center">
                            <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                              100%
                            </div>
                            <p className="text-sm text-gray-400">Success Rate</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Project Metrics */}
                    <div className="grid md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-gray-700/50">
                      <div className="text-center group/metric">
                        <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover/metric:bg-emerald-500/30 transition-colors duration-300">
                          <BarChart3 className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div className="text-xl font-bold text-emerald-400">15%</div>
                        <p className="text-sm text-gray-400">Performance Increase</p>
                      </div>
                      
                      <div className="text-center group/metric">
                        <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover/metric:bg-teal-500/30 transition-colors duration-300">
                          <Database className="w-6 h-6 text-teal-400" />
                        </div>
                        <div className="text-xl font-bold text-teal-400">10K+</div>
                        <p className="text-sm text-gray-400">Data Points Analyzed</p>
                      </div>
                      
                      <div className="text-center group/metric">
                        <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover/metric:bg-cyan-500/30 transition-colors duration-300">
                          <Users className="w-6 h-6 text-cyan-400" />
                        </div>
                        <div className="text-xl font-bold text-cyan-400">5+</div>
                        <p className="text-sm text-gray-400">Stakeholders Engaged</p>
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-400/0 via-cyan-400/0 to-emerald-400/0 group-hover:from-teal-400/10 group-hover:via-cyan-400/10 group-hover:to-emerald-400/10 transition-all duration-500 pointer-events-none"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-20 text-center">
            <div className="inline-block p-10 glass-card max-w-4xl">
              <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Ready to Collaborate?
              </h3>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Let's work together to transform your data challenges into strategic opportunities. 
                I bring expertise in financial analysis, business intelligence, and innovative problem-solving to every project.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="flex items-center justify-center space-x-3 text-emerald-400">
                  <BarChart3 className="w-6 h-6" />
                  <span className="font-medium">Data Analysis</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-teal-400">
                  <Target className="w-6 h-6" />
                  <span className="font-medium">Strategic Insights</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-cyan-400">
                  <Zap className="w-6 h-6" />
                  <span className="font-medium">Innovation Focus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative overflow-hidden scroll-reveal">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 via-slate-900/20 to-emerald-900/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse delay-1200"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive technical and analytical capabilities driving business success
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              const colors = [
                { bg: "from-emerald-500 to-teal-500", text: "emerald", border: "emerald" },
                { bg: "from-teal-500 to-cyan-500", text: "teal", border: "teal" },
                { bg: "from-cyan-500 to-emerald-500", text: "cyan", border: "cyan" },
                { bg: "from-emerald-500 to-cyan-500", text: "emerald", border: "emerald" },
                { bg: "from-teal-500 to-emerald-500", text: "teal", border: "teal" },
                { bg: "from-cyan-500 to-teal-500", text: "cyan", border: "cyan" },
                { bg: "from-emerald-500 to-teal-500", text: "emerald", border: "emerald" },
                { bg: "from-teal-500 to-cyan-500", text: "teal", border: "teal" }
              ];
              const colorScheme = colors[index % colors.length];
              
              return (
                <div 
                  key={index}
                  className="glass-card p-8 group transform hover:scale-105 transition-all duration-500 relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Background Pattern */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${colorScheme.bg} opacity-10 rounded-full -translate-y-10 translate-x-10 group-hover:scale-110 transition-transform duration-500`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center mb-6">
                      <div className={`w-14 h-14 bg-gradient-to-br ${colorScheme.bg} rounded-xl flex items-center justify-center mr-4 group-hover:rotate-6 transition-transform duration-300`}>
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                        <p className={`text-sm text-${colorScheme.text}-400`}>Professional Level</p>
                      </div>
                    </div>
                    
                    <div className="relative mb-4">
                      <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${colorScheme.bg} rounded-full skill-bar transition-all duration-2000 ease-out relative`}
                          style={{ '--target-width': `${skill.level}%` } as React.CSSProperties}
                        >
                          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
                        </div>
                      </div>
                      <span className={`absolute right-0 top-5 text-sm text-${colorScheme.text}-400 font-bold`}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Skill Level Indicator */}
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Proficiency</span>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <div 
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < Math.floor(skill.level / 20) 
                                ? `bg-${colorScheme.text}-400` 
                                : 'bg-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${colorScheme.bg} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
                </div>
              );
            })}
          </div>

          {/* Skills Summary */}
          <div className="mt-20 grid md:grid-cols-2 gap-8">
            <div className="glass-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4">
                Technical Excellence
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Mastery in data analysis tools and financial modeling with proven results across multiple platforms and technologies.
              </p>
            </div>
            
            <div className="glass-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                Strategic Impact
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Combining analytical expertise with business acumen to deliver solutions that drive organizational growth and efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative overflow-hidden scroll-reveal">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 via-slate-900/20 to-cyan-900/10"></div>
        <div className="absolute top-20 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Ready to collaborate on your next financial analysis or business intelligence project
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="glass-card p-10 group transform hover:scale-[1.02] transition-all duration-500">
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mr-6 group-hover:rotate-6 transition-transform duration-300">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                      Get In Touch
                    </h3>
                    <p className="text-gray-400">Direct Communication</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center group/item p-4 rounded-xl bg-slate-800/50 border border-emerald-400/20 hover:border-emerald-400/40 transition-colors duration-300">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mr-4 group-hover/item:bg-emerald-500/30 transition-colors duration-300">
                      <Mail className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Email Address</p>
                      <p className="text-gray-300 font-medium">asuhani104@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center group/item p-4 rounded-xl bg-slate-800/50 border border-teal-400/20 hover:border-teal-400/40 transition-colors duration-300">
                    <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center mr-4 group-hover/item:bg-teal-500/30 transition-colors duration-300">
                      <Phone className="w-6 h-6 text-teal-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Phone Number</p>
                      <p className="text-gray-300 font-medium">+91 8273424808</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center group/item p-4 rounded-xl bg-slate-800/50 border border-cyan-400/20 hover:border-cyan-400/40 transition-colors duration-300">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mr-4 group-hover/item:bg-cyan-500/30 transition-colors duration-300">
                      <MapPin className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Location</p>
                      <p className="text-gray-300 font-medium">Bulandshahr, Uttar Pradesh, India</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-6">
                <a 
                  href="#"
                  className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a 
                  href="#"
                  className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-gray-500/25"
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="glass-card p-8">
              <form className="space-y-6">
                <div className="floating-input">
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-transparent border-b-2 border-gray-600 py-3 focus:border-purple-400 outline-none transition-colors duration-300 peer"
                    placeholder=" "
                  />
                  <label 
                    htmlFor="name"
                    className="absolute left-0 top-3 text-gray-400 transition-all duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-purple-400 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-75"
                  >
                    Your Name
                  </label>
                </div>
                <div className="floating-input">
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-transparent border-b-2 border-gray-600 py-3 focus:border-purple-400 outline-none transition-colors duration-300 peer"
                    placeholder=" "
                  />
                  <label 
                    htmlFor="email"
                    className="absolute left-0 top-3 text-gray-400 transition-all duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-purple-400 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-75"
                  >
                    Email Address
                  </label>
                </div>
                <div className="floating-input">
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-transparent border-b-2 border-gray-600 py-3 focus:border-purple-400 outline-none transition-colors duration-300 peer resize-none"
                    placeholder=" "
                  ></textarea>
                  <label 
                    htmlFor="message"
                    className="absolute left-0 top-3 text-gray-400 transition-all duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-purple-400 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-75"
                  >
                    Your Message
                  </label>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {activeProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="glass-card max-w-2xl w-full p-8 transform animate-modal-in">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-3xl font-bold text-purple-400">{activeProject.title}</h3>
              <button 
                onClick={() => setActiveProject(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-700/50 transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">{activeProject.details}</p>
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-3 text-pink-400">Technologies Used:</h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-400/50 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-400">Project Duration: {activeProject.period}</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2025 Suhani Agrawal. Crafted with passion and precision.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;