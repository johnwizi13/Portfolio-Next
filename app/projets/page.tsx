'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

export default function Projets() {
  const projects = [
    {
      id: 1,
      title: 'Plateforme E-commerce',
      description: 'Application de commerce électronique complète avec panier, paiement sécurisé et gestion des commandes.',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'Tableau de Bord Analytics',
      description: 'Dashboard interactif avec visualisation de données en temps réel et rapports personnalisables.',
      technologies: ['React', 'D3.js', 'Node.js', 'MongoDB'],
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'Application de Gestion de Tâches',
      description: 'Outil collaboratif de gestion de projets avec système de notifications et tableaux Kanban.',
      technologies: ['Next.js', 'Tailwind CSS', 'Supabase', 'WebSocket'],
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'Blog Personnel',
      description: 'Plateforme de blog moderne avec système de commentaires, recherche avancée et optimisation SEO.',
      technologies: ['Next.js', 'MDX', 'Prisma', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 5,
      title: 'API REST Service',
      description: 'API RESTful complète avec authentification JWT, documentation Swagger et tests automatisés.',
      technologies: ['Node.js', 'Express', 'JWT', 'Jest'],
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'Application Mobile Hybrid',
      description: 'Application cross-platform avec fonctionnalités offline-first et synchronisation cloud.',
      technologies: ['React Native', 'TypeScript', 'Firebase', 'Redux'],
      image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Mes Projets</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 text-center mb-12 max-w-2xl mx-auto">
          Découvrez une sélection de mes réalisations récentes
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-700">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 flex-1">
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 flex-1">
                    <Github className="h-4 w-4" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
