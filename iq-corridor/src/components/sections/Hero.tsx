'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  cta_primary_text: string;
  cta_primary_link: string;
  cta_secondary_text: string;
  cta_secondary_link: string;
  video: string | null;
  poster_image: string | null;
  background_image: string | null;
  order: number;
}

const ArrowLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6"/>
  </svg>
);

const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

const Hero = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const fetchHeroSlides = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/hero-slides');
        if (response.ok) {
          const data = await response.json();
          const processedSlides = data.map((slide: HeroSlide) => ({
            ...slide,
            video: slide.video ? `http://127.0.0.1:8000${slide.video}` : null,
            poster_image: slide.poster_image ? `http://127.0.0.1:8000${slide.poster_image}` : null,
            background_image: slide.background_image ? `http://127.0.0.1:8000${slide.background_image}` : null,
          }));
          setSlides(processedSlides);
        }
      } catch (error) {
        console.error('Error fetching hero slides:', error);
        setSlides([{
          id: 1,
          title: "Bridging Africa to the World",
          subtitle: "Secure document legalization without travel. We handle embassy processing, MOFA authentication, and courier so you can focus on your global future.",
          cta_primary_text: "Start Application",
          cta_primary_link: "/apply",
          cta_secondary_text: "How It Works",
          cta_secondary_link: "/how-it-works",
          video: null,
          poster_image: null,
          background_image: null,
          order: 0,
        }]);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroSlides();
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  const goToPrevious = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  if (loading) {
    return (
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-navy text-white min-h-[600px]">
        <Container>
          <div className="animate-pulse">
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[400px]">
              <div className="space-y-6">
                <div className="h-16 bg-white/20 rounded"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
                <div className="h-4 bg-white/20 rounded w-1/2"></div>
                <div className="flex gap-4">
                  <div className="h-12 bg-white/20 rounded w-32"></div>
                  <div className="h-12 bg-white/20 rounded w-32"></div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (slides.length === 0) {
    return null;
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-navy text-white min-h-[600px] overflow-hidden">
      <Container className="relative z-10">
        <div className="relative overflow-hidden">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 },
            }}
            className="grid md:grid-cols-2 gap-8 items-center min-h-[400px]"
          >
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {slides[currentSlide].title}
              </h1>
              <p className="text-lg text-white/80">
                {slides[currentSlide].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href={slides[currentSlide].cta_primary_link} size="lg" className="flex-1 sm:flex-none">
                  {slides[currentSlide].cta_primary_text}
                </Button>
                <Button 
                  href={slides[currentSlide].cta_secondary_link} 
                  variant="outline" 
                  size="lg" 
                  className="flex-1 sm:flex-none border-white text-white hover:bg-white hover:text-navy"
                >
                  {slides[currentSlide].cta_secondary_text}
                </Button>
              </div>
            </div>

            <div className="hidden md:block relative">
              {slides[currentSlide].video ? (
                <video
                  src={slides[currentSlide].video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="rounded-2xl w-full h-80 object-cover shadow-2xl"
                  poster={slides[currentSlide].poster_image || undefined}
                >
                  Your browser does not support the video tag.
                </video>
              ) : slides[currentSlide].background_image ? (
                <img
                  src={slides[currentSlide].background_image}
                  alt={slides[currentSlide].title}
                  className="rounded-2xl w-full h-80 object-cover shadow-2xl"
                />
              ) : (
                <div className="rounded-2xl w-full h-80 bg-white/10 flex items-center justify-center">
                  <span className="text-white/40">No media</span>
                </div>
              )}
            </div>
          </motion.div>

          {slides.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
                aria-label="Previous slide"
              >
                <ArrowLeft />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
                aria-label="Next slide"
              >
                <ArrowRight />
              </button>
            </>
          )}
        </div>

        {slides.length > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-green w-8' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};

export default Hero;
