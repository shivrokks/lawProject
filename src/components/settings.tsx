

"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";

export default function Settings() {
  const t = useTranslation();

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline">{t.settings.title}</CardTitle>
          <CardDescription>{t.settings.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p><strong className="text-foreground">{t.settings.retentionPolicy}</strong> {t.settings.retentionPolicyDesc}</p>
            <p><strong className="text-foreground">{t.settings.bciCompliance}</strong> {t.settings.bciComplianceDesc}</p>
            <p><strong className="text-foreground">{t.settings.biasMitigation}</strong> {t.settings.biasMitigationDesc}</p>
            <p><strong className="text-foreground">{t.settings.disclaimer}</strong> {t.settings.disclaimerDesc}
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
