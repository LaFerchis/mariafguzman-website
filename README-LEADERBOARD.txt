========================================================================
COMO ACTIVAR EL MARCADOR GLOBAL PERMANENTE EN VERCEL (GRATIS, 3 CLICS)
========================================================================

El mini-juego (game.html) ya trae incluido su backend en:
  api/scores.js

Mientras no conectes la base de datos, el juego funciona perfectamente con
guardado local en el navegador (sin errores). Para que CUALQUIER persona
que entre a mariafguzman.com vea el Top 10 global permanente y compita por
el #1:

1. Sube estos archivos a tu repositorio de GitHub (mariafguzman-website)
   para que Vercel haga el despliegue normalmente.
2. Entra a tu proyecto en Vercel -> pestaña "Storage" -> "Create Database"
   -> elige "Upstash" -> "Upstash for Redis" (Plan Free, $0).
3. Dale "Connect" a tu proyecto mariafguzman-website (eso crea
   automaticamente las variables UPSTASH_REDIS_REST_URL y
   UPSTASH_REDIS_REST_TOKEN) y haz un "Redeploy" en Deployments.

¡Listo! En cuanto termine ese Redeploy, el marcador cambiara de "Local"
a "Global" y todos los apodos y records quedaran guardados para siempre
(uno para Fuga del Horizonte y otro para Runner Orbital).
