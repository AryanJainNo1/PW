import React from 'react';
import { ArrowDown, Download, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Hero = ({ data }) => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openLinkedIn = () => {
    window.open(`https://${data.linkedin}`, '_blank');
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50/30 to-white relative overflow-hidden">
      {/* Glassmorphism background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-100/10 to-purple-100/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                Available for New Opportunities
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-light text-gray-900 leading-tight">
                Hi, I'm{' '}
                <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {data.name}
                </span>
                {' '}– Web Developer, AI Innovator & Builder
              </h1>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Turning ideas into intelligent solutions with Python, AI, and full-stack development
              </p>
              <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">
                From leading IT operations to building innovative projects, I create technology that solves real-world problems and makes a meaningful impact.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToAbout}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
              >
                View My Work
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open(`mailto:${data.email}`)}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Hire Me
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => console.log('Download resume')}
                className="border-blue-300 text-blue-700 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Download Resume
                <Download className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Open to opportunities</span>
              </div>
              <div>📍 {data.location}</div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
              <img
                src={data.profileImage}
                alt={data.name}
                className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white/20 backdrop-blur-lg rounded-2xl shadow-lg p-4 animate-bounce border border-white/30">
              <div className="text-2xl">💻</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur-lg rounded-2xl shadow-lg p-4 animate-bounce border border-white/30" style={{animationDelay: '1s'}}>
              <div className="text-2xl">🚀</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;