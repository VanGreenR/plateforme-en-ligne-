// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import authBackground from "../../assets/auth-background.jpg";

// import { Button } from "../../components/common/Button";
// import { validateEmail, validatePassword } from "../../utils/validation";
// import {
//   EyeIcon,
//   EyeSlashIcon,
//   ArrowLeftIcon,
// } from "@heroicons/react/24/outline";
// import { useAuth } from "../../hooks/useAuth";

// export const ClientSignup: React.FC = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     firstName: "",
//     email: "",
//     telephone: "",
//     adresse: "",
//     password: "",
//     confirmPassword: "",
//     avatar: "",
//   });
//   const [showPassword, setShowPassword] = useState({
//     password: false,
//     confirmPassword: false,
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   const { createAccount } = useAuth(); // doit correspondre à ton API createUser
//   const navigate = useNavigate();

//   const handleInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
//   };

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.name.trim()) newErrors.name = "Le nom est requis";
//     if (!formData.email.trim()) newErrors.email = "L'email est requis";
//     else if (!validateEmail(formData.email))
//       newErrors.email = "Format d'email invalide";

//     const passwordValidation = validatePassword(formData.password);
//     if (!passwordValidation.isValid)
//       newErrors.password = passwordValidation.errors[0];

//     if (formData.password !== formData.confirmPassword)
//       newErrors.confirmPassword = "Les mots de passe ne correspondent pas";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     setIsLoading(true);

//     try {
//       // Envoie TOUS les champs attendus par le backend
//       const userPayload = {
//         name: formData.name,
//         firstName: formData.firstName,
//         email: formData.email,
//         telephone: formData.telephone,
//         adresse: formData.adresse,
//         password: formData.password,
//         avatar: formData.avatar,
//         role_id: 3, // 3 = client par défaut
//         statut: "actif",
//       };

//       const success = await createAccount(userPayload); // ton contexte doit accepter un objet complet
//       if (success) navigate("/");
//       else setErrors({ email: "Erreur lors de la création du compte" });
//     } catch (err) {
//       setErrors({ email: "Une erreur est survenue lors de l'inscription" });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       <div
//         className="absolute inset-0"
//         style={{
//           backgroundImage: `url(${authBackground})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           filter: "blur(8px)",
//           transform: "scale(1.1)",
//           zIndex: 0,
//         }}
//       />

//       <div className="absolute inset-0 bg-background/20" />

//       <div className="relative z-10 max-w-md w-full space-y-8">
//         <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
//           <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-6">
//             Créer un compte
//           </h2>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Nom et prénom */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Nom
//               </label>
//               <input
//                 type="text"
//                 value={formData.name}
//                 onChange={(e) => handleInputChange("name", e.target.value)}
//                 placeholder="Jean"
//                 className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//               />
//               {errors.name && (
//                 <p className="text-red-600 text-sm mt-1">{errors.name}</p>
//               )}
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Prénom
//               </label>
//               <input
//                 type="text"
//                 value={formData.firstName}
//                 onChange={(e) => handleInputChange("firstName", e.target.value)}
//                 placeholder="Dupont"
//                 className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => handleInputChange("email", e.target.value)}
//                 placeholder="jean@email.mg"
//                 className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//               />
//               {errors.email && (
//                 <p className="text-red-600 text-sm mt-1">{errors.email}</p>
//               )}
//             </div>

//             {/* Téléphone */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Téléphone
//               </label>
//               <input
//                 type="text"
//                 value={formData.telephone}
//                 onChange={(e) => handleInputChange("telephone", e.target.value)}
//                 placeholder="+261 34 12 345 67"
//                 className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//               />
//             </div>

//             {/* Adresse */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Adresse
//               </label>
//               <input
//                 type="text"
//                 value={formData.adresse}
//                 onChange={(e) => handleInputChange("adresse", e.target.value)}
//                 placeholder="Antananarivo, Madagascar"
//                 className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//               />
//             </div>

//             {/* Mot de passe */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Mot de passe
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword.password ? "text" : "password"}
//                   value={formData.password}
//                   onChange={(e) =>
//                     handleInputChange("password", e.target.value)
//                   }
//                   className="w-full px-3 py-2 pr-10 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setShowPassword((prev) => ({
//                       ...prev,
//                       password: !prev.password,
//                     }))
//                   }
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//                 >
//                   {showPassword.password ? (
//                     <EyeSlashIcon className="h-5 w-5" />
//                   ) : (
//                     <EyeIcon className="h-5 w-5" />
//                   )}
//                 </button>
//               </div>
//               {errors.password && (
//                 <p className="text-red-600 text-sm mt-1">{errors.password}</p>
//               )}
//             </div>

//             {/* Confirmer mot de passe */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                 Confirmer le mot de passe
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword.confirmPassword ? "text" : "password"}
//                   value={formData.confirmPassword}
//                   onChange={(e) =>
//                     handleInputChange("confirmPassword", e.target.value)
//                   }
//                   className="w-full px-3 py-2 pr-10 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
//                 />
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setShowPassword((prev) => ({
//                       ...prev,
//                       confirmPassword: !prev.confirmPassword,
//                     }))
//                   }
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//                 >
//                   {showPassword.confirmPassword ? (
//                     <EyeSlashIcon className="h-5 w-5" />
//                   ) : (
//                     <EyeIcon className="h-5 w-5" />
//                   )}
//                 </button>
//               </div>
//               {errors.confirmPassword && (
//                 <p className="text-red-600 text-sm mt-1">
//                   {errors.confirmPassword}
//                 </p>
//               )}
//             </div>

//             <Button
//               type="submit"
//               variant="primary"
//               size="lg"
//               isLoading={isLoading}
//               className="w-full"
//             >
//               Créer mon compte
//             </Button>
//           </form>

//           <div className="mt-6 flex items-center justify-between text-sm">
//             <Link
//               to="/"
//               className="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
//             >
//               <ArrowLeftIcon className="h-4 w-4 mr-1" /> Retour à l'accueil
//             </Link>
//             <Link
//               to="/client/login"
//               className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
//             >
//               Déjà un compte ?
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authBackground from "../../assets/auth-background.jpg";
import { Button } from "../../components/common/Button";
import { validateEmail, validatePassword } from "../../utils/validation";
import {
  EyeIcon,
  EyeSlashIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../hooks/useAuth";

export const ClientSignup: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    firstName: "",
    email: "",
    telephone: "",
    adresse: "",
    password: "",
    confirmPassword: "",
    avatar: "",
  });

  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { createAccount } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Le nom est requis";
      if (!formData.firstName.trim())
        newErrors.firstName = "Le prénom est requis";
      if (!formData.email.trim()) newErrors.email = "L'email est requis";
      else if (!validateEmail(formData.email))
        newErrors.email = "Format d'email invalide";
    } else if (step === 2) {
      if (!formData.telephone.trim())
        newErrors.telephone = "Le téléphone est requis";
      if (!formData.adresse.trim()) newErrors.adresse = "L'adresse est requise";
    } else if (step === 3) {
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid)
        newErrors.password = passwordValidation.errors[0];
      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsLoading(true);
    try {
      const userPayload = {
        ...formData,
        role_id: 3,
        statut: "actif",
      };
      const success = await createAccount(userPayload);
      if (success) navigate("/");
      else setErrors({ email: "Erreur lors de la création du compte" });
    } catch {
      setErrors({ email: "Une erreur est survenue lors de l'inscription" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Fond flouté */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${authBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(8px)",
          transform: "scale(1.1)",
          zIndex: 0,
        }}
      />
      <div className="absolute inset-0 bg-background/20" />
      <div className="relative z-10 max-w-md w-full space-y-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-6">
            Créer un compte
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* --- Étape 1 : Informations personnelles --- */}
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Prénom
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  {errors.firstName && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <Button type="button" onClick={nextStep} className="w-full">
                  Suivant
                </Button>
              </>
            )}

            {/* --- Étape 2 : Contact et adresse --- */}
            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="text"
                    value={formData.telephone}
                    onChange={(e) =>
                      handleInputChange("telephone", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  {errors.telephone && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.telephone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={formData.adresse}
                    onChange={(e) =>
                      handleInputChange("adresse", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  {errors.adresse && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.adresse}
                    </p>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button type="button" onClick={prevStep} variant="secondary">
                    Retour
                  </Button>
                  <Button type="button" onClick={nextStep} variant="primary">
                    Suivant
                  </Button>
                </div>
              </>
            )}

            {/* --- Étape 3 : Mot de passe --- */}
            {step === 3 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword.password ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((prev) => ({
                          ...prev,
                          password: !prev.password,
                        }))
                      }
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400"
                    >
                      {showPassword.password ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword.confirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        handleInputChange("confirmPassword", e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((prev) => ({
                          ...prev,
                          confirmPassword: !prev.confirmPassword,
                        }))
                      }
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400"
                    >
                      {showPassword.confirmPassword ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button type="button" onClick={prevStep} variant="secondary">
                    Retour
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isLoading}
                  >
                    Créer mon compte
                  </Button>
                </div>
              </>
            )}
          </form>

          {/* Liens bas de page */}
          <div className="mt-6 flex items-center justify-between text-sm">
            <Link
              to="/"
              className="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-1" /> Retour à l'accueil
            </Link>
            <Link
              to="/client/login"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700"
            >
              Déjà un compte ?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
