import React, { useEffect, useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onNext?: () => void;
  hasNext?: boolean;
  allProjects?: Project[];
}

const ProjectModal: React.FC<ProjectModalProps> = ({ 
  project, 
  onClose, 
  onNext, 
  hasNext = false,
  allProjects = []
}) => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [likes, setLikes] = useState(250);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.scrollTop > 50) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    // Add scroll listener to modal content
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
      modalContent.addEventListener('scroll', handleScroll);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
      if (modalContent) {
        modalContent.removeEventListener('scroll', handleScroll);
      }
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    const fallbackUrls: { [key: string]: string } = {
      '/images/portfolio/web-ecommerce-platform.jpg': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=800&fit=crop',
      '/images/portfolio/web-saas-dashboard.jpg': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop',
      '/images/portfolio/web-learning-management.jpg': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=800&fit=crop',
      '/images/portfolio/web-real-estate-portal.jpg': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=800&fit=crop',
      '/images/portfolio/web-healthcare-system.jpg': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=800&fit=crop',
      '/images/portfolio/web-trading-platform.jpg': 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=800&fit=crop',
      '/images/portfolio/web-event-management.jpg': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=800&fit=crop',
      '/images/portfolio/web-project-management.jpg': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=800&fit=crop',
      '/images/portfolio/web-cms.jpg': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop',
      '/images/portfolio/web-social-network.jpg': 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=800&fit=crop',
      '/images/portfolio/mob-fitness-app.jpg': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop',
      '/images/portfolio/mob-food-delivery-app.jpg': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=800&fit=crop',
      '/images/portfolio/mob-banking-app.jpg': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=800&fit=crop',
      '/images/portfolio/dig-seo-campaign.jpg': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop',
      '/images/portfolio/dig-social-media-marketing.jpg': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=800&fit=crop',
      '/images/portfolio/dig-ppc-campaign.jpg': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop',
      '/images/portfolio/dig-content-marketing.jpg': 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=800&fit=crop',
      '/images/portfolio/dig-influencer-platform.jpg': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=800&fit=crop',
      '/images/portfolio/dig-email-marketing.jpg': 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&h=800&fit=crop',
      '/images/portfolio/brd-tech-startup-branding.jpg': 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=800&fit=crop',
      '/images/portfolio/brd-restaurant-branding.jpg': 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=800&fit=crop',
      '/images/portfolio/brd-fashion-brand-campaign.jpg': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=800&fit=crop',
      '/images/portfolio/brd-corporate-rebranding.jpg': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop',
      '/images/portfolio/brd-luxury-hotel-branding.jpg': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=800&fit=crop',
    };
    
    const fallbackUrl = fallbackUrls[target.src.split(window.location.origin)[1]] || 'https://placehold.co/800x800/1e293b/84cc16?text=Project+Image';
    target.src = fallbackUrl;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web-development':
        return 'bi-code-slash';
      case 'mobile-development':
        return 'bi-phone';
      case 'digital-marketing':
        return 'bi-graph-up-arrow';
      case 'branding':
        return 'bi-palette';
      default:
        return 'bi-folder';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'web-development':
        return 'Web Development';
      case 'mobile-development':
        return 'Mobile Development';
      case 'digital-marketing':
        return 'Digital Marketing';
      case 'branding':
        return 'Branding';
      default:
        return 'Project';
    }
  };

  const handleStartSimilar = () => {
    const phoneNumber = '+447756183484';
    const message = `Hello! I'm interested in starting a similar project like "${project.title}" (${getCategoryName(project.category)}). Can we discuss the details?`;
    const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleViewWebsite = () => {
    if (project.liveUrl) {
      window.open(project.liveUrl, '_blank');
    }
  };

  const handleViewCode = () => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank');
    }
  };

  const shouldShowViewWebsite = () => {
    return project.category === 'web-development' && project.liveUrl;
  };

  const shouldShowViewCode = () => {
    return project.category === 'mobile-development' && project.githubUrl;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-dark-800 rounded-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto border border-dark-700 flex flex-col modal-content relative">
        {/* Top Scroll Indicator */}
        {showScrollIndicator && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex flex-col items-center animate-bounce">
              <div className="bg-dark-900/90 backdrop-blur-sm rounded-full p-3 border border-lime-400/50 shadow-lg">
                <i className="bi bi-chevron-down text-lime-400 text-xl"></i>
              </div>
              <span className="text-sm text-lime-400 mt-2 bg-dark-900/90 backdrop-blur-sm px-3 py-1 rounded-full border border-lime-400/30">
                Scroll down for more details
              </span>
            </div>
          </div>
        )}

        {/* Header - Square Image */}
        <div className="relative h-96 sm:h-[500px] lg:h-[600px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover rounded-t-2xl"
            onError={handleImageError}
          />
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 bg-dark-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-dark-900 transition-colors shadow-lg border border-dark-600 hover:border-lime-400"
          >
            <i className="bi bi-x-lg text-lg"></i>
          </button>
          <div className="absolute bottom-6 left-6 flex items-center space-x-2">
            <span className="px-4 py-2 bg-lime-500/20 text-lime-400 text-base rounded-full flex items-center backdrop-blur-sm border border-lime-400/30">
              <i className={`${getCategoryIcon(project.category)} mr-2`}></i>
              {getCategoryName(project.category)}
            </span>
          </div>
          
          {/* Like Button */}
          <div className="absolute bottom-6 right-6 flex items-center space-x-2">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 backdrop-blur-sm ${
                isLiked 
                  ? 'bg-red-500/20 text-red-400 border border-red-500/50' 
                  : 'bg-dark-900/80 text-gray-400 border border-dark-600 hover:text-red-400 hover:border-red-500/50'
              }`}
            >
              <i className={`bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'} text-xl`}></i>
              <span className="text-base font-medium">{likes}</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {project.title}
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Technologies Used</h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-dark-700 text-gray-300 rounded-full text-base border border-dark-600 hover:border-lime-400/50 hover:text-lime-400 transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Key Features</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {project.features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-lime-400 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-300 text-base">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            {/* Start Similar Button */}
            <button
              onClick={handleStartSimilar}
              className="flex items-center justify-center px-8 py-4 bg-lime-500 text-dark-900 font-semibold rounded-lg hover:bg-lime-400 transition-colors text-lg"
            >
              <i className="bi bi-whatsapp mr-3 text-xl"></i>
              Start Similar Project
            </button>

            {/* View Website Button (for web development) */}
            {shouldShowViewWebsite() && (
              <button
                onClick={handleViewWebsite}
                className="flex items-center justify-center px-8 py-4 border-2 border-lime-400 text-lime-400 font-semibold rounded-lg hover:bg-lime-400 hover:text-dark-900 transition-colors text-lg"
              >
                <i className="bi bi-globe mr-3 text-xl"></i>
                View Website
              </button>
            )}

            {/* View Code Button (for mobile development) */}
            {shouldShowViewCode() && (
              <button
                onClick={handleViewCode}
                className="flex items-center justify-center px-8 py-4 border-2 border-lime-400 text-lime-400 font-semibold rounded-lg hover:bg-lime-400 hover:text-dark-900 transition-colors text-lg"
              >
                <i className="bi bi-github mr-3 text-xl"></i>
                View Code
              </button>
            )}

            {/* Next Button */}
            {hasNext && onNext && (
              <button
                onClick={onNext}
                className="flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-400 transition-colors text-lg"
              >
                <i className="bi bi-arrow-right mr-3 text-xl"></i>
                Next Project
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
