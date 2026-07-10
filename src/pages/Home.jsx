import { Helmet } from 'react-helmet-async';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Certifications from '../components/sections/Certifications';
import Services from '../components/sections/Services';
import Testimonials from '../components/sections/Testimonials';
import Blog from '../components/sections/Blog';
import Contact from '../components/sections/Contact';
import { personalInfo } from '../constants/data';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Mukul Kumar Singh | MERN Stack Developer</title>
        <meta
          name="description"
          content="Computer Science Graduate specializing in MERN Stack Development, Backend Development, and Full Stack Web Applications."
        />
        <meta property="og:title" content={`${personalInfo.name} — ${personalInfo.title}`} />
        <meta
          property="og:description"
          content={personalInfo.bio}
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${personalInfo.name} — ${personalInfo.title}`} />
        <meta name="twitter:description" content={personalInfo.bio} />
        <link rel="canonical" href="https://mukulkumarsingh.dev" />
      </Helmet>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Services />
      <Testimonials />
      <Blog />
      <Contact />
    </>
  );
};

export default Home;
