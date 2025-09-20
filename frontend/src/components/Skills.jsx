import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Database, Server, Globe, Cloud } from 'lucide-react';

const Skills = ({ skills }) => {
  const skillCategories = {
    'Backend': ['PostgreSQL', 'Node.js', 'REST APIs'],
    'Frontend': ['React', 'JavaScript'],
    'Cloud': ['AWS'],
    'Languages': ['Python']
  };

  const getSkillIcon = (category) => {
    switch (category) {
      case 'Backend':
        return <Server className="h-5 w-5 text-blue-600" />;
      case 'Frontend':
        return <Globe className="h-5 w-5 text-green-600" />;
      case 'Cloud':
        return <Cloud className="h-5 w-5 text-purple-600" />;
      case 'Languages':
        return <Database className="h-5 w-5 text-orange-600" />;
      default:
        return <Database className="h-5 w-5 text-gray-600" />;
    }
  };

  const getSkillLevel = (skillName) => {
    const skill = skills.technical.find(s => s.name === skillName);
    return skill ? skill.level : 70;
  };

  const getSkillColor = (level) => {
    if (level >= 85) return 'bg-green-500';
    if (level >= 75) return 'bg-blue-500';
    if (level >= 65) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Technical <span className="font-bold">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit for building modern web applications and solutions
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {Object.entries(skillCategories).map(([category, categorySkills]) => (
            <Card key={category} className="hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-lg border border-white/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  {getSkillIcon(category)}
                  <span>{category}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {categorySkills.map((skillName) => {
                  const level = getSkillLevel(skillName);
                  return (
                    <div key={skillName} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{skillName}</span>
                        <Badge variant="secondary" className="text-xs">
                          {level}%
                        </Badge>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${getSkillColor(level)}`}
                          style={{ width: `${level}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* All Skills Overview */}
        <div className="bg-white/40 backdrop-blur-lg rounded-2xl p-8 border border-white/30 shadow-xl">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Skills Overview</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.technical.map((skill, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-md hover:shadow-lg transition-all border border-white/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{skill.name}</span>
                  <span className="text-sm text-gray-600">{skill.level}%</span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Skills Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">7+</div>
            <div className="text-gray-600">Technologies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">2</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
            <div className="text-gray-600">Languages</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">1+</div>
            <div className="text-gray-600">Years Learning</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;