import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = ({ experience, education }) => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50/80 via-purple-50/20 to-white relative">
      {/* Glassmorphism background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-indigo-200/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Experience & <span className="font-bold">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            My professional experience and educational background
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <Briefcase className="h-6 w-6 text-blue-600" />
              <h3 className="text-2xl font-semibold text-gray-900">Professional Experience</h3>
            </div>
            
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-1">
                          <h4 className="text-xl font-semibold text-gray-900">{exp.title}</h4>
                          <p className="text-lg text-blue-600 font-medium">{exp.company}</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800 w-fit">
                          {exp.duration}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <Calendar className="h-6 w-6 text-green-600" />
              <h3 className="text-2xl font-semibold text-gray-900">Education</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-1">
                          <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                          <p className="text-lg text-green-600 font-medium">{edu.institution}</p>
                        </div>
                        <Badge 
                          variant={edu.status === 'Current' ? 'default' : 'secondary'}
                          className={edu.status === 'Current' ? 'bg-green-100 text-green-800' : ''}
                        >
                          {edu.duration}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          edu.status === 'Current' ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
                        }`}></div>
                        <span className={`text-sm font-medium ${
                          edu.status === 'Current' ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="mt-16 p-8 bg-white/40 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Journey Timeline</h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-300"></div>
            
            <div className="space-y-12">
              {/* Current Education */}
              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="bg-green-100/80 backdrop-blur-sm rounded-lg p-4 border border-green-200/50 shadow-lg">
                    <h4 className="font-semibold text-green-800">Current Studies</h4>
                    <p className="text-green-600">High School Senior at JPGS</p>
                    <p className="text-sm text-green-500">2024 - 2026</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                <div className="flex-1 pl-8"></div>
              </div>

              {/* Plaksha YTS Program */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-lg"></div>
                <div className="flex-1 pl-8">
                  <div className="bg-purple-100/80 backdrop-blur-sm rounded-lg p-4 border border-purple-200/50 shadow-lg">
                    <h4 className="font-semibold text-purple-800">Young Technology Scholars</h4>
                    <p className="text-purple-600">Plaksha University</p>
                    <p className="text-sm text-purple-500">June 9-22, 2024</p>
                  </div>
                </div>
              </div>

              {/* Ashoka YSP Program */}
              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="bg-indigo-100/80 backdrop-blur-sm rounded-lg p-4 border border-indigo-200/50 shadow-lg">
                    <h4 className="font-semibold text-indigo-800">Young Scholars Program</h4>
                    <p className="text-indigo-600">Ashoka University</p>
                    <p className="text-sm text-indigo-500">May 27-31, 2024</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-white shadow-lg"></div>
                <div className="flex-1 pl-8"></div>
              </div>

              {/* AWS Internship */}
              <div className="relative flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
                <div className="flex-1 pl-8">
                  <div className="bg-blue-100/80 backdrop-blur-sm rounded-lg p-4 border border-blue-200/50 shadow-lg">
                    <h4 className="font-semibold text-blue-800">AWS AI Internship</h4>
                    <p className="text-blue-600">Amazon Web Services</p>
                    <p className="text-sm text-blue-500">July - August 2023</p>
                  </div>
                </div>
              </div>

              {/* Previous Education */}
              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="bg-gray-100/80 backdrop-blur-sm rounded-lg p-4 border border-gray-200/50 shadow-lg">
                    <h4 className="font-semibold text-gray-800">Secondary Education</h4>
                    <p className="text-gray-600">Jayshree Periwal International School</p>
                    <p className="text-sm text-gray-500">2022 - 2024</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-400 rounded-full border-4 border-white shadow-lg"></div>
                <div className="flex-1 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;