import { useEffect,useState,lazy } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/Hero/hero";
import About from "./components/about";
import Skills from "./components/Skills/skills";
// import Projects from "./components/Projects/projects";
const Projects=lazy(()=>import("./components/Projects/projects"));
import Contact from "./components/Contact/contact";
import Footer from "./components/footer";
import Cursor from "./components/Cursor/cursor";
import Background from "./components/Background/background";
import ScrollProgress from "./components/ScrollProgress/scrollProgress";
import Journey from "./components/Journey/journey";
import ScrollToTop from "./components/ScrollProgress/scrollTop";
import Loader from "./components/loader"; 
function App() {
  const [loading, setLoading] = useState(true);
  useEffect(()=>{

setTimeout(()=>{

setLoading(false);

},2000);

},[]);

if (loading) {
    return <Loader />;
  }

  return (
    
    <>
    
      <Cursor />
      <ScrollProgress />
      <Background />
      
      <main className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
        <Footer />
        <ScrollToTop />
      </main>
    </>
  );
}

export default App;