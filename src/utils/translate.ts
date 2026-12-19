import { useLanguage } from "@/context/LanguageContext";

// You can add more phrases here as needed
const translations = {
  "en": {
    "Find Workers": "Find Workers",
    "Find Jobs": "Find Jobs",
    "My Jobs": "My Jobs",
    "Matches": "Matches",
    "Post a Job": "Post a Job",
    "Update Profile": "Update Profile",
    "Login": "Login",
    "Logout": "Logout",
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
    "Servync": "Servync",
    "Show more details": "Show more details",
    "Show less": "Show less",
    "Request": "Request",
    "Skip": "Skip",
    "View Profile": "View Profile",
    "Accept Job": "Accept Job",
    "Pass": "Pass",
    "Send Request": "Send Request",
    "Call": "Call",
    "Message": "Message",
    "About": "About",
    "Reviews": "Reviews",
    "Gallery": "Gallery",
    "Services Offered": "Services Offered",
    "Professional Info": "Professional Info",
    "Joined:": "Joined:",
    "Hours:": "Hours:",
    "Certifications": "Certifications",
    "jobs completed": "jobs completed",
    "Last job:": "Last job:",
    "When:": "When:",
    "What type of worker do you need?": "What type of worker do you need?",
    "e.g., I want a plumber, need electrician, cleaning help...": "e.g., I want a plumber, need electrician, cleaning help...",
    "Or select skills:": "Or select skills:",
    "Location": "Location",
    "Gardening": "Gardening",
    "Painting": "Painting",
    "Moving": "Moving",
    "Carpentry": "Carpentry",
    "Solar Installation": "Solar Installation",
    "HVAC": "HVAC",
    "Handyman": "Handyman",
    "Cleaning": "Cleaning",
    "Urgent": "Urgent",
    "This week": "This week",
    "This weekend": "This weekend",
    "Fixed bathroom shower": "Fixed bathroom shower",
    "Deep cleaned 3-bedroom house": "Deep cleaned 3-bedroom house",
    "Enter location": "Enter location",
    "Location powered by": "Location powered by",
    "Job Preferences": "Job Preferences",
    "Job Types": "Job Types",
    "Type to search or add job types...": "Type to search or add job types...",
    "Continue with Google": "Continue with Google",
    "Continue with Facebook": "Continue with Facebook",
    "Or continue with email": "Or continue with email",
    "Sign In": "Sign In",
    "Sign Up": "Sign Up",
    "Email": "Email",
    "Password": "Password",
    "Signing in...": "Signing in...",
    "Creating account...": "Creating account...",
    "Full Name": "Full Name",
    "Enter your email": "Enter your email",
    "Enter your password": "Enter your password",
    "Enter your full name": "Enter your full name",
    "Create a password": "Create a password",
    "I am a:": "I am a:",
    "Join Servync": "Join Servync",
    "Connect with trusted local services": "Connect with trusted local services",
    "Plumbing": "Plumbing",
    "Basic Electrical": "Basic Electrical",
    "Electrical": "Electrical",
    "House Cleaning": "House Cleaning",
    "Office Cleaning": "Office Cleaning",
    "/hr": "/hr",
    "Rs": "Rs",
    // Days of the week
    "Monday": "Monday",
    "Tuesday": "Tuesday",
    "Wednesday": "Wednesday",
    "Thursday": "Thursday",
    "Friday": "Friday",
    "Saturday": "Saturday",
    "Sunday": "Sunday",
    // Time periods
    "AM": "AM",
    "PM": "PM",
    // Dynamic ranges
    "{from} - {to}": "{from} - {to}",
    // Worker profile details
    "Licensed Plumber": "Licensed Plumber",
    "Water Safety Certified": "Water Safety Certified",
    "Certified Cleaning Professional": "Certified Cleaning Professional",
    "Eco-Friendly Products Trained": "Eco-Friendly Products Trained",
    // Format for hourly rate (e.g. Rs 400/hr)
    "{currency} {amount}{per}": "{currency} {amount}{per}",
    // Add anything else as needed
    "Post a New Job": "Post a New Job",
    "Job Title": "Job Title",
    "e.g., Fix leaking tap": "e.g., Fix leaking tap",
    "Describe the work needed in detail...": "Describe the work needed in detail...",
    "Category": "Category",
    "Select category": "Select category",
    "Urgency": "Urgency",
    "Budget": "Budget",
    "Estimated Duration": "Estimated Duration",
    "Preferred Date/Time": "Preferred Date/Time",
    "Upload Photos/Videos of the Issue": "Upload Photos/Videos of the Issue",
    "Upload photos or videos to help workers understand the job better": "Upload photos or videos to help workers understand the job better",
    "Cancel": "Cancel",
    "Posting...": "Posting...",
    "Success!": "Success!",
    "Job posted successfully": "Job posted successfully",
    "Authentication required": "Authentication required",
    "Please log in to post a job": "Please log in to post a job",
    "Error": "Error",
    "Other": "Other",
  },
  "fr": {
    "Find Workers": "Trouver des intervenants",
    "Find Jobs": "Trouver des missions",
    "My Jobs": "Mes missions",
    "Matches": "Correspondances",
    "Post a Job": "Publier une mission",
    "Update Profile": "Mettre à jour le profil",
    "Login": "Connexion",
    "Logout": "Déconnexion",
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
    "Servync": "Servync",
    "Show more details": "Voir plus de détails",
    "Show less": "Voir moins",
    "Request": "Demander",
    "Skip": "Passer",
    "View Profile": "Voir le profil",
    "Accept Job": "Accepter la mission",
    "Pass": "Refuser",
    "Send Request": "Envoyer la demande",
    "Call": "Appeler",
    "Message": "Message",
    "About": "À propos",
    "Reviews": "Avis",
    "Gallery": "Galerie",
    "Services Offered": "Services proposées",
    "Professional Info": "Infos pro",
    "Joined:": "Inscrit(e) :",
    "Hours:": "Horaires :",
    "Certifications": "Certifications",
    "jobs completed": "missions complétées",
    "Last job:": "Dernière mission :",
    "When:": "Quand :",
    "What type of worker do you need?": "Quel type d'intervenant recherchez-vous ?",
    "e.g., I want a plumber, need electrician, cleaning help...": "ex : je veux un plombier, besoin d'un électricien, aide au nettoyage...",
    "Or select skills:": "Ou sélectionnez des compétences :",
    "Location": "Lieu",
    "Gardening": "Jardinage",
    "Painting": "Peinture",
    "Moving": "Déménagement",
    "Carpentry": "Menuiserie",
    "Solar Installation": "Installation solaire",
    "HVAC": "CVC",
    "Handyman": "Bricoleur",
    "Cleaning": "Nettoyage",
    "Urgent": "Urgent",
    "This week": "Cette semaine",
    "This weekend": "Ce week-end",
    "Fixed bathroom shower": "Réparation de la douche",
    "Deep cleaned 3-bedroom house": "Nettoyage complet d'une maison T4",
    "Enter location": "Entrez un lieu",
    "Location powered by": "Lieu fourni par",
    "Job Preferences": "Préférences de missions",
    "Job Types": "Types de missions",
    "Type to search or add job types...": "Tapez pour rechercher ou ajouter des types de mission...",
    "Continue with Google": "Continuer avec Google",
    "Continue with Facebook": "Continuer avec Facebook",
    "Or continue with email": "Ou continuer avec l'email",
    "Sign In": "Connexion",
    "Sign Up": "Inscription",
    "Email": "E-mail",
    "Password": "Mot de passe",
    "Signing in...": "Connexion...",
    "Creating account...": "Création du compte...",
    "Full Name": "Nom complet",
    "Enter your email": "Entrez votre e-mail",
    "Enter your password": "Entrez votre mot de passe",
    "Enter your full name": "Entrez votre nom complet",
    "Create a password": "Créez un mot de passe",
    "I am a:": "Je suis :",
    "Join Servync": "Rejoindre Servync",
    "Connect with trusted local services": "Trouvez les professionnels locaux de confiance",
    "Plumbing": "Plomberie",
    "Basic Electrical": "Électricité de base",
    "Electrical": "Électricité",
    "House Cleaning": "Ménage de maison",
    "Office Cleaning": "Nettoyage de bureau",
    "/hr": "/h",
    "Rs": "Rs", // local currency stays same
    // Days of the week
    "Monday": "Lundi",
    "Tuesday": "Mardi",
    "Wednesday": "Mercredi",
    "Thursday": "Jeudi",
    "Friday": "Vendredi",
    "Saturday": "Samedi",
    "Sunday": "Dimanche",
    // Time periods
    "AM": "08h00", // In French, AM/PM is rare. We'll use 24h time or keep AM/PM for now.
    "PM": "18h00",
    // Dynamic ranges
    "{from} - {to}": "{from} - {to}",
    // Worker profile details
    "Licensed Plumber": "Plombier agréé",
    "Water Safety Certified": "Certifié sécurité de l'eau",
    "Certified Cleaning Professional": "Professionnel du nettoyage certifié",
    "Eco-Friendly Products Trained": "Formé aux produits écologiques",
    // Format for hourly rate (e.g. Rs 400/hr)
    "{currency} {amount}{per}": "{currency} {amount}{per}",
    "Post a New Job": "Publier une nouvelle mission",
    "Job Title": "Titre de la mission",
    "e.g., Fix leaking tap": "ex: Réparer un robinet qui fuit",
    "Describe the work needed in detail...": "Décrivez le travail à effectuer en détail...",
    "Category": "Catégorie",
    "Select category": "Sélectionnez une catégorie",
    "Urgency": "Urgence",
    "Budget": "Budget",
    "Estimated Duration": "Durée estimée",
    "Preferred Date/Time": "Date/heure souhaitée",
    "Upload Photos/Videos of the Issue": "Télécharger des photos/vidéos du problème",
    "Upload photos or videos to help workers understand the job better": "Ajoutez des photos ou vidéos pour mieux expliquer la mission",
    "Cancel": "Annuler",
    "Posting...": "Publication...",
    "Success!": "Succès !",
    "Job posted successfully": "Mission publiée avec succès",
    "Authentication required": "Authentification requise",
    "Please log in to post a job": "Veuillez vous connecter pour publier une mission",
    "Error": "Erreur",
    "Other": "Autre",
  }
};

// Month mappings for translation (used for joinedDate)
const months: Record<string, { en: string; fr: string }> = {
  January:   { en: "January",   fr: "janvier" },
  February:  { en: "February",  fr: "février" },
  March:     { en: "March",     fr: "mars" },
  April:     { en: "April",     fr: "avril" },
  May:       { en: "May",       fr: "mai" },
  June:      { en: "June",      fr: "juin" },
  July:      { en: "July",      fr: "juillet" },
  August:    { en: "August",    fr: "août" },
  September: { en: "September", fr: "septembre" },
  October:   { en: "October",   fr: "octobre" },
  November:  { en: "November",  fr: "novembre" },
  December:  { en: "December",  fr: "décembre" }
};

// Format function for dynamic translation, similar to i18n
function format(str: string, values: Record<string, string | number>) {
  return str.replace(/\{(\w+)\}/g, (_, k) => (values[k] !== undefined ? String(values[k]) : `{${k}}`));
}

// Hook to translate a string key
export function useTranslate() {
  const { language } = useLanguage();
  const dict = translations[language];

  function t(englishKey: string, values?: Record<string, string | number>) {
    const raw = dict?.[englishKey] ?? englishKey; // Changed let to const
    if (values) {
      return format(raw, values);
    }
    return raw;
  }

  // --- Added: Translate response time string like "Usually responds within 30 min" ---
  function tResponseTime(raw: string) {
    // Supported patterns: "Usually responds within 30 min"
    const re = /^Usually responds within (\d+)\s*min$/i;
    const m = raw.match(re);
    if (m) {
      const min = m[1];
      // Add translation key:
      // en: "Usually responds within {min} min"
      // fr: "Répond généralement sous {min} min"
      return t("Usually responds within {min} min", { min });
    }
    // else: fallback to manual translation if exists, or full string
    return t(raw);
  }

  // --- Added: Translate month of "March 2022" in joinedDate etc ---
  function tJoinedDate(raw: string) {
    // Looks for e.g. "March 2022" or "January 2023"
    const match = raw.match(/^([A-Za-z]+) (\d{4})$/);
    if (match) {
      const [, month, year] = match;
      const monthObj = months[month];
      if (monthObj) {
        return `${monthObj[language]} ${year}`;
      }
    }
    // fallback—could be already translated or something else
    return t(raw);
  }

  // Convenience function for dynamic hourly rate (Rs 400/hr)
  function tHourlyRate(rate: string) {
    // assume rate format: "Rs 400/hr"
    const match = rate.match(/(Rs)\s*(\d+)(\/hr)?/i);
    if (match) {
      return t("{currency} {amount}{per}", {
        currency: t(match[1]),
        amount: match[2],
        per: match[3] ? t("/hr") : "",
      });
    }
    return rate;
  }

  // Translate schedule format, e.g. "Monday - Saturday: 8:00 AM - 6:00 PM"
  // Returns translation if possible, otherwise original string
  function tSchedule(schedule: string) {
    // "Monday - Saturday: 8:00 AM - 6:00 PM"
    const regex = /^([A-Za-z]+)\s*-\s*([A-Za-z]+):\s*(\d{1,2}[:.]\d{2})\s*([AP]M)\s*-\s*(\d{1,2}[:.]\d{2})\s*([AP]M)$/;
    const match = schedule.match(regex);
    if (match) {
      const [, fromDay, toDay, fromHour, fromPeriod, toHour, toPeriod] = match;
      // e.g. "Lundi - Samedi : 8h00 - 18h00"
      return (
        t("{from} - {to}", { from: t(fromDay), to: t(toDay) }) +
        " : " +
        `${fromHour} ${t(fromPeriod)} - ${toHour} ${t(toPeriod)}`
      );
    }
    return schedule;
  }

  return Object.assign(t, {
    tHourlyRate,
    tSchedule,
    tResponseTime, // <-- export the helper
    tJoinedDate,   // <-- export the helper
  });
}

// --- Add translations for dynamic texts ---
translations.en["Usually responds within {min} min"] = "Usually responds within {min} min";
translations.fr["Usually responds within {min} min"] = "Répond généralement sous {min} min";

/** Type of the `t` function returned by useTranslate(). */
export type TFunction = ReturnType<typeof useTranslate>;

// --- Real workers, requests, reviews and verification (Dec 2026) ---
// English falls back to the key itself, so only French is listed here.
Object.assign(translations.fr, {
  "About you and your work": "À propos de vous et de votre travail",
  "Accept": "Accepter",
  "Add your trades, the areas you cover and your rates. Customers cannot see you until you do.": "Ajoutez vos métiers, vos zones et vos tarifs. Les clients ne peuvent pas vous voir avant.",
  "Are you a plumber, electrician, mason, cleaner or other tradesperson in Mauritius? Create your free profile.": "Vous êtes plombier, électricien, maçon, agent de nettoyage ou autre artisan à Maurice ? Créez votre profil gratuit.",
  "Are you a tradesperson?": "Vous êtes artisan ?",
  "Areas you cover": "Zones couvertes",
  "Back": "Retour",
  "Back to Home": "Retour à l'accueil",
  "Budget (optional)": "Budget (facultatif)",
  "Cancel": "Annuler",
  "Cancel request": "Annuler la demande",
  "Complete your profile first": "Complétez d'abord votre profil",
  "Could not load workers. Please refresh the page.": "Impossible de charger les travailleurs. Veuillez actualiser la page.",
  "Could not load your requests. Please refresh the page.": "Impossible de charger vos demandes. Veuillez actualiser la page.",
  "Could not save your review.": "Impossible d'enregistrer votre avis.",
  "Could not send your request. Please try again.": "Impossible d'envoyer votre demande. Veuillez réessayer.",
  "Could not send your verification request.": "Impossible d'envoyer votre demande de vérification.",
  "Could not update this request.": "Impossible de mettre à jour cette demande.",
  "Create a free profile so customers near you can find and hire you.": "Créez un profil gratuit pour que les clients près de chez vous puissent vous trouver.",
  "Customers can now find you.": "Les clients peuvent maintenant vous trouver.",
  "Customers see the Verified badge on your profile.": "Les clients voient le badge Vérifié sur votre profil.",
  "Customers will send you requests once your profile is visible.": "Les clients vous enverront des demandes une fois votre profil visible.",
  "Decline": "Refuser",
  "Describe the job. Phone numbers are shared once the worker accepts.": "Décrivez le travail. Les numéros de téléphone sont partagés une fois que le travailleur accepte.",
  "Details": "Détails",
  "Edit my profile": "Modifier mon profil",
  "Error": "Erreur",
  "Error loading jobs. Please try again.": "Erreur lors du chargement des missions. Veuillez réessayer.",
  "Failed to load profile info.": "Impossible de charger le profil.",
  "Failed to update profile.": "Impossible de mettre à jour le profil.",
  "Find a worker and tap Request to send them a job.": "Trouvez un travailleur et appuyez sur Demander pour lui envoyer une mission.",
  "Full Name": "Nom complet",
  "Home town": "Ville",
  "How did {name} do?": "Comment s'est passé le travail avec {name} ?",
  "Job done": "Travail terminé",
  "Join as a worker": "Devenir travailleur",
  "Joined": "Inscrit depuis",
  "Later": "Plus tard",
  "Leave a review": "Laisser un avis",
  "Location": "Lieu",
  "Needed to show your profile: {fields}": "Requis pour afficher votre profil : {fields}",
  "New": "Nouveau",
  "New on Servync": "Nouveau sur Servync",
  "No description available.": "Aucune description disponible.",
  "No requests yet": "Aucune demande pour l'instant",
  "No reviews yet. Reviews can only be left by customers after a completed job.": "Aucun avis pour l'instant. Seuls les clients ayant terminé une mission peuvent laisser un avis.",
  "Not yet verified by Servync": "Pas encore vérifié par Servync",
  "Per": "Par",
  "per hour": "par heure",
  "per day": "par jour",
  "per job": "par mission",
  "Phone": "Téléphone",
  "Photos of your work": "Photos de vos réalisations",
  "Please log in to send a request.": "Veuillez vous connecter pour envoyer une demande.",
  "Post review": "Publier l'avis",
  "Profile updated": "Profil mis à jour",
  "Rate (Rs)": "Tarif (Rs)",
  "Rating": "Note",
  "Request sent": "Demande envoyée",
  "Request verification": "Demander la vérification",
  "Request {name}": "Demander {name}",
  "Requests from customers": "Demandes des clients",
  "Save Changes": "Enregistrer",
  "Saving...": "Enregistrement...",
  "See my public profile": "Voir mon profil public",
  "Send Request": "Envoyer la demande",
  "Sending...": "Envoi...",
  "Set up my profile": "Créer mon profil",
  "Set up your worker profile": "Créez votre profil de travailleur",
  "Short headline": "Titre court",
  "Show fewer reviews": "Afficher moins d'avis",
  "Show more reviews ({count} more)": "Afficher plus d'avis ({count} de plus)",
  "Show my profile to customers": "Afficher mon profil aux clients",
  "Sign up as a worker": "S'inscrire comme travailleur",
  "Thank you!": "Merci !",
  "That's you!": "C'est vous !",
  "The Servync team will contact you to check your ID and references.": "L'équipe Servync vous contactera pour vérifier votre pièce d'identité et vos références.",
  "This is what customers see when they search for workers.": "C'est ce que voient les clients lorsqu'ils cherchent un travailleur.",
  "Trades": "Métiers",
  "Turn on \"Show my profile to customers\" to start receiving requests.": "Activez « Afficher mon profil aux clients » pour recevoir des demandes.",
  "Verification in progress": "Vérification en cours",
  "Verification requested": "Vérification demandée",
  "Verified": "Vérifié",
  "Verified by Servync": "Vérifié par Servync",
  "Verified workers get more requests. Ask us to check your ID, police certificate and references.": "Les travailleurs vérifiés reçoivent plus de demandes. Demandez-nous de vérifier votre pièce d'identité, votre certificat de moralité et vos références.",
  "Was the worker on time? Was the work well done? Fair price?": "Le travailleur était-il à l'heure ? Le travail était-il bien fait ? Le prix était-il juste ?",
  "We are signing up our first verified workers.": "Nous inscrivons nos premiers travailleurs vérifiés.",
  "What do you need done?": "Que faut-il faire ?",
  "Worker Not Found": "Travailleur introuvable",
  "Works in": "Intervient à",
  "Years exp.": "Années d'exp.",
  "You are verified": "Vous êtes vérifié",
  "You can hide it again at any time.": "Vous pouvez le masquer à tout moment.",
  "You cannot send a request to yourself.": "Vous ne pouvez pas vous envoyer une demande.",
  "You'll see the worker's phone number once they accept.": "Vous verrez le numéro du travailleur dès qu'il aura accepté.",
  "Your last verification was not approved. Contact us, then request it again.": "Votre dernière vérification n'a pas été approuvée. Contactez-nous, puis refaites la demande.",
  "Your phone number is only shared with customers whose request you accept.": "Votre numéro n'est partagé qu'avec les clients dont vous acceptez la demande.",
  "Your profile is hidden": "Votre profil est masqué",
  "Your profile is live, but not verified": "Votre profil est en ligne, mais pas vérifié",
  "Your profile is saved but hidden from customers.": "Votre profil est enregistré mais masqué aux clients.",
  "Your requests to workers": "Vos demandes aux travailleurs",
  "Your review helps other customers choose reliable workers.": "Votre avis aide les autres clients à choisir des travailleurs fiables.",
  "Your worker profile": "Votre profil de travailleur",
  "e.g. Licensed plumber, 10 years in Plaines Wilhems": "ex. Plombier qualifié, 10 ans à Plaines Wilhems",
  "{count} open": "{count} en cours",
  "{name} will see your request in their Matches.": "{name} verra votre demande dans ses Correspondances.",
  "{years} years of experience": "{years} ans d'expérience",
  "Waiting for worker": "En attente du travailleur",
  "Accepted": "Acceptée",
  "Completed": "Terminée",
  "Declined": "Refusée",
  "Cancelled": "Annulée",
  "Masonry": "Maçonnerie",
  "Tiling": "Carrelage",
  "Roofing": "Toiture",
  "Welding": "Soudure",
});
