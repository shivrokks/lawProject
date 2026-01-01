"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { simulateWitnessBehavior, type SimulateWitnessBehaviorOutput } from "@/ai/flows/simulate-witness-behavior";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
    confidence: z.number().min(0).max(1),
    aggression: z.number().min(0).max(1),
    nervousness: z.number().min(0).max(1),
    truthfulness: z.number().min(0).max(1),
    expertise: z.string().min(3, { message: "Expertise must be at least 3 characters."}),
    culturalContext: z.string().min(3, { message: "Context must be at least 3 characters."}),
    question: z.string().min(10, { message: "Question must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export default function WitnessSim() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulateWitnessBehaviorOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      confidence: 0.5,
      aggression: 0.5,
      nervousness: 0.5,
      truthfulness: 0.5,
      expertise: "Layperson",
      culturalContext: "Urban Indian",
      question: "",
    },
  });

  async function onSubmit(values: FormData) {
    setLoading(true);
    setResult(null);
    try {
      const res = await simulateWitnessBehavior(values);
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to simulate witness. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const confidenceValue = form.watch('confidence');
  const aggressionValue = form.watch('aggression');
  const nervousnessValue = form.watch('nervousness');

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Witness AI Simulator</CardTitle>
        <CardDescription>Manually configure the emotional state of the witness for specific training scenarios.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
                <FormLabel>Confidence: {Math.round(confidenceValue * 10)}/10</FormLabel>
                <Slider defaultValue={[0.5]} max={1} step={0.1} onValueChange={(v) => form.setValue('confidence', v[0])} />
            </div>
             <div className="space-y-2">
                <FormLabel>Aggression: {aggressionValue > 0.6 ? 'Assertive' : aggressionValue < 0.4 ? 'Passive' : 'Neutral'}</FormLabel>
                <Slider defaultValue={[0.5]} max={1} step={0.01} onValueChange={(v) => form.setValue('aggression', v[0])} />
            </div>
             <div className="space-y-2">
                <FormLabel>Nervousness: {nervousnessValue > 0.6 ? 'Anxious' : nervousnessValue < 0.4 ? 'Calm' : 'Neutral'}</FormLabel>
                <Slider defaultValue={[0.5]} max={1} step={0.01} onValueChange={(v) => form.setValue('nervousness', v[0])} />
            </div>
             <div className="space-y-2">
                <FormLabel>Truthfulness: {(form.watch('truthfulness')*100).toFixed(0)}%</FormLabel>
                <Slider defaultValue={[0.5]} max={1} step={0.01} onValueChange={(v) => form.setValue('truthfulness', v[0])} />
            </div>
            <FormField control={form.control} name="expertise" render={({ field }) => ( <FormItem><FormLabel>Expertise</FormLabel><FormControl><Input placeholder="e.g., Forensic Accountant" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="culturalContext" render={({ field }) => ( <FormItem><FormLabel>Cultural Context</FormLabel><FormControl><Input placeholder="e.g., Rural, first-generation educated" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="question" render={({ field }) => ( <FormItem><FormLabel>Question for Witness</FormLabel><FormControl><Textarea placeholder="Ask the witness a question..." {...field} /></FormControl><FormMessage /></FormItem> )} />
            
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Simulate Response
            </Button>
          </form>
        </Form>
        {result && (
            <div className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-headline">Witness Response</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="italic text-muted-foreground">"{result.witnessResponse}"</p>
                    </CardContent>
                </Card>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
