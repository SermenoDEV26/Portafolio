import { useState } from 'react';
import type { ProjectCategory } from './types/portfolio.types';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';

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
      </main>
    </>
  );
}

export default App;