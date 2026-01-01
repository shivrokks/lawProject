

"use client";
import { useState, useMemo } from 'react';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { summarizeArticle, type SummarizeArticleOutput } from "@/ai/flows/summarize-article-flow";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Info, FileDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion, AnimatePresence } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { amendmentData } from '@/lib/amendment-data';
import { diff_match_patch, DIFF_DELETE, DIFF_INSERT, DIFF_EQUAL } from 'diff-match-patch';
import { useTranslation } from '@/hooks/use-translation';

const formSchema = z.object({
  articleNumber: z.string().min(1, { message: "Please enter an article number." }),
});

export default function ConstitutionExplorer() {
  const t = useTranslation();
  const timelineEvents = t.constitutionExplorer.timelineEvents;
  const [year, setYear] = useState([1950]);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [summaryResult, setSummaryResult] = useState<SummarizeArticleOutput | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<string | undefined>();
  const { toast } = useToast();

  const [selectedAmendmentId, setSelectedAmendmentId] = useState<string | null>(null);
  const [isInlineView, setIsInlineView] = useState(false);

  const selectedAmendment = amendmentData.find(a => a.id === selectedAmendmentId);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { articleNumber: "21" },
  });
  
  const selectedEvent = timelineEvents.find(event => event.year === year[0]);

  async function onSummarySubmit(values: z.infer<typeof formSchema>) {
    setLoadingSummary(true);
    setSummaryResult(null);
    try {
      const res = await summarizeArticle(values);
      setSummaryResult(res);
      setActiveAccordion("summary-result");
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: t.constitutionExplorer.anErrorOccurred,
        description: t.constitutionExplorer.failedToGenerateSummary,
      });
    } finally {
      setLoadingSummary(false);
    }
  }

  const handleDownloadSummary = () => {
    if (!summaryResult) return;
    
    // In a real implementation, this would generate and download a PDF.
    const summaryText = `
      Article ${form.getValues("articleNumber")} Summary
      
      Rights Involved:
      ${summaryResult.rightsInvolved}
      
      Key Judgments:
      ${summaryResult.keyJudgments.map(j => `- ${j.caseName}: ${j.impact}`).join('\n')}
      
      Amendments:
      ${summaryResult.amendments}
      
      Limitations & Exceptions:
      ${summaryResult.limitations}
    `;
    console.log("Downloading summary:", summaryText);
    toast({
      title: t.constitutionExplorer.downloadInitiated,
      description: t.constitutionExplorer.downloadInfo,
    });
  };

  const renderDiff = (diffs: [number, string][], type: 'original' | 'modified' | 'inline') => {
    let html = '';
    for (const [op, data] of diffs) {
      const text = data
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '<br />');
      switch (op) {
        case DIFF_INSERT:
          if (type === 'modified' || type === 'inline') {
            html += `<ins class="bg-green-100 dark:bg-green-900/50 text-green-900 dark:text-green-200 no-underline rounded px-1 py-0.5">${text}</ins>`;
          }
          break;
        case DIFF_DELETE:
          if (type === 'original' || type === 'inline') {
            html += `<del class="bg-red-100 dark:bg-red-900/50 text-red-900 dark:text-red-200 rounded px-1 py-0.5">${text}</del>`;
          }
          break;
        case DIFF_EQUAL:
          html += `<span>${text}</span>`;
          break;
      }
    }
    return { __html: html };
  };

  const getDiffs = () => {
    if (!selectedAmendment) return [];
    const dmp = new diff_match_patch();
    const diffs = dmp.diff_main(selectedAmendment.originalText, selectedAmendment.modifiedText);
    dmp.diff_cleanupSemantic(diffs);
    return diffs;
  };
  
  const diffs = getDiffs();


  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.constitutionExplorer.timelineTitle}</CardTitle>
          <CardDescription>{t.constitutionExplorer.timelineDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <div className="relative pt-4 px-2">
              <div className="absolute top-2 left-2 right-2 h-0">
                {timelineEvents.map((event) => {
                  const minYear = 1950;
                  const maxYear = 2024;
                  const percentage =
                    ((event.year - minYear) / (maxYear - minYear)) * 100;
                  return (
                    <TooltipProvider key={event.year} delayDuration={0}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => setYear([event.year])}
                            className="absolute -top-3 -translate-x-1/2 cursor-pointer text-2xl transition-transform hover:scale-125 focus:scale-125 focus:outline-none"
                            style={{ left: `${percentage}%` }}
                            aria-label={`${t.constitutionExplorer.viewEventForYear} ${event.year}`}
                          >
                            ⚖️
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            {event.year}: {event.title}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  );
                })}
              </div>
              <Slider
                value={year}
                max={2024}
                min={1950}
                step={1}
                onValueChange={setYear}
              />
            </div>
            <div className="text-center font-bold text-lg text-primary">
              {year[0]}
            </div>
          </div>
          <AnimatePresence mode="wait">
            {selectedEvent && (
              <motion.div
                key={selectedEvent.year}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-4 border-t"
              >
                <h4 className="font-semibold text-lg text-accent">{selectedEvent.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{selectedEvent.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.constitutionExplorer.diffToolTitle}</CardTitle>
          <CardDescription>{t.constitutionExplorer.diffToolDescription}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
            <Select onValueChange={setSelectedAmendmentId} value={selectedAmendmentId || ''}>
              <SelectTrigger className="w-full sm:w-[240px]">
                <SelectValue placeholder={t.constitutionExplorer.selectArticlePlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>{t.constitutionExplorer.amendedArticlesLabel}</SelectLabel>
                  {amendmentData.map(amendment => (
                    <SelectItem key={amendment.id} value={amendment.id}>
                      Article {amendment.articleNumber}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <div className="flex items-center space-x-2">
                <Switch id="inline-view" checked={isInlineView} onCheckedChange={setIsInlineView} />
                <Label htmlFor="inline-view">{t.constitutionExplorer.inlineViewLabel}</Label>
            </div>
          </div>

          {selectedAmendment ? (
            <div className="space-y-4 pt-4">
              <Card className="bg-muted/50">
                  <CardHeader className="p-4">
                    <CardTitle className="text-base">{selectedAmendment.amendmentName}</CardTitle>
                    <CardDescription>{selectedAmendment.amendmentDate}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-sm">{selectedAmendment.summary}</p>
                  </CardContent>
              </Card>
              
              {isInlineView ? (
                 <Card>
                    <CardHeader><h3 className="font-semibold">{t.constitutionExplorer.inlineComparisonTitle}</h3></CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={renderDiff(diffs, 'inline')} />
                    </CardContent>
                  </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader><h3 className="font-semibold">{t.constitutionExplorer.originalTextTitle}</h3></CardHeader>
                    <CardContent>
                       <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={renderDiff(diffs, 'original')} />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><h3 className="font-semibold">{t.constitutionExplorer.modifiedTextTitle}</h3></CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={renderDiff(diffs, 'modified')} />
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          ) : (
             <div className="flex items-center justify-center text-sm text-muted-foreground h-40">
                {t.constitutionExplorer.pleaseSelectArticle}
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.constitutionExplorer.summarizerTitle}</CardTitle>
          <CardDescription>{t.constitutionExplorer.summarizerDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSummarySubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="articleNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.constitutionExplorer.articleNumberLabel}</FormLabel>
                    <FormControl>
                      <Input placeholder={t.constitutionExplorer.articleNumberPlaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loadingSummary}>
                {loadingSummary && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t.constitutionExplorer.generateSummaryButton}
              </Button>
            </form>
          </Form>
          
          {summaryResult && (
            <div className="mt-6">
              <Accordion type="single" collapsible value={activeAccordion} onValueChange={setActiveAccordion}>
                <AccordionItem value="summary-result">
                  <AccordionTrigger className="text-lg font-headline">{t.constitutionExplorer.summaryAccordionTitle.replace('{articleNumber}', form.getValues("articleNumber"))}</AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-2">
                      <div>
                        <h4 className="font-semibold">{t.constitutionExplorer.rightsInvolved}</h4>
                        <p className="text-muted-foreground">{summaryResult.rightsInvolved}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold">{t.constitutionExplorer.keyJudgments}</h4>
                         <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                          {summaryResult.keyJudgments.map((judgment, index) => (
                            <li key={index}><strong>{judgment.caseName}:</strong> {judgment.impact}</li>
                          ))}
                        </ul>
                      </div>
                       <div>
                        <h4 className="font-semibold">{t.constitutionExplorer.amendments}</h4>
                        <p className="text-muted-foreground">{summaryResult.amendments}</p>
                      </div>
                       <div>
                        <h4 className="font-semibold">{t.constitutionExplorer.limitationsAndExceptions}</h4>
                        <p className="text-muted-foreground">{summaryResult.limitations}</p>
                      </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          )}
        </CardContent>
        {summaryResult && (
          <CardFooter>
            <Button variant="outline" onClick={handleDownloadSummary}>
              <FileDown className="mr-2 h-4 w-4" />
              {t.constitutionExplorer.downloadSummaryButton}
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
