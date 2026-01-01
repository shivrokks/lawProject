

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks/use-translation";

export default function CourtGuide() {
  const t = useTranslation();

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-2">
      <div className="grid gap-4 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t.courtGuide.rulesTitle}</CardTitle>
            <CardDescription>
              {t.courtGuide.rulesDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="district">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="district">{t.courtGuide.districtCourtTab}</TabsTrigger>
                <TabsTrigger value="high">{t.courtGuide.highCourtTab}</TabsTrigger>
                <TabsTrigger value="supreme">{t.courtGuide.supremeCourtTab}</TabsTrigger>
              </TabsList>
              <TabsContent value="district" className="pt-4">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>{t.courtGuide.filingTitle}</AccordionTrigger>
                    <AccordionContent>
                      {t.courtGuide.filingContent}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>{t.courtGuide.proceedingsTitle}</AccordionTrigger>
                    <AccordionContent>
                      {t.courtGuide.proceedingsContent}
                    </AccordionContent>
                  </AccordionItem>
                   <AccordionItem value="item-3">
                    <AccordionTrigger>{t.courtGuide.jurisdictionTitle}</AccordionTrigger>
                    <AccordionContent>
                     {t.courtGuide.jurisdictionContent}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
              <TabsContent value="high" className="pt-4">
                 <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>{t.courtGuide.appellateJurisdictionTitle}</AccordionTrigger>
                    <AccordionContent>
                      {t.courtGuide.appellateJurisdictionContent}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>{t.courtGuide.lawyersConductTitle}</AccordionTrigger>
                    <AccordionContent>
                      {t.courtGuide.lawyersConductContent}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
              <TabsContent value="supreme" className="pt-4">
                 <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>{t.courtGuide.slpTitle}</AccordionTrigger>
                    <AccordionContent>
                     {t.courtGuide.slpContent}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>{t.courtGuide.courtLanguageTitle}</AccordionTrigger>
                    <AccordionContent>
                      {t.courtGuide.courtLanguageContent}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.courtGuide.dressCodeTitle}</CardTitle>
          <CardDescription>
            {t.courtGuide.dressCodeDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <h4 className="font-semibold mb-2">{t.courtGuide.advocatesMen}</h4>
                <p className="text-sm text-muted-foreground">
                    {t.courtGuide.advocatesMenDesc}
                </p>
            </div>
             <div>
                <h4 className="font-semibold mb-2">{t.courtGuide.advocatesWomen}</h4>
                <p className="text-sm text-muted-foreground">
                    {t.courtGuide.advocatesWomenDesc}
                </p>
            </div>
             <div>
                <h4 className="font-semibold mb-2">{t.courtGuide.judges}</h4>
                <p className="text-sm text-muted-foreground">
                    {t.courtGuide.judgesDesc}
                </p>
            </div>
            <div>
                <h4 className="font-semibold mb-2">{t.courtGuide.lawStudents}</h4>
                <p className="text-sm text-muted-foreground">
                    {t.courtGuide.lawStudentsDesc}
                </p>
            </div>
        </CardContent>
      </Card>
       <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline">{t.courtGuide.etiquetteTitle}</CardTitle>
          <CardDescription>
            {t.courtGuide.etiquetteDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <Badge variant="default" className="bg-green-600 mt-1 shrink-0">{t.courtGuide.do}</Badge>
                    <div className="flex-1">
                        <h4 className="font-semibold">{t.courtGuide.respectTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                            {t.courtGuide.respectDesc}
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Badge variant="default" className="bg-green-600 mt-1 shrink-0">{t.courtGuide.do}</Badge>
                    <div className="flex-1">
                        <h4 className="font-semibold">{t.courtGuide.speakClearlyTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                            {t.courtGuide.speakClearlyDesc}
                        </p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Badge variant="default" className="bg-green-600 mt-1 shrink-0">{t.courtGuide.do}</Badge>
                    <div className="flex-1">
                        <h4 className="font-semibold">{t.courtGuide.composureTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                            {t.courtGuide.composureDesc}
                        </p>
                    </div>
                </div>
            </div>
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <Badge variant="destructive" className="mt-1 shrink-0">{t.courtGuide.dont}</Badge>
                     <div className="flex-1">
                        <h4 className="font-semibold">{t.courtGuide.distractionsTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                            {t.courtGuide.distractionsDesc}
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Badge variant="destructive" className="mt-1 shrink-0">{t.courtGuide.dont}</Badge>
                     <div className="flex-1">
                        <h4 className="font-semibold">{t.courtGuide.addressCounselTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                            {t.courtGuide.addressCounselDesc}
                        </p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Badge variant="destructive" className="mt-1 shrink-0">{t.courtGuide.dont}</Badge>
                     <div className="flex-1">
                        <h4 className="font-semibold">{t.courtGuide.misleadCourtTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                           {t.courtGuide.misleadCourtDesc}
                        </p>
                    </div>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
