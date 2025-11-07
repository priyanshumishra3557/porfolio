import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "../components/StarBackground";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillSection";
import { ProjectsSection } from "../components/ProjectSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/FooterSection";
export const Home = () => {
  return <div className="min-h-screen bg-background text-forground overflow-x-hidden"> 
    
    {/*Theme Toggle*/}
    <ThemeToggle/> 

    {/* Background Effect */}
   <StarBackground/>
    {/* Navbar */}
   <Navbar/>

    {/* Main Section */}
<main>
    <HeroSection/>
    <AboutSection/>
    <SkillsSection/>
    <ProjectsSection/>
    <ContactSection/>
</main>

    {/* Footer */}
<Footer/>


  </div>;
};