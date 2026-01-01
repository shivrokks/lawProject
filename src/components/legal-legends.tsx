"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslation } from '@/hooks/use-translation';

const legalLegendsData = [
  {
    id: 1,
    name: 'Dr. B. R. Ambedkar',
    lifespan: '(1891–1956)',
    key: 'ambedkar',
    imageUrl: '/images/legends/ambedkar.jpeg',
    aiHint: 'portrait man'
  },
  {
    id: 2,
    name: 'Justice H.R. Khanna',
    lifespan: '(1912–2008)',
    key: 'khanna',
    imageUrl: '/images/legends/khanna.jpeg',
    aiHint: 'portrait judge'
  },
  {
    id: 3,
    name: 'Fali S. Nariman',
    lifespan: '(1929–2024)',
    key: 'faliNariman',
    imageUrl: '/images/legends/faliNariman.jpeg',
    aiHint: 'portrait lawyer'
  },
   {
    id: 4,
    name: 'Nani Palkhivala',
    lifespan: '(1920–2002)',
    key: 'palkhivala',
    imageUrl: '/images/legends/palkhivala.jpeg',
    aiHint: 'portrait jurist'
  },
  {
    id: 5,
    name: 'Indira Jaising',
    lifespan: '(born 1940)',
    key: 'jaising',
    imageUrl: '/images/legends/jaising.jpeg',
    aiHint: 'portrait woman activist'
  },
  {
    id: 6,
    name: 'Soli Sorabjee',
    lifespan: '(1930–2021)',
    key: 'sorabjee',
    imageUrl: '/images/legends/sorabjee.jpeg',
    aiHint: 'portrait lawyer man'
  },
  {
    id: 7,
    name: 'Ram Jethmalani',
    lifespan: '(1923–2019)',
    key: 'jethmalani',
    imageUrl: '/images/legends/jethmalani.jpeg',
    aiHint: 'portrait lawyer old'
  },
  {
    id: 8,
    name: 'Justice V.R. Krishna Iyer',
    lifespan: '(1915–2014)',
    key: 'iyer',
    imageUrl: '/images/legends/iyer.jpeg',
    aiHint: 'portrait judge man'
  },
  {
    id: 9,
    name: 'Justice P.N. Bhagwati',
    lifespan: '(1921–2017)',
    key: 'bhagwati',
    imageUrl: '/images/legends/bhagwati.jpeg',
    aiHint: 'portrait judge male'
  },
  {
    id: 10,
    name: 'Justice R.F. Nariman',
    lifespan: '(born 1956)',
    key: 'rfNariman',
    imageUrl: '/images/legends/rfNariman.jpeg',
    aiHint: 'portrait judge glasses'
  },
  {
    id: 11,
    name: 'K.K. Venugopal',
    lifespan: '(born 1931)',
    key: 'venugopal',
    imageUrl: '/images/legends/venugopal.jpeg',
    aiHint: 'portrait senior lawyer'
  },
  {
    id: 12,
    name: 'Justice Leila Seth',
    lifespan: '(1930–2017)',
    key: 'seth',
    imageUrl: '/images/legends/seth.jpeg',
    aiHint: 'portrait woman judge'
  },
  {
    id: 13,
    name: 'Upendra Baxi',
    lifespan: '(born 1938)',
    key: 'baxi',
    imageUrl: '/images/legends/baxi.jpeg',
    aiHint: 'portrait academic'
  },
  {
    id: 14,
    name: 'Justice Dipak Misra',
    lifespan: '(born 1953)',
    key: 'misra',
    imageUrl: '/images/legends/misra.jpeg',
    aiHint: 'portrait chief justice'
  },
  {
    id: 15,
    name: 'Justice Indu Malhotra',
    lifespan: '(born 1956)',
    key: 'malhotra',
    imageUrl: '/images/legends/malhotra.jpeg',
    aiHint: 'portrait woman supreme court'
  }
];


export default function LegalLegends() {
  const t = useTranslation();
  
  return (
    <div className="grid grid-cols-1 gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.legalLegends.title}</CardTitle>
          <CardDescription>{t.legalLegends.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[70vh] pr-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {legalLegendsData.map((legend) => {
                const legendContent = t.legalLegends.legends[legend.key as keyof typeof t.legalLegends.legends];

                return (
                    <Card key={legend.id} className="flex flex-col p-6 hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center gap-4 mb-4">
                        <Image
                            src={legend.imageUrl}
                            alt={`Portrait of ${legend.name}`}
                            width={96}
                            height={96}
                            className="h-24 w-24 shrink-0 rounded-full object-cover border-4 border-primary/10"
                            data-ai-hint={legend.aiHint}
                        />
                        <div className="flex-1">
                          <CardTitle className="text-xl font-headline">{legend.name}</CardTitle>
                          {legend.lifespan && <p className="text-sm text-muted-foreground">{legend.lifespan}</p>}
                        </div>
                      </div>
                      <CardContent className="p-0 flex-1 space-y-4 text-sm">
                          <p className="text-muted-foreground">{legendContent.description}</p>
                          <div className="space-y-2 pt-2 border-t border-dashed">
                             <div>
                                <h4 className="font-semibold text-foreground">{t.legalLegends.notableCasesLabel}</h4>
                                <p className="text-muted-foreground">{legendContent.notableCases}</p>
                             </div>
                              <div>
                                <h4 className="font-semibold text-foreground">{t.legalLegends.impactLabel}</h4>
                                <p className="text-muted-foreground">{legendContent.impact}</p>
                              </div>
                          </div>
                      </CardContent>
                    </Card>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
