// Traduce los códigos de error de Firebase Authentication a mensajes claros
const MESSAGES = {
  "auth/invalid-credential": "El email o la contraseña no son correctos.",
  "auth/wrong-password": "El email o la contraseña no son correctos.",
  "auth/user-not-found": "El email o la contraseña no son correctos.",
  "auth/invalid-email": "El email no es válido.",
  "auth/user-disabled": "Esta cuenta fue deshabilitada.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese email. Probá ingresar.",
  "auth/weak-password": "La contraseña es muy débil: usá al menos 6 caracteres.",
  "auth/too-many-requests": "Hubo demasiados intentos. Esperá unos minutos y volvé a probar.",
  "auth/operation-not-allowed":
    "El registro con email y contraseña no está habilitado en Firebase (Authentication > Sign-in method).",
  "auth/configuration-not-found":
    "Firebase Authentication no está activado en el proyecto (Authentication > Comenzar).",
  "auth/network-request-failed": "No hay conexión. Revisá tu internet e intentá de nuevo.",
  "app/not-configured": "Firebase no está configurado. Completá las variables VITE_FIREBASE_* del .env.",
};

export function getAuthErrorMessage(error) {
  return MESSAGES[error?.code] || "No pudimos completar la operación. Intentá de nuevo.";
}
