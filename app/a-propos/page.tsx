'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Briefcase, GraduationCap } from 'lucide-react';

export default function APropos() {
  const skills = [
    'React', 'Next.js', 'TypeScript', 'JavaScript',
    'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL',
    'MongoDB', 'Git', 'Docker', 'AWS'
  ];

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">À Propos de Moi</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 text-center mb-12">
            Développeur passionné par la création d'expériences web exceptionnelles
          </p>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <User className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">Mon Parcours</h2>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Développeur web avec plusieurs années d'expérience dans la création d'applications web modernes et performantes.
                    Je suis passionné par les nouvelles technologies et j'aime relever des défis techniques complexes.
                    Mon approche est centrée sur l'utilisateur, la qualité du code et les meilleures pratiques de développement.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">Expérience</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">Développeur Full Stack</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">2022 - Présent</p>
                      <p className="text-slate-600 dark:text-slate-400 mt-2">
                        Développement d'applications web complexes avec React, Next.js et Node.js.
                        Collaboration avec des équipes multidisciplinaires pour livrer des solutions de qualité.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Développeur Frontend</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">2020 - 2022</p>
                      <p className="text-slate-600 dark:text-slate-400 mt-2">
                        Création d'interfaces utilisateur modernes et réactives.
                        Optimisation des performances et amélioration de l'expérience utilisateur.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="h-6 w-6 text-slate-700 dark:text-slate-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold mb-4">Compétences Techniques</h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
