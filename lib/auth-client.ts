import { createAuthClient } from "better-auth/react";

// Cliente para el navegador: le habla a /api/auth en nombre de la pantalla
export const authClient = createAuthClient();