import { useState } from "react";
import "./index.css";


const GithubIcon = () => (
 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
   <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
 </svg>
);


const LinkedinIcon = () => (
 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
   <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
 </svg>
);


const MailIcon = () => (
 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
   <rect x="2" y="4" width="20" height="16" rx="2" />
   <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
 </svg>
);


const CV_PROJECTS = [
 {
   id: 1,
   title: "Brain Tumor Detection & Classification",
   description:
     "Deep learning study comparing CNN architectures, transfer learning (VGG16, ResNet50), and hybrid models for brain tumor classification, using data augmentation and cross-validation.",
   tech: ["Python", "NumPy", "Pandas", "OpenCV", "Scikit-learn", "Keras"],
   github: "https://github.com/mehejarinaklima",
   demo: "#",
   year: "2024",
 },
 {
   id: 2,
   title: "Medicinal Plant Disease Diagnosis",
   description:
     "Benchmarked 8 CNN architectures and 5 SSL frameworks (DINOv2, MoCo v3, SimCLR, BYOL, MAE) on 10,858 medicinal plant images across 4 species for disease detection.",
   tech: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV"],
   github: "https://github.com/mehejarinaklima",
   demo: "#",
   year: "2025",
 },
 {
   id: 3,
   title: "Disaster Relief Supply Tracker",
   description:
     "Role-based full-stack platform for NGOs and agencies to manage relief inventory, approve supply requests, track real-time delivery status, and generate distribution analytics.",
   tech: ["Python", "Django", "MySQL", "HTML", "CSS", "JavaScript"],
   github: "https://github.com/mehejarinaklima",
   demo: "#",
   year: "2025",
 },
 {
   id: 4,
   title: "Two-Stage Hybrid Retrieval for University Knowledge Bases",
   description:
     "Sequential hybrid IR combining BM25 + FAISS-HNSW on a 1,745-record EWU knowledge base. Outperformed BM25, HNSW, and RRF baselines; validated via t-test (p = 1.63 × 10⁻¹⁶).",
   tech: ["FAISS", "BM25", "Sentence Transformers", "Python"],
   github: "https://github.com/mehejarinaklima",
   demo: "#",
   year: "2025",
 },
 {
   id: 5,
   title: "Blockchain-Augmented Malware C2 Detection",
   description:
     "Detects malware C2 in encrypted traffic via 53 flow features — no packet inspection. Achieved 99.17% accuracy on 1.4M flows; SHA-256 audit logging at 0.885 ms. Submitted to IEEE Access.",
   tech: ["Python", "XGBoost", "LightGBM", "SHAP", "Streamlit"],
   github: "https://github.com/mehejarinaklima",
   demo: "#",
   year: "2026",
 },
];


function App() {
 const [formData, setFormData] = useState({ name: "", email: "", message: "" });


 const API_URL = import.meta.env.VITE_API_URL;


 const handleChange = (e) => {
   setFormData({ ...formData, [e.target.name]: e.target.value });
 };


 const handleSubmit = async (e) => {
   e.preventDefault();
   const response = await fetch(`${API_URL}/contact`, {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify(formData),
   });
   const data = await response.json();
   alert(data.message || data.error);
   if (response.ok) {
     setFormData({ name: "", email: "", message: "" });
   }
 };


 const skillGroups = [
   {
     label: "Languages",
     items: ["Python", "Java", "C/C++", "JavaScript", "SQL"],
   },
   {
     label: "AI & Machine Learning",
     items: ["TensorFlow", "PyTorch", "Keras", "Scikit-Learn", "XGBoost", "OpenCV", "Vision Transformers", "SHAP"],
   },
   {
     label: "Web & Backend",
     items: ["React", "Django", "Node.js", "Express.js", "REST API"],
   },
   {
     label: "Data & Retrieval",
     items: ["MySQL", "MongoDB", "FAISS", "BM25", "Sentence Transformers"],
   },
   {
     label: "Tools & Platforms",
     items: ["Git", "Docker", "Linux", "Streamlit", "Jupyter"],
   },
 ];


 return (
   <div className="container">


     {/* ================= NAVBAR ================= */}
     <nav className="navbar">
       <a href="#" className="nav-brand">M. A. Jarin</a>


       <div className="nav-links">
         <a href="#about">About</a>
         <a href="#skills">Skills</a>
         <a href="#projects">Projects</a>
         <a href="#research">Research</a>
         <a href="#contact">Contact</a>
       </div>


       <div className="nav-social">
         <a href="https://github.com/mehejarinaklima" target="_blank" rel="noreferrer" aria-label="GitHub">
           <GithubIcon />
         </a>
         <a href="https://www.linkedin.com/in/mehejarin-aklima-833816409/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
           <LinkedinIcon />
         </a>
         <a href="mailto:mehejarinaklima@gmail.com" aria-label="Mail">
           <MailIcon />
         </a>
       </div>
     </nav>


     {/* ================= HERO ================= */}
     <section className="hero">
       <span className="hero-tag">AI Researcher · Full Stack Developer</span>


       <h1>Mehejarin Aklima Jarin</h1>


       <p>
         Computer Science undergraduate at East West University specializing in
         Artificial Intelligence, Machine Learning, Data Science and Full Stack
         Web Development. Passionate about building intelligent systems that solve
         real-world problems through research and modern software engineering.
       </p>


       <div className="hero-buttons">
         <a href="#projects" className="primary-btn">View Projects</a>
         <a href="#contact" className="secondary-btn">Contact Me</a>
         <a href="/JerinCV.pdf" download="Mehejarin_Aklima_Jarin_CV.pdf" className="download-btn">
           ↓ Download CV
         </a>
       </div>


       <div className="hero-social">
         <a href="https://github.com/mehejarinaklima" target="_blank" rel="noreferrer">GitHub</a>
         <span aria-hidden="true">·</span>
         <a href="https://www.linkedin.com/in/mehejarin-aklima-833816409/" target="_blank" rel="noreferrer">LinkedIn</a>
         <span aria-hidden="true">·</span>
         <a href="mailto:mehejarinaklima@gmail.com">Mail</a>
       </div>
     </section>


     {/* ================= ABOUT ================= */}
     <section id="about">
       <h2>About Me</h2>


       <p className="about-text">
         I am pursuing a Bachelor of Science in Computer Science and Engineering
         at East West University with a CGPA of 3.53. My interests span Artificial
         Intelligence, Deep Learning, Computer Vision, Data Science, Information
         Retrieval, Cybersecurity, and Full Stack Web Development. I enjoy
         conducting research, building intelligent applications, and developing
         scalable web solutions with modern technologies.
       </p>


       <div className="stats-row">
         <div className="stat-card">
           <span className="stat-number">3.53</span>
           <span className="stat-label">CGPA / 4.00</span>
         </div>
         <div className="stat-card">
           <span className="stat-number">1</span>
           <span className="stat-label">IEEE Publication</span>
         </div>
         <div className="stat-card">
           <span className="stat-number">5+</span>
           <span className="stat-label">Projects</span>
         </div>
         <div className="stat-card">
           <span className="stat-number">2×</span>
           <span className="stat-label">Scholarship</span>
         </div>
       </div>
     </section>


     {/* ================= EDUCATION ================= */}
     <section id="education">
       <h2>Education</h2>


       <div className="timeline">
         <div className="project-card">
           <div className="edu-header">
             <div>
               <h3>East West University</h3>
               <p className="edu-degree">B.Sc. in Computer Science &amp; Engineering</p>
             </div>
             <span className="edu-badge">2022 – Present</span>
           </div>
           <p className="edu-detail">CGPA: <strong>3.53 / 4.00</strong> · Dhaka, Bangladesh</p>
         </div>


       </div>
     </section>


     {/* ================= SKILLS ================= */}
     <section id="skills">
       <h2>Technical Skills</h2>


       <div className="skills-groups">
         {skillGroups.map((group) => (
           <div className="skill-group" key={group.label}>
             <h4 className="skill-group-label">{group.label}</h4>
             <ul className="skills-list">
               {group.items.map((item) => (
                 <li key={item}>{item}</li>
               ))}
             </ul>
           </div>
         ))}
       </div>
     </section>


     {/* ================= PROJECTS ================= */}
     <section id="projects">
       <h2>Research &amp; Software Projects</h2>


       <div className="projects-grid">
         {CV_PROJECTS.map((project) => (
           <div className="project-card" key={project.id}>
             <div className="project-card-header">
               <h3>{project.title}</h3>
               {project.year && <span className="edu-badge">{project.year}</span>}
             </div>
             <p>{project.description}</p>
             <p className="project-tech">{project.tech.join(" · ")}</p>
             <div className="project-links">
               {project.github && project.github !== "#" && (
                 <a href={project.github} target="_blank" rel="noreferrer" className="link-btn">
                   GitHub
                 </a>
               )}
               {project.demo && project.demo !== "#" && (
                 <a href={project.demo} target="_blank" rel="noreferrer" className="link-btn link-btn-outline">
                   Live Demo
                 </a>
               )}
             </div>
           </div>
         ))}
       </div>
     </section>


     {/* ================= RESEARCH ================= */}
     <section id="research">
       <h2>Research Publication</h2>


       <div className="project-card publication-card">
         <span className="pub-badge">IEEE · ICCIT 2025</span>
         <h3>
           Hybrid Deep Learning Framework for 44-Class Brain Tumor Classification
         </h3>
         <p>
           Proposed a hybrid deep learning architecture for fine-grained brain tumor
           classification across 44 distinct classes, combining CNNs and transfer
           learning strategies to achieve high accuracy.
         </p>
         <p className="pub-doi">
           DOI:{" "}
           <a
             href="https://doi.org/10.1109/ICCIT68739.2025.11491434"
             target="_blank"
             rel="noreferrer"
           >
             10.1109/ICCIT68739.2025.11491434
           </a>
         </p>
       </div>
     </section>


     {/* ================= ACHIEVEMENTS ================= */}
     <section id="achievements">
       <h2>Achievements</h2>


       <div className="project-card achievement-card">
         <span className="achievement-icon" aria-hidden="true">🏅</span>
         <div>
           <h3>Medha Lalon Scholarship</h3>
           <p>Awarded twice (2024 &amp; 2025) for academic excellence at East West University.</p>
         </div>
       </div>
     </section>


     {/* ================= CONTACT ================= */}
     <section id="contact">
       <h2>Get In Touch</h2>


       <div className="contact-wrapper">
         <div className="contact-info-panel">
           <p className="contact-intro">
             I'm open to research collaborations, internships, and full-time opportunities.
             Feel free to reach out.
           </p>


           <div className="contact-detail">
             <span aria-hidden="true">📍</span>
             <p>Wari, Dhaka, Bangladesh</p>
           </div>
           <div className="contact-detail">
             <span aria-hidden="true">📧</span>
             <p><a href="mailto:mehejarinaklima@gmail.com">mehejarinaklima@gmail.com</a></p>
           </div>
           <div className="contact-detail">
             <span aria-hidden="true">📞</span>
             <p><a href="tel:+8801840810071">+880-18-4081-0071</a></p>
           </div>
           <div className="contact-detail">
             <span aria-hidden="true">💼</span>
             <p>
               <a href="https://www.linkedin.com/in/mehejarin-aklima-833816409/" target="_blank" rel="noreferrer">
                 LinkedIn Profile
               </a>
             </p>
           </div>
           <div className="contact-detail">
             <span aria-hidden="true">🐙</span>
             <p>
               <a href="https://github.com/mehejarinaklima" target="_blank" rel="noreferrer">
                 GitHub Profile
               </a>
             </p>
           </div>
         </div>


         <form className="contact-form" onSubmit={handleSubmit}>
           <input
             type="text"
             name="name"
             placeholder="Full Name"
             value={formData.name}
             onChange={handleChange}
             required
           />
           <input
             type="email"
             name="email"
             placeholder="Email Address"
             value={formData.email}
             onChange={handleChange}
             required
           />
           <textarea
             name="message"
             rows="6"
             placeholder="Write your message..."
             value={formData.message}
             onChange={handleChange}
             required
           />
           <button type="submit">Send Message</button>
         </form>
       </div>
     </section>


     {/* ================= FOOTER ================= */}
     <footer>
       <p>©Jarin,20th July 2026.All rights reserved.</p>
       <p className="footer-sub">AI Researcher · Full Stack Developer · Data Science Enthusiast</p>
     </footer>


   </div>
 );
}


export default App;