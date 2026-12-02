// Redirection permanente des adresses secondaires vers le domaine du site.
// Écrit le 02/12/2026 : la relecture à l'aveugle du site (point 1 de « Site terminé ? ») a trouvé
// que https://rollerskateaesthetic.pages.dev/ servait encore des pages au lieu de renvoyer en 301
// vers https://rollerskateaesthetic.com/ — deux copies du même site, dont une ancienne.
// Seuls l'alias de production `rollerskateaesthetic.pages.dev` et `www.rollerskateaesthetic.com`
// sont redirigés. Les adresses de déploiement (<hash>.rollerskateaesthetic.pages.dev) ne le sont PAS :
// les contrôles après envoi s'en servent pour lire un déploiement précis.
const DOMAINE = "rollerskateaesthetic.com";
const HOTES_A_REDIRIGER = new Set(["rollerskateaesthetic.pages.dev", "www.rollerskateaesthetic.com"]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (HOTES_A_REDIRIGER.has(url.hostname)) {
    url.hostname = DOMAINE;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
