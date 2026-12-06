'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import { FaGlobe } from 'react-icons/fa';

interface Country {
  id: number;
  name: string;
  flag: string | null;
  order: number;
}

export default function CountriesSection() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/countries');
        if (response.ok) {
          const data = await response.json();
        // If no countries in database, use fallback
        if (data.length === 0) {
          setCountries([
            { id: 1, name: 'Nigeria', flag: null, order: 1 },
            { id: 2, name: 'Ghana', flag: null, order: 2 },
            { id: 3, name: 'Kenya', flag: null, order: 3 },
            { id: 4, name: 'South Africa', flag: null, order: 4 },
            { id: 5, name: 'United Kingdom', flag: null, order: 5 },
            { id: 6, name: 'United States', flag: null, order: 6 },
            { id: 7, name: 'Canada', flag: null, order: 7 },
            { id: 8, name: 'Australia', flag: null, order: 8 },
          ]);
        } else {
          setCountries(data);
        }
        }
      } catch (error) {
        console.error('Error fetching countries:', error);
        // Fallback countries
        setCountries([
          { id: 1, name: 'Nigeria', flag: null, order: 1 },
          { id: 2, name: 'Ghana', flag: null, order: 2 },
          { id: 3, name: 'Kenya', flag: null, order: 3 },
          { id: 4, name: 'South Africa', flag: null, order: 4 },
          { id: 5, name: 'United Kingdom', flag: null, order: 5 },
          { id: 6, name: 'United States', flag: null, order: 6 },
          { id: 7, name: 'Canada', flag: null, order: 7 },
          { id: 8, name: 'Australia', flag: null, order: 8 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-96 mx-auto"></div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (countries.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Countries We Serve
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Connecting African talents with opportunities across the globe
            </p>
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap justify-center gap-8">
              {countries.map((country, idx) => (
                <motion.div
                  key={country.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center group"
                >
                  <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden border-4 border-white group-hover:border-green transition-all duration-300 group-hover:shadow-xl">
                    {country.flag ? (
                      <img
                        src={`http://127.0.0.1:8000${country.flag}`}
                        alt={`${country.name} flag`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FaGlobe className="text-4xl text-green/60" />
                    )}
                  </div>
                  <span className="mt-3 text-navy font-semibold text-sm text-center group-hover:text-green transition-colors">
                    {country.name}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <p className="text-gray-600 max-w-2xl mx-auto">
                We provide document processing and verification services for individuals 
                and businesses across these countries, ensuring smooth transitions and 
                compliance with local regulations.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
