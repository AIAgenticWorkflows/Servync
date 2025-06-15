
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, Briefcase, Loader2 } from "lucide-react";
import SocialLoginButtons from "./SocialLoginButtons";
import { useTranslate } from "@/utils/translate";

export interface AuthFormProps {
  onSignIn: (e: React.FormEvent) => void;
  onSignUp: (e: React.FormEvent) => void;
  onSocialLogin: (provider: "google" | "facebook") => void;
  setUserType: (t: "customer" | "worker") => void;
  userType: "customer" | "worker";
  fullName: string;
  setFullName: (str: string) => void;
  email: string;
  setEmail: (str: string) => void;
  password: string;
  setPassword: (str: string) => void;
  loading: boolean;
}

const AuthForm = ({
  onSignIn,
  onSignUp,
  onSocialLogin,
  setUserType,
  userType,
  fullName,
  setFullName,
  email,
  setEmail,
  password,
  setPassword,
  loading,
}: AuthFormProps) => {
  const t = useTranslate();
  const [tab, setTab] = useState<"signin" | "signup">("signin");

  return (
    <>
      {/* User Type Selection */}
      <div className="mb-6">
        <Label>{t("I am a:")}</Label>
        <div className="flex gap-2 mt-2">
          <Badge
            variant={userType === "customer" ? "default" : "outline"}
            className="cursor-pointer flex items-center gap-1 px-3 py-2"
            onClick={() => setUserType("customer")}
          >
            <Users className="w-4 h-4" />
            {t("Customer")}
          </Badge>
          <Badge
            variant={userType === "worker" ? "default" : "outline"}
            className="cursor-pointer flex items-center gap-1 px-3 py-2"
            onClick={() => setUserType("worker")}
          >
            <Briefcase className="w-4 h-4" />
            {t("Worker")}
          </Badge>
        </div>
      </div>

      {/* Social Login Buttons */}
      <SocialLoginButtons loading={loading} onSocialLogin={onSocialLogin} />

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-muted-foreground">
            {t("Or continue with email")}
          </span>
        </div>
      </div>

      <Tabs value={tab} onValueChange={v => setTab(v as "signin" | "signup")} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="signin">{t("Sign In")}</TabsTrigger>
          <TabsTrigger value="signup">{t("Sign Up")}</TabsTrigger>
        </TabsList>

        <TabsContent value="signin">
          <form onSubmit={onSignIn} className="space-y-4">
            <div>
              <Label htmlFor="signin-email">{t("Email")}</Label>
              <Input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder={t("Enter your email")}
              />
            </div>
            <div>
              <Label htmlFor="signin-password">{t("Password")}</Label>
              <Input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder={t("Enter your password")}
              />
            </div>
            <Button type="submit" className="w-full flex items-center justify-center" disabled={loading}>
              {loading ? <Loader2 className="animate-spin w-5 h-5 mr-2" /> : null}
              {loading ? t('Signing in...') : t('Sign In')}
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="signup">
          <form onSubmit={onSignUp} className="space-y-4">
            <div>
              <Label htmlFor="fullname">{t("Full Name")}</Label>
              <Input
                id="fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder={t("Enter your full name")}
              />
            </div>
            <div>
              <Label htmlFor="signup-email">{t("Email")}</Label>
              <Input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder={t("Enter your email")}
              />
            </div>
            <div>
              <Label htmlFor="signup-password">{t("Password")}</Label>
              <Input
                id="signup-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder={t("Create a password")}
              />
            </div>
            <Button type="submit" className="w-full flex items-center justify-center" disabled={loading}>
              {loading ? <Loader2 className="animate-spin w-5 h-5 mr-2" /> : null}
              {loading ? t('Creating account...') : t('Sign Up')}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </>
  );
};

export default AuthForm;
