import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import authBackground from "../../assets/auth-background.jpg";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { validateEmail, validatePassword } from "../../utils/validation";
import { Eye, EyeOff } from "lucide-react";

type AuthMode = "login" | "signup";
type SignupStep = 1 | 2 | 3;

const Auth = () => {
  const [mode, setMode] = useState<AuthMode>("login");
  const [signupStep, setSignupStep] = useState<SignupStep>(1);
  const [passwordIsVisible, setPasswordIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    telephone: "",
    nom: "",
    prenom: "",
    password: "",
    confirmPassword: "",
    adresse: "",
  });

  const [errorsStep, setErrorsStep] = useState<{ [key: string]: string }>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { login, createAccount } = useAuth();
  const navigate = useNavigate();

  // Fonction de validation par étape
  const validateStep = (step: number) => {
    const newErrors: { [key: string]: string } = {};

    switch (step) {
      case 1:
        if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
        if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
        break;

      case 2:
        if (!formData.email.trim()) newErrors.email = "L'email est requis";
        else if (!/\S+@\S+\.\S+/.test(formData.email))
          newErrors.email = "Email invalide";

        if (!formData.telephone.trim())
          newErrors.telephone = "Le numéro de téléphone est requis";

        if (!formData.adresse.trim())
          newErrors.adresse = "L'adresse est requise";
        break;

      case 3:
        if (!formData.password.trim())
          newErrors.password = "Le mot de passe est requis";
        if (!formData.confirmPassword.trim())
          newErrors.confirmPassword = "La confirmation est requise";
        if (
          formData.password &&
          formData.confirmPassword &&
          formData.password !== formData.confirmPassword
        )
          newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
        break;
    }

    setErrorsStep(newErrors);
    return Object.keys(newErrors).length === 0; // true si aucun erreur
  };

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      // Appel backend login
      const userData = await login(formData.email, formData.password); // envoie un objet avec email/password
      if (userData) {
        if (userData.role.nom === "admin-plateforme")
          navigate("/admin-plateforme/dashboard");
        else if (userData.role.nom === "admin-boutique")
          navigate("/admin-boutique/dashboard");
        else navigate("/"); // client
      } else {
        setError("Email ou mot de passe incorrect");
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la connexion");
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setSignupStep(1);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Modification du handleSignupNext
  const handleSignupNext = () => {
    if (validateStep(signupStep)) {
      setSignupStep((signupStep + 1) as SignupStep);
      setErrorsStep({}); // reset erreurs pour la prochaine étape
    }
  };

  const handleSignupBack = () => {
    if (signupStep > 1) {
      setSignupStep((signupStep - 1) as SignupStep);
    }
  };

  //==============================signup

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
    if (!formData.email.trim()) newErrors.email = "L'email est requis";
    else if (!validateEmail(formData.email))
      newErrors.email = "Format d'email invalide";

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Cheh");
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Envoie TOUS les champs attendus par le backend
      const userPayload = {
        name: formData.nom,
        firstName: formData.prenom,
        email: formData.email,
        telephone: formData.telephone,
        adresse: formData.adresse,
        password: formData.password,
        avatar: null,
        role_id: 3, // 3 = client par défaut
        statut: "actif",
      };

      const success = await createAccount(userPayload); // ton contexte doit accepter un objet complet
      if (success) navigate("/");
      else setErrors({ email: "Erreur lors de la création du compte" });
    } catch (err) {
      console.log(err);
      setErrors({ email: "Une erreur est survenue lors de l'inscription" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background image with blur */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${authBackground})`,
          filter: "blur(8px)",
          transform: "scale(1.1)",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-background/20" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 ">
        <div className="w-full max-w-3xl flex gap-0 items-center bg-background/20 bg-white  rounded-lg">
          {/* Logo Section - Left */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <div
              className="w-80 h-80 rounded-3xl flex items-center justify-center shadow-[0_0_80px_rgba(59,130,246,0.4)]"
              // style={{ background: "var(--gradient-logo)" }}
            >
              <span className="text-[200px] font-bold text-indigo-500">B</span>
            </div>
          </div>

          {/* Auth Forms - Right */}
          <div className="flex-1  flex flex-col items-center">
            {/* Forms Container */}
            <div className="w-full  max-w-md bg-card rounded-2xl  p-8">
              {mode === "login" ? (
                <form
                  onSubmit={handleLogin}
                  className="space-y-6 animate-slide-in-right"
                >
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">Bon retour !</h2>
                    <p className="text-muted-foreground">
                      Connectez-vous à votre compte
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="votre@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        required
                      />
                    </div>

                    {/* <div className="space-y-2">
                      <Label htmlFor="login-password">Mot de passe</Label>
                      <div className="flex flex-row justify-center items-center bg-gray-100 rounded-lg pr-2">
                        <Input
                          id="login-password"
                          type={passwordIsVisible ? "text" : "password"} // mot de passe visible ou masqué
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={(e) =>
                            handleInputChange("password", e.target.value)
                          }
                          required
                        />
                        {passwordIsVisible ? (
                          <EyeOff
                            size={22}
                            onClick={() => setPasswordIsVisible(false)}
                            className="cursor-pointer"
                          />
                        ) : (
                          <Eye
                            size={22}
                            onClick={() => setPasswordIsVisible(true)}
                            className="cursor-pointer"
                          />
                        )}
                      </div>
                    </div> */}
                    <div className="space-y-2 relative">
                      <Label htmlFor="login-password">Mot de passe</Label>
                      <div className="relative">
                        <Input
                          id="login-password"
                          type={passwordIsVisible ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={(e) =>
                            handleInputChange("password", e.target.value)
                          }
                          required
                          className="pr-10" // espace pour l'icône
                        />
                        <div className="absolute inset-y-0 right-2 flex items-center">
                          {passwordIsVisible ? (
                            <EyeOff
                              size={22}
                              onClick={() => setPasswordIsVisible(false)}
                              className="cursor-pointer text-gray-500"
                            />
                          ) : (
                            <Eye
                              size={22}
                              onClick={() => setPasswordIsVisible(true)}
                              className="cursor-pointer text-gray-500"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {error && <p className="text-red-400 text-xs">{error}</p>}

                  <Button
                    type="submit"
                    className="w-full bg-indigo-500 text-white"
                    size="lg"
                  >
                    {isLoading ? "..." : "Se connecter"}
                  </Button>
                  {/* Mode Switcher */}

                  <div
                    onClick={() => switchMode("signup")}
                    className="px-8 transition-all duration-300 text-indigo-600 cursor-pointer"
                  >
                    Pas encore de compte ? S'inscrire
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={handleSignup}
                  className="space-y-6 animate-slide-in-left"
                >
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">Créer un compte</h2>
                    <p className="text-muted-foreground">
                      Étape {signupStep} sur 3
                    </p>
                  </div>

                  {signupStep === 1 && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="space-y-2">
                        <Label htmlFor="signup-nom">Nom</Label>
                        <Input
                          id="signup-nom"
                          type="text"
                          placeholder="Votre nom"
                          value={formData.nom}
                          onChange={(e) =>
                            handleInputChange("nom", e.target.value)
                          }
                          required
                        />
                        {errorsStep.nom && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.nom}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-prenom">Prénom</Label>
                        <Input
                          id="signup-prenom"
                          type="text"
                          placeholder="Votre prénom"
                          value={formData.prenom}
                          onChange={(e) =>
                            handleInputChange("prenom", e.target.value)
                          }
                          required
                        />
                        {errorsStep.prenom && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.prenom}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {signupStep === 2 && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="votre@email.com"
                          value={formData.email}
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          required
                        />
                        {errorsStep.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-telephone">Téléphone</Label>
                        <Input
                          id="signup-telephone"
                          type="tel"
                          placeholder="+33 6 12 34 56 78"
                          value={formData.telephone}
                          onChange={(e) =>
                            handleInputChange("telephone", e.target.value)
                          }
                          required
                        />
                        {errorsStep.telephone && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.telephone}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-telephone">Adresse</Label>
                        <Input
                          id="signup-telephone"
                          type="tel"
                          placeholder="Antananarivo, Madagascar"
                          value={formData.adresse}
                          onChange={(e) =>
                            handleInputChange("adresse", e.target.value)
                          }
                          required
                        />
                        {errorsStep.adresse && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.adresse}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {signupStep === 3 && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Mot de passe</Label>
                        <Input
                          id="signup-password"
                          type={passwordIsVisible ? `password` : "text"}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={(e) =>
                            handleInputChange("password", e.target.value)
                          }
                          required
                        />
                        {errorsStep.password && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.password}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-confirm-password">
                          Confirmer le mot de passe
                        </Label>
                        <Input
                          id="signup-confirm-password"
                          type={passwordIsVisible ? `password` : "text"}
                          placeholder="••••••••"
                          value={formData.confirmPassword}
                          onChange={(e) =>
                            handleInputChange("confirmPassword", e.target.value)
                          }
                          required
                        />
                        {errorsStep.confirmPassword && (
                          <p className="text-red-500 text-sm mt-1">
                            {errorsStep.confirmPassword}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {signupStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleSignupBack}
                        className="flex-1"
                        size="lg"
                      >
                        Retour
                      </Button>
                    )}

                    {signupStep < 3 ? (
                      <Button
                        type="button"
                        onClick={handleSignupNext}
                        className="flex-1 bg-indigo-500 text-white"
                        size="lg"
                      >
                        Suivant
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        className="flex-1 bg-indigo-500 text-white"
                        size="lg"
                      >
                        {isLoading ? "..." : " S'inscrire"}
                      </Button>
                    )}
                  </div>
                  <div
                    onClick={() => switchMode("login")}
                    className="px-8 transition-all duration-300 text-indigo-600 cursor-pointer"
                  >
                    Déjà un compte ? Se connecter
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
