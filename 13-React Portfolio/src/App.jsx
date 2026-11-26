import React, { useState } from 'react';
import {
  Code2,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  Award,
  BookOpen,
  Layers,
  Terminal,
  Send,
  CheckCircle2,
  Menu,
  X,
  Sparkles,
  Database,
  Globe
} from 'lucide-react';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const profile = {
    name: 'Manisha',
    role: 'Full-Stack Web Developer & MCA Student',
    location: 'Mathura, Uttar Pradesh, India',
    university: 'GLA University, Mathura',
    degree: 'Master of Computer Applications (MCA)',
    batch: '2025 – 2027',
    email: 'manisha.mca27@gla.ac.in',
    phone: '+91 98765 43210',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    about:
      'Passionate postgraduate computer applications student at GLA University, Mathura. I specialize in building clean, user-centric web applications, solving algorithmic challenges, and turning academic ideas into functional software solutions.'
  };

  const skills = [
    {
      category: 'Frontend Development',
      icon: <Globe className="w-5 h-5 text-indigo-600" />,
      items: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Bootstrap']
    },
    {
      category: 'Backend & Databases',
      icon: <Database className="w-5 h-5 text-emerald-600" />,
      items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs']
    },
    {
      category: 'Programming & Core CS',
      icon: <Terminal className="w-5 h-5 text-amber-600" />,
      items: ['Java', 'Python', 'C / C++', 'Data Structures & Algorithms', 'DBMS & OS']
    },
    {
      category: 'Tools & Platforms',
      icon: <Layers className="w-5 h-5 text-rose-600" />,
      items: ['Git & GitHub', 'VS Code', 'Postman', 'Figma', 'Vercel']
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'BrajYatra – Mathura Tourism Guide',
      category: 'Frontend',
      tech: ['React', 'Tailwind CSS', 'OpenStreetMap API'],
      description:
        'An interactive city & heritage guide for visitors exploring Mathura and Vrindavan, featuring temple timings, route planners, and local cultural highlights.',
      highlights: [
        'Interactive landmark cards with darshan & aarti schedules',
        'Mobile-first responsive design for travelers on the go',
        'Category filtering for ghats, temples, and local cuisine'
      ],
      liveUrl: '#',
      repoUrl: '#'
    },
    {
      id: 2,
      title: 'CampusPulse GLA – Event & Notice Portal',
      category: 'Full Stack',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      description:
        'A centralized student portal designed for GLA University clubs and departments to publish hackathon announcements, workshop registrations, and academic circulars.',
      highlights: [
        'Role-based dashboard for club coordinators and students',
        'One-click event RSVP with automated seat tracking',
        'Real-time search and tag filtering across departments'
      ],
      liveUrl: '#',
      repoUrl: '#'
    },
    {
      id: 3,
      title: 'SwiftCart – Smart Retail Storefront',
      category: 'Full Stack',
      tech: ['React', 'JavaScript', 'REST API', 'CSS Grid'],
      description:
        'A modern e-commerce web application with dynamic product filtering, persistent shopping cart management, and instant order summary generation.',
      highlights: [
        'Live price range and category filtering',
        'Persistent cart state with quantity controls',
        'Clean checkout workflow with order invoice preview'
      ],
      liveUrl: '#',
      repoUrl: '#'
    },
    {
      id: 4,
      title: 'AlgoMatrix – DSA Visualizer',
      category: 'Academic',
      tech: ['React', 'JavaScript', 'Algorithms'],
      description:
        'An educational visualization tool built to demonstrate sorting and pathfinding algorithms step-by-step for first-year computer science students.',
      highlights: [
        'Visualizes Bubble, Merge, Quick Sort, and BFS/DFS',
        'Adjustable animation speed and array size sliders',
        'Displays real-time time and space complexity notes'
      ],
      liveUrl: '#',
      repoUrl: '#'
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'GLA University, Mathura',
      period: '2025 – Present',
      score: 'CGPA: 8.7 / 10 (Current)',
      details:
        'Focusing on Advanced Web Technologies, Design & Analysis of Algorithms, Cloud Computing, and Software Engineering.'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Dr. Bhimrao Ambedkar University, Agra',
      period: '2022 – 2025',
      score: 'Percentage: 82.4%',
      details:
        'Built strong foundations in Object-Oriented Programming, Relational Databases, Computer Networks, and Web Development.'
    },
    {
      degree: 'Senior Secondary (Class XII – Science & Maths)',
      institution: 'Sacred Heart Convent Hr. Sec. School, Mathura',
      period: '2021 – 2022',
      score: 'Percentage: 86.0%',
      details: 'Completed higher secondary education with Mathematics, Physics, and Computer Science.'
    }
  ];

  const achievements = [
    'Solved 250+ Data Structures & Algorithms problems across LeetCode and GeeksforGeeks.',
    'Finalist in GLA University Internal Smart India Hackathon (SIH) Prelims 2025.',
    'Certified in Full-Stack Web Development & Database Management Systems.',
    'Active student volunteer in the GLA Coding & Technical Society.'
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              M
            </span>
            <span>
              Manisha<span className="text-indigo-600">.dev</span>
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#skills" className="hover:text-indigo-600 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a>
            <a href="#education" className="hover:text-indigo-600 transition-colors">Education</a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Hire / Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
            {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-slate-700 font-medium hover:text-indigo-600"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-16 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>MCA Student @ GLA University, Mathura</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Hi, I’m <span className="text-indigo-600">Manisha</span>. <br />
              I build modern web experiences.
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              {profile.about}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200"
              >
                Explore My Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-white text-slate-800 font-semibold border border-slate-300 hover:border-indigo-600 hover:text-indigo-600 transition-all"
              >
                Get In Touch
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-600" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-600" />
                {profile.university}
              </span>
            </div>
          </div>

          {/* Profile Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-7 shadow-xl shadow-slate-200/70 border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-0" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                    M
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{profile.name}</h2>
                    <p className="text-sm text-indigo-600 font-medium">{profile.role}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Mathura, Uttar Pradesh</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Current Program</p>
                    <p className="font-bold text-slate-900 mt-0.5">MCA (2025–27)</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">DSA Solved</p>
                    <p className="font-bold text-slate-900 mt-0.5">250+ Problems</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Primary Stack</p>
                    <p className="font-bold text-slate-900 mt-0.5">MERN & Java</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Availability</p>
                    <p className="font-bold text-emerald-600 mt-0.5">Open to Internships</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs text-slate-500">Connect on socials</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white transition-colors"
                      aria-label="GitHub"
                    >
                      <Code2 className="w-4 h-4" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white transition-colors"
                      aria-label="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Achievements Section */}
      <section id="about" className="py-16 bg-white border-y border-slate-200/70 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600">About Me</h2>
            <h3 className="text-3xl font-bold text-slate-900">
              Dedicated Software Developer Rooted in Mathura
            </h3>
            <p className="text-slate-600 leading-relaxed">
              I am currently pursuing my <strong>Master of Computer Applications (MCA)</strong> at{' '}
              <strong>GLA University, Mathura</strong>. Living in the cultural heart of Braj has taught me the
              value of community and creativity, which I bring into every digital product I build.
            </p>
            <p className="text-slate-600 leading-relaxed">
              My academic journey combines strong theoretical computer science fundamentals—such as Data Structures,
              Algorithms, and Database Design—with hands-on full-stack development in React, Node.js, and Java. I am
              actively seeking software engineering internships where I can contribute to impactful products and learn
              from experienced engineering teams.
            </p>
          </div>

          <div className="md:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Award className="w-5 h-5 text-indigo-600" />
              <span>Highlights & Milestones</span>
            </div>
            <ul className="space-y-3">
              {achievements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600">Technical Stack</h2>
            <h3 className="text-3xl font-bold text-slate-900">Skills & Technologies</h3>
            <p className="text-slate-600">
              Tools, languages, and frameworks I use to design, build, and deploy applications.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((group) => (
              <div
                key={group.category}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    {group.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{group.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white border-y border-slate-200/70 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600">Portfolio</h2>
              <h3 className="text-3xl font-bold text-slate-900">Featured Projects</h3>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Full Stack', 'Frontend', 'Academic'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-indigo-300 hover:bg-white transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                      {project.category}
                    </span>
                    <Code2 className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  </div>

                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h4>

                  <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200/70">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    View Case Study →
                  </button>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.repoUrl}
                      className="text-slate-500 hover:text-slate-900 transition-colors"
                      title="Source Code"
                    >
                      <Code2 className="w-4 h-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      className="text-slate-500 hover:text-slate-900 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600">Academic Background</h2>
            <h3 className="text-3xl font-bold text-slate-900">Education</h3>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
                    <h4 className="text-lg font-bold text-slate-900">{edu.degree}</h4>
                  </div>
                  <p className="text-sm font-semibold text-indigo-600">{edu.institution}</p>
                  <p className="text-sm text-slate-600 pt-1">{edu.details}</p>
                </div>

                <div className="sm:text-right shrink-0 space-y-1">
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    {edu.period}
                  </span>
                  <p className="text-sm font-bold text-emerald-700">{edu.score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-400">Contact</h2>
            <h3 className="text-3xl font-bold">Let’s Build Something Together</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Looking for an MCA intern or web developer for your upcoming project? Feel free to reach out—I’d love to
              connect!
            </p>

            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-indigo-400 shrink-0" />
                <span>Mathura, Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-indigo-400 shrink-0" />
                <span>Department of CEA, GLA University</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-400 shrink-0" />
                <span>{profile.phone}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleFormSubmit}
              className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message or internship opportunity..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <p className="text-sm text-emerald-400 text-center pt-1">
                  Thank you! Your message has been sent to Manisha.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-6 px-4 text-center text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} Manisha • MCA Student at GLA University, Mathura. All rights reserved.</p>
      </footer>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {selectedProject.category}
                </span>
                <h4 className="text-2xl font-bold text-slate-900 mt-1">{selectedProject.title}</h4>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{selectedProject.description}</p>

            <div className="space-y-2">
              <h5 className="text-sm font-bold text-slate-900">Key Features:</h5>
              <ul className="space-y-1.5">
                {selectedProject.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;