

"use client";

import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis, LineChart, Line } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { analyzePerformance, type AnalyzePerformanceOutput } from "@/ai/flows/analyze-performance-flow";
import { CheckCircle, AlertCircle, Target, Loader2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

// Mock data representing user's performance over last 10 sessions
const performanceHistory = [
  { session: 1, score: 55 },
  { session: 2, score: 58 },
  { session: 3, score: 62 },
  { session: 4, score: 60 },
  { session: 5, score: 65 },
  { session: 6, score: 70 },
  { session: 7, score: 72 },
  { session: 8, score: 71 },
  { session: 9, score: 75 },
  { session: 10, score: 78 },
];

export default function PerformanceAnalytics() {
  const t = useTranslation();
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState<AnalyzePerformanceOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const runAnalysis = async () => {
      setLoading(true);
      try {
        // In a real app, this data would be pulled from a user's saved session history.
        const mockPerformanceInput = {
          sessionCount: 10,
          averageObjectionRate: 0.72,
          proceduralErrors: 8,
          confidenceScore: 0.78,
          clarityScore: 0.85,
        };
        const result = await analyzePerformance(mockPerformanceInput);
        setAnalysis(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: t.performanceAnalytics.analysisFailed,
          description: t.performanceAnalytics.couldNotGenerate,
        });
      } finally {
        setLoading(false);
      }
    };
    runAnalysis();
  }, [toast, t]);

  if (loading) {
    return (
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1 grid gap-4">
                <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <Skeleton className="h-40 w-40 rounded-full" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader> <Skeleton className="h-6 w-1/2" /> </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2 grid gap-4">
                <Card>
                    <CardHeader> <Skeleton className="h-6 w-1/3" /> </CardHeader>
                    <CardContent className="space-y-4">
                       <Skeleton className="h-20 w-full" />
                       <Skeleton className="h-20 w-full" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader> <Skeleton className="h-6 w-1/3" /> </CardHeader>
                    <CardContent>
                       <Skeleton className="h-64 w-full" />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
  }

  if (!analysis) {
    return (
        <Card>
            <CardHeader><CardTitle>{t.performanceAnalytics.noAnalysis}</CardTitle></CardHeader>
            <CardContent><p>{t.performanceAnalytics.couldNotLoad}</p></CardContent>
        </Card>
    );
  }

  const overallScoreData = [{ name: 'score', value: analysis.overallScore, fill: 'hsl(var(--primary))' }];
  
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 grid gap-4 auto-rows-max">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t.performanceAnalytics.loading.overallTitle}</CardTitle>
                    <CardDescription>{t.performanceAnalytics.loading.overallDescription}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                     <ResponsiveContainer width="100%" height={200}>
                        <RadialBarChart 
                            innerRadius="70%" 
                            outerRadius="100%" 
                            data={overallScoreData} 
                            startAngle={90} 
                            endAngle={-270}
                            barSize={20}
                        >
                            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                            <RadialBar background cornerRadius={10} dataKey='value' />
                            <text 
                                x="50%" y="50%" 
                                textAnchor="middle" 
                                dominantBaseline="middle" 
                                className="fill-foreground text-4xl font-bold"
                            >
                                {`${analysis.overallScore}%`}
                            </text>
                            <text 
                                x="50%" y="65%" 
                                textAnchor="middle" 
                                dominantBaseline="middle" 
                                className="fill-muted-foreground text-sm"
                            >
                                {t.performanceAnalytics.overallScore}
                            </text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t.performanceAnalytics.loading.metricsTitle}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between p-2 bg-muted rounded-lg">
                       <span className="font-medium">{t.performanceAnalytics.objectionAccuracy}</span>
                       <span className="font-bold text-lg text-primary">72%</span>
                   </div>
                    <div className="flex items-center justify-between p-2 bg-muted rounded-lg">
                       <span className="font-medium">{t.performanceAnalytics.proceduralAdherence}</span>
                       <span className="font-bold text-lg text-primary">95%</span>
                   </div>
                    <div className="flex items-center justify-between p-2 bg-muted rounded-lg">
                       <span className="font-medium">{t.performanceAnalytics.confidenceClarity}</span>
                       <span className="font-bold text-lg text-primary">82%</span>
                   </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2 grid gap-4 auto-rows-max">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t.performanceAnalytics.loading.feedbackTitle}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-lg text-green-600 flex items-center gap-2 mb-2"><CheckCircle size={20}/>{t.performanceAnalytics.strengths}</h3>
                        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            {analysis.strengths.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-amber-600 flex items-center gap-2 mb-2"><AlertCircle size={20}/>{t.performanceAnalytics.areasForImprovement}</h3>
                         <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            {analysis.areasForImprovement.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                     <Alert className="bg-primary/10 border-primary/20">
                        <Target className="h-5 w-5 text-primary" />
                        <AlertTitle className="text-primary font-headline">{t.performanceAnalytics.suggestedFocus}</AlertTitle>
                        <AlertDescription>
                            {analysis.suggestedFocus}
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t.performanceAnalytics.loading.progressTitle}</CardTitle>
                    <CardDescription>{t.performanceAnalytics.performanceOverTimeDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={performanceHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="session" stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `S${value}`} />
                            <YAxis stroke="hsl(var(--muted-foreground))" />
                            <Tooltip 
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    borderColor: 'hsl(var(--border))'
                                }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
