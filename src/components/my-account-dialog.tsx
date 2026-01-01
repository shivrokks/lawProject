
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Upload, Pencil, X, Check } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";

const profileSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().regex(/^\d{10}$/, 'Must be a valid 10-digit phone number'),
});

const languages = [
    { value: "en", label: "English" },
    { value: "hi", label: "Hindi (हिन्दी)" },
    { value: "ta", label: "Tamil (தமிழ்)" },
    { value: "te", label: "Telugu (తెలుగు)" },
    { value: "kn", label: "Kannada (ಕನ್ನಡ)" },
    { value: "bn", label: "Bengali (বাংলা)" },
    { value: "mr", label: "Marathi (मराठी)" },
    { value: "gu", label: "Gujarati (ગુજરાતી)" },
];

export default function MyAccountDialog() {
  const t = useTranslation();
  
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
      username: 'User',
      email: 'user@example.com',
      phone: '1234567890',
      avatar: 'https://placehold.co/100x100.png',
      gender: 'Female',
      language: 'en'
  });
  const [pendingLanguage, setPendingLanguage] = useState('en');
  
  const { toast } = useToast();

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: 'User',
      email: 'user@example.com',
      phone: '1234567890',
    },
  });
  
  useEffect(() => {
    const savedUserDataRaw = localStorage.getItem("userData");
    if (savedUserDataRaw) {
      const savedUserData = JSON.parse(savedUserDataRaw);
      setUserData(prev => ({...prev, ...savedUserData}));
      setPendingLanguage(savedUserData.language || 'en');
      profileForm.reset(savedUserData);
    }
  }, [profileForm]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const avatarDataUrl = reader.result as string;
        updateUserData("avatar", avatarDataUrl);
        toast({
          title: t.myAccountDialog.avatarUpdated,
          description: t.myAccountDialog.newAvatarSaved,
        });
      };
      reader.readAsDataURL(file);
    } else {
      toast({
        variant: "destructive",
        title: t.myAccountDialog.invalidFile,
        description: t.myAccountDialog.selectValidImage,
      });
    }
  };

  const updateUserData = (key: string, value: any) => {
    const currentData = JSON.parse(localStorage.getItem("userData") || "{}");
    const updatedData = { ...currentData, [key]: value };
    localStorage.setItem("userData", JSON.stringify(updatedData));
    setUserData(prev => ({ ...prev, [key]: value }));
  }

  const handleSaveLanguage = () => {
    // Set the specific key the useTranslation hook is listening for.
    localStorage.setItem('userLanguage', pendingLanguage);
    // Also update it in the main userData object for profile consistency.
    updateUserData('language', pendingLanguage);
    // Manually dispatch a storage event to trigger updates on the current page.
    window.dispatchEvent(new Event('storage'));
    toast({ title: t.myAccountDialog.languageUpdated, description: t.myAccountDialog.languageChanged });
  };
  
  function onProfileSubmit(values: z.infer<typeof profileSchema>) {
    updateUserData('username', values.username);
    updateUserData('email', values.email);
    updateUserData('phone', values.phone);
    setIsEditing(false);
    toast({ title: t.myAccountDialog.profileUpdated, description: t.myAccountDialog.detailsSaved });
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar>
            <AvatarImage src={userData.avatar} alt="user avatar" />
            <AvatarFallback>{userData.username?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
          </Avatar>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">{t.myAccountDialog.myAccount}</DialogTitle>
          <DialogDescription>
            {t.myAccountDialog.manageDetails}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-center justify-center">
              <div className="relative group">
                  <Avatar className="h-24 w-24">
                      <AvatarImage src={userData.avatar} alt="user avatar" />
                      <AvatarFallback>{userData.username?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
                  </Avatar>
                  <label
                      htmlFor="avatar-upload"
                      className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                      <Upload className="h-8 w-8 text-white" />
                  </label>
                  <input
                      id="avatar-upload"
                      type="file"
                      className="hidden"
                      accept="image/png, image/jpeg"
                      onChange={handleAvatarChange}
                  />
              </div>
          </div>
          <Form {...profileForm}>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4 pt-2">
                  <FormField
                      control={profileForm.control}
                      name="username"
                      render={({ field }) => (
                          <FormItem className="grid grid-cols-3 items-center gap-4">
                              <FormLabel className="text-right text-muted-foreground">{t.myAccountDialog.usernameLabel}</FormLabel>
                              <div className="col-span-2">
                                  {isEditing ? (
                                      <FormControl>
                                          <Input {...field} />
                                      </FormControl>
                                  ) : (
                                      <p className="font-medium text-sm">{field.value}</p>
                                  )}
                                  <FormMessage className="mt-1" />
                              </div>
                          </FormItem>
                      )}
                  />

                  {!isEditing && userData.gender && (
                      <div className="grid grid-cols-3 items-center gap-4">
                          <Label className="text-right text-muted-foreground">{t.myAccountDialog.genderLabel}</Label>
                          <div className="col-span-2">
                              <p className="font-medium text-sm">{userData.gender === 'Male' ? t.myAccountDialog.male : t.myAccountDialog.female}</p>
                          </div>
                      </div>
                  )}

                  <FormField
                      control={profileForm.control}
                      name="email"
                      render={({ field }) => (
                          <FormItem className="grid grid-cols-3 items-center gap-4">
                              <FormLabel className="text-right text-muted-foreground">{t.myAccountDialog.emailLabel}</FormLabel>
                              <div className="col-span-2">
                                  {isEditing ? (
                                      <FormControl>
                                          <Input {...field} />
                                      </FormControl>
                                  ) : (
                                      <p className="font-medium text-sm">{field.value}</p>
                                  )}
                                  <FormMessage className="mt-1" />
                              </div>
                          </FormItem>
                      )}
                  />
                   <FormField
                      control={profileForm.control}
                      name="phone"
                      render={({ field }) => (
                          <FormItem className="grid grid-cols-3 items-center gap-4">
                              <FormLabel className="text-right text-muted-foreground">{t.myAccountDialog.phoneLabel}</FormLabel>
                              <div className="col-span-2">
                                  {isEditing ? (
                                      <FormControl>
                                          <Input {...field} />
                                      </FormControl>
                                  ) : (
                                      <p className="font-medium text-sm">{field.value}</p>
                                  )}
                                   <FormMessage className="mt-1" />
                              </div>
                          </FormItem>
                      )}
                  />
                  <div className="flex justify-end pt-2">
                     {isEditing ? (
                      <div className="flex gap-2">
                          <Button type="button" variant="ghost" onClick={() => { setIsEditing(false); profileForm.reset(userData); }}>
                              <X className="mr-2 h-4 w-4" /> {t.myAccountDialog.cancelButton}
                          </Button>
                          <Button type="submit">
                              <Check className="mr-2 h-4 w-4" /> {t.myAccountDialog.saveButton}
                          </Button>
                      </div>
                     ) : (
                      <Button type="button" variant="outline" onClick={() => setIsEditing(true)}>
                          <Pencil className="mr-2 h-4 w-4" /> {t.myAccountDialog.editProfileButton}
                      </Button>
                     )}
                  </div>
              </form>
          </Form>

          <div className="space-y-4 pt-4 border-t">
              <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="language-select" className="text-right text-muted-foreground">{t.myAccountDialog.languageLabel}</Label>
                  <div className="col-span-2">
                      <Select value={pendingLanguage} onValueChange={setPendingLanguage}>
                          <SelectTrigger id="language-select">
                              <SelectValue placeholder="Select a language" />
                          </SelectTrigger>
                          <SelectContent>
                              {languages.map((lang) => (
                                      <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
                              ))}
                          </SelectContent>
                      </Select>
                  </div>
              </div>
               {pendingLanguage !== userData.language && (
                  <div className="flex justify-end">
                      <Button onClick={handleSaveLanguage}>
                          <Check className="mr-2 h-4 w-4" /> {t.myAccountDialog.saveButton}
                      </Button>
                  </div>
              )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
