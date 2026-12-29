import { lazy, Suspense } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./Homepage";
import { usePageTitle } from "./hooks/usePageTitle";

// Loaded when first visited, so the home page starts faster
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Hobbies = lazy(() => import("./pages/Hobbies"));
const SkillTreePage = lazy(() => import("./pages/SkillTree"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageTitle() {
  usePageTitle();
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PageTitle />
      <Toaster position="bottom-center" />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/hobbies" element={<Hobbies />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/skill-tree" element={<SkillTreePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;

