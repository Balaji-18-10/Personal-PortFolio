import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import Footer from "../components/Footer";
import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    axios.get("http://localhost:5000/projects")
      .then((res) => setProjects(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/contact", form);
    alert("Message Sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>Hi, I'm Balaji 👋</h1>
        <p>Full Stack Developer | React | Node.js</p>
        <button>Download Resume</button>
      </section>

      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          Passionate developer building web applications with React and Node.js.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <div className="skills-list">
  <div>HTML</div>
  <div>CSS</div>
  <div>JavaScript</div>
  <div>React</div>
  <div>Node.js</div>
  <div>Express</div>
  <div>Python</div>
  <div>C++</div>
</div>
      </section>

      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button type="submit">Send Message</button>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default Home;