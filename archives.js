/* ==========================================================
   BIBLIOTHÈQUE OBLIREKA : FONDS ET DOCUMENTS PUBLICS

   Les documents scellés ne sont pas ici : ils sont écrits en clair
   dans ../sources/archives_scellees_source.js (hors du dépôt), puis
   chiffrés dans archives_scellees.js avec  node outils/chiffrer.js oblireka

   texte -> entre accents graves, affiché tel quel (police machine).
            [[noir:N]] = passage caviardé de N caractères.
   etat  -> complet | caviarde | fragment | douteux
   ========================================================== */
const OBL_FONDS = [
{ code: 'BER', nom: 'Berlin, 1974-1978', periode: '1974-1978',
  description: "Papiers du Jardin botanique de Berlin-Dahlem et de particuliers de Kreuzberg, années de l'occupation pigeonne." }
];

const OBL_DOCS = [

{ cote: 'OBL-1974-BER-0001', fonds: 'BER', date: '05/04/1974', type: 'Lettre', titre: 'Nomination de M. Wierfitz',
  provenance: 'Jardin botanique de Berlin-Dahlem, traduit de l\'allemand', etat: 'complet',
  texte: `Jardin botanique et Musée botanique de Berlin-Dahlem
Direction

Berlin, le 5 avril 1974

Monsieur Marvin Wierfitz
aux bons soins de l'ambassade de la République fédérale d'Allemagne
Phnom Penh, Cambodge

Monsieur,

Nous avons le plaisir de vous confirmer votre nomination au poste de
botaniste, section des plantes tropicales. Votre prise de poste est
fixée à votre retour d'expédition.

Un logement de fonction vous est attribué au 4, Königin-Luise-Straße.
Les clés des serres B et C vous seront remises par le gardien-chef.

Nous vous rappelons que toute introduction de spécimen étranger doit
être déclarée au service de quarantaine.

Veuillez agréer, Monsieur, l'expression de nos salutations distinguées.

Dr. H. Albrecht, directeur` },

{ cote: 'OBL-1975-BER-0002', fonds: 'BER', date: '21/05/1975', type: 'Bon de douane', titre: 'Déclaration de graines, Tegel',
  provenance: 'Aéroport de Berlin-Tegel, service phytosanitaire, traduit de l\'allemand', etat: 'complet',
  texte: `SERVICE PHYTOSANITAIRE - AÉROPORT BERLIN-TEGEL
Déclaration d'importation de matériel végétal

N° 75-1184
Déclarant : WIERFITZ, Marvin
Employeur : Jardin botanique de Berlin-Dahlem
Provenance : Cambodge (via Bangkok)
Contenu : graines, 1 sachet, environ 40 g
Espèce déclarée : « inconnue - nom local Puignitoa »
Décision : admis en quarantaine, serre C, 90 jours

Observation de l'agent : le déclarant insiste pour que les graines ne
soient pas brûlées. Raison donnée : « elles servent justement à ça ».` },

{ cote: 'OBL-1976-BER-0003', fonds: 'BER', date: '30/04/1976', type: 'Avis municipal', titre: 'Avis à la population de Kreuzberg',
  provenance: 'Mairie d\'arrondissement de Kreuzberg, traduit de l\'allemand', etat: 'complet',
  texte: `MAIRIE D'ARRONDISSEMENT DE KREUZBERG
AVIS À LA POPULATION

Jusqu'à nouvel ordre :

1. Il est interdit de nourrir les pigeons, quelle que soit leur taille.
2. Les fenêtres doivent rester fermées entre 20 h et 6 h.
3. Toute personne qui constate qu'un proche présente des plumes,
   une raideur du cou ou un refus de parler est priée de le signaler
   au poste de police le plus proche. Ne pas tenter de le retenir.

Les distributions de pain sont suspendues.

Le maire d'arrondissement` },

{ cote: 'OBL-1976-BER-0004', fonds: 'BER', date: '02/12/1976', type: 'Lettre circulaire', titre: 'Appel aux collègues d\'Europe',
  provenance: 'Dépôt anonyme, traduit de l\'allemand', etat: 'caviarde',
  texte: `Berlin, le 2 décembre 1976

Chers collègues,

Je vous écris sans passer par le Jardin, qui ne sait rien de cette
lettre. La fumée d'une plante que je cultive en serre C fait fuir les
oiseaux du Docteur Pizion, et les tient à distance tant qu'elle brûle.
J'en ai assez pour un balcon. Il en faudrait pour une ville.

J'ai besoin de bras, de serres, et d'une personne qui n'ait pas peur
de monter très haut.

Destinataires :
- Prof. [[noir:8]], Utrecht
- Dr. [[noir:11]], Debrecen
- M. [[noir:7]], Lisbonne
- Mme [[noir:8]], Uppsala

Répondez par la voie habituelle. Ne citez pas mon nom.

M. W.` },

{ cote: 'OBL-1977-BER-0005', fonds: 'BER', date: '02/1977', type: 'Registre', titre: 'Registre du personnel temporaire, février 1977',
  provenance: 'Jardin botanique de Berlin-Dahlem, traduit de l\'allemand', etat: 'fragment',
  texte: `REGISTRE DES ENTRÉES - PERSONNEL TEMPORAIRE - FÉVRIER 1977

[page déchirée, début manquant]

11/02  KOWALSKI, Jan       manœuvre      serre A   présenté par : direction
13/02  BRANDT, Ute         arrosage      serre B   présenté par : direction
14/02  [[noir:14]]     saisonnière   serre C   présenté par : M. Wierfitz
       Pas de papiers. Nationalité : non déclarée.
       Note du gardien : ne parle pas allemand. Porte des gants
       même à l'intérieur. A soulevé seule le chariot de terreau.
16/02  HOFFMANN, Klaus     manœuvre      serre A   présenté par : direction

[page déchirée, suite manquante]` },

{ cote: 'OBL-1977-BER-0006', fonds: 'BER', date: '27/03/1977', type: 'Bon de commande', titre: 'Commande de pots, Jardinerie Lange',
  provenance: 'Dépôt anonyme, traduit de l\'allemand', etat: 'complet',
  texte: `JARDINERIE GEBRÜDER LANGE - Oranienstraße 112 - Berlin 36

BON DE COMMANDE N° 3307
Client : Comité des habitants de Kreuzberg
Livraison : Jardin botanique de Berlin-Dahlem, serre C

400  pots en terre cuite, 14 cm
 40  sacs de terreau
  1  brûloir en fonte (pour démonstration)

Règlement : à la livraison.
Mention manuscrite : « Les pots reviendront pleins. Merci M. W. »` },

{ cote: 'OBL-1977-BER-0007', fonds: 'BER', date: '03/05/1977', type: 'Lettre', titre: 'Lettre à Ferenc',
  provenance: 'Dépôt anonyme, traduit de l\'allemand', etat: 'caviarde', tampon: 'COPIE',
  texte: `Berlin, le 3 mai 1977, au soir.

Cher Ferenc,

Le dirigeable est tombé ce matin, dans la Spree, à hauteur de
l'Oberbaumbrücke. Je l'ai vu de la serre, d'abord la fumée, ensuite
le silence des moteurs.

C'est [[noir:13]] qui est montée à bord. Par le câble, à la main,
au milieu des oiseaux. Je lui ai dit que c'était impossible. Elle m'a
répondu qu'elle avait connu pire, et je crois qu'elle disait vrai.

Elle est partie avant midi. Elle ne veut ni médaille ni nom dans les
journaux. Ils me les donneront à moi, je suppose, et je les prendrai
pour qu'on ne la cherche pas.

Brûle cette lettre.

M.` },

{ cote: 'OBL-1977-BER-0010', fonds: 'BER', date: '12/05/1977', type: 'Carte postale', titre: 'Carte postale de Potsdam',
  provenance: 'Dépôt anonyme, 2036', etat: 'douteux',
  texte: `[Recto : vue du château de Sanssouci]

[Verso]
Cachet : POTSDAM - 14467 - 12.05.77

Ils disent qu'il est mort dans la Spree.
Il est vivant. Je l'ai vu hier au parc de Sanssouci, assis sur un
banc, avec un chapeau. Les pigeons se posaient tous autour de lui et
aucun ne mangeait.

Personne ne me croit. Garde cette carte.

H.` },

{ cote: 'OBL-1978-BER-0009', fonds: 'BER', date: '06/01/1978', type: 'Discours', titre: 'Remise de la Croix du Mérite à M. Wierfitz',
  provenance: 'Archives du Sénat de Berlin, transcription, traduit de l\'allemand', etat: 'complet',
  texte: `Remise de la Croix du Mérite à M. Marvin Wierfitz
Hôtel de ville de Schöneberg, 6 janvier 1978
Réponse de M. Wierfitz (transcription)

« Je ne suis pas un héros. Je suis un jardinier qui a rapporté un
sachet de graines d'un pays qui brûlait.

Cette croix appartient aux Berlinois qui ont mis des pots sur leurs
balcons, aux enfants qui ont porté le terreau, aux gens de Kreuzberg
qui ont ouvert leurs fenêtres le soir quand on leur disait de les
fermer.

Et à une amie, qui préfère que l'on taise son nom. Je respecterai ce
souhait aussi longtemps que je vivrai. »

(Applaudissements.)` }

];
