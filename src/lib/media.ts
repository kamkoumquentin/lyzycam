import fs from "node:fs";
import path from "node:path";

/**
 * Indique si un fichier existe réellement dans le dossier `public/`.
 *
 * Utilisé par les composants serveur pour n’afficher `next/image` que
 * lorsque le visuel définitif a été déposé au bon endroit. Sinon, le visuel
 * de repli est rendu directement, sans requête réseau inutile ni 404 dans
 * la console du navigateur.
 *
 * À n’utiliser que côté serveur (composants serveur, pages, routes).
 */
export function hasPublicFile(publicPath: string): boolean {
  try {
    const normalized = publicPath.replace(/^\/+/, "");
    const filePath = path.join(process.cwd(), "public", normalized);
    return fs.existsSync(filePath) && fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
