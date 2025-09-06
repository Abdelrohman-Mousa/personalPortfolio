import { Route, Routes } from 'react-router-dom';
import './App.scss';
import { About, Certificate, Footer, Home, Navbar, Project, Skills, Contact, WorkIn } from './components';
import AllProjects from './components/allProjects/AllProjects';
import ProjectDetails from './components/projectsDetails/ProjectsDetails';
import ScrollToTop from './components/topScroll/ScrollToTop';
import { useEffect } from 'react';
import i18n from './i18n';
import { initGA } from './analytics';


const App = () => {

   useEffect(() => {
    initGA();
   }, []);   

   useEffect(() => {
    const setDirection = (lng) => {
      document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
    };
    // أول تحميل
    setDirection(i18n.language);
    // عند تغيير اللغة
    i18n.on("languageChanged", setDirection);
    // تنظيف
    return () => {
      i18n.off("languageChanged", setDirection);
    };
  }, []);
  
  return (
    <div>
      <ScrollToTop />
      <Routes>
        <Route path='/' element= {
          <>
          <Navbar/>
           <Home />
           <About />
           <Project />
           <WorkIn />
           <Certificate />
           <Skills />
           <Contact />
           <Footer />
         </>
        } />
       <Route path="/projects" element={<AllProjects />} />
       <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </div>
  )
}

export default App