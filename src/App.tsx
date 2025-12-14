import { useEffect, useRef, useState } from 'react';

interface Poster {
  id: number;
  imageSrc: string;
  title: string;
  meta: string;
  description: string;
}

const POSTERS: Poster[] = [
  {
    id: 1,
    imageSrc:
      'https://ik.imagekit.io/oza1m01og/passiton/l293d%20&%20l298N?updatedAt=1765705537000',
    title: 'L293D & L292N',
    meta: 'PASSITON',
    description:
      'Every project starts with a spark.But moves only with the right motor driver.                                            — — — — — — — — — —                                             Why pay full pricefor something you’ll use once?                                                            When your own campus already has it. 🔧 L293D & L298N 💡 Student-friendly prices 🔒 Verified college IDs only Buy it. Build your project. Sell it again. — — — — — — — — — —  No outsiders.No scams. Only college students.  Same campus buying & selling. Buy or sell anytime — on Passiton. #EngineeringLife #CollegeProjects #Passiton',
  },
  {
    id: 2,
    imageSrc:
      'https://ik.imagekit.io/oza1m01og/passiton/headset.png?updatedAt=1765703689996',
    title: 'Headset',
    meta: 'PASSITON',
    description:
      'Good sound shouldn’t cost half your monthly pocket money. — — — — — — Smart students don’t buy new. They buy used.And sell it again.Headphones. Same campus. Verified students.Only for college students.Buy or sell anytime on Passiton.#SmartChoices #CollegeLife #Passiton',
  },
  {
    id: 3,
    imageSrc:
      'https://ik.imagekit.io/oza1m01og/passiton/lab?updatedAt=1765705581686',
    title: 'Lab Coat',
    meta: 'PASSITON',
    description:
      'Handing it forwardshould feel safe. — — — — — — That’s why Passiton works only inside your campus. Verified college IDs.Same college exchange.From one student to the next. Only for college students. Same campus buying & selling. #TrustedCampus #StudentOnly #Passiton',
  },
  {
    id: 4,
    imageSrc:
      'https://ik.imagekit.io/oza1m01og/passiton/bag?updatedAt=1765705634643',
    title: 'BAG',
    meta: 'PASSITON',
    description:
      'Books, laptop,ya hostel ka samaan —sab ek hi bag mein.😎 Freshers ke liye perfect choice. — — — — — — — — — College shuru hote hi cheezein zyada hoti hain. Budget kam. Why buy new when your campus already has it? Only for college students. Same campus buying & selling. Buy or sell anytime — Passiton. #FreshersLife #CollegeEssentials #Passiton',
  },
  {
    id: 5,
    imageSrc:
      'https://ik.imagekit.io/oza1m01og/passiton/table?updatedAt=1765705711315',
    title: 'Study Table',
    meta: 'PASSITON',
    description:
      'Furniture doesn’t expire. It gets reused.— — — — — —That study tables still doing its job. Just for someone else now. Same campus. Real students. Smart Sell. Only for college students.Passiton. #SmartChoices #StudentLife #Passiton.',
  },
];

function PosterSection({ poster, index }: { poster: Poster; index: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-16 md:py-20"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div
          className={`transition-all duration-[450ms] ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0ms' }}
        >
          <div
            className="aspect-square relative overflow-hidden bg-neutral-100 hover:shadow-lg transition-all duration-300 ease-in-out hover:scale-[1.03]"
            style={{ cursor: 'pointer' }}
          >
            <img
              src={poster.imageSrc}
              alt={poster.title}
              loading="lazy"
              className="w-full h-full object-cover"
              srcSet={`${poster.imageSrc}&w=600 600w, ${poster.imageSrc}&w=900 900w, ${poster.imageSrc}&w=1200 1200w`}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
            />
          </div>
        </div>

        <div
          className={`space-y-6 transition-all duration-[450ms] ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '150ms' }}
        >
          <div className="space-y-3">
            <p className="text-sm tracking-[0.2em] uppercase text-neutral-500 font-light">
              {poster.meta}
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-neutral-900">
              {poster.title}
            </h2>
          </div>

          <div className="w-16 h-px bg-neutral-900"></div>

          <p className="text-base md:text-lg leading-relaxed text-neutral-700 font-light max-w-xl">
            {poster.description}
          </p>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#eeeeee] antialiased">
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 py-6 bg-[#eeeeee]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl md:text-2xl font-light tracking-tight text-neutral-900">
            Poster Showcase
          </h1>
        </div>
      </header>

      <main className="pt-20">
        {POSTERS.map((poster, index) => (
          <PosterSection key={poster.id} poster={poster} index={index} />
        ))}
      </main>

      <footer className="px-6 md:px-12 lg:px-20 py-12 border-t border-neutral-300">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-neutral-500 font-light">
            © 2024 All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
