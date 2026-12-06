'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'framer-motion';
import { FaGlobe, FaHandshake, FaShieldAlt, FaUsers, FaAward, FaRocket, FaLinkedin, FaHeart, FaLightbulb, FaCheckCircle, FaStar } from 'react-icons/fa';

interface TeamMember {
  id: number;
  name: string;
  position: string;
  bio: string;
  image: string | null;
  linkedin_url: string;
  email: string;
  order: number;
}

interface CompanyInfo {
  title: string;
  content: string;
  image?: string;
  data: {
    mission_founded_year?: number;
    mission_employees?: number;
    mission_experience_years?: number;
    stats_clients?: number;
    stats_success_rate?: number;
    stats_countries?: number;
    stats_fourth_value?: string;
    stats_fourth_label?: string;
  };
}

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  FaGlobe, FaHandshake, FaShieldAlt, FaRocket, FaAward, FaUsers, FaHeart, FaLightbulb, FaCheckCircle, FaStar
};

interface Value {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export default function About() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [statsInfo, setStatsInfo] = useState<CompanyInfo | null>(null);
  const [values, setValues] = useState<Value[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'About IQ Corridor';
    
    const fetchData = async () => {
      try {
        // Fetch team members
        const teamResponse = await fetch('http://127.0.0.1:8000/api/team');
        if (teamResponse.ok) {
          const teamData = await teamResponse.json();
          setTeam(teamData);
        }
        
        // Fetch company info (mission/about)
        const infoResponse = await fetch('http://127.0.0.1:8000/api/company-info/mission');
        if (infoResponse.ok) {
          const infoData = await infoResponse.json();
          setCompanyInfo(infoData);
        }
        
        // Fetch stats for By the Numbers section
        const statsResponse = await fetch('http://127.0.0.1:8000/api/company-info/stats');
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStatsInfo(statsData);
        }
        // Fetch values
        const valuesResponse = await fetch('http://127.0.0.1:8000/api/values');
        if (valuesResponse.ok) {
          const valuesData = await valuesResponse.json();
          setValues(valuesData);
        }
      } catch (error) {
        console.error('Error fetching about data:', error);
        // Fallback team
        setTeam([
          { id: 1, name: 'Dr. Amara Okafor', position: 'Chief Executive Officer', bio: 'Former diplomat with 15+ years in international relations.', image: null, linkedin_url: 'https://linkedin.com', email: '', order: 1 },
          { id: 2, name: 'Dr. Kofi Mensah', position: 'Chief Technology Officer', bio: 'Tech innovator with expertise in digital transformation.', image: null, linkedin_url: 'https://linkedin.com', email: '', order: 2 },
          { id: 3, name: 'Ms. Nia Johnson', position: 'Chief Operations Officer', bio: 'Operations expert with 12+ years in global logistics.', image: null, linkedin_url: 'https://linkedin.com', email: '', order: 3 },
        ]);
        // Fallback values
        setValues([
          { id: 1, title: 'Global Reach', description: 'Connecting African talents with opportunities worldwide through seamless document processing.', icon: 'FaGlobe', order: 1 },
          { id: 2, title: 'Trust & Integrity', description: 'Building lasting relationships based on transparency, reliability, and ethical practices.', icon: 'FaHandshake', order: 2 },
          { id: 3, title: 'Security First', description: 'Ensuring the confidentiality and security of all client documents and personal information.', icon: 'FaShieldAlt', order: 3 },
          { id: 4, title: 'Innovation', description: 'Leveraging technology to streamline processes and deliver exceptional service experiences.', icon: 'FaRocket', order: 4 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = statsInfo?.data || companyInfo?.data || {};
  const clientsCount = stats.stats_clients || 500;
  const successRate = stats.stats_success_rate || 99;
  const countriesCount = stats.stats_countries || 50;
  const fourthStatValue = stats.stats_fourth_value || '24/7';
  const fourthStatLabel = stats.stats_fourth_label || 'Support Available';

  if (loading) {
    return (
      <>
        <Navbar />
        <Breadcrumb />
        <main>
          <section className="pt-24 pb-16 bg-gradient-to-br from-navy via-navy-dark to-green text-white">
            <Container>
              <div className="text-center max-w-4xl mx-auto animate-pulse">
                <div className="h-16 bg-white/20 rounded mb-6"></div>
                <div className="h-8 bg-white/20 rounded w-3/4 mx-auto"></div>
              </div>
            </Container>
          </section>
          <section className="py-20 bg-white">
            <Container>
              <div className="grid md:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-xl p-8 shadow-lg animate-pulse">
                    <div className="w-16 h-16 bg-gray-200 rounded-full mb-6 mx-auto"></div>
                    <div className="h-6 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Breadcrumb />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-navy via-navy-dark to-green text-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                About <span className="text-green">IQ Corridor</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                {companyInfo?.content || 'Empowering African dreams through expert document legalization services. We bridge the gap between local requirements and global opportunities.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/services"
                  className="bg-white text-navy px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Our Services
                </motion.a>
                <motion.a
                  href="/contact"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-navy transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get in Touch
                </motion.a>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-16 items-center"
            >
              <div>
                <h2 className="text-4xl font-bold text-navy mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {companyInfo?.title || 'To democratize access to global opportunities for African talents by eliminating bureaucratic barriers in document processing.'}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <FaAward className="text-green text-2xl mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-navy">Excellence</h3>
                      <p className="text-gray-600">Delivering exceptional service with {successRate}% success rate</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <FaUsers className="text-green text-2xl mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-navy">Community</h3>
                      <p className="text-gray-600">Serving over {clientsCount}+ satisfied clients across Africa</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green/20 to-navy/20 rounded-2xl p-8 h-80 flex items-center justify-center overflow-hidden">
                  {companyInfo?.image ? (
                    <img 
                      src={`http://127.0.0.1:8000${companyInfo.image}`} 
                      alt="Our Mission" 
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <FaGlobe className="text-8xl text-navy/50" />
                  )}
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-green">{clientsCount}+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-navy mb-6">Our Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide everything we do.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, idx) => {
                const IconComponent = iconMap[value.icon] || FaGlobe;
                return (
                  <motion.div
                    key={value.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-16 h-16 bg-green/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                      <IconComponent className="text-3xl text-green" />
                    </div>
                    <h3 className="text-xl font-bold text-navy mb-4 text-center">{value.title}</h3>
                    <p className="text-gray-600 text-center leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Leadership Section */}
        {team.length > 0 && (
          <section className="py-20 bg-white">
            <Container>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-bold text-navy mb-6">Our Leadership Team</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Meet the experienced professionals driving IQ Corridor's mission.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {team.map((member, idx) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="aspect-square bg-gradient-to-br from-navy to-green flex items-center justify-center text-white text-6xl font-bold">
                      {member.image ? (
                        <img src={`http://127.0.0.1:8000${member.image}`} alt={member.name} className="w-full h-full object-cover" />
                      ) : (
                        member.name.charAt(0)
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-navy mb-2">{member.name}</h3>
                      <p className="text-green font-semibold mb-4">{member.position}</p>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.bio}</p>
                      {member.linkedin_url && (
                        <a
                          href={member.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-navy hover:text-green transition-colors"
                        >
                          <FaLinkedin className="text-lg" />
                          <span className="text-sm font-medium">LinkedIn</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* Stats Section */}
        <section className="py-20 bg-navy text-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold mb-12">By the Numbers</h2>
              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-green mb-2">{clientsCount}+</div>
                  <div className="text-lg text-white/80">Clients Served</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-green mb-2">{successRate}%</div>
                  <div className="text-lg text-white/80">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-green mb-2">{countriesCount}+</div>
                  <div className="text-lg text-white/80">Countries Served</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-green mb-2">{fourthStatValue}</div>
                  <div className="text-lg text-white/80">{fourthStatLabel}</div>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-green to-navy text-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Join thousands of Africans who have successfully navigated their path to global opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/apply"
                  className="bg-white text-navy px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Apply Now
                </motion.a>
                <motion.a
                  href="/contact"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-navy transition-all duration-300 inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Us
                </motion.a>
              </div>
            </motion.div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
