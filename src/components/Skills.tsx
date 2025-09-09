import React from 'react';

const Skills: React.FC = () => {
  const experiences = [
    {
      company: 'TechForward Solutions',
      years: '3 Years',
      title: 'Senior Full Stack Developer',
      period: '2021 - 2024',
      icon: 'bi-code-slash',
      color: 'lime',
      responsibilities: [
        'Develop and maintain enterprise web applications using React, Node.js, and TypeScript',
        'Design and implement RESTful APIs and microservices architecture',
        'Collaborate with cross-functional teams to deliver high-quality software solutions',
        'Conduct code reviews and mentor junior developers on best practices'
      ],
      achievements: [
        'Led development of 15+ enterprise applications serving 100K+ daily users',
        'Improved application performance by 40% through code optimization and caching strategies'
      ]
    },
    {
      company: 'MobileFirst Innovations',
      years: '2 Years',
      title: 'Mobile App Development Lead',
      period: '2019 - 2021',
      icon: 'bi-phone',
      color: 'primary',
      responsibilities: [
        'Lead mobile app development projects using React Native and Flutter frameworks',
        'Coordinate with UI/UX designers to implement pixel-perfect mobile interfaces',
        'Manage app store submissions and ensure compliance with platform guidelines',
        'Implement automated testing and CI/CD pipelines for mobile applications'
      ],
      achievements: [
        'Delivered 8 mobile applications with 500K+ combined downloads and 4.5+ star ratings',
        'Reduced app crash rates by 60% through comprehensive testing and monitoring protocols'
      ]
    },
    {
      company: 'Digital Growth Agency',
      years: '2.5 Years',
      title: 'Digital Marketing Strategist',
      period: '2018 - 2021',
      icon: 'bi-graph-up-arrow',
      color: 'lime',
      responsibilities: [
        'Develop and execute comprehensive digital marketing strategies for diverse clients',
        'Manage multi-platform advertising campaigns across Google Ads, Facebook, and LinkedIn',
        'Analyze campaign performance data and optimize for maximum ROI',
        'Create detailed marketing reports and present insights to stakeholders'
      ],
      achievements: [
        'Managed $2M+ in ad spend achieving average 350% ROAS across all campaigns',
        'Increased organic traffic by 400% through strategic SEO optimization and content marketing'
      ]
    },
    {
      company: 'Creative Brand Studio',
      years: '3.5 Years',
      title: 'Brand Design Director',
      period: '2017 - 2021',
      icon: 'bi-palette',
      color: 'primary',
      responsibilities: [
        'Lead brand identity design projects from concept to final implementation',
        'Collaborate with clients to understand brand vision and translate into visual identity',
        'Oversee design teamand ensure consistent brand application across all touchpoints',
        'Develop comprehensive brand guidelines and design system documentation'
      ],
      achievements: [
        'Created brand identities for 50+ companies resulting in average 80% increase in brand recognition',
        'Led rebranding projects that generated 45% average increase in client sales within 6 months'
      ]
    },
  ];

  return (
    <section id="skills" className="py-20 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            My <span className="text-lime-400">Experiences</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A decade of professional experience across leading companies, 
            delivering exceptional results and driving innovation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="bg-dark-900 rounded-2xl p-8 border border-dark-700 hover:border-lime-400/30 transition-all duration-300 group animate-continuous-float"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 animate-continuous-glow ${
                    experience.color === 'lime' ? 'bg-lime-500/20' : 'bg-primary-500/20'
                  }`}>
                    <i className={`${experience.icon} text-2xl ${
                      experience.color === 'lime' ? 'text-lime-400' : 'text-primary-400'
                    }`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-lime-400 transition-colors">
                      {experience.company}
                    </h3>
                    <p className="text-gray-400 text-sm">{experience.period}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium animate-pulse ${
                    experience.color === 'lime' 
                      ? 'bg-lime-500/20 text-lime-400' 
                      : 'bg-primary-500/20 text-primary-400'
                  }`}>
                    {experience.years}
                  </span>
                </div>
              </div>

              {/* Job Title */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-2">
                  {experience.title}
                </h4>
              </div>

              {/* Job Responsibilities */}
              <div className="mb-6">
                <h5 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide">
                  Job Responsibilities
                </h5>
                <ul className="space-y-2">
                  {experience.responsibilities.map((responsibility, responsibilityIndex) => (
                    <li key={responsibilityIndex} className="flex items-start">
                      <div className={`w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${
                        experience.color === 'lime' ? 'bg-lime-400' : 'bg-primary-400'
                      }`}></div>
                      <span className="text-gray-300 text-sm leading-relaxed">
                        {responsibility}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Achievements */}
              <div>
                <h5 className="text-sm font-medium text-lime-400 mb-3 uppercase tracking-wide">
                  Key Achievements
                </h5>
                <ul className="space-y-2">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="flex items-start">
                      <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 bg-lime-400"></div>
                      <span className="text-gray-200 text-sm leading-relaxed font-medium">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">
            Core <span className="text-lime-400">Technologies</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'MongoDB',
              'PostgreSQL', 'AWS', 'Docker', 'Git', 'Figma', 'Adobe Creative Suite',
              'Google Analytics', 'Facebook Ads', 'WordPress', 'Shopify'
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-dark-700 text-gray-300 rounded-full border border-dark-600 hover:border-lime-400/50 hover:text-lime-400 transition-all duration-200 animate-continuous-float"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
