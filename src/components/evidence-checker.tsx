"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { validateEvidenceAdmissibility, type ValidateEvidenceAdmissibilityOutput } from "@/ai/flows/validate-evidence-admissibility";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  evidenceDetails: z.string().min(20, {
    message: "Evidence details must be at least 20 characters.",
  }),
});

export default function EvidenceChecker() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ValidateEvidenceAdmissibilityOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      evidenceDetails: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const res = await validateEvidenceAdmissibility(values);
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to validate evidence. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Evidence Admissibility Checker</CardTitle>
        <CardDescription>AI-powered validation against the Indian Evidence Act.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="evidenceDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Evidence Details</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., An audio recording of a phone call between the accused and a witness, recorded without consent..."
                      className="h-32"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Validate Evidence
            </Button>
          </form>
        </Form>

        {result && (
          <div className="mt-6 space-y-4">
            <h3 className="font-semibold text-lg font-headline">Analysis Result</h3>
            <div className="flex items-center gap-2">
              <span className="font-medium">Admissibility:</span>
              <Badge variant={result.isAdmissible ? "default" : "destructive"} className={result.isAdmissible ? 'bg-green-600' : ''}>
                {result.isAdmissible ? "Likely Admissible" : "Likely Inadmissible"}
              </Badge>
            </div>
            <Card>
              <CardHeader className="p-4">
                <CardTitle className="text-base font-headline">Reasoning</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm">{result.reasoning}</CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                 <CardHeader className="p-4">
                    <CardTitle className="text-base font-headline">Relevant Sections</CardTitle>
                 </CardHeader>
                 <CardContent className="p-4 pt-0 space-y-1 flex flex-wrap gap-2">
                    {result.relevantSections.map((section, i) => <Badge key={i} variant="secondary">{section}</Badge>)}
                 </CardContent>
              </Card>
              <Card>
                 <CardHeader className="p-4">
                    <CardTitle className="text-base font-headline">Relevant Rulings</CardTitle>
                 </CardHeader>
                 <CardContent className="p-4 pt-0 text-sm space-y-1">
                     {result.relevantRulings.map((ruling, i) => <div key={i}>- {ruling}</div>)}
                 </CardContent>
              </Card>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
