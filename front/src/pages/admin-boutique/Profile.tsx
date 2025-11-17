// import React, { useState, useEffect } from "react";
// import api from "../../utils/api";

// interface User {
//   id: string;
//   name: string;
//   firstName: string;
//   email: string;
//   numCin: string;
//   dateNaissance: string;
//   telephone: string;
//   adresse: string;
//   statut: "actif" | "inactif";
//   avatar?: string;
//   role_id?: number;
// }

// export const Profile: React.FC = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isEditing, setIsEditing] = useState(false);

//   // Exemple d’URL à modifier selon ton backend

//   useEffect(() => {
//     api
//       .get("/api/user/me")
//       .then((res) => setUser(res.data))
//       .catch((err) =>
//         console.error("Erreur lors du chargement du profil:", err)
//       );
//   }, []);

//   const handleUpdate = async (updatedUser: User) => {
//     try {
//       await api.put(`/api/user/update-user/${updatedUser.id}`, updatedUser);
//       setUser(updatedUser); // mise à jour frontend
//       setIsEditing(false);
//     } catch (error) {
//       console.error("Erreur lors de la mise à jour:", error);
//     }
//   };

//   if (!user)
//     return <p className="text-center text-gray-500 mt-10">Chargement...</p>;

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-6 max-w-md w-full">
//         <div className="flex flex-col items-center">
//           <img
//             src={user.avatar || "https://via.placeholder.com/100"}
//             alt="avatar"
//             className="w-24 h-24 rounded-full object-cover mb-4 border"
//           />
//           <h2 className="text-xl font-semibold">
//             {user.firstName} {user.name}
//           </h2>
//           <p className="text-gray-500">{user.email}</p>
//           <p className="text-sm text-gray-400">{user.statut}</p>

//           <button
//             onClick={() => setIsEditing(true)}
//             className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
//           >
//             Modifier
//           </button>
//         </div>

//         <div className="mt-6 text-sm text-gray-700 space-y-2">
//           <p>
//             <strong>CIN:</strong> {user.numCin}
//           </p>
//           <p>
//             <strong>Date de naissance:</strong>{" "}
//             {new Date(user.dateNaissance).toLocaleDateString()}
//           </p>
//           <p>
//             <strong>Téléphone:</strong> {user.telephone || "Non renseigné"}
//           </p>
//           <p>
//             <strong>Adresse:</strong> {user.adresse || "Non renseignée"}
//           </p>
//         </div>
//       </div>

//       {isEditing && (
//         <EditProfileModal
//           user={user}
//           onClose={() => setIsEditing(false)}
//           onSave={handleUpdate}
//         />
//       )}
//     </div>
//   );
// };

// interface Props {
//   user: User;
//   onClose: () => void;
//   onSave: (data: User) => void;
// }

// const EditProfileModal: React.FC<Props> = ({ user, onClose, onSave }) => {
//   const [form, setForm] = useState<User>(user);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleSubmit = () => onSave(form);

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
//       <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
//         <h3 className="text-lg font-semibold mb-4 text-center">
//           Modifier le profil
//         </h3>

//         <div className="grid grid-cols-2 gap-3">
//           <input
//             name="firstName"
//             value={form.firstName}
//             onChange={handleChange}
//             placeholder="Prénom"
//             className="border p-2 rounded-lg"
//           />
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="Nom"
//             className="border p-2 rounded-lg"
//           />
//           <input
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Email"
//             className="border p-2 rounded-lg col-span-2"
//           />
//           <input
//             name="telephone"
//             value={form.telephone || ""}
//             onChange={handleChange}
//             placeholder="Téléphone"
//             className="border p-2 rounded-lg col-span-2"
//           />
//           <input
//             name="adresse"
//             value={form.adresse || ""}
//             onChange={handleChange}
//             placeholder="Adresse"
//             className="border p-2 rounded-lg col-span-2"
//           />
//         </div>

//         <div className="mt-6 flex justify-end space-x-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
//           >
//             Annuler
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//           >
//             Enregistrer
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// import React, { useState, useEffect } from "react";
// import api from "../../utils/api";

// interface User {
//   id: string;
//   name: string;
//   firstName: string;
//   email: string;
//   numCin: string;
//   dateNaissance: string;
//   telephone: string;
//   adresse: string;
//   statut: "actif" | "inactif";
//   avatar?: string| File| null|undefined;
//   role_id?: number;
// }

// export const Profile: React.FC = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         setLoading(true);
//         const res = await api.get("/api/user/me");
//         setUser(res.data);
//         setError(null);
//       } catch (err) {
//         console.error("Erreur lors du chargement du profil:", err);
//         setError("Impossible de charger le profil. Veuillez réessayer.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProfile();
//   }, []);

//   const handleUpdate = async (updatedUser: User) => {
//     try {
//       await api.post(`/api/user/update-user/${updatedUser.id}`, updatedUser,{headers:{
//         "Content-Type"  :"multipart/form-data"
//       }});
//       setUser(updatedUser);
//       setIsEditing(false);
//       setError(null);
//     } catch (error) {
//       console.error("Erreur lors de la mise à jour:", error);
//       setError("Erreur lors de la mise à jour du profil.");
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <p className="text-gray-500">Chargement...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
//           <p className="text-red-700">{error}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!user) return null;

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-6 max-w-md w-full">
//         <div className="flex flex-col items-center">
//           <div className="relative">
//             <img
//               src={user.avatar || "https://via.placeholder.com/100"}
//               alt={`Avatar de ${user.firstName} ${user.name}`}
//               className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-gray-200"
//             />
//             <div
//               className={`absolute bottom-4 right-0 w-4 h-4 rounded-full border-2 border-white ${
//                 user.statut === "actif" ? "bg-green-500" : "bg-gray-400"
//               }`}
//             ></div>
//           </div>

//           <h2 className="text-2xl font-semibold text-gray-800">
//             {user.firstName} {user.name}
//           </h2>
//           <p className="text-gray-600 mt-1">{user.email}</p>
//           <span
//             className={`mt-2 px-3 py-1 rounded-full text-xs font-medium ${
//               user.statut === "actif"
//                 ? "bg-green-100 text-green-800"
//                 : "bg-gray-100 text-gray-800"
//             }`}
//           >
//             {user.statut.charAt(0).toUpperCase() + user.statut.slice(1)}
//           </span>

//           <button
//             onClick={() => setIsEditing(true)}
//             className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium"
//           >
//             Modifier le profil
//           </button>
//         </div>

//         <div className="mt-8 space-y-4">
//           <div className="border-t pt-4">
//             <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
//               Informations personnelles
//             </h3>

//             <div className="space-y-3">
//               <div className="flex justify-between items-center py-2">
//                 <span className="text-gray-600 font-medium">CIN:</span>
//                 <span className="text-gray-800">{user.numCin}</span>
//               </div>

//               <div className="flex justify-between items-center py-2">
//                 <span className="text-gray-600 font-medium">
//                   Date de naissance:
//                 </span>
//                 <span className="text-gray-800">
//                   {new Date(user.dateNaissance).toLocaleDateString("fr-FR")}
//                 </span>
//               </div>

//               <div className="flex justify-between items-center py-2">
//                 <span className="text-gray-600 font-medium">Téléphone:</span>
//                 <span className="text-gray-800">
//                   {user.telephone || "Non renseigné"}
//                 </span>
//               </div>

//               <div className="flex justify-between items-start py-2">
//                 <span className="text-gray-600 font-medium">Adresse:</span>
//                 <span className="text-gray-800 text-right max-w-xs">
//                   {user.adresse || "Non renseignée"}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {isEditing && (
//         <EditProfileModal
//           user={user}
//           onClose={() => setIsEditing(false)}
//           onSave={handleUpdate}
//         />
//       )}
//     </div>
//   );
// };

// interface Props {
//   user: User;
//   onClose: () => void;
//   onSave: (data: User) => void;
// }

// const EditProfileModal: React.FC<Props> = ({ user, onClose, onSave }) => {
//   const [form, setForm] = useState<User>(user);
//   const [saving, setSaving] = useState(false);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleSubmit = async () => {
//     setSaving(true);
//     try {
//       await onSave(form);
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <h3 className="text-xl font-semibold mb-6 text-gray-800">
//           Modifier le profil
//         </h3>

//         <div className="space-y-4">
//           <div className="grid grid-cols-2 gap-3">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Prénom
//               </label>
//               <input
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 placeholder="Prénom"
//                 className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Nom
//               </label>
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Nom"
//                 className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               name="email"
//               type="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Email"
//               className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Téléphone
//             </label>
//             <input
//               name="telephone"
//               type="tel"
//               value={form.telephone || ""}
//               onChange={handleChange}
//               placeholder="Téléphone"
//               className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Adresse
//             </label>
//             <input
//               name="adresse"
//               value={form.adresse || ""}
//               onChange={handleChange}
//               placeholder="Adresse"
//               className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//             />
//           </div>
//         </div>

//         <div className="mt-6 flex justify-end space-x-3">
//           <button
//             onClick={onClose}
//             disabled={saving}
//             className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium disabled:opacity-50"
//           >
//             Annuler
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={saving}
//             className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium disabled:opacity-50 flex items-center"
//           >
//             {saving ? (
//               <>
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                 Enregistrement...
//               </>
//             ) : (
//               "Enregistrer"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// import React, { useState, useEffect } from "react";
// import api from "../../utils/api";

// interface User {
//   id: string;
//   name: string;
//   firstName: string;
//   email: string;
//   numCin: string;
//   dateNaissance: string;
//   telephone: string;
//   adresse: string;
//   statut: "actif" | "inactif";
//   avatar?: string | File | null;
//   role_id?: number;
//   password?:string
// }

// export const Profile: React.FC = () => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         setLoading(true);
//         const res = await api.get("/api/user/me");
//         setUser(res.data);
//         setError(null);
//       } catch (err) {
//         console.error("Erreur lors du chargement du profil:", err);
//         setError("Impossible de charger le profil. Veuillez réessayer.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProfile();
//   }, []);

//   const handleUpdate = async (updatedUser: User) => {
//     try {
//       const formData = new FormData();

//       // Champs textuels
//       formData.append("name", updatedUser.name);
//       formData.append("firstName", updatedUser.firstName);
//       formData.append("email", updatedUser.email);
//       formData.append("telephone", updatedUser.telephone || "");
//       formData.append("adresse", updatedUser.adresse || "");
//       formData.append("numCin", updatedUser.numCin);
//       formData.append("dateNaissance", updatedUser.dateNaissance);
//       formData.append("statut", updatedUser.statut);
//       if(updatedUser.password)
//       formData.append("password", updatedUser.password);

//       // Avatar si modifié
//       if (updatedUser.avatar instanceof File) {
//         formData.append("avatar", updatedUser.avatar);
//       }

//       // Envoi
//       const res = await api.post(
//         `/api/user/update-user/${updatedUser.id}`,
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       setUser(res.data); // backend doit renvoyer user mis à jour
//       setIsEditing(false);
//       setError(null);
//     } catch (error) {
//       console.error("Erreur lors de la mise à jour:", error);
//       setError("Erreur lors de la mise à jour du profil.");
//     }
//   };

//   if (loading)
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <p className="text-gray-500">Chargement...</p>
//         </div>
//       </div>
//     );

//   if (error)
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
//           <p className="text-red-700">{error}</p>
//         </div>
//       </div>
//     );

//   if (!user) return null;

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-6 max-w-md w-full">
//         <div className="flex flex-col items-center">
//           <div className="relative">
//             <img
//               src={
//                 typeof user.avatar === "string"
//                   ? user.avatar
//                   : "https://via.placeholder.com/100"
//               }
//               alt="avatar utilisateur"
//               className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-gray-200"
//             />

//             <div
//               className={`absolute bottom-4 right-0 w-4 h-4 rounded-full border-2 border-white ${
//                 user.statut === "actif" ? "bg-green-500" : "bg-gray-400"
//               }`}
//             ></div>
//           </div>

//           <h2 className="text-2xl font-semibold text-gray-800">
//             {user.firstName} {user.name}
//           </h2>

//           <p className="text-gray-600 mt-1">{user.email}</p>

//           <span
//             className={`mt-2 px-3 py-1 rounded-full text-xs font-medium ${
//               user.statut === "actif"
//                 ? "bg-green-100 text-green-800"
//                 : "bg-gray-100 text-gray-800"
//             }`}
//           >
//             {user.statut.charAt(0).toUpperCase() + user.statut.slice(1)}
//           </span>

//           <button
//             onClick={() => setIsEditing(true)}
//             className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium"
//           >
//             Modifier le profil
//           </button>
//         </div>

//         <div className="mt-8 space-y-4">
//           <div className="border-t pt-4">
//             <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
//               Informations personnelles
//             </h3>

//             <div className="space-y-3">
//               <div className="flex justify-between py-2">
//                 <span className="text-gray-600 font-medium">CIN:</span>
//                 <span className="text-gray-800">{user.numCin}</span>
//               </div>

//               <div className="flex justify-between py-2">
//                 <span className="text-gray-600 font-medium">
//                   Date de naissance:
//                 </span>
//                 <span className="text-gray-800">
//                   {new Date(user.dateNaissance).toLocaleDateString("fr-FR")}
//                 </span>
//               </div>

//               <div className="flex justify-between py-2">
//                 <span className="text-gray-600 font-medium">Téléphone:</span>
//                 <span className="text-gray-800">
//                   {user.telephone || "Non renseigné"}
//                 </span>
//               </div>

//               <div className="flex justify-between py-2">
//                 <span className="text-gray-600 font-medium">Adresse:</span>
//                 <span className="text-gray-800">
//                   {user.adresse || "Non renseignée"}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {isEditing && (
//         <EditProfileModal
//           user={user}
//           onClose={() => setIsEditing(false)}
//           onSave={handleUpdate}
//         />
//       )}
//     </div>
//   );
// };

// interface Props {
//   user: User;
//   onClose: () => void;
//   onSave: (data: User) => void;
// }

// const EditProfileModal: React.FC<Props> = ({ user, onClose, onSave }) => {
//   const [form, setForm] = useState<User>(user);
//   const [preview, setPreview] = useState<string | null>(
//     typeof user.avatar === "string" ? user.avatar : null
//   );
//   const [saving, setSaving] = useState(false);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!e.target.files || e.target.files.length === 0) return;

//     const file = e.target.files[0];
//     setForm({ ...form, avatar: file });

//     // preview
//     setPreview(URL.createObjectURL(file));
//   };

//   const handleSubmit = async () => {
//     setSaving(true);
//     await onSave(form);
//     setSaving(false);
//   };

//   return (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <h3 className="text-xl font-semibold mb-6 text-gray-800">
//           Modifier le profil
//         </h3>

//         <div className="space-y-4">

//           {/* Avatar field */}
//           <div className="flex flex-col items-center">
//             <img
//               src={preview || "https://via.placeholder.com/100"}
//               className="w-24 h-24 rounded-full object-cover mb-2 border-4 border-gray-200"
//             />

//             <input
//               type="file"
//               accept="image/*"
//               onChange={handleFileChange}
//               className="mt-2"
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Prénom
//               </label>
//               <input
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 className="w-full border border-gray-300 p-2 rounded-lg"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Nom
//               </label>
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 className="w-full border border-gray-300 p-2 rounded-lg"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               name="email"
//               type="email"
//               value={form.email}
//               onChange={handleChange}
//               className="w-full border border-gray-300 p-2 rounded-lg"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Téléphone
//             </label>
//             <input
//               name="telephone"
//               value={form.telephone || ""}
//               onChange={handleChange}
//               className="w-full border border-gray-300 p-2 rounded-lg"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Adresse
//             </label>
//             <input
//               name="adresse"
//               value={form.adresse || ""}
//               onChange={handleChange}
//               className="w-full border border-gray-300 p-2 rounded-lg"
//             />
//           </div>
//         </div>

//         <div className="mt-6 flex justify-end space-x-3">
//           <button
//             onClick={onClose}
//             disabled={saving}
//             className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50"
//           >
//             Annuler
//           </button>
//           <button
//             onClick={handleSubmit}
//             disabled={saving}
//             className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center"
//           >
//             {saving ? (
//               <>
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                 Enregistrement...
//               </>
//             ) : (
//               "Enregistrer"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


import React, { useState, useEffect } from "react";
import api from "../../utils/api";

interface User {
  id: string;
  name: string;
  firstName: string;
  email: string;
  numCin: string;
  dateNaissance: string;
  telephone: string;
  adresse: string;
  statut: "actif" | "inactif";
  avatar?: string | File | null;
  role_id?: number;
  password?: string;
}

export const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/user/me");
        setUser(res.data);
      } catch (err) {
        setError("Impossible de charger le profil. Veuillez réessayer.");
        console.log(err)
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async (updatedUser: User) => {
    try {
      const formData = new FormData();

      formData.append("name", updatedUser.name);
      formData.append("firstName", updatedUser.firstName);
      formData.append("email", updatedUser.email);
      formData.append("telephone", updatedUser.telephone || "");
      formData.append("adresse", updatedUser.adresse || "");
      formData.append("numCin", updatedUser.numCin);
      formData.append("dateNaissance", updatedUser.dateNaissance);
      formData.append("statut", updatedUser.statut);

      // mot de passe facultatif
      if (updatedUser.password && updatedUser.password.trim() !== "")
        formData.append("password", updatedUser.password);

      // avatar
      if (updatedUser.avatar instanceof File) {
        formData.append("avatar", updatedUser.avatar);
      }

      const res = await api.post(
        `/api/user/update-user/${updatedUser.id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      
      
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      setIsEditing(false);
      setError(null);
    } catch (error) {
      setError("Erreur lors de la mise à jour du profil.");
      console.log(error)
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-md w-full">
        <div className="flex flex-col items-center">
          <div className="relative">
            <img
              src={
                typeof user.avatar === "string"
                  ? user.avatar
                  : "https://via.placeholder.com/100"
              }
              alt="avatar utilisateur"
              className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-gray-200"
            />

            <div
              className={`absolute bottom-4 right-0 w-4 h-4 rounded-full border-2 border-white ${
                user.statut === "actif" ? "bg-green-500" : "bg-gray-400"
              }`}
            ></div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-800">
            {user.firstName} {user.name}
          </h2>

          <p className="text-gray-600 mt-1">{user.email}</p>

          <span
            className={`mt-2 px-3 py-1 rounded-full text-xs font-medium ${
              user.statut === "actif"
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {user.statut.charAt(0).toUpperCase() + user.statut.slice(1)}
          </span>

          <button
            onClick={() => setIsEditing(true)}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium"
          >
            Modifier le profil
          </button>
        </div>

        <div className="mt-8 space-y-4">
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
              Informations personnelles
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">CIN:</span>
                <span className="text-gray-800">{user.numCin}</span>
              </div>

              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">
                  Date de naissance:
                </span>
                <span className="text-gray-800">
                  {new Date(user.dateNaissance).toLocaleDateString("fr-FR")}
                </span>
              </div>

              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">Téléphone:</span>
                <span className="text-gray-800">
                  {user.telephone || "Non renseigné"}
                </span>
              </div>

              <div className="flex justify-between py-2">
                <span className="text-gray-600 font-medium">Adresse:</span>
                <span className="text-gray-800">
                  {user.adresse || "Non renseignée"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isEditing && (
        <EditProfileModal
          user={user}
          onClose={() => setIsEditing(false)}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
};

interface Props {
  user: User;
  onClose: () => void;
  onSave: (data: User) => void;
}

const EditProfileModal: React.FC<Props> = ({ user, onClose, onSave }) => {
  const [form, setForm] = useState<User>({ ...user, password: "" });
  const [preview, setPreview] = useState<string | null>(
    typeof user.avatar === "string" ? user.avatar : null
  );
  const [saving, setSaving] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    setForm({ ...form, avatar: file });

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    setSaving(true);
    await onSave(form);
    setSaving(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          Modifier le profil
        </h3>

        <div className="space-y-4">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <img
              src={preview || "https://via.placeholder.com/100"}
              className="w-24 h-24 rounded-full object-cover mb-2 border-4 border-gray-200"
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-2"
            />
          </div>

          {/* Prénom + Nom */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1">
                Prénom
              </label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-lg"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1">
                Nom
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-lg"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg"
            />
          </div>

          {/* Téléphone */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
              Téléphone
            </label>
            <input
              name="telephone"
              value={form.telephone || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg"
            />
          </div>

          {/* Adresse */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
              Adresse
            </label>
            <input
              name="adresse"
              value={form.adresse || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg"
            />
          </div>

          {/* Mot de passe */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1">
              Nouveau mot de passe 
            </label>
            <input
              name="password"
              type="password"
              value={form.password || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg"
              placeholder="Laissez vide pour ne pas changer"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            disabled={saving}
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Enregistrement...
              </>
            ) : (
              "Enregistrer"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
