

"use client";

import { useState } from "react";
import {
  Gavel,
  Scale,
  BotMessageSquare,
  User,
  Menu,
  MapPin,
  BookOpen,
  BookCopy,
  Landmark,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import CourtroomSim from "@/components/courtroom-sim";
import ConstitutionExplorer from "@/components/constitution-explorer";
import PerformanceAnalytics from "@/components/performance-analytics";
import Settings from "@/components/settings";
import NearbyCourts from "@/components/nearby-courts";
import CourtGuide from "@/components/court-guide";
import ConstitutionGuide from "@/components/constitution-guide";
import LegalLegends from "@/components/legal-legends";
import NyayaBot from "./nyaya-bot";
import MyAccountDialog from "./my-account-dialog";
import { ThemeToggle } from "./theme-toggle";
import { useTranslation } from "@/hooks/use-translation";

export default function Dashboard() {
  const t = useTranslation();

  const NAV_ITEMS = [
    { id: "courtroom", label: t.dashboard.nav.courtroom, icon: Gavel, component: <CourtroomSim /> },
    { id: "constitution-guide", label: t.dashboard.nav.constitutionGuide, icon: BookCopy, component: <ConstitutionGuide /> },
    { id: "constitution-explorer", label: t.dashboard.nav.constitutionExplorer, icon: Scale, component: <ConstitutionExplorer /> },
    { id: "ai-tools", label: t.dashboard.nav.aiPerformanceAnalytics, icon: Sparkles, component: <PerformanceAnalytics /> },
    { id: "courts", label: t.dashboard.nav.nearbyCourts, icon: MapPin, component: <NearbyCourts /> },
    { id: "guide", label: t.dashboard.nav.courtGuide, icon: BookOpen, component: <CourtGuide /> },
    { id: "legal-legends", label: t.dashboard.nav.legalLegends, icon: Landmark, component: <LegalLegends /> },
    { id: "settings", label: t.dashboard.nav.settings, icon: User, component: <Settings /> },
  ];

  const [activeTab, setActiveTab] = useState("courtroom");
  
  const activeItem = NAV_ITEMS.find((item) => item.id === activeTab);
  
  const NavContent = ({isSheet = false}: {isSheet?: boolean}) => (
    <nav className={`flex flex-col items-center gap-4 px-2 sm:py-5 ${isSheet ? 'pt-10' : ''}`}>
      <TooltipProvider>
        {NAV_ITEMS.map((item) => (
          <Tooltip key={item.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant={activeTab === item.id ? "secondary" : "ghost"}
                size="icon"
                className={`rounded-lg w-10 h-10 ${activeTab === item.id ? "bg-accent text-accent-foreground" : ""}`}
                onClick={() => setActiveTab(item.id)}
                aria-label={item.label}
              >
                <item.icon className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={5}>
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </nav>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <div className="flex flex-col items-center gap-4 px-2 sm:py-5">
           <div className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base">
            <Scale className="h-4 w-4 transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]"/>
            <span className="sr-only">{t.dashboard.nyayaSahayak}</span>
          </div>
        </div>
        <NavContent />
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">{t.dashboard.toggleMenu}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Select a feature to navigate.
                </SheetDescription>
              </SheetHeader>
              <NavContent isSheet={true} />
            </SheetContent>
          </Sheet>
           <h1 className="text-2xl font-headline text-primary">
            {activeItem?.label}
           </h1>
           <div className="ml-auto flex items-center gap-2">
              <ThemeToggle />
              <MyAccountDialog />
           </div>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            {activeItem?.component}
        </main>
      </div>
       <NyayaBot />
    </div>
  );
}
