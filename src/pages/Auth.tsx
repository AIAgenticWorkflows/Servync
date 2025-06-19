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
import AuthForm from "@/components/auth/AuthForm";
import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

interface UserProfile { // Define a basic profile type
  avatar_url?: string;
  // Add other expected profile fields if known, e.g., full_name, user_type
  full_name?: string;
  user_type?: 'customer' | 'worker';
}

const Auth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null); // Use UserProfile type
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
  }, [t, toast]); // Added toast to dependencies

  const handleAvatarUpdate = (url: string) => {
    setProfile((prev) => ({ ...prev, avatar_url: url })); // prev will be UserProfile | null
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
            <p className="text-gray-600">
              {t("Connect with trusted local services")}
            </p>
          </div>
          <AuthForm
            onSignIn={handleSignIn}
            onSignUp={handleSignUp}
            onSocialLogin={handleSocialLogin}
            setUserType={setUserType}
            userType={userType}
            fullName={fullName}
            setFullName={setFullName}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            loading={loading}
          />
        </Card>
      </div>
    </div>
  );
};

export default Auth;
