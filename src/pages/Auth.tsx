import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { User } from '@supabase/supabase-js';
import { ArrowLeft, Users, Briefcase, Loader2 } from 'lucide-react';
import AvatarUpload from '@/components/AvatarUpload';
import { useTranslate } from '@/utils/translate';
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Auth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [userType, setUserType] = useState<'customer' | 'worker'>('customer');
  const { toast } = useToast();
  const t = useTranslate();

  useEffect(() => {
    document.title = t("Join Servync");
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          setUser(session.user);
          // Immediately show feedback and quick redirect
          toast({
            title: t("Welcome!"),
            description: t("Successfully logged in. Redirecting..."),
          });
          setTimeout(() => {
            window.location.href = '/';
          }, 350); // show message for 350ms
        } else {
          setUser(null);
          setProfile(null);
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        window.location.href = '/';
      }
    });

    return () => subscription.unsubscribe();
  }, [t]);

  const handleAvatarUpdate = (url: string) => {
    setProfile((prev: any) => ({ ...prev, avatar_url: url }));
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    setLoading(true);
    const redirectUrl = `${window.location.origin}/`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: redirectUrl,
        queryParams: {
          user_type: userType,
        },
      },
    });

    if (error) {
      toast({
        title: t("Authentication failed"),
        description: error.message,
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const redirectUrl = `${window.location.origin}/`;

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName,
          user_type: userType,
        },
      },
    });

    if (error) {
      toast({
        title: t("Sign up failed"),
        description: error.message,
        variant: "destructive",
      });
      setLoading(false);
    } else {
      toast({
        title: t("Success!"),
        description: t("Please check your email to confirm your account."),
      });
      setLoading(false); // Stay on form for a moment so toast is visible
      // Optionally, you could auto-focus/send user to signin tab
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast({
        title: t("Sign in failed"),
        description: error.message,
        variant: "destructive",
      });
      setLoading(false);
    } else {
      toast({
        title: t("Welcome!"),
        description: t("Successfully logged in. Redirecting..."),
      });
      setUser(data.user);
      setTimeout(() => {
        window.location.href = "/";
      }, 300); // Let user see toast before redirect
    }
  };

  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">{t('Welcome to Servync!')}</h2>
          {profile && (
            <div className="mb-4">
              <AvatarUpload
                userId={user.id}
                currentAvatar={profile.avatar_url}
                onAvatarUpdate={handleAvatarUpdate}
                size="lg"
              />
              <p className="mt-2 text-gray-600">{t("Upload your profile picture")}</p>
            </div>
          )}
          <p className="text-gray-600 mb-4">{t("You are now logged in.")}</p>
          <p className="text-sm text-gray-500">{t("Redirecting you to the app...")}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = '/'}
              className="p-2"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-bold text-gray-900">{t("Servync")}</h1>
            <div className="flex-1" />
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-8">
        <Card className="p-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">{t("Join Servync")}</h2>
            <p className="text-gray-600">{t("Connect with trusted local services")}</p>
          </div>

          {/* User Type Selection */}
          <div className="mb-6">
            <Label>{t("I am a:")}</Label>
            <div className="flex gap-2 mt-2">
              <Badge
                variant={userType === 'customer' ? "default" : "outline"}
                className="cursor-pointer flex items-center gap-1 px-3 py-2"
                onClick={() => setUserType('customer')}
              >
                <Users className="w-4 h-4" />
                {t("Customer")}
              </Badge>
              <Badge
                variant={userType === 'worker' ? "default" : "outline"}
                className="cursor-pointer flex items-center gap-1 px-3 py-2"
                onClick={() => setUserType('worker')}
              >
                <Briefcase className="w-4 h-4" />
                {t("Worker")}
              </Badge>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <Button
              variant="outline"
              className="w-full flex items-center gap-2"
              onClick={() => handleSocialLogin('google')}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              )}
              {t('Continue with Google')}
            </Button>
            <Button
              variant="outline"
              className="w-full flex items-center gap-2"
              onClick={() => handleSocialLogin('facebook')}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              )}
              {t('Continue with Facebook')}
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">{t("Or continue with email")}</span>
            </div>
          </div>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">{t("Sign In")}</TabsTrigger>
              <TabsTrigger value="signup">{t("Sign Up")}</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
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
              <form onSubmit={handleSignUp} className="space-y-4">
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
        </Card>
      </div>
    </div>
  );
};

export default Auth;
