import About from "./components/about";
import Contact from "./components/contact";
import Education from "./components/education";
import Navigation from "./components/nav";
import Projects from "./components/projects";
import Skills from "./components/skills";

export default function Page() {
  return (
    <>
      <Navigation></Navigation>

      <About></About>

      <Skills></Skills>

      <Projects></Projects>

      <Education />

      <Contact />
    </>
  );
}
