
import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy, ExternalLink } from 'lucide-react';
import { Section } from '../layout/Section';

const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Lovely Professional University',
    duration: '2023 - 2027',
    details: 'CGPA: 6.7',
    icon: <GraduationCap size={24} className="text-primary" />
  },
  {
    degree: 'Intermediate',
    institution: 'Alphores Junior College',
    duration: '2020 - 2022',
    details: 'Percentage: 93.6%',
    icon: <GraduationCap size={24} className="text-primary" />
  },
  {
    degree: 'Secondary Education',
    institution: 'Ekashila High School',
    duration: '2019 - 2020',
    details: 'CGPA: 10.00',
    icon: <GraduationCap size={24} className="text-primary" />
  }
];

const CERTIFICATIONS = [
  {
    name: 'Solutions Architecture(AWS)',
    issuer: 'Forage',
    date: 'Sep 2025',
    link: 'https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_wgGyTJraWGbhZsHi8_1758522168988_completion_certificate.pdf'
  },
  {
    name: 'Prompt Engineering',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025',
    link: 'https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_014157693153288192147/1-9eb600c6-140a-4429-bf64-c75d95ebf14d.pdf'
  },
  {
    name: 'MySQL Course',
    issuer: 'E-Box',
    date: 'Jul 2025',
    link: 'https://apipro.e-box.co.in/course/previewCourseCompletionCertificate?code=a6a77f73-b323-45a2-97b9-dda6c24fee49'
  },
  {
    name: 'MongoDB Basics',
    issuer: 'MongoDB',
    date: 'Jun 2025',
    link: 'https://ti-user-certificates.s3.amazonaws.com/ae62dcd7-abdc-4e90-a570-83eccba49043/5be4b0f9-6d1d-4b88-b35b-405bb7e51222-sathya-anand-kumar-vinukonda-4e57f914-69f1-4650-9810-77fbc51dac9c-certificate.pdf'
  },
  {
    name: 'Social Networks',
    issuer: 'NPTEL',
    date: 'May 2025',
    link: 'https://drive.google.com/file/d/1X9Qq41FulO_0Gl74OeDhifL87eg9OcP8/view'
  },
  {
    name: 'Networking & Protocols',
    issuer: 'Coursera',
    date: 'Oct 2024',
    link: 'https://www.coursera.org/account/accomplishments/certificate/0ZWM0PKLFCGY'
  }
];

export const Experience = () => {
  return (
    <Section
      id="experience"
      title="Background & Experience"
      subtitle="My educational journey, certifications, and achievements."
      className="bg-surface/10"
    >
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Education Timeline */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <GraduationCap className="text-primary" size={28} />
            Education
          </h3>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-surface shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 glass">
                  {edu.icon}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6">
                  <h4 className="font-bold text-white text-lg">{edu.degree}</h4>
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-primary font-medium">
                    <span>{edu.institution}</span>
                    <span className="w-1 h-1 rounded-full bg-primary/50" />
                    <span className="text-textMuted text-sm">{edu.duration}</span>
                  </div>
                  <p className="text-sm text-textMuted">{edu.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="space-y-12">
          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Award className="text-secondary" size={28} />
              Training & Certifications
            </h3>
            <div className="grid gap-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-4 hover:border-secondary/30 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-2" />
                      <div>
                        <h4 className="text-white font-medium mb-1">{cert.name}</h4>
                        <div className="text-sm text-textMuted flex flex-wrap items-center gap-2">
                          <span className="text-secondary/90 font-medium">{cert.issuer}</span>
                          <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-textMuted/50" />
                          <span className="flex items-center gap-1">
                            <span className="text-textMuted/70">Issued</span> {cert.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-textMuted hover:text-secondary hover:bg-secondary/10 rounded-lg transition-colors shrink-0"
                        title="View Certificate"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Trophy className="text-amber-500" size={28} />
              Achievements
            </h3>
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card p-6 flex items-start gap-4 border-amber-500/20"
              >
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                  <Trophy size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-white">Hackathon Top 10</h4>
                    <span className="text-xs font-medium text-textMuted bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                      APR 2024
                    </span>
                  </div>
                  <p className="text-textMuted">
                    Secured a <span className="text-amber-500 font-bold">Top 10 position</span> in Hackathon Binary Blitz, demonstrating strong innovation.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card p-6 flex items-start gap-4 border-amber-500/20"
              >
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                  <Trophy size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white mb-2">Problem Solving</h4>
                  <p className="text-textMuted">
                    Successfully solved <span className="text-amber-500 font-bold">50+</span> data structures and algorithms problems on LeetCode, showcasing strong analytical and logical skills.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
