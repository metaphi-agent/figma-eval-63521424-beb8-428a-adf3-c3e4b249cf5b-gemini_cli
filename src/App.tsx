import React, { Suspense } from 'react';
import { Navbar } from './components/blocks/Navbar';
import { Hero } from './components/blocks/Hero';
import { FunFacts } from './components/blocks/FunFacts';

function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <FunFacts />
      </main>
      
      {/* Simple Footer Placeholder as usually expected in complete sites */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 text-center text-grey">
          <p>© 2026 Saasto. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;