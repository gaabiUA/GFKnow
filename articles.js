/* ==========================================================
   ARTICLES DE RUBYCHOP : c'est le seul fichier à modifier.

   cache: false  -> article PUBLIC
   cache: true   -> article CACHÉ (n'apparaît QUE si la recherche
                    contient un des motsCles ; accents/majuscules ignorés)
   texte         -> entre accents graves. Ligne vide = nouveau paragraphe.
                    Dès qu'il y a une balise < >, c'est du HTML (<p> à la main).
   ========================================================== */
const ARTICLES = [

/* ---------- PUBLICS ---------- */

{
  titre: "Qui se souvient du Drame du Point-Virgule ? (bientôt vingt ans)",
  auteur: "Kévlar_42",
  date: "09/10/2043",
  cache: false,
  texte: `<p>Kévlar_42 : Ça fera bientôt vingt ans. Quatre jours de débat sur un seul point-virgule, dans les notes de conception d'un jeu de rôle. Quatre jours, des dizaines de messages, des gens qui ont cessé de se parler. Quelqu'un a gardé des captures ?</p>

<p>Pixel_Mamie : J'ai tout sur un vieux disque dur. À l'époque j'avais pris la défense du point-virgule, mais en relisant avec le recul : il était mal placé, je le dis sans animosité.</p>

<p>Kévlar_42 : Tu prends parti, donc tu es dangereuse.</p>

<p>Pixel_Mamie : Il paraît que celui qui a perdu cette dispute a codé un jeu de cubes en un week-end, juste par rage. Comme quoi.</p>

<p>Bastie : Il n'a pas perdu. Il est parti, ce n'est pas pareil. Et pour ce que ça vaut : le point-virgule avait raison. Il a toujours eu raison.</p>

<p>Bastie : Moi je ne débats plus. Je règle tout devant un <strong>écran vide</strong>, c'est plus reposant : personne n'y met de ponctuation de travers.</p>

<p>Pixel_Mamie : Bastie, tu parles comme quelqu'un qui y était. Tu y étais ?</p>

<p>Bastie : Ceux qui me connaissent savent où me trouver : devant l'<strong>écran vide</strong>.</p>

<p>Pixel_Mamie : Tu ne réponds pas à ma question là...</p>

<p>Alevar : Je passerai. Garde-moi une chaise.</p>

<p>Kévlar_42 : Oh, vous vous connaissez, vous deux ?</p>

<p>Alevar : Un peu. On a travaillé dans la même industrie, disons. Et on a le même goût pour les fins ouvertes.</p>`
},

{
  titre: "Giovanni's Pizza : 24,3 secondes pour une Regina, vrai ou marketing ?",
  auteur: "Miamiam_Léo",
  date: "14/11/2043",
  cache: false,
  texte: `<p>Miamiam_Léo : J'ai chronométré à la pizzeria du centre-ville : 27 secondes entre la commande et le carton. Donc le chiffre officiel, c'est du marketing ?</p>

<p>Alevar : Je travaille dans une de ces enseignes. Le 24,3 se mesure à l'intérieur de la cuisine, entre le lancer de pâte et la sortie du four. Pas jusqu'au carton, évidemment.</p>

<p>Miamiam_Léo : Et le Dark Giovanno, il fait quoi exactement ?</p>

<p>Alevar : Il valide la pizza d'un regard. Une seconde, pas une de plus. C'est le poste le plus dur : toute la chaîne attend un seul regard.</p>

<p>Miamiam_Léo : Une seconde pour décider du sort d'une pizza. Ça donne le vertige.</p>

<p>Alevar : Tu n'as pas idée. Parfois une seule seconde mal placée change tout le reste.</p>`
},

{
  titre: "J'ai un projet de nouveau restaurant",
  auteur: "Alevar",
  date: "05/09/2043",
  cache: false,
  texte: `<p>Alevar : J'ai déjà parlé de restauration sur ce forum, et je reviens une nouvelle fois car j'ai mon propre projet, mais il ne finira pas avant au moins 2 ans environ.</p>

<p>Alevar : Je tenais à le dire ici, car à l'époque certains m'avait aidé à me trouver un nouvel emploi</p>

<p>Nesba : Tu vas faire quoi comme nourritures ?</p>

<p>Alevar : Je ne peux pas encore tout dire 😆</p>

<p>Alevar : Mais probablement certains plat avec du <strong>bouc</strong></p>

<p>Nesba : Vraiment du <strong>bouc</strong> ???</p>

<p>Alevar : Oui oui du <strong>bouc</strong></p>

<p>MisterMelon : Magnifique choix ! Je recommande toutefois d'y ajouter du melon. Beaucoup de melon.</p>

<p>Alevar : Merci Mister Melon, peut-être.</p>`
},

{
  titre: "Lumières au BloupBloup après minuit : normal ?",
  auteur: "Veilleur_de_Nuit",
  date: "03/03/2044",
  cache: false,
  texte: `<p>Veilleur_de_Nuit : Je suis gardien de nuit dans un grand aquarium de l'Ohio, je ne dirai pas lequel. Je ne me plains pas, c'est calme, les requins ne font pas de bruit. Mais depuis un moment, certains lundis soir, quatre ou cinq personnes restent après la fermeture, dans le grand tunnel. Le directeur est l'un d'eux. Café, voix basses, aucun téléphone sur la table. C'est normal, ça ?</p>

<p>Dauphin_Fan : Une réunion d'associés ? Un club de lecture ? Laisse-les tranquilles, tu es payé pour surveiller les poissons.</p>

<p>Veilleur_de_Nuit : Je surveille tout, c'est le principe d'un gardien. Ils se disent au revoir en parlant de marée basse. Je pensais que c'était du vocabulaire d'aquarium, mais je n'ai jamais entendu un biologiste marin le dire comme ça.</p>

<p>Dauphin_Fan : « Marée basse », c'est un mot de pêcheur à pied. Mon grand-père le disait quand il fallait aller chercher les coques. Ça veut juste dire « c'est le moment ».</p>

<p>Veilleur_de_Nuit : Peut-être. En tout cas ils n'ont pas l'air d'aller chercher des coques.</p>`
},

/* ---------- CACHÉS ---------- */

{
  titre: "Compilation terminée",
  auteur: "Bastie",
  date: "12/11/2043",
  cache: true,
  motsCles: ["écran vide"],
  texte: `<p>Bastie : Senior, tu as mis du temps. La chaise est gardée.</p>

<p>Ici personne ne passe par hasard. Si tu lis ceci, c'est que tu n'as pas perdu l'habitude de chercher là où il n'y a rien à voir.</p>

<p>J'ai fini de compiler. J'ai relu les virements trois fois, dans tous les sens, et chaque fois ça donne le même chemin. Le Bouc a acheté le silence de ceux qui t'ont condamné, tu le sais ; moi je sais combien, et d'où venait l'argent. Je ne mettrai ni noms ni montants ici. Je ne fais confiance à aucun forum, y compris celui-ci, y compris quand je le tiens.</p>

<p>Nesba t'attend côté bassin. Il ouvrira un fil pour nous, que seuls ceux qui connaissent le mot trouveront : <strong>marée basse</strong>.</p>`
},

{
  titre: "Marée basse",
  auteur: "Nesba",
  date: "15/01/2044",
  cache: true,
  motsCles: ["marée basse"],
  texte: `<p>Nesba : Pour ceux qui connaissent le mot : bienvenue. On se retrouve le lundi, après la fermeture, sous le tunnel des requins. Café, rien d'autre. On n'écrit ici que ce que le bassin peut entendre.</p>

<p>Jabou : Je viens. Je n'ai pas arrêté de chercher depuis le 18 mai. Il y a des choses qu'un appareil retrouvé ne dit pas, et que je ne dirai que de vive voix.</p>

<p>Alevar : Je viens de Genève dès que mon patron me lâche. Bastie a fini de compiler : ce qu'il a trouvé nous donne le fond de l'histoire.</p>

<p>Nesba : Le <strong>bouc</strong> ne se doute de rien. Gardons-lui cette ignorance le plus longtemps possible.</p>

<p>Alevar : Je m'en occupe. Quand ce sera prêt, j'aurais terminé mon projet de restaurant.</p>`
},

{
  titre: "Comment préparer du Bouc",
  auteur: "Alevar",
  date: "24/07/2045",
  cache: true,
  motsCles: ["bouc"],
  texte: `<p>Alevar : Le dossier est prêt, je l'héberge sur une ip privée, ici : <a href="norwedi.html">NorWédi</a>. Lisez, puis évitez de parler du plan sur RubyChop. Mais continuez à y passer comme d'habitude, un utilisateur qui se tait, ça se remarque.</p>

<p>Jabou : Comme prévu tout s'ouvre pendant la <strong>cérémonie</strong>, dont on avait déjà parlé ?</p>

<p>Alevar : Oui c'est ça...</p>`
},

{
  titre: "Les Glidewheels ont vraiment hyper-explosé ?",
  auteur: "MetaCar227",
  date: "30/07/2045",
  cache: false,
  texte: `<p>MetaCar227 : Tout le monde parle de la liquidation de ce matin et de l'accusation contre <a href="alysterecelestedelariviere.html">Célèste-de-la-Rivière</a>, mais personne ne regarde les horaires. Plusieurs incidents se sont produits à des écarts et des cadences trop réguliers pour un simple défaut de fabrication en série.</p>

<p>Adid_Asoriginal : C'est peut-être juste l'effet boule de neige quand la presse s'emballe. Une fois qu'un modèle a mauvaise réputation, chaque panne devient une « explosion ».</p>

<p>Minico_N-Fort : Sauf que là, ça ressemble plus à un seuil de sécurité poussé au-delà de sa limite qu'à une pièce cassée au hasard. Comme si un paramètre avait été chatouillé exprès.</p>

<p>MetaCar227 : Et bizarrement, on entend parler de matériel sensible qui circule en sous-main bien au-delà du dossier <a href="glidewheels.html">GlideWheels</a>.</p>

<p>Alevar : Un sabotage grossier fait du bruit tout de suite. Un réglage poussé près d'un seuil précis attend que la pression monte au bon endroit.</p>

<p>MetaCar227 : J'ai pas vraiment compris ta phrase... Tu soutiens la manipulation de l'information ?</p>`
},

{
  titre: "Personne a vraiment payé pour le crash de Marbigel ???",
  auteur: "FastWassim32",
  date: "19/06/2044",
  cache: false,
  texte: `<p>FastWassim32 : J'ai ressorti de vieux notes sur l'accident du 2 juin 2038 avec <a href="jesephortonmarbigel.html">Jeseph Orton-Marbigel</a>. À l'époque, on a surtout retenu la chute d'<a href="aleixverdogas.html">Aleix Verdogas</a>, mais je pense que ça a surtout permis à <a href="daviduntilegond.html">Untilegond</a> de prendre plus de place, encore un complot organiser qui touche <a href="gabinchaudilier.html">Chaudilier</a>...</p>

<p>Frank-Y-Vinc : Toujours les mêmes théories du complot sept ans après. S'il y avait eu un vrai paiement ou une preuve solide, le <a href="conseildelaverite.html">Conseil de la Vérité</a> l'aurait déjà sorti.</p>

<p>ZoubZoubZoub : Le <a href="conseildelaverite.html">CV</a> ne sort que ce qu'on lui met sous les yeux, mon grand. Un dossier bien rangé dans un coffre, ça dort tranquille tant que personne ne tire le bon fil.</p>

<p>Bastie : Les mémoires humaines s'effacent ou se négocient. Les logs derrière de l'azote liquide tiennent beaucoup plus longtemps.</p>

<p>ZoubZoubZoub : Où veux-tu en venir ?</p>

<p>ZoubZoubZoub : Bastie ?</p>

<p>FastWassim32 : La seule fois ou j'ai entendu parler d'azote liquide, c'était dans une formation perso, c'était présenté par un riche random</p>

<p>Frank-Y-Vinc : Qui a demandé ???</p>`
},

{
  titre: "Des nouvelles de AXL ou de TIM ???",
  auteur: "SebiSeb",
  date: "27/07/2045",
  cache: false,
  texte: `<p>SebiSeb : Quelqu'un d'autre a remarqué que deux pseudos qui traînaient souvent sur les fils techniques, AXL et TIM, ont coupé net leurs messages en novembre dernier, exactement au même moment ?</p>

<p>Kiks-Lover38 : Oui ! D'habitude ils répondaient à quelques minutes d'intervalle, presque comme s'ils se relayaient. Là, plus rien depuis des mois.</p>

<p>Pizio-PizzaGuy : Peut-être qu'ils sont partis en vacances ensemble à Genève commander des pizzas qui n'arrivent jamais.</p>

<p>Dyh : Moins drôle : des mois de silence, et c'est maintenant qu'on s'en inquiète, pile au moment où ça bouge autour de <a href="glidewheels.html">GlideWheels</a>.</p>

<p>SebiSeb : C'est vrai que AXL avait une certaines facination autour des voitures volantes.</p>

<p>TIM : Désolé, j'ai moins de temps a offrir à Rubychop ces derniers temps, problèmes perso... Pardon de vous avoir inquité, et AXL va bien.</p>

<p>Kiks-Lover38 : Merci de nous avoir rassuré, je pense que tu joues juste à GTA IX comme tout le monde 😄</p>`
},

{
  titre: "Après la cérémonie",
  auteur: "Jabou",
  date: "23/07/2045",
  cache: true,
  motsCles: ["cérémonie"],
  texte: `<p>Jabou : Ce que j'ai ramené de l'Ohio et ce que j'ai lu dans la <strong>lettre de Jaune</strong> recoupent exactement les relevés de Bastie. Le <strong>bouc</strong> a tiré sur trop de ficelles à la fois.</p>

<p>Nesba : Alors on s'en tient au calendrier de fin juillet. Tout se jouera après la cérémonie. Ni plus tôt, ni plus tard.</p>

<p>Alevar : Les rôles sont distribués, nos deux invités sont en place.</p>

<p>Bastie : Les preuves sont prêtes. Chacun à sa place autour de la table : on ne revient plus en arrière.</p>

<p>Nesba : Et pour la suite, tu es sûr de ton homme ?</p>

<p>Alevar : Pas tant que ça. Il profite surtout des occasions. Son temps arrivera bien aussi, un jour.</p>`
},

{
  titre: "Un ancien de l'automobile cherche une activité calme",
  auteur: "Alevar",
  date: "12/03/2039",
  cache: false,
  texte: `<p>Alevar : Bonjour à tous. Je me présente sans vraiment me présenter : j'ai passé plusieurs années dans l'automobile. Il a suffi d'une matinée pour qu'on m'explique que tout ce que j'avais fait n'avait plus d'importance, et qu'on me ferme les portes de toute l'industrie de là-bas. Je cherche une activité calme, loin des moteurs, loin des écrans, loin de ceux qui savent qui je suis. Des idées ?</p>
 
<p>Bastie : Le calme est un endroit. Je connais l'adresse : un <strong>écran vide</strong>. Personne n'y juge, personne n'y compte tes heures.</p>
 
<p>Alevar : L'écran vide ? Je veux plus faire d'informatique.</p>
 
<p>Bastie : Je n'ai pas dit que c'était de l'informatique. Il y a toujours une chaise devant un écran vide, pour ceux qui n'ont plus d'endroit où s'asseoir.</p>
 
<p>Alevar : Merci pour le conseil. En attendant, j'ai toujours pas trouvé de quoi m'occuper les mains, apparement les restaurant embauchent facilement vers Genève.</p>
 
<p>CielHumanoide : Alors là, permettez-moi de rebondir, parce que Délicieux et Croustillant, viens de s'implenter à Genève ! Il faut que vous sachiez que la panure est composée de onze épices secrètes dont personne ne connaît la liste, même pas moi, alors que je travaille là depuis quatre ans et que j'ai essayé de la deviner pendant trois mois d'affilée. Je pense qu'il y a de l'abricot sec, mais mon manager dit que non, il refuse de me répondre et change de sujet à chaque fois. Sinon, petit conseil que personne ne m'a donné quand j'ai commencé : on ne parle jamais à la friteuse, elle sent la peur. J'ai aussi une théorie sur le seau familial, qui est selon moi la plus grande invention du XXIe siècle après le seau individuel, mais je m'égare. Je voulais surtout dire que le tablier est trop grand pour tout le monde.</p>
 
<p>Alevar : CielHumanoide, tu viens de me faire dix minutes, sur un restaurant pas ouf, en un seul message.</p>
 
<p>CielHumanoide : Ça, c'était le résumé et évite de critiquer le Délicieux et Croustillant en face de moi.</p>
 
<p>Bastie : Alevar t'embête pas avec lui.</p>`
},

{
  titre: "Comment le Conseil de la Vérité certifie une vidéo ?",
  auteur: "Finibule_Fan_4",
  date: "11/02/2044",
  cache: false,
  texte: `<p>Finibule_Fan_4 : Bonjour. Moi je veux faire certifier mes vidéos par le <a href="conseildelaverite.html">Conseil de la Vérité</a>. Comme Finibule. Finibule, il a fait une vidéo où il explique comment battre le monstre de fin de Nevele Amuzani, et il a mis « certifié par le <a href="conseildelaverite.html">CV</a> » en bas. Moi aussi je veux. Comment on fait ? C'est long ?</p>

<p>Dyh : Je suis journaliste, j'ai déjà été dans le processus. Ce que le <a href="conseildelaverite.html">CV</a> certifie, c'est la vidéo, pas ce qu'elle raconte. Ils vérifient que le fichier n'a pas été monté ni retouché : métadonnées, empreinte numérique, horodatage, appareil d'origine. C'est tout. Une vidéo certifiée est une vidéo authentique, pas forcément une vidéo vraie sur le fond.</p>

<p>Finibule_Fan_4 : Authentique... c'est pareil que vrai ?</p>

<p>Skeptic_Tom : Non, et c'est tout le problème. Si ta vidéo montre un type qui donne une mallette à un autre type, le <a href="conseildelaverite.html">CV</a> certifie que le plan n'est pas truqué. Il ne dit pas qui sont les deux types, ni ce qu'il y a dans la mallette. Et si les visages sont flous, ça ne pèse pas lourd devant un juge.</p>

<p>ZoubZoubZoub : Ça pèse pour celui qui la sort au bon moment. Et un membre du <a href="conseildelaverite.html">CV</a> peut certifier sous scellé, sans que son nom apparaisse nulle part. Vous croyez que c'est fait pour la transparence ? C'est fait pour qu'un dossier dorme tranquille jusqu'à ce que quelqu'un tire le bon fil. Et dites-moi : le fondateur du <a href="conseildelaverite.html">CV</a> a de la famille dans l'industrie automobile. Neutre, vous dites ?</p>

<p>Dyh : Le scellé protège les témoins, il ne cache rien. Et pour la famille du fondateur : jamais prouvé qu'elle ait influencé quoi que ce soit.</p>

<p>Skeptic_Tom : « Jamais prouvé », ça veut surtout dire « jamais cherché ».</p>

<p>Finibule_Fan_4 : Donc si je filme ma mallette, elle est certifiée, mais personne sait ce qu'il y a dedans ? Alors je mets quoi dedans ?</p>

<p>Dyh : Ce que tu veux, Finibule_Fan_4. Mais pour le <a href="conseildelaverite.html">CV</a> ce sera authentique, jamais vrai.</p>`
},

{
  titre: "La lettre de Jaune",
  auteur: "Jabou",
  date: "22/05/2044",
  cache: true,
  motsCles: ["lettre de Jaune"],
  texte: `<p>Jabou : Vous m'aviez demandé ce que j'avais trouvé à bord. Ici, je peux le dire : une lettre, de la main de Jaune, dans la pochette de l'appareil. Je n'en recopie que quelques lignes.</p>

<p>« <a href="gabinchaudilier.html">Gabin</a> m'a reçu hier. Il sait que je creuse l'accident de <a href="jesephortonmarbigel.html">Jeseph</a>, je sait pour la mallette. Il ne m'a pas menacé. Il m'a parlé de nos avions, de nos équipes, de nos familles, calmement, et il a répété plusieurs fois le mot <strong>tout</strong>. »</p>

<p>« Il m'a donné une adresse dans l'Ohio. Quelqu'un doit me retrouver quelques heures après l'atterrissage, un certain Akerbon. <a href="gabinchaudilier.html">Gabin</a> dit que c'est quelqu'un de raisonnable. »</p>

<p>« Si tu lis ceci, vieux, c'est que je ne suis pas revenu raisonnable. »</p>

<p>AXL : Un nom isolé dans une lettre. Akerbon. Aucune trace nulle part, sauf un trophée jamais réclamé en 2030. Soit c'est un faux nom, soit c'est quelqu'un de très bien caché. Dans les deux cas, ce n'est pas « quelqu'un de raisonnable », c'est un intermédiaire. Le <strong>bouc</strong> n'a pas besoin de se salir les mains : il paie quelqu'un pour que quelqu'un d'autre le fasse.</p>

<p>TIM : je pense pas que ce soit aussi simple... « raisonnable » ca peut vouloir dire que Akerbon est juste quelqu'un de normal, qui negocie. Peut etre que Jaune devait juste signer un accord et que c'est apres que ca a mal tourne. Je dis ca pour qu'on s'emballe pas.</p>

<p>AXL : Non. Tu lis la lettre de travers, TIM. Un homme « raisonnable » qui attend à l'atterrissage, dans l'Ohio, avec une adresse fournie par <a href="gabinchaudilier.html">Gabin</a>, ce n'est pas un notaire.</p>

<p>Jabou : Je ne tranche pas. Mais voici ce que je sais : j'ai fait le tour des petites routes autour de Columbus ces deux dernières semaines. Personne n'a entendu ce nom. Personne. Et un nom que personne ne connaît, c'est exactement le genre de nom qu'on garde pour qu'il ne sorte pas.</p>

<p>TIM : Alors faut peut etre attendre que le nom sorte de lui meme. Un jour ou l'autre il apparaitra quelque part.</p>

<p>AXL : Il apparaîtra quand il aura fini ce qu'il avait à faire. Pas avant. Et ce jour-là, il sera trop tard pour en discuter.</p>`
},

{
  titre: "L'homme le plus puissant du monde",
  auteur: "Gabzigabz",
  date: "20/05/2042",
  cache: true,
  motsCles: ["tout"],
  texte: `<p>Gabzigabz : <a href="gabinchaudilier.html">Gabin Chaudilier</a> est vraiment un homme fort, j'ai entendu dire qu'il savait tout, tout le temps.</p>

<p>Gabzigabz : Il me fait parfois peur, il a entendu dire qu'il était pas assez généreux sur Rubychop, sur un fil perdu, et il a directement donné de l'argent à une association</p>

<p>Gabzigabz : Vraiment un homme en or, mais je pense que si des personnes en ont après lui... Il devrait faire attention à eux, il sait se défendre...</p>`
},

{
  titre: "Cérémonie SkyMotors 2044 : j'ai (presque) tout filmé",
  auteur: "Finibule_Fan_4",
  date: "02/08/2044",
  cache: false,
  texte: `<p>Finibule_Fan_4 : Salut. J'étais à la cérémonie <a href="skymotorscompany.html">SkyMotors</a> hier, avec mon pass influenceur. J'ai filmé le discours du <a href="gabinchaudilier.html">Goat</a>, les lumières, tout. Après, j'ai voulu filmer la sortie, mais ma caméra s'est éteinte. Pas la batterie, elle était pleine. Un monsieur de la sécurité m'a dit que c'était normal, que les caméras s'éteignent dans le couloir de service. Alors j'ai rangé la caméra. Mais j'ai vu quand même : le <a href="gabinchaudilier.html">Goat</a> est sorti tout seul par la porte de service. Pas de garde du corps. Personne. Il a marché jusqu'au bout de la ruelle et il est parti.</p>

<p>AXL : Précise. À quelle heure exactement a-t-il quitté la salle ? Combien de temps après la fin du discours ? Combien de personnes dans le couloir ? Et la porte de service donne sur quoi : une rue, un parking ? Tu as des réponses ou tu as juste « vu » ?</p>

<p>Finibule_Fan_4 : Euh... le discours a fini à 21h, je crois. Après j'ai attendu, puis la caméra, puis il est sorti. Peut-être 21h40. Dans le couloir il y avait personne. La porte donne sur une ruelle. Il y avait une voiture ? Non, je crois pas.</p>

<p>AXL : « Je crois », « peut-être ». Tu n'as aucune idée de ce que tu as vu mais tu le postes comme un fait. Admettons : quarante minutes sans caméra, sans escorte. Qui coupe les caméras ? Qui décide ?</p>

<p>FastWassim32 : Evidemment que c'est organiser. <a href="daviduntilegond.html">Untilegond</a> reste sur scène a serrer des mains pendant que le <a href="gabinchaudilier.html">Goat</a> disparait par derriere, j'ai ressorti mes vieux notes : à chaque cérémonie c'est pareil depuis 2038. <a href="daviduntilegond.html">Untilegond</a> garde la salle, <a href="gabinchaudilier.html">Goat</a> s'efface. Et personne y voit rien.</p>

<p>Finibule_Fan_4 : <a href="daviduntilegond.html">Untilegond</a> est resté sur scène, oui. Il a serré des mains. Beaucoup de mains. Il a dit merci plein de fois.</p>

<p>AXL : Pour une fois, un fil avec des détails au lieu d'impressions.</p>

<p>FastWassim32 : Tu t'intéresses beaucoup à la porte de service, toi ???</p>

<p>AXL : Je m'intéresse à ce qui est précis. Ça te changera.</p>`
},

{
  titre: "Ferme isolée près de Columbus : camions la nuit, quelqu'un connaît ?",
  auteur: "Maximax",
  date: "08/10/2044",
  cache: false,
  texte: `<p>Maximax : Salut les randonneurs ! Petit retour de ma sortie du week-end dans les bois à l'est de Columbus (Ohio), que je recommande à fond : sentiers propres, chênes rouges magnifiques, balisage correct. Mais une chose bizarre : au bout d'un chemin de terre qui ne figure plus sur les cartes récentes, une vieille ferme entourée de forêt, barrière neuve, cadenas neuf, antenne flambant neuve sur le toit de la grange. Pour un bâtiment que le cadastre donne pour abandonné depuis plus de vingt ans, ça fait beaucoup de neuf. Pendant mon bivouac, deux camions sans marquage sont passés, un vers 23h, un vers 2h du matin, phares éteints sur les derniers cent mètres, et j'ai entendu un ronronnement continu, genre groupe électrogène. Je ne donne pas l'emplacement exact, je ne veux pas d'ennuis aux propriétaires, mais je suis curieux.</p>

<p>Maximax : J'ai regardé le registre du comté pour le plaisir (je suis du genre à vérifier). Dernier propriétaire déclaré : un certain J.-M. Prototype, parti vivre à Paris au début des années 2020. Aucune vente enregistrée depuis.</p>

<p>Adid_Asoriginal : Prototype... Jean-Michel Prototype ? Le président du jury du <a href="concoursbackshot.html">Concours Backshot</a> ? J'ignorais qu'il avait grandi dans l'Ohio. Si c'est le même, c'est une drôle de coïncidence.</p>

<p>Skeptic_Tom : Camions sans marquage la nuit, ferme officiellement sans propriétaire. En true crime, on appelle ça le début d'un épisode. Évitez d'y retourner seul.</p>

<p>Minico_N-Fort : Pas du bois, ça. Camions la nuit, groupe électrogène en continu : frigorifique ou cuves. Et c'est à une petite heure de route du <a href="bloupbloupinc.html">BloupBloup</a>, non ?</p>

<p>Maximax : Oui, à peu près ! Je repasse dans quelques semaines avec un meilleur objectif. Je n'ai pas peur des cadenas, juste des ours.</p>

<p>Skeptic_Tom : Tu ne devrais vraiment pas, mon bon Maximax, Y a eu des diparition dans l'Ohio ces dernières années</p>`
},

{
  titre: "Capteurs : comment faire réagir un seuil à une seule personne ?",
  auteur: "TIM",
  date: "18/11/2044",
  cache: false,
  texte: `TIM : Bonjour a tous, j'ai une question technique un peu bete, pour un projet perso. Comment un capteur pourrait reconnaitre une personne precise, et pas juste detecter « quelqu'un » qui passe ? Je pensais a la chaleur, ou a la demarche, ou au coeur.
 
SebiSeb : Intéressant ! Le plus réaliste aujourd'hui, c'est le radar à ondes millimétriques : il lit les micro-mouvements du corps, la respiration, le rythme cardiaque, la façon de marcher. Ensuite c'est du traitement du signal : on compare à une signature enregistrée. Mais c'est une signature probabiliste, jamais une certitude.
 
AXL : Probabiliste, c'est le point faible. Tout dépend du seuil. Trop bas, le capteur réagit à n'importe qui. Trop haut, il rate la bonne personne. Et on ne règle pas un seuil sans connaître la variabilité de la signature visée : fatigue, effort, stress. Une personne n'a pas une signature, elle en a mille.
 
TIM : oui c'est ce que je me disais. Mais si la personne a quelque chose de pas normal... par exemple un coeur qui bat plus lentement que les autres ? Ca ferait une signature plus facile ?
 
SebiSeb : Ah oui, une particularité physiologique, ça sort du lot. Si le rythme est atypique, on peut resserrer le seuil. C'est ce que font certains systèmes pour repérer des profils médicaux rares. C'est pour quel jeu, au fait ?
 
AXL : Peu importe le jeu. La vraie question : à quelle distance garde-t-on une fiabilité correcte ? Et quand il y a du bruit autour, une foule, d'autres personnes ?
 
SebiSeb : Quelques mètres en radar, et dès qu'il y a du monde la précision s'effondre : il faut isoler la cible. Pour un jeu, vous pouvez tricher, hein : une zone vide, un couloir. Vous parlez comme si vous aviez un client précis ! Et vous répondez toujours à quelques minutes d'intervalle, vous bossez ensemble sur ce projet, avouez.

TIM : haha non, c'est le hasard ! Merci SebiSeb, le couloir c'est une bonne idee.
 
AXL : Je connais sont projet de plus prêt on discute beaucoup sur le site, je suis souvent à cran.`
},

{
  titre: "Lumières au BloupBloup : les lundis continuent (suite)",
  auteur: "Veilleur_de_Nuit",
  date: "12/06/2045",
  cache: false,
  texte: `<p>Veilleur_de_Nuit : Suite de mon fil de l'an dernier. Les lundis soir continuent. Et je ne sais pas si c'est le bon endroit pour en parler. Depuis quelques mois, des gens me parlent de choses que je n'ai pas faites. Un collègue jure m'avoir vu hier à la station-service de la route de l'Est, alors que j'étais couché. Une voisine m'a remercié pour un barbecue où je n'étais pas. Et j'ai des trous : des semaines entières que je n'arrive pas à reconstituer, que mon médecin appelle « fatigue chronique ». J'ai signé beaucoup de papiers dans ma vie sans les lire. On me disait que c'était pour l'archivage.</p>

<p>Dauphin_Fan : Tu dors trop peu, mon vieux. Mon grand-père disait que l'homme qui veille trop finit par voir double.</p>

<p>Minico_N-Fort : Tu es sûr qu'ils ne parlent pas d'un projet technique pour l'aquarium ?</p>

<p>Veilleur_de_Nuit : Peut-être. Mais les techniciens ne se disent pas « marée basse » à la base. Je continue de noter les horaires. Je ne sais pas pourquoi, mais ça me rassure de tout noter.</p>`
},

{
  titre: "Première Victoire au Concours Backshot",
  auteur: "Aleksandar_Kosdi",
  date: "16/08/2020",
  cache: false,
  texte: `<p>Aleksandar_Kosdi : Bravo à toute mon équipe de l'Atelier Kosdinor, pour notre victoire au <a href="concoursbackshot.html">Concours Backshot</a> avec notre Parapluie Kosmo</p>

<p>Dinamite-Smashos : Bravo à vous, malgrès la faible competition, votre projet était très crédible, j'espère le meilleur pour votre futur entreprise.</p>

<p>Aleksandar_Kosdi : Merci pour le soutiens 😄</p>`
},

{
  titre: "Bientôt la présidence !",
  auteur: "Mich-Mich",
  date: "15/08/2021",
  cache: false,
  texte: `<p>Mich-Mich : Bonjour, suite a ma victoire éclatante au <a href="concoursbackshot.html">Concours Backshot</a>, j'ai appris que mon invention aller être retenu pour tous les prochaines présentation de projet</p>

<p>Aleksandar_Kosdi : Tu penses t'inscrire à l'élection pour la présidence en Avril prochain ?.</p>

<p>Mich-Mich : C'est en effet mon projet, le concours est assez peu professionnel et suivis par trop peu de personnes, je prévois une évolution mondiale</p>

<p>Aleksandar_Kosdi : C'est un gros projet, je te souhaite du courage. Avec mon équipe on reviendra pour te voir nous juger.</p>

<p>Mich-Mich : Votre idée de cette année était très bien aussi, j'espère revoir vos nombreux projets pendant ma présidence, si je suis élu, mais je suis plus tôt confiant</p>
`
},

{
  titre: "Une boîte à pizza octogonale gagne le Backshot, c'est une blague ?",
  auteur: "Miamiam_Léo",
  date: "14/08/2022",
  cache: false,
  texte: `<p>Miamiam_Léo : Le <a href="concoursbackshot.html">Backshot</a> 2022 est allé à la Boîte Octogonale de <a href="giovannitibiano.html">G. Tibiano</a>. Une boîte à pizza. Huit côtés au lieu de quatre. Quelqu'un m'explique ?</p>

<p>Pizio-PizzaGuy : Huit côtés, huit parts, zéro dispute pour la dernière. Génie pur.</p>

<p>Miamiam_Léo : Oui mais dans un sac de livraison ? J'ai chronométré : quatre secondes de plus pour empiler. Sur mille livraisons, ça compte.</p>

<p>Dinamite-Smashos : Techniquement, un octogone occupe mieux un cylindre qu'un carré, donc dans un sac thermique rond le gain de place est réel. À cela s'ajoute la question de la découpe, car les huit angles de 135° rendent la part plus facile à saisir. Je pourrais développer, mais je sens que vous n'êtes pas prêts.</p>

<p>Mich-Mich : Au nom du jury : le thème était « l'emballage et la livraison ». Quatre critères ont été notés : usage, fabrication, coût, pertinence. La boîte octogonale a obtenu la meilleure note sur les quatre.</p>

<p>Miamiam_Léo : Ah. Je retire « blague ». Je garde « chronométrage ».</p>`
},

{
  titre: "CrosKod III : la santé à domicile, ou la surveillance à domicile ?",
  auteur: "Frank-Y-Vinc",
  date: "15/08/2023",
  cache: false,
  texte: `<p>Frank-Y-Vinc : Le CrosKod III prend ton pouls, ta température et ta respiration depuis ton salon. On appelle ça de la santé. Moi j'appelle ça un voisin qui regarde par la fenêtre.</p>

<p>Dinamite-Smashos : Pour rappel, la gamme CrosKod existe depuis plusieurs années : les versions I et II étaient de simples thermomètres connectés, jamais primés. Le III est la première version à convaincre le jury, alors que l'Atelier Kosdinor avait déjà gagné en 2020 avec le Parapluie Kosmo.</p>

<p>Frank-Y-Vinc : Merci mais personne n'avait demandé la généalogie.</p>

<p>Aleksandar_Kosdi : Le CrosKod III ne transmet rien sans l'accord de son propriétaire. Et il y aura un CrosKod IV. Je dis ça, je dis rien.</p>

<p>Frank-Y-Vinc : Tu dis « je dis rien » comme quelqu'un qui dit tout.</p>`
},

{
  titre: "Futur Bleu : un robot qui nettoie les récifs, enfin du concret",
  auteur: "Willy-Doubiski",
  date: "17/08/2024",
  cache: false,
  texte: `<p>Willy-Doubiski : Le Collectif Azur remporte le <a href="concoursbackshot.html">Backshot</a> avec Futur Bleu, un petit robot qui retire les filets abandonnés sans blesser les animaux. Franchement, ça me touche. Merci à eux.</p>

<p>Dauphin_Fan : Mon grand-père a pêché quarante ans. Il aurait dit que les filets perdus sont les seuls fantômes qu'il craignait.</p>

<p>Tritase-888 : C'est bien joli, tout ça, mais personne ne parle des ALGUES ! On nettoie les filets, très bien, mais pendant ce temps on étouffe les fonds marins, et ça, personne ne le dit, et je le répète depuis des années, et on m'écoute jamais, et je me demande pourquoi je me donne la peine !</p>

<p>Willy-Doubiski : Tritase, on peut saluer un projet sans lui reprocher de ne pas régler tout le reste. C'est déjà un premier pas.</p>

<p>Tritase-888 : On s'en fout de la pouascaille, faut sauver les algues.</p>

<p>Willy-Doubiski : D'accord l'extremiste.</p>`
},

{
  titre: "BraSleep : j'ai testé le bracelet qui optimise le sommeil",
  auteur: "Finibule_Fan_4",
  date: "16/08/2025",
  cache: false,
  texte: `<p>Finibule_Fan_4 : J'ai testé le BraSleep de Léon Sommeil, gagnant du <a href="concoursbackshot.html">Backshot</a>. Il dit que j'ai dormi 14 heures. Moi je crois que j'ai dormi 2 heures. Je sais pas qui a raison.</p>

<p>Kévlar_42 : Optimiser le repos : le nom poli de l'insomnie, version commerciale.</p>

<p>Pixel_Mamie : Je pense que ça plaira surtout aux joueurs de The Insomniac Phantasy, qui sort l'an prochain. Un jeu sur l'insomnie, un bracelet pour la combattre : le marché est bien fait.</p>

<p>Kévlar_42 : Ou un bracelet qui nous empêche de dormir sans nous le dire.</p>

<p>Finibule_Fan_4 : Du coup c'est bien ou pas ?</p>

<p>Kévlar_42 : Bah c'est à toi de répondre, c'est toi qui a testé nn ???</p>`
},

{
  titre: "Ultime Anime Fight bat tout le monde au Backshot, même Smash",
  auteur: "Dinamite-Smashos",
  date: "15/08/2026",
  cache: false,
  texte: `<p>Dinamite-Smashos : Ultime Anime Fight, d'Otaku-Tech Industries, gagne le <a href="concoursbackshot.html">Backshot</a> 2026 sur le thème du divertissement immersif. Je me dois de rappeler que, sur le plan du game design, un jeu de combat en réalité augmentée se heurte à trois problèmes que Smash Bros a résolus depuis longtemps : la lisibilité, l'équilibrage et la latence. Je ne dis pas que c'est mauvais, je dis que c'est surcoté.</p>

<p>Kiks-Lover38 : Moi je l'ai testé en salle, c'est DINGUE 😍 On se bat vraiment, on sent les coups. Rien à voir avec Smash !</p>

<p>AR7_GOAT : Des gamins qui se tapent en pyjama devant un écran et on appelle ça du « divertissement ». Le seul vrai combat se joue sur un terrain.</p>

<p>Kiks-Lover38 : AR7 retourne regarder tes matchs de foot 😂</p>

<p>Dinamite-Smashos : Je maintiens ma position, qui est que la latence est le vrai problème.</p>`
},

{
  titre: "Power Shoes : 20/20 à l'unanimité, c'est normal ?",
  auteur: "Adid_Asoriginal",
  date: "14/08/2027",
  cache: false,
  texte: `<p>Adid_Asoriginal : Première note parfaite de l'histoire du <a href="concoursbackshot.html">Backshot</a>, de la part de tous les jurés, pour les <a href="powershoes.html">Power Shoes</a> de <a href="gabinchaudilier.html">Gabin Chaudilier</a> et <a href="willbordo.html">Will Bordo</a>. En psychologie, on se méfie des unanimités.</p>

<p>GribyFoster : J'ai couru dix kilomètres avec le prototype. L'énergie rendue à chaque foulée, je l'ai sentie. Ce n'est pas du marketing.</p>

<p>Adid_Asoriginal : Je ne dis pas que la note est volée. Je dis que 20/20 est un chiffre qui fait peur à ceux qui notent.</p>

<p>Kévlar_42 : Dire que c'est le même <a href="gabinchaudilier.html">Chaudilier</a> qui s'est disputé quatre jours pour un point-virgule. Je retiens la leçon : le perfectionnisme paie.</p>

<p>Pixel_Mamie : Les deux ont l'air de se compléter. L'un apporte la rigueur, l'autre l'enthousiasme. Ça marche rarement aussi bien.</p>`
},

{
  titre: "Le Park : une maison qui se déplie, qui l'a testée ?",
  auteur: "Maximax",
  date: "16/08/2028",
  cache: false,
  texte: `<p>Maximax : Le <a href="concoursbackshot.html">Backshot</a> 2028 va à Le Park, d'Urban Modular Co., sur le thème de l'architecture nomade : une habitation qui se déplie en dix minutes. Je rêve de la poser au sommet d'une montagne, avec vue.</p>

<p>Voyageur_Lyon : Pour une famille, ce serait idéal : on part en vacances avec la maison. Ma femme dit que ça ne réglera pas la question de la salle de bains.</p>

<p>Maximax : Elle en a une, mais pliable. Je l'ai vue sur la démo.</p>

<p>Voyageur_Lyon : Alors j'en veux deux.</p>`
},

{
  titre: "Cyclosphere : la voiture qui ne peut pas faire de victime ?",
  auteur: "MetaCar227",
  date: "15/08/2029",
  cache: false,
  texte: `<p>MetaCar227 : <a href="gabinchaudilier.html">Gabin Chaudilier</a> gagne son deuxième <a href="concoursbackshot.html">Backshot</a> avec la <a href="skymotorscompany.html">Cyclosphere</a> : une coque et une IA conçues pour qu'un crash ne blesse personne. L'ambition est énorme.</p>

<p>Minico_N-Fort : Seule inconnue : l'IA. Le second du concours, un certain <a href="aleixverdogas.html">Aleix Verdogas</a>, avait présenté une IA anti-crash notée 18/20. Le jury a préféré la coque.</p>

<p>Adid_Asoriginal : Pourtant les deux projets se complètent : la coque protège, l'IA évite. Ça sentirait presque le partenariat.</p>

<p>MetaCar227 : Si SkyMotors n'embauche pas ce Verdogas, ce sera une erreur.</p>`
},

{
  titre: "Akerbon ne viens même pas chercher son trophée...",
  auteur: "Voyageur_Lyon",
  date: "14/08/2030",
  cache: false,
  texte: `<p>Voyageur_Lyon : Le <a href="concoursbackshot.html">Backshot</a> 2030 va à Flexi Rail, un train capable de changer de largeur de voie en roulant. « Voyager autrement », le thème s'y prêtait. Mais personne n'était sur scène pour récupérer le trophée : c'est un avocat qui est monté.</p>

<p>Maximax : Aucun site, aucune photo de l'inventeur, S. Akerbon. Juste un dossier impeccable.</p>

<p>MetaCar227 : Un projet pareil sans équipe visible ? Soit c'est génial, soit c'est cousu de fil blanc.</p>

<p>Minico_N-Fort : Des rails, c'est de la ferraille, pas du mystère. Attendons un prototype.</p>

<p>Voyageur_Lyon : Moi je veux juste prendre le premier train.</p>`
},

{
  titre: "Le Scanneur Pro-Info : toute une bibliothèque dans ma poche",
  auteur: "Pixel_Mamie",
  date: "16/08/2031",
  cache: false,
  texte: `<p>Pixel_Mamie : Le <a href="concoursbackshot.html">Backshot</a> 2031 va au Scanneur Pro-Info de l'Atelier Kosdinor. Pouvoir tous scanner et connaitre l'origine de chaque chose. Bravo.</p>

<p>Kévlar_42 : Mes vieilles captures de forum vont enfin trouver une utilisé. Merci Kosdinor.</p>

<p>Aleksandar_Kosdi : Merci Pixel_Mamie. Troisième victoire pour l'Atelier (2020, 2023, 2031). On prépare quelque chose pour la maison. Je n'en dis pas plus.</p>

<p>Dinamite-Smashos : Le scanneur utilise une lumière rasante et plusieurs capteurs. Je pourrais détailler le principe de l'interpolation, ce qui serait intéressant pour tout le monde.</p>

<p>Pixel_Mamie : Pas pour tout le monde, Dinamite.</p>`
},

{
  titre: "Cyber-Crunch : le melon qui gagne le Backshot",
  auteur: "MisterMelon",
  date: "14/08/2033",
  cache: false,
  texte: `<p>MisterMelon : Magnifique. Superbe. Le melon est enfin reconnu comme ce qu'il est : le futur. <a href="melonmusk.html">Melon Musk</a> remporte le <a href="concoursbackshot.html">Backshot</a> 2033 avec le Cyber-Crunch, et je suis ému, très ému, au bord de la larme sucrée.</p>

<p>Pizio-PizzaGuy : Cyber-Crunch, on dirait un nom de céréale.</p>

<p>MisterMelon : C'est un melon. Mais aussi une céréale, spirituellement.</p>

<p>Adid_Asoriginal : Une agriculture high-tech, très bien. Tant qu'il n'y a pas de Wi-Fi dans les melons, je suis rassuré.</p>

<p>MisterMelon : Pourquoi pas de Wi-Fi ? Un melon connecté est un melon heureux.</p>

<p>Adid_Asoriginal : J'ai pas vraiment envie que ma nourriture soit controllée...</p>`
},

{
  titre: "Algo-Fuel : UNE HONTE !!!",
  auteur: "Tritase-888",
  date: "16/08/2034",
  cache: false,
  texte: `<p>Tritase-888 : C'est pas possible ! Trois mois après la Révolution des Algues, le <a href="concoursbackshot.html">Backshot</a> récompense Verdalga et son Algo-Fuel ! Une énergie propre à base d'algues ! Le nombre d'algues tuées est effarant !</p>

<p>Minico_N-Fort : Rendement ? Autonomie ? Prix du litre ? On parle de technique, là, pas d'émotion.</p>

<p>MetaCar227 : SkyMotors sort la UltimeSpeed cette année. Algo-Fuel peut très bien l'équiper. La vraie question est de savoir qui voudra signer avec Verdalga.</p>

<p>Tritase-888 : Probablement SkyMotors en tout cas, aucun respect pour la nature chez eux !</p>`
},

{
  titre: "Le Récif Modulaire : un aquarium sans murs ?",
  auteur: "Willy-Doubiski",
  date: "15/08/2035",
  cache: false,
  texte: `<p>Willy-Doubiski : Le Collectif Azur gagne son deuxième <a href="concoursbackshot.html">Backshot</a> avec le Récif Modulaire, un habitat marin qui se construit comme des briques. Pour les animaux blessés, ce serait un refuge formidable.</p>

<p>Dauphin_Fan : Mon grand-père disait que la mer n'appartient à personne. Il aurait été content qu'on la protège sans l'enfermer.</p>

<p>Tritase-888 : Et pendant ce temps, <a href="bloupbloupinc.html">BloupBloup</a> annonce son aquarium géant en juin ! Ils vont ENFERMER des algues et se prétendre protecteurs ! Le Collectif Azur gagne et eux construisent des cages !</p>

<p>Willy-Doubiski : On pourrait leur proposer d'utiliser le Récif Modulaire. Ce serait mieux qu'un bassin classique.</p>

<p>Tritase-888 : Jamais. JAMAIS. C'est des collabo !!!</p>`
},

{
  titre: "Kinetic Skin : la combinaison meilleure que les Power Shoes ?",
  auteur: "Adid_Asoriginal",
  date: "14/08/2036",
  cache: false,
  texte: `<p>Adid_Asoriginal : Après <a href="giovannitibiano.html">Giovanni</a> en 2022, un autre membre de la famille Tibiano, Bastien, gagne le <a href="concoursbackshot.html">Backshot</a> avec la Kinetic Skin. Il paraît qu'ils sont treize enfants. Ça fait beaucoup de candidats.</p>

<p>GribyFoster : Je cours avec les <a href="powershoes.html">Power Shoes</a> depuis 2027. La Kinetic Skin, c'est la suite logique : sur un marathon, transpirer moins change tout.</p>

<p>Frank-Y-Vinc : Corps augmenté, hein. Quelqu'un a pensé que la peau respirait déjà très bien toute seule ?</p>

<p>Adid_Asoriginal : Le thème était « le corps augmenté », pas « le corps amélioré », Frank. Tu critiques la consigne.</p>

<p>Frank-Y-Vinc : Je critique tout, c'est mon métier.</p>

<p>Adid_Asoriginal : T'es critique culinaire ?.</p>

<p>Frank-Y-Vinc : Nan je critique tout.</p>`
},

{
  titre: "Le Dé Fexora : un dé qui ne ment pas, ça existe ?",
  auteur: "BigJ-Fan",
  date: "16/08/2037",
  cache: false,
  texte: `<p>BigJ-Fan : Le Dé Fexora de Sikopla Entertainment remporte le <a href="concoursbackshot.html">Backshot</a> 2037 : un dé électronique dont chaque lancer est certifié non truqué. En clair, le hasard devient auditable. Pour quelqu'un qui aime les probabilités, c'est un petit paradis.</p>

<p>Adid_Asoriginal : Psychologiquement, un hasard certifié incite à rejouer, comme les loot boxes. Le danger est là.</p>

<p>BigJ-Fan : Un jeu où tout le monde sait que le dé n'est pas truqué, c'est quand même l'inverse d'un casino. Je me permets de rappeler que le casino gagne toujours, justement parce que personne ne vérifie.</p>

<p>Kiks-Lover38 : Moi je veux le dé pour mes parties de société 🎲</p>`
},

{
  titre: "Un casque pour protéger l'humain, deux mois après Jeseph",
  auteur: "ValmontRC_Ultra",
  date: "15/08/2038",
  cache: false,
  texte: `<p>ValmontRC_Ultra : Le <a href="concoursbackshot.html">Backshot</a> 2038 va au Casque Cinétique de Valmont Science Lab, sur le thème « protéger l'humain ». Deux mois après l'accident de <a href="jesephortonmarbigel.html">Jeseph Orton-Marbigel</a>, je n'ai pas pu m'empêcher d'y penser.</p>

<p>FastWassim32 : Ça tombe pile, je dis pas que c'est lié mais ça tombe pile.</p>

<p>ValmontRC_Ultra : Ne commence pas, Wassim. C'est en soutiens officiel à leur star</p>

<p>Adid_Asoriginal : Un casque n'aurait rien changé face à une voiture, on est d'accord ? Le projet est excellent, mais pour d'autres situations.</p>

<p>ValmontRC_Ultra : Le club a dit qu'il serait testé à l'entraînement dès la saison prochaine. C'est déjà ça.</p>`
},

{
  titre: "Le Four à Impulsion : la pizza sans flamme ?",
  auteur: "Miamiam_Léo",
  date: "14/08/2039",
  cache: false,
  texte: `<p>Miamiam_Léo : Le <a href="concoursbackshot.html">Backshot</a> 2039 va au Four à Impulsion de R. Tibiano, encore un Tibiano. Il paraît que ça cuit sans flamme. Si ça gagne quelques secondes sur le 24,3 de <a href="giovannispizza.html">Giovanni's Pizza</a>, je suis preneur.</p>

<p>CielHumanoide : Alors là, permettez-moi de rebondir, parce que chez Délicieux et Croustillant, on a une friteuse qu'on appelle Gérard depuis quatre ans et qui chauffe aussi sans qu'on voie la flamme, ce qui fait peur à tout le monde, sauf à Gérard, bien sûr. Je tenais à le dire. Sinon, le four à impulsion, c'est bien aussi.</p>

<p>Alevar : Je suis en cuisine depuis peu. Un four qui chauffe sans flamme, c'est curieux : ce qu'on ne voit pas brûler brûle quand même.</p>

<p>Miamiam_Léo : Merci Alevar, c'est presque poétique.</p>`
},

{
  titre: "Supra Medical : PS Heal et le retour de Jeseph Orton-Marbigel",
  auteur: "Frank-Y-Vinc",
  date: "16/08/2040",
  cache: false,
  texte: `<p>Frank-Y-Vinc : Le <a href="concoursbackshot.html">Backshot</a> 2040 va à Supra Medical, de PS Heal, sur le thème « réparer le corps ». Un dispositif de rééducation qui stimule les muscles. Enfin quelqu'un qui pense au corps humain autrement que pour le muscler.</p>

<p>GribyFoster : Mon idole, <a href="jesephortonmarbigel.html">Jeseph Orton-Marbigel</a>, porte le projet. Il court depuis la <a href="powershoes.html">Power Shoes</a> et il a l'air d'aller très bien.</p>


<p>Frank-Y-Vinc : Tu dis « je dis rien » comme tout le monde ici.</p>

<p>GribyFoster : Qu'importe le nom, l'important est qu'il soit revenu.</p>`
},

{
  titre: "Poignée Sans Contact : la maison qui réagit",
  auteur: "Aleksandar_Kosdi",
  date: "15/08/2041",
  cache: false,
  texte: `<p>Aleksandar_Kosdi : Quatrième victoire de l'Atelier Kosdinor, avec la Poignée Sans Contact. La porte s'ouvre quand on la regarde, la lumière s'allume quand on entre. La maison réactive est née. Merci pour votre soutien depuis 2020 😄</p>

<p>SebiSeb : Capteurs capacitifs ou infrarouges ? Si c'est capacitif, le chat risque de l'ouvrir en permanence.</p>

<p>Aleksandar_Kosdi : Les deux. Pour le chat, j'ai prévu une réponse.</p>

<p>Mich-Mich : Au nom du jury : quatrième victoire pour l'Atelier. Le jury a noté la constance de l'équipe, qui présente chaque fois un projet abouti.</p>

<p>SebiSeb : Y a un peu de favoritisme ducoup, non ?.</p>`
},

{
  titre: "Gecko-Grip : comment ça marche ???",
  auteur: "Finibule_Fan_4",
  date: "17/08/2043",
  cache: false,
  texte: `<p>Finibule_Fan_4 : Je veux les filmer dans ma vidéo ! Mais si la caméra reste collée au mur, comment je fais ?</p>

<p>Maximax : Il suffit de la décoller. Les gants se détachent avec une légère torsion, c'est dans la démo.</p>

<p>Finibule_Fan_4 : Ah. Merci.</p>`
},

{
  titre: "Radar de Foule Millimétrique : compter une foule sans caméra",
  auteur: "SebiSeb",
  date: "15/08/2044",
  cache: false,
  texte: `<p>SebiSeb : J'ai enfin décroché quelque chose avec l'une de mes créations je suis très fier de mon radar !. Il compte les personnes dans une salle sans caméra : pas de visage, pas de vie privée entamée. Et permet de reconnaitre à peu près les gens.</p>

<p>Skeptic_Tom : Pas de visage, mais une démarche, un rythme de marche. Ça ne se cache pas. Un radar peut aussi vous suivre.</p>

<p>SebiSeb : En théorie, il compte, il ne suit pas. La différence est dans le logiciel.</p>

<p>TIM : ca marche aussi a travers un mur, ou seulement dans une salle ? juste par curiosite</p>

<p>SebiSeb : Quelques mètres, pas de mur épais.</p>`
},

{
  titre: "The Insomniac Phantasy",
  auteur: "GChaudilier_DEV",
  date: "15/01/2024",
  cache: false,
  texte: `<p>GChaudilier_DEV : Bonjour, avec deux de mes camarades de lycée, BTienouks_DEV et EDeschamps_DEV, nous avons décider de créer un jeux, actuellement à l'étape de projet, nous cherchons.</p>

<p>Briseur_de_Krane : Et c'est quoi comme jeux ???.</p>

<p>GChaudilier_DEV : Un Jeux de Rôle, probablement, un gros côté RPG et pas mal d'humour.</p>

<p>Briseur_de_Krane : Tu as pas l'air très drôle vu ton pseudo...</p>

<p>GChaudilier_DEV : Je crois pas que ça ai quelque chose à voir avec le sujet Briseur de Krane, m'enfin bref.</p>`
},

{
  titre: "TIP : Mise à jour",
  auteur: "BTienouks_DEV",
  date: "03/03/2024",
  cache: false,
  texte: `<p>BTienouks_DEV : Je viens aux nouvelles : nous sommes beaucoup pris par nos vies perso et surtout par le bac en ce moment (Parcoursup, c'est atroce). Bref, nous avons plusieurs types de gameplay à pitcher pour notre projet, ça vous intéresse ?</p>

<p>Dinamite-Smashos : Je te comprend tellement sur le côté parcoursup, mais si tu veux des conseils, je peux te repondre, je suis assez éclairé.</p>

<p>GChaudilier_DEV : On voudrais une aide de quelque personne pas une review unique, mais merci de la proposition.</p>

<p>BTienouks_DEV : Donc nous voudrions implémenter 3 capacités au gameplay : la Lucidité, qui permet de modeler l'environnement et de créer des objets de toutes pièces, et la Terreur, une ressource instable servant à lancer des sorts destructeurs.</p>

<p>GChaudilier_DEV : On réfléchit à une troisième aussi...</p>

<p>Kévlar_42 : Je viens de lire votre précédent fil pour le contexte, et vos capacité sont pas mal mais il faudrait des contre parties, sinon le joueur serait trop puissant</p>

<p>EDeschamps_DEV : Je voulais proposer de rendre les capacités payantes en DLC, mais un système de contre partie en cas d'épuisement est mieux selon les autres</p>

<p>Kévlar_42 : Quel genre de personne es-tu ? C'est atroce de faire payer ça...</p>

<p>GChaudilier_DEV : Kévlar_42 ton idée est pas mal, je note pour plus tard</p>

<p>Kévlar_42 : Vous me mentionnerais au générique de fin ?</p>

<p>GChaudilier_DEV : Promis.</p>
`
},

{
  titre: "TIP : On passe au développement",
  auteur: "BTienouks_DEV",
  date: "08/06/2024",
  cache: false,
  texte: `<p>BTienouks_DEV : De retour, pour prévenir que l'histoire de <a href="theinsomniacphantasy.html">TIP</a> est finie, un peu moins drôle que prévu, mais finie.</p>

<p>EDeschamps_DEV : Comment ça moins drôle ??? C'est le pinacle de l'humour vous en faites pas haha.</p>

<p>GChaudilier_DEV : Bref, on devrait passer au dev après le BAC, merci encore des aides qu'on a pu recevoir sur l'histoire dans certains canaux privés.</p>

<p>Kévlar_42 : Le jeux sortira dans combien de temps ?</p>

<p>GChaudilier_DEV : Au moins 1 ou 2 ans, l'année prochaine sera beaucoup rempli pour nous trois, on prévoit de poursuivre nos études séparément</p>

<p>Kévlar_42 : Hate d'avoir de vos nouvelles les jeunes, prêt pour le BAC ?</p>

<p>GChaudilier_DEV : Assez oui..</p>
`
},

{
  titre: "Je quitte TIP",
  auteur: "BTienouks_DEV",
  date: "13/08/2024",
  cache: false,
  texte: `<p>BTienouks_DEV : Après une longue discussion privée, dont voici la clé de recherche : <strong>mise au point</strong>, j'ai pris la décision de quitter le projet.</p>

<p>Kévlar_42 : Ah, que ce passe t'il ? Tout aller si bien.</p>

<p>Kévlar_42 : Oh- Vous vous êtes vraiment embrouillés à propos d'un point virgule et Erwan a pris des balles perdues visiblement, tu es sûr de ton choix ?.</p>

<p>BTienouks_DEV : Oui je ne veux rien avoir à faire avec <a href="gabinchaudilier.html">Gabin</a> à partir d'aujourd'hui.</p>

<p>Pixel_Mamie : Si ça peut te consoler, tu n'es pas en tord BTienouks_DEV, ton point virgule avait bien raison d'être...</p>
`
},

{
  titre: "Note de Conception enfin prêtes",
  auteur: "GChaudilier_DEV",
  date: "11/08/2024",
  cache: true,
  motsCles: ["mise au point"],
  texte: `<p>GChaudilier_DEV : Bon les notes de conception sont terminées, on va pouvoir passer au dev sous peu, je suis content de nous</p>

<p>BTienouks_DEV : Tu feras attention, il te manque un point-virgule, ligne 8.</p>

<p>GChaudilier_DEV : C'est un détail, on verra à la relecture finale.</p>

<p style="text-align:center;opacity:.6"><em>— 9/08/2024 —</em></p>

<p>GChaudilier_DEV : Gars, on en a déjà parlé hier... Je te dis que ce n'est pas utile, je sais que tu n'as qu'un seul truc à faire sur le projet c'est l'orthographe mais les notes de conception compte pas...</p>

<p>BTienouks_DEV : Je ne fais pas que ça... Je suis aussi une tête pensante de ce projet, autant que toi. Sans moi, tu aurais laissé passer bon nombre des vannes de merde d'<a href="erwandeschamps.html">Erwan</a> !</p>

<p>EDeschamps_DEV : Pas sympa la balle perdue...</p>

<p>GChaudilier_DEV : <a href="erwandeschamps.html">Erwan</a> c'est pas le moment...</p>

<p>GChaudilier_DEV : Et je te ferais dire que tu n'as rien offert à ce projet, je porte tout à bout de bras, tu serais pas là que ça serait pareil !</p>

<p style="text-align:center;opacity:.6"><em>— 10/08/2024 —</em></p>

<p>EDeschamps_DEV : Pour détendre l'atmosphère, j'ai une idée : une jauge de faim payante. Le joueur a faim, il paie pour manger. C'est génial non ?</p>

<p>GChaudilier_DEV : Non. On ne fera pas payer la faim aux joueurs, c'est mort.</p>

<p>EDeschamps_DEV : Dommage... <a href="basiletienouks.html">Basile</a>, en attendant, chaque point-virgule corrigé sera facturé 0,99 €. Prix de lancement.</p>

<p>BTienouks_DEV : Très drôle, <a href="erwandeschamps.html">Erwan</a>. Ligne 8, toujours : il y manque un point-virgule, et ce n'est pas négociable.</p>

<p>GChaudilier_DEV : <a href="basiletienouks.html">Basile</a>, lâche l'affaire, tu vas finir par me rendre dingue.</p>

<p style="text-align:center;opacity:.6"><em>— 11/08/2024 —</em></p>

<p>BTienouks_DEV : Ligne 8. Sans ce point-virgule, la règle de Lucidité devient ambiguë, et tu le sais très bien.</p>

<p>GChaudilier_DEV : Personne ne lira cette ligne comme ça, c'est du détail pour du détail.</p>

<p>BTienouks_DEV : Eh bien, tu sais quoi ? Je me casse, j'arrête, et j'annonce mon départ en public.</p>

<p>GChaudilier_DEV : C'est ça casse toi ! <a href="erwandeschamps.html">Erwan</a> est bien meilleur co-dev que toi de tt manière, et il parle mieux français...</p>
`
},

{
  titre: "Rentrée en BUT Informatique : des conseils ?",
  auteur: "Gabz_AU",
  date: "05/08/2024",
  cache: false,
  texte: `<p>Gabz_AU : Yo, je rejoins bientôt ma première année d'étude supérieur, en informatique, vous avez des conseils ?</p>

<p>WillyWonks : Moi aussi, et je suis tout aussi perdu je pense, haha.</p>

<p>Dinamite-Smashos : Je serais en seconde années là-bas perso, et la première année est assez complexe pour être honnête. Déjà il vous faudrait des base en C++, en python et en SQL, sinon les premiers mois c'est mort pour vous. Et puis rencontrer vite des gens et faites vous un réseaux assez vite, les stages c'est plus proche qu'on ne le pense. Ensuite je conseillerais des renfort sur le Rust, le Ruby, et tout ce qui concerne le front-end des sites internets. Et ne basez pas tout sur l'IA surtout pas, ça peut exploser à tout moment et selon mon expérience, les profs notent plus durement les travaux fais à l'IA. Bref, la formation est sympa si vous prevoyez de jouer à Smash avec moi.</p>

<p>Gabz_AU : Eh beh, autant d'infos, je retiens le maximum promis.</p>

<p>Dinamite-Smashos : Dis pas que tu as pas était prévenu si tu te rates, haha.</p>  
`
},

{
  titre: "Les drive-in Giovanni's Pizza valent-ils le coup ?",
  auteur: "VincentP.",
  date: "27/05/2024",
  cache: false,
  texte: `<p>VincentP : Je reviens du premier drive-in en gondole de l'histoire, à Venise donc... Et l'expérience est mitigé selon moi... Il y a eu de l'eau sale de la ville dans ma pizza...</p>

<p>AR7_GOAT : Tu ferais mieux de ne pas critiquer l'Italie, pas devant moi !.</p>

<p>VincentP : Je t'ai pas spécialement demandé d'être là tu sais ?.</p>

<p>Pizio-PizzaGuy : Franchement même avec de l'eau leur pizza restent très bonne hein...</p>

<p>VincentP : J'ai pas dis le contraire, ça reste sale...</p>  
`
}

];
