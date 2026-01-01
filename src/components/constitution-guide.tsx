

"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "@/hooks/use-translation";

type DetailedArticle = {
    article: string;
    description: string;
};

type ConstitutionPart = {
    id: string;
    title: string;
    articles: string;
    description: string;
    detailedArticles: DetailedArticle[];
};

export default function ConstitutionGuide() {
    const t = useTranslation();
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPart, setSelectedPart] = useState<ConstitutionPart | null>(null);

    const constitutionParts = useMemo(() => t.constitutionGuide.parts, [t]);

    const handleViewMore = (part: ConstitutionPart) => {
        setSelectedPart(part);
        setIsModalOpen(true);
    };

    const filteredParts = useMemo(() => constitutionParts.filter(
        (part) =>
        part.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.articles.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (part.description && part.description.toLowerCase().includes(searchTerm.toLowerCase()))
    ), [constitutionParts, searchTerm]);

    return (
        <div className="grid grid-cols-1 gap-4 md:gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t.constitutionGuide.title}</CardTitle>
                    <CardDescription>{t.constitutionGuide.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Input 
                        placeholder={t.constitutionGuide.searchPlaceholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mb-4 max-w-sm"
                    />
                    <ScrollArea className="h-[60vh] pr-4">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredParts.length > 0 ? filteredParts.map((part) => (
                                <Card key={part.id} className="flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                    <CardHeader className="flex-1">
                                        <CardTitle className="text-lg font-headline">{part.id}: {part.title}</CardTitle>
                                        <CardDescription>{part.articles}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="pt-0">
                                        <p className="text-sm text-muted-foreground">{part.description}</p>
                                    </CardContent>
                                    <CardFooter className="pt-2">
                                        <Button
                                            variant="link"
                                            className="p-0 h-auto text-primary"
                                            onClick={() => handleViewMore(part)}
                                        >
                                            {t.constitutionGuide.viewMore}
                                        </Button>
                                    </CardFooter>
                                </Card>
                            )) : (
                                <div className="col-span-full text-center text-muted-foreground py-10">
                                    {t.constitutionGuide.noPartsFound}
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-2xl">
                    {selectedPart && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="font-headline">{selectedPart.id}: {selectedPart.title}</DialogTitle>
                                <DialogDescription>{selectedPart.articles}</DialogDescription>
                            </DialogHeader>
                            <ScrollArea className="max-h-[60vh] pr-6">
                                <div className="space-y-4">
                                    {selectedPart.detailedArticles.map((articleDetail, index) => (
                                        <div key={index} className="pb-2 border-b border-border/50 last:border-b-0">
                                            <h4 className="font-semibold">{articleDetail.article}</h4>
                                            <p className="text-sm text-muted-foreground mt-1">{articleDetail.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
