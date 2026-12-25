import { useState } from 'react';
import type { ProjectCategory } from './types/portfolio.types';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Specialties } from './sections/Specialties';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <Specialties onSelectCategory={setActiveCategory} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;