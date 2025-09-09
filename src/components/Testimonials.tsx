import React, { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  testimonial: string;
}

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      company: 'TechStart Solutions',
      testimonial: 'Olufemi delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise transformed our business operations completely.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      company: 'Digital Dynamics',
      testimonial: 'The digital marketing campaign Olufemi created increased our online presence by 400%. His strategic approach and execution were flawless from start to finish.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      company: 'Creative Studio Pro',
      testimonial: 'Our brand identity redesign was absolutely stunning. Olufemi captured our vision perfectly and created a brand that truly represents our values and mission.'
    },
    {
      id: 4,
      name: 'David Thompson',
      company: 'FinTech Innovations',
      testimonial: 'The mobile banking app Olufemi developed is secure, user-friendly, and has received outstanding feedback from our customers. Exceptional work quality.'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      company: 'HealthCare Plus',
      testimonial: 'Our healthcare management system streamlined our operations significantly. Olufemi understood our complex requirements and delivered a perfect solution.'
    },
    {
      id: 6,
      name: 'James Wilson',
      company: 'Gourmet Bistro',
      testimonial: 'The restaurant branding and website Olufemi created brought our vision to life. Our bookings increased by 60% within the first month of launch.'
    },
    {
      id: 7,
      name: 'Amanda Foster',
      company: 'Prime Properties',
      testimonial: 'The real estate portal Olufemi built revolutionized how we showcase properties. The virtual tours and advanced search features are game-changers.'
    },
    {
      id: 8,
      name: 'Robert Kim',
      company: 'FitLife Gym',
      testimonial: 'The fitness app and branding package exceeded all expectations. Member engagement increased dramatically, and our brand now stands out in the market.'
    },
    {
      id: 9,
      name: 'Jennifer Martinez',
      company: 'EduTech Academy',
      testimonial: 'Our learning management system transformed online education delivery. Students love the interactive features and intuitive design Olufemi created.'
    },
    {
      id: 10,
      name: 'Thomas Anderson',
      company: 'InnovateTech',
      testimonial: 'From concept to launch, Olufemi guided our entire digital transformation. His expertise in both development and marketing made our startup successful.'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 4;
        return nextIndex >= testimonials.length ? 0 : nextIndex;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const nextIndex = prev + 4;
      return nextIndex >= testimonials.length ? 0 : nextIndex;
    });
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const prevIndex = prev - 4;
      return prevIndex < 0 ? Math.max(0, testimonials.length - 4) : prevIndex;
    });
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Get current 4 testimonials to display
  const currentTestimonials = testimonials.slice(currentIndex, currentIndex + 4);
  
  // If we don't have 4 testimonials, fill from the beginning
  if (currentTestimonials.length < 4) {
    const remaining = 4 - currentTestimonials.length;
    currentTestimonials.push(...testimonials.slice(0, remaining));
  }

  return (
    <section className="py-20 bg-dark-900">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            What Clients <span className="text-lime-400">Say</span>
          </h2>
          <p className="text-xl text-gray-400">
            Real feedback from satisfied clients who trusted me with their projects.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {currentTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${currentIndex}`}
                className="bg-dark-800 rounded-2xl p-6 border border-dark-700 hover:border-lime-400/30 transition-all duration-300 animate-continuous-float"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Quote Icon */}
                <div className="mb-4">
                  <i className="bi bi-quote text-2xl text-lime-400/60"></i>
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-300 leading-relaxed mb-6 text-sm line-clamp-4">
                  "{testimonial.testimonial}"
                </blockquote>

                {/* Client Info */}
                <div className="border-t border-dark-700 pt-4">
                  <h4 className="text-white font-semibold mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="text-lime-400 text-sm font-medium">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-dark-800 hover:bg-lime-500 text-gray-400 hover:text-dark-900 rounded-full transition-all duration-200 flex items-center justify-center border border-dark-700 hover:border-lime-400 shadow-lg"
            aria-label="Previous testimonials"
          >
            <i className="bi bi-chevron-left text-xl"></i>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-dark-800 hover:bg-lime-500 text-gray-400 hover:text-dark-900 rounded-full transition-all duration-200 flex items-center justify-center border border-dark-700 hover:border-lime-400 shadow-lg"
            aria-label="Next testimonials"
          >
            <i className="bi bi-chevron-right text-xl"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
