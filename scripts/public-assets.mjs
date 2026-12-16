export const BLOG_RECENT_COUNT = 24;
export const BLOG_ARCHIVE_PAGE_SIZE = 40;

export function blogArchivePaths(articleCount) {
  const pageCount = Math.max(0, Math.ceil((articleCount - BLOG_RECENT_COUNT) / BLOG_ARCHIVE_PAGE_SIZE));
  return Array.from({length: pageCount}, (_, index) => `/blog/archives${index ? `-${index + 1}` : ''}`);
}

/** Deliberate public allowlist. Archive paths derive from the approved article count. */
const approvedAssets=["auth-feedback.mjs","auth-feedback.css","account-center.mjs","account-center.css",
"admin.html","admin.mjs","admin.css","admin-entry.mjs","analytics.mjs",
"launch.css","experience.css","calm.css","care-theme.css","home-plan.mjs","activity-flow.mjs","activity-flow.css","games-route.mjs","app-experience.mjs",
"abonnement.html","purchase-intent.mjs","agenda-core.mjs","agenda-ui.mjs","agenda.css","app.mjs","apple-touch-icon.png","billing/core.mjs","brand.css","brand/symbol.png","brand/logo.svg","brand/logo.png","brand/symbol.svg","brand/wordmark.png","brand/wordmark.svg","clinical.css","community-core.mjs","community-duration-ui.mjs","community-tracking.mjs","community.css","community.mjs","consumption-calculator.css","consumption-calculator.mjs","consumption-core.mjs","core.mjs","daily-core.mjs","daily-entry.mjs","daily-ui.mjs","daily.css","ergonomics-core.mjs","ergonomics.css","ergonomics.mjs","favicon-32.png","form-validation.css","form-validation.mjs","game-records-core.mjs","game-records.css","game-records.mjs","games-arcade.mjs","games-brain-core.mjs","games-brain.mjs","games-classic.mjs","games-core.mjs","games-mobile-core.mjs","games-mobile.css","games-mobile.mjs","games-puzzles-core.mjs","games-puzzles.css","games-puzzles.mjs","games-runtime.mjs","games-touch.css","games-touch.mjs","games.css","games.mjs","health-core.mjs","health-encouragement.mjs","health-evidence.mjs","health-ui.mjs","health.css","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","install-prompt.css","install-prompt.mjs","journal-motivation-quotes.mjs","journal-motivation-ui.mjs","journal-motivation.css","journal-motivation.mjs","journal-notes-ui.mjs","journal-notes.css","journey-reference.mjs","legal.html","legal.mjs","manifest.webmanifest","modern.css","movement.css","movement.mjs","profile-photo-core.mjs","profile-photo-ui.mjs","profile-photo.css","program.mjs","progress-core.mjs","progress.css","progress-motion.css","progress-motion.mjs","progress.mjs","renewal.css","robots.txt","section-colors.css","section-navigation.mjs","sitemap.xml","subscription.mjs","sw.js","time-core.mjs","timeline-chart.css","timeline-chart.mjs","timeline-core.mjs","timeline-summary.css","timeline-summary.mjs","timeline-ui.css","timeline-ui.mjs","tracking-core.mjs","tracking-ui.mjs","username.mjs","v2.css",
"semantizen-core.mjs","semantizen-data.mjs","semantizen.mjs","semantizen.css","semantizen-vocabulary.json","semantizen-vectors.bin","semantizen-credits.html",
"program-progress.mjs","membership-refresh.mjs","bootstrap.mjs",
"blog.html","blog/blog.css","blog/logo-sobrizen.png","blog/tools-core.mjs","blog/tools.mjs","blog/calendrier-sans-alcool-vierge.pdf",
"blog/calendrier-sans-alcool-a-imprimer.html","blog/calcul-economies-arret-alcool.html","blog/compteur-jours-sans-alcool.html",
"blog/10-15-jours-sans-alcool-bienfaits.html","blog/bienfaits-arret-alcool-jour-apres-jour.html","blog/ne-plus-boire-alcool-le-soir.html","blog/dry-january-2027-calendrier.html",
"blog/journal-consommation-alcool-pdf.html","blog/reprise-alcool-apres-arret.html","blog/envie-de-boire-alcool-plan-soutien.html",
"blog/refuser-alcool-soiree-sans-se-justifier.html","blog/calcul-verres-standard-alcool.html","blog/application-suivi-consommation-alcool.html","blog/noel-sans-alcool.html",
"blog/journal-consommation-alcool.pdf","blog/sobrizen-suivi-demo.jpg","blog/sobrizen-journal-demo.jpg",
"blog/alcool-sommeil-reveils-nocturnes.html","blog/fatigue-apres-arret-alcool.html","blog/anxiete-lendemain-alcool-hangxiety.html",
"blog/calories-alcool-biere-vin-cocktails.html","blog/biere-sans-alcool-zero-etiquette.html","blog/aperitif-sans-alcool-recettes-faciles.html",
"blog/alcool-cuisson-vin-chaud-flambage.html","blog/gueule-de-bois-lendemain.html","blog/conduire-lendemain-soiree-alcool.html","blog/apres-dry-january-fevrier.html",
"blog/nouvel-an-sans-alcool-reveillon.html","blog/vin-petillant-desalcoolise-etiquette.html","blog/alcool-rechauffe-froid-hiver.html",
"blog/reperes-alcool-2-verres-10-semaine.html","blog/alcoometre-test-consommation-semaine.html","blog/premier-rendez-vous-csapa-alcool.html",
"blog/parler-proche-qui-boit-alcool.html","blog/trou-noir-alcool-blackout-soiree.html","blog/alcool-boisson-energisante-cafeine.html","blog/kombucha-contient-alcool.html",
"blog/vin-chaud-sans-alcool-recette.html","blog/punch-sans-alcool-20-personnes.html","blog/pot-entreprise-sans-alcool.html",
"blog/alcool-grossesse-fetes.html","blog/alcool-medicaments-notice-pharmacien.html","blog/alcool-apres-sport-recuperation.html",
"blog/sucre-boissons-sans-alcool-etiquette.html","blog/alcool-tension-arterielle-hypertension.html",
"blog/groupe-parole-proches-alcool-al-anon.html","blog/alcool-ronflements-apnee-sommeil.html",
"blog/tiramisu-sans-alcool-sans-oeufs-crus.html","blog/remplacer-vin-rouge-sauce-sans-alcool.html","blog/bitters-cocktail-sans-alcool-etiquette.html",
"blog/alcool-allaitement-fetes.html","blog/alcool-diabete-hypoglycemie-repas-fetes.html","blog/alcool-migraine-journal-declencheurs.html",
"blog/alcool-reflux-remontees-acides-apres-repas.html","blog/gamma-gt-alcool-bilan-hepatique.html",
"blog/palpitations-apres-alcool-soiree.html","blog/alcool-info-service-numero-appel-anonyme.html",
"blog/spritz-sans-alcool-orange-the.html","blog/plateau-fromages-boissons-sans-alcool.html","blog/sirop-imbibage-buche-sans-alcool.html",
"blog/sam-conducteur-designe-retour-reveillon.html","blog/ado-premiere-soiree-alcool-parents.html","blog/alcool-goutte-acide-urique-biere-sans-alcool.html",
"blog/alcool-cancer-risque-reperes.html","blog/alcool-rosacee-rougeurs-visage.html","blog/alcool-triglycerides-bilan-lipidique.html","blog/alcool-menopause-bouffees-chaleur.html",
"blog/kir-sans-alcool-sirop-cassis.html","blog/sangria-sans-alcool-hiver-grenade.html","blog/fondue-fromage-sans-vin-bouillon.html",
"blog/ethylotest-jetable-electronique-difference.html","blog/collegue-semble-ivre-travail-que-faire.html","blog/alcool-pancreatite-aigue-douleur-abdominale.html",
"blog/alcool-osteoporose-os-fractures.html","blog/alcool-fertilite-masculine-projet-enfant.html","blog/alcool-humeur-depression-en-parler.html","blog/alcool-avant-operation-consultation-anesthesie.html",
"blog/huitres-boissons-sans-alcool.html","blog/poires-pochees-sans-vin-epices.html","blog/sirop-gingembre-maison-sans-alcool.html",
"blog/refuser-cadeau-bouteille-alcool.html","blog/premiere-reunion-alcooliques-anonymes.html","blog/alcool-avant-apres-don-sang.html",
"blog/alcool-fourmillements-pieds-neuropathie.html","blog/alcool-memoire-quotidien-troubles-cognitifs.html","blog/alcool-immunite-infections.html","blog/alcool-tabac-soiree-envie-fumer.html",
"blog/galette-des-rois-sans-rhum-frangipane.html","blog/sauce-poivre-vert-sans-cognac.html","blog/irish-coffee-sans-alcool.html","blog/vin-honneur-sans-alcool-mariage.html",
"blog/sober-curious-definition-sobriete-curieuse.html","blog/annoncer-arret-alcool-entourage.html","blog/alcool-bouche-seche-lendemain.html",
"blog/alcool-psoriasis-poussees.html","blog/alcool-steatose-hepatique-echographie.html","blog/alcool-apres-extraction-dents-sagesse.html",
"blog/baba-sans-rhum-sirop-orange.html","blog/soupe-champenoise-sans-alcool.html","blog/carbonnade-flamande-sans-biere.html","blog/vinaigre-alcool-traces-etiquette.html",
"blog/parler-alcool-medecin-generaliste.html","blog/noel-seul-soir-sans-alcool.html","blog/alcool-diarrhee-lendemain-soiree.html",
"blog/alcool-vgm-eleve-prise-de-sang.html","blog/alcool-epilepsie-crise-soiree.html","blog/alcool-somnifere-deja-pris.html",
"blog/chapon-roti-sans-vin-bouillon.html","blog/mojito-clementine-sans-alcool.html","blog/pate-crepes-sans-rhum-sans-biere.html",
"blog/dry-january-commencer-en-retard.html","blog/hotel-minibar-deplacement-sans-alcool.html","blog/alcool-jet-lag-avion.html",
"blog/vin-asthme-sulfites-gene-respiratoire.html","blog/alcool-erection-difficulte-apres-avoir-bu.html","blog/ferritine-elevee-alcool-bilan-fer.html","blog/tremblements-matin-alcool-manque.html",
"blog/coq-au-vin-sans-vin-bouillon.html",
"blog/lait-de-poule-sans-alcool-oeufs-cuits.html",
"blog/mousse-chocolat-sans-alcool-sans-oeufs.html",
"blog/dry-january-2027-a-deux.html",
"blog/extrait-vanille-contient-alcool.html",
"blog/alcool-metronidazole-flagyl.html",
"blog/alcool-chute-personne-agee.html",
"blog/oreilles-sifflent-apres-concert.html",
"blog/biere-sans-alcool-contient-gluten.html",
"blog/alcool-gastrite-douleur-estomac.html",
];

const approvedArticleCount = approvedAssets.filter(asset => asset.startsWith('blog/') && asset.endsWith('.html')).length;
export const PUBLIC_ASSETS = Object.freeze([
  ...approvedAssets,
  ...blogArchivePaths(approvedArticleCount).map(path => `${path.slice(1)}.html`),
]);

