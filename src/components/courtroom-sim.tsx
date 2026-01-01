

"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, Hand, Mic, Speech, UserCheck, UserX, Wind, PlayCircle, StopCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";


const objectionTypes = [
  { name: "Hearsay", description: "Statement by a witness who did not see or hear the thing in question." },
  { name: "Leading Question", description: "A question that suggests the particular answer or contains the information the examiner is looking to have confirmed." },
  { name: "Relevance", description: "Evidence that does not pertain to the case at hand." },
  { name: "Speculation", description: "Asking the witness to guess the answer to a question." },
];

const voiceChartConfig = {
  pitch: { label: "Pitch", color: "hsl(var(--chart-1))" },
  pace: { label: "Pace", color: "hsl(var(--chart-2))" },
  fillers: { label: "Fillers", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig;


export default function CourtroomSim() {
  const t = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();
  
  const [isTrialInProgress, setIsTrialInProgress] = useState(false);
  const [voiceMetrics, setVoiceMetrics] = useState({ pitch: 0, pace: 0, fillers: 0 });
  const [bodyLanguage, setBodyLanguage] = useState({ posture: 'good' as 'good' | 'slouching', gestures: 'calm' as 'calm' | 'fidgeting' });
  const [objections, setObjections] = useState({ total: 0, successful: 0, lastFailedReason: '' });

  useEffect(() => {
    const getCameraPermission = async () => {
      // TODO: Add TensorFlow.js pose estimation logic here
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
      }
    };

    getCameraPermission();
  }, []);
  
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isTrialInProgress) {
      interval = setInterval(() => {
        setVoiceMetrics({
          pitch: Math.random() * 100,
          pace: Math.random() * 100,
          fillers: Math.random() * 100,
        });
        setBodyLanguage({
          posture: Math.random() > 0.3 ? 'good' : 'slouching',
          gestures: Math.random() > 0.4 ? 'calm' : 'fidgeting',
        });
      }, 2500);
    } else {
      setVoiceMetrics({ pitch: 0, pace: 0, fillers: 0 });
      setBodyLanguage({ posture: 'good', gestures: 'calm' });
    }
    
    return () => {
        if (interval) {
            clearInterval(interval)
        }
    };
  }, [isTrialInProgress]);

  const handleObjection = (type: string) => {
    if (!isTrialInProgress) {
      toast({
        variant: "destructive",
        title: t.courtroomSim.trialNotActive,
        description: t.courtroomSim.pleaseStartTrial,
      });
      return;
    }
    const isSuccessful = Math.random() > 0.5;
    setObjections(prev => ({
      ...prev,
      total: prev.total + 1,
      successful: isSuccessful ? prev.successful + 1 : prev.successful,
      lastFailedReason: isSuccessful ? '' : `${type}: Lacks proper legal foundation.`,
    }));
  };

  const handleStartTrial = () => {
    if (hasCameraPermission !== true) {
      toast({
        variant: "destructive",
        title: t.courtroomSim.cameraAccessRequired,
        description: t.courtroomSim.grantCameraAccess,
      });
      return;
    }
    setObjections({ total: 0, successful: 0, lastFailedReason: '' });
    setIsTrialInProgress(true);
  }

  const objectionSuccessRate = objections.total > 0 ? (objections.successful / objections.total) * 100 : 0;
  
  const renderVoiceMetric = (metric: 'pitch' | 'pace' | 'fillers', Icon: React.ElementType) => (
    <div className="flex flex-col items-center gap-1">
      <ChartContainer config={voiceChartConfig} className="h-20 w-20 mx-auto">
        <RadialBarChart
          data={[{ name: metric, value: voiceMetrics[metric] }]}
          startAngle={90}
          endAngle={-270}
          innerRadius="70%"
          outerRadius="100%"
          barSize={8}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar background dataKey="value" cornerRadius={4} fill={`var(--color-${metric})`} />
        </RadialBarChart>
      </ChartContainer>
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Icon className="h-3 w-3" />
        <span>{voiceChartConfig[metric].label}</span>
      </div>
    </div>
  );

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
      <div className="grid gap-4 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t.courtroomSim.title}</CardTitle>
            <CardDescription>
              {t.courtroomSim.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="relative">
                <video ref={videoRef} className={cn("w-full aspect-video rounded-md bg-secondary transition-all", !isTrialInProgress && "filter blur-sm")} autoPlay muted />
                
                {!isTrialInProgress && hasCameraPermission !== false && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/50 rounded-md">
                        <p className="text-lg font-semibold text-foreground mb-4">{t.courtroomSim.trialPaused}</p>
                    </div>
                )}
                 {hasCameraPermission === false && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-destructive/10 rounded-md p-4 text-center">
                        <AlertCircle className="h-10 w-10 text-destructive mb-2" />
                        <h3 className="text-lg font-semibold text-destructive">{t.courtroomSim.cameraAccessDenied}</h3>
                        <p className="text-sm text-destructive/80">
                            {t.courtroomSim.enableCamera}
                        </p>
                    </div>
                )}
             </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t.courtroomSim.evidenceScreenTitle}</CardTitle>
            <CardDescription>{t.courtroomSim.evidenceScreenDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="document-fir" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="document-fir">{t.courtroomSim.firTab}</TabsTrigger>
                <TabsTrigger value="image-cs">{t.courtroomSim.chargeSheetTab}</TabsTrigger>
                <TabsTrigger value="video-fr">{t.courtroomSim.forensicReportTab}</TabsTrigger>
              </TabsList>
              <TabsContent value="document-fir">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t.courtroomSim.firTitle}</CardTitle>
                    <CardDescription>{t.courtroomSim.firDescription}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-md text-sm">...accused was seen fleeing the scene at approximately 10:30 PM...</p>
                    <p className="text-sm text-muted-foreground">...a blunt object was reported as the potential weapon...</p>
                     <p className="text-sm text-muted-foreground">...witness states they heard a loud argument prior to the incident...</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="image-cs">
                <Card>
                   <CardHeader>
                    <CardTitle className="text-lg">{t.courtroomSim.imageEvidenceTitle}</CardTitle>
                     <CardDescription>{t.courtroomSim.imageEvidenceDescription}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Image
                      src="https://placehold.co/400x300.png"
                      alt="Charge Sheet placeholder"
                      width={400}
                      height={300}
                      className="w-full rounded-md object-cover cursor-grab"
                      data-ai-hint="crime scene"
                    />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="video-fr">
                <Card>
                   <CardHeader>
                    <CardTitle className="text-lg">{t.courtroomSim.videoForensicsTitle}</CardTitle>
                    <CardDescription>{t.courtroomSim.videoForensicsDescription}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="w-full bg-secondary aspect-video rounded-md flex items-center justify-center text-muted-foreground">
                        {t.courtroomSim.videoPlaceholder}
                     </div>
                     <div className="w-full h-2 bg-muted rounded-full relative flex items-center">
                        <div className="absolute h-full w-1/2 bg-primary rounded-full" style={{left: '20%'}}></div>
                        <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-2 border-background cursor-pointer" style={{left: '45%'}}></div>
                     </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:sticky lg:top-20">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline">{t.courtroomSim.livePerformanceTitle}</CardTitle>
            <CardDescription>
                {isTrialInProgress ? t.courtroomSim.livePerformanceDescriptionRunning : t.courtroomSim.livePerformanceDescriptionPaused}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-center gap-6">
            {isTrialInProgress ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-foreground">{t.courtroomSim.voiceMetrics}</h3>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {renderVoiceMetric('pitch', Mic)}
                    {renderVoiceMetric('pace', Wind)}
                    {renderVoiceMetric('fillers', Speech)}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-foreground">{t.courtroomSim.bodyLanguage}</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className={`flex items-center gap-2 p-2 rounded-md ${bodyLanguage.posture === 'good' ? 'bg-green-100 dark:bg-green-900/50' : 'bg-destructive/20'}`}>
                      {bodyLanguage.posture === 'good' ? <UserCheck className="h-5 w-5 text-green-700 dark:text-green-400" /> : <UserX className="h-5 w-5 text-destructive" />}
                      <span className={bodyLanguage.posture === 'good' ? 'text-green-800 dark:text-green-300' : 'text-destructive'}>
                        {bodyLanguage.posture === 'good' ? t.courtroomSim.goodPosture : t.courtroomSim.slouching}
                      </span>
                    </div>
                    <div className={`flex items-center gap-2 p-2 rounded-md ${bodyLanguage.gestures === 'calm' ? 'bg-green-100 dark:bg-green-900/50' : 'bg-destructive/20'}`}>
                      {bodyLanguage.gestures === 'calm' ? <UserCheck className="h-5 w-5 text-green-700 dark:text-green-400" /> : <Hand className="h-5 w-5 text-destructive" />}
                      <span className={bodyLanguage.gestures === 'calm' ? 'text-green-800 dark:text-green-300' : 'text-destructive'}>
                        {bodyLanguage.gestures === 'calm' ? t.courtroomSim.calmGestures : t.courtroomSim.fidgeting}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 text-foreground">{t.courtroomSim.objectionAccuracy}</h3>
                  <TooltipProvider>
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <div className="space-y-1">
                          <Progress value={objectionSuccessRate} aria-label={`${objectionSuccessRate.toFixed(0)}% success rate`} />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{objectionSuccessRate.toFixed(0)}% {t.courtroomSim.success}</span>
                            <span>{objections.successful}/{objections.total}</span>
                          </div>
                        </div>
                      </TooltipTrigger>
                      {objections.lastFailedReason && (
                        <TooltipContent>
                          <p>{t.courtroomSim.lastFailed}: {objections.lastFailedReason}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">{t.courtroomSim.raiseObjection}</h3>
                  <TooltipProvider>
                    <div className="grid grid-cols-2 gap-2">
                      {objectionTypes.map((objection) => (
                        <Tooltip key={objection.name} delayDuration={0}>
                          <TooltipTrigger asChild>
                            <Button variant="outline" onClick={() => handleObjection(objection.name)}>{objection.name}</Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{objection.description}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  </TooltipProvider>
                </div>
              </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                    <StopCircle className="h-16 w-16 text-muted-foreground/50" />
                    <p className="text-muted-foreground">{t.courtroomSim.simulationPaused}</p>
                </div>
            )}
          </CardContent>
           <CardFooter>
            {isTrialInProgress ? (
                <Button onClick={() => setIsTrialInProgress(false)} variant="destructive" className="w-full">
                    <StopCircle className="mr-2 h-4 w-4" />
                    {t.courtroomSim.endTrialButton}
                </Button>
            ) : (
                <Button onClick={handleStartTrial} className="w-full">
                    <PlayCircle className="mr-2 h-4 w-4" />
                    {t.courtroomSim.startTrialButton}
                </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
