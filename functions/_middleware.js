// Redirection permanente des adresses secondaires vers le domaine du site.
// Écrit le 02/12/2026 : la relecture à l'aveugle du site (point 1 de « Site terminé ? ») demande que
// l'adresse *.pages.dev renvoie en 301 vers https://rollerskateaesthetic.com/.
// Le projet Cloudflare Pages qui sert le site s'appelle `rollerskateaesthetic-git` : son alias est
// `rollerskateaesthetic-git.pages.dev`. ⛔ `rollerskateaesthetic.pages.dev` est un AUTRE projet, ancien,
// sans lien git, figé au 06/08/2026 : ce code ne l'atteint pas.
// Les adresses de déploiement (<hash>.rollerskateaesthetic-git.pages.dev) ne sont PAS redirigées :
// les contrôles après envoi s'en servent pour lire un déploiement précis.
const DOMAINE = "rollerskateaesthetic.com";
const HOTES_A_REDIRIGER = new Set(["rollerskateaesthetic-git.pages.dev", "www.rollerskateaesthetic.com"]);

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
