import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Rocket, Clock, Target } from 'lucide-react';

const CurrentWork = ({ currentWork }) => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-white relative">
      {/* Glassmorphism background elements */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-blue-200/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-20 w-80 h-80 bg-purple-200/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Rocket className="h-8 w-8 text-blue-600" />
            <h2 className="text-4xl lg:text-5xl font-light text-gray-900">
              Currently <span className="font-bold">Working On</span>
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Exciting projects and learning adventures I'm pursuing right now
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentWork.map((work, index) => {
            const getProgressColor = (progress) => {
              if (progress >= 70) return 'bg-green-500';
              if (progress >= 40) return 'bg-blue-500';
              return 'bg-orange-500';
            };

            return (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <Target className="h-6 w-6 text-blue-600 mt-1" />
                    <Badge variant="outline" className="text-xs">
                      {work.timeline}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-bold text-gray-900 leading-tight">
                    {work.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {work.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Progress</span>
                      <span className="text-sm font-bold text-gray-900">{work.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(work.progress)}`}
                        style={{ width: `${work.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    <span>Updated recently</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to collaborate on any of these projects?</p>
          <button 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Let's Work Together
          </button>
        </div>
      </div>
    </section>
  );
};

export default CurrentWork;