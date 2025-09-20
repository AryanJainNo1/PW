import React from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Code, Heart, Shield } from 'lucide-react';

const Projects = ({ projects }) => {
  const getProjectIcon = (projectName) => {
    if (projectName.toLowerCase().includes('sanjeevani')) {
      return <Heart className="h-6 w-6 text-red-500" />;
    }
    if (projectName.toLowerCase().includes('wealth')) {
      return <Shield className="h-6 w-6 text-green-600" />;
    }
    return <Code className="h-6 w-6 text-blue-600" />;
  };

  const getProjectGradient = (projectName) => {
    if (projectName.toLowerCase().includes('sanjeevani')) {
      return 'from-red-100 to-pink-100';
    }
    if (projectName.toLowerCase().includes('wealth')) {
      return 'from-green-100 to-emerald-100';
    }
    return 'from-blue-100 to-purple-100';
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50/80 via-blue-50/20 to-white relative">
      {/* Glassmorphism background elements */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-red-200/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-20 w-80 h-80 bg-green-200/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Featured <span className="font-bold">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Showcasing innovative solutions that make a difference in people's lives
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={project.id} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white/70 backdrop-blur-lg border border-white/20">
              <div className={`h-2 bg-gradient-to-r ${getProjectGradient(project.name)}`}></div>
              
              <CardHeader className="p-0">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 backdrop-blur-sm text-gray-900 shadow-md border border-white/30">
                      {project.status}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white/80 backdrop-blur-lg rounded-full p-2 shadow-lg border border-white/30">
                      {getProjectIcon(project.name)}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">{project.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {project.category}
                      </Badge>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-3">
                      {project.description}
                    </p>
                    
                    {/* Challenge → Solution → Impact */}
                    <div className="space-y-3 mb-4">
                      <div className="bg-red-50/50 rounded-lg p-3 border-l-4 border-red-400">
                        <h4 className="font-semibold text-red-800 text-sm mb-1">Challenge</h4>
                        <p className="text-red-700 text-sm">{project.challenge}</p>
                      </div>
                      <div className="bg-blue-50/50 rounded-lg p-3 border-l-4 border-blue-400">
                        <h4 className="font-semibold text-blue-800 text-sm mb-1">Solution</h4>
                        <p className="text-blue-700 text-sm">{project.solution}</p>
                      </div>
                      <div className="bg-green-50/50 rounded-lg p-3 border-l-4 border-green-400">
                        <h4 className="font-semibold text-green-800 text-sm mb-1">Impact</h4>
                        <p className="text-green-700 text-sm font-medium">{project.impact}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white group shadow-lg"
                      onClick={() => console.log(`View ${project.name} project`)}
                    >
                      View Case Study
                      <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">More projects coming soon...</p>
          <Button 
            variant="outline" 
            className="px-8 py-3"
            onClick={() => console.log('View all projects')}
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;