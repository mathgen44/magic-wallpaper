# Magic Wallpaper

Fond d'écran dynamique et modulaire pour Windows 10 / 11. On compose son bureau avec des **briques** (horloge, lanceur d'applications, météo, agenda, média en cours, visualiseur audio, infos système façon Rainmeter, flux RSS, carrousel d'images, soleil, lune, texte…) dans un éditeur visuel, et le résultat s'affiche **derrière les icônes du bureau**.

- Éditeur glisser-déposer : on place, déplace et redimensionne les briques sur une grille aimantée
- Thèmes prêts à l'emploi (Nuit, Aurore, Forêt, Néon, Graphite, Océan, Terminal, Mustang), entièrement personnalisables : couleurs, transparence, flou, arrondis, police, fond (couleur, dégradé, image, vidéo ou vidéos qui suivent l'heure du jour)
- Habillage **Mustang** : cartes en fibre de carbone et brique Système en tableau de bord (compte-tours pour le CPU, compteur de vitesse pour le réseau, pression d'huile pour la RAM, carburant pour l'espace disque, températures eau / huile, shift lights, compteur kilométrique) ; le style « Cadrans » de la brique Système est aussi disponible avec les autres thèmes, et les cadrans se rangent par groupes (grands, moyens, petits) par glisser-déposer
- Multi-écrans : plusieurs dispositions nommées, chacune affectée à un ou plusieurs écrans (ou aucun fond sur un écran donné)
- Briques interactives : un clic sur une zone vide du bureau ouvre un article RSS ou pilote la lecture (lecture/pause, suivant, précédent)
- Léger : application Tauri (Rust + WebView2), installeur de quelques Mo, sans droits administrateur
- Vit dans la zone de notification : éditeur, pause, rechargement, démarrage avec Windows

## Installation (utilisateurs)

1. Téléchargez `Magic Wallpaper_x.y.z_x64-setup.exe` depuis la page **Releases** du dépôt.
2. Lancez-le. L'installation se fait pour votre compte uniquement, sans droits administrateur.
3. Au premier lancement, l'éditeur s'ouvre et le démarrage automatique avec Windows est activé (désactivable dans *Réglages*).

> L'application s'appelait **Dynamic Background** jusqu'à la v0.4. L'installeur de Magic Wallpaper ferme et désinstalle automatiquement l'ancienne version ; vos dispositions et le démarrage automatique sont repris.

> L'installeur n'est pas signé numériquement : Windows SmartScreen peut afficher « Windows a protégé votre ordinateur ». Cliquez sur **Informations complémentaires → Exécuter quand même**.

WebView2 est déjà présent sur Windows 10 (à jour) et 11 ; sinon l'installeur le télécharge automatiquement.

## Utilisation

- **Icône de la zone de notification** : clic gauche = éditeur ; clic droit = pause, recharger, quitter.
- **Mode jeu** : quand un jeu tourne, la **vidéo de fond est coupée** et remplacée par son dégradé (les briques restent affichées et à jour) ou, au choix, le fond d'écran est **fermé** (libère aussi la mémoire) ; la vidéo revient une dizaine de secondes après la fermeture du jeu. Sont reconnus : les jeux des bibliothèques Steam et Epic, ceux installés par GOG, Xbox, Riot, Ubisoft, EA ou Battle.net, les jeux en plein écran exclusif, et les exécutables ajoutés dans *Réglages → Mode jeu → Autres jeux*. En option : toute application en plein écran (vidéos, présentations).
- **Mises à jour** : l'application vérifie sur GitHub, 20 s après le démarrage puis toutes les 12 h, si une version plus récente est publiée. Si c'est le cas, une entrée *Mise à jour disponible* apparaît en tête du menu de la zone de notification et un bouton dans la barre de l'éditeur ; tous deux ouvrent la page de téléchargement. Rien n'est installé automatiquement. Désactivable dans *Réglages → Application* ; *Réglages → À propos → Vérifier maintenant* force une vérification.
- **Ajouter une brique** : cliquez dessus dans la palette de gauche, ou glissez-la sur l'aperçu.
- **Dispositions et écrans** : la barre du haut affiche la disposition en cours d'édition et les écrans où elle est affichée — cliquez sur un écran pour l'y activer ou l'en retirer. **+** crée une nouvelle disposition (copie de l'actuelle). Le même réglage existe dans *Réglages → Écrans*.
- **Déplacer / redimensionner** : à la souris sur l'aperçu, ou avec les champs *Position* de l'inspecteur.
- **Raccourcis** : flèches (Maj = ×4), Suppr, Ctrl+D (dupliquer), Ctrl+Z / Ctrl+Y, Ctrl+S (appliquer).
- Chaque modification est enregistrée et appliquée en direct sur le bureau. Si vous désactivez ce mode (*Réglages → Application*), un bouton **Appliquer au bureau** apparaît (Ctrl+S).
- **Exporter / Importer** une disposition (`.json`) pour la sauvegarder ou la partager.

## Briques

| Brique | Source des données |
|---|---|
| Horloge, Texte | — |
| Lanceur d'applications | Applications du menu Démarrer (programmes et Microsoft Store, avec icônes), jeux Steam (jaquettes) et Epic Games. Rangement automatique en catégories (Jeux, Musique & vidéo, Créativité, Bureautique, Internet, Développement, Utilitaires…) modifiable, favoris, applications ajoutées à la main. Les catégories sont des tiroirs qui s'ouvrent d'un clic |
| Météo | [Open-Meteo](https://open-meteo.com) (gratuit, sans clé). Lieu : automatique (adresse IP) ou ville recherchée |
| Soleil, Lune | Calculés localement (algorithmes SunCalc / Meeus) — lever, coucher, durée du jour, phase, prochaines pleine / nouvelle lune |
| Agenda | Adresse iCal (.ics) : Google Agenda (*Paramètres → votre agenda → Adresse secrète au format iCal*), Outlook (*Calendrier → Calendriers partagés → Publier*), Nextcloud… Récurrences prises en charge |
| Média en cours | Contrôles multimédias de Windows (Spotify, navigateurs, Lecteur multimédia, VLC…) |
| Visualiseur audio | Capture du son de la sortie audio par défaut (WASAPI *loopback*) |
| Infos système | CPU, RAM, disques, réseau, temps depuis le dernier allumage (démarrage rapide de Windows compris, d'après le journal Système) ; GPU (utilisation, VRAM, température) via les compteurs Windows ; température CPU via Windows ou [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor) (*Options → Remote Web Server*) |
| Flux RSS | Flux RSS / Atom / JSON Feed |
| Carrousel | Dossier d'images ou liste d'adresses |

## Fond vidéo

*Thème → Fond → Type de fond* :

- **Thème vidéo** (fond par défaut des nouvelles dispositions, avec le thème fourni **Ciel** : collines sous un ciel d'aube, de jour, de coucher de soleil et de nuit étoilée) : on choisit un thème dans la liste. Chaque thème est un **sous-dossier** de `Vidéos\Magic Wallpaper\` (bouton *Ouvrir le dossier* ; *Actualiser* après en avoir ajouté un) :
  - **une seule vidéo** dans le dossier : elle est jouée en permanence ;
  - **plusieurs vidéos** nommées `aube`, `jour`, `coucher` (ou `crepuscule`) et `nuit` (ou `dawn`, `day`, `dusk`/`sunset`, `night`) : l'ambiance suit le moment de la journée, avec un fondu enchaîné. S'il manque une ambiance, la plus proche est utilisée.
  - Changement **selon le soleil** (heures réelles de lever et de coucher au lieu choisi, comme la brique Soleil) ou **à heures fixes** ; *Ambiance affichée* force une ambiance pour vérifier ses vidéos.
  - **Personnalisé** : un dossier quelconque et/ou une vidéo choisie pour chaque ambiance.
  - Sans aucun thème, le dégradé du thème de couleurs s'affiche.
- **Vidéo** : une vidéo personnelle (MP4 H.264 ou WebM), lue en boucle et sans le son.

Réglages communs : vitesse de lecture, remplir / ajuster, assombrir, flou.

Les thèmes fournis avec l'installeur sont dans `src-tauri/video-themes/<thème>/` (ressources de l'application, `bundle.resources` de `tauri.conf.json`) ; un thème de l'utilisateur du même nom les remplace. Les vidéos de « Ciel » sont générées par `python scripts/theme-ciel.py` (numpy + ffmpeg) : plans fixes de 20 s en 1080p, boucle sans raccord, ~1 Mo chacune.

Conseils : des plans fixes avec peu de mouvement (eau, nuages, lumières qui clignotent) se prêtent le mieux à une boucle ; préférez des vidéos de 10 à 30 s en 1080p (ou à la définition de l'écran), encodées en H.264 avec un débit modéré — la lecture est décodée par le GPU et la vidéo est mise en pause quand le fond est en pause.

## Compiler l'installeur

### Avec GitHub Actions (recommandé)

Le workflow `.github/workflows/release.yml` compile l'installeur sur un runner Windows :

```bash
git tag v0.1.0
git push origin v0.1.0
```

Une release **brouillon** est créée avec le `setup.exe` ; il reste à la publier. **Tant qu'elle reste en brouillon, les applications installées ne la voient pas** (la recherche de mise à jour utilise la dernière release publiée, hors préversions). On peut aussi lancer le workflow à la main (onglet *Actions → Release → Run workflow*) : l'installeur est alors dans les *artifacts* du run.

Pensez à aligner le numéro de version dans `package.json`, `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json` avant de taguer.

### En local (Windows)

Prérequis : [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) (toolchain MSVC) et les *Build Tools* Visual Studio (C++).

```bash
npm install
npm run tauri dev      # lance l'application en mode développement
npm run tauri build    # produit src-tauri/target/release/bundle/nsis/*-setup.exe
```

`npm run dev` seul ouvre l'éditeur dans un navigateur avec des données simulées : pratique pour travailler l'interface sans recompiler le Rust.

## Architecture

```
index.html / src/editor/     Éditeur (palette, aperçu, inspecteur, historique)
wallpaper.html / src/wallpaper.js   Page affichée en fond d'écran (une fenêtre par écran)
src/board.js                 Rendu d'une configuration — partagé par l'éditeur et le fond
src/widgets/                 Les briques (une par fichier) + registre index.js
src/themes.js, src/model.js  Thèmes prédéfinis, modèle de configuration
src/videobg.js               Fond vidéo, ambiances selon l'heure (fondu enchaîné)
src/astro.js                 Calculs soleil / lune
src/api.js                   Pont vers Rust (+ données simulées hors Tauri)
src-tauri/src/
  lib.rs                     Fenêtres, zone de notification, commandes, surveillance
  desktop.rs                 Intégration derrière les icônes (WorkerW / Progman)
  input.rs                   Clics sur le bureau relayés au fond (hook souris)
  apps.rs                    Applications installées (AppsFolder, Steam, Epic) et lancement
  legacy.rs                  Reprise des données de « Dynamic Background »
  sysmon.rs, gpu.rs          CPU, RAM, disques, réseau (sysinfo) ; GPU (PDH, DXGI, D3DKMT)
  media.rs                   Média en cours (GlobalSystemMediaTransportControls)
  audio.rs                   Capture audio + FFT pour le visualiseur
  ics.rs                     Agendas iCal (récurrences via la crate rrule)
  net.rs                     Requêtes JSON (météo, géolocalisation) avec cache
  feeds.rs                   Récupération + analyse RSS/Atom/JSON Feed (feed-rs)
  images.rs                  Listing des dossiers d'images et de vidéos
  gamemode.rs                Mode jeu (détection des jeux, vidéo coupée ou fond fermé)
  updates.rs                 Recherche de mise à jour (dernière release GitHub)
  video_themes.rs            Thèmes vidéo (Vidéos\Magic Wallpaper\<thème>, thèmes fournis)
```

La configuration est enregistrée dans `%APPDATA%\com.mathgen44.magicwallpaper\layout.json`, le journal dans `%LOCALAPPDATA%\com.mathgen44.magicwallpaper\logs\`.

### Placement derrière les icônes

`desktop.rs` gère les deux organisations du bureau Windows :

- **Classique** (Windows 10, Windows 11 avant 24H2) : le message `0x052C` envoyé à `Progman` fait créer à Explorer un calque `WorkerW` derrière les icônes ; la fenêtre du fond y est attachée.
- **Windows 11 24H2+** : les icônes (`SHELLDLL_DefView`) et le papier peint sont des enfants de `Progman`. La fenêtre devient un enfant *layered* de `Progman`, placé dans l'ordre Z juste sous les icônes.

Une surveillance toutes les 3 s répare sur place le style, la visibilité et l'ordre Z des fenêtres, les ré-attache si Explorer redémarre et ne les recrée que si les écrans changent ou si une fenêtre a disparu. En cas d'échec, le fond s'affiche comme une fenêtre « toujours en arrière-plan » et le journal (*Réglages → Journal de diagnostic*) indique pourquoi.

## Créer une nouvelle brique

1. Créez `src/widgets/ma-brique.js` :

```js
export default {
  type: "citation",                  // identifiant unique
  name: "Citation",
  description: "Une citation du jour.",
  icon: `<svg viewBox="0 0 24 24">…</svg>`,
  size: { w: 10, h: 6 },             // taille par défaut (cases de grille)
  options: [                         // génère automatiquement le panneau de réglages
    { key: "auteur", label: "Auteur", type: "text", default: "" },
    { key: "taille", label: "Taille", type: "select", default: "m", choices: [["s", "Petite"], ["m", "Moyenne"]] },
  ],
  mount(body, options, ctx) {
    body.textContent = options.auteur;
    const timer = setInterval(() => { /* … */ }, 60_000);
    return { destroy: () => clearInterval(timer) };
  },
};
```

2. Ajoutez-la à `WIDGET_LIST` dans `src/widgets/index.js`.

Types de champs disponibles : `text`, `textarea`, `list`, `number`, `range`, `toggle`, `select`, `color`, `folder`, `image`, `checklist`, `location` (avec `showIf` pour les afficher selon les autres réglages). Les couleurs du thème sont accessibles en CSS via `var(--fg)`, `var(--muted)`, `var(--w-accent)`, `var(--accent2)`, `var(--track)`. Si la brique a besoin d'accès système ou réseau hors CORS, ajoutez une commande dans `src-tauri/src/lib.rs`.

## Limites connues / pistes

- Interactivité limitée : seuls les clics (simple ou double) sur une zone vide du bureau sont relayés au fond d'écran. Pas de survol ni de défilement.
- La température du processeur n'est souvent pas exposée par Windows : utilisez LibreHardwareMonitor. Celle du GPU dépend du pilote (WDDM 2.4+).
- Idées de briques : état des services / Uptime Kuma, Zabbix / Proxmox, Docker, image du jour, notes.

## Crédits

Calculs astronomiques adaptés de [SunCalc](https://github.com/mourner/suncalc) (BSD-2-Clause, © Vladimir Agafonkin). Météo et géocodage : [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Géolocalisation par IP : ipwho.is / GeoJS.

## Licence

MIT © mathgen44
