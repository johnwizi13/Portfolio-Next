'use client';

import Link from 'next/link';
import { ArrowRight, Code, Palette, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-slate-100 dark:to-slate-400 bg-clip-text text-transparent">
            Bonjour, je suis wilfried Oupoh, Développeur Full-Stack.
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Je crée des expériences web modernes et performantes avec passion et précision.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/projets">
              <Button size="lg" className="gap-2">
                Voir mes projets <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Me contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Mes Compétences</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                    <Code className="h-8 w-8 text-slate-700 dark:text-slate-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Développement Frontend</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Expertise en React, Next.js, TypeScript et Tailwind CSS pour créer des interfaces utilisateur modernes et réactives.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                    <Rocket className="h-8 w-8 text-slate-700 dark:text-slate-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Développement Backend</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Maîtrise de Node.js, API REST, bases de données SQL/NoSQL et architecture cloud pour des applications robustes.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                    <Palette className="h-8 w-8 text-slate-700 dark:text-slate-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Design UI/UX</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Création d'expériences utilisateur intuitives avec un souci du détail et une approche centrée sur l'utilisateur.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à collaborer ?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Je suis toujours ouvert à de nouveaux projets et opportunités passionnantes.
          </p>
          <Link href="/contact">
            <Button size="lg" className="gap-2">
              Commençons un projet <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
