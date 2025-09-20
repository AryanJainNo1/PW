import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Mail, Award } from 'lucide-react';

const About = ({ data }) => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            About <span className="font-bold">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I'm passionate about creating technology that solves real problems and makes a positive impact. 
            When I'm not coding, I'm exploring new AI breakthroughs, learning about entrepreneurship, 
            or working on side projects that could change how we interact with technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          <Card className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600">{data.personal.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Location</p>
                    <p className="text-gray-600">{data.personal.location}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Languages */}
          <Card className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Languages</h3>
              <div className="space-y-3">
                {data.skills.languages.map((lang, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700">{lang.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {lang.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Award className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Certifications</h3>
              </div>
              <div className="space-y-3">
                {data.certifications.map((cert, index) => (
                  <div key={index} className="border-l-2 border-blue-200 pl-4">
                    <p className="font-medium text-gray-900 text-sm">{cert.name}</p>
                    <p className="text-gray-600 text-xs">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Education Timeline */}
        <div className="bg-white/40 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-xl">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Education Journey</h3>
          <div className="space-y-6">
            {data.education.map((edu, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className={`w-4 h-4 rounded-full ${
                    edu.status === 'Current' ? 'bg-blue-600 animate-pulse' : 'bg-gray-400'
                  }`}></div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{edu.institution}</h4>
                      <p className="text-gray-600">{edu.degree}</p>
                    </div>
                    <div className="mt-2 sm:mt-0">
                      <Badge variant={edu.status === 'Current' ? 'default' : 'secondary'}>
                        {edu.duration}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;