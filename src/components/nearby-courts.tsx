

"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { MapPin, AlertCircle, Loader2, Info } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { courtData, cities, type Court } from '@/lib/court-data';
import { useTranslation } from '@/hooks/use-translation';

// Haversine distance function to find distance between two lat/lng points in km
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI / 180);
}


export default function NearbyCourts() {
  const t = useTranslation();
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [nearbyCourts, setNearbyCourts] = useState<Court[]>([]);
  const [closestCity, setClosestCity] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError(t.nearbyCourts.errorUnsupported);
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
        if (loading) {
            setError(t.nearbyCourts.errorTimeout);
            setLoading(false);
        }
    }, 10000);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        clearTimeout(timer);
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        setLocation({
          latitude: userLat,
          longitude: userLng,
        });

        // Find the closest city from our mock data
        let closestDistance = Infinity;
        let city = '';
        cities.forEach(c => {
            const distance = getDistance(userLat, userLng, c.lat, c.lng);
            if(distance < closestDistance) {
                closestDistance = distance;
                city = c.name;
            }
        });
        
        setClosestCity(city);
        // Filter courts for the closest city
        const courtsInCity = courtData.filter(court => court.city === city);
        setNearbyCourts(courtsInCity);

        setLoading(false);
      },
      () => {
        clearTimeout(timer);
        setError(t.nearbyCourts.errorPermission);
        setLoading(false);
      }
    );
    
    return () => clearTimeout(timer);
  }, [loading, t]);

  const handleRequestLocation = () => {
    setLoading(true);
    setError(null);
  }

  const renderContent = () => {
     if (loading) {
      return (
        <div className="flex h-64 w-full flex-col items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">{t.nearbyCourts.loadingText}</p>
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{t.nearbyCourts.errorTitle}</AlertTitle>
          <AlertDescription>
            {error}
            <Button onClick={handleRequestLocation} variant="link" className="p-0 h-auto ml-1 text-destructive-foreground">{t.nearbyCourts.tryAgain}</Button>
          </AlertDescription>
        </Alert>
      );
    }
    
    if (location && nearbyCourts.length > 0 && closestCity) {
        return (
             <>
              <Alert className="mb-4">
                <Info className="h-4 w-4" />
                <AlertTitle>{t.nearbyCourts.demoTitle}</AlertTitle>
                <AlertDescription>
                  {t.nearbyCourts.demoDescription.replace('{city}', closestCity)}
                </AlertDescription>
              </Alert>
              <ScrollArea className="h-[60vh]">
                <div className="space-y-4">
                  {nearbyCourts.map((court) => {
                    const distance = getDistance(location.latitude, location.longitude, court.lat, court.lng);
                    return (
                        <div key={court.name} className="flex items-start gap-4 p-2 rounded-lg hover:bg-muted">
                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                            <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-semibold">{court.name}</h4>
                            <p className="text-sm text-muted-foreground">{court.address}</p>
                            <p className="text-sm font-medium">{distance.toFixed(1)} {t.nearbyCourts.distanceAway}</p>
                        </div>
                        </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </>
        )
    }

    return (
        <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>{t.nearbyCourts.noCourtsTitle}</AlertTitle>
            <AlertDescription>
                {t.nearbyCourts.noCourtsDescription}
            </AlertDescription>
        </Alert>
    );
  }

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{t.nearbyCourts.title}</CardTitle>
          <CardDescription>
            {loading 
              ? t.nearbyCourts.descriptionLoading 
              : location && closestCity
              ? t.nearbyCourts.descriptionLocated.replace('{city}', closestCity)
              : t.nearbyCourts.descriptionDefault}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderContent()}
        </CardContent>
      </Card>
    </div>
  );
}
