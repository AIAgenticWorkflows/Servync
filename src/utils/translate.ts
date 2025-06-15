
import { useLanguage } from "@/context/LanguageContext";

// You can add more phrases here as needed
const translations = {
  "en": {
    "Find Workers": "Find Workers",
    "Find Jobs": "Find Jobs",
    "Update Profile": "Update Profile",
    "Login": "Login",
    "Logout": "Logout",
    "My Jobs": "My Jobs",
    "Matches": "Matches",
    "Swipe right to request a worker": "Swipe right to request a worker",
    "Swipe right to accept a job": "Swipe right to accept a job",
    "No workers match your search": "No workers match your search",
    "Try adjusting your search terms or clearing filters": "Try adjusting your search terms or clearing filters",
    "No jobs match your preferences": "No jobs match your preferences",
    "Try adjusting your job preferences above": "Try adjusting your job preferences above",
    "Login Required": "Login Required",
    "Please log in to view your posted jobs.": "Please log in to view your posted jobs.",
    "Go to Login": "Go to Login",
    "Please log in to view your matches and connect with workers.": "Please log in to view your matches and connect with workers.",
    "Customer": "Customer",
    "Worker": "Worker",
    "Servync": "Servync"
  },
  "fr": {
    "Find Workers": "Trouver des intervenants",
    "Find Jobs": "Trouver des missions",
    "Update Profile": "Mettre à jour le profil",
    "Login": "Connexion",
    "Logout": "Déconnexion",
    "My Jobs": "Mes missions",
    "Matches": "Correspondances",
    "Swipe right to request a worker": "Glissez à droite pour demander un intervenant",
    "Swipe right to accept a job": "Glissez à droite pour accepter une mission",
    "No workers match your search": "Aucun intervenant ne correspond à votre recherche",
    "Try adjusting your search terms or clearing filters": "Essayez de modifier vos critères de recherche ou de réinitialiser les filtres",
    "No jobs match your preferences": "Aucune mission ne correspond à vos préférences",
    "Try adjusting your job preferences above": "Essayez de modifier vos préférences de mission ci-dessus",
    "Login Required": "Connexion requise",
    "Please log in to view your posted jobs.": "Veuillez vous connecter pour voir vos missions publiées.",
    "Go to Login": "Aller à la connexion",
    "Please log in to view your matches and connect with workers.": "Veuillez vous connecter pour voir vos correspondances et contacter les intervenants.",
    "Customer": "Client",
    "Worker": "Travailleur",
    "Servync": "Servync"
  }
};

// Hook to translate a string key
export function useTranslate() {
  const { language } = useLanguage();
  return (englishKey: string) => translations[language][englishKey] ?? englishKey;
}
