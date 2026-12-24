========================================================================
COMO ACTIVAR EL MARCADOR GLOBAL Y EL ATLAS DE VISITANTES EN VERCEL
(GRATIS, 3 CLICS — MISMA BASE DE DATOS UPSTASH REDIS)
========================================================================

El sitio ya trae incluidos los dos endpoints serverless en:
  api/scores.js   -> Top 10 global para los 7 modos de Academic Rex Arcade
  api/visits.js   -> Atlas Dorado de Visitantes por pais (cero IPs ni datos
                     personales; usa la cabecera automatica de pais de Vercel)

Mientras no conectes la base de datos, tanto los 7 juegos como el Atlas
de Visitantes funcionan perfectamente en modo Local (sin errores). Para
activar el modo Global permanente para todo el mundo:

1. Sube estos archivos a tu repositorio de GitHub (mariafguzman-website)
   para que Vercel haga el despliegue normalmente.
2. Entra a tu proyecto en Vercel -> pestana "Storage" -> "Create Database"
   -> elige "Upstash" -> "Upstash for Redis" (Plan Free, $0).
3. Dale "Connect" a tu proyecto mariafguzman-website (eso crea
   automaticamente las variables UPSTASH_REDIS_REST_URL y
   UPSTASH_REDIS_REST_TOKEN) y haz un "Redeploy" en Deployments.

Listo! Al terminar el Redeploy:
- El marcador del Arcade cambiara de "Local" a "Global" en los 7 modos
  (incluido 07 El Gancho del Abuelo).
- El Atlas Dorado del footer cambiara a "Global", encendera en dorado
  cada pais que te visite y mostrara una estrella en el pais del visitante.
