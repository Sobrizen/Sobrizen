/** Editorial source for the independent, buildless public blog. Run explicitly after edits. */
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {targetedContent} from './blog-targeted-content.mjs';
import {expansionContent} from './blog-expansion-20261124.mjs';
import {decemberThirdContent} from './blog-2026-12-03.mjs';
import {decemberFourthContent} from './blog-2026-12-04.mjs';
import {decemberFifthContent} from './blog-2026-12-05.mjs';
import {decemberSixthContent} from './blog-2026-12-06.mjs';
import {decemberSeventhContent} from './blog-2026-12-07.mjs';
import {decemberEighthContent} from './blog-2026-12-08.mjs';
import {decemberNinthContent} from './blog-2026-12-09.mjs';
import {decemberTenthContent} from './blog-2026-12-10.mjs';
import {decemberFifteenthContent} from './blog-2026-12-15.mjs';
import {decemberSixteenthContent} from './blog-2026-12-16.mjs';
import {decemberSeventeenthContent} from './blog-2026-12-17.mjs';
import {decemberEighteenthContent} from './blog-2026-12-18.mjs';
import {decemberNineteenthContent} from './blog-2026-12-19.mjs';
import {decemberTwentiethContent} from './blog-2026-12-20.mjs';
import {decemberTwentyFirstContent} from './blog-2026-12-21.mjs';
import {decemberTwentyThirdContent} from './blog-2026-12-23.mjs';
import {decemberTwentyFourthContent} from './blog-2026-12-24.mjs';
import {decemberTwentyFifthContent} from './blog-2026-12-25.mjs';
import {decemberTwentySixthContent} from './blog-2026-12-26.mjs';
import {decemberTwentySeventhContent} from './blog-2026-12-27.mjs';
import {decemberTwentyEighthContent} from './blog-2026-12-28.mjs';
import {decemberTwentyNinthContent} from './blog-2026-12-29.mjs';
import {BLOG_RECENT_COUNT,BLOG_ARCHIVE_PAGE_SIZE,blogArchivePaths} from './public-assets.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const origin='https://www.sobrizen.com',published='2026-11-18';
const blogUpdated='2026-11-24';
const dateLabel=value=>new Intl.DateTimeFormat('fr-FR',{dateStyle:'long',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z'));
const escape=value=>String(value).replace(/[&<>"']/gu,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const url=slug=>`/blog/${slug}`;
const link=(slug,text)=>`<a href="${url(slug)}">${text}</a>`;
const sources={
  habits:['Ameli : faire le point sur ses habitudes et sa dépendance','https://www.ameli.fr/assure/sante/themes/alcool-sante/point-habitudes-dependance'],
  reduce:['Ameli : conseils et aides pour réduire ou arrêter','https://www.ameli.fr/assure/sante/themes/alcool-sante/conseils-reduire-arreter-consommation'],
  withdrawal:['Alcool Info Service : préparer un sevrage et connaître les risques','https://www.alcool-info-service.fr/agir-sur-sa-consommation/comment-arreter-de-boire/sevrage-ce-quil-faut-savoir-pour-mieux-vous'],
  dependence:['Alcool Info Service : dépendance à l’alcool et accompagnement','https://alcool-info-service.fr/agir-sur-sa-consommation/comment-arreter-de-boire/dependance-lalcool-comment-arreter-de-boire'],
  urges:['Alcool Info Service : comprendre et traverser une envie de boire','https://alcool-info-service.fr/agir-sur-sa-consommation/comment-arreter-de-boire/vous-avez-envie-de-boire-de-lalcool-comment'],
  nhs:['NHS : réduire sa consommation, bénéfices et précautions (en anglais)','https://www.nhs.uk/better-health/drink-less/'],
  sleep:['NHS : conseils pour boire moins et qualité du sommeil (en anglais)','https://www.nhs.uk/live-well/alcohol-advice/tips-on-cutting-down-alcohol/'],
  study:['Mehta et coll., BMJ Open, 2018 : étude observationnelle d’un mois d’abstinence (en anglais)','https://bmjopen.bmj.com/content/8/5/e020673'],
  dry:['Dry January France : le défi de janvier et ses ressources officielles','https://dryjanuary.fr/']
};
const safety=`<aside class="callout safety"><p><strong>Préparer un arrêt en sécurité.</strong> Une consommation importante ou quotidienne, des signes de manque ou un sevrage déjà difficile justifient un avis médical avant un arrêt brutal ou une forte réduction. Confusion, hallucinations ou convulsions : appelle le 15 ou le 112. Sobrizen est un soutien, sans diagnostic ni protocole de sevrage.</p></aside>`;
const privacy='<p class="privacy-note">Le calcul reste dans cette page. Tes saisies ne sont pas envoyées à Sobrizen et ne sont pas sauvegardées automatiquement. Aucun compte n’est nécessaire.</p>';
const toolCounter=`<form class="tool" data-tool="counter" id="outil" novalidate><fieldset disabled data-controls><span class="eyebrow">Outil gratuit · Sans inscription</span><h2>Ton compteur de jours sans alcool</h2><p class="tool-intro">Choisis ta date de départ. Le calcul utilise les dates du calendrier, sans inventer une heure de dernier verre.</p><div class="form-grid"><div class="field"><label for="counter-start">Date de départ de cette période</label><input type="date" id="counter-start" name="start" min="1900-01-01" required><small>Le jour de départ correspond à zéro jour écoulé.</small></div></div><button class="button" type="submit">Calculer mes jours</button><p class="error" data-error role="alert"></p><div class="result-panel" data-result role="status" aria-live="polite" aria-atomic="true" hidden><strong class="big-number" data-count></strong><p class="result-caption" data-counter-caption></p><p class="result-caption" data-next-cap></p></div>${privacy}<noscript><p>Active JavaScript pour calculer ce compteur. L’explication et la méthode restent lisibles ci-dessous.</p></noscript></fieldset></form>`;
const toolBudget=`<form class="tool" data-tool="budget" id="outil" novalidate><fieldset disabled data-controls><span class="eyebrow">Outil gratuit · Sans inscription</span><h2>Calcule tes économies sur l’alcool</h2><p class="tool-intro">Compare ton budget habituel et ton nouveau budget hebdomadaire. Tu peux inclure le coût des boissons de remplacement dans le second montant.</p><div class="form-grid"><div class="field"><label for="budget-before">Budget habituel par semaine (€)</label><input id="budget-before" name="before" type="text" inputmode="decimal" value="35" maxlength="8" required><small>Exemple : achats à la maison et consommations à l’extérieur.</small></div><div class="field"><label for="budget-after">Nouveau budget par semaine (€)</label><input id="budget-after" name="after" type="text" inputmode="decimal" value="0" maxlength="8" required><small>Alcool éventuel et boissons de remplacement, selon ce que tu compares.</small></div></div><button class="button" type="submit">Calculer la différence</button><p class="error" data-error role="alert"></p><div class="result-panel" data-result role="status" aria-live="polite" aria-atomic="true" hidden><div class="money-results"><div><strong data-money="weekly"></strong><span>sur 7 jours</span></div><div><strong data-money="month"></strong><span>sur 30 jours</span></div><div><strong data-money="year"></strong><span>sur 365 jours</span></div></div><p class="result-caption" data-budget-caption></p></div>${privacy}<noscript><p>Active JavaScript pour utiliser le calculateur. La formule et un exemple sont disponibles ci-dessous.</p></noscript></fieldset></form>`;
const toolCalendar=`<section class="tool" data-tool="calendar" id="outil"><span class="eyebrow">Outil gratuit · Sans inscription</span><h2>Ton calendrier sans alcool à imprimer</h2><p class="tool-intro">Choisis ton mois, puis clique sur une journée passée ou sur aujourd’hui : non renseigné → sans alcool → avec alcool → non renseigné. Une case vide n’est jamais comptée comme un jour sans alcool.</p><div class="calendar-toolbar"><div class="field"><label for="calendar-month">Mois du calendrier</label><input id="calendar-month" name="month" type="month" min="1900-01" max="2100-12"></div><button type="button" class="button" data-print>Imprimer / enregistrer en PDF</button></div><p class="error" data-error role="alert"></p><p class="calendar-legend">S : sans alcool · A : avec alcool · — : non renseigné</p><div class="calendar-sheet"><p class="print-only"><strong>SobriZen · Mon calendrier d’observation</strong><br>www.sobrizen.com/blog/calendrier-sans-alcool-a-imprimer</p><h3 data-calendar-title></h3><div class="calendar-weekdays" aria-hidden="true"><span>Lun.</span><span>Mar.</span><span>Mer.</span><span>Jeu.</span><span>Ven.</span><span>Sam.</span><span>Dim.</span></div><div class="calendar-grid" data-calendar-grid aria-label="Observations du mois"></div><p class="calendar-total" role="status" aria-live="polite" aria-atomic="true"><strong data-observed>0</strong> jours renseignés · <strong data-without>0</strong> sans alcool · <strong data-with>0</strong> avec alcool</p><p class="print-only print-notes">Mes observations / mon prochain petit pas :<br>___________________________________________________________________<br>___________________________________________________________________</p></div><p class="tool-help">Les dates futures restent vierges pour l’impression. Tes choix sont conservés seulement pendant que cette page reste ouverte ; imprime ou enregistre ton calendrier avant de la fermer.</p><div class="button-row no-print"><a class="button secondary" href="/blog/calendrier-sans-alcool-vierge.pdf" download>Télécharger le PDF vierge</a></div>${privacy}<noscript><p>Le calendrier interactif demande JavaScript. Tu peux toujours <a href="/blog/calendrier-sans-alcool-vierge.pdf">télécharger le calendrier vierge en PDF</a>.</p></noscript></section>`;
const eveningPlan=`<form class="tool" data-evening-plan id="mon-plan" novalidate><fieldset disabled data-controls><h2>Prépare ton prochain soir</h2><p class="tool-intro">Trois éléments simples pour transformer une intention en organisation concrète. Cet exercice ne traite pas un manque physique.</p><div class="field"><label for="plan-moment">Le moment à anticiper</label><input id="plan-moment" name="moment" maxlength="180" placeholder="je rentre du travail" autocomplete="off"></div><div class="form-grid"><div class="field"><label for="plan-alternative">Mon alternative réaliste</label><input id="plan-alternative" name="alternative" maxlength="180" placeholder="une eau pétillante et dix minutes dehors" autocomplete="off"></div><div class="field"><label for="plan-support">Mon appui si besoin</label><input id="plan-support" name="support" maxlength="180" placeholder="appeler une personne de confiance" autocomplete="off"></div></div><button class="button" type="submit">Formuler mon plan</button><p class="error" data-error role="alert"></p><div class="result-panel" data-result role="status" aria-live="polite" hidden><p data-plan-text></p></div>${privacy}<noscript><p>Active JavaScript pour formuler le plan, ou recopie les trois questions dans un carnet privé.</p></noscript></fieldset></form>`;

const articles=[
{
slug:'calendrier-sans-alcool-a-imprimer',title:'Calendrier sans alcool à imprimer : ton suivi mensuel',category:'Observer ses habitudes',minutes:5,tool:toolCalendar,
description:'Crée ton calendrier sans alcool gratuit : jours avec ou sans consommation, mois au choix, impression et PDF vierge. Aucun compte nécessaire.',
intro:'Un calendrier sans alcool à imprimer peut rendre tes habitudes plus visibles. Choisis un mois, renseigne seulement ce que tu sais et garde une trace sur papier ou en PDF. Tu peux aussi commencer par le calendrier vierge, sans remplir quoi que ce soit en ligne.',
sections:[
['mode-emploi','Comment remplir ton calendrier de consommation d’alcool',`<p>Commence par une question simple : as-tu consommé de l’alcool pendant cette journée ? Choisis « sans alcool » ou « avec alcool ». Si tu ne sais plus, laisse la case « non renseigné ». Le calendrier sert à observer ; il ne demande pas de reconstruire un passé incertain.</p><p>Tu peux renseigner une journée à la fois, à un moment qui te convient. Ameli propose de noter ses consommations sur plusieurs semaines pour mieux comprendre ses habitudes. Ici, le calendrier est volontairement simplifié : il indique les jours, sans calculer les quantités ni un risque médical.</p><ol><li><strong>Choisis le mois.</strong> Tu peux revenir sur une période passée ou imprimer un mois à venir.</li><li><strong>Renseigne les journées connues.</strong> Clique à nouveau pour corriger une case. Aucune journée n’est remplie à ta place.</li><li><strong>Regarde les totaux.</strong> Ils distinguent jours renseignés, jours sans alcool et jours avec alcool.</li><li><strong>Garde ton document.</strong> Utilise « Imprimer / enregistrer en PDF » ou le PDF vierge pour une version papier.</li></ol>`],
['lire-calendrier','Ce que ton calendrier montre, et ce qu’il ne montre pas',`<p>Une série de cases aide à repérer des répétitions : une consommation surtout le week-end, un jour de la semaine plus difficile ou une période différente des autres. Ce sont des pistes à explorer, pas des conclusions sur ta personnalité.</p><p>Un jour avec alcool ne dit rien, à lui seul, sur la quantité consommée. Un total de jours sans alcool ne suffit pas non plus à évaluer le niveau de risque. Si tu souhaites préparer un échange avec un professionnel, note séparément les boissons, les quantités, les circonstances et les questions que tu veux poser.</p><div class="callout"><p><strong>Exemple fictif :</strong> sur dix jours renseignés, six sont marqués sans alcool et quatre avec alcool. Les autres cases du mois restent inconnues. On ne peut donc pas dire que le mois comporte vingt-six jours sans alcool.</p></div>`],
['utiliser-papier','Utiliser le PDF sans transformer le suivi en obligation',`<p>Le PDF vierge comporte trente et une cases numérotées. Écris le mois et l’année, puis barre les jours qui n’existent pas dans ce mois. Utilise des lettres ou des signes si tu imprimes en noir et blanc : « S » pour sans alcool, « A » pour avec alcool et rien quand l’information manque.</p><p>Tu peux garder le calendrier à un endroit privé, ou l’apporter à une consultation si tu le souhaites. Le remplir n’a pas à devenir un examen quotidien. Une reprise de consommation peut être notée comme n’importe quelle observation, sans effacer les journées précédentes.</p><p>Si tu préfères un historique modifiable et plus détaillé, Sobrizen permet de suivre des jours et des périodes dans un espace personnel. Le ${link('compteur-jours-sans-alcool','compteur de jours sans alcool')} répond à une autre question : combien de jours se sont écoulés depuis une date de départ ?</p>`],
['bilan','Trois questions pour faire ton bilan du mois',`<ul><li>Quelles situations reviennent dans les journées avec consommation ?</li><li>Qu’est-ce qui m’a aidé lors des journées où j’ai suivi mon intention ?</li><li>Quel ajustement réaliste ou quel soutien serait utile pour la suite ?</li></ul><p>Tu peux compléter ce bilan par une ${link('calcul-economies-arret-alcool','estimation des économies sur l’alcool')} ou préparer un ${link('ne-plus-boire-alcool-le-soir','rituel du soir différent')}. Les outils organisent tes observations ; ils ne décident pas à ta place d’un objectif de consommation.</p>`]
],
faq:[['Le calendrier sans alcool est-il gratuit ?','Oui. Le calendrier interactif, son impression et le PDF vierge sont accessibles sans inscription ni abonnement.'],['Mes observations sont-elles enregistrées ?','Non. Les choix restent dans la mémoire de cette page pendant son ouverture. Un rechargement les efface. Imprime ou enregistre le PDF pour garder une trace.'],['Puis-je suivre une réduction plutôt qu’un arrêt ?','Oui. Tu peux observer les jours avec et sans alcool. Pour suivre les quantités, complète le document avec tes propres notes ou utilise un suivi plus détaillé.']],
sources:['habits','reduce','withdrawal']
},
{
slug:'calcul-economies-arret-alcool',title:'Économies en arrêtant l’alcool : le calculateur',category:'Budget & motivation',minutes:5,tool:toolBudget,
description:'Calcule l’argent économisé en réduisant ou en arrêtant l’alcool sur 7, 30 et 365 jours. Budget personnalisable, formule expliquée, sans inscription.',
intro:'Combien d’argent peux-tu économiser en réduisant ou en arrêtant l’alcool ? Le montant dépend de tes dépenses réelles, de tes nouvelles habitudes et de ce qui remplace les boissons habituelles. Ce calculateur compare deux budgets hebdomadaires, sans inventer une consommation moyenne.',
sections:[
['estimer-budget','Commencer par tes dépenses habituelles',`<p>Pour obtenir une estimation utile, pars d’une semaine qui ressemble à ton rythme habituel. Additionne les achats destinés à ta consommation à la maison et les boissons payées à l’extérieur. Si tes semaines varient beaucoup, observe plusieurs semaines et divise le total par leur nombre.</p><p>Il n’est pas nécessaire de chercher un prix au centime près lorsque tu n’as pas les tickets. Tu peux saisir une estimation, puis la corriger. En revanche, évite de compter deux fois le même achat : une bouteille achetée en magasin et les verres que tu en tires représentent une seule dépense.</p><p>Pour un budget partagé, choisis une règle cohérente. Tu peux suivre uniquement ta part ou le budget du foyer, à condition d’utiliser le même périmètre dans les deux champs. Le résultat sera d’autant plus lisible.</p>`],
['formule','La formule de calcul des économies sur l’alcool',`<p>Le calcul utilise la différence entre tes deux budgets :</p><div class="callout"><p><strong>Différence hebdomadaire = budget habituel − nouveau budget.</strong><br>Projection sur 30 jours = différence hebdomadaire × 30 ÷ 7.<br>Projection sur 365 jours = différence hebdomadaire × 365 ÷ 7.</p></div><p>Les horizons sont fixes : trente jours ne représentent pas tous les mois du calendrier, et trois cent soixante-cinq jours correspondent ici à une année de projection. Le calcul n’utilise ni intérêts financiers, ni inflation, ni augmentation supposée du prix des boissons.</p><p>Si le nouveau budget dépasse le précédent, le résultat est négatif. Cela indique un surcoût dans le périmètre choisi. Le calculateur l’affiche plutôt que de masquer cette différence.</p>`],
['exemples','Exemples : arrêt, réduction et boissons de remplacement',`<div class="table-wrap"><table><caption>Exemples fictifs, avec des budgets constants</caption><thead><tr><th>Situation</th><th>Par semaine</th><th>Sur 30 jours</th><th>Sur 365 jours</th></tr></thead><tbody><tr><td>35 € avant, 0 € après</td><td>35 €</td><td>150 €</td><td>1 825 €</td></tr><tr><td>35 € avant, 7 € après</td><td>28 €</td><td>120 €</td><td>1 460 €</td></tr><tr><td>21 € avant, 14 € après</td><td>7 €</td><td>30 €</td><td>365 €</td></tr></tbody></table></div><p>Le second champ peut inclure les boissons de remplacement si tu veux comparer l’ensemble de ton nouveau budget boissons. Une eau pétillante ou une boisson sans alcool achetée a aussi un coût ; l’intégrer évite de surestimer l’écart de dépenses.</p><p>Tu peux également choisir de comparer uniquement les dépenses d’alcool. Dans ce cas, lis le résultat comme un écart sur ce poste précis, et non comme l’évolution de toutes tes dépenses.</p>`],
['garder-motivation','Transformer le chiffre en repère personnel',`<p>Une projection n’est pas une somme déjà présente sur ton compte. Les dépenses évitées peuvent être absorbées par d’autres achats. Si tu veux garder une trace concrète, relève tes dépenses réelles au fil des semaines et compare-les à ton estimation de départ.</p><p>Tu peux donner à ce budget une destination qui te parle : une sortie, un projet ou simplement davantage de marge. L’objectif n’est pas de mesurer la valeur de ta démarche en euros. Une période moins régulière ne retire rien aux observations et aux choix déjà faits.</p><p>Associe le budget à ton ${link('calendrier-sans-alcool-a-imprimer','calendrier de consommation')} pour comprendre les variations. Dans l’application Sobrizen, les dépenses saisies et les estimations sont distinguées pour que tu puisses lire les montants avec leur contexte.</p>`]
],
faq:[['Le calculateur fonctionne-t-il si je réduis sans arrêter ?','Oui. Saisis ton budget habituel puis le budget correspondant à ta nouvelle consommation. Le calcul repose sur leur différence.'],['Pourquoi mon résultat diffère-t-il d’un calcul sur 52 semaines ?','Cinquante-deux semaines correspondent à 364 jours. Cet outil utilise explicitement 365 jours pour la projection annuelle et 30 jours pour la projection mensuelle.'],['Ces économies sont-elles garanties ?','Non. Ce sont des projections à budgets constants. Tes dépenses réelles peuvent évoluer ; tu peux revenir ajuster les deux montants.']],
sources:['nhs','habits','withdrawal']
},
{
slug:'compteur-jours-sans-alcool',title:'Compteur de jours sans alcool : ta progression',category:'Suivre sa progression',minutes:5,tool:toolCounter,
description:'Compte tes jours sans alcool depuis une date choisie avec ce compteur gratuit en ligne. Calcul transparent, sans compte, sans sauvegarde automatique.',
intro:'Un compteur de jours sans alcool donne un repère simple : le nombre de jours écoulés depuis une date que tu choisis. Il peut aider à visualiser une période, sans résumer tout ton parcours à un chiffre. Ici, le calcul est gratuit et reste dans cette page.',
sections:[
['calcul','Comment fonctionne ce compteur de sobriété ?',`<p>Saisis la date de départ de la période que tu souhaites regarder, puis lance le calcul. Le compteur compare cette date à la date du jour sur ton appareil. Il ne demande ni adresse email, ni inscription, ni historique de consommation.</p><p>Le jour de départ vaut zéro jour écoulé. Si tu choisis hier, le résultat vaut un jour. Ce mode de calcul est volontairement explicite : il compare des dates civiles, pas des heures exactes. Une date de départ seule ne permettrait pas d’affirmer que vingt-quatre heures complètes sont passées depuis le dernier verre.</p><div class="callout"><p><strong>Exemple :</strong> du 1er au 11 novembre, dix jours se sont écoulés entre les dates. Le compteur n’en déduit pas une heure de début, une quantité consommée auparavant ou un effet sur la santé.</p></div><p>Les changements d’heure ne rajoutent ni ne retirent une journée dans ce calcul de calendrier. Si l’appareil indique une mauvaise date, corrige d’abord son réglage pour obtenir un résultat cohérent.</p>`],
['date-depart','Quelle date de départ choisir ?',`<p>Tu peux choisir le début de ton arrêt en cours ou celui d’une période que tu veux observer. Si tu ne connais pas la date précise, il vaut mieux garder une estimation clairement identifiée dans tes notes que présenter le chiffre comme exact.</p><p>Le choix de compter à partir du dernier verre ou du premier jour entier sans alcool peut changer l’affichage d’une journée. Il n’existe pas ici de règle de concours : l’essentiel est de comprendre la convention utilisée et de garder le même repère dans ton suivi.</p><p>Pour noter des arrêts, des reprises et des jours sans consommation qui ne se suivent pas, un ${link('calendrier-sans-alcool-a-imprimer','calendrier avec des observations distinctes')} sera plus informatif qu’un compteur unique.</p>`],
['apres-reprise','Après une reprise, le parcours ne disparaît pas',`<p>Si tu recommences une nouvelle période sans alcool, tu peux modifier la date. Le résultat affiché change, mais les périodes précédentes ont bien existé. Ce petit outil ne conserve pas d’historique ; il ne peut donc pas afficher tes jours cumulés ni tes anciennes séries.</p><p>Avant de repartir d’un nouveau chiffre, tu peux noter ce qui s’est passé : le contexte, les besoins du moment et le soutien qui a manqué. Cette observation peut servir à préparer la suite, seul ou avec un professionnel selon ta situation.</p><p>Dans Sobrizen, le suivi par jours et périodes permet de garder une trace plus large. Un compteur public reste une porte d’entrée légère ; l’application sert à retrouver plusieurs observations dans la durée.</p>`],
['autres-reperes','Quels autres repères regarder à côté du nombre de jours ?',`<ul><li>Les situations dans lesquelles tu as pu suivre ton intention.</li><li>Les envies rencontrées et les appuis que tu as sollicités.</li><li>Ton ressenti sur le sommeil et l’énergie, sans attendre une évolution linéaire.</li><li>Les ${link('calcul-economies-arret-alcool','dépenses évitées estimées')} et les dépenses réellement notées.</li></ul><p>À dix ou quinze jours, tu peux utiliser notre ${link('10-15-jours-sans-alcool-bienfaits','guide pour faire le point sur cette étape')}. Le chiffre du compteur ne permet pas de savoir si le foie a récupéré ou si un symptôme est sans gravité. Pour ces questions, un avis médical apporte le contexte nécessaire.</p>`]
],
faq:[['Le compteur reste-t-il enregistré après fermeture ?','Non. Il ne stocke pas ta date. Note le résultat si tu veux le conserver ou utilise un suivi personnel avec historique.'],['Puis-je calculer depuis une date future ?','Non. Une date future ne représente pas une période déjà écoulée. Le formulaire demande une date passée ou aujourd’hui.'],['Le compteur remplace-t-il un suivi médical ?','Non. Il effectue seulement une différence entre deux dates. Il ne mesure ni dépendance, ni risque de sevrage, ni récupération physique.']],
sources:['habits','reduce','withdrawal']
},
{
slug:'10-15-jours-sans-alcool-bienfaits',title:'10 à 15 jours sans alcool : bienfaits et repères',category:'Comprendre les changements',minutes:6,
description:'10 ou 15 jours sans alcool : quels changements observer sur le sommeil, l’énergie et les envies ? Des repères prudents, des sources et un bilan simple.',
intro:'Après dix à quinze jours sans alcool, tu peux avoir envie de savoir ce qui devrait déjà avoir changé. Il n’existe pourtant pas de calendrier biologique identique pour tout le monde. Ce cap peut surtout devenir un moment pour observer tes ressentis, repérer les difficultés et ajuster ton accompagnement.',
sections:[
['changements','Quels bienfaits peut-on ressentir après 10 à 15 jours sans alcool ?',`<p>Réduire sa consommation peut s’accompagner d’un meilleur repos, de davantage d’énergie ou d’un budget différent. Les ressources du NHS décrivent ces bénéfices possibles, sans annoncer qu’ils apparaissent nécessairement au dixième ou au quinzième jour.</p><p>Le sommeil, l’humeur et l’énergie n’évoluent pas toujours ensemble. Tu peux remarquer un réveil plus facile tout en continuant à traverser des soirées compliquées. Tu peux aussi ne pas percevoir de changement clair. Cela ne suffit pas à conclure que la démarche serait inutile.</p><p>Les habitudes précédentes, la santé, les traitements, le stress et l’organisation de la vie jouent un rôle dans ce que tu observes. Un article général ne peut pas interpréter ces éléments pour une personne donnée.</p>`],
['sommeil','Sommeil et fatigue : observer plutôt qu’attendre un résultat à date fixe',`<p>L’alcool peut donner une impression d’endormissement plus facile tout en perturbant la qualité du sommeil. Boire moins peut aider à mieux se reposer, mais un arrêt peut aussi s’accompagner de troubles du sommeil. Des difficultés persistantes ou gênantes méritent un avis professionnel.</p><p>Pour faire le point, choisis une observation courte, par exemple : « sommeil peu réparateur, moyen ou réparateur ». Tu peux ajouter une phrase sur la soirée précédente, sans tenter d’attribuer chaque variation à l’alcool.</p><div class="callout"><p><strong>Un bilan plus utile qu’une comparaison :</strong> « Qu’ai-je remarqué cette semaine par rapport à la précédente ? » apporte souvent davantage de contexte que « Pourquoi n’ai-je pas les mêmes résultats que quelqu’un à J10 ? »</p></div>`],
['envies','Pourquoi une envie de boire peut-elle encore survenir ?',`<p>Les envies peuvent être liées à une heure, une émotion, un lieu ou une situation sociale associés à la consommation. Leur présence ne prouve pas un manque de volonté. Alcool Info Service propose de repérer ces déclencheurs et de préparer des alternatives ou un appui.</p><p>Tu peux noter l’heure de l’envie, son contexte et ce que tu as essayé. Une observation comme « retour du travail, besoin de couper, appel à un proche » décrit une situation concrète. Elle peut aider à préparer le lendemain ou un échange avec un professionnel.</p><p>Notre ${link('ne-plus-boire-alcool-le-soir','guide pour changer le rituel du soir')} propose un plan en trois éléments. Il ne faut pas confondre une organisation du quotidien avec la prise en charge de symptômes physiques de manque.</p>`],
['foie-poids','Foie, gamma-GT, poids : ce qu’on ne peut pas conclure à J10 ou J15',`<p>On ne peut pas affirmer, à partir du seul nombre de jours, que le foie est « nettoyé », qu’un bilan sanguin s’est normalisé ou qu’un certain nombre de kilos aurait dû être perdu. Un résultat d’analyse se lit avec un professionnel et avec le contexte de santé.</p><p>Une étude observationnelle publiée dans BMJ Open a constaté des améliorations de plusieurs paramètres après un mois d’abstinence chez des participants volontaires. Elle ne portait pas sur un résultat garanti à dix ou quinze jours et excluait notamment les personnes dépendantes ou ayant une maladie hépatique connue.</p><p>Pour lire les résultats avec leurs limites, retrouve notre ${link('bienfaits-arret-alcool-jour-apres-jour','article sur les bienfaits au fil des jours et des semaines')}. Évite les promesses de transformation rapide : elles peuvent créer des attentes que ton corps n’a aucune obligation de suivre.</p>`],
['bilan','Ton bilan en cinq observations',`<p>Prends quelques minutes et note ce qui est réellement connu :</p><ol><li><strong>Les jours observés :</strong> utilise le ${link('calendrier-sans-alcool-a-imprimer','calendrier mensuel')} en laissant les jours inconnus vierges.</li><li><strong>Le sommeil :</strong> un ressenti global et, si utile, un exemple de nuit.</li><li><strong>L’énergie :</strong> les moments faciles et les moments de fatigue.</li><li><strong>Les envies :</strong> les circonstances et les appuis disponibles.</li><li><strong>Le budget :</strong> les achats réellement évités ou une ${link('calcul-economies-arret-alcool','projection clairement identifiée')}.</li></ol><p>Ce bilan n’a pas besoin d’être positif sur tous les points. Il peut servir à décider d’un petit ajustement ou à préparer une consultation. Une gêne importante ne doit pas être minimisée parce qu’un objectif de dix ou quinze jours a été atteint.</p>`]
],
faq:[['Est-ce normal de ne pas ressentir un grand changement après quinze jours ?','Les expériences varient. L’absence de changement spectaculaire ne permet pas de juger l’ensemble de la démarche. Un symptôme persistant, nouveau ou gênant mérite un avis médical.'],['Le foie est-il rétabli après dix jours sans alcool ?','Le nombre de jours ne permet pas de l’affirmer. L’état du foie dépend de la situation initiale et doit, si nécessaire, être évalué médicalement.'],['Dois-je supporter seul des tremblements ou des malaises ?','Non. Ces signes peuvent nécessiter une évaluation médicale. Ne les traite pas comme une simple étape à traverser avec un compteur ou une application.']],
sources:['sleep','nhs','urges','withdrawal','study']
},
{
slug:'bienfaits-arret-alcool-jour-apres-jour',title:'Arrêt de l’alcool : les bienfaits jour après jour',category:'Comprendre les changements',minutes:7,
description:'Les bienfaits possibles de l’arrêt de l’alcool au fil des jours et semaines : sommeil, énergie, budget et santé. Chronologie prudente et sources fiables.',
intro:'Chercher les bienfaits de l’arrêt de l’alcool jour après jour est une façon compréhensible de vouloir se projeter. Une chronologie peut aider à organiser ses observations, mais elle ne doit pas annoncer une transformation obligatoire à chaque date. Voici des repères pour lire les changements avec leur contexte.',
sections:[
['premiers-jours','Les premiers jours : sécuriser la démarche',`<p>Avant de chercher une liste de bénéfices, il faut tenir compte des conditions de l’arrêt. En cas de consommation importante ou quotidienne, de symptômes de manque ou d’antécédent de sevrage difficile, un avis médical est nécessaire avant un arrêt brutal ou une forte réduction.</p><p>Alcool Info Service explique que les manifestations de sevrage peuvent varier : anxiété, sommeil perturbé, sueurs ou tremblements font notamment partie des signes possibles. Certains tableaux sont graves et nécessitent une prise en charge urgente. Un planning de blog ne peut ni prédire ni sécuriser un sevrage individuel.</p><p>À ce stade, le repère utile peut être très concret : savoir qui contacter, comprendre l’accompagnement proposé et noter les questions à poser. Le bénéfice recherché n’est pas une performance de calendrier, mais une démarche adaptée à ta situation.</p>`],
['semaines','Au fil des semaines : sommeil, énergie et habitudes',`<p>Les ressources du NHS décrivent des bénéfices possibles de la réduction de consommation sur le sommeil, l’énergie, l’humeur et le budget. Leur apparition et leur intensité ne sont pas identiques pour tous. L’alcool peut perturber le sommeil même lorsqu’il semble faciliter l’endormissement.</p><p>Plutôt qu’une promesse à « J3 », « J7 » ou « J15 », choisis quelques observations répétables. Regarde comment se passent tes soirées, ton réveil et les moments associés auparavant à un verre. Tu peux noter « pas de changement perçu » : c’est une information valable.</p><div class="table-wrap"><table><caption>Des périodes pour organiser l’observation, sans échéance médicale</caption><thead><tr><th>Repère</th><th>Question utile</th><th>À ne pas en déduire</th></tr></thead><tbody><tr><td>Début de la démarche</td><td>Mon arrêt est-il préparé avec les appuis nécessaires ?</td><td>Que l’absence de symptôme garantit l’absence de risque.</td></tr><tr><td>Après plusieurs jours</td><td>Quelles habitudes et quelles envies ai-je repérées ?</td><td>Qu’un organe serait rétabli à une date précise.</td></tr><tr><td>Au fil des semaines</td><td>Qu’est-ce qui change dans mon repos, mon rythme ou mes dépenses ?</td><td>Que chaque variation a une cause unique.</td></tr><tr><td>Dans la durée</td><td>Quels appuis m’aident à conserver une démarche adaptée ?</td><td>Que tout risque antérieur a disparu.</td></tr></tbody></table></div>`],
['un-mois','À un mois : ce qu’une étude permet réellement de dire',`<p>Dans une étude publiée en 2018 dans BMJ Open, 94 personnes ayant choisi de s’abstenir pendant un mois ont été comparées à 47 personnes ayant continué leur consommation. Les chercheurs ont observé des améliorations de paramètres métaboliques, de la pression artérielle et du poids dans le groupe abstinent.</p><p>Il s’agissait d’une étude observationnelle, sans répartition aléatoire. Les personnes dépendantes ou avec une maladie hépatique connue étaient exclues. Les résultats sont intéressants, mais ne démontrent pas qu’une personne donnée obtiendra les mêmes changements, ni que le foie serait guéri au bout d’un mois.</p><p>La bonne lecture est donc : des changements mesurables ont été observés dans cette population à ce délai. Ce n’est ni un programme de soins, ni une promesse chiffrée de perte de poids ou de récupération pour tous.</p>`],
['long-terme','Dans la durée : garder le contexte de santé',`<p>La diminution de l’exposition à l’alcool peut réduire plusieurs risques pour la santé à plus long terme. Le NHS présente ces bénéfices avec les précautions nécessaires sur l’arrêt en situation de dépendance. Un article ne peut pas calculer le risque personnel à partir d’un compteur de jours.</p><p>La suite peut aussi faire émerger de nouveaux besoins : soutien social, suivi professionnel, nouvelles habitudes ou changement d’objectif. Une trajectoire n’a pas besoin d’être parfaitement linéaire pour être discutée et accompagnée.</p><p>Si tu souhaites partager des observations à une consultation, apporte les faits que tu connais, les symptômes éventuels et tes questions. La durée sans consommation est un élément de contexte parmi d’autres.</p>`],
['suivi','Construire ton propre tableau de bord',`<p>Choisis deux ou trois repères plutôt qu’une longue liste difficile à tenir. Un ${link('calendrier-sans-alcool-a-imprimer','calendrier de jours renseignés')}, une note sur ton sommeil et un budget approximatif peuvent déjà rendre la période plus lisible.</p><ul><li><strong>Faits :</strong> dates, consommations et dépenses connues.</li><li><strong>Ressentis :</strong> énergie, repos, envies et contexte.</li><li><strong>Appuis :</strong> personnes, activités et professionnels disponibles.</li></ul><p>Le ${link('compteur-jours-sans-alcool','compteur sans alcool')} peut situer une période ; le ${link('calcul-economies-arret-alcool','calculateur d’économies')} projette un budget. Aucun des deux ne mesure l’état de santé. Si tu te situes autour de dix à quinze jours, notre ${link('10-15-jours-sans-alcool-bienfaits','bilan de cette étape')} propose des questions plus ciblées.</p>`]
],
faq:[['Existe-t-il un tableau universel des bienfaits jour par jour ?','Non. On peut décrire des bénéfices possibles et des résultats d’études à certains délais, mais pas un calendrier garanti pour chaque personne.'],['La perte de poids est-elle automatique après l’arrêt ?','Non. Le poids dépend de nombreux éléments. Un changement observé dans une étude ne constitue pas un objectif ni une promesse individuelle.'],['Puis-je utiliser ces repères en réduisant sans arrêter ?','Tu peux observer tes habitudes et ressentis pendant une réduction. Les résultats d’une étude sur l’abstinence ne doivent cependant pas être appliqués tels quels à toutes les formes de réduction.']],
sources:['withdrawal','sleep','nhs','study','reduce']
},
{
slug:'ne-plus-boire-alcool-le-soir',title:'Ne plus boire d’alcool le soir : changer son rituel',category:'Traverser le quotidien',minutes:6,tool:eveningPlan,
description:'Comment ne plus boire d’alcool le soir ? Repère ton rituel, prépare une alternative et un appui. Un exercice gratuit, avec les précautions nécessaires.',
intro:'Le verre du soir peut être associé à la fin du travail, à la préparation du repas, à un moment de calme ou à une tension. Changer ce rituel commence par comprendre la place qu’il occupe. Voici un exercice d’organisation pour préparer une soirée différente, sans confondre une habitude avec un éventuel manque physique.',
sections:[
['comprendre','Repérer ce que représente le verre du soir',`<p>Avant de chercher par quoi remplacer l’alcool le soir, regarde le moment précis où l’envie apparaît. Est-ce juste après avoir fermé l’ordinateur ? En rentrant ? Pendant le repas ? Quand la maison devient silencieuse ? Le contexte peut donner une piste sur le besoin associé.</p><p>Alcool Info Service explique que les envies peuvent être déclenchées par des situations, des émotions et des habitudes liées à la consommation. Cela permet d’examiner une situation concrète plutôt que de s’attribuer une étiquette comme « je n’ai aucune volonté ».</p><p>Tu peux noter une seule phrase : « À cette heure-là, je cherche surtout à… ». Couper avec le travail, retrouver un lien et diminuer une tension ne sont pas le même besoin. L’alternative sera plus réaliste si elle tient compte de ce que tu attends de ce moment.</p>`],
['alternative','Préparer une alternative avant l’heure habituelle',`<p>Choisis une option accessible dans ta vraie soirée. Une boisson appréciée, un petit trajet à pied, de la musique, une douche ou une activité manuelle peuvent servir à créer une transition. Ce sont des pistes à adapter, sans résultat garanti sur une envie.</p><p>La préparation peut rester très simple : mettre la boisson au frais, préparer des chaussures ou décider à l’avance qui appeler. Une alternative trop compliquée risque surtout d’ajouter une tâche à une journée déjà lourde.</p><div class="callout"><p><strong>Exemple fictif :</strong> « Quand je rentre à 19 h, je prépare une eau pétillante, je mange si j’ai faim et je passe quelques minutes dehors avant de commencer le repas. Si la soirée devient difficile, je contacte la personne prévue. »</p></div><p>Si une boisson ressemblant à l’alcool renforce ton envie, choisis autre chose. Le bon rituel n’est pas celui qui a l’air le plus élaboré, mais celui qui convient à ton contexte et à ton accompagnement.</p>`],
['appui','Prévoir un appui plutôt que tout miser sur l’instant',`<p>Tu peux prévenir une personne de confiance que tu cherches à changer tes habitudes du soir. L’aide attendue peut être précise : un appel, une promenade ou simplement une réponse quand tu écris. Demande-lui ce qui est possible pour elle afin de garder un plan réaliste.</p><p>Un professionnel peut aussi aider à comprendre la consommation, les objectifs et les difficultés rencontrées. Ameli rappelle les aides disponibles pour réduire ou arrêter. Demander ce soutien ne nécessite pas d’avoir d’abord réussi seul plusieurs semaines.</p><p>Lorsque tu prépares un ${link('dry-january-2027-calendrier','défi de janvier sans alcool')}, pense particulièrement aux soirées habituelles et aux invitations. Une intention annoncée à l’avance peut faciliter l’organisation, sans t’obliger à expliquer ta situation personnelle à tout le monde.</p>`],
['envie','Quand une envie arrive malgré la préparation',`<p>Tu peux revenir à une action prévue : changer d’activité, t’éloigner d’une situation déclenchante si c’est possible, boire une boisson choisie ou joindre ton appui. Les ressources d’Alcool Info Service proposent plusieurs pistes pour ces moments.</p><p>Il n’est pas utile de promettre qu’une envie disparaîtra en un nombre précis de minutes. Si les tentatives restent difficiles ou si la consommation reprend, note ce qui s’est passé et cherche l’aide adaptée. Le plan du soir peut être ajusté ; il n’a pas à devenir un jugement sur toi.</p><p>Des tremblements, sueurs, malaises ou autres symptômes physiques ne doivent pas être interprétés comme un simple rituel à remplacer. Un avis médical permet d’évaluer ce qui se passe et la façon d’arrêter ou de réduire en sécurité.</p>`],
['relire','Relire la soirée le lendemain, sans procès',`<p>Trois lignes suffisent : ce que tu avais prévu, ce qui s’est réellement passé et ce que tu veux adapter. Tu peux noter une soirée difficile sans effacer les précédentes. Un ${link('calendrier-sans-alcool-a-imprimer','calendrier avec et sans consommation')} aide à conserver cette distinction.</p><p>Si tu utilises Sobrizen, le journal peut garder ces réflexions dans ton espace personnel. Le ${link('compteur-jours-sans-alcool','compteur de jours')} reste facultatif : l’observation des circonstances peut compter autant que le chiffre affiché.</p>`]
],
faq:[['Par quoi remplacer l’alcool le soir ?','Choisis une boisson appréciée et une activité correspondant au besoin de ce moment. Une alternative ne remplace pas un avis médical lorsqu’un manque physique ou une dépendance est possible.'],['Faut-il attendre que l’envie disparaisse pour demander de l’aide ?','Non. Tu peux solliciter une personne de confiance ou un professionnel dès la préparation de ta démarche.'],['Le plan saisi ici est-il conservé ?','Non. Il reste dans cette page et n’est pas envoyé à Sobrizen. Tu peux le recopier dans un endroit privé si tu veux le garder.']],
sources:['urges','dependence','reduce','withdrawal']
},
{
slug:'dry-january-2027-calendrier',title:'Dry January 2027 : calendrier et plan des 31 jours',category:'Le défi de janvier',minutes:6,
description:'Prépare ton Dry January 2027 : dates du 1er au 31 janvier, calendrier gratuit à imprimer, plan par semaine, budget et conseils pour les soirées.',
intro:'Le Dry January 2027, ou défi de janvier, se déroule du vendredi 1er au dimanche 31 janvier. Pour le préparer, tu peux utiliser un calendrier gratuit, anticiper tes soirées et choisir les observations qui t’intéressent. Sobrizen propose ici un guide indépendant ; le site officiel du mouvement en France est dryjanuary.fr.',
sections:[
['dates','Les dates du Dry January 2027',`<p>Le défi couvre les trente et un jours de janvier, du 1er au 31. En 2027, le mois commence un vendredi et se termine un dimanche. Il comprend cinq samedis et cinq dimanches : les week-ends méritent donc une place dans ta préparation si tes habitudes y sont différentes.</p><p>Le mouvement propose une pause avec l’alcool et une réflexion sur sa consommation. Il ne remplace pas un accompagnement médical. Une consommation importante ou quotidienne, des signes de manque ou un antécédent de sevrage difficile nécessitent de préparer l’arrêt avec un professionnel.</p><p>Le site <a href="https://dryjanuary.fr/">Dry January France</a> présente le mouvement, ses ressources et son application officielle Try Dry. Sobrizen n’est ni l’organisateur du défi ni son application officielle.</p>`],
['preparer','Avant le 1er janvier : préparer trois choses',`<ol><li><strong>Ton intention.</strong> Écris ce que tu souhaites observer ou changer, sans promesse de transformation physique.</li><li><strong>Les situations à anticiper.</strong> Repère une soirée habituelle, une invitation ou un moment de tension. Prépare une alternative réaliste et une personne à contacter.</li><li><strong>Ton support de suivi.</strong> Choisis un calendrier papier, un carnet ou une application. Quelques informations connues valent mieux qu’un suivi très détaillé abandonné rapidement.</li></ol><p>Notre ${link('calendrier-sans-alcool-a-imprimer','calendrier sans alcool à imprimer')} permet de choisir janvier 2027 et d’imprimer une page vierge. Le ${link('calcul-economies-arret-alcool','calculateur d’économies')} peut te donner un repère budgétaire, à partir de tes dépenses habituelles.</p>`],
['calendrier','Un plan pour les 31 jours de janvier',`<div class="table-wrap"><table><caption>Un plan d’organisation, sans protocole de soins</caption><thead><tr><th>Période</th><th>Point d’attention</th><th>Une action possible</th></tr></thead><tbody><tr><td>1er au 3 janvier</td><td>Poser le point de départ</td><td>Préparer le premier week-end et les appuis utiles.</td></tr><tr><td>4 au 10 janvier</td><td>Observer les routines</td><td>Noter un moment où l’envie revient et son contexte.</td></tr><tr><td>11 au 17 janvier</td><td>Faire un bilan intermédiaire</td><td>Identifier ce qui aide et ce qui demande du soutien.</td></tr><tr><td>18 au 24 janvier</td><td>Ajuster l’organisation</td><td>Adapter une alternative ou préparer une invitation.</td></tr><tr><td>25 au 31 janvier</td><td>Préparer la suite</td><td>Relire les observations et choisir ce que tu veux conserver.</td></tr></tbody></table></div><p>Ces périodes structurent le suivi, pas les réactions du corps. Elles ne signifient pas qu’une amélioration du sommeil, une perte de poids ou une récupération d’un organe devrait survenir telle semaine.</p>`],
['soirees','Comment préparer les soirées et les invitations ?',`<p>Tu peux décider à l’avance de ce que tu souhaites boire et de la réponse qui te convient si quelqu’un te propose de l’alcool. « Je fais une pause ce mois-ci » peut suffire. Tu n’as pas à partager d’informations personnelles pour justifier ce choix.</p><p>Prévois une boisson que tu apprécies, une personne avec qui échanger et, si nécessaire, la possibilité de partir. Pour les soirées à la maison, notre ${link('ne-plus-boire-alcool-le-soir','exercice sur le rituel du soir')} aide à formuler une alternative et un appui.</p><p>Si tu consommes pendant le mois, tu peux le noter sans transformer les autres journées en échec. Regarde le contexte et demande un soutien adapté si la situation devient difficile. Le calendrier distingue les journées ; il ne distribue pas de bons ou de mauvais points.</p>`],
['apres-janvier','Après janvier : que faire de ce que tu as appris ?',`<p>Le 31 janvier, tu peux relire tes observations : les occasions de consommation, les envies, les appuis, les dépenses et les ressentis. Une expérience d’un mois ne constitue pas un bilan médical, mais elle peut fournir des questions utiles pour la suite.</p><p>Tu peux discuter d’un objectif à plus long terme avec un professionnel, conserver un calendrier ou utiliser Sobrizen pour retrouver ton historique. Le plus utile est de garder une lecture honnête des faits, sans supposer qu’un mois efface tous les risques.</p><p>Pour distinguer les changements possibles des promesses trop précises, lis les ${link('bienfaits-arret-alcool-jour-apres-jour','repères sur les bienfaits de l’arrêt de l’alcool')}. Si tu veux seulement situer une période, le ${link('compteur-jours-sans-alcool','compteur gratuit')} reste disponible sans compte.</p>`]
],
faq:[['Quand commence et se termine le Dry January 2027 ?','Du vendredi 1er janvier au dimanche 31 janvier 2027 inclus. Le défi couvre trente et un jours.'],['Où trouver un calendrier gratuit pour janvier 2027 ?','Choisis janvier 2027 dans le calendrier de cet espace, puis imprime-le ou enregistre-le en PDF. Un PDF vierge de trente et une cases est également proposé.'],['Sobrizen est-il le site officiel du Dry January ?','Non. Ce guide est indépendant. Le site officiel du mouvement en France est dryjanuary.fr et son application officielle est Try Dry.'],['Puis-je commencer un arrêt brutal pour participer ?','Si ta consommation est importante ou quotidienne, ou si tu as des signes de manque, prépare la démarche avec un professionnel avant d’arrêter brutalement ou de réduire fortement.']],
sources:['dry','withdrawal','reduce','urges']
}
];
const additional=targetedContent({link,privacy});
Object.assign(sources,additional.sources);
articles.push(...additional.articles);
const expansion=expansionContent({link});
Object.assign(sources,expansion.sources);
articles.push(...expansion.articles);
const decemberThird = decemberThirdContent({link});
Object.assign(sources, decemberThird.sources);
articles.push(...decemberThird.articles);
const decemberFourth = decemberFourthContent({link});
Object.assign(sources, decemberFourth.sources);
articles.push(...decemberFourth.articles);
const decemberFifth = decemberFifthContent({link});
Object.assign(sources, decemberFifth.sources);
articles.push(...decemberFifth.articles);
const decemberSixth = decemberSixthContent({link});
Object.assign(sources, decemberSixth.sources);
articles.push(...decemberSixth.articles);
const decemberSeventh = decemberSeventhContent({link});
Object.assign(sources, decemberSeventh.sources);
articles.push(...decemberSeventh.articles);
const decemberEighth = decemberEighthContent({link});
Object.assign(sources, decemberEighth.sources);
articles.push(...decemberEighth.articles);
const decemberNinth = decemberNinthContent({link});
Object.assign(sources, decemberNinth.sources);
articles.push(...decemberNinth.articles);
const decemberTenth = decemberTenthContent({link});
Object.assign(sources, decemberTenth.sources);
articles.push(...decemberTenth.articles);
const decemberFifteenth = decemberFifteenthContent({link});
Object.assign(sources, decemberFifteenth.sources);
articles.push(...decemberFifteenth.articles);
const decemberSixteenth = decemberSixteenthContent({link});
Object.assign(sources, decemberSixteenth.sources);
articles.push(...decemberSixteenth.articles);
const decemberSeventeenth = decemberSeventeenthContent({link});
Object.assign(sources, decemberSeventeenth.sources);
articles.push(...decemberSeventeenth.articles);
const decemberEighteenth = decemberEighteenthContent({link});
Object.assign(sources, decemberEighteenth.sources);
articles.push(...decemberEighteenth.articles);
const decemberNineteenth = decemberNineteenthContent({link});
Object.assign(sources, decemberNineteenth.sources);
articles.push(...decemberNineteenth.articles);
const decemberTwentieth = decemberTwentiethContent({link});
Object.assign(sources, decemberTwentieth.sources);
articles.push(...decemberTwentieth.articles);
const decemberTwentyFirst = decemberTwentyFirstContent({link});
Object.assign(sources, decemberTwentyFirst.sources);
articles.push(...decemberTwentyFirst.articles);
const decemberTwentyThird = decemberTwentyThirdContent({link});
Object.assign(sources, decemberTwentyThird.sources);
articles.push(...decemberTwentyThird.articles);
const decemberTwentyFourth = decemberTwentyFourthContent({link});
Object.assign(sources, decemberTwentyFourth.sources);
articles.push(...decemberTwentyFourth.articles);
const decemberTwentyFifth = decemberTwentyFifthContent({link});
Object.assign(sources, decemberTwentyFifth.sources);
articles.push(...decemberTwentyFifth.articles);
const decemberTwentySixth = decemberTwentySixthContent({link});
Object.assign(sources, decemberTwentySixth.sources);
articles.push(...decemberTwentySixth.articles);
const decemberTwentySeventh = decemberTwentySeventhContent({link});
Object.assign(sources, decemberTwentySeventh.sources);
articles.push(...decemberTwentySeventh.articles);
const decemberTwentyEighth = decemberTwentyEighthContent({link});
Object.assign(sources, decemberTwentyEighth.sources);
articles.push(...decemberTwentyEighth.articles);
const decemberTwentyNinth = decemberTwentyNinthContent({link});
Object.assign(sources, decemberTwentyNinth.sources);
articles.push(...decemberTwentyNinth.articles);
const relatedGuides={
  'calendrier-sans-alcool-a-imprimer':['journal-consommation-alcool-pdf','calcul-verres-standard-alcool','compteur-jours-sans-alcool'],
  'calcul-economies-arret-alcool':['journal-consommation-alcool-pdf','calcul-verres-standard-alcool','application-suivi-consommation-alcool'],
  'compteur-jours-sans-alcool':['reprise-alcool-apres-arret','journal-consommation-alcool-pdf','bienfaits-arret-alcool-jour-apres-jour'],
  '10-15-jours-sans-alcool-bienfaits':['bienfaits-arret-alcool-jour-apres-jour','journal-consommation-alcool-pdf','compteur-jours-sans-alcool'],
  'bienfaits-arret-alcool-jour-apres-jour':['journal-consommation-alcool-pdf','calendrier-sans-alcool-a-imprimer','application-suivi-consommation-alcool'],
  'ne-plus-boire-alcool-le-soir':['envie-de-boire-alcool-plan-soutien','refuser-alcool-soiree-sans-se-justifier','reprise-alcool-apres-arret'],
  'dry-january-2027-calendrier':['noel-sans-alcool','refuser-alcool-soiree-sans-se-justifier','calendrier-sans-alcool-a-imprimer']
};
for(const article of articles)article.related ||= relatedGuides[article.slug];
const updatedRelated={
  'ne-plus-boire-alcool-le-soir':['alcool-sommeil-reveils-nocturnes','aperitif-sans-alcool-recettes-faciles','envie-de-boire-alcool-plan-soutien'],
  'bienfaits-arret-alcool-jour-apres-jour':['fatigue-apres-arret-alcool','alcool-sommeil-reveils-nocturnes','journal-consommation-alcool-pdf'],
  'calcul-economies-arret-alcool':['calories-alcool-biere-vin-cocktails','calcul-verres-standard-alcool','journal-consommation-alcool-pdf'],
  'noel-sans-alcool':['aperitif-sans-alcool-recettes-faciles','alcool-cuisson-vin-chaud-flambage','refuser-alcool-soiree-sans-se-justifier'],
  'dry-january-2027-calendrier':['apres-dry-january-fevrier','aperitif-sans-alcool-recettes-faciles','calendrier-sans-alcool-a-imprimer'],
  'calcul-verres-standard-alcool':['calories-alcool-biere-vin-cocktails','biere-sans-alcool-zero-etiquette','journal-consommation-alcool-pdf'],
  'refuser-alcool-soiree-sans-se-justifier':['aperitif-sans-alcool-recettes-faciles','noel-sans-alcool','conduire-lendemain-soiree-alcool']
};
for(const article of articles)if(updatedRelated[article.slug]){article.related=updatedRelated[article.slug];article.modified=blogUpdated;}
const decemberRelated = {
  'noel-sans-alcool': ['nouvel-an-sans-alcool-reveillon', 'alcool-cuisson-vin-chaud-flambage', 'refuser-alcool-soiree-sans-se-justifier'],
  'dry-january-2027-calendrier': ['apres-dry-january-fevrier', 'nouvel-an-sans-alcool-reveillon', 'calendrier-sans-alcool-a-imprimer'],
  'biere-sans-alcool-zero-etiquette': ['vin-petillant-desalcoolise-etiquette', 'kombucha-contient-alcool', 'aperitif-sans-alcool-recettes-faciles'],
  'journal-consommation-alcool-pdf': ['alcoometre-test-consommation-semaine', 'reperes-alcool-2-verres-10-semaine', 'premier-rendez-vous-csapa-alcool'],
  'gueule-de-bois-lendemain': ['trou-noir-alcool-blackout-soiree', 'anxiete-lendemain-alcool-hangxiety', 'alcool-boisson-energisante-cafeine'],
};
for (const article of articles) {
  if (!decemberRelated[article.slug]) continue;
  article.related = decemberRelated[article.slug];
  article.modified = '2026-12-03';
}
const decemberFourthRelated = {
  'alcool-cuisson-vin-chaud-flambage': ['vin-chaud-sans-alcool-recette', 'alcool-grossesse-fetes', 'noel-sans-alcool'],
  'aperitif-sans-alcool-recettes-faciles': ['punch-sans-alcool-20-personnes', 'pot-entreprise-sans-alcool', 'noel-sans-alcool'],
  'alcool-sommeil-reveils-nocturnes': ['alcool-ronflements-apnee-sommeil', 'fatigue-apres-arret-alcool', 'alcool-apres-sport-recuperation'],
  'calories-alcool-biere-vin-cocktails': ['sucre-boissons-sans-alcool-etiquette', 'calcul-verres-standard-alcool', 'calcul-economies-arret-alcool'],
  'parler-proche-qui-boit-alcool': ['groupe-parole-proches-alcool-al-anon', 'premier-rendez-vous-csapa-alcool', 'envie-de-boire-alcool-plan-soutien'],
  'reperes-alcool-2-verres-10-semaine': ['alcool-tension-arterielle-hypertension', 'alcoometre-test-consommation-semaine', 'calcul-verres-standard-alcool'],
  'alcool-boisson-energisante-cafeine': ['alcool-medicaments-notice-pharmacien', 'conduire-lendemain-soiree-alcool', 'nouvel-an-sans-alcool-reveillon'],
};
for (const article of articles) {
  if (!decemberFourthRelated[article.slug]) continue;
  article.related = decemberFourthRelated[article.slug];
  article.modified = '2026-12-04';
}
const decemberFifthRelated = {
  'noel-sans-alcool': ['tiramisu-sans-alcool-sans-oeufs-crus', 'remplacer-vin-rouge-sauce-sans-alcool', 'nouvel-an-sans-alcool-reveillon'],
  'alcool-cuisson-vin-chaud-flambage': ['remplacer-vin-rouge-sauce-sans-alcool', 'vin-chaud-sans-alcool-recette', 'alcool-grossesse-fetes'],
  'aperitif-sans-alcool-recettes-faciles': ['bitters-cocktail-sans-alcool-etiquette', 'punch-sans-alcool-20-personnes', 'pot-entreprise-sans-alcool'],
  'alcool-grossesse-fetes': ['alcool-allaitement-fetes', 'tiramisu-sans-alcool-sans-oeufs-crus', 'alcool-cuisson-vin-chaud-flambage'],
  'sucre-boissons-sans-alcool-etiquette': ['alcool-diabete-hypoglycemie-repas-fetes', 'punch-sans-alcool-20-personnes', 'calories-alcool-biere-vin-cocktails'],
  'gueule-de-bois-lendemain': ['alcool-migraine-journal-declencheurs', 'trou-noir-alcool-blackout-soiree', 'anxiete-lendemain-alcool-hangxiety'],
  'alcool-sommeil-reveils-nocturnes': ['alcool-ronflements-apnee-sommeil', 'alcool-reflux-remontees-acides-apres-repas', 'fatigue-apres-arret-alcool'],
  'alcoometre-test-consommation-semaine': ['gamma-gt-alcool-bilan-hepatique', 'reperes-alcool-2-verres-10-semaine', 'journal-consommation-alcool-pdf'],
  'alcool-tension-arterielle-hypertension': ['palpitations-apres-alcool-soiree', 'alcool-medicaments-notice-pharmacien', 'reperes-alcool-2-verres-10-semaine'],
  'premier-rendez-vous-csapa-alcool': ['alcool-info-service-numero-appel-anonyme', 'groupe-parole-proches-alcool-al-anon', 'parler-proche-qui-boit-alcool'],
};
for (const article of articles) {
  if (!decemberFifthRelated[article.slug]) continue;
  article.related = decemberFifthRelated[article.slug];
  article.modified = '2026-12-05';
}
const decemberSixthRelated = {
  'bitters-cocktail-sans-alcool-etiquette': ['spritz-sans-alcool-orange-the', 'vin-petillant-desalcoolise-etiquette', 'aperitif-sans-alcool-recettes-faciles'],
  'noel-sans-alcool': ['plateau-fromages-boissons-sans-alcool', 'sirop-imbibage-buche-sans-alcool', 'tiramisu-sans-alcool-sans-oeufs-crus'],
  'nouvel-an-sans-alcool-reveillon': ['sam-conducteur-designe-retour-reveillon', 'punch-sans-alcool-20-personnes', 'refuser-alcool-soiree-sans-se-justifier'],
  'alcool-info-service-numero-appel-anonyme': ['ado-premiere-soiree-alcool-parents', 'premier-rendez-vous-csapa-alcool', 'groupe-parole-proches-alcool-al-anon'],
  'biere-sans-alcool-zero-etiquette': ['alcool-goutte-acide-urique-biere-sans-alcool', 'vin-petillant-desalcoolise-etiquette', 'kombucha-contient-alcool'],
  'reperes-alcool-2-verres-10-semaine': ['alcool-cancer-risque-reperes', 'alcool-tension-arterielle-hypertension', 'alcoometre-test-consommation-semaine'],
  'gamma-gt-alcool-bilan-hepatique': ['alcool-triglycerides-bilan-lipidique', 'alcool-cancer-risque-reperes', 'journal-consommation-alcool-pdf'],
  'alcool-sommeil-reveils-nocturnes': ['alcool-menopause-bouffees-chaleur', 'alcool-ronflements-apnee-sommeil', 'alcool-reflux-remontees-acides-apres-repas'],
};
for (const article of articles) {
  if (!decemberSixthRelated[article.slug]) continue;
  article.related = decemberSixthRelated[article.slug];
  article.modified = '2026-12-06';
}
const decemberSeventhRelated = {
  'punch-sans-alcool-20-personnes': ['sangria-sans-alcool-hiver-grenade', 'kir-sans-alcool-sirop-cassis', 'pot-entreprise-sans-alcool'],
  'plateau-fromages-boissons-sans-alcool': ['fondue-fromage-sans-vin-bouillon', 'spritz-sans-alcool-orange-the', 'noel-sans-alcool'],
  'conduire-lendemain-soiree-alcool': ['ethylotest-jetable-electronique-difference', 'sam-conducteur-designe-retour-reveillon', 'nouvel-an-sans-alcool-reveillon'],
  'pot-entreprise-sans-alcool': ['collegue-semble-ivre-travail-que-faire', 'punch-sans-alcool-20-personnes', 'refuser-alcool-soiree-sans-se-justifier'],
  'alcool-reflux-remontees-acides-apres-repas': ['alcool-pancreatite-aigue-douleur-abdominale', 'alcool-medicaments-notice-pharmacien', 'journal-consommation-alcool-pdf'],
  'alcool-menopause-bouffees-chaleur': ['alcool-osteoporose-os-fractures', 'alcool-rosacee-rougeurs-visage', 'alcool-sommeil-reveils-nocturnes'],
  'alcool-grossesse-fetes': ['alcool-fertilite-masculine-projet-enfant', 'alcool-allaitement-fetes', 'tiramisu-sans-alcool-sans-oeufs-crus'],
  'anxiete-lendemain-alcool-hangxiety': ['alcool-humeur-depression-en-parler', 'alcool-sommeil-reveils-nocturnes', 'gueule-de-bois-lendemain'],
  'alcool-medicaments-notice-pharmacien': ['alcool-avant-operation-consultation-anesthesie', 'alcool-boisson-energisante-cafeine', 'calcul-verres-standard-alcool'],
};
for (const article of articles) {
  if (!decemberSeventhRelated[article.slug]) continue;
  article.related = decemberSeventhRelated[article.slug];
  article.modified = '2026-12-07';
}
const decemberEighthRelated = {
  'noel-sans-alcool': ['huitres-boissons-sans-alcool', 'refuser-cadeau-bouteille-alcool', 'punch-sans-alcool-20-personnes'],
  'tiramisu-sans-alcool-sans-oeufs-crus': ['poires-pochees-sans-vin-epices', 'sirop-imbibage-buche-sans-alcool', 'alcool-cuisson-vin-chaud-flambage'],
  'spritz-sans-alcool-orange-the': ['sirop-gingembre-maison-sans-alcool', 'bitters-cocktail-sans-alcool-etiquette', 'sangria-sans-alcool-hiver-grenade'],
  'groupe-parole-proches-alcool-al-anon': ['premiere-reunion-alcooliques-anonymes', 'parler-proche-qui-boit-alcool', 'alcool-info-service-numero-appel-anonyme'],
  'trou-noir-alcool-blackout-soiree': ['alcool-memoire-quotidien-troubles-cognitifs', 'alcool-sommeil-reveils-nocturnes', 'anxiete-lendemain-alcool-hangxiety'],
  'alcool-diabete-hypoglycemie-repas-fetes': ['alcool-fourmillements-pieds-neuropathie', 'alcool-medicaments-notice-pharmacien', 'sucre-boissons-sans-alcool-etiquette'],
  'refuser-alcool-soiree-sans-se-justifier': ['refuser-cadeau-bouteille-alcool', 'alcool-tabac-soiree-envie-fumer', 'envie-de-boire-alcool-plan-soutien'],
  'reperes-alcool-2-verres-10-semaine': ['alcool-avant-apres-don-sang', 'alcool-immunite-infections', 'calcul-verres-standard-alcool'],
};
for (const article of articles) {
  if (!decemberEighthRelated[article.slug]) continue;
  article.related = decemberEighthRelated[article.slug];
  article.modified = '2026-12-08';
}
const decemberNinthRelated = {
  'poires-pochees-sans-vin-epices': ['galette-des-rois-sans-rhum-frangipane', 'tiramisu-sans-alcool-sans-oeufs-crus', 'sirop-imbibage-buche-sans-alcool'],
  'remplacer-vin-rouge-sauce-sans-alcool': ['sauce-poivre-vert-sans-cognac', 'fondue-fromage-sans-vin-bouillon', 'alcool-cuisson-vin-chaud-flambage'],
  'vin-chaud-sans-alcool-recette': ['irish-coffee-sans-alcool', 'sangria-sans-alcool-hiver-grenade', 'sirop-gingembre-maison-sans-alcool'],
  'punch-sans-alcool-20-personnes': ['vin-honneur-sans-alcool-mariage', 'pot-entreprise-sans-alcool', 'sangria-sans-alcool-hiver-grenade'],
  'dry-january-2027-calendrier': ['sober-curious-definition-sobriete-curieuse', 'apres-dry-january-fevrier', 'calendrier-sans-alcool-a-imprimer'],
  'refuser-alcool-soiree-sans-se-justifier': ['annoncer-arret-alcool-entourage', 'refuser-cadeau-bouteille-alcool', 'envie-de-boire-alcool-plan-soutien'],
  'gueule-de-bois-lendemain': ['alcool-bouche-seche-lendemain', 'conduire-lendemain-soiree-alcool', 'trou-noir-alcool-blackout-soiree'],
  'alcool-rosacee-rougeurs-visage': ['alcool-psoriasis-poussees', 'alcool-menopause-bouffees-chaleur', 'journal-consommation-alcool-pdf'],
  'gamma-gt-alcool-bilan-hepatique': ['alcool-steatose-hepatique-echographie', 'alcool-triglycerides-bilan-lipidique', 'alcoometre-test-consommation-semaine'],
  'alcool-medicaments-notice-pharmacien': ['alcool-apres-extraction-dents-sagesse', 'alcool-avant-operation-consultation-anesthesie', 'calcul-verres-standard-alcool'],
};
for (const article of articles) {
  if (!decemberNinthRelated[article.slug]) continue;
  article.related = decemberNinthRelated[article.slug];
  article.modified = '2026-12-09';
}
const decemberTenthRelated = {
  'sirop-imbibage-buche-sans-alcool': ['baba-sans-rhum-sirop-orange', 'galette-des-rois-sans-rhum-frangipane', 'poires-pochees-sans-vin-epices'],
  'nouvel-an-sans-alcool-reveillon': ['soupe-champenoise-sans-alcool', 'sam-conducteur-designe-retour-reveillon', 'refuser-alcool-soiree-sans-se-justifier'],
  'sauce-poivre-vert-sans-cognac': ['carbonnade-flamande-sans-biere', 'remplacer-vin-rouge-sauce-sans-alcool', 'fondue-fromage-sans-vin-bouillon'],
  'alcool-cuisson-vin-chaud-flambage': ['vinaigre-alcool-traces-etiquette', 'remplacer-vin-rouge-sauce-sans-alcool', 'vin-chaud-sans-alcool-recette'],
  'alcoometre-test-consommation-semaine': ['parler-alcool-medecin-generaliste', 'reperes-alcool-2-verres-10-semaine', 'journal-consommation-alcool-pdf'],
  'noel-sans-alcool': ['noel-seul-soir-sans-alcool', 'huitres-boissons-sans-alcool', 'refuser-cadeau-bouteille-alcool'],
  'gueule-de-bois-lendemain': ['alcool-diarrhee-lendemain-soiree', 'alcool-bouche-seche-lendemain', 'conduire-lendemain-soiree-alcool'],
  'gamma-gt-alcool-bilan-hepatique': ['alcool-vgm-eleve-prise-de-sang', 'alcool-steatose-hepatique-echographie', 'alcool-triglycerides-bilan-lipidique'],
  'alcool-medicaments-notice-pharmacien': ['alcool-somnifere-deja-pris', 'alcool-epilepsie-crise-soiree', 'alcool-apres-extraction-dents-sagesse'],
  'alcool-sommeil-reveils-nocturnes': ['alcool-somnifere-deja-pris', 'alcool-ronflements-apnee-sommeil', 'ne-plus-boire-alcool-le-soir'],
};
for (const article of articles) {
  if (!decemberTenthRelated[article.slug]) continue;
  article.related = decemberTenthRelated[article.slug];
  article.modified = '2026-12-10';
}
const decemberFifteenthRelated = {
  'noel-sans-alcool': ['chapon-roti-sans-vin-bouillon', 'noel-seul-soir-sans-alcool', 'huitres-boissons-sans-alcool'],
  'soupe-champenoise-sans-alcool': ['mojito-clementine-sans-alcool', 'nouvel-an-sans-alcool-reveillon', 'punch-sans-alcool-20-personnes'],
  'galette-des-rois-sans-rhum-frangipane': ['pate-crepes-sans-rhum-sans-biere', 'poires-pochees-sans-vin-epices', 'baba-sans-rhum-sirop-orange'],
  'dry-january-2027-calendrier': ['dry-january-commencer-en-retard', 'apres-dry-january-fevrier', 'sober-curious-definition-sobriete-curieuse'],
  'envie-de-boire-alcool-plan-soutien': ['hotel-minibar-deplacement-sans-alcool', 'noel-seul-soir-sans-alcool', 'parler-alcool-medecin-generaliste'],
  'alcool-sommeil-reveils-nocturnes': ['alcool-jet-lag-avion', 'alcool-ronflements-apnee-sommeil', 'alcool-somnifere-deja-pris'],
  'vin-petillant-desalcoolise-etiquette': ['vin-asthme-sulfites-gene-respiratoire', 'vin-honneur-sans-alcool-mariage', 'soupe-champenoise-sans-alcool'],
  'alcool-fertilite-masculine-projet-enfant': ['alcool-erection-difficulte-apres-avoir-bu', 'parler-alcool-medecin-generaliste', 'reperes-alcool-2-verres-10-semaine'],
  'gamma-gt-alcool-bilan-hepatique': ['ferritine-elevee-alcool-bilan-fer', 'alcool-vgm-eleve-prise-de-sang', 'alcool-steatose-hepatique-echographie'],
  'parler-alcool-medecin-generaliste': ['tremblements-matin-alcool-manque', 'journal-consommation-alcool-pdf', 'premier-rendez-vous-csapa-alcool'],
};
for (const article of articles) {
  if (!decemberFifteenthRelated[article.slug]) continue;
  article.related = decemberFifteenthRelated[article.slug];
  article.modified = '2026-12-15';
}
const decemberSixteenthRelated = {
  'remplacer-vin-rouge-sauce-sans-alcool': ['coq-au-vin-sans-vin-bouillon', 'carbonnade-flamande-sans-biere', 'sauce-poivre-vert-sans-cognac'],
  'vin-chaud-sans-alcool-recette': ['lait-de-poule-sans-alcool-oeufs-cuits', 'sangria-sans-alcool-hiver-grenade', 'sirop-gingembre-maison-sans-alcool'],
  'tiramisu-sans-alcool-sans-oeufs-crus': ['mousse-chocolat-sans-alcool-sans-oeufs', 'baba-sans-rhum-sirop-orange', 'sirop-imbibage-buche-sans-alcool'],
  'dry-january-2027-calendrier': ['dry-january-2027-a-deux', 'dry-january-commencer-en-retard', 'apres-dry-january-fevrier'],
  'alcool-cuisson-vin-chaud-flambage': ['extrait-vanille-contient-alcool', 'remplacer-vin-rouge-sauce-sans-alcool', 'sirop-imbibage-buche-sans-alcool'],
  'alcool-medicaments-notice-pharmacien': ['alcool-metronidazole-flagyl', 'alcool-somnifere-deja-pris', 'alcool-avant-operation-consultation-anesthesie'],
  'alcool-osteoporose-os-fractures': ['alcool-chute-personne-agee', 'alcool-menopause-bouffees-chaleur', 'parler-alcool-medecin-generaliste'],
  'gueule-de-bois-lendemain': ['oreilles-sifflent-apres-concert', 'conduire-lendemain-soiree-alcool', 'anxiete-lendemain-alcool-hangxiety'],
  'biere-sans-alcool-zero-etiquette': ['biere-sans-alcool-contient-gluten', 'sucre-boissons-sans-alcool-etiquette', 'vin-petillant-desalcoolise-etiquette'],
  'alcool-reflux-remontees-acides-apres-repas': ['alcool-gastrite-douleur-estomac', 'alcool-diarrhee-lendemain-soiree', 'parler-alcool-medecin-generaliste'],
};
for (const article of articles) {
  if (!decemberSixteenthRelated[article.slug]) continue;
  article.related = decemberSixteenthRelated[article.slug];
  article.modified = '2026-12-16';
}
const decemberSeventeenthRelated = {
  'mousse-chocolat-sans-alcool-sans-oeufs': ['truffes-chocolat-sans-rhum', 'tiramisu-sans-alcool-sans-oeufs-crus', 'extrait-vanille-contient-alcool'],
  'poires-pochees-sans-vin-epices': ['tarte-tatin-sans-calvados', 'galette-des-rois-sans-rhum-frangipane', 'sirop-imbibage-buche-sans-alcool'],
  'plateau-fromages-boissons-sans-alcool': ['confit-oignons-sans-vin-foie-gras', 'huitres-boissons-sans-alcool', 'fondue-fromage-sans-vin-bouillon'],
  'pate-crepes-sans-rhum-sans-biere': ['cidre-doux-sans-alcool-difference', 'galette-des-rois-sans-rhum-frangipane', 'tarte-tatin-sans-calvados'],
  'alcool-cuisson-vin-chaud-flambage': ['restaurant-sauce-vin-commander-sans-alcool', 'extrait-vanille-contient-alcool', 'remplacer-vin-rouge-sauce-sans-alcool'],
  'alcool-rechauffe-froid-hiver': ['apres-ski-sans-alcool-station', 'vin-chaud-sans-alcool-recette', 'lait-de-poule-sans-alcool-oeufs-cuits'],
  'refuser-alcool-soiree-sans-se-justifier': ['premier-rendez-vous-sans-alcool', 'annoncer-arret-alcool-entourage', 'envie-de-boire-alcool-plan-soutien'],
  'sam-conducteur-designe-retour-reveillon': ['alcool-a-velo-amende-permis', 'conduire-lendemain-soiree-alcool', 'ethylotest-jetable-electronique-difference'],
  'premier-rendez-vous-csapa-alcool': ['csapa-entourage-rendez-vous-sans-proche', 'alcool-info-service-numero-appel-anonyme', 'parler-alcool-medecin-generaliste'],
  'alcool-bouche-seche-lendemain': ['alcool-et-aphtes-bouche-pique', 'alcool-apres-extraction-dents-sagesse', 'gueule-de-bois-lendemain'],
};
for (const article of articles) {
  if (!decemberSeventeenthRelated[article.slug]) continue;
  article.related = decemberSeventeenthRelated[article.slug];
  article.modified = '2026-12-17';
}
const decemberEighteenthRelated = {
  'restaurant-sauce-vin-commander-sans-alcool': ['risotto-champignons-sans-vin-blanc', 'alcool-cuisson-vin-chaud-flambage', 'remplacer-vin-rouge-sauce-sans-alcool'],
  'confit-oignons-sans-vin-foie-gras': ['pain-epices-sans-rhum-miel-orange', 'vinaigre-alcool-traces-etiquette', 'plateau-fromages-boissons-sans-alcool'],
  'apres-ski-sans-alcool-station': ['grog-sans-rhum-miel-citron', 'alcool-rechauffe-froid-hiver', 'vin-chaud-sans-alcool-recette'],
  'kombucha-contient-alcool': ['ginger-beer-contient-alcool-etiquette', 'biere-sans-alcool-zero-etiquette', 'sucre-boissons-sans-alcool-etiquette'],
  'fondue-fromage-sans-vin-bouillon': ['que-boire-raclette-sans-alcool', 'plateau-fromages-boissons-sans-alcool', 'sauce-poivre-vert-sans-cognac'],
  'punch-sans-alcool-20-personnes': ['quantite-boissons-sans-alcool-aperitif-dinatoire', 'aperitif-sans-alcool-recettes-faciles', 'nouvel-an-sans-alcool-reveillon'],
  'dry-january-2027-a-deux': ['dry-january-2027-premier-week-end', 'dry-january-2027-calendrier', 'dry-january-commencer-en-retard'],
  'alcool-bouche-seche-lendemain': ['alcool-yeux-secs-lendemain', 'alcool-et-aphtes-bouche-pique', 'gueule-de-bois-lendemain'],
  'alcool-medicaments-notice-pharmacien': ['alcool-cystite-brulures-urinaires', 'alcool-metronidazole-flagyl', 'alcool-somnifere-deja-pris'],
  'alcool-sommeil-reveils-nocturnes': ['alcool-dormir-apres-travail-de-nuit', 'alcool-ronflements-apnee-sommeil', 'alcool-somnifere-deja-pris'],
};
for (const article of articles) {
  if (!decemberEighteenthRelated[article.slug]) continue;
  article.related = decemberEighteenthRelated[article.slug];
  article.modified = '2026-12-18';
}
const decemberNineteenthRelated = {
  'huitres-boissons-sans-alcool': ['moules-marinieres-sans-vin-blanc', 'vin-petillant-desalcoolise-etiquette', 'noel-sans-alcool'],
  'chapon-roti-sans-vin-bouillon': ['boudin-blanc-pommes-sans-calvados', 'coq-au-vin-sans-vin-bouillon', 'confit-oignons-sans-vin-foie-gras'],
  'pate-crepes-sans-rhum-sans-biere': ['crepes-suzette-sans-alcool-orange', 'cidre-doux-sans-alcool-difference', 'galette-des-rois-sans-rhum-frangipane'],
  'ginger-beer-contient-alcool-etiquette': ['kefir-fruits-contient-alcool-etiquette', 'kombucha-contient-alcool', 'sirop-gingembre-maison-sans-alcool'],
  'remplacer-vin-rouge-sauce-sans-alcool': ['remplacer-mirin-sans-alcool', 'coq-au-vin-sans-vin-bouillon', 'restaurant-sauce-vin-commander-sans-alcool'],
  'noel-sans-alcool': ['recevoir-proche-ne-boit-pas-noel', 'chapon-roti-sans-vin-bouillon', 'noel-seul-soir-sans-alcool'],
  'dry-january-2027-premier-week-end': ['dry-january-biere-sans-alcool-envie-boire', 'dry-january-2027-calendrier', 'dry-january-2027-a-deux'],
  'alcool-chute-personne-agee': ['alcool-vertiges-en-se-levant-lendemain', 'alcool-osteoporose-os-fractures', 'alcool-medicaments-notice-pharmacien'],
  'alcool-triglycerides-bilan-lipidique': ['alcool-veille-prise-de-sang-a-jeun', 'gamma-gt-alcool-bilan-hepatique', 'parler-alcool-medecin-generaliste'],
  'gueule-de-bois-lendemain': ['alcool-paracetamol-lendemain-doliprane', 'oreilles-sifflent-apres-concert', 'conduire-lendemain-soiree-alcool'],
};
for (const article of articles) {
  if (!decemberNineteenthRelated[article.slug]) continue;
  article.related = decemberNineteenthRelated[article.slug];
  article.modified = '2026-12-19';
}
const decemberTwentiethRelated = {
  'moules-marinieres-sans-vin-blanc': ['saint-jacques-poireaux-sans-vin-blanc', 'huitres-boissons-sans-alcool', 'remplacer-vin-rouge-sauce-sans-alcool'],
  'remplacer-vin-rouge-sauce-sans-alcool': ['beurre-blanc-sans-vin-citron', 'coq-au-vin-sans-vin-bouillon', 'restaurant-sauce-vin-commander-sans-alcool'],
  'poires-pochees-sans-vin-epices': ['charlotte-poires-sans-alcool-verrines', 'tarte-tatin-sans-calvados', 'sirop-imbibage-buche-sans-alcool'],
  'remplacer-mirin-sans-alcool': ['sauce-soja-contient-alcool-etiquette', 'vinaigre-alcool-traces-etiquette', 'restaurant-sauce-vin-commander-sans-alcool'],
  'ginger-beer-contient-alcool-etiquette': ['moscow-mule-sans-alcool-gingembre-citron-vert', 'kefir-fruits-contient-alcool-etiquette', 'sirop-gingembre-maison-sans-alcool'],
  'quantite-boissons-sans-alcool-aperitif-dinatoire': ['anniversaire-adulte-sans-alcool-organisation', 'aperitif-sans-alcool-recettes-faciles', 'moscow-mule-sans-alcool-gingembre-citron-vert'],
  'dry-january-2027-a-deux': ['dry-january-2027-colocation', 'dry-january-2027-premier-week-end', 'envie-de-boire-alcool-plan-soutien'],
  'alcool-menopause-bouffees-chaleur': ['alcool-syndrome-premenstruel-journal', 'alcool-sommeil-reveils-nocturnes', 'parler-alcool-medecin-generaliste'],
  'gamma-gt-alcool-bilan-hepatique': ['alcool-transaminases-asat-alat', 'alcool-steatose-hepatique-echographie', 'alcool-veille-prise-de-sang-a-jeun'],
  'alcool-medicaments-notice-pharmacien': ['alcool-cetirizine-antihistaminique', 'alcool-metronidazole-flagyl', 'alcool-somnifere-deja-pris'],
};
for (const article of articles) {
  if (!decemberTwentiethRelated[article.slug]) continue;
  article.related = decemberTwentiethRelated[article.slug];
  article.modified = '2026-12-20';
}
const decemberTwentyFirstRelated = {
  'cidre-doux-sans-alcool-difference': ['trou-normand-sans-alcool-pomme-sorbet', 'vin-chaud-sans-alcool-recette', 'biere-sans-alcool-zero-etiquette'],
  'beurre-blanc-sans-vin-citron': ['sauce-orange-canard-sans-grand-marnier', 'saint-jacques-poireaux-sans-vin-blanc', 'remplacer-vin-rouge-sauce-sans-alcool'],
  'moscow-mule-sans-alcool-gingembre-citron-vert': ['margarita-sans-alcool-citron-vert-orange', 'ginger-beer-contient-alcool-etiquette', 'sirop-gingembre-maison-sans-alcool'],
  'poires-pochees-sans-vin-epices': ['ananas-roti-four-sans-rhum', 'charlotte-poires-sans-alcool-verrines', 'sirop-imbibage-buche-sans-alcool'],
  'truffes-chocolat-sans-rhum': ['chocolats-noel-contiennent-alcool-etiquette', 'extrait-vanille-contient-alcool', 'mousse-chocolat-sans-alcool-sans-oeufs'],
  'vin-petillant-desalcoolise-etiquette': ['vin-petillant-sans-alcool-conservation-apres-ouverture', 'soupe-champenoise-sans-alcool', 'huitres-boissons-sans-alcool'],
  'alcool-dormir-apres-travail-de-nuit': ['dry-january-2027-horaires-decales', 'alcool-sommeil-reveils-nocturnes', 'ne-plus-boire-alcool-le-soir'],
  'alcool-diabete-hypoglycemie-repas-fetes': ['alcool-metformine-risque-acidose-lactique', 'alcool-medicaments-notice-pharmacien', 'sucre-boissons-sans-alcool-etiquette'],
  'alcool-cystite-brulures-urinaires': ['biere-calcul-renal-hydratation', 'alcool-bouche-seche-lendemain', 'parler-alcool-medecin-generaliste'],
  'alcool-medicaments-notice-pharmacien': ['alcool-warfarine-coumadine-inr', 'alcool-metformine-risque-acidose-lactique', 'alcool-cetirizine-antihistaminique'],
};
for (const article of articles) {
  if (!decemberTwentyFirstRelated[article.slug]) continue;
  article.related = decemberTwentyFirstRelated[article.slug];
  article.modified = '2026-12-21';
}
const decemberTwentyThirdRelated = {
  'noel-sans-alcool': ['veloute-chataignes-sans-porto-celeri', 'chapon-roti-sans-vin-bouillon', 'recevoir-proche-ne-boit-pas-noel'],
  'chapon-roti-sans-vin-bouillon': ['sauce-morilles-sans-vin-jaune-creme', 'sauce-orange-canard-sans-grand-marnier', 'confit-oignons-sans-vin-foie-gras'],
  'pain-epices-sans-rhum-miel-orange': ['sables-noel-orange-sans-rhum', 'galette-des-rois-sans-rhum-frangipane', 'extrait-vanille-contient-alcool'],
  'soupe-champenoise-sans-alcool': ['bellini-poire-sans-alcool', 'vin-petillant-desalcoolise-etiquette', 'punch-sans-alcool-20-personnes'],
  'ginger-beer-contient-alcool-etiquette': ['tonic-contient-alcool-gin-tonic-etiquette', 'moscow-mule-sans-alcool-gingembre-citron-vert', 'kefir-fruits-contient-alcool-etiquette'],
  'bitters-cocktail-sans-alcool-etiquette': ['commander-mocktail-sans-alcool-bar', 'kombucha-contient-alcool', 'ginger-beer-contient-alcool-etiquette'],
  'alcool-apres-sport-recuperation': ['dry-january-club-sport-troisieme-mi-temps', 'dry-january-2027-calendrier', 'refuser-alcool-soiree-sans-se-justifier'],
  'alcool-paracetamol-lendemain-doliprane': ['alcool-ibuprofene-risque-estomac-notice', 'alcool-gastrite-douleur-estomac', 'alcool-medicaments-notice-pharmacien'],
  'alcool-humeur-depression-en-parler': ['alcool-sertraline-zoloft-notice', 'parler-alcool-medecin-generaliste', 'journal-consommation-alcool-pdf'],
  'vin-asthme-sulfites-gene-respiratoire': ['vin-nez-bouche-rhinite-alcool', 'vin-petillant-desalcoolise-etiquette', 'parler-alcool-medecin-generaliste'],
};
for (const article of articles) {
  if (!decemberTwentyThirdRelated[article.slug]) continue;
  article.related = decemberTwentyThirdRelated[article.slug];
  article.modified = '2026-12-23';
}
const decemberTwentyFourthRelated = {
  'saint-jacques-poireaux-sans-vin-blanc': ['gambas-ail-citron-sans-flamber', 'beurre-blanc-sans-vin-citron', 'moules-marinieres-sans-vin-blanc'],
  'chapon-roti-sans-vin-bouillon': ['sauce-airelles-orange-sans-vin', 'sauce-morilles-sans-vin-jaune-creme', 'confit-oignons-sans-vin-foie-gras'],
  'charlotte-poires-sans-alcool-verrines': ['pavlova-agrumes-clementine-sans-alcool', 'poires-pochees-sans-vin-epices', 'mousse-chocolat-sans-alcool-sans-oeufs'],
  'ginger-beer-contient-alcool-etiquette': ['shirley-temple-sans-alcool-grenadine', 'moscow-mule-sans-alcool-gingembre-citron-vert', 'tonic-contient-alcool-gin-tonic-etiquette'],
  'extrait-vanille-contient-alcool': ['eau-fleur-oranger-alcool-etiquette', 'sables-noel-orange-sans-rhum', 'galette-des-rois-sans-rhum-frangipane'],
  'vin-petillant-desalcoolise-etiquette': ['petillant-desalcoolise-brut-sucre-etiquette', 'vin-petillant-sans-alcool-conservation-apres-ouverture', 'bellini-poire-sans-alcool'],
  'galette-des-rois-sans-rhum-frangipane': ['quelle-boisson-sans-alcool-galette-rois', 'eau-fleur-oranger-alcool-etiquette', 'pain-epices-sans-rhum-miel-orange'],
  'commander-mocktail-sans-alcool-bar': ['accord-mets-boissons-sans-alcool-restaurant', 'tonic-contient-alcool-gin-tonic-etiquette', 'bitters-cocktail-sans-alcool-etiquette'],
  'alcool-reflux-remontees-acides-apres-repas': ['alcool-omeprazole-precautions-reflux', 'alcool-gastrite-douleur-estomac', 'parler-alcool-medecin-generaliste'],
  'alcool-paracetamol-lendemain-doliprane': ['alcool-codeine-paracetamol-notice-vigilance', 'alcool-ibuprofene-risque-estomac-notice', 'alcool-medicaments-notice-pharmacien'],
};
for (const article of articles) {
  if (!decemberTwentyFourthRelated[article.slug]) continue;
  article.related = decemberTwentyFourthRelated[article.slug];
  article.modified = '2026-12-24';
}

const decemberTwentyFifthRelated = {
  'chapon-roti-sans-vin-bouillon': 'parmentier-restes-dinde-sans-vin',
  'beurre-blanc-sans-vin-citron': 'saumon-papillote-citron-sans-vin-blanc',
  'poires-pochees-sans-vin-epices': 'poire-belle-helene-sans-alcool',
  'aperitif-sans-alcool-recettes-faciles': 'mocktail-hibiscus-pomme-sans-alcool',
  'shirley-temple-sans-alcool-grenadine': 'sirop-orgeat-contient-alcool-etiquette',
  'vinaigre-alcool-traces-etiquette': 'sauce-worcestershire-alcool-vinaigre-etiquette',
  'anniversaire-adulte-sans-alcool-organisation': 'dry-january-anniversaire-en-janvier',
  'nouvel-an-sans-alcool-reveillon': 'reveillon-sans-alcool-chez-des-amis-quoi-apporter',
  'alcool-medicaments-notice-pharmacien': 'alcool-lithium-teralithe-precautions',
  'alcool-diarrhee-lendemain-soiree': 'alcool-loperamide-imodiumcaps-diarrhee',
};
for (const article of articles) {
  const related = decemberTwentyFifthRelated[article.slug];
  if (!related) continue;
  article.related = [related, ...(article.related || []).filter(slug => slug !== related).slice(0, 2)];
  article.modified = '2026-12-25';
}

const decemberTwentySixthRelated = {
  'veloute-chataignes-sans-porto-celeri': 'soupe-oignon-gratinee-sans-vin-blanc',
  'remplacer-vin-rouge-sauce-sans-alcool': 'oeufs-facon-meurette-sans-vin-rouge',
  'pain-epices-sans-rhum-miel-orange': 'kouglof-sans-rhum-raisins-orange',
  'sauce-worcestershire-alcool-vinaigre-etiquette': 'virgin-mary-jus-tomate-sans-alcool',
  'risotto-champignons-sans-vin-blanc': 'remplacer-vin-blanc-en-cuisine-sans-alcool',
  'dry-january-2027-a-deux': 'dry-january-groupe-whatsapp-soutien',
  'quelle-boisson-sans-alcool-galette-rois': 'dry-january-galette-des-rois-bureau',
  'alcool-tension-arterielle-hypertension': 'alcool-amlodipine-tension-vertiges',
  'alcool-fertilite-masculine-projet-enfant': 'alcool-fertilite-feminine-essais-grossesse',
  'alcool-rechauffe-froid-hiver': 'sauna-apres-alcool-lendemain-soiree',
};
for (const article of articles) {
  const related = decemberTwentySixthRelated[article.slug];
  if (!related) continue;
  article.related = [related, ...(article.related || []).filter(slug => slug !== related).slice(0, 2)];
  article.modified = '2026-12-26';
}

const decemberTwentySeventhRelated = {
  'remplacer-vin-blanc-en-cuisine-sans-alcool': 'blanquette-veau-sans-vin-blanc',
  'carbonnade-flamande-sans-biere': 'boeuf-bourguignon-sans-vin-rouge-bouillon',
  'baba-sans-rhum-sirop-orange': 'gateau-nantais-sans-rhum-amande-citron',
  'sauce-poivre-vert-sans-cognac': 'sauce-facon-madere-sans-alcool-bouillon',
  'ananas-roti-four-sans-rhum': 'pina-colada-sans-alcool-ananas-coco',
  'plateau-fromages-boissons-sans-alcool': 'epoisses-fromage-marc-de-bourgogne-alcool',
  'nouvel-an-sans-alcool-reveillon': 'brunch-jour-an-sans-alcool-boissons',
  'dry-january-2027-premier-week-end': 'dry-january-liste-courses-boissons-sans-alcool',
  'alcool-medicaments-notice-pharmacien': 'alcool-doxycycline-notice-antibiotique',
  'alcool-vgm-eleve-prise-de-sang': 'alcool-vitamine-b9-folates-carence',
};
for (const article of articles) {
  const related = decemberTwentySeventhRelated[article.slug];
  if (!related) continue;
  article.related = [related, ...(article.related || []).filter(slug => slug !== related).slice(0, 2)];
  article.modified = '2026-12-27';
}

const decemberTwentyEighthRelated = {
  'boudin-blanc-pommes-sans-calvados': 'filet-mignon-pommes-sans-cidre-bouillon',
  'pavlova-agrumes-clementine-sans-alcool': 'sabayon-orange-sans-alcool-bain-marie',
  'charlotte-poires-sans-alcool-verrines': 'trifle-fruits-rouges-sans-alcool-verrines',
  'brunch-jour-an-sans-alcool-boissons': 'mimosa-sans-alcool-orange-eau-petillante',
  'gateau-nantais-sans-rhum-amande-citron': 'arome-rhum-contient-alcool-etiquette',
  'sauce-soja-contient-alcool-etiquette': 'sauce-huitre-contient-alcool-etiquette',
  'sam-conducteur-designe-retour-reveillon': 'rentrer-reveillon-sans-voiture-taxi-transport',
  'dry-january-2027-calendrier': 'dry-january-verre-apres-minuit-nouvel-an',
  'alcool-triglycerides-bilan-lipidique': 'alcool-isotretinoine-curacne-foie-prise-de-sang',
  'alcool-et-aphtes-bouche-pique': 'alcool-saignement-gencives-gingivite-dentiste',
};
for (const article of articles) {
  const related = decemberTwentyEighthRelated[article.slug];
  if (!related) continue;
  article.related = [related, ...(article.related || []).filter(slug => slug !== related).slice(0, 2)];
  article.modified = '2026-12-28';
}

const decemberTwentyNinthRelated = {
  'gambas-ail-citron-sans-flamber': 'bisque-crevettes-carcasses-sans-cognac',
  'ananas-roti-four-sans-rhum': 'bananes-facon-flambees-sans-alcool-orange',
  'kouglof-sans-rhum-raisins-orange': 'pain-perdu-brioche-sans-rhum-cannelle',
  'galette-des-rois-sans-rhum-frangipane': 'pate-feuilletee-contient-alcool-etiquette',
  'vin-petillant-desalcoolise-etiquette': 'jus-raisin-petillant-sans-alcool-etiquette',
  'commander-mocktail-sans-alcool-bar': 'mocktail-virgin-difference-carte',
  'nouvel-an-sans-alcool-reveillon': 'jeux-reveillon-sans-alcool-entre-amis',
  'dry-january-groupe-whatsapp-soutien': 'aider-proche-dry-january-sans-faire-defi',
  'alcool-ibuprofene-risque-estomac-notice': 'alcool-kardegic-75-aspirine-faible-dose',
  'alcool-triglycerides-bilan-lipidique': 'alcool-cholesterol-hdl-bilan-lipidique',
};
for (const article of articles) {
  const related = decemberTwentyNinthRelated[article.slug];
  if (!related) continue;
  article.related = [related, ...(article.related || []).filter(slug => slug !== related).slice(0, 2)];
  article.modified = '2026-12-29';
}

function head(title,description,path,type='article',dates={}){
  const datePublished=dates.published||published,dateModified=dates.modified||datePublished;
  return `<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#faf9f5"><title>${escape(title)} | Sobrizen</title><meta name="description" content="${escape(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${origin+path}"><link rel="icon" type="image/png" href="/blog/logo-sobrizen.png"><link rel="stylesheet" href="/blog/blog.css"><meta property="og:locale" content="fr_FR"><meta property="og:type" content="${type}"><meta property="og:site_name" content="Sobrizen"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${origin+path}"><meta property="og:image" content="${origin}/blog/logo-sobrizen.png"><meta property="og:image:alt" content="Logo Sobrizen"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}">${type==='article'?`<meta property="article:published_time" content="${datePublished}"><meta property="article:modified_time" content="${dateModified}">`:''}</head>`;
}
const header=`<a class="skip" href="#contenu">Aller au contenu</a><header class="site-header"><div class="wrap header-inner"><a class="brand" href="/blog" aria-label="SobriZen — Conseils et outils"><img src="/blog/logo-sobrizen.png" width="150" height="150" alt="SobriZen"></a><nav class="site-nav" aria-label="Navigation de l’espace public"><a href="/blog#articles">Les articles</a><a href="/blog#outils">Les outils</a><a class="button" href="/">Ouvrir Sobrizen <span aria-hidden="true">↗</span></a></nav></div></header>`;
const footer=`<footer class="site-footer"><div class="wrap footer-inner"><p>SobriZen · Des repères, à ton rythme.<br>Information générale et outils d’observation, sans diagnostic.</p><nav class="footer-links" aria-label="Liens utiles"><a href="/blog#redaction">Notre rédaction</a><a href="/legal#mentions">Mentions légales</a><a href="/legal#confidentialite">Confidentialité</a><a href="/">L’application</a></nav></div></footer>`;
function breadcrumb(article){return `<nav class="breadcrumbs" aria-label="Fil d’Ariane" itemscope itemtype="https://schema.org/BreadcrumbList"><span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem"><a itemprop="item" href="/"><span itemprop="name">Sobrizen</span></a><meta itemprop="position" content="1"></span><span aria-hidden="true">/</span><span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem"><a itemprop="item" href="/blog"><span itemprop="name">Conseils & outils</span></a><meta itemprop="position" content="2"></span><span aria-hidden="true">/</span><span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem"><a itemprop="item" href="${url(article.slug)}" aria-current="page"><span itemprop="name">${escape(article.category)}</span></a><meta itemprop="position" content="3"></span></nav>`;}
function renderArticle(article,index){
  const dates={published:article.published||published,modified:article.modified||article.published||published};
  const consulted=article.sourcesConsulted||published;
  const related=(article.related||[]).map(slug=>articles.find(a=>a.slug===slug)).filter(Boolean);
  for(const candidate of articles.filter(a=>a.slug!==article.slug)){
    if(related.length===3)break;
    if(!related.includes(candidate))related.push(candidate);
  }
  const toc=article.sections.map(([id,title])=>`<li><a href="#${id}">${escape(title)}</a></li>`).join('');
  const sourceHtml=article.sources.map(key=>{const [label,href]=sources[key];return `<li><a href="${href}">${label}</a></li>`;}).join('');
  return `<!doctype html><html lang="fr">${head(article.title,article.description,url(article.slug),'article',dates)}<body>${header}<main class="wrap" id="contenu">${breadcrumb(article)}<article itemscope itemtype="https://schema.org/BlogPosting" data-blog-article><link itemprop="mainEntityOfPage" href="${origin+url(article.slug)}"><meta itemprop="articleSection" content="${escape(article.category)}"><header class="article-header"><span class="eyebrow">${escape(article.category)} · ${article.minutes} min de lecture</span><h1 itemprop="headline">${escape(article.title)}</h1><p class="lede" itemprop="description">${article.intro}</p><div class="byline"><span itemprop="author" itemscope itemtype="https://schema.org/Organization"><a itemprop="url" href="${origin}/blog#redaction"><span itemprop="name">Rédaction Sobrizen</span></a></span><span aria-hidden="true">·</span><span>Publié le <time itemprop="datePublished" datetime="${dates.published}">${dateLabel(dates.published)}</time>${dates.modified!==dates.published?` · Mis à jour le ${dateLabel(dates.modified)}`:''}<meta itemprop="dateModified" content="${dates.modified}"></span></div><span itemprop="publisher" itemscope itemtype="https://schema.org/Organization"><meta itemprop="name" content="Sobrizen"><link itemprop="url" href="${origin}/"></span></header><div class="reading-layout"><div class="article-body" itemprop="articleBody">${safety}${article.tool||''}${article.sections.map(([id,title,body])=>`<section id="${id}"><h2>${escape(title)}</h2>${body}</section>`).join('')}<section class="faq" id="questions"><h2>Questions fréquentes</h2>${article.faq.map(([q,a])=>`<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('')}</section><section class="sources" id="sources"><h2>Sources et méthode</h2><p>Sources consultées le ${dateLabel(consulted)}. Les exemples de budgets et de situations sont illustratifs. Ce contenu d’information ne constitue pas une consultation ni une validation médicale individuelle.</p><ol>${sourceHtml}</ol></section><section class="next-step"><span class="eyebrow" style="color:#c7e1d6">Un espace pour la suite</span><h2>Garde une trace de ton parcours.</h2><p>Jours renseignés, budget et journal : retrouve tes observations dans ton espace personnel, à ton rythme et sans jugement. Le compte gratuit permet de commencer ; des fonctions avancées sont proposées avec Premium.</p><a class="button" href="/">Découvrir Sobrizen <span aria-hidden="true">↗</span></a></section><section class="related" aria-label="Articles à poursuivre"><h2>Pour continuer</h2><div class="related-links">${related.map(a=>link(a.slug,escape(a.title)+' →')).join('')}</div></section></div><aside class="toc" aria-label="Sommaire de l’article"><strong>Dans cet article</strong><ol>${article.tool?'<li><a href="#'+(article.slug==='ne-plus-boire-alcool-le-soir'?'mon-plan':'outil')+'">Utiliser l’outil gratuit</a></li>':''}${toc}<li><a href="#questions">Questions fréquentes</a></li><li><a href="#sources">Sources</a></li></ol><p class="aside-note">Pas besoin d’un parcours parfait pour commencer à observer.</p><a href="/blog">← Tous les repères</a></aside></div></article></main>${footer}${article.tool?'<script type="module" src="/blog/tools.mjs"></script>':''}</body></html>\n`;
}
const sortedArticles = [...articles].sort((a,b) => (b.published || published).localeCompare(a.published || published));
const archivePaths = blogArchivePaths(sortedArticles.length);

function renderArchive(path, index) {
  const page = index + 1;
  const title = `Archives des articles Sobrizen – page ${page}`;
  const description = `Page ${page} des archives Sobrizen. Retrouve les guides publiés sur l’alcool, les fêtes sans alcool, le suivi des habitudes et l’accompagnement.`;
  const offset = BLOG_RECENT_COUNT + index * BLOG_ARCHIVE_PAGE_SIZE;
  const entries = sortedArticles.slice(offset, offset + BLOG_ARCHIVE_PAGE_SIZE);
  const nav = `<nav class="button-row" aria-label="Pagination des archives"><a class="button secondary" href="/blog#articles">Articles récents</a>${index ? `<a class="button secondary" href="${archivePaths[index-1]}">Page précédente</a>` : ''}${archivePaths[index+1] ? `<a class="button" href="${archivePaths[index+1]}">Page suivante</a>` : ''}</nav>`;
  const list = entries.map(article => `<li><a data-archive-article href="${url(article.slug)}">${escape(article.title)}</a></li>`).join('');
  return `<!doctype html><html lang="fr">${head(title,description,path,'website')}<body>${header}<main class="wrap" id="contenu"><section class="article-section"><header class="article-header"><h1>Archives des articles</h1><p class="lede">Page ${page} sur ${archivePaths.length}</p></header>${nav}<ol class="practical-list" start="${offset + 1}">${list}</ol>${nav}</section></main>${footer}</body></html>\n`;
}

function renderIndex(){
  const indexArticles = sortedArticles.slice(0, BLOG_RECENT_COUNT);
  const archiveLink = archivePaths.length ? `<p><a class="button secondary" href="${archivePaths[0]}">Voir les archives des articles</a></p>` : '';
  const toolCards=[['calendrier-sans-alcool-a-imprimer','▦','Le calendrier','Un mois, tes observations. À remplir puis à imprimer.'],['calcul-economies-arret-alcool','€','Les économies','Un budget concret, calculé à partir de tes habitudes.'],['compteur-jours-sans-alcool','↗','Le compteur','Une date de départ et un repère pour ta progression.'],['calcul-verres-standard-alcool','≃','Les quantités','Volume et degré : comprendre les verres standard.'],['journal-consommation-alcool-pdf','▤','Le journal PDF','Une semaine à remplir, avec un exemple pour commencer.']];
  return `<!doctype html><html lang="fr">${head('Alcool : conseils, calendrier et outils gratuits','Des repères pour réduire ou arrêter l’alcool : calendrier à imprimer, compteur de jours, calculateur d’économies et articles sourcés. Sans inscription pour les outils.','/blog','website')}<body>${header}<main class="wrap" id="contenu"><section class="hero"><div><span class="eyebrow">Le carnet SobriZen · Conseils & outils</span><h1>Des repères.<br>À ton rythme.</h1><p class="lede">Comprendre tes habitudes, préparer une soirée différente, voir le chemin parcouru. Des articles sourcés et des outils simples pour faire un pas à la fois.</p><div class="button-row"><a class="button" href="#outils">Trouver mon outil <span aria-hidden="true">↓</span></a><a class="button secondary" href="#articles">Lire les articles</a></div><p class="hero-note">Outils gratuits, sans compte. Une démarche sans jugement.</p></div><aside class="field-guide" aria-label="Trois façons de commencer"><div class="guide-top"><span>Un pas à la fois</span><span class="guide-sun" aria-hidden="true">✳</span></div><div class="guide-row"><span>01</span><a href="${url(articles[0].slug)}">Observer<small>Noter ce qui se passe, simplement.</small></a></div><div class="guide-row"><span>02</span><a href="${url(articles[4].slug)}">Comprendre<small>Lire les changements avec du recul.</small></a></div><div class="guide-row"><span>03</span><a href="${url(articles[5].slug)}">Préparer<small>Choisir le prochain petit pas.</small></a></div></aside></section><section class="tools-section" id="outils"><div class="section-head"><div><span class="eyebrow">À utiliser maintenant</span><h2>Des outils, un peu de clarté.</h2></div><p>Choisis ce qui t’aide aujourd’hui. Les saisies restent dans la page de l’outil, sans sauvegarde automatique.</p></div><div class="tool-cards">${toolCards.map(([slug,icon,title,description])=>`<a class="tool-card" href="${url(slug)}${slug==='journal-consommation-alcool-pdf'?'#modele':'#outil'}"><span class="tool-icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${description}</p><span class="text-link">Utiliser l’outil gratuit →</span></a>`).join('')}</div></section><section class="article-section" id="articles"><div class="section-head"><div><span class="eyebrow">Comprendre, sans pression</span><h2>Les repères du carnet.</h2></div><p>Du rituel du soir aux étapes sans alcool : des réponses concrètes, avec leurs sources et leurs limites.</p></div><div class="article-list">${indexArticles.map((a,i)=>`<a class="article-row" href="${url(a.slug)}"><span class="article-number">${String(i+1).padStart(2,'0')}</span><div><h3>${escape(a.title)}</h3><p>${escape(a.description)}</p></div><span class="article-tag">${escape(a.category)} ↗</span></a>`).join('')}</div>${archiveLink}</section><section class="editorial" id="redaction"><span class="eyebrow">La rédaction Sobrizen</span><h2>Des informations à remettre dans leur contexte.</h2><p>Ce carnet est publié par Sobrizen. Les articles sont préparés avec une aide à la rédaction par IA et s’appuient sur les sources indiquées dans chaque page. Ils ne sont pas présentés comme relus ou validés par un médecin. Ils n’établissent aucun diagnostic et ne remplacent pas un accompagnement adapté.</p><p>Les outils publics fonctionnent sans compte et ne transmettent pas leurs champs à l’application. Pour conserver un historique, tu peux imprimer tes observations ou choisir un espace personnel dans Sobrizen.</p>${safety}<p>Une remarque sur un article ? <a href="mailto:contact@sobrizen.com">contact@sobrizen.com</a> · <a href="https://www.alcool-info-service.fr/">Alcool Info Service : informations et accompagnement</a>.</p></section></main>${footer}</body></html>\n`;
}

mkdirSync(resolve(root,'blog'),{recursive:true});
writeFileSync(resolve(root,'blog.html'),renderIndex());
for(const [i,article] of articles.entries())writeFileSync(resolve(root,`blog/${article.slug}.html`),renderArticle(article,i));
for(const [index,path] of archivePaths.entries())writeFileSync(resolve(root,`${path.slice(1)}.html`),renderArchive(path,index));
const articlePaths = articles.map(a => ({path: url(a.slug), modified: a.modified || a.published || published}));
const indexModified = articlePaths.map(a => a.modified).sort().at(-1);
const paths = [{path: '/blog', modified: indexModified}, ...archivePaths.map(path => ({path, modified: indexModified})), ...articlePaths];
const sitemapPath=resolve(root,'sitemap.xml');
let sitemap=readFileSync(sitemapPath,'utf8').replace(/\s*<url><loc>https:\/\/www\.sobrizen\.com\/blog(?:<|\/)[\s\S]*?<\/url>/gu,'');
sitemap=sitemap.replace('</urlset>',paths.map(({path,modified})=>`  <url><loc>${origin+path}</loc><lastmod>${modified}</lastmod></url>`).join('\n')+'\n</urlset>');
writeFileSync(sitemapPath,sitemap);
console.log(`Generated blog index, ${articles.length} articles, ${archivePaths.length} archive pages and sitemap entries.`);
