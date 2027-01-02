/* Présidentielle 2027 · Comparateur de programmes : candidats, positions, votes, condamnations, médias. Mise à jour : 26 novembre 2026. */
const SRC={
 liste:"https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-declares-et-potentiels-444932",
 progs:"https://www.data.gouv.fr/reuses/programmes-presidentielle-2027-le-programme-de-chaque-candidat-resume-et-analyse-theme-par-theme",
 vEco:"https://votons-2027.fr/themes/economie",vRet:"https://votons-2027.fr/themes/retraite",vSan:"https://votons-2027.fr/themes/sante",vCli:"https://votons-2027.fr/themes/climat",vImm:"https://votons-2027.fr/themes/immigration",vSec:"https://votons-2027.fr/themes/securite",vEur:"https://votons-2027.fr/themes/europe",
 ifrap:"https://www.ifrap.org/comparateurs/presidentielles-2027",
 melCand:"https://lcp.fr/actualites/presidentielle-jean-luc-melenchon-officialise-sa-candidature-pour-2027-435851",
 politis:"https://www.politis.fr/articles/2026/11/politique-gauche-avec-son-nouveau-programme-lfi-melenchon-veut-plier-le-match-des-idees/",
 dossier:"https://melenchon2027.fr/wp-content/uploads/2026/11/DOSSIER-DE-PRESSE_0611_PROGRAMME_ST.pdf",
 melCond:"https://www.publicsenat.fr/actualites/politique/perquisition-a-lfi-jean-luc-melenchon-condamne-a-trois-mois-de-prison-avec-sursis",
 lfiRetr:"https://www.brut.media/fr/articles/france/politique/pourquoi-la-france-insoumise-a-vote-contre-la-suspension-de-la-reforme-des-retraites",
 lepenCand:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-le-dernier-decompte-des-candidats-deja-sur-la-ligne-de-depart",
 lepenAppel:"https://www.slate.fr/politique/condamnation-appel-marine-le-pen-jugement-sans-consequences-politiques-decision-citoyens-gagnante-sequence-justice-rn-bardella-election-presidentielle-2027",
 lepenIneli:"https://www.europe1.fr/node/967896",
 lepenCass:"https://www.lalibre.be/videos/international/europe/2026/07/07/entre-sentence-critiques-et-rebondissements-recit-dune-journee-chahutee-pour-marine-le-pen-KJTPBJQ6LBFCZJVSMTS3OO3MVA/",
 rnParti:"https://universitepopulairetoulouse.fr/IMG/pdf/mediapart_pas_de_condamnation_pour_etre_candidat_rn.pdf",
 fnFond:"https://www.rtbf.be/article/comment-est-ne-le-front-national-10853858",
 bousquet:"https://en.wikipedia.org/wiki/Pierre_Bousquet",
 jmlp:"https://www.dhnet.be/dernieres-depeches/2025/01/07/les-principales-condamnations-et-provocations-de-jean-marie-le-pen-BNHIBNG3UZEQFEOLSLXRERVVFU/",
 jmlp2:"https://www.publicsenat.fr/actualites/politique/chambres-a-gaz-qualifiees-de-detail-jean-marie-le-pen-definitivement-condamne",
 bardella:"https://www.bluewin.ch/fr/infos/monde/marine-le-pen-peut-a-priori-tre-candidate-la-pr-sidentielle-li.3519786",
 primaire:"https://fr.euronews.com/2026/10/12/primaire-sociale-democrate-large-victoire-de-raphael-glucksmann-des-le-premier-tour",
 primaire2:"https://www.lagazettefrance.fr/article/primaire-de-la-gauche-glucksmann-espere-l-emporter-des-le-premier-tour",
 primaire3:"https://www.publicsenat.fr/actualites/politique/primaire-de-la-gauche-raphael-glucksmann-plie-le-match-et-remporte-le-scrutin-des-le-premier-tour-avec-66",
 roussel:"https://www.sudradio.fr/la-biographie-et-le-cv-de-fabien-roussel",
 roussel2:"https://www.elyseescope.com/questions/de-bethune-a-l-elysee-le-parcours-de-fabien-roussel",
 retailleau:"https://ground.news/article/he-becomes-a-rider-at-puy-du-fou-a-biography-reveals-bruno-retailleaus-beginnings-alongside-philippe-de-villiers",
 sarkoB:"https://fr.hespress.com/451406-451406.html",
 sarkoByg:"https://www.parismatch.be/actualites/monde/2026/03/17/nicolas-sarkozy-condamne-dans-laffaire-bygmalion-lex-president-francais-devra-bien-purger-sa-peine-de-six-mois-de-prison-DGYWAY3WNZCFRJIKYGKJAFS63U/",
 sarkoL:"https://www.politis.fr/articles/2025/09/decryptage-affaire-libyenne-tout-comprendre-des-condamnations",
 sarkoV:"https://www.parismatch.be/actualites/monde/2026/05/29/est-ce-que-je-vais-y-retourner-nicolas-sarkozy-sadresse-aux-francais-apres-son-proces-en-appel-FCRBEFCUDZD6DGJ2UUWPIYWFVI/",
 zem1:"https://www.lalibre.be/international/europe/2025/09/17/zemmour-definitivement-condamne-pour-racisme-les-lois-nadmettent-pas-que-la-haine-puisse-servir-de-fondement-a-notre-societe-2UQ2WKE7W5HYXJ3SKA2BHBG4YQ/",
 zem2:"https://www.leclubdesjuristes.com/en-bref/la-cour-de-cassation-confirme-deux-condamnations-deric-zemmour-pour-complicite-dinjure-publique-provocation-a-la-haine-et-pour-diffamation-13229/",
 zem3:"https://www.europe1.fr/node/669724",
 riner:"https://lcp.fr/actualites/le-judoka-teddy-riner-annonce-sa-candidature-a-l-election-presidentielle-de-2027-444920",
 riner2:"https://www.lalibre.be/dernieres-depeches/2026/11/09/des-tatamis-a-lelysee-teddy-riner-annonce-sa-candidature-a-la-presidentielle-TN24TXUYZBDHLNYIUW4YHZJEI4/",
 polony:"https://www.publicsenat.fr/actualites/politique/election-presidentielle-2027-qui-sont-les-candidats-declares-ou-presque",
 pacte:"https://www.publicsenat.fr/actualites/politique/pacte-europeen-asile-et-migration-quont-vote-les-eurodeputes-francais",
 rsf:"https://rsf.org/fr/france-sur-cnews-lfi-jusqu-au-bout-de-la-nuit",
 rsf2:"https://rsf.org/fr/pluralisme-en-france-sur-cnews-le-grand-contournement",
 arcomRF:"https://www.lalibre.be/international/europe/2026/06/11/larcom-met-en-demeure-radio-france-pour-sous-representation-du-rn-en-journee-2H3LHVU225HJ7C72HUJZPEWDQ4/",
 arcomCN:"https://www.cbnews.fr/cb/municipales-2026-arcom-fait-bilan-met-demeure-cnews",
 jaures:"https://www.jean-jaures.org/wp-content/uploads/2026/10/Etude_pluralisme_CNews.pdf",
 abro25:"https://datan.fr/votes/legislature-17/vote_2257",
 abroLcp:"https://lcp.fr/actualites/retraites-l-assemblee-approuve-un-texte-des-deputes-communistes-appelant-a-abroger-la",
 retrMI:"https://www.maire-info.com/budget/suspension-de-la-reforme-des-retraites-adoptee-plfss-non-vote-et-maintenant-article-30192",
 casier:"https://casier-politique.fr/",
 pqv:"https://pourquijevote.com/casiers",
 casierMeth:"https://reflets.info/articles/casier-politique-fr-cartographier-les-condamnations-judicaires-des-politiques",
 brigneau:"https://en.wikipedia.org/wiki/Fran%C3%A7ois_Brigneau",
 barthelemy:"https://en.wikipedia.org/wiki/Victor_Barth%C3%A9lemy",
 ehriFN:"https://portal.ehri-project.eu/authorities/ehri_cb-525",
 onHal:"https://halshs.archives-ouvertes.fr/halshs-01709289v1/file/Aux_racines_du_FN_Lhistoire_du_mouvement.pdf",
 jmlpD:"https://www.slate.fr/grand-format/mort-jean-marie-le-pen-front-national-proces-declarations-condamnations-racisme-negationnisme-injure-polemiques-politique-france-justice",
 bardellaJMLP:"https://crif.org/sites/default/fichiers/images/documents/6_arguments_contre_le_rn.pdf",
 lepenCim:"https://www.leclubdesjuristes.com/en-bref/marine-le-pen-definitivement-condamnee-pour-diffamation-envers-la-cimade-13397/",
 lepenElig:"https://lcp.fr/actualites/marine-le-pen-condamnee-par-la-justice-mais-eligible-comment-la-cour-d-appel-de-paris-a",
 lepenBud:"https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f",
 quat:"https://www.publicsenat.fr/actualites/politique/condamnation-d-adrien-quatennens-demander-a-un-elu-de-demissionner-ca-n-existe-pas",
 lfiBud:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-jean-luc-melenchon-table-sur-106-milliards-de-recettes-supplementaires-et-82-milliards-de-depenses-nouvelles-pour-2027",
 retaiChif:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu",
 montaigne:"https://institutmontaigne.org/communiques-de-presse/presidentielle-2027-linstitut-montaigne-devoile-les-reperes-de-montaigne-25-recommandations-pour-la",
 blocsCE:"https://conseil-etat.fr/site/actualites/elections-municipales-2026-le-conseil-d-etat-rejette-les-recours-de-lfi-et-de-l-udr-contre-la-circulaire-attribuant-des-nuances-politiques-pour-l",
 blocsMI:"https://www.maire-info.com/elections/nuancage-doffice-des-listes-aux-elections-municipales-le-retour-des-polemiques-art26-30456",
 blocsVP:"https://www.vie-publique.fr/en-bref/301970-municipales-2026-la-circulaire-pour-lattribution-des-nuances",
 tondel:"https://lcp.fr/actualites/presidentielle-2027-marine-tondelier-prete-a-une-coalition-autour-de-jean-luc-melenchon",
 tondel2:"https://www.parlons-politique.fr/elections/coalition-a-gauche-les-ecologistes-doivent-ils-seffacer-derriere-melenchon-pour-peser-dans-la-presidentielle-de-2027_31502/"
};

/* Groupes à l'Assemblée (clé commune aux 16e et 17e législatures) */
const GRP={LFI:"LFI",RN:"RN",SOC:"PS",REN:"Renaissance",HOR:"Horizons",LR:"LR",GDR:"PCF (GDR)",ECO:"Écologistes",DEM:"MoDem",UDR:"UDR",LIOT:"LIOT"};

/* prog.s : complet | partiel | aucun */
const CANDS=[
{id:"arthaud",nom:"Nathalie Arthaud",sig:"LO",parti:"Lutte ouvrière",statut:"Candidate déclarée",ne:1970,
 form:"Agrégée d'économie et gestion",
 metier:"Professeure d'économie-gestion en lycée, à Aubervilliers",
 monte:"Choisie en 2008 par Lutte ouvrière pour succéder à Arlette Laguiller comme porte-parole et candidate",
 parcours:"Candidate en 2012, 2017 et 2022. Aucun mandat national.",
 partiH:"Organisation trotskiste issue de Voix ouvrière, dissoute par le gouvernement en juin 1968 et reconstituée la même année sous le nom de Lutte ouvrière.",
 equipe:[],prog:{s:"aucun",t:"Pas de programme publié : brochures et dépliant de campagne (3 nov. 2026)"},grp:null,pe:null,
 cond:[],src:[["Liste des candidats (LCP)",SRC.liste],["État des programmes (data.gouv)",SRC.progs]]},
{id:"attal",nom:"Gabriel Attal",sig:"RE",parti:"Renaissance",statut:"Candidat déclaré ; le bloc central n'a pas encore tranché entre ses prétendants",ne:1989,
 form:"École alsacienne (établissement privé parisien), Sciences Po",
 metier:"Aucun métier exercé hors de la politique : conseiller en cabinet ministériel dès 2012",
 monte:"Militant PS dès 2006, conseiller de Marisol Touraine au ministère de la Santé (2012-2017), il rejoint Emmanuel Macron en 2016 et devient député à 28 ans en 2017",
 parcours:"Secrétaire d'État (2018), porte-parole du gouvernement, ministre des Comptes publics puis de l'Éducation, Premier ministre de janvier à septembre 2024. Préside le groupe Ensemble pour la République à l'Assemblée et dirige Renaissance.",
 partiH:"Fondé en avril 2016 par Emmanuel Macron sous le nom En Marche !, devenu La République en marche (2017) puis Renaissance (2022).",
 equipe:[],prog:{s:"partiel",t:"« Mes engagements pour la France — mes chantiers capitaux » (2026)"},grp:"REN",pe:"Renew Europe",
 cond:[],src:[["Liste des candidats (LCP)",SRC.liste],["État des programmes (data.gouv)",SRC.progs]]},
{id:"glucksmann",nom:"Raphaël Glucksmann",sig:"PP",parti:"Place publique, soutenu par le PS",statut:"Désigné le 11 oct. 2026 par la primaire PS-Place publique : 66,17 % au 1er tour, 120 787 votants",ne:1979,
 form:"Sciences Po",
 metier:"Documentariste et essayiste ; conseiller du président géorgien Mikheïl Saakachvili",
 monte:"Fils du philosophe André Glucksmann ; il cofonde Place publique en 2018 et conduit la liste PS-Place publique aux européennes de 2019 et 2024",
 parcours:"Eurodéputé depuis 2019. Vainqueur de la primaire face à Olivier Faure, Ségolène Royal, Jérôme Guedj et Emmanuel Maurel.",
 partiH:"Place publique, fondé en novembre 2018 par Raphaël Glucksmann, Thomas Porcher, Claire Nouvian et Jo Spiegel. La primaire réunissait le PS, Place publique et la GRS.",
 equipe:[["Olivier Faure","Premier secrétaire du PS, battu à la primaire"],["Boris Vallaud","Président du groupe socialiste à l'Assemblée, auteur de l'amendement « taxe Zucman » d'octobre 2025"]],
 prog:{s:"partiel",t:"« Révolution écologique — les 100 premiers jours » (9 nov. 2026) et « Notre vision pour la France, Acte I » (2026)"},grp:"SOC",grpNote:"groupe socialiste, qui soutient sa candidature",pe:"S&D",
 cond:[],src:[["Résultats de la primaire (Euronews)",SRC.primaire],["Adversaires de la primaire",SRC.primaire2],["PS, Place publique et GRS",SRC.primaire3]]},
{id:"lepen",nom:"Marine Le Pen",sig:"RN",parti:"Rassemblement national",statut:"Candidate déclarée le 7 juill. 2026, le jour de sa condamnation en appel ; éligible, ses 15 mois d'inéligibilité ferme étant déjà purgés ; pourvoi en cassation en attente",ne:1968,
 form:"Maîtrise de droit, DEA de droit pénal",
 metier:"Avocate au barreau de Paris (1992-1998)",
 monte:"Fille de Jean-Marie Le Pen, cofondateur et président du Front national de 1972 à 2011 ; elle entre au service juridique du parti en 1998 et lui succède à sa tête en 2011",
 parcours:"Eurodéputée (2004-2017), candidate en 2012, 2017 et 2022 (finaliste en 2017 et 2022), députée du Pas-de-Calais depuis 2017, présidente du groupe RN à l'Assemblée.",
 partiH:["Le Front national est fondé le 5 octobre 1972 à l'initiative d'Ordre nouveau, mouvement d'extrême droite qui en fournit la colonne vertébrale militante ; Jean-Marie Le Pen n'en est d'abord que le président coopté. Rebaptisé Rassemblement national en 2018. Présidents : Jean-Marie Le Pen (1972-2011), Marine Le Pen (2011-2021), Jordan Bardella depuis.",
  "Parmi les fondateurs figurent d'anciens soldats de la Waffen-SS : Pierre Bousquet, trésorier du parti jusqu'en 1981, et Léon Gaultier. La Waffen-SS était la branche armée de la SS, l'organisation du parti nazi d'Adolf Hitler, déclarée organisation criminelle au procès de Nuremberg ; des volontaires français y ont combattu sous l'uniforme allemand, notamment dans la division Charlemagne.",
  "D'autres fondateurs viennent de la collaboration sous le régime de Vichy du maréchal Pétain. François Brigneau, cofondateur, avait rejoint la Milice, force supplétive de Vichy qui traquait résistants et Juifs ; il est interné à la Libération. Victor Barthélemy, ancien secrétaire général du Parti populaire français de Jacques Doriot, principal parti de la collaboration avec l'Allemagne nazie, s'était réfugié à Sigmaringen avec les derniers fidèles de Vichy avant d'être emprisonné ; c'est lui qui organise l'appareil du FN.",
  "Le RN met en avant sa rupture avec cette histoire : exclusion de Jean-Marie Le Pen en 2015 après de nouveaux propos sur les chambres à gaz, changement de nom en 2018. En novembre 2023, Jordan Bardella a déclaré ne pas croire que Jean-Marie Le Pen était antisémite."],
 equipe:[["Jordan Bardella","Président du RN, eurodéputé ; candidat si elle était empêchée"],["Jean-Philippe Tanguy","Député, porte les amendements budgétaires du groupe (TVA sur l'énergie)"]],
 prog:{s:"aucun",t:"Pas de programme 2027 publié : positions tirées des « 22 mesures » de 2022 et du contre-budget du groupe RN (oct. 2025)"},grp:"RN",grpNote:"allié au groupe UDR d'Éric Ciotti",pe:"Patriotes pour l'Europe",
 cond:[],
 src:[["Candidature et pourvoi",SRC.lepenCand],["Éligible malgré la condamnation en appel (LCP)",SRC.lepenElig],["Ordre nouveau, colonne vertébrale du FN (HAL)",SRC.onHal],["Fondateurs du FN (EHRI)",SRC.ehriFN],["François Brigneau et la Milice",SRC.brigneau],["Victor Barthélemy et le PPF",SRC.barthelemy],["Bardella sur Jean-Marie Le Pen (cité par le CRIF)",SRC.bardellaJMLP],["Peine d'inéligibilité en appel",SRC.lepenIneli],["Calendrier de la cassation",SRC.lepenCass],["Fondation du FN (RTBF)",SRC.fnFond],["Pierre Bousquet",SRC.bousquet],["Bardella en recours",SRC.bardella]]},
{id:"lisnard",nom:"David Lisnard",sig:"NE",parti:"Nouvelle Énergie",statut:"Candidat déclaré ; la droite n'a pas encore tranché entre ses prétendants",ne:1969,
 monte:"Élu local à Cannes",
 parcours:"Maire de Cannes depuis 2014, président de l'Association des maires de France depuis 2021.",
 partiH:"Nouvelle Énergie, mouvement fondé par David Lisnard.",
 equipe:[],prog:{s:"complet",t:"« Le programme de Nouvelle Énergie pour 2027 » (174 mesures)"},grp:null,pe:null,
 cond:[],src:[["Liste des candidats (LCP)",SRC.liste],["État des programmes (data.gouv)",SRC.progs]]},
{id:"melenchon",nom:"Jean-Luc Mélenchon",sig:"LFI",parti:"La France insoumise",statut:"Candidat déclaré le 3 mai 2026",ne:1951,
 form:"Licence de philosophie et de lettres modernes (Besançon)",
 metier:"Correcteur d'imprimerie, professeur de lettres en lycée professionnel, journaliste en presse locale",
 monte:"Engagé au PS dans l'Essonne à la fin des années 1970 auprès de Claude Germon, maire de Massy ; sénateur à 35 ans (1986)",
 parcours:"Ministre de l'Enseignement professionnel (2000-2002). Quitte le PS en 2008, fonde le Parti de gauche puis La France insoumise (2016). Candidat en 2012, 2017 et 2022 (21,95 %).",
 partiH:"Fondée en février 2016 par Jean-Luc Mélenchon, après le Parti de gauche (2009) et le Front de gauche (2009-2016).",
 equipe:[["Clémence Guetté et Hadrien Clouet","Députés, ont mené la mise à jour du programme 2027"],["Manuel Bompard","Coordinateur national de LFI"],["Mathilde Panot","Présidente du groupe à l'Assemblée"],["Institut La Boétie","Institut de formation et de réflexion du mouvement"]],
 appuis:"Pour cette édition : 24 000 contributions citoyennes et une trentaine d'auditions d'experts, selon le dossier de presse.",
 prog:{s:"complet",t:"« L'Avenir en commun », 5e édition (6 nov. 2026), 1 069 mesures selon LFI",u:"https://melenchon2027.fr/programme/livre"},grp:"LFI",pe:"La Gauche",
 cond:[],
 src:[["Candidature (LCP)",SRC.melCand],["Mise à jour du programme (Politis)",SRC.politis],["Dossier de presse du programme",SRC.dossier]]},
{id:"philippe",nom:"Édouard Philippe",sig:"HOR",parti:"Horizons",statut:"Candidat déclaré depuis 2024 ; le bloc central n'a pas encore tranché entre ses prétendants",ne:1970,
 form:"Sciences Po, ENA",
 metier:"Membre du Conseil d'État ; avocat d'affaires (2004-2007) ; directeur des affaires publiques d'Areva (2007-2010)",
 monte:"Protégé d'Antoine Rufenacht, maire du Havre, et proche d'Alain Juppé à l'UMP",
 parcours:"Maire du Havre (2010-2017, puis depuis 2020), député (2012-2017), Premier ministre (2017-2020).",
 partiH:"Horizons, fondé en octobre 2021 par Édouard Philippe.",
 equipe:[["Christophe Béchu","Maire d'Angers, ancien ministre"]],
 prog:{s:"partiel",t:"« Le programme — Avec Édouard 2027 », en cours d'écriture (version du 20 nov. 2026)"},grp:"HOR",pe:"Renew Europe",
 cond:[],src:[["Liste des candidats (LCP)",SRC.liste],["État des programmes (data.gouv)",SRC.progs]]},
{id:"polony",nom:"Natacha Polony",sig:"NP",parti:"Sans parti connu",statut:"Candidate déclarée le 14 oct. 2026 sur France Inter",ne:1975,
 form:"Agrégée de lettres modernes",
 metier:"Journaliste et essayiste, ancienne directrice de la rédaction de Marianne",
 monte:"Notoriété acquise dans la presse, à la radio et à la télévision",
 parcours:"Aucun mandat électif.",
 equipe:[],prog:{s:"aucun",t:"Pas de programme : positions données en interview (Sud Radio, sept.-oct. 2026)"},grp:null,pe:null,
 cond:[],src:[["Déclaration de candidature",SRC.polony],["État des programmes (data.gouv)",SRC.progs]]},
{id:"retailleau",nom:"Bruno Retailleau",sig:"LR",parti:"Les Républicains",statut:"Candidat déclaré ; la droite n'a pas encore tranché entre ses prétendants",ne:1960,
 metier:"Débute au Puy du Fou aux côtés de Philippe de Villiers, notamment comme cavalier",
 monte:"Formé dans l'entourage de Philippe de Villiers en Vendée",
 parcours:"Sénateur de Vendée depuis 2004, président du conseil départemental de Vendée (2010-2015), président du groupe LR au Sénat, ministre de l'Intérieur (sept. 2024-oct. 2025), président de LR depuis mai 2025.",
 partiH:"UMP fondée en 2002 autour de Jacques Chirac, renommée Les Républicains en 2015 sous la présidence de Nicolas Sarkozy.",
 equipe:[["Laurent Wauquiez","Président du groupe Droite républicaine à l'Assemblée"],["François-Xavier Bellamy","Eurodéputé"]],
 prog:{s:"partiel",t:"« Mon projet pour la France » et livrets thématiques (2026)"},grp:"LR",pe:"PPE",
 cond:[],
 src:[["Débuts au Puy du Fou",SRC.retailleau],["Bygmalion",SRC.sarkoByg],["Affaire libyenne (1re instance)",SRC.sarkoL]]},
{id:"riner",nom:"Teddy Riner",sig:"TR",parti:"Sans parti",statut:"Candidat déclaré le 9 nov. 2026, « ni de droite ni de gauche »",ne:1989,
 metier:"Judoka : quintuple champion olympique",
 monte:"Notoriété sportive ; aucune structure politique connue",
 parcours:"Aucun mandat, aucun parti, aucune équipe publique connue.",
 equipe:[],prog:{s:"aucun",t:"Pas de programme. Deux intentions en interview (Le Parisien, 9 nov. 2026) : réformer les retraites « car le système actuel ne tient pas », « augmenter le salaire net » en allégeant les charges"},grp:null,pe:null,
 cond:[],src:[["Annonce de candidature (LCP)",SRC.riner],["Premières positions (AFP)",SRC.riner2]]},
{id:"roussel",nom:"Fabien Roussel",sig:"PCF",parti:"Parti communiste français",statut:"Candidat officiel du PCF depuis le 6 sept. 2026",ne:1969,
 metier:"Journaliste reporter d'images",
 monte:"Succède en 2017 à Alain Bocquet, figure communiste du Nord, dans sa circonscription",
 parcours:"Député du Nord (2017-2024), secrétaire national du PCF depuis 2018, candidat en 2022 (2,28 %), maire de Saint-Amand-les-Eaux.",
 partiH:"Parti communiste français, né au congrès de Tours en décembre 1920.",
 equipe:[["Ian Brossat","Sénateur, porte-parole du PCF"]],
 prog:{s:"aucun",t:"Pas de programme 2027 : livre de 2022 (« La France des jours heureux ») et discours de 2026"},grp:"GDR",grpNote:"groupe GDR, où siègent les députés communistes",pe:null,
 cond:[],src:[["Biographie (Sud Radio)",SRC.roussel],["Parcours de journaliste",SRC.roussel2]]},
{id:"tondelier",nom:"Marine Tondelier",sig:"ÉCO",parti:"Les Écologistes",statut:"Toujours candidate : s'est dite prête le 18 nov. à « une coalition autour de la candidature de Jean-Luc Mélenchon », sous conditions ; les adhérents tranchent du 10 au 13 déc. 2026",ne:1986,
 monte:"Conseillère municipale d'opposition à Hénin-Beaumont face au RN, secrétaire nationale des Écologistes depuis décembre 2022",
 partiH:"Les Verts (1984), devenus Europe Écologie Les Verts (2010) puis Les Écologistes (2023).",
 equipe:[],prog:{s:"complet",t:"« Pour une prospérité écologique » (13 juill. 2026, 218 mesures)"},grp:"ECO",pe:"Verts/ALE",
 cond:[],src:[["Coalition autour de Mélenchon : « prête », sous conditions (LCP, 18 nov.)",SRC.tondel],["Ouverture, pas encore un retrait",SRC.tondel2],["Liste des candidats (LCP)",SRC.liste],["État des programmes (data.gouv)",SRC.progs]]},
{id:"villepin",nom:"Dominique de Villepin",sig:"LFH",parti:"La France humaniste",statut:"Candidature officialisée le 20 nov. 2026",ne:1953,
 form:"ENA",
 metier:"Diplomate de carrière ; avocat depuis 2008",
 monte:"Collaborateur de Jacques Chirac, secrétaire général de l'Élysée (1995-2002)",
 parcours:"Ministre des Affaires étrangères (2002-2004, discours à l'ONU contre la guerre en Irak), de l'Intérieur, Premier ministre (2005-2007). Jamais élu.",
 partiH:"La France humaniste, parti fondé par Dominique de Villepin en 2025.",
 equipe:[],prog:{s:"complet",t:"« Réussir à nouveau » (20 nov. 2026, 258 propositions annoncées)"},grp:null,pe:null,
 cond:[],src:[["Liste des candidats (LCP)",SRC.liste],["État des programmes (data.gouv)",SRC.progs]]},
{id:"zemmour",nom:"Éric Zemmour",sig:"REC",parti:"Reconquête",statut:"Candidat déclaré",ne:1958,
 form:"Sciences Po",
 metier:"Journaliste politique (Le Quotidien de Paris, Le Figaro), chroniqueur à la radio et à la télévision",
 monte:"Notoriété médiatique, notamment comme chroniqueur sur CNews (« Face à l'info », 2019-2021)",
 parcours:"Fonde Reconquête en 2021, candidat en 2022 (7,07 %). Aucun mandat électif.",
 partiH:"Reconquête, fondé par Éric Zemmour en décembre 2021.",
 equipe:[["Sarah Knafo","Eurodéputée Reconquête"]],
 prog:{s:"aucun",t:"Pas de programme 2027 : programme des européennes 2024 et déclarations"},grp:null,pe:"Europe des nations souveraines",
 cond:[],
 src:[["Liste des candidats (LCP)",SRC.liste]]}
];
const OTHERS=[
 ["Anasse Kazib","Révolution permanente","aucun","eg"],["Selma Labib","NPA-Révolutionnaires","aucun","eg"],
 ["Juan Branco","Les Ruches","complet",""],["Clara Egger","Solution démocratique","complet",""],["Antoine Mikolajczak","Équinoxe","partiel",""],
 ["Jean Lassalle","Résistons","",""],["Mira Markovic","Parti animaliste","",""],["Francis Lalanne","France Libre","aucun",""],
 ["François Asselineau","UPR","aucun",""],["Nicolas Dupont-Aignan","Debout la France","partiel",""],["Florian Philippot","Les Patriotes","partiel","ed"]];

/* Positions par thème : [texte, source, niveau (v/o/r/g/n), raison] */
const THEMES=[
 {id:"salaires",t:"Salaires & pouvoir d'achat",src:SRC.vEco,votes:["smic22","marges25","tva26"]},
 {id:"retraites",t:"Retraites",src:SRC.vRet,votes:["abro25","retr25"]},
 {id:"impots",t:"Équité de l'impôt",src:SRC.vEco,votes:["ir24","zucman25"]},
 {id:"sante",t:"Santé",src:SRC.vSan,votes:["soin25","mourir26"]},
 {id:"climat",t:"Climat & énergie",src:SRC.vCli,votes:["duplomb25","zfe25"]},
 {id:"immigration",t:"Immigration",src:SRC.vImm,votes:["immig23","sol25","alg25","pacte24"]},
 {id:"securite",t:"Sécurité & justice",src:SRC.vSec,votes:["legdef26"]},
 {id:"europe",t:"Europe & défense",src:SRC.vEur,votes:[],neutral:1}];
const NOM="Aucune mesure relevée sur ce thème";
const POS={
salaires:{
 melenchon:["Smic à 1 700 € net dès l'élection ; salaires indexés sur l'inflation, privé et public","L'Avenir en commun, nov. 2026","v","Hausse directe des bas salaires"],
 lepen:["TVA ramenée de 20 % à 5,5 % sur l'électricité, le gaz et les carburants","« 22 mesures » 2022 ; amendements RN nov. 2026","v","Baisse des factures pour tous les ménages"],
 glucksmann:["Smic à 1 600 € net dans les deux ans","Place publique, « Acte I », 2026","v","Hausse des bas salaires, plus lente"],
 attal:["+250 € net par mois au salaire médian dès 2027, en supprimant des cotisations sur le travail","« Mes chantiers capitaux », 2026","o","Plus de net, mais moins de recettes pour la protection sociale"],
 philippe:["Temps de travail fixé par chaque entreprise ; plus de cotisation patronale au-delà de la 37e heure","Site de campagne, « Pour une France plus prospère »","r","Affaiblit le cadre collectif du temps de travail"],
 retailleau:["Plus de cotisations au-delà de 1 623 h par an ; « RIA Socle » de 300 € par mois pour les moins de 65 ans sans revenu, +250 € sous conditions","Livret « Le travail gagnant », 2026","o","550 € au maximum, contre 651,69 € pour le RSA aujourd'hui ; articulation non précisée"],
 zemmour:[NOM,"","g",""],
 roussel:["Carburant bloqué à 1,60 € le litre ; 32 heures sans perte de salaire (2022)","Tract 2026 ; « La France des jours heureux », 2022","v","Baisse des dépenses contraintes"],
 villepin:["200 Md€ de cotisations transférés vers une CSG universelle : +200 € net par mois en moyenne, +100 € au Smic","« Projet France 2027 », 2026","o","Plus de net pour les salariés, mais la CSG pèse aussi sur les retraites"],
 tondelier:["Salaire minimum à 2 000 € brut dès 2027","Programme des Écologistes, juill. 2026","v","Hausse directe des bas salaires"],
 lisnard:["Mesures centrées sur les impôts de production des entreprises","Programme Nouvelle Énergie, 2026","g","Pas de mesure directe sur les salaires relevée"],
 arthaud:["Smic à 2 200 € ; salaires, allocations et pensions indexés sur les prix","Dépliant de campagne, 3 nov. 2026","v","Hausse directe des revenus"],
 riner:["« Augmenter le salaire net » en allégeant les charges, sans chiffre","Le Parisien, 9 nov. 2026","g","Trop vague pour être évalué"],
 polony:["« Taxe flottante » sur les carburants, qui baisse quand les prix montent","Sud Radio, 15 sept. 2026","o","Déclaration d'interview, pas un programme"]},
retraites:{
 melenchon:["Abroger les 64 ans, puis retraite à 60 ans à taux plein pour 40 annuités ; aucune pension de carrière complète sous le Smic","L'Avenir en commun, nov. 2026","v","Partir plus tôt, pensions plancher relevées"],
 lepen:["Refuser tout recul de l'âge de départ ; pensions indexées sur l'inflation ; minimum vieillesse à 1 000 €","« 22 mesures », 2022","v","Pas de recul de l'âge. Le minimum vieillesse actuel (1 043,59 €) dépasse déjà ce chiffre de 2022"],
 glucksmann:["Pensions décentes, pénibilité et carrières hachées mieux prises en compte, départ à 60 ans possible pour certains","Place publique, « Acte I », 2026","o","Pas d'âge légal annoncé"],
 attal:["Pilier de capitalisation ; 1 000 € versés par l'État à chaque naissance sur un plan d'épargne retraite","attalpresident.fr, 2026","o","Une part du risque passe à l'épargne individuelle"],
 philippe:["Départ à 65 ans et 45 ans de cotisation, en moins de dix ans","Site de campagne, « Pour une France plus prospère »","r","Travailler plus longtemps pour tous"],
 retailleau:["Exonération de cotisations pour qui a tous ses trimestres avant l'âge légal ; cumul emploi-retraite rénové","Brochures LR, janv.-févr. 2026","o","Pas de position sur l'âge légal relevée"],
 zemmour:[NOM,"","g",""],
 roussel:["Retraite à 60 ans à taux plein (2022)","« La France des jours heureux », 2022","v","Partir plus tôt"],
 villepin:["Hausse progressive de la CSG, retraites comprises, pour financer la protection sociale","« Projet France 2027 », 2026","o","Pèse sur une partie des retraités"],
 tondelier:["Abroger les 64 ans, revenir à 62 ans, viser 60 ans pour les carrières précoces et pénibles","Programme des Écologistes, juill. 2026","v","Partir plus tôt"],
 lisnard:["Âge légal à 65 ans ; minimum vieillesse à 1 000 €","Programme Nouvelle Énergie, 2026","r","Travailler plus longtemps pour tous"],
 arthaud:["Hausse importante des pensions, indexées sur les prix","Brochure de campagne, 2026","v","Hausse directe des revenus"],
 riner:["Réformer les retraites « car le système actuel ne tient pas », sans détail","Le Parisien, 9 nov. 2026","g","Trop vague pour être évalué"],
 polony:[NOM,"","g",""]},
impots:{
 melenchon:["Impôt sur le revenu à 14 tranches, ISF rétabli, impôt minimum de 2 % sur les patrimoines de plus de 100 M€","L'Avenir en commun, nov. 2026","v","Plus progressif : les plus riches paient plus"],
 lepen:["Pas de mesure fiscale 2027 relevée, hors TVA sur l'énergie","","g",""],
 glucksmann:["Rééquilibrer la taxation entre travail, capital et héritage, sans chiffre","Place publique, 2026","o","Orientation sans détail"],
 attal:["Baisser de 2 Md€ les impôts des classes moyennes","Comparateur Ifrap, 2026","v","Baisse ciblée sur les revenus moyens"],
 philippe:["50 Md€ de baisse des impôts de production, financée par 50 Md€ d'aides aux entreprises en moins","Site de campagne","o","Concerne les entreprises ; effet indirect sur les ménages"],
 retailleau:["Allègement d'environ 15 Md€ de la fiscalité de production","Brochures LR, 2026","o","Concerne les entreprises ; effet indirect sur les ménages"],
 zemmour:[NOM,"","g",""],
 roussel:[NOM,"","g",""],
 villepin:["Impôt unique et fortement progressif sur le patrimoine des 1 % les plus aisés, dès 2,2 M€","« Projet France 2027 », 2026","v","Plus progressif : les plus riches paient plus"],
 tondelier:[NOM,"","g",""],
 lisnard:["Suppression de la C3S et, le cas échéant, de la CVAE (11,5 Md€)","Programme Nouvelle Énergie, 2026","o","Concerne les entreprises ; effet indirect sur les ménages"],
 arthaud:["Réquisitionner les profits des compagnies pétrolières et d'armement pour les services publics","Comparateur Ifrap, 2026","v","Financement des services publics par les profits"],
 riner:[NOM,"","g",""],polony:[NOM,"","g",""]},
sante:{
 melenchon:["« 100 % Sécu » : soins prescrits remboursés à 100 % ; hôpital sorti de la T2A","L'Avenir en commun, nov. 2026","v","Fin du reste à charge"],
 lepen:["Plan d'urgence de 20 Md€ ; arrêt des fermetures de lits et de maternités (2022)","« 22 mesures », 2022","v","Plus de moyens pour l'hôpital"],
 glucksmann:["Projets territoriaux de santé ; financement pluriannuel sans T2A","Place publique, « Acte I », 2026","v","Plus de moyens pour l'hôpital"],
 attal:["Un assistant médical à IA pour chaque Français, en appui aux médecins","attalpresident.fr, 2026","o","Effet incertain sur l'accès aux soins"],
 philippe:["Stabiliser les dépenses de santé en dépensant mieux (prévention, innovation)","Site de campagne","o","Risque de restrictions selon la mise en œuvre"],
 retailleau:["Entraîner des IA médicales françaises sur les données de santé nationales","Livret LR « L'IA au service des Français », 2026","o","Effet incertain sur l'accès aux soins"],
 zemmour:["1 000 médecins salariés par l'État en 5 ans ; services de proximité dans les déserts médicaux (2022)","Programme présidentiel 2022","v","Plus de médecins dans les zones sous-dotées"],
 roussel:["Viser le 100 % Sécurité sociale ; pôle public du médicament","« Lettre aux soignants », 2026","v","Fin du reste à charge"],
 villepin:["Branche autonomie à part entière ; stocks stratégiques de médicaments","« Projet France 2027 », 2026","v","Plus de protection"],
 tondelier:["2 000 centres de santé d'ici 2030 ; sortie progressive des PFAS et perturbateurs endocriniens","Programme des Écologistes, juill. 2026","v","Accès aux soins et santé environnementale"],
 lisnard:["Doubler les étudiants en médecine d'ici 2030 ; supprimer les ARS au profit des préfets","Programme Nouvelle Énergie, 2026","v","Plus de médecins à terme"],
 arthaud:["Levée des brevets sur les vaccins (2022)","Brochure, 2022","v","Accès aux traitements"],
 riner:[NOM,"","g",""],polony:[NOM,"","g",""]},
climat:{
 melenchon:["−65 % d'émissions d'ici 2033 ; 100 % renouvelables au plus tard en 2060 ; sortie des fossiles avant 2050","L'Avenir en commun, nov. 2026","v","Baisse des émissions"],
 lepen:["Arrêter l'éolien et démanteler progressivement les parcs ; relancer nucléaire et hydraulique (2022)","« 22 mesures », 2022","o","Énergies bas carbone, mais démantèlement de capacités existantes"],
 glucksmann:["État d'urgence écologique dans la Constitution ; 200 Md€ d'argent public sur le quinquennat","« Révolution écologique », 9 nov. 2026","v","Baisse des émissions"],
 attal:["Tripler le rythme de baisse des émissions ; « plan Messmer II » nucléaire","« Mes chantiers capitaux », 2026","v","Baisse des émissions"],
 philippe:["8 réacteurs EPR de plus ; prix du carbone aux frontières de l'UE","Site de campagne","v","Électricité bas carbone"],
 retailleau:["Réacteurs prolongés jusqu'à 80 ans ; jusqu'à 8 réacteurs de plus","« Mon projet pour la France », 2026","v","Électricité bas carbone"],
 zemmour:["Supprimer l'interdiction des voitures thermiques neuves en 2035 ; fin des financements publics de l'éolien (2024)","Programme européennes 2024","r","Plus d'émissions"],
 roussel:["−30 % sur les tarifs de l'électricité et du gaz ; transports publics gratuits","Congrès du PCF, juill. 2026","v","Baisse des factures, report vers les transports publics"],
 villepin:["Prix de l'électricité aligné sur le coût du nucléaire (−15 %) ; EPR2 et éolien en mer","« Projet France 2027 », 2026","v","Baisse des factures, électricité bas carbone"],
 tondelier:["Moratoire sur les méga-bassines ; 110 km/h sur autoroute pour les véhicules thermiques","Programme des Écologistes, juill. 2026","v","Baisse des émissions, partage de l'eau"],
 lisnard:["Réacteurs prolongés jusqu'à 60 ans, mini-réacteurs ; renouvelables dans le droit commun","Programme Nouvelle Énergie, 2026","v","Électricité bas carbone"],
 arthaud:["Données publiques quotidiennes sur les rejets industriels ; transports gratuits (2022)","Brochure, 2022","v","Transparence sur les pollutions"],
 riner:[NOM,"","g",""],polony:[NOM,"","g",""]},
immigration:{
 melenchon:["Droit du sol intégral ; carte de séjour de 10 ans ; régularisation des travailleurs sans papiers","L'Avenir en commun, nov. 2026","v","Étend des droits"],
 lepen:["Supprimer le droit du sol ; fin de l'accord franco-algérien de 1968","« 22 mesures » 2022 ; contre-budget RN 2025","r","Restreint des droits"],
 glucksmann:["Force européenne de sauvetage en mer ; fin du système de Dublin","Place publique, « Acte I », 2026","v","Protège des personnes"],
 attal:["Refoulements aux frontières (réforme de Schengen) ; regroupement familial durci ; « préférence travail »","Entretien au JDD et « Mes chantiers capitaux », 2026","r","Restreint des droits"],
 philippe:["Diviser par deux l'immigration ; dénoncer l'accord de 1968 avec l'Algérie","Site de campagne, « Pour une France plus sûre »","r","Restreint des droits"],
 retailleau:["Supprimer le droit du sol ; 5 ans de carence pour les prestations ; supprimer l'AME","« Mon projet pour la France », 2026","r","Restreint des droits, dont l'accès aux soins"],
 zemmour:["Renvoyer les étrangers délinquants et détenus","Déclarations, 17 sept. 2026","o","Déclarations ; dépend des garanties prévues"],
 roussel:["Accueil « humain » et dispositif pour les mineurs non accompagnés (2022)","« La France des jours heureux », 2022","v","Protège des personnes"],
 villepin:["Accueil conditionné à l'acceptation des retours ; intégration par la langue et la formation","« Projet France 2027 », 2026","o","Mesures dans les deux sens"],
 tondelier:["Droits fondamentaux des exilés (école, santé, hébergement) ; droit du sol sans condition sur les parents","Programme des Écologistes, juill. 2026","v","Étend des droits"],
 lisnard:["Revenir sur l'accord de 1968 ; diviser par huit les titres de séjour délivrés","Programme Nouvelle Énergie, 2026","r","Restreint des droits"],
 arthaud:["Régulariser tous les sans-papiers ; liberté de circulation","Brochure de campagne, juin 2026","v","Étend des droits"],
 riner:[NOM,"","g",""],
 polony:["Faire quitter le territoire aux étrangers qui enfreignent les règles","Sud Radio, 15 sept. 2026","o","Déclaration ; dépend des garanties prévues"]},
securite:{
 melenchon:["Police de proximité ; LBD, tasers et grenades interdits au maintien de l'ordre","L'Avenir en commun, nov. 2026","v","Protège les libertés publiques"],
 lepen:["Peines planchers ; perpétuité réelle (2022)","« 22 mesures », 2022","o","Durcissement des peines, effet débattu"],
 glucksmann:["Police de proximité tournée vers la prévention ; lutte contre le narcotrafic et le blanchiment","Place publique, « Acte I », 2026","v","Sécurité du quotidien"],
 attal:["Perpétuité réelle pour les violeurs en série ; 3 000 magistrats et greffiers","« Mes chantiers capitaux », 2026","v","Protège les victimes, justice plus rapide"],
 philippe:["Peines planchers ; « état d'urgence narco » avec reconnaissance faciale ciblée","Site de campagne, « Pour une France plus sûre »","r","Surveillance biométrique de l'espace public"],
 retailleau:["Cybersécurité (« Vauban numérique ») ; Viginum renforcé contre la désinformation","Livret LR, 2026","o","Pas de mesure police ou justice relevée"],
 zemmour:["Coordination européenne antidrogue (2024)","Programme européennes 2024","o","Effet incertain"],
 roussel:["Inéligibilité des élus condamnés pour violences sexistes ; centres d'accueil pour les victimes (2022)","« La France des jours heureux », 2022","v","Protège les victimes"],
 villepin:["Réserve citoyenne ; contrats avec les communes pour la police municipale","« Projet France 2027 », 2026","o","Effet incertain"],
 tondelier:["9 000 magistrats et 10 000 greffiers sur dix ans ; cannabis légalisé et encadré","Programme des Écologistes, juill. 2026","v","Justice plus rapide"],
 lisnard:["Fin des réductions de peine automatiques ; peines planchers ; majorité pénale à 16 ans","Programme Nouvelle Énergie, 2026","r","Réduit les protections des mineurs"],
 arthaud:[NOM,"","g",""],riner:[NOM,"","g",""],
 polony:["Centres éducatifs fermés pour les jeunes en décrochage","Sud Radio, 14 oct. 2026","o","Déclaration ; effet incertain"]},
europe:{
 melenchon:["Rester dans l'UE et l'euro mais désobéir aux règles bloquantes ; suspendre la règle des 3 % de déficit","L'Avenir en commun, nov. 2026","n",""],
 lepen:["Défense à 55 Md€ ; baisse durable de la fiscalité des carburants et abandon du marché carbone ETS2","« 22 mesures » 2022 ; communiqué RN sept. 2026","n",""],
 glucksmann:["Fonds européen de défense de 500 Md€ par emprunt commun ; dissuasion française étendue à l'UE","Place publique, « Acte I », 2026","n",""],
 attal:["« États-Unis d'Europe » par un référendum européen simultané","Discours sur l'Europe, 2026","n",""],
 philippe:["Protéger le marché européen face à la Chine ; achever le marché unique","Site de campagne","n",""],
 retailleau:["Clauses de réciprocité dans tous les accords commerciaux ; taxe carbone aux frontières étendue","Livret « Produire plus », 2026","n",""],
 zemmour:["Droit national au-dessus du droit européen ; supprimer la Commission européenne (2024)","Programme européennes 2024","n",""],
 roussel:["Quitter l'OTAN ; signer le traité d'interdiction des armes nucléaires (2022)","« La France des jours heureux », 2022","n",""],
 villepin:["Pause dans l'unification européenne ; « une voix par pays »","« Projet France 2027 », 2026","n",""],
 tondelier:["Budget de l'UE à 2 % du PIB européen en 2035 ; arrêt immédiat des importations de gaz et d'uranium russes","Programme des Écologistes, juill. 2026","n",""],
 lisnard:["Traité de démocratisation de l'Europe ; référendum citoyen en cas de blocage","Nouvelle Énergie, 2026","n",""],
 arthaud:["Contrôle des travailleurs sur les comptes des industriels de l'armement","Brochure, sept. 2025","n",""],
 riner:[NOM,"","g",""],
 polony:["Pression des États sur la BCE contre la hausse des taux","Sud Radio, 15 sept. 2026","n",""]}
};

/* Votes. pos : position majoritaire du groupe (P pour, C contre, A abstention, N non votant).
   good : position conforme à la grille « favorable au plus grand nombre » (null = non coloré). */
const VOTES=[
 {id:"smic22",t:"Smic à 1 500 € net",d:"20 juill. 2022",ch:"Assemblée",res:"Rejeté : 121 pour, 257 contre",aut:"Clémence Guetté (LFI)",u:"https://datan.fr/votes/legislature-16/vote_43",good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",REN:"C",DEM:"C",HOR:"C",LR:"C",RN:"C"}},
 {id:"marges25",t:"Plafonner les marges de la grande distribution sur l'alimentation",d:"17 mars 2025",ch:"Assemblée",res:"Rejeté : 43 pour, 44 abstentions, 46 contre",aut:"Manon Meunier (LFI)",u:"https://datan.fr/votes/legislature-17/vote_1020",good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",RN:"A",REN:"C",LR:"C",DEM:"C",HOR:"C",LIOT:"C",UDR:"C"}},
 {id:"tva26",t:"TVA à 5,5 % sur l'électricité",d:"2 nov. 2026",ch:"Assemblée",res:"Rejeté : 26 pour, 4 abstentions, 26 contre (56 votants)",aut:"Jean-Philippe Tanguy (RN)",u:"https://datan.fr/votes/legislature-17/vote_9489",good:"P",
  pos:{RN:"P",UDR:"P",REN:"C",SOC:"C",LR:"C",ECO:"C",DEM:"C",LFI:"A",HOR:"A",GDR:"A"}},
 {id:"abro25",s:"Abroger les 64 ans (résolution)",t:"Abroger les 64 ans : résolution sans valeur contraignante",d:"5 juin 2025",ch:"Assemblée",res:"Adoptée : 198 pour, 35 contre",aut:"Groupe communiste (GDR)",u:SRC.abro25,good:"P",
  pos:{LFI:"P",RN:"P",SOC:"P",ECO:"P",GDR:"P",LIOT:"P",REN:"C",DEM:"C",HOR:"C",LR:"C",UDR:"C"},
  note:"Premier vote de l'hémicycle sur les 64 ans. Texte symbolique : la plupart des députés du socle gouvernemental n'ont pas pris part au vote."},
 {id:"retr25",s:"Suspendre la réforme",t:"Suspendre la réforme des retraites jusqu'au 1er janvier 2028",d:"12 nov. 2025",ch:"Assemblée",res:"Adopté : 255 pour, 104 abstentions, 146 contre",aut:"Gouvernement Lecornu, à la demande du PS",u:"https://datan.fr/votes/legislature-17/vote_3684",good:"P",
  pos:{RN:"P",SOC:"P",ECO:"P",LIOT:"P",REN:"A",DEM:"A",LFI:"C",LR:"C",HOR:"C",GDR:"C",UDR:"C"},ins:["LFI","GDR"],insU:SRC.retrMI,
  note:"LFI et les communistes ont voté contre ce qu'ils appelaient un simple « décalage », en réclamant l'abrogation, qu'ils avaient votée le 5 juin 2025 : leur « contre » est affiché sans couleur et n'est pas compté au baromètre (règle « contre jugé insuffisant »)."},
 {id:"ir24",t:"Impôt sur le revenu à 14 tranches",d:"22 oct. 2024",ch:"Assemblée",res:"Rejeté : 77 pour, 106 contre",aut:"Aurélien Le Coq (LFI)",u:"https://datan.fr/votes/legislature-17/vote_10",good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",RN:"C",REN:"C",LR:"C",DEM:"C",HOR:"C",LIOT:"C",UDR:"C"}},
 {id:"zucman25",t:"Taxe Zucman : 2 % sur les patrimoines de plus de 100 M€",d:"31 oct. 2025",ch:"Assemblée",res:"Rejeté : 172 pour, 228 contre",aut:"Boris Vallaud (PS)",u:"https://datan.fr/votes/legislature-17/vote_3300",good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",RN:"C",REN:"C",LR:"C",DEM:"C",HOR:"C",UDR:"C"}},
 {id:"soin25",t:"Nombre minimum de soignants par patient hospitalisé",d:"23 janv. 2025",ch:"Assemblée",res:"Adopté : 138 pour, 70 abstentions, 3 contre",aut:"Texte venu du Sénat (groupe socialiste)",u:"https://datan.fr/votes/legislature-17/vote_600",good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",LIOT:"P",LR:"P",RN:"A",REN:"A",DEM:"A",HOR:"A",UDR:"A"}},
 {id:"mourir26",t:"Droit à l'aide à mourir (lecture définitive)",d:"15 juill. 2026",ch:"Assemblée",res:"Adopté : 291 pour, 29 abstentions, 241 contre",aut:"Olivier Falorni (MoDem)",u:"https://datan.fr/votes/legislature-17/vote_8280",good:null,
  pos:{REN:"P",LFI:"P",SOC:"P",ECO:"P",DEM:"P",LIOT:"P",GDR:"P",RN:"C",LR:"C",HOR:"C",UDR:"C"},note:"Question de conscience : non colorée."},
 {id:"duplomb25",t:"Loi Duplomb, dont la réautorisation dérogatoire d'un néonicotinoïde (acétamipride)",d:"8 juill. 2025",ch:"Assemblée",res:"Adopté : 316 pour, 25 abstentions, 223 contre",aut:"Laurent Duplomb (sénateur LR)",u:"https://datan.fr/votes/legislature-17/vote_2957",good:"C",
  pos:{RN:"P",REN:"P",LR:"P",DEM:"P",HOR:"P",LIOT:"P",UDR:"P",LFI:"C",SOC:"C",ECO:"C",GDR:"C"}},
 {id:"zfe25",t:"Supprimer les zones à faibles émissions (ZFE)",d:"28 mai 2025",ch:"Assemblée",res:"Adopté : 98 pour, 6 abstentions, 51 contre",aut:"Amendement RN et LR (Pierre Meurin, RN)",u:"https://datan.fr/votes/legislature-17/vote_2190",good:null,
  pos:{RN:"P",LFI:"P",LR:"P",UDR:"P",LIOT:"P",REN:"C",SOC:"C",ECO:"C",HOR:"C",DEM:"A",GDR:"N"},note:"Non coloré : la qualité de l'air et l'équité sociale tirent dans des sens opposés."},
 {id:"immig23",t:"Loi immigration (texte final)",d:"19 déc. 2023",ch:"Assemblée",res:"Adopté : 349 pour, 38 abstentions, 186 contre",aut:"Gouvernement Borne (Gérald Darmanin)",u:"https://datan.fr/votes/legislature-16/vote_3213",good:"C",
  pos:{RN:"P",LR:"P",REN:"P",DEM:"P",HOR:"P",LFI:"C",SOC:"C",ECO:"C",GDR:"C"}},
 {id:"sol25",t:"Supprimer le droit du sol à Mayotte",d:"6 févr. 2025",ch:"Assemblée",res:"Rejeté : 119 pour, 25 abstentions, 132 contre",aut:"Yoann Gillet (RN)",u:"https://datan.fr/votes/legislature-17/vote_697",good:"C",
  pos:{RN:"P",UDR:"P",LR:"A",REN:"C",LFI:"C",SOC:"C",ECO:"C",DEM:"C",HOR:"C",LIOT:"C",GDR:"C"}},
 {id:"alg25",t:"Dénoncer l'accord franco-algérien de 1968",d:"30 oct. 2025",ch:"Assemblée",res:"Adopté à une voix : 185 pour, 184 contre",aut:"Guillaume Bigot (RN)",u:"https://datan.fr/votes/legislature-17/vote_3260",good:"C",
  pos:{RN:"P",LR:"P",HOR:"P",UDR:"P",LIOT:"P",REN:"C",LFI:"C",SOC:"C",ECO:"C",DEM:"C",GDR:"C"}},
 {id:"pacte24",t:"Pacte européen sur la migration et l'asile",d:"10 avr. 2024",ch:"Parlement européen",res:"Adopté",aut:"Commission européenne",u:SRC.pacte,good:null,
  cand:{attal:"P",philippe:"P",lepen:"C",melenchon:"C",glucksmann:"C",retailleau:"C",tondelier:"C",zemmour:"C"},
  note:"Seuls les élus français de Renew ont voté pour. Les autres ont voté contre pour des raisons opposées (trop dur pour la gauche, pas assez pour l'extrême droite) : non coloré. Côté PS-Place publique, 6 élus sur 7 ont voté contre ; côté LR, 6 sur 8."},
 {id:"legdef26",t:"Présomption de légitime défense pour les forces de l'ordre",d:"7 juill. 2026",ch:"Assemblée",res:"Adopté : 313 pour, 5 abstentions, 199 contre",aut:"Éric Pauget (LR)",u:"https://datan.fr/votes/legislature-17/vote_7987",good:"C",
  pos:{RN:"P",REN:"P",LR:"P",HOR:"P",DEM:"P",UDR:"P",LIOT:"P",LFI:"C",SOC:"C",ECO:"C",GDR:"C"}}
];

/* Baromètre : promesse écrite → vote qui la teste → position attendue */
const BARO={
 melenchon:[
  ["Smic à 1 700 € net","smic22","P"],["Encadrer les marges de la grande distribution","marges25","P"],["Impôt sur le revenu à 14 tranches","ir24","P"],["Taxe Zucman","zucman25","P"],
  ["Abroger la retraite à 64 ans","abro25","P","Le 12 nov. 2025, LFI a aussi voté contre la simple suspension, jugée insuffisante : ce vote n'est pas compté."],
  ["Recruter des soignants à l'hôpital","soin25","P"],["Interdire les néonicotinoïdes","duplomb25","C"],["Moratoire sur les ZFE","zfe25","P"],
  ["Abroger les lois asile-immigration","immig23","C"],["Droit du sol intégral","sol25","C"],["Refuser la présomption de légitime défense","legdef26","C"],
  ["Droit de mourir dans la dignité","mourir26","P"],["Refuser le pacte européen migration et asile","pacte24","C"]],
 lepen:[
  ["Refuser tout recul de l'âge de départ","abro25","P"],["TVA à 5,5 % sur l'énergie","tva26","P"],["Supprimer le droit du sol","sol25","P"],["Fin de l'accord franco-algérien de 1968","alg25","P"],
  ["Réduire l'immigration","immig23","P"],["Plan d'urgence pour l'hôpital","soin25","P"]],
 glucksmann:[
  ["Smic à 1 600 € net","smic22","P"],["Mieux taxer le capital","zucman25","P"],
  ["Hôpital financé hors T2A","soin25","P"],["Révolution écologique","duplomb25","C"],["Asile harmonisé et sauvetage en mer","immig23","C"]],
 attal:[["Durcir le regroupement familial","immig23","P"],["Refoulements aux frontières","pacte24","P"]],
 philippe:[["Retraite à 65 ans","abro25","C"],["Dénoncer l'accord de 1968","alg25","P"],["Diviser par deux l'immigration","immig23","P"]],
 retailleau:[["Supprimer le droit du sol","sol25","P","Promesse de 2026, vote de 2025 : le groupe s'était abstenu."],["Supprimer l'AME, carence sur les prestations","immig23","P"]],
 roussel:[["Hausse générale des salaires","smic22","P"],["Retraite à 60 ans","abro25","P","Le 12 nov. 2025, les communistes ont aussi voté contre la simple suspension, jugée insuffisante : ce vote n'est pas compté."],["Viser le 100 % Sécurité sociale","soin25","P"],["Accueil humain des exilés","immig23","C"]],
 tondelier:[["Salaire minimum à 2 000 € brut","smic22","P"],["Abroger les 64 ans","abro25","P"],["Moratoire méga-bassines, sortie des pesticides","duplomb25","C"],["Droit du sol sans condition","sol25","C"],["Droits fondamentaux des exilés","immig23","C"],["Refuser un pacte migratoire jugé contraire aux droits des exilés","pacte24","C"]]
};

/* Médias : mesures publiées */
const MEDIA=[
 {t:"LFI sur CNews : bandeaux diffusés la nuit (23 h-7 h)",v:80,pre:"environ",s:"RSF, mesure de septembre 2026",u:SRC.rsf},
 {t:"Exécutif sur CNews : bandeaux diffusés la nuit",v:67,pre:"",s:"RSF, mesure de septembre 2026",u:SRC.rsf},
 {t:"RN sur franceinfo : temps de parole entre minuit et 5 h 59",v:70,pre:"plus de",s:"Arcom, janvier-mars 2026",u:SRC.arcomRF},
 {t:"RN sur France Inter : temps de parole entre minuit et 5 h 59",v:60,pre:"près de",s:"Arcom, janvier-mars 2026",u:SRC.arcomRF},
 {t:"Extrême droite sur CNews : bandeaux en heures de grande écoute",v:45,pre:"plus de",s:"RSF, septembre 2026",u:SRC.rsf},
 {t:"LFI sur CNews : bandeaux en heures de grande écoute (7-10 h, 18-21 h)",v:4,pre:"",s:"RSF, septembre 2026",u:SRC.rsf}];

/* ===== Classement politique, ordre d'affichage, couleurs, chiffrage, repères de condamnations (26 nov. 2026) ===== */
/* Ordre : de l'extrême gauche à l'extrême droite selon les blocs du ministère de l'Intérieur (circulaire du 2 févr. 2026), puis hors grille */
const SPECTRE=["arthaud","melenchon","roussel","tondelier","glucksmann","attal","philippe","retailleau","lisnard","lepen","zemmour","villepin","polony","riner"];
const BLOCS={eg:"Extrême gauche",g:"Gauche",c:"Centre",d:"Droite",ed:"Extrême droite",h:"Hors grille"};
const BLOC_ORD=["eg","g","c","d","ed"];
/* col : couleur d'usage du parti (pas un logo) ; f : candidate ; ch : chiffrage par le candidat [oui|partiel|non|nt, texte, source] ;
   pc : condamnations recensées par parti depuis 2000, base casier-politique.fr reprise par pourquijevote.com [[parti, nombre]] */
const EXTRA={
 arthaud:{bloc:"eg",f:1,col:"#b3121e",ch:["non","Aucun chiffrage : pas de programme publié."],pc:null},
 melenchon:{bloc:"eg",blocNote:"Classée à l'extrême gauche par le ministère de l'Intérieur depuis la circulaire du 2 février 2026 (auparavant à gauche). LFI conteste ce classement ; le Conseil d'État a rejeté son recours le 27 février 2026.",blocU:SRC.blocsCE,col:"#cc2443",
  ch:["partiel","Premier budget pour 2027 présenté à l'automne 2026 : 106,4 Md€ de recettes en plus, 81,7 Md€ de dépenses nouvelles, 25 Md€ pour réduire la dette. Le chiffrage complet du programme est annoncé pour le début de 2027.",SRC.lfiBud],pc:null},
 roussel:{bloc:"g",col:"#d40000",ch:["non","Pas de programme 2027, donc pas de chiffrage."],pc:null},
 tondelier:{bloc:"g",f:1,col:"#1f9d55",ch:["nt","Programme de 218 mesures ; pas de chiffrage global trouvé à ce jour."],pc:null},
 glucksmann:{bloc:"g",col:"#d6337a",ch:["nt","Pas de chiffrage global trouvé à ce jour."],pc:null},
 attal:{bloc:"c",col:"#d99a00",ch:["partiel","Objectif chiffré : 150 Md€ d'économies sur cinq ans ; pas de chiffrage mesure par mesure trouvé.",SRC.retaiChif],pc:null},
 philippe:{bloc:"c",col:"#2a7fc1",ch:["partiel","Objectif chiffré : déficit ramené à 2 % du PIB en cinq ans ; programme encore en écriture.",SRC.retaiChif],pc:null},
 retailleau:{bloc:"d",col:"#0b5cad",ch:["oui","Programme chiffré : plan d'économies de près de 200 Md€. Aucun engagement chiffré sur les 280 Md€ de dépenses de santé.",SRC.retaiChif],pc:null},
 lisnard:{bloc:"d",col:"#3c5a9a",ch:["nt","174 mesures ; pas de chiffrage global trouvé à ce jour."],pc:null},
 lepen:{bloc:"ed",f:1,col:"#14275e",ch:["partiel","Trajectoire budgétaire présentée le 6 oct. 2026 : 140 Md€ d'économies d'ici 2032 et une « règle d'or » par référendum ; pas de programme 2027 complet.",SRC.lepenBud],pc:null},
 zemmour:{bloc:"ed",col:"#2b2b48",ch:["non","Pas de programme 2027, donc pas de chiffrage."],pc:null},
 villepin:{bloc:"h",blocNote:"Parti créé en 2025, sans nuance propre relevée dans la grille du ministère. Dominique de Villepin a été Premier ministre UMP (2005-2007).",col:"#7d7d76",ch:["partiel","Certaines mesures chiffrées (200 Md€ de cotisations transférés vers la CSG) ; pas de cadrage budgétaire global trouvé."],pc:null},
 polony:{bloc:"h",f:1,blocNote:"Sans parti.",col:"#7d7d76",ch:["non","Pas de programme, donc pas de chiffrage."],pc:null},
 riner:{bloc:"h",blocNote:"Sans parti, se dit « ni de droite ni de gauche ».",col:"#7d7d76",ch:["non","Pas de programme, donc pas de chiffrage."],pc:null}
};
const EVAL={t:"Aucune évaluation indépendante complète des programmes 2027 à ce jour : l'Institut Montaigne publiera son analyse et son chiffrage au 1er trimestre 2027.",u:SRC.montaigne};

const CAT={probite:"Probité, argent public",haine:"Haine, racisme, négationnisme",violence:"Violences",injure:"Diffamation, injure",justice:"Rébellion, autorité judiciaire"};
const ARCOM={"months": "janvier et avril à septembre 2026", "total": 1816.1, "exec": 656.5, "execJt": 9.4, "jtTotal": 23.6, "parties": [["Rassemblement national", 344.7, 19.0, 234.6, 110.1], ["Renaissance", 247.6, 13.6, 163.5, 84.2], ["La France insoumise", 206.4, 11.4, 134.4, 72.0], ["Parti socialiste", 184.1, 10.1, 123.7, 60.3], ["Les Républicains", 181.3, 10.0, 123.6, 57.7], ["Divers droite", 129.6, 7.1, 89.8, 39.9], ["Les Écologistes", 69.6, 3.8, 44.9, 24.7], ["Horizons", 66.8, 3.7, 43.2, 23.6], ["Divers gauche", 59.3, 3.3, 44.4, 14.9], ["MoDem", 42.1, 2.3, 27.0, 15.1], ["Parti communiste français", 32.1, 1.8, 20.0, 12.1], ["Sans étiquette", 27.9, 1.5, 18.4, 9.6], ["UDR (Ciotti)", 25.7, 1.4, 17.0, 8.7], ["Divers", 24.2, 1.3, 21.1, 3.2], ["Reconquête", 23.2, 1.3, 15.1, 8.1], ["Place publique", 22.6, 1.2, 15.7, 7.0], ["La France humaniste", 17.6, 1.0, 14.5, 3.1], ["UDI", 15.6, 0.9, 8.3, 7.3], ["Divers centre", 12.0, 0.7, 6.7, 5.3], ["Identité-Libertés", 11.5, 0.6, 8.0, 3.4], ["Nouvelle Énergie", 11.4, 0.6, 6.5, 4.9]], "small": [["Debout la France", 8.0, 0.4, 5.4, 2.6], ["Lutte ouvrière", 2.9, 0.2, 2.7, 0.1], ["Les Patriotes", 1.8, 0.1, 1.6, 0.2], ["Nouveau parti anticapitaliste", 1.5, 0.1, 1.4, 0.0], ["Révolution permanente", 1.3, 0.1, 1.3, 0.0]], "jt": [["Rassemblement national", 3.6, 15.3], ["Renaissance", 2.5, 10.5], ["La France insoumise", 2.2, 9.2], ["Les Républicains", 2.0, 8.6], ["Parti socialiste", 2.0, 8.4], ["Sans étiquette", 1.7, 7.4], ["Divers gauche", 1.3, 5.6], ["Divers", 1.3, 5.6], ["Divers droite", 1.2, 5.1], ["Les Écologistes", 1.1, 4.5], ["Horizons", 1.0, 4.2], ["Place publique", 0.6, 2.6]], "chans": [["BFMTV", 388.3, 19, 11, 12, 11, 12], ["franceinfo:", 251.8, 20, 9, 15, 10, 11], ["CNews", 249.2, 17, 14, 15, 9, 10], ["LCI", 203.4, 23, 11, 13, 11, 8], ["Europe 1", 196.0, 16, 17, 14, 11, 9], ["France Info", 164.9, 23, 11, 15, 8, 9], ["Sud Radio", 59.5, 12, 9, 14, 11, 12], ["RMC", 57.2, 16, 9, 13, 11, 11], ["RTL", 42.3, 21, 7, 12, 11, 12], ["France Inter", 38.9, 19, 9, 13, 8, 13], ["RMC Story", 29.8, 16, 9, 14, 12, 11], ["France 2", 23.2, 15, 11, 13, 8, 7], ["BFM Business", 22.3, 17, 11, 18, 11, 11], ["France 5", 22.2, 19, 8, 17, 12, 11]], "pers": [["Macron Emmanuel", "Président de la République hors débat politique", 97.6], ["Bregeon Maud", "Ministre", 69.3], ["Nunez Laurent", "Ministre", 59.3], ["Lecornu Sébastien", "Premier Ministre", 59.2], ["Attal Gabriel", "Renaissance", 53.1], ["Melenchon Jean-Luc", "La France insoumise", 53.0], ["Lescure Roland", "Ministre", 44.7], ["Bardella Jordan", "Rassemblement national", 43.1], ["Tanguy Jean-Philippe", "Rassemblement national", 42.5], ["Darmanin Gérald", "Ministre", 42.0], ["Le Pen Marine", "Rassemblement national", 37.8], ["Retailleau Bruno", "Les Républicains", 34.8], ["Chenu Sébastien", "Rassemblement national", 33.7], ["de Villiers Philippe", "Divers droite", 30.1], ["Menard Robert", "Divers droite", 28.5], ["Jacobelli Laurent", "Rassemblement national", 27.4]]};

/* ===== v4 (27 nov. 2026) : profil des programmes, santé-environnement, égalité, alignement, médias Arcom ===== */
Object.assign(SRC,{
 pfas25:"https://datan.fr/votes/legislature-17/vote_852",
 iarc:"https://www.iarc.who.int/news-events/iarc-monographs-evaluate-the-carcinogenicity-of-perfluorooctanoic-acid-pfoa-and-perfluorooctanesulfonic-acid-pfos",
 inserm:"https://presse.inserm.fr/en/inserm-publishes-its-latest-collective-expert-review-on-the-health-effects-of-pesticides/60325/",
 aceAN:"https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L17B3384.html",
 aceEfsa:"https://www.sante-sur-le-net.com/acetamipride-ses-dangers/",
 nature24:"https://oeil.europarl.europa.eu/oeil/fr/procedure-document-summary/pdf?id=1777399",
 natureFR:"https://www.publicsenat.fr/actualites/politique/biodiversite-le-parlement-europeen-adopte-de-peu-le-texte-sur-la-restauration-de-la-nature-au-prix-dun-compromis",
 natureLR:"https://www.banquedesterritoires.fr/feu-vert-des-eurodeputes-laccord-sur-le-reglement-sur-la-restauration-de-la-nature",
 sur23:"https://www.terre-net.fr/produits-phytos/article/848805/les-eurodeputes-enterrent-un-texte-cle-du-pacte-vert-de-l-ue",
 ivg24:"https://datan.fr/votes/legislature-16/vote_3289",
 ivgRN:"https://lcp.fr/actualites/inscription-de-l-ivg-dans-la-constitution-l-assemblee-adopte-le-projet-de-loi-par-493",
 consent25:"https://questions.assemblee-nationale.fr/dyn/17/scrutins/3061",
 consentJO:"https://www.info.gouv.fr/actualite/le-non-consentement-entre-dans-la-definition-penale-du-viol",
 votonsInst:"https://votons-2027.fr/themes/institutions",
 datanRN:"https://datan.fr/groupes/legislature-17/rn",
 bonpote:"https://bonpote.com/wp-content/uploads/2026/11/quel-parti-a-le-plus-soutenu-les-gouvernements-macron-1.pdf",
 politisRN:"https://www.politis.fr/articles/2025/07/rn-et-bayrou-une-alliance-par-les-votes/",
 rinerTeam:"https://www.publicsenat.fr/actualites/politique/teddy-riner-candidat-operation-teleguidee-par-lelysee-ou-revelateur-dune-crise-politique-profonde",
 rinerLcp:"https://lcp.fr/actualites/presidentielle-2027-face-a-teddy-riner-le-centre-et-la-droite-cherchent-la-reponse-entre",
 rinerMacro:"https://www.dhnet.be/dernieres-depeches/2026/11/14/un-baiser-mortel-riner-refute-letiquette-macroniste-RHOFWSTBWJC3JFMQNDS4OOPLSY/",
 rinerFisc:"https://fr.euronews.com/2026/11/12/presidentielle-2027-teddy-riner-rattrape-par-le-fisc-un-premier-combat-sur-le-terrain-poli",
 rinerFisc2:"https://www.flashscore.fr/actualites/la-justice-conforte-le-fisc-dans-un-redressement-visant-teddy-riner/UXa8IVOc/",
 lepenRetr:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen",
 lepenRetr2:"https://acteurspublics.fr/articles/reforme-des-retraites-le-rn-nenvisage-pas-de-convergence-entre-les-regles-de-calcul-du-prive-et-de-la-fonction-publique/",
 lepen2022:"https://www.publicsenat.fr/actualites/non-classe/retraite-a-60-ans-marine-le-pen-corrige-sa-copie-193936",
 retrQui:"https://lcp.fr/actualites/presidentielle-2027-qui-propose-quoi-sur-les-retraites-437864",
 retaRef:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-veut-renverser-la-table-avec-une-profonde-reforme-constitutionnelle",
 retaSol:"https://www.leclubdesjuristes.com/en-bref/presidentielle-2027-bruno-retailleau-veut-supprimer-le-droit-du-sol-par-referendum-17273/",
 retaAides:"https://observalgerie.com/2026/07/01/immigration/nationalite-francaise-retailleau-veut-supprimer-le-droit-du-sol/",
 philippeProg:"https://fr.euronews.com/2026/11/18/immigration-retraites-ukraine-edouard-philippe-devoile-les-grandes-lignes-de-son-programme",
 polony:"https://www.parlons-politique.fr/elections/presidentielle-2027-ce-que-la-candidature-possible-de-natacha-polony-changerait-pour-les-electeurs-sans-parti_25998/",
 villepinUMP:"https://www.slate.fr/france/51231/dominique-de-villepin-soutient-sarkozy-2007",
 lisnardLR:"https://lcp.fr/actualites/je-suis-candidat-david-lisnard-quitte-lr-et-relance-le-debat-sur-une-primaire-a-droite",
 neWiki:"https://en.wikipedia.org/wiki/New_Energy_(France)",
 arcomNuit:"https://www.leclubdesjuristes.com/en-bref/temps-de-parole-politique-entree-en-vigueur-dune-nouvelle-regle-pour-les-chaines-de-television-et-radios-17572/",
 arcomCamp:"https://www.vie-publique.fr/en-bref/305421-presidentielle-2027-recommandations-arcom-sur-le-temps-de-par",
 rsfNuit:"https://rsf.org/fr/france-sur-cnews-lfi-jusqu-au-bout-de-la-nuit"
});

/* Nouveaux votes */
VOTES.push(
 {id:"pfas25",s:"Loi PFAS (polluants éternels)",t:"Restreindre la fabrication et la vente de produits contenant des PFAS",d:"20 févr. 2025",ch:"Assemblée",res:"Adoptée définitivement : 80 % pour, 18 % contre (289 votants)",aut:"Groupe écologiste (Nicolas Thierry)",u:SRC.pfas25,good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",LIOT:"P",REN:"P",DEM:"P",HOR:"P",LR:"P",RN:"C",UDR:"A"},
  note:"En clair : interdit progressivement les PFAS dans les cosmétiques, le fart et les vêtements, et ajoute ces substances aux contrôles de l'eau potable. Le CIRC (OMS) classe le PFOA, un PFAS, cancérogène pour l'humain depuis 2023. Seul le RN a voté contre, l'UDR s'est abstenue."},
 {id:"nature24",s:"Restauration de la nature (UE)",t:"Loi européenne sur la restauration de la nature",d:"27 févr. 2024",ch:"Parlement européen",res:"Adoptée : 329 pour, 275 contre, 24 abstentions",aut:"Commission européenne (Pacte vert)",u:SRC.nature24,good:"P",
  cand:{melenchon:"P",tondelier:"P",glucksmann:"P",attal:"P",retailleau:"C",lepen:"C"},
  note:"En clair : oblige à restaurer les milieux naturels dégradés (zones humides, forêts, rivières). Gauche, écologistes et une bonne partie des libéraux, dont les élus macronistes, ont voté pour ; la droite du PPE, dont les huit élus LR, et l'extrême droite contre."},
 {id:"ivg24",s:"IVG dans la Constitution",t:"Inscrire la liberté de recourir à l'IVG dans la Constitution",d:"30 janv. 2024",ch:"Assemblée",res:"Adopté : 493 pour, 30 contre, 23 abstentions",aut:"Gouvernement Attal",u:SRC.ivg24,good:"P",
  pos:{LFI:"P",SOC:"P",ECO:"P",GDR:"P",LIOT:"P",REN:"P",DEM:"P",HOR:"P",LR:"P",RN:"P"},
  note:"Seuls le RN et LR se sont divisés : RN 46 pour, 12 contre, 14 abstentions ; LR 40 pour, 15 contre, 4 abstentions. Réforme adoptée définitivement au Congrès le 4 mars 2024."},
 {id:"consent25",s:"Consentement et viol",t:"Inscrire le non-consentement dans la définition pénale du viol",d:"23 oct. 2025",ch:"Assemblée",res:"Adopté : 155 pour, 31 contre, 5 abstentions",aut:"Marie-Charlotte Garin (écologiste) et Véronique Riotton (Renaissance)",u:SRC.consent25,good:"P",
  pos:{REN:"P",LFI:"P",SOC:"P",LR:"P",ECO:"P",DEM:"P",HOR:"P",LIOT:"P",GDR:"A",RN:"C",UDR:"C"},
  note:"En clair : un acte sexuel sans consentement « libre et éclairé, spécifique, préalable et révocable » est un viol. RN (27 contre, 3 abstentions) et UDR (4 contre) ont voté contre ; les communistes présents (2) se sont abstenus. Loi parue au Journal officiel le 7 nov. 2025."}
);
(()=>{const d=VOTES.find(v=>v.id==='duplomb25');if(d)d.note="En clair : réautorise par dérogation l'acétamipride, insecticide néonicotinoïde interdit en France depuis 2018, et facilite l'agrandissement des élevages intensifs. Côté santé, l'Efsa n'a trouvé aucune preuve qu'il cause des cancers, mais relève des incertitudes sur ses effets sur le cerveau des enfants en développement ; sa réévaluation européenne est attendue fin 2026.";})();

/* Thèmes : Santé & environnement entre Santé et Climat ; Égalité après Climat */
THEMES.splice(THEMES.findIndex(t=>t.id==='climat'),0,{id:"santenv",t:"Santé & environnement",src:SRC.inserm,votes:["pfas25","duplomb25","nature24"]});
THEMES.splice(THEMES.findIndex(t=>t.id==='climat')+1,0,{id:"egalite",t:"Égalité pour toutes et tous",src:SRC.votonsInst,votes:["consent25","ivg24"]});
(()=>{const c=THEMES.find(t=>t.id==='climat');c.votes=c.votes.filter(v=>v!=='duplomb25');})();
POS.santenv={
 melenchon:["Zones tampons sans pesticides autour des habitations, crèches, écoles et hôpitaux ; glyphosate et néonicotinoïdes interdits ; sortie des PFAS ; indemnisation intégrale des victimes du chlordécone","L'Avenir en commun, nov. 2026","v","Réduit l'exposition à des substances liées à des cancers et à des troubles du développement"]
};
POS.egalite={
 melenchon:["Loi contre les violences sexistes et sexuelles dotée de 3 Md€ ; 20 semaines de congé de naissance pour chaque parent ; plan contre le racisme et les discriminations","L'Avenir en commun, nov. 2026","v","Étend les droits et les moyens"],
 tondelier:["Loi intégrale contre les violences sexistes et sexuelles dotée de 3 Md€","« Pour une prospérité écologique », juill. 2026","v","Étend les moyens contre les violences"],
 roussel:["Inscrire l'IVG dans la Constitution (programme 2022, réalisé en 2024)","« La France des jours heureux », 2022","v","Protège un droit"],
 zemmour:["Obtenir l'abolition de la GPA dans tous les pays de l'Union européenne","Programme des européennes, 2024","n",""]
};
for(const t of ['santenv','egalite'])for(const c of CANDS)if(!POS[t][c.id])POS[t][c.id]=["Aucune mesure relevée dans les sources consultées","","g",""];
POS.retraites.lepen=["Âge légal à 62 ans, 60 ans pour qui a commencé avant 20 ans ; 40 à 42 ans de cotisation ; règles d'acquisition des droits durcies ; part de capitalisation obligatoire","Conférence de presse du 17 nov. 2026","o","Plus bas que la réforme Borne (64 ans, 43 annuités), mais avec 42 annuités, qui commence à 23 ans part à 65 ans à taux plein ; capitalisation obligatoire"];
BARO.melenchon.push(["Sortir des PFAS","pfas25","P"],["Loi contre les violences sexistes et sexuelles","consent25","P"]);
BARO.tondelier.push(["Loi intégrale contre les violences sexistes et sexuelles","consent25","P"]);

/* Profil du programme : grille publiée, la même pour tous (voir Méthode) */
const PROF_LAB={eg:"Extrême gauche",gr:"Gauche radicale",g:"Gauche",c:"Centre",cd:"Centre droit",d:"Droite",dx:"Droite, mesures d'extrême droite",ed:"Extrême droite",nc:"Non classable"};
const PROF_SCALE=["eg","gr","g","c","cd","d","ed"];
const PROF_GROUPS=[["eg","Extrême gauche"],["gr","Gauche radicale"],["g","Gauche"],["c","Centre"],["cd","Centre droit"],["d","Droite"],["ed","Extrême droite"],["nc","Non classable pour l'instant"]];
const PROFILS={
 arthaud:{p:"eg",why:"Programme communiste révolutionnaire : renverser le capitalisme par la lutte des travailleurs ; les élections servent de tribune."},
 melenchon:{p:"gr",why:"Rupture par les urnes, sans révolution ni abolition de l'État : VIe République par une assemblée constituante, planification écologique, forte redistribution (impôt à 14 tranches, Smic à 1 600 € net)."},
 roussel:{p:"gr",why:"Programme 2022 (pas encore de programme 2027) : nationalisations dans l'énergie et la banque, retraite à 60 ans, forte redistribution."},
 tondelier:{p:"g",why:"Redistribution et transition écologique dans l'économie de marché ; extension des droits, dont une loi intégrale contre les violences sexistes et sexuelles."},
 glucksmann:{p:"g",why:"Social-démocratie pro-européenne : redistribution, défense européenne, économie de marché."},
 attal:{p:"c",why:"Économie de marché, 150 Md€ d'économies sur cinq ans, suppression de l'âge légal de départ : continuité des gouvernements Macron.",u:SRC.retaiChif},
 riner:{p:"c",prov:1,why:"Pas de programme publié, donc classement provisoire. Indices : équipe issue de la présidence Macron (l'entrepreneur Philippe Véran, l'ex-ministre de la Santé François Braun, trois anciens membres de cabinets ministériels à la communication) et discours pro-entreprise.",u:SRC.rinerTeam},
 villepin:{p:"c",why:"Programme mixte : impôt fortement progressif sur le patrimoine des 1 % les plus aisés et CSG élargie d'un côté, accueil des migrants conditionné aux retours et « pause » dans l'unification européenne de l'autre."},
 philippe:{p:"cd",why:"Retraite à 65 ans avec 45 annuités, déficit ramené à 2 % du PIB, programme conservateur sur l'immigration, l'ordre public et la justice pénale.",u:SRC.philippeProg},
 lisnard:{p:"d",why:"Programme libéral : forte baisse de la dépense publique et des normes, réforme passant par un référendum constitutionnel."},
 retailleau:{p:"dx",why:"Droite libérale sur l'économie (près de 200 Md€ d'économies), avec deux mesures que la grille classe à l'extrême droite : n'ouvrir les aides sociales aux étrangers qu'après cinq ans de présence légale et de travail, une forme de préférence nationale ; et permettre au peuple de « censurer la censure » du Conseil constitutionnel. S'y ajoutent la fin du droit du sol et un référendum sur l'immigration. La préférence nationale n'est pas pour autant la colonne vertébrale du programme, comme au RN.",u:SRC.retaRef},
 lepen:{p:"ed",why:"Préférence nationale (« priorité nationale ») pour l'emploi, le logement et les aides, à inscrire dans la Constitution par référendum."},
 zemmour:{p:"ed",why:"Préférence nationale sur les aides sociales, « remigration », fin du droit du sol."},
 polony:{p:"nc",why:"Pas de programme. Positions déclarées : souverainisme républicain, « gaullisme social ». Rien ne permet de la placer sur la grille pour l'instant.",u:SRC.polony}
};
const PROF_ORDER=["arthaud","melenchon","roussel","tondelier","glucksmann","attal","villepin","riner","philippe","lisnard","retailleau","lepen","zemmour","polony"];

/* Condamnations : partis précédents pour les partis de moins de 15 ans (adhésions depuis 2010) ; UMP et LR comptés ensemble, comme FN et RN */
Object.assign(EXTRA.melenchon,{pc:null});
Object.assign(EXTRA.attal,{pc:null});
Object.assign(EXTRA.philippe,{pc:null});
Object.assign(EXTRA.villepin,{pc:null});
Object.assign(EXTRA.lisnard,{pc:null});

/* Budget annoncé (accueil) */
const BUDGET={
 melenchon:"Budget 2027 : +106,4 Md€ de recettes, +81,7 Md€ de dépenses, soit +24,7 Md€ pour réduire la dette",
 retailleau:"Près de 200 Md€ d'économies, en grande partie conditionnées à une réforme constitutionnelle ; recettes non détaillées",
 lepen:"140 Md€ d'économies d'ici 2032 ; recettes non détaillées",
 attal:"150 Md€ d'économies sur cinq ans ; recettes non détaillées",
 philippe:"Objectif : déficit à 2 % du PIB en cinq ans ; détail non publié"
};

/* Riner : équipe et contentieux fiscal */

(()=>{const r=CANDS.find(c=>c.id==='riner');
 r.parcours="Aucun mandat, aucun parti. Son entourage annonce 585 propositions, non publiées.";
 r.equipe=[["Philippe Véran","Entrepreneur (implants dentaires), soutien d'Emmanuel Macron dès 2016-2017 ; dirige l'association de financement de la campagne"],["François Braun","Ancien ministre de la Santé d'Emmanuel Macron, conseiller"],["Trois anciens membres de cabinets ministériels de la présidence Macron","Équipe de communication"]];
 r.fisc="Contentieux fiscal devant le juge administratif, pas une condamnation pénale : le 15 oct. 2026, la cour administrative d'appel de Versailles a confirmé un redressement visant l'usage personnel d'une Ferrari et d'une Rolls-Royce de sa société, en retenant une « intention délibérée » de minorer l'impôt. Aucune poursuite pénale connue.";
 r.src.push(["Équipe de campagne (Public Sénat)",SRC.rinerTeam],["« Je ne suis pas un macroniste »",SRC.rinerMacro],["Redressement fiscal confirmé en appel",SRC.rinerFisc2],["Pas une condamnation pénale (Euronews)",SRC.rinerFisc]);
})();
(()=>{const l=CANDS.find(c=>c.id==='lepen');l.src.push(["Réforme des retraites du 17 nov. 2026",SRC.lepenRetr],["Détail : 40 à 42 ans de cotisation",SRC.lepenRetr2]);
 const re=CANDS.find(c=>c.id==='retailleau');re.src.push(["Réforme constitutionnelle : « censurer la censure »",SRC.retaRef],["Fin du droit du sol par référendum",SRC.retaSol],["Aides aux étrangers après cinq ans",SRC.retaAides]);
 CANDS.find(c=>c.id==='villepin').src.push(["Quitte l'UMP le 22 févr. 2011",SRC.villepinUMP]);
 CANDS.find(c=>c.id==='lisnard').src.push(["Quitte LR le 31 mars 2026",SRC.lisnardLR]);
 CANDS.find(c=>c.id==='polony').src.push(["« Gaullisme social »",SRC.polony]);
})();

/* Soutien aux projets de loi du gouvernement, 17e législature (Datan) */
const ALIGN={n:28,gov:[["Les Démocrates (MoDem)",28],["Ensemble pour la République (Renaissance)",26],["Droite républicaine (LR)",26],["Horizons",26],["LIOT",26],["Rassemblement national",23],["UDR (Ciotti)",21],["Socialistes",14],["Écologistes",8],["Communistes (GDR)",8],["La France insoumise",5]],
 nProx:10116,rnProx:[["UDR (Ciotti)",68],["Droite républicaine (LR)",62],["Horizons",49],["Ensemble pour la République",48],["Les Démocrates (MoDem)",46],["LIOT",36],["Socialistes",20],["Écologistes",17],["La France insoumise",16],["Communistes (GDR)",15]]};

/* ===================== v5 — 27 nov. 2026 ===================== */
Object.assign(SRC,{
 nunez:"https://www.banquedesterritoires.fr/municipales-le-conseil-detat-confirme-le-nuancage-aux-extremes-de-lfi-et-de-ludr",
 ceNuances:"https://www.conseil-etat.fr/fr/arianeweb/CE/analyse/2026-02-27/512694",
 npa:"https://lcp.fr/actualites/presidentielle-2027-philippe-poutou-renonce-a-se-presenter-et-se-range-derriere-jean-luc",
 gdrJlm:"https://lcp.fr/actualites/presidentielle-la-moitie-des-deputes-communistes-choisit-jean-luc-melenchon-plutot-que",
 ecoJlm:"https://lcp.fr/actualites/presidentielle-une-dynamique-melenchon-chez-les-ecologistes-au-risque-de-fracturer-le",
 npaR:"https://www.parlons-politique.fr/elections/a-droite-de-lurgence-antifasciste-la-gauche-de-rupture-se-cherche-entre-rassemblement-et-candidatures-autonomes_22332/",
 boetie:"https://rosalux.nyc/the-fight-for-hegemony-is-also-a-struggle-over-ideas/",
 aec6:"https://melenchon2027.fr/?p=26659",
 contrib:"https://melenchon2027.fr/?p=22983",
 loBrochure:"https://www.lutte-ouvriere.org/medias/document/fichiers/2026/06/brochure-ete-2026.pdf",
 votonsArthaud:"https://votons-2027.fr/candidats/arthaud/programme",
 votonsAttal:"https://votons-2027.fr/candidats/attal/programme",
 votonsAttalImm:"https://votons-2027.fr/candidats/attal/programme/immigration",
 votonsPhilippe:"https://votons-2027.fr/candidats/philippe/programme",
 votonsPhilippeImm:"https://votons-2027.fr/candidats/philippe/programme/immigration",
 votonsLisnard:"https://votons-2027.fr/candidats/lisnard/programme",
 votonsLisnardImm:"https://votons-2027.fr/candidats/lisnard/programme/immigration",
 lisnardRef:"https://lessentieldeleco.fr/9412-david-lisnard-un-programme-de-rupture-pour-la-droite/",
 attalVoile:"https://www.publicsenat.fr/actualites/politique/gabriel-attal-propose-dinterdire-le-voile-pour-les-moins-de-15-ans-et-souhaite-une-nouvelle-loi-separatisme",
 attal100k:"https://acteurspublics.fr/articles/gabriel-attal-propose-100-000-fonctionnaires-en-moins-et-limpunite-zero-pour-les-ministres-depensiers/",
 philippe250k:"https://www.publicsenat.fr/actualites/politique/capitalisation-suppression-de-250-000-postes-de-fonctionnaires-autonomie-des-ecoles-fin-des-35-heures-aides-pour-les-familles-edouard-philippe-presente-son-projet-massif-et",
 philippeMayotte:"https://fr.euronews.com/2026/08/21/a-mayotte-edouard-philippe-place-limmigration-au-coeur-de-sa-campagne-pour-2027",
 binationaux:"https://www.publicsenat.fr/actualites/politique/legislatives-2024-le-rn-peut-il-interdire-les-emplois-sensibles-aux-francais-binationaux",
 rnLegDef:"https://www.politis.fr/articles/2024/06/elections-legislatives-au-rn-un-retour-au-programme-xenophobe-et-ultra-securitaire/",
 rinerLcp2:"https://lcp.fr/actualites/retraites-salaires-securite-que-propose-teddy-riner-pour-la-presidentielle-444935",
 rinerDh:"https://www.dhnet.be/dernieres-depeches/2026/11/14/un-baiser-mortel-riner-refute-letiquette-macroniste-RHOFWSTBWJC3JFMQNDS4OOPLSY/",
 datanEPR:"https://datan.fr/groupes/legislature-17/epr",
 tva9494:"https://datan.fr/votes/legislature-17/vote_9494",
 lfiTva:"https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/CION_FIN/CF867.rtf",
 hcfips:"https://www.vie-publique.fr/questions-reponses/299795-fraude-sociale-le-point-en-cinq-questions",
 evasion:"https://www.vie-publique.fr/lettre_essentiel/30",
 controleFiscal:"https://www.economie.gouv.fr/node/3240064",
 ddd2017:"https://www.defenseurdesdroits.fr/sites/default/files/2023-10/CP_Defenseur_des_droits_CE_Controles_Identite_Discriminatoires_RIO_20231011.pdf",
 ddd2024:"https://www.defenseurdesdroits.fr/sites/default/files/2025-06/DDD-EAD-2024_volume1_DP.pdf",
 cedh2025:"https://www.vie-publique.fr/en-bref/299263-controles-didentite-controle-au-facies-et-profilage-racial-en-france",
 grenadesA2:"https://www.politis.fr/articles/2024/11/maintien-ordre-un-appel-doffres-xxl-de-27-millions-deuros-pour-des-grenades-de-desencerclement/",
 blanchard:"https://www.imf.org/en/publications/wp/issues/2016/12/31/growth-forecast-errors-and-fiscal-multipliers-40200",
 ofce2013:"https://www.ofce.sciences-po.fr/pdf/notes/2013/note29.pdf",
 arcomPerso:"https://www.assemblee-nationale.fr/dyn/16/comptes-rendus/cetnt/l16cetnt2324006_compte-rendu.pdf",
 ceRsf:"https://www.publicsenat.fr/actualites/culture/respect-du-pluralisme-sur-cnews-en-quoi-la-decision-du-conseil-detat-est-historique",
 montaigne27:"https://www.institutmontaigne.org/presidentielle-2027/les-reperes-de-montaigne/notre-demarche/",
 rsaGisti:"https://www.gisti.org/IMG/pdf/np_minima-sociaux.pdf",
 immigCC:"https://www.banquedesterritoires.fr/loi-immigration-ce-quil-en-reste",
 ripCC:"https://www.vie-publique.fr/en-bref/293835-conseil-constitutionnel-rejet-du-rip-prestations-sociales-etrangers",
 retaCC:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-veut-renverser-la-table-avec-une-profonde-reforme-constitutionnelle"
});

/* --- Classement des programmes : nouvelle règle --- */
PROF_LAB.dx="Droite, mesures discriminatoires";
Object.assign(PROFILS,{
 melenchon:{p:"gr",why:"Une VIe République écrite par une Assemblée constituante, pour « abolir la monarchie présidentielle » : le programme juge que le président concentre beaucoup trop de pouvoirs et veut en rendre davantage aux citoyen·nes (référendum d'initiative citoyenne, révocation des élu·es, proportionnelle, fin du 49.3). Avec une planification écologique et une forte redistribution (impôt à 14 tranches, Smic à 1 700 € net).",u:SRC.aec6},
 arthaud:{p:"eg",why:"Programme communiste révolutionnaire, de tradition trotskiste : renverser le capitalisme par la lutte des travailleur·euses, exproprier les grands actionnaires, collectiviser les grandes entreprises et les banques. Les élections servent de tribune.",u:SRC.votonsArthaud},
 riner:{p:"d",prov:1,why:"Pas de programme publié, donc classement provisoire. Indices : « la réussite par le travail », une part de capitalisation pour les retraites, la baisse des charges pour augmenter le salaire net, et une équipe issue de la présidence Macron (Philippe Véran, François Braun). Il refuse l'étiquette macroniste.",u:SRC.rinerLcp2},
 attal:{p:"dx",why:"Économie de droite : aucune hausse d'impôt, baisse des impôts de production, 100 000 postes publics en moins, pilier de capitalisation pour les retraites, 150 Md€ d'économies. Mesure discriminatoire : interdire le voile dans l'espace public aux filles de moins de 15 ans, ce qui vise une seule religion (proposition de Renaissance, le parti qu'il dirige). Aucune mesure pour écarter les juges : « droite », pas « extrême droite ».",u:SRC.votonsAttalImm},
 philippe:{p:"dx",why:"Économie de droite : retraite à 65 ans avec 45 annuités, 250 000 postes de fonctionnaires en moins, temps de travail fixé par chaque entreprise. Mesures discriminatoires : aides sociales des étrangers alignées sur la moyenne européenne, droit du sol suspendu à Mayotte. Il veut aussi renforcer l'autorité du ministre de la Justice sur les procureurs, mais sans toucher au Conseil constitutionnel ni à la CEDH : « droite », pas « extrême droite ».",u:SRC.votonsPhilippe},
 lisnard:{p:"ed",why:"Les deux marqueurs de l'extrême droite sont réunis. Des droits réservés selon la nationalité : prestations non contributives seulement après cinq ans de résidence, fin du droit du sol automatique, AME supprimée. Et des juges écartés : droit national au-dessus des décisions de la CEDH et de la CJUE sur l'immigration, sortie de la CEDH « en dernier recours », référendum contre les censures du Conseil constitutionnel. Économie libérale.",u:SRC.votonsLisnardImm},
 retailleau:{p:"ed",why:"Les deux marqueurs de l'extrême droite sont réunis. Des droits réservés selon la nationalité : aides sociales des étrangers seulement après cinq ans de présence légale et de travail, fin du droit du sol, AME supprimée. Et un contre-pouvoir neutralisé : permettre au peuple de « censurer la censure » du Conseil constitutionnel, qui a déjà jugé contraire à la Constitution, en 2024, une condition de cinq ans de résidence pour les prestations des étrangers. Économie libérale : près de 200 Md€ d'économies.",u:SRC.retaCC}
});
PROF_ORDER.splice(0,PROF_ORDER.length,"arthaud","melenchon","roussel","tondelier","glucksmann","villepin","riner","attal","philippe","lisnard","retailleau","lepen","zemmour","polony");

/* --- Fiches candidats --- */
const FX=(id,k,fn)=>{const o=(EXTRA[id]&&k in EXTRA[id])?EXTRA[id]:CANDS.find(c=>c.id===id);o[k]=fn(o[k]);};
const SETX=(id,obj)=>{EXTRA[id]=Object.assign(EXTRA[id]||{},obj)};
SETX("melenchon",{blocNote:"Classé à l'extrême gauche par le ministre de l'Intérieur Laurent Nuñez (circulaire du 2 février 2026 ; auparavant à gauche). LFI conteste ce classement.",blocU:SRC.nunez,
 soutiens:"Le NPA-L'Anticapitaliste de Philippe Poutou ne présente pas de candidat et se range derrière lui (juin 2026). Neuf des 17 député·es du groupe communiste, dont son président Stéphane Peu, le soutiennent plutôt que Fabien Roussel. Des membres des Écologistes le rejoignent aussi, alors que leur parti a sa propre candidate.",
 soutiensU:[["NPA (LCP)",SRC.npa],["Député·es communistes (LCP)",SRC.gdrJlm],["Écologistes (LCP)",SRC.ecoJlm]]});
FX("melenchon","equipe",eq=>eq.map(e=>e[0]==="Institut La Boétie"?["Institut La Boétie","Institut de recherche et de formation lié à LFI, lancé début 2023 et coprésidé par Jean-Luc Mélenchon et Clémence Guetté. Des universitaires y animent des départements thématiques, comme la planification écologique, et l'école de formation des militant·es y est rattachée. L'institut ne cache pas son appartenance à la famille insoumise."]:e).concat([["Contribution citoyenne","Pour cette édition : 24 000 contributions citoyennes, relues par des volontaires, et une trentaine d'auditions d'experts, selon le dossier de presse."]]));
delete CANDS.find(c=>c.id==="melenchon").appuis;
FX("melenchon","src",s=>s.concat([["Partie « Fonder la 6e République » du programme",SRC.aec6],["Institut La Boétie (entretien avec Clémence Guetté)",SRC.boetie],["Synthèse des contributions citoyennes",SRC.contrib]]));
SETX("roussel",{soutiens:"Le Parti communiste français. Neuf des 17 député·es du groupe communiste à l'Assemblée ont toutefois choisi de soutenir Jean-Luc Mélenchon.",soutiensU:[["LCP",SRC.gdrJlm]]});
SETX("arthaud",{soutiens:"Lutte ouvrière. Le NPA-Révolutionnaires présente sa propre candidate, Selma Labib, tandis que le NPA-L'Anticapitaliste soutient Jean-Luc Mélenchon.",soutiensU:[["Parlons politique",SRC.npaR]],
 ch:["non","Pas de chiffrage : le programme est un ensemble de revendications."]});
FX("arthaud","prog",()=>({s:"complet",t:"Brochure et dépliant de campagne de Lutte ouvrière (été 2026 et 3 nov. 2026) : un programme de revendications, sans chiffrage",u:SRC.loBrochure}));
FX("arthaud","metier",()=>"Professeure d'économie-gestion dans un lycée d'Aubervilliers, toujours enseignante");
FX("arthaud","partiH",()=>["Lutte ouvrière est une organisation communiste révolutionnaire de tradition trotskiste. Le trotskisme suit Léon Trotski, adversaire de Staline : il défend une révolution menée par les travailleur·euses et a toujours dénoncé la dictature stalinienne en URSS.","Issue de Voix ouvrière, dissoute par le gouvernement en juin 1968 et reconstituée la même année sous le nom de Lutte ouvrière."]);
FX("arthaud","src",s=>s.concat([["Brochure de campagne (Lutte ouvrière)",SRC.loBrochure],["Programme recensé (votons-2027.fr)",SRC.votonsArthaud]]));

/* --- Budgets : recettes, dépenses, effet sur la dette (Md€) --- */
const BUD={
 melenchon:{r:106.4,rl:"Recettes nouvelles en 2027",d:81.7,dl:"Dépenses nouvelles en 2027",n:"Premier budget présenté par le candidat à l'automne 2026. Selon lui, l'écart sert à réduire le déficit, donc la dette."},
 attal:{r:null,rl:"Recettes : aucune hausse d'impôt promise et baisse des impôts de production, non chiffrée",d:-150,dl:"Économies sur cinq ans",n:"Il vise l'équilibre des comptes en dix ans."},
 philippe:{r:null,rl:"Recettes : 50 Md€ de baisse des impôts de production, le reste non chiffré",d:null,dl:"Dépenses : 50 Md€ d'aides aux entreprises en moins, économies sociales non chiffrées",n:"Objectif : déficit ramené à 2 % du PIB en cinq ans ; programme encore en écriture."},
 retailleau:{r:null,rl:"Recettes : non détaillées",d:-200,dl:"Économies annoncées",n:"En grande partie conditionnées à une réforme constitutionnelle."},
 lepen:{r:null,rl:"Recettes : non détaillées",d:-140,dl:"Économies d'ici 2032",n:"Trajectoire présentée le 6 oct. 2026, avec une « règle d'or » par référendum."},
 villepin:{none:"Quelques mesures chiffrées, comme 200 Md€ de cotisations transférés vers la CSG, mais pas de budget d'ensemble."},
 lisnard:{none:"Objectif : dépense publique sous 50 % du PIB en dix ans ; pas de budget chiffré trouvé."},
 tondelier:{none:"218 mesures ; pas de budget chiffré trouvé."},
 glucksmann:{none:"Pas de budget chiffré trouvé."}
};
CANDS.forEach(c=>{if(!BUD[c.id])BUD[c.id]={none:"Aucun budget publié."}});
Object.assign(EVAL,{t:"Aucune évaluation indépendante complète des programmes 2027 à ce jour. L'Institut Montaigne, think tank d'orientation libérale financé par des entreprises, publiera son chiffrage au premier trimestre 2027 : à lire en sachant qui chiffre.",u:SRC.montaigne27});

/* --- Vote TVA électricité : vote adopté, au lieu de l'amendement rejeté --- */
Object.assign(VOTES.find(v=>v.id==="tva26"),{t:"TVA à 5,5 % sur toute la facture d'électricité",s:"TVA à 5,5 % sur l'électricité",d:"2 nov. 2026",res:"Adopté en première lecture : 43 pour, 4 abstentions, 13 contre (60 votants, séance de nuit)",u:SRC.tva9494,
 pos:{RN:"P",UDR:"P",LFI:"P",ECO:"P",GDR:"P",REN:"C",LR:"C",DEM:"C",SOC:"A",HOR:"A",LIOT:"N"},
 note:"En clair : la TVA passe de 20 % à 5,5 % sur l'abonnement et la consommation d'électricité. Pour les tarifs réglementés, fixés hors taxes, la baisse se répercute directement sur la facture. Le même soir, un autre amendement du RN sur le même sujet avait été rejeté à égalité, avec seulement deux député·es LFI présent·es, qui s'étaient abstenu·es. LFI propose de son côté une TVA à 5,5 % sur l'abonnement et sur l'électricité « nécessaire à la vie et à la dignité »."});
Object.assign(VOTES.find(v=>v.id==="immig23"),{note:"En clair : le texte final conditionnait les allocations familiales et l'aide au logement des étrangers non européens à cinq ans de résidence (ou 30 mois de travail). Le Conseil constitutionnel a censuré ces articles le 25 janvier 2024, pour une raison de procédure."});

/* --- Thèmes : nouvel ordre et nouvelles catégories --- */
const TB=Object.fromEntries(THEMES.map(t=>[t.id,t]));
TB.sante.t="Hôpitaux & Sécurité sociale";
TB.securite.t="Sécurité & police";
TB.egalite.t="Droits des femmes";
const NT=(id,t,src,votes,x)=>Object.assign({id,t,src,votes},x||{});
THEMES.splice(0,THEMES.length,
 TB.salaires,TB.retraites,
 NT("education","Éducation","https://votons-2027.fr/themes/education",[]),
 TB.sante,
 NT("justice","Justice","https://votons-2027.fr/themes/securite",[]),
 TB.securite,
 TB.egalite,
 NT("discrim","Discriminations & minorités","https://votons-2027.fr/themes/immigration",["immig23","sol25"]),
 NT("handicap","Handicap & accessibilité","https://votons-2027.fr/themes/sante",[]),
 TB.santenv,TB.climat,
 NT("agri","Agriculture","https://votons-2027.fr/themes/climat",["duplomb25"]),
 NT("tpe","TPE, PME & artisans","https://votons-2027.fr/themes/economie",[]),
 NT("groupes","Grands groupes & multinationales","https://votons-2027.fr/themes/economie",["marges25","zucman25"]),
 TB.impots,
 NT("services","Services publics","https://votons-2027.fr/themes/economie",[]),
 NT("commerce","Mondialisation & commerce","https://votons-2027.fr/themes/europe",[],{neutral:1}),
 TB.immigration,TB.europe,
 NT("monde","Politique étrangère","https://votons-2027.fr/themes/europe",[],{neutral:1})
);
const AEC="L'Avenir en commun, nov. 2026";
Object.assign(POS,{
 education:{
  melenchon:["Gratuité réelle de l'école publique (cantine, transport, fournitures) ; classes moins chargées ; scolarité obligatoire jusqu'à 18 ans ; fin de Parcoursup et études supérieures gratuites ; AESH fonctionnaires",AEC,"v","Élargit l'accès à l'école et aux études"],
  attal:["Moins de 20 élèves par classe ; certificat d'études en fin de CM2 ; groupes de niveau généralisés au collège ; barème national des sanctions","Programme, attalpresident.fr (via votons-2027.fr)","o","Classes plus petites, mais tri des élèves plus tôt"],
  philippe:["Chefs d'établissement libres de recruter et de fixer horaires, uniforme et discipline ; +20 % de salaire pour les enseignant·es ; soutien scolaire universel avec IA ; portables interdits jusqu'au collège","Programme, edouardphilippe.fr (via votons-2027.fr)","o","Hausse des salaires, mais écoles mises en concurrence"],
  lisnard:["Chèque-éducation : même financement public pour le public et le privé ; certificat de fin de primaire pour entrer au collège ; +20 % de salaire pour les enseignant·es liés à une réorganisation","Programme Nouvelle Énergie (via votons-2027.fr)","o","Hausse des salaires, mais argent public vers le privé et sélection dès 11 ans"]},
 justice:{
  melenchon:["Plus de magistrat·es et de greffier·es, aide juridictionnelle augmentée, tribunaux de proximité rétablis ; jurés populaires ; taxe de 50 € pour saisir la justice supprimée ; police judiciaire sous l'autorité des magistrat·es",AEC,"v","Facilite l'accès à la justice pour tous"],
  tondelier:["9 000 magistrat·es et 10 000 greffier·es de plus sur dix ans","Programme des Écologistes, juill. 2026","v","Plus de moyens pour juger"],
  roussel:["Inéligibilité des élus condamnés pour violences sexistes ; centres d'accueil pour les victimes (2022)","« La France des jours heureux », 2022","v","Protège les victimes"],
  attal:["3 000 magistrat·es et greffier·es ; comparution immédiate pour les mineurs récidivistes ; perpétuité réelle pour les violeurs en série","« Mes chantiers capitaux », 2026 ; programme (via votons-2027.fr)","o","Plus de moyens, et durcissement des peines"],
  philippe:["Peines planchers ; juge d'application des peines supprimé ; instructions individuelles du ministre aux procureurs ; responsabilité des juges et réforme du CSM ; pouvoir de sanction pénale pour les maires","Programme, edouardphilippe.fr (via votons-2027.fr)","r","Réduit l'indépendance de la justice et l'adaptation des peines"],
  lisnard:["Fin des réductions de peine automatiques ; peines planchers ; majorité pénale à 16 ans ; doublement des effectifs des tribunaux correctionnels ; budget rattrapé vers la moyenne européenne","Programme Nouvelle Énergie (via votons-2027.fr)","o","Plus de moyens, et durcissement des peines"],
  lepen:["Peines planchers ; perpétuité réelle (2022)","« 22 mesures », 2022","o","Durcissement des peines, effet débattu"],
  polony:["Centres éducatifs fermés pour les jeunes en décrochage","Sud Radio, 14 oct. 2026","o","Effet débattu"]},
 discrim:{
  melenchon:["Plan d'un milliard d'euros contre l'islamophobie, l'antisémitisme et tous les racismes ; testing généralisé avec sanctions ; droit de vote des étrangers aux élections locales",AEC,"v","Étend l'égalité des droits"],
  attal:["Interdire le voile dans l'espace public aux filles de moins de 15 ans, avec un « délit de contrainte au port du voile » (proposition de Renaissance, mai 2025, reprise dans son programme)","Public Sénat, mai 2025 ; votons-2027.fr","r","Restreint une pratique d'une seule religion"],
  philippe:["Aides sociales des étrangers alignées sur la moyenne européenne ; droit du sol suspendu à Mayotte","Programme, edouardphilippe.fr (via votons-2027.fr) ; Euronews, août 2026","r","Réduit des droits selon la nationalité"],
  lisnard:["Prestations non contributives réservées aux étrangers résidant depuis au moins cinq ans ; fin du droit du sol automatique ; AME supprimée","Programme Nouvelle Énergie (via votons-2027.fr)","r","Réserve des droits selon la nationalité"],
  retailleau:["Aides sociales des étrangers seulement après cinq ans de présence légale et de travail ; fin du droit du sol ; AME supprimée","« Mon projet pour la France », 2026","r","Réserve des droits selon la nationalité"],
  lepen:["Priorité nationale pour l'emploi, le logement et les aides, à inscrire dans la Constitution ; « postes les plus stratégiques de l'État » interdits aux binationaux (2024)","« 22 mesures », 2022 ; conférence de presse du RN, 24 juin 2024","r","Réserve des droits selon la nationalité, y compris entre Français"]},
 handicap:{
  melenchon:["AAH au niveau du Smic ; AESH devenus fonctionnaires ; statut de salarié pour les travailleur·euses d'ESAT ; 100 % de logements neufs accessibles ; objectif « zéro obstacle »",AEC,"v","Revenu et droits en hausse"]},
 agri:{
  melenchon:["Prix planchers garantis ; marges de la grande distribution encadrées ; sortie du Mercosur ; 500 000 emplois agricoles et fermes à taille humaine ; dettes reprises pour les fermes passées au bio",AEC,"v","Revenu paysan protégé"],
  lisnard:["Nouvelles techniques génomiques (OGM de nouvelle génération) autorisées ; usage « raisonné » des pesticides ; PAC tournée vers la production et l'export","Programme Nouvelle Énergie (via votons-2027.fr)","o","Effets sanitaires et environnementaux débattus"]},
 tpe:{
  melenchon:["Caisse de péréquation pour la trésorerie des TPE-PME ; escompte à taux zéro par un pôle public bancaire ; frais bancaires plafonnés ; prix de l'énergie encadrés ; sanctions contre les retards de paiement des grands groupes ; aides à l'installation des artisans",AEC,"v","Soutient les petites entreprises face aux grands groupes"]},
 groupes:{
  melenchon:["Impôt sur les sociétés progressif ; donneurs d'ordre responsables de leurs sous-traitants ; un tiers des sièges des conseils aux salarié·es ; veto suspensif du CSE sur les licenciements",AEC,"v","Rééquilibre le pouvoir en faveur des salarié·es"],
  arthaud:["Exproprier sans indemnité les grands actionnaires, à commencer par le pétrole et l'armement ; interdire les licenciements ; réquisitionner les profits pour les services publics","Dépliant de campagne, 3 nov. 2026","v","Transfère les profits vers les salarié·es et les services publics"],
  attal:["Aucune hausse d'impôt ; poursuite de la baisse des impôts de production ; retour sur des taxes votées depuis 2024","Programme, attalpresident.fr (via votons-2027.fr)","o","Moins de recettes publiques, effet sur l'emploi débattu"],
  philippe:["50 Md€ de baisse des impôts de production contre 50 Md€ d'aides aux entreprises en moins ; temps de travail fixé par chaque entreprise, sans cotisation patronale au-delà de 37 h","Programme, edouardphilippe.fr (via votons-2027.fr)","r","Heures sup moins payées pour les salarié·es"],
  lisnard:["Impôts de production divisés par deux ; contrat de travail unique ; heures supplémentaires majorées à 10 % par défaut","Programme Nouvelle Énergie (via votons-2027.fr)","r","Moins de protection et d'heures sup payées pour les salarié·es"],
  retailleau:["Allègement d'environ 15 Md€ de la fiscalité de production","Brochures LR, 2026","o","Moins de recettes publiques, effet sur l'emploi débattu"]},
 services:{
  melenchon:["Services publics à 15-30 minutes de chaque domicile ; moratoire sur les fermetures d'écoles, de maternités, de postes et de gares ; EDF-Engie, SNCF et autoroutes de retour dans le public",AEC,"v","Plus de services publics"],
  arthaud:["Réquisitionner les profits des grands groupes pour financer hôpitaux, écoles, logements et services publics","Dépliant de campagne, 3 nov. 2026","v","Plus de moyens pour les services publics"],
  attal:["100 000 postes en moins dans l'État et les collectivités, par départs volontaires et non-remplacements","Acteurs publics, juill. 2026","r","Moins d'agents publics"],
  philippe:["250 000 postes de fonctionnaires en moins","Public Sénat, 2026","r","Moins d'agents publics"],
  lisnard:["Statut des fonctionnaires aligné sur le privé ; la moitié des 1 200 agences et opérateurs publics supprimée","Programme Nouvelle Énergie (via votons-2027.fr)","r","Moins de services et de protections publics"],
  retailleau:["Près de 200 Md€ d'économies sur la dépense publique, détail non publié","Public Sénat, 2026","o","Coupes probables, non détaillées"],
  lepen:["140 Md€ d'économies d'ici 2032, détail non publié","Trajectoire budgétaire du RN, 6 oct. 2026","o","Coupes probables, non détaillées"]},
 commerce:{
  melenchon:["Moratoire sur les accords de libre-échange ; sortie du Mercosur ; prix minimum d'entrée contre les importations non conformes ; mesures antidumping (acier, automobile, pharmacie) ; agence des relocalisations",AEC,"n",""],
  attal:["Taxes à l'importation ciblées sur les produits chinois vendus à perte ; contrôle des investissements chinois","Programme, attalpresident.fr (via votons-2027.fr)","n",""],
  philippe:["Protéger le marché européen face à la Chine (quotas, transferts de technologie) ; achever le marché unique ; union des marchés de capitaux","Programme, edouardphilippe.fr (via votons-2027.fr)","n",""],
  lisnard:["Clauses miroirs obligatoires pour les produits importés ; fin des surtranspositions","Programme Nouvelle Énergie (via votons-2027.fr)","n",""],
  retailleau:["Clauses de réciprocité dans tous les accords commerciaux ; taxe carbone aux frontières étendue","Livret « Produire plus », 2026","n",""]},
 monde:{
  melenchon:["Palestine : cessez-le-feu durable, sanctions et embargo sur les armes, souveraineté sur les territoires occupés depuis 1967. Ukraine : cessez-le-feu, retrait des troupes russes, négociations. Sortie du commandement intégré de l'OTAN",AEC,"n",""],
  arthaud:["Retirer les troupes françaises d'Afrique ; refuser la course à l'armement","Dépliant de campagne, 3 nov. 2026","n",""],
  roussel:["Quitter l'OTAN ; signer le traité d'interdiction des armes nucléaires (2022)","« La France des jours heureux », 2022","n",""]}
});
Object.assign(POS.securite,{
 melenchon:["Police de proximité ; LBD, tasers et grenades de désencerclement interdits au maintien de l'ordre, ces grenades étant classées « matériels de guerre » ; récépissé de contrôle d'identité",AEC,"v","Interdit l'usage d'armes classées matériels de guerre contre les manifestant·es"],
 attal:["Fichiers de la police, de la gendarmerie, de la justice et de l'Éducation nationale reliés ; délit de « maintien illicite » avec expulsion ordonnée par le préfet","Programme, attalpresident.fr (via votons-2027.fr)","o","Plus de surveillance, effet débattu"],
 philippe:["« État d'urgence narco » avec reconnaissance faciale ciblée ; 250 000 réservistes","Programme, edouardphilippe.fr (via votons-2027.fr)","r","Surveillance de masse dans l'espace public"],
 lisnard:["Polices municipales armées dans les communes volontaires ; cellules anti-stupéfiants sous l'autorité du préfet","Programme Nouvelle Énergie (via votons-2027.fr)","o","Effet débattu"],
 lepen:["Présomption de légitime défense pour les forces de l'ordre (2024)","Programme du RN aux législatives, juin 2024","r","Moins de contrôle sur l'usage de la force"],
 tondelier:["Cannabis légalisé et encadré","Programme des Écologistes, juill. 2026","o","Effet débattu"],
 roussel:["Pas encore vérifié","","x",""],
 polony:["Pas encore vérifié","","x",""],
 arthaud:["Pas encore vérifié","","x",""]
});
POS.sante.arthaud=["Rouvrir les maternités, cliniques et centres de santé de proximité fermés ; lever les brevets sur les vaccins","Dépliant de campagne, 3 nov. 2026","v","Plus de soins de proximité"];
THEMES.forEach(t=>{POS[t.id]=POS[t.id]||{};CANDS.forEach(c=>{if(!POS[t.id][c.id])POS[t.id][c.id]=["Pas encore vérifié","","x",""]})});

/* --- Médias : toutes les chaînes et radios --- */
ARCOM.chans=[["BFMTV", 388.3, 19, 11, 12, 11, 12], ["franceinfo:", 251.8, 20, 9, 15, 10, 11], ["CNews", 249.2, 17, 14, 15, 9, 10], ["LCI", 203.4, 23, 11, 13, 11, 8], ["Europe 1", 196.0, 16, 17, 14, 11, 9], ["France Info", 164.9, 23, 11, 15, 8, 9], ["Sud Radio", 59.5, 12, 9, 14, 11, 12], ["RMC", 57.2, 16, 9, 13, 11, 11], ["RTL", 42.3, 21, 7, 12, 11, 12], ["France Inter", 38.9, 19, 9, 13, 8, 13], ["RMC Story", 29.8, 16, 9, 14, 12, 11], ["France 2", 23.2, 15, 11, 13, 8, 7], ["BFM Business", 22.3, 17, 11, 18, 11, 11], ["France 5", 22.2, 19, 8, 17, 12, 11], ["TF1", 18.2, 19, 9, 12, 10, 9], ["France Culture", 10.1, 21, 13, 15, 6, 7], ["France 3", 9.7, 22, 11, 19, 14, 9], ["T18", 9.1, 1, 12, 5, 2, 2], ["TMC", 8.0, 22, 11, 14, 9, 8], ["Radio Classique", 4.3, 17, 13, 16, 12, 11], ["M6", 4.2, 16, 8, 11, 8, 9], ["RMC Life", 2.7, 18, 13, 14, 13, 21], ["Novo19", 0.8, 11, 8, 9, 21, 8]];

/* --- Repères pour la page « Comprendre » --- */
const ECO={
 relance:[["melenchon","+81,7 Md€ de dépenses nouvelles en 2027, financées par +106,4 Md€ de recettes nouvelles"],["glucksmann","200 Md€ d'argent public pour l'écologie sur le quinquennat"],["roussel","Électricité et gaz −30 %, transports publics gratuits"],["arthaud","Profits des grands groupes réquisitionnés pour les services publics"]],
 austerite:[["attal","150 Md€ d'économies sur cinq ans, 100 000 postes publics en moins"],["philippe","250 000 postes de fonctionnaires en moins, déficit à 2 % du PIB"],["lisnard","Dépense publique sous 50 % du PIB en dix ans"],["retailleau","Près de 200 Md€ d'économies"],["lepen","140 Md€ d'économies d'ici 2032"]]
};
const FRAUDE={sociale:14,socialePrest:5,fiscaleMin:80,fiscaleMax:100,controle:17.1};

FX("retailleau","ch",c=>["partiel",c[1],c[2]]);

/* ===================== v6 — 27 nov. 2026, après-midi ===================== */
Object.assign(SRC,{
 aecMer:"https://melenchon2027.fr/?p=26655",
 aecRegions:"https://melenchon2027.fr/?p=26661",
 endo:"https://www.lequotidiendumedecin.fr/specialites/gynecologie-obstetrique/endometriose-lassemblee-unanimement-favorable-une-reconnaissance-comme-affection-de-longue-duree",
 smic26:"https://www.service-public.gouv.fr/particuliers/actualites/A18916",
 tdp:"https://tempsdeparole.org/",
 tdpMethode:"https://tempsdeparole.org/methode",
 lfiBudget:"https://lcp.fr/actualites/contre-budget-lfi-propose-1064-milliards-d-euros-de-recettes-supplementaires-et-817",
 lfiBudgetCrit:"https://www.lagazettefrance.fr/article/des-economistes-jugent-peu-detaille-et-optimiste-le-contre-budget-de-lfi",
 rnBudgetCrit:"https://www.publicsenat.fr/actualites/economie/contre-budget-du-rn-des-propositions-qui-manquent-de-credibilite-economique-mais-trahissent-une-veritable-coherence-doctrinale",
 rnBudgetTemps:"https://www.letemps.ch/monde/france/le-rn-et-son-equation-budgetaire-impossible-quand-le-chiffrage-economique-releve-davantage-de-l-ideologie",
 lepenRef:"https://www.publicsenat.fr/actualites/politique/marine-le-pen-demande-la-demission-de-richard-ferrand-le-president-du-conseil-constitutionnel-est-il-vraiment-sorti-de-sa-reserve",
 philippeTravail:"https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ",
 lisnardEtat:"https://acteurspublics.fr/articles/reforme-de-letat-david-lisnard-defend-un-etat-moins-bureaucratique-et-plus-decentralise/"
});

/* --- Extrême droite : des mots exacts, moins centrés sur la nationalité --- */
Object.assign(PROFILS,{
 lepen:{p:"ed",why:"Extrême droite. Discriminations inscrites jusque dans la Constitution : les personnes sans la nationalité française passeraient après les autres pour l'emploi, le logement et les aides (ce que le RN appelle « priorité nationale »), et des postes de l'État seraient fermés aux Français binationaux (2024). Autoritarisme : réviser la Constitution par référendum en contournant le Parlement, malgré les mises en garde du président du Conseil constitutionnel.",u:SRC.lepenRef},
 zemmour:{p:"ed",why:"Extrême droite. Discriminations selon la nationalité (aides sociales réservées, fin du droit du sol) et projet de « remigration ». Pas de programme 2027 publié.",u:PROFILS.zemmour.u},
 retailleau:{p:"ed",why:"Extrême droite. Discriminations : une personne qui vit et travaille légalement en France sans la nationalité française attendrait cinq ans avant de toucher les aides sociales ; le droit du sol serait supprimé, comme l'AME qui soigne les personnes sans papiers. Autoritarisme : permettre de « censurer la censure » du Conseil constitutionnel, c'est-à-dire passer outre le juge qui protège les droits fondamentaux, et qui a déjà jugé contraire à la Constitution une condition de cinq ans pour ces aides. Économie libérale : près de 200 Md€ d'économies.",u:SRC.retaCC},
 lisnard:{p:"ed",why:"Extrême droite. Discriminations : les personnes qui vivent légalement en France sans la nationalité française n'auraient droit aux prestations sociales non contributives qu'après cinq ans ; fin du droit du sol automatique ; AME supprimée. Autoritarisme : le droit français passerait au-dessus des décisions de la Cour européenne des droits de l'homme et de la Cour de justice de l'UE sur l'immigration, avec une sortie de la CEDH « en dernier recours », et un référendum contre les censures du Conseil constitutionnel. Économie libérale.",u:SRC.votonsLisnardImm},
 philippe:{p:"dx",why:"Droite, avec des mesures discriminatoires et autoritaires. Économie : retraite à 65 ans avec 45 annuités, 250 000 postes de fonctionnaires en moins, temps de travail fixé par chaque entreprise. Discriminations : aides sociales des personnes sans la nationalité française alignées sur la moyenne européenne, droit du sol suspendu à Mayotte. Mesures autoritaires : instructions individuelles du ministre de la Justice aux procureurs, reconnaissance faciale dans l'espace public en « état d'urgence narco ». Il ne s'attaque pas aux juges qui protègent les droits fondamentaux (Conseil constitutionnel, CEDH) : droite, pas extrême droite.",u:SRC.votonsPhilippe},
 attal:{p:"dx",why:"Droite, avec une mesure discriminatoire. Économie : aucune hausse d'impôt, baisse des impôts de production, 100 000 postes publics en moins, pilier de capitalisation pour les retraites, 150 Md€ d'économies. Discrimination : interdire le voile dans l'espace public aux filles de moins de 15 ans, une mesure qui vise une seule religion (proposition de Renaissance, le parti qu'il dirige). Il ne s'attaque pas aux juges qui protègent les droits fondamentaux : droite, pas extrême droite.",u:SRC.votonsAttalImm}
});

/* --- Corrections et précisions --- */
POS.egalite.melenchon=["Loi contre les violences sexistes et sexuelles dotée de 3 Md€ ; égalité salariale sanctionnée ; congé de naissance de 20 semaines pour chaque parent ; protections périodiques gratuites ; traitement hormonal de la ménopause remboursé. Au Parlement, LFI a fait adopter à l'unanimité en janvier 2022 une résolution pour reconnaître l'endométriose comme affection de longue durée","L'Avenir en commun, nov. 2026 ; Le Quotidien du médecin, janv. 2022","v","Étend les droits et les moyens"];
POS.discrim.melenchon=["Plan d'un milliard d'euros contre l'islamophobie, l'antisémitisme et tous les racismes ; testing généralisé avec sanctions ; dossiers anonymes pour l'emploi, le logement et les études ; droit de vote aux élections locales pour toutes les personnes majeures qui résident en France (les citoyen·nes européen·nes votent déjà aux municipales)",AEC,"v","Étend l'égalité des droits"];
POS.discrim.philippe=["Aides sociales des personnes sans la nationalité française alignées sur la moyenne européenne ; droit du sol suspendu à Mayotte","edouardphilippe.fr (via votons-2027.fr) ; Euronews, août 2026","r","Réduit des droits selon la nationalité"];
POS.discrim.lisnard=["Prestations non contributives refusées pendant cinq ans aux personnes sans la nationalité française, même en situation régulière ; fin du droit du sol automatique ; AME supprimée","Programme Nouvelle Énergie (via votons-2027.fr)","r","Discrimine selon la nationalité"];
POS.discrim.retailleau=["Aides sociales refusées pendant cinq ans aux personnes sans la nationalité française, même en emploi et en situation régulière ; fin du droit du sol ; AME supprimée","« Mon projet pour la France », 2026","r","Discrimine selon la nationalité"];
POS.discrim.lepen=["« Priorité nationale » pour l'emploi, le logement et les aides, à inscrire dans la Constitution ; « postes les plus stratégiques de l'État » fermés aux Français binationaux (2024)","« 22 mesures », 2022 ; conférence de presse du RN, 24 juin 2024","r","Discrimine selon la nationalité, y compris entre Français"];
POS.securite.melenchon=["Police de proximité ; formation des gardien·nes de la paix portée à deux ans, écoles nationales de police rouvertes ; LBD, tasers et grenades de désencerclement interdits au maintien de l'ordre, ces grenades étant classées « matériels de guerre » ; récépissé de contrôle d'identité ; IGPN remplacée par une autorité indépendante",AEC,"v","Mieux former, et ne plus utiliser d'armes classées matériels de guerre contre des manifestant·es"];
POS.retraites.lisnard=["Socle de pension minimale par répartition dès 65 ans, avec une part de capitalisation ; pas de nouvel âge légal fixé","Programme Nouvelle Énergie ; L'Essentiel de l'éco, 2026","o","Plus de capitalisation, effet incertain sur les pensions"];

/* --- Budgets : ce qu'en disent économistes et presse --- */
BUD.melenchon.crit=["Des économistes interrogés par l'AFP jugent ce budget peu détaillé et optimiste : les recettes prévues supposent que les contribuables ne changent pas de comportement.",SRC.lfiBudgetCrit];
BUD.lepen.crit=["Pour son contre-budget 2026 (oct. 2025), la presse a relevé des économies irréalistes, bien supérieures sur les agences de l'État à ce qu'en évaluait la commission d'enquête du Sénat ; Le Temps y voit un chiffrage qui tient davantage de l'idéologie. Pas encore d'évaluation indépendante de la trajectoire présentée le 6 oct. 2026.",SRC.rnBudgetCrit];

/* --- Thèmes : l'ordre demandé, plus cinq sujets portés par d'autres candidat·es --- */
const TB6=Object.fromEntries(THEMES.map(t=>[t.id,t]));
Object.assign(TB6.salaires,{t:"Salaires et pouvoir d'achat"});Object.assign(TB6.impots,{t:"Équité devant l'impôt"});
Object.assign(TB6.sante,{t:"Hôpitaux et Sécurité sociale"});Object.assign(TB6.handicap,{t:"Handicap et accessibilité"});
Object.assign(TB6.discrim,{t:"Discriminations"});Object.assign(TB6.securite,{t:"Sécurité et police"});
Object.assign(TB6.santenv,{t:"Santé et environnement"});Object.assign(TB6.climat,{t:"Climat et énergie"});
Object.assign(TB6.tpe,{t:"TPE, PME et artisans"});Object.assign(TB6.groupes,{t:"Grands groupes et multinationales"});
Object.assign(TB6.commerce,{t:"Mondialisation et commerce"});Object.assign(TB6.europe,{t:"Europe et défense"});
THEMES.splice(0,THEMES.length,
 TB6.salaires,
 NT("travail","Travail et emploi","https://votons-2027.fr/themes/economie",[]),
 TB6.impots,TB6.services,
 NT("logement","Logement","https://votons-2027.fr/themes/economie",[]),
 TB6.retraites,TB6.education,
 NT("culture","Culture","https://votons-2027.fr/themes/education",[]),
 NT("numerique","Numérique et IA","https://votons-2027.fr/themes/economie",[],{neutral:1}),
 TB6.sante,TB6.handicap,TB6.justice,TB6.egalite,TB6.discrim,TB6.securite,
 NT("institutions","Institutions et démocratie","https://votons-2027.fr/themes/institutions",[]),
 TB6.santenv,TB6.climat,
 NT("transports","Transports","https://votons-2027.fr/themes/climat",["zfe25"]),
 NT("territoires","Répartition des terres et des territoires",SRC.aecRegions,[],{neutral:1}),
 NT("mer","Gestion de la mer",SRC.aecMer,[]),
 TB6.agri,TB6.tpe,TB6.groupes,TB6.commerce,TB6.immigration,TB6.europe,TB6.monde
);
Object.assign(POS,{
 culture:{melenchon:["1 % du PIB par an pour l'art, la culture et la création ; gratuité étendue aux musées et bibliothèques ; meilleurs droits pour les intermittent·es et les artistes-auteur·ices",AEC,"v","Plus d'accès à la culture"]},
 travail:{
  melenchon:["35 h effectives avec heures sup mieux payées ; 32 h dans les métiers pénibles ou de nuit ; sixième semaine de congés payés ; assurance chômage dès le premier jour ; veto suspensif du CSE sur les licenciements",AEC,"v","Plus de droits et de temps libre pour les salarié·es"],
  arthaud:["Interdire les licenciements ; réduire le temps de travail de tous sans perte de salaire","Dépliant de campagne, 3 nov. 2026","v","Protège l'emploi et les salaires"],
  roussel:["32 heures sans perte de salaire (2022)","« La France des jours heureux », 2022","v","Moins de temps de travail"],
  philippe:["Temps de travail fixé par chaque entreprise ; durée maximale d'indemnisation du chômage ramenée de 18 à 12 mois pour une partie des demandeur·ses d'emploi","edouardphilippe.fr ; Euronews, oct. 2026","r","Moins de protections pour les salarié·es et les chômeur·ses"],
  lisnard:["Contrat de travail unique à la place du CDI et du CDD ; heures supplémentaires majorées à 10 % par défaut ; accords d'entreprise pouvant déroger à la durée légale","Programme Nouvelle Énergie (via votons-2027.fr)","r","Moins de protections pour les salarié·es"],
  retailleau:["Plus de cotisations sur les heures travaillées au-delà de 1 623 h par an","Livret « Le travail gagnant », 2026","o","Plus de net pour les heures sup, moins de recettes pour la Sécu"]},
 logement:{melenchon:["200 000 logements publics par an ; loyers gelés puis encadrés partout ; aucune expulsion sans relogement ; garantie universelle des loyers ; meublés touristiques limités à 60 jours par an ; zéro sans-abri",AEC,"v","Logement plus accessible"]},
 numerique:{
  melenchon:["Accès minimal gratuit à Internet ; un interlocuteur humain garanti dans toute démarche ; IA interdite pour noter les gens, surveiller les allocataires ou faire de la police prédictive ; logiciels libres dans les administrations",AEC,"n",""],
  attal:["Un assistant médical à IA pour chaque Français ; politique européenne commune de l'IA financée par un endettement commun ; référendum pour interdire les réseaux sociaux aux moins de 15 ans","attalpresident.fr (via votons-2027.fr)","n",""],
  philippe:["Infrastructure européenne souveraine d'intelligence artificielle ; « Buy European Tech Act » ; soutien scolaire avec assistant IA","edouardphilippe.fr (via votons-2027.fr)","n",""],
  retailleau:["IA médicales françaises entraînées sur les données de santé nationales ; « Vauban numérique » pour la cybersécurité ; Viginum renforcé contre la désinformation","Livrets LR, 2026","n",""]},
 institutions:{
  melenchon:["VIe République écrite par une Assemblée constituante ; référendum d'initiative citoyenne, y compris pour révoquer un·e élu·e ; proportionnelle ; fin du 49.3 ; vote à 16 ans",AEC,"v","Plus de pouvoir aux citoyen·nes"],
  attal:["350 député·es et 200 sénateur·ices ; un échelon de collectivité en moins ; une journée référendaire par an à date fixe","attalpresident.fr (via votons-2027.fr)","o","Moins d'élu·es, plus de référendums"],
  philippe:["Une vingtaine d'ordonnances dès juillet 2027, en session extraordinaire","Euronews, oct. 2026","o","Réformes rapides, moins de débat au Parlement"],
  lisnard:["Référendum d'initiative populaire rendu praticable ; référendum contre les censures du Conseil constitutionnel ; septennat ; trois niveaux de collectivités après référendum","Programme Nouvelle Énergie ; L'Essentiel de l'éco, 2026","r","Permet de passer outre le juge des droits fondamentaux"],
  retailleau:["« Pacte constitutionnel » soumis à référendum à la rentrée 2027, pour permettre de « censurer la censure » du Conseil constitutionnel","Public Sénat, 2026","r","Permet de passer outre le juge des droits fondamentaux"],
  lepen:["Réviser la Constitution par référendum en contournant le Parlement ; référendum d'initiative citoyenne à 500 000 signatures (2022)","Public Sénat, 2022 et 2026","r","Contourne le Parlement et le contrôle de constitutionnalité"]},
 transports:{
  melenchon:["SNCF renationalisée sans mise en concurrence ; lignes du quotidien rouvertes et billets moins chers ; autoroutes renationalisées, hausses de péage annulées ; vols intérieurs supprimés quand le train met moins de 4 h",AEC,"v","Se déplacer moins cher et en polluant moins"],
  roussel:["Transports publics gratuits","Congrès du PCF, juill. 2026","v","Mobilité gratuite"],
  arthaud:["Transports en commun gratuits, sous contrôle des travailleur·euses","Dépliant de campagne, 3 nov. 2026","v","Mobilité gratuite"],
  tondelier:["110 km/h sur autoroute pour les véhicules thermiques","Programme des Écologistes, juill. 2026","o","Moins de pollution, contrainte pour les conducteur·ices"]},
 territoires:{
  melenchon:["Remplacer les régions par des « écorégions » dessinées selon les bassins versants, les façades maritimes et les massifs, chargées de la planification écologique et de protéger l'eau, l'air et les sols ; réforme agraire pour des fermes à taille humaine ; métropoles supprimées","L'Avenir en commun, nov. 2026","n",""],
  attal:["Supprimer un échelon de collectivité territoriale","attalpresident.fr (via votons-2027.fr)","n",""],
  lisnard:["Trois niveaux seulement (État, provinces, communes) après un référendum constitutionnel ; compétences et pouvoir normatif transférés aux collectivités","Acteurs publics, 2026 ; votons-2027.fr","n",""]},
 mer:{melenchon:["Programme international de dépollution des mers, en commençant par la Méditerranée et les Outre-mer ; lutte contre l'acidification et les « zones mortes » ; droit international de la biodiversité marine, grands fonds compris ; accueillir la deuxième COP Océans en 2028","L'Avenir en commun, nov. 2026","v","Protège les océans"]}
});
THEMES.forEach(t=>{POS[t.id]=POS[t.id]||{};CANDS.forEach(c=>{if(!POS[t.id][c.id])POS[t.id][c.id]=["Pas encore vérifié","","x",""]})});

/* --- Soutien à la politique d'Emmanuel Macron (Bon Pote, nov. 2026, d'après Datan) --- */
const ALIGN2=[["Ensemble pour la République (Renaissance)","REN",100],["Les Démocrates (MoDem)","DEM",100],["Droite républicaine (LR)","LR",94],["Horizons","HOR",94],["LIOT","LIOT",91],["Rassemblement national","RN",85],["UDR (Ciotti)","UDR",79],["Socialistes","SOC",45],["Écologistes","ECO",24],["Communistes et ultramarins (GDR)","GDR",24],["La France insoumise","LFI",15]];

/* --- Ce que ça change pour vous : effets par situation --- */
const EFFETS=[
 {id:"smic",l:"Salarié·e au Smic",d:"Temps plein, 35 h",now:"Aujourd'hui : 1 477,93 € net par mois (1 867,02 € brut), depuis le 1er juin 2026.",u:SRC.smic26,c:{
  arthaud:["g","Aucun salaire sous 2 200 € net par mois ; salaires indexés sur les prix",722,"Brochure de Lutte ouvrière, 2026"],
  melenchon:["g","Smic à 1 700 € net dès l'élection ; salaires indexés sur l'inflation",222,AEC],
  roussel:["g","Carburant bloqué à 1,60 € le litre ; 32 heures sans perte de salaire (2022)",null,"Tract 2026 ; programme 2022"],
  tondelier:["g","Salaire minimum à 2 000 € brut dès 2027, soit environ 1 583 € net",105,"Programme des Écologistes, juill. 2026 ; net estimé avec le rapport net/brut actuel"],
  glucksmann:["g","Smic à 1 600 € net dans les deux ans",122,"Place publique, « Acte I », 2026"],
  villepin:["g","Cotisations remplacées par une CSG universelle : +100 € net par mois au Smic, selon le candidat",100,"« Projet France 2027 », 2026"],
  riner:["m","« Augmenter le salaire net » en allégeant les charges, sans chiffre",null,"Le Parisien, 9 nov. 2026"],
  attal:["m","+250 € net par mois annoncés au salaire médian, en supprimant des cotisations ; rien de précis au niveau du Smic",null,"« Mes chantiers capitaux », 2026"],
  philippe:["p","Temps de travail fixé par chaque entreprise, sans cotisation patronale au-delà de 37 h : les heures sup risquent d'être moins payées",null,"edouardphilippe.fr"],
  lisnard:["p","Heures supplémentaires majorées à 10 % par défaut, au lieu de 25 % aujourd'hui ; contrat de travail unique",null,"Programme Nouvelle Énergie"],
  retailleau:["m","Plus de cotisations au-delà de 1 623 h par an : plus de net pour qui fait des heures sup, moins de recettes pour la Sécu",null,"Livret « Le travail gagnant », 2026"],
  lepen:["m","TVA à 5,5 % sur l'électricité, le gaz et les carburants ; pas de hausse du Smic (le RN a voté contre le Smic à 1 500 € net en 2022)",null,"« 22 mesures », 2022 ; vote du 20 juill. 2022"],
  polony:["m","« Taxe flottante » sur les carburants, qui baisse quand les prix montent",null,"Sud Radio, 15 sept. 2026"]}},
 {id:"futur",l:"Je pense à ma retraite",d:"Actif·ve, carrière en cours",now:"Repère : la réforme de 2023 porte l'âge légal à 64 ans, avec 43 années de cotisation.",c:{
  arthaud:["g","Pensions fortement augmentées et indexées sur les prix",null,"Brochure de campagne, 2026"],
  melenchon:["g","Retour à 60 ans à taux plein avec 40 annuités ; aucune pension de carrière complète sous le Smic",null,AEC],
  roussel:["g","Retraite à 60 ans à taux plein (2022)",null,"« La France des jours heureux », 2022"],
  tondelier:["g","Abroger les 64 ans et revenir à 62 ans ; 60 ans visés pour les carrières précoces et pénibles",null,"Programme des Écologistes, juill. 2026"],
  glucksmann:["m","Pénibilité et carrières hachées mieux prises en compte ; départ à 60 ans possible pour certain·es",null,"Place publique, « Acte I », 2026"],
  villepin:["m","Hausse progressive de la CSG pour financer la protection sociale",null,"« Projet France 2027 », 2026"],
  riner:["m","Réformer les retraites « car le système actuel ne tient pas », avec une part de capitalisation",null,"Le Parisien, 9 nov. 2026 ; LCP"],
  attal:["m","Pilier de retraite par capitalisation ouvert à tous",null,"attalpresident.fr, 2026"],
  philippe:["p","Départ à 65 ans et 45 années de cotisation, atteints en moins de dix ans ; capitalisation généralisée",null,"edouardphilippe.fr"],
  lisnard:["m","Socle de pension minimale par répartition dès 65 ans, avec une part de capitalisation ; pas de nouvel âge légal fixé",null,"Programme Nouvelle Énergie"],
  retailleau:["m","Exonération de cotisations pour qui a tous ses trimestres avant l'âge légal ; cumul emploi-retraite rénové",null,"Brochures LR, 2026"],
  lepen:["m","Âge légal à 62 ans (60 ans si début avant 20 ans), 40 à 42 annuités : qui commence à 23 ans part à 65 ans à taux plein ; part de capitalisation obligatoire",null,"Conférence de presse du 17 nov. 2026"]}},
 {id:"retraite",l:"Retraité·e, petite pension",d:"Exemple : 1 250 € net par mois après une carrière complète",now:"",c:{
  melenchon:["g","Aucune pension de carrière complète sous le Smic, soit 1 700 € net",450,AEC],
  arthaud:["g","Pensions fortement augmentées et indexées sur les prix",null,"Brochure de campagne, 2026"],
  glucksmann:["g","« Pensions décentes », sans chiffre",null,"Place publique, « Acte I », 2026"],
  villepin:["p","Hausse progressive de la CSG, retraites comprises",null,"« Projet France 2027 », 2026"]}},
 {id:"chomage",l:"Au chômage ou au RSA",d:"",now:"",c:{
  melenchon:["g","Assurance chômage dès le premier jour de travail, réformes Macron annulées ; fin des 15 h d'activité imposées au RSA ; emploi garanti, payé au moins au Smic, pour les chômeur·ses de longue durée volontaires",null,AEC],
  arthaud:["g","Partager le travail entre tous, sans perte de salaire",null,"Brochure de campagne, 2026"],
  philippe:["p","Durée maximale d'indemnisation du chômage ramenée de 18 à 12 mois pour une partie des demandeur·ses d'emploi",null,"Euronews, 9 oct. 2026"],
  lisnard:["m","Charges patronales négatives pour embaucher les allocataires du RSA depuis plus de deux ans ; contrat de travail unique",null,"Programme Nouvelle Énergie"]}},
 {id:"aah",l:"Personne handicapée (AAH)",d:"AAH à taux plein",now:"Aujourd'hui : 1 041,59 € par mois depuis le 1er avril 2026.",c:{
  melenchon:["g","AAH portée au niveau du Smic : 1 700 € si le Smic passe à 1 700 € net",658,AEC]}},
 {id:"etudiant",l:"Étudiant·e",d:"",now:"",c:{
  melenchon:["g","Études supérieures gratuites, fin de Parcoursup ; garantie d'autonomie de 1 337 € par mois pour les jeunes détaché·es du foyer fiscal de leurs parents",null,AEC],
  lisnard:["m","Suppression de Parcoursup ; deux fois plus d'étudiant·es en médecine d'ici 2030",null,"Programme Nouvelle Énergie"]}},
 {id:"parent",l:"Parent",d:"Dont famille monoparentale",now:"",c:{
  melenchon:["g","Crèches publiques gratuites ; congé de naissance de 20 semaines pour chaque parent ; crédit d'impôt par enfant pour toutes les familles ; allocation de soutien familial revalorisée ; cantine et fournitures scolaires gratuites",null,AEC],
  attal:["g","1 000 € versés par l'État à chaque naissance, placés pour la retraite de l'enfant",null,"attalpresident.fr, 2026"]}},
 {id:"fonction",l:"Agent·e du service public",d:"Fonction publique d'État, territoriale ou hospitalière",now:"",c:{
  melenchon:["g","Salaires du public indexés sur l'inflation ; contractuel·les et précaires titularisé·es ; services publics renforcés",null,AEC],
  arthaud:["g","Des centaines de milliers d'emplois à créer tout de suite dans les hôpitaux, les Ehpad, l'éducation et les transports",null,"Brochure de campagne, 2026"],
  attal:["p","100 000 postes en moins dans l'État et les collectivités",null,"Acteurs publics, juill. 2026"],
  philippe:["p","250 000 postes de fonctionnaires en moins ; seul·es les enseignant·es verraient leur salaire augmenter (+20 %)",null,"Public Sénat ; edouardphilippe.fr"],
  lisnard:["p","Statut des fonctionnaires aligné sur le privé ; la moitié des 1 200 agences et opérateurs supprimée",null,"Programme Nouvelle Énergie"],
  retailleau:["m","Près de 200 Md€ d'économies, sans détail publié",null,"Public Sénat, 2026"],
  lepen:["m","140 Md€ d'économies d'ici 2032, sans détail publié",null,"Trajectoire du RN, 6 oct. 2026"]}},
 {id:"auto",l:"Auto-entrepreneur·e",d:"Micro-entreprise",now:"",c:{
  melenchon:["g","Statut d'employeur-salarié pour protéger les petit·es entrepreneur·ses ; travailleur·ses des plateformes présumé·es salarié·es ; pension minimale au niveau du Smic pour les indépendant·es ; frais bancaires plafonnés ; facturation électronique publique et gratuite",null,AEC]}},
 {id:"tpe",l:"Patron·ne de TPE ou de PME",d:"",now:"",c:{
  melenchon:["m","Aides : trésorerie garantie, crédit à taux zéro par un pôle public bancaire, énergie à prix encadré, retards de paiement des grands groupes sanctionnés, impôt sur les sociétés progressif, plus léger pour les petites entreprises. Coûts : Smic à 1 700 € net, contrats précaires plafonnés à 10 %",null,AEC],
  attal:["g","Baisse des impôts de production ; aucune hausse d'impôt",null,"attalpresident.fr"],
  philippe:["m","Temps de travail fixé par l'entreprise, sans cotisation patronale au-delà de 37 h ; impôts de production baissés de 50 Md€, mais aides aux entreprises réduites d'autant",null,"edouardphilippe.fr"],
  lisnard:["g","Impôts de production divisés par deux ; contrat de travail unique ; heures supplémentaires majorées à 10 % ; charges patronales négatives pour embaucher des allocataires du RSA",null,"Programme Nouvelle Énergie"],
  retailleau:["g","Environ 15 Md€ de baisse de la fiscalité de production ; plus de cotisations au-delà de 1 623 h par an",null,"Brochures LR, 2026"]}},
 {id:"agri_petit",l:"Agriculteur·rice, petite exploitation",d:"",now:"",c:{
  melenchon:["g","Prix planchers garantis ; marges de la grande distribution encadrées ; sortie du Mercosur ; PAC refondue pour l'emploi ; dettes reprises pour les fermes passées au bio ; pension minimale au niveau du Smic",null,AEC],
  lisnard:["m","PAC tournée vers la production et l'export ; nouvelles techniques génomiques autorisées ; règles agricoles harmonisées en Europe",null,"Programme Nouvelle Énergie"]}},
 {id:"agri_grand",l:"Agriculteur·rice, grande exploitation",d:"",now:"",c:{
  melenchon:["m","Réforme agraire pour des fermes à taille humaine et PAC refondue pour l'emploi : moins d'aides concentrées sur les grandes exploitations ; mais prix planchers garantis et sortie du Mercosur",null,AEC],
  lisnard:["g","PAC tournée vers la production et l'export ; nouvelles techniques génomiques autorisées ; usage « raisonné » des pesticides",null,"Programme Nouvelle Énergie"]}},
 {id:"resident",l:"Je vis en France sans la nationalité française",d:"En situation régulière",now:"",c:{
  arthaud:["g","Régularisation de tous les sans-papiers ; liberté de circulation et d'installation ; droit de vote pour les travailleur·ses immigré·es",null,"Dépliant de campagne, 3 nov. 2026"],
  melenchon:["g","Carte de séjour de 10 ans comme titre de référence ; régularisation des travailleur·ses, étudiant·es et parents d'enfants scolarisés ; droit de vote aux élections locales ; AME intégrée à la Sécurité sociale",null,AEC],
  roussel:["g","Accueil « humain » (2022)",null,"« La France des jours heureux », 2022"],
  tondelier:["g","Droits fondamentaux garantis (école, santé, hébergement) ; droit du sol sans condition sur les parents",null,"Programme des Écologistes, juill. 2026"],
  villepin:["m","Accueil conditionné à l'acceptation des retours ; intégration par la langue et la formation",null,"« Projet France 2027 », 2026"],
  attal:["p","Regroupement familial durci ; quotas d'immigration par métier, origine et nationalité ; voile interdit dans l'espace public aux filles de moins de 15 ans",null,"attalpresident.fr (via votons-2027.fr)"],
  philippe:["p","Aides sociales alignées sur la moyenne européenne ; AME transformée en aide médicale d'urgence ; regroupement familial suspendu pendant le quinquennat",null,"edouardphilippe.fr (via votons-2027.fr)"],
  lisnard:["p","Prestations non contributives refusées pendant cinq ans ; AME supprimée ; délit de séjour irrégulier rétabli ; titres de séjour divisés par huit",null,"Programme Nouvelle Énergie"],
  retailleau:["p","Aides sociales refusées pendant cinq ans, même en emploi ; AME supprimée ; fin du droit du sol",null,"« Mon projet pour la France », 2026"],
  lepen:["p","« Priorité nationale » : passer après les Français pour l'emploi, le logement et les aides",null,"« 22 mesures », 2022"],
  polony:["m","Faire quitter le territoire aux personnes sans la nationalité française qui enfreignent les règles",null,"Sud Radio, 15 sept. 2026"]}}
];

/* v6b : présentation budgétaire du RN du 6 octobre 2026 */
SRC.rn140="https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f";
BUD.lepen.n="Trajectoire présentée le 6 oct. 2026 par Marine Le Pen, Jordan Bardella et Jean-Philippe Tanguy, avec une « règle d'or » à inscrire dans la Constitution par référendum.";
BUD.lepen.crit=["Le total a changé : 125 Md€ d'économies annoncés fin août devant le Medef, 140 Md€ le 6 octobre (le RN invoque le budget du gouvernement et la hausse des taux). Le RN attend 3,4 Md€ des agences de l'État dès 2027, quand une commission d'enquête du Sénat en estimait environ 500 M€. Son contre-budget 2026 avait déjà été jugé peu crédible par Public Sénat et Le Temps. Pas encore d'évaluation par des économistes indépendants.",SRC.rn140];

/* ===== v7 : nouvelles catégories, fiches « En savoir plus », médias, VIe République ===== */
Object.assign(SRC,{
 rnJeunes:"https://lcp.fr/actualites/permis-de-conduire-gratuit-exoneration-d-impot-jusqu-a-30-ans-comment-le-rn-veut",
 rnProg:"https://votons-2027.fr/candidats/le-pen/programme",
 retaProg:"https://votons-2027.fr/candidats/retailleau/programme",
 constElue:"https://www.publicsenat.fr/actualites/politique/melenchon-est-pret-a-gouverner-avec-des-ministres-et-beaucoup-de-hauts",
 constPS:"https://www.publicsenat.fr/actualites/politique/l-assemblee-constituante-voulue-par-jean-luc-melenchon-est-elle-possible-58777",
 ce2024:"https://conseil-etat.fr/actualites/pluralisme-et-independance-de-l-information-l-arcom-devra-se-prononcer-a-nouveau-sur-le-respect-par-cnews-de-ses-obligations",
 c8:"https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE4625.pdf",
 c8w9:"https://www.ozap.com/actu/pourquoi-dire-que-larcom-est-responsable-de-la-fermeture-de-c8-comme-le-pretendent-cyril-hanouna-et-pascal-praud-est-faux/648893",
 aud25:"https://www.ozap.com/actu/audiences-annuelles-2025-tf1-toujours-solide-leader-france-2-redescend-de-son-nuage-w9-et-canal-en-forme-record-historique-pour-arte/653093",
 anConc:"https://questions.assemblee-nationale.fr/dyn/docs/RAPPANR5L17B2429.raw",
 acrimed:"https://www.acrimed.org/Medias-francais-qui-possede-quoi",
 louisHachette:"https://lessentieldeleco.fr/8461-a-qui-appartiennent-les-medias-francais/",
 cage:"https://www.assemblee-nationale.fr/dyn/16/comptes-rendus/cetnt/l16cetnt2324006_compte-rendu.pdf",
 fox:"https://www.nber.org/papers/w12169",
 vsa:"https://www.clubic.com/actualite-592201-souriez-vous-etes-filmes-la-videosurveillance-algorithmique-se-prolonge-jusqu-en-2027.html",
 vsaShop:"https://www.vie-publique.fr/loi/302101-algorithmes-lutte-contre-le-vol-dans-les-commerces-proposition-de-loi",
 aiAct:"https://www.leclubdesjuristes.com/intelligence-artificielle/ia-act-linterdiction-des-systemes-dintelligence-artificielle-a-risque-inacceptable-entre-en-application-9078/",
 aiBias:"https://artificialintelligenceact.eu/fr/recital/32/",
 dcEau:"https://www.senat.fr/lessentiel/ppl24-348.pdf",
 dcLoi:"https://www.vie-publique.fr/loi/302597-implatation-des-data-centers-en-france-proposition-de-loi",
 dcSenat:"https://www.senat.fr/rap/l25-435/l25-4351.pdf",
 dcElec:"https://www.assemblee-nationale.fr/dyn/17/amendements/2247/AN/1479.pdf",
 dcUS:"https://www.assemblee-nationale.fr/dyn/17/amendements/0481/CSVIEECO/849.pdf",
 smicDE:"https://cepr.org/voxeu/columns/reallocation-effects-minimum-wage",
 dube:"https://www.gov.uk/government/publications/impacts-of-minimum-wages-review-of-the-international-evidence",
 portugal:"https://www.thenation.com/?p=326506",
 portugalC:"https://theloop.ecpr.eu/austerity-by-stealth-how-the-socialist-government-in-portugal-managed-electoral-success-and-deficit-reduction/",
 portugalF:"https://www.fraserinstitute.org/fr/commentary/austerity-not-increased-spending-helped-lay-groundwork-portugals-recovery",
 fmiAust:"https://ideas.repec.org/a/bla/jeurec/v12y2014i4p949-968.html",
 dk:"https://www.deutsche-digitale-bibliothek.de/item/IK4GQAMXY3MYY2Y3BMPIXGWG2Y4SCKB5",
 dkKids:"https://discovery.ucl.ac.uk/id/eprint/10188800",
 dkLong:"https://docs.iza.org/dp16077.pdf",
 isf:"https://www.strategie.gouv.fr/sites/strategie.gouv.fr/files/atoms/files/fs-2023-rapport-isf-quatrieme_rapport_complet_17octobre_avis.pdf",
 rtt35:"https://www.insee.fr/fr/statistiques/1376464",
 rtt35c:"https://institutmontaigne.org/expressions/les-35-heures-efficaces-et-peu-couteuses-notre-reaction-en-quatre-points",
 tepa:"https://www.ipp.eu/?p=24867",
 irlande:"https://laviedesidees.fr/Les-assemblees-citoyennes-en-Irlande",
 chili:"https://laviedesidees.fr/Un-enorme-gachis",
 chili20:"https://www.cogitatiopress.com/politicsandgovernance/article/download/9197/4316"
});

/* ---- Profil et positions de Jean-Luc Mélenchon ---- */
PROFILS.melenchon.why="Réduire le pouvoir du président et donner plus de pouvoir aux citoyen·nes, en changeant de Constitution. Comment : un premier référendum lance l'élection d'une assemblée chargée d'écrire une nouvelle Constitution, la VIe République ; son texte est ensuite soumis à un second référendum. En attendant, on gouverne avec les règles actuelles. Les citoyen·nes pourraient proposer ou abroger une loi et révoquer un·e élu·e par référendum ; les député·es seraient élu·es à la proportionnelle et le 49.3 disparaîtrait. Côté économie : planification écologique et forte redistribution (impôt sur le revenu à 14 tranches, Smic à 1 700 € net).";
POS.institutions.melenchon=["Changer de Constitution pour réduire le pouvoir du président : un référendum lance l'élection d'une assemblée constituante, dont le texte est soumis à un second référendum ; référendum d'initiative citoyenne pour proposer ou abroger une loi et révoquer un·e élu·e ; proportionnelle ; fin du 49.3 ; vote à 16 ans","L'Avenir en commun, nov. 2026 ; Public Sénat","v","Plus de pouvoir aux citoyen·nes"];
POS.logement.melenchon[0]="Zéro sans-abri à la fin du quinquennat, avec le « logement d'abord » ; 200 000 logements publics par an ; loyers gelés puis encadrés partout ; aucune expulsion sans relogement ; garantie universelle des loyers ; meublés touristiques limités à 60 jours par an";
POS.travail.melenchon[0]="Relance par l'argent public : 81,7 Md€ de dépenses nouvelles dès 2027, financées par 106,4 Md€ de recettes nouvelles, et 500 000 emplois agricoles ; 35 h effectives avec heures sup mieux payées ; 32 h dans les métiers pénibles ou de nuit ; sixième semaine de congés payés ; assurance chômage dès le premier jour ; veto suspensif du CSE sur les licenciements";
POS.travail.melenchon[1]="L'Avenir en commun, nov. 2026 ; contre-budget, LCP";
POS.numerique.melenchon[0]="Reconnaissance faciale interdite dans l'espace public ; IA interdite pour noter les gens, surveiller les allocataires ou faire de la police prédictive ; une autorité publique autorise les IA à haut risque ; accès minimal gratuit à Internet ; un interlocuteur humain garanti dans toute démarche ; logiciels libres dans les administrations";

/* ---- Nouvelles catégories ---- */
const X7=()=>["Pas encore vérifié","","x",""];
const fill7=o=>{const r={};CANDS.forEach(c=>{r[c.id]=o[c.id]||X7()});return r};
const T7=Object.fromEntries(THEMES.map(t=>[t.id,t]));
const VOT="https://votons-2027.fr/themes/institutions";
T7.jeunesse=NT("jeunesse","Jeunesse",VOT,[]);
T7.sport=NT("sport","Sport",VOT,[]);
T7.famille=NT("famille","Famille et natalité",VOT,[],{note:"<b>Toutes les familles.</b> La famille s'entend ici au sens large : couples mariés ou non, familles monoparentales, recomposées, homoparentales, coparentalité."});
T7.laicite=NT("laicite","Laïcité et religions",VOT,[],{note:"<b>La règle aujourd'hui.</b> La loi de 1905 sépare les Églises et l'État : l'État ne reconnaît ni ne finance aucun culte, et garantit à chacun·e la liberté de croire ou non. La neutralité religieuse s'impose aux agents publics ; les usagers restent libres, avec des exceptions, comme les signes religieux visibles interdits aux élèves des écoles publiques depuis 2004. L'Alsace-Moselle garde un régime à part, le concordat, où l'État rémunère certains cultes."});
T7.outremer=NT("outremer","Outre-mer",VOT,[]);
T7.animaux=NT("animaux","Bien-être animal",VOT,[],{neutral:true,nw:"notre grille mesure les effets sur les ménages ; la protection des animaux relève d'un autre choix de valeurs."});
T7.numerique.t="Numérique et intelligence artificielle";
T7.numerique.nw="les effets dépendent surtout de choix de libertés et de souveraineté, difficiles à classer pour ou contre le plus grand nombre.";
T7.numerique.note=`<b>À savoir.</b> Les caméras « algorithmiques », testées pendant les JO de 2024, ont été prolongées jusqu'à fin 2027 malgré des évaluations aux résultats limités (<a href="${SRC.vsa}">Clubic, d'après le Sénat</a>). Dans l'Union européenne, la reconnaissance faciale en direct par la police dans l'espace public est interdite depuis février 2025, sauf exceptions (<a href="${SRC.aiAct}">Club des juristes</a>). Les centres de données, qui font tourner l'IA, ont consommé environ 10 TWh d'électricité en 2022 (<a href="${SRC.dcElec}">RTE, cité à l'Assemblée</a>) ; en France, ils prélèvent peu d'eau, 0,02 % de la consommation nationale, car ils se refroidissent surtout à l'électricité (<a href="${SRC.dcEau}">Sénat</a>).`;
if(T7.territoires)T7.territoires.nw="la répartition des terres et des territoires mêle des choix d'aménagement dont les effets varient selon les lieux.";
if(T7.commerce)T7.commerce.nw="protectionnisme et libre-échange font des gagnant·es et des perdant·es différents selon les secteurs et les régions.";
if(T7.europe)T7.europe.nw="les choix européens et de défense relèvent de la géopolitique plus que d'un effet direct sur les ménages.";
if(T7.monde)T7.monde.nw="la politique étrangère relève de choix géopolitiques plus que d'un effet direct sur les ménages.";

const AEC7="L'Avenir en commun, nov. 2026";
POS.jeunesse=fill7({
 melenchon:["Garantie d'autonomie de 1 337 € par mois pour les jeunes qui ne dépendent plus du foyer fiscal de leurs parents ; 30 000 logements pour les jeunes pendant 5 ans ; université gratuite et fin de Parcoursup ; jeunes de l'aide sociale à l'enfance accompagné·es jusqu'à 25 ans ; vote à 16 ans",AEC7,"v","Revenu, logement et études pour les jeunes"],
 lepen:["Permis de conduire gratuit à 18 ans pour les jeunes au casier judiciaire vierge ; pas d'impôt sur le revenu avant 30 ans, jusqu'à quatre fois le Smic ; prime d'activité pour les jobs étudiants ; cotisation étudiante (CVEC, 105 €) supprimée ; « priorité nationale » pour le logement étudiant ; 100 000 logements étudiants en cinq ans (2022)","LCP, 6 oct. 2026 ; « 22 mesures », 2022","o","Des gratuités utiles, mais l'exonération d'impôt profite surtout aux jeunes les mieux payés, et le logement étudiant serait attribué selon la nationalité"]
});
POS.sport=fill7({
 melenchon:["4 h d'éducation physique par semaine et natation obligatoire à l'école ; sport amateur financé par une taxe sur les droits télé et les transferts ; publicité pour les paris sportifs interdite ; plan d'urgence pour les équipements de proximité",AEC7,"v","Le sport accessible à toutes et tous"]
});
POS.famille=fill7({
 melenchon:["Congé de naissance de 20 semaines pour chaque parent ; 500 000 places d'accueil des tout-petits et crèches publiques gratuites ; statut de famille monoparentale ; beau-parent reconnu ; congé de 7 jours au décès d'un proche, famille ou ami·e, et congé de proche aidant ouvert aux ami·es ; crédit d'impôt par enfant pour toutes les familles",AEC7,"v","Aide toutes les familles, y compris les familles choisies"],
 lepen:["Une part fiscale entière dès le 2e enfant (3,5 Md€ en 2027) ; dons d'argent en famille moins taxés ; prêt à taux zéro pour les parents dès le 3e enfant (amendement de Jean-Philippe Tanguy)","LCP, 6 oct. 2026","o","Profite surtout aux familles qui paient l'impôt sur le revenu, d'autant plus qu'elles sont aisées"],
 retailleau:["Revenu familial de 240 € par enfant, de la naissance à 18 ans, en fusionnant 12 aides ; suspendable par un juge en cas de « défaillance éducative » ; aides maintenues pour les parents seuls et les moins de 3 ans ; instruction en famille possible jusqu'à 6 ans","« Mon projet pour la France » (via votons-2027.fr)","o","Une aide pour chaque enfant, mais la fusion peut réduire certaines aides et la suspension frapperait des foyers déjà en difficulté"]
});
POS.laicite=fill7({
 melenchon:["Fin du concordat d'Alsace-Moselle ; pas d'argent public pour les cultes",AEC7,"n",""],
 attal:[POS.discrim.attal[0],POS.discrim.attal[1],"r","Vise une seule religion"],
 retailleau:["Inscrire dans la Constitution que nul ne peut invoquer sa religion pour échapper à la règle commune ; étendre la neutralité religieuse aux usagers des services publics, et plus seulement aux agents","« Mon projet pour la France » (via votons-2027.fr)","r","Restreindrait la liberté religieuse des usagers"]
});
POS.outremer=fill7({
 melenchon:["Bouclier qualité-prix renforcé et prime de vie chère étendue aux minima sociaux et au minimum vieillesse ; prix des billets d'avion vers l'Hexagone contrôlés ; dépollution et indemnisation intégrale des victimes du chlordécone ; 50 % de recrutements locaux dans la fonction publique ; rattrapage des routes et du rail à La Réunion et en Guyane",AEC7,"v","Contre la vie chère, et pour réparer"],
 lepen:["Un ministère d'État de la Mer et de l'Outre-mer","« 22 mesures », 2022 (via votons-2027.fr)","n",""],
 philippe:["Droit du sol suspendu à Mayotte",POS.discrim.philippe[1],"r","Réduit des droits selon l'origine des parents"]
});
POS.animaux=fill7({
 melenchon:["Fermes-usines interdites ; consommation moyenne de protéines animales réduite de moitié",AEC7,"n",""]
});

/* Nouvel ordre des catégories (Sécurité et police, absente de la liste reçue, est gardée après Laïcité) */
const ORDER7=["institutions","salaires","impots","travail","services","retraites","sante","handicap","santenv","climat","education","jeunesse","sport","culture","famille","justice","egalite","discrim","laicite","securite","logement","transports","agri","territoires","mer","outremer","animaux","numerique","tpe","groupes","commerce","immigration","europe","monde"];
THEMES.splice(0,THEMES.length,...ORDER7.filter(id=>T7[id]).map(id=>T7[id]),...Object.values(T7).filter(t=>!ORDER7.includes(t.id)));

/* ---- Évaluations extérieures ---- */
EVAL.t="Aucune évaluation indépendante complète des programmes 2027 à ce jour. Les chiffrages annoncés viendront d'instituts qui ont chacun une orientation : Institut Montaigne (libéral, financé par des entreprises), Fondation iFRAP (libérale, financée par des dons privés), OFCE (centre de recherche de Sciences Po, souvent classé keynésien). Plus parlant : ce que des politiques semblables ont donné ailleurs, ci-dessous.";
EVAL.u=null;

/* ---- Fiches « En savoir plus » ---- */
const FICHES=[
{id:"smic",t:"Augmenter le Smic : qu'est-ce que ça change ?",theme:"salaires",themes:["salaires"],
 who:["arthaud","melenchon","tondelier","glucksmann","villepin","attal","philippe","retailleau","lisnard","lepen"],
 kid:["Le Smic, c'est le salaire le plus bas autorisé pour un temps plein : 1 477,93 € net par mois depuis juin 2026.","Quand il augmente, les salarié·es au Smic gagnent plus, et souvent aussi celles et ceux payé·es juste au-dessus.","La grande crainte : que les patrons embauchent moins. Des chercheur·ses l'ont vérifié dans plusieurs pays."],
 kidSrc:[["service-public.fr",SRC.smic26]],
 ailleurs:[
  ["Allemagne, 2015","Premier salaire minimum national (8,50 € de l'heure), qui touchait 15 % des salarié·es. Les salaires des moins payé·es ont nettement augmenté, sans baisse de l'emploi ; des salarié·es sont passé·es d'entreprises peu productives à des entreprises qui paient mieux.","Dustmann et al., 2022",SRC.smicDE],
  ["Royaume-Uni, depuis 2016","Une revue des études internationales, commandée par le gouvernement conservateur, conclut à un effet très faible sur l'emploi et à une hausse nette des revenus des moins payé·es. Elle conseille de surveiller les effets si l'on va beaucoup plus loin.","Dube, 2019",SRC.dube],
  ["Portugal, 2015-2019","Le salaire minimum, gelé à 485 € jusqu'en 2014, passe à 600 € ; le chômage baisse de 12 % à 6,3 %.","The Nation",SRC.portugal]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce qui joue pour","Plus de pouvoir d'achat pour les bas salaires, donc plus de consommation ; moins de travailleur·ses pauvres ; les entreprises les moins productives sont poussées à s'améliorer."],
  ["Ce qui joue contre","Le coût du travail augmente, surtout pour les petites entreprises à faibles marges ; une hausse très forte et très rapide peut freiner des embauches, en particulier des moins qualifié·es."],
  ["Ce qui fait la différence","Le niveau et le rythme de la hausse, l'aide éventuelle aux TPE, et les salaires juste au-dessus du Smic : sans indexation, l'échelle des salaires se tasse."]]},
{id:"relance",t:"Relancer ou économiser : que se passe-t-il ?",theme:"services",themes:["services","travail"],
 who:[["melenchon",null,"relance"],["glucksmann",null,"relance"],["roussel",null,"relance"],["arthaud",null,"relance"],["attal",null,"austerite"],["philippe",null,"austerite"],["lisnard",null,"austerite"],["retailleau",null,"austerite"],["lepen",null,"austerite"]],
 kid:["Quand l'État dépense plus (salaires, investissements, services publics), cet argent devient le revenu de quelqu'un, qui le dépense à son tour : c'est la relance.","Quand l'État dépense moins pour réduire sa dette, c'est l'austérité, qu'on appelle aussi la rigueur.","La vraie question : laquelle fait le plus de bien à l'économie, et à qui ?"],
 ailleurs:[
  ["Pays riches, 1980-2009","En étudiant 17 pays de l'OCDE, des économistes du FMI trouvent que réduire le déficit freine l'activité et la consommation à court terme : pas d'« austérité qui relance ».","Guajardo, Leigh et Pescatori, 2014",SRC.fmiAust],
  ["Zone euro, 2010-2012","Les pays qui ont fait le plus d'austérité ont eu moins de croissance que prévu : l'effet des coupes avait été sous-estimé.","Blanchard et Leigh, FMI, 2013",SRC.blanchard],
  ["Portugal, 2015-2019","Un gouvernement de gauche annule des baisses de salaires et de pensions et augmente le salaire minimum : le chômage passe de 12 % à 6,3 % et le déficit tombe presque à zéro.","The Nation",SRC.portugal],
  ["Portugal, la critique","Des chercheur·ses parlent d'« austérité discrète » : l'investissement public a été comprimé et l'attente pour une opération s'est allongée de plusieurs mois. D'autres notent que la reprise avait commencé avant 2015.","ECPR ; Fraser Institute",SRC.portugalC]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce qui joue pour la relance","Quand le chômage est élevé, l'argent public dépensé crée de l'activité, donc des recettes ; investir dans le logement, les transports ou l'énergie peut rapporter sur le long terme."],
  ["Ce qui joue pour les économies","La dette publique est élevée et les taux d'intérêt ont remonté : les intérêts pèsent de plus en plus lourd dans le budget."],
  ["Ce qui fait la différence","Le moment (crise ou non), ce qu'on coupe ou ce qu'on finance, qui paie (les ménages modestes ou les plus riches), et les importations : une partie de l'argent d'une relance part à l'étranger."]]},
{id:"aidesnat",t:"Retarder les aides selon la nationalité : quels effets ?",theme:"discrim",themes:["discrim","immigration"],
 who:["lepen","retailleau","lisnard","philippe"],
 kid:["Aujourd'hui déjà, une personne non européenne doit avoir un titre de séjour qui l'autorise à travailler depuis cinq ans pour toucher le RSA, sauf réfugié·es et titulaires d'une carte de résident.","Plusieurs candidat·es veulent aller plus loin : priver d'autres aides, pendant des années, des personnes qui vivent et travaillent légalement en France.","En 2024, le Conseil constitutionnel a jugé contraire à la Constitution une condition de cinq ans pour ces aides."],
 kidSrc:[["Gisti",SRC.rsaGisti],["vie-publique.fr",SRC.ripCC]],
 ailleurs:[
  ["Danemark, 2002","Les aides des réfugié·es arrivé·es après juillet 2002 sont réduites jusqu'à 50 %. À court terme, plus d'hommes trouvent un emploi ; mais les revenus des familles chutent durablement, beaucoup de femmes quittent le marché du travail et les vols augmentent.","Andersen, Dustmann et Landersø, 2019",SRC.dk],
  ["Danemark, les enfants","Les enfants de ces familles ont eu de moins bonnes notes, moins d'années d'études et de plus faibles salaires une fois adultes ; les adolescent·es ont été bien plus souvent condamné·es.","Dustmann, Landersø et Andersen, 2024",SRC.dkKids],
  ["Danemark, à long terme","La hausse de l'emploi n'a duré que peu de temps ; la réforme a été abrogée une dizaine d'années plus tard.","IZA, 2023",SRC.dkLong]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","Économiser sur les dépenses sociales, inciter à travailler plus vite et rendre le pays moins « attractif »."],
  ["Ce que montrent les études","L'effet sur l'emploi est court ; la pauvreté des familles et ses conséquences sur les enfants durent, et coûtent ensuite à toute la société."],
  ["Ce qui pose question","Ces personnes paient les mêmes impôts et les mêmes cotisations ; le Conseil constitutionnel a déjà censuré une telle condition."]]},
{id:"tempstravail",t:"Travailler moins ou travailler plus ?",theme:"travail",themes:["travail"],
 who:["arthaud","melenchon","roussel","retailleau","philippe","lisnard"],
 kid:["En France, la durée légale du travail est de 35 heures par semaine : au-delà, ce sont des heures supplémentaires, payées plus cher.","Certain·es veulent la réduire, à 32 heures, pour partager le travail et vivre mieux ; d'autres veulent qu'on travaille plus, en rendant les heures supplémentaires moins coûteuses."],
 ailleurs:[
  ["France, 35 heures (1998-2002)","Environ 350 000 emplois créés selon la Dares et l'Insee, sans déséquilibre financier apparent pour les entreprises.","Insee, 2005",SRC.rtt35],
  ["… et la critique","Une partie de ces emplois est due aux baisses de cotisations qui accompagnaient la réforme ; rien ne prouve qu'une baisse du temps de travail sans aide publique créerait autant d'emplois.","Institut Montaigne, 2014",SRC.rtt35c],
  ["France, heures sup défiscalisées (2007)","La loi TEPA a coûté environ 4,5 Md€ par an. Les heures supplémentaires déclarées ont augmenté, mais pas les heures réellement travaillées : il s'agissait surtout d'optimisation fiscale.","Cahuc et Carcillo, IPP, 2012",SRC.tepa]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce qui joue pour réduire","Partager le travail quand le chômage est élevé ; moins d'épuisement et d'arrêts maladie ; on produit souvent plus par heure."],
  ["Ce qui joue pour allonger","Produire davantage pour financer les retraites et la dette ; répondre aux métiers qui manquent de bras."],
  ["Ce qui fait la différence","Qui paie la différence (l'entreprise, l'État ou le ou la salarié·e), les métiers concernés, et si les heures « en plus » sont vraiment travaillées."]]},
{id:"fortune",t:"Taxer les plus grandes fortunes : qu'a donné la fin de l'ISF ?",theme:"impots",themes:["impots"],
 who:["arthaud","melenchon","glucksmann","villepin"],
 kid:["L'impôt sur la fortune (ISF) touchait les ménages qui possédaient plus de 1,3 million d'euros. En 2018, il a été remplacé par un impôt sur la seule fortune immobilière (IFI).","But annoncé : que les plus riches investissent davantage dans les entreprises françaises.","Un comité d'évaluation placé auprès du Premier ministre a mesuré ce qui s'est passé."],
 ailleurs:[
  ["France, investissement","Aucun effet détecté sur l'investissement ni sur les salaires dans les entreprises les plus concernées ; un effet plus net sur les créations d'entreprises, dû surtout à d'autres baisses d'impôt.","France Stratégie, 2023",SRC.isf],
  ["France, coût","Plus de 4 milliards d'euros de recettes en moins en 2022.","France Stratégie, 2023",SRC.isf],
  ["France, exil fiscal","Depuis 2018, plus de contribuables fortunés reviennent en France qu'il n'en part, mais ces effectifs restent faibles.","France Stratégie, 2023",SRC.isf]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce qui joue pour taxer","Le patrimoine est bien plus concentré que les revenus : taxer les très grandes fortunes rapporte sans toucher la majorité."],
  ["Ce qui joue contre","Risque de départs à l'étranger ou d'optimisation ; certains biens sont difficiles à évaluer (entreprises non cotées, œuvres d'art)."],
  ["Ce qui fait la différence","Le seuil (qui est concerné), les exonérations (biens professionnels) et la coopération entre pays contre l'évasion fiscale."]]},
{id:"constituante",t:"Changer la Constitution par référendum : comment ça marche ?",theme:"institutions",themes:["institutions"],
 who:["melenchon","lepen","retailleau","lisnard"],
 kid:["La Constitution, c'est la règle du jeu du pays : qui décide quoi, et comment. Celle d'aujourd'hui date de 1958 : c'est la Ve République.","Elle donne beaucoup de pouvoir au président, qui nomme le Premier ministre et peut dissoudre l'Assemblée ; le gouvernement peut faire passer une loi sans vote grâce au 49.3.","Plusieurs candidat·es veulent la changer par référendum, mais pas dans le même but."],
 ailleurs:[
  ["Islande, 2009-2012","Une nouvelle Constitution, écrite avec la participation des citoyen·nes, est largement approuvée par un référendum consultatif en 2012 ; elle n'est jamais entrée en vigueur.","La Vie des idées",SRC.irlande],
  ["Irlande, 2012-2018","Des assemblées de citoyen·nes tiré·es au sort ont préparé des référendums qui ont légalisé le mariage entre personnes de même sexe (2015) et l'avortement (2018).","La Vie des idées",SRC.irlande],
  ["Chili, 2020","78 % des électeur·rices votent pour écrire une nouvelle Constitution, et 79 % pour qu'elle le soit par une assemblée élue.","Politics and Governance",SRC.chili20],
  ["Chili, 2022 et 2023","Un premier texte très progressiste est rejeté à 62 % ; un second, nettement plus conservateur, à 55,7 %. Le pays garde la Constitution héritée de la dictature.","La Vie des idées, 2024",SRC.chili]],
 ecoT:"Les questions à se poser",
 eco:[["Qui écrit ?","Une assemblée élue pour l'occasion (LFI), ou le président qui pose directement une question au peuple (RN, Retailleau, Lisnard)."],
  ["Pour quoi faire ?","Rendre du pouvoir aux citoyen·nes (référendum d'initiative citoyenne, révocation des élu·es), ou passer outre les décisions du Conseil constitutionnel, le juge qui protège les droits fondamentaux."],
  ["Est-ce possible ?","Passer par un référendum de l'article 11, sans vote du Parlement, est discuté par les constitutionnalistes, pour la Constituante de LFI comme pour les référendums proposés à droite."]],
 ecoSrc:[["Public Sénat",SRC.constPS],["Public Sénat",SRC.lepenRef]]},
{id:"vsa",t:"Caméras « intelligentes » et reconnaissance faciale",theme:"numerique",themes:["numerique","securite"],
 who:["melenchon"],
 kid:["La vidéosurveillance algorithmique, ce sont des caméras reliées à un logiciel qui repère tout seul certaines situations : mouvement de foule, colis abandonné, personne au sol.","La reconnaissance faciale va plus loin : elle reconnaît qui vous êtes grâce à votre visage. Le visage devient une donnée « biométrique », comme une empreinte digitale.","Dans l'Union européenne, la reconnaissance faciale en direct par la police dans la rue est interdite depuis février 2025, sauf exceptions (terrorisme, recherche de victimes…)."],
 kidSrc:[["Club des juristes",SRC.aiAct]],
 ailleurs:[
  ["France, JO de 2024","Les caméras algorithmiques ont été testées ; les évaluations montrent des résultats limités, avec de fausses alertes. L'essai a pourtant été prolongé jusqu'à fin 2027 par la loi sur les JO de 2030.","Clubic, d'après le Sénat",SRC.vsa],
  ["France, magasins","En février 2026, l'Assemblée a voté l'essai de ces caméras dans les commerces contre le vol, jusqu'à fin 2027, sans reconnaissance faciale.","vie-publique.fr",SRC.vsaShop],
  ["Union européenne","Le règlement sur l'IA souligne que les imprécisions des systèmes d'identification biométrique peuvent produire des résultats biaisés et des effets discriminatoires.","Règlement européen sur l'IA, considérant 32",SRC.aiBias]],
 ecoT:"Les questions à se poser",
 eco:[["Est-ce efficace ?","Les bilans de l'essai des JO sont limités : de fausses alertes mobilisent des agents, et certaines fonctions n'ont pas été testées en conditions réelles."],
  ["Et nos libertés ?","Se savoir filmé et analysé en permanence change les comportements, par exemple pour aller manifester ; les erreurs peuvent viser plus souvent certaines personnes."],
  ["Jusqu'où ?","Un essai prolongé sans bilan solide tend à devenir permanent ; la frontière avec la reconnaissance faciale dépend de la loi, qui peut changer."]]},
{id:"datacenters",t:"L'intelligence artificielle, l'eau et l'électricité",theme:"numerique",themes:["numerique","climat"],
 who:["melenchon","attal","philippe","retailleau"],
 kid:["Une IA tourne dans des centres de données : d'immenses bâtiments remplis d'ordinateurs qui chauffent et qu'il faut refroidir.","Pour les refroidir, il faut de l'eau ou de l'électricité. En France, c'est surtout l'électricité ; aux États-Unis, souvent l'eau.","La France compte environ 300 centres de données, et 52 projets sont en préparation."],
 kidSrc:[["Sénat",SRC.dcEau],["Sénat",SRC.dcSenat]],
 ailleurs:[
  ["France, électricité","Les centres de données ont consommé environ 10 TWh d'électricité en 2022 ; les projets en cours pourraient porter leur puissance à 2,3 GW en 2035.","RTE, cité à l'Assemblée ; Sénat",SRC.dcElec],
  ["France, eau","681 000 m³ d'eau en 2023, soit 0,02 % de l'eau consommée dans le pays.","Sénat, d'après l'Arcep",SRC.dcEau],
  ["États-Unis","Une seule grande entreprise du numérique a prélevé 28 milliards de litres d'eau en un an, aux deux tiers de l'eau potable, surtout pour refroidir ses centres de données ; +82 % entre 2018 et 2022.","Amendement déposé à l'Assemblée",SRC.dcUS],
  ["France, la loi","Au printemps 2026, le Sénat a adopté un texte qui permet de classer les grands centres de données « projets d'intérêt national majeur », pour accélérer les procédures (urbanisme, raccordement électrique).","vie-publique.fr",SRC.dcLoi]],
 ecoT:"Les questions à se poser",
 eco:[["Qui passe en premier ?","En cas de sécheresse ou de pic de consommation, entre les habitant·es, l'agriculture et les centres de données, la loi doit fixer les priorités ; des élu·es craignent que les procédures accélérées réduisent la consultation locale."],
  ["Qui contrôle ?","Héberger les données en France ou en Europe protège des lois étrangères ; reste à savoir qui possède et dirige ces centres."],
  ["Qu'y gagne-t-on ?","La chaleur produite peut chauffer des logements si on la récupère ; les recettes et les emplois dépendent de chaque projet."]]}
];

/* ---- Présence médiatique ---- */
const MBLOC=[["Gauche radicale","#cf2f3f"],["Gauche sociale-démocrate","#ec86b4"],["Centre","#c98a00"],["Droite","#2b7bd1"],["Extrême droite","#4b3f9f"]];
const TDP={per:"du 27 octobre au 27 novembre 2026",all:[26.65,44.25,101.97,154.77,207.53],pol:[15.23,37.43,54.58,43.48,51.23],crit:[46,24,28,15,20],critVol:[14565,3686,9944,3292,7267],anim:59,
 chan:[["CNews",[53,14,23,4,6]],["Europe 1",[46,9,32,6,7]],["BFMTV",[30,8,24,11,27]],["franceinfo",[19,6,27,15,33]],["France Inter",[26,3,23,10,38]]]};
const OWN=[["Public : France Télévisions et Arte",32.5,"#257de0","L'État"],["Groupe TF1 : TF1, TMC, LCI…",27.2,"#f47230","Famille Bouygues (BTP, télécoms)"],["Groupe M6 : M6, W9, Gulli…",13.3,"#00b894","Groupe allemand Bertelsmann"],["RMC BFM : BFMTV, RMC Story…",7.5,"#f2a600","Rodolphe Saadé (CMA CGM, transport maritime)"],["Groupe Canal+ : CNews…",6.0,"#ee7fac","Groupe Bolloré, actionnaire majoritaire"],["Autres chaînes",13.5,"#a3a39c","L'Équipe, chaînes locales, câble, satellite…"]];
const ABLOC={"La France insoumise":0,"Parti communiste français":0,"Lutte ouvrière":0,"Nouveau parti anticapitaliste":0,"Révolution permanente":0,"Parti socialiste":1,"Les Écologistes":1,"Divers gauche":1,"Place publique":1,"Renaissance":2,"Horizons":2,"MoDem":2,"UDI":2,"Divers centre":2,"Les Républicains":3,"Divers droite":3,"Nouvelle Énergie":3,"Rassemblement national":4,"UDR (Ciotti)":4,"Reconquête":4,"Identité-Libertés":4};
const PCOL={"Rassemblement national":"#14275e","Renaissance":"#d99a00","La France insoumise":"#cc2443","Parti socialiste":"#e8557a","Les Républicains":"#0b5cad","Divers droite":"#6f9fd8","Divers gauche":"#f2a0b5","Les Écologistes":"#1f9d55","Horizons":"#2a7fc1","Place publique":"#d6337a","MoDem":"#f08a00","Parti communiste français":"#d40000","Reconquête":"#2b2b48","UDR (Ciotti)":"#3b3f7a","Sans étiquette":"#8a8a83","Divers":"#a3a39c"};
FICHES.forEach(f=>{f.s={smic:"le Smic",relance:"relancer ou économiser",aidesnat:"aides et nationalité",tempstravail:"le temps de travail",fortune:"l'impôt sur la fortune",constituante:"changer la Constitution",vsa:"caméras et reconnaissance faciale",datacenters:"l'IA, l'eau et l'électricité"}[f.id]});

/* ===== v8 : profils réordonnés, retraites du RN, pompiers, fiches ciblées, calculateur, médias ===== */
Object.assign(SRC,{
 rnRetr:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen",
 rnCapi:"https://lcp.fr/actualites/reforme-des-retraites-c-est-quoi-la-capitalisation-obligatoire-que-marine-le-pen-veut",
 pbs:"https://www.insee.fr/fr/metadonnees/definition/c1354",
 cvae:"https://www.economie.gouv.fr/entreprises/cotisation-valeur-ajoutee-entreprise-cvae",
 cvaeTPE:"https://www.entreprises.gouv.fr/files/files/en-pratique/etudes-et-statistiques/themas/thema_3_cvae.pdf",
 defaill:"https://www.banque-france.fr/en/node/1922451",
 cice:"https://www.vie-publique.fr/en-bref/276413-credit-dimpot-le-cice-t-il-atteint-ses-objectifs",
 israel:"https://www.lalibre.be/international/moyen-orient/2023/03/09/la-reforme-judiciaire-qui-ferait-disrael-une-dictature-PLL6PWBR3BAO5JX7BITN4IFKCE/",
 pologne:"https://www.chd.lu/sites/default/files/2026-05/1_stress-test_la-cjue-comme-rempart-contre-derives.pdf",
 hongrie:"https://www.vie-publique.fr/en-bref/296788-financements-europeens-la-hongrie-perd-un-milliard-deuros",
 fpNat:"https://www.justice.fr/fiche/conditions-acces-fonction-publique",
 mercosur:"https://www.europe1.fr/node/523598",
 feux:"https://lcp.fr/actualites/feux-les-candidats-declares-a-l-election-presidentielle-somment-le-gouvernement-d-agir",
 planFeu:"https://lafranceinsoumise.fr/wp-content/uploads/2026/09/1.-LIVRET-PlanFeu-D-Site.pdf",
 fnspf:"https://www.pompiers.fr/wp-content/uploads/2026/06/Document-dinterpellation-FNSPF_Elections-senatoriales-2026_VF.pdf",
 fnspfDir:"https://www.pompiers.fr/wp-content/uploads/2026/05/Elections-CATSIS-2026_PaP.pdf",
 bouygues:"https://www.wikiwand.com/en/articles/Martin_Bouygues",
 bouyguesSarko:"https://littlesis.org/person/80127-Martin_Bouygues",
 bouyguesSenat:"https://www.publicsenat.fr/actualites/politique/martin-bouygues-minimise-l-influence-du-groupe-tf1-et-riposte-aux-propos-de",
 saadeBFM:"https://www.cbnews.fr/node/85928",
 saadeIndep:"https://www.ozap.com/actu/-je-ne-reagirai-pas-bien-et-je-le-ferai-savoir-rodolphe-saade-nouveau-proprietaire-de-bfmtv-et-rmc-repond-a-la-question-de-l-independance-des-redactions/643003",
 saadeTemps:"https://www.letemps.ch/economie/desormais-proprietaire-de-bfmtv-rodolphe-saade-se-mue-en-nouveau-bollore-du-paysage-francais",
 saadeMedias:"https://www.ozap.com/actu/altice-france-entre-en-negociations-exclusives-avec-cma-cgm-pour-la-vente-d-altice-media-bfmtv-rmc/642942",
 cmaM6:"https://www.ozap.com/actu/bfmtv-et-rmc-passent-sous-controle-de-rodolphe-saade-arthur-dreyfuss-quitte-la-tete-d-altice-media-nicolas-de-tavernost-nomme-directeur-general-par-interim/644730",
 bolloreSenat:"https://www.publicsenat.fr/actualites/politique/devant-les-senateurs-vincent-bollore-esquive-et-assure-qu-il-n-y-a-aucune",
 bolloreAN:"https://lcp.fr/actualites/commission-d-enquete-sur-la-tnt-je-n-ai-aucun-projet-ideologique-affirme-vincent-bollore",
 bolloreAP:"https://lcp.fr/actualites/le-sujet-ce-n-est-pas-l-audiovisuel-public-c-est-son-cout-declare-vincent-bollore-devant",
 ceAP:"https://lcp.fr/index%2ephp/actualites/audiovisuel-public-vincent-bollore-auditionne-ce-mardi-par-la-commission-d-enquete",
 canada95:"https://webarchiveweb.wayback.bac-lac.canada.ca/web/20160810135021/http://fin.gc.ca/budget95/binb/bref.pdf",
 canadaIRPP:"https://irpp.org/wp-content/uploads/assets/research/new-research-category/new-research-article-3/pmvol3no8.pdf",
 canadaC:"https://macleans.ca/politics/ottawa/revisiting-canadas-fiscal-miracle-a-different-take-on-the-deficit-fighting-story",
 phNarco:"https://www.lagazettefrance.fr/article/en-campagne-a-ales-edouard-philippe-prone-un-etat-d-urgence-narcotrafic"
});

/* ---- Profils : autoritarisme, puis économie, puis discriminations ; l'étiquette n'est plus répétée ---- */
PROFILS.lepen.why="Autoritarisme : réviser la Constitution par référendum en contournant le Parlement, malgré les mises en garde du président du Conseil constitutionnel. Économie : 140 Md€ d'économies d'ici 2032 et des baisses d'impôts ciblées, avec du protectionnisme : le RN combat les accords de libre-échange comme celui avec le Mercosur. Discriminations inscrites jusque dans la Constitution : une « priorité nationale » ferait passer les personnes sans la nationalité française après les autres pour l'emploi, le logement et les aides. Aujourd'hui, seules quelques règles de ce type existent (le RSA après cinq ans de titre de séjour, les postes de fonctionnaire titulaire réservés aux Européen·nes) : le RN veut en faire un principe général. Des postes de l'État seraient aussi fermés aux Français binationaux (2024).";
PROFILS.zemmour.why="Discriminations selon la nationalité (aides sociales réservées, fin du droit du sol) et projet de « remigration ». Pas de programme 2027 publié.";
PROFILS.retailleau.why="Autoritarisme : permettre de « censurer la censure » du Conseil constitutionnel, c'est-à-dire passer outre le juge qui protège les droits fondamentaux, et qui a déjà jugé contraire à la Constitution une condition de cinq ans pour les aides sociales. Économie libérale : près de 200 Md€ d'économies. Discriminations : une personne qui vit et travaille légalement en France sans la nationalité française attendrait cinq ans avant de toucher les aides sociales ; le droit du sol serait supprimé, comme l'AME qui soigne les personnes sans papiers.";
PROFILS.lisnard.why="Autoritarisme : le droit français passerait au-dessus des décisions de la Cour européenne des droits de l'homme et de la Cour de justice de l'UE sur l'immigration, avec une sortie de la CEDH « en dernier recours », et un référendum contre les censures du Conseil constitutionnel. Économie libérale : dépense publique sous 50 % du PIB en dix ans, la moitié des agences publiques supprimée. Discriminations : les personnes qui vivent légalement en France sans la nationalité française n'auraient droit aux prestations sociales non contributives qu'après cinq ans ; fin du droit du sol automatique ; AME supprimée.";
PROFILS.philippe.why="Mesures autoritaires : instructions individuelles du ministre de la Justice aux procureurs, reconnaissance faciale possible en « état d'urgence narcotrafic », limité dans le temps et dans l'espace. Économie : retraite à 65 ans avec 45 annuités, 250 000 postes de fonctionnaires en moins, temps de travail fixé par chaque entreprise. Discriminations : aides sociales des personnes sans la nationalité française alignées sur la moyenne européenne, droit du sol suspendu à Mayotte. Il ne s'attaque pas aux juges qui protègent les droits fondamentaux (Conseil constitutionnel, CEDH) : droite, pas extrême droite.";
PROFILS.attal.why="Économie : aucune hausse d'impôt, baisse des impôts de production, 100 000 postes publics en moins, pilier de capitalisation pour les retraites, 150 Md€ d'économies. Discrimination : interdire le voile dans l'espace public aux filles de moins de 15 ans, une mesure qui vise une seule religion (proposition de Renaissance, le parti qu'il dirige). Il ne s'attaque pas aux juges qui protègent les droits fondamentaux : droite, pas extrême droite.";

/* ---- Positions ---- */
POS.retraites.lepen=["Départ de 60 à 62 ans selon l'âge du premier emploi, mais le taux plein exige 40 annuités (début avant 20 ans) à 42 annuités (début après 23 ans) : qui commence après 23 ans n'a pas le taux plein avant 65 ans. Trimestres plus durs à valider : au moins un mi-temps sur le trimestre, environ 225 heures quel que soit le salaire, contre un salaire de 150 heures payées au Smic aujourd'hui (1 803 € brut en 2026) ; moins de droits pendant le chômage, sans détail ; décote portée de 1,25 % à 5 % par trimestre manquant (Jordan Bardella a aussi cité 2,5 %), jusqu'à 50 % ; pilier de capitalisation obligatoire pour les moins de 52 ans, sans cotisation en plus : environ 500 € par an et par actif, pris sur le 1 % logement, le Fnal et la moitié des fonds de la formation professionnelle, pour un complément estimé à 340 € par mois","Public Sénat ; LCP ; Sud Radio, 17 nov. 2026","o","Avance le départ pour les carrières commencées tôt, mais durcit l'accès au taux plein : perdant pour la plupart des intermittent·es, les temps partiels, les chômeur·ses et les carrières hachées ; la capitalisation est financée en prenant sur le logement et la formation"];
POS.services.lepen=["140 Md€ d'économies d'ici 2032, dont 3,4 Md€ dès 2027 sur les agences de l'État ; le reste n'est pas détaillé","Public Sénat, 6 oct. 2026","r","Des économies de cette ampleur supposent de réduire des services publics"];
POS.services.retailleau[2]="r";POS.services.retailleau[3]="Des économies de cette ampleur supposent de réduire des services publics, même sans détail publié";
POS.numerique.philippe[0]="Reconnaissance faciale possible en « état d'urgence narcotrafic », dans une ville et pour une durée limitée ; "+POS.numerique.philippe[0];POS.numerique.philippe[1]+=" ; AFP, 7 sept. 2026";

/* Pompiers et secours, juste après les hôpitaux */
const T8=Object.fromEntries(THEMES.map(t=>[t.id,t]));
T8.pompiers=NT("pompiers","Pompiers et secours",SRC.feux,[],{note:`<b>À savoir.</b> Le secours d'urgence aux personnes représente près de 87 % des interventions des sapeurs-pompiers, et les services d'incendie et de secours voient leurs finances fragilisées (<a href="${SRC.fnspf}">FNSPF, 2026</a>). Les volontaires, pilier de la sécurité civile, s'inquiètent d'une directive européenne sur le temps de travail (<a href="${SRC.fnspfDir}">FNSPF</a>).`});
POS.pompiers=fill7({
 melenchon:["Recruter 50 000 sapeurs-pompiers volontaires d'ici 2030 ; une banque nationale de surveillance médicale pour protéger leur santé ; un plan contre les feux de forêt","LCP, juillet 2026 ; LFI, « Plan feu », sept. 2026","v","Plus de secours, mieux protégés"],
 attal:["Une flotte européenne de bombardiers d'eau, un « Canadair européen »","LCP, juillet 2026","v","Plus de moyens contre les feux"],
 lepen:["Annonce une loi sur la résilience, le statut des sapeurs-pompiers, leur financement et leur organisation, sans détail à ce jour","LCP, juillet 2026","g","Pas assez précis pour être évalué"]
});
{const i=THEMES.findIndex(t=>t.id==="sante");THEMES.splice(i+1,0,T8.pompiers);}

/* ---- Fiches : qui porte quelle politique, et ce qui s'en rapproche ailleurs ---- */
const F8=Object.fromEntries(FICHES.map(f=>[f.id,f]));
F8.smic.carry={arthaud:1,melenchon:1,tondelier:1,glucksmann:1};
F8.relance.carry={melenchon:"relance",glucksmann:"relance",roussel:"relance",arthaud:"relance",attal:"austerite",philippe:"austerite",lisnard:"austerite",retailleau:"austerite",lepen:"austerite"};
["austerite","austerite","relance","relance"].forEach((k,i)=>{F8.relance.ailleurs[i][4]=k});
{const A=F8.relance.ailleurs;const can=["Canada, 1995-1998","Le budget de 1995 prévoit près de 7 dollars d'économies pour 1 dollar d'impôt nouveau : les dépenses de programmes fédérales doivent passer de 120 à moins de 108 milliards de dollars entre 1993-1994 et 1996-1997. Trois ans plus tard, l'État fédéral est en excédent.","Ministère des Finances du Canada ; IRPP",SRC.canada95,"austerite"],
 canC=["Canada, la critique","Selon une relecture publiée par Maclean's, le déficit a d'abord disparu grâce à la croissance : les recettes ont augmenté de près d'un tiers en cinq ans, tandis que les dépenses, contenues quelques années, sont revenues à leur niveau de départ en cinq ans.","Maclean's",SRC.canadaC,"austerite"];
 F8.relance.ailleurs=[A[0],can,A[2],A[3],A[1],canC];}
F8.relance.kl={austerite:"Quand l'État réduit ses dépenses",relance:"Quand l'État relance"};
F8.tempstravail.kl={moins:"Travailler moins",plus:"Travailler plus"};
F8.aidesnat.carry={lepen:1,retailleau:1,lisnard:1,philippe:1};
F8.tempstravail.carry={arthaud:"moins",melenchon:"moins",roussel:"moins",retailleau:"plus",philippe:"plus",lisnard:"plus"};
["moins","moins","plus"].forEach((k,i)=>{F8.tempstravail.ailleurs[i][4]=k});
F8.fortune.carry={melenchon:1,villepin:1};
F8.vsa.carry={philippe:"rf"};F8.vsa.ailleurs.forEach((a,i)=>{a[4]=i===2?"rf":"vsa"});F8.vsa.kl={vsa:"Caméras algorithmiques",rf:"Reconnaissance faciale"};F8.vsa.ailleurs[2][5]="Proche de la reconnaissance faciale en « état d'urgence narcotrafic » (Philippe).";F8.vsa.who=["melenchon","philippe"];
F8.datacenters.carry={};
F8.constituante.carry={melenchon:"citoyens",lepen:"juges",retailleau:"juges",lisnard:"juges"};
F8.constituante.ailleurs.forEach(a=>{a[4]="citoyens";a[6]=["melenchon"]});
F8.constituante.ailleurs[0][5]="Proche de la méthode de LFI : une nouvelle Constitution écrite avec les citoyen·nes, puis soumise à référendum.";
F8.constituante.ailleurs[1][5]="Proche de l'idée de LFI de rendre la parole aux citoyen·nes, ici par le tirage au sort.";
F8.constituante.ailleurs[2][5]="La méthode de LFI : un premier référendum, puis une assemblée élue pour écrire le texte.";
F8.constituante.ailleurs[3][5]="La dernière étape de cette méthode : le texte doit encore être approuvé par référendum.";
F8.constituante.ailleurs.push(
 ["Israël, 2023","Le gouvernement veut permettre au Parlement d'annuler les décisions de la Cour suprême à la majorité simple. Des centaines de milliers de personnes manifestent ; début 2024, la Cour suprême invalide une mesure clé de la réforme.","La Libre Belgique ; Amnesty International ; Europe 1",SRC.israel,"juges","Proche de « censurer la censure » (Retailleau) et du référendum contre les censures du Conseil constitutionnel (Lisnard) : le pouvoir politique aurait le dernier mot sur les juges.",["retailleau","lisnard"]],
 ["Pologne, 2015-2023","La majorité reprend en main le Tribunal constitutionnel, qui conteste en 2021 la primauté du droit européen. La Pologne est condamnée à payer un million d'euros par jour pour une réforme de la justice contraire au droit européen.","Chambre des députés du Luxembourg ; Le Grand Continent",SRC.pologne,"juges","Proche des projets du RN et de Lisnard de faire passer le droit national avant les juges européens.",["lepen","lisnard"]],
 ["Hongrie, depuis 2010","Les juges constitutionnels voient leurs pouvoirs réduits et leur cour passer sous le contrôle de la majorité. Pour atteintes à l'État de droit, environ 19 Md€ de fonds européens sont bloqués, et plus d'un milliard a été définitivement perdu en 2025.","Université de Lausanne ; vie-publique.fr",SRC.hongrie,"juges","Proche des projets qui affaiblissent le contrôle des juges (RN, Retailleau, Lisnard).",["lepen","retailleau","lisnard"]]);
F8.constituante.kid[2]="Plusieurs candidat·es veulent la changer par référendum, mais pas de la même façon ni dans le même but : rendre du pouvoir aux citoyen·nes, ou donner au pouvoir en place le dernier mot face aux juges.";
F8.constituante.kl={citoyens:"Écrire la règle avec les citoyen·nes",juges:"Donner au pouvoir le dernier mot face aux juges"};
F8.constituante.cmp=[
 ["melenchon","Une assemblée constituante, puis des référendums d'initiative citoyenne","Le président lance par référendum l'élection d'une assemblée chargée d'écrire une nouvelle Constitution ; le texte est ensuite soumis au peuple. Ensuite, ce sont les citoyen·nes qui pourraient déclencher eux-mêmes un référendum, avec assez de signatures, pour proposer ou abroger une loi, ou révoquer un·e élu·e. But affiché : prendre du pouvoir au président pour le donner aux citoyen·nes et au Parlement."],
 ["lepen","Un référendum décidé par la présidente, sans passer par le Parlement","Réviser la Constitution directement par référendum, en contournant le Parlement, malgré les mises en garde du président du Conseil constitutionnel. But affiché : inscrire la « priorité nationale ». Une fois dans la Constitution, cette discrimination selon la nationalité ne pourrait plus être annulée par le Conseil constitutionnel, puisqu'il juge les lois d'après la Constitution. Le RN proposait aussi, en 2022, un référendum d'initiative citoyenne à 500 000 signatures."],
 ["retailleau","« Censurer la censure »","Un « pacte constitutionnel » soumis à référendum à la rentrée 2027, pour permettre de passer outre une décision du Conseil constitutionnel. Ce juge a déjà annulé une condition de cinq ans pour les aides sociales des personnes sans la nationalité française : la réforme permettrait de la rétablir."],
 ["lisnard","Un référendum contre les décisions du juge","Quand le Conseil constitutionnel censure une loi, un référendum pourrait la rétablir. Il veut aussi faire passer le droit français avant les décisions des juges européens sur l'immigration."]];
F8.constituante.cmpNote="Tout tient en deux questions. Qui choisit la question posée ? Avec le référendum d'initiative citoyenne, ce sont les citoyen·nes ; dans les projets du RN, de Retailleau et de Lisnard, c'est le pouvoir en place. Et à quoi sert le vote ? Ici, à passer outre les juges qui protègent les droits fondamentaux. Or une majorité peut viser une minorité : c'est pour cela que les démocraties confient à des juges le contrôle des lois. Les partisans de ces référendums répondent que le peuple doit avoir le dernier mot face à des juges qui ne sont pas élus.";

/* ---- Calculateur ---- */
const E8=Object.fromEntries(EFFETS.map(e=>[e.id,e]));
E8.agri_petit.d="Moins de 100 000 € de production par an";E8.agri_petit.now="L'Insee classe les fermes selon leur production : micro (moins de 25 000 € par an), petites (de 25 000 à 100 000 €), moyennes (de 100 000 à 250 000 €), grandes (plus de 250 000 €).";E8.agri_petit.u=SRC.pbs;
E8.agri_grand.d="Plus de 250 000 € de production par an";E8.agri_grand.now=E8.agri_petit.now;E8.agri_grand.u=SRC.pbs;
E8.fonction.c.lepen=["p","140 Md€ d'économies d'ici 2032, dont 3,4 Md€ dès 2027 sur les agences de l'État, le reste sans détail : des économies de cette ampleur supposent de réduire des services publics.",null,"Public Sénat, 6 oct. 2026"];
E8.fonction.c.retailleau=["p","Près de 200 Md€ d'économies, sans détail publié : des économies de cette ampleur supposent de réduire des services publics.",null,"Public Sénat, 2026"];
E8.tpe.c.melenchon=["g","Impôt sur les sociétés progressif, plus léger pour les petites entreprises ; crédit à taux zéro par un pôle public bancaire ; caisse de péréquation en cas de trou de trésorerie ; énergie à prix encadré ; retards de paiement des grands groupes sanctionnés ; taxe foncière plus refacturée aux commerçants locataires ; frais bancaires plafonnés ; plus de pouvoir d'achat pour les client·es. En face : le Smic à 1 700 € net augmente la masse salariale.",null,"L'Avenir en commun, nov. 2026"];
E8.tpe.c.attal=["m","Baisse des impôts de production ; aucune hausse d'impôt. Mais la CVAE ne touche que les entreprises de plus de 500 000 € de chiffre d'affaires : selon Bercy, les TPE et PME ne recevaient qu'un peu plus d'un cinquième du gain de sa suppression.",null,"votons-2027.fr ; ministère de l'Économie"];
["lisnard","retailleau","philippe"].forEach(id=>{const e=E8.tpe.c[id];if(e&&!/moyennes et grandes/.test(e[1]))e[1]+=". La baisse des impôts de production profite surtout aux entreprises moyennes et grandes."});
E8.futur.c.lepen=["m","Perdant·e pour la plupart des intermittent·es et pour les carrières avec des trous (temps partiel, contrats courts, chômage). Un trimestre ne se validerait plus avec un salaire (1 803 € brut aujourd'hui), mais avec au moins un mi-temps sur trois mois, environ 225 heures : 507 heures dans l'année en valideraient au mieux deux. Les droits liés au chômage seraient réduits, sans détail, et la décote passerait de 1,25 % à 5 % par trimestre manquant, jusqu'à 50 % de la pension. Gagnant·e avec une carrière complète commencée tôt : départ entre 60 et 62 ans, taux plein avec 40 à 42 annuités au lieu de 43 (qui commence à 23 ans l'a à 65 ans). Capitalisation obligatoire d'environ 500 € par an, sans cotisation en plus (l'argent est pris sur les fonds du logement et de la formation), pour un complément estimé à 340 € par mois.",null,"Public Sénat ; LCP ; Sud Radio, 17 nov. 2026"];
const mk8=(id,l,d,now,theme)=>{const c={},m={v:"g",o:"m",r:"p",g:"n"};for(const [cid,v] of Object.entries(POS[theme])){if(v[2]==="x"||v[2]==="n")continue;c[cid]=[m[v[2]]||"m",v[0],null,v[1]]}return {id,l,d,now,c}};
{const i=EFFETS.findIndex(e=>e.id==="resident");EFFETS.splice(i,0,
 mk8("ecolo","Je m'inquiète pour l'avenir écologique","Climat et énergie","Ce qui compte ici : réduire les émissions de gaz à effet de serre et sortir des énergies fossiles.","climat"),
 mk8("culture","Je travaille dans la culture","Artistes, intermittent·es, métiers de la culture","Ce qui compte ici : le budget de la culture, l'intermittence et l'accès du public.","culture"));}

const EBREF={
 smic:{b:"Le Smic est fixé par l'État : 1 477,93 € net par mois pour un temps plein. Le relever augmente directement votre salaire ; d'autres préfèrent baisser les cotisations ou exonérer les heures supplémentaires.",g:"Relever le Smic par la loi : 1 600 € net (Glucksmann), 1 700 € net (Mélenchon), 2 000 € brut (Tondelier), 2 200 € (Arthaud) ; pour certain·es, indexer les salaires sur les prix.",d:"Ne pas toucher au Smic, mais augmenter le net en supprimant des cotisations (Attal) ou en exonérant les heures au-delà de 37 h par semaine ou de 1 623 h par an (Philippe, Retailleau) ; baisser la TVA sur l'énergie (RN)."},
 futur:{b:"Deux réglages décident de votre retraite : l'âge à partir duquel vous pouvez partir, et le nombre d'années de cotisation pour toucher une pension complète, le « taux plein ».",g:"Abroger les 64 ans : retour à 60 ans à taux plein (LFI, PCF) ou à 62 ans (Écologistes), départ à 60 ans pour les carrières longues ou pénibles, financé surtout par des cotisations en plus.",d:"Aller vers 65 ans avec 45 annuités (Philippe) ; ajouter une part de capitalisation, c'est-à-dire d'épargne placée (Attal, Lisnard). Le RN mélange les deux : départ de 60 à 62 ans, mais taux plein plus dur à obtenir et capitalisation obligatoire."},
 retraite:{b:"Votre pension suit chaque année les prix. Le débat oppose un plancher plus haut pour les petites pensions et la maîtrise de la dépense de retraites, qui pèse lourd dans le budget.",g:"Aucune pension de carrière complète sous le Smic (LFI) ; pensions fortement augmentées et indexées sur les prix (Arthaud).",d:"Peu de mesures publiées sur le montant des pensions à ce jour."},
 chomage:{b:"L'assurance chômage et le RSA sont des filets de sécurité. Deux idées s'opposent : mieux protéger les personnes, ou les pousser à reprendre vite un emploi en durcissant les règles.",g:"Assurance chômage dès le premier jour de travail, réformes récentes annulées, fin des 15 heures d'activité imposées au RSA, emploi garanti (LFI).",d:"Durée d'indemnisation ramenée de 18 à 12 mois pour une partie des demandeur·ses d'emploi (Philippe) ; charges patronales négatives pour embaucher des allocataires du RSA (Lisnard)."},
 aah:{b:"L'allocation aux adultes handicapés (AAH) ne dépend plus des revenus du conjoint depuis 2023. Le débat porte sur son montant et sur l'accessibilité des lieux et des services.",g:"AAH au niveau du Smic, AESH devenu·es fonctionnaires, objectif « zéro obstacle » pour l'accessibilité (LFI).",d:"Peu de mesures publiées à ce jour."},
 etudiant:{b:"Beaucoup d'étudiant·es vivent avec très peu : bourses, aides au logement et petits boulots.",g:"Garantie d'autonomie de 1 337 € par mois pour les jeunes qui ne dépendent plus de leurs parents, université gratuite, logements pour les jeunes (LFI).",d:"Permis de conduire gratuit, pas d'impôt sur le revenu avant 30 ans, prime d'activité pour les jobs étudiants (RN)."},
 parent:{b:"Les familles sont aidées par des allocations, des modes de garde et l'impôt. Les aides qui passent par l'impôt profitent surtout aux familles qui le paient, d'autant plus qu'elles sont aisées.",g:"Crèches publiques gratuites et 500 000 places d'accueil, congé de naissance de 20 semaines pour chaque parent, statut de famille monoparentale, beau-parent reconnu (LFI).",d:"Une part fiscale entière dès le 2e enfant (RN) ; revenu familial de 240 € par enfant, suspendable par un juge en cas de « défaillance éducative » (Retailleau)."},
 fonction:{b:"Le nombre d'agents publics et leur salaire dépendent des choix budgétaires : embaucher et revaloriser, ou réduire les effectifs pour faire des économies.",g:"Recruter, indexer les salaires sur l'inflation, titulariser les contractuel·les (LFI, Arthaud).",d:"100 000 postes en moins (Attal), 250 000 (Philippe), statut aligné sur le privé (Lisnard) ; de 140 à 200 Md€ d'économies sans détail (RN, Retailleau)."},
 auto:{b:"Le statut de micro-entrepreneur est simple, mais il protège mal en cas de chômage, de maladie ou pour la retraite.",g:"Statut d'employeur-salarié, travailleur·ses des plateformes présumé·es salarié·es (LFI).",d:"Peu de mesures publiées à ce jour."},
 tpe:{b:"Une petite entreprise a besoin de clients qui ont de quoi acheter, de trésorerie et de charges supportables. Les deux camps misent sur des leviers opposés.",g:"Relancer la demande par le pouvoir d'achat et protéger les petits face aux grands : impôt sur les sociétés plus léger pour les petites entreprises, crédit public à taux zéro, retards de paiement sanctionnés, énergie à prix encadré (LFI). Le revers : un Smic plus haut augmente la masse salariale.",d:"Baisser le coût du travail et les impôts de production, assouplir le droit du travail (Attal, Philippe, Retailleau, Lisnard). Le revers : les impôts de production visés pèsent surtout sur les entreprises moyennes et grandes, et une baisse de charges ne remplace pas des clients.",x:`<b>Ce que disent les chiffres.</b> 68 602 défaillances d'entreprises en 2025, un record, que la Banque de France explique en partie par le boom des créations depuis 2016 (<a href="${SRC.defaill}">Banque de France</a>). La baisse du coût du travail par le CICE a créé ou sauvegardé environ 100 000 emplois, pour 18 Md€ en 2016 (<a href="${SRC.cice}">France Stratégie, via vie-publique.fr</a>). La CVAE ne s'applique qu'au-delà de 500 000 € de chiffre d'affaires (<a href="${SRC.cvae}">ministère de l'Économie</a>) ; les TPE et PME ne recevaient qu'un peu plus d'un cinquième du gain de sa suppression (<a href="${SRC.cvaeTPE}">Bercy</a>).`},
 agri_petit:{b:"Le nombre de fermes baisse depuis des décennies. Les revenus dépendent des prix payés par l'industrie et la grande distribution, et des aides européennes (PAC).",g:"Prix planchers garantis, marges de la grande distribution encadrées, 500 000 emplois agricoles et des fermes à taille humaine (LFI).",d:"Moins de contraintes : OGM de nouvelle génération autorisés, pesticides en usage « raisonné », PAC tournée vers la production et l'export (Lisnard)."},
 agri_grand:{b:"Les grandes exploitations produisent l'essentiel du volume. Elles dépendent des marchés mondiaux, des produits phytosanitaires autorisés et des aides à l'hectare.",g:"Sortie du Mercosur et prix planchers, mais une agriculture réorientée vers l'emploi et le bio, avec des dettes reprises pour les fermes qui passent au bio (LFI).",d:"Moins de contraintes : OGM de nouvelle génération autorisés, pesticides en usage « raisonné », PAC tournée vers la production et l'export (Lisnard)."},
 ecolo:{b:"Le climat se joue sur deux tableaux : produire une énergie sans carbone, et changer nos façons de nous déplacer, de nous chauffer, de produire et de consommer.",g:"Sortie des énergies fossiles et 100 % de renouvelables (LFI), 200 Md€ d'argent public sur le quinquennat (Glucksmann), transports publics gratuits (PCF, Arthaud).",d:"Miser surtout sur le nucléaire, avec de nouveaux réacteurs (Attal, Philippe, Retailleau). À l'extrême droite : arrêter l'éolien (RN), revenir sur la fin des voitures thermiques neuves en 2035 (Zemmour)."},
 culture:{b:"La culture vit en grande partie d'argent public (État et collectivités), du régime des intermittent·es et des droits d'auteur.",g:"1 % du PIB par an pour l'art et la culture, gratuité étendue aux musées et bibliothèques, meilleurs droits pour les intermittent·es et les artistes-auteur·es (LFI).",d:"Peu de mesures publiées à ce jour."},
 resident:{b:"Une personne en situation régulière a aujourd'hui presque les mêmes droits sociaux qu'une personne française, avec des exceptions : le RSA après cinq ans de titre de séjour, les postes de fonctionnaire titulaire réservés aux Européen·nes.",g:"Carte de séjour de 10 ans, régularisation des travailleur·ses, droit de vote aux élections locales (LFI) ; droits fondamentaux garantis (Écologistes).",d:"Aides sociales refusées pendant cinq ans et AME supprimée (Retailleau, Lisnard) ; à l'extrême droite, une « priorité nationale » pour l'emploi, le logement et les aides (RN)."}
};

/* ---- Politique en cours : couleurs des groupes ---- */
const GCOL={LFI:"#cc2443",GDR:"#6e1423",ECO:"#1f9d55",SOC:"#f29bbb",UDR:"#5b5fc7",RN:"#14275e",LIOT:"#76766e",HOR:"#3aa0d8",LR:"#0b5cad",DEM:"#e46c00",REN:"#f2c200"};

/* ---- Médias : chaînes et propriétaires ---- */
const CH25=[["TF1",18.7,"#f47230"],["France 2",14.9,"#257de0"],["France 3",9.1,"#257de0"],["M6",7.9,"#00b894"],["CNews",3.4,"#ee7fac"],["Arte",3.1,"#257de0"],["BFMTV",2.8,"#f2a600"],["LCI",2.0,"#f47230"],["franceinfo",0.9,"#257de0"]];
const OWNP=[
 {t:"Le service public : France Télévisions et Arte",c:"#257de0",p:["France 2, France 3, France 5 et franceinfo (France Télévisions), ainsi qu'Arte, sont des chaînes publiques, financées par de l'argent public. Ensemble, elles font environ un tiers de l'audience. Leurs dirigeant·es sont nommé·es par l'Arcom, une autorité indépendante, et non plus par le gouvernement depuis 2013.","En 2026, une commission d'enquête de l'Assemblée sur leur « neutralité » et leur coût, créée à la demande d'Éric Ciotti (UDR, allié du RN), a entendu Vincent Bolloré, qui y a déclaré : « Le sujet, ce n'est pas l'audiovisuel public, c'est son coût »."],s:[["LCP",SRC.ceAP],["LCP",SRC.bolloreAP]]},
 {t:"Groupe TF1 : Martin Bouygues",c:"#f47230",p:["Né en 1952, il dirige depuis 1989 le groupe fondé par son père : construction et travaux publics, téléphonie (Bouygues Telecom) et télévision (TF1, LCI, TMC, TFX). Une partie de ces activités dépend de décisions publiques : marchés de travaux, fréquences de téléphonie, autorisations de diffusion.","Proche de Nicolas Sarkozy, il est le parrain de son fils Louis. En 2022, il défendait devant le Sénat la fusion de TF1 et M6, finalement abandonnée la même année."],s:[["Wikipédia",SRC.bouygues],["LittleSis",SRC.bouyguesSarko],["Public Sénat",SRC.bouyguesSenat]]},
 {t:"Groupe M6 : Bertelsmann",c:"#00b894",p:["M6, W9 et Gulli appartiennent au groupe allemand Bertelsmann, par sa filiale RTL Group. L'armateur CMA CGM de Rodolphe Saadé en détient aussi 10 % depuis avril 2023."],s:[["Ozap",SRC.cmaM6]]},
 {t:"RMC BFM : Rodolphe Saadé",c:"#f2a600",p:["Patron et principal actionnaire de CMA CGM, troisième armateur du monde, dont les bénéfices ont explosé en 2021 et 2022 avec la flambée du fret maritime.","Il a racheté BFMTV et RMC en 2024 pour 1,55 Md€, après plusieurs titres de presse, dont La Provence. Interrogé sur ce qu'il ferait si BFMTV révélait un scandale touchant CMA CGM, il a répondu : « Je ne réagirai pas bien et je le ferai savoir »."],s:[["Ozap",SRC.cmaM6],["CB News",SRC.saadeBFM],["Ozap",SRC.saadeIndep]]},
 {t:"Groupe Canal+ : Vincent Bolloré",c:"#ee7fac",p:["Son groupe est le premier actionnaire de Canal+ (CNews) et de Louis Hachette Group (Europe 1, le JDD, Hachette Livre).","Devant le Sénat en 2022, puis sous serment devant l'Assemblée en 2024, il a nié toute volonté d'imposer une ligne politique, déclarant n'avoir « aucun projet idéologique ». Depuis la prise de contrôle de Canal+ en 2015, le temps de parole des invité·es d'extrême droite sur CNews a augmenté de 20 % jusqu'en 2022, selon l'économiste Julia Cagé."],s:[["Public Sénat",SRC.bolloreSenat],["LCP",SRC.bolloreAN],["Assemblée nationale",SRC.cage],["L'Essentiel de l'éco",SRC.louisHachette]]}
];
OWN.forEach(r=>{if(/Bolloré/.test(r[3]))r[3]="Groupe Bolloré, premier actionnaire"});

/* ===== v9 : Nathalie Arthaud vérifiée en profondeur, huit nouvelles fiches, corrections ===== */
Object.assign(SRC,{
 lo2022:"https://audio.lutte-ouvriere.org/medias/document/fichiers/2022/03/brochure-janvier_2022_bd.pdf",
 retrGel:"https://www.actu-juridique.fr/securite-social/retraites-les-evolutions-a-venir/",
 retrGel2:"https://www.moneyvox.fr/retraite/actualites/106716/suspension-de-la-reforme-des-retraites-quest-ce-que-ca-change-pour-votre-age-de-depart",
 suedeCOR:"https://www.cor-retraites.fr/sites/default/files/2019-06/doc-1036.pdf",
 suedeTresor:"https://www.tresor.economie.gouv.fr/Articles/2022/06/15/le-systeme-de-retraite-suedois",
 suedeRdt:"https://www.cor-retraites.fr/sites/default/files/2019-06/doc-1039.pdf",
 chiliLibre:"https://www.lalibre.be/international/2025/02/07/au-chili-le-systeme-de-retraite-herite-de-la-dictature-enfin-reforme-de-toute-facon-notre-retraite-est-miserable-DE2Z7JBTZRGVFKL3Y6HIBSUSTM/",
 chiliFMI:"https://www.imf.org/-/media/files/publications/cr/2026/english/1chlea2026002.pdf",
 aiken:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2908200",
 aikenCH:"https://californiahealthline.org/morning-breakout/study-californias-nursepatient-ratios-boost-patient-outcomes/",
 caliHeures:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11067728",
 sciam:"https://www.scientificamerican.com/article/widespread-understaffing-of-nurses-increases-risk-to-patients/",
 cc1982:"https://fiches.dalloz-etudiant.fr/fileadmin/contenu_fiches/Prive/La_propriete/GrandsArrets_16janv1982.pdf",
 natUniv:"https://www.universalis.fr/evenement/16-28-janvier-1982-nouveau-projet-de-loi-de-nationalisations-apres-le-rejet-de-plusieurs-articles-par-le-conseil-constitutionnel/",
 natCout:"https://signal.sciencespo-lyon.fr/article/111821",
 chiliCuivre:"https://www.larousse.fr/archives/journaux_annee/1972/164/amerique",
 chiliIDS:"https://www.ids.ac.uk/publications/compensating-the-multinationals-chile-and-the-united-states-copper-companies/",
 chiliMeller:"https://www.emol.com/noticias/Nacional/2023/08/12/1103933/chile-19732023-nacionalizacion-cobre.html",
 cogestion:"https://astrid-online.it/static/upload/protected/6e46/6e46802b03fb779563df1f38af180a18.pdf",
 codetHAL:"https://halshs.archives-ouvertes.fr/halshs-02141400v1/file/Les%20performances%20de%20la%20Cod%C3%A9termination.pdf",
 secretAff:"https://www.vie-publique.fr/loi/21022-proposition-de-loi-relative-la-protection-du-secret-des-affaires",
 secretAffSPB:"https://larevue.squirepattonboggs.com/le-secret-des-affaires-defini-et-protege-par-le-code-de-commerce.html",
 secretRSF:"https://www.journaldeleconomie.fr/une-loi-pour-proteger-les-informations-sensibles-qui-reste-meconnue-des-entreprises/",
 regulEsp:"https://www.esade.edu/ecpol/es/la-nueva-regularizacion-de-inmigrantes-en-espana-que-nos-dice-la-evidencia/",
 regulEspEn:"https://www.esade.edu/ecpol/en/blog/la-nueva-regularizacion-de-inmigrantes-en-espana-que-nos-dice-la-evidencia/",
 regulMPI:"https://www.migrationpolicy.org/journal/feature/regularizing-immigrants-spain-new-approach",
 afriqueLT:"https://www.letemps.ch/articles/l-armee-francaise-quitte-le-senegal-et-signe-la-fin-de-sa-presence-permanente-en-afrique-de-l-ouest-et-centrale",
 afriquePS:"https://www.publicsenat.fr/actualites/international/defense-la-france-met-fin-a-sa-presence-permanente-en-afrique-de-louest-et-amorce-une-nouvelle-forme-de-cooperation",
 afriqueRC:"https://www.revueconflits.com/de-la-fin-des-bases-a-la-diplomatie-dappui-la-france-redessine-sa-place-en-afrique/",
 afriqueE1:"https://www.europe1.fr/international/au-sahel-la-retraite-contrainte-de-larmee-francaise-se-poursuit-au-tchad-et-au-senegal-4282527",
 barkhane:"https://www.ifri.org/fr/presse-contenus-repris-sur-le-site/la-france-va-encore-reduire-sa-presence-militaire-en-afrique",
 lecornuAfr:"https://www.publicsenat.fr/actualites/international/diminution-du-nombre-de-militaires-en-afrique-c-est-une-opportunite-historique",
 lpm2026:"https://www.vie-publique.fr/node/302742",
 lpmVP:"https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-quelles-etapes-pour-le-porter-5-du-pib",
 lpmSenat:"https://www.senat.fr/leg/tas25-151.pdf",
 budget27:"https://www.assemblee-nationale.fr/dyn/docs/AVISANR5L17B3394-tIV.raw",
 kiel:"https://ifw-kiel.de/publications/news/guns-and-growth-the-economic-consequences-of-surging-defense-spending",
 senatMil:"https://www.senat.fr/rap/r24-615/r24-6151.html",
 quinet:"https://ideas.repec.org/a/prs/rfreco/rfeco_0769-0479_1997_num_12_3_1028.html",
 mercoVP:"https://www.vie-publique.fr/en-bref/302303-application-de-laccord-commercial-ita-ue-mercosur-des-le-1er-mai-2026",
 mercoDouane:"https://www.douane.gouv.fr/actualites/entree-en-vigueur-de-laccord-de-commerce-interimaire-entre-lunion-europeenne-et-le",
 mercoPE:"https://www.publicsenat.fr/actualites/international/traite-mercosur-le-parlement-europeen-saisit-la-justice-de-lunion-europeenne",
 mercoCE:"https://trade.ec.europa.eu/access-to-markets/fr/news/application-de-laccord-commercial-interimaire-ue-mercosur-le-1er-mai-2026",
 ceta:"https://www.tresor.economie.gouv.fr/Pays/CA/ceta",
 cetaBoeuf:"https://www.vie-publique.fr/files/rapport/pdf/294001.pdf",
 cetaSenat:"https://www.senat.fr/rap/l23-424/l23-424-syn.pdf",
 jj:"https://www.jean-jaures.org/publication/les-contradictions-du-programme-economique-du-rn/",
 rnEco:"https://votons-2027.fr/candidats/bardella/programme/economie",
 rte:"https://www.banquedesterritoires.fr/futur-energetique-de-la-france-nucleaire-et-renouvelables-le-en-meme-temps-de-rte",
 asnr60:"https://www.connaissancedesenergies.org/afp/nucleaire-pas-dobstacle-au-prolongement-des-reacteurs-dedf-au-dela-de-60-ans-regulateur-261022",
 repPat:"https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE8192.pdf",
 u2p:"https://www.lejournaldesentreprises.com/article/representativite-patronale-michel-picon-u2p-conteste-les-chiffres-et-menace-de-saisir-le-conseil-2118524"
});

/* ---- Nathalie Arthaud : programme vérifié dans ses documents de campagne ---- */
FX("arthaud","prog",()=>({s:"partiel",t:"Pas de programme de gouvernement, par choix : Lutte ouvrière présente des revendications (brochure de mai 2026, dépliant du 3 nov. 2026), sans chiffrage",u:SRC.loBrochure}));
{const B="Brochure de campagne, mai 2026",D="Dépliant du 3 nov. 2026 (via votons-2027.fr)",N="Aucune mesure dans ses documents de campagne (mai et nov. 2026)";
 const A=(t,txt,src,c,why)=>{POS[t].arthaud=[txt,src,c,why||""]};
 A("institutions","Aucune réforme des institutions : pour Lutte ouvrière, on ne change pas la société par l'État actuel, mais par la lutte des travailleur·euses, qui doivent avoir leur propre parti",B,"n");
 A("retraites","Hausse importante des pensions, indexées sur la hausse réelle des prix ; contre tout recul de l'âge de départ et contre la capitalisation, sans âge ni durée de cotisation chiffrés (en 2022 : aucune pension sous 2 000 € net)",B+" ; "+D,"v","Des pensions plus hautes pour les petites et moyennes retraites");
 A("sante","Rouvrir les maternités, cliniques et centres de santé de proximité fermés ; recruter selon les besoins listés par les personnels des hôpitaux et des Ehpad, en confisquant les profits des « profiteurs de guerre » ; lever les brevets sur les vaccins",B+" ; "+D,"v","Plus de soignant·es et des soins plus proches");
 A("santenv","Les riverain·es doivent pouvoir connaître et contrôler, chaque jour, ce que rejettent les installations industrielles",D,"v","Protège la santé des riverain·es");
 A("climat","Transports en commun gratuits ; « mettre fin à la concurrence » et planifier l'économie pour sauver la planète",D,"v","Report vers les transports publics");
 A("education","Créer « des centaines de milliers d'emplois » dans la santé, le médico-social, l'éducation et les transports, selon les besoins listés par les personnels ; adapter les écoles au réchauffement climatique",B,"v","Plus de personnel dans les écoles");
 A("jeunesse","Contre l'embrigadement de la jeunesse dans la préparation à la guerre ; pas d'autre mesure",B,"n");
 A("discrim","Combattre le racisme et la xénophobie par les luttes collectives des travailleur·euses, et non par les lois, la police ou la justice",B,"n");
 A("laicite","Aucune mesure ; la brochure défend l'égalité entre travailleur·euses « musulmans, juifs, chrétiens ou athées »",B,"g");
 A("securite","Aucune mesure sur la police : pour Lutte ouvrière, on ne peut compter ni sur la police ni sur la justice contre le racisme",B,"g");
 A("justice","Aucune mesure ; la brochure dénonce le manque de moyens de la justice",B,"g");
 A("logement","Pas de mesure précise : financer des logements avec les profits réquisitionnés",D,"g");
 A("agri","Des prix de vente qui permettent aux petits paysans de vivre, et la publication des marges des intermédiaires (2022)","Brochure, janv. 2022","v","Meilleur revenu pour les petites fermes");
 A("commerce","Contre le protectionnisme, qu'elle présente comme une arme des capitalistes",B,"n");
 A("europe","Contre l'« Europe-forteresse » ; imposer le contrôle des travailleur·euses sur les comptes des entreprises d'armement",B+" ; "+D,"n");
 A("monde","Retirer les troupes françaises d'Afrique ; refuser la course à l'armement, les 36 Md€ de hausse du budget militaire et les 10 Md€ d'un nouveau porte-avions",D+" ; "+B,"n");
 A("immigration","Régulariser toutes les personnes sans papiers ; liberté de circulation et d'installation ; contre les expulsions",B+" ; "+D,"v","Des droits pour des personnes qui vivent et travaillent déjà en France");
 ["pompiers","handicap","sport","culture","famille","egalite","territoires","mer","outremer","animaux","numerique","tpe"].forEach(t=>A(t,N,B,"g"));
}

/* ---- Corrections et compléments ---- */
POS.climat.lepen=["Arrêter l'éolien et démanteler progressivement les parcs ; relancer nucléaire et hydraulique (2022)","« 22 mesures », 2022 ; RTE, 2021","r","Démonter des parcs qui produisent déjà une électricité bas carbone ; selon RTE, la neutralité carbone est impossible sans développer fortement les renouvelables"];
POS.climat.retailleau[1]+=" ; ASNR, oct. 2026";
POS.climat.retailleau[3]="Électricité bas carbone. En octobre 2026, l'Autorité de sûreté nucléaire n'a pas identifié d'obstacle à un fonctionnement au-delà de 60 ans « en l'état des connaissances », mais rien n'est encore décidé";
POS.securite.retailleau[2]="v";POS.securite.retailleau[3]="Protéger hôpitaux, collectivités et entreprises des cyberattaques et des ingérences étrangères profite à tout le monde ; aucune mesure sur la police ou la justice relevée à ce jour";
if(POS.logement.lepen[2]==="x")POS.logement.lepen=["« Priorité nationale » pour l'accès au logement social (2022) ; fonds de garantie des loyers pour protéger les propriétaires","Projet de loi référendaire du RN, 2022 ; rassemblementnational.fr (via votons-2027.fr)","r","La priorité nationale ne crée aucun logement : à nombre égal, elle change l'ordre de la file d'attente, au détriment des personnes étrangères en situation régulière"];
if(!POS.commerce.lepen||POS.commerce.lepen[2]==="x")POS.commerce.lepen=["« Patriotisme économique » pour réindustrialiser ; passer du libre-échange au « juste échange » ; contre l'accord avec le Mercosur","rassemblementnational.fr (via votons-2027.fr) ; Fondation Jean-Jaurès ; Europe 1","n",""];

/* Agriculture : les fermes moyennes trouvent leur place */
{const pbs="L'Insee classe les fermes selon leur « production brute standard » : une valeur de production théorique, calculée à partir des surfaces et des animaux, et non le chiffre d'affaires. Micro : moins de 25 000 € par an ; petite : de 25 000 à 100 000 € ; moyenne : de 100 000 à 250 000 € ; grande : plus de 250 000 €.";
 E8.agri_petit.l="Agriculteur·rice, petite ou moyenne exploitation";E8.agri_petit.d="Moins de 250 000 € de production brute standard par an";E8.agri_petit.now=pbs+" Une ferme à 150 000 € est donc moyenne : elle est ici.";
 E8.agri_grand.d="Plus de 250 000 € de production brute standard par an";E8.agri_grand.now=pbs;}
EBREF.tpe.x+=` <b>Qui parle au nom des patron·nes ?</b> Le poids des organisations patronales dépend surtout du nombre de salarié·es de leurs entreprises adhérentes. Lors d'une mesure de cette audience, les adhérents du Medef employaient 10,8 millions de salarié·es, ceux de la CPME 5,5 millions et ceux de l'U2P, surtout des TPE, 775 508 ; l'U2P conteste ces règles de calcul (<a href="${SRC.u2p}">Le Journal des entreprises</a> · <a href="${SRC.repPat}">question écrite d'un député</a>).`;

/* ---- Huit nouvelles fiches « En savoir plus » ---- */
const W9=t=>Object.keys(POS[t]).filter(k=>POS[t][k]&&POS[t][k][2]!=="x");
FICHES.push(
{id:"retraites",s:"les retraites",t:"Retraites : répartition, capitalisation, âge de départ",theme:"retraites",themes:["retraites"],who:W9("retraites"),
 kid:["Aujourd'hui, les cotisations de celles et ceux qui travaillent paient les pensions des retraité·es : c'est la « répartition ».",
  "L'âge légal est gelé à 62 ans et 9 mois jusqu'au 1er janvier 2028. Sans nouvelle loi, il reprendra ensuite sa hausse vers 64 ans.",
  "Avec la « capitalisation », chaque personne épargne pour sa propre retraite, et l'argent est placé, souvent en Bourse : la pension dépend alors des rendements.",
  "Les candidat·es se partagent entre revenir à 60 ou 62 ans, garder les règles actuelles, aller vers 65 ans, et ajouter ou non une part de capitalisation."],
 kidSrc:[["Actu-Juridique",SRC.retrGel],["Moneyvox",SRC.retrGel2]],
 ailleurs:[
  ["Suède, depuis les années 2000","La retraite publique a deux parts : 16 % du salaire vont à la répartition et 2,5 % à des comptes placés sur les marchés. Avec les compléments d'entreprise, eux aussi par capitalisation, le taux de remplacement moyen atteint 80 % selon le Trésor : la pension vaut en moyenne 80 % du dernier revenu.","Conseil d'orientation des retraites ; direction générale du Trésor",SRC.suedeCOR,"pilier"],
  ["Suède, le revers","La part placée suit les marchés financiers : son rendement change fortement d'une année à l'autre, avec des années de pertes, alors que la part en répartition suit l'évolution des salaires.","Conseil d'orientation des retraites",SRC.suedeRdt,"pilier"],
  ["Chili, depuis 1981","Sous la dictature, le Chili remplace la répartition par des comptes individuels gérés par des fonds privés. Les pensions restent faibles : la réforme de janvier 2025 impose aux employeurs, pour la première fois depuis quatre décennies, une cotisation de 8,5 %, et renforce la pension garantie par l'État.","La Libre Belgique, 2025",SRC.chiliLibre,"remplace"],
  ["Chili, l'effet attendu de la réforme","Selon le FMI, qui cite les autorités chiliennes, la pension médiane des nouveaux retraité·es passerait de 50,9 % à 65,2 % de leur ancien salaire grâce à la réforme, surtout pour les femmes et les bas salaires.","FMI, 2026",SRC.chiliFMI,"remplace"]],
 kl:{pilier:"Une part de capitalisation à côté de la répartition",remplace:"Quand la capitalisation remplace la répartition"},
 ecoT:"Pour aller plus loin",
 eco:[["Un calcul simple","500 € placés chaque année pendant 40 ans donnent une rente d'environ 130 € par mois si l'épargne rapporte 2 % par an de plus que l'inflation, 180 € à 3 %, 250 € à 4 % et 360 € à 5 % (rente versée pendant 25 ans). Avec 17 ans d'épargne, pour une personne qui a 45 ans au départ, on tombe à 40 à 75 € par mois. Le complément de 340 € annoncé par le RN suppose donc une carrière complète et des rendements élevés. Calcul de ce site."],
  ["D'où vient l'argent","En répartition, augmenter les pensions se paie par plus de cotisations, plus d'emplois ou de meilleurs salaires. Le RN finance sa capitalisation en prenant le 1 % logement, le Fnal, qui paie les aides au logement, et la moitié des fonds de la formation professionnelle : ces dépenses devront être réduites ou financées autrement."],
  ["Le débat","Pour ses partisan·es, la capitalisation fait travailler l'épargne et rend les retraites moins dépendantes du nombre d'actif·ves. Pour ses critiques, elle expose les pensions aux crises financières et ne paie rien aux retraité·es d'aujourd'hui."]],
 ecoSrc:[["LCP, 17 nov. 2026",SRC.rnCapi],["Public Sénat, 17 nov. 2026",SRC.rnRetr],["Trésor",SRC.suedeTresor]],
 carry:{lepen:"pilier",attal:"pilier",lisnard:"pilier"}},

{id:"hopital",s:"l'hôpital",t:"Hôpital : combien de soignant·es par patient·e ?",theme:"sante",themes:["sante"],who:W9("sante"),
 kid:["À l'hôpital, quand un·e infirmier·e doit s'occuper de trop de patient·es, les complications et les décès augmentent : de nombreuses études le montrent.",
  "Embaucher des soignant·es coûte cher et demande des années de formation.",
  "Les candidat·es divergent surtout sur le financement : impôts, cotisations, économies ailleurs, ou profits confisqués pour Nathalie Arthaud."],
 kidSrc:[["Aiken et al., 2010",SRC.aiken]],
 ailleurs:[
  ["Californie, depuis 2004","Premier État américain à fixer un nombre maximum de patient·es par infirmier·e : 2 en soins intensifs, 5 en médecine et chirurgie, 6 en psychiatrie. Selon l'université de Pennsylvanie, appliquer ces règles dans le New Jersey et en Pennsylvanie aurait évité 10,6 % et 13,9 % des décès après une chirurgie générale.","Aiken et al., 2010, via California Healthline",SRC.aikenCH,"ratio"],
  ["Californie, le coût","Les hôpitaux ont dû embaucher : le temps d'infirmier·e par patient·e et par jour a augmenté de 16,2 % entre 1999 et 2006. Beaucoup de directions d'hôpitaux hésitent à suivre ce modèle, qu'elles jugent trop coûteux.","Études publiées dans PubMed Central ; Scientific American",SRC.caliHeures,"ratio"]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que ça coûte","Plus de soignant·es, c'est plus de salaires à financer, et il faut d'abord les former, ce qui prend plusieurs années."],
  ["Ce que ça rapporte","Moins de complications et de décès, et des soignant·es moins épuisé·es, qui quittent moins souvent le métier : selon les études américaines, une partie du coût est ainsi compensée."],
  ["Rouvrir les services fermés","Rouvrir des maternités et des hôpitaux de proximité rapproche les soins, mais il faut assez de personnel pour qu'ils restent sûrs : c'est le cœur du débat sur les fermetures."]],
 ecoSrc:[["Aiken et al., 2010",SRC.aiken],["Scientific American",SRC.sciam]],
 carry:{arthaud:"ratio"}},

{id:"expropriation",s:"exproprier les grands actionnaires",t:"Exproprier les grands actionnaires : comment, et à quel prix ?",theme:"groupes",themes:["groupes","impots"],who:W9("groupes"),
 kid:["Exproprier, c'est prendre à quelqu'un la propriété d'un bien ; nationaliser, c'est quand l'État devient propriétaire d'une entreprise.",
  "En France, la Déclaration des droits de l'homme de 1789 protège la propriété : on ne peut en priver quelqu'un que pour une nécessité publique, et avec une « juste et préalable indemnité ».",
  "Exproprier sans indemnité, comme le propose Nathalie Arthaud, supposerait donc de changer la Constitution. Lutte ouvrière, elle, compte sur la mobilisation des travailleur·euses plutôt que sur les institutions."],
 kidSrc:[["Conseil constitutionnel, 16 janv. 1982 (Dalloz)",SRC.cc1982]],
 ailleurs:[
  ["France, 1982","La gauche nationalise de grands groupes industriels, des banques, Paribas et Suez. Le Conseil constitutionnel annule les règles d'indemnisation des actionnaires, jugées insuffisantes ; le gouvernement les recalcule à partir des cours de Bourse, pour un coût estimé alors entre 41 et 43 milliards de francs.","Universalis",SRC.natUniv,"indemnite"],
  ["Chili, 1971","Le Congrès vote à l'unanimité la nationalisation du cuivre. En retirant les « bénéfices excessifs » passés, le gouvernement de Salvador Allende ne verse presque rien aux compagnies américaines ; les États-Unis suspendent leurs prêts. Après le coup d'État de 1973, la dictature indemnise ces compagnies bien plus que prévu en 1971.","Larousse ; Institute of Development Studies",SRC.chiliCuivre,"sans"]],
 kl:{indemnite:"Avec indemnisation",sans:"Sans indemnisation, ou presque"},
 ecoT:"Pour aller plus loin",
 eco:[["Le droit","Une expropriation sans indemnité serait censurée par le Conseil constitutionnel, comme les règles d'indemnisation de 1982. Des investisseurs étrangers pourraient aussi attaquer la France devant des tribunaux d'arbitrage internationaux."],
  ["Ce que ça coûte","Indemniser coûte cher : en 1983, l'indemnisation des actionnaires des entreprises nationalisées l'année précédente a représenté près de 10 milliards de francs pour la seule année. Ne pas indemniser évite ce coût, mais au Chili, l'économiste Patricio Meller a conclu qu'une expropriation sans accord avait finalement coûté plus cher au pays qu'une expropriation négociée."],
  ["Le débat","Pour Lutte ouvrière, les grands actionnaires se sont enrichis du travail des salarié·es et n'ont pas à être dédommagés. Pour ses opposant·es, c'est une spoliation qui ferait fuir l'investissement et l'épargne."]],
 ecoSrc:[["Revue économique, 1983",SRC.natCout],["Emol, 2023",SRC.chiliMeller],["Institute of Development Studies, 1975",SRC.chiliIDS]],
 carry:{arthaud:"sans"}},

{id:"comptes",s:"ouvrir les comptes des entreprises",t:"Ouvrir les comptes des entreprises aux salarié·es ?",theme:"groupes",themes:["groupes","europe","monde"],who:W9("groupes"),
 kid:["Une partie des informations des entreprises est protégée par la loi : c'est le « secret des affaires », renforcé en France en 2018 pour appliquer une directive européenne.",
  "Nathalie Arthaud veut lever le secret commercial et le secret des affaires, rendre publics les comptes des grandes entreprises, de leurs filiales et de leurs maisons-mères, et imposer le contrôle des travailleur·euses, à commencer par l'armement.",
  "D'autres pays donnent déjà du pouvoir aux salarié·es dans la direction des entreprises : en Allemagne, ils élisent la moitié du conseil de surveillance au-delà de 2 000 salarié·es."],
 kidSrc:[["vie-publique.fr",SRC.secretAff],["Brochure de campagne, mai 2026",SRC.loBrochure],["Le Monde, avril 2026 (via Astrid)",SRC.cogestion]],
 ailleurs:[
  ["Allemagne, depuis 1976","Dans les entreprises de plus de 2 000 salarié·es, les salarié·es élisent la moitié du conseil de surveillance, qui nomme et contrôle la direction ; un tiers à partir de 500 salarié·es. Selon l'économiste Philippe Askenazy, ce modèle a pourtant des effets limités.","Le Monde, 23 avril 2026 (via Astrid)",SRC.cogestion,"codet"],
  ["Allemagne, ce que disent les études","Une revue d'études conclut que la codétermination a des effets mitigés sur la rentabilité, mais plutôt positifs sur la productivité et l'innovation, et qu'elle réduit le turnover et les inégalités.","HAL, « Les performances de la codétermination »",SRC.codetHAL,"codet"]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce qui existe déjà","Depuis des lois votées sous François Hollande puis Emmanuel Macron, un ou deux salarié·es siègent au conseil des entreprises de plus de 1 000 salarié·es en France. La loi de 2018 prévoit des exceptions au secret des affaires pour les journalistes, les lanceur·ses d'alerte et les représentant·es du personnel."],
  ["Ce que changerait la transparence","Les salarié·es verraient où va l'argent : salaires, dividendes, prix facturés entre filiales, commandes publiques. Pour Lutte ouvrière, c'est la condition pour empêcher les licenciements et contrôler les profits, notamment ceux de l'armement."],
  ["Les objections","Les entreprises craignent que leurs concurrent·es découvrent leurs secrets de fabrication, leurs prix et leurs projets : c'est pour cela que la loi de 2018 les protège. Selon Reporters sans frontières, elle protège assez les journalistes, mais pas assez les lanceur·ses d'alerte."]],
 ecoSrc:[["Squire Patton Boggs",SRC.secretAffSPB],["Journal de l'économie, citant RSF",SRC.secretRSF],["Le Monde (via Astrid)",SRC.cogestion]],
 carry:{melenchon:"codet"}},

{id:"regularisation",s:"régulariser les sans-papiers",t:"Régulariser les sans-papiers : qu'est-ce que ça change ?",theme:"immigration",themes:["immigration"],who:W9("immigration"),
 kid:["Régulariser, c'est donner un titre de séjour et le droit de travailler à des personnes étrangères qui vivent en France sans papiers.",
  "Nathalie Arthaud veut régulariser toutes les personnes sans papiers et instaurer la liberté de circulation et d'installation ; Jean-Luc Mélenchon veut régulariser les travailleur·euses sans papiers ; d'autres candidat·es veulent au contraire durcir les règles.",
  "L'Espagne a régularisé près de 600 000 personnes en 2005, et a lancé une nouvelle régularisation en 2026."],
 kidSrc:[["EsadeEcPol, 2026",SRC.regulEsp]],
 ailleurs:[
  ["Espagne, 2005","Près de 600 000 personnes qui avaient un contrat de travail sont régularisées. Selon les économistes Joan Monràs, Javier Vázquez-Grenno et Ferran Elias, l'emploi déclaré augmente et les recettes publiques progressent d'environ 4 000 € par an et par personne régularisée, sans « effet d'appel d'air » mesurable.","EsadeEcPol, avril 2026",SRC.regulEsp,"regul"],
  ["Espagne, la nuance","Les salaires des travailleur·euses espagnol·es n'ont pas baissé, mais certain·es travailleur·euses peu qualifié·es de l'économie informelle ont perdu leur emploi : les auteurs recommandent d'accompagner une régularisation de contrôles contre le travail illégal.","EsadeEcPol, avril 2026",SRC.regulEspEn,"regul"],
  ["Espagne, 2026","Le gouvernement lance en janvier 2026 une nouvelle régularisation extraordinaire, qui pourrait concerner plus de 800 000 personnes selon le centre d'études Funcas.","EsadeEcPol, avril 2026",SRC.regulEsp,"regul"]],
 ecoT:"Pour aller plus loin",
 eco:[["Les arguments pour","Des personnes qui travaillent déjà paient cotisations et impôts une fois régularisées, et sont moins exposées aux employeurs qui profitent de leur situation."],
  ["Les arguments contre","Ses opposant·es craignent un appel d'air, c'est-à-dire plus d'arrivées irrégulières ensuite. L'étude espagnole n'en trouve pas après 2005 ; mais une régularisation de toutes et tous, sans condition de travail, et la liberté d'installation défendues par Lutte ouvrière n'ont pas d'équivalent récent à cette échelle."],
  ["Ce qui se pratique en France","Les préfectures régularisent au cas par cas, selon le travail ou les liens familiaux. La loi immigration de janvier 2024 a créé, à titre expérimental, un titre de séjour pour les personnes qui travaillent dans des métiers qui manquent de bras."]],
 ecoSrc:[["Monràs, Vázquez-Grenno et Elias, via EsadeEcPol",SRC.regulEsp],["Migration Policy Institute",SRC.regulMPI]],
 carry:{arthaud:"regul",melenchon:"regul"}},

{id:"afrique",s:"les soldats français en Afrique",t:"Les soldats français en Afrique : où en est-on ?",theme:"monde",themes:["monde"],who:W9("monde"),
 kid:["Depuis 2022, l'armée française a mis fin à sa présence permanente au Mali, au Burkina Faso, au Niger, au Tchad, en Côte d'Ivoire et au Gabon, puis au Sénégal en juillet 2025.",
  "En Côte d'Ivoire et au Gabon, les bases sont devenues des « camps partagés » tournés vers la formation ; la principale base qui reste est à Djibouti.",
  "Nathalie Arthaud demande le départ des troupes françaises d'Afrique : un retrait déjà largement engagé, souvent à la demande des pays concernés."],
 kidSrc:[["Le Temps, 2025",SRC.afriqueLT],["Public Sénat, 2025",SRC.afriquePS]],
 ailleurs:[
  ["Sahel, 2022-2023","Après des coups d'État au Mali, au Burkina Faso et au Niger, les nouveaux pouvoirs exigent le départ des soldats français ; l'opération Barkhane prend fin en 2022.","Ifri ; Europe 1",SRC.barkhane,"retrait"],
  ["Tchad et Sénégal, 2025","Le Tchad demande le départ des soldats français : les derniers des quelque 1 000 militaires français partent le 31 janvier 2025. Au Sénégal, le président élu sur un programme de rupture obtient le départ des 350 derniers soldats le 17 juillet 2025, après plus de 60 ans de présence.","Revue Conflits ; Public Sénat",SRC.afriqueRC,"retrait"]],
 ecoT:"Pour aller plus loin",
 eco:[["Les arguments pour le retrait","Pour leurs critiques, dont Lutte ouvrière, ces bases ont servi pendant des décennies à intervenir dans les affaires de pays devenus indépendants et à protéger les intérêts de grands groupes français."],
  ["Les arguments du gouvernement","Selon lui, ces forces servaient aussi à former les armées africaines et à lutter contre les groupes djihadistes ; il parle aujourd'hui d'un dispositif plus discret, fondé sur la mobilité et l'appui ponctuel."],
  ["Ce qui reste","Djibouti, sur la route de la mer Rouge, accueille la principale base française en Afrique ; elle ne fait pas partie de ces retraits."]],
 ecoSrc:[["Revue Conflits",SRC.afriqueRC],["Public Sénat, 2024",SRC.lecornuAfr],["Europe 1",SRC.afriqueE1]],
 carry:{arthaud:"retrait"}},

{id:"armement",s:"les dépenses militaires",t:"Dépenses militaires : se réarmer ou refuser la course à l'armement ?",theme:"europe",themes:["europe","monde"],who:W9("europe"),
 kid:["Le budget des armées a doublé entre 2017 et 2027, pour atteindre 63,3 milliards d'euros en 2027.",
  "La loi du 16 août 2026 ajoute 36 milliards d'euros sur 2026-2030 : 436 milliards au total de 2024 à 2030, avec notamment un nouveau porte-avions nucléaire pour remplacer le Charles-de-Gaulle.",
  "Nathalie Arthaud refuse cette « économie de guerre » et veut consacrer ces milliards aux hôpitaux et aux écoles ; d'autres candidat·es veulent au contraire aller plus loin, à l'échelle européenne."],
 kidSrc:[["vie-publique.fr, loi du 16 août 2026",SRC.lpm2026],["vie-publique.fr, programmation militaire",SRC.lpmVP]],
 ailleurs:[
  ["Monde, après la guerre froide","Les dépenses militaires passent de 6,1 % de la richesse mondiale en 1960 à 3,0 % en 1991 et 2,18 % en 2021, avant de remonter. Après 1991, on parle de « dividendes de la paix ».","Sénat, rapport 2024",SRC.senatMil,"desarme"],
  ["Ce que la baisse a rapporté","Selon l'économiste Alain Quinet (1997), la baisse des dépenses militaires a d'abord profité aux pays qui ont pu réduire leur déficit, comme les États-Unis, et à ceux qui n'ont pas d'industrie d'armement.","Revue française d'économie, 1997",SRC.quinet,"desarme"],
  ["Europe, le réarmement","Selon l'économiste Ethan Ilzetzki (Institut de Kiel, 2025), une hausse des dépenses militaires soutient l'activité si elle est financée par l'emprunt, beaucoup moins si elle l'est par des hausses d'impôts, et peut améliorer la productivité quand elle finance de la recherche.","Institut de Kiel, 2025",SRC.kiel,"rearme"]],
 kl:{desarme:"Quand on désarme",rearme:"Quand on réarme"},
 ecoT:"Pour aller plus loin",
 eco:[["Ce que prévoit la loi","La programmation militaire actualisée prévoit 435,7 milliards d'euros de crédits de 2024 à 2030. Le budget 2027 des armées augmente de 6,5 milliards d'euros par rapport à 2026."],
  ["Les arguments pour","Le gouvernement invoque le retour de la guerre en Europe et la nécessité de reconstituer les stocks, notamment de munitions ; des économistes estiment que ces dépenses peuvent aussi soutenir l'industrie et l'innovation."],
  ["Les arguments contre","Chaque milliard pour l'armée manque ailleurs : hôpitaux, écoles, transition écologique. Pour Lutte ouvrière, la course à l'armement prépare la guerre plus qu'elle ne l'empêche."]],
 ecoSrc:[["Sénat, texte adopté",SRC.lpmSenat],["Assemblée nationale, avis sur le budget 2027",SRC.budget27],["Institut de Kiel",SRC.kiel]],
 carry:{arthaud:"desarme",glucksmann:"rearme"}},

{id:"mercosur",s:"le libre-échange et le Mercosur",t:"Libre-échange : que change l'accord avec le Mercosur ?",theme:"commerce",themes:["commerce","agri"],who:W9("commerce"),
 kid:["Le Mercosur, ou « marché commun du Sud », est une union économique créée en 1991 en Amérique du Sud. L'accord avec l'Union européenne concerne l'Argentine, le Brésil, le Paraguay et l'Uruguay.",
  "Un accord de libre-échange supprime ou réduit les droits de douane, ces taxes sur les produits importés, pour vendre et acheter plus facilement entre pays.",
  "L'accord UE-Mercosur s'applique à titre provisoire depuis le 1er mai 2026. Les droits de douane baissent pendant 15 ans ; pour les produits agricoles sensibles, comme le bœuf, seules des quantités limitées, appelées quotas, entrent à taux réduit.",
  "Le Parlement européen a demandé l'avis de la Cour de justice de l'UE, par 334 voix contre 324, mais la Commission applique l'accord sans attendre son vote final."],
 kidSrc:[["Douane",SRC.mercoDouane],["Commission européenne",SRC.mercoCE],["vie-publique.fr",SRC.mercoVP],["Public Sénat",SRC.mercoPE]],
 ailleurs:[
  ["Canada (CETA), depuis 2017","L'accord entre l'UE et le Canada s'applique à titre provisoire depuis septembre 2017. Selon le Trésor, les exportations françaises de biens vers le Canada sont passées de 3,2 à 4,2 milliards d'euros (+33 %), et celles de fromage ont augmenté de 71 %.","Direction générale du Trésor",SRC.ceta,"libre"],
  ["Canada (CETA), le bœuf","Les éleveur·ses craignaient une vague de bœuf canadien : en 2023, la France en a importé 52 tonnes, soit 0,0034 % de sa consommation. Le Sénat a pourtant refusé de ratifier l'accord en mars 2024.","Comité de suivi des filières agricoles ; Sénat",SRC.cetaBoeuf,"libre"]],
 ecoT:"Pour aller plus loin",
 eco:[["Les arguments pour","Des exportations plus faciles pour l'automobile, la pharmacie, le vin ou les fromages, et des matières premières moins chères pour l'industrie."],
  ["Les arguments contre","Une concurrence jugée déloyale par les agriculteur·ices : bœuf, volaille ou sucre d'Amérique du Sud sont produits avec d'autres normes sanitaires et environnementales, et l'élevage y est lié à la déforestation selon ses critiques."],
  ["Libre-échange ou protection ?","Le RN veut passer du libre-échange au « juste échange » et défend un « patriotisme économique », sans détailler ses outils ; LFI veut un moratoire sur les accords de libre-échange ; Lutte ouvrière rejette au contraire le protectionnisme, qu'elle présente comme une arme des capitalistes."]],
 ecoSrc:[["Fondation Jean-Jaurès",SRC.jj],["Sénat, rapport sur le CETA",SRC.cetaSenat],["Brochure de Lutte ouvrière, 2026",SRC.loBrochure]],
 carry:{}}
);
{const F9=Object.fromEntries(FICHES.map(f=>[f.id,f]));
 F9.expropriation.tw={groupes:["arthaud"],impots:["arthaud"]};
 F9.comptes.themes=["groupes","europe"];F9.comptes.tw={groupes:["arthaud","melenchon"],europe:["arthaud"]};
 F9.afrique.tw={monde:["arthaud"]};
 F9.armement.tw={europe:["arthaud","glucksmann","lepen","roussel"],monde:["arthaud","roussel"]};}

/* ===== v10 : deux échelles de couleurs, page de Nathalie Arthaud repensée, fiches qui commencent par comprendre le sujet ===== */
Object.assign(SRC,{
 italieLT:"https://www.letemps.ch/monde/europe/l-italie-va-delivrer-pres-d-un-demi-million-de-nouveaux-visas-de-travail-non-europeens",
 italieOCDE:"https://www.oecd.org/fr/publications/2026/11/international-migration-outlook-2026_3430dee0/full-report/italy_2382ab15.html",
 dgef25:"https://www.immigration.interieur.gouv.fr/documentation/etudes-et-statistiques/titres-de-sejour-en-2025-protections-subsidiaires-ont-plus-que-double.html",
 dgefAFP:"https://lepetitjournal.com/fil-afp/immigration-plus-de-titres-de-sejour-et-moins-de-regularisations-en-france-en-2025-433266",
 giec22:"https://itlos.org/fileadmin/itlos/documents/cases/31/Dossier_COSIS_20221212/A31_dossier_COSIS_doc_3_summary.pdf",
 wbGround:"https://www.banquemondiale.org/fr/news/press-release/2021/09/13/climate-change-could-force-216-million-people-to-migrate-within-their-own-countries-by-2050",
 ocde21:"https://www.oecd.org/fr/publications/2021/10/international-migration-outlook-2021_ea4f9277/full-report/component-8.html",
 ocdeFR:"https://connectionivoirienne.net/2021/10/29/les-immigres-coutent-moins-aux-etats-europeens-quils-ne-contribuent-par-limpot-et-les-cotisations-ocde/",
 cae21:"https://cae-eco.fr/static/pdf/cae-focus072.pdf",
 bdfChine:"https://publications.banque-france.fr/sites/default/files/medias/documents/818070_rdb57_en_v3.pdf",
 inseeChine:"https://www.insee.fr/fr/statistiques/6798369"
});

/* ---- Nathalie Arthaud : positions précisées avec sa brochure de campagne complète ---- */
{const B="Brochure de campagne, mai 2026",D="Dépliant du 3 nov. 2026 (via votons-2027.fr)";
 POS.salaires.arthaud=["Au moins 2 200 € net par mois ; salaires, allocations et pensions indexés sur la hausse réelle des prix constatée au supermarché et à la pompe, et non sur l'inflation officielle",B+" ; "+D,"v","Hausse directe des bas et moyens salaires"];
 POS.travail.arthaud=["Interdire les licenciements ; recenser les besoins d'embauche et répartir le travail entre toutes et tous, en baissant le temps et la charge de travail sans perte de salaire",B+" ; "+D,"v","Partage du travail, sans perte de revenu"];
 POS.impots.arthaud=["Confisquer les bénéfices des « profiteurs de guerre » (pétrole, armement) pour financer hôpitaux et écoles ; elle dénonce les 270 Md€ d'aides publiques et d'exonérations versées chaque année aux entreprises",B,"v","Fait payer les plus gros profits"];}

/* Sa page : un programme pas comme les autres */
const SPECIAL={arthaud:{
 t:"Un programme pas comme les autres",
 lead:"Nathalie Arthaud ne se présente pas pour gouverner avec les institutions actuelles. Sa brochure le dit en toutes lettres : c'est « un programme révolutionnaire à imposer par les luttes, pas un programme électoral ».",
 blocks:[
  ["Le vrai pouvoir n'est pas à l'Élysée","Pour Lutte ouvrière, ce sont les grands groupes et les banques qui décident de nos salaires, de nos emplois et des prix. Changer de président ne change donc pas la société : l'élection sert de tribune pour faire connaître ses idées."],
  ["Des revendications à imposer","Au moins 2 200 € net par mois ; des salaires, pensions et allocations qui suivent la hausse réelle des prix ; le travail réparti entre toutes et tous, sans perte de salaire ; les comptes des grandes entreprises rendus publics ; les profits des « profiteurs de guerre » confisqués ; les actionnaires du pétrole et de l'armement expropriés sans indemnité."],
  ["Le but : une révolution","Ces revendications doivent préparer les « explosions sociales » à venir, qu'il faudrait transformer en révolution : les travailleur·euses prendraient le pouvoir, comme dans les conseils ouvriers de Russie en 1917, que cite la brochure, et les grands moyens de production et les banques deviendraient propriété collective. Lutte ouvrière se réclame de Trotski et a toujours dénoncé la dictature de Staline."],
  ["Internationaliste","Contre le protectionnisme et le nationalisme : pour Lutte ouvrière, les travailleur·euses de tous les pays ont les mêmes intérêts. D'où la régularisation de toutes les personnes sans papiers et la liberté d'installation pour chaque être humain."]],
 gapT:"Le grand écart avec Jean-Luc Mélenchon",
 gapCols:["Nathalie Arthaud (Lutte ouvrière)","Jean-Luc Mélenchon (LFI)"],
 gap:[["Changer la société","Par une révolution des travailleur·euses ; l'élection sert de tribune.","Par les élections, puis une VIe République écrite par une assemblée constituante élue."],
  ["Les entreprises","Exproprier sans indemnité les grands actionnaires ; les grands moyens de production et les banques deviennent propriété collective.","Une économie de marché encadrée : planification écologique, pôle public bancaire, un tiers des sièges des conseils d'administration aux salarié·es."],
  ["Le commerce","Contre le protectionnisme.","Une pause dans les accords de libre-échange, la sortie de l'accord avec le Mercosur, des protections contre les importations à bas prix."],
  ["L'immigration","Régulariser toutes les personnes sans papiers ; liberté d'installation pour chaque être humain.","Régulariser les travailleur·euses sans papiers ; carte de séjour de dix ans ; droit du sol intégral."]],
 gapNote:"Dans sa brochure, Lutte ouvrière range d'ailleurs LFI parmi celles et ceux qui veulent « réformer » et « encadrer le capitalisme » au lieu de le renverser.",
 posT:"Ses revendications, thème par thème",
 posNote:"Lutte ouvrière ne présente pas ces revendications comme un programme de gouvernement, mais comme des objectifs à imposer par les luttes.",
 src:[["Brochure de campagne de Lutte ouvrière, mai 2026",SRC.loBrochure],["L'Avenir en commun (LFI)","https://melenchon2027.fr/programme/livre"]]}};

/* ---- Commerce : des mots que tout le monde comprend ---- */
POS.commerce.melenchon[0]="Faire une pause dans la signature d'accords de libre-échange (un « moratoire ») ; sortir de l'accord avec le Mercosur ; un prix minimum pour les produits importés qui ne respectent pas nos normes ; taxer les produits vendus à perte pour casser la concurrence (« antidumping »), dans l'acier, l'automobile et la pharmacie ; une agence pour faire revenir des usines en France";
POS.commerce.attal[0]="Taxer à la frontière les produits chinois vendus à perte pour éliminer la concurrence ; contrôler les rachats d'entreprises françaises par des investisseurs chinois";
POS.commerce.philippe[0]="Protéger le marché européen face à la Chine : limiter certaines importations (quotas) et exiger des entreprises chinoises qu'elles partagent leur savoir-faire ; achever le marché unique européen et réunir les marchés financiers européens";
POS.commerce.lisnard[0]="Obliger les produits importés à respecter les mêmes normes que les produits européens (« clauses miroirs ») ; ne plus ajouter en France des règles plus strictes que celles de l'Union européenne";
POS.commerce.retailleau[0]="N'ouvrir notre marché qu'aux pays qui ouvrent le leur (« clauses de réciprocité ») ; étendre la taxe carbone aux frontières, qui fait payer aux produits importés le CO2 émis pour les fabriquer";
POS.commerce.lepen[0]="« Patriotisme économique » : favoriser les entreprises françaises pour réindustrialiser ; passer du libre-échange au « juste échange », un commerce encadré par des protections ; contre l'accord avec le Mercosur";

/* ---- Fiches : comprendre le sujet d'abord ---- */
{const F=Object.fromEntries(FICHES.map(f=>[f.id,f]));
F.regularisation.ctx=[
 ["Pourquoi part-on ?","Les recherches distinguent ce qui pousse à partir (guerres, persécutions, pauvreté, catastrophes) et ce qui attire (un travail, la famille, les études, la sécurité). Le plus souvent, plusieurs raisons se mêlent."],
 ["Qui arrive en France ?","En 2025, la France a délivré environ 377 000 premiers titres de séjour. Le premier motif est les études, avec trois titres sur dix ; viennent ensuite la famille et la protection humanitaire, presque à égalité ; le travail ne compte que pour 51 190 premiers titres, environ 13 % selon les chiffres provisoires. Fin 2025, près de 4,5 millions de titres de séjour étaient en cours de validité."],
 ["Le climat va peser de plus en plus","Selon le GIEC (2022), les extrêmes climatiques provoquent de plus en plus de déplacements « dans toutes les régions ». D'ici 2040, les migrations resteront surtout déterminées par l'économie et la façon dont les pays sont gouvernés ; ensuite, les déplacements augmenteront avec les inondations, les sécheresses, les cyclones et, de plus en plus, la montée des mers. La Banque mondiale estime que jusqu'à 216 millions de personnes pourraient devoir partir ailleurs dans leur propre pays d'ici 2050, dans le pire scénario, et 80 % de moins si l'on agit vite contre le réchauffement. Ces déplacements se font d'abord à l'intérieur des pays touchés."],
 ["Ce que ça coûte, ce que ça rapporte","Selon l'OCDE (2021), la contribution nette des personnes immigrées aux finances publiques reste faible : entre −1 % et +1 % du PIB dans la plupart des pays. Pour la France, elle va d'environ +1 % du PIB si l'on compte les dépenses qui les concernent directement, à −0,85 % si l'on ajoute leur part de toutes les dépenses publiques, comme la défense ou les intérêts de la dette. Le Conseil d'analyse économique la situe en général entre −0,5 % et +0,5 % du PIB. Autrement dit, l'immigration ne ruine pas les finances publiques, et ne les sauve pas non plus."],
 ["Un pays plus jeune ?","Comme elles arrivent souvent à l'âge de travailler, les personnes immigrées rajeunissent la population active et pèsent moins, en moyenne, sur les retraites. Mais elles vieillissent à leur tour : l'immigration ralentit le vieillissement sans l'arrêter. Et leur apport dépend surtout de leur accès à l'emploi et de leurs qualifications."]];
F.regularisation.ctxSrc=[["Ministère de l'Intérieur, 2026",SRC.dgef25],["AFP, via Le Petit Journal",SRC.dgefAFP],["GIEC, 2022 (traduction non officielle)",SRC.giec22],["Banque mondiale, 2021",SRC.wbGround],["OCDE, 2021",SRC.ocde21],["AFP sur l'étude de l'OCDE",SRC.ocdeFR],["Conseil d'analyse économique, 2021",SRC.cae21]];
F.regularisation.ailleurs.push(["Italie, 2026-2028","Le gouvernement de Giorgia Meloni, issu de l'extrême droite, autorise 497 550 entrées de travailleur·euses non européen·nes sur trois ans, après 450 000 permis de 2023 à 2025, contre 70 000 en 2021. Ce n'est pas une régularisation de personnes sans papiers déjà présentes : ce sont des visas de travail, pour répondre au manque de main-d'œuvre.","Le Temps ; OCDE, 2026",SRC.italieLT,"travail"]);
F.regularisation.kl={regul:"Régulariser des personnes déjà là",travail:"Ouvrir des voies légales pour venir travailler"};
F.regularisation.kid[2]="L'Espagne a régularisé près de 600 000 personnes en 2005 et en lance une nouvelle vague en 2026 ; l'Italie de Giorgia Meloni, à l'extrême droite, ouvre près de 500 000 visas de travail de 2026 à 2028.";

F.mercosur.ctx=[
 ["Le commerce mondial en quelques mots","Les droits de douane sont des taxes sur les produits importés. Le libre-échange consiste à les baisser ou à les supprimer ; le protectionnisme, à les augmenter, ou à limiter les quantités importées, pour protéger les producteurs du pays."],
 ["Ce que montrent les études","Les économistes s'accordent sur un point : le commerce enrichit les pays dans leur ensemble, mais les gains se répartissent sur tout le monde, par des prix plus bas, tandis que les pertes se concentrent sur certains métiers et certains territoires. En France, la concurrence chinoise explique environ 13 % de la baisse de l'emploi industriel entre 2001 et 2007, surtout dans quelques bassins d'emploi, selon la Banque de France. Dans le même temps, des pièces chinoises moins chères ont fait baisser les coûts d'autres entreprises, selon l'Insee."],
 ["La vraie question","Faut-il ouvrir davantage, en aidant celles et ceux qui y perdent ? Protéger certains secteurs, comme l'agriculture ou l'industrie stratégique ? Ou imposer aux importations les mêmes règles qu'aux producteurs européens ? Les candidat·es répondent très différemment."]];
F.mercosur.ctxSrc=[["Banque de France, 2017",SRC.bdfChine],["Insee, 2023",SRC.inseeChine]];
F.mercosur.glo=[["Moratoire","Une pause. Un moratoire sur les accords de libre-échange, c'est arrêter d'en signer de nouveaux pendant un temps."],["Quota","Une quantité maximale de produits qui peuvent entrer à taux réduit."],["Clause miroir","Une règle qui oblige les produits importés à respecter les mêmes normes que les nôtres, par exemple sur les pesticides ou le bien-être animal."],["Clause de réciprocité","On n'ouvre notre marché qu'aux pays qui ouvrent le leur."],["Antidumping","Des taxes contre les produits vendus à perte pour éliminer les concurrents."],["Juste échange","L'expression du RN pour un commerce encadré par des protections."],["Patriotisme économique","Favoriser les entreprises françaises, par exemple dans les achats publics."]];
F.mercosur.eco[2][1]="Le RN veut passer du libre-échange au « juste échange » et défend un « patriotisme économique », sans détailler ses outils. LFI veut un moratoire, c'est-à-dire une pause dans la signature de nouveaux accords, et sortir de celui avec le Mercosur. Lutte ouvrière rejette au contraire le protectionnisme, qu'elle présente comme une arme des capitalistes.";

F.retraites.ctx=[["Pourquoi le sujet revient sans cesse","On vit plus longtemps, et il y a moins d'actif·ves pour chaque retraité·e qu'autrefois. Pour équilibrer un système par répartition, il n'existe que trois leviers : faire rentrer plus de cotisations (plus d'emplois, de meilleurs salaires, des taux plus hauts), partir plus tard, ou baisser les pensions. Chaque candidat·e choisit son mélange ; la capitalisation est une quatrième voie, qui dépend des marchés financiers."]];
F.hopital.ctx=[["Un hôpital, ce sont d'abord des soignant·es","Un lit sans infirmier·e ne sert à rien. Les recherches internationales montrent un lien solide entre le nombre de patient·es par soignant·e, la qualité des soins et la mortalité. La question n'est donc pas de savoir s'il faut du personnel, mais combien, comment le former et comment le payer."]];
F.expropriation.ctx=[["Deux idées de la propriété","Depuis deux siècles, deux visions s'opposent. Pour la Déclaration des droits de l'homme de 1789, la propriété est un droit « inviolable et sacré ». Pour la tradition socialiste et communiste, depuis Marx, la propriété privée des grands moyens de production, les usines et les banques, permet à une minorité de s'enrichir du travail des autres : elle doit devenir collective. Entre les deux, la France a souvent nationalisé en indemnisant les actionnaires, à la Libération comme en 1982."]];
F.comptes.ctx=[["Qui a le droit de savoir ?","Dans une entreprise, celles et ceux qui apportent l'argent, les actionnaires, décident ; celles et ceux qui apportent leur travail ont surtout un droit à l'information. Le débat oppose deux idées : protéger les secrets des entreprises pour qu'elles restent compétitives, ou donner aux salarié·es et au public le droit de savoir où va l'argent."]];
F.afrique.ctx=[["Un héritage de la colonisation","Après les indépendances des années 1960, la France a signé des accords de défense et gardé des bases militaires dans plusieurs de ses anciennes colonies. On a appelé « Françafrique » ce réseau de liens politiques, militaires et économiques, souvent critiqué pour son soutien à des régimes autoritaires. Depuis 2022, la plupart de ces bases ont fermé, souvent à la demande des pays eux-mêmes."]];
F.afrique.ctxSrc=[["Ifri, 2024",SRC.barkhane]];
F.armement.ctx=[["S'armer protège-t-il ?","Les spécialistes des relations internationales parlent de « dilemme de sécurité » : quand un pays s'arme pour se protéger, ses voisins se sentent menacés et s'arment à leur tour, ce qui peut mener à une course aux armements. À l'inverse, la dissuasion repose sur l'idée qu'être fort décourage l'attaque. Toute la question est de savoir lequel des deux mécanismes l'emporte aujourd'hui, avec la guerre en Ukraine et l'incertitude sur l'engagement américain en Europe."]];
F.smic.ctx=[["Ce que dit la recherche","Pendant longtemps, la théorie économique dominante prévoyait qu'un salaire minimum plus élevé détruirait des emplois peu qualifiés. Depuis les années 1990, de nombreuses études de terrain trouvent des effets faibles sur l'emploi tant que les hausses restent modérées, notamment parce que les employeurs ont souvent assez de pouvoir pour payer moins que ce que vaut le travail. Le débat porte donc surtout sur le niveau à ne pas dépasser, et sur le rythme."]];
F.smic.ctxSrc=[["Revue des études commandée par le gouvernement britannique (Dube, 2019)",SRC.dube]];
F.relance.ctx=[["Un des plus vieux débats de l'économie","Pour les économistes keynésiens, l'État doit dépenser plus quand l'économie ralentit, et économiser quand elle va bien. Pour d'autres, une dette trop élevée finit par coûter cher en intérêts et réduit les marges de manœuvre pour la crise suivante. Les études récentes, présentées plus bas, montrent que l'effet dépend beaucoup du moment choisi."]];
F.tempstravail.ctx=[["Un mouvement de long terme","Depuis plus d'un siècle, le temps de travail baisse dans les pays riches : on produit davantage en moins d'heures grâce aux machines et à l'organisation. Le débat porte sur la suite : partager ces gains en temps libre, ou travailler plus pour produire plus et financer les retraites et les services publics."]];
F.fortune.ctx=[["Pourquoi taxer le patrimoine ?","Le patrimoine est beaucoup plus inégalement réparti que les revenus, et il se transmet d'une génération à l'autre. Pour ses partisan·es, le taxer limite ces inégalités héritées ; pour ses critiques, c'est taxer une deuxième fois de l'argent déjà imposé, avec un risque de départs à l'étranger."]];
F.aidesnat.ctx=[["Deux questions mêlées","La première porte sur l'égalité : des personnes qui vivent et travaillent légalement en France, et paient les mêmes impôts et cotisations, peuvent-elles avoir moins de droits ? La seconde sur l'efficacité : réduire les aides fait-il baisser les arrivées, et à quel prix ? Les exemples danois, plus bas, montrent les deux faces."]];
F.constituante.ctx=[["La règle du jeu","Une Constitution dit qui décide et comment. La changer peut rendre la démocratie plus directe, ou au contraire affaiblir les garde-fous. Les juristes distinguent la volonté de la majorité et les droits fondamentaux, qu'une majorité ne peut pas retirer à une minorité : c'est le rôle des juges constitutionnels de les protéger."]];
F.vsa.ctx=[["Sécurité ou vie privée ?","La question oppose deux biens précieux. Le droit européen n'accepte une surveillance que si elle est nécessaire, proportionnée et encadrée ; la reconnaissance faciale en direct dans l'espace public y est en principe interdite, sauf exceptions strictes."]];
F.vsa.ctxSrc=[["AI Act, résumé",SRC.aiAct]];
F.datacenters.ctx=[["Une ressource limitée","L'électricité et l'eau ne sont pas infinies. Le développement de l'intelligence artificielle pose une question de priorités : qui passe en premier quand il faut choisir, les habitant·es, l'agriculture, l'industrie ou les centres de données ?"]];
}

/* ===== v11 (27 nov. 2026, soir) : Selma Labib, page Arthaud, fiches Smic et ISF, fraude et aides, culture RN ===== */
Object.assign(SRC,{
 rnCnc:"https://www.ozap.com/actu/financer-des-projets-souvent-ideologiquement-orientes-apres-la-privatisation-du-service-public-le-rn-depose-un-amendement-pour-fermer-le-cnc/652517",
 rnCncAmdt:"https://www.assemblee-nationale.fr/dyn/17/amendements/2247/AN/506.pdf",
 rnAudiov:"https://lhemicycle.com/candidat/marine-le-pen/",
 labibAnn:"https://speakoutsocialists.org/?p=31844",
 labibProg:"https://votons-2027.fr/candidats/labib/programme",
 labibLcp:"https://lcp.fr/actualites/presidentielle-2027-philippe-poutou-renonce-a-se-presenter-et-se-range-derriere-jean-luc",
 labibPolitis:"https://www.politis.fr/articles/2024/06/elections-europeennes-selma-labib-et-le-npa-revolutionnaires-veulent-etre-les-punaises-de-lit-du-systeme/",
 labibMuni:"https://www.resultats-elections.interieur.gouv.fr/municipales2026/ensemble_geographique/11/94/94041/rappel_candidature/1/2.html",
 hcfips26:"https://www.vie-publique.fr/questions-reponses/299795-fraude-sociale-le-point-en-cinq-questions",
 previssima:"https://www.previssima.fr/actualite/fraude-sociale-chiffres-2026.html",
 nrPA:"https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2026-07/ER1379_Non-recours_PA.pdf",
 nrRSA:"https://www.banquedesterritoires.fr/un-tiers-des-foyers-eligibles-ne-demandent-pas-le-rsa-et-perdent-en-moyenne-330-euros-par-mois",
 nrChom:"https://www.europe1.fr/node/77780",
 aidesEnt:"https://www.vie-publique.fr/en-bref/299624-aides-publiques-aux-entreprises-combien-selevent-elles",
 aidesSenat:"https://www.senat.fr/rap/r24-808-1/r24-808-1-syn.pdf",
 aidesDeloc:"https://www.banquedesterritoires.fr/rembourser-laide-percue-si-une-entreprise-delocalise-les-idees-des-senateurs-concernant-les-aides",
 attalPPL:"https://www.assemblee-nationale.fr/dyn/17/textes/l17b1791_proposition-loi.pdf",
 rcLoi:"https://www.vie-publique.fr/loi/302566-accord-assurance-chomage-rupture-conventionnelle-projet-de-loi",
 rcLcp:"https://lcp.fr/actualites/rupture-conventionnelle-pourquoi-vos-droits-au-chomage-pourraient-etre-reduits-surtout",
 rcSenat:"https://www.senat.fr/rap/l25-488/l25-4881.pdf",
 rcJde:"https://www.lejournaldesentreprises.com/article/rupture-conventionnelle-la-duree-dindemnisation-par-lassurance-chomage-va-diminuer-la-rentree-2143955",
 smicOCDE:"https://www.oecd.org/social-issues-migration-health/minimum-wages-in-a-dual-labour-market_7ff44848-en",
 smicSeries:"https://link.springer.com/article/10.1007/s13209-023-00291-1",
 smiEs25:"https://prensa.mites.gob.es/webPrensa/api/file/adjunto/3759",
 paroEs:"https://es.euronews.com/2026/01/27/tasa-desempleo-espana-cae-10-por-primera-vez-dos-decadas",
 hongrie:"https://www.aeaweb.org/research/minimum-wage-impact-unemployment-consumer-prices",
 hongrieAER:"https://www.aeaweb.org/doi/10.1257/aer.20171445",
 isfHisto:"https://www2.assemblee-nationale.fr/questions/detail/15/qe/16280/(vue)/pdf",
 isfRedev:"https://www.toutsurmesfinances.com/patrimoine/?p=22702",
 isfCout:"https://www.vie-publique.fr/en-bref/291443-impot-de-solidarite-sur-la-fortune-isf-le-cout-de-son-remplacement",
 isfDepartsAN:"https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE17065.pdf",
 isfRetours:"https://www.actu-juridique.fr/fiscalite/fiscal-finances/impot-sur-la-fortune-et-competitivite-fiscale/",
 ipp92:"https://www.ipp.eu/wp-content/uploads/2023/09/Note_IPP_92-OLD.pdf",
 ifrap2:"https://www.ifrap.org/budget-et-fiscalite/les-milliardaires-paient-bien-plus-que-2-dimpots",
 tvaInsee:"https://www.insee.fr/fr/statistiques/3713290",
 caeHeritage:"https://cae-eco.fr/static/pdf/cae-note069.pdf",
 geerolf:"https://fgeerolf.com/patrimoine-herite.html",
 impotUniv:"https://questions.assemblee-nationale.fr/dyn/15/rapports/cion_fin/l15b2246_rapport-information.pdf",
 zucmanAN:"https://lcp.fr/index%2Ephp/actualites/fiscalite-en-premiere-lecture-l-assemblee-adopte-un-impot-plancher-de-2-sur-le",
 zucmanVP:"https://www.vie-publique.fr/loi/297460-impot-plancher-2-sur-le-patrimoine-des-ultrariches-proposition-de-loi",
 zucmanSenat:"https://www.publicsenat.fr/actualites/economie/taxe-zucman-le-senat-rejette-la-creation-dun-nouvel-impot-sur-les-ultra-riches",
 zucmanPLF:"https://lcp.fr/index%2Ephp/actualites/budget-2026-la-taxe-zucman-rejetee-par-l-assemblee-nationale-413632",
 lssp:"https://en.wikipedia.org/wiki/Lanka_Sama_Samaja_Party",
 aal85:"https://www.senat.fr/leg/ppl98-491.html",
 aal86:"https://www.assemblee-nationale.fr/dyn/9/questions/QANR5L9QE689.pdf",
 belgIndex:"https://emploi.belgique.be/fr/themes/remuneration/indexation-automatique-des-salaires",
 belg11:"https://fr.businessam.be/?p=89269",
 belgNBB:"https://www.nbb.be/doc/ts/publications/nbbreport/2023/fr/t1/rapport2023_tii_h3.pdf",
 indexEU:"https://ccecrb.fgov.be/dpics/fichiers/2023-12-22-12-38-29_doc232925fr.pdf",
 rtt350:"https://www.insee.fr/fr/statistiques/1376464",
 rttSenat:"https://www.senat.fr/rap/r00-414/r00-4147.html",
 cogestion:"https://www.senat.fr/rap/r10-663/r10-66320.html",
 renault45:"https://conseil-etat.fr/site/actualites/nationalisation-des-usines-renault-en-1945",
 chiliLarousse:"https://www.larousse.fr/archives/journaux_annee/1972/164/amerique",
 surprofits:"https://eur-lex.europa.eu/FR/legal-content/summary/emergency-intervention-to-address-high-energy-prices.html",
 surprofitsFR:"https://bofip.impots.gouv.fr/node/344402",
 esade:"https://www.esade.edu/ecpol/es/la-nueva-regularizacion-de-inmigrantes-en-espana-que-nos-dice-la-evidencia/",
 espRegul26:"https://fr.euronews.com/2026/06/30/regularisation-des-migrants-en-espagne-plus-dun-million-de-personnes-demandent-un-statut-l",
 afriqueRetrait:"https://www.publicsenat.fr/actualites/international/defense-la-france-met-fin-a-sa-presence-permanente-en-afrique-de-louest-et-amorce-une-nouvelle-forme-de-cooperation",
 afriqueAFP:"https://www.blick.ch/fr/monde/france/larmee-francaise-quitte-officiellement-le-senegal-id21059473.html",
 luxTransport:"https://unric.org/fr/le-luxembourg-premier-pays-a-introduire-les-transports-publics-gratuits/",
 luxFAQ:"https://transports.public.lu/fr/support/faq/mobilite-gratuite-en.html"
});

/* --- Selma Labib (NPA-Révolutionnaires) : candidature confirmée --- */
CANDS.push({id:"labib",nom:"Selma Labib",sig:"NPA-R",parti:"NPA-Révolutionnaires",statut:"Candidate déclarée",ne:null,form:null,
 metier:"Conductrice de bus en région parisienne, militante syndicale à la CGT",
 monte:"Choisie lors du comité politique national du NPA-Révolutionnaires des 6 et 7 juin 2026, avec le soutien du syndicaliste Gaël Quirante",
 parcours:"Tête de liste du NPA-Révolutionnaires aux européennes de 2024, candidate aux municipales de 2026 à Ivry-sur-Seine (non élue). Aucun mandat. 30 ans en 2026.",
 partiH:["Le NPA-Révolutionnaires est né fin 2022 d'une scission du Nouveau Parti anticapitaliste (NPA). Le NPA avait été fondé en 2009 par la Ligue communiste révolutionnaire, de tradition trotskiste.","En 2027, le NPA de Philippe Poutou ne présente pas de candidat. Selon le NPA-Révolutionnaires, Lutte ouvrière a refusé la campagne commune qu'il lui proposait : il présente donc sa propre candidate."],
 equipe:[],
 prog:{s:"aucun",t:"Pas de programme écrit : des propositions tirées de son discours à la Fête de l'Humanité (12 sept. 2026)",u:SRC.labibProg},
 grp:null,pe:null,cond:[],
 src:[["Liste des candidats (LCP)",SRC.liste],["Le NPA-Révolutionnaires présente Selma Labib (LCP, 29 juin 2026)",SRC.labibLcp],["Annonce de la candidature (NPA-Révolutionnaires, traduction anglaise)",SRC.labibAnn],["Européennes 2024 (Politis)",SRC.labibPolitis],["Municipales 2026 à Ivry-sur-Seine (ministère de l'Intérieur)",SRC.labibMuni],["Propositions recensées (votons-2027.fr)",SRC.labibProg]]});
EXTRA.labib={bloc:"eg",f:1,col:"#9e2a52",ch:["non","Aucun chiffrage : pas de programme publié."],pc:null,pcx:"",condx:""};
FICHES.find(f=>f.id==="fortune").ailT="Ce que la fin de l'ISF a donné";
PROFILS.labib={p:"eg",why:"Programme révolutionnaire, de tradition trotskiste : faire passer les grandes entreprises en propriété collective, sans indemnité ni rachat, et contrôler les marges des grands groupes. Économie : 400 € de plus par mois pour tous les salaires et pensions, aucun revenu sous 2 000 € net, moins de temps de travail sans perte de salaire. Droits : régulariser toutes les personnes sans papiers et ouvrir les frontières.",u:SRC.labibProg};
PROF_ORDER.splice(PROF_ORDER.indexOf("arthaud")+1,0,"labib");
{const i=OTHERS.findIndex(o=>o[0]==="Selma Labib");if(i>=0)OTHERS.splice(i,1);}
{const LB="Discours à la Fête de l'Humanité, 12 sept. 2026 (via votons-2027.fr)";
 Object.keys(POS).forEach(t=>{if(!POS[t].labib)POS[t].labib=["Pas encore vérifié","","x",""]});
 POS.salaires.labib=["Augmenter tous les salaires et toutes les pensions de 400 € par mois ; aucun revenu sous 2 000 € net",LB,"v","Hausse directe des bas et moyens salaires"];
 POS.retraites.labib=["Augmenter toutes les pensions de 400 € par mois",LB,"v","Des pensions plus hautes pour les petites et moyennes retraites"];
 POS.travail.labib=["Réduire le temps de travail pour toutes et tous, sans perte de salaire",LB,"v","Partage du travail, sans perte de revenu"];
 POS.groupes.labib=["Faire passer les grandes entreprises en propriété collective, sans indemnité ni rachat ; contrôler les marges de Total, Carrefour, Leclerc et des autres grands groupes",LB,"v","Transfère les profits vers les salarié·es et la collectivité"];
 POS.immigration.labib=["Régulariser toutes les personnes sans papiers ; liberté de circulation et d'installation ; s'opposer à Frontex, l'agence européenne qui surveille les frontières, et ouvrir les frontières",LB,"v","Des droits pour des personnes qui vivent et travaillent déjà en France"];
 POS.numerique.labib=["Arrêter le « fichage des populations »",LB,"n",""];
}
{const E=id=>EFFETS.find(e=>e.id===id),S="Discours de campagne, 12 sept. 2026";
 E("smic").c.labib=["g","Aucun revenu sous 2 000 € net par mois, et 400 € de plus pour tous les salaires",522,S];
 E("retraite").c.labib=["g","400 € de plus par mois pour toutes les pensions",400,S];
 E("chomage").c.labib=["g","Elle revendique qu'aucun revenu ne soit inférieur à 2 000 € net par mois",null,S];
 E("resident").c.labib=["g","Régularisation de toutes les personnes sans papiers ; liberté de circulation et d'installation",null,S];
}

/* --- « A-t-on déjà essayé ? » : précédents, mesure par mesure --- */
const TRIED={
 trotsky:["Un gouvernement trotskiste","Aucun pays n'a jamais été gouverné selon ce programme. Léon Trotski a été l'un des chefs de la révolution russe de 1917, mais Staline l'a écarté du pouvoir puis exilé, et son courant n'a jamais dirigé de pays. Le seul parti trotskiste entré au gouvernement, le LSSP au Sri Lanka (alors appelé Ceylan) en 1964, l'a fait dans une coalition avec un parti non révolutionnaire, et il a été exclu de l'Internationale trotskiste pour cette raison. Ce serait donc une première.",[["Le LSSP (Wikipédia)",SRC.lssp]]],
 licenc:["Interdire les licenciements","Aucun pays ne les interdit. De 1975 à 1986, la France a eu une version plus douce : l'inspection du travail devait autoriser chaque licenciement économique, et elle l'accordait dans environ 85 % des cas. Quand elle a été supprimée en 1986, le patronat promettait 300 000 emplois. Le ministère du Travail a constaté ensuite que ces emplois n'étaient pas venus, et que les licenciements n'avaient pas augmenté durablement.",[["Sénat",SRC.aal85],["Ministère du Travail, réponse à l'Assemblée",SRC.aal86]]],
 index:["Des salaires qui suivent les prix","La Belgique le fait encore : presque tous les salaires y augmentent automatiquement avec les prix. En janvier 2023, après la flambée de l'inflation, environ un million de salarié·es ont vu leur salaire augmenter d'environ 11 % d'un coup. En contrepartie, la Banque nationale de Belgique note que la hausse des coûts salariaux a pesé sur la compétitivité des entreprises. La France, les Pays-Bas et le Danemark ont abandonné ce système en 1982-1983.",[["Service public fédéral Emploi (Belgique)",SRC.belgIndex],["Business AM, déc. 2022",SRC.belg11],["Banque nationale de Belgique, 2023",SRC.belgNBB],["Conseil central de l'économie (Belgique)",SRC.indexEU]]],
 smicA:["Un salaire minimum à 2 200 € net","C'est presque la moitié de plus que le Smic actuel (+49 %). Aucun pays riche n'a fait un tel saut d'un coup. Le cas le plus proche est la Hongrie, qui a augmenté son salaire minimum d'environ 60 % en 2001 : les pertes d'emplois ont été petites dans l'ensemble, mais nettes dans les entreprises qui payaient tout le monde au minimum, et les prix ont augmenté. L'Espagne l'a augmenté de 61 %, mais en sept ans, et son chômage a continué de baisser.",[["American Economic Association, 2019",SRC.hongrie],["Ministère du Travail espagnol, 2025",SRC.smiEs25]]],
 smicL:["Aucun revenu sous 2 000 € net","C'est un tiers de plus que le Smic actuel (+35 %). Aucun pays riche n'a fait un tel saut d'un coup. Le cas le plus proche est la Hongrie, qui a augmenté son salaire minimum d'environ 60 % en 2001 : les pertes d'emplois ont été petites dans l'ensemble, mais nettes dans les entreprises qui payaient tout le monde au minimum, et les prix ont augmenté. L'Espagne l'a augmenté de 61 %, mais en sept ans, et son chômage a continué de baisser.",[["American Economic Association, 2019",SRC.hongrie],["Ministère du Travail espagnol, 2025",SRC.smiEs25]]],
 rtt:["Travailler moins sans perdre de salaire","En France, les lois Aubry ont fait passer la durée légale du travail de 39 à 35 heures entre 1998 et 2002, le plus souvent sans baisse de salaire et avec des aides de l'État aux entreprises. Les évaluations du ministère du Travail et de l'Insee comptent environ 350 000 emplois créés ; le ministère de l'Économie et les critiques de la réforme avançaient des chiffres plus bas.",[["Insee, 2005",SRC.rtt350],["Sénat, 2001",SRC.rttSenat]]],
 comptes:["Les salarié·es qui contrôlent l'entreprise","Le plus proche existe en Allemagne depuis 1976 : dans les entreprises de plus de 2 000 salarié·es, leurs représentant·es occupent la moitié des sièges du conseil de surveillance, qui contrôle la direction. Mais en cas d'égalité, la voix du président du conseil compte double, ce qui laisse en pratique le dernier mot aux actionnaires.",[["Sénat",SRC.cogestion],["Wikipédia (loi de 1976)","https://en.wikipedia.org/wiki/Mitbestimmungsgesetz"]]],
 expro:["Prendre les entreprises sans indemniser","Deux précédents. En France, Renault a été nationalisé sans indemnité en 1945, pour sanctionner la collaboration de son patron avec l'occupant nazi. Au Chili, en 1971, le gouvernement de Salvador Allende a nationalisé le cuivre en ne versant presque rien à deux compagnies américaines, et les États-Unis ont suspendu leurs prêts. Les autres grandes nationalisations, comme en France en 1982, ont été indemnisées.",[["Conseil d'État",SRC.renault45],["Larousse",SRC.chiliLarousse],["Universalis","https://www.universalis.fr/evenement/16-28-janvier-1982-nouveau-projet-de-loi-de-nationalisations-apres-le-rejet-de-plusieurs-articles-par-le-conseil-constitutionnel/"]]],
 profits:["Confisquer les profits de guerre","Le plus proche est récent : en 2022, après la flambée des prix de l'énergie, l'Union européenne a imposé une contribution d'au moins 33 % sur les « surprofits » des groupes du pétrole, du gaz et du charbon, que la France a appliquée dans son budget 2023. C'est une taxe exceptionnelle, pas une confiscation.",[["EUR-Lex",SRC.surprofits],["Bulletin officiel des impôts",SRC.surprofitsFR]]],
 regul:["Régulariser les personnes sans papiers","L'Espagne a régularisé près de 600 000 personnes qui avaient un contrat de travail en 2005, et a lancé une nouvelle régularisation en 2026, qui a reçu plus d'un million de demandes. Ces opérations visaient des personnes déjà installées : aucun pays n'a ouvert ses frontières à tout le monde.",[["EsadeEcPol, avril 2026",SRC.esade],["Euronews, 30 juin 2026",SRC.espRegul26]]],
 afrique:["Retirer les troupes françaises d'Afrique","C'est en grande partie déjà fait, mais à la demande des pays concernés : depuis 2022, l'armée française a quitté le Mali, le Burkina Faso, le Niger, le Tchad, la Côte d'Ivoire et le Sénégal, le dernier en juillet 2025. Il ne reste qu'une base permanente, à Djibouti ; au Gabon, l'ancienne base est devenue un camp partagé avec l'armée gabonaise.",[["Public Sénat, juillet 2025",SRC.afriqueRetrait],["AFP (Blick)",SRC.afriqueAFP]]],
 transports:["Les transports en commun gratuits","Le Luxembourg l'a fait pour tout le pays le 1er mars 2020, une première mondiale. Ses transports étaient déjà payés à plus de 90 % par l'argent public avant la gratuité.",[["ONU (UNRIC)",SRC.luxTransport],["Transports publics du Luxembourg",SRC.luxFAQ]]]
};
FX("arthaud","prog",p=>Object.assign({},p,{t:"Pas de programme de gouvernement, par choix : Lutte ouvrière présente des revendications (brochure de mai 2026, dépliant du 3 nov. 2026)"}));
SETX("arthaud",{soutiens:"Lutte ouvrière. Le NPA-Révolutionnaires, une autre organisation de tradition trotskiste, présente sa propre candidate, Selma Labib : selon lui, Lutte ouvrière a refusé la campagne commune qu'il proposait.",soutiensU:[["Parlons politique",SRC.npaR],["NPA-Révolutionnaires",SRC.labibAnn]]});
["gapT","gapCols","gap","gapNote"].forEach(k=>delete SPECIAL.arthaud[k]);
SPECIAL.arthaud.src=SPECIAL.arthaud.src.filter(s=>!/Avenir en commun/.test(s[0]));
SPECIAL.arthaud.tried={lead:"Un programme comme celui de Lutte ouvrière n'a jamais été appliqué nulle part : ce serait une première. Prises une par une, certaines de ses mesures ont des précédents, souvent sous une forme plus modérée.",
 items:["trotsky","licenc","index","smicA","rtt","comptes","expro","profits","regul","afrique","transports"].map(k=>TRIED[k])};
SPECIAL.labib={t:"Une candidature révolutionnaire",
 lead:"Le NPA-Révolutionnaires présente Selma Labib comme une candidature « ouvrière et révolutionnaire ». Elle n'a pas publié de programme écrit : ses propositions viennent de son discours à la Fête de l'Humanité, en septembre 2026.",
 blocks:[["Des revendications","400 € de plus par mois pour tous les salaires et toutes les pensions ; aucun revenu sous 2 000 € net ; moins de temps de travail sans perte de salaire ; le contrôle des marges de grands groupes comme Total, Carrefour ou Leclerc."],
  ["La propriété collective","Elle veut « socialiser » les grandes entreprises, c'est-à-dire les faire passer en propriété collective, sans indemnité ni rachat pour leurs propriétaires."],
  ["Internationaliste","Régulariser toutes les personnes sans papiers, garantir la liberté de circulation et d'installation, s'opposer à Frontex, l'agence européenne qui surveille les frontières."]],
 posT:"Ses propositions, thème par thème",
 posNote:"Seulement ce qu'elle a dit dans son discours de septembre 2026 : les autres thèmes restent à vérifier.",
 src:[["Propositions recensées (votons-2027.fr)",SRC.labibProg],["Annonce de la candidature (NPA-Révolutionnaires)",SRC.labibAnn]],
 tried:{lead:"Un programme révolutionnaire de ce type n'a jamais été appliqué nulle part : ce serait une première. Prises une par une, certaines de ses mesures ont des précédents, souvent sous une forme plus modérée.",
  items:["trotsky","smicL","rtt","expro","regul"].map(k=>TRIED[k])}};

/* --- Fiches : Selma Labib là où elle porte la mesure --- */
{const F=id=>FICHES.find(f=>f.id===id);
 const add=(id,k)=>{const f=F(id);if(!f)return;if(!f.who.includes("labib"))f.who.splice(Math.max(0,f.who.indexOf("arthaud")+1),0,"labib");f.carry=Object.assign(f.carry||{},{labib:k})};
 add("smic",1);add("regularisation","regul");add("expropriation","sans");add("tempstravail","moins");
}

/* --- Fiche Smic : réécrite --- */
Object.assign(FICHES.find(f=>f.id==="smic"),{
 kid:["Le Smic est le salaire le plus bas autorisé pour un temps plein : 1 477,93 € net par mois depuis juin 2026.",
  "Quand il augmente, les salarié·es au Smic gagnent plus, et souvent aussi celles et ceux payé·es juste au-dessus.",
  "La grande crainte, c'est que les patrons embauchent moins. Les études menées dans plusieurs pays montrent qu'une hausse progressive ne fait presque pas perdre d'emplois : en Espagne, le salaire minimum a augmenté de 61 % en sept ans, et le chômage a continué de baisser.",
  "La crainte est en revanche justifiée pour une hausse très forte d'un coup : en Hongrie, après une hausse d'environ 60 % en 2001, les entreprises qui payaient tout le monde au minimum avaient environ 10 % d'emplois en moins quatre ans plus tard, et les prix avaient augmenté."],
 kidSrc:[["service-public.fr",SRC.smicSP||"https://www.service-public.gouv.fr/particuliers/actualites/A18916"],["Ministère du Travail espagnol, 2025",SRC.smiEs25],["Institut national de la statistique espagnol, via Euronews",SRC.paroEs],["American Economic Association, 2019",SRC.hongrie]],
 ctx:[["Comment le Smic augmente aujourd'hui","Le Smic augmente automatiquement chaque 1er janvier, pour suivre les prix et une partie de la hausse des salaires des ouvrier·es et des employé·es. Il augmente aussi en cours d'année quand les prix montent de plus de 2 %, comme en juin 2026. Le gouvernement peut ajouter un « coup de pouce », mais rien ne l'y oblige."],
  ["Ce que dit la recherche","Pendant longtemps, la théorie économique dominante prévoyait qu'un salaire minimum plus élevé détruirait des emplois peu qualifiés. Depuis les années 1990, de nombreuses études de terrain trouvent des effets faibles sur l'emploi tant que les hausses restent modérées. Une explication : les employeurs ont souvent assez de pouvoir pour payer moins que ce que vaut le travail, et une hausse corrige en partie cet écart. Le débat porte donc surtout sur le niveau à ne pas dépasser, et sur le rythme."],
  ["Et quand le chômage baisse en même temps ?","En Espagne et au Portugal, le chômage a baissé pendant que le salaire minimum augmentait. Cela ne prouve pas que la hausse a créé ces emplois : l'économie allait mieux pour d'autres raisons. Mais cela montre qu'une hausse bien dosée n'a pas empêché le chômage de baisser."]],
 ctxSrc:[["Revue des études commandée par le gouvernement britannique (Dube, 2019)","https://www.gov.uk/government/publications/impacts-of-minimum-wages-review-of-the-international-evidence"]],
 ecoT:"Le débat",
 eco:[["Ce qui joue pour","Avec un Smic plus élevé, les salarié·es les moins payé·es ont plus d'argent. Comme ces ménages dépensent presque tout ce qu'ils gagnent, cet argent part en courses, en loyers et en services : les commerces et les entreprises vendent davantage, ce qui peut les pousser à embaucher. La hausse réduit aussi le nombre de travailleur·ses pauvres, et elle pousse les entreprises à mieux s'organiser plutôt qu'à compter sur les bas salaires."],
  ["Ce qui joue contre","Pour une entreprise, chaque hausse du Smic augmente le coût d'un emploi. Les petites entreprises qui gagnent peu sur chaque vente, comme les restaurants, les commerces ou l'aide à domicile, peuvent avoir du mal à suivre. Elles risquent alors d'augmenter leurs prix, de réduire les heures de travail ou d'embaucher moins, surtout des jeunes peu qualifié·es. En France, l'État compense déjà une partie de ce coût en baissant les cotisations sur les bas salaires."],
  ["Ce qui fait la différence","Tout dépend de l'ampleur et du rythme. Une hausse de quelques pour cent par an est absorbée par les entreprises ; une hausse de 30 ou 50 % d'un coup n'a presque jamais été tentée, et personne ne peut en prédire les effets avec certitude. Comptent aussi les mesures qui l'accompagnent : une aide aux très petites entreprises, et une hausse des salaires juste au-dessus du Smic. Sans elle, une personne avec dix ans d'ancienneté finit par gagner presque autant qu'une débutante."]],
 ailleurs:[["Espagne, 2019-2025","Le salaire minimum passe de 736 € à 1 184 € par mois (versé 14 fois par an), soit 61 % de plus, dont 22 % d'un coup en 2019. Pendant ce temps, le chômage continue de baisser et passe sous 10 % fin 2025, une première depuis 2008.","Ministère du Travail espagnol ; INE via Euronews",SRC.smiEs25],
  ["Espagne, l'effet sur l'emploi","Pour les salarié·es directement concerné·es, environ 7 % de l'ensemble, l'OCDE mesure un salaire en hausse de 5,8 % et un emploi en baisse de 0,6 %, surtout chez les personnes en contrat court. Une autre étude trouve que leur risque de perdre leur emploi dans l'année a augmenté de 1,7 point : un effet réel, mais petit.","OCDE ; Gorjón et al., 2023",SRC.smicOCDE],
  ["Royaume-Uni, depuis 2016","Une revue des études internationales, commandée par le gouvernement conservateur, conclut à un effet très faible sur l'emploi et à une hausse nette des revenus des moins payé·es. Elle conseille de surveiller les effets si l'on va beaucoup plus loin.","Dube, 2019","https://www.gov.uk/government/publications/impacts-of-minimum-wages-review-of-the-international-evidence"],
  ["Portugal, 2015-2019","Le salaire minimum, gelé à 485 € jusqu'en 2014, passe à 600 € ; le chômage baisse de 12 % à 6,3 %.","The Nation","https://www.thenation.com/?p=326506"],
  ["Allemagne, 2015","Premier salaire minimum national (8,50 € de l'heure), qui touchait 15 % des salarié·es. Les salaires des moins payé·es ont nettement augmenté, sans baisse de l'emploi ; des salarié·es sont passé·es d'entreprises peu productives à des entreprises qui paient mieux.","Dustmann et al., 2022","https://cepr.org/voxeu/columns/reallocation-effects-minimum-wage"],
  ["Hongrie, 2001","Le salaire minimum augmente d'environ 60 % : il passe de 35 % à 55 % du salaire médian. Quatre ans plus tard, les entreprises qui payaient tout le monde au minimum avaient environ 10 % d'emplois en moins que des entreprises comparables. Les trois quarts de la hausse ont été payés par les consommateur·ices, à travers des prix plus élevés, et un quart par les propriétaires des entreprises.","Harasztosi et Lindner, 2019",SRC.hongrieAER]]
});

/* --- Fiche ISF : réécrite --- */
Object.assign(FICHES.find(f=>f.id==="fortune"),{
 kid:["La France a eu un impôt sur la fortune pendant près de quarante ans. Créé par la gauche au début des années 1980, supprimé par la droite en 1987, il a été rétabli fin 1988 sous le nom d'impôt de solidarité sur la fortune (ISF).",
  "En 2017, sa dernière année, il touchait 356 000 foyers qui possédaient plus de 1,3 million d'euros, et il rapportait environ 4,2 milliards d'euros.",
  "En 2018, Emmanuel Macron l'a remplacé par un impôt sur la seule fortune immobilière (IFI). Son argument : en payant moins d'impôt sur leurs actions et leurs placements, les plus riches investiraient davantage dans les entreprises françaises, ce qui créerait des emplois.",
  "Le résultat mesuré par France Stratégie, l'organisme d'évaluation placé auprès du Premier ministre : aucun effet visible sur l'investissement des entreprises, et 4,5 milliards d'euros de recettes en moins en 2022. La réforme a donc surtout réduit les impôts des foyers les plus fortunés.",
  "Et la crainte de voir les riches partir ? Entre 2006 et 2016, entre 550 et 900 foyers soumis à l'ISF quittaient la France chaque année, sur plus de 300 000 : moins de 0,3 %."],
 kidSrc:[["Assemblée nationale (historique de l'ISF)",SRC.isfHisto],["Toutsurmesfinances, d'après la DGFiP",SRC.isfRedev],["vie-publique.fr, d'après France Stratégie",SRC.isfCout],["Ministère des Comptes publics, 2019",SRC.isfDepartsAN]],
 ctx:[["Pourquoi taxer le patrimoine ?","Le patrimoine, c'est tout ce qu'on possède : logement, placements, entreprises. Il est beaucoup plus inégalement réparti que les revenus, et il se transmet d'une génération à l'autre. Selon le Conseil d'analyse économique, la part du patrimoine reçue en héritage est passée de 35 % au début des années 1970 à 60 % aujourd'hui. Un économiste de l'OFCE estime en 2026 que ce chiffre est surestimé et le situe plutôt autour de 50 %. Dans les deux cas, une grande partie des fortunes vient de l'héritage plutôt que du travail. Pour les partisan·es d'un impôt sur la fortune, le taxer limite ces inégalités héritées ; pour ses critiques, c'est taxer une deuxième fois de l'argent déjà imposé."],
  ["Qui paie combien aujourd'hui ?","L'Institut des politiques publiques a calculé, pour 2016, tous les impôts payés par les ménages, y compris par les sociétés qu'ils possèdent. Le taux monte jusqu'à 46 % pour les 0,1 % les plus riches, puis redescend à 26 % pour les 75 foyers les plus fortunés. Pour ces très grandes fortunes, l'impôt sur le revenu ne représente plus qu'environ 2 % de leurs revenus réels, car l'essentiel reste dans leurs holdings, des sociétés qui détiennent leurs actions. La Fondation iFRAP, un think tank libéral, conteste cette lecture : on ne paie pas d'impôt sur un revenu qu'on n'a pas touché, et ces sociétés paient déjà l'impôt sur leurs bénéfices. À l'autre bout, la TVA pèse plus lourd pour les plus modestes : environ 12 % de leur revenu, contre 5 % pour les 10 % les plus aisés, parce qu'ils dépensent tout ce qu'ils gagnent."],
  ["Partir pour ne pas payer ?","Une personne qui s'installe à l'étranger ne paie plus l'impôt français sur sa fortune. Les États-Unis, eux, taxent leurs citoyen·nes où qu'ils vivent. La France insoumise propose depuis 2017 un « impôt universel » inspiré de ce modèle. En 2019, une mission de l'Assemblée, menée par un député insoumis et un député MoDem, a jugé ce système difficile à appliquer tel quel, et a proposé une version ciblée sur les pays où l'on paie très peu d'impôts."],
  ["Le débat récent","En 2025, la « taxe Zucman », un impôt minimum de 2 % par an sur les patrimoines de plus de 100 millions d'euros (entre 1 800 et 4 000 foyers selon les estimations), a été votée par l'Assemblée en février. Le Sénat l'a rejetée en juin, et les deux assemblées l'ont de nouveau rejetée lors du budget 2026."]],
 ctxSrc:[["Conseil d'analyse économique, 2021",SRC.caeHeritage],["François Geerolf (OFCE), 2026",SRC.geerolf],["Institut des politiques publiques, 2023",SRC.ipp92],["Fondation iFRAP",SRC.ifrap2],["Insee",SRC.tvaInsee],["Mission de l'Assemblée sur l'impôt universel, 2019",SRC.impotUniv],["LCP, février 2025",SRC.zucmanAN],["vie-publique.fr",SRC.zucmanVP],["Public Sénat, juin 2025",SRC.zucmanSenat],["LCP, octobre 2025",SRC.zucmanPLF],["Public Sénat, budget 2026","https://www.publicsenat.fr/actualites/parlementaire/budget-2026-le-senat-rejette-a-nouveau-la-taxe-zucman"]],
 ecoT:"Le débat",
 eco:[["Ce qui joue pour taxer","Le patrimoine est beaucoup plus concentré que les revenus, et une grande partie vient de l'héritage. Le taxer rapporte de l'argent sans toucher la grande majorité des ménages, et limite les inégalités qui se transmettent d'une génération à l'autre."],
  ["Ce qui joue contre","Certains biens sont difficiles à évaluer, comme une entreprise qui n'est pas en Bourse ou une œuvre d'art. Une partie des fortunes peut s'organiser pour payer moins, ou partir. Et on peut posséder beaucoup sans toucher de gros revenus, comme une agricultrice propriétaire de ses terres : il faut alors parfois vendre pour payer."],
  ["Ce qui fait la différence","Le seuil, c'est-à-dire à partir de quelle fortune on paie ; ce qu'on exonère, comme l'outil de travail ; et les moyens contre l'évasion fiscale : l'échange d'informations entre pays, ou un impôt lié à la nationalité, comme aux États-Unis."]],
 ailleurs:[["France, investissement","Aucun effet détecté sur l'investissement ni sur les salaires dans les entreprises les plus concernées ; un effet plus net sur les créations d'entreprises, dû surtout à d'autres baisses d'impôt.","France Stratégie, 2023","https://www.strategie.gouv.fr/sites/strategie.gouv.fr/files/atoms/files/fs-2023-rapport-isf-quatrieme_rapport_complet_17octobre_avis.pdf"],
  ["France, coût","4,5 milliards d'euros de recettes en moins en 2022 : l'ISF aurait rapporté 6,3 milliards d'euros, l'IFI en a rapporté 1,8.","France Stratégie, 2023, via vie-publique.fr",SRC.isfCout],
  ["France, départs","Entre 2006 et 2016, entre 550 et 900 foyers soumis à l'ISF partaient chaque année à l'étranger, soit moins de 0,3 % d'entre eux. Après la réforme, en 2018 et en 2019, il en est revenu un peu plus qu'il n'en est parti.","Ministère des Comptes publics, 2019 ; Actu-Juridique",SRC.isfDepartsAN]]
});

/* --- Nouvelle fiche : fraude, aides non réclamées, aides aux entreprises --- */
FICHES.push({id:"aides",s:"fraude et aides",t:"Fraude aux aides, aides non réclamées, aides aux entreprises : les vrais chiffres",
 theme:"travail",themes:["travail","impots","groupes"],
 who:["melenchon","arthaud","labib","attal","philippe","lisnard"],
 tw:{travail:["melenchon","arthaud","labib","attal","philippe","lisnard"],impots:["arthaud"],groupes:["melenchon"]},
 kid:["La fraude aux prestations sociales existe : environ 5 milliards d'euros par an, pour l'ensemble des aides (allocations familiales, aides au logement, RSA, remboursements de santé, retraites).",
  "Elle pèse peu à côté de la fraude aux cotisations, surtout le travail au noir, qui représente plus de la moitié des 14 milliards d'euros de fraude sociale, et à côté de la fraude fiscale, estimée entre 80 et 120 milliards d'euros par an.",
  "À l'inverse, beaucoup de personnes ne demandent pas les aides auxquelles elles ont droit : un tiers des foyers qui pourraient toucher le RSA, la moitié pour la prime d'activité, et 25 à 42 % des personnes qui pourraient toucher le chômage.",
  "Les aides publiques aux entreprises représentent, selon la façon de compter, entre 108 et 211 milliards d'euros par an, y compris les baisses de cotisations sociales sur les salaires."],
 kidSrc:[["HCFiPS, janv. 2026, via vie-publique.fr",SRC.hcfips26],["Drees, 2022",SRC.nrRSA],["Drees, juillet 2026",SRC.nrPA],["Dares, 2022 (AFP, via Europe 1)",SRC.nrChom],["Sénat, 2025, via vie-publique.fr",SRC.aidesEnt]],
 ctx:[["Trois choses différentes","La fraude, c'est tromper volontairement l'administration pour toucher une aide ou payer moins. L'erreur, c'est un montant mal calculé, souvent sans le vouloir, par la personne ou par la caisse. Le non-recours, c'est ne pas toucher une aide à laquelle on a droit, parce qu'on ne l'a pas demandée."],
  ["Pourquoi tant de gens ne demandent pas leurs aides ?","La prime d'activité, le RSA ou le chômage ne sont pas versés automatiquement : il faut les demander. Fin 2021, selon la Drees, 3,4 millions de foyers qui pourraient toucher la prime d'activité ne la touchaient pas. Les raisons : ne pas savoir qu'on y a droit, des revenus qui changent d'un mois à l'autre, des démarches compliquées, ou un petit montant qui ne semble pas valoir la peine. Pour les ménages pauvres concernés, la toucher augmenterait leur niveau de vie de 130 € par mois en moyenne. Pour le RSA, les sommes non réclamées atteignent environ 750 millions d'euros par trimestre."],
  ["Les aides aux entreprises, c'est quoi ?","Ce sont des subventions, des baisses d'impôts et des baisses de cotisations sur les salaires. En 2025, une commission d'enquête du Sénat, créée à la demande du groupe communiste et présidée par un sénateur LR, les a estimées pour 2023 à 211 milliards d'euros en comptant large, et à 108 milliards en comptant au plus juste ; l'organisme public de prospective, le Haut-commissariat à la Stratégie et au Plan, retient 112 milliards. À l'unanimité, la commission a demandé plus de transparence, et des règles pour récupérer l'argent quand une entreprise aidée délocalise. Le patronat et une partie des économistes répondent que les baisses de cotisations sur les bas salaires servent à protéger les emplois peu qualifiés, et qu'on ne pourrait pas les supprimer sans risque pour l'emploi."],
  ["Chômage : des règles déjà durcies","Une rupture conventionnelle, c'est un départ négocié avec l'employeur : il faut toujours son accord. Depuis le 1er septembre 2026, le chômage qui suit est versé au maximum 15 mois au lieu de 18 pour les moins de 55 ans, et 20,5 mois au-delà. Ces départs représentent 26 % des dépenses d'allocations. En 2024, Gabriel Attal, alors Premier ministre, avait annoncé une réforme plus large : 15 mois au lieu de 18 pour la plupart des demandeur·ses d'emploi, et 8 mois de travail sur les 20 derniers pour y avoir droit. Elle n'est pas entrée en vigueur ; il l'a reprise dans une proposition de loi cosignée en septembre 2025."]],
 ctxSrc:[["Drees, juillet 2026",SRC.nrPA],["Banque des territoires, d'après la Drees",SRC.nrRSA],["Sénat, rapport de la commission d'enquête, 2025",SRC.aidesSenat],["vie-publique.fr",SRC.aidesEnt],["Banque des territoires",SRC.aidesDeloc],["vie-publique.fr, loi du 11 juin 2026",SRC.rcLoi],["Le Journal des entreprises",SRC.rcJde],["LCP, avril 2026",SRC.rcLcp],["Proposition de loi n° 1791, sept. 2025",SRC.attalPPL]],
 glo:[["Non-recours","Ne pas toucher une aide à laquelle on a droit, faute de l'avoir demandée."],["Prime d'activité","Complément de revenu versé par la CAF aux personnes qui travaillent avec un petit salaire. Il faut la demander."],["Cotisations sociales","Sommes prélevées sur les salaires pour financer la Sécurité sociale, le chômage et les retraites."],["Rupture conventionnelle","Fin d'un CDI décidée d'un commun accord entre l'employeur et le ou la salarié·e, qui ouvre droit au chômage."]],
 ecoT:"Le débat",
 eco:[["Durcir les contrôles et les règles","Pour la droite et une partie du centre, chaque euro fraudé est pris à celles et ceux qui en ont vraiment besoin, et la fraude abîme la confiance dans tout le système. Des règles plus strictes pour le chômage pousseraient aussi à reprendre plus vite un emploi, alors que des entreprises n'arrivent pas à recruter."],
  ["Aller d'abord chercher les droits non réclamés","Pour la gauche, les montants que les personnes ne réclament pas dépassent largement la fraude aux aides. La priorité serait de verser les aides automatiquement, de lutter contre la fraude fiscale et le travail au noir, et de soumettre les aides aux entreprises à des conditions, par exemple le maintien des emplois."],
  ["Ce qui fait la différence","Les deux combats ne s'opposent pas : on peut à la fois contrôler et aller chercher celles et ceux qui ne demandent rien. Le Haut Conseil du financement de la protection sociale rappelle d'ailleurs que, même en récupérant toute la fraude sociale estimée, on ne comblerait pas les besoins de financement de la Sécurité sociale."]],
 ecoSrc:[["Previssima, d'après le HCFiPS",SRC.previssima]],
 ailT:"Ce qu'on a déjà observé",
 ailleurs:[["France, ruptures conventionnelles","Créées en 2008, elles sont passées d'environ 40 000 à 515 000 par an en 2024. En 2026, les syndicats et le patronat ont négocié une baisse de la durée d'indemnisation qui les suit, et le Parlement l'a votée : entre 600 et 940 millions d'euros d'économies attendues chaque année selon les estimations.","LCP ; Sénat",SRC.rcLcp],
  ["France, prime d'activité","Le non-recours est passé d'environ deux tiers pour l'ancien « RSA activité » (2010) à environ la moitié pour la prime d'activité, qui l'a remplacé (2021).","Drees, juillet 2026",SRC.nrPA]],
 cmpT:"Qui propose quoi sur le chômage, le RSA et les aides",
 cmp:[["melenchon","Mieux protéger","Assurance chômage dès le premier jour de travail et réformes récentes annulées ; fin des 15 heures d'activité imposées au RSA ; emploi garanti, payé au moins au Smic, pour les chômeur·ses de longue durée volontaires ; aides aux grandes entreprises rendues publiques et soumises à conditions."],
  ["arthaud","Prendre sur les profits","Elle dénonce les 270 milliards d'euros d'aides publiques aux entreprises, et veut interdire les licenciements et répartir le travail entre toutes et tous."],
  ["labib","Aucun revenu sous 2 000 €","Elle revendique qu'aucun revenu ne soit inférieur à 2 000 € net par mois, et 400 € de plus pour tous les salaires et pensions."],
  ["attal","Moins longtemps au chômage","Durée maximale d'indemnisation ramenée de 18 à 15 mois pour les moins de 55 ans, et 8 mois de travail sur les 20 derniers pour y avoir droit (proposition de loi cosignée en septembre 2025)."],
  ["philippe","Encore moins longtemps","Durée maximale d'indemnisation ramenée de 18 à 12 mois pour une partie des demandeur·ses d'emploi."],
  ["lisnard","Aider l'employeur qui embauche","Charges patronales négatives, c'est-à-dire une aide versée à l'employeur, pour embaucher des allocataires du RSA depuis plus de deux ans."]],
 cmpNote:"Les autres candidatures n'ont pas encore de mesure vérifiée sur ce sujet. Le site les ajoutera dès qu'elles seront sourcées.",
 carry:{}
});
POS.travail.attal=["Durée maximale d'indemnisation du chômage ramenée de 18 à 15 mois pour les moins de 55 ans, et 8 mois de travail sur les 20 derniers pour y avoir droit (proposition de loi cosignée)","Proposition de loi n° 1791, 16 sept. 2025","r","Moins de droits pour les chômeur·ses"];
{const ch=EFFETS.find(e=>e.id==="chomage");
 ch.c.attal=["p","Durée maximale d'indemnisation ramenée de 18 à 15 mois pour les moins de 55 ans, et 8 mois de travail sur 20 pour y avoir droit",null,"Proposition de loi cosignée, 16 sept. 2025"];
 Object.assign(EBREF.chomage,{
  b:"Le chômage et le RSA sont des filets de sécurité. Beaucoup de personnes qui y ont droit ne les demandent pas : un tiers des foyers qui pourraient toucher le RSA, et 25 à 42 % des personnes qui pourraient toucher le chômage. La fraude aux aides existe, environ 5 milliards d'euros par an, mais elle pèse beaucoup moins que la fraude fiscale, estimée entre 80 et 120 milliards. Deux idées s'opposent : mieux protéger les personnes, ou les pousser à reprendre vite un emploi en durcissant les règles.",
  g:"Assurance chômage dès le premier jour de travail, réformes récentes annulées, fin des 15 heures d'activité imposées au RSA, emploi garanti (Mélenchon) ; aucun revenu sous 2 000 € net (Labib).",
  d:"Durée d'indemnisation ramenée de 18 à 15 mois (Attal) ou à 12 mois pour une partie des demandeur·ses d'emploi (Philippe) ; charges patronales négatives pour embaucher des allocataires du RSA (Lisnard).",
  x:'<b>Fraude, aides non réclamées, aides aux entreprises : les vrais chiffres.</b> <a class="savoir" href="#savoir-aides">En savoir plus</a>'});
}

/* --- Culture : le RN (déclarations et amendements, faute de programme) --- */
POS.culture.lepen=["Pas de programme culture publié pour 2027. Le groupe RN a proposé de retirer au Centre national du cinéma (CNC) toutes ses ressources, des taxes payées par le secteur, pour les verser au budget de l'État, au motif qu'il financerait des projets « idéologiquement orientés » ; la moitié aurait continué de financer des projets jugés « rentables » (amendements au budget 2026, nov. 2025 et janv. 2026). Le RN veut aussi privatiser l'audiovisuel public, une promesse redite par Jordan Bardella en mai 2026. Aucune déclaration trouvée sur le statut des intermittent·es.","Ozap, 18 nov. 2025 ; Assemblée nationale, amendement n° 506, 7 janv. 2026 ; L'Hémicycle","r","Moins d'argent pour les films, les séries et les salles, et fin d'une offre audiovisuelle publique"];
EFFETS.find(e=>e.id==="culture").c.lepen=["p","Ressources du CNC versées au budget de l'État (amendements RN au budget 2026) ; audiovisuel public privatisé",null,"Amendements RN, nov. 2025 et janv. 2026 ; Jordan Bardella, mai 2026"];
FRAUDE.fiscaleMax=120;SRC.evasion=SRC.hcfips26;

/* ===================== v12 — 28 nov. 2026 ===================== */
Object.assign(SRC,{
 ccOrdre:"https://www.conseil-constitutionnel.fr/sites/default/files/as/root/bank_mm/decisions/2022187pdr/2022187pdr.pdf",
 ordreHoImai:"https://dho.stanford.edu/wp-content/uploads/alphabet.pdf",
 ordreMIT:"https://electionlab.mit.edu/research/ballot-order-effects",
 smicDec26:"https://www.publicsenat.fr/actualites/politique/pouvoir-dachat-sebastien-lecornu-annonce-une-hausse-anticipee-du-smic-a-1-502-euros-des-le-1er-decembre",
 ocdeChom26:"https://www.oecd.org/fr/data/insights/statistical-releases/2026/11/unemployement-rates-updated-november-2026.html",
 hongrieIZA:"https://www.iza.org/publications/dp970",
 hongrieEF:"https://www.eurofound.europa.eu/en/publications/all/2002-annual-review-hungary",
 hongrieEF2:"https://www.eurofound.europa.eu/en/publications/all/new-government-increases-public-sector-pay-and-low-wage-earners-income",
 cardKrueger:"https://nber.org/papers/w4509",
 cardKruegerCrit:"https://nber.org/papers/w5224",
 smicDube:"https://www.gov.uk/government/publications/impacts-of-minimum-wages-review-of-the-international-evidence",
 smicDiff07:"https://www.insee.fr/fr/statistiques/1373191",
 smicDiff11:"https://www.insee.fr/fr/statistiques/fichier/1373824/empsal11f.pdf",
 smicBdf:"https://www.banque-france.fr/fr/publications-et-statistiques/publications/les-salaires-minima-rendent-ils-les-salaires-plus-rigides-resultats-partir-de-salaires-individuels",
 smicMedian:"https://etudes-economiques.credit-agricole.com/Publication/fevrier-2024/beyond-the-political-rhetoric-the-truth-about-minimum-wage-earners-in-france",
 smicExperts25:"https://www.vie-publique.fr/files/rapport/pdf/301429_0.pdf",
 smicInsee:"https://www.insee.fr/en/statistiques/2417640",
 rsa15:"https://www.service-public.gouv.fr/particuliers/actualites/A17997?lang=fr",
 rsaEval:"https://www.ipp.eu/wp-content/uploads/2026/06/Synthese_dares_ipp_brsa.pdf",
 iab12:"https://iab.de/publication/?id=2177650",
 iab22:"https://iab.de/publication/?id=9940553",
 ifrap27:"https://www.ifrap.org/comparateurs/presidentielle-2027",
 ifrap27b:"https://www.ifrap.org/comparateurs/presidentielles-2027",
 ifrap22:"https://www.ifrap.org/budget-et-fiscalite/impots-les-hausses-et-les-baisses-proposees-par-les-candidats",
 glucksSmic:"https://www.publicsenat.fr/actualites/economie/presidentielle-que-proposent-les-candidats-pour-augmenter-les-salaires",
 lrTravail:"https://republicains.fr/wp-content/uploads/2026/01/51705_LesRepublicains_Brochures_A5-40P_DEF.pdf",
 foyers17:"https://www.legifiscal.fr/actualites-fiscales/2168-recettes-fiscales-2018-detail-impots.html",
 isfDecl:"https://www.moneyvox.fr/actu/75306/impots-et-taxes-6-chiffres-a-retenir-sur-les-reformes-fiscales-de-macron",
 ipp81:"https://www.ipp.eu/wp-content/uploads/2022/03/Note_IPP_81_mar2022.pdf",
 isfCC24:"https://www.economie.gouv.fr/node/3226704",
 iffBrut:"https://www.brut.media/fr/articles/lassemblee-approuve-une-revision-de-limpot-sur-la-fortune-immobiliere",
 iffLcp:"https://lcp.fr/actualites/budget-2026-l-assemblee-nationale-vote-pour-l-instauration-d-un-impot-sur-la-fortune",
 aidesCIR:"https://www.senat.fr/rap/l25-139-326/l25-139-326-syn.pdf",
 aidesCond:"https://www.senat.fr/rap/r24-808-1/r24-808-126.html",
 aidesCICE:"https://www.senat.fr/rap/r24-808-1/r24-808-123.html",
 aidesPCF:"https://www.senat.fr/travaux-parlementaires/structures-temporaires/commissions-denquete/commission-denquete-sur-lutilisation-des-aides-publiques-aux-grandes-entreprises-et-a-leurs-sous-traitants.html",
 secuDef25:"https://www.vie-publique.fr/en-bref/303417-comptes-de-la-securite-sociale-2025-deficit-de-216-millliards-deuros",
 loiFraude26:"https://www.vie-publique.fr/loi/300456-lutte-contre-les-fraudes-sociales-et-fiscales-loi-du-25-juin-2026",
 lrVitale:"https://medecine-generale.lequotidiendumedecin.fr/actus-medicales/politique-de-sante/les-republicains-veulent-lutter-contre-la-fraude-sociale-et-remplacer-la-carte-vitale",
 lepenVitale:"https://www.institutmontaigne.org/presidentielle-2022/marine-le-pen/creer-des-cartes-vitales-biometriques-pour-eviter-la-fraude-sociale",
 lepenCA:"https://www.cours-appel.justice.fr/sites/default/files/2026-07/20260707%20-%20CA%20Paris%20-%20CP.pdf",
 rnAppel:"https://fr.euronews.com/2026/07/07/marine-le-pen-condamnee-a-45-mois-dineligibilite-dont-30-mois-assortis-de-sursis",
 kazibProg:"https://votons-2027.fr/candidats/kazib/programme",
 kazibV:"https://votons-2027.fr/candidats/kazib",
 kazibWiki:"https://en.wikipedia.org/wiki/Anasse_Kazib",
 kazibEM:"https://www.economiematin.fr/?p=223084",
 rpWiki:"https://en.wikipedia.org/wiki/R%C3%A9volution_Permanente",
 brancoProg:"https://votons-2027.fr/candidats/branco/programme",
 brancoEco:"https://votons-2027.fr/candidats/branco/programme/economie",
 brancoInst:"https://votons-2027.fr/candidats/branco/programme/institutions",
 brancoSec:"https://votons-2027.fr/candidats/branco/programme/securite",
 brancoSud:"https://www.sudradio.fr/sud-radio/lavocat-juan-branco-candidat-a-la-presidentielle",
 eggerAnn:"https://solutiondemocratique.substack.com/p/premieres-retombees-medias-pour-notre",
 eggerArb:"https://solutiondemocratique.substack.com/p/president-arbitre-ce-quil-nous-faut",
 eggerProg:"https://www.data.gouv.fr/reuses/programmes-presidentielle-2027-le-programme-de-chaque-candidat-resume-et-analyse-theme-par-theme",
 eggerBio:"https://alexispoulin.substack.com/p/interview-clara-egger-la-candidate-4fd/comments",
 mikoV:"https://votons-2027.fr/candidats/mikolajczak",
 equinoxeRep:"https://reporterre.net/Equinoxe-quand-des-ingenieurs-pronucleaires-se-lancent-en-politique",
 lassalleE1:"https://www.europe1.fr/node/970134",
 lassallePS:"https://www.publicsenat.fr/actualites/politique/assemblee-jean-lassalle-rejoint-le-groupe-libertes-et-territoires-180275",
 markoPA:"https://presseagence.fr/?p=943022",
 lalanneLL:"https://www.lalibre.be/international/europe/2026/08/19/francis-lalanne-officiellement-candidat-a-la-presidentielle-2027-IYHINYS4IJG43AHUFIS2XZVX54/",
 lalannePolitis:"https://www.politis.fr/articles/2026/08/sur-le-gril-presidentielle-2027-vous-aussi-portez-vous-officiellement-candidat/",
 lalanneTDN:"https://www.letribunaldunet.fr/politique/francis-lalanne-candidat-presidentielle-2027.html",
 lalanneDieu:"https://lanouvelletribune.info/2026/08/france-francis-lalanne-veut-faire-de-dieudonne-son-premier-ministre-sil-est-elu-en-2027/",
 asselV:"https://votons-2027.fr/candidats/asselineau",
 asselSlate:"https://www.slate.fr/politique/election-presidentielle-2027-liste-candidats-declares-interesses-primaire-gauche-droite-extreme-lfi-rn-lr-ps-macron",
 ndaV:"https://votons-2027.fr/candidats/dupont-aignan",
 ndaSud:"https://www.sudradio.fr/politique/presidentielle-2027-le-point-sur-toutes-les-candidatures",
 philV:"https://votons-2027.fr/candidats/philippot",
 philSud:"https://www.sudradio.fr/politique/je-suis-candidat-florian-philippot-se-lance-pour-la-presidentielle-de-2027",
 philInfo:"https://info.fr/philippot-candidat-presidentielle-2027-parrainages-villiers/",
 blocsMI2:"https://www.maire-info.com/elections/nuancage-doffice-des-listes-aux-elections-municipales-le-retour-des-polemiques-art26-30456",
 aecP2C2:"https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2",
 aecP5C3:"https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3",
 aecP1C3:"https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3"
});
BLOCS.dv="Divers";
BLOCS.nl="Parti absent de la liste publiée";

/* espaces insécables dans les nouveaux textes */
const NB12=s=>{if(typeof s!=='string'||/^https?:/.test(s))return s;let t=s;for(let k=0;k<2;k++)t=t.replace(/(\d) (\d{3})(?!\d)/g,'$1 $2');
 return t.replace(/(\d) (€|%|Md€|M€|milliards|millions|heures|mois|ans|points?|foyers|salarié)/g,'$1 $2').replace(/n° /g,'n° ')};
const NBW=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=NBW(o[i]);return o}if(o&&typeof o==='object'){for(const k of Object.keys(o))o[k]=NBW(o[k]);return o}return NB12(o)};

/* ---------- Les 10 autres candidatures déclarées : pages légères ---------- */
const NEWC=[];
function addLight(o){
 NBW(o);
 CANDS.push({id:o.id,nom:o.nom,sig:o.sig,parti:o.parti,statut:o.statut,ne:o.ne||null,form:null,metier:o.metier||null,monte:o.monte||null,parcours:o.parcours||null,partiH:o.partiH,equipe:[],prog:o.prog,grp:null,pe:null,cond:[],src:o.src});
 EXTRA[o.id]={bloc:o.bloc,f:o.f?1:0,col:o.col,ch:["nt","Chiffrage non trouvé."],pc:null,pcx:o.parti+" : pas encore vérifié",
  condx:""+(o.f?"cette candidate":"ce candidat")+" et son parti.",blocNote:o.blocNote};
 PROFILS[o.id]={p:o.p,prov:o.prov?1:0,why:o.why,u:o.u};
 Object.keys(POS).forEach(t=>{if(!POS[t][o.id])POS[t][o.id]=["Pas encore vérifié","","x",""]});
 Object.entries(o.pos||{}).forEach(([t,v])=>{POS[t][o.id]=v});
 const i=OTHERS.findIndex(r=>r[0]===o.nom);if(i>=0)OTHERS.splice(i,1);
 NEWC.push(o.id);
}
const VOT12="votons-2027.fr, d'après ";
addLight({id:"kazib",nom:"Anasse Kazib",sig:"RP",parti:"Révolution permanente",f:0,col:"#c0392b",bloc:"eg",
 statut:"Candidat déclaré",ne:"2 janvier 1987, à Sarcelles (Val-d'Oise)",
 metier:"Cheminot, délégué syndical SUD-Rail",
 parcours:"Porte-parole de Révolution permanente depuis 2021, chroniqueur aux « Grandes Gueules » (RMC) de 2018 à 2020. Il avait tenté d'être candidat en 2022, sans obtenir les 500 parrainages, et s'est présenté aux législatives de 2024 en Seine-Saint-Denis. Aucun mandat.",
 partiH:["Révolution permanente est une organisation trotskiste, d'abord un site d'information lié au Nouveau Parti anticapitaliste (NPA), dont elle s'est séparée fin 2022."],
 prog:{s:"partiel",t:"Une liste de mesures publiée sur son site de campagne, anasse2027.fr (recensée par votons-2027.fr)",u:SRC.kazibProg},
 p:"eg",why:"Programme révolutionnaire, de tradition trotskiste : exproprier les groupes bancaires et les grandes entreprises de l'automobile et de la métallurgie, interdire les licenciements, en finir avec la Ve République. Économie : Smic à 2 000 € net, retraite à 60 ans. Droits : régulariser toutes les personnes sans papiers.",u:SRC.kazibProg,
 pos:{
  salaires:["Smic à 2 000 € net ; 500 € de plus pour tous les salaires ; salaires indexés sur l'inflation",VOT12+"anasse2027.fr","v","Hausse directe des bas et moyens salaires"],
  retraites:["Retraite à 60 ans, et à 55 ans pour les métiers pénibles, sans condition de durée de cotisation",VOT12+"anasse2027.fr","v","Départ plus tôt pour tous"],
  sante:["Une Sécurité sociale universelle, payée par les patrons ; industrie pharmaceutique nationalisée ; avortement et PMA gratuits",VOT12+"anasse2027.fr","v","Accès aux soins élargi"],
  groupes:["Exproprier les groupes bancaires et les grandes entreprises de l'automobile et de la métallurgie ; interdire les licenciements",VOT12+"anasse2027.fr","v","Transfère les profits vers les salarié·es et la collectivité"],
  logement:["Exproprier les logements vides ; plafonner et geler les loyers",VOT12+"anasse2027.fr","v","Baisse du coût du logement pour les locataires"],
  immigration:["Régulariser toutes les personnes sans papiers ; liberté de circulation et d'installation",VOT12+"anasse2027.fr","v","Des droits pour des personnes qui vivent et travaillent déjà en France"],
  institutions:["Fin de la Ve République, du Sénat et de la fonction présidentielle ; une assemblée unique ; juges élus",VOT12+"anasse2027.fr","o","Plus de pouvoir aux électeur·ices ; l'effet sur l'indépendance des juges dépend des règles retenues"],
  monde:["« Pas un euro pour la guerre » ; retrait des troupes françaises stationnées à l'étranger",VOT12+"anasse2027.fr","n",""]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Mesures recensées (votons-2027.fr, d'après anasse2027.fr)",SRC.kazibProg],["Fiche candidat (votons-2027.fr)",SRC.kazibV],["Anasse Kazib (Wikipédia)",SRC.kazibWiki],["Révolution permanente (Wikipédia)",SRC.rpWiki],["Candidature (Économie matin)",SRC.kazibEM]]});

addLight({id:"branco",nom:"Juan Branco",sig:"Ruches",parti:"Les Ruches / Aurores",f:0,col:"#c58b00",bloc:"nl",
 statut:"Candidat déclaré (19 décembre 2025, sur Sud Radio)",ne:"1989",
 metier:"Avocat et essayiste",
 parcours:"Connu pour son engagement auprès des Gilets jaunes. Il se présente comme un « candidat citoyen ». Aucun mandat.",
 prog:{s:"complet",t:"« Le projet », publié sur ruches.org : 281 mesures (recensées par votons-2027.fr)",u:SRC.brancoProg},
 p:"gr",prov:1,why:"Classement provisoire, en attendant une lecture complète de ses 281 mesures. Égalité : rétablir l'ISF, taxer très fortement les héritages au-delà de 100 millions d'euros, nationaliser l'électricité, l'eau et les autoroutes. Démocratie : référendum d'initiative citoyenne (RIC) en toutes matières et mandats révocables. Il veut aussi sortir de l'Union européenne, de l'euro et de l'OTAN.",u:SRC.brancoProg,
 pos:{
  impots:["Rétablir l'ISF ; supprimer les droits de succession pour 90 % des foyers, mais des taux « confiscatoires » au-delà de 100 millions d'euros",VOT12+"ruches.org","v","Plus progressif : les plus riches paient plus"],
  groupes:["Nationaliser l'électricité, l'eau et les autoroutes ; une industrie pharmaceutique publique",VOT12+"ruches.org","v","Des services essentiels repris par la collectivité"],
  institutions:["RIC en toutes matières ; mandats révocables ; fin du 49.3 et du poste de Premier ministre ; une « Cour des peuples » à la place du Conseil constitutionnel, de la Cour de cassation et du Conseil d'État",VOT12+"ruches.org","o","Plus de pouvoir direct aux citoyen·nes ; l'effet sur la protection des droits dépend de la future cour"],
  sante:["Une Sécurité sociale unique à la place des complémentaires ; plan d'urgence contre les déserts médicaux ; fin de la tarification à l'acte",VOT12+"ruches.org","v","Accès aux soins élargi"],
  immigration:["Régularisations selon des critères d'intégration ; regroupement familial sous conditions ; demandes d'asile déposées dans les consulats",VOT12+"ruches.org","o","Des régularisations possibles, mais des conditions plus strictes"],
  europe:["Sortir de l'Union européenne, de l'euro et/ou de l'espace Schengen, et de l'OTAN",VOT12+"ruches.org","n",""]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Le programme recensé (votons-2027.fr, d'après ruches.org)",SRC.brancoProg],["Économie (votons-2027.fr)",SRC.brancoEco],["Institutions (votons-2027.fr)",SRC.brancoInst],["Sécurité et justice (votons-2027.fr)",SRC.brancoSec],["Annonce de candidature (Sud Radio, 19 déc. 2025)",SRC.brancoSud]]});

addLight({id:"egger",nom:"Clara Egger",sig:"SD",parti:"Solution démocratique",f:1,col:"#5c6bc0",bloc:"nl",
 statut:"Candidate déclarée",
 metier:"Enseignante-chercheuse en science politique aux Pays-Bas, spécialiste de l'humanitaire et des relations internationales",
 parcours:"Sa campagne est centrée sur le référendum d'initiative citoyenne (RIC), à inscrire dans la Constitution. Aucun mandat.",
 prog:{s:"complet",t:"« Programme de Solution démocratique à l'élection présidentielle 2027 » : 82 mesures, centrées sur le RIC et les institutions",u:SRC.eggerProg},
 p:"nc",why:"Pas encore classée : son programme porte surtout sur les institutions (RIC, rôle du président) et reste à lire en entier avec notre grille, qui juge aussi l'égalité.",u:SRC.eggerProg,
 pos:{institutions:["Inscrire dans la Constitution le référendum d'initiative citoyenne, y compris pour modifier la Constitution ; un président « arbitre » plutôt que chef du gouvernement","Solution démocratique, 2026","o","Plus de pouvoir direct aux citoyen·nes ; sans garde-fou précis, un référendum pourrait aussi revenir sur des droits"]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Annonce de la candidature (Solution démocratique)",SRC.eggerAnn],["« Président arbitre » (Solution démocratique)",SRC.eggerArb],["Programmes 2027 recensés (data.gouv.fr)",SRC.eggerProg],["Portrait (entretien, Alexis Poulin)",SRC.eggerBio]]});

addLight({id:"mikolajczak",nom:"Antoine Mikolajczak",sig:"EQX",parti:"Équinoxe",f:0,col:"#00897b",bloc:"nl",
 statut:"Candidat déclaré",metier:"Ingénieur",
 parcours:"Candidat désigné par Équinoxe, un parti écologiste fondé par des ingénieurs et favorable au nucléaire. Aucun mandat connu.",
 prog:{s:"partiel",t:"Premières propositions : 103 mesures recensées par votons-2027.fr, sur six thèmes",u:SRC.mikoV},
 p:"nc",why:"Pas encore classé : ses 103 premières mesures restent à lire avec notre grille.",u:SRC.mikoV,
 src:[["Liste des candidats (LCP)",SRC.liste],["Fiche candidat (votons-2027.fr)",SRC.mikoV],["Équinoxe (Reporterre)",SRC.equinoxeRep]]});

addLight({id:"lassalle",nom:"Jean Lassalle",sig:"RES",parti:"Résistons !",f:0,col:"#8d6e63",bloc:"nl",
 statut:"Candidat déclaré : il a lancé une cagnotte pour financer sa troisième candidature",
 metier:"Ancien député",
 parcours:"Député des Pyrénées-Atlantiques jusqu'en 2022, ancien proche de François Bayrou au MoDem. Il a fondé Résistons ! en 2016. Candidat à la présidentielle en 2017 (1,2 %) et en 2022 (3,1 %).",
 prog:{s:"aucun",t:"Pas encore de programme 2027 publié",u:SRC.lassalleE1},
 p:"nc",why:"Pas de programme 2027 : rien ne permet de le placer sur la grille pour l'instant.",u:SRC.lassalleE1,
 src:[["Liste des candidats (LCP)",SRC.liste],["Sa cagnotte pour 2027 (Europe 1)",SRC.lassalleE1],["Résistons !, fondé en 2016 (Public Sénat)",SRC.lassallePS]]});

addLight({id:"markovic",nom:"Mira Markovic",sig:"PA",parti:"Parti animaliste",f:1,col:"#43a047",bloc:"dv",
 statut:"Candidate déclarée",
 metier:null,
 parcours:"Coprésidente fondatrice du Parti animaliste, chargée de sa campagne des municipales 2026, où le parti a eu six élues dès le premier tour.",
 prog:{s:"",t:"Programme présidentiel pas encore trouvé",u:SRC.markoPA},
 p:"nc",why:"Programme présidentiel pas encore trouvé : rien ne permet de la placer sur la grille pour l'instant.",u:SRC.markoPA,
 blocNote:"Le ministère range les listes du Parti animaliste dans les « divers ».",
 src:[["Liste des candidats (LCP)",SRC.liste],["Municipales 2026 (Presse Agence)",SRC.markoPA],["Nuances du ministère (Maire info)",SRC.blocsMI2]]});

addLight({id:"lalanne",nom:"Francis Lalanne",sig:"FL",parti:"France Libre",f:0,col:"#7b5ea7",bloc:"nl",
 statut:"Candidat déclaré (19 août 2026)",metier:"Chanteur",
 parcours:"Soutenu par le mouvement France Libre, avec lequel il s'était présenté aux européennes de 2024 aux côtés de Dieudonné. Il a annoncé vouloir faire de Dieudonné son Premier ministre s'il est élu. Militant de la sortie de l'Union européenne.",
 prog:{s:"aucun",t:"Pas de programme publié",u:SRC.lalanneLL},
 p:"nc",why:"Pas de programme : rien ne permet de le placer sur la grille pour l'instant.",u:SRC.lalanneLL,
 pos:{europe:["Sortir de l'Union européenne (« Frexit »)","Politis, août 2026","n",""]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Annonce de candidature (La Libre, 19 août 2026)",SRC.lalanneLL],["Européennes 2024 avec Dieudonné (Le Tribunal du Net)",SRC.lalanneTDN],["Dieudonné Premier ministre (La Nouvelle Tribune)",SRC.lalanneDieu],["Politis, août 2026",SRC.lalannePolitis]]});

addLight({id:"asselineau",nom:"François Asselineau",sig:"UPR",parti:"Union populaire républicaine",f:0,col:"#2f5fa7",bloc:"nl",
 statut:"Candidat déclaré",ne:"14 septembre 1957, à Paris",
 metier:"Haut fonctionnaire",
 parcours:"Fondateur et président de l'Union populaire républicaine (UPR). Candidat à la présidentielle en 2017 ; en 2022, il n'a pas obtenu les 500 parrainages.",
 prog:{s:"aucun",t:"Pas de programme 2027 trouvé ; l'UPR défend depuis sa création la sortie de l'Union européenne, de l'euro et de l'OTAN",u:SRC.asselV},
 p:"nc",why:"Pas encore classé : à part la sortie de l'Union européenne, ses propositions restent à lire avec notre grille.",u:SRC.asselV,
 pos:{europe:["Sortir de l'Union européenne, de l'euro et de l'OTAN (« Frexit »)","votons-2027.fr","n",""]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Fiche candidat (votons-2027.fr)",SRC.asselV],["Liste des candidatures (Slate)",SRC.asselSlate]]});

addLight({id:"dupontaignan",nom:"Nicolas Dupont-Aignan",sig:"DLF",parti:"Debout la France",f:0,col:"#1f3b73",bloc:"nl",
 statut:"Candidat déclaré",ne:"7 mars 1961, à Paris",
 metier:"Homme politique",
 parcours:"Président de Debout la France. Député de l'Essonne de 1997 à 2024. Candidat à la présidentielle en 2017 et en 2022. Il présente ses premières mesures dans son livre « 2027 : la liberté ou la mort ».",
 prog:{s:"partiel",t:"Premières propositions, recensées par le comparateur de l'Ifrap et par votons-2027.fr",u:SRC.ifrap27},
 p:"nc",why:"Pas encore classé : son programme reste à lire avec notre grille (égalité, État de droit).",u:SRC.ndaV,
 pos:{
  salaires:["Smic à 1 600 € net, financé par une baisse des cotisations salariales","Comparateur Ifrap, 2026","o","Plus de net pour les bas salaires, mais moins de cotisations pour la protection sociale"],
  travail:["Exonérer de cotisations pendant deux ans le CDI d'un chômeur de longue durée, et le premier CDI d'un jeune de moins de 26 ans","Comparateur Ifrap, 2026","o","Aide à l'embauche, payée par moins de recettes sociales"],
  institutions:["Instaurer le référendum d'initiative citoyenne constituant (RIC)","votons-2027.fr","o","Plus de pouvoir direct aux citoyen·nes ; sans garde-fou précis, un référendum pourrait aussi revenir sur des droits"],
  climat:["Supprimer les aides de l'État à l'installation d'éoliennes et de panneaux solaires","Comparateur Ifrap, 2026","r","Freine l'électricité renouvelable"]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Comparateur de programmes (Ifrap)",SRC.ifrap27],["Fiche candidat (votons-2027.fr)",SRC.ndaV],["Le point sur les candidatures (Sud Radio)",SRC.ndaSud]]});

addLight({id:"philippot",nom:"Florian Philippot",sig:"LP",parti:"Les Patriotes",f:0,col:"#283593",bloc:"ed",
 statut:"Candidat déclaré (9 mai 2026, sur France 2) : il se retirera si Philippe de Villiers se présente",ne:"24 octobre 1981, à Croix (Nord)",
 metier:"Homme politique",
 parcours:"Ancien vice-président du Front national, il a quitté le parti en 2017 pour fonder Les Patriotes. En 2022, il n'avait obtenu qu'un seul parrainage.",
 prog:{s:"partiel",t:"Mesures phares publiées sur les-patriotes.fr (recensées par votons-2027.fr)",u:SRC.philV},
 p:"nc",why:"Pas encore classé : ses mesures, centrées sur la sortie de l'Union européenne, restent à lire avec notre grille (égalité, État de droit).",u:SRC.philV,
 blocNote:"Le ministère range Les Patriotes à l'extrême droite.",
 pos:{europe:["Sortir de l'Union européenne (« Frexit ») et de l'euro","les-patriotes.fr, via votons-2027.fr","n",""]},
 src:[["Liste des candidats (LCP)",SRC.liste],["Fiche candidat (votons-2027.fr)",SRC.philV],["Annonce de candidature (Sud Radio)",SRC.philSud],["Un parrainage en 2022 (info.fr)",SRC.philInfo],["Nuances du ministère (Maire info)",SRC.blocsMI2]]});

/* ordre : chaque nouvelle candidature dans son groupe */
PROF_ORDER.splice(PROF_ORDER.indexOf("labib")+1,0,"kazib");
PROF_ORDER.splice(PROF_ORDER.indexOf("roussel")+1,0,"branco");
{const at=PROF_ORDER.indexOf("polony")+1;PROF_ORDER.splice(at,0,"asselineau","dupontaignan","egger","lalanne","lassalle","markovic","mikolajczak","philippot");}
{const E=id=>EFFETS.find(e=>e.id===id);E("smic").c.kazib=["g","Smic à 2 000 € net par mois",522,"Mesures de campagne (anasse2027.fr)"];}

/* ---------- Positions mises à jour ---------- */
POS.salaires.glucksmann=["Smic à 1 700 € net par mois","Public Sénat, sept. 2026 ; comparateur Ifrap","v","Hausse directe des bas salaires"];
POS.salaires.roussel=["Smic à 2 200 € brut, soit environ 1 740 € net (notre calcul), et salaires indexés ; carburant bloqué à 1,60 € le litre ; 32 heures sans perte de salaire (2022)","BFMTV, 7 nov. 2026, via le comparateur Ifrap ; tract 2026 ; « La France des jours heureux », 2022","v","Hausse directe des bas salaires"];
POS.impots.lepen=["Remplacer l'impôt sur la fortune immobilière par un « impôt sur la fortune financière », qui taxerait les placements et exonérerait la résidence principale ; TVA ramenée à 5,5 % sur l'énergie","Programme 2022 (Ifrap) ; amendement et vote du RN, 31 oct. 2025","o","Fait payer davantage les patrimoines financiers, mais exonère la résidence principale ; la baisse de TVA profite à tous les ménages"];
POS.impots.roussel=["Pas de programme 2027 ; en 2022 : rétablir l'ISF et en tripler le montant, et 7 Md€ attendus de la lutte contre la fraude sociale et fiscale","Ifrap, avril 2022","v","Plus progressif : les plus riches paient plus (propositions de 2022)"];
POS.impots.zemmour=["Pas de programme 2027 ; en 2022 : exonérer la résidence principale de l'impôt sur la fortune immobilière, et baisser de 3,3 Md€ les impôts sur les successions","Ifrap, avril 2022","r","Allège surtout l'impôt des plus gros patrimoines (propositions de 2022)"];
NBW(POS.salaires.roussel);NBW(POS.impots.lepen);NBW(POS.impots.roussel);NBW(POS.impots.zemmour);NBW(POS.salaires.glucksmann);

/* Condamnations : retirées du site (renvoi vers casier-politique.fr). */

/* ---------- Fiches : contenus réécrits ---------- */
const F12=id=>FICHES.find(f=>f.id===id);

/* --- Smic --- */
Object.assign(F12("smic"),NBW({
 kid:[
  "Le Smic est le salaire le plus bas autorisé pour un temps plein : 1 477,93 € net par mois, et 1 502 € à partir du 1er décembre 2026.",
  "Les études récentes en Europe montrent qu'une hausse progressive augmente nettement les bas salaires, avec peu d'effet sur l'emploi. En Espagne, le salaire minimum a augmenté de 61 % en sept ans, l'emploi a continué de progresser et le chômage est passé sous 10 % pour la première fois depuis 2008, même s'il reste l'un des plus élevés d'Europe.",
  "Une hausse très forte d'un coup est plus risquée. En Hongrie, en 2001, le salaire minimum a augmenté de 57 % en une seule fois : les entreprises qui ne pouvaient pas augmenter leurs prix, souvent parce qu'elles vendaient à l'étranger, ont perdu des emplois, et les prix ont augmenté.",
  "Ce n'est pas une question de camp politique : la hausse hongroise a été décidée par un gouvernement de droite, la hausse espagnole par un gouvernement de gauche. Ce qui compte, c'est l'ampleur et le rythme, surtout en France, où le Smic est déjà l'un des plus élevés par rapport aux autres salaires."],
 kidSrc:[["service-public.fr",SRC.smic26],["Public Sénat, nov. 2026",SRC.smicDec26],["Ministère du Travail espagnol, 2025",SRC.smiEs25],["OCDE, nov. 2026",SRC.ocdeChom26],["Kertesi et Köllő (IZA), 2003",SRC.hongrieIZA],["Harasztosi et Lindner, 2019",SRC.hongrieAER],["Eurofound, 2002",SRC.hongrieEF],["Crédit Agricole, d'après Fipeco",SRC.smicMedian]],
 ctx:[
  ["Ce que l'on sait aujourd'hui","Une hausse progressive du salaire minimum augmente nettement les bas salaires et touche peu l'emploi. Une hausse très forte et très rapide peut faire perdre des emplois dans les entreprises qui ne peuvent pas augmenter leurs prix, et une partie du coût est alors payée par les consommateur·ices, à travers des prix plus élevés. Les études ne disent pas où se trouve exactement la limite."],
  ["Comment on le sait","Pendant longtemps, on s'appuyait surtout sur une théorie : si le travail coûte plus cher, les entreprises embauchent moins. Les premières études, fondées sur des statistiques nationales, trouvaient de petits effets négatifs, surtout chez les jeunes, mais elles séparaient mal l'effet du salaire minimum de celui de la conjoncture. En 1994, deux économistes américains, David Card et Alan Krueger, ont comparé des fast-foods du New Jersey, où le salaire minimum venait d'augmenter de 19 %, et de la Pennsylvanie voisine, où il n'avait pas bougé : l'emploi n'avait pas baissé. Leur étude a été contestée, puis suivie de centaines d'autres. Les plus récentes en Europe, en Allemagne (2015), au Royaume-Uni (depuis 2016) et en Espagne (2019), trouvent des effets faibles sur l'emploi."],
  ["Pourquoi l'emploi résiste mieux que prévu","Beaucoup d'employeurs ont assez de poids pour payer un peu moins que ce que rapporte le travail, surtout là où peu d'entreprises embauchent. Une hausse corrige en partie cet écart. Les salarié·es mieux payé·es changent aussi moins souvent d'emploi, ce qui fait économiser des recrutements. En Allemagne, des salarié·es sont passé·es d'entreprises peu productives à des entreprises qui paient mieux."],
  ["Hongrie : ce qui a fait la différence","En janvier 2001, le gouvernement de droite de Viktor Orbán a fait passer le salaire minimum de 25 500 à 40 000 forints d'un coup, puis à 50 000 un an plus tard : il a presque doublé en deux ans, et il est passé de 35 % à 55 % du salaire médian. Les pertes d'emplois ont surtout touché les entreprises qui ne pouvaient pas répercuter la hausse sur leurs prix, souvent parce qu'elles vendaient à l'étranger. Les autres ont augmenté leurs prix : les consommateur·ices ont payé les trois quarts de la hausse, les propriétaires des entreprises un quart."],
  ["Les mesures qui accompagnent la hausse","En France, l'État baisse déjà fortement les cotisations patronales sur les bas salaires, ce qui amortit le coût pour les entreprises. Des candidat·es prévoient aussi des aides pour les petites entreprises : La France insoumise propose par exemple une caisse pour aider les TPE et PME en difficulté de trésorerie. Ces mesures jouent sans doute un rôle, mais aucune étude ne mesure précisément leur effet."],
  ["Est-ce que ça augmente aussi les autres salaires ?","Oui, en partie. Quand le Smic augmente de 1 %, les salaires juste au-dessus augmentent presque autant, ceux autour de 1,5 Smic d'environ 0,5 %, et l'effet devient presque nul au-delà de 2 Smic. Cela passe surtout par les grilles de salaires des branches, renégociées après chaque hausse. Sur l'ensemble des salaires, l'effet moyen reste faible."],
  ["Et faire travailler les allocataires du RSA ?","Depuis janvier 2025, les allocataires du RSA doivent faire au moins 15 heures d'activités par semaine : démarches, formation, stages en entreprise. Ce n'est pas un emploi : le Smic ne change pas, et toute heure de travail salarié reste payée au moins au Smic. Une évaluation publiée en 2026 constate que la règle est appliquée de façon très variable selon les départements. Le cas le plus proche à l'étranger, ce sont les « jobs à un euro » créés en Allemagne en 2005 : des activités d'intérêt général payées un ou deux euros de l'heure en plus de l'allocation. Selon l'institut public allemand de recherche sur l'emploi (IAB), ils aident peu à retrouver un vrai emploi, et parfois moins que de ne pas y participer, car on cherche moins pendant ce temps. Bruno Retailleau propose d'aller plus loin (voir plus bas)."]],
 ctxSrc:[["Card et Krueger, 1994 (NBER)",SRC.cardKrueger],["Une critique de leur étude (NBER)",SRC.cardKruegerCrit],["Revue des études commandée par le gouvernement britannique (Dube, 2019)",SRC.smicDube],["Dustmann et al., 2022",SRC.smicDE],["Kertesi et Köllő (IZA), 2003",SRC.hongrieIZA],["Eurofound, 2002",SRC.hongrieEF],["Harasztosi et Lindner, 2019",SRC.hongrieAER],["Groupe d'experts Smic, 2025",SRC.smicExperts25],["Insee, 2007",SRC.smicDiff07],["Insee, 2011",SRC.smicDiff11],["Banque de France, 2019",SRC.smicBdf],["service-public.fr (RSA)",SRC.rsa15],["Dares et IPP, 2026",SRC.rsaEval],["IAB, 2012",SRC.iab12],["IAB, 2022",SRC.iab22]],
 eco:[
  ["Ce qui joue pour","Avec un Smic plus élevé, les salarié·es les moins payé·es ont plus d'argent. Comme ces ménages dépensent presque tout ce qu'ils gagnent, cet argent part en courses, en loyers et en services : les commerces et les entreprises vendent davantage, ce qui peut les pousser à embaucher. La hausse réduit aussi le nombre de travailleur·ses pauvres, et pousse les entreprises à mieux s'organiser plutôt qu'à compter sur les bas salaires."],
  ["Ce qui joue contre","Pour une entreprise, chaque hausse du Smic augmente le coût d'un emploi. Les petites entreprises qui gagnent peu sur chaque vente, comme les restaurants, les commerces ou l'aide à domicile, peuvent avoir du mal à suivre. Elles risquent alors d'augmenter leurs prix, de réduire les heures de travail ou d'embaucher moins, surtout des jeunes peu qualifié·es."],
  ["Ce qui fait la différence","D'abord, les mesures qui accompagnent la hausse : les baisses de cotisations patronales sur les bas salaires amortissent déjà une partie du coût, et une aide ciblée peut soutenir les très petites entreprises qui gagnent peu sur chaque vente. Ensuite, l'ampleur et le rythme : une hausse de quelques pour cent par an est absorbée ; une hausse de 30 % ou plus d'un coup n'a presque jamais été tentée. Enfin, une hausse du Smic augmente aussi, en partie, les salaires juste au-dessus, jusqu'à environ 1,5 Smic, quand les branches renégocient leurs grilles."]],
 ecoSrc:[["Groupe d'experts Smic, 2025",SRC.smicExperts25],["Insee, 2007",SRC.smicDiff07]],
 ailleurs:[
  ["Espagne, 2019-2025","Le salaire minimum passe de 736 € à 1 184 € par mois (versé 14 fois par an), soit 61 % de plus, dont 22 % d'un coup en 2019. Dans le même temps, l'emploi progresse et le chômage passe sous 10 % fin 2025, une première depuis 2008. Il reste l'un des plus élevés d'Europe : 10,3 % en septembre 2026, derrière la Finlande (11 %).","Ministère du Travail espagnol ; OCDE",SRC.smiEs25],
  ["Espagne, l'effet sur l'emploi","Pour les salarié·es directement concerné·es, environ 7 % de l'ensemble, l'OCDE mesure un salaire en hausse de 5,8 % et un emploi en baisse de 0,6 %, surtout chez les personnes en contrat court. Une autre étude trouve qu'un an après la hausse de 2019, leur risque de passer au chômage était plus élevé de 1,7 point, et de 2,2 points dans les services : un effet réel, mais limité.","OCDE ; Gorjón et al., 2023",SRC.smicOCDE],
  ["Royaume-Uni, depuis 2016","Une revue des études internationales, commandée par le gouvernement conservateur, conclut à un effet très faible sur l'emploi et à une hausse nette des revenus des moins payé·es. Elle conseille de surveiller les effets si l'on va beaucoup plus loin.","Dube, 2019",SRC.smicDube],
  ["Portugal, 2015-2019","Le salaire minimum, gelé à 485 € jusqu'en 2014, passe à 600 € ; le chômage baisse de 12 % à 6,3 %.","The Nation","https://www.thenation.com/?p=326506"],
  ["Allemagne, 2015","Premier salaire minimum national (8,50 € de l'heure), qui touchait 15 % des salarié·es. Les salaires des moins payé·es ont nettement augmenté, et l'emploi s'est maintenu ; des salarié·es sont passé·es d'entreprises peu productives à des entreprises qui paient mieux.","Dustmann et al., 2022",SRC.smicDE],
  ["Hongrie, 2001","Le gouvernement de droite de Viktor Orbán augmente le salaire minimum de 57 % d'un coup, puis encore de 25 % un an plus tard : il passe de 35 % à 55 % du salaire médian. Quatre ans plus tard, les entreprises qui payaient tout le monde au minimum avaient environ 10 % d'emplois en moins que des entreprises comparables, surtout celles qui vendaient à l'étranger. Les trois quarts de la hausse ont été payés par les consommateur·ices, à travers des prix plus élevés.","Harasztosi et Lindner, 2019 ; Kertesi et Köllő, 2003",SRC.hongrieAER]],
 cmpT:"Qui propose quoi sur le Smic",
 none:"Pas de mesure sur le Smic",
 cmp:[
  ["arthaud","Au moins 2 200 € net","Salaires, allocations et pensions indexés sur la hausse réelle des prix constatée au supermarché et à la pompe."],
  ["labib","Aucun revenu sous 2 000 € net","Et 400 € de plus par mois pour tous les salaires et toutes les pensions."],
  ["kazib","Smic à 2 000 € net","Et 500 € de plus pour tous les salaires, indexés sur l'inflation."],
  ["melenchon","Smic à 1 700 € net dès l'élection","Salaires indexés sur l'inflation. Pour les petites entreprises : une caisse pour aider les TPE et PME en difficulté de trésorerie, et une banque publique pour les financer."],
  ["roussel","Smic à 2 200 € brut","Soit environ 1 740 € net (notre calcul), avec des salaires indexés."],
  ["tondelier","Salaire minimum à 2 000 € brut dès 2027","Soit environ 1 580 € net (notre calcul)."],
  ["glucksmann","Smic à 1 700 € net",""],
  ["villepin","Pas de hausse chiffrée du Smic","Une revalorisation chaque année, inscrite dans une charte des droits sociaux dans la Constitution, et environ 100 € net de plus au Smic en transférant des cotisations vers la CSG."],
  ["riner","Pas de mesure sur le Smic","Il veut « augmenter le salaire net » en allégeant les charges, sans chiffre."],
  ["attal","Pas de mesure sur le Smic","Il veut 250 € net de plus par mois au salaire médian, en supprimant des cotisations sur le travail."],
  ["philippe","Pas de mesure sur le Smic",""],
  ["lisnard","Pas de mesure sur le Smic","Il veut une allocation unique, plafonnée à un pourcentage du Smic."],
  ["retailleau","Pas de mesure sur le Smic","Il veut remplacer le RSA par un « revenu d'incitation à l'activité » : 300 € par mois sans activité, 250 € de plus avec 15 heures de formation ou de recherche d'emploi. L'ensemble des aides qui ne dépendent pas des cotisations serait plafonné à 70 % du Smic net par adulte."],
  ["lepen","Pas de hausse du Smic prévue","Elle propose de baisser la TVA sur l'énergie et les carburants."],
  ["zemmour","Pas de mesure sur le Smic",""],
  ["polony","Pas de mesure sur le Smic",""],
  ["dupontaignan","Smic à 1 600 € net","Financé par une baisse des cotisations salariales."],
  ["asselineau","Smic brut +24 % en cinq ans (2022)","Compensé pour les PME par une baisse de 50 % des cotisations patronales."],
  ["branco","Smic à 1 500 € net","Mais la prime d'activité serait supprimée, et la « déconcentration du SMIC » n'est pas précisée."],
  ["philippot","Pas de mesure sur le Smic",""],
  ["lalanne","Pas de mesure sur le Smic",""],
  ["egger","Pas de mesure sur le Smic","Les choix économiques seraient soumis aux électeurs."]],
 who:["arthaud","labib","kazib","melenchon","roussel","tondelier","glucksmann","villepin","attal","retailleau","lisnard","lepen","dupontaignan"],
 carry:{arthaud:1,melenchon:1,tondelier:1,glucksmann:1,labib:1,kazib:1,roussel:1},
 cmpSrc:[["Comparateur de programmes (Ifrap)",SRC.ifrap27],["Public Sénat, sept. 2026",SRC.glucksSmic],["Les Républicains, « Le travail gagnant »",SRC.lrTravail]]
}));
delete F12("smic").cmpNote;

/* --- Impôt sur la fortune --- */
Object.assign(F12("fortune"),NBW({
 kid:[
  "La France a eu un impôt sur la fortune de 1982 à 2017, sauf en 1987 et 1988. En 2017, sa dernière année, il touchait moins de 1 % des foyers : environ 358 000 sur 37,9 millions, ceux qui possédaient plus de 1,3 million d'euros. Il rapportait environ 4,2 milliards d'euros.",
  "En 2018, Emmanuel Macron l'a remplacé par un impôt sur la seule fortune immobilière (IFI). Son argument : moins taxés sur leurs actions, les plus riches investiraient davantage dans les entreprises françaises. L'effet promis n'a pas été observé : l'évaluation officielle de France Stratégie ne trouve aucun effet visible sur l'investissement des entreprises. La réforme a fait perdre 4,5 milliards d'euros de recettes en 2022.",
  "Sur neuf ans, de 2018 à 2026, cela représente entre 28 et 40 milliards d'euros de recettes en moins (notre calcul, à partir des estimations de France Stratégie : 3,1 milliards la première année, 4,5 milliards en 2022).",
  "Pendant ce temps, les impôts des autres foyers n'ont pas augmenté en moyenne, mais les gains ont été très inégaux : de 2017 à 2022, les mesures fiscales et sociales ont augmenté le niveau de vie de 0,8 % pour les 5 % les plus modestes, contre 3,3 % pour les 1 % les plus aisés, et près d'un quart des ménages y ont perdu.",
  "Les plus riches partent-ils ? Très peu : entre 2006 et 2016, chaque année, plus de 99,7 % des foyers soumis à l'ISF sont restés en France."],
 kidSrc:[["Assemblée nationale (historique de l'ISF)",SRC.isfHisto],["DGFiP, via Legifiscal (nombre de foyers)",SRC.foyers17],["DGFiP, via Moneyvox (déclarations d'ISF)",SRC.isfDecl],["Toutsurmesfinances, d'après la DGFiP et France Stratégie",SRC.isfRedev],["vie-publique.fr, d'après France Stratégie",SRC.isfCout],["Institut des politiques publiques, 2022",SRC.ipp81],["Ministère des Comptes publics, 2019",SRC.isfDepartsAN]],
 eco:[
  ["Ce qui joue pour taxer","Le patrimoine est beaucoup plus concentré que les revenus, et une grande partie vient de l'héritage. Le taxer rapporte de l'argent sans toucher la grande majorité des ménages, et limite les inégalités qui se transmettent d'une génération à l'autre."],
  ["Ce qui joue contre","Certains biens sont difficiles à évaluer, comme une entreprise qui n'est pas en Bourse ou une œuvre d'art. Une partie des grandes fortunes peut s'organiser pour payer moins, ou partir à l'étranger."]],
 ailleurs:[
  ["La fin de l'ISF et l'investissement","Après la fin de l'ISF, aucun effet n'a été détecté sur l'investissement ni sur les salaires dans les entreprises dont les propriétaires le payaient. Les créations d'entreprises ont davantage augmenté, mais surtout à cause d'autres baisses d'impôt.","France Stratégie, 2023",SRC.isf],
  ["Ce que la fin de l'ISF a coûté","La fin de l'ISF a fait perdre 4,5 milliards d'euros de recettes en 2022 : l'ISF aurait rapporté 6,3 milliards, l'IFI qui l'a remplacé en a rapporté 1,8. C'est de l'argent en moins dans le budget de l'État : il aurait pu financer des services publics, comme les hôpitaux, ou réduire le déficit.","France Stratégie, 2023, via vie-publique.fr",SRC.isfCout],
  ["La fin de l'ISF et les départs","Avec l'ISF, les grandes fortunes restaient déjà : entre 2006 et 2016, chaque année, plus de 99,7 % des foyers qui le payaient sont restés en France (550 à 900 départs par an, sur plus de 300 000). Après sa fin, en 2018 et 2019, il en est revenu un peu plus qu'il n'en est parti. La Cour des comptes note que les départs ont baissé depuis 2018, sans pouvoir l'attribuer à la seule réforme.","Ministère des Comptes publics, 2019 ; Cour des comptes, 2024",SRC.isfDepartsAN]],
 cmpT:"Qui propose quoi sur l'impôt sur la fortune",
 none:"Aucune mesure relevée sur l'impôt sur la fortune",
 cmp:[
  ["arthaud","Pas d'impôt sur la fortune prévu","Elle veut confisquer les bénéfices des « profiteurs de guerre » (pétrole, armement) et exproprier les grands actionnaires."],
  ["labib","Pas d'impôt sur la fortune prévu","Elle veut faire passer les grandes entreprises en propriété collective, sans indemnité."],
  ["melenchon","Rétablir l'ISF","Et un impôt minimum de 2 % par an sur les patrimoines de plus de 100 millions d'euros."],
  ["roussel","Pas de programme 2027","En 2022, il proposait de rétablir l'ISF et d'en tripler le montant."],
  ["branco","Rétablir l'ISF","Et taxer très fortement les héritages au-delà de 100 millions d'euros, tout en supprimant les droits de succession pour 90 % des foyers."],
  ["glucksmann","Faire contribuer les plus riches, sans chiffre","Il veut rééquilibrer la taxation entre le travail, le capital et l'héritage."],
  ["villepin","Un impôt fortement progressif sur le patrimoine","Pour les 1 % les plus aisés, dès 2,2 millions d'euros."],
  ["attal","Pas d'impôt sur la fortune prévu","Il ne veut aucune hausse d'impôt, et propose de baisser de 2 milliards d'euros les impôts des classes moyennes."],
  ["philippe","Pas d'impôt sur la fortune prévu","Il veut baisser de 50 milliards d'euros les impôts de production des entreprises."],
  ["lisnard","Pas d'impôt sur la fortune prévu","Il veut supprimer des impôts de production des entreprises (C3S, CVAE)."],
  ["retailleau","Pas d'impôt sur la fortune prévu","Il veut alléger d'environ 15 milliards d'euros la fiscalité de production des entreprises."],
  ["lepen","Un « impôt sur la fortune financière »","Il remplacerait l'impôt sur la fortune immobilière, taxerait les placements financiers et exonérerait la résidence principale (programme de 2022 : 3,4 milliards d'euros de recettes attendues, selon le relevé de l'Ifrap). En octobre 2025, le RN a voté l'« impôt sur la fortune improductive », une idée proche, adoptée par l'Assemblée en première lecture."],
  ["zemmour","Pas d'impôt sur la fortune prévu","En 2022, il voulait au contraire exonérer la résidence principale de l'impôt sur la fortune immobilière."]],
 who:["melenchon","branco","glucksmann","villepin","lepen","roussel"],
 carry:{melenchon:1,villepin:1,branco:1},
 cmpSrc:[["Ifrap, avril 2022",SRC.ifrap22],["Brut, oct. 2025",SRC.iffBrut],["LCP, nov. 2025",SRC.iffLcp]]
}));
delete F12("fortune").cmpNote;

/* --- Expropriation --- */
Object.assign(F12("expropriation"),NBW({
 cmpT:"Qui propose quoi sur l'expropriation",
 none:"Aucune expropriation prévue",
 cmp:[
  ["arthaud","Exproprier sans indemnité les grands actionnaires","À commencer par le pétrole et l'armement."],
  ["labib","Exproprier sans indemnité ni rachat","Faire passer les grandes entreprises en propriété collective."],
  ["kazib","Exproprier les banques et de grands groupes","Les groupes bancaires, les grandes entreprises de l'automobile et de la métallurgie, et les logements vides."],
  ["melenchon","Pas d'expropriation d'entreprises prévue, mais…","Engie, la SNCF et les autoroutes renationalisées ; réquisition des logements vides ; héritage limité à 5 logements, le reste étant réquisitionné pour le logement social ou l'accès à la propriété."],
  ["branco","Exproprier pour nationaliser","Des acteurs privés de la distribution d'électricité, et des participations forcées dans des laboratoires pharmaceutiques."]],
 who:["arthaud","labib","kazib","melenchon","branco"],
 cmpSrc:[["L'Avenir en commun, chapitre logement et héritage",SRC.aecP5C3],["L'Avenir en commun, chapitre énergie et transports",SRC.aecP1C3],["votons-2027.fr (Anasse Kazib)",SRC.kazibProg],["votons-2027.fr (Juan Branco)",SRC.brancoEco]]
}));

/* --- Aides aux entreprises, fraude fiscale, fraude sociale --- */
{const f=F12("aides");
 Object.assign(f,NBW({
 s:"aides et fraudes",
 t:"Aides aux entreprises, fraude fiscale, fraude sociale : les vrais chiffres",
 theme:"impots",themes:["impots"],noPill:1,prob:1,
 kid:[
  "Le plus gros montant, ce sont les aides publiques aux entreprises : entre 108 et 211 milliards d'euros par an selon la façon de compter, en subventions, baisses d'impôts et baisses de cotisations. En 2025, le Sénat a demandé à l'unanimité qu'elles soient soumises à des conditions, comme un remboursement en cas de délocalisation : la loi en prévoit peu aujourd'hui. Certaines vont surtout aux grandes entreprises, comme le crédit d'impôt recherche (7,8 milliards d'euros en 2024).",
  "La plus grosse fraude, c'est la fraude fiscale : entre 80 et 120 milliards d'euros par an selon les estimations. C'est 6 à 9 fois plus que toute la fraude sociale (14 milliards), et 16 à 24 fois plus que la fraude aux aides sociales (environ 5 milliards).",
  "Dans la fraude sociale, plus de la moitié (52 %) vient d'entreprises et d'indépendant·es qui ne paient pas leurs cotisations, surtout par le travail au noir. La fraude de personnes qui touchent des aides en représente un peu plus d'un tiers (36 %), et celle de professionnel·les de santé 12 %.",
  "À l'inverse, beaucoup de personnes ne demandent pas les aides auxquelles elles ont droit : rien que pour le RSA et la prime d'activité, environ 8 milliards d'euros par an ne sont pas versés (notre calcul). C'est plus que la fraude aux aides sociales, mais cela ne l'annule pas : ce ne sont pas les mêmes personnes."],
 kidSrc:[["Sénat, 2025, via vie-publique.fr",SRC.aidesEnt],["Sénat, recommandations sur les conditions",SRC.aidesCond],["Sénat, rapport sur le budget 2026 (crédit d'impôt recherche)",SRC.aidesCIR],["vie-publique.fr (fraude fiscale et sociale)",SRC.hcfips26],["Previssima, d'après le HCFiPS",SRC.previssima],["Drees, juillet 2026 (prime d'activité)",SRC.nrPA],["Banque des territoires, d'après la Drees (RSA)",SRC.nrRSA]],
 ctx:[
  ["Les aides aux entreprises, c'est quoi ?","Ce sont des subventions, des baisses d'impôts et des baisses de cotisations sur les salaires. En 2025, une commission d'enquête du Sénat, créée à la demande du groupe communiste et présidée par un sénateur LR, les a estimées pour 2023 à 211 milliards d'euros en comptant large, et à 108 milliards en comptant au plus juste ; l'organisme public de prospective, le Haut-commissariat à la Stratégie et au Plan, retient 112 milliards. À l'unanimité, elle a demandé plus de transparence, des conditions dès l'attribution de l'aide, et le remboursement quand une entreprise aidée délocalise dans les deux ans. La plus grosse niche fiscale, le crédit d'impôt recherche, bénéficie pour une large part aux grandes entreprises, avec un effet limité sur leur effort de recherche selon le Sénat."],
  ["La fraude fiscale","C'est cacher des revenus ou des bénéfices pour payer moins d'impôts. Par exemple : de la TVA encaissée et jamais reversée à l'État, des bénéfices déclarés dans un paradis fiscal, des comptes cachés à l'étranger. Il n'existe pas de chiffre officiel : les estimations vont de 80 à 120 milliards d'euros par an. En 2025, les contrôles fiscaux ont réclamé 17,1 milliards d'euros."],
  ["La fraude sociale","Elle a deux faces. Plus de la moitié vient d'entreprises et d'indépendant·es qui ne déclarent pas leurs salarié·es ou leur activité, et ne paient donc pas les cotisations : c'est le travail au noir. Le reste vient de personnes qui touchent des aides sans y avoir droit (36 %) et de professionnel·les de santé qui facturent des soins qui n'ont pas eu lieu (12 %). En 2024, plus de 2 milliards d'euros de fraude sociale ont été repérés, et environ 680 millions récupérés."],
  ["Fraude, erreur, non-recours : trois choses différentes","La fraude, c'est tromper volontairement l'administration pour toucher une aide ou payer moins. L'erreur, c'est un montant mal calculé, souvent sans le vouloir, par la personne ou par la caisse. Le non-recours, c'est ne pas toucher une aide à laquelle on a droit, parce qu'on ne l'a pas demandée."],
  ["Pourquoi tant de gens ne demandent pas leurs aides ?","La prime d'activité ou le RSA ne sont pas versés automatiquement : il faut les demander. Fin 2021, selon la Drees, la moitié des foyers qui pouvaient toucher la prime d'activité ne la touchaient pas, soit 1,3 milliard d'euros non versés en un trimestre. Pour le RSA, les sommes non réclamées atteignent environ 750 millions d'euros par trimestre. Les raisons : ne pas savoir qu'on y a droit, des revenus qui changent d'un mois à l'autre, des démarches compliquées, ou un petit montant qui ne semble pas valoir la peine."],
  ["Une nouvelle loi en 2026","La loi du 25 juin 2026 contre les fraudes sociales et fiscales alourdit notamment les pénalités en cas de récidive de fraude aux aides."]],
 ctxSrc:[["Sénat, rapport de la commission d'enquête, 2025",SRC.aidesSenat],["vie-publique.fr",SRC.aidesEnt],["Sénat, rapport sur le budget 2026",SRC.aidesCIR],["Ministère de l'Économie (contrôle fiscal)",SRC.controleFiscal],["Previssima, d'après le HCFiPS",SRC.previssima],["Drees, juillet 2026",SRC.nrPA],["Banque des territoires, d'après la Drees",SRC.nrRSA],["vie-publique.fr, loi du 25 juin 2026",SRC.loiFraude26]],
 glo:[["Aides aux entreprises","Subventions, baisses d'impôts et baisses de cotisations accordées par l'État aux entreprises."],["Crédit d'impôt recherche","Réduction d'impôt pour les entreprises qui font de la recherche : la plus grosse niche fiscale de l'État."],["Fraude fiscale","Cacher des revenus ou des bénéfices pour payer moins d'impôts."],["Travail au noir","Faire travailler quelqu'un sans le déclarer, donc sans payer de cotisations. On parle aussi de travail dissimulé."],["Cotisations sociales","Sommes prélevées sur les salaires pour financer la Sécurité sociale, le chômage et les retraites."],["Non-recours","Ne pas toucher une aide à laquelle on a droit, faute de l'avoir demandée."],["Prime d'activité","Complément de revenu versé par la CAF aux personnes qui travaillent avec un petit salaire. Il faut la demander."]],
 eco:[
  ["Durcir les contrôles des aides sociales","La droite et l'extrême droite parlent surtout de la fraude sociale, en particulier de la fraude aux aides : pour elles, chaque euro fraudé est pris à celles et ceux qui en ont vraiment besoin, et la fraude abîme la confiance dans tout le système. Les mesures précises que nous avons relevées dans leurs programmes visent les aides : carte Vitale biométrique, contrôles, conditions pour le RSA. La fraude fiscale y apparaît surtout dans un objectif chiffré global de « lutte contre la fraude sociale et fiscale »."],
  ["Aller d'abord chercher la fraude fiscale et les aides non réclamées","La gauche rappelle que la fraude fiscale coûte beaucoup plus cher, et que les aides non réclamées dépassent la fraude aux aides. Ses priorités : plus de contrôles fiscaux, verser les aides automatiquement, et soumettre les aides aux entreprises à des conditions, par exemple le maintien des emplois."],
  ["Ce que disent les chiffres","Selon le Haut Conseil du financement de la protection sociale, même en récupérant toute la fraude sociale estimée (14 milliards), on ne comblerait pas le déficit de la Sécurité sociale, de 21,6 milliards d'euros en 2025. La fraude fiscale estimée représente, elle, 3,7 à 5,6 fois ce déficit (notre calcul), même si ces impôts vont surtout au budget de l'État. On ne récupère jamais toute la fraude : en 2025, les contrôles fiscaux ont réclamé 17,1 milliards d'euros. Les deux combats ne s'opposent pas : on peut contrôler les aides, aller chercher celles et ceux qui ne demandent rien, et poursuivre la fraude fiscale."]],
 ecoSrc:[["Previssima, d'après le HCFiPS",SRC.previssima],["vie-publique.fr, comptes de la Sécurité sociale 2025",SRC.secuDef25],["Ministère de l'Économie (contrôle fiscal)",SRC.controleFiscal],["Ifrap, avril 2022",SRC.ifrap22],["Comparateur de programmes (Ifrap)",SRC.ifrap27]],
 ailT:"Ce qu'on a déjà observé",
 ailleurs:[
  ["France, plus de contrôles des aides sociales","Plus de 2 milliards d'euros de fraude sociale repérés en 2024, contre 1,3 milliard en 2022, grâce à plus de moyens et de contrôles, et non à une hausse de la fraude, selon le HCFiPS. Environ 680 millions d'euros ont été récupérés en 2024.","Previssima, d'après le HCFiPS",SRC.previssima],
  ["France, une aide aux entreprises évaluée : le CICE","Le crédit d'impôt pour la compétitivité et l'emploi, créé fin 2012, était calculé sur les salaires jusqu'à 2,5 Smic. Le Sénat lui reproche « un coût prohibitif pour un nombre de créations d'emplois limité ».","Sénat, 2025",SRC.aidesCICE],
  ["France, prime d'activité","Le non-recours est passé d'environ deux tiers pour l'ancien « RSA activité » (2010) à environ la moitié pour la prime d'activité, qui l'a remplacé (2021).","Drees, juillet 2026",SRC.nrPA]],
 cmpT:"Qui propose quoi sur la fraude et les aides aux entreprises",
 none:"Aucune mesure relevée sur ce sujet",
 cmp:[
  ["arthaud","Aides aux entreprises","Elle dénonce les 270 milliards d'euros d'aides publiques et d'exonérations versées chaque année aux entreprises. Pas de mesure relevée sur la fraude."],
  ["melenchon","Fraude fiscale et aides sous conditions","Contrôle fiscal « renforcé massivement », fin des conventions qui permettent à une entreprise d'éviter un procès pour fraude en payant une amende (CJIP). Aides aux grandes entreprises rendues publiques et soumises à conditions."],
  ["roussel","Fraude sociale et fiscale","En 2022, il comptait récupérer 7 milliards d'euros sur la fraude sociale et fiscale. Le groupe communiste du Sénat est à l'origine de la commission d'enquête sur les aides aux entreprises."],
  ["tondelier","Aides aux entreprises","Conditionner ou supprimer les subventions publiques inutiles ou nuisibles au climat. Pas de mesure relevée sur la fraude."],
  ["glucksmann","Aides aux entreprises","Ne plus financer les crèches privées à but lucratif. Pas de mesure relevée sur la fraude."],
  ["attal","Fraude sociale et fiscale","30 milliards d'euros d'économies attendues de la lutte contre la fraude sociale et fiscale."],
  ["philippe","Fraude sociale ; moins d'aides aux entreprises","« Renforcer les contrôles contre la fraude, pour préserver notre Sécurité sociale », avec trois jours de carence pour les arrêts maladie. Et 50 milliards d'euros d'aides aux entreprises en moins, pour financer la baisse de leurs impôts de production."],
  ["lisnard","Aides aux entreprises","Une aide versée à l'employeur (« charges négatives ») pour embaucher des allocataires du RSA depuis plus de deux ans. Pas de mesure relevée sur la fraude."],
  ["retailleau","Fraude sociale","Son parti, Les Républicains, propose une carte Vitale biométrique et un accès au RSA mieux contrôlé."],
  ["lepen","Fraude sociale","Une carte Vitale biométrique (programme de 2022) et des contrôles renforcés de la Sécurité sociale. En 2022, elle comptait récupérer 15 milliards d'euros sur « la fraude sociale et fiscale »."],
  ["zemmour","Fraude sociale et fiscale","En 2022, il comptait récupérer 15 milliards d'euros sur « la fraude sociale et fiscale »."],
  ["polony","Corruption","Lutter contre les conflits d'intérêts et la corruption. Pas de mesure relevée sur la fraude."],
  ["dupontaignan","Aides aux entreprises","Exonérer de cotisations les embauches en CDI de chômeur·ses de longue durée et de jeunes ; supprimer les aides de l'État aux éoliennes et aux panneaux solaires."]],
 who:["arthaud","melenchon","roussel","tondelier","glucksmann","attal","philippe","lisnard","retailleau","lepen","zemmour","polony","dupontaignan"],
 cmpSrc:[["L'Avenir en commun, chapitre économie",SRC.aecP2C2],["Comparateur de programmes (Ifrap)",SRC.ifrap27],["Comparateur Ifrap (Gabriel Attal)",SRC.ifrap27b],["Ifrap, avril 2022",SRC.ifrap22],["Sénat (commission d'enquête)",SRC.aidesPCF],["Les Républicains et la carte Vitale (Le Quotidien du médecin)",SRC.lrVitale],["Institut Montaigne, 2022 (carte Vitale biométrique)",SRC.lepenVitale],["Cour d'appel de Paris, 7 juill. 2026",SRC.lepenCA],["Euronews, 7 juill. 2026",SRC.rnAppel]],
 probNote:""
 }));
 delete f.tw;delete f.cmpNote;f.carry={};
}

/* fiches : un résumé chiffré des nouveautés pour la page « Comprendre » */
FRAUDE.secu25=21.6;
if(EBREF.chomage)EBREF.chomage.x='<b>Aides aux entreprises, fraude fiscale, fraude sociale : les vrais chiffres.</b> <a class="savoir" href="#savoir-aides">En savoir plus</a>';

/* ===================== v13 — 28 nov. 2026 ===================== */
Object.assign(SRC,{
 vp1958:"https://www.vie-publique.fr/node/38009",
 univ13mai:"https://www.universalis.fr/encyclopedie/treize-mai-1958/",
 herodote1958:"https://www.herodote.net/dossier-618.php",
 coupPermanent:"https://www.taylorfrancis.com/books/9780203402603/chapters/10.4324/9780203402603-8",
 an1962:"https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/histoire/grands-moments-d-eloquence/paul-reynaud-et-georges-pompidou-4-octobre-1962",
 cc1962:"https://mjp.univ-perp.fr/france/co1958-2.htm",
 cdj11:"https://www.leclubdesjuristes.com/droit/article-11-peut-on-vraiment-reviser-la-constitution-par-referendum-17913/",
 vpPresident:"https://www.vie-publique.fr/eclairage/21914-levolution-des-pouvoirs-du-president-de-la-republique-depuis-1958",
 vp493:"https://www.vie-publique.fr/node/19494",
 vpCensure24:"https://www.vie-publique.fr/en-bref/296487-article-493-sur-le-plfss-2025-censure-du-gouvernement-barnier",
 lcpCensure62:"https://lcp.fr/actualites/le-gouvernement-barnier-censure-par-l-assemblee-nationale-qui-adopte-la-motion-du",
 statista493:"https://www.statista.com/statistics/1648963/use-of-article-493-between-1958-and-2023/",
 philippe493:"https://www.vie-publique.fr/discours/273878-edouard-philippe-29022020-recours-article-49-3-reforme-des-retraites",
 bayrou493:"https://lcp.fr/actualites/a-revoir-budget-de-l-etat-et-budget-de-la-secu-francois-bayrou-a-eu-recours-deux-fois-au",
 bayrou493b:"https://www.banquedesterritoires.fr/francois-bayrou-surmonte-deux-motions-de-censure",
 bayrou493c:"https://www.europe1.fr/node/302214",
 lecornu493:"https://lcp.fr/index%2Ephp/actualites/budget-2026-sebastien-lecornu-enclenche-un-ultime-493-ouvrant-la-voie-a-l-adoption",
 lecornuPromesse:"https://www.letemps.ch/monde/en-france-sebastien-lecornu-va-recourir-au-49-3-pour-clore-le-chapitre-du-budget",
 retraites23:"https://www.publicsenat.fr/actualites/politique/du-47-1-au-49-3-retour-sur-la-bataille-des-retraites-au-parlement",
 voteBloque:"https://www.publicsenat.fr/actualites/politique/retraites-en-quoi-consiste-le-vote-bloque-declenche-par-le-gouvernement-au",
 voteBloque23:"https://www.publicsenat.fr/actualites/politique/vote-bloque-sur-les-retraites-nous-avons-constate-une-volonte-des-groupes-de",
 art16:"https://www.vie-publique.fr/node/273931",
 senatElec:"https://www.vie-publique.fr/node/19586",
 senatPS:"https://www.publicsenat.fr/actualites/politique/senatoriales-qui-sont-les-160-000-grands-electeurs-qui-elisent-les-senateurs",
 dissol24:"https://www.leclubdesjuristes.com/en-bref/emmanuel-macron-dissout-lassemblee-nationale-6202/",
 nfpCastets:"https://www.universalis.fr/encyclopedie/france-l-annee-politique-2024/4-le-choix-d-un-premier-ministre-sans-majorite/",
 barnierStab:"https://www.publicsenat.fr/actualites/politique/michel-barnier-premier-ministre-emmanuel-macron-met-la-stabilite-institutionnelle-du-pays-a-la-merci-du-rn",
 levitsky:"https://laviedesidees.fr/Levitsky-Ziblatt-democracies-Crown-mort-democraties",
 retaCanada:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-propose-une-revolution-copernicienne-dans-laquelle-la-constitution-ne-serait-plus-le-bouclier-qui-prote",
 ccImmig24:"https://www.publicsenat.fr/actualites/projet-de-loi-immigration/loi-immigration-le-conseil-constitutionnel-censure-32-articles-du-projet-de-loi",
 zemmourProg:"https://votons-2027.fr/candidats/zemmour/programme",
 attalProg:"https://votons-2027.fr/candidats/attal/programme",
 aecP5C1:"https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1",
 juppe04:"https://www.maire-info.com/etat-administration-centrale-elections/elus/alain-juppe-demissionne-de-ses-mandats-de-maire-de-bordeaux-et-de-president-de-la-communaute-urbaine-article-5051",
 emploisFictifs:"https://www.publicsenat.fr/actualites/politique/emplois-fictifs-un-classique-en-politique-54089",
 emmanuelli97:"https://www.publicsenat.fr/actualites/politique/l-ancien-president-de-l-assemblee-nationale-henri-emmanuelli-est-mort-57583",
 camba24:"https://www.connexionfrance.com/news/suspended-jail-term-and-fine-for-french-mp-in-114000-expenses-fraud/677459",
 rnAmendFisc:"https://www.assemblee-nationale.fr/dyn/17/amendements/1906C/AN/1091.rtf",
 rnContreBud:"https://www.24matins.fr/comment-le-rn-entend-realiser-36-milliards-deuros-deconomies-dans-son-programme-1397418"
});

/* ---------- Impôts : redressement confirmé par un juge (pas une condamnation pénale) ---------- */
CAT.fisc="Impôts : redressement confirmé par un juge, pas pénal";
(()=>{const r=CANDS.find(c=>c.id==='riner');if(!r)return;
 r.fisc="Contentieux fiscal devant le juge administratif, pas une condamnation pénale : pour 2016 et 2017, le fisc a jugé que l'usage personnel d'une Ferrari et d'une Rolls-Royce payées par sa société de location de voitures de luxe était une rémunération cachée, avec une « intention délibérée » de payer moins d'impôt. Le tribunal administratif de Cergy-Pontoise, puis la cour administrative d'appel de Versailles le 15 oct. 2026, lui ont donné raison. Aucune poursuite pénale connue. Par ailleurs, sa société immobilière Riner Estate doit 244 789 € au fisc selon L'Équipe ; à la demande du fisc, le tribunal des activités économiques de Nanterre a ouvert sa liquidation le 2 sept. 2026.";

})();

/* ---------- Probité : fondateurs et dirigeants des partis (même règle pour tous) ---------- */


/* ---------- Fiche aides et fraudes : solde du non-recours, Le Pen et Zemmour ---------- */
(()=>{const f=FICHES.find(x=>x.id==='aides');if(!f)return;
 f.kid[3]="À l'inverse, beaucoup de personnes ne demandent pas les aides auxquelles elles ont droit : rien que pour le RSA et la prime d'activité, environ 8 milliards d'euros par an ne sont pas versés (notre calcul). C'est plus que toute la fraude aux aides sociales (environ 5 milliards). Pour les finances publiques, le solde est donc positif : l'argent des aides non demandées dépasse d'au moins 3 milliards d'euros par an celui de la fraude aux aides. Mais ce ne sont pas les mêmes personnes : celles qui ne demandent pas leurs aides perdent de l'argent auquel elles ont droit.";
 const i=f.ctx.findIndex(p=>Array.isArray(p)&&/^Pourquoi tant de gens/.test(p[0]));
 f.ctx.splice(i+1,0,["Le solde pour les finances publiques","Le RSA non demandé représente environ 750 millions d'euros par trimestre, soit 3 milliards par an ; la prime d'activité non demandée, 1,3 milliard par trimestre, soit plus de 5 milliards par an (notre calcul, d'après la Drees). La fraude de toutes les personnes qui touchent des aides est estimée à environ 5 milliards par an (36 % de 14 milliards). Même en comptant toute cette fraude, l'État, les départements, qui versent le RSA, et la Sécurité sociale dépensent donc au moins 3 milliards d'euros de moins chaque année que si chacun touchait exactement ses droits. Ce calcul ne compte ni le non-recours aux autres aides, qui augmenterait l'écart, ni les erreurs de calcul des caisses, qui jouent dans les deux sens."]);
 f.eco[0][1]="La droite et l'extrême droite parlent surtout de la fraude sociale, en particulier de la fraude aux aides : pour elles, chaque euro fraudé est pris à celles et ceux qui en ont vraiment besoin, et la fraude abîme la confiance dans tout le système. Les mesures précises que nous avons relevées dans leurs programmes visent les aides : carte Vitale biométrique, contrôles, conditions pour le RSA. La fraude fiscale y apparaît surtout dans des objectifs chiffrés globaux ; le groupe RN a aussi proposé de recruter des agents des impôts.";
 const set=(cid,t,x)=>{const r=f.cmp.find(r=>r[0]===cid);if(r){r[1]=t;r[2]=x}};
 set('lepen',"Fraude aux aides ; fraude fiscale","Contre la fraude aux aides : une carte Vitale biométrique (programme de 2022) et des contrôles renforcés de la Sécurité sociale. Contre la fraude fiscale : son groupe à l'Assemblée a proposé de recruter des agents des impôts (amendement au budget 2026), et le contre-budget du RN compte sur une lutte renforcée, parmi d'autres recettes. Aucune mesure relevée pour que les personnes qui ont droit à une aide la touchent.");
 set('zemmour',"Fraude sociale et fiscale","En 2022, il comptait récupérer 15 milliards d'euros sur « la fraude sociale et fiscale ». Pas de mesure détaillée relevée contre la fraude fiscale, ni pour que les personnes qui ont droit à une aide la touchent.");
 f.cmpSrc.push(["Amendement du groupe RN au budget 2026 (Assemblée nationale)",SRC.rnAmendFisc],["Contre-budget du RN pour 2026 (24matins)",SRC.rnContreBud],["Probité : Public Sénat, maire-info.com, Connexion",SRC.emploisFictifs]);
 f.probNote="";
 NBW(f);
})();

/* ---------- Thermomètre démocratique ---------- */
const DEMO_LAB={v:"Programme démocratique",o:"Des mesures autoritaires",r:"Menace pour la démocratie",x:"Pas encore évalué"};
const DEMO_DEF={
 v:"Aucune mesure relevée qui affaiblit la démocratie, dans ce que nous avons lu du programme.",
 o:"Au moins une mesure qui affaiblit un contre-pouvoir ou une liberté : justice sous contrôle du gouvernement, surveillance de masse, lois faites par ordonnances à grande échelle, liberté fondamentale restreinte pour une partie de la population, ou changement de régime hors des élections sans dire quelles garanties existeraient ensuite.",
 r:"Le programme retire aux juges le pouvoir de protéger les droits fondamentaux (Conseil constitutionnel, Cour européenne des droits de l'homme), ou change la Constitution sans le Parlement pour y inscrire une discrimination.",
 x:"Pas de programme publié, ou programme pas encore lu en entier avec cette grille."};
const DEMO={
 arthaud:{l:"o",why:"Lutte ouvrière veut changer de société par une révolution des travailleur·euses, et pas par les élections, qui lui servent de tribune. Son programme ne dit pas quelles garanties existeraient ensuite : élections libres, pluralisme des partis, juges indépendants. Il prévoit aussi d'exproprier sans indemnité les grands actionnaires, alors que la Déclaration des droits de l'homme de 1789 exige une « juste et préalable indemnité » : en 1982, le Conseil constitutionnel a censuré une loi de nationalisation qui indemnisait mal les actionnaires.",u:[["Programme (votons-2027.fr)",PROFILS.arthaud.u],["Nationalisations de 1982 (Universalis)",SRC.natUniv]]},
 labib:{l:"o",why:"Le NPA-Révolutionnaires veut faire passer les grandes entreprises en propriété collective « sans indemnité ni rachat », alors que la Déclaration des droits de l'homme de 1789 exige une juste indemnité. Son programme est révolutionnaire et ne dit pas quelles garanties existeraient ensuite : élections libres, pluralisme des partis, juges indépendants. À l'inverse, il veut arrêter les technologies de surveillance comme les drones et l'analyse automatique des comportements (2024).",u:[["Programme (votons-2027.fr)",PROFILS.labib.u],["Institutions (votons-2027.fr)",VOT]]},
 kazib:{l:"o",why:"Révolution permanente veut en finir avec la Ve République par une révolution, sans dire quelles garanties existeraient ensuite : élections libres, pluralisme des partis, juges indépendants. Elle propose une assemblée unique qui ferait la loi et gouvernerait à la fois, sans Sénat ni président, et des juges élus : sans règles précises, élire les juges peut réduire leur indépendance.",u:[["Programme (votons-2027.fr)",PROFILS.kazib.u],["Institutions (votons-2027.fr)",VOT]]},
 melenchon:{l:"v",why:"Changer de Constitution pour réduire les pouvoirs du président : un référendum lance l'élection d'une assemblée constituante, dont le texte est soumis à un second référendum. Référendum d'initiative citoyenne, y compris pour révoquer un·e élu·e ; proportionnelle ; fin du 49.3 ; police judiciaire placée sous l'autorité des magistrat·es ; une autorité indépendante à la place de l'IGPN. Point discuté : le premier référendum passerait par l'article 11, sans vote du Parlement, une voie que des constitutionnalistes jugent contraire à la Constitution, comme pour des référendums proposés à droite. Nous ne colorons pas la procédure seule : voir la méthode.",u:[["L'Avenir en commun, « Fonder la 6e République »",SRC.aecP5C1],["Public Sénat (2017) : l'article 11 en débat",SRC.constPS]]},
 roussel:{l:"v",why:"Programme de 2022, pas encore de programme 2027 : inscrire le droit à l'avortement dans la Constitution, ce qui a été fait en 2024. Aucune mesure relevée qui affaiblit la démocratie.",u:[["Institutions (votons-2027.fr)",VOT],["L'IVG dans la Constitution (LCP)",SRC.ivgRN]]},
 branco:{l:"x",why:"Classement en attente : ses 281 mesures restent à lire en entier. Plusieurs vont vers plus de démocratie directe : référendum d'initiative citoyenne en toutes matières, mandats révocables, fin du 49.3. Il veut aussi remplacer le Conseil constitutionnel, la Cour de cassation et le Conseil d'État par une « Cour des peuples », dont nous n'avons pas encore lu les règles : ce sont elles qui diront si les droits fondamentaux restent protégés.",u:[["Programme (votons-2027.fr)",PROFILS.branco.u]]},
 tondelier:{l:"v",why:"Proportionnelle intégrale, sans prime pour le parti arrivé en tête ; 9 000 magistrat·es et 10 000 greffier·es de plus en dix ans ; droits fondamentaux garantis aux personnes exilées. Aucune mesure relevée qui affaiblit la démocratie.",u:[["Institutions (votons-2027.fr)",VOT]]},
 glucksmann:{l:"v",why:"Supprimer l'article 16, qui permet au président de prendre les pleins pouvoirs ; proportionnelle tout de suite ; plus de pouvoir aux député·es pour proposer des lois et des amendements, avec la fin de l'article 40 ; un Conseil constitutionnel plus impartial. Aucune mesure relevée qui affaiblit la démocratie.",u:[["Institutions (votons-2027.fr)",VOT]]},
 villepin:{l:"v",why:"Un référendum d'initiative citoyenne encadré, préparé par une convention citoyenne permanente. Aucune mesure relevée qui affaiblit la démocratie.",u:[["Institutions (votons-2027.fr)",VOT]]},
 riner:{l:"x",why:"Pas de programme publié : rien à évaluer pour l'instant.",u:[]},
 attal:{l:"o",why:"Interdire le voile dans l'espace public aux filles de moins de 15 ans : une liberté fondamentale, la liberté de religion, serait restreinte pour une seule religion. Relier les fichiers de la police, de la gendarmerie, de la justice et de l'Éducation nationale : plus de surveillance de la population. Il propose aussi moins de parlementaires (350 député·es, 200 sénateur·ices) et une journée de référendums chaque année.",u:[["Le voile (Public Sénat)",SRC.attalVoile],["Programme (votons-2027.fr)",SRC.attalProg]]},
 philippe:{l:"o",why:"Le ministre de la Justice pourrait donner des instructions aux procureurs sur des affaires précises : la justice serait moins indépendante du gouvernement. Reconnaissance faciale possible en « état d'urgence narcotrafic », limité dans le temps et dans l'espace. Une vingtaine d'ordonnances dès juillet 2027 : des lois moins débattues au Parlement. Il veut aussi supprimer le juge d'application des peines et donner aux maires un pouvoir de sanction pénale.",u:[["Programme (votons-2027.fr)",PROFILS.philippe.u],["Les ordonnances (Euronews, oct. 2026)",SRC.philippeTravail]]},
 lisnard:{l:"r",why:"Le droit français passerait au-dessus des décisions de la Cour européenne des droits de l'homme et de la Cour de justice de l'Union européenne sur l'immigration, avec une sortie de la Convention européenne des droits de l'homme « en dernier recours » ; un référendum permettrait de passer outre les censures du Conseil constitutionnel. Les juges qui protègent les droits fondamentaux n'auraient plus le dernier mot. Il prévoit aussi des ordonnances pour supprimer la moitié des agences publiques.",u:[["Programme (votons-2027.fr)",PROFILS.lisnard.u],["Institutions (votons-2027.fr)",VOT]]},
 retailleau:{l:"r",why:"Quand le Conseil constitutionnel censure une loi, le président pourrait faire trancher le peuple par référendum, ou le Parlement réuni en Congrès : « censurer la censure ». Les lois adoptées par référendum ne pourraient plus être contestées devant un juge, et le référendum serait ouvert à tous les sujets. Le juge qui protège les droits fondamentaux n'aurait plus le dernier mot. Ses défenseurs citent le Canada, où une clause permet au Parlement d'adopter des lois contraires à certains droits de la Constitution.",u:[["Public Sénat",SRC.retaCC],["Public Sénat : la comparaison avec le Canada",SRC.retaCanada],["Institutions (votons-2027.fr)",VOT]]},
 lepen:{l:"r",why:"Réviser la Constitution par référendum en contournant le Parlement (article 11), pour y inscrire la « priorité nationale » : les personnes sans la nationalité française passeraient après les autres pour l'emploi, le logement et les aides, et le Conseil constitutionnel ne pourrait plus l'empêcher. Le président du Conseil constitutionnel a mis en garde contre cette voie. Présomption de légitime défense pour les forces de l'ordre (2024). Elle propose aussi le référendum d'initiative citoyenne et la proportionnelle (2022).",u:[["Public Sénat",SRC.lepenRef],["Institutions (votons-2027.fr)",VOT]]},
 zemmour:{l:"r",why:"Quitter la Convention européenne des droits de l'homme, et modifier l'article 55 de la Constitution pour interdire aux juges d'écarter une loi française contraire au droit européen (programme des européennes de 2024). Les juges qui protègent les droits fondamentaux n'auraient plus le dernier mot. Pas de programme 2027 publié.",u:[["Programme de 2024 (votons-2027.fr)",SRC.zemmourProg]]},
 polony:{l:"x",why:"Pas de programme publié. Ses premières propositions vont vers plus de contrôle des élu·es : lutte contre la corruption et les conflits d'intérêts, protection des lanceurs et lanceuses d'alerte.",u:[["Institutions (votons-2027.fr)",VOT]]},
 asselineau:{l:"x",why:"Classement en attente : son programme reste à lire en entier. En 2022, il proposait un référendum d'initiative citoyenne et un référendum obligatoire pour toute révision de la Constitution.",u:[["Institutions (votons-2027.fr)",VOT]]},
 dupontaignan:{l:"x",why:"Classement en attente : son programme reste à lire en entier. Il propose un référendum d'initiative citoyenne, y compris pour changer la Constitution, et le retour au septennat, avec un référendum à mi-mandat pour révoquer le président.",u:[["Institutions (votons-2027.fr)",VOT]]},
 egger:{l:"x",why:"Classement en attente : son programme reste à lire en entier. Il porte surtout sur le référendum d'initiative citoyenne, y compris pour changer la Constitution, et sur un président « arbitre » plutôt que chef du gouvernement.",u:[["Solution démocratique (data.gouv.fr)",PROFILS.egger.u]]},
 lalanne:{l:"x",why:"Pas de programme publié : rien à évaluer pour l'instant.",u:[]},
 lassalle:{l:"x",why:"Pas de programme 2027 publié : rien à évaluer pour l'instant.",u:[]},
 markovic:{l:"x",why:"Programme présidentiel pas encore trouvé : rien à évaluer pour l'instant.",u:[]},
 mikolajczak:{l:"x",why:"Classement en attente : ses 103 premières mesures restent à lire en entier. Il propose un président garant des institutions, élu au jugement majoritaire pour un seul mandat de sept ans, et une Assemblée élue en partie à la proportionnelle.",u:[["Institutions (votons-2027.fr)",VOT]]},
 philippot:{l:"x",why:"Classement en attente : ses mesures restent à lire en entier. Il propose un référendum d'initiative citoyenne en toutes matières, et l'inéligibilité à vie des élu·es condamné·es pour corruption.",u:[["Institutions (votons-2027.fr)",VOT]]}
};

/* ---------- Page « La Ve République et le thermomètre démocratique » ---------- */
const DEMOP={
 kid:[
  "La Constitution actuelle a été écrite en 1958, en pleine guerre d'Algérie, après une crise où une partie de l'armée et des Français d'Algérie ont réclamé le retour du général de Gaulle. Elle a été adoptée par référendum le 28 septembre 1958.",
  "Elle donne beaucoup de pouvoir au président : il nomme le Premier ministre, peut dissoudre l'Assemblée nationale, organiser certains référendums et, en cas de crise très grave, prendre les pleins pouvoirs.",
  "Le gouvernement peut faire adopter une loi sans vote de l'Assemblée avec le 49.3. Depuis 2017, les Premiers ministres d'Emmanuel Macron l'ont utilisé 32 fois, dont 23 fois pour Élisabeth Borne : seul Michel Rocard, sous François Mitterrand, l'avait utilisé davantage (28 fois).",
  "Le Sénat n'est pas élu par les citoyen·nes mais par environ 162 000 élu·es, surtout municipaux. Les communes de moins de 10 000 habitant·es, où vit la moitié de la population, ont 69 % de ces voix.",
  "Notre thermomètre juge chaque programme avec la même règle. Vert : aucune mesure relevée qui affaiblit la démocratie. Orange : des mesures autoritaires. Rouge : le programme retire aux juges le pouvoir de protéger les droits fondamentaux, ou change la Constitution sans le Parlement pour y inscrire une discrimination."],
 kidSrc:[["vie-publique.fr, 1958","https://www.vie-publique.fr/node/38009"],["vie-publique.fr, le 49.3","https://www.vie-publique.fr/node/19494"],["Statista, Michel Rocard","https://www.statista.com/statistics/1648963/use-of-article-493-between-1958-and-2023/"],["Public Sénat, le Sénat","https://www.publicsenat.fr/actualites/politique/senatoriales-qui-sont-les-160-000-grands-electeurs-qui-elisent-les-senateurs"]],
 sec:[
  ["D'où vient la Ve République",[
   "La IVe République (1946-1958) souffre d'une instabilité chronique : les gouvernements tombent souvent. Le 13 mai 1958, la France n'a plus de gouvernement depuis près d'un mois, et elle est en pleine guerre d'Algérie.",
   "Ce jour-là, à Alger, une foule prend d'assaut le siège du gouvernement général. Un « comité de salut public », appuyé par des généraux, réclame bientôt le retour au pouvoir du général de Gaulle. La crise de gouvernement devient une crise de régime.",
   "Le 1er juin 1958, l'Assemblée investit de Gaulle à la tête du dernier gouvernement de la IVe République, chargé ensuite d'écrire une nouvelle Constitution. Elle est adoptée par référendum le 28 septembre 1958. Pour ses défenseurs, elle met fin à l'instabilité ; pour ses adversaires, comme François Mitterrand dans un livre de 1964, elle installe un « coup d'État permanent ».",
   "En 1962, de Gaulle fait adopter par référendum l'élection du président par tous les citoyen·nes. Il passe par l'article 11, sans vote du Parlement, alors que la Constitution prévoit une autre procédure pour se modifier (article 89). Le président du Sénat parle de « forfaiture », l'Assemblée renverse le gouvernement Pompidou, puis le « oui » l'emporte avec 62,25 % des voix. Depuis, le Conseil constitutionnel refuse de juger une loi adoptée par référendum."],
   [["vie-publique.fr, les temps forts de 1958","https://www.vie-publique.fr/node/38009"],["Universalis, le 13 mai 1958","https://www.universalis.fr/encyclopedie/treize-mai-1958/"],["Hérodote, le référendum de 1958","https://www.herodote.net/dossier-618.php"],["Le « coup d'État permanent » (Taylor & Francis)","https://www.taylorfrancis.com/books/9780203402603/chapters/10.4324/9780203402603-8"],["Assemblée nationale, octobre 1962","https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/histoire/grands-moments-d-eloquence/paul-reynaud-et-georges-pompidou-4-octobre-1962"],["Le Conseil constitutionnel et le référendum de 1962","https://mjp.univ-perp.fr/france/co1958-2.htm"]]],
  ["Comment elle fonctionne aujourd'hui",[
   "Le président est élu pour cinq ans par tous les citoyen·nes. Il choisit le Premier ministre, sans qu'un vote de l'Assemblée soit obligatoire, préside le Conseil des ministres, peut dissoudre l'Assemblée et soumettre certains projets de loi au référendum.",
   "Le gouvernement conduit la politique du pays. L'Assemblée nationale peut le renverser en votant une motion de censure à la majorité de ses membres : c'est arrivé deux fois, en 1962 et le 4 décembre 2024.",
   "Le Parlement, c'est l'Assemblée nationale et le Sénat. Ils votent les lois et le budget ; quand ils ne sont pas d'accord, le gouvernement peut donner le dernier mot à l'Assemblée.",
   "Les juges protègent les droits. Le Conseil constitutionnel vérifie que les lois respectent la Constitution, et depuis 2010 chacun peut, lors d'un procès, demander qu'il vérifie une loi. En janvier 2024, il a censuré 35 articles de la loi immigration. La Cour européenne des droits de l'homme peut aussi condamner la France, comme en juin 2025 pour un contrôle d'identité discriminatoire."],
   [["vie-publique.fr, les pouvoirs du président","https://www.vie-publique.fr/eclairage/21914-levolution-des-pouvoirs-du-president-de-la-republique-depuis-1958"],["LCP, la censure de 2024","https://lcp.fr/actualites/le-gouvernement-barnier-censure-par-l-assemblee-nationale-qui-adopte-la-motion-du"],["Public Sénat, la loi immigration","https://www.publicsenat.fr/actualites/projet-de-loi-immigration/loi-immigration-le-conseil-constitutionnel-censure-32-articles-du-projet-de-loi"],["vie-publique.fr, la condamnation de 2025","https://www.vie-publique.fr/en-bref/299263-controles-didentite-controle-au-facies-et-profilage-racial-en-france"]]]],
 lev:[
  ["Le 49.3","Le Premier ministre fait adopter un texte sans vote de l'Assemblée. Le texte passe, sauf si une motion de censure renverse le gouvernement. Depuis 2008, en dehors des budgets de l'État et de la Sécurité sociale, il ne peut servir que pour un seul texte par session.",[["vie-publique.fr","https://www.vie-publique.fr/node/19494"]]],
  ["Le vote bloqué (article 44.3)","Le gouvernement oblige une assemblée à voter en une seule fois sur tout un texte, avec seulement les amendements qu'il accepte. Il a servi au Sénat pour les réformes des retraites de 2010, 2013 et 2023.",[["Public Sénat","https://www.publicsenat.fr/actualites/politique/retraites-en-quoi-consiste-le-vote-bloque-declenche-par-le-gouvernement-au"]]],
  ["Les délais du budget de la Sécurité sociale (article 47-1)","L'Assemblée n'a que 20 jours pour l'examiner en première lecture ; passé ce délai, le texte part au Sénat, même sans vote. En 2023, la réforme des retraites est passée par ce chemin.",[["Public Sénat","https://www.publicsenat.fr/actualites/politique/du-47-1-au-49-3-retour-sur-la-bataille-des-retraites-au-parlement"]]],
  ["Les ordonnances (article 38)","Le Parlement autorise le gouvernement à écrire lui-même des lois dans un domaine, pour un temps limité. Elles doivent ensuite être ratifiées, mais elles sont beaucoup moins débattues qu'une loi ordinaire.",[]],
  ["Les pleins pouvoirs (article 16)","En cas de menace grave et immédiate, le président exerce seul les pouvoirs du gouvernement et du Parlement. Ils n'ont servi qu'une fois, du 23 avril au 29 septembre 1961, après le putsch des généraux à Alger.",[["vie-publique.fr","https://www.vie-publique.fr/node/273931"]]],
  ["La dissolution (article 12)","Le président peut dissoudre l'Assemblée nationale et provoquer de nouvelles élections législatives, sans avoir à se justifier, au plus une fois par an.",[["Le Club des juristes","https://www.leclubdesjuristes.com/en-bref/emmanuel-macron-dissout-lassemblee-nationale-6202/"]]],
  ["Le choix du Premier ministre (article 8)","Le président choisit librement le Premier ministre. Aucun vote de l'Assemblée n'est obligatoire : le gouvernement doit seulement éviter d'être renversé par une motion de censure.",[]],
  ["L'élection du Sénat","Les sénateur·ices sont élu·es pour six ans par environ 162 000 « grands électeurs », à 95 % des délégué·es des conseils municipaux. Les communes de moins de 10 000 habitant·es regroupent 50,3 % de la population mais 69 % de ces délégué·es, ce qui a plutôt tendance à favoriser la droite, selon Public Sénat. Lionel Jospin y voyait une « anomalie démocratique » ; sa réforme de 2000 a été censurée par le Conseil constitutionnel. Ses défenseurs rappellent que la Constitution charge le Sénat de représenter les collectivités territoriales : communes, départements et régions.",[["vie-publique.fr","https://www.vie-publique.fr/node/19586"],["Public Sénat","https://www.publicsenat.fr/actualites/politique/senatoriales-qui-sont-les-160-000-grands-electeurs-qui-elisent-les-senateurs"]]],
  ["Le scrutin majoritaire","Les député·es sont élu·es circonscription par circonscription, au scrutin majoritaire à deux tours. Un parti peut ainsi obtenir beaucoup plus de sièges que sa part des voix, ou beaucoup moins.",[]]],
 b493:[["Michel Rocard (1988-1991), sous François Mitterrand",28],["Élisabeth Borne (2022-2023)",23],["François Bayrou (2025)",4],["Sébastien Lecornu (2026)",3],["Édouard Philippe (2020)",1],["Michel Barnier (2024)",1]],
 b493Src:[["Statista, Michel Rocard","https://www.statista.com/statistics/1648963/use-of-article-493-between-1958-and-2023/"],["vie-publique.fr, Élisabeth Borne et Michel Barnier","https://www.vie-publique.fr/node/19494"],["LCP et Europe 1, François Bayrou","https://lcp.fr/actualites/a-revoir-budget-de-l-etat-et-budget-de-la-secu-francois-bayrou-a-eu-recours-deux-fois-au"],["Europe 1, le 4e 49.3 de François Bayrou","https://www.europe1.fr/node/302214"],["LCP, Sébastien Lecornu","https://lcp.fr/index%2Ephp/actualites/budget-2026-sebastien-lecornu-enclenche-un-ultime-493-ouvrant-la-voie-a-l-adoption"],["vie-publique.fr, Édouard Philippe","https://www.vie-publique.fr/discours/273878-edouard-philippe-29022020-recours-article-49-3-reforme-des-retraites"]],
 mac:[
  "Ces outils sont prévus par la Constitution. Les gouvernements qui s'en servent rappellent qu'ils sont légaux : selon eux, ils permettent d'adopter un budget sans majorité, ou de mettre fin à l'obstruction d'une opposition. Leurs critiques y voient un passage en force contre le Parlement.",
  "En février 2020, Édouard Philippe utilise le 49.3 pour la retraite à points. En 2023, la réforme des retraites cumule les outils : 20 jours de débat seulement à l'Assemblée avec l'article 47-1, le vote bloqué au Sénat, puis le 49.3 le 16 mars.",
  "Le 9 juin 2024, au soir des élections européennes, Emmanuel Macron dissout l'Assemblée. Le Nouveau Front populaire arrive en tête en sièges, sans majorité, et propose Lucie Castets comme Première ministre ; le président la refuse au nom de la « stabilité institutionnelle » et nomme Michel Barnier (LR) le 5 septembre. Le 4 décembre 2024, Michel Barnier est renversé après un 49.3 : c'est la première fois depuis 1958.",
  "Sébastien Lecornu avait promis de ne pas utiliser le 49.3 ; il l'a fait trois fois en janvier 2026 pour faire adopter le budget, « avec regret », a-t-il dit."],
 macSrc:[["Public Sénat, Olivier Dussopt et le vote bloqué","https://www.publicsenat.fr/actualites/politique/vote-bloque-sur-les-retraites-nous-avons-constate-une-volonte-des-groupes-de"],["vie-publique.fr, Édouard Philippe","https://www.vie-publique.fr/discours/273878-edouard-philippe-29022020-recours-article-49-3-reforme-des-retraites"],["Public Sénat, les retraites en 2023","https://www.publicsenat.fr/actualites/politique/du-47-1-au-49-3-retour-sur-la-bataille-des-retraites-au-parlement"],["Le Club des juristes, la dissolution","https://www.leclubdesjuristes.com/en-bref/emmanuel-macron-dissout-lassemblee-nationale-6202/"],["Universalis, Lucie Castets","https://www.universalis.fr/encyclopedie/france-l-annee-politique-2024/4-le-choix-d-un-premier-ministre-sans-majorite/"],["Public Sénat, Michel Barnier","https://www.publicsenat.fr/actualites/politique/michel-barnier-premier-ministre-emmanuel-macron-met-la-stabilite-institutionnelle-du-pays-a-la-merci-du-rn"],["vie-publique.fr, la censure","https://www.vie-publique.fr/en-bref/296487-article-493-sur-le-plfss-2025-censure-du-gouvernement-barnier"],["Le Temps, la promesse de Sébastien Lecornu","https://www.letemps.ch/monde/en-france-sebastien-lecornu-va-recourir-au-49-3-pour-clore-le-chapitre-du-budget"]],
 meth:[
  "Nous jugeons le programme, pas la personne ni ses discours : des mesures écrites et datées, avec la même grille pour toutes les candidatures. Les déclarations et les comportements, comme les attaques contre les juges, les médias ou les adversaires, dans tous les camps, ne sont pas notés : il faudrait une autre méthode, appliquée à tous.",
  "La grille s'inspire des quatre signaux d'alerte décrits par les politistes Steven Levitsky et Daniel Ziblatt dans How Democracies Die (2018) : refuser les règles du jeu démocratique, présenter ses adversaires comme illégitimes, accepter la violence, être prêt à restreindre les libertés, y compris celle de la presse. Nous retenons ce qui peut se lire dans un programme : le rôle des juges, du Parlement et des élections, et les libertés.",
  "Ce qui n'est pas compté : garder les règles actuelles. Le 49.3, l'élection du Sénat ou le scrutin majoritaire existent déjà, et la plupart des programmes n'en disent rien ; nous ne notons pas un silence. Ces leviers sont expliqués plus haut, et la liste du bas de la page montre qui propose de les supprimer, de les limiter ou de les utiliser davantage.",
  "La procédure seule ne fait pas changer de couleur. Changer la Constitution par l'article 11, sans vote du Parlement, est contesté par des constitutionnalistes, pour la Constituante de LFI comme pour des référendums de la droite et de l'extrême droite. Ce qui fait passer au rouge, c'est le contenu : retirer aux juges le pouvoir de protéger les droits fondamentaux, ou inscrire une discrimination dans la Constitution. Si l'on colorait la procédure seule, Jean-Luc Mélenchon passerait en orange.",
  "Ce que répondent les personnes concernées. Les défenseurs du « dernier mot » au peuple estiment que des juges non élu·es ne doivent pas bloquer la volonté des électeur·ices, et citent la clause du Canada. Les partis révolutionnaires répondent que leur projet donnerait le pouvoir aux travailleur·euses eux-mêmes. C'est un choix de valeurs, publié pour être discuté, et la même règle vaut pour tous."],
 methSrc:[["La Vie des idées, sur Levitsky et Ziblatt (2020)","https://laviedesidees.fr/Levitsky-Ziblatt-democracies-Crown-mort-democraties"],["Le Club des juristes, l'article 11","https://www.leclubdesjuristes.com/droit/article-11-peut-on-vraiment-reviser-la-constitution-par-referendum-17913/"],["Public Sénat, la Constituante de LFI (2017)","https://www.publicsenat.fr/actualites/politique/l-assemblee-constituante-voulue-par-jean-luc-melenchon-est-elle-possible-58777"],["Public Sénat, la clause du Canada","https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-propose-une-revolution-copernicienne-dans-laquelle-la-constitution-ne-serait-plus-le-bouclier-qui-prote"]],
 who:[
  ["Le 49.3",[["melenchon","le supprimer"],["branco","le supprimer"]],"Les autres programmes lus n'en disent rien."],
  ["Les pleins pouvoirs (article 16)",[["glucksmann","les supprimer"]],""],
  ["Le Sénat",[["kazib","le supprimer"],["attal","200 sénateur·ices au lieu de 348"]],"Aucune mesure relevée sur sa façon d'être élu."],
  ["Le mode de scrutin des député·es",[["melenchon","proportionnelle"],["tondelier","proportionnelle intégrale"],["glucksmann","proportionnelle tout de suite"],["lepen","proportionnelle (2022)"],["mikolajczak","en partie à la proportionnelle"]],""],
  ["Le pouvoir de décider des citoyen·nes",[["melenchon","référendum d'initiative citoyenne"],["branco","référendum d'initiative citoyenne en toutes matières"],["egger","référendum d'initiative citoyenne, y compris constitutionnel"],["dupontaignan","référendum d'initiative citoyenne, y compris constitutionnel"],["asselineau","référendum d'initiative citoyenne (2022)"],["philippot","référendum d'initiative citoyenne en toutes matières"],["lepen","référendum d'initiative citoyenne (2022)"],["villepin","référendum d'initiative citoyenne préparé par une convention citoyenne"],["attal","une journée de référendums par an"]],""],
  ["Le pouvoir du Parlement",[["glucksmann","plus d'initiative pour les député·es, fin de l'article 40"],["philippe","une vingtaine d'ordonnances dès juillet 2027"],["lisnard","des ordonnances pour supprimer la moitié des agences publiques"]],""],
  ["Les juges",[["retailleau","« censurer la censure » du Conseil constitutionnel"],["lisnard","référendum contre les censures du Conseil constitutionnel ; droit français au-dessus de la CEDH"],["lepen","« priorité nationale » inscrite dans la Constitution par l'article 11"],["zemmour","quitter la CEDH ; les juges ne pourraient plus écarter une loi contraire au droit européen"],["philippe","instructions du ministre aux procureurs"],["kazib","juges élus"],["branco","une « Cour des peuples » élue à la place des cours suprêmes ; un tribunal spécial rétroactif"],["glucksmann","un Conseil constitutionnel plus impartial"],["melenchon","police judiciaire sous l'autorité des magistrat·es"]],""],
  ["Le président",[["melenchon","moins de pouvoirs, par une nouvelle Constitution"],["kazib","supprimer la fonction présidentielle"],["egger","un président « arbitre »"],["lisnard","septennat"],["dupontaignan","septennat, avec un référendum pour le révoquer à mi-mandat"],["mikolajczak","un seul mandat de sept ans"]],""]],
 whoSrc:[["votons-2027.fr, thème Institutions","https://votons-2027.fr/themes/institutions"]]
};
NBW(DEMO);NBW(DEMOP);NBW(DEMO_DEF);
/* guillemets : espaces insécables dans les nouveaux textes v13 */
(()=>{const G=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=G(o[i]);return o}if(o&&typeof o==='object'){for(const k of Object.keys(o))o[k]=G(o[k]);return o}return typeof o==='string'&&!/^https?:/.test(o)?o.replace(/« /g,'« ').replace(/ »/g,' »'):o};
 G(DEMO);G(DEMOP);G(DEMO_DEF);G(DEMO_LAB);
 ['riner','retailleau','glucksmann','lepen'].forEach(id=>{const c=CANDS.find(x=>x.id===id);if(c){G(c.cond);if(c.fisc)c.fisc=G(c.fisc)}});
 const f=FICHES.find(x=>x.id==='aides');if(f){G(f.kid);G(f.ctx);G(f.eco);G(f.cmp);f.probNote=G(f.probNote)}})();

/* ===================== v14 : David Lisnard, programme vérifié en profondeur (28 nov. 2026) ===================== */
Object.assign(SRC,{
 nePrg:"https://www.unenouvelleenergie.fr/notre-programme/",
 neAxe1:"https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/",
 neAxe2:"https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/",
 neAxe3:"https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/",
 neStR:"https://www.unenouvelleenergie.fr/app/uploads/2026/07/Discours-de-David-Lisnard-a-Saint-Raphael.pdf",
 neChif:"https://www.unenouvelleenergie.fr/questions/le-programme-de-david-lisnard-est-il-chiffre/",
 neEco:"https://www.unenouvelleenergie.fr/questions/quelles-economies-david-lisnard-propose-t-il-et-ou-exactement/",
 neRetr:"https://www.unenouvelleenergie.fr/questions/quel-age-de-depart-a-la-retraite-david-lisnard-defend-il/",
 nePA:"https://www.unenouvelleenergie.fr/questions/que-propose-david-lisnard-pour-le-pouvoir-d-achat/",
 neFonc:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/",
 ne35:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-assouplir-les-35-heures/",
 neAlloc:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-regrouper-les-aides-sociales-en-une-allocation-unique/",
 neChom:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reformer-l-assurance-chomage/",
 neSucc:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-droits-de-succession/",
 neSecu:"https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-supprimer-la-securite-sociale/",
 neLaic:"https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-la-laicite-face-a-l-islamisme/",
 neMag:"https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-de-retablir-la-responsabilite-des-magistrats/",
 neRef:"https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-des-referendums/",
 neArmee:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-renforcer-l-armee/",
 neUkr:"https://www.unenouvelleenergie.fr/questions/quelle-est-la-position-de-david-lisnard-sur-la-guerre-en-ukraine/",
 nePrim:"https://www.unenouvelleenergie.fr/questions/david-lisnard-participera-t-il-a-une-primaire-de-la-droite/",
 vLisEco:"https://votons-2027.fr/candidats/lisnard/programme/economie",
 vLisInst:"https://votons-2027.fr/candidats/lisnard/programme/institutions",
 vLisSante:"https://votons-2027.fr/candidats/lisnard/programme/sante",
 vLisEdu:"https://votons-2027.fr/candidats/lisnard/programme/education",
 vLisSec:"https://votons-2027.fr/candidats/lisnard/programme/securite",
 vLisEur:"https://votons-2027.fr/candidats/lisnard/programme/europe",
 vLisClim:"https://votons-2027.fr/candidats/lisnard/programme/climat",
 lisCannes:"https://www.resultats-elections.interieur.gouv.fr/municipales2026/ensemble_geographique/93/06/06029/",
 lisAMF:"https://www.amf.asso.fr/documents-david-lisnard-reelu-la-presidence-lamf-avec-7206--voix/43426",
 lisAMFr:"https://www.lagazettefrance.fr/article/david-lisnard-candidat-a-la-presidentielle-brigue-un-nouveau-mandat-a-la-tete-de-l-amf",
 lisLR:"https://lcp.fr/index%2Ephp/actualites/david-lisnard-quitte-lr-et-denonce-un-vote-truque-au-sein-du-parti-pour-la",
 deficit25:"https://www.vie-publique.fr/en-bref/302659-1525-milliards-deuros-de-deficit-public-en-2025",
 aspa26:"https://www.moneyvox.fr/retraite/aspa.php",
 ceeAFP:"https://www.connaissancedesenergies.org/afp/prix-du-carburant-a-quoi-servent-les-certificats-denergie-260923",
 ceeMv:"https://www.moneyvox.fr/immobilier/actualites/110606/carburants-supprimer-les-cee-ferait-baisser-les-prix-mais-qui-paierait-alors-vos-travaux-de-renovation",
 znt:"https://questions.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE26219.pdf",
 duplombPC:"https://www.pleinchamp.com/actualite/promulgation-de-la-loi-duplomb-l-essentiel-du-texte",
 suede93:"https://server.www.robert-schuman.eu/storage/fr/doc/questions-d-europe/qe-258-fr.pdf",
 rgpp12:"https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE5918.pdf",
 rgpp23:"https://www.assemblee-nationale.fr/dyn/16/rapports/cion_fin/l16b1329_rapport-information.pdf",
 quangoIfG:"https://instituteforgovernment.org.uk/article/comment/burying-bodies",
 quangoNAO:"https://www.publicfinance.co.uk/node/12034",
 suedeEcole:"https://one.oecd.org/document/eco/wkp%282019%2957/en/pdf",
 suedeOCDE:"https://oecd.org/en/publications/oecd-economic-surveys-sweden-2019_c510039b-en/full-report/component-5.html",
 nlSenat:"https://conferenceconsensuslogement.senat.fr/lc/lc340/lc340.pdf",
 ucNAO:"https://www.nao.org.uk/press-releases/rolling-out-universal-credit/",
 ucIPP:"https://www.ipp.eu/wp-content/uploads/2021/07/reforme-universal-credit-royaume-uni-juillet-2021.pdf",
 plancherIPP:"https://www.ipp.eu/wp-content/uploads/2024/03/Note_IPP_105_peines_planchers.pdf",
 maj1906:"https://www.vie-publique.fr/eclairage/281310-chronologie-de-la-justice-penale-des-mineurs-en-france-depuis-1791",
 attalLex:"https://www.labase-lextenso.fr/breves/jo-justice-des-mineurs-large-censure-de-la-loi-attal-par-le-conseil-constitutionnel-BREVEAJ499826",
 attalLCP:"https://lcp.fr/index%2Ephp/actualites/justice-des-mineurs-le-conseil-constitutionnel-censure-plusieurs-articles-de-la-loi-de",
 ciotti12:"https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE4793.pdf",
 ciotti13:"https://www.maire-info.com/imprimer2.php?param=15646",
 ciottiAm:"https://www.assemblee-nationale.fr/14/amendements/0549/AN/2.pdf",
 irl04:"https://thejournal.ie/irish-citizenship-2-4345852-Nov2018",
 mayotte25:"https://www.vie-publique.fr/loi/297235-droit-du-sol-mayotte-proposition-de-loi-acces-la-nationalite-francaise",
 grece69:"https://www.amnesty.org/en/latest/news/2022/03/russias-withdrawal-from-council-of-europe-a-tragedy-for-victims-of-kremlins-abuses/",
 grece69b:"https://voelkerrechtsblog.org/?p=16775",
 russie22:"https://www.touteleurope.eu/?p=90176",
 regions19:"https://www.ccomptes.fr/fr/publications/les-finances-publiques-locales-2019-fascicule-2",
 regions10:"https://www.banquedesterritoires.fr/malgre-les-surcouts-la-cour-des-comptes-appelle-conforter-le-role-des-regions"
});

/* ---- Fiche d'identité ---- */
{const c=CANDS.find(x=>x.id==="lisnard");
 Object.assign(c,{
  statut:"Candidat déclaré ; il demande une primaire ouverte à toute la droite",
  parcours:"Maire de Cannes depuis 2014, réélu dès le premier tour en mars 2026 avec 81,11 % des voix. Président de l'Association des maires de France depuis 2021, réélu le 25 novembre 2026 avec 72,06 % des voix ; il avait promis de se mettre en retrait de l'association pendant la campagne. Il a quitté Les Républicains fin mars 2026, après le refus d'une primaire ouverte à droite.",
  partiH:"Nouvelle Énergie, le mouvement qu'il a fondé et qu'il préside. Le mouvement revendique 158 077 adhérent·es au 28 novembre 2026.",
  equipe:[["Alexandra Martin","Députée des Alpes-Maritimes depuis 2022, proche de longue date ; elle a pris la parole avant lui à Saint-Raphaël"],["Hervé Novelli","Ancien ministre ; selon David Lisnard, il prépare le projet de retraite par capitalisation (janv. 2026)"]],
  prog:{s:"complet",t:"Programme en trois axes sur le site de Nouvelle Énergie (245 mesures recensées), complété par ses discours ; chiffré par son équipe seulement",u:SRC.nePrg},
  src:[["Programme de Nouvelle Énergie",SRC.nePrg],["Les 245 mesures (votons-2027.fr)",SRC.votonsLisnard],["Discours de Saint-Raphaël, 3 juill. 2026 (PDF)",SRC.neStR],["Le chiffrage selon son équipe",SRC.neChif],["Primaire de la droite (Nouvelle Énergie)",SRC.nePrim],["Réélu maire de Cannes en mars 2026 (ministère de l'Intérieur)",SRC.lisCannes],["Réélu à la tête de l'AMF, 25 nov. 2026",SRC.lisAMF],["Retrait de l'AMF promis pendant la campagne (AFP, via La Gazette France)",SRC.lisAMFr],["Départ de LR, 25 mars 2026 (LCP)",SRC.lisLR]].concat(c.src.map(s=>/je-suis-candidat/.test(s[1])?["« Je suis candidat » (LCP)",s[1]]:s))
 });
}
SETX("lisnard",{ch:["partiel","Chiffrage de son équipe : 80 Md€ d'économies la première année, au moins 200 Md€ par an en fin de mandat, dont 120 Md€ rendus en baisses de cotisations ; aucun chiffrage indépendant à ce jour.",SRC.neChif]});

/* ---- Positions, thème par thème (35 thèmes) ---- */
{const P="Programme de Nouvelle Énergie (via votons-2027.fr)",SR="Discours de Saint-Raphaël, 3 juill. 2026",Q="Questions-réponses du site de Nouvelle Énergie, nov. 2026",
  N="Aucune mesure dans son programme (site de Nouvelle Énergie et 245 mesures recensées, nov. 2026)";
 const A=(t,txt,src,c,why)=>{POS[t].lisnard=[txt,src,c,why||""]};
 A("institutions","Revenir sur les « prérogatives que s'octroie le Conseil constitutionnel », notamment quand il censure une loi ; inscrire dans la Constitution la primauté du droit français sur les juges européens en matière d'immigration ; élargir le référendum de l'article 11 et rendre praticable le référendum d'initiative partagée, sur le modèle suisse ; un gouvernement de 12 ministres ; une loi pour réformer l'État par ordonnances, déposée dans les 30 premiers jours ; des directeurs d'administration révocables",SR+" ; "+P+" ; "+Q,"r","Les juges qui protègent les droits fondamentaux n'auraient plus le dernier mot");
 A("salaires","Rendre 60 % des économies en baissant les cotisations sur les salaires : 250 € net de plus par mois annoncés pour un salaire de 2 500 € ; aligner la CSG des actif·ves sur celle des inactif·ves comme les retraité·es (9,2 % contre 6,6 %, selon lui) ; le plus bas salaire à temps plein au moins 500 € au-dessus du plus haut revenu d'assistance ; toutes les aides regroupées en une allocation unique plafonnée à un pourcentage du Smic","Discours de La Gagne (29 août 2026) et de Benfeld (25 sept. 2026), via le site de Nouvelle Énergie","o","Plus de net pour les salarié·es, financé par des économies sur les dépenses publiques ; le plafond de l'allocation unique n'est pas chiffré");
 A("impots","Supprimer l'impôt sur la fortune immobilière (IFI), les droits de succession entre parents et enfants et les « droits de mutation », les taxes payées lors d'une vente ou d'une transmission (10 nov. 2026) ; transmettre une entreprise sans droits de succession ; déplafonner le quotient familial ; supprimer la C3S et la CVAE, deux impôts sur les entreprises (11,5 Md€) ; baisser la CSG des actif·ves",Q+" ; "+P,"r","Allège surtout l'impôt des plus gros patrimoines et des familles aisées ; la baisse de CSG profiterait, elle, à tous les salarié·es");
 A("travail","Un contrat de travail unique à la place du CDI et du CDD, avec des indemnités de licenciement qui montent avec l'ancienneté ; heures supplémentaires majorées de 10 % par défaut, au lieu de 25 %, sans charges patronales ; durée du travail fixée par accord d'entreprise (« 37 heures payées 37 ») ; allocations chômage dégressives ; plus de visite médicale d'embauche pour les contrats de moins de trois mois",P+" ; "+Q,"r","Moins de protections pour les salarié·es, et des heures supplémentaires moins payées");
 A("services","400 000 à 450 000 postes publics en moins sur le quinquennat, en ne remplaçant pas les départs, « à commencer par les fonctions administratives » ; la moitié des 1 200 agences et opérateurs de l'État supprimée par ordonnances ; recrutement par contrat hors fonctions régaliennes ; 450 000 agents déplacés des bureaux vers le terrain ; des démarches simplifiées, avec des papiers fournis une seule fois et des aides versées automatiquement","BFMTV et Le Figaro, 22 nov. 2026, via le site de Nouvelle Énergie ; "+P,"r","Moins d'agents publics, même si les démarches seraient plus simples");
 A("retraites","Âge légal à 65 ans, en attendant une réforme plus large ; un système mixte : sur 27 points de cotisation, 24 resteraient en répartition et 3 iraient à la capitalisation, et les autres régimes y passeraient peu à peu, jusqu'à environ 40 % des dépenses de retraite (116 Md€) ; une pension de base pour tous dès 65 ans, sans condition, complétée par un minimum vieillesse de 1 000 € par mois (il est déjà de 1 043,59 € pour une personne seule en 2026)","BFMTV et Le Figaro, 22 nov. 2026, et programme, via le site de Nouvelle Énergie ; Moneyvox (minimum vieillesse 2026)","r","Travailler plus longtemps pour tous ; une partie des pensions dépendrait des marchés financiers");
 A("sante","Deux fois plus d'étudiant·es en médecine d'ici 2030 ; une maison de santé dans chaque canton ; des soins mieux remboursés là où les médecins manquent ; une stratégie nationale de santé mentale ; des bilans de santé obligatoires à des âges clés ; les agences régionales de santé supprimées ; la Sécurité sociale mise en concurrence sur le modèle des Pays-Bas, avec un panier de soins obligatoire ; une carte Vitale biométrique contre la fraude","Programme santé de Nouvelle Énergie (via votons-2027.fr) ; discours de La Gagne, 29 août 2026","o","Plus de médecins et de prévention ; la mise en concurrence de la Sécurité sociale, sans détail sur qui paierait quoi, changerait tout le système");
 A("pompiers","Une loi pour répartir les interventions entre pompiers (Sdis) et Samu selon un seul critère : le type d'urgence",P,"g","Clarifie qui fait quoi ; pas assez pour évaluer l'effet sur les secours");
 A("handicap","Des droits accordés à vie quand un handicap est reconnu comme définitif, sans dossier à renouveler ; plus d'obligation de se déplacer pour les personnes lourdement handicapées : le service vient à elles ou tout se fait en ligne ; des aides versées automatiquement. Il veut aussi regrouper « l'ensemble des aides » en une allocation unique plafonnée, sans dire si l'allocation aux adultes handicapés en ferait partie",P+" ; "+SR,"v","Moins de démarches et des droits plus stables ; reste à savoir ce que deviendrait l'AAH");
 A("santenv","Ramener « sans délai » à 5 mètres la distance sans pesticides près des habitations, au nom des « standards européens » (elle est aujourd'hui de 5, 10 ou 20 mètres selon les cultures et la dangerosité des produits) ; supprimer le conseil obligatoire sur l'usage des pesticides et la séparation entre leur vente et ce conseil, ce que la loi Duplomb de 2025 a déjà en grande partie fait ; rejeter le principe de précaution",P+" ; Assemblée nationale (distances actuelles) ; Pleinchamp (loi Duplomb)","r","Moins de protection des riverain·es face aux pesticides");
 A("climat","Le nucléaire en priorité : réacteurs prolongés jusqu'à 60 ans, nouveaux EPR, mini-réacteurs ; faire rentrer dans le « droit commun » les énergies renouvelables, aujourd'hui « dérogatoires aux prix du marché et aux règles d'urbanisme », et consacrer l'argent économisé au nucléaire ; une fiscalité écologique sans hausse globale, reversée aux perdant·es ; remplacer l'interdiction de louer les « passoires thermiques » par un bonus-malus ; captage du carbone et hydrogène","Programme de Nouvelle Énergie, axe « Générer un renouveau civique » ; votons-2027.fr","o","Électricité bas carbone grâce au nucléaire, mais moins de soutien aux renouvelables et à la rénovation des logements loués ; selon RTE, la neutralité carbone est impossible sans développer fortement les renouvelables");
 A("education","Libre choix de l'école avec un « chèque-éducation » : le même financement public, que la famille choisisse le public ou le privé sous contrat ; fin de la carte scolaire en trois ans ; des écoles autonomes, libres de recruter et de refuser les élèves qui perturbent la classe ; un certificat de fin de primaire pour entrer au collège ; +20 % de salaire en cinq ans pour les enseignant·es, sous conditions ; des enseignant·es recruté·es par contrat ; Parcoursup supprimé","Programme éducation de Nouvelle Énergie (via votons-2027.fr)","o","Enseignant·es mieux payé·es, mais écoles mises en concurrence : en Suède, ce modèle a accru la ségrégation scolaire, selon l'OCDE");
 A("jeunesse","Parcoursup remplacé par une affectation selon les résultats scolaires, et l'université ouverte à toutes et tous dans les filières sans limite de places ; l'apprentissage et les lycées professionnels renforcés ; des internats et des externats d'excellence ; la majorité pénale abaissée à 16 ans",P,"o","Des voies d'excellence et d'apprentissage, mais une justice plus dure pour les 16-18 ans");
 A("sport","Plus de certificat médical pour les loisirs sportifs sans risque particulier, et des certificats sportifs entièrement numériques","Programme santé de Nouvelle Énergie (via votons-2027.fr)","v","Moins de démarches pour faire du sport, et du temps de médecin libéré");
 A("culture","Une éducation artistique et culturelle tout au long de la scolarité, autour d'un répertoire national des grandes œuvres ; plus de littérature française, de langues anciennes et d'histoire à l'école ; aucune mesure sur le budget de la culture ou l'intermittence","Programme éducation de Nouvelle Énergie (via votons-2027.fr)","v","Plus d'art et de culture pour tous les élèves");
 A("famille","Déplafonner le quotient familial ; verser automatiquement les petites aides familiales et les bourses ; confier l'accueil des 1-6 ans aux communes ; retirer le logement social et les aides sociales « aux délinquants et aux familles qui les hébergent »",P+" ; "+SR,"o","Le déplafonnement du quotient familial profite surtout aux familles aisées ; retirer les aides à une famille pénaliserait tout le foyer, enfants compris");
 A("justice","Budget de la justice porté vers la moyenne européenne, deux fois plus de procureur·es ; fin des réductions de peine automatiques, peines planchers, 20 000 places de prison, « vraie perpétuité » ; majorité pénale à 16 ans, excuse de minorité inversée et comparution immédiate dès 13 ans ; rétablir la « responsabilité des magistrats » et interdire le Syndicat de la magistrature",P+" ; "+SR+" ; "+Q,"r","Plus de moyens, mais moins de garanties pour les mineur·es et moins d'indépendance pour les juges");
 A("egalite",N,P,"g");
 A("discrim","Les aides sociales non contributives réservées aux personnes étrangères installées régulièrement depuis au moins cinq ans ; fin de l'automaticité du droit du sol ; l'aide médicale d'État remplacée par une aide d'urgence limitée aux soins vitaux ; interdire le voile à l'université",P,"r","Discrimine selon la nationalité ; l'interdiction du voile à l'université vise une seule religion");
 A("laicite","Interdire les signes religieux « ostentatoires » à l'université, sur les plages et pour les parents qui accompagnent les sorties scolaires ; plus de dérogations religieuses pour les examens et les rendez-vous médicaux ; contrôler toutes les mosquées et fermer celles « à risque » ; dissoudre les réseaux des Frères musulmans et des salafistes ; expulser les imams étrangers qui prêchent la haine",Q+" (textes de 2020 et 2021 repris dans son livre « Ainsi va la France »)","r","Restreindrait la liberté religieuse des usagers, pas seulement celle des agents publics");
 A("securite","Un plan de dix ans pour les moyens de la police nationale ; un secrétariat d'État à la Sécurité intérieure ; au moins 50 % du temps des forces de l'ordre sur le terrain, contre 37 % ; des polices municipales armées dans les communes volontaires, avec plus de pouvoirs ; des cellules antidrogue sous l'autorité du préfet ; interdire les Frères musulmans","Programme sécurité de Nouvelle Énergie (via votons-2027.fr)","o","Plus de présence policière sur le terrain ; effet débattu");
 A("logement","Supprimer l'obligation de logements sociaux de la loi SRU (le programme parle aussi de quotas négociés par intercommunalité) ; décentraliser l'objectif de « zéro artificialisation nette » des sols ; remplacer l'interdiction de louer les « passoires thermiques » par un bonus-malus et revoir le diagnostic énergétique ; simplifier les permis de construire ; retirer le logement social « aux délinquants et aux familles qui les hébergent »",SR+" ; "+P,"o","Construire plus simplement, mais moins d'obligations de logements sociaux, et des passoires thermiques à nouveau louables");
 A("transports","Investir dans les routes, le rail et la fibre pour les zones isolées ; suspendre temporairement les certificats d'économies d'énergie pour faire baisser le prix du carburant (22 sept. 2026)",P+" ; "+Q,"o","Carburant moins cher, de 7 à 17 centimes par litre selon les estimations, mais moins d'aides à la rénovation et aux voitures électriques, que financent ces certificats");
 A("agri","Nouvelles techniques génomiques autorisées ; un usage des pesticides fondé sur la science ; des retenues d'eau autorisées plus vite (procédure de 12 mois) ; le carbone stocké dans les sols et les forêts payé aux agriculteur·rices ; une PAC tournée vers la production ; les produits importés soumis aux mêmes normes ; un statut agricole unique, tourisme rural compris","Programme de Nouvelle Énergie et carnet « Agriculture », juin 2026","o","Plus de revenus et moins de contraintes pour les agriculteur·rices, mais des effets sanitaires et environnementaux débattus");
 A("territoires","Trois niveaux seulement : l'État, 40 à 50 « provinces » à la place des départements et des régions, et les communes, après un référendum constitutionnel ; la plupart des compétences de l'État transférées aux collectivités, avec le pouvoir de prendre leurs propres règles d'application ; chaque zone rurale à moins de 20 minutes d'une ville moyenne","Programme de Nouvelle Énergie, axe « Générer un renouveau civique »","n");
 A("mer",N,P,"g");
 A("outremer","Des équipes spéciales contre le trafic de drogue dans les outre-mer","Programme sécurité de Nouvelle Énergie (via votons-2027.fr)","g","Une seule mesure : pas assez pour évaluer l'effet");
 A("animaux","Suspendre les règles françaises de bien-être animal plus strictes que les règles européennes, tant que les autres pays ne les appliquent pas, comme le sexage des œufs qui évite d'éliminer les poussins mâles","Programme Europe de Nouvelle Énergie (via votons-2027.fr)","n");
 A("numerique","« Dites-le-nous une fois » : les administrations partagent les papiers déjà fournis ; un coffre-fort numérique pour les documents ; l'intelligence artificielle pour repérer les dossiers urgents ; la fibre ou le satellite pour les zones isolées",P,"n");
 A("tpe","Toute entreprise nouvelle exonérée de cotisation foncière (CFE) et de cotisations Urssaf pendant douze mois ; plus de charges patronales pour l'emploi à domicile payé au Smic ; moins d'obligations pour les petites entreprises (rapports de durabilité, cartographie des risques) ; transmettre une entreprise sans droits de succession ; fin de l'obligation d'informer les salarié·es avant la vente de leur entreprise (loi Hamon)",P+" ; discours de Benfeld, 25 sept. 2026","v","Moins de charges et de formalités pour les petites entreprises ; les salarié·es seraient moins informé·es d'une vente");
 A("groupes","Impôts de production divisés par deux, de 2 % à 1 % du PIB ; suppression de la C3S et de la CVAE (11,5 Md€) ; contrat de travail unique ; heures supplémentaires majorées de 10 % par défaut ; pas de règles de durabilité plus strictes en France que dans l'Union européenne",P,"r","Moins de recettes publiques et moins de protections pour les salarié·es");
 A("commerce","Obliger les produits importés à respecter les mêmes normes que les produits européens (« clauses miroirs ») ; ne plus ajouter en France des règles plus strictes que celles de l'Union européenne ; une préférence européenne pour les produits agricoles ; des clauses de sauvegarde, que la France pourrait déclencher seule","Programme Europe de Nouvelle Énergie (via votons-2027.fr)","n");
 A("immigration","Diviser par huit les titres de séjour délivrés ; revenir sur l'accord franco-algérien de 1968 ; des demandes d'asile déposées dans les consulats, à l'étranger ; regroupement familial sous conditions de ressources et de tests d'intégration ; rétention jusqu'à 24 mois ; délit de séjour irrégulier ; aucune régularisation après une entrée illégale ; expulser les personnes étrangères condamnées pour délits graves ou fichées S ; primauté du droit français sur les juges européens, et sortie de la CEDH « en dernier recours »","Programme immigration de Nouvelle Énergie (via votons-2027.fr)","r","Restreint fortement des droits");
 A("europe","Un « traité de démocratisation » de l'Union européenne, et un référendum en cas de blocage ; fin des règles françaises plus strictes que les règles européennes ; une PAC tournée vers la production ; aucune mesure relevée sur la défense européenne","Programme Europe de Nouvelle Énergie (via votons-2027.fr)","n");
 A("monde","Hausse du budget de la défense, sans chiffre ; pouvoir tenir un conflit long, au-delà de trois semaines ; un système d'avion de combat national ; reconstruire l'industrie d'armement et les capacités spatiales ; aider l'Ukraine en produisant et en livrant des armes, car « l'intérêt de la France c'est que la Russie ne gagne pas cette guerre » (2024)",Q+" (défense ; Ukraine)","n");
 const miss=THEMES.filter(t=>!POS[t.id].lisnard||POS[t.id].lisnard[2]==="x").map(t=>t.id);
 if(miss.length)console.warn("Lisnard : thèmes non remplis",miss);
}

/* ---- Profil, thermomètre démocratique, leviers ---- */
PROFILS.lisnard.why="Autoritarisme : primauté du droit français sur les juges européens en matière d'immigration, inscrite dans la Constitution, et sortie de la CEDH « en dernier recours » ; retour sur les « prérogatives » du Conseil constitutionnel ; interdiction du Syndicat de la magistrature. Économie libérale : au moins 200 milliards d'euros d'économies par an en fin de mandat, 400 000 à 450 000 postes publics en moins, retraite à 65 ans avec une part de capitalisation, fin de l'IFI et des droits de succession entre parents et enfants. Discriminations : aides non contributives réservées aux personnes étrangères installées régulièrement depuis cinq ans, fin de l'automaticité du droit du sol, aide médicale d'État remplacée par une aide d'urgence.";
DEMO.lisnard={l:"r",why:"Il veut inscrire dans la Constitution la primauté du droit français en matière d'immigration, pour que les décisions de la Cour européenne des droits de l'homme et de la Cour de justice de l'Union européenne contraires à l'intérêt national ne s'appliquent plus, et sortir de la Convention européenne des droits de l'homme « en dernier recours ». Il veut aussi « revenir sur les prérogatives que s'octroie le Conseil constitutionnel, notamment en matière de censure de la Loi », sans dire comment. Les juges qui protègent les droits fondamentaux n'auraient plus le dernier mot. S'y ajoutent une réforme de l'État par ordonnances, demandée dans les 30 premiers jours, des directeurs d'administration révocables et l'interdiction du Syndicat de la magistrature. À l'inverse, il veut rendre praticable le référendum d'initiative partagée, sur le modèle suisse.",
 u:[["Discours de Saint-Raphaël, 3 juill. 2026",SRC.neStR],["Immigration (votons-2027.fr)",SRC.votonsLisnardImm],["Magistrats (Nouvelle Énergie)",SRC.neMag],["Référendums (Nouvelle Énergie)",SRC.neRef]]};
{const nz=x=>x.replace(/\u00a0/g,' '),row=n=>DEMOP.who.find(r=>nz(r[0])===n);
 const set=(n,txt)=>{const r=row(n);if(!r){console.warn("DEMOP : ligne introuvable",n);return}const e=r[1].find(x=>x[0]==="lisnard");if(txt===null){r[1]=r[1].filter(x=>x[0]!=="lisnard");return}if(e)e[1]=txt;else r[1].push(["lisnard",txt])};
 set("Le pouvoir de décider des citoyen·nes","référendum d'initiative partagée rendu praticable, sur le modèle suisse ; référendum de l'article 11 élargi");
 set("Le pouvoir du Parlement","réformer l'État par ordonnances, demandées dans les 30 premiers jours, dont la suppression de la moitié des agences publiques");
 set("Les juges","« revenir sur les prérogatives » du Conseil constitutionnel ; droit français au-dessus des juges européens sur l'immigration ; Syndicat de la magistrature interdit");
 set("Le président",null);
}

/* ---- Calculateur « Ce que ça change pour vous » ---- */
{const E=id=>EFFETS.find(e=>e.id===id),S="Programme Nouvelle Énergie",set=(id,v)=>{const e=E(id);if(e)e.c.lisnard=v};
 set("smic",["m","Promesse d'environ 10 % de salaire net en plus, par moins de cotisations (250 € pour 2 500 €) et une CSG plus basse, alignée sur celle des retraité·es et autres inactif·ves ; mais heures supplémentaires majorées de 10 % par défaut, au lieu de 25 %, et contrat de travail unique",null,"Nouvelle Énergie, juill.-nov. 2026"]);
 set("futur",["p","Départ à 65 ans ; sur 27 points de cotisation, 3 iraient à une retraite par capitalisation obligatoire",null,"Nouvelle Énergie ; BFMTV et Le Figaro, 22 nov. 2026"]);
 set("retraite",["m","Une pension de base pour tous dès 65 ans, complétée par un minimum vieillesse de 1 000 € par mois (il est déjà de 1 043,59 € en 2026) ; une partie de l'indexation des pensions pourrait être supprimée plus tard, sauf pour les retraité·es en très grande difficulté",null,"Nouvelle Énergie, nov. 2026"]);
 set("chomage",["m","Aides versées automatiquement quand l'administration peut vérifier les droits ; une allocation unique plafonnée à un pourcentage du Smic ; allocations chômage dégressives ; une aide à l'employeur pour embaucher les allocataires du RSA depuis plus de deux ans",null,"Nouvelle Énergie, 2024-2026"]);
 set("aah",["m","Droits accordés à vie quand le handicap est reconnu comme définitif, et plus besoin de se déplacer ; mais il veut regrouper « l'ensemble des aides » dans une allocation unique plafonnée, sans dire si l'AAH en ferait partie",null,"Nouvelle Énergie, 2026"]);
 set("etudiant",["m","Parcoursup remplacé par une affectation selon les résultats scolaires, avec accès libre aux filières sans limite de places ; deux fois plus d'étudiant·es en médecine d'ici 2030",null,S]);
 set("parent",["m","Quotient familial déplafonné, surtout utile aux familles aisées ; petites aides familiales et bourses versées automatiquement ; libre choix de l'école avec un chèque-éducation ; aides sociales retirées aux familles qui hébergent un délinquant",null,S+" ; discours du 3 juill. 2026"]);
 set("fonction",["p","400 000 à 450 000 postes publics en moins sur le quinquennat, en ne remplaçant pas les départs ; la moitié des agences supprimée ; recrutement par contrat hors fonctions régaliennes",null,"Nouvelle Énergie, nov. 2026"]);
 set("auto",["g","Toute entreprise nouvelle exonérée de cotisation foncière et de cotisations Urssaf pendant douze mois, puis cotisations calculées sur le revenu réellement gagné",null,S]);
 set("tpe",["g","Exonération de CFE et de cotisations Urssaf la première année ; impôts de production divisés par deux ; moins d'obligations pour les petites entreprises ; transmission d'entreprise sans droits de succession. La baisse des impôts de production profite surtout aux entreprises moyennes et grandes.",null,S]);
 set("agri_petit",["m","Retenues d'eau autorisées plus vite ; le carbone stocké dans les sols payé aux agriculteur·rices ; nouvelles techniques génomiques ; une PAC tournée vers la production et l'export",null,S]);
 set("agri_grand",["g","Retenues d'eau autorisées plus vite ; nouvelles techniques génomiques ; pesticides autorisés plus près des habitations ; une PAC tournée vers la production et l'export",null,S]);
 set("ecolo",["m","Nucléaire en priorité (60 ans, EPR, mini-réacteurs) ; mais énergies renouvelables ramenées au « droit commun », passoires thermiques à nouveau louables avec un bonus-malus, principe de précaution rejeté, pesticides autorisés plus près des habitations",null,S]);
 set("resident",["p","Aides non contributives seulement après cinq ans de résidence régulière ; aide médicale d'État remplacée par une aide d'urgence ; titres de séjour divisés par huit ; regroupement familial sous conditions de ressources et de tests ; délit de séjour irrégulier",null,S]);
 const R=(o,a,b)=>{const t=o.d.replace(/\u00a0/g,' ');if(t.indexOf(a)<0){console.warn("EBREF : texte introuvable",a);return}o.d=t.replace(a,b)};
 R(EBREF.futur,"Aller vers 65 ans avec 45 annuités (Philippe)","Aller vers 65 ans (Philippe, avec 45 annuités ; Lisnard)");
 R(EBREF.fonction,"statut aligné sur le privé (Lisnard)","400 000 à 450 000, avec un recrutement par contrat (Lisnard)");
 R(EBREF.chomage,"charges patronales négatives pour embaucher des allocataires du RSA (Lisnard).","charges patronales négatives pour embaucher des allocataires du RSA et allocations dégressives, mais aussi aides versées automatiquement quand les droits sont vérifiables (Lisnard).");
}

/* ---- Fiches « En savoir plus » : lignes de David Lisnard ---- */
{const F=id=>FICHES.find(f=>f.id===id),row=(f,txt1,txt2)=>{if(!f||!f.cmp){console.warn("Fiche sans tableau",f&&f.id);return}const r=f.cmp.find(x=>x[0]==="lisnard");if(r){r[1]=txt1;r[2]=txt2}else console.warn("Ligne Lisnard absente",f.id)};
 row(F("smic"),"Pas de mesure sur le Smic","Il promet environ 10 % de salaire net en plus en baissant les cotisations, et veut que le plus bas salaire à temps plein rapporte au moins 500 € de plus que le plus haut revenu d'assistance, avec une allocation unique plafonnée à un pourcentage du Smic.");
 row(F("fortune"),"Supprimer l'impôt sur la fortune immobilière","Il veut supprimer l'IFI et les droits de succession entre parents et enfants (10 nov. 2026), ainsi que deux impôts de production des entreprises (C3S, CVAE).");
 row(F("constituante"),"Moins de pouvoir pour les juges","Il veut « revenir sur les prérogatives que s'octroie le Conseil constitutionnel, notamment en matière de censure de la Loi », sans dire comment, et inscrire dans la Constitution la primauté du droit français sur les juges européens en matière d'immigration. Il veut aussi élargir le référendum de l'article 11 et rendre praticable le référendum d'initiative partagée.");
 row(F("aides"),"Fraude sociale ; aides versées automatiquement","Contre la fraude : une carte Vitale biométrique et un contrôle automatisé des actes de soins et des arrêts de travail. Pour que les personnes qui ont droit à une aide la touchent : verser automatiquement toute prestation dont l'administration peut vérifier les conditions, sans demande chaque année. Pour les entreprises : une aide à l'embauche des allocataires du RSA depuis plus de deux ans.");
 const c=F("constituante");if(c){const a=c.ailleurs.find(x=>typeof x[5]==="string"&&/référendum contre les censures/.test(x[5]));if(!a)console.warn("Constituante : exemple introuvable");else a[5]="Proche de « censurer la censure » (Retailleau) et de la volonté de David Lisnard de « revenir sur les prérogatives » du Conseil constitutionnel : le pouvoir politique aurait le dernier mot sur les juges.";}
 const ai=F("aides");if(ai&&ai.eco&&ai.eco[0])ai.eco[0][1]+=" À droite, David Lisnard propose aussi de verser automatiquement les aides dont l'administration peut vérifier les conditions.";
}

/* ---- Budget : recettes, économies et solde ---- */
Object.assign(SRC,{
 insee25:"https://www.insee.fr/fr/statistiques/documentation/annexe_ir_prov_apu--20260326.pdf",
 rgpp150:"https://questions.assemblee-nationale.fr/dyn/13/questions/QANR5L13QE79669.pdf",
 canada45:"https://bac-lac.wayback.archive-it.org/web/20071116161727/http://dsp-psd.tpsgc.gc.ca/Collection-R/LoPBdP/BP-f/bp400-f.pdf",
 drees445:"https://www.drees.solidarites-sante.gouv.fr/sites/default/files/er445.pdf",
 ifn17:"https://www.ifn.se:443/media/czso1gad/wp1143.pdf",
 suedePBS:"https://www.pbs.org/newshour/education/is-sweden-proof-that-school-choice-doesnt-improve-education",
 qe830:"https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE830.pdf",
 solConst:"https://www.maire-info.com/mayotte/durcissement-du-droit-du-sol-a-mayotte-le-dispositif-reglementaire-est-a-present-complet-article-30760"
});
BUD.lisnard={r:-160,rl:"Recettes en moins en fin de mandat : 120 Md€ de cotisations et 40 Md€ d'impôts de production ; la fin de l'IFI, des droits de succession entre parents et enfants et la baisse de CSG ne sont pas chiffrées",
 d:-200,dl:"Économies par an en fin de mandat",
 sTxt:"Solde : au plus +40 Md€ par an pour réduire le déficit et la dette, si les 200 Md€ d'économies sont atteints ; une partie doit aussi financer la modernisation de l'État",
 n:"Chiffrage de son équipe (discours de Saint-Raphaël, 3 juill. 2026) : 80 Md€ d'économies la première année, au moins 200 Md€ par an en fin de mandat. Pour comparer, le déficit public était de 152,5 Md€ en 2025 (Insee)."};

/* ---- Fiches « En savoir plus » : les précédents des grandes mesures, pour toutes les candidatures qui les portent ---- */
FICHES.push(
{id:"fonctionnaires",s:"moins de fonctionnaires",t:"Moins de fonctionnaires : qu'est-ce que ça change ?",theme:"services",themes:["services"],
 who:["attal","philippe","lisnard"],
 kid:["Les agent·es publics travaillent pour l'État (écoles, police, impôts…), pour les collectivités et dans les hôpitaux.",
  "Réduire leur nombre fait baisser la dépense publique, mais il faut choisir quels services font moins, ou autrement.",
  "Les propositions vont de 100 000 postes en moins (Gabriel Attal) à 250 000 (Édouard Philippe), et de 400 000 à 450 000 (David Lisnard)."],
 kidSrc:[["Acteurs publics (Attal)",SRC.attal100k],["Public Sénat (Philippe)",SRC.philippe250k],["Nouvelle Énergie (Lisnard)",SRC.neFonc]],
 ctx:[["Pourquoi le sujet revient","En 2025, les dépenses publiques représentent 57,2 % de la richesse produite en France, selon l'Insee. Le nombre d'agent·es est l'un des leviers les plus cités pour les réduire, avec les aides sociales, les retraites et les aides aux entreprises."]],
 ctxSrc:[["Insee, mars 2026",SRC.insee25]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","Un État plus léger coûte moins cher, laisse plus d'argent aux ménages et aux entreprises, et oblige à simplifier."],
  ["Ce que disent les critiques","Moins d'agent·es, c'est souvent moins de services : guichets fermés, délais plus longs. Et les économies sont plus faibles qu'annoncé quand une partie est rendue aux agent·es qui restent, ou que les missions passent au privé."],
  ["Ce qui fait la différence","Quels métiers sont concernés, à quel rythme, et ce que deviennent les missions."]],
 kl:{etat:"Réduire le nombre d'agent·es",agences:"Supprimer des agences"},
 ailleurs:[
  ["France, 2008-2012","L'État ne remplace qu'un départ à la retraite sur deux : environ 150 000 postes sont supprimés. La moitié des économies est rendue aux agent·es qui restent, par des mesures salariales.","Assemblée nationale, réponse du gouvernement",SRC.rgpp150,"etat"],
  ["France, le bilan","En 2012, les inspections chargées du bilan jugent la méthode trop rapide, imposée sans dialogue, avec une gestion des personnels qui n'a pas suivi. En 2023, un rapport de l'Assemblée nationale lui reconnaît des résultats budgétaires réels, mais une méthode inadaptée.","Assemblée nationale, 2013 et 2023",SRC.rgpp12,"etat"],
  ["Canada, 1995-1998","L'examen des programmes fédéraux, qui réduit fortement les dépenses, doit supprimer environ 45 000 emplois dans l'administration fédérale.","Bibliothèque du Parlement du Canada",SRC.canada45,"etat"],
  ["Royaume-Uni, 2010-2014","283 organismes publics sont supprimés ou fusionnés ; leurs dépenses de fonctionnement baissent de 723 millions de livres en 2012-2013 par rapport à 2010-2011. La Cour des comptes britannique n'a pas pu dire quelle part venait vraiment de la réforme, et elle avait averti que le coût des suppressions était sous-estimé.","Institute for Government, 2014 ; Public Finance, 2012",SRC.quangoIfG,"agences",null,["lisnard"]]],
 carry:{attal:"etat",philippe:"etat",lisnard:1}},
{id:"ecole",s:"le libre choix de l'école",t:"Libre choix de l'école : que donne le chèque-éducation ?",theme:"education",themes:["education"],
 who:["lisnard"],
 kid:["En France, chaque élève est affecté·e à une école publique selon son adresse : c'est la carte scolaire. Les familles peuvent aussi choisir le privé sous contrat, dont l'État paie les enseignant·es.",
  "Avec un chèque-éducation, l'argent public suit l'élève : la famille reçoit le même financement, qu'elle choisisse le public ou le privé.",
  "David Lisnard le propose, avec la fin de la carte scolaire en trois ans et des écoles libres de recruter et de refuser des élèves."],
 kidSrc:[["Programme de David Lisnard (votons-2027.fr)",SRC.vLisEdu]],
 ctx:[["Ce que regarde la recherche","Deux choses : le niveau des élèves, et le mélange social dans les écoles. La concurrence peut pousser des écoles à s'améliorer ; mais quand les familles choisissent, ce sont souvent les mieux informées qui choisissent le plus, et les élèves en difficulté peuvent se retrouver entre eux. Tout dépend des règles : l'école peut-elle choisir ses élèves, demander de l'argent en plus, et comment contrôle-t-on les notes ?"]],
 ctxSrc:[["OCDE, 2019",SRC.suedeEcole],["IFN, 2017",SRC.ifn17]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","La liberté des familles, et des écoles poussées à faire mieux pour attirer des élèves."],
  ["Ce que disent les critiques","Plus de ségrégation scolaire : les familles les mieux informées partent, et les écoles des quartiers populaires perdent leurs bons élèves."],
  ["Ce qui fait la différence","Si l'école peut choisir ses élèves, si elle peut faire payer un supplément, et comment on évite que les notes gonflent pour attirer les familles."]],
 ailleurs:[
  ["Suède, depuis 1992","Chaque famille choisit son école, publique ou privée, et l'argent public suit l'élève. Les résultats des élèves baissent ensuite pendant deux décennies ; selon l'OCDE (2019), les défauts de la réforme y ont probablement contribué, et ce modèle de concurrence et de choix accroît la ségrégation scolaire.","OCDE, 2019",SRC.suedeEcole],
  ["Suède, depuis 2015","Les résultats remontent, jusqu'à revenir près de la moyenne de l'OCDE, mais restent loin de leur niveau d'avant. Des chercheurs relèvent aussi des notes qui ont gonflé plus vite que le niveau réel des élèves.","OCDE, 2019 ; PBS ; IFN, 2017",SRC.suedePBS]],
 carry:{lisnard:1}},
{id:"peines",s:"des peines plus dures",t:"Des peines plus dures : qu'est-ce que ça change ?",theme:"justice",themes:["justice"],
 who:["lisnard","philippe","lepen","attal","retailleau"],
 kid:["Aujourd'hui, le juge choisit la peine selon les faits et la personne : c'est l'individualisation des peines.",
  "Les peines planchers imposent une peine minimale aux récidivistes : David Lisnard, Édouard Philippe et Marine Le Pen veulent les rétablir.",
  "Pour les mineur·es, la Constitution impose de rechercher d'abord leur éducation : en juin 2025, le Conseil constitutionnel a censuré une grande partie de la loi Attal qui durcissait leur justice."],
 kidSrc:[["Institut des politiques publiques, 2024",SRC.plancherIPP],["Lextenso, juin 2025",SRC.attalLex]],
 ctx:[["Ce qui dissuade vraiment","Le ministère de la Justice le rappelait en 2013 : la sévérité de la peine dissuade moins que la certitude d'être sanctionné. Le débat porte donc aussi sur les moyens de la justice : juger vite, et faire exécuter les peines."]],
 ctxSrc:[["Assemblée nationale, réponse du gouvernement, 2013",SRC.qe830]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","Protéger la société en écartant plus longtemps les récidivistes, et rendre la sanction plus sûre et plus rapide."],
  ["Ce que disent les critiques","Plus de personnes en prison, ce qui coûte cher et peut favoriser la récidive ; des juges qui ne peuvent plus adapter la peine à la personne."],
  ["Ce qui fait la différence","Qui est visé, si le juge peut encore déroger, et les moyens donnés pour juger vite et faire exécuter les peines."]],
 kl:{planchers:"Des peines minimales pour les récidivistes",mineurs:"Juger les mineur·es plus durement",parents:"Sanctionner les parents"},
 ailleurs:[
  ["France, 2007-2014","Des peines minimales pour les récidivistes. Selon l'Institut des politiques publiques (2024), aucun effet dissuasif à court terme ; les personnes condamnées récidivent ensuite un peu moins pour des délits semblables, d'environ 10 %, mais pas pour les autres.","Institut des politiques publiques, 2024",SRC.plancherIPP,"planchers",null,["lisnard","philippe","lepen"]],
  ["France, le coût","Les peines des récidivistes ont presque doublé, ce qui a ajouté environ 4 000 personnes en prison, pour au moins 146 millions d'euros par an.","Institut des politiques publiques, 2024",SRC.plancherIPP,"planchers",null,["lisnard","philippe","lepen"]],
  ["France, jusqu'en 1906","La majorité pénale était fixée à 16 ans ; une loi l'a portée à 18 ans en 1906.","vie-publique.fr",SRC.maj1906,"mineurs",null,["lisnard","attal"]],
  ["France, juin 2025","Le Conseil constitutionnel censure une grande partie de la loi Attal, dont la comparution immédiate dès 16 ans et l'inversion de l'excuse de minorité : elle ne respectait pas l'exigence de rechercher d'abord l'éducation des mineur·es.","Lextenso ; LCP",SRC.attalLCP,"mineurs",null,["lisnard","attal"]],
  ["France, 2011-2013","La loi Ciotti permet de suspendre une part des allocations familiales des parents d'élèves trop souvent absent·es : 949 familles sont concernées entre janvier 2011 et août 2012. Jugée injuste et inefficace par le gouvernement suivant, elle est abrogée en 2013 ; ses défenseurs y voyaient une menace dissuasive, utile même si elle servait rarement.","Assemblée nationale ; Maire-info",SRC.ciotti12,"parents",null,["lisnard","retailleau"]]],
 carry:{lisnard:1,philippe:1,lepen:1,attal:1,retailleau:1}},
{id:"secu",s:"la Sécu mise en concurrence",t:"Mettre l'assurance maladie en concurrence : l'exemple des Pays-Bas",theme:"sante",themes:["sante"],
 who:["lisnard"],
 kid:["En France, l'Assurance maladie publique rembourse une partie des soins, et les mutuelles complètent.",
  "Aux Pays-Bas, depuis 2006, chaque habitant·e choisit son assureur, qui doit accepter tout le monde pour un panier de soins fixé par l'État.",
  "David Lisnard veut mettre la Sécurité sociale en concurrence sur ce modèle, sans dire encore qui paierait quoi."],
 kidSrc:[["Sénat, législation comparée, mai 2024",SRC.nlSenat],["Nouvelle Énergie",SRC.neSecu]],
 ctx:[["Une concurrence toujours encadrée","Les pays qui ont introduit de la concurrence entre caisses ou assureurs, comme les Pays-Bas, l'Allemagne ou la Suisse, ne l'ont pas laissée jouer librement : ils ont fixé des règles pour empêcher les assureurs de choisir les personnes les moins malades."]],
 ctxSrc:[["Drees",SRC.drees445]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","La concurrence pousse les assureurs à mieux gérer et à négocier les prix des soins ; chacun·e choisit son organisme."],
  ["Ce que disent les critiques","Une prime à payer par personne, une franchise, des frais de publicité et de gestion, et un marché qui se concentre entre quelques groupes."],
  ["Ce qui fait la différence","Qui fixe le panier de soins, qui paie la prime, et quelle aide pour les revenus modestes."]],
 ailleurs:[
  ["Pays-Bas, depuis 2006","Chaque adulte paie une prime à son assureur, en moyenne environ 1 750 € par an en 2024, et une franchise de 385 € ; une aide publique en couvre tout ou partie pour les revenus modestes. Les enfants sont assurés sans prime.","Sénat, mai 2024",SRC.nlSenat],
  ["Pays-Bas, le bilan","Quatre groupes assurent 84 % de la population, et les dépenses de santé par habitant y sont parmi les plus élevées de l'Union européenne. Les assuré·es savent souvent mal quels soignant·es sont conventionné·es, et des milliers de psychologues et de psychiatres ne le sont pas, ce qui allonge les attentes.","Sénat, mai 2024",SRC.nlSenat]],
 carry:{lisnard:1}},
{id:"allocunique",s:"une allocation unique",t:"Une allocation unique à la place des aides : qu'est-ce que ça change ?",theme:"salaires",themes:["salaires"],
 who:["lisnard","retailleau"],
 kid:["En France, chaque aide a ses règles et ses démarches : RSA, prime d'activité, aides au logement, allocations familiales…",
  "Les regrouper en une seule doit simplifier les démarches et faire que le travail rapporte toujours plus que l'assistance.",
  "David Lisnard veut une allocation unique plafonnée à un pourcentage du Smic ; Bruno Retailleau, un revenu familial qui fusionne 12 aides, et un revenu d'incitation à l'activité à la place du RSA."],
 kidSrc:[["Nouvelle Énergie (Lisnard)",SRC.neAlloc]],
 ctx:[["Le piège des aides non demandées","Beaucoup de personnes ne demandent pas les aides auxquelles elles ont droit : environ la moitié de celles qui pouvaient toucher la prime d'activité en 2021, selon la Drees. Une aide plus simple, ou versée automatiquement, peut réduire ce non-recours ; un plafond plus bas peut, à l'inverse, réduire ce que touchent certains foyers."]],
 ctxSrc:[["Drees, juillet 2026",SRC.nrPA]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","Moins de paperasse, moins d'erreurs, et un revenu qui augmente toujours quand on travaille plus."],
  ["Ce que disent les critiques","Le montant compte plus que la forme : regrouper en plafonnant peut faire perdre de l'argent à des familles nombreuses, à des personnes handicapées ou à des locataires."],
  ["Ce qui fait la différence","Le niveau du plafond, les aides incluses, et si l'aide est versée automatiquement."]],
 ailleurs:[
  ["Royaume-Uni, l'Universal Credit","Six aides remplacées peu à peu par une seule. En 2018, la Cour des comptes britannique juge que ce n'est pas un bon usage de l'argent public, et que la hausse de l'emploi promise ne pourra sans doute jamais être prouvée.","Cour des comptes britannique (NAO), 2018",SRC.ucNAO],
  ["Royaume-Uni, l'attente","Le premier versement arrive après cinq semaines ; l'association Trussell Trust observe une hausse de 30 % du recours aux banques alimentaires dans les six mois suivant son arrivée dans une zone, contre 12 % ailleurs.","Cour des comptes britannique (NAO), 2018 ; Institut des politiques publiques, 2021",SRC.ucIPP],
  ["France, 2016","Quand la prime d'activité remplace l'ancien « RSA activité », la part des personnes qui ne touchent pas l'aide à laquelle elles ont droit passe d'environ deux tiers (2010) à environ la moitié (2021).","Drees, juillet 2026",SRC.nrPA]],
 carry:{lisnard:1,retailleau:1}},
{id:"droitdusol",s:"le droit du sol",t:"Limiter le droit du sol : qu'est-ce que ça change ?",theme:"discrim",themes:["discrim","immigration"],
 who:["lisnard","retailleau","philippe"],
 kid:["Aujourd'hui, un enfant né en France de parents étrangers devient français à 18 ans, ou plus tôt sur demande, s'il vit en France et y a vécu au moins cinq ans : ce n'est pas automatique à la naissance.",
  "À Mayotte, des conditions en plus existent depuis 2018, durcies en 2025.",
  "David Lisnard veut mettre fin à l'automaticité du droit du sol, Bruno Retailleau le supprimer par référendum, Édouard Philippe le suspendre à Mayotte."],
 kidSrc:[["vie-publique.fr",SRC.mayotte25],["Le Club des juristes (Retailleau)",SRC.retaSol]],
 ctx:[["Ce que dit le droit","Le droit du sol n'est pas inscrit dans la Constitution : une loi peut le modifier, comme à Mayotte. Ses partisan·es y voient un moyen d'intégrer les enfants qui grandissent en France ; ses critiques estiment qu'il rend la nationalité trop facile à obtenir et qu'il attire l'immigration, notamment à Mayotte."]],
 ctxSrc:[["Maire-info, mai 2026",SRC.solConst]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","La nationalité doit se demander et se mériter ; limiter le droit du sol découragerait l'immigration irrégulière."],
  ["Ce que disent les critiques","Des enfants qui ont grandi en France resteraient étrangers dans leur propre pays, ce qui freine leur intégration ; et rien ne prouve que le droit du sol attire les migrations."],
  ["Ce qui fait la différence","Supprimer, ou ajouter des conditions ; pour tous les enfants, ou seulement dans certains territoires ; par une loi, ou en changeant la Constitution."]],
 ailleurs:[
  ["Irlande, 2004","Par référendum, approuvé à 79 %, l'Irlande met fin à l'automaticité : un enfant né dans le pays n'est irlandais d'office que si l'un de ses parents l'est ou a le droit de l'être.","TheJournal.ie, 2018",SRC.irl04],
  ["France, Mayotte, 2018 et 2025","Depuis 2018, un enfant né à Mayotte de parents étrangers ne peut devenir français que si un parent y résidait régulièrement depuis trois mois. Depuis la loi du 12 mai 2025, il faut que les deux parents résident régulièrement en France depuis au moins un an.","vie-publique.fr",SRC.mayotte25]],
 carry:{lisnard:1,retailleau:1,philippe:1}},
{id:"collectivites",s:"moins d'échelons de collectivités",t:"Supprimer un échelon de collectivités : qu'est-ce que ça change ?",theme:"territoires",themes:["territoires","institutions"],
 who:["lisnard","attal"],
 kid:["La France compte plusieurs niveaux d'administration : l'État, les régions, les départements, les intercommunalités et les communes.",
  "Supprimer un niveau doit simplifier et faire des économies, mais ses missions doivent être confiées à quelqu'un d'autre.",
  "David Lisnard veut remplacer les départements et les régions par 40 à 50 provinces ; Gabriel Attal propose un échelon de collectivité en moins."],
 kidSrc:[["Nouvelle Énergie (Lisnard)",SRC.neAxe3],["votons-2027.fr (Attal)",SRC.attalProg]],
 ctx:[["Qui fait quoi aujourd'hui","Les communes s'occupent des écoles maternelles et élémentaires et de l'état civil, les départements de l'aide sociale et des collèges, les régions des lycées, des trains régionaux et du développement économique."]],
 ecoT:"Pour aller plus loin",
 eco:[["Ce que disent les partisans","Moins d'élu·es et de doublons, et des décisions plus simples."],
  ["Ce que disent les critiques","Les économies attendues n'arrivent pas toujours : fusionner coûte cher au début, et les salaires et les aides s'alignent souvent sur le niveau le plus haut."],
  ["Ce qui fait la différence","Qui récupère les missions et le personnel, et si l'État transfère aussi l'argent qui va avec."]],
 ailleurs:[
  ["France, 2016","22 régions fusionnées en 13. Le gouvernement de l'époque annonçait jusqu'à 10 milliards d'euros d'économies à long terme ; trois ans après, la Cour des comptes ne trouve pas les économies annoncées, mais des surcoûts : primes des agent·es et indemnités des élu·es en hausse, aides harmonisées au niveau le plus généreux.","Cour des comptes, 2019 ; Banque des territoires",SRC.regions19]],
 carry:{lisnard:1,attal:1}}
);
{const c=FICHES.find(f=>f.id==="constituante");
 c.ailleurs.push(["Grèce, 1969, et Russie, 2022","Seuls deux pays ont quitté le Conseil de l'Europe et sa Convention des droits de l'homme : la Grèce des colonels, au moment où un rapport l'accusait de torture, revenue en 1974 après la chute de la dictature ; et la Russie, exclue en mars 2022 après l'invasion de l'Ukraine.","Amnesty International ; Völkerrechtsblog ; Toute l'Europe",SRC.grece69,"juges","Proche de la sortie de la Convention « en dernier recours » (Lisnard), ou sans condition (Zemmour).",["lisnard","zemmour"]]);
 c.carry.zemmour="juges";
 const r=FICHES.find(f=>f.id==="relance");
 r.ailleurs.push(["Suède, 1992-1998","Partie de dépenses publiques à 71 % du PIB en 1993, la Suède redresse ses comptes de 1992 à 1995, à 57 % par des économies (allocations chômage et maladie réduites, retraites réformées) et à 43 % par des recettes en plus. Elle revient en excédent en 1998, et se fixe un plafond de dépenses sur trois ans.","Fondation Robert Schuman, 2012",SRC.suede93,"austerite"]);
}

/* ---- Espaces insécables et guillemets dans tout ce qui a été réécrit ---- */
(()=>{const G=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=G(o[i]);return o}if(o&&typeof o==='object'){for(const k of Object.keys(o))o[k]=G(o[k]);return o}return typeof o==='string'&&!/^https?:/.test(o)?o.replace(/« /g,'« ').replace(/ »/g,' »'):o};
 const c=CANDS.find(x=>x.id==="lisnard");
 const objs=[c,EXTRA.lisnard,PROFILS.lisnard,DEMO.lisnard,DEMOP.who,BUD.lisnard,EBREF.futur,EBREF.fonction,EBREF.chomage];
 THEMES.forEach(t=>objs.push(POS[t.id].lisnard));
 EFFETS.forEach(e=>{if(e.c.lisnard)objs.push(e.c.lisnard)});
 ["smic","fortune","constituante","aides","relance","fonctionnaires","ecole","peines","secu","allocunique","droitdusol","collectivites"].forEach(id=>{const f=FICHES.find(x=>x.id===id);if(f){for(const k of ["cmp","eco","ailleurs","kid","ctx","kl"])if(f[k])objs.push(f[k]);if(typeof f.t==="string")f.t=G(NB12(f.t))}});
 objs.forEach(o=>{NBW(o);G(o)});
})();

/* ===== v15 (28 nov. 2026, soir) : page de Selma Labib complétée, sur le modèle de celle de Nathalie Arthaud ===== */
Object.assign(SRC,{
 labibComm:"https://npa-revolutionnaires.org/articles/communique-presidentielle-2027-selma-labib-une-candidature-ouvriere-et-revolutionnaire-soutenue-par-gael-quirante",
 labibHuma:"https://npa-revolutionnaires.org/articles/intervention-de-selma-labib-a-la-fete-de-lhumanite-2026",
 labibJuvin:"https://npa-revolutionnaires.org/articles/reponse-de-selma-labib-a-philippe-juvin-rapporteur-general-de-la-commission-des-finances",
 labibLBB:"https://lyonbondyblog.fr/LBB/selma-labib-cest-nous-qui-produisons-tout-donc-cest-a-nous-de-decider-de-tout-dans-cette-societe/",
 labibMans:"https://npa-revolutionnaires.org/articles/extraits-de-lintervention-de-selma-labib-a-la-fete-du-npa-r-du-mans",
 labibMonde:"https://npa-revolutionnaires.org/articles/dans-le-monde-presidentielle-2027-le-npa-revolutionnaires-presente-une-troisieme-candidature-dextreme-gauche",
 labibLibe:"https://npa-revolutionnaires.org/articles/dans-liberation-passes-de-la-ratp-a-keolis-durant-lete-des-conducteurs-de-bus-franciliens-en-greve-pour-denoncer-lorganisation-du-travail-defaillante",
 labibAFP:"https://www.france24.com/fr/info-en-continu/20261009-on-ne-cherche-pas-un-accord-politique-sur-les-routes-le-npa-en-qu%C3%AAte-de-parrainages",
 labibEuro24:"https://npa-revolutionnaires.org/europeennes2024/nos-candidats/1-selma-labib",
 labibRTL:"https://npa-revolutionnaires.org/articles/sur-rtl-presidentielle-2027-selma-labib-officiellement-candidate-pour-le-npa-revolutionnaires",
 npaRcpn:"https://npa-revolutionnaires.org/articles/le-cpn-du-npa-revolutionnaires-propose-une-campagne-commune-a-lutte-ouvriere-pour-la-presidentielle-de-2027-et-sans-attendre-la-reponse-de-lo-decide-de-se-donner-les-moyens-que-le-npa-r-soit-present",
 npaRlettreLO:"https://npa-revolutionnaires.org/presidentielles-2027-le-npa-r-sengage-dans-une-campagne-ouvriere-et-revolutionnaire/",
 npaRmedef:"https://npa-revolutionnaires.org/articles/lancement-de-la-campagne-presidentielle-devant-le-medef-cest-qui-le-patron",
 npaRcamp:"https://npa-revolutionnaires.org/campagnes-presidentielles",
 npaRe24:"https://npa-revolutionnaires.org/articles/elections-europeennes-2024-le-nouveau-parti-anticapitaliste-npa-presente-la-liste-pour-un-monde-sans-patrons-ni-frontieres-urgence-revolution-conduite-par-sel",
 npaRe24front:"https://npa-revolutionnaires.org/wp-content/uploads/2024/05/240428_4p_europeennes_frontieres.pdf",
 npaRagri:"https://npa-revolutionnaires.org/les-agriculteurs-victimes-du-capitalisme",
 npaRkanaky:"https://npa-revolutionnaires.org/kanaky-accord-historique-ou-en-trompe-loeil/",
 npaRfac:"https://npa-revolutionnaires.org/articles/selection-a-luniversite-les-sans-facs-aussi-font-leur-rentree",
 quiranteCond:"https://www.observatoire-violences.fr/articles/cinq-syndicalistes-de-sud-poste-92-condamnes-pour-avoir-envahi-le-siege-de-la-poste-durant-une-greve",
 empruntsRusses:"https://laviedesidees.fr/Les-emprunts-russes-sur-la-place-de-Paris.html",
 russie97:"https://www.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE29790.pdf",
 grece12:"https://www.letemps.ch/economie/dette-grecque-chiffres",
 detteDet:"https://www.publicsenat.fr/actualites/politique/qui-detient-la-dette-francaise-et-faut-il-sinquieter-de-la-part-detenue-a-letranger",
 ocdeTVA:"https://www.oecd.org/en/publications/consumption-tax-trends-2024_dcd4dd36-en/full-report/component-5.html",
 malaisieGST:"https://www.mof.gov.my/portal/arkib/press/MR2018/July/MR190718.pdf",
 tvaTresor:"https://www.tresor.economie.gouv.fr/Articles/2025/09/25/analyse-de-la-composition-des-recettes-de-tva",
 tvaInsee:"https://www.insee.fr/fr/statistiques/3713290",
 changes1990:"https://www.universalis.fr/encyclopedie/fin-du-controle-des-changes-en-europe/",
 changes1983:"https://www.slate.fr/story/103665/2015-grece-capitaux-1983-france-controlait-changes"
});

/* --- Qui est-ce, parti, équipe, condamnations --- */
SETX("labib",{
 ne:"1995",
 form:"Études supérieures interrompues « pour vivre », selon elle (filière non précisée)",
 metier:"Conductrice de bus au dépôt d'Ivry-sur-Seine (Val-de-Marne) : à la RATP, puis chez Keolis, filiale de la SNCF, depuis le 1er août 2026, quand son dépôt est passé au privé avec l'ouverture à la concurrence. Syndiquée à la CGT. Elle dit gagner environ 1 800 à 1 900 € par mois.",
 monte:"Choisie par le comité politique national du NPA-Révolutionnaires les 6 et 7 juin 2026, après le refus de Lutte ouvrière de mener une campagne commune. Elle fait campagne en binôme avec Gaël Quirante, porte-parole national du parti.",
 parcours:"Née en France de parents marocains, elle relie son internationalisme à cette histoire familiale. Militante depuis une douzaine d'années : d'abord dans les combats féministes et antiracistes, puis au NPA et, depuis la scission de fin 2022, au NPA-Révolutionnaires, dont elle est porte-parole. Manifestations contre la loi Travail (2016), Gilets jaunes, grèves contre les réformes des retraites (2019-2020, 2023). Étudiante, elle participe à la grève RATP-SNCF de l'hiver 2019-2020, qui lui donne envie de conduire des bus. Tête de liste aux européennes de 2024 (0,15 %), candidate aux municipales de 2026 à Ivry-sur-Seine (non élue). Aucun mandat. Joue au rugby depuis plus de quinze ans.",
 partiH:["Le NPA-Révolutionnaires est né fin 2022 d'une scission du Nouveau Parti anticapitaliste (NPA), lui-même fondé en 2009 par la Ligue communiste révolutionnaire, de tradition trotskiste. Il se dit communiste révolutionnaire et internationaliste ; son journal s'appelle Révolutionnaires.",
  "Il veut renverser le capitalisme en construisant un parti révolutionnaire, qui vise la destruction de l'« État bourgeois ». Pour lui, les élections ne permettent pas aux travailleur·euses d'imposer leurs intérêts, mais il faut s'y présenter pour défendre ce programme (résolution de mai 2026).",
  "En 2027, l'autre parti issu du NPA, celui de Philippe Poutou (NPA-L'Anticapitaliste), ne présente pas de candidat et soutient Jean-Luc Mélenchon. Le NPA-Révolutionnaires a proposé à Lutte ouvrière, par une lettre du 12 avril 2026, une campagne commune derrière Nathalie Arthaud ; Lutte ouvrière a refusé."],
 soutiens:"Le NPA-Révolutionnaires. Les deux autres organisations trotskistes en lice présentent chacune leur candidat·e : Nathalie Arthaud (Lutte ouvrière) et Anasse Kazib (Révolution permanente) ; le NPA-L'Anticapitaliste de Philippe Poutou soutient Jean-Luc Mélenchon.",
 soutiensU:[["Communiqué de candidature, 17 juin 2026",SRC.labibComm],["Lettre à Lutte ouvrière (NPA-R)",SRC.npaRlettreLO],["Le NPA de Philippe Poutou derrière Mélenchon (LCP)",SRC.labibLcp]],
 equipe:[["Gaël Quirante","Porte-parole national du NPA-Révolutionnaires. Postier entré à La Poste en 2003, figure du syndicat SUD Poste dans les Hauts-de-Seine, licencié en 2018 avec l'autorisation de la ministre du Travail. Il fait campagne en binôme avec elle."]],
 appuis:"Parrainages : plusieurs dizaines de maires avaient promis de la parrainer en juin 2026, selon son parti ; il en faut 500. Elle les démarche avec sa voiture, sur ses jours de congé (AFP, octobre 2026).",
 prog:{s:"partiel",t:"Pas de programme de gouvernement, par choix : des revendications portées dans ses discours, ses entretiens et sa lettre au rapporteur du budget (juin-nov. 2026). Campagne lancée officiellement le 28 novembre 2026.",u:SRC.npaRcamp},
 ch:["non","Aucun chiffrage : pas de programme de gouvernement. Elle chiffre en revanche les aides publiques aux entreprises, qu'elle veut supprimer, entre 211 et 270 Md€ par an.",SRC.labibJuvin],
 pc:null,
 pcx:"",
 condP:"",
 cond:[],
 src:[["Liste des candidats (LCP)",SRC.liste],["Communiqué de candidature (NPA-R, 17 juin 2026)",SRC.labibComm],["Discours à la Fête de l'Humanité (12 sept. 2026)",SRC.labibHuma],["Réponse au rapporteur général du budget, Philippe Juvin (26 oct. 2026)",SRC.labibJuvin],["Entretien au Lyon Bondy Blog (26 juin 2026)",SRC.labibLBB],["Discours au Mans (juillet 2026)",SRC.labibMans],["Résolution du NPA-R proposant une campagne commune à LO (mai 2026)",SRC.npaRcpn],["Lettre à Lutte ouvrière du 12 avril 2026 (NPA-R)",SRC.npaRlettreLO],["Éditorial du NPA-R après l'université d'été du Medef (31 août 2026)",SRC.npaRmedef],["Page de campagne du NPA-R",SRC.npaRcamp],["Le Monde, 27 juin 2026 (repris par le NPA-R)",SRC.labibMonde],["Libération, grève au dépôt d'Ivry, 10 sept. 2026 (repris par le NPA-R)",SRC.labibLibe],["AFP, la quête des parrainages (France 24, 9 oct. 2026)",SRC.labibAFP],["Sa présentation aux européennes de 2024 (NPA-R)",SRC.labibEuro24],["Revendications de sa liste européenne (NPA-R, 20 mars 2024)",SRC.npaRe24],["Frontières et migrations, européennes 2024 (NPA-R)",SRC.npaRe24front],["Européennes 2024 : 0,15 % (RTL, repris par le NPA-R)",SRC.labibRTL],["Agriculture (NPA-R, 5 janv. 2026)",SRC.npaRagri],["Kanaky (NPA-R, juillet 2025)",SRC.npaRkanaky],["Sélection à l'université (NPA-R, sept. 2025)",SRC.npaRfac],["Municipales 2026 à Ivry-sur-Seine (ministère de l'Intérieur)",SRC.labibMuni],["Le NPA de Philippe Poutou soutient Jean-Luc Mélenchon (LCP)",SRC.labibLcp]]
});
delete EXTRA.labib.condx;

PROFILS.labib={p:"eg",why:"Programme révolutionnaire, de tradition trotskiste : renverser le capitalisme et mettre les travailleur·euses au pouvoir. Revendications : 400 € de plus par mois pour tous les salaires et pensions, aucun revenu sous 2 000 € net, des salaires qui suivent les prix, l'interdiction des licenciements, le travail partagé sans perte de salaire. Socialiser les grandes entreprises et les banques sans indemnisation, annuler la dette publique, remplacer la TVA par un impôt très progressif. Régulariser toutes les personnes sans papiers et ouvrir les frontières.",u:SRC.labibJuvin};

DEMO.labib={l:"o",why:"Le NPA-Révolutionnaires veut en finir avec le capitalisme par une révolution des travailleur·euses, et construire un parti qui vise la destruction de l'État actuel, qu'il appelle l'État bourgeois. Les élections lui servent de porte-voix, pas de moyen de changer la société. Il ne dit pas quelles garanties existeraient ensuite : élections libres, pluralisme des partis, juges indépendants. Il veut aussi socialiser les grandes entreprises et les banques sans indemnisation, alors que la Déclaration des droits de l'homme de 1789 exige une juste et préalable indemnité. À l'inverse, il défend le droit de manifester des lycéen·nes face à la répression policière de l'automne 2026.",
 u:[["Résolution du NPA-R, mai 2026",SRC.npaRcpn],["Communiqué de candidature, juin 2026",SRC.labibComm],["Lettre du 26 oct. 2026",SRC.labibJuvin],["Nationalisations de 1982 (Universalis)","https://www.universalis.fr/evenement/16-28-janvier-1982-nouveau-projet-de-loi-de-nationalisations-apres-le-rejet-de-plusieurs-articles-par-le-conseil-constitutionnel/"]]};

/* --- Ses revendications, thème par thème --- */
{const H="Discours à la Fête de l'Humanité, 12 sept. 2026",J="Lettre au rapporteur général du budget, 26 oct. 2026",C="Communiqué de candidature, 17 juin 2026",
 R="Résolution du NPA-R, mai 2026",L="Entretien au Lyon Bondy Blog, 26 juin 2026",M="Le Monde, 27 juin 2026",LM="Discours au Mans, juillet 2026",
 E24="Campagne européenne de 2024",AUC="Aucune mesure dans ses textes de campagne (juin-nov. 2026)",
 P=(t,txt,src,c,why)=>{POS[t].labib=[txt,src,c,why||""]};
 P("institutions","Aucune réforme des institutions : pour elle, ni les institutions actuelles ni une « nouvelle République » ne changeront la vie des travailleur·euses, qui doivent décider de tout ; elle juge antidémocratique l'obligation de réunir 500 parrainages d'élu·es",J+" ; "+L+" ; "+LM,"n");
 P("salaires","400 € de plus par mois pour tous les salaires et toutes les pensions, payés par le patronat ; aucun revenu sous 2 000 € net ; des salaires, retraites et allocations qui suivent la hausse des prix",H+" ; "+R,"v","Hausse directe des bas et moyens salaires");
 P("impots","Supprimer la TVA et les taxes sur les carburants, remplacées par un impôt fortement progressif sur les revenus et sur les bénéfices des grandes entreprises ; supprimer les allègements de cotisations et les niches fiscales des entreprises et des grandes fortunes ; contrôler les capitaux contre l'évasion fiscale",J,"v","La TVA pèse plus lourd sur les petits revenus ; un impôt progressif fait davantage payer les plus aisé·es");
 P("travail","Interdire les licenciements ; partager le travail entre toutes et tous, sans perte de salaire ni hausse de la charge, sous le contrôle des salarié·es, jusqu'à la disparition du chômage",H+" ; "+L,"v","Partage du travail, sans perte de revenu");
 P("services","Annuler la dette publique, dont les intérêts coûtent 78 Md€ par an, et consacrer cet argent à l'école, à la santé et à la transition écologique ; embaucher dans les services publics avec l'argent des aides aux entreprises ; plus de crédits pour l'école et la santé que pour l'armée",J+" ; "+R,"o","Plus de moyens pour les services publics ; mais annuler la dette ferait perdre leur mise à ses détenteurs, dont les banques et les assureurs qui placent l'épargne des ménages");
 P("retraites","400 € de plus par mois pour toutes les pensions, et aucun revenu sous 2 000 € net ; contre la retraite par capitalisation et contre tout recul de l'âge de départ, qu'il soit porté à 67 ou à 70 ans",H+" ; "+L,"v","Des pensions plus hautes pour les petites et moyennes retraites");
 P("sante","Contre les économies sur la santé, comme ce qu'on fait payer aux malades en affection de longue durée ; plus de crédits pour la santé que pour l'armée",H+" ; "+R,"v","Plus de moyens pour les soins");
 P("pompiers","Contre les coupes dans les budgets des pompiers et des collectivités ; elle a soutenu leur journée de grève du 29 septembre 2026",H,"n");
 P("handicap","Aucune mesure ; elle dénonce le manque de moyens laissé aux AESH, qui accompagnent les élèves en situation de handicap",H,"g");
 P("santenv","Adapter tout de suite à la chaleur les logements populaires et les lieux de travail ; climatiser les bus ; elle défend le droit de retrait des conducteur·rices quand il y fait plus de 40 °C",H+" ; "+L,"v","Protège la santé des travailleur·euses exposé·es aux canicules");
 P("climat","Pour elle, le réchauffement ne peut pas être réglé dans le capitalisme ; elle propose de travailler moins, de produire selon les besoins plutôt que pour le profit, et de consacrer à la transition écologique l'argent qui paie aujourd'hui les intérêts de la dette",L+" ; "+M+" ; "+J,"n");
 P("education","Contre les suppressions de postes et les classes chargées (30 élèves en primaire et au collège, 35 au lycée) ; isoler les écoles contre la chaleur ; contre la sélection à l'université et la hausse des frais d'inscription des étudiant·es étranger·es",H+" ; NPA-R, sept. 2025","v","Plus de moyens pour les écoles");
 P("jeunesse","Contre le retour du service militaire et la militarisation de la jeunesse ; soutien aux lycéen·nes et étudiant·es mobilisé·es à l'automne 2026 face à la répression policière",H+" ; communiqué du NPA-R, 2 oct. 2026","n");
 P("sport",AUC,"","g");
 P("culture",AUC,"","g");
 P("famille",AUC,"","g");
 P("justice","Aucune mesure ; elle dénonce les poursuites contre des syndicalistes et contre les jeunes manifestant·es",C+" ; communiqué du NPA-R, 2 oct. 2026","g");
 P("egalite","Aucune mesure dans ses textes de campagne ; engagée d'abord dans le combat féministe, elle affirme que la classe ouvrière n'a pas le droit d'être sexiste",H+" ; "+C,"g");
 P("discrim","Combattre par les luttes le racisme, qu'elle dit entretenu par en haut pour diviser les travailleur·euses, qu'il prenne la forme de l'islamophobie ou de l'antisémitisme ; contre la « préférence nationale » proposée par le RN ; elle a dénoncé l'interdiction de la marche des fiertés à Paris en juin 2026",H+" ; "+LM,"n");
 P("laicite","Contre l'interdiction du voile dans la rue, qu'elle juge raciste",H,"n");
 P("securite","Aucune mesure ; elle dénonce les violences policières, contre les exilé·es à Mayotte comme contre les lycéen·nes mobilisé·es en 2026",H+" ; communiqué du NPA-R, 2 oct. 2026","n");
 P("logement","Pas de mesure précise : elle demande d'adapter tout de suite les logements populaires à la chaleur",H,"g");
 P("transports","Contre l'ouverture à la concurrence des bus franciliens, qui a fait passer son dépôt de la RATP à Keolis et dégradé, selon elle, le service et les conditions de travail ; elle dénonce le prix payé par les voyageur·ses, environ 100 € par mois",H,"n");
 P("agri","Pour son parti, les petit·es agriculteur·rices sont victimes du capitalisme : il vise l'agro-industrie, la grande distribution, les banques et la FNSEA ; il défend la vaccination des troupeaux plutôt que l'abattage systématique, et rejette autant le libre-échange que le protectionnisme","NPA-R, 5 janv. 2026","n");
 P("territoires","Aucune mesure ; elle ne s'exprime pas sur l'autonomie de la Corse, car pour elle les gens se préoccupent d'abord des bas salaires",M,"g");
 P("mer",AUC,"","g");
 P("outremer","Soutien au droit du peuple kanak à l'autodétermination ; elle dénonce les violences policières contre les exilé·es à Mayotte","NPA-R, juillet 2025 ; "+H,"n");
 P("animaux",AUC,"","g");
 P("numerique",AUC,"","g");
 P("tpe","Aucune mesure propre aux petites entreprises ; elle veut supprimer, pour toutes les entreprises, les allègements de cotisations, qui portent surtout sur les bas salaires",J,"g");
 P("groupes","Socialiser les grandes entreprises et les banques, sans indemnisation, pour produire selon les besoins sociaux et écologiques ; interdire les licenciements ; supprimer les aides publiques aux entreprises, qu'elle estime entre 211 et 270 Md€ par an",J+" ; "+H,"v","Transfère les profits vers les salarié·es et la collectivité");
 P("commerce","Contre le protectionnisme et le nationalisme, présentés comme des armes du patronat, comme contre le libre-échange, par exemple l'accord avec le Mercosur",R+" ; NPA-R, 5 janv. 2026","n");
 P("immigration","Régulariser toutes les personnes sans papiers ; liberté de circulation et d'installation ; contre Frontex, l'agence européenne qui surveille les frontières (2024) ; contre la hausse des frais d'inscription des étudiant·es étranger·es",H+" ; "+L+" ; "+E24,"v","Des droits pour des personnes qui vivent et travaillent déjà en France");
 P("europe","Contre la hausse des budgets militaires et la militarisation ; contre Frontex et le pacte européen sur les migrations ; en 2024, elle demandait qu'aucun revenu ne soit inférieur à 2 000 € net dans toute l'Europe",R+" ; "+E24,"n");
 P("monde","Pas d'argent pour les guerres impérialistes ; contre la hausse record des dépenses militaires et contre le soutien de la France à Israël, qu'elle qualifie d'État génocidaire ; retirer les troupes françaises d'Afrique ; en 2024, troupes russes hors d'Ukraine et troupes de l'Otan hors d'Europe de l'Est",H+" ; "+C+" ; "+E24,"n");
}

/* --- Ce que ça change pour vous --- */
{const E=id=>EFFETS.find(e=>e.id===id),H="Discours du 12 sept. 2026",HJ="Discours du 12 sept. et lettre du 26 oct. 2026";
 E("smic").c.labib=["g","Aucun revenu sous 2 000 € net par mois, et 400 € de plus pour tous les salaires",522,H];
 E("retraite").c.labib=["g","400 € de plus par mois pour toutes les pensions, et aucune sous 2 000 € net",400,H];
 E("futur").c.labib=["g","400 € de plus par mois pour toutes les pensions ; contre tout recul de l'âge de départ et contre la capitalisation",null,H];
 E("chomage").c.labib=["g","Aucun revenu sous 2 000 € net ; interdiction des licenciements et travail partagé sans perte de salaire",null,H];
 E("fonction").c.labib=["g","400 € de plus par mois pour tous les salaires, fonctionnaires compris, et des embauches dans les services publics",400,HJ];
 E("resident").c.labib=["g","Régularisation de toutes les personnes sans papiers ; liberté de circulation et d'installation",null,H];
}

/* --- « A-t-on déjà essayé ? » : trois nouveaux précédents --- */
Object.assign(TRIED,{
 dette:["Annuler la dette publique","Le précédent le plus radical est russe : en 1918, le gouvernement bolchevique a répudié toutes les dettes du tsar. Environ 1,6 million d'épargnant·es français·es, qui avaient acheté des « emprunts russes », ont perdu leur mise ; la Russie n'a versé qu'un dédommagement partiel de 400 millions de dollars, en 1997. Plus près de nous, la Grèce a effacé en 2012 un peu plus de la moitié de ce qu'elle devait à ses créanciers privés, soit 107 milliards d'euros, dans le cadre d'un plan d'aide assorti d'austérité. En France, un peu plus de la moitié de la dette de l'État est détenue à l'étranger ; le reste l'est surtout par la Banque de France, les banques et les assureurs, qui placent l'épargne des ménages.",[["La Vie des idées",SRC.empruntsRusses],["Assemblée nationale, accord de 1997",SRC.russie97],["Le Temps, 2012",SRC.grece12],["Public Sénat, 2025",SRC.detteDet]]],
 tva:["Supprimer la TVA","Parmi les 38 pays de l'OCDE, seuls les États-Unis n'ont pas de TVA : ils taxent à la place les ventes au détail. La Malaisie a supprimé la sienne en 2018, après la victoire de l'opposition qui l'avait promis : trois mois plus tard, elle l'a remplacée par une taxe sur les ventes et les services qui rapportait environ deux fois moins. En France, la TVA est l'impôt qui rapporte le plus, environ 200 milliards d'euros par an. Elle pèse plus lourd sur les ménages modestes : les 10 % les plus modestes y consacrent 12 % de leur revenu, contre 5 % pour les 10 % les plus aisés.",[["OCDE, 2024",SRC.ocdeTVA],["Ministère des Finances de Malaisie, 2018",SRC.malaisieGST],["Direction générale du Trésor, 2025",SRC.tvaTresor],["Insee, 2019",SRC.tvaInsee]]],
 capitaux:["Contrôler les capitaux","La France l'a fait pendant des décennies : un contrôle des changes y a été instauré en 1939, et entièrement levé le 1er janvier 1990, pour préparer la libre circulation des capitaux en Europe. En 1983, pour défendre le franc, le gouvernement de François Mitterrand a même limité à 2 000 francs par an et par personne l'argent qu'on pouvait changer pour voyager à l'étranger. En 2015, la Grèce a limité les retraits et les sorties d'argent pendant sa crise bancaire.",[["Universalis",SRC.changes1990],["Slate, 2015",SRC.changes1983]]]
});

SPECIAL.labib={t:"Un programme pas comme les autres",
 lead:"Selma Labib ne se présente pas pour gouverner avec les institutions actuelles. Son parti veut « se servir de la présidentielle de 2027 comme d'un porte-voix » pour les luttes et pour la révolution. Elle le dit aussi : « ce n'est pas par un bulletin de vote que l'on va s'en sortir ».",
 blocks:[
  ["Le vrai pouvoir n'est pas à l'Élysée","Pour le NPA-Révolutionnaires, le pouvoir réel n'est pas dans les urnes mais « dans les conseils d'administration des grands groupes ». L'élection sert donc de tribune : elle veut y faire entendre des travailleur·euses de première ligne, dans une campagne qu'elle mène en binôme avec le postier Gaël Quirante."],
  ["Des revendications à imposer","400 € de plus par mois pour tous les salaires et toutes les pensions, et aucun revenu sous 2 000 € net, payés par le patronat ; des salaires qui suivent les prix ; l'interdiction des licenciements ; le travail partagé entre toutes et tous, sans perte de salaire, jusqu'à la disparition du chômage ; plus de crédits pour l'école et la santé que pour l'armée."],
  ["Où trouver l'argent","Dans sa réponse au rapporteur du budget, elle propose d'annuler la dette publique, de socialiser les banques et les grandes entreprises sans indemnisation, de supprimer les aides publiques aux entreprises, qu'elle estime entre 211 et 270 Md€ par an, de remplacer la TVA et les taxes sur les carburants par un impôt très progressif, et de contrôler les capitaux. Elle ne donne ni chiffrage d'ensemble ni trajectoire pour le déficit."],
  ["Le but : une révolution","Son programme, dit-elle, c'est « les travailleurs et les travailleuses au pouvoir » : une société communiste, sans frontières ni patrons, où celles et ceux qui produisent tout décident de tout. Son parti veut construire un parti révolutionnaire qui vise la destruction de l'État actuel ; il se dit communiste révolutionnaire, trotskiste et internationaliste."],
  ["Internationaliste","Pour elle, les travailleur·euses immigré·es ne sont pas les ennemi·es des travailleur·euses français·es : régularisation de toutes les personnes sans papiers, liberté de circulation et d'installation. Contre les guerres des grandes puissances, elle veut retirer les troupes françaises d'Afrique, s'oppose au soutien de la France à Israël, qu'elle accuse de génocide, et demandait en 2024 le départ des troupes russes d'Ukraine."]],
 posT:"Ses revendications, thème par thème",
 posNote:"Le NPA-Révolutionnaires ne présente pas ces revendications comme un programme de gouvernement, mais comme des objectifs à imposer par les luttes. Sources : ses discours, entretiens et lettres de campagne de juin à novembre 2026 et, quand elle ne s'est pas exprimée, les textes officiels de son parti, toujours datés.",
 src:[["Communiqué de candidature, 17 juin 2026",SRC.labibComm],["Le Monde, 27 juin 2026",SRC.labibMonde],["Éditorial du NPA-R, 31 août 2026",SRC.npaRmedef],["Discours au Mans, juillet 2026",SRC.labibMans],["Discours à la Fête de l'Humanité, 12 sept. 2026",SRC.labibHuma],["Lettre au rapporteur du budget, 26 oct. 2026",SRC.labibJuvin],["Résolution du NPA-R, mai 2026",SRC.npaRcpn],["Entretien au Lyon Bondy Blog, 26 juin 2026",SRC.labibLBB],["Revendications européennes, 2024",SRC.npaRe24]],
 tried:{lead:"Un programme révolutionnaire de ce type n'a jamais été appliqué nulle part : ce serait une première. Prises une par une, certaines de ses mesures ont des précédents, souvent sous une forme plus modérée.",
  items:["trotsky","smicL","index","licenc","rtt","expro","dette","tva","capitaux","regul","afrique"].map(k=>TRIED[k])}};

/* --- Fiches : Selma Labib là où elle porte la mesure --- */
{const F=id=>FICHES.find(f=>f.id===id);
 const add=(id,k)=>{const f=F(id);if(!f)return;if(!f.who.includes("labib")){const i=f.who.indexOf("arthaud");f.who.splice(i>=0?i+1:f.who.length,0,"labib")}if(k)f.carry=Object.assign(f.carry||{},{labib:k})};
 add("afrique","retrait");add("armement","desarme");add("aides",0);add("retraites",0);
 const row=(id,r)=>{const f=F(id);if(!f||!f.cmp)return;const i=f.cmp.findIndex(x=>x[0]==="labib");if(i>=0)f.cmp[i]=r;else{const j=f.cmp.findIndex(x=>x[0]==="arthaud");f.cmp.splice(j>=0?j+1:f.cmp.length,0,r)}};
 row("aides",["labib","Supprimer les aides aux entreprises","Elle les estime entre 211 et 270 milliards d'euros par an, et veut supprimer les allègements de cotisations et les niches fiscales des entreprises et des grandes fortunes."]);
 row("expropriation",["labib","Socialiser sans indemnisation","Les grandes entreprises et les banques passeraient en propriété collective, pour produire selon les besoins sociaux et écologiques."]);
 row("fortune",["labib","Pas d'impôt sur la fortune prévu","Elle veut un impôt fortement progressif sur les revenus et les bénéfices des grandes entreprises, et socialiser les grandes entreprises sans indemnisation."]);
}

/* ---- Espaces insécables et guillemets ---- */
(()=>{const G=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=G(o[i]);return o}if(o&&typeof o==='object'){for(const k of Object.keys(o))o[k]=G(o[k]);return o}return typeof o==='string'&&!/^https?:/.test(o)?o.replace(/« /g,'« ').replace(/ »/g,' »'):o};
 const objs=[EXTRA.labib,PROFILS.labib,DEMO.labib,SPECIAL.labib,TRIED.dette,TRIED.tva,TRIED.capitaux];
 THEMES.forEach(t=>objs.push(POS[t.id].labib));
 EFFETS.forEach(e=>{if(e.c.labib)objs.push(e.c.labib)});
 ["aides","expropriation","fortune"].forEach(id=>{const f=FICHES.find(x=>x.id===id);if(f&&f.cmp)objs.push(f.cmp)});
 objs.forEach(o=>{NBW(o);G(o)});
})();

/* ===== 30 nov. 2026, soir : accord de coalition Écologistes-LFI annoncé par Marine Tondelier ===== */
SRC.ecoAccord="https://lcp.fr/actualites/presidentielle-2027-marine-tondelier-annonce-un-accord-avec-lfi-pour-faire-gagner-jean";
SETX("tondelier",{statut:"A annoncé le 30 nov. 2026, au 20 heures de France 2, un accord de coalition avec La France insoumise pour soutenir Jean-Luc Mélenchon. Les adhérent·es des Écologistes doivent le valider du 10 au 13 déc., en choisissant entre ce ralliement et sa candidature",
 flag:"Soutien à Jean-Luc Mélenchon annoncé le 30 nov. ; vote des adhérent·es écologistes du 10 au 13 déc."});
FX("tondelier","src",s=>[["Accord de coalition avec La France insoumise pour soutenir Jean-Luc Mélenchon (LCP, 30 nov. 2026)",SRC.ecoAccord]].concat(s));
SETX("melenchon",{soutiens:"Le NPA-L'Anticapitaliste de Philippe Poutou ne présente pas de candidat et se range derrière lui (juin 2026). Neuf des 17 député·es du groupe communiste, dont son président Stéphane Peu, le soutiennent plutôt que Fabien Roussel. Le 30 novembre 2026, Marine Tondelier a annoncé un accord de coalition « gouvernementale, programmatique, législative » entre Les Écologistes et La France insoumise pour le soutenir ; les adhérent·es écologistes doivent le valider du 10 au 13 décembre.",
 soutiensU:[["NPA (LCP)",SRC.npa],["Député·es communistes (LCP)",SRC.gdrJlm],["Accord avec Les Écologistes (LCP, 30 nov. 2026)",SRC.ecoAccord]]});
(()=>{const G=s=>s.replace(/« /g,'« ').replace(/ »/g,' »');['tondelier','melenchon'].forEach(id=>{const e=EXTRA[id];NBW(e);['statut','flag','soutiens'].forEach(k=>{if(typeof e[k]==='string')e[k]=G(e[k])})})})();

/* ===================== v17 : sondages, thermomètre climat, retrait de Marine Tondelier (23 déc. 2026) ===================== */
Object.assign(SRC,{
 ecoVote:"https://www.publicsenat.fr/actualites/politique/presidentielle-67-des-adherents-ecologistes-approuvent-la-coalition-avec-lfi-et-jean-luc-melenchon",
 sIpsos:"https://www.sciencespo.fr/cevipof/sites/sciencespo.fr.cevipof/files/ENEF2026vague4_CEVIPOF_FJJ_LeMonde_IM_IpsosBvaCESI_dec26.pdf",
 sElabe:"https://elabe.fr/presidentielle-2027-decembre/",
 sWiki:"https://fr.wikipedia.org/wiki/Liste_de_sondages_sur_l'%C3%A9lection_pr%C3%A9sidentielle_fran%C3%A7aise_de_2027",
 sOW:"https://www.opinion-way.com/wp-content/uploads/2026/12/OpinionWay-pour-CNEWS-Intentions-de-vote-presidentielle-2027-vague-6-15-decembre-2026.pdf",
 sIfop:"https://www.sudradio.fr/wp-content/uploads/2026/12/123025-Resultats-detailles-sondage-presidentielle-16-dec-2026.pdf",
 sTHI:"https://www.commission-des-sondages.fr/files/notices/2026/decembre/10442-pres-iv-toluna-harris-interactive-20-decembre.pdf",
 sOdoxa:"https://www.odoxa.fr/wp-content/uploads/2026/12/Odoxa-pour-la-Presse-Regionale-Public-Senat-et-le-Nouvel-Obs-Intentions-de-vote-a-lelection-presidentielle-de-2027.pdf",
 sIfopSeul:"https://www.ifopgroup.com/article/les-intentions-de-vote-a-lelection-presidentielle-6/",
 cGouvFoss:"https://www.info.gouv.fr/actualite/fin-des-energies-fossiles-quels-sont-les-objectifs-de-la-france",
 cElysee2050:"https://www.elysee.fr/emmanuel-macron/ecologie",
 cAN2025:"https://www.assemblee-nationale.fr/dyn/docs/RINFANR5L17B3278.raw",
 cRTE6:"https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cion_fin/l17cion_fin2526075_compte-rendu.pdf",
 cHulot:"https://aida.ineris.fr/node/26126",
 vLepen:"https://votons-2027.fr/candidats/le-pen/programme/climat",
 vRetailleau:"https://votons-2027.fr/candidats/retailleau/programme/climat",
 vPhilippe:"https://votons-2027.fr/candidats/philippe/programme/climat",
 vAttal:"https://votons-2027.fr/candidats/attal/programme/climat",
 vVillepin:"https://votons-2027.fr/candidats/villepin/programme/climat",
 vZemmour:"https://votons-2027.fr/candidats/zemmour/programme/climat",
 vLisnard:"https://votons-2027.fr/candidats/lisnard/programme/climat",
 vGlucksmann:"https://votons-2027.fr/candidats/glucksmann/programme/climat",
 vMelenchon:"https://votons-2027.fr/candidats/melenchon/programme/climat",
 vMelenchonP:"https://votons-2027.fr/candidats/melenchon/programme",
 vNDA:"https://votons-2027.fr/candidats/dupont-aignan/programme/climat",
 vRoussel:"https://votons-2027.fr/candidats/roussel/programme/climat",
 shiftRoussel:"https://theshiftproject.org/app/uploads/2025/03/Lettre-aux-candidats-equipe-de-campagne-F.Roussel2.pdf",
 vPhilippot:"https://votons-2027.fr/candidats/philippot/programme/climat",
 vAsselineau:"https://votons-2027.fr/candidats/asselineau/programme/climat",
 vKazib:"https://votons-2027.fr/candidats/kazib/programme/climat",
 vMiko:"https://votons-2027.fr/candidats/mikolajczak/programme/climat",
 vPolony:"https://votons-2027.fr/candidats/polony/programme/climat",
 vBranco:"https://votons-2027.fr/candidats/branco/programme/climat",
 vTondelier:"https://votons-2027.fr/candidats/tondelier/programme/climat",
 vLalanne:"https://votons-2027.fr/candidats/lalanne",
 vListe:"https://votons-2027.fr/candidats",
 vQuiz:"https://votons-2027.fr/quiz-politique",
 retEnr:"https://www.parlons-politique.fr/elections/a-quel-prix-la-fin-des-subventions-renouvelables-pour-leolien-et-le-solaire-retailleau-relance-le-bras-de-fer-sur-lenergie_15456/",
 retPap:"https://www.pap.fr/actualites/bruno-retailleau-dpe-encadrement-des-loyers-squatteurs-on-a-fait-nimporte-quoi/a32247",
 retPleinchamp:"https://www.pleinchamp.com/actualite/presidentielle-2027-bruno-retailleau-defend-le-stockage-de-l-eau-et-la-reduction-des-contraintes-agricoles"
});

/* --- Marine Tondelier se retire (13 déc. 2026) --- */
SETX("tondelier",{retire:true,
 statut:"A retiré sa candidature le 13 déc. 2026 pour soutenir Jean-Luc Mélenchon : les adhérent·es des Écologistes ont approuvé à 67 %, avec 75 % de participation, l'accord de coalition avec La France insoumise annoncé le 30 novembre",
 flag:"Candidature retirée le 13 déc. : elle soutient Jean-Luc Mélenchon"});
FX("tondelier","src",s=>[["Les adhérent·es écologistes approuvent l'accord à 67 % (Public Sénat, 13 déc. 2026)",SRC.ecoVote]].concat(s));
FX("melenchon","soutiens",s=>s.replace(/Le 30 novembre 2026, Marine Tondelier[\s\S]*$/,"Le 30 novembre 2026, Marine Tondelier a annoncé un accord de coalition « gouvernementale, programmatique, législative » entre Les Écologistes et La France insoumise pour le soutenir ; le 13 décembre, les adhérent·es écologistes l'ont approuvé à 67 %, avec 75 % de participation, et elle a retiré sa candidature."));
FX("melenchon","soutiensU",u=>(u||[]).concat([["Vote des Écologistes (Public Sénat, 13 déc. 2026)",SRC.ecoVote]]));

/* --- Sondages : dernier sondage de chaque institut, en décembre, qui teste les quatre candidatures de la droite et du centre --- */
const SOND={
 maj:"22 décembre 2026",
 polls:[
  {i:"Ipsos bva",m:"Le Monde, Cevipof, Fondation Jean-Jaurès, Institut Montaigne",d:"26 nov.–3 déc.",n:"12 490",h:"avec Gabriel Attal, Édouard Philippe, Bruno Retailleau, David Lisnard et Natacha Polony",u:SRC.sIpsos,tondelier:1},
  {i:"Elabe",m:"BFMTV, La Tribune Dimanche",d:"10–11 déc.",n:"1 420",h:"avec toutes les candidatures testées",u:SRC.sElabe,u2:SRC.sWiki,tondelier:1},
  {i:"OpinionWay",m:"CNews",d:"14–15 déc.",n:"1 001",h:"hypothèse unique",u:SRC.sOW},
  {i:"Ifop-Fiducial",m:"LCI, Le Figaro, Sud Radio",d:"14–16 déc.",n:"1 605",h:"« offre élargie »",u:SRC.sIfop},
  {i:"Toluna Harris Interactive",m:"M6, RTL, L'Express",d:"15–17 déc.",n:"2 059",h:"avec Gabriel Attal et Édouard Philippe",u:SRC.sTHI}
 ],
 /* % des suffrages exprimés, dans l'ordre des sondages ci-dessus ; null = pas testé */
 v:{
  lepen:[29.5,30,32,31.5,31], melenchon:[17.5,17,19,19,19], lisnard:[13.5,14.5,18,17,17], glucksmann:[11,11.5,12,11.5,10],
  philippe:[7.5,6.5,7,6,6], attal:[3,3,2,3,5], retailleau:[3,2.5,3,2.5,3], zemmour:[3,3,2,2.5,3], villepin:[2.5,2,2,1.5,2],
  dupontaignan:[2,3,1,1,1], roussel:[2,1.5,1,2,1], riner:[1.5,1.5,1,1,1], polony:[1,1.5,null,1,null], arthaud:[0.5,1,0.5,0.5,1],
  tondelier:[2.5,1.5,null,null,null]
 },
 lt1:{arthaud:[2]}, /* « moins de 1 % » chez OpinionWay, compté 0,5 */
 seul:"Si la droite et le centre n'avaient qu'une seule candidature, l'ordre pourrait changer. Seul candidat de son camp, David Lisnard obtient 23 %, devant Jean-Luc Mélenchon (21 %), selon l'Ifop (7–9 déc.). Seul candidat de son camp, Édouard Philippe obtient 15,5 %, derrière Jean-Luc Mélenchon (21 %), selon Odoxa (2–3 déc.).",
 seulU:[["Ifop, 10 déc. 2026",SRC.sIfopSeul],["Odoxa, déc. 2026",SRC.sOdoxa]],
 marge:"Marge d'erreur : environ 2 à 3 points pour chaque score (Odoxa l'estime à 2,5 points pour ses résultats)."
};

/* --- Thermomètre climat (v18 : échelle à 7 niveaux, 5 domaines) --- */
Object.assign(SRC,{
 cSecteurs:"https://www.statistiques.developpement-durable.gouv.fr/edition-numerique/chiffres-cles-du-climat/fr/10-panorama-francais-des-gaz-a.php",
 cEauAgri:"https://www.insee.fr/fr/statistiques/7728881",
 rnPacteVert:"https://www.linfodurable.fr/face-trump-bardella-appelle-la-suspension-du-pacte-vert-europeen-49044",
 rn2035:"https://www.publicsenat.fr/actualites/economie/bruno-le-maire-renoncer-a-lambition-du-vehicule-electrique-cest-renoncer-a-toute-ambition-automobile-pour-la-france",
 rnProfession:"https://patrickbayeux.com/wp-content/uploads/2024/05/Jordan-Bardella-RN-1.pdf",
 rnPassoires:"https://reporterre.net/Le-RN-et-l-ecologie-tout-pour-les-riches-rien-pour-le-vivant",
 gluPac:"https://votons-2027.fr/comparer/glucksmann-vs-lisnard",
 roussel2022:"https://www.publicsenat.fr/actualites/politique/sortie-du-nucleaire-melenchon-et-jadot-ne-vivent-pas-dans-le-meme-monde-que"
});
const CLIM_DOM=[
 ["obj","Objectif","un objectif chiffré au moins aussi ambitieux que la neutralité carbone en 2050"],
 ["tra","Transports","1er secteur émetteur : 34 % des émissions en 2025"],
 ["agr","Agriculture, eau et sols","2e secteur émetteur (22 %) et 58 % de l'eau consommée"],
 ["log","Logements et bureaux","15 % des émissions"],
 ["ele","Électricité","l'éolien et le solaire, indispensables à la neutralité carbone selon RTE"]
];
const CLIM_LV=["3","2","1","0","-1","-2","-3","g","x"];
const CLIM_LAB={"3":"Très favorable","2":"Favorable","1":"Plutôt favorable","0":"Mitigé","-1":"Plutôt défavorable","-2":"Défavorable","-3":"Très défavorable",g:"Trop vague",x:"Pas encore évalué"};
const CLIM_DEF={
 "3":"Total de +5 et un plan chiffré : des mesures dans les cinq domaines, dont l'agriculture, sans aucun recul, et des cibles chiffrées (combien, pour quand) dans au moins quatre d'entre eux.",
 "2":"Total de +3 à +5, avec des mesures pour l'agriculture. À +5, il manque des cibles chiffrées dans au moins quatre domaines pour monter plus haut.",
 "1":"Total de +1 ou +2, ou programme sans mesure pour l'agriculture : il ne peut pas aller plus haut.",
 "0":"Total de 0 : autant de reculs que de mesures.",
 "-1":"Total de −1 ou −2 : les reculs pèsent plus que les mesures.",
 "-2":"Total de −3 ou −4 : des reculs dans plusieurs domaines, presque rien pour baisser les émissions.",
 "-3":"Total de −5 ou moins : des reculs majeurs, comme démonter des éoliennes ou abroger le Pacte vert européen, sans rien pour baisser les émissions.",
 g:"Le programme parle du climat sans mesure assez précise pour être notée.",
 x:"Pas de programme publié sur le climat, ou programme pas encore lu avec cette grille."};
/* d : pour chaque domaine [points pour, points contre, texte] */
const CLIM={
 melenchon:{d:{obj:[1,0,"−65 % d'émissions d'ici 2033, sortie des énergies fossiles avant 2050",1],tra:[1,0,"SNCF renationalisée, vols intérieurs supprimés quand le train met moins de 4 heures"],agr:[1,0,"moins d'engrais et de pesticides, fermes-usines interdites, deux fois moins de protéines animales",1],log:[1,0,"isolation d'au moins 700 000 logements par an, location des passoires réellement interdite",1],ele:[1,0,"100 % de renouvelables au plus tard en 2060, au moins 45 GW d'éolien en mer",1]},why:"Il veut aussi fermer peu à peu les centrales nucléaires à 60 ans : c'est l'un des six scénarios étudiés par RTE pour atteindre la neutralité carbone. Depuis le 13 décembre, Les Écologistes le soutiennent, avec L'Avenir en commun pour programme.",u:[["Programme climat (votons-2027.fr)",SRC.vMelenchon],["Objectif de −65 % (votons-2027.fr)",SRC.vMelenchonP],["Scénarios de RTE (Assemblée nationale)",SRC.cRTE6]]},
 glucksmann:{why:"Total de +5, mais des cibles chiffrées dans trois domaines seulement (objectif, logements, électricité) : la note reste « favorable ». Le chiffrage d'ensemble de 200 milliards d'euros est un budget, pas une cible.",d:{obj:[1,0,"−90 % en 2040, neutralité carbone en 2050, 200 milliards d'euros d'argent public sur le quinquennat",1],tra:[1,0,"plan national pour le rail, fin des avantages fiscaux des transports polluants"],agr:[1,0,"forte baisse des produits chimiques, aides agricoles réformées : fin des aides à l'hectare, soutien au bio"],log:[1,0,"relance de MaPrimeRénov', un million de pompes à chaleur",1],ele:[1,0,"renouvelables au moins doublées d'ici 2035, réacteurs existants prolongés",1],},u:[["Programme climat (votons-2027.fr)",SRC.vGlucksmann],["Agriculture (votons-2027.fr)",SRC.gluPac]]},
 roussel:{d:{obj:[1,0,"une politique « conforme aux recommandations du Giec », 140 milliards d'euros par an, sortie des énergies fossiles avant 2050"],tra:[1,0,"transports publics gratuits, trains du quotidien, fret"],agr:[1,0,"limites aux élevages industriels, lutte contre la déforestation importée"],log:[1,0,"loi de programmation pour rénover les logements"],ele:[1,0,"investir massivement dans les renouvelables et le nucléaire"]},why:"Total de +5, mais une seule cible chiffrée : la note reste « favorable ». Elle repose sur son programme de 2022, le dernier publié, que votons-2027.fr retient pour 2027. Les montants par secteur (25 milliards d'euros par an pour les transports, par exemple) sont des budgets, pas des cibles.",u:[["Programme climat (votons-2027.fr)",SRC.vRoussel],["Lettre au Shift Project, 2022",SRC.shiftRoussel],["Renouvelables et nucléaire (Public Sénat, 2022)",SRC.roussel2022]]},
 villepin:{d:{obj:[1,0,"neutralité carbone en 2050 et 2 tonnes de CO2 par habitant inscrites dans la Constitution, prix du carbone"],tra:[1,0,"un million de petites voitures électriques en location sociale, voitures partagées dans les campagnes",1],agr:[1,0,"pesticides divisés par deux d'ici 2030, 20 % de fermes bio, haies et mares restaurées",1],log:[0,0,"pas de mesure relevée"],ele:[1,0,"nucléaire et renouvelables « contre les énergies fossiles »"]},why:"",u:[["Programme climat (votons-2027.fr)",SRC.vVillepin]]},
 tondelier:{d:{obj:[1,0,"planifier les investissements pour la neutralité carbone en 2050"],tra:[1,0,"110 km/h sur autoroute pour les véhicules thermiques, pistes cyclables doublées, extensions d'aéroports gelées",1],agr:[1,0,"21 % de bio en 2030 et 25 % en 2032, moratoire sur les méga-bassines",1],log:[0,0,"pas de mesure relevée dans les 40 mesures publiées"],ele:[0,0,"pas de mesure relevée dans les 40 mesures publiées"]},why:"Candidature retirée le 13 décembre 2026 : elle soutient Jean-Luc Mélenchon.",u:[["Programme climat (votons-2027.fr)",SRC.vTondelier]]},
 branco:{d:{obj:[0,-1,"pas d'objectif chiffré ; relancer l'exploration de pétrole et de gaz en Guyane, interdite par la loi depuis 2017"],tra:[1,0,"fret ferroviaire et maritime, fin de l'exemption de taxe sur le carburant des vols intérieurs"],agr:[1,0,"sortie des élevages en cage et laitiers intensifs, fin des importations de soja et de maïs pour le bétail"],log:[1,0,"aides recentrées sur l'électrification du chauffage et la rénovation complète"],ele:[1,0,"14 réacteurs EPR2 avec une filière renouvelable"]},why:"",u:[["Programme écologie (votons-2027.fr)",SRC.vBranco],["Loi du 30 décembre 2017",SRC.cHulot]]},
 attal:{d:{obj:[1,0,"diviser par deux les émissions en dix ans, énergies fossiles à 30 % en 2035",1],tra:[1,0,"location sociale et bonus pour l'électrique d'occasion, camions électriques, bornes de recharge"],agr:[0,0,"pas de mesure relevée"],log:[1,0,"pompes à chaleur, géothermie, réseaux de chaleur"],ele:[1,0,"renouvelables multipliées par cinq d'ici 2035",1]},why:"Son total serait de +4, mais sans mesure pour l'agriculture, la note s'arrête à « plutôt favorable ».",u:[["Programme climat (votons-2027.fr)",SRC.vAttal]]},
 philippe:{d:{obj:[0,0,"électrifier les usages pour sortir du pétrole et du gaz, sans objectif chiffré"],tra:[1,0,"20 % du fret par le rail, même aide pour une voiture électrique d'occasion que neuve",1],agr:[0,0,"pas de mesure relevée"],log:[1,-1,"la rénovation est une priorité, mais moratoire sur l'interdiction de louer les passoires et sur les normes RE2020"],ele:[1,0,"renouvelables « là où elles sont efficaces », géothermie et biométhane"]},why:"",u:[["Programme climat (votons-2027.fr)",SRC.vPhilippe]]},
 mikolajczak:{d:{obj:[0,0,"prix du carbone d'au moins 100 € la tonne en 2030, sans objectif de baisse chiffré"],tra:[1,0,"carburants taxés selon leurs émissions, recettes rendues aux ménages"],agr:[0,0,"renvoyée à une convention citoyenne"],log:[1,0,"fioul et gaz taxés, 20 % des recettes pour la rénovation et l'électrification"],ele:[0,0,"pas de mesure relevée"]},why:"",u:[["Programme climat (votons-2027.fr)",SRC.vMiko]]},
 asselineau:{d:{obj:[0,0,"pas d'objectif chiffré"],tra:[1,0,"70 % du fret par le rail sur les grands axes, écotaxe sur les poids lourds étrangers, petites lignes maintenues",1],agr:[1,0,"fermes-usines interdites, glyphosate interdit sans perte de revenu pour les agriculteur·rices"],log:[0,0,"pas de mesure relevée"],ele:[0,0,"rien de précis, à part le soutien à une « énergie propre »"]},why:"",u:[["Programme écologie (votons-2027.fr)",SRC.vAsselineau]]},
 polony:{d:{obj:[0,0,"pas d'objectif chiffré"],tra:[1,0,"part du rail dans le fret portée de 9 à 25 %, des transports publics dans chaque bassin de vie",1],agr:[0,0,"pas de mesure relevée"],log:[1,0,"sortie progressive du fioul, pompes à chaleur réversibles"],ele:[0,0,"énergie locale et géothermie, rien sur l'éolien et le solaire"]},why:"",u:[["Programme écologie (votons-2027.fr)",SRC.vPolony]]},
 kazib:{d:{obj:[0,0,"pas d'objectif chiffré"],tra:[1,0,"un effort « sans précédent » pour les transports collectifs, en expropriant les grands groupes de l'automobile"],agr:[0,0,"pas de mesure relevée"],log:[0,0,"pas de mesure relevée"],ele:[0,0,"pas de mesure relevée"]},why:"",u:[["Programme écologie (votons-2027.fr)",SRC.vKazib]]},
 arthaud:{d:{obj:[0,0,"pas d'objectif chiffré : pour Lutte ouvrière, seule une économie planifiée, sans concurrence, pourra sauver la planète"],tra:[1,0,"transports en commun gratuits"],agr:[0,0,"pas de mesure relevée"],log:[0,0,"pas de mesure relevée"],ele:[0,0,"pas de mesure relevée"]},why:"",u:[["Programme (votons-2027.fr)",PROFILS.arthaud.u],["Brochure de Lutte ouvrière, été 2026",SRC.loBrochure]]},
 labib:{d:{obj:[0,0,"pour elle, le réchauffement ne peut pas être réglé dans le capitalisme"],tra:[0,0,"pas de mesure précise"],agr:[0,0,"pas de mesure précise"],log:[0,0,"adapter tout de suite à la chaleur les logements populaires (adaptation, pas baisse des émissions)"],ele:[0,0,"pas de mesure précise"]},why:"Elle propose de travailler moins, de produire selon les besoins plutôt que pour le profit, et de consacrer à la transition écologique l'argent qui paie aujourd'hui les intérêts de la dette.",u:[["Lyon Bondy Blog, 26 juin 2026",SRC.labibLBB],["Lettre au rapporteur du budget, 26 oct. 2026",SRC.labibJuvin],["Fête de l'Humanité, 12 sept. 2026",SRC.labibHuma]]},
 dupontaignan:{d:{obj:[0,0,"pas d'objectif chiffré"],tra:[1,-1,"remplacer les 10 millions de véhicules les plus gourmands, ferroutage, trains à hydrogène ; mais suppression de l'objectif européen de 2035 pour les voitures neuves",1],agr:[1,-1,"haies et pratiques traditionnelles payées aux agriculteur·rices ; mais fin du Pacte vert européen pour l'agriculture et de l'objectif « zéro artificialisation nette »"],log:[1,0,"plan d'isolation, budget de MaPrimeRénov' doublé (de 3 à 6 milliards d'euros)"],ele:[0,-1,"fin des aides de l'État à l'éolien et au solaire"]},why:"",u:[["Programme climat (votons-2027.fr)",SRC.vNDA],["Programme économie (votons-2027.fr)","https://votons-2027.fr/candidats/dupont-aignan/programme/economie"]]},
 lisnard:{d:{obj:[0,0,"pas d'objectif chiffré ; une fiscalité écologique sans hausse globale"],tra:[0,0,"pas de mesure pour baisser les émissions"],agr:[1,-1,"carbone stocké dans les sols payé aux agriculteur·rices, engrais azotés décarbonés ; mais zones sans pesticides ramenées à 5 mètres, fin du conseil séparé de la vente de pesticides, protections de l'eau allégées"],log:[0,-1,"l'interdiction de louer les passoires thermiques remplacée par un bonus-malus"],ele:[0,-1,"renouvelables ramenées au « droit commun », sans leurs aides, pour financer le nucléaire"]},why:"Le programme mise aussi sur le captage du CO2 et l'hydrogène dans l'industrie, un secteur que la grille ne note pas à part.",u:[["Programme climat (votons-2027.fr)",SRC.vLisnard],["Programme de Nouvelle Énergie",SRC.nePrg]]},
 philippot:{d:{obj:[0,0,"pas d'objectif chiffré"],tra:[0,-1,"garder la voiture thermique après 2035"],agr:[1,0,"permaculture et bio à l'échelle locale, circuits courts"],log:[0,0,"pas de mesure relevée"],ele:[0,-2,"en finir avec l'éolien, sur terre et en mer, et démonter les éoliennes installées"]},why:"",u:[["Programme écologie (votons-2027.fr)",SRC.vPhilippot]]},
 retailleau:{d:{obj:[0,-1,"pas d'objectif chiffré ; retirer le principe de précaution de la Charte de l'environnement"],tra:[0,0,"pas de mesure relevée"],agr:[0,-1,"réautoriser des néonicotinoïdes, supprimer l'Office français de la biodiversité"],log:[0,-1,"fin de l'interdiction de louer les passoires thermiques"],ele:[0,-1,"abroger « immédiatement » le volet électricité de la programmation énergétique (PPE 3) ; fin de l'argent public pour l'éolien et le solaire"]},why:"Il prolonge les réacteurs nucléaires jusqu'à 80 ans et construit des EPR2. En septembre 2026, il affirmait : « on n'y peut rien sur le climat », pour défendre l'adaptation ; les déclarations ne comptent pas dans la note.",u:[["Projet (votons-2027.fr)",SRC.vRetailleau],["Renouvelables, 7 mai 2026 (Parlons politique)",SRC.retEnr],["Passoires thermiques (PAP, 2 nov. 2026)",SRC.retPap],["Pleinchamp, 21 sept. 2026",SRC.retPleinchamp]]},
 zemmour:{d:{obj:[0,-2,"abroger toutes les règles du Pacte vert européen"],tra:[1,-1,"plan européen pour le fret ferroviaire et fluvial ; mais suppression de l'objectif de 2035 pour les voitures neuves"],agr:[0,-1,"stopper la conversion au bio dans les filières en tension, abroger la stratégie « de la ferme à la fourchette »"],log:[0,-1,"supprimer la directive sur la performance énergétique des bâtiments"],ele:[0,-1,"couper tous les financements de l'éolien"]},why:"Son programme est celui des européennes de 2024.",u:[["Programme climat (votons-2027.fr)",SRC.vZemmour]]},
 lepen:{d:{obj:[0,-2,"s'oppose au Pacte vert européen et en demande la suspension ; supprime le fonds vert, sauf pour les inondations et les feux de forêt"],tra:[0,-1,"revenir sur l'objectif de 2035 pour les voitures neuves, supprimer le plan vélo"],agr:[0,0,"pas de mesure relevée"],log:[0,-1,"abroger les règles sur la location des passoires thermiques (annonce de Jordan Bardella, juin 2024)"],ele:[0,-2,"arrêter les projets éoliens, démonter peu à peu les parcs existants, supprimer les tarifs d'achat des renouvelables"]},why:"Il relance le nucléaire, l'hydroélectricité et l'hydrogène, mais ne fixe aucun objectif de baisse des émissions.",u:[["« 22 mesures » du RN (votons-2027.fr)",SRC.vLepen],["Programme européen : 2035 (Public Sénat)",SRC.rn2035],["Pacte vert (L'Info durable, AFP)",SRC.rnPacteVert],["Profession de foi des européennes 2024",SRC.rnProfession],["Passoires thermiques (Reporterre)",SRC.rnPassoires]]},
 riner:{x:1,why:"Programme pas encore publié : aucune proposition sur le climat relevée.",u:[["État des programmes (votons-2027.fr)",SRC.vListe]]},
 lalanne:{x:1,why:"Son programme publié ne contient pas de partie sur l'écologie ou le climat.",u:[["votons-2027.fr",SRC.vLalanne]]},
 egger:{x:1,why:"Son programme porte sur un seul sujet, le référendum d'initiative citoyenne.",u:[["votons-2027.fr",SRC.vQuiz]]},
 lassalle:{x:1,why:"Pas de programme publié trouvé pour cette candidature.",u:[]},
 markovic:{x:1,why:"Programme du Parti animaliste pas encore lu avec cette grille.",u:[]}
};
const CLIMP={
 kid:[
  "Les transports sont le premier secteur émetteur de la France : 34 % des émissions en 2025. Viennent ensuite l'agriculture (22 %), l'industrie (16 %), puis les logements et bureaux (15 %).",
  "L'agriculture est aussi la première consommatrice d'eau : 58 % de l'eau prélevée et non rendue aux rivières et aux nappes, surtout pour l'irrigation.",
  "Les énergies fossiles (pétrole, gaz, charbon) représentaient encore 57 % de l'énergie consommée en 2024 et près de 65 % des émissions. L'objectif officiel : 40 % de l'énergie en 2030, 30 % en 2035, et la neutralité carbone en 2050.",
  "Le rythme actuel ne suffit pas : les émissions ont baissé d'environ 2 % en 2025, alors qu'il faudrait près de 4,5 % par an pour tenir l'objectif de 2030.",
  "Selon RTE, qui gère le réseau électrique, la neutralité carbone est impossible sans développer fortement l'éolien et le solaire. RTE a étudié six scénarios : trois avec de nouveaux réacteurs nucléaires, trois sans."],
 kidSrc:[["Chiffres clés du climat (ministère)",SRC.cSecteurs],["Insee, agriculture et eau",SRC.cEauAgri],["info.gouv.fr, énergies fossiles",SRC.cGouvFoss],["Élysée, neutralité carbone 2050",SRC.cElysee2050],["Assemblée nationale, rythme de baisse",SRC.cAN2025],["RTE (Banque des territoires)",SRC.rte],["RTE, six scénarios (Assemblée nationale)",SRC.cRTE6]],
 meth:[
  "Cinq domaines, les mêmes pour toutes les candidatures : l'objectif, les transports, l'agriculture (avec l'eau et les sols), les logements et bureaux, l'électricité. Ils suivent les grands secteurs qui émettent, comme dans les rapports du Giec.",
  "Dans chaque domaine : +1 si le programme prévoit des mesures concrètes pour baisser les émissions, −1 s'il revient sur une règle ou une aide en place. Un domaine peut avoir les deux. −2 pour les reculs majeurs : interdire ou démonter des éoliennes ou des panneaux solaires ; abroger ou suspendre le Pacte vert européen, sortir de l'accord de Paris, ou mettre en doute le réchauffement.",
  "Le total va de −8 à +5. +5 avec des cibles chiffrées (combien, pour quand) dans au moins quatre domaines : très favorable. De +3 à +5 sinon : favorable. +1 ou +2 : plutôt favorable. 0 : mitigé. −1 ou −2 : plutôt défavorable. −3 ou −4 : défavorable. −5 ou moins : très défavorable. Les traits de la jauge suivent : trois traits verts tout en haut, trois traits rouges tout en bas.",
  "L'agriculture compte double dans un sens : sans aucune mesure pour la rendre plus durable, un programme ne peut pas dépasser « plutôt favorable », quel que soit son total. C'est le deuxième secteur émetteur et le premier consommateur d'eau.",
  "Ce qui compte pour l'agriculture : moins d'engrais azotés et de pesticides, moins d'eau, un élevage moins intensif, le bio ou l'agroécologie, le carbone stocké dans les sols. Reculs : réautoriser des pesticides interdits, réduire les zones sans pesticides, affaiblir la protection de l'eau, des sols ou de la nature.",
  "Arrêter de soutenir l'éolien et le solaire est un recul, car RTE juge la neutralité carbone impossible sans eux ; ne pas construire de nouveaux réacteurs n'en est pas un, car trois des scénarios de RTE s'en passent.",
  "Ne comptent pas : les zones à faibles émissions (ZFE), qui visent d'abord la pollution de l'air ; les baisses de prix de l'énergie, que beaucoup de candidatures proposent sous des formes très différentes ; l'adaptation au climat qui change (eau, chaleur, incendies) ; l'industrie, rarement détaillée dans les programmes ; les déclarations et les votes, qui ont leurs propres rubriques. Seul compte le dernier programme écrit publié par la candidature ou son parti, avec sa date, lu le plus souvent via votons-2027.fr, qui renvoie aux documents officiels.",
  "Le nombre de mesures ne compte pas : un programme long gagnerait d'office, même avec des mesures mineures. Ce qui départage les meilleurs programmes, c'est d'avoir chiffré où l'on va, domaine par domaine.",
  "Ce thermomètre ne juge ni l'efficacité ni le coût des mesures. C'est une grille éditoriale, publiée pour être discutée, et appliquée de la même façon à tous. Un programme incomplet peut changer de note quand il sera publié en entier."],
 methSrc:[["Chiffres clés du climat (ministère)",SRC.cSecteurs],["RTE (Banque des territoires)",SRC.rte],["RTE, six scénarios (Assemblée nationale)",SRC.cRTE6],["votons-2027.fr",SRC.vListe]]
};

/* --- Thème Climat : candidatures vérifiées à cette occasion --- */
POS.climat.polony=["Part du rail dans le fret portée de 9 % à 25 % ; des transports publics dans chaque bassin de vie ; sortie progressive du fioul et pompes à chaleur réversibles","Programme de Natacha Polony (via votons-2027.fr)","v","Baisse des émissions"];
POS.climat.kazib=["Un effort « sans précédent » pour les transports collectifs, en expropriant les grands groupes de l'automobile et de la métallurgie","Programme d'Anasse Kazib (via votons-2027.fr)","v","Report vers les transports collectifs"];
POS.climat.mikolajczak=["Prix du carbone d'au moins 100 € la tonne en 2030 ; 80 % des recettes rendues chaque mois aux ménages, 20 % pour la rénovation et l'électrification","Programme d'Équinoxe (via votons-2027.fr)","v","Baisse des émissions, revenus rendus aux ménages"];
POS.climat.asselineau=["70 % du fret par le rail sur les grands axes ; écotaxe sur les poids lourds étrangers ; petites lignes de train maintenues","Programme de l'UPR (via votons-2027.fr)","v","Report de la route vers le rail"];
POS.climat.philippot=["En finir avec l'éolien et démonter les éoliennes installées ; garder la voiture thermique après 2035 ; investir dans le nucléaire et l'hydroélectricité","Programme des Patriotes (via votons-2027.fr)","r","Démonter des parcs qui produisent déjà une électricité bas carbone ; plus d'émissions dans les transports"];
POS.climat.branco=["14 réacteurs EPR2 et des renouvelables ; électrifier les derniers usages des énergies fossiles ; fin de l'exemption de taxe sur le carburant des vols intérieurs ; relancer l'exploration de pétrole et de gaz en Guyane","Programme des Ruches (via votons-2027.fr)","o","Électricité bas carbone et moins d'énergies fossiles, mais une relance de l'exploration pétrolière"];

/* --- normalisation : espaces insécables --- */
(()=>{const G=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=G(o[i]);return o}if(o&&typeof o==='object'){for(const k of Object.keys(o))o[k]=G(o[k]);return o}return typeof o==='string'&&!/^https?:/.test(o)?o.replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»').replace(/(\d) %/g,'$1\u00a0%').replace(/(\d) €/g,'$1\u00a0€').replace(/(\d) (km|heures|ans|tonnes|milliards|millions|réacteurs|points)\b/g,'$1\u00a0$2'):o};
 G(CLIM);G(CLIM_DEF);G(CLIMP);G(SOND);G(CLIM_DOM);G(CLIM_LAB);['polony','kazib','mikolajczak','asselineau','philippot','branco'].forEach(id=>G(POS.climat[id]));
 ['statut','flag'].forEach(k=>FX('tondelier',k,G));FX('melenchon','soutiens',G);
 NBW(CLIM);NBW(CLIMP);NBW(SOND);NBW(CLIM_DOM);})();

/* ===================== v18 : mises à jour du 23 déc. 2026 (droite et centre, autres candidatures) ===================== */
Object.assign(SRC,{
 retDesig:"https://www.publicsenat.fr/actualites/politique/presidentielle-bruno-retailleau-designe-candidat-par-les-adherents-lr",
 debat12:"https://www.parlons-politique.fr/elections/sans-accord-sur-une-primaire-a-droite-les-electeurs-risquent-de-voir-les-candidatures-se-disperser-en-2027_33026/",
 hollandeJanv:"https://lcp.fr/actualites/il-faut-qu-il-y-ait-un-rassemblement-large-francois-hollande-fixe-ses-conditions-pour",
 bertrandIndep:"https://www.parlons-politique.fr/elections/xavier-bertrand-peut-il-imposer-sa-candidature-sans-primaire-alors-que-la-percee-de-david-lisnard-bouscule-deja-la-droite_32867/",
 cazeneuveGlu:"https://lcp.fr/actualites/presidentielle-2027-bernard-cazeneuve-officialise-son-soutien-a-la-candidature-de"
});
(()=>{const D=" Pas de candidature commune de la droite et du centre : 187 parlementaires proposent un débat entre les quatre candidats le 12 janvier 2027 ; Édouard Philippe, Gabriel Attal et Bruno Retailleau ont accepté, David Lisnard demande d'abord une primaire.";
 SETX("retailleau",{statut:"Désigné candidat des Républicains par les adhérents (73,8 %, avril 2026), sans primaire."+D});
 SETX("attal",{statut:"Candidat déclaré (Renaissance)."+D});
 SETX("philippe",{statut:"Candidat déclaré depuis 2024 (Horizons) ; il refuse une primaire."+D});
 SETX("lisnard",{statut:"Candidat déclaré (Nouvelle Énergie) ; il demande une primaire ouverte avant tout débat."+D});
 ["retailleau","attal","philippe","lisnard"].forEach(id=>FX(id,"src",s=>(s||[]).concat([["Débat proposé le 12 janvier (Parlons politique)",SRC.debat12]])));
 FX("retailleau","src",s=>[["Désigné par les adhérents LR, 73,8 % (Public Sénat)",SRC.retDesig]].concat(s));
 const G=x=>x.replace(/(\d) %/g,'$1\u00a0%');["retailleau","attal","philippe","lisnard"].forEach(id=>FX(id,"statut",G));})();
OTHERS.push(["Delphine Batho","Génération écologie","partiel",null],["Olivier Becht","Sans étiquette (« l'extrême centre »)","complet",null]);
OTHERS.forEach(o=>{o[1]=o[1].replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»')});

/* ===================== v19 : configuration du site publié ===================== */
const SITE={
 nom:"Comparateur de programmes 2027",
 auteur:"Voter sur pièces",        /* pseudo choisi */
 contact:"votersurpieces@proton.me",       /* adresse électronique du pseudo */
 depot:"",         /* adresse du dépôt GitHub (code source) */
 url:"https://comparateurdeprogrammes2027.fr",           /* adresse du site, ex. https://exemple.fr */
 hebergeur:"Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis"
};

/* ---- v20 (23 déc. 2026, midi) : chiffrage gradué, statut du programme de David Lisnard, programmes des élections précédentes ---- */
Object.assign(SRC,{
 lisnardPasProg:"https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793",
 lfiBudDetail:"https://www.france-epargne.fr/news/melenchon-presente-un-contre-budget-2027-1064-milliards-de-recettes-25-milliards-pour-la-dette",
 retaiPlanLCP:"https://lcp.fr/actualites/face-a-une-france-quasiment-en-faillite-bruno-retailleau-presente-un-plan-d-economies-de",
 rnContreBud:"https://acteurspublics.fr/articles/la-reforme-de-letat-et-des-collectivites-au-coeur-des-economies-programmees-par-le-rn/"
});
/* Programme : David Lisnard n'a pas encore présenté son programme officiel (LCP, 14 déc. 2026) */
SETX("lisnard",{prog:{s:"partiel",t:"Pas encore de programme officiel : au 14 décembre 2026, David Lisnard ne l'avait pas présenté (LCP). En attendant : 245 mesures sur le site de Nouvelle Énergie et ses discours",u:SRC.lisnardPasProg}});
/* Chiffrage, en quatre niveaux appliqués à tous :
   oui    = coût et financement de tout le programme, mesure par mesure ;
   detail = un budget ou un plan chiffré ligne par ligne (chaque recette, dépense ou économie avec son montant), qui ne couvre pas encore tout le programme ;
   obj    = des totaux annoncés (économies, déficit visé), sans le détail ligne par ligne ;
   non / nt = rien de chiffré / rien trouvé. */
SETX("melenchon",{ch:["detail","Budget détaillé pour 2027, présenté le 14 oct. 2026 avec Éric Coquerel, président de la commission des finances : 106,4 Md€ de recettes en plus (fin de la flat tax, ISF climatique, taxe Zucman, successions…), 81,7 Md€ de dépenses nouvelles, 25 Md€ pour réduire la dette. Le chiffrage de tout le programme est annoncé pour le début de 2027.",SRC.lfiBudDetail]});
SETX("retailleau",{ch:["detail","Plan détaillé ligne par ligne (12 oct. 2026) : 197 Md€ d'économies d'ici 2032, dont 146 Md€ pour réduire la dépense et la dette, le reste rendu en baisses d'impôts et de cotisations. Aucun engagement chiffré sur les 280 Md€ de dépenses de santé.",SRC.retaiPlanLCP]});
FX("lepen","ch",v=>["detail","Contre-budget et trajectoire détaillés (6 oct. 2026) : 140 Md€ d'économies nettes d'ici 2032, poste par poste, et une « règle d'or » par référendum. Les recettes et le coût des promesses de 2022 ne sont pas détaillés ; pas de programme 2027 complet.",SRC.rnContreBud]);
SETX("lisnard",{ch:["obj","Des totaux seulement, annoncés dans un discours (Saint-Raphaël, 3 juill. 2026) : 80 Md€ d'économies la première année, au moins 200 Md€ par an en fin de mandat, dont 120 Md€ rendus en baisses de cotisations. Pas de détail ligne par ligne ; programme officiel pas encore présenté.",SRC.neChif]});
["attal","philippe","villepin"].forEach(id=>FX(id,"ch",v=>["obj",v[1],v[2]]));
/* Programmes des élections précédentes : bandeau en tête de page */
SETX("lepen",{old:{y:"2022",t:"Marine Le Pen n'a pas encore publié de programme pour 2027. Les positions de cette page viennent surtout de son programme de 2022 (« 22 mesures ») et des textes du RN depuis : législatives de 2024, contre-budgets, trajectoire budgétaire d'octobre 2026."}});
SETX("roussel",{old:{y:"2022",t:"Fabien Roussel n'a pas encore publié de programme pour 2027. Les positions de cette page viennent surtout de son programme de 2022 (« La France des jours heureux »), complété par des textes de 2026 : congrès du PCF, tracts, entretiens."}});
SETX("zemmour",{old:{y:"2022",t:"Éric Zemmour n'a pas encore publié de programme pour 2027. Les positions de cette page viennent de son programme présidentiel de 2022, du programme de Reconquête aux européennes de 2024 et de déclarations récentes."}});

/* ---- v21 (23 déc. 2026, après-midi) : vérification sur les sites officiels des candidatures ---- */
Object.assign(SRC,{
 siteLePen:"https://marinelepen.com/materiel-de-campagne",
 siteRN:"https://rassemblementnational.fr/",
 rnLeg2024:"https://www.lagazettedescommunes.com/wp-content/uploads/2024/07/programme-rn-legislatives2024.pdf",
 lpEnergie:"https://marinelepen.com/materiel-de-campagne/une-energie-moins-chere/01a21885-6629-79f3-8970-2f0504345a23",
 lpRepublique:"https://marinelepen.com/materiel-de-campagne/defendons-la-republique/01a21885-6629-7f9d-8970-2f05047d2396",
 lpMaires:"https://marinelepen.com/materiel-de-campagne/aux-maires-de-france/01a21885-662a-79be-ade6-1a02188a90c7",
 lpPompiers:"https://marinelepen.com/materiel-de-campagne/aux-pompiers/01a2408f-d545-7a5e-96ee-77af3129426b",
 lpRenaissance:"https://marinelepen.com/materiel-de-campagne/pour-la-france-la-renaissance/01a21885-6628-71db-abdc-3027b8d434b6",
 retaiProjet:"https://www.avecretailleau.fr/projet",
 retaiTraj:"https://www.avecretailleau.fr/projet/mesure/la-trajectoire-financiere-du-projet-197-md-dont-146-md-pour",
 lfiProgSite:"https://melenchon2027.fr/programme/livre/",
 lfiPlansInv:"https://melenchon2027.fr/programme/plans-investissement/",
 lfiBudgetPdf:"https://melenchon2027.fr/wp-content/uploads/2026/10/Comment-nous-allons-remettre-de-l-ordre-dans-les-comptes-publics.pdf",
 neFAQchif:"https://www.unenouvelleenergie.fr/questions/le-programme-de-david-lisnard-est-il-chiffre/",
 glRevEco:"https://glucks2027.fr/revolution-ecologique/",
 glSalaire:"https://monsalaire.glucks2027.fr/",
 glTravail:"https://cahierdenoel.glucks2027.fr/produire-en-france/",
 glEcole:"https://cahierdenoel.glucks2027.fr/sauver-l-ecole/",
 glNum:"https://cahierdenoel.glucks2027.fr/combat-du-xxie-siecle/",
 glBxl:"https://cahierdenoel.glucks2027.fr/raphael-a-bruxelles/",
 glActe1:"https://www.place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i",
 glInstit:"https://acteurspublics.fr/articles/raphael-glucksmann-veut-que-le-maire-ne-soit-plus-loblige-du-prefet/"
});
/* Ce que chaque candidature a publié, vérifié sur son site (on décrit, on ne note pas la longueur) */
SETX("melenchon",{docs:{d:"23 déc. 2026",t:"L'Avenir en commun, 5e édition (1 069 mesures selon LFI), des plans thématiques, quatre plans d'investissement détaillés (BTP et logement, automobile, textile, restauration de la nature), les accords de coalition avec ses alliés, et un budget 2027 de 24 pages chiffré mesure par mesure.",u:[["Programme",SRC.lfiProgSite],["Plans d'investissement",SRC.lfiPlansInv],["Budget 2027 (PDF)",SRC.lfiBudgetPdf]]}});
SETX("retailleau",{docs:{d:"23 déc. 2026",t:"150 mesures sur 14 thèmes, chacune avec son contexte, son engagement et son financement ; 6 thèmes annoncés mais pas encore publiés (justice, sécurité, culture, santé, tourisme, écologie) ; deux simulateurs (salariés, employeurs) et 60 questions-réponses.",u:[["Le projet",SRC.retaiProjet],["Trajectoire financière",SRC.retaiTraj]]}});
SETX("lisnard",{docs:{d:"23 déc. 2026",t:"Trois textes d'orientation et cinq pages thématiques (éducation, sécurité, santé, agriculture, immigration), environ 13 000 mots en tout, deux carnets (agriculture, santé), un « livre noir de la bureaucratie » et des questions-réponses. Rien sur les droits des femmes ni sur la mer. Son programme officiel n'est pas encore présenté.",u:[["Notre programme",SRC.nePrg],["Est-il chiffré ?",SRC.neFAQchif]]}});
SETX("glucksmann",{docs:{d:"23 déc. 2026",t:"Un livret de 24 pages sur la révolution écologique (« les 100 premiers jours », 9 nov. 2026), un simulateur de salaire, un cahier de campagne avec ses propositions sur le travail, l'école, l'écologie et le numérique (déc. 2026), et la « vision » de Place publique (Acte I, 42 chantiers). Pas encore de programme complet : ses documents de campagne ne disent encore rien de la famille, de la justice, des discriminations, de la laïcité ou du handicap.",u:[["Révolution écologique",SRC.glRevEco],["Simulateur de salaire",SRC.glSalaire],["Cahier de campagne",SRC.glTravail],["Acte I",SRC.glActe1]]}});
SETX("lepen",{docs:{d:"23 déc. 2026",t:"Aucun programme 2027 sur son site de campagne : des tracts et des lettres (énergie, sécurité et immigration, maires, pompiers) et des visuels ; le tract « Pour la France, la Renaissance » ne donne que six titres sans mesure. Le site du RN propose les programmes des législatives et des européennes de 2024, le contre-budget 2026 du groupe RN et un livret pour les entreprises.",u:[["Site de campagne",SRC.siteLePen],["Documents du RN",SRC.siteRN]]}});
/* Chiffrage : la règle s'applique au programme 2027 publié ; sans programme 2027, pas de chiffrage de programme */
SETX("lepen",{ch:["non","Pas de programme 2027, donc pas de chiffrage de programme. Le 6 oct. 2026, elle a annoncé 140 Md€ d'économies d'ici 2032 en conférence de presse, mais aucun document chiffré n'est publié sur son site de campagne ; le site du RN ne propose que le contre-budget 2026 du groupe RN (oct. 2025).",SRC.siteLePen]});
SETX("melenchon",{ch:["detail","Budget 2027 de 24 pages publié sur son site : 14 recettes et une quinzaine de dépenses chiffrées une à une (106,4 Md€ de recettes, 81,7 Md€ de dépenses, 24,7 Md€ pour réduire le déficit). Le document précise que ce n'est pas le chiffrage complet de L'Avenir en commun, annoncé pour début 2027 ; le Smic à 1 700 € net et le blocage du prix des carburants n'y sont pas chiffrés.",SRC.lfiBudgetPdf]});
SETX("retailleau",{ch:["detail","Sur son site : une trajectoire de 197 Md€ d'économies d'ici 2032 détaillée par postes (56 Md€ sur le fonctionnement de l'État, 32 Md€ sur son périmètre, 8 Md€ sur la fraude…), dont 146 Md€ pour le déficit et 51 Md€ rendus en baisses d'impôts, et un financement chiffré pour chaque mesure. 6 thèmes sur 20 restent à publier, dont la santé.",SRC.retaiTraj]});
SETX("lisnard",{ch:["obj","Sur son site : 200 Md€ de baisse de la dépense publique qu'il dit « documentés », sans publier ce détail, et 300 Md€ visés (discours du 29 août 2026) ; quelques mesures chiffrées une à une, comme 8 Md€ par an attendus d'une condition de cinq ans de résidence pour certaines allocations.",SRC.neFAQchif]});
SETX("glucksmann",{ch:["obj","Sur son site : 200 Md€ d'argent public sur cinq ans pour la révolution écologique, et une baisse de CSG chiffrée par un simulateur, financées par les très gros héritages et les pollueurs ; pas de budget d'ensemble publié.",SRC.glRevEco],
 prog:{s:"partiel",t:"Pas encore de programme complet : livret « Révolution écologique, les 100 premiers jours » (24 pages, 9 nov. 2026), propositions du cahier de campagne (déc. 2026) et « Acte I » de Place publique",u:SRC.glRevEco}});
BUD.lepen.n="Annonce faite en conférence de presse le 6 oct. 2026, avec Jordan Bardella et Jean-Philippe Tanguy ; aucun document chiffré sur son site de campagne.";
BUD.glucksmann={none:"200 Md€ d'argent public sur cinq ans pour l'écologie et une baisse de CSG financée par les très gros héritages, sans budget d'ensemble publié."};
/* Positions vérifiées : Marine Le Pen (site de campagne, documents du RN) */
{const L=(t,txt,src,c,why)=>{POS[t].lepen=[txt,src,c,why||""]};
 const P24="Programme du RN aux législatives, juin 2024",NO="Aucune mesure dans ses documents de campagne 2026 ni dans le programme du RN de 2024";
 L("travail","Hausse des salaires de 10 % jusqu'à trois Smic, au choix des employeurs, exonérée de cotisations patronales pendant trois à cinq ans ; annulation de la réforme de l'assurance chômage de 2024 (programme de 2024)",P24,"o","La hausse reste au bon vouloir des employeurs et coûte des cotisations ; l'annulation de la réforme protège les chômeur·euses");
 L("handicap",NO,"Site de campagne et documents du RN, 2024-2026","g","");
 L("education","Recentrer l'école sur les savoirs fondamentaux (français, sciences, histoire), « revaloriser » le métier d'enseignant sans chiffre, moins de bureaucratie, soutien à l'apprentissage (programme de 2024)",P24,"g","Trop vague pour être évalué");
 L("sport",NO,"Site de campagne et documents du RN, 2024-2026","g","");
 L("laicite","Une loi contre les « idéologies islamistes » (programme de 2024) ; en 2022, elle proposait d'interdire le voile dans tout l'espace public",P24+" ; programme présidentiel 2022","r","Vise les pratiques d'une seule religion et restreint une liberté individuelle");
 L("transports","Pas de mesure sur les transports, hormis la TVA ramenée de 20 % à 5,5 % sur les carburants","Tract « Une énergie moins chère », sept. 2026","o","Moins cher à la pompe, mais rien pour celles et ceux qui n'ont pas d'autre choix que la voiture, et plus d'émissions");
 L("agri","Contrôles renforcés des importations, prix « rémunérateurs » pour les agriculteur·rices, étiquetage de l'origine, cantines à 80 % de produits français (programme de 2024)",P24,"o","Mieux pour les revenus agricoles, sans mesure pour l'eau, les sols ou les pesticides");
 L("territoires","Les maires libres d'adhérer ou non à une intercommunalité ; dotations garanties ; fusion du département et de la région ; « démétropolisation » pour rééquilibrer les moyens vers les campagnes et les villes moyennes","Lettre aux maires de France, nov. 2026","o","Plus de moyens promis aux communes, sans chiffre ; la fusion supprime un échelon élu");
 L("mer","Un ministère d'État de la Mer et de l'Outre-mer ; rien sur la pêche (programme de 2024)",P24,"g","Pas de mesure précise");
 L("animaux",NO,"Site de campagne et documents du RN, 2024-2026","g","");
 L("numerique",NO,"Site de campagne et documents du RN, 2024-2026","g","");
 L("tpe","Supprimer la cotisation foncière des entreprises (CFE) ; transmettre une TPE ou une PME sans impôt si l'héritier la garde dix ans ; pas d'impôt sur les sociétés pendant cinq ans pour une entreprise créée par un moins de 30 ans (2024)","Site de campagne, oct. 2026 ; "+P24,"o","Moins d'impôts pour les entreprises ; la CFE finance aujourd'hui les communes et les intercommunalités, sans compensation annoncée");
 L("groupes","Pas de mesure visant les grands groupes : le programme de 2024 parle de « relocalisations industrielles », sans détail",P24,"g","");
 L("monde","Refuser tout transfert à l'Union européenne en défense et en diplomatie ; préférence européenne pour les achats militaires ; réserver l'espace Schengen aux ressortissant·es européen·nes ; redonner une « place de choix » à la Francophonie (programme de 2024)",P24,"n","");
 L("justice","Peines planchers rétablies ; majorité pénale abaissée à 16 ans et excuse de minorité réformée ; allocations familiales supprimées pour les familles de récidivistes ; plus d'aménagement de peine pour les violences aggravées ; peines exécutées « sans délai »","Tract « Défendons la République », oct. 2026","r","Retire des protections aux mineur·es et punit des familles entières pour les actes d'un de leurs membres");
 L("pompiers","+400 M€ pour les services d'incendie et de secours la première année, puis +200 M€ par an jusqu'à 1,2 Md€ en 2031 ; une part de la taxe sur les contrats d'assurance fléchée vers eux ; plus de recrutements, retraite des volontaires mieux reconnue, moyens aériens renforcés, peines minimales pour les agressions de pompiers","Lettre aux sapeurs-pompiers, déc. 2026","v","Plus de moyens et d'effectifs pour les secours");
 FX("lepen","old",o=>o);
 POS.immigration.lepen=["Supprimer le droit du sol ; fin de l'accord franco-algérien de 1968 ; fin des « 500 000 entrées légales par an » ; expulsion systématique des étrangers condamnés","« 22 mesures » 2022 ; contre-budget RN 2025 ; tract « Défendons la République », oct. 2026","r","Restreint des droits"];
}
/* Positions vérifiées : Raphaël Glucksmann (glucks2027.fr, cahier de campagne, Place publique) */
{const G=(t,txt,src,c,why)=>{POS[t].glucksmann=[txt,src,c,why||""]};
 const CC="Cahier de campagne, glucks2027.fr, déc. 2026",RE="Livret « Révolution écologique », 9 nov. 2026";
 G("salaires","Smic à 1 700 € net et baisse de la CSG dès le 1er septembre 2027 : de 85 à 150 € net de plus par mois pour les salaires sous 4 000 € net ; 100 produits du quotidien à prix coûtant ; une grande conférence salariale","Simulateur de salaire et "+CC,"v","Hausse directe des bas et moyens salaires, financée par les très gros héritages");
 G("impots","Hausse des impôts sur les héritages de plus de 2 millions d'euros par héritier ; réforme du pacte Dutreil pour en finir avec son usage d'optimisation ; imposition des plus-values latentes transmises au décès ; baisse de la CSG sur les salaires","Simulateur de salaire, glucks2027.fr, déc. 2026","v","Les plus gros patrimoines contribuent plus, les salarié·es paient moins");
 G("travail","Une « loi intégrale sur la dignité des travailleurs », écrite avec les syndicats ; stages de plus de deux mois payés au moins 1 000 € par mois",CC,"v","Meilleure paie des stagiaires ; la loi reste à écrire");
 G("services","Zéro poste supprimé dans l'Éducation nationale ; « l'IA contre la paperasse » pour redéployer 100 000 agents auprès des usagers ; 1 Md€ pour la sécurité civile dès juin 2027",CC+" ; "+RE,"v","Plus d'agents au contact du public");
 G("pompiers","1 Md€ d'investissement pour la sécurité civile dès juin 2027, contre les canicules et les incendies ; un fonds pour avancer l'indemnisation des sinistrés",RE,"v","Plus de moyens pour les secours");
 G("education","Jusqu'à +25 % de salaire pour les enseignant·es en milieu de carrière (+600 € net pour une professeure des écoles après 16 ans) ; zéro poste supprimé, la baisse du nombre d'élèves servant à alléger les classes, d'abord en primaire ; 4 000 écoles rénovées par an contre les canicules ; Parcoursup abrogé, réforme Blanquer remise à plat",CC,"v","Plus de moyens et des classes moins chargées");
 G("jeunesse","Une colonie de vacances pour chaque enfant ; stages payés au moins 1 000 € par mois ; pass mobilité à 1 € par jour pour les moins de 25 ans ; Parcoursup abrogé",CC+" ; "+RE,"v","Des aides concrètes pour les jeunes");
 G("culture","Une loi de programmation éducation-culture ; pas d'autre mesure sur la culture dans ses documents de campagne",CC,"g","Trop vague pour être évalué");
 G("logement","Un million de pompes à chaleur à 1 € par jour, d'abord pour les logements chauffés au fioul ou au gaz ; aides à la rénovation renforcées et stabilisées",RE,"v","Factures et émissions en baisse");
 G("transports","Leasing social : un million de voitures électriques en cinq ans, à 100 € par mois sans apport ; 5 000 lignes de covoiturage d'ici 2035 ; pass mobilité à 1 € par jour pour les moins de 25 ans",RE,"v","Se déplacer coûte moins cher et pollue moins");
 G("numerique","Fonds souverain pour l'IA, marchés publics réservés aux IA européennes, réseau social européen ; sanctions puis suspension des plateformes qui laissent passer la haine, la désinformation ou la pédocriminalité, TikTok banni s'il continue de violer la loi ; fin des publicités ciblées",CC,"v","Protège les données et les usagers");
 G("institutions","Inscrire l'urgence écologique dans la Constitution (« République écologique ») ; réformer le Conseil constitutionnel « pour renforcer son impartialité et ses moyens » ; décentraliser : le maire ne serait plus « l'obligé du préfet »",RE+" ; Acteurs publics, déc. 2026","v","Renforce les contre-pouvoirs");
 G("groupes","Transparence totale sur les marges de l'agroalimentaire ; « état d'urgence industriel » face au dumping chinois",CC,"v","Protège le pouvoir d'achat face aux marges");
 G("commerce","Droits de douane et mesures miroirs contre les produits chinois ; loi « Achetez européen » réservant une part de la commande publique aux producteurs européens",CC,"n","");
 G("monde","Soutien à l'Ukraine, « premier rempart de l'Europe » ; sanctions contre le travail forcé des Ouïghours ; devoir de vigilance des entreprises",CC+" (son action au Parlement européen)","n","");
 G("agri","Forte baisse des produits chimiques ; aides agricoles réformées : fin des aides à l'hectare, soutien au bio","Place publique, « Acte I » (via votons-2027.fr)","v","Moins de pollution de l'eau et des sols");
}
/* Climat : grille appliquée aux documents vérifiés */
CLIM.glucksmann.d.tra=[1,0,"leasing social d'un million de voitures électriques en cinq ans, 5 000 lignes de covoiturage d'ici 2035, plan national pour le rail",1];
CLIM.glucksmann.d.log=[1,0,"un million de pompes à chaleur, aides à la rénovation stabilisées",1];
CLIM.glucksmann.why="Total de +5 et des cibles chiffrées dans quatre domaines sur cinq (objectif, transports, logements, électricité), lues dans son livret du 9 novembre 2026. Ses mesures agricoles viennent du projet de Place publique et ne sont pas chiffrées. Ce thermomètre ne regarde que le climat : le reste de son programme est encore peu détaillé (voir « Programme »).";
CLIM.glucksmann.u.unshift(["Livret « Révolution écologique », 9 nov. 2026",SRC.glRevEco]);
CLIM.lepen.d.log=[1,-1,"prêt à taux zéro « 100 % Rénov' » pour rénover les logements (tract de sept. 2026), mais abroger les règles sur la location des passoires thermiques (annonce de Jordan Bardella, juin 2024)"];
CLIM.lepen.u.unshift(["Tract « Une énergie moins chère », sept. 2026",SRC.lpEnergie]);
SETX("lepen",{old:{y:"2022",t:"Marine Le Pen n'a pas encore publié de programme pour 2027 : son site de campagne ne propose que des tracts, des lettres et des visuels. Les positions de cette page viennent de ces tracts (énergie, sécurité, maires, pompiers), de son programme de 2022 (« 22 mesures ») et des programmes du RN de 2024."}});


/* ===== Thermomètres, version 1 (mise en ligne du 23 déc. 2026) : santé, pouvoir d'achat, services publics, climat =====
   Chaque domaine : [points pour (0, 0,5 ou 1), points contre (0, −0,5, −1 ou −2), texte, moyens (1 = budget ou loi ; sert au climat)].
   Évalués pour l'instant : les quatre candidatures en tête des intentions de vote. */
Object.assign(SRC,{
 lfiSante:"https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre4",
 lfiEau:"https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre1",
 glVieChere:"https://glucks2027.fr/revolution-ecologique/vie-chere/",
 glEdito:"https://glucks2027.fr/revolution-ecologique/edito/",
 vLePenPrg:"https://votons-2027.fr/candidats/le-pen/programme"
});
const TH_ORDER=["sante","pa","sp","clim"];
const TH_SCALE="Le total donne une note sur la même échelle pour tous les thermomètres, à lire de gauche à droite : trois traits rouges à gauche (très défavorable), trois traits verts à droite (très favorable).";
const TH={
 sante:{lab:"Santé",titre:"Le thermomètre santé",route:"thermometre-sante",max:4,
  intro:"La santé est le premier sujet qui comptera pour le vote, selon l'enquête Ipsos bva de décembre 2026 pour l'Institut Montaigne, Le Monde, le Cevipof et la Fondation Jean-Jaurès. Ce thermomètre regarde ce que chaque programme fait pour l'hôpital, pour trouver un médecin près de chez soi, pour ce qui reste à payer et pour la prévention.",
  dom:[["hop","Hôpital","lits, urgences, soignant·es, financement",1],["prox","Médecins près de chez soi","déserts médicaux, centres et maisons de santé",1],["rac","Ce qui reste à payer","remboursements, franchises, couverture de chacun·e",1],["prev","Prévention et santé mentale","psychiatrie, dépistage, bilans",1]],
  meth:["Quatre domaines, les mêmes pour toutes les candidatures. Dans chacun : +1 pour des mesures concrètes qui améliorent l'accès aux soins, −1 pour un recul, −2 pour un recul majeur ou plusieurs reculs. Un domaine peut avoir les deux.","Comptent comme recul : une économie sur l'Assurance maladie, un déremboursement, une franchise en plus, mettre la Sécurité sociale en concurrence, ou retirer sa couverture santé à une partie de la population.","Une intention sans mesure (« lutter contre les déserts médicaux ») ne compte pas.","Total sur +4. Très favorable : +4. Favorable : +3. Plutôt favorable : +1 ou plus. Mitigé : 0 ou plus. Plutôt défavorable : −2 ou plus. Défavorable : −5 ou plus. Très défavorable : en dessous.","Seuls comptent les documents publiés par la candidature ou son parti. Version 1 de la grille, 23 décembre 2026."],
  d:{
   melenchon:{d:{hop:[1,0,"reconstruire le service public hospitalier : sortir de la tarification à l'activité, rouvrir des urgences, des maternités et des Ehpad publics à moins de 30 minutes de chacun·e, plan pluriannuel de recrutement de soignant·es"],prox:[1,0,"centres de santé publics avec des médecins salariés, installation des médecins régulée, plus de places en faculté de médecine"],rac:[1,0,"« 100 % Sécu » : soins prescrits remboursés à 100 %"],prev:[1,0,"psychiatrie publique : plus de centres médico-psychologiques, réouverture de lits, psychologues mieux remboursés"]},u:[["L'Avenir en commun, santé",SRC.lfiSante]]},
   lepen:{d:{hop:[1,0,"plan d'urgence de 20 Md€ ; arrêt des fermetures de lits et de maternités (programme de 2022)"],prox:[0,0,"pas de mesure relevée"],rac:[0,0,"pas de mesure relevée"],prev:[0,0,"pas de mesure relevée"]},why:"Pas de programme 2027 : la note repose sur son programme de 2022, faute de document plus récent sur la santé.",u:[["Programme de 2022 (votons-2027.fr)",SRC.vLePenPrg]]},
   lisnard:{d:{hop:[0,0,"pas de mesure sur les moyens de l'hôpital ; les agences régionales de santé supprimées"],prox:[1,0,"deux fois plus d'étudiant·es en médecine d'ici 2030, une maison de santé dans chaque canton"],rac:[1,-2,"soins mieux remboursés là où les médecins manquent ; mais Sécurité sociale mise en concurrence, et aide médicale d'État remplacée par une aide limitée aux soins vitaux"],prev:[1,0,"stratégie nationale de santé mentale, bilans de santé obligatoires à des âges clés"]},u:[["Programme de Nouvelle Énergie",SRC.nePrg]]},
   glucksmann:{d:{hop:[1,0,"financement pluriannuel de l'hôpital, sans tarification à l'activité"],prox:[0,0,"des « projets territoriaux de santé », sans mesure précise"],rac:[0,0,"pas de mesure relevée"],prev:[0,0,"pas de mesure relevée"]},why:"Sa campagne annonce « dans quelques semaines » une partie de programme sur la santé : la note pourra changer.",u:[["Place publique, Acte I",SRC.glActe1],["Révolution écologique, édito",SRC.glEdito]]}
  }},
 pa:{lab:"Pouvoir d'achat",titre:"Le thermomètre pouvoir d'achat",route:"thermometre-pouvoir-achat",max:4,
  intro:"Ce que le programme change, en euros, pour quatre foyers types : salaires, prix, aides et impôts. Seules comptent les mesures précises de la candidature (un montant, un taux, un barème).",
  dom:[["smic","Une personne au Smic","seule, à temps plein, environ 1 480 € net par mois",1],["med","Une personne au salaire médian","seule, environ 2 200 € net par mois",1],["ret","Une retraitée modeste","carrière complète, environ 1 200 € par mois",1],["fam","Une famille modeste","deux parents au Smic, deux enfants",1]],
  meth:["Quatre foyers types, les mêmes pour toutes les candidatures. Pour chacun : +1 s'il gagne au moins 50 € par mois, +0,5 pour un gain plus petit ou dont le montant n'est pas publié pour ce foyer (une baisse de TVA, par exemple, dépend de ce qu'on consomme). Les pertes comptent de la même façon, en négatif.","Une promesse sans montant, sans taux ni barème ne compte pas. Le financement non plus : les économies et les hausses d'impôts sont regardées dans le budget de chaque candidature et dans le thermomètre services publics.","Total sur +4. Très favorable : +3,5 ou plus. Favorable : +2,5 ou plus. Plutôt favorable : +1 ou plus. Mitigé : −0,5 ou plus. Plutôt défavorable : −2 ou plus. Défavorable : −3 ou plus. Très défavorable : en dessous.","Smic net 2026 : environ 1 480 € par mois (1 477,93 € depuis le 1er juin 2026). Version 1 de la grille, 23 décembre 2026."],
  thr:[[3.5,3],[2.5,2],[1,1],[-0.5,0],[-2,-1],[-3,-2]],
  d:{
   melenchon:{d:{smic:[1,0,"Smic à 1 700 € net dès l'élection : plus de 200 € de plus par mois"],med:[0.5,0,"prix de l'alimentation, de l'énergie et du carburant bloqués ; impôt sur le revenu à 14 tranches : pas de montant publié pour ce foyer"],ret:[1,0,"aucune pension de carrière complète sous le Smic : plus de 200 € de plus par mois"],fam:[1,0,"Smic à 1 700 € net pour les deux parents ; cantine et fournitures scolaires gratuites"]},u:[["L'Avenir en commun",SRC.lfiProgSite]]},
   lepen:{d:{smic:[0.5,0,"TVA de 20 % à 5,5 % sur l'électricité, le gaz et les carburants : environ 12 % de moins sur ces factures"],med:[0.5,0,"même baisse de TVA sur l'énergie"],ret:[0.5,0,"même baisse de TVA sur l'énergie"],fam:[0.5,0,"même baisse de TVA ; la part fiscale entière dès le 2e enfant ne change rien à une famille qui ne paie pas d'impôt sur le revenu"]},why:"La baisse de TVA réduit de 12 % le prix de l'énergie (1,055 / 1,20) : le gain dépend de la consommation, souvent moins de 50 € par mois. Ses 140 Md€ d'économies, non détaillées, ne sont pas comptés ici.",u:[["Tract « Une énergie moins chère », sept. 2026",SRC.lpEnergie]]},
   lisnard:{d:{smic:[0.5,0,"cotisations baissées sur les salaires : montant non publié à ce niveau de salaire"],med:[1,0,"cotisations baissées : 250 € net de plus par mois annoncés pour un salaire de 2 500 €"],ret:[0,0,"rien pour une retraite modeste : son minimum vieillesse de 1 000 € est déjà dépassé (1 043,59 € en 2026)"],fam:[0.5,0,"cotisations baissées pour les deux parents, montant non publié au Smic"]},why:"Les heures supplémentaires ne seraient plus majorées que de 10 % par défaut, contre 25 % : une perte pour qui en fait, non comptée ici car nos foyers types n'en font pas. Ses 200 Md€ d'économies par an ne sont pas comptés ici.",u:[["Est-il chiffré ? (site de Nouvelle Énergie)",SRC.neFAQchif],["Programme de Nouvelle Énergie",SRC.nePrg]]},
   glucksmann:{d:{smic:[1,0,"Smic à 1 700 € net et CSG baissée : de 85 à 150 € net de plus par mois sous 4 000 € de salaire"],med:[1,0,"CSG baissée : de 85 à 150 € net de plus par mois"],ret:[0.5,0,"chèque énergie de 200 € par an (dix millions de foyers des classes moyennes) ou 500 € (six millions de familles)"],fam:[1,0,"Smic à 1 700 € et CSG baissée pour les deux parents, chèque énergie de 500 € par an"]},u:[["Simulateur de salaire",SRC.glSalaire],["Révolution écologique : vie chère",SRC.glVieChere]]}
  }},
 sp:{lab:"Services publics",titre:"Le thermomètre services publics",route:"thermometre-services-publics",max:4,
  intro:"Écoles, hôpitaux, tribunaux, pompiers, guichets : ce que chaque programme fait des services publics, en postes, en moyens, en présence près de chez soi.",
  dom:[["eff","Postes","créations ou suppressions",1],["bud","Moyens","budget des services",1],["prox","Près de chez soi","ouvertures ou fermetures",1],["priv","Public ou privé","privatisations, mises en concurrence, retours dans le public",1]],
  meth:["Quatre domaines, les mêmes pour toutes les candidatures. Dans chacun : +1 pour des mesures qui renforcent le service public, −1 pour un recul, −2 pour un recul majeur, comme des centaines de milliers de postes supprimés. Un domaine peut avoir les deux.","Des économies chiffrées mais non détaillées comptent comme un recul des moyens : des montants de cette taille ne se trouvent pas sans toucher aux services.","Total sur +4. Très favorable : +4. Favorable : +3. Plutôt favorable : +1 ou plus. Mitigé : 0 ou plus. Plutôt défavorable : −2 ou plus. Défavorable : −5 ou plus. Très défavorable : en dessous.","Version 1 de la grille, 23 décembre 2026."],
  d:{
   melenchon:{d:{eff:[1,0,"plan pluriannuel de recrutement de soignant·es, plus de magistrat·es et de greffier·es, classes moins chargées"],bud:[1,0,"+81,7 Md€ de dépenses en 2027 dans son budget, avec +106,4 Md€ de recettes"],prox:[1,0,"services publics à 15-30 minutes de chaque domicile ; moratoire sur les fermetures d'écoles, de maternités, de bureaux de poste et de gares"],priv:[1,0,"EDF-Engie, SNCF et autoroutes de retour dans le public"]},u:[["L'Avenir en commun",SRC.lfiProgSite],["Budget 2027 (PDF)",SRC.lfiBudgetPdf]]},
   lepen:{d:{eff:[0,0,"plus de recrutements de sapeurs-pompiers, sans chiffre"],bud:[1,-1,"+400 M€ pour les pompiers la première année, jusqu'à 1,2 Md€ par an en 2031 ; mais 140 Md€ d'économies d'ici 2032, non détaillées"],prox:[1,0,"dotations des communes garanties, « démétropolisation » pour rééquilibrer les moyens vers les campagnes et les villes moyennes"],priv:[0,0,"pas de mesure relevée"]},u:[["Lettre aux sapeurs-pompiers",SRC.lpPompiers],["Lettre aux maires",SRC.lpMaires]]},
   lisnard:{d:{eff:[0,-2,"400 000 à 450 000 postes publics en moins sur le quinquennat"],bud:[0,-1,"au moins 200 Md€ d'économies par an en fin de mandat"],prox:[1,0,"450 000 agents déplacés des bureaux vers le terrain, selon lui"],priv:[0,-1,"la moitié des agences de l'État supprimée, recrutement par contrat, Sécurité sociale mise en concurrence"]},u:[["Programme de Nouvelle Énergie",SRC.nePrg]]},
   glucksmann:{d:{eff:[0,0,"aucun poste supprimé dans l'Éducation nationale, mais pas de création annoncée"],bud:[1,0,"1 Md€ pour la sécurité civile dès juin 2027, enseignant·es en milieu de carrière payé·es jusqu'à 25 % de plus, loi de programmation éducation-culture"],prox:[1,0,"100 000 agents redéployés auprès des usagers grâce à « l'IA contre la paperasse »"],priv:[0,0,"pas de mesure relevée"]},u:[["Cahier de campagne : l'école",SRC.glEcole],["Révolution écologique",SRC.glRevEco]]}
  }},
 clim:{lab:"Climat",titre:"Le thermomètre climat",route:"thermometre-climat",max:8,
  intro:"Chaque programme prend-il au sérieux le réchauffement climatique ? La grille suit le poids de chaque secteur dans les émissions, et l'eau, que l'agriculture consomme en premier.",
  dom:[["obj","Objectif","neutralité carbone en 2050 ou mieux",1],["tra","Transports","1er secteur émetteur, compte double",2],["agr","Agriculture et alimentation","2e secteur émetteur, compte double",2],["eau","Eau et biodiversité","partage de l'eau, mégabassines, pesticides, zones humides",1],["log","Logements","15 % des émissions",1],["ele","Énergie","éolien et solaire indispensables selon RTE",1]],
  meth:["Six domaines, les mêmes pour toutes les candidatures : l'objectif, les transports, l'agriculture et l'alimentation, l'eau et la biodiversité, les logements, l'énergie. Ils suivent les secteurs qui émettent le plus, comme dans les rapports du Giec, et l'eau, que l'agriculture consomme en premier.","Dans chaque domaine : +1 pour des mesures concrètes qui baissent les émissions ou protègent l'eau et la nature, −1 pour un recul (revenir sur une règle ou une aide en place). Un domaine peut avoir les deux. −2 pour un recul majeur : démonter des éoliennes ou des panneaux solaires, abroger ou suspendre le Pacte vert européen, sortir de l'accord de Paris, mettre en doute le réchauffement.","Les transports et l'agriculture comptent double : ce sont les deux premiers secteurs émetteurs (34 % et 22 % des émissions en 2025).","Transports : réduire la dépendance à la voiture (train, transports en commun, covoiturage, vélo) compte plein ; remplacer les voitures à essence par des voitures électriques compte moitié, car cela ne change ni les distances ni la dépendance à la voiture, et profite d'abord à qui peut en acheter une.","Agriculture : moins d'engrais azotés et de pesticides, un élevage moins intensif, le bio ou l'agroécologie, le carbone stocké dans les sols. Eau et biodiversité : partage de l'eau, mégabassines, pesticides dans l'eau, zones humides, forêts. Reculs : réautoriser des pesticides interdits, réduire les zones sans pesticides, accélérer les grandes retenues d'eau, affaiblir la protection de l'eau, des sols ou de la nature.","Une mesure qui fait payer d'abord les ménages modestes, sans compensation (une taxe sur le carburant sans aide, par exemple), compte comme un recul.","Arrêter de soutenir l'éolien et le solaire est un recul, car RTE juge la neutralité carbone impossible sans eux ; ne pas construire de nouveaux réacteurs n'en est pas un, car trois des six scénarios de RTE s'en passent.","Le total va de −16 à +8. Très favorable : au moins +7, avec des mesures dotées de moyens (un budget ou une loi) à la fois pour l'agriculture et pour l'eau ; une cible chiffrée seule ne suffit pas. Favorable : +5 ou plus. Plutôt favorable : +2 ou plus. Mitigé : −1 ou plus. Plutôt défavorable : −4 ou plus. Défavorable : −8 ou plus. Très défavorable : en dessous. Sans aucune mesure pour l'agriculture, un programme ne dépasse pas « plutôt favorable ».","Ne comptent pas : les zones à faibles émissions (ZFE), qui visent d'abord la pollution de l'air ; les baisses de prix de l'énergie ; l'adaptation au climat qui change (chaleur, incendies) ; l'industrie, rarement détaillée ; les déclarations et les votes, qui ont leurs propres rubriques. Le nombre de mesures ne compte pas non plus : un programme long gagnerait d'office.","Seuls comptent les documents publiés par la candidature ou son parti. Ce thermomètre ne juge ni l'efficacité ni le coût des mesures : c'est une grille éditoriale, publiée pour être discutée et appliquée de la même façon à tous. Version 1, 23 décembre 2026."],
  thr:[[5,2],[2,1],[-1,0],[-4,-1],[-8,-2]],
  d:{
   melenchon:{d:{obj:[1,0,"−65 % d'émissions d'ici 2033, sortie des énergies fossiles avant 2050"],tra:[1,0,"SNCF renationalisée, lignes du quotidien rouvertes, vols intérieurs supprimés quand le train met moins de 4 heures"],agr:[1,0,"moins d'engrais et de pesticides, fermes-usines interdites, deux fois moins de protéines animales",1],eau:[1,0,"« règle bleue » dans la Constitution : ne pas prélever ni polluer l'eau au-delà de ce que la nature reconstitue ; moratoire immédiat sur les mégabassines ; police de l'eau multipliée par trois",1],log:[1,0,"au moins 700 000 logements isolés par an, location des passoires thermiques réellement interdite"],ele:[1,0,"100 % de renouvelables au plus tard en 2060, au moins 45 GW d'éolien en mer"]},why:"Il veut aussi fermer peu à peu les centrales nucléaires : c'est l'un des six scénarios étudiés par RTE pour atteindre la neutralité carbone.",u:[["L'Avenir en commun : l'eau",SRC.lfiEau],["L'Avenir en commun",SRC.lfiProgSite]]},
   lepen:{d:{obj:[0,-2,"s'oppose au Pacte vert européen et en demande la suspension ; supprime le fonds vert, sauf pour les inondations et les feux de forêt"],tra:[0,-1,"revenir sur l'objectif de 2035 pour les voitures neuves, supprimer le plan vélo"],agr:[0,0,"pas de mesure pour baisser les émissions agricoles"],eau:[0,0,"pas de mesure relevée"],log:[1,-1,"prêt à taux zéro « 100 % Rénov' » pour rénover (tract de sept. 2026), mais abroger les règles sur la location des passoires thermiques (Jordan Bardella, juin 2024)"],ele:[0,-2,"arrêter les projets éoliens, démonter peu à peu les parcs existants, supprimer les tarifs d'achat des renouvelables"]},why:"Elle relance le nucléaire, l'hydroélectricité et l'hydrogène, mais ne fixe aucun objectif de baisse des émissions.",u:"lepen"},
   lisnard:{d:{obj:[0,0,"pas d'objectif chiffré"],tra:[0,0,"pas de mesure pour baisser les émissions"],agr:[1,-1,"carbone stocké dans les sols payé aux agriculteur·rices, engrais azotés décarbonés ; mais zones sans pesticides ramenées à 5 mètres, fin du conseil séparé de la vente de pesticides"],eau:[0,-1,"retenues d'eau autorisées plus vite (procédure de 12 mois), protections de l'eau allégées"],log:[0,-1,"l'interdiction de louer les passoires thermiques remplacée par un bonus-malus"],ele:[0,-1,"renouvelables privées de leurs aides, pour financer le nucléaire"]},u:"lisnard"},
   glucksmann:{d:{obj:[1,0,"−90 % en 2040, neutralité carbone en 2050, 200 Md€ d'argent public sur le quinquennat"],tra:[1,0,"5 000 lignes de covoiturage d'ici 2035, pass mobilité à 1 € par jour pour les moins de 25 ans, report vers le train et le vélo ; leasing social d'un million de voitures électriques (compte moitié)"],agr:[1,0,"forte baisse des produits chimiques, fin des aides à l'hectare, soutien au bio"],eau:[0,0,"rien encore publié sur l'eau"],log:[1,0,"un million de pompes à chaleur, aides à la rénovation stabilisées"],ele:[1,0,"renouvelables au moins doublées d'ici 2035, réacteurs existants prolongés"]},why:"Sa campagne annonce « dans quelques semaines » une seconde partie sur la biodiversité, l'eau, l'agriculture et l'alimentation. Sans mesure publiée sur l'eau, il ne peut pas atteindre la note la plus haute pour l'instant.",u:[["Révolution écologique",SRC.glRevEco],["Révolution écologique : vie chère",SRC.glVieChere],["Place publique, Acte I",SRC.glActe1]]}
  }}
};
for(const k of ["lepen","lisnard"])if(typeof TH.clim.d[k].u==='string')TH.clim.d[k].u=(CLIM[k]&&CLIM[k].u)||[];
const TH_DEF={"3":"Le meilleur niveau de la grille.","2":"Nettement positif.","1":"Plutôt positif.","0":"Autant de reculs que d'avancées, ou presque rien.","-1":"Les reculs l'emportent.","-2":"Des reculs dans plusieurs domaines.","-3":"Des reculs majeurs dans presque tous les domaines.",g:"Trop vague pour être noté.",x:"Pas encore évalué avec cette grille : nous évaluons les candidatures dans l'ordre des intentions de vote."};

/* La devise : liberté, égalité, fraternité. Trois domaines par mot ; dans chacun +1, 0 ou −1. Score de −3 à +3 par mot. */
const DEV_W={l:["Liberté","#0055a4"],e:["Égalité","#ffffff"],f:["Fraternité","#ef4135"]};
const DEV_SUB={
 l:[["pub","Libertés publiques","manifester, s'exprimer, vie privée, rapport à la police et à la justice"],["consc","Liberté de conscience","croire ou non, porter un signe religieux ou non"],["soi","Disposer de soi","son corps, sa fin de vie, aimer qui l'on veut"]],
 e:[["droits","Les mêmes droits pour toutes et tous","quelles que soient l'origine, la nationalité ou la religion"],["fh","Égalité entre les femmes et les hommes","salaires, violences, droits"],["rev","Inégalités de revenus et de patrimoine","impôts, héritages, salaires"]],
 f:[["prot","Protection sociale","Sécurité sociale, aides, services publics"],["accueil","Accueil des personnes en danger","sans-abri, asile, sauvetage"],["asso","Associations et entraide","la place laissée aux associations"]]};
const DEV_RULE={
 l:"D'après l'article 4 de la Déclaration de 1789, « la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui ». Une mesure compte pour la liberté si elle étend ou protège une liberté sans en retirer à d'autres. La liberté d'entreprendre compte quand elle n'enlève de droits à personne ; une mesure qui retire des protections aux salarié·es ne compte pas comme une liberté.",
 e:"Les mêmes droits devant la loi, quels que soient l'origine, la nationalité, la religion, le genre ou l'orientation sexuelle, et des inégalités de revenus et de patrimoine réduites.",
 f:"La solidarité : la protection sociale, l'accueil des personnes en danger et la place laissée aux associations."};
const DEV={
 melenchon:{l:{pub:[1,"reconnaissance faciale interdite dans l'espace public ; LBD, tasers et grenades interdits au maintien de l'ordre ; récépissé de contrôle d'identité"],consc:[0,"fin du concordat d'Alsace-Moselle, pas d'argent public pour les cultes : ni plus ni moins de liberté de croire"],soi:[1,"droit de disposer de soi et droit de mourir dans la dignité, y compris avec assistance, dans la Constitution ; accès réel à l'IVG"]},
  e:{droits:[1,"plan d'un milliard d'euros contre l'islamophobie, l'antisémitisme et tous les racismes ; testing avec sanctions ; droit du sol intégral"],fh:[1,"loi contre les violences sexistes et sexuelles dotée de 3 Md€ ; égalité salariale sanctionnée"],rev:[1,"impôt sur le revenu à 14 tranches, ISF rétabli"]},
  f:{prot:[1,"« 100 % Sécu », services publics à moins de 30 minutes"],accueil:[1,"zéro sans-abri à la fin du quinquennat, régularisation des travailleur·euses sans papiers"],asso:[1,"secteur associatif protégé, priorité aux structures non lucratives de l'économie sociale et solidaire"]},
  u:[["L'Avenir en commun",SRC.lfiProgSite]]},
 lepen:{l:{pub:[-1,"présomption de légitime défense pour les forces de l'ordre (2024) ; majorité pénale abaissée à 16 ans"],consc:[-1,"loi contre les « idéologies islamistes » (2024) ; en 2022, interdire le voile dans tout l'espace public"],soi:[0,"pas de mesure relevée"]},
  e:{droits:[-1,"« priorité nationale » pour l'emploi, le logement et les aides, inscrite dans la Constitution ; postes de l'État fermés aux Français binationaux ; fin du droit du sol"],fh:[0,"aucune mesure relevée"],rev:[0,"impôt sur la fortune immobilière remplacé par un impôt sur la fortune financière : effet non chiffré"]},
  f:{prot:[-1,"allocations familiales supprimées pour les familles de récidivistes, aides réservées selon la nationalité"],accueil:[-1,"fin des « 500 000 entrées légales par an », expulsion systématique des étrangers condamnés"],asso:[0,"pas de mesure relevée"]},
  why:"Pas de programme 2027 : la note repose sur ses tracts de 2026 et les documents du RN de 2022 et 2024.",
  u:[["Tract « Défendons la République »",SRC.lpRepublique],["Programme de 2022 (votons-2027.fr)",SRC.vLePenPrg]]},
 lisnard:{l:{pub:[-1,"majorité pénale à 16 ans, comparution immédiate dès 13 ans"],consc:[-1,"signes religieux interdits à l'université, sur les plages et pour les parents accompagnateurs ; contrôle de toutes les mosquées"],soi:[0,"pas de mesure relevée"]},
  e:{droits:[-1,"aides sociales réservées aux étrangers installés depuis au moins cinq ans ; aide médicale d'État réduite aux soins vitaux ; fin de l'automaticité du droit du sol"],fh:[0,"aucune mesure dans son programme"],rev:[-1,"suppression de l'impôt sur la fortune immobilière et des droits de succession entre parents et enfants ; quotient familial déplafonné"]},
  f:{prot:[-1,"400 000 à 450 000 postes publics en moins, Sécurité sociale mise en concurrence, aides retirées aux familles de délinquants ; mais droits à vie quand un handicap est définitif"],accueil:[-1,"titres de séjour divisés par huit, demandes d'asile déposées à l'étranger, rétention jusqu'à 24 mois"],asso:[0,"pas de mesure relevée"]},
  why:"L'assouplissement du droit du travail (contrat unique, heures supplémentaires moins majorées) ne compte pas pour la liberté : il retire des protections aux salarié·es.",
  u:[["Programme de Nouvelle Énergie",SRC.nePrg]]},
 glucksmann:{l:{pub:[1,"fin des publicités ciblées ; Conseil constitutionnel réformé « pour renforcer son impartialité »"],consc:[0,"rien encore publié sur la laïcité"],soi:[0,"rien encore publié"]},
  e:{droits:[0,"rien encore publié sur les discriminations"],fh:[0,"aucune mesure relevée"],rev:[1,"impôts relevés sur les héritages de plus de 2 millions d'euros, pacte Dutreil réformé, CSG baissée sur les salaires"]},
  f:{prot:[1,"aucun poste supprimé dans l'Éducation nationale, 100 000 agents redéployés auprès des usagers, chèque énergie pour seize millions de foyers"],accueil:[1,"force européenne de sauvetage en mer, fin du système de Dublin"],asso:[0,"pas de mesure relevée"]},
  why:"Programme encore incomplet : la note pourra changer quand il sera publié en entier.",
  u:[["Simulateur de salaire",SRC.glSalaire],["Cahier de campagne : le numérique",SRC.glNum],["Place publique, Acte I",SRC.glActe1]]}
};

/* ===== Édouard Philippe : vérifié sur edouardphilippe.fr, 18 thèmes mis à jour les 18, 20 et 30 nov. 2026 (lu le 23 déc. 2026) ===== */
(()=>{const B="https://www.edouardphilippe.fr/programme";
Object.assign(SRC,{phPrg:B,phSante:B+"/sante",phCompt:B+"/comptes-publics",phTrav:B+"/travail",phFam:B+"/famille",phLog:B+"/logement",phEner:B+"/energie",phAdapt:B+"/adaptation-climatique",phSecu:B+"/securite",phJust:B+"/justice",phImm:B+"/immigration",phHand:B+"/handicap",phRetr:B+"/retraites",phEcole:B+"/ecole",phOM:B+"/outre-mer"});
const PH="Programme, edouardphilippe.fr, nov. 2026";const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].philippe=NBW([x,PH,c,w||""])};
P("salaires","Heures au-delà de 35 h exonérées d'impôt et de cotisations salariales (plus de 1 000 € par an pour deux heures de plus par semaine au Smic, selon lui), plus de cotisation patronale au-delà de la 37e heure ; salaire net augmenté en baissant la dépense sociale, sans montant annoncé","o","Gagner plus suppose de travailler plus ; la hausse générale n'est pas chiffrée");
P("travail","Fin des 35 heures obligatoires : chaque entreprise fixe son temps de travail par accord ; chômage indemnisé 12 mois au plus pour les moins de 50 ans, contre 18 ; trois jours de carence pour tous, dans le privé comme dans le public ; droit à la reconversion face à l'IA","r","Moins de protection pour les salarié·es et les chômeur·ses");
P("retraites","Départ à 65 ans et 45 ans de cotisation en moins de dix ans ; départs anticipés maintenus (handicap, invalidité, carrières longues) ; capitalisation collective pour tous les salariés et 500 € versés par l'État sur un plan d'épargne retraite au premier emploi ; pas de baisse des pensions","r","Travailler plus longtemps pour la plupart");
P("impots","Aucun nouvel impôt pendant cinq ans ; 50 Md€ d'impôts de production en moins contre 50 Md€ d'aides aux entreprises en moins ; plus d'impôt sur la fortune immobilière pour les logements loués longtemps ; plafonds de donation doublés trois ans ; pas d'impôt sur le revenu pour les classes moyennes les trois premières années de l'enfant","o","Baisses ciblées, surtout pour les entreprises et les propriétaires");
P("sante","Obligation de solidarité : chaque médecin une semaine par an dans les zones qui manquent de soignants, installation régulée si la négociation échoue ; 14 000 médecins formés par an, 20 000 assistants médicaux et 10 000 infirmier·es en pratique avancée ; bilans de santé mentale à 6 et 12 ans ; Assurance maladie rééquilibrée sans nouvel impôt, trois jours de carence pour tous","o","Plus de médecins dans les déserts, mais des économies sur les arrêts maladie");
P("climat","8 réacteurs EPR de plus que les 6 prévus ; renouvelables « là où elles sont efficaces », géothermie et biométhane ; 20 % du fret par le rail ; mais moratoire sur l'interdiction de louer les passoires thermiques et sur la RE2020","o","Des avancées sur l'énergie, des reculs sur les logements");
P("immigration","Immigration légale divisée par deux ; quotas pour l'immigration de travail ; moratoire sur le regroupement familial ; « centres de retour » à l'étranger ; fin de l'accord de 1968 avec l'Algérie ; double peine rétablie ; asile à vie supprimé","r","Restreint des droits");
P("securite","« État d'urgence narco » dans les zones les plus touchées, jusqu'à la reconnaissance faciale ciblée ; vidéoprotection avec IA pour identifier les casseurs ; mesures antiterroristes contre les casseurs (fichier, assignation à résidence lors des manifestations à risque) ; RSA suspendu pour les délinquants condamnés ; amendes impayées prélevées sur les aides sociales ; pouvoir de sanction des maires","r","Moins de libertés publiques");
P("justice","Peines planchers et peines courtes dès la première infraction ; juge d'application des peines supprimé ; 30 000 places de prison ; instructions individuelles du ministre aux procureurs ; magistrats interdits de syndicat ; excuse de minorité levée pour le narcotrafic ; juges de paix rétablis","r","Justice moins indépendante, protections réduites");
P("discrim","Aides sociales des étrangers alignées sur la moyenne européenne, et supprimées en cas de délit ; nationalité française « plus jamais automatique » ; droit du sol suspendu plusieurs années à Mayotte","r","Réserve des droits selon la nationalité");
P("outremer","Moratoire total sur l'immigration à Mayotte, droit du sol suspendu plusieurs années, nouvelles demandes d'asile suspendues à Mayotte et en Guyane ; octroi de mer modernisé contre la vie chère ; deuxième hôpital à Mayotte ; Smic mahorais aligné sur le Smic national","o","Des investissements, mais des droits restreints à Mayotte");
P("education","+20 % de salaire en moyenne pour les enseignant·es ; écoles publiques autonomes (méthodes, horaires, uniforme, recrutement) ; classes moins chargées en maternelle et en primaire ; soutien scolaire universel ; téléphone interdit jusqu'au lycée ; amende pour les parents d'enfants harceleurs","o","Plus de moyens ; l'autonomie des établissements est débattue");
P("services","250 000 postes de fonctionnaires en moins (un départ sur trois non remplacé dans les fonctions de bureau) ; une trentaine d'agences fusionnées, supprimées ou privatisées, dont France Travail ; près de 150 Md€ d'économies","r","Moins d'agents et de services publics");
P("famille","Allocation familiale unique jusqu'à 350 € par mois dès le premier enfant, dégressive avec le revenu ; pas d'impôt sur le revenu pour les classes moyennes les trois premières années de l'enfant ; prêt à taux zéro à chaque naissance ; plan pour la garde d'enfants ; temps partiel parental payé 100 % pendant deux mois","v","Aide les familles dès le premier enfant");
P("logement","4 millions de logements en dix ans ; plus de frais de notaire pour le premier achat des moins de 35 ans ; prêt à taux zéro à chaque naissance ; moratoire de cinq ans sur les normes de construction ; maires libres d'encadrer ou non les loyers ; surloyers systématiques dans le logement social ; expulsion du logement social pour troubles graves à l'ordre public","o","Plus de construction, moins de protection pour les locataires");
P("handicap","Une solution d'accompagnement pour chaque enfant et adulte, fin des listes d'attente en IME ; 15 jours de répit par an pour les aidant·es ; AAH cumulable avec un salaire pendant un an après une reprise d'emploi ; réponse de la MDPH sous deux mois ; 100 000 logements inclusifs d'ici 2035","v","Des droits rendus effectifs");
P("agri","Zéro surtransposition des règles européennes ; stockage de l'eau agricole accéléré, bassines comprises (« la protection avant la procédure ») ; « super Dutreil agricole » pour transmettre les fermes ; développement agricole inscrit dans la Charte de l'environnement","o","Soutient les agriculteur·rices, recul sur l'environnement");
P("transports","20 % du fret par le rail à la fin du quinquennat, contre moins de 10 % ; même aide pour une voiture électrique d'occasion que neuve","v","Moins de camions, voiture électrique plus accessible");
P("numerique","Reconnaissance faciale ciblée en « état d'urgence narco » ; vidéoprotection avec IA ; priorité européenne dans les achats technologiques ; data centers favorisés ; 100 000 ingénieur·es formé·es par an ; « loi Évin des écrans » et réseaux sociaux interdits avant 15 ans","n","");
P("jeunesse","Service national obligatoire et universel, militaire ou civil ; 500 € sur un plan d'épargne retraite au premier emploi ; plus de frais de notaire pour le premier achat avant 35 ans","n","");
P("pompiers","Avions bombardiers d'eau construits en France ; réserves de citoyen·nes volontaires dans les communes ; tous les Français formés aux premiers secours ; fonds d'adaptation au climat de 2 Md€ par an","v","Mieux protégé contre les incendies et les catastrophes");
P("monde","Soutien total à l'Ukraine, appelée à entrer dans l'OTAN ; 250 000 réservistes ; au moins 1 % de la richesse des pays de l'UE consacré à des armements fabriqués en Europe","n","");
P("egalite","Deux fois plus de maisons des femmes, une par département ; santé des femmes priorité de prévention (endométriose, dépistage du cancer du sein)","v","Protège les femmes");
P("laicite","Aucune mesure ; l'intégration passe par « l'adhésion aux valeurs républicaines, notamment la laïcité »","g","");
SETX("philippe",{docs:{d:"23 déc. 2026",t:"Programme « volume 1 » publié en 18 thèmes sur son site, mis à jour les 18, 20 et 30 novembre 2026. D'autres propositions sont annoncées ; rien encore sur la culture, la laïcité ou les transports du quotidien.",u:[["Le programme (site officiel)",B]]},prog:{s:"partiel",t:"Programme « volume 1 » en 18 thèmes, edouardphilippe.fr (30 nov. 2026)"},
 ch:["obj","Déficit ramené sous 2,5 % du PIB en fin de quinquennat, soit près de 150 Md€ d'économies : la moitié sur les dépenses sociales, un quart sur l'État et les collectivités, un quart attendu de la croissance ; pas de détail mesure par mesure.",SRC.phCompt]});
BUD.philippe={r:null,rl:"Recettes : aucun nouvel impôt ; 50 Md€ d'impôts de production en moins, compensés par 50 Md€ d'aides aux entreprises en moins",d:-150,dl:"Économies d'ici la fin du quinquennat (près de)",n:"La moitié sur les dépenses sociales (retraites, chômage, arrêts maladie), un quart sur l'État et les collectivités, un quart attendu de la croissance. Objectif : déficit sous 2,5 % du PIB."};
if(DEMO.philippe){DEMO.philippe.why="Le ministre de la Justice pourrait donner des instructions écrites aux procureurs sur des affaires précises, et les magistrat·es n'auraient plus le droit de se syndiquer : la justice serait moins indépendante du gouvernement. Reconnaissance faciale possible en « état d'urgence narco », limité dans le temps et dans l'espace ; mesures antiterroristes contre les casseurs lors des manifestations. Il veut aussi supprimer le juge d'application des peines et donner aux maires un pouvoir de sanction pénale.";DEMO.philippe.u=[["Justice (edouardphilippe.fr)",SRC.phJust],["Sécurité (edouardphilippe.fr)",SRC.phSecu]];}
TH.sante.d.philippe={d:{hop:[1,0,"plan d'investissement pour les bâtiments, les équipements et les conditions de travail ; hôpitaux plus libres de recruter"],prox:[1,0,"chaque médecin une semaine par an dans les zones qui manquent de soignants, installation régulée si la négociation échoue ; 14 000 médecins formés par an, 20 000 assistants médicaux"],rac:[0,-1,"pas de déremboursement général annoncé ; mais trois jours de carence pour tous et des économies sur les arrêts maladie"],prev:[1,0,"bilan de santé mentale à 6 et 12 ans, vaccinations obligatoires, santé des femmes priorité de prévention"]},u:[["Santé (edouardphilippe.fr)",SRC.phSante],["Travail (edouardphilippe.fr)",SRC.phTrav]]};
TH.pa.d.philippe={d:{smic:[0,0,"pas de gain chiffré à temps plein : le salaire net doit augmenter en baissant la dépense sociale, sans montant"],med:[0,0,"pas de gain chiffré à temps plein"],ret:[0,0,"pas de baisse ni de hausse des pensions"],fam:[0.5,0,"allocation familiale unique jusqu'à 350 € par mois dès le premier enfant, dégressive, en remplacement d'aides existantes : gain non chiffré pour ce foyer"]},why:"Gagner plus suppose surtout de travailler plus : les heures au-delà de 35 h seraient exonérées d'impôt et de cotisations (plus de 1 000 € par an pour deux heures de plus par semaine au Smic, selon lui). Nos foyers types travaillent 35 heures : ce gain n'est pas compté ici. Les trois jours de carence et le chômage limité à 12 mois ne sont pas comptés non plus.",u:[["Travail (edouardphilippe.fr)",SRC.phTrav],["Famille (edouardphilippe.fr)",SRC.phFam]]};
TH.sp.d.philippe={d:{eff:[1,-2,"plus de soignant·es formé·es, classes réduites en maternelle et en primaire ; mais 250 000 postes de fonctionnaires en moins"],bud:[1,-1,"enseignant·es payé·es 20 % de plus, fonds d'adaptation au climat de 2 Md€ par an ; mais près de 150 Md€ d'économies"],prox:[1,0,"chaque médecin une semaine par an dans les zones qui manquent de soignants"],priv:[0,-1,"une trentaine d'agences fusionnées, supprimées ou privatisées, dont France Travail"]},u:[["Finances publiques (edouardphilippe.fr)",SRC.phCompt],["École (edouardphilippe.fr)",SRC.phEcole]]};
TH.clim.d.philippe={d:{obj:[0,0,"pas d'objectif chiffré de baisse des émissions"],tra:[1,0,"20 % du fret par le rail à la fin du quinquennat, contre moins de 10 % ; même aide pour une voiture électrique d'occasion que neuve"],agr:[0,-1,"zéro surtransposition des règles européennes ; pas de mesure pour baisser les émissions agricoles"],eau:[1,-1,"10 % des eaux usées réutilisées ; mais stockage de l'eau agricole accéléré, bassines comprises"],log:[0,-1,"moratoire sur l'interdiction de louer les passoires thermiques et sur la RE2020 ; la rénovation est une « priorité », sans mesure chiffrée"],ele:[1,0,"8 réacteurs EPR de plus, renouvelables « là où elles sont efficaces », plan pour la géothermie et le biométhane"]},why:"Il veut aussi un fonds de 2 Md€ par an pour s'adapter au climat qui change : l'adaptation n'est pas comptée dans ce thermomètre.",u:[["Énergie (edouardphilippe.fr)",SRC.phEner],["Adaptation climatique (edouardphilippe.fr)",SRC.phAdapt],["Logement (edouardphilippe.fr)",SRC.phLog]]};
DEV.philippe={l:{pub:[-1,"reconnaissance faciale ciblée en « état d'urgence narco », mesures antiterroristes contre les casseurs (fichier, assignation à résidence lors des manifestations), magistrat·es interdit·es de syndicat"],consc:[0,"pas de mesure relevée"],soi:[0,"pas de mesure relevée"]},
 e:{droits:[-1,"aides sociales des étrangers alignées sur la moyenne européenne et supprimées en cas de délit ; droit du sol suspendu à Mayotte ; nationalité jamais automatique"],fh:[1,"deux fois plus de maisons des femmes, une par département"],rev:[-1,"plus d'impôt sur la fortune immobilière pour les logements loués, plafonds de donation doublés, 50 Md€ d'impôts de production en moins"]},
 f:{prot:[-1,"la moitié des 150 Md€ d'économies sur les dépenses sociales : chômage limité à 12 mois avant 50 ans, 30 % d'allocataires du RSA en moins, RSA suspendu pour les délinquants ; mais allocation familiale dès le premier enfant et droits renforcés pour les personnes handicapées"],accueil:[-1,"demandes d'asile suspendues à Mayotte et en Guyane, asile à vie supprimé, moratoire sur le regroupement familial"],asso:[0,"pas de mesure relevée"]},
 u:[["Sécurité (edouardphilippe.fr)",SRC.phSecu],["Immigration (edouardphilippe.fr)",SRC.phImm],["Finances publiques (edouardphilippe.fr)",SRC.phCompt]]};
})();
/* ===== Gabriel Attal : vérifié sur attalpresident.fr, 22 priorités et plus de 220 mesures, mises à jour du 12 au 19 déc. 2026 (lu le 23 déc. 2026) ===== */
(()=>{const B="https://attalpresident.fr/programme",M=s=>B+"/mesures/"+s;
Object.assign(SRC,{atPrg:B,atBrut:M("droit-au-brut"),atImp:M("aucune-hausse-impots"),atPostes:M("cent-mille-postes-en-moins"),atSecu:M("equilibre-securite-sociale"),atRep48:M("reponse-medicale-48-heures"),atFin5:M("financement-sante-cinq-ans"),atChom:M("reforme-assurance-chomage-cinq-milliards"),atRetr:M("retraite-duree-cotisation"),atGes:M("diviser-par-deux-les-emissions"),atMess:M("plan-messmer-2"),atElev:M("extension-batiments-elevage"),atRet:M("retenues-d-eau-agricoles"),atRecours:M("plafond-dix-huit-mois-procedures"),atNormes:M("simplifier-normes-de-construction"),atLogProg:M("loi-programmation-logement"),atVideo:M("perenniser-videoprotection-algorithmique"),atFich:M("interconnecter-fichiers"),atEntr:M("delit-d-entrisme"),atAsso:M("dissoudre-plus-vite-associations-hostiles-republique"),atCulte:M("controle-financements-etrangers-lieux-de-culte"),atRegr:M("durcir-regroupement-familial"),atPrefT:M("preference-travail-constitution"),atColl:M("fermer-cent-colleges-difficulte"),atMaire:M("maire-elu-le-plus-puissant"),atDPI:M("diagnostic-preimplantatoire-aneuploidies-dpi-a"),atConv:M("registre-national-grands-convois"),atHerit:M("aucune-hausse-impot-heritage"),atPV:M("deux-ans-sans-impot-plus-value-immobiliere"),atPens:M("versement-automatique-pensions"),atVE:M("bonus-voiture-electrique-occasion"),atEau:M("plan-eau-a-euro-constant"),atJAP:M("supprimer-juge-application-peines")});
const AT="Programme, attalpresident.fr, déc. 2026";const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].attal=NBW([x,AT,c,w||""])};
P("salaires","« Droit au brut » : plus de CSG sur les 3 000 premiers euros bruts de salaire, jusqu'à 270 € net de plus par mois dès l'été 2027 (environ 40 Md€, payés par le gel des dépenses de l'État, la réforme du chômage et une année de gel des prestations sociales) ; enseignant·es +200 à +500 € net par mois ; plafond légal d'heures supplémentaires supprimé","v","Plus de salaire net, payé en partie par un gel des aides");
P("travail","Chômage indemnisé 15 mois au plus, et 8 mois de cotisation pour y avoir droit (5 Md€ d'économies) ; Code du travail remplacé par une « Constitution du travail » de quelques pages écrite par les partenaires sociaux ; semaine de quatre jours encouragée ; accidents du travail divisés par deux en dix ans","r","Moins de droits pour les chômeur·ses");
P("retraites","Âge légal supprimé : seule compte la durée de cotisation, avec décote et surcote, dans un système universel géré par les partenaires sociaux ; une part de capitalisation ; 1 000 € versés par l'État à chaque naissance sur un plan d'épargne retraite","o","Plus de choix, mais une part du risque passe à l'épargne individuelle");
P("impots","Aucune hausse d'impôt pendant cinq ans ; retour sur des taxes votées depuis la dissolution ; baisse des impôts de production poursuivie ; donations aux petits-enfants alignées sur celles aux enfants ; pas d'impôt sur la plus-value immobilière pendant deux ans","o","Baisses surtout pour les entreprises et les patrimoines");
P("sante","Une réponse médicale en 48 heures pour chacun·e, par une équipe de soins de proximité ; 20 000 assistants médicaux et 3 000 docteurs juniors dans les territoires qui manquent de médecins ; assistant médical à IA ; financement de la santé fixé pour cinq ans ; dépistages des cancers, bilan de fertilité gratuit ; mais un plan contre la « dérive » des arrêts maladie","o","Plus d'accès aux soins, des économies sur les arrêts maladie");
P("climat","Émissions divisées par deux en dix ans ; plan « Messmer II » : 30 % d'énergies fossiles en 2035, neutralité carbone en 2050, avec le nucléaire et les renouvelables ; géothermie multipliée par cinq ; voiture électrique d'occasion aidée ; mais extension des bâtiments d'élevage simplifiée et un seul recours possible contre un projet","o","Objectif chiffré, mais des reculs sur l'élevage et les recours");
P("immigration","Système à points inspiré du Canada ; quotas votés tous les deux ans par métier, origine et nationalité ; regroupement familial durci (24 mois de présence, français, logement, ressources) ; « préférence travail » dans la Constitution ; 3 000 places de rétention de plus d'ici 2030 ; aide au développement liée aux retours","r","Restreint des droits");
P("securite","Vidéoprotection algorithmique gardée après les JO ; fichiers de la police, de la justice et de l'Éducation nationale reliés ; police municipale armée dans les villes de plus de 10 000 habitants ; 47 000 réservistes dans la rue ; délit d'entrisme ; gens du voyage : délit de maintien illicite, registre national des grands groupes, véhicules saisis","r","Plus de surveillance et de sanctions");
P("justice","Comparution immédiate pour les mineurs, excuse de minorité plus automatique ; juge d'application des peines supprimé, plus de remises de peine ; 3 000 magistrat·es et greffier·es de plus ; prisons et centres de rétention construits par une loi d'urgence ; crimes sexuels sur mineurs imprescriptibles","o","Plus de moyens, mais des peines durcies et des protections réduites");
P("discrim","Audit des algorithmes de recrutement contre les discriminations (expérimentation) ; interdiction du territoire possible pour tout délit d'un étranger sans papiers. Son parti, Renaissance, a proposé en mai 2025 d'interdire le voile aux moins de 15 ans : la mesure n'est pas dans son programme","o","Une mesure contre les discriminations, d'autres qui distinguent selon le statut");
P("laicite","Financements étrangers des lieux de culte contrôlés dès 1 000 €, contre 10 000 € ; délit d'entrisme contre l'islamisme ; dissolution plus rapide des associations qui « refusent les lois de la République ». Le voile interdit aux moins de 15 ans, proposé par Renaissance en mai 2025, n'est pas dans son programme","o","Contrôle renforcé des cultes et des associations");
P("education","Moins de 20 élèves par classe en primaire d'ici cinq ans ; toutes les absences remplacées ; enseignant·es +200 à +500 € net par mois ; certificat d'études en CM2, brevet obligatoire pour le lycée, redoublement et groupes de niveau rétablis ; 100 collèges en grande difficulté fermés ; tuteur à IA gratuit pour chaque élève","o","Plus de moyens, mais un tri des élèves plus tôt");
P("services","100 000 postes en moins dans l'État et les collectivités, par départs volontaires et non-remplacements, hors Éducation, Armées, Justice et Intérieur ; un échelon de collectivité supprimé ; veto du maire sur la fermeture d'un service public","r","Moins d'agents publics");
P("famille","1 000 € à chaque naissance sur un plan d'épargne retraite ; 90 000 places en crèche en cinq ans ; pensions alimentaires défiscalisées et versées automatiquement dès la séparation ; carte famille monoparentale et droit au répit pour les parents seuls","v","Aide les familles, surtout les parents seuls");
P("logement","L'État se porte caution de tous les locataires (garantie Visale pour tous) ; pas d'impôt sur la plus-value immobilière pendant deux ans ; statut du bailleur privé ; tri des normes de construction ; loi de programmation sur cinq ans ; expulsion accélérée des trafiquants des logements sociaux","o","Plus facile de louer ; des avantages surtout pour les propriétaires");
P("handicap","AESH mieux payé·es et réuni·es dans un corps professionnel ; classes d'IME et d'ITEP ouvertes dans les écoles","v","L'école plus ouverte aux enfants handicapés");
P("agri","Prix planchers et contrats sur plusieurs années ; clauses miroir systématiques, refus du Mercosur ; PAC aux moyens renforcés, réservée à ceux qui travaillent la terre ; extension des bâtiments d'élevage simplifiée ; petites retenues d'eau accélérées","o","Soutient le revenu agricole, recul sur l'environnement");
P("transports","Aides directes ciblées plutôt que des baisses de taxes sur le carburant, d'abord pour les professionnels qui dépendent de leur véhicule ; la moitié des boîtiers E85 payée ; bonus et leasing social pour les voitures électriques d'occasion ; voiture électrique française à 10 000 €","o","Aide à l'électrique, rien sur le train ni les transports en commun");
P("santenv","Polluants éternels (PFAS) recherchés dans tous les captages d'eau potable ; zéro perturbateur endocrinien dans les cantines, les maternités et les produits pour bébés","v","Protège la santé");
P("egalite","Endométriose diagnostiquée en un an au lieu de sept ; pensions alimentaires versées automatiquement ; bilan de fertilité gratuit","v","Des mesures pour la santé des femmes et les mères seules");
P("numerique","Réseaux sociaux interdits avant 15 ans par référendum, couvre-feu numérique de 15 à 18 ans ; 200 Md€ pour l'IA d'ici 2040 ; IA enseignée dès l'école ; IA souveraine pour la police","n","");
P("institutions","350 député·es et 200 sénateur·ices ; une journée de référendums par an ; grande réforme institutionnelle par référendum ; un échelon de collectivité en moins ; règle d'or budgétaire dans la Constitution","o","Moins d'élu·es, plus de référendums");
P("territoires","Un échelon de collectivité supprimé (7,5 Md€ d'économies selon lui) ; le maire avec un veto sur la fermeture d'un service public et la maîtrise de l'urbanisme","n","");
P("jeunesse","Un mois de service civique obligatoire avant 25 ans ; réseaux sociaux interdits avant 15 ans ; un contrat avec une entreprise pour chaque lycéen professionnel ; Parcoursup refondu","n","");
P("tpe","Statut « Auto-TPE » pour embaucher un premier salarié ; « test PME » avant chaque loi ; intéressement étendu aux petites structures","n","");
P("groupes","Aucune hausse d'impôt ; baisse des impôts de production poursuivie ; retour sur des taxes votées depuis la dissolution ; commande publique plutôt que subventions","o","Moins de recettes publiques, effet sur l'emploi débattu");
P("commerce","Taxer à la frontière les produits chinois vendus à perte ; contrôler les rachats d'entreprises par des investisseurs chinois ; clauses miroir et refus du Mercosur","n","");
P("monde","Défense à 3 % de la richesse nationale en 2032 et 3,5 % en 2035 ; parapluie nucléaire français étendu à l'Europe ; avoirs russes gelés saisis","n","");
P("europe","« États-Unis d'Europe » avec un noyau de pays ; politique européenne de l'IA financée par un endettement commun ; retour du Royaume-Uni dans l'Union","n","");
P("outremer","Un ministre d'État chargé des Outre-mer ; plan d'investissement sur dix ans pour l'eau potable, le logement, les écoles et la santé","v","Plus d'investissements");
P("culture","Un « National Trust à la française » pour racheter, restaurer et ouvrir au public le patrimoine privé","n","");
P("animaux","Amende dès le premier acte de maltraitance ; fichier national des personnes interdites de détenir un animal ; salons du chiot supprimés ; sanctions appliquées aux animaleries","v","Protège les animaux");
P("mer","Aucune mesure relevée dans son programme","g","");
P("sport","Aucune mesure relevée dans son programme","g","");
SETX("attal",{docs:{d:"23 déc. 2026",t:"Programme publié sur son site en 22 priorités et plus de 220 mesures, mis à jour régulièrement (12 à 19 décembre 2026). Rien encore sur le sport ni la mer.",u:[["Le programme (site officiel)",B]]},prog:{s:"partiel",t:"Programme en 22 priorités et plus de 220 mesures, attalpresident.fr (déc. 2026)"},
 ch:["obj","150 Md€ d'économies sur le quinquennat, dont les deux tiers sur le modèle social. Le « droit au brut » (environ 40 Md€) est financé mesure par mesure ; le reste n'est pas détaillé.",SRC.atImp]});
BUD.attal={r:null,rl:"Recettes : aucune hausse d'impôt pendant cinq ans ; CSG supprimée sur les 3 000 premiers euros de salaire (environ 40 Md€ selon lui)",d:-150,dl:"Économies sur le quinquennat",n:"Les deux tiers sur le modèle social (année blanche, chômage, retraites, arrêts maladie). Déficit sous 3 % avant 2032, Sécurité sociale à l'équilibre en 2032, comptes publics à l'équilibre en 2037."};
if(DEMO.attal){DEMO.attal.why="Vidéoprotection algorithmique gardée après les JO, fichiers de la police, de la justice et de l'Éducation nationale reliés : plus de surveillance de la population. Un délit d'entrisme permettrait de poursuivre ceux qui « s'organisent pour faire passer une idéologie contraire aux lois de la République », et les associations pourraient être dissoutes plus vite. Il propose aussi 350 député·es et 200 sénateur·ices, une journée de référendums par an et un veto du maire sur la fermeture d'un service public. Son parti, Renaissance, a proposé en mai 2025 d'interdire le voile aux moins de 15 ans ; ce n'est pas dans son programme de candidat.";DEMO.attal.u=[["Délit d'entrisme (attalpresident.fr)",SRC.atEntr],["Fichiers reliés (attalpresident.fr)",SRC.atFich],["Le voile (Public Sénat, mai 2025)",SRC.attalVoile]]}
TH.sante.d.attal={d:{hop:[1,0,"financement de la santé fixé pour cinq ans par une loi de programmation, maisons médicales près des hôpitaux pour désengorger les urgences ; pas de hausse chiffrée"],prox:[1,0,"une réponse médicale en 48 heures par une équipe de soins de proximité ; 20 000 assistants médicaux, 3 000 docteurs juniors dans les territoires qui manquent de médecins"],rac:[0,-1,"pas de déremboursement annoncé ; mais un plan contre la « dérive » des arrêts maladie pour équilibrer la Sécurité sociale en 2032"],prev:[1,0,"dépistages des cancers organisés par l'équipe de soins, bilan de fertilité gratuit, vaccin contre le papillomavirus obligatoire au collège, PFAS recherchés dans l'eau"]},u:[["Réponse médicale en 48 h (attalpresident.fr)",SRC.atRep48],["Financement sur cinq ans (attalpresident.fr)",SRC.atFin5],["Sécurité sociale à l'équilibre (attalpresident.fr)",SRC.atSecu]]};
TH.pa.d.attal={d:{smic:[1,0,"plus de CSG sur les 3 000 premiers euros bruts : environ 165 € net de plus par mois au Smic, selon notre calcul (9,2 % de 98,25 % du salaire brut)"],med:[1,0,"même mesure : environ 255 € net de plus par mois ; le programme annonce jusqu'à 270 €"],ret:[0,0,"la CSG baisse sur les salaires, pas sur les pensions ; une année de gel des prestations sociales est prévue, sans dire si les pensions sont concernées"],fam:[1,0,"plus de CSG sur les deux salaires : environ 330 € net de plus par mois"]},why:"La mesure est financée en partie par une année de gel des prestations sociales (5 à 10 Md€) : une petite perte pour les foyers qui en touchent, sans montant publié par foyer, non comptée ici. Les 150 Md€ d'économies ne sont pas comptés ici.",u:[["Le droit au brut (attalpresident.fr)",SRC.atBrut]]};
TH.sp.d.attal={d:{eff:[1,-1,"3 000 magistrat·es et greffier·es de plus, toutes les absences d'enseignant·es remplacées ; mais 100 000 postes en moins dans l'État et les collectivités"],bud:[1,-1,"budgets de l'Éducation, des Armées, de la Justice et de l'Intérieur protégés, enseignant·es mieux payé·es ; mais 150 Md€ d'économies"],prox:[1,-1,"veto du maire sur la fermeture d'un service public ; mais 100 collèges en grande difficulté fermés"],priv:[0,0,"pas de privatisation relevée"]},u:[["100 000 postes en moins (attalpresident.fr)",SRC.atPostes],["Le maire (attalpresident.fr)",SRC.atMaire],["Cent collèges fermés (attalpresident.fr)",SRC.atColl]]};
TH.clim.d.attal={d:{obj:[1,0,"émissions divisées par deux en dix ans ; plan « Messmer II » : 30 % d'énergies fossiles en 2035, neutralité carbone en 2050"],tra:[0.5,0,"bonus et leasing social pour les voitures électriques d'occasion, voiture électrique française à 10 000 €, la moitié des boîtiers E85 payée (compte moitié) ; rien sur le train ni les transports en commun"],agr:[0,-1,"pas de mesure pour baisser les émissions agricoles ; extension des bâtiments d'élevage simplifiée"],eau:[1,-1,"500 réseaux d'eau réparés en priorité, 10 % des eaux usées réutilisées, sanctions en cas de sécheresse ; mais un seul recours possible contre un projet, décision définitive en 18 mois. Il accélère les petites retenues d'eau, pas les grandes"],log:[1,-1,"loi de programmation sur cinq ans pour la rénovation et la construction ; mais seules les normes de construction de sécurité et de santé seraient gardées"],ele:[1,0,"nucléaire et renouvelables ensemble, géothermie multipliée par cinq d'ici 2035"]},u:[["Émissions divisées par deux (attalpresident.fr)",SRC.atGes],["Plan Messmer II (attalpresident.fr)",SRC.atMess],["Bâtiments d'élevage (attalpresident.fr)",SRC.atElev],["Un seul recours (attalpresident.fr)",SRC.atRecours],["Normes de construction (attalpresident.fr)",SRC.atNormes]]};
DEV.attal={l:{pub:[-1,"vidéoprotection algorithmique gardée, fichiers de la police, de la justice et de l'Éducation nationale reliés, couvre-feu numérique de 15 à 18 ans, juge d'application des peines supprimé"],consc:[-1,"délit d'entrisme contre ceux qui font passer une idéologie avant les lois, dissolution plus rapide des associations, financements étrangers des cultes contrôlés dès 1 000 €"],soi:[1,"diagnostic préimplantatoire des anomalies chromosomiques autorisé pour les couples en PMA"]},
 e:{droits:[-1,"registre national et dossier administratif obligatoires pour les convois de gens du voyage ; interdiction du territoire pour tout délit d'un étranger sans papiers ; mais audit des algorithmes de recrutement contre les discriminations"],fh:[1,"pensions alimentaires versées automatiquement et défiscalisées, endométriose diagnostiquée en un an, carte famille monoparentale"],rev:[-1,"donations aux petits-enfants facilitées, pas d'impôt sur la plus-value immobilière pendant deux ans, aucune hausse des droits de succession ; mais CSG supprimée sur les 3 000 premiers euros de salaire"]},
 f:{prot:[-1,"les deux tiers des 150 Md€ d'économies sur le modèle social : année blanche, chômage limité à 15 mois, arrêts maladie ; mais AESH mieux payé·es et droit au répit pour les parents seuls"],accueil:[-1,"regroupement familial durci, 3 000 places de rétention de plus, « préférence travail » dans la Constitution"],asso:[0,"un mois de service civique obligatoire pour les jeunes, mais des dissolutions d'associations plus rapides"]},
 why:"Son parti, Renaissance, a proposé en mai 2025 d'interdire le voile aux moins de 15 ans : ce n'est pas dans son programme de candidat, donc non compté ici.",
 u:[["Délit d'entrisme (attalpresident.fr)",SRC.atEntr],["Regroupement familial (attalpresident.fr)",SRC.atRegr],["Aucune hausse d'impôt (attalpresident.fr)",SRC.atImp],["DPI-A (attalpresident.fr)",SRC.atDPI]]};
})();
/* ===== Bruno Retailleau : vérifié sur avecretailleau.fr, 150 mesures sur 14 thèmes, mises à jour jusqu'au 15 déc. 2026 (lu le 23 déc. 2026) ===== */
(()=>{const B="https://www.avecretailleau.fr/projet",M=s=>B+"/mesure/"+s,T=s=>B+"/theme/"+s;
Object.assign(SRC,{rtPrg:B,rtCotis:M("rendre-30-milliards-d-euros-aux-salaries-et-aux-entreprises"),rtRIA:M("faire-gagner-plus-a-ceux-qui-reprennent-un-emploi"),rtPlaf:M("plafonner-les-aides-sociales-a-70-du-smic"),rtRF:M("verser-240-euros-par-mois-par-enfant-mineur"),rtSim:"https://www.avecretailleau.fr/simulateurs/chiffres-expliques",rtEtr:M("reduire-les-aides-sociales-accessibles-aux-etrangers"),rtMieux:M("faire-mieux-le-fonctionnement-de-l-etat-revu-ses-agences"),rtMoins:M("faire-moins-perimetre-revu-politiques-au-tamis-dispositifs"),rtJuste:M("etre-juste-fraude-fiscale-et-aux-aides-publiques-abus-des"),rtTraj:M("la-trajectoire-financiere-du-projet-197-md-dont-146-md-pour"),rtPPE:M("cesser-de-subventionner-ce-qui-fait-monter-la-facture-les"),rtNeo:M("ne-plus-jamais-evaluer-deux-fois-ce-qui-l-a-deja-ete"),rtAgrEu:M("aligner-les-regles-agricoles-sur-l-europe"),rtEau:M("permettre-aux-agriculteurs-de-stocker-l-eau"),rtOFB:M("supprimer-l-ofb-et-accelerer-les-autorisations-sanitaires"),rtDPE:M("lever-les-interdictions-de-louer-liees-au-dpe"),rtRE:M("geler-les-normes-de-construction-pendant-dix-ans"),rtPrec:M("supprimer-le-principe-de-precaution-par-referendum"),rtLaic:M("inscrire-la-laicite-et-nos-racines-dans-la-constitution"),rtUniv:M("ancrer-la-republique-dans-les-amphitheatres-assurer-le"),rtRef:M("elargir-le-referendum-a-toute-la-matiere-legislative-et"),rtCens:M("lorsque-le-conseil-constitutionnel-censure-une-loi"),rtSecu:M("inscrire-le-droit-a-la-securite-dans-la-constitution"),rtSol:M("supprimer-le-droit-du-sol"),rtAgriB:M("raccourcir-les-recours-et-renforcer-l-etiquetage-agricole"),rtPedo:M("prevenir-le-passage-a-l-acte-pedocriminel"),rtRetr:T("retraites"),rtEcole:T("education"),rtLog:T("logement"),rtImm:T("immigration"),rtFam:T("famille"),rtElec:T("electricite"),rtAgri:T("agriculture"),rtInst:T("institutions"),rtTrav:T("travail"),rtSup:T("comptes-publics-2")});
const RT="Projet, avecretailleau.fr, déc. 2026";const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].retailleau=NBW([x,RT,c,w||""])};
P("salaires","Cotisations baissées de 30 Md€ par an, dont la moitié pour les salarié·es : environ 55 € net de plus par mois au salaire médian (2 % du brut) ; plus aucune cotisation au-delà de 1 623 heures par an ; RSA, prime d'activité et ASS remplacés par un revenu d'incitation (300 € sans activité, 550 € avec 15 heures de formation ou de recherche d'emploi, diminué de 30 % du salaire quand on travaille)","o","Plus de net pour les salarié·es, moins d'aides pour les plus modestes");
P("travail","Chômage : fin des droits au refus d'une troisième offre raisonnable, ruptures conventionnelles indemnisées six mois au plus ; aides sociales plafonnées à 70 % du Smic net par adulte ; Code du travail refondé sur 50 principes ; plus de minimum de 24 heures pour le temps partiel","r","Moins de droits pour les chômeur·ses et les plus modestes");
P("retraites","Départ possible dès 63 ans, taux plein garanti à 65 ans quelle que soit la durée cotisée ; pénibilité traitée par branche ; un capital retraite individuel pour chaque salarié ; plus de cotisations retraite ni chômage pour qui a toutes ses annuités et continue","o","Taux plein plus tôt pour les carrières incomplètes, une part de capitalisation");
P("impots","Dons familiaux exonérés jusqu'à 150 000 € pendant trois ans ; quotient familial remplacé par le Revenu familial ; impôt sur les loyers allégé (statut du bailleur privé) ; près de 15 Md€ d'impôts de production en moins (C3S et CVAE supprimées)","o","Baisses surtout pour les entreprises et les patrimoines");
P("groupes","Près de 15 Md€ d'impôts de production en moins (C3S et CVAE supprimées, part industrielle de la CFE exonérée) et plus de 25 Md€ d'allègements sur le coût du travail","o","Moins de recettes publiques, effet sur l'emploi débattu");
P("sante","Programme santé annoncé, pas encore publié. Ailleurs dans le projet : aide médicale d'État supprimée, couverture maladie des étrangers réduite ; thérapies de prévention de la pédocriminalité remboursées par l'Assurance maladie","r","Retire la couverture santé à une partie de la population");
P("climat","Réacteurs prolongés jusqu'à 80 ans, six EPR2, quatrième génération visée en 2045 ; mais volet électricité de la PPE 3 abrogé, plus d'appels d'offres solaires ni éoliens en mer, plus d'interdiction de louer les passoires thermiques, paliers de la RE2020 abandonnés. Chapitre écologie annoncé, pas encore publié","r","Recule sur les renouvelables et la rénovation");
P("santenv","Principe de précaution retiré de la Constitution par référendum ; néonicotinoïdes réautorisés, dont l'acétamipride","r","Moins de protection face aux risques pour la santé");
P("immigration","Droit du sol supprimé ; prestations sociales après cinq ans de séjour et de travail ; AME supprimée ; quotas fixés par la loi ; immigration familiale « exceptionnelle » ; centres de retour en Afrique de l'Est pour Mayotte et la Guyane ; taxe de naturalisation à 1 000 €","r","Restreint des droits");
P("discrim","Prestations sociales et Revenu familial réservés aux étrangers présents et en emploi depuis cinq ans ; fin du droit du sol ; AME supprimée et protection maladie resserrée","r","Réserve des droits selon la nationalité");
P("laicite","Laïcité définie dans la Constitution : nul ne pourrait invoquer sa religion pour échapper à la règle commune ; neutralité religieuse étendue aux usagers des services publics ; signes religieux ostensibles interdits à l'université ; « racines judéo-chrétiennes » dans la Constitution","r","Restreint la liberté de religion des usagers");
P("institutions","Référendum ouvert à tous les sujets, lois adoptées par référendum à l'abri de tout juge ; quand le Conseil constitutionnel censure une loi, le président peut la faire valider par le peuple ou le Congrès ; droit européen écarté s'il dépasse ses compétences ; seuil du référendum d'initiative partagée abaissé à environ 2,5 millions de citoyens ; règle d'or","r","Le juge des droits fondamentaux n'aurait plus le dernier mot");
P("education","Carte scolaire supprimée ; examen d'entrée en sixième et groupes de niveau ; notes chiffrées et redoublement rétablis ; 1 000 écoles publiques autonomes ; enseignant·es +135 € net en début de carrière, environ +300 € en milieu ; internats disciplinaires ; apprentissage dès 14 ans","o","Plus de salaire, mais un tri des élèves plus tôt");
P("famille","Revenu familial de 240 € par mois et par enfant dès le premier, doublé pour le troisième, à la place des allocations familiales et du quotient familial ; réservé aux parents en situation régulière qui travaillent depuis cinq ans, et suspendable par un juge en cas de « défaillance éducative » ; congé de naissance jusqu'aux six mois de l'enfant, payé 70 %","o","Plus pour la plupart des familles qui travaillent, rien pour les autres");
P("logement","Encadrement des loyers supprimé ; plus d'interdiction de louer liée au DPE ; ZAN abrogé ; fin des quotas SRU de logements sociaux ; expulsion sous dix jours en cas de squat ; logement social d'abord pour les actifs ; 10 % des pavillons HLM vendus ; normes gelées dix ans ; prêt à taux zéro partout pour les primo-accédants","r","Moins de protection pour les locataires");
P("services","400 000 départs en retraite non remplacés sur le quinquennat ; les 1 153 agences et opérateurs de l'État supprimés ou rapatriés ; 197 Md€ d'économies en 2032, dont 5 Md€ en confiant au privé « ce qu'il fait mieux »","r","Moins d'agents et de services publics");
P("agri","Néonicotinoïdes réautorisés ; objectif de −50 % de pesticides (Ecophyto 2030) abandonné ; Office français de la biodiversité supprimé ; stockage de l'eau agricole d'« intérêt général majeur » ; seuils des élevages revus ; plus de subventions aux associations qui font de l'« agribashing » ; PAC garantie sur sept ans","r","Soutient la production, recul sur l'environnement");
P("jeunesse","Bourses relevées, les plus modestes au niveau du RSA ; droits d'inscription à environ 1 000 € en licence et 2 500 € en master, sauf pour les plus modestes et les plus méritants ; apprentissage dès 14 ans","o","Plus d'aide aux boursier·es, université plus chère pour les autres");
P("egalite","Taux plein à 65 ans au lieu de 67 : « les femmes seront les premières à en bénéficier » ; congé de naissance ouvert à l'un ou l'autre parent","v","Réduit un écart de retraite qui touche d'abord les femmes");
P("numerique","« Marianne », un assistant administratif à IA pour chaque Français ; data centers souverains ; millions d'actifs formés à l'IA en deux ans ; patrons de plateformes sanctionnés jusqu'à 30 % du chiffre d'affaires","n","");
P("territoires","9 000 € versés à la commune pour chaque logement neuf ; le préfet pivot de la construction, par contrats avec chaque intercommunalité","n","");
P("europe","Droit européen écarté lorsqu'il excède ses compétences ou contredit la Constitution ; opposition à l'European Grid Package ; PAC garantie sur sept ans","n","");
P("justice","Chapitre justice annoncé, pas encore publié","g","");
P("culture","Chapitre culture annoncé, pas encore publié","g","");
for(const t of ["transports","handicap","mer","sport","animaux","pompiers","outremer","monde"])if(!POS[t]||!POS[t].retailleau||POS[t].retailleau[2]==="x")P(t,"Aucune mesure relevée dans son projet","g","");
SETX("retailleau",{docs:{d:"23 déc. 2026",t:"150 mesures sur 14 thèmes, chacune avec son contexte, son engagement et son financement ; 6 thèmes annoncés mais pas encore publiés (justice, sécurité, culture, santé, tourisme, écologie) ; deux simulateurs et 60 questions-réponses.",u:[["Le projet (avecretailleau.fr)",B]]},prog:{s:"partiel",t:"« Mon projet pour la France », 150 mesures sur 14 thèmes, avecretailleau.fr (déc. 2026)"}});
BUD.retailleau={r:null,rl:"Recettes : 51 Md€ rendus en baisses d'impôts et de cotisations",d:-197,dl:"Économies en 2032",n:"146 Md€ pour réduire le déficit : sous 3 % en 2031, 2,2 % en 2032. Dont 56 Md€ sur le fonctionnement de l'État (400 000 départs en retraite non remplacés), 32 Md€ en réduisant son périmètre, 8 Md€ sur la fraude et les « abus des associations »."};
if(DEMO.retailleau){DEMO.retailleau.why="Quand le Conseil constitutionnel censure une loi, le président pourrait la faire valider par le peuple ou par le Congrès : le « dernier mot démocratique ». Le référendum serait ouvert à tous les sujets, et une loi adoptée par référendum ne pourrait plus être contestée devant aucun juge. Le droit européen serait écarté quand il dépasse ses compétences, et un « droit à la sécurité » serait mis à égalité avec les libertés fondamentales. Le juge qui protège les droits fondamentaux n'aurait plus le dernier mot. Il propose aussi d'abaisser le seuil du référendum d'initiative partagée à environ 2,5 millions de citoyens.";DEMO.retailleau.u=[["Le « dernier mot » (avecretailleau.fr)",SRC.rtCens],["Le référendum (avecretailleau.fr)",SRC.rtRef],["Le droit à la sécurité (avecretailleau.fr)",SRC.rtSecu]]}
TH.sante.d.retailleau={d:{hop:[0,0,"programme santé annoncé, pas encore publié"],prox:[0,0,"programme santé annoncé, pas encore publié"],rac:[0,-2,"aide médicale d'État supprimée, protection maladie resserrée et droits maladie des étrangers « proportionnés » à leur contribution : une partie de la population perdrait sa couverture santé"],prev:[1,0,"thérapies pour prévenir le passage à l'acte pédocriminel, remboursées par l'Assurance maladie"]},why:"Son chapitre santé est annoncé mais pas encore publié : la note pourra changer.",u:[["Aides aux étrangers (avecretailleau.fr)",SRC.rtEtr],["Prévention (avecretailleau.fr)",SRC.rtPedo]]};
TH.pa.d.retailleau={d:{smic:[0.5,-1,"cotisations baissées : environ 37 € net de plus par mois (2 % du brut, selon sa fiche de calcul) ; mais la prime d'activité, environ 175 à 250 € par mois au Smic selon le logement, serait remplacée par un revenu d'incitation de 550 € moins 30 % du salaire, soit environ 117 € : 60 à 130 € de moins, selon notre calcul"],med:[1,0,"cotisations baissées : environ 57 € net de plus par mois (sa fiche de calcul donne 54,73 € pour 2 115 € net)"],ret:[0,0,"rien pour une pension modeste déjà liquidée"],fam:[1,0,"Revenu familial de 480 € par mois pour deux enfants, à la place d'environ 150 € d'allocations familiales ; cotisations baissées pour les deux parents ; revenu d'incitation un peu plus bas que la prime d'activité"]},why:"Les aides sociales seraient plafonnées à 70 % du Smic net par adulte et le RSA remplacé par 300 € par mois (550 € avec 15 heures de formation ou de recherche d'emploi) : des pertes pour les foyers sans emploi, non comptées ici car nos foyers types travaillent ou sont retraités. Le Revenu familial est réservé aux parents en situation régulière qui travaillent depuis au moins cinq ans.",u:[["Les chiffres expliqués (avecretailleau.fr)",SRC.rtSim],["Revenu d'incitation (avecretailleau.fr)",SRC.rtRIA],["Revenu familial (avecretailleau.fr)",SRC.rtRF]]};
TH.sp.d.retailleau={d:{eff:[0,-2,"400 000 départs en retraite non remplacés sur le quinquennat"],bud:[1,-1,"enseignant·es mieux payé·es, bourses relevées ; mais 197 Md€ d'économies en 2032"],prox:[0,0,"pas de mesure relevée"],priv:[0,-1,"5 Md€ d'économies en confiant au privé « ce qu'il fait mieux » ; carte scolaire supprimée, universités privées soutenues"]},u:[["Le fonctionnement de l'État (avecretailleau.fr)",SRC.rtMieux],["Le périmètre de l'État (avecretailleau.fr)",SRC.rtMoins]]};
TH.clim.d.retailleau={d:{obj:[0,0,"pas d'objectif chiffré : le chapitre écologie n'est pas encore publié"],tra:[0,0,"pas de mesure pour baisser les émissions"],agr:[0,-1,"financement de la modernisation des fermes, réduction des intrants comprise, sans objectif ; mais néonicotinoïdes réautorisés, objectif de −50 % de pesticides abandonné, seuils des élevages revus"],eau:[0,-1,"stockage de l'eau agricole d'« intérêt général majeur », le silence de l'administration valant accord ; Office français de la biodiversité supprimé ; principe de précaution retiré de la Constitution"],log:[0,-1,"plus d'interdiction de louer les passoires thermiques ; paliers 2028 et 2031 de la RE2020 abandonnés"],ele:[0,-1,"volet électricité de la PPE 3 abrogé, plus d'appels d'offres solaires ni éoliens en mer, plus d'avantages pour les nouveaux panneaux solaires ; nucléaire prolongé et six EPR2"]},why:"Son chapitre écologie est annoncé mais pas encore publié : la note pourra changer.",u:[["Électricité (avecretailleau.fr)",SRC.rtPPE],["Pesticides (avecretailleau.fr)",SRC.rtNeo],["Stockage de l'eau (avecretailleau.fr)",SRC.rtEau],["DPE (avecretailleau.fr)",SRC.rtDPE]]};
DEV.retailleau={l:{pub:[-1,"lois adoptées par référendum à l'abri de tout juge, censure du Conseil constitutionnel contournable, « droit à la sécurité » mis à égalité avec les libertés fondamentales"],consc:[-1,"neutralité religieuse étendue aux usagers des services publics, signes religieux ostensibles interdits à l'université"],soi:[0,"pas de mesure relevée"]},
 e:{droits:[-1,"prestations sociales et Revenu familial après cinq ans de séjour et de travail, AME supprimée, droit du sol supprimé, taxe de naturalisation à 1 000 €"],fh:[1,"taux plein à 65 ans au lieu de 67, d'abord au bénéfice des femmes aux carrières incomplètes ; congé de naissance ouvert à l'un ou l'autre parent"],rev:[0,"quotient familial remplacé par 240 € par enfant pour tous, ce qui réduit l'avantage des hauts revenus ; mais dons familiaux exonérés jusqu'à 150 000 € pendant trois ans et impôt sur les loyers allégé"]},
 f:{prot:[-1,"aides sociales plafonnées à 70 % du Smic, RSA remplacé par 300 € par mois, chômage réduit, 400 000 postes publics en moins"],accueil:[-1,"asile restreint, centres de retour dans des pays tiers, rétention jusqu'à 24 mois, accès à l'hébergement d'urgence généraliste fermé"],asso:[-1,"subventions retirées aux associations qui « contestent la loi dans l'illégalité » ou entravent des chantiers (3 Md€ d'« abus des associations » attendus), plus de financement aux structures d'« agribashing »"]},
 why:"Ses chapitres justice et sécurité ne sont pas encore publiés : la note pourra changer.",
 u:[["Institutions (avecretailleau.fr)",SRC.rtInst],["Immigration (avecretailleau.fr)",SRC.rtImm],["Aides aux étrangers (avecretailleau.fr)",SRC.rtEtr],["Associations (avecretailleau.fr)",SRC.rtJuste]]};
})();
/* ===== Qui paie ? Gains venant d'une baisse de cotisations ou de CSG (demande de la rédaction, 23 déc. 2026) ===== */
TH.pa.meth.splice(2,0,"Un gain qui vient d'une baisse des cotisations ou de la CSG est compté, mais signalé (« Qui paie ? ») : ces prélèvements financent la Sécurité sociale (santé, retraites, chômage, famille). S'ils ne sont pas remplacés par une autre recette, la baisse se paie en moins de protection, ou en dépenses qui passent au privé (complémentaires, assurances), souvent plus chères. Depuis la loi du 25 juillet 1994, l'État doit en principe compenser les exonérations de cotisations, avec des exceptions : le coût passe alors à son budget, donc aux services publics. Ses défenseurs répondent qu'un travail moins taxé crée des emplois, donc des cotisations. Le financement est regardé dans le budget de chaque candidature et dans les thermomètres santé et services publics.");
TH.pa.d.attal.sec="Le gain vient de la suppression d'une partie de la CSG, qui finance la Sécurité sociale (environ 40 Md€ par an). Il est payé par le gel des dépenses de l'État, la réforme du chômage et une année de gel des prestations sociales.";
TH.pa.d.glucksmann.sec="Une partie du gain vient d'une baisse de la CSG, qui finance la Sécurité sociale. Il prévoit de la compenser par un impôt plus fort sur les très gros héritages.";
TH.pa.d.lisnard.sec="Le gain vient d'une baisse des cotisations (120 Md€ par an en fin de mandat), qui financent la Sécurité sociale. Il est payé par au moins 200 Md€ d'économies par an sur la dépense publique.";
TH.pa.d.retailleau.sec="Le gain vient d'une baisse des cotisations (30 Md€ par an, dont la moitié pour les salarié·es), qui financent la Sécurité sociale. Il est payé surtout par la réforme du chômage, le plafonnement des aides et la lutte contre la fraude.";

/* ===== Dominique de Villepin : vérifié sur lafrancehumaniste.fr, « Réussir à nouveau », 258 propositions en 25 chapitres (lu le 23 déc. 2026) ===== */
(()=>{const B="https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",C=(c,p)=>B+"chapitre-"+c+".html"+(p?"#proposition-"+p:"");
Object.assign(SRC,{vlPrg:B,vlDette:C(1),vlCSG:C(12,106),vlSante:C(13),vlRAC:C(13,126),vlVuln:C(14),vlAges:C(15),vlTrav:C(16),vlRetr:C(16,162),vlFrat:C(17),vlSoro:C(18),vlEco:C(22),vlJust:C(3),vlEtat:C(6),vlFP:C(6,63),vlSecu:C(7),vlDemo:C(8),vlAuto:C(23,231),vlTransp:C(12,113),vlBio:C(6,55)});
const VL="« Réussir à nouveau », lafrancehumaniste.fr, 20 nov. 2026";const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].villepin=NBW([x,VL,c,w||""])};
P("salaires","Plus de 200 Md€ de cotisations non contributives basculés vers la CSG en dix ans : +200 € net par mois en moyenne et plus de 100 € au Smic, à terme ; participation étendue à toutes les entreprises de plus de 50 salarié·es","o","Plus de net pour les salarié·es, payé aussi par les retraité·es et les revenus du capital");
P("retraites","Système à trois étages : une retraite minimum garantie par l'État, un régime par points géré par les partenaires sociaux, un étage de capitalisation ; départ à l'âge choisi, selon les points et l'espérance de vie du métier ; CSG élargie pour financer la protection sociale","o","Plus de choix, mais la CSG pèse aussi sur les pensions");
P("impots","Impôt sur la fortune rétabli (barème de 2016) dans un impôt unique sur le patrimoine ; successions exonérées jusqu'à 1 M€ en ligne directe, puis taxées de 50 à 60 % au-delà ; toutes les niches fiscales et sociales supprimées en cinq ans ; neuf impôts au lieu de 400","v","Plus progressif : les plus riches paient plus");
P("sante","Accès rapide à un professionnel de santé partout (maisons de santé, téléconsultation) ; reste à charge annuel plafonné selon le revenu ; prévention augmentée de 50 % ; budget de l'Assurance maladie fixé sur plusieurs années ; hôpitaux publics libres de passer au statut privé non lucratif","v","Plus d'accès et moins de reste à charge");
P("climat","Neutralité carbone en 2050 et 2 tonnes de CO2 par habitant inscrites dans la Constitution ; « nucléaire et renouvelable contre les énergies fossiles », six EPR2 ; budget de décarbonation ; prix du carburant encadré entre 1,75 € et 2,50 € le litre","v","Baisse des émissions");
P("agri","Pesticides divisés par deux d'ici 2030 ; 1,5 Md€ de plus par an pour transformer l'agriculture ; 20 % de fermes en bio ; agriculteurs payés pour les haies, mares et zones humides ; mais un statut d'exploitation exportatrice aux contrôles allégés","o","Moins de pesticides, avec une exception pour les grandes fermes exportatrices");
P("transports","Desserte quotidienne obligatoire à prix unique entre chaque préfecture et sous-préfecture ; un million de voitures électriques en leasing social ; « voitures communales » partagées ; autoroutes nationalisées à la fin des concessions","v","Moins de dépendance à la voiture individuelle");
P("logement","500 000 logements par an ; logement social coopératif ; garantie locative universelle obligatoire pour les assureurs ; taxe foncière remplacée par une taxe sur le foncier nu ; 30 000 places d'hébergement « logement d'abord »","v","Plus de logements et plus facile de louer");
P("immigration","Livre blanc de l'immigration après une conférence d'un an, objectifs annuels par catégorie ; réadmissions des personnes sous OQTF négociées avec les pays d'origine ; enregistrement biométrique obligatoire des étrangers sans titre de séjour ; intégration confiée aux départements","o","Plus de contrôle, sans restriction de l'asile relevée");
P("discrim","Défenseur des droits doté d'un pouvoir de sanction financière contre les discriminations ; CV anonyme obligatoire au-delà de 50 salarié·es ; commission sur l'antisémitisme, le racisme et l'islamophobie","v","Protège contre les discriminations");
P("egalite","Plan « Sororité » : égalité réelle entre les sexes à l'article 1 de la Constitution ; métiers à prédominance féminine revalorisés ; 40 % de chaque sexe parmi les cadres dirigeants dès 2028 ; 3 Md€ par an contre les violences faites aux femmes et aux enfants","v","Réduit les inégalités entre les femmes et les hommes");
P("justice","Procureur général de la Nation élu pour six ans, indépendant de l'exécutif ; magistrat·es au niveau de la moyenne européenne en dix ans ; aide juridictionnelle élargie ; viols jugés par des cours d'assises avec jurés","v","Justice plus indépendante et plus accessible");
P("securite","Brigades spécialisées contre le narcotrafic et agence de renseignement sur le modèle de la DEA ; polices municipales renforcées par contrats avec l'État ; 15 000 places en structures éducatives fermées pour les primo-délinquants ; médiateurs doublés dans les quartiers","o","Plus de moyens ; des mineurs placés en structures fermées");
P("institutions","Référendum citoyen sur pétition, préparé par un an de débat (experts, convention citoyenne, conférence sociale) ; vote à 16 ans ; vote obligatoire sans sanction, vote blanc compté (à 50 %, nouvelle élection) ; gouvernement provisoire dès l'investiture, jusqu'à une majorité","v","Plus de participation citoyenne");
P("services","Nombre de fonctionnaires stabilisé, point d'indice réindexé sur l'inflation, effectifs redéployés vers la première ligne ; Maisons du lien dans chaque bassin de vie ; « sous-préfet aux champs » et directions de l'équipement recréées","v","Plus de présence publique près de chez soi");
P("famille","Service public de la petite enfance ; trois rendez-vous de parentalité (grossesse, naissance, 6 mois) ; statut du parent isolé renforcé","v","Aide les familles");
P("handicap","Prestation de compensation sans barrière d'âge à 60 ans ; bâtiments publics essentiels accessibles d'ici 2029, tous d'ici 2035 ; école inclusive pilotée par un enseignant référent","v","Des droits rendus effectifs");
P("jeunesse","Bourses d'autonomie de 400 € par mois pour les 18-25 ans, remboursables à taux zéro sous condition de revenus ; un emploi ou une formation garantis aux jeunes sans emploi ni formation ; vote à 16 ans","v","Aide à l'autonomie des jeunes");
SETX("villepin",{docs:{d:"23 déc. 2026",t:"Programme « Réussir à nouveau » : 258 propositions en 25 chapitres, publiées sur le site de La France humaniste le 20 novembre 2026.",u:[["Le programme (lafrancehumaniste.fr)",B]]},prog:{s:"complet",t:"« Réussir à nouveau », 258 propositions, lafrancehumaniste.fr (20 nov. 2026)"},
 ch:["obj","Déficit ramené à 2,9 % du PIB en 2031, avec une croissance supposée de 0,8 % les premières années ; recettes : impôt sur la fortune rétabli, niches supprimées en cinq ans ; pas de montant d'ensemble publié.",SRC.vlDette]});
BUD.villepin={none:"Déficit ramené à 2,9 % du PIB en 2031 (croissance supposée : 0,8 % les premières années). Recettes : impôt sur la fortune rétabli, toutes les niches fiscales et sociales supprimées en cinq ans, neuf impôts au lieu de 400. Pas de montant d'ensemble publié."};
if(DEMO.villepin){DEMO.villepin.why="Un référendum citoyen sur pétition, préparé par un an de débat public ; le vote à 16 ans ; le vote blanc compté, avec une nouvelle élection s'il atteint 50 % ; un procureur général élu, indépendant de l'exécutif. Aucune mesure relevée qui affaiblit la démocratie. Il propose aussi d'étendre le « domaine réservé » du président à l'Outre-mer, à la culture et à l'IA, et un gouvernement provisoire en attendant une majorité.";DEMO.villepin.u=[["Démocratie (lafrancehumaniste.fr)",SRC.vlDemo],["Justice (lafrancehumaniste.fr)",SRC.vlJust]]}
TH.sante.d.villepin={d:{hop:[1,0,"budget de l'Assurance maladie fixé sur plusieurs années, financements hospitaliers décidés dans les régions, hôpital « débureaucratisé »"],prox:[1,0,"accès rapide à un professionnel de santé partout : maisons de santé pluriprofessionnelles, téléconsultation, référent pour les malades chroniques"],rac:[1,0,"reste à charge annuel plafonné selon le revenu"],prev:[1,0,"dépenses de prévention augmentées de 50 %, rendez-vous de prévention selon l'âge, rendez-vous annuel chez un psychologue pour les jeunes"]},u:[["Santé (lafrancehumaniste.fr)",SRC.vlSante],["Jeunesse (lafrancehumaniste.fr)",SRC.vlAges]]};
TH.pa.d.villepin={d:{smic:[1,0,"cotisations basculées vers la CSG : plus de 100 € net de plus par mois au Smic, à terme (bascule étalée sur dix ans)"],med:[1,0,"même bascule : +200 € net par mois en moyenne, à terme"],ret:[0,-0.5,"la CSG, payée aussi sur les pensions, prend le relais de 200 Md€ de cotisations : une hausse pour les retraité·es, sans montant publié par foyer"],fam:[1,0,"plus de 100 € net de plus par mois pour chacun des deux parents au Smic, à terme"]},why:"Gains « à terme » : la bascule est étalée sur dix ans, au-delà du quinquennat.",sec:"Les recettes de la Sécurité sociale ne baissent pas : 200 Md€ de cotisations sont remplacés par de la CSG, payée aussi par les retraité·es et sur les revenus du capital. C'est un transfert des actif·ves vers les inactif·ves, revendiqué comme tel.",u:[["Proposition 106 (lafrancehumaniste.fr)",SRC.vlCSG]]};
TH.sp.d.villepin={d:{eff:[1,0,"nombre de fonctionnaires stabilisé, effectifs redéployés vers la première ligne ; magistrat·es au niveau de la moyenne européenne en dix ans"],bud:[1,0,"point d'indice réindexé sur l'inflation, prévention augmentée de 50 % ; pas d'économies chiffrées sur les services"],prox:[1,0,"Maisons du lien dans chaque bassin de vie, « sous-préfet aux champs », directions de l'équipement recréées, desserte quotidienne des sous-préfectures"],priv:[1,-1,"autoroutes nationalisées à la fin des concessions ; mais hôpitaux publics libres de passer au statut privé non lucratif"]},u:[["La fonction publique (lafrancehumaniste.fr)",SRC.vlFP],["Les autoroutes (lafrancehumaniste.fr)",SRC.vlAuto]]};
TH.clim.d.villepin={d:{obj:[1,0,"neutralité carbone en 2050 et 2 t de CO2 par habitant dans la Constitution"],tra:[1,0,"desserte quotidienne obligatoire à prix unique entre préfectures et sous-préfectures, « voitures communales » partagées ; un million de voitures électriques en leasing social (compte moitié)"],agr:[1,-1,"pesticides divisés par deux d'ici 2030, 1,5 Md€ de plus par an, 20 % de bio ; mais un statut d'exploitation exportatrice aux contrôles phytosanitaires allégés",1],eau:[1,0,"partage de l'eau par allocations collectives, agriculteurs payés pour les haies, mares et zones humides, 15 % du territoire en protection forte"],log:[0,0,"pas de mesure de rénovation énergétique relevée"],ele:[1,0,"« nucléaire et renouvelable contre les énergies fossiles », six EPR2"]},u:[["Écologie (lafrancehumaniste.fr)",SRC.vlEco],["Dettes et énergie (lafrancehumaniste.fr)",SRC.vlDette]]};
DEV.villepin={l:{pub:[1,"procureur général élu et indépendant de l'exécutif, aide juridictionnelle élargie, enregistrements dissimulés interdits ; mais l'Arcom pourrait suspendre des contenus de plateformes"],consc:[0,"aucune restriction relevée ; une commission sur l'antisémitisme, le racisme et l'islamophobie"],soi:[0,"soins palliatifs pour tous ; rien sur l'aide à mourir"]},
 e:{droits:[1,"Défenseur des droits doté d'un pouvoir de sanction, CV anonyme obligatoire ; mais enregistrement biométrique obligatoire des étrangers sans titre de séjour"],fh:[1,"égalité réelle à l'article 1 de la Constitution, métiers féminins revalorisés, 3 Md€ par an contre les violences"],rev:[1,"impôt sur la fortune rétabli, successions taxées de 50 à 60 % au-delà de 5 M€, niches supprimées ; successions exonérées jusqu'à 1 M€"]},
 f:{prot:[1,"reste à charge plafonné, loi-cadre contre la pauvreté, prestation handicap sans barrière d'âge, allocation d'autonomie pour les jeunes sortant de l'aide sociale à l'enfance"],accueil:[1,"30 000 places d'hébergement « logement d'abord » ; pas de restriction de l'asile relevée ; mais réadmissions des personnes sous OQTF poussées"],asso:[1,"loi de programmation pour la vie associative, chèque fiscal associatif de 30 €, 150 000 emplois associatifs"]},
 u:[["Justice (lafrancehumaniste.fr)",SRC.vlJust],["La République sororale (lafrancehumaniste.fr)",SRC.vlSoro],["La République fraternelle (lafrancehumaniste.fr)",SRC.vlFrat],["Vulnérabilités (lafrancehumaniste.fr)",SRC.vlVuln]]};
})();
/* ===== Éric Zemmour : vérifié sur ericzemmour.fr (5 priorités, simulateur) et budget2027.fr (plan de Reconquête porté par Sarah Knafo), lus le 23 déc. 2026 ===== */
(()=>{const Z="https://www.ericzemmour.fr/priorites",BG="https://www.budget2027.fr/";
Object.assign(SRC,{zmPrio:Z,zmImm:Z+"#immigration",zmPref:Z+"#preference-nationale",zmOrdre:Z+"#ordre",zmDep:Z+"#depenser-moins",zmEcole:Z+"#ecole",zmSim:"https://www.ericzemmour.fr/simulateur",zmBud:BG});
const ZP="Priorités, ericzemmour.fr, déc. 2026",ZB="« Budget 2027 », plan de Reconquête (Sarah Knafo), budget2027.fr";const P=(t,x,c,w,s)=>{POS[t]=POS[t]||{};POS[t].zemmour=NBW([x,s||ZP,c,w||""])};
P("salaires","CSG supprimée sur les revenus d'activité : « 10 % de hausse de revenus pour tous les actifs »","o","Plus de net, mais la CSG finance la Sécurité sociale");
P("impots","CSG des actif·ves supprimée ; droits de succession et impôt sur la fortune immobilière supprimés ; 40 centimes de taxes en moins sur le litre de carburant ; 28 Md€ de niches fiscales supprimées","o","Baisses pour les actif·ves, et surtout pour les patrimoines",ZP+" ; "+ZB);
P("immigration","« Immigration négative » : arrêter l'immigration légale et illégale ; « remigrer » les étrangers sans papiers, délinquants et chômeurs de longue durée ; 9 Md€ d'économies sur l'immigration et l'asile","r","Restreint des droits",ZP+" ; "+ZB);
P("discrim","« Préférence nationale » : aides sociales non contributives, allocations familiales et logement social réservés aux Français ; AME supprimée","r","Réserve des droits selon la nationalité");
P("sante","AME supprimée ; « agir contre les déserts médicaux » et « rendre le pouvoir aux soignants à l'hôpital », sans mesure précise ; 7 Md€ de dépenses de santé en plus en 2032 dans le plan budgétaire","o","Plus de moyens annoncés, mais une partie de la population perd sa couverture santé",ZP+" ; "+ZB);
P("securite","Loi anti-casseurs ; amendes prélevées sur les salaires et les aides sociales","r","Moins de libertés publiques");
P("justice","Peines planchers ; fin des aménagements de peine et de l'excuse de minorité ; 100 000 places de prison en 24 mois","r","Peines durcies, protections réduites");
P("education","Fin du collège unique ; examens exigeants à chaque cycle ; savoirs fondamentaux et transmission de l'histoire de France","o","Plus d'exigence, mais un tri des élèves plus tôt");
P("services","800 000 postes d'agents publics en moins ; agences de l'État supprimées ; 280 Md€ de dépenses en moins en 2032 ; audiovisuel public privatisé ; fin de la politique de la ville","r","Moins d'agents et de services publics",ZB);
P("travail","« Fin de l'assistanat » (37 Md€) ; RSA limité à trois ans ; aides sociales retirées aux délinquants","r","Moins de protection pour les plus modestes",ZB);
P("retraites","13 Md€ d'économies sur les retraites en 2032, sans détail","r","Des économies sur les pensions, sans détail",ZB);
P("climat","Fin du soutien public aux énergies renouvelables (8 Md€) ; taxes sur le carburant baissées. Rien d'autre sur le climat dans les documents de 2026","r","Freine l'électricité renouvelable",ZP+" ; "+ZB);
P("culture","Audiovisuel public privatisé","r","Moins de service public de l'information",ZB);
P("monde","Aide publique au développement supprimée ; budget européen ramené à son niveau d'avant le Covid ; 16 Md€ de plus pour la défense","n","",ZB);
SETX("zemmour",{docs:{d:"23 déc. 2026",t:"Cinq priorités et un simulateur de pouvoir d'achat sur son site ; plan budgétaire de Reconquête en 20 mesures chiffrées pour 2032 (budget2027.fr). Pas encore de programme complet : Reconquête mène une consultation pour l'écrire.",u:[["Les priorités (ericzemmour.fr)",Z],["Le plan budgétaire (budget2027.fr)",BG]]},prog:{s:"partiel",t:"Cinq priorités (ericzemmour.fr) et plan budgétaire de Reconquête (budget2027.fr), déc. 2026"},
 ch:["detail","Plan budgétaire de Reconquête : 312 Md€ d'économies en 2032, détaillées en 20 mesures, dont 32 Md€ de dépenses nouvelles ; 280 Md€ de dépenses en moins, moitié pour baisser les impôts, moitié pour le déficit.",BG],
 old:{y:"2022",t:"Éric Zemmour a publié cinq priorités et Reconquête un plan budgétaire chiffré, mais pas encore de programme complet. Les thèmes qui n'y figurent pas reprennent son programme de 2022 et celui de Reconquête aux européennes de 2024, signalés comme tels."}});
BUD.zemmour={r:-140,rl:"Impôts en moins : 140 Md€ en 2032 (CSG des actif·ves, successions, fortune immobilière, carburant)",d:-280,dl:"Dépenses en moins en 2032",n:"312 Md€ d'économies, dont 32 Md€ réinvestis (défense, santé, sécurité, école, petites communes et outre-mer). Parmi elles : 800 000 postes publics en moins (43 Md€), « fin de l'assistanat » (37 Md€), prestations non contributives réservées aux Français (19 Md€), aide au développement supprimée (14 Md€), retraites (13 Md€)."};
if(DEMO.zemmour){DEMO.zemmour.why=DEMO.zemmour.why+" Ses priorités de 2026 ajoutent une « préférence nationale » pour les aides sociales, les allocations familiales et le logement social.";DEMO.zemmour.u=(DEMO.zemmour.u||[]).concat([["Préférence nationale (ericzemmour.fr)",SRC.zmPref]])}
TH.sante.d.zemmour={d:{hop:[1,0,"7 Md€ de dépenses de santé en plus en 2032 dans le plan budgétaire de Reconquête"],prox:[0,0,"« agir contre les déserts médicaux », sans mesure précise"],rac:[0,-1,"AME supprimée : les étrangers sans papiers perdraient leur couverture santé"],prev:[0,0,"pas de mesure relevée"]},why:"Pas encore de programme santé détaillé.",u:[["Préférence nationale (ericzemmour.fr)",SRC.zmPref],["Le plan budgétaire (budget2027.fr)",BG]]};
TH.pa.d.zemmour={d:{smic:[1,0,"plus de CSG sur le salaire : environ 165 € net de plus par mois au Smic, selon notre calcul (9,2 % de 98,25 % du brut) ; carburant moins taxé"],med:[1,0,"même mesure : environ 255 € net de plus par mois"],ret:[0.5,0,"taxes sur le carburant et l'électricité baissées : gain selon la consommation ; 13 Md€ d'économies sur les retraites, sans détail, non comptées ici"],fam:[1,0,"plus de CSG sur les deux salaires : environ 330 € net de plus par mois"]},why:"Le plan prévoit aussi la « fin de l'assistanat » (37 Md€) et la « fin de la politique du chèque » (10 Md€), sans barème : des pertes possibles pour les foyers modestes, non comptées ici.",sec:"Le gain vient de la suppression de la CSG sur les revenus d'activité, qui finance la Sécurité sociale (santé, famille, retraites). Il serait payé par 280 Md€ de dépenses en moins : 800 000 postes publics, « fin de l'assistanat », aides réservées aux Français, économies sur les retraites.",u:[["Le simulateur (ericzemmour.fr)",SRC.zmSim],["Le plan budgétaire (budget2027.fr)",BG]]};
TH.sp.d.zemmour={d:{eff:[0,-2,"800 000 postes d'agents publics en moins"],bud:[1,-1,"7 Md€ de plus pour la santé, 3 Md€ pour l'école, 3 Md€ pour les petites communes et l'outre-mer ; mais 312 Md€ d'économies"],prox:[1,-1,"3 Md€ pour les petites communes ; mais fin de la politique de la ville et collectivités « recentrées »"],priv:[0,-1,"audiovisuel public privatisé"]},u:[["Le plan budgétaire (budget2027.fr)",BG]]};
TH.clim.d.zemmour={d:{obj:[0,0,"pas d'objectif"],tra:[0,0,"pas de mesure pour baisser les émissions"],agr:[0,0,"pas de mesure"],eau:[0,0,"pas de mesure"],log:[0,0,"pas de mesure"],ele:[0,-1,"fin du soutien public aux énergies renouvelables (8 Md€)"]},why:"Ses documents de 2026 ne disent presque rien du climat. En 2024, Reconquête voulait aussi revenir sur la fin des voitures thermiques neuves en 2035 : document plus ancien, non compté ici.",u:[["Le plan budgétaire (budget2027.fr)",BG]]};
DEV.zemmour={l:{pub:[-1,"loi anti-casseurs ; amendes prélevées d'office sur les salaires et les aides sociales"],consc:[0,"pas de mesure relevée dans les documents de 2026"],soi:[0,"pas de mesure relevée"]},
 e:{droits:[-1,"« préférence nationale » : aides sociales, allocations familiales et logement social réservés aux Français ; AME supprimée"],fh:[0,"aucune mesure relevée"],rev:[-1,"droits de succession et impôt sur la fortune immobilière supprimés"]},
 f:{prot:[-1,"« fin de l'assistanat » (37 Md€), RSA limité à trois ans, 800 000 postes publics en moins, 13 Md€ d'économies sur les retraites"],accueil:[-1,"« immigration négative » ; « remigration » des sans-papiers et des chômeurs étrangers de longue durée"],asso:[0,"pas de mesure relevée"]},
 why:"Pas encore de programme complet : la note pourra changer.",
 u:[["Les priorités (ericzemmour.fr)",Z],["Le plan budgétaire (budget2027.fr)",BG]]};
})();
/* ===== Nicolas Dupont-Aignan : vérifié sur debout-la-france.fr, « Notre projet », 32 thèmes (lu le 23 déc. 2026) ===== */
(()=>{const B="https://www.debout-la-france.fr/projet/",T=s=>B+s+"/";
Object.assign(SRC,{ndPrg:"https://www.debout-la-france.fr/notre-projet/",ndEco:T("economie-travail"),ndRetr:T("retraites"),ndSante:T("sante"),ndImm:T("immigration-et-assimilation"),ndEnv:T("environnement-energie"),ndAgri:T("agriculture"),ndTransp:T("transport-automobilistes"),ndLog:T("logement"),ndSecu:T("securite"),ndFem:T("combat-pour-les-femmes"),ndDemo:T("refonder-et-moraliser-notre-democratie"),ndRural:T("equilibre-territoire-monde-rural"),ndAsso:T("sport-associations"),ndEurope:T("affaires-europeennes")});
const ND="« Notre projet », debout-la-france.fr, déc. 2026";const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].dupontaignan=NBW([x,ND,c,w||""])};
P("salaires","Smic à 1 600 € net (+98 € par mois), payé par une baisse des cotisations salariales pour ne pas peser sur les entreprises ; heures au-delà de 1 607 h par an sans cotisations salariales ni impôt, jusqu'à 300 h ; TVA à zéro sur 50 produits de première nécessité","o","Plus de net pour les bas salaires, moins de cotisations pour la Sécurité sociale");
P("retraites","Âge de départ maintenu à 62 ans et 9 mois ; pensions indexées au moins sur l'inflation ; demi-part fiscale des veuves rétablie ; cumul emploi-retraite entre 62 et 67 ans","v","Protège le niveau des pensions");
P("impots","Plus de droits de succession sur la résidence principale ni sur les 100 premiers hectares agricoles ; donations exonérées doublées ; résidence principale hors de l'impôt sur la fortune immobilière ; impôt sur les très grandes fortunes rétabli ; impôt des multinationales calculé sur leur chiffre d'affaires en France","o","Des baisses pour les patrimoines, et un impôt sur les très grandes fortunes");
P("sante","50 % de médecins formés en plus ; fin des fermetures « injustifiées » de lits et de maternités, un hôpital à moins de 45 minutes ; médecine scolaire reconstruite ; mais AME supprimée, carte Vitale activée seulement pour qui vote, fin de l'obligation vaccinale des enfants","o","Plus de soignants, mais une partie de la population perd sa couverture santé");
P("climat","Nucléaire maintenu à 70 % de l'électricité, 3 Md€ par an pour isoler les logements ; mais plus de subventions au solaire et à l'éolien, fin du Pacte vert européen pour l'agriculture, retour sur la fin des voitures thermiques neuves en 2035, ZFE supprimées, retour aux 90 km/h","r","Recule sur les renouvelables et les transports");
P("immigration","Droit du sol supprimé ; regroupement familial suspendu ; délit de séjour irrégulier puni de prison ferme ; asile demandé seulement à la frontière, demandeurs assignés à résidence ; migrants secourus en mer ramenés à leur point de départ ; sortie de Schengen","r","Restreint des droits");
P("discrim","Aides sociales non contributives supprimées pour les étrangers (RSA, allocations familiales, aides au logement) ; AME supprimée ; double peine automatique ; mariages avec des sans-papiers interdits","r","Réserve des droits selon la nationalité");
P("laicite","Signes religieux interdits dans les universités, les hôpitaux et les entreprises ; fermeture immédiate des mosquées « fondamentalistes »","r","Restreint la liberté de religion");
P("egalite","Tribunaux dédiés aux violences conjugales (instruction en 72 heures) ; bracelet anti-rapprochement généralisé ; un centre d'hébergement d'urgence par intercommunalité ; label « F-H » pour l'égalité salariale ; congé parental partagé payé 75 % du Smic","v","Protège les femmes");
P("securite","10 000 policiers et gendarmes et 10 000 agents aux frontières en plus en cinq ans ; présomption de légitime défense pour les policiers ; Renseignements généraux recréés ; 40 000 places de prison","r","Plus de moyens, mais moins de contrôle sur la police");
P("institutions","Référendum d'initiative citoyenne, y compris pour changer la Constitution ; septennat avec un référendum révocatoire à mi-mandat ; vote blanc compté ; carte Vitale activée seulement pour qui vote ; 500 député·es et 300 sénateur·ices ; régions et CESE supprimés ; sortie de l'Union européenne","o","Plus de démocratie directe, mais une sanction pour qui ne vote pas");
P("europe","Sortir de l'Union européenne ; sortir de Schengen et de la PAC ; lois nationales au-dessus du droit européen sur l'immigration","r","");
P("services","Fin des fermetures de lits, de maternités et de classes dans les petites communes ; 30 000 aides-soignant·es ; EDF redevenue monopole public, barrages gardés par EDF, autoroutes renationalisées ; point d'indice indexé sur l'inflation","v","Plus de services publics");
P("logement","DPE sans interdiction de louer ; ZAN abandonné ; garantie universelle des loyers payée 1 % du loyer par le locataire ; APL indexées sur l'inflation ; prêt à taux zéro élargi","o","Plus de logements, moins de rénovation imposée");
P("transports","Autoroutes renationalisées, péages en baisse ; ferroutage développé ; retour aux 90 km/h, ZFE supprimées, permis à points supprimé ; fin de la sortie des voitures thermiques en 2035","o","Moins cher pour les automobilistes, mais plus d'émissions");
P("agri","Sortie de la PAC et fin du Pacte vert européen pour l'agriculture ; rupture des accords de libre-échange (Mercosur, CETA…) ; aides bio revalorisées ; haies et pratiques traditionnelles rémunérées","o","Soutient les agriculteur·rices, recul sur l'environnement");
P("famille","Allocations familiales dès le premier enfant, plafond doublé (réservées aux étrangers installés depuis cinq ans) ; congé parental partagé de trois ans payé 75 % du Smic ; 250 000 places en crèche","o","Aide les familles, mais pas toutes");
SETX("dupontaignan",{docs:{d:"23 déc. 2026",t:"« Notre projet » publié en 32 thèmes sur le site de Debout la France, avec un chiffrage : 100 Md€ d'économies et 40 Md€ de recettes nouvelles par an.",u:[["Le projet (debout-la-france.fr)","https://www.debout-la-france.fr/notre-projet/"]]},prog:{s:"complet",t:"« Notre projet », 32 thèmes, debout-la-france.fr (déc. 2026)"},
 ch:["detail","100 Md€ d'économies par an d'ici 2031 (fraude sociale 20 Md€, immigration et AME, contribution à l'Union européenne, éoliennes…) et 40 Md€ de recettes nouvelles (dont 10 Md€ d'impôt sur les multinationales) : 90 Md€ pour des baisses d'impôt et des dépenses nouvelles, 50 Md€ pour le déficit.",SRC.ndEco]});
BUD.dupontaignan={r:40,rl:"Recettes nouvelles : 40 Md€ par an (impôt des multinationales sur leur chiffre d'affaires en France…)",d:-100,dl:"Économies par an d'ici 2031",n:"90 Md€ financent des baisses d'impôt et des dépenses nouvelles ; 50 Md€ réduisent le déficit. Les économies portent surtout sur la fraude sociale, l'immigration et l'AME, la contribution à l'Union européenne et les éoliennes."};
DEMO.dupontaignan={l:"r",why:"Les lois nationales primeraient sur le droit européen pour l'immigration et le traitement des étrangers, et il veut revenir sur deux décisions du Conseil constitutionnel (1993 et 2003) pour interdire les mariages avec des étrangers sans papiers : les juges ne pourraient plus protéger ces droits. La carte Vitale ne serait activée que pour les personnes qui votent. Il propose aussi le référendum d'initiative citoyenne, y compris pour changer la Constitution, le septennat avec un référendum révocatoire à mi-mandat et le vote blanc compté.",u:[["Démocratie (debout-la-france.fr)",SRC.ndDemo],["Immigration (debout-la-france.fr)",SRC.ndImm]]};
TH.sante.d.dupontaignan={d:{hop:[1,0,"fin des fermetures « injustifiées » de lits et de maternités, réouverture de lits, un hôpital à moins de 45 minutes"],prox:[1,0,"50 % de médecins formés en plus, maisons de santé et consultations de proximité, visites à domicile revalorisées"],rac:[0,-2,"AME supprimée, remplacée par un dispensaire d'urgence par département ; carte Vitale activée seulement pour les personnes qui votent"],prev:[1,-1,"médecine scolaire reconstruite, santé mentale et pédopsychiatrie prioritaires, dépistage ; mais fin de l'obligation vaccinale des enfants"]},u:[["Santé (debout-la-france.fr)",SRC.ndSante],["Territoires (debout-la-france.fr)",SRC.ndRural],["Démocratie (debout-la-france.fr)",SRC.ndDemo]]};
TH.pa.d.dupontaignan={d:{smic:[1,0,"Smic à 1 600 € net : 98 € de plus par mois ; TVA à zéro sur 50 produits de première nécessité"],med:[0.5,0,"TVA à zéro sur 50 produits, électricité à 11 centimes le kWh : gain selon la consommation, montant non publié pour ce foyer"],ret:[0.5,0,"pensions indexées au moins sur l'inflation, TVA à zéro sur 50 produits : gain sans montant publié pour ce foyer"],fam:[1,0,"Smic à 1 600 € pour les deux parents : 196 € de plus par mois"]},sec:"La hausse du Smic est payée par une baisse des cotisations salariales, qui financent la Sécurité sociale, « pour ne pas pénaliser les entreprises ». Le projet ne dit pas comment cette perte de recettes est compensée.",u:[["Économie et travail (debout-la-france.fr)",SRC.ndEco],["Retraites (debout-la-france.fr)",SRC.ndRetr]]};
TH.sp.d.dupontaignan={d:{eff:[1,0,"30 000 aides-soignant·es, 10 000 policiers et gendarmes, 10 000 agents aux frontières"],bud:[1,0,"point d'indice indexé sur l'inflation, moyens des EHPAD ; les économies portent surtout sur la fraude, l'immigration et l'Union européenne"],prox:[1,0,"fin des fermetures de maternités et de classes dans les petites communes, un hôpital à moins de 45 minutes"],priv:[1,0,"EDF redevenue monopole public, barrages gardés par EDF, autoroutes renationalisées"]},u:[["Économie et travail (debout-la-france.fr)",SRC.ndEco],["Territoires (debout-la-france.fr)",SRC.ndRural],["Énergie (debout-la-france.fr)",SRC.ndEnv]]};
TH.clim.d.dupontaignan={d:{obj:[0,0,"pas d'objectif chiffré"],tra:[1,-1,"ferroutage développé ; mais retour sur la fin des voitures thermiques neuves en 2035, ZFE supprimées, retour aux 90 km/h, péages en baisse"],agr:[1,-2,"aides bio revalorisées, haies rémunérées ; mais fin du Pacte vert européen pour l'agriculture et sortie de la PAC"],eau:[0,0,"pas de mesure"],log:[1,-1,"3 Md€ par an pour isoler les logements ; mais plus d'interdiction de louer liée au DPE et ZAN abandonné"],ele:[0,-1,"plus de subventions au solaire et à l'éolien (4 Md€ redéployés), nucléaire à 70 %"]},u:[["Énergie (debout-la-france.fr)",SRC.ndEnv],["Agriculture (debout-la-france.fr)",SRC.ndAgri],["Transports (debout-la-france.fr)",SRC.ndTransp]]};
DEV.dupontaignan={l:{pub:[-1,"présomption de légitime défense pour les policiers, Renseignements généraux recréés, carte Vitale activée seulement pour qui vote"],consc:[-1,"signes religieux interdits dans les universités, les hôpitaux et les entreprises ; mosquées « fondamentalistes » fermées"],soi:[0,"fin de l'obligation vaccinale des enfants, qui touche aussi la protection des autres : non comptée ; rien sur l'aide à mourir"]},
 e:{droits:[-1,"droit du sol supprimé, aides sociales non contributives et AME supprimées pour les étrangers, double peine automatique"],fh:[1,"tribunaux dédiés aux violences conjugales, bracelet anti-rapprochement généralisé, label pour l'égalité salariale"],rev:[0,"impôt sur les très grandes fortunes rétabli et multinationales taxées ; mais successions et donations allégées"]},
 f:{prot:[1,"pensions et APL indexées sur l'inflation, 30 000 aides-soignant·es, allocations familiales dès le premier enfant (pour les Français et les étrangers installés depuis cinq ans)"],accueil:[-1,"asile seulement à la frontière, demandeurs assignés à résidence, migrants secourus en mer ramenés à leur point de départ, mineurs isolés renvoyés"],asso:[1,"guichet unique et marchés publics ouverts à l'économie sociale et solidaire, Pass'Sport pour tous les 6-18 ans"]},
 u:[["Immigration (debout-la-france.fr)",SRC.ndImm],["Femmes (debout-la-france.fr)",SRC.ndFem],["Sécurité (debout-la-france.fr)",SRC.ndSecu],["Sport et associations (debout-la-france.fr)",SRC.ndAsso]]};
})();
/* ===== Précisions (23 déc. 2026, soir) ===== */
(()=>{const i=TH.pa.meth.findIndex(m=>m.startsWith("Un gain qui vient d'une baisse des cotisations"));if(i>=0)TH.pa.meth[i]=TH.pa.meth[i].replace("Ses défenseurs répondent qu'un travail moins taxé crée des emplois, donc des cotisations.","Ses défenseurs répondent qu'un travail moins taxé crée des emplois, donc des cotisations. Les évaluations publiques trouvent un effet sur l'emploi, mais limité au regard du coût : environ 100 000 emplois pour 18 Md€ en 2016 pour le CICE selon France Stratégie (près de 240 000 pour le CICE et le pacte de responsabilité selon la Banque de France), et pas d'effet repéré sur l'investissement.");
const CV=" Le projet ne dit pas ce qui arriverait aux mineur·es, aux étrangers ni aux personnes privées du droit de vote.";
TH.sante.d.dupontaignan.d.rac[2]+=" ; le projet ne dit pas ce qui arriverait aux mineur·es, aux étrangers ni aux personnes privées du droit de vote";
DEMO.dupontaignan.why+=CV;
DEV.dupontaignan.l.pub[1]+=" (sans préciser le cas des mineur·es ni des étrangers)";
POS.institutions.dupontaignan[0]=POS.institutions.dupontaignan[0].replace("carte Vitale activée seulement pour qui vote","carte Vitale activée seulement pour qui vote (sans préciser le cas des mineur·es, des étrangers ni des personnes privées du droit de vote)");
POS.travail.zemmour[0]="« Fin de l'assistanat » (37 Md€, sans dire quelles aides sont visées) ; RSA limité à trois ans ; aides sociales retirées aux délinquants";
})();
/* ===== Fabien Roussel : vérifié sur fabienroussel2027.fr, « Ce que nous ferons », 20 mesures (lu le 23 déc. 2026) ===== */
(()=>{const B="https://www.fabienroussel2027.fr/",G=s=>B+"pages/"+s;
Object.assign(SRC,{rsPrg:B,rsSmic:G("7HZjytpL7f7QxpXnHWl7xL/smic-a-2-200-eur-brut-par-mois"),rsIndex:G("3y5HsW7NY2yUhNpYEyb1xa/indexation-des-salaires-et-des-retraites-sur-l-inflation"),rsEnergie:G("6xDKxBBXCBTEznQxPJm2CE/diminution-de-30-des-prix-du-gaz-et-de-l-electricite"),rsElec:G("3TcFZTwh09md7Y2CNQEMj2/doublement-de-la-production-d-electricite-decarbonee-d-ici-2050"),rsCarb:G("29YrHrICZrr1AB76d5s0Bj/plafonnement-a-1-60-eur-du-litre-de-carburant"),rsRetr:G("6PvrviL8flP14wf1fPJglI/retraite-a-60-ans"),rsSoins:G("3JOQPnRQWyoq8pfnsMmX1h/remboursement-des-soins-a-100"),rsSante:G("4GXIWJ1tKQath0yOFZVBtj/recrutement-de-100-000-personnels-de-sante"),rsProf:G("1zNkJbvz1Oj3QOxqkUzTkJ/recrutement-de-90-000-enseignantes-et-enseignants"),rsVE:G("5QZdgWF4QsPVbUoUlYAAls/production-d-un-million-de-vehicules-electriques-en-france-accessibles-a-100-euros-par-mois"),rsLog:G("3p7Axd7jSoaeJVDVY72OdW/remettre-1-million-de-logements-inoccupes-sur-le-marche-des-residences-principales-et-produire-2-millions-de-logements-en-5-ans"),rsPolice:G("3mvfujJBE0kBlgBlzjyTQ8/retablissement-de-la-police-de-proximite"),rsTotal:G("JgoLaLrCL6n086RbfUetD/nationalisation-de-totalenergies"),rsFH:G("4fJ0O6i62ca35JNkayAoXD/egalite-professionnelle-femmes-hommes"),rsAV:G("XRvM6DhVKLRek6jmxHS0n/defendre-l-audiovisuel-public-sanctuariser-les-budgets-et-l-independance-des-medias-publics"),rsOtan:G("2nTpOs6CpWv9pXJo8U5Wg4/sortie-de-l-otan-et-arret-de-l-alignement-sur-les-etats-unis"),rsArmee:G("1Ni5oujyvBwkMrkTRjSRVv/gel-des-budgets-militaires"),rsSup:G("5IjXcQscIoaGp08b3hJgRF/creation-de-300-000-places-dans-l-enseignement-superieur"),rsPsup:G("2pJe9u20jEyCrikWgeCwF9/abrogation-de-parcoursup-et-monmaster"),rsIndus:G("4d34JHC5hVtVk7qm5rShwk/doublement-de-la-production-industrielle")});
const RS="« Ce que nous ferons », fabienroussel2027.fr, déc. 2026";const P=(t,x,c,w,s)=>{POS[t]=POS[t]||{};POS[t].roussel=NBW([x,s||RS,c,w||""])};
P("salaires","Smic à 2 200 € brut par mois, contre 1 867 € : environ 333 € brut de plus ; échelle mobile des salaires, qui suivraient automatiquement les prix ; carburant plafonné à 1,60 € le litre ; gaz et électricité 30 % moins chers","v","Hausse directe des bas salaires, payée par les employeurs");
P("retraites","Retraite à 60 ans ; pensions indexées sur l'inflation, refus de tout gel","v","Partir plus tôt, pensions protégées de l'inflation");
P("sante","Soins remboursés à 100 % ; 100 000 personnels de santé recrutés","v","Fin du reste à charge, plus de soignant·es");
P("climat","Électricité décarbonée doublée d'ici 2050, autant par les renouvelables que par le nucléaire (20 EPR2 et 12 petits réacteurs) ; un million de voitures électriques fabriquées en France, à 100 € par mois","v","Baisse des émissions");
P("education","90 000 enseignant·es recruté·es ; Parcoursup et MonMaster abrogés ; 300 000 places de plus dans l'enseignement supérieur","v","Plus de moyens et d'accès aux études");
P("services","100 000 personnels de santé et 90 000 enseignant·es recruté·es ; police de proximité rétablie ; budgets de l'audiovisuel public sanctuarisés ; TotalEnergies nationalisée, pôle public de l'énergie","v","Plus de services publics");
P("securite","Police de proximité rétablie ; plus d'enquêteurs, de magistrats et de douaniers contre le narcotrafic","v","Plus de moyens de proximité");
P("logement","Un million de logements vides remis sur le marché (réquisition, locations touristiques encadrées) ; deux millions de logements en cinq ans, dont 200 000 logements sociaux par an, avec 15 Md€ par an d'aides de l'État à la construction et une « loi SRU 2 »","v","Plus de logements");
P("transports","Un million de voitures électriques fabriquées en France, à 100 € par mois ; carburant plafonné à 1,60 € le litre","v","Mobilité moins chère");
P("groupes","TotalEnergies nationalisée ; production industrielle doublée ; pôle public de l'énergie hors des règles du marché","n","");
P("egalite","Égalité professionnelle entre les femmes et les hommes","v","Réduit les écarts de salaire");
P("culture","Budgets et indépendance de l'audiovisuel public sanctuarisés","v","Protège l'information publique");
P("monde","Sortie de l'OTAN et fin de « l'alignement sur les États-Unis » ; budgets militaires gelés","n","");
P("jeunesse","Parcoursup et MonMaster abrogés ; 300 000 places de plus dans l'enseignement supérieur ; allocation d'autonomie pour les étudiant·es et amnistie pour les jeunes poursuivis pour avoir manifesté (réunion publique, 15 déc. 2026)","v","Plus d'accès aux études",RS+" ; actualités du site, 15 déc. 2026");
SETX("roussel",{docs:{d:"23 déc. 2026",t:"20 mesures publiées sur son site de campagne, chacune avec une courte présentation ; le PCF publie aussi des « cahiers thématiques des jours heureux ». Pas de chiffrage d'ensemble.",u:[["Les 20 mesures (fabienroussel2027.fr)",B]]},prog:{s:"partiel",t:"20 mesures, fabienroussel2027.fr (déc. 2026)"},ch:["non","Pas de chiffrage publié pour les 20 mesures.",B],
 old:{y:"2022",t:"Fabien Roussel a publié 20 mesures pour 2027 sur son site de campagne. Les thèmes qui n'y figurent pas reprennent son programme de 2022 (« La France des jours heureux ») et des textes du PCF de 2026, signalés comme tels."}});
if(DEMO.roussel){DEMO.roussel.why="Ses 20 mesures de 2027 ne contiennent aucune mesure qui affaiblit la démocratie. Il défend l'indépendance de l'audiovisuel public et a promis une amnistie pour les jeunes poursuivis pour avoir manifesté.";DEMO.roussel.u=[["L'audiovisuel public (fabienroussel2027.fr)",SRC.rsAV]]}
TH.sante.d.roussel={d:{hop:[1,0,"plan de développement de l'hôpital public, avec 100 000 emplois"],prox:[0,0,"pas de mesure précise sur les déserts médicaux dans les 20 mesures"],rac:[1,0,"Sécurité sociale qui rembourse 100 % des soins prescrits, financée par les cotisations"],prev:[0,0,"pas de mesure relevée dans les 20 mesures"]},why:"Programme encore court (20 mesures) : la note pourra changer.",u:[["Remboursement à 100 % (fabienroussel2027.fr)",SRC.rsSoins],["100 000 soignant·es (fabienroussel2027.fr)",SRC.rsSante]]};
TH.pa.d.roussel={d:{smic:[1,0,"Smic à 2 200 € brut : environ 333 € brut de plus par mois, soit environ 260 € net selon notre calcul"],med:[0.5,0,"carburant plafonné à 1,60 € le litre, gaz et électricité 30 % moins chers, salaires indexés sur les prix : gain selon la consommation et l'inflation, sans montant pour ce foyer"],ret:[0.5,0,"pensions indexées sur l'inflation, énergie 30 % moins chère : gain sans montant publié pour ce foyer"],fam:[1,0,"Smic à 2 200 € brut pour les deux parents : environ 520 € net de plus par mois"]},why:"La hausse du Smic est payée par les employeurs, pas par une baisse de cotisations.",u:[["Smic à 2 200 € (fabienroussel2027.fr)",SRC.rsSmic],["Indexation (fabienroussel2027.fr)",SRC.rsIndex],["Gaz et électricité (fabienroussel2027.fr)",SRC.rsEnergie]]};
TH.sp.d.roussel={d:{eff:[1,0,"100 000 personnels de santé et 90 000 enseignant·es recruté·es"],bud:[1,0,"budgets de l'audiovisuel public sanctuarisés, 300 000 places de plus dans l'enseignement supérieur"],prox:[1,0,"police de proximité rétablie"],priv:[1,0,"TotalEnergies nationalisée, pôle public de l'énergie hors des règles du marché"]},u:[["Les 20 mesures (fabienroussel2027.fr)",B]]};
TH.clim.d.roussel={d:{obj:[0,0,"pas d'objectif chiffré de baisse des émissions"],tra:[0.5,0,"un million de voitures électriques fabriquées en France, à 100 € par mois ; pas de mesure sur les transports en commun dans les 20 mesures"],agr:[0,0,"pas de mesure dans les 20 mesures"],eau:[0,0,"pas de mesure"],log:[0,0,"pas de mesure de rénovation énergétique relevée"],ele:[1,0,"électricité décarbonée doublée d'ici 2050, autant par les renouvelables que par le nucléaire"]},why:"Programme encore court (20 mesures) : la note pourra changer. Le carburant plafonné et l'énergie moins chère ne comptent pas ici (baisses de prix de l'énergie).",u:[["Électricité (fabienroussel2027.fr)",SRC.rsElec],["Voitures électriques (fabienroussel2027.fr)",SRC.rsVE]]};
DEV.roussel={l:{pub:[1,"indépendance de l'audiovisuel public sanctuarisée ; amnistie promise aux jeunes poursuivis pour avoir manifesté"],consc:[0,"pas de mesure relevée"],soi:[0,"pas de mesure relevée en 2026"]},
 e:{droits:[0,"pas de mesure relevée dans les 20 mesures"],fh:[1,"égalité professionnelle entre les femmes et les hommes"],rev:[1,"Smic à 2 200 € brut, salaires indexés sur les prix"]},
 f:{prot:[1,"soins remboursés à 100 %, retraite à 60 ans, pensions indexées sur l'inflation"],accueil:[0,"pas de mesure relevée dans les 20 mesures"],asso:[0,"pas de mesure relevée"]},
 why:"Programme encore court (20 mesures) : la note pourra changer.",
 u:[["Les 20 mesures (fabienroussel2027.fr)",B]]};
})();
/* ===== Règle « Qui paie ? » : un gain payé par une baisse de cotisations ou de CSG non remplacée compte moitié (décision de la rédaction, 23 déc. 2026) ===== */
(()=>{const H={attal:["smic","med","fam"],zemmour:["smic","med","fam"],dupontaignan:["smic","fam"],lisnard:["smic","med","fam"],retailleau:["smic","med"]};
const N=" — compte moitié : gain payé par une baisse de cotisations ou de CSG qui n'est pas remplacée par une autre recette";
for(const [id,ks] of Object.entries(H)){const z=TH.pa.d[id];if(!z)continue;for(const k of ks){const v=z.d[k];if(v&&v[0]>0){v[0]=v[0]/2;v[2]+=N}}}
const i=TH.pa.meth.findIndex(m=>m.startsWith("Un gain qui vient d'une baisse des cotisations"));
if(i>=0)TH.pa.meth[i]=TH.pa.meth[i].replace("est compté, mais signalé (« Qui paie ? ») :","compte moitié s'il n'est pas remplacé par une autre recette, et il est signalé (« Qui paie ? ») :").replace("Le financement est regardé dans le budget","Il compte en entier quand la baisse est remplacée par une autre recette (une autre cotisation, la CSG, un impôt), comme chez Dominique de Villepin ou Raphaël Glucksmann. Le financement est aussi regardé dans le budget");
TH.pa.d.retailleau.sec+=" Seule la partie qui vient de la baisse des cotisations compte moitié : le Revenu familial, payé par le budget de l'État, compte en entier.";
})();
/* ===== Natacha Polony : vérifié sur npolony.fr, « 15 mesures pour changer la France » (version 1.0, déc. 2026) et « Les autres propositions » (lu le 23 déc. 2026) ===== */
(()=>{const B="https://www.npolony.fr/",M=B+"projet/mesures/liseuse",PJ=B+"projet";
Object.assign(SRC,{npMes:M,npProj:PJ,npTrain:B+"projet/train",npPaysans:B+"projet/paysans",npCanic:B+"projet/canicules",npCarb:B+"projet/carburants"});
const S="« 15 mesures pour changer la France », npolony.fr, déc. 2026",SP="« Les autres propositions », npolony.fr";
const P=(t,x,c,w,s)=>{POS[t]=POS[t]||{};POS[t].polony=NBW([x,s||S,c,w||""])};
P("salaires","+250 € net par mois pour les salaires jusqu'à 4 500 € brut, payés en basculant une partie des cotisations vers une CSG élargie aux revenus du capital ; « taxe flottante » sur les carburants, qui baisse quand les prix montent","v","Plus de net, sans baisse annoncée des recettes de la Sécurité sociale",S+" ; "+SP);
P("retraites","Pensions de plus de 2 500 € par mois désindexées ; une contribution sur les gains de l'intelligence artificielle et des robots versés en dividendes financerait en partie les retraites","o","Les pensions modestes restent indexées, les plus hautes perdent du pouvoir d'achat");
P("impots","30 Md€ de niches fiscales en moins ; 5 Md€ de plus sur les très hauts patrimoines et les héritages de plusieurs millions d'euros ; contribution sur les gains de l'IA versés en dividendes ; CSG élargie aux revenus du capital","v","Plus progressif : les plus riches paient plus");
P("sante","20 000 médecins (10 000 généralistes, 10 000 spécialistes) dans les déserts médicaux, par un service territorial obligatoire de trois ans pour les nouveaux médecins des spécialités en tension ; 4 000 places de plus par an en médecine ; internes payés 3 000 € net au lieu de 2 500 €","v","Plus de médecins là où il en manque ; une obligation de trois ans pour les jeunes médecins");
P("climat","Fret ferroviaire porté de 9 % à 25 % ; un niveau minimal de transports publics dans chaque bassin de vie ; plan d'adaptation aux canicules ; Grand Plan Eau ; pas d'objectif chiffré de baisse des émissions","v","Moins d'émissions dans les transports",S+" ; "+SP);
P("immigration","Regroupement familial après cinq ans de résidence et avec des revenus d'au moins 2 Smic bruts ; demandes d'asile traitées hors de France ; délit de séjour irrégulier rétabli ; visas et aide au développement conditionnés au retour des personnes expulsées ; accords de Schengen renégociés","r","Restreint des droits");
P("justice","Prison ferme, courte, immédiate et incompressible dès la première condamnation pour violence physique volontaire, infraction avec une arme ou narcotrafic ; viols et agressions sexuelles sur mineurs imprescriptibles","r","Le juge ne pourrait plus adapter la peine à la personne");
P("securite","Prison dès la première condamnation pour violence ou narcotrafic (voir Justice) ; ordonnance de sûreté pour protéger un enfant en danger sous 24 heures ; antécédents judiciaires contrôlés pour tous les professionnels et bénévoles au contact d'enfants","o","Sanction plus certaine ; le juge perd la main sur la peine");
P("education","Écoles normales recréées, 100 heures de formation par an pour les professeur·es et au moins 20 % de salaire en plus ; certifications nationales anonymes de la 6e à la terminale ; voies technologiques du bac supprimées ; places du supérieur ouvertes selon les besoins du pays","o","Plus de moyens pour les enseignant·es ; une orientation plus pilotée par l'État");
P("logement","Loyer maximal fixé par un barème de points (modèle néerlandais), puis gelé cinq ans ; locations type Airbnb très contrôlées, bureaux vides mobilisés, multipropriétaires fortement taxés en zone tendue","v","Loyers plus bas pour les locataires");
P("institutions","Référendum d'initiative citoyenne : réviser la Constitution avec un million de signatures en dix-huit mois, proposer une loi ou abroger une loi récente avec 500 000 signatures ; lois de budget exclues","v","Plus de pouvoir aux citoyen·nes");
P("famille","Droit opposable à une solution de garde dès 6 mois ; 200 000 places d'accueil de plus d'ici 2032, en priorité pour les familles monoparentales ; protection de l'enfance « grande cause du quinquennat » : unités pédiatriques doublées, soins et avocat gratuits pour chaque enfant victime","v","Aide les familles et protège les enfants");
P("groupes","Fonds souverain d'au moins 400 Md€, alimenté par l'épargne des Français, pour un million d'emplois industriels d'ici 2040 ; contribution sur les gains de l'IA versés en dividendes","n","");
P("commerce","Priorité aux produits français, puis européens, dans les achats publics ; balance commerciale à l'équilibre d'ici 2035","n","");
P("agri","Revenu agricole minimum garanti ; « choc de simplification agricole », sans détail ; produits français dans les cantines publiques","o","Soutient le revenu paysan ; rien sur les pesticides",SP);
P("transports","Fret ferroviaire de 9 % à 25 % ; un niveau minimal de transports publics dans chaque bassin de vie ; grand plan d'infrastructures ; taxe sur les carburants qui baisse quand les prix montent","v","Plus de train et de transports publics",SP);
P("santenv","Grand Plan Eau : canalisations rénovées, eaux usées traitées dix fois plus réutilisées d'ici 2030, nappes phréatiques protégées","v","Moins de gaspillage d'eau");
P("outremer","Eau potable 24 heures sur 24 pour tous les Français d'outre-mer d'ici 2032, par un plan d'urgence financé par l'État ; produits agricoles transformés sur place","v","Accès à l'eau potable",S+" ; "+SP);
P("jeunesse","Priorité au logement étudiant et bourses renforcées pour les jeunes qui vont dans les formations dont le pays a besoin","v","Aide une partie des étudiant·es");
SETX("polony",{docs:{d:"23 déc. 2026",t:"15 mesures détaillées (document de 20 pages) et une quinzaine d'autres propositions présentées en vidéo ; trois livres thématiques sur quatorze (outre-mer, handicap, école). Programme complet et chiffré promis pour janvier 2027.",u:[["Les 15 mesures (npolony.fr)",M],["Le projet (npolony.fr)",PJ]]},prog:{s:"partiel",t:"15 mesures et propositions, npolony.fr (déc. 2026) ; programme chiffré promis pour janvier 2027"},ch:["detail","Quelques recettes chiffrées (30 Md€ de niches fiscales, 5 Md€ sur les très hauts patrimoines), pas de chiffrage d'ensemble : promis pour janvier 2027.",M]});
BUD.polony={none:"Déficit public sous 3 % du PIB d'ici 2032, balance commerciale à l'équilibre d'ici 2035. Financements annoncés : 30 Md€ d'économies sur les niches fiscales, 5 Md€ sur les très hauts patrimoines et les gros héritages, pensions de plus de 2 500 € désindexées, « réforme en profondeur de l'État », CSG élargie, contribution sur les gains de l'IA. Pas de montant d'ensemble : promis pour janvier 2027."};
DEMO.polony={l:"o",why:"Prison ferme, courte et incompressible dès la première condamnation pour violence ou narcotrafic : le juge ne pourrait plus adapter la peine à la personne. Les demandes d'asile seraient traitées hors de France, le délit de séjour irrégulier rétabli, et le regroupement familial réservé aux étranger·es qui gagnent au moins 2 Smic bruts : des droits restreints pour une partie de la population. Elle propose aussi le référendum d'initiative citoyenne, inspiré du modèle suisse, lois de budget exclues.",u:[["Mesures 9, 10 et 11 (npolony.fr)",M]]};
TH.sante.d.polony={d:{hop:[0,0,"pas de mesure sur l'hôpital, hors salaire des internes"],prox:[1,0,"20 000 médecins dans les déserts médicaux par un service obligatoire de trois ans, 4 000 places de plus par an en médecine, généralistes mieux payés"],rac:[0,0,"pas de mesure"],prev:[0.5,0,"soins psychotraumatiques gratuits pour les enfants victimes de violences sexuelles, prévention dès la maternelle : mesure ciblée (compte moitié)"]},why:"Le livre « Santé » de son projet est en rédaction : la note pourra changer.",u:[["Mesures 12 et 15 (npolony.fr)",M]]};
TH.pa.d.polony={d:{smic:[1,0,"+250 € net par mois pour les salaires jusqu'à 4 500 € brut"],med:[1,0,"même mesure : +250 € net par mois"],ret:[0,0,"pensions jusqu'à 2 500 € toujours indexées, plus de 2 500 € désindexées : rien ne change pour une pension modeste ; la CSG élargie pourrait toucher les pensions, sans détail"],fam:[1,0,"+250 € net pour chacun des deux parents, soit 500 € par mois ; droit à une solution de garde dès 6 mois"]},why:"Loyers plafonnés puis gelés cinq ans, taxe flottante sur les carburants : des gains possibles, non comptés ici faute de montant pour nos foyers types.",sec:"Le gain vient d'une bascule d'une partie des cotisations salariales et patronales vers une CSG élargie, payée aussi sur les revenus du capital : les recettes de la Sécurité sociale sont remplacées, pas supprimées, donc le gain compte en entier. Le montant de cette CSG n'est pas encore publié (promis pour janvier 2027).",u:[["Mesure 1 et financement (npolony.fr)",M]]};
TH.sp.d.polony={d:{eff:[1,0,"20 000 médecins dans les territoires sous-dotés, 200 000 places d'accueil pour les tout-petits d'ici 2032"],bud:[1,-0.5,"enseignant·es payés au moins 20 % de plus, plan Eau financé par l'État, unités pédiatriques doublées ; mais une « réforme en profondeur de l'État » pour réduire les dépenses de fonctionnement, sans chiffre"],prox:[1,0,"médecins dans les déserts médicaux, droit opposable à la garde d'enfant, transports publics dans chaque bassin de vie"],priv:[0,0,"ni privatisation ni nationalisation ; un fonds souverain pour l'industrie"]},u:[["Les 15 mesures (npolony.fr)",M]]};
TH.clim.d.polony={d:{obj:[0,0,"pas d'objectif chiffré de baisse des émissions"],tra:[1,0,"fret ferroviaire de 9 % à 25 %, transports publics dans chaque bassin de vie, grand plan d'infrastructures"],agr:[0,0,"revenu agricole garanti et produits français dans les cantines, rien sur les pratiques agricoles ; « choc de simplification » sans détail"],eau:[1,0,"Grand Plan Eau : canalisations rénovées, réutilisation des eaux usées multipliée par dix d'ici 2030, nappes protégées"],log:[0.5,0,"plan d'adaptation aux canicules (protéger les bâtiments de la chaleur, sortie du fioul, pompes à chaleur), présenté en vidéo, sans chiffre (compte moitié)"],ele:[0,0,"livre « Énergie » en rédaction"]},why:"La taxe flottante sur les carburants (moins de taxe quand les prix montent) n'est pas comptée ici, comme les autres baisses de prix de l'énergie. Livres « Énergie » et « Agriculture » en rédaction : la note pourra changer.",u:[["Train (npolony.fr)",SRC.npTrain],["Canicules (npolony.fr)",SRC.npCanic],["Mesure 14 (npolony.fr)",M]]};
DEV.polony={l:{pub:[0,"référendum d'initiative citoyenne ; mais prison incompressible dès la première condamnation, sans que le juge puisse adapter la peine"],consc:[0,"pas de mesure relevée"],soi:[0,"pas de mesure relevée"]},
 e:{droits:[-1,"regroupement familial réservé aux étranger·es qui gagnent au moins 2 Smic bruts, délit de séjour irrégulier rétabli"],fh:[0,"pas de mesure d'égalité femmes-hommes ; la garde d'enfant garantie aide surtout les mères seules"],rev:[1,"+250 € net jusqu'à 4 500 € brut, CSG élargie au capital, très hauts patrimoines et gros héritages plus taxés"]},
 f:{prot:[1,"droit à une solution de garde, médecins dans les déserts médicaux, soins gratuits pour les enfants victimes ; pensions de plus de 2 500 € désindexées"],accueil:[-1,"demandes d'asile traitées hors de France, visas et aide au développement conditionnés aux expulsions"],asso:[0,"pas de mesure relevée"]},
 why:"Programme partiel (15 mesures) : la note pourra changer avec le programme complet promis pour janvier 2027.",u:[["Les 15 mesures (npolony.fr)",M]]};
})();
/* ===== Teddy Riner : vérifié sur riner2027.fr (« La France qu'on veut »), lu le 23 déc. 2026 : dix engagements prioritaires, sans mesure précise ===== */
const DEV_VAGUE={};
(()=>{const B="https://www.riner2027.fr/";SRC.rnSite=B;SRC.rnLettre=B;
const S="Engagements prioritaires, riner2027.fr, déc. 2026",V="Objectif sans mesure précise";
const P=(t,x)=>{POS[t]=POS[t]||{};POS[t].riner=NBW([x,S,"g","Trop vague pour être évalué"])};
P("sante","« En finir avec les déserts médicaux, simplifier l'accès aux soins, réinvestir dans les hôpitaux » : sans mesure ni montant");
P("handicap","« Reconnaître, respecter et accompagner tous les citoyens avec leurs différences » : sans mesure");
P("education","« Réinvestir dans l'enseignement », « valoriser les professeurs » : sans mesure ni montant");
P("securite","« Garantir la sécurité de tous », « affirmer l'autorité » : sans mesure");
P("justice","« Donner à la justice les moyens de son efficacité » : sans mesure ni montant");
P("services","« Stabiliser puis réduire la dette en dépensant moins et en investissant mieux », simplifier l'administration : sans chiffre");
P("climat","« Faire de la transition écologique une opportunité pour nos industries » : sans mesure");
P("europe","« Renforcer la voix de la France » dans l'Union, « réduire les normes » : sans mesure");
P("monde","Une France « qui s'endette principalement auprès des Français » pour investir dans la défense, l'industrie et l'agriculture : sans mesure");
P("sport","Accès au sport et à la culture pour tous, « grâce aux associations » : sans mesure");
P("culture","Accès à la culture pour tous, « grâce aux associations » : sans mesure");
SETX("riner",{docs:{d:"23 déc. 2026",t:"Dix « engagements prioritaires » de deux lignes chacun et une lettre ouverte ; aucune mesure précise. La campagne dit « écouter » les Français et promet des mesures « au fil de la campagne ».",u:[["Le site de campagne (riner2027.fr)",B]]},prog:{s:"aucun",t:"Pas de programme : dix engagements sans mesure précise sur riner2027.fr (déc. 2026), et deux intentions en interview (Le Parisien, 9 nov. 2026)"},ch:["non","Pas de chiffrage : aucune mesure précise publiée.",B]});
BUD.riner={none:"Pas de chiffrage. Objectif affiché : « stabiliser puis réduire la dette en dépensant moins et en investissant mieux »."};
if(DEMO.riner){DEMO.riner.why="Pas de programme : dix engagements de deux lignes, sans mesure, sur son site. Rien à évaluer pour l'instant.";DEMO.riner.u=[["Le site de campagne (riner2027.fr)",B]]}
const Z=(k,o,why)=>{TH[k].d.riner={d:o,why:why||"Dix engagements sans mesure précise : rien à compter pour l'instant.",u:[["Engagements prioritaires (riner2027.fr)",B]]}};
Z("sante",{hop:[0,0,"« réinvestir dans les hôpitaux », sans montant"],prox:[0,0,"« en finir avec les déserts médicaux », sans mesure"],rac:[0,0,"« simplifier l'accès aux soins », sans mesure"],prev:[0,0,"pas de mesure"]});
Z("pa",{smic:[0,0,"« baisser les charges sur les salaires », sans montant ni barème"],med:[0,0,"même intention, sans montant"],ret:[0,0,"réformer les retraites, « une part de capitalisation » possible (interview), sans détail"],fam:[0,0,"pas de mesure"]});
Z("sp",{eff:[0,0,"« donner aux soignants les moyens suffisants », sans chiffre"],bud:[0,0,"« dépenser moins et investir mieux », sans chiffre"],prox:[0,0,"pas de mesure"],priv:[0,0,"pas de mesure"]});
Z("clim",{obj:[0,0,"pas d'objectif chiffré"],tra:[0,0,"pas de mesure"],agr:[0,0,"pas de mesure"],eau:[0,0,"pas de mesure"],log:[0,0,"pas de mesure"],ele:[0,0,"pas de mesure"]});
DEV_VAGUE.riner="Dix engagements sans mesure précise sur son site : rien à placer sur la devise pour l'instant.";
})();
/* ===== Nathalie Arthaud : vérifié sur nathalie-arthaud.info, dépliant du 3 nov. 2026 et brochure de juin 2026 (lus le 23 déc. 2026). Corrige des mesures attribuées à tort au dépliant (transports gratuits, maternités rouvertes, brevets) : absentes des documents de 2026. ===== */
(()=>{const SITE="https://www.nathalie-arthaud.info/",DP=SITE+"medias/document/fichiers/2026/11/Depliant-NA-3nov.pdf",BRU=SRC.loBrochure;
Object.assign(SRC,{loSite:SITE,loDepl:DP});
const D="Dépliant de campagne, 3 nov. 2026",BR="Brochure de campagne, juin 2026",DB=D+" ; "+BR;
const P=(t,x,c,w,s)=>{POS[t]=POS[t]||{};POS[t].arthaud=NBW([x,s,c,w||""])};
P("salaires","Smic à 2 200 € et « au moins 2 200 € net » pour tout salaire ; salaires, retraites et pensions augmentés et indexés sur l'inflation, et même sur la hausse réelle des prix","v","Hausse directe des revenus, payée par les profits",DB);
P("retraites","Retraites et pensions augmentées et indexées sur la hausse des prix","v","Pensions protégées de l'inflation",DB);
P("impots","Confisquer les bénéfices des « profiteurs de guerre » ; elle dénonce 211 Md€ de subventions de l'État aux entreprises et 73,9 Md€ de dividendes versés par le CAC 40 en 2025","v","Fait payer les grandes entreprises",DB);
P("sante","« Des centaines de milliers d'emplois » à créer tout de suite dans les hôpitaux et les Ehpad, selon les besoins listés par les personnels","v","Plus de soignant·es",BR);
P("climat","Pas de mesure : pour elle, seule une société débarrassée du capitalisme pourra lutter contre le réchauffement climatique ; « adapter les écoles au réchauffement climatique »","g","Trop vague pour être évalué",BR);
P("transports","« Des centaines de milliers d'emplois » à créer dans les transports publics","v","Plus de personnel",BR);
P("santenv","Aucune mesure relevée dans ses documents de campagne de 2026","g","",DB);
P("immigration","Régulariser toutes les personnes sans papiers ; liberté de circulation et d'installation ; contre les expulsions et l'« Europe-forteresse »","v","Étend des droits",BR);
P("groupes","Exproprier « sans indemnité ni rachat » les actionnaires, à commencer par le pétrole et l'armement ; rendre publics les comptes des entreprises et des grandes fortunes, supprimer le secret des affaires","v","Transfère le pouvoir des actionnaires vers les salarié·es",DB);
P("services","Les bénéfices confisqués iraient « aux hôpitaux, aux écoles, pas pour la guerre »","v","Plus de moyens pour les services publics",BR);
P("travail","Répartir le travail entre tous, sans perte de salaire ; baisser le temps et la charge de travail","v","Moins de chômage et moins d'usure au travail",DB);
P("education","« Des centaines de milliers d'emplois » à créer dans l'éducation ; adapter les écoles au réchauffement climatique","v","Plus de personnel",BR);
P("monde","Contre la hausse des budgets militaires (36 Md€ de rallonge) et contre les guerres : « seuls les travailleurs peuvent arrêter les guerres »","n","",DB);
P("europe","Contre l'« Europe-forteresse »","n","",BR);
P("jeunesse","Soutien à la révolte des lycéen·nes contre la sélection et les conditions d'études ; contre le service national et la préparation à la guerre","n","",D);
SETX("arthaud",{docs:{d:"23 déc. 2026",t:"Pas de programme de gouvernement, par choix : un dépliant de 4 pages (3 nov. 2026), une brochure (juin 2026) et des « objectifs de lutte » sur son site. Lutte ouvrière écrit que ce programme ne peut pas se réaliser « par le biais des élections ».",u:[["Dépliant du 3 nov. 2026 (nathalie-arthaud.info)",DP],["Brochure de juin 2026 (lutte-ouvriere.org)",BRU]]},prog:{s:"partiel",t:"Pas de programme de gouvernement, par choix : « objectifs de lutte » (dépliant du 3 nov. 2026, brochure de juin 2026)"},ch:["non","Pas de chiffrage : des revendications, pas un programme de gouvernement.",DP]});
BUD.arthaud={none:"Aucun budget : Lutte ouvrière ne présente pas de programme de gouvernement. Elle propose de prendre l'argent sur les profits, les dividendes et les subventions aux entreprises."};
if(DEMO.arthaud){DEMO.arthaud.u=[["Brochure de juin 2026 (lutte-ouvriere.org)",BRU],["Dépliant du 3 nov. 2026 (nathalie-arthaud.info)",DP],["Nationalisations de 1982 (Universalis)",SRC.natUniv]]}
TH.sante.d.arthaud={d:{hop:[1,0,"« des centaines de milliers d'emplois » à créer tout de suite dans les hôpitaux et les Ehpad, selon les besoins listés par les personnels, sans chiffre par secteur"],prox:[0,0,"pas de mesure relevée dans ses documents de 2026"],rac:[0,0,"pas de mesure relevée"],prev:[0,0,"pas de mesure relevée"]},why:"Rouvrir les maternités et lever les brevets sur les vaccins, mesures parfois attribuées à Lutte ouvrière, ne figurent pas dans ses documents de campagne de 2026 : non comptées.",u:[["Brochure de juin 2026 (lutte-ouvriere.org)",BRU]]};
TH.pa.d.arthaud={d:{smic:[1,0,"Smic à 2 200 € net : environ 730 € de plus par mois, selon notre calcul"],med:[1,0,"« au moins 2 200 € net » pour tout salaire : environ 85 € de plus pour un salaire médian d'environ 2 115 € net, selon notre calcul"],ret:[0.5,0,"retraites et pensions augmentées et indexées sur les prix, sans montant"],fam:[1,0,"Smic à 2 200 € net pour les deux parents : environ 1 460 € de plus par mois"]},why:"Les hausses seraient payées par les profits des entreprises, pas par une baisse des cotisations.",u:[["Dépliant du 3 nov. 2026 (nathalie-arthaud.info)",DP],["Brochure de juin 2026 (lutte-ouvriere.org)",BRU]]};
TH.sp.d.arthaud={d:{eff:[1,0,"« des centaines de milliers d'emplois » à créer dans les hôpitaux, les Ehpad, l'éducation et les transports"],bud:[1,0,"bénéfices des « profiteurs de guerre » confisqués pour les hôpitaux et les écoles"],prox:[0,0,"pas de mesure relevée"],priv:[1,0,"expropriation sans indemnité des actionnaires, à commencer par le pétrole et l'armement"]},u:[["Brochure de juin 2026 (lutte-ouvriere.org)",BRU]]};
TH.clim.d.arthaud={d:{obj:[0,0,"pas d'objectif chiffré : pour Lutte ouvrière, seule une économie débarrassée du capitalisme pourra lutter contre le réchauffement climatique"],tra:[0,0,"des emplois à créer dans les transports publics, sans mesure pour le climat ; la gratuité des transports n'apparaît pas dans ses documents de 2026"],agr:[0,0,"pas de mesure relevée"],eau:[0,0,"pas de mesure relevée"],log:[0.5,0,"« adapter les écoles au réchauffement climatique », sans détail (compte moitié)"],ele:[0,0,"pas de mesure relevée"]},u:[["Brochure de juin 2026 (lutte-ouvriere.org)",BRU]]};
DEV.arthaud={l:{pub:[0,"pas de mesure ; elle refuse de compter sur les lois, la police et la justice contre l'extrême droite"],consc:[0,"pas de mesure relevée"],soi:[0,"pas de mesure relevée"]},
 e:{droits:[1,"régularisation de toutes les personnes sans papiers, contre le racisme et la « préférence nationale »"],fh:[0,"pas de mesure relevée"],rev:[1,"Smic à 2 200 €, profits confisqués, grands actionnaires expropriés sans indemnité"]},
 f:{prot:[1,"retraites et pensions augmentées et indexées, travail réparti entre tous sans perte de salaire, emplois dans les hôpitaux et les Ehpad"],accueil:[1,"liberté de circulation et d'installation, contre les expulsions"],asso:[0,"pas de mesure relevée"]},
 why:"Ce sont des « objectifs de lutte », pas un programme de gouvernement : Lutte ouvrière compte sur les grèves et les luttes, pas sur l'élection, pour les obtenir.",u:[["Dépliant du 3 nov. 2026 (nathalie-arthaud.info)",DP],["Brochure de juin 2026 (lutte-ouvriere.org)",BRU]]};
})();
/* ===== Anasse Kazib : vérifié sur anasse2027.fr (« Le programme », 6 axes, et dépliant de 4 pages), lu le 23 déc. 2026. Programme 2027 « en cours d'élaboration ». ===== */
(()=>{const B="https://anasse2027.fr/",PRG=B+"programme",DEP=B+"programme/depliant-anasse-2027.pdf";
Object.assign(SRC,{rpProg:PRG,rpDepl:DEP});
const S="Programme (6 axes) et dépliant, anasse2027.fr, 2026";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].kazib=NBW([x,S,c,w||""])};
P("salaires","Smic à 2 000 € net ; 500 € de plus pour tous les salaires ; toutes les allocations revalorisées ; indexation sur l'inflation ; revenu étudiant au niveau du Smic, payé par le patronat","v","Hausse directe des revenus");
P("retraites","Retraite à 60 ans, et à 55 ans pour les métiers pénibles, sans condition de durée de cotisation","v","Partir plus tôt");
P("sante","Avortement, PMA et transitions libres et gratuits ; secteur de la santé exproprié et placé sous contrôle des travailleur·ses ; « de l'argent pour la santé, pas pour l'armée »","v","Gratuité de certains soins ; l'expropriation n'est pas détaillée");
P("climat","Pas de mesure précise pour le climat : une production planifiée « dans le respect de l'environnement »","g","Trop vague pour être évalué");
P("santenv","Comités de travailleur·ses, de scientifiques et de riverain·es pour dépolluer les sols et l'eau","v","Dépollution, sans moyens précisés");
P("immigration","Régulariser toutes les personnes sans papiers ; liberté de circulation et d'installation","v","Étend des droits");
P("groupes","Aides publiques aux grandes entreprises supprimées ; secteurs stratégiques (énergie, transports, banques, santé) expropriés et placés sous contrôle des travailleur·ses ; licenciements interdits","v","Transfère le pouvoir des actionnaires vers les salarié·es");
P("travail","Semaine de 28 heures sans baisse de salaire ; licenciements interdits ; fin de la sous-traitance et CDI pour tous ; même travail, même salaire","v","Moins de précarité");
P("logement","Logements vides expropriés ; loyers plafonnés et gelés","v","Loyers plus bas pour les locataires");
P("institutions","Fin de la Ve République, du Sénat et de la fonction présidentielle ; son site ne dit pas ce qui les remplacerait","o","Changement de régime sans garanties précisées");
P("securite","Corps spéciaux de police dissous ; lois sécuritaires abrogées ; amnistie des manifestant·es, des jeunes des quartiers populaires et des syndicalistes","o","Plus de libertés publiques ; rien sur la sécurité au quotidien");
P("laicite","Abroger les lois qu'il juge « racistes et islamophobes », à commencer par la loi de 2004 sur les signes religieux à l'école","o","Plus de liberté religieuse à l'école ; d'autres défendent cette loi au nom de la laïcité");
P("egalite","Commissions de lutte contre les violences sexistes et sexuelles, indépendantes des directions, au travail et dans les études ; travail domestique entièrement pris en charge par la société","v","Contre les violences et les inégalités");
P("discrim","Abroger les lois qu'il juge racistes ; même travail, même salaire","v","Contre les discriminations");
P("monde","« Pas un euro pour la guerre » ; démanteler l'industrie d'armement ; retrait des troupes françaises à l'étranger ; non au SNU ; libération de la Palestine et de la Kanaky","n","");
P("jeunesse","Parcoursup abrogé ; fin des journées de 8 h à 18 h et des classes surchargées ; amnistie des lycéen·nes poursuivi·es ; revenu étudiant au niveau du Smic","v","Plus d'accès aux études");
P("education","Parcoursup abrogé ; fin des journées de 8 h à 18 h et des classes surchargées","v","Meilleures conditions d'études");
P("services","« Investissements massifs » dans les services publics, placés sous le contrôle des travailleur·ses","v","Plus de moyens, sans chiffre");
SETX("kazib",{docs:{d:"23 déc. 2026",t:"Premières mesures en six axes sur son site et dans un dépliant de 4 pages ; le programme 2027 est « en cours d'élaboration ». Le site renvoie aussi au programme de 2022.",u:[["Le programme (anasse2027.fr)",PRG],["Le dépliant (anasse2027.fr)",DEP]]},prog:{s:"partiel",t:"Premières mesures en six axes, anasse2027.fr (2026) ; programme 2027 « en cours d'élaboration »"},ch:["non","Pas de chiffrage publié.",PRG]});
BUD.kazib={none:"Aucun budget publié. Slogan « Cette dette n'est pas la nôtre », sans proposition précise sur la dette. Financement annoncé : expropriation des banques et des grandes entreprises, suppression des aides publiques aux grandes entreprises."};
DEMO.kazib={l:"o",why:"Révolution permanente veut une révolution et une « société dirigée par en bas », et en finir avec la Ve République, le Sénat et la fonction présidentielle, sans dire sur son site ce qui les remplacerait ni quelles garanties existeraient ensuite : élections libres, pluralisme des partis, juges indépendants. Elle veut exproprier les banques et les secteurs stratégiques, sans dire si les propriétaires seraient indemnisés. À l'inverse, elle veut abroger les lois sécuritaires, amnistier les manifestant·es et dissoudre les corps spéciaux de police.",u:[["Le programme (anasse2027.fr)",PRG]]};
TH.sante.d.kazib={d:{hop:[0,0,"« investissements massifs » dans les services publics, sans précision pour l'hôpital"],prox:[0,0,"pas de mesure"],rac:[0.5,0,"avortement, PMA et transitions libres et gratuits : mesure ciblée (compte moitié)"],prev:[0,0,"pas de mesure"]},why:"Programme 2027 en cours d'élaboration : la note pourra changer.",u:[["Le programme (anasse2027.fr)",PRG]]};
TH.pa.d.kazib={d:{smic:[1,0,"Smic à 2 000 € net : environ 530 € de plus par mois, selon notre calcul"],med:[1,0,"500 € de plus pour tous les salaires"],ret:[0.5,0,"retraite à 60 ans, allocations revalorisées : pas de montant pour les pensions"],fam:[1,0,"Smic à 2 000 € net pour les deux parents, allocations revalorisées"]},why:"Les hausses seraient payées par les entreprises, pas par une baisse des cotisations.",u:[["Le programme (anasse2027.fr)",PRG]]};
TH.sp.d.kazib={d:{eff:[0.5,0,"« investissements massifs » dans les services publics, sans chiffre (compte moitié)"],bud:[0.5,0,"aides publiques aux grandes entreprises supprimées, « pas un euro pour la guerre », sans montant (compte moitié)"],prox:[0,0,"pas de mesure"],priv:[1,0,"secteurs stratégiques (énergie, transports, banques, santé) expropriés et placés sous contrôle des travailleur·ses ; fin de la sous-traitance"]},u:[["Le programme (anasse2027.fr)",PRG]]};
TH.clim.d.kazib={d:{obj:[0,0,"pas d'objectif chiffré"],tra:[0,0,"pas de mesure"],agr:[0,0,"pas de mesure"],eau:[0.5,0,"comités de travailleur·ses, de scientifiques et de riverain·es pour dépolluer les sols et l'eau, sans moyens précisés (compte moitié)"],log:[0,0,"pas de mesure"],ele:[0,0,"énergie expropriée, sans mesure pour le climat"]},why:"Programme 2027 en cours d'élaboration : la note pourra changer.",u:[["Le programme (anasse2027.fr)",PRG]]};
DEV.kazib={l:{pub:[1,"lois sécuritaires abrogées, amnistie des manifestant·es, corps spéciaux de police dissous"],consc:[1,"lois jugées islamophobes abrogées, dont celle de 2004 sur les signes religieux à l'école"],soi:[1,"avortement, PMA et transitions libres et gratuits"]},
 e:{droits:[1,"régularisation de toutes les personnes sans papiers ; même travail, même salaire"],fh:[1,"commissions indépendantes contre les violences sexistes et sexuelles, travail domestique pris en charge par la société"],rev:[1,"Smic à 2 000 € net, 500 € de plus pour tous, banques et grandes entreprises expropriées"]},
 f:{prot:[1,"retraite à 60 ans, revenu étudiant au niveau du Smic, allocations revalorisées"],accueil:[1,"liberté de circulation et d'installation"],asso:[0,"pas de mesure relevée"]},
 why:"Programme 2027 en cours d'élaboration : la note pourra changer.",u:[["Le programme (anasse2027.fr)",PRG]]};
})();
/* ===== François Asselineau : programme 2027 « en cours d'élaboration » sur upr.fr ; notes calculées sur le programme présidentiel de 2022, toujours publié sur upr.fr (lu le 23 déc. 2026) ===== */
(()=>{const B="https://upr.fr/",P22=B+"notre-programme/programme-2022",PG=B+"notre-programme",FD=B+"nos-fondamentaux";
Object.assign(SRC,{uprP22:P22,uprProg:PG,uprFond:FD});
const S="Programme présidentiel de 2022, upr.fr (programme 2027 en cours d'élaboration)";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].asselineau=NBW([x,S,c,w||""])};
P("salaires","Smic brut augmenté de 24 % en cinq ans ; cotisations patronales des PME baissées de 50 % pour compenser ; TVA baissée sur une large gamme de produits courants","v","Hausse du Smic, en partie payée par une baisse de cotisations");
P("retraites","Retraite par répartition inscrite dans la Constitution ; pensions revalorisées chaque année au moins de l'inflation ; fin des réformes qui reculent l'âge de départ","v","Pensions protégées de l'inflation");
P("impots","Deux tranches d'impôt sur le revenu au-delà de 250 000 € et 500 000 € par an ; impôt exceptionnel sur les très grandes fortunes ; TVA baissée sur les produits courants, relevée sur le très grand luxe ; contribution de chaque ménage, même symbolique, à l'impôt sur le revenu ; successions allégées sous 300 000 € par héritier","o","Plus progressif en haut ; les ménages modestes paieraient un peu d'impôt sur le revenu");
P("sante","30 000 lits rouverts à l'hôpital public, budget de l'hôpital +15 % ; actes majorés de 20 % dans les déserts médicaux ; moratoire sur les fermetures d'hôpitaux et de maternités ; fin des déremboursements ; pôle public du médicament","v","Plus de lits et de soins de proximité");
P("climat","Fret ferroviaire porté à 70 % sur trois grands axes ; petites lignes de train maintenues ; écotaxe sur les poids lourds étrangers ; glyphosate interdit sans perte de revenu pour les agriculteurs ; relocalisation de la production","v","Baisse des émissions des transports et de l'agriculture");
P("immigration","Sortie de l'espace Schengen ; 75 % des obligations de quitter le territoire exécutées ; délit d'« obstruction » visant les associations d'aide aux étranger·es ; retrait de certains articles de la Convention européenne des droits de l'homme ; référendum sur le regroupement familial et le droit du sol","r","Restreint des droits");
P("securite","Budgets de la police et de la justice +20 % ; police de proximité ; prison même courte dès la première violence, peines planchers pour les récidivistes ; perpétuité incompressible pour le terrorisme","o","Plus de moyens, des peines plus automatiques");
P("justice","Budget de la justice +20 % ; aménagement automatique des peines de moins d'un an supprimé pour les violences ; peines planchers pour les récidivistes ; remises de peine conditionnées à un projet de réinsertion","o","Plus de moyens ; le juge perd une part de son pouvoir d'adapter la peine");
P("education","Bac national rétabli ; 80 % du temps de l'école primaire pour les savoirs fondamentaux ; notes, classements et remises de prix ; régime déclaratif rétabli pour l'instruction en famille","o","Plus d'exigence ; un tri des élèves par les notes");
P("logement","80 000 logements de plus par an, aux meilleures normes d'économie d'énergie ; achats immobiliers des étrangers limités en zone tendue ; expulsion des squatteurs et des locataires auteurs de graves dégradations en moins de trois mois","o","Plus de logements, moins de protection pour certains locataires");
P("institutions","Référendum d'initiative citoyenne ; référendum obligatoire pour toute révision de la Constitution ; vote blanc reconnu ; septennat ; Conseil constitutionnel remplacé par une Cour constitutionnelle de juristes élus par les parlementaires ; proportionnelle partielle ; concentration des médias interdite","v","Plus de pouvoir aux citoyen·nes");
P("famille","Allocations familiales dès le premier enfant, +10 % pour le deuxième, +15 % pour le troisième ; congé parental payé un an par enfant ; 150 000 places de crèche en cinq ans","v","Aide les familles");
P("handicap","Allocation aux adultes handicapés +20 % et déconjugalisée ; 7 % d'emplois réservés dans les entreprises de plus de 500 salarié·es","v","Revenus plus élevés et autonomes");
P("agri","Revenus des agriculteurs garantis et augmentés de 25 % ; glyphosate interdit ; élevages industriels interdits ; TVA nulle sur le bio et les circuits courts ; CETA dénoncé","v","Revenu paysan et moins de pesticides");
P("transports","Fret ferroviaire à 70 % sur trois grands axes ; aucune fermeture de petite ligne ; prix des TGV et Intercités encadrés ; SNCF et RATP renationalisées ; péages d'autoroute baissés de 10 %","v","Plus de train");
P("services","EDF, Enedis, La Poste, le gaz, l'eau, les autoroutes, la SNCF et la RATP renationalisés ; privatisation de la Sécurité sociale interdite par référendum ; dotations des petites communes rehaussées ; conseils régionaux supprimés","v","Plus de services publics");
P("groupes","Renationalisations (énergie, transports, Poste, eau) ; CICE supprimé pour les grandes entreprises ; contrôle des changes et des mouvements de capitaux ; taxe sur les profits des géants du numérique","n","");
P("monde","Sortie de l'OTAN ; fin des sanctions décidées avec les États-Unis (Russie, Venezuela…) ; rapprochement avec les BRICS ; budget de la défense à 3 % du PIB","n","");
P("outremer","15 Md€ d'investissements dans les infrastructures d'outre-mer ; billets d'avion de continuité territoriale moins chers","v","Plus d'investissements");
P("culture","Budgets du patrimoine multipliés par 8 à 10 ; trois musées nationaux en région, dont un musée Léonard de Vinci à Chambord où serait transférée La Joconde ; indemnisation des intermittent·es +24 %","v","Plus de moyens pour le patrimoine");
P("numerique","Logiciels français ou libres dans l'administration ; neutralité du net ; surveillance généralisée interdite ; censure des plateformes encadrée","v","Protège les libertés en ligne");
P("animaux","Élevages en batterie et industriels interdits ; peines plus lourdes pour la maltraitance animale","v","Mieux protéger les animaux");
P("laicite","Inscrire dans la Constitution la « tradition laïque » et la « tradition chrétienne » de la France ; financement étranger des lieux de culte interdit ; tenue neutre favorisée à l'école","o","Débattu : place des autres traditions religieuses");
P("jeunesse","Bourses +25 % ; repas à 1 € au restaurant universitaire maintenus","v","Aide les étudiant·es");
SETX("asselineau",{docs:{d:"23 déc. 2026",t:"Programme 2027 « en cours d'élaboration » sur upr.fr. Les notes sont calculées sur son programme présidentiel de 2022 (27 engagements), toujours publié sur le site, et sur les « fondamentaux » de l'UPR. Elles seront refaites avec le programme 2027.",u:[["Programme de 2022 (upr.fr)",P22],["Les programmes (upr.fr)",PG],["Nos fondamentaux (upr.fr)",FD]]},prog:{s:"aucun",t:"Programme 2027 « en cours d'élaboration » ; programme de 2022 toujours publié sur upr.fr"},ch:["detail","Programme de 2022 : plus de 27 Md€ d'économies par an annoncées, dont 12 Md€ de contribution à l'Union européenne ; pas de chiffrage d'ensemble.",P22],old:{y:"2022",t:"François Asselineau n'a pas encore publié de programme 2027 : sa fiche reprend son programme présidentiel de 2022, toujours en ligne sur le site de l'UPR."}});
BUD.asselineau={none:"Pas de budget 2027. Programme de 2022 : plus de 27 Md€ d'économies par an (contribution à l'UE, CICE des grandes entreprises, conseils régionaux, OTAN), lutte contre la fraude fiscale estimée à 60 à 80 Md€ par an, recettes supposées en hausse grâce à la relance."};
DEMO.asselineau={l:"r",why:"Programme de 2022 : la France se retirerait de « certains articles » de la Convention européenne des droits de l'homme, pour l'immigration et le terrorisme : la Cour européenne ne pourrait plus protéger ces droits. Un délit d'« obstruction » viserait les associations qui aident les étranger·es en situation irrégulière. À l'inverse, il propose le référendum d'initiative citoyenne, un référendum obligatoire pour toute révision de la Constitution, l'interdiction de la surveillance généralisée et de la concentration des médias.",u:[["Programme de 2022 (upr.fr)",P22]]};
const U=[["Programme de 2022 (upr.fr)",P22]],W="Notes calculées sur le programme de 2022, faute de programme 2027 publié : elles seront refaites.";
TH.sante.d.asselineau={d:{hop:[1,0,"30 000 lits rouverts à l'hôpital public, budget de l'hôpital +15 %, dont 80 % pour des lits et des soignant·es"],prox:[1,0,"actes majorés de 20 % dans les déserts médicaux, moratoire sur les fermetures d'hôpitaux et de maternités"],rac:[0.5,0,"fin des déremboursements, sans nouvelle prise en charge (compte moitié)"],prev:[0,0,"santé préventive « encouragée », sans mesure ; la « liberté vaccinale » n'est pas comptée"]},why:W,u:U};
TH.pa.d.asselineau={d:{smic:[0.5,0,"Smic brut +24 % en cinq ans, soit environ 350 € net de plus à terme, avant inflation, selon notre calcul — compte moitié : la hausse est compensée pour les PME par une baisse de 50 % des cotisations patronales"],med:[0.5,0,"TVA baissée sur une large gamme de produits courants, électricité et gaz gelés deux ans : gain sans montant pour ce foyer"],ret:[0.5,0,"pensions revalorisées chaque année au moins de l'inflation : gain sans montant"],fam:[0.5,-0.5,"Smic +24 % pour les deux parents (compte moitié, même raison) et allocations dès le premier enfant ; mais chaque ménage paierait l'impôt sur le revenu, « même symbolique »"]},why:W,sec:"La hausse du Smic serait compensée pour les PME par une baisse de 50 % des cotisations patronales, qui financent la Sécurité sociale. Le programme compte sur la relance pour remplacer ces recettes, sans autre recette prévue à ce niveau (la suppression du CICE des grandes entreprises rapporterait 10 Md€).",u:U};
TH.sp.d.asselineau={d:{eff:[1,0,"lits et postes de soignant·es à l'hôpital, budgets de la police et de la justice +20 %"],bud:[1,-0.5,"hôpital +15 %, recherche +50 %, patrimoine multiplié par 8 à 10 ; mais conseils régionaux supprimés et emplois aidés réduits (3 Md€)"],prox:[1,0,"obligations de service public en zone rurale, dotations des petites communes rehaussées, moratoire sur les fermetures d'hôpitaux et de maternités"],priv:[1,0,"EDF, Enedis, La Poste, gaz, eau, autoroutes, SNCF et RATP renationalisés ; privatisation de la Sécurité sociale interdite"]},why:W,u:U};
TH.clim.d.asselineau={d:{obj:[0,0,"pas d'objectif chiffré de baisse des émissions"],tra:[1,0,"fret ferroviaire à 70 % sur trois grands axes, petites lignes maintenues, prix des trains encadrés, écotaxe sur les poids lourds étrangers"],agr:[1,0,"glyphosate et pesticides dangereux interdits sans perte de revenu, élevages industriels interdits, TVA nulle sur le bio et les circuits courts"],eau:[0.5,0,"moratoire de cinq ans sur les zones commerciales en périphérie des petites villes, contre l'artificialisation des sols (compte moitié)"],log:[0.5,0,"80 000 logements de plus par an aux meilleures normes d'économie d'énergie, bâti ancien réhabilité (compte moitié)"],ele:[0,0,"« énergie propre » préservée et recherche sur la fusion, sans objectif"]},why:W+" La fin de la « double taxation » des carburants et le gel des tarifs de l'énergie ne comptent pas ici.",u:U};
DEV.asselineau={l:{pub:[0,"surveillance généralisée et concentration des médias interdites ; mais délit d'« obstruction » pour les associations d'aide aux étranger·es et déchéance de nationalité pour terrorisme"],consc:[0,"« tradition chrétienne » inscrite dans la Constitution à côté de la laïcité, financement étranger des cultes interdit : effet débattu"],soi:[0,"« liberté vaccinale » réaffirmée : non comptée"]},
 e:{droits:[-1,"retrait de certains articles de la Convention européenne des droits de l'homme, naturalisation réservée à une « claire volonté d'assimilation »"],fh:[1,"cotisations baissées de 5 % pour les entreprises qui respectent l'égalité salariale, plaintes pour violences toutes traitées, bracelets anti-rapprochement"],rev:[1,"deux tranches d'impôt pour les très hauts revenus, impôt exceptionnel sur les très grandes fortunes, TVA du luxe relevée ; mais impôt « même symbolique » pour tous les ménages"]},
 f:{prot:[1,"pensions indexées, allocation aux adultes handicapés +20 % et déconjugalisée, allocations dès le premier enfant, 150 000 places de crèche ; allocations chômage supprimées après deux refus d'emploi"],accueil:[-1,"sortie de Schengen, 75 % des expulsions exécutées, associations d'aide poursuivies"],asso:[-1,"fin des subventions aux collectifs jugés « communautaristes » ou « racialistes », dissolution d'associations qui aident les squatteurs"]},
 why:W,u:U};
})();
/* Roussel : profil à jour de ses 20 mesures de 2026 */
if(PROFILS.roussel){PROFILS.roussel.why="20 mesures pour 2027 : TotalEnergies nationalisée et pôle public de l'énergie, Smic à 2 200 € brut, retraite à 60 ans, forte redistribution.";PROFILS.roussel.u=SRC.rsPrg}
/* Asselineau : profil d'après le programme de 2022 */
PROFILS.asselineau={p:"nc",why:"Non classable : son programme de 2022 mêle des mesures de gauche sur l'économie (Smic +24 %, renationalisations, impôt sur les très grandes fortunes) et des mesures de droite dure sur l'immigration (sortie de Schengen, retrait de certains articles de la Convention européenne des droits de l'homme), avec la sortie de l'Union européenne, de l'euro et de l'OTAN.",u:SRC.uprP22};
/* ===== Clara Egger : programme 2027 de Solution démocratique (PDF de 28 pages, nov. 2026, 82 mesures), lu en entier le 23 déc. 2026 ===== */
(()=>{const PDF="https://solutiondemocratique.fr/wp-content/uploads/2026/11/Programme-de-Solution-Democratique-a-lelection-presidentielle-2027.pdf",PG="https://solutiondemocratique.fr/programme-presidentielle/";
Object.assign(SRC,{sdPdf:PDF,sdPage:PG});
const S="Programme de Solution démocratique, nov. 2026",G="Trop vague pour être évalué : le choix serait laissé aux électeurs";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].egger=NBW([x,S,c,w===undefined?G:w])};
P("institutions","Première mesure : un référendum, organisé par l'article 11 sans passer par le Parlement, pour créer le référendum d'initiative citoyenne, y compris pour changer la Constitution (700 000 signatures en 18 mois) ; référendum obligatoire pour toute révision, référendum « veto » sur les lois et les traités, budget alternatif proposé par les citoyen·nes ; un président « arbitre » qui s'oppose au 49.3 sauf urgence « particulièrement flagrante », refuse les ordonnances qui privent le Parlement de débat et ne dissout qu'en cas de blocage ou à la demande des citoyen·nes ; membres du Conseil constitutionnel approuvés aux trois cinquièmes ; bilan public mensuel de l'action du gouvernement ; veiller à ce que « la minorité qui a perdu puisse être entendue »","v","Plus de pouvoir de décision pour les citoyen·nes, des contre-pouvoirs renforcés");
P("services","Chaque budget voté par le Parlement soumis à référendum ; aucun déficit « sans le consentement explicite des électeurs » ; en cas de rejet, les dépenses de fonctionnement de l'année précédente sont reconduites","n","");
P("retraites","Principales réformes soumises à référendum ; enquête publique sur les régimes spéciaux, notamment des hauts fonctionnaires et des élu·es ; aucun âge ni montant","g");
P("sante","Bilan régulier du système de santé (accès aux soins, délais, territoires) ; référendum sur les grands investissements ; la santé publique ne doit pas devenir un « prétexte » pour concentrer les pouvoirs","g");
P("climat","Principales politiques environnementales et traités du domaine soumis à référendum ; « respect des engagements » de l'Accord de Paris ; référendum sur une loi d'orientation sur le nucléaire ; commission d'experts sur l'énergie des cinquante prochaines années","g");
P("immigration","Les personnes qui s'installent régulièrement doivent être « bien accueillies, traitées avec respect » ; bilan des politiques migratoires des trente dernières années ; référendum sur les grandes décisions migratoires si assez de Français le demandent ; priorités de l'asile fixées « dans le respect des engagements internationaux »","g");
P("securite","La sécurité reste l'affaire du gouvernement ; par initiative citoyenne, les citoyen·nes pourraient fixer « en dernier ressort » les missions et les règles de conduite de la police ; nominations justifiées publiquement","g");
P("justice","Toute loi qui touche au fonctionnement de la justice soumise à référendum, pour garantir son indépendance (article 64 de la Constitution)","v","Protège l'indépendance de la justice");
P("education","Meilleurs outils d'évaluation et comparaisons internationales ; étude des universités « les plus performantes et les plus inclusives » ; aucun budget","g");
P("europe","Négocier des clauses de retrait ; sortie de l'Union européenne si les Français le décident ; aucun traité qui engage durablement la France ratifié sans leur accord","n","");
P("monde","Référendum obligatoire pour les traités qui touchent à la Constitution ; le président, chef des armées, rend compte de la politique de défense","n","");
P("territoires","Réunion des maires de France dès la première année","g");
P("outremer","Consultations dans les outre-mer dès la première année, à commencer par la Nouvelle-Calédonie","g");
SETX("egger",{docs:{d:"23 déc. 2026",t:"Programme de 28 pages (nov. 2026) : 82 mesures en 13 thèmes. Il dit surtout comment décider (référendums, président « arbitre », contrôle des élu·es) plutôt que quoi décider : la plupart des choix de fond seraient soumis aux électeurs.",u:[["Programme 2027 (PDF, solutiondemocratique.fr)",PDF],["Page du programme",PG]]},prog:{s:"complet",t:"« Programme de Solution démocratique à l'élection présidentielle 2027 » : 82 mesures, centrées sur le référendum d'initiative citoyenne et les institutions"},ch:["non","Pas de chiffrage : le programme ne propose pas de dépense ou de recette nouvelle ; chaque budget serait soumis à référendum.",PDF]});
BUD.egger={none:"Pas de chiffrage : chaque budget voté par le Parlement serait soumis à référendum, et aucun déficit ne pourrait être voté sans l'accord explicite des électeurs."};
DEMO.egger={l:"v",why:"Référendum d'initiative citoyenne, y compris pour changer la Constitution (700 000 signatures en 18 mois), et référendum obligatoire pour toute révision. Le président s'opposerait au 49.3 sauf urgence « particulièrement flagrante », refuserait les ordonnances qui privent le Parlement de débat et réserverait l'article 16 à une menace grave et immédiate ; les membres du Conseil constitutionnel devraient être approuvés aux trois cinquièmes. Le président saisirait lui-même le Conseil constitutionnel dès le premier jour s'il utilisait l'article 16. Point à connaître : la première réforme passerait par un référendum de l'article 11, sans vote du Parlement, comme en 1962 ; le programme le justifie par le conflit d'intérêts des élu·es. Il ne dit pas si un juge vérifierait qu'un référendum d'initiative citoyenne respecte les droits fondamentaux, mais veut que « la minorité qui a perdu puisse être entendue ».",u:[["Programme 2027 (PDF)",PDF]]};
PROFILS.egger={p:"nc",why:"Non classable : son programme porte sur la façon de décider (référendums, rôle du président), pas sur le fond. L'économie, le social et l'immigration seraient tranchés par les électeurs.",u:PDF};
const Z=(k,d,why)=>{TH[k].d.egger={d,why:why||"Son programme confie ces choix aux électeurs, par référendum, sans dire lui-même quoi faire : rien à compter.",u:[["Programme 2027 (PDF)",PDF]]}};
Z("sante",{hop:[0,0,"référendum sur les grands investissements, sans montant"],prox:[0,0,"bilan régulier de l'accès aux soins et des délais, sans mesure"],rac:[0,0,"pas de mesure"],prev:[0,0,"préparation aux crises sanitaires, sans mesure"]});
Z("pa",{smic:[0,0,"pas de mesure"],med:[0,0,"pas de mesure"],ret:[0,0,"principales réformes des retraites soumises à référendum, sans âge ni montant"],fam:[0,0,"pas de mesure"]});
Z("sp",{eff:[0,0,"pas de mesure"],bud:[0,0,"budget soumis à référendum, aucun déficit sans l'accord des électeurs : l'effet dépend de leur vote"],prox:[0,0,"réunion des maires dès la première année, sans mesure"],priv:[0,0,"pas de mesure"]});
Z("clim",{obj:[0,0,"« respect des engagements » de l'Accord de Paris, sans objectif nouveau"],tra:[0,0,"pas de mesure"],agr:[0,0,"pas de mesure"],eau:[0,0,"pas de mesure"],log:[0,0,"pas de mesure"],ele:[0,0,"référendum sur le nucléaire et commission d'experts, sans orientation"]});
DEV.egger={l:{pub:[1,"membres du Conseil constitutionnel approuvés aux trois cinquièmes, 49.3 et ordonnances limités, article 16 réservé à une menace grave et immédiate, nominations justifiées publiquement"],consc:[0,"pas de mesure"],soi:[0,"pas de mesure"]},
 e:{droits:[0,"« respect des droits individuels » affirmé, sans mesure"],fh:[0,"pas de mesure"],rev:[0,"pas de mesure : les budgets seraient soumis à référendum"]},
 f:{prot:[0,"retraites : principales réformes soumises à référendum, sans mesure"],accueil:[0,"grandes décisions migratoires soumises à référendum si assez de Français le demandent, sans orientation"],asso:[0,"société civile réunie régulièrement pour préparer les réformes, sans mesure"]},
 why:"Son programme dit surtout comment décider : sur le fond, rien à placer, sauf des contre-pouvoirs renforcés.",u:[["Programme 2027 (PDF)",PDF]]};
})();
/* ===== Florian Philippot : « Projet pour la France », grandes orientations, édition 2026-2027 (PDF v2, sept. 2026, les-patriotes.fr), lu en entier le 23 déc. 2026. Remplace les mesures recensées par votons-2027.fr : le Smic +15 %, l'ISF, les petites retraites +200 €, l'AME, le droit du sol et la proportionnelle n'y figurent plus. ===== */
(()=>{const PG="https://les-patriotes.fr/projetpourlafrance/",PDF="https://les-patriotes.fr/wp-content/uploads/2026/09/Projet-pour-la-France-2026-v2.pdf";
Object.assign(SRC,{lpPage:PG,lpPdf:PDF});
const S="Projet pour la France, édition 2026-2027 (les-patriotes.fr)",N="Pas de mesure relevée dans le Projet pour la France 2026-2027";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].philippot=NBW([x,S,c,w||""])};
P("salaires","Pas de mesure sur les salaires ni sur le Smic ; il promet un prix de l'électricité « divisé par trois » en quittant le marché européen de l'électricité","o","Électricité moins chère promise, rien sur les salaires");
P("retraites","Une fois sortie de l'Union européenne, la France fixerait seule ses règles et pourrait baisser l'âge de départ « si les Français le souhaitent » : ni âge ni montant","g","Trop vague pour être évalué");
P("impots","Redresser les finances « sans augmenter le niveau d'imposition » ; soulager les classes moyennes, moins d'impôts pour les indépendant·es et les petites entreprises, moins de taxes sur les petits héritages, lutte contre l'optimisation fiscale des grands groupes ; aucun taux ni barème. Sur 74,8 Md€ de recettes attendues : 30 Md€ de la croissance, 25 Md€ de la lutte contre la fraude fiscale et sociale, 10,5 Md€ de droits de douane, 5 Md€ de la baisse du chômage, 4,3 Md€ d'impôt sur les sociétés","n","");
P("sante","Revenir sur les fermetures de lits et sur la fin du remboursement de médicaments ; personnel hospitalier redéployé vers les postes soignants, avec un ratio soignant·es/patient·es ; centres de santé de proximité pour les soins courants ; supprimer les agences régionales de santé et l'Ordre des médecins ; liberté vaccinale : aucun·e soignant·e licencié·e pour avoir refusé un vaccin ; cesser de « diaboliser » les thérapies « non conventionnelles » ; sortir de l'Organisation mondiale de la santé","o","Plus de lits et de soins de proximité ; moins de vaccination et de coopération sanitaire");
P("climat","Aucun objectif de baisse des émissions, et il rejette la neutralité climatique en 2050 ; moratoire « total et définitif » sur les éoliennes et démontage de celles qui existent ; voiture thermique gardée après 2035 ; investir massivement dans le nucléaire et l'hydroélectricité ; promouvoir le bio et les circuits courts","r","Moins de renouvelables, des voitures qui émettent plus longtemps");
P("immigration","Sortir de l'espace Schengen et de la Convention européenne des droits de l'homme, notamment pour revenir sur le regroupement familial ; dissoudre Frontex ; fin de l'immigration de travail et des travailleurs détachés ; les étranger·es devront choisir « une parfaite assimilation » ou partir ; nationalité conditionnée au français, à l'histoire de France et à l'adhésion aux valeurs","r","Moins d'accueil, droits des étranger·es réduits");
P("securite","Police de proximité ; tout signalement d'abus sur un enfant entraînerait la suspension immédiate de la personne visée ; « des dizaines de milliers » de places de prison ; expulser les détenu·es étranger·es (25 % des détenu·es) ; castration chimique automatique en cas de récidive de pédocriminalité ; vérifier le casier de toute personne au contact de mineur·es","o","Plus de moyens, des peines plus automatiques");
P("justice","Rétablir les peines planchers et sanctionner dès la première infraction ; « qui tue comme un adulte doit être jugé comme un adulte » ; limiter par la loi le « gouvernement des juges » en matière d'immigration ; l'excuse de minorité ne s'appliquerait que si le juge la motive spécialement ; inéligibilité à vie pour les élu·es condamné·es définitivement pour corruption","o","Le juge perd une part de son pouvoir d'adapter la peine");
P("europe","Sortir de l'Union européenne (article 50, par un vote du Congrès, un référendum ou une nouvelle Constitution), de l'euro (un euro pour un nouveau franc au départ, contrôle temporaire des capitaux), de Schengen et de la Cour européenne des droits de l'homme ; économie annoncée de 15 à 20 Md€ par an ; fin des accords de libre-échange","n","");
P("monde","Sortir de l'OTAN et de l'OMS ; contre une armée européenne ; dissuasion nucléaire gardée ; fin du soutien à l'Ukraine","n","");
P("institutions","Référendum d'initiative citoyenne « sur tout sujet », inscrit dans la Constitution ; Constitution révisée seulement par référendum ; inéligibilité à vie pour corruption ; mais sortie de la Convention européenne des droits de l'homme","o","Plus de démocratie directe ; moins de protection des droits par le juge européen");
P("services","Fin des plans d'austérité ; monopoles publics rétablis pour le rail et l'énergie (EDF) ; autoroutes renationalisées ; mais 30 Md€ d'économies par an sur les « doublons » de la fonction publique territoriale","o","Plus de services publics nationaux, moins d'emplois dans les collectivités");
P("agri","Remplacer la politique agricole commune par une politique française ; prix planchers garantis par des droits de douane après la sortie de l'Union européenne ; « au maximum le bio » et les circuits courts ; insectes interdits dans l'alimentation","v","Revenu paysan protégé, plus de bio");
P("animaux","Interdire l'abattage rituel sans étourdissement ; contre les abattages massifs de troupeaux ; refuser les expériences sur les animaux quand une autre méthode existe ; plan national de protection de la faune et de la flore","v","Mieux protéger les animaux");
P("handicap","Revaloriser les AESH et les métiers d'accompagnement ; dépistage précoce de l'autisme ; places en crèche adaptées ; guichet unique, répit et aides à domicile pour les aidant·es ; unités dédiées dans les maisons de retraite dès 55 ans ; contre toute incitation à l'euthanasie des personnes handicapées","v","Plus de moyens pour l'accompagnement");
P("education","La moitié du temps de l'école primaire pour le français ; fin du collège unique dès 14 ans ; carrière des enseignant·es revalorisée ; « la laïcité, l'universalisme, l'assimilation » comme piliers de l'école ; retour sur les restrictions à l'instruction en famille","o","Plus de français ; un tri des élèves plus tôt");
P("numerique","Sortir des GAFAM en trois ans ; données de l'État sur des serveurs publics, code des outils publics libre ; contre l'euro numérique et l'identité numérique européenne ; argent liquide garanti, cryptomonnaies soutenues","n","");
P("outremer","Refus d'un État de Nouvelle-Calédonie ; contre la vie chère (de 30 à 40 % plus élevée) : circuits courts, prix des produits de première nécessité encadrés, lutte contre les monopoles ; départementalisation proposée aux territoires qui le souhaitent","n","");
P("famille","Aide sociale à l'enfance reprise par l'État, accompagnement des jeunes après 18 ans ; pour les parents de mineur·es récidivistes : aides suspendues, logement social revu, voire « expulsion de l'ensemble de la famille du territoire » dans les cas les plus graves","o","Plus d'État pour l'enfance ; des familles sanctionnées pour un enfant");
P("travail","Rétablir les indemnités chômage et revenir sur les réformes de l'assurance chômage ; fin de l'immigration de travail et des travailleurs détachés","v","Meilleure protection des chômeur·ses");
P("groupes","Réindustrialisation et protectionnisme ciblé ; monopoles publics de l'énergie et du rail ; autoroutes renationalisées","n","");
P("commerce","Protectionnisme ciblé et droits de douane, après la sortie de l'Union européenne","n","");
P("transports","Monopole public du rail rétabli ; autoroutes renationalisées ; voiture thermique gardée après 2035","n","");
P("laicite","Laïcité évoquée pour l'école ; abattage rituel sans étourdissement interdit","n","");
P("culture","Maîtrise du français, de l'histoire de France et adhésion aux valeurs exigées pour obtenir la nationalité","n","");
["egalite","discrim","logement","santenv","tpe","territoires","mer","jeunesse","sport","pompiers"].forEach(t=>P(t,N,"g","Rien à évaluer"));
SETX("philippot",{docs:{d:"23 déc. 2026",t:"« Projet pour la France », grandes orientations, édition 2026-2027 (version 2, sept. 2026), téléchargeable sur les-patriotes.fr. Plusieurs mesures recensées ailleurs (Smic +15 %, ISF, petites retraites +200 €, AME, droit du sol, proportionnelle) n'y figurent plus.",u:[["Projet pour la France 2026-2027 (PDF)",PDF],["Page du projet (les-patriotes.fr)",PG]]},prog:{s:"complet",t:"« Projet pour la France », édition 2026-2027 : grandes orientations, centrées sur la sortie de l'Union européenne"},ch:["detail","Chiffrage partiel : 60 Md€ d'économies par an (dont 30 Md€ sur la fonction publique territoriale et 15 Md€ de contribution à l'Union européenne) et 74,8 Md€ de recettes attendues, dont 30 Md€ de croissance. Chiffres du parti, non vérifiés.",PDF]});
BUD.philippot={r:74.8,rl:"Recettes attendues : 30 Md€ de croissance, 25 Md€ de lutte contre les fraudes, 10,5 Md€ de droits de douane, 5 Md€ de baisse du chômage, 4,3 Md€ d'impôt sur les sociétés",d:-60,dl:"Économies par an : 30 Md€ de « doublons » dans la fonction publique territoriale, 15 Md€ de contribution à l'Union européenne, 10 Md€ sur l'immigration, 5 Md€ d'aides à l'énergie",n:"Chiffres du parti, non vérifiés. La moitié des recettes repose sur la croissance et la baisse du chômage attendues."};
DEMO.philippot={l:"r",why:"Sortir de la Convention européenne des droits de l'homme, notamment pour pouvoir revenir sur le regroupement familial : la Cour européenne ne pourrait plus protéger ces droits. Des lois limiteraient aussi le « gouvernement des juges » pour l'immigration, et la sortie de l'Union européenne pourrait passer par un vote du Congrès, sans référendum. Il propose aussi le référendum d'initiative citoyenne « sur tout sujet » et de ne réviser la Constitution que par référendum.",u:[["Projet pour la France 2026-2027 (PDF)",PDF]]};
PROFILS.philippot={p:"nc",why:"Non classable : son projet mêle des mesures sociales (fin de l'austérité, indemnités chômage rétablies, monopoles publics) et des mesures de droite dure sur l'immigration et la justice (sortie de la Convention européenne des droits de l'homme, « parfaite assimilation » ou départ, peines planchers), autour de la sortie de l'Union européenne. Le ministère de l'Intérieur range Les Patriotes à l'extrême droite.",u:PDF};
const U=[["Projet pour la France 2026-2027 (PDF)",PDF]];
TH.sante.d.philippot={d:{hop:[1,0,"revenir sur les fermetures de lits ; personnel redéployé vers les postes soignants, avec un ratio soignant·es/patient·es"],prox:[1,0,"centres de santé de proximité pour les soins courants, pour désengorger l'hôpital"],rac:[0.5,0,"revenir sur la fin du remboursement de médicaments, sans liste"],prev:[0,-1,"liberté vaccinale : aucun·e soignant·e licencié·e pour avoir refusé un vaccin ; thérapies « non conventionnelles » à ne plus « diaboliser » ; sortie de l'Organisation mondiale de la santé"]},why:"Plus de lits et de soins de proximité, sans chiffre ; mais moins de vaccination et la sortie de l'OMS.",u:U};
TH.pa.d.philippot={d:{smic:[0.5,0,"pas de hausse du Smic ; prix de l'électricité « divisé par trois » en quittant le marché européen, selon le parti"],med:[0.5,0,"même promesse sur l'électricité"],ret:[0.5,0,"même promesse sur l'électricité ; âge de départ abaissé « si les Français le souhaitent », sans âge ni montant"],fam:[0.5,0,"même promesse sur l'électricité"]},why:"La seule mesure chiffrée sur le pouvoir d'achat est la baisse promise du prix de l'électricité, comptée comme la baisse de TVA sur l'énergie de Marine Le Pen.",u:U};
TH.sp.d.philippot={d:{eff:[0,-1,"30 Md€ d'économies par an sur les « doublons » de la fonction publique territoriale : moins d'agent·es dans les collectivités"],bud:[1,-1,"fin des plans d'austérité ; mais 60 Md€ d'économies par an"],prox:[1,0,"centres de santé et police de proximité"],priv:[1,0,"monopoles publics rétablis pour le rail et l'énergie, autoroutes renationalisées"]},why:"Plus de services publics nationaux ; mais de fortes économies dans les collectivités.",u:U};
TH.clim.d.philippot={d:{obj:[0,-1,"aucun objectif de baisse des émissions ; il rejette la neutralité climatique en 2050"],tra:[0,-1,"voiture thermique gardée après 2035"],agr:[1,0,"promouvoir « au maximum le bio » et les circuits courts"],eau:[0,0,"pas de mesure"],log:[0,0,"pas de mesure"],ele:[1,-2,"investir massivement dans le nucléaire et l'hydroélectricité ; mais moratoire « total et définitif » sur l'éolien et démontage des éoliennes existantes"]},why:"Du nucléaire et du bio, mais la fin de l'éolien et de l'objectif de 2035 pour les voitures, sans objectif de baisse des émissions.",u:U};
DEV.philippot={l:{pub:[-1,"lois qui limitent la liberté d'expression supprimées, argent liquide garanti ; mais peines planchers dès la première infraction, castration chimique automatique, suspension immédiate sur simple signalement, et le « gouvernement des juges » limité"],consc:[-1,"abattage rituel sans étourdissement interdit : des pratiques juives et musulmanes seraient restreintes"],soi:[0,"contre toute incitation à l'euthanasie des personnes handicapées"]},
 e:{droits:[-1,"sortie de la Convention européenne des droits de l'homme ; nationalité conditionnée à l'adhésion aux valeurs ; famille entière expulsable pour les actes d'un enfant"],fh:[0,"pas de mesure"],rev:[0,"pas de mesure fiscale"]},
 f:{prot:[1,"indemnités chômage, lits d'hôpital et remboursement de médicaments rétablis ; AESH revalorisées"],accueil:[-1,"sortie de Schengen et de la Convention européenne des droits de l'homme, fin de l'immigration de travail, « parfaite assimilation » ou départ"],asso:[0,"pas de mesure"]},
 why:"Projet pour la France, édition 2026-2027.",u:U};
})();
/* Institutions : lignes du comparatif mises à jour (Egger, Philippot, Asselineau) */
(()=>{const W=DEMOP.who,f=t=>W.find(r=>r[0]===t);
const add=(t,id,x)=>{const r=f(t);if(r&&!r[1].some(e=>e[0]===id)){r[1].push([id,x]);NBW(r[1])}};
add("Le 49.3","egger","s'y opposer, sauf urgence « particulièrement flagrante »");
add("Les pleins pouvoirs (article 16)","egger","les réserver à une menace grave et immédiate, et saisir le Conseil constitutionnel dès le premier jour");
add("Les juges","philippot","quitter la CEDH");
add("Les juges","asselineau","quitter certains articles de la CEDH (2022)");
add("Les juges","egger","membres du Conseil constitutionnel approuvés aux trois cinquièmes");
const r=f("Le pouvoir de décider des citoyen·nes");if(r){const e=r[1].find(e=>e[0]==="philippot");if(e)e[1]="référendum d'initiative citoyenne sur tout sujet"}})();
/* ===== Francis Lalanne : « Le Projet 2027 » sur son site de campagne dieudolalanne2027.com (neuf rubriques, sans chiffre), lu le 23 déc. 2026 ===== */
(()=>{const PG="https://dieudolalanne2027.com/programme/";SRC.dlProg=PG;
const S="Le Projet 2027, dieudolalanne2027.com (lu en entier)",N="Rien dans le Projet 2027";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].lalanne=NBW([x,S,c,w||""])};
P("europe","« Frexit organisé » : sortie de l'Union européenne, retour au franc et reprise en main de la Banque de France","n","");
P("monde","Sortir de l'OTAN ; retirer les troupes françaises engagées dans des conflits à l'étranger ; arrêter les aides aux pays en guerre ; « restauration de l'amitié franco-russe via les BRICS » ; partenariat avec l'Afrique, « en opposition avec la politique coloniale de la France » ; Francophonie","n","");
P("institutions","Référendum d'initiative citoyenne « en toutes matières » inscrit dans la Constitution ; assemblée constituante ; caméras filmant le Conseil des ministres ; « blocage des lobbys » ; refus du « contrôle social » (facturation électronique, « flicage systématique ») ; abrogation des « lois liberticides qui musèlent le débat public », sans dire lesquelles","o","Plus de démocratie directe ; on ne sait pas quelles lois seraient abrogées");
P("impots","Baisse « radicale » des impôts et surtout des taxes sur les carburants, sans chiffre ni financement","g","Trop vague pour être évalué");
P("tpe","Baisse « drastique » des charges pour les TPE, PME et artisans ; fin de la « concurrence déloyale » des multinationales","v","Moins de charges pour les petites entreprises");
P("transports","Transports publics gratuits ; baisse des taxes sur les carburants","v","Se déplacer coûte moins cher");
P("climat","Pas de partie sur l'écologie ; transports publics gratuits, mais baisse « radicale » des taxes sur les carburants","o","Effets opposés sur les émissions");
P("services","« Restauration du service public » ; nationaliser les entreprises « à vocation sociale », sans les nommer, et récupérer le patrimoine cédé au privé ; salaire des élu·es aligné sur le salaire moyen, salaire des hauts fonctionnaires baissé","v","Plus de services publics");
P("groupes","Nationaliser les entreprises « à vocation sociale et assurant un profit à l'État », sans les nommer","n","");
P("securite","Plus d'effectifs contre la pédocriminalité et les trafics ; caméras sur les policier·es en intervention, enregistrements consultables par un huissier","v","Plus de moyens, et plus de contrôle de la police");
P("justice","Refonte de la justice « sur le principe de l'indépendance et de la Séparation des Pouvoirs » ; caméras dans les salles d'audience et les bureaux de déposition","v","Plus de transparence");
P("agri","Refonte agricole fondée sur les revendications des petit·es exploitant·es ; souveraineté alimentaire ; droit de cultiver et d'élever pour se nourrir","v","Priorité aux petites exploitations");
P("sante","Fin du pass et des « obligations médicales » ; interdire dans la Constitution toute discrimination selon le statut médical ; rien sur l'hôpital ni sur l'accès aux soins","o","Moins d'obligations ; rien pour l'accès aux soins");
P("education","« Les enfants doivent être éduqués par leur famille » : l'État se limiterait à les instruire","n","");
P("salaires","Pas de mesure sur le Smic ni sur les salaires, sauf celui des élu·es, aligné sur le salaire moyen","g","Rien à évaluer");
P("discrim","Seule mesure : interdire dans la Constitution toute discrimination selon le statut médical","n","");
["retraites","immigration","egalite","handicap","logement","famille","culture","santenv","travail","numerique","territoires","mer","jeunesse","sport","laicite","outremer","animaux","pompiers","commerce"].forEach(t=>P(t,N,"g","Rien à évaluer"));
SETX("lalanne",{docs:{d:"23 déc. 2026",t:"« Le Projet 2027 » sur son site de campagne, qui associe Dieudonné à la campagne : neuf rubriques d'orientations (souveraineté, paix, liberté, démocratie, impôts, services publics, sécurité, terroir, international), sans chiffre ni calendrier. Rien sur les retraites, l'immigration, le climat ou le logement.",u:[["Le Projet 2027 (dieudolalanne2027.com)",PG]]},prog:{s:"partiel",t:"« Le Projet 2027 » : neuf rubriques d'orientations, sans chiffre"},ch:["non","Pas de chiffrage : aucun montant dans le projet.",PG]});
BUD.lalanne={none:"Pas de chiffrage : baisse « radicale » des impôts et transports gratuits, sans montant ni financement."};
DEMO.lalanne={l:"v",why:"Référendum d'initiative citoyenne « en toutes matières » et assemblée constituante ; caméras sur les policier·es en intervention et dans les salles d'audience ; justice refondée « sur le principe de l'indépendance ». Aucune mesure relevée qui affaiblit la démocratie. Le projet ne dit pas quelles « lois liberticides » seraient abrogées.",u:[["Le Projet 2027",PG]]};
PROFILS.lalanne={p:"nc",why:"Non classable : neuf rubriques sans chiffre, qui mêlent la sortie de l'Union européenne et de l'OTAN, des nationalisations et des baisses d'impôts. Rien sur l'immigration ni sur les retraites.",u:PG};
const U=[["Le Projet 2027 (dieudolalanne2027.com)",PG]];
TH.sante.d.lalanne={d:{hop:[0,0,"pas de mesure"],prox:[0,0,"pas de mesure"],rac:[0,0,"pas de mesure"],prev:[0,-1,"« fin du pass et des obligations médicales », sans dire lesquelles : les vaccins obligatoires des enfants en font partie aujourd'hui"]},why:"Rien pour l'hôpital ni l'accès aux soins ; la seule mesure supprime des obligations médicales.",u:U};
TH.pa.d.lalanne={d:{smic:[0,0,"pas de mesure"],med:[0.5,0,"transports publics gratuits : l'économie d'un abonnement ; baisse « radicale » des taxes sur les carburants, sans chiffre"],ret:[0,0,"pas de mesure"],fam:[0,0,"pas de mesure"]},why:"Une seule mesure précise, les transports gratuits ; le reste sans chiffre.",u:U};
TH.sp.d.lalanne={d:{eff:[0.5,0,"plus d'effectifs contre la pédocriminalité et les trafics"],bud:[0,0,"baisse des impôts sans dire comment la financer"],prox:[0,0,"« restauration du service public », sans mesure"],priv:[1,0,"nationalisations et patrimoine cédé au privé récupéré"]},why:"",u:U};
TH.clim.d.lalanne={d:{obj:[0,0,"pas d'objectif"],tra:[1,-1,"transports publics gratuits ; mais baisse « radicale » des taxes sur les carburants"],agr:[0,0,"pas de mesure sur les émissions"],eau:[0,0,"pas de mesure"],log:[0,0,"pas de mesure"],ele:[0,0,"pas de mesure"]},why:"Pas de partie sur l'écologie : deux mesures de transport aux effets opposés.",u:U};
DEV.lalanne={l:{pub:[1,"caméras sur les policier·es en intervention, dans les salles d'audience et au Conseil des ministres ; refus du « flicage systématique » ; « lois liberticides » abrogées, sans dire lesquelles"],consc:[0,"pas de mesure"],soi:[0,"fin des obligations médicales, qui touche aussi la protection des autres : non comptée"]},
 e:{droits:[0,"pas de mesure"],fh:[0,"pas de mesure"],rev:[0,"baisse des impôts sans dire lesquels"]},
 f:{prot:[0,"pas de mesure"],accueil:[0,"pas de mesure"],asso:[0,"pas de mesure"]},
 why:"Le Projet 2027 : neuf rubriques sans chiffre.",u:U};
})();
/* ===== Selma Labib : pas de programme écrit ; thermomètres et devise calculés sur ses textes de campagne publiés sur npa-revolutionnaires.org (juin-oct. 2026), déjà repris thème par thème ===== */
(()=>{const U=[["Discours à la Fête de l'Humanité, 12 sept. 2026",SRC.labibHuma],["Lettre au rapporteur général du budget, 26 oct. 2026",SRC.labibJuvin],["Communiqué de candidature, 17 juin 2026",SRC.labibComm]];
SETX("labib",{docs:{d:"23 déc. 2026",t:"Pas de programme écrit. Ses positions viennent de ses textes de campagne publiés sur npa-revolutionnaires.org : communiqué de candidature (17 juin 2026), discours à la Fête de l'Humanité (12 sept.) et au Mans (juillet), lettre au rapporteur général du budget (26 oct.).",u:U}});
const W="Pas de programme écrit : notes calculées sur ses textes de campagne (juin-oct. 2026).";
TH.sante.d.labib={d:{hop:[0.5,0,"plus de crédits pour la santé que pour l'armée, sans montant"],prox:[0,0,"pas de mesure"],rac:[0.5,0,"contre ce qu'on fait payer aux malades en affection de longue durée"],prev:[0,0,"pas de mesure"]},why:W,u:U};
TH.pa.d.labib={d:{smic:[1,0,"aucun revenu sous 2 000 € net : environ 530 € de plus par mois au Smic, selon notre calcul"],med:[1,0,"400 € de plus par mois pour tous les salaires"],ret:[1,0,"400 € de plus par mois pour toutes les pensions, aucune sous 2 000 € net"],fam:[1,0,"aucun revenu sous 2 000 € net pour les deux parents : environ 1 060 € de plus par mois au Smic"]},why:W+" Les hausses seraient payées par le patronat.",u:U};
TH.sp.d.labib={d:{eff:[1,0,"embaucher dans les services publics avec l'argent des aides aux entreprises"],bud:[1,0,"annuler la dette publique, dont les intérêts coûtent 78 Md€ par an, pour financer l'école, la santé et la transition écologique"],prox:[0.5,0,"contre les suppressions de postes et les classes chargées"],priv:[1,0,"contre l'ouverture à la concurrence des bus franciliens ; grandes entreprises et banques socialisées"]},why:W,u:U};
TH.clim.d.labib={d:{obj:[0.5,0,"consacrer à la transition écologique l'argent des intérêts de la dette, sans objectif chiffré"],tra:[0,0,"pas de mesure sur les émissions"],agr:[0,0,"pas de mesure"],eau:[0,0,"pas de mesure"],log:[0.5,0,"adapter tout de suite à la chaleur les logements populaires et les lieux de travail"],ele:[0,0,"pas de mesure"]},why:W,u:U};
DEV.labib={l:{pub:[1,"arrêter les drones et l'analyse automatique des comportements (2024) ; elle dénonce les violences policières"],consc:[0,"contre l'interdiction du voile dans la rue : elle défend une liberté qui existe aujourd'hui"],soi:[0,"pas de mesure relevée"]},
 e:{droits:[1,"régulariser toutes les personnes sans papiers ; contre la « préférence nationale »"],fh:[0,"aucune mesure dans ses textes de campagne"],rev:[1,"400 € de plus pour tous, TVA remplacée par un impôt très progressif, grandes entreprises socialisées sans indemnité"]},
 f:{prot:[1,"400 € de plus pour les pensions, aucun revenu sous 2 000 € net, licenciements interdits, travail partagé"],accueil:[1,"liberté de circulation et d'installation, contre Frontex"],asso:[0,"pas de mesure relevée"]},
 why:"Ce sont des revendications de lutte, pas un programme de gouvernement : le NPA-Révolutionnaires compte sur les mobilisations pour les obtenir.",u:U};
})();
/* ===== Juan Branco : « La Voie », programme intégral sur ruches.org (845 mesures, 24 thèmes), lu en entier le 23 déc. 2026 ===== */
(()=>{const PG="https://ruches.org/le-projet";SRC.ruProj=PG;
const S="La Voie, programme intégral, ruches.org (déc. 2026)";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].branco=NBW([x,S,c,w||""])};
P("salaires","Smic national porté à 1 500 € net, avec une « déconcentration du SMIC » non précisée ; mais prime d'activité supprimée ; cotisations sur les salaires baissées, payées par une TVA sociale sur les biens non essentiels","o","Petite hausse du Smic, mais fin de la prime d'activité");
P("retraites","Régimes alignés, taux fixés selon l'espérance de vie de chaque catégorie sociale et professionnelle, avec un « taux de couverture régressif », la prise en compte du patrimoine et un « renforcement des bas revenus » ; fin de l'abattement fiscal de 10 % ; caisses publiques et privées fusionnées ; ni âge ni montant","o","Plus pour les petites pensions, moins pour les autres, sans chiffre");
P("impots","ISF rétabli ; plus de droits de succession pour 90 % des foyers, taux « confiscatoire » au-delà de 100 millions d'euros (10 millions hors ligne directe) ; prélèvements baissés pour tous sauf les 10 % les plus aisés ; revenus fiscaux de chacun publiés chaque année ; TVA +10 points sur le luxe et les aliments très transformés, TVA sociale sur les biens non essentiels ; 267 taxes supprimées","v","Les plus riches paient plus");
P("sante","Mutuelles supprimées au profit d'une sécurité sociale intégrale, avec un plafond annuel de reste à charge selon le revenu ; soins dentaires, psychologue et traitement de la ménopause remboursés intégralement ; fin des dépassements d'honoraires soumise à référendum ; centres de santé départementaux, corps de médecins d'État, obligation d'exercer en zone sous-dotée ; fin de la tarification à l'acte ; un quart à la moitié des postes d'encadrement administratif des hôpitaux supprimés ; EHPAD étatisés ; Doctolib expropriée ; audit sur les vaccinations obligatoires","v","Soins mieux remboursés, médecins mieux répartis");
P("climat","Pas d'objectif de baisse des émissions : le projet juge la France « émetteur mineur » ; 14 réacteurs EPR 2, électrification des derniers usages fossiles ; petites lignes, ferroutage, transports en commun, fin de l'exemption de taxe sur le kérosène des vols intérieurs ; pesticides les plus dangereux interdits en cinq ans ; mais zones à faibles émissions abolies, aides à la rénovation suspendues et exploration pétrolière relancée en Guyane","o","Effets mêlés");
P("agri","Prix planchers garantis, moratoire sur la dette des agriculteur·rices, minimum vital agricole ; aides sur le modèle suisse, plafonnées à 70 000 € par actif ; pesticides cancérogènes de catégorie 1 et perturbateurs endocriniens interdits en cinq ans ; élevages en cage et élevage laitier intensif interdits progressivement ; aliments du bétail produits localement ; ventes en circuit court sans impôt","v","Revenu paysan protégé, moins de pesticides");
P("immigration","Asile à deux niveaux : le second, selon l'origine géographique, soumis à des examens et revu tous les cinq ans ; regroupement familial conditionné ; régularisations selon des « critères objectivables d'intégration », avec des obligations de service ; rétention raccourcie ; fin des tribunaux d'exception aux points d'arrivée","o","Plus de conditions, mais moins de rétention");
P("securite","Police nationale confiée aux communes (hors police judiciaire et maintien de l'ordre) ; BAC et BRAV-M supprimées ; récépissé de contrôle d'identité, matricule obligatoire, interventions enregistrées ; gardes à vue limitées à 24 h ; syndicats de police dissous ; fin de Vigipirate ; radars mobiles limités, fin des limitations de vitesse sur des tronçons « non accidentogènes »","n","");
P("justice","Un « Tribunal populaire » de « droit spécial, rétroactif » jugerait pendant dix ans des faits passés, et un comité de poursuites viserait tous les fonctionnaires ayant participé au maintien de l'ordre sous les trois derniers mandats ; Cour des peuples aux membres élus, contrôle des lois avant leur promulgation supprimé, magistrat·es élu·es et révocables ; peines du casier publiées en ligne ; jurés citoyens partout, fin de l'intime conviction ; harcèlement supprimé comme infraction à part, loi Schiappa abrogée","r","Une justice spéciale et rétroactive, des juges élus");
P("institutions","Référendum d'initiative citoyenne en toutes matières ; mandats révocables et impératifs ; assemblée constituante (deux tiers d'élu·es, un tiers de tiré·es au sort) ; Premier ministre supprimé, 49.3 abrogé ; vote obligatoire ; nouvelles têtes nommées tout de suite au renseignement, à la police, aux parquets et révocation des préfets nommés depuis juillet 2024 ; Paris sous tutelle de l'État pendant trois ans ; sondages interdits un an avant la présidentielle, institut de sondage d'État","o","Plus de démocratie directe, mais l'exécutif reprend la main sur la justice et l'administration");
P("europe","Référendums sur la sortie de l'Union européenne, de l'euro, du Conseil de l'Europe (dont dépend la Cour européenne des droits de l'homme) et de Schengen ; traités de libre-échange bloqués","n","");
P("monde","Référendum sur la sortie de l'OTAN ; entrée dans les BRICS ; arrêt des livraisons d'armes à l'Ukraine ; destitution des familles régnantes du Luxembourg, de Monaco et d'Andorre, avec fermeture de leurs frontières et appropriation de leurs réserves ; objectifs de 300 chars, 300 avions de combat et un million de drones par an","n","");
P("groupes","Nationaliser l'électricité, l'eau, la poste, les télécoms, les autoroutes et MBDA ; exproprier CMA CGM et Doctolib ; les propriétaires de médias « oligarchiques » rétrocéderaient « gratuitement » leurs parts","v","Des services essentiels repris par la collectivité");
P("culture","Toutes les aides à la presse supprimées ; Arcom désignée par les citoyen·nes et pouvant sanctionner la presse écrite ; fin de la publicité sur les radios publiques ; Pass culture supprimé ; intermittence fondue dans l'intérim ; licence globale et médiathèque nationale ; grand plan pour le patrimoine","o","Moins d'aides et plus de contrôle pour la presse");
P("education","Université réellement gratuite ; budgets des universités et de la recherche +30 % ; enseignant·es mieux payé·es, moins d'élèves par classe ; écoles privées absorbées par le public ; fin de Parcoursup ; examen d'entrée en sixième et sélection à l'entrée du lycée ; publication scientifique en langue étrangère interdite sauf autorisation ; éducation à la vie affective et sexuelle (EVARS) supprimée","o","Plus de moyens, plus de sélection");
P("handicap","Politique du handicap reprise par l'État, guichet unique ; IME nationalisés ; dépistage des troubles « dys » ; statut de l'aidant ; suivi psychothérapeutique gratuit pour toute affection sévère ; mais allocation aux adultes handicapés fondue dans un revenu minimal sans montant, et affections contrôlées tous les cinq ans par une commission tirée au sort","o","Plus de services, revenu incertain");
P("famille","Place en crèche opposable ; protection de l'enfance reprise par l'État, fin du placement systématique, prise en charge jusqu'à 25 ans ; mais allocations familiales fondues dans un revenu minimal sans montant, allocation de rentrée scolaire supprimée","o","Plus de services, aides incertaines");
P("jeunesse","RSA dès 18 ans, sans condition de ressources, pour qui quitte le foyer fiscal de ses parents ; université gratuite ; service d'État obligatoire d'un an (militaire) ou de dix-huit mois (civil), proposé par référendum","n","");
P("logement","APL et autres aides au logement supprimées, avec une lutte contre la spéculation et une garantie universelle des loyers ; HLM gérés par l'État, réservés aux plus modestes, bail limité à cinq ans renouvelable une fois ; surtaxe sur les multipropriétaires, amendes pour les logements vides ; moratoire sur MaPrimeRénov'","o","Moins d'aides directes, plus de contraintes sur les propriétaires");
P("services","4 000 maisons de services publics, services de base dans chaque commune de plus de 3 000 habitants, services publics ramenés en centre-ville ; EHPAD et IME étatisés ; mais « baisse des prélèvements obligatoires et des dépenses publiques », plus de 100 organismes et 500 opérateurs fusionnés, temps de travail des collectivités aligné sur le privé","o","Plus de services de proximité, mais moins de dépenses");
P("egalite","Classes de lycée et internats réservés aux femmes pour les filières sélectives ; protections périodiques gratuites, traitement de la ménopause remboursé ; plan contre les violences dans les couples LGBT+ ; mais loi Schiappa abrogée, harcèlement supprimé comme infraction à part, fin de la parité dans les communes de moins de 1 000 habitants","o","Effets mêlés");
P("discrim","Pas de plan contre les discriminations relevé ; l'asile distinguerait les personnes selon leur origine géographique","o","");
P("laicite","Référendum pour choisir entre la loi sur la laïcité et un régime concordataire ; conseil des élus locaux et des cultes","n","");
P("transports","Fin de la concurrence dans le rail, 4 000 km de petites lignes sauvées, ferroutage, transports en commun financés, pass rail renforcé ; autoroutes expropriées ; zones à faibles émissions abolies ; radars mobiles limités","n","");
P("outremer","Référendums d'indépendance proposés à tous les outre-mer ; réforme agraire, par exemple en Martinique ; agriculture vivrière pour l'autosuffisance","n","");
P("commerce","Traités de libre-échange bloqués ; droits de douane écologiques et sociaux, taxe kilométrique aux frontières ; plateformes étrangères (Airbnb, Uber) interdites","n","");
P("tpe","Trois ans sans impôt pour les entreprises nouvelles ; délais de paiement ramenés à 30 jours, garantie de paiement publique ; 267 taxes supprimées, URSSAF simplifiée","v","Moins de charges et de retards de paiement");
P("travail","Prime d'activité supprimée ; allocations chômage dégressives dès la première année ; licenciement « simple avec préavis » proposé par référendum ; syndicalisation obligatoire ; trois mois de chômage après une démission ; statut unique des actifs","o","Moins de protection pour les salarié·es");
P("numerique","« Habeas corpus » numérique ; algorithmes des réseaux sociaux transparents ; logiciels libres dans l'administration ; opérateurs télécoms expropriés ; plateformes étrangères à vocation monopolistique interdites","n","");
P("santenv","Contenants en plastique interdits ; publicité pour les aliments transformés interdite, sel et sucre plafonnés ; produits cancérogènes, pesticides compris, reconnus comme causes de maladies professionnelles ; sols pollués au chlordécone décontaminés","v","Moins d'exposition aux produits nocifs");
P("sport","Statut du sportif de haut niveau ; clubs professionnels en associations, interdits aux acteurs étrangers ; plus de moyens contre le dopage","n","");
P("mer","Fin du chalutage en eaux profondes ; pavillons de complaisance interdits progressivement ; plan mer et plan portuaire","v","Mieux protéger les ressources marines");
P("animaux","Élevages en cage et élevage laitier intensif interdits progressivement ; fin de l'abattage systématique en cas de maladie secondaire","v","Mieux protéger les animaux");
P("territoires","Régions et intercommunalités supprimées ; préfets et départements fusionnés en commissaires de la République contrôlés par des « maisons du peuple » élues ; tirage au sort dans les petites communes sans liste","n","");
P("pompiers","Défense civile renforcée ; drones et bombardiers d'eau contre les incendies","v","Plus de moyens contre les feux");
SETX("branco",{docs:{d:"23 déc. 2026",t:"« La Voie », programme intégral sur ruches.org : 845 mesures en 24 thèmes, lues en entier. Le projet prévoit de faire adopter par référendum, dans les six mois, les principales réformes de la Constitution et des lois.",u:[["La Voie, programme intégral (ruches.org)",PG]]},prog:{s:"complet",t:"« La Voie », programme intégral (ruches.org) : 845 mesures"},ch:["detail","Chiffrage partiel : quelques mesures chiffrées, pas de budget d'ensemble.",PG]});
BUD.branco={none:"Pas de budget d'ensemble. Le projet vise un excédent et une « baisse des prélèvements obligatoires et des dépenses publiques », avec une « purge partielle » de la dette. Il chiffre quelques mesures : une taxe sur les importations des pays qui utilisent du charbon (80 Md€ par an selon lui), la réforme des héritages (5 Md€)."};
DEMO.branco={l:"r",why:"Un « Tribunal populaire » de « droit spécial, rétroactif » jugerait pendant dix ans des faits passés : on pourrait être condamné·e pour un acte qui n'était pas puni quand il a été commis. Un comité de poursuites viserait tous les fonctionnaires ayant participé au maintien de l'ordre sous les trois derniers mandats. Le contrôle des lois par le juge avant leur promulgation serait supprimé, les cours suprêmes fusionnées en une Cour des peuples aux membres élus, et les magistrat·es élu·es et révocables ; la sortie du Conseil de l'Europe, dont dépend la Cour européenne des droits de l'homme, serait soumise à référendum. Le projet prévoit aussi la publication des revenus fiscaux et des peines de chacun, l'interdiction des sondages un an avant la présidentielle, et l'expropriation sans indemnité des propriétaires de médias. À l'inverse : référendum d'initiative citoyenne en toutes matières, récépissé de contrôle d'identité, gardes à vue limitées à 24 h, BAC et BRAV-M supprimées.",u:[["La Voie, programme intégral (ruches.org)",PG]]};
PROFILS.branco={p:"nc",prov:0,why:"Non classable : son programme mêle des mesures de gauche radicale (ISF, héritages confisqués au-delà de 100 millions, nationalisations et expropriations, RSA dès 18 ans, sécurité sociale intégrale) et des mesures qui vont dans l'autre sens (baisse des dépenses publiques, prime d'activité et APL supprimées, chômage dégressif, licenciement simplifié, asile selon l'origine). Il propose une démocratie directe très large, mais aussi une justice spéciale et rétroactive pour juger le passé.",u:PG};
const U=[["La Voie, programme intégral (ruches.org)",PG]];
TH.sante.d.branco={d:{hop:[1,0,"fin de la tarification à l'acte, hôpitaux dirigés par des médecins, rémunérations des soignant·es revues ; un quart à la moitié des postes d'encadrement administratif supprimés"],prox:[1,0,"centres de santé départementaux, corps de médecins d'État, obligation d'exercer en zone sous-dotée, installation régulée"],rac:[1,0,"mutuelles remplacées par une sécurité sociale intégrale avec plafond annuel de reste à charge selon le revenu ; soins dentaires, psychologue et ménopause remboursés intégralement"],prev:[0.5,-0.5,"médecine scolaire itinérante, dépistage des troubles « dys » ; mais éducation à la vie affective et sexuelle supprimée"]},why:"",u:U};
TH.pa.d.branco={d:{smic:[0.5,-1,"Smic à 1 500 € net : environ 30 € de plus par mois, selon notre calcul ; mais la prime d'activité, que touchent beaucoup de salarié·es au Smic, serait supprimée"],med:[0.5,-1,"cotisations sur les salaires et impôts moyens en baisse, sauf pour les 10 % les plus aisés, sans chiffre ; mais APL, chèque énergie, tickets-restaurant et chèques-vacances supprimés"],ret:[0.5,-0.5,"« renforcement des bas revenus », sans montant ; mais fin de l'abattement fiscal de 10 % et pensions selon l'espérance de vie de chaque catégorie"],fam:[1,-1,"RSA dès 18 ans pour les jeunes qui quittent le foyer fiscal des parents ; mais allocation de rentrée scolaire et aides au logement supprimées, allocations familiales fondues dans un revenu minimal sans montant"]},why:"Les aides supprimées sont précises ; ce qui les remplace (revenu minimal universel, garantie des loyers, baisse des prélèvements) n'est pas chiffré.",u:U};
TH.sp.d.branco={d:{eff:[1,-1,"deux fois plus de douanier·es, médecins d'État, garde champêtre dans chaque commune ; mais postes administratifs des hôpitaux réduits d'un quart à la moitié, conseillers d'orientation supprimés"],bud:[1,-1,"universités et recherche +30 % ; mais « baisse des prélèvements obligatoires et des dépenses publiques » et objectif d'excédent"],prox:[1,0,"4 000 maisons de services publics, services de base dans chaque commune de plus de 3 000 habitants, services ramenés en centre-ville"],priv:[1,0,"électricité, eau, poste, télécoms, autoroutes nationalisées ; EHPAD étatisés ; privatisations interdites sans référendum"]},why:"",u:U};
TH.clim.d.branco={d:{obj:[0,-1,"pas d'objectif de baisse des émissions : le projet juge la France « émetteur mineur »"],tra:[1,-1,"petites lignes, ferroutage et cabotage, transports en commun, fin de l'exemption de taxe sur le kérosène des vols intérieurs, redevance poids lourds ; mais zones à faibles émissions abolies et fin des limitations de vitesse sur certains tronçons"],agr:[1,0,"pesticides les plus dangereux interdits en cinq ans, élevages en cage et laitier intensif interdits, aliments du bétail produits localement, aides aux serres chauffées au gaz plafonnées"],eau:[0.5,0,"distribution de l'eau renationalisée"],log:[0.5,-1,"aides réorientées vers l'électrification du chauffage et les rénovations complètes ; mais moratoire sur MaPrimeRénov' et fin des certificats d'économies d'énergie"],ele:[1,-0.5,"14 réacteurs EPR 2, électrification des derniers usages fossiles ; mais exploration pétrolière relancée en Guyane et référendum sur une exploitation en France"]},why:"",u:U};
DEV.branco={l:{pub:[-1,"tribunal spécial rétroactif, revenus fiscaux et peines de chacun publiés, sondages interdits un an avant la présidentielle, Arcom pouvant sanctionner la presse écrite ; mais récépissé de contrôle d'identité, gardes à vue limitées à 24 h, BAC et BRAV-M supprimées"],consc:[0,"référendum entre la loi sur la laïcité et un régime concordataire"],soi:[0,"référendums à options sur les drogues (dépénalisation ou justice d'exception) et sur la prostitution"]},
 e:{droits:[-1,"asile de second niveau selon l'origine géographique, revu tous les cinq ans"],fh:[-1,"loi Schiappa abrogée, harcèlement supprimé comme infraction à part, fin de la parité dans les petites communes ; mais classes réservées aux femmes, protections périodiques gratuites, foyers pour femmes victimes de violences étatisés"],rev:[1,"ISF rétabli, héritages confisqués au-delà de 100 millions, imposition renforcée des 10 % les plus aisés"]},
 f:{prot:[0,"RSA dès 18 ans, revenu minimal universel, sécurité sociale intégrale, crèche opposable ; mais APL, prime d'activité et allocation de rentrée scolaire supprimées, chômage dégressif, licenciement simplifié proposé par référendum"],accueil:[0,"asile à deux niveaux et regroupement familial conditionné ; mais rétention raccourcie et régularisations sous conditions"],asso:[-1,"syndicalisation obligatoire, syndicats de police dissous, réduction d'impôt sur les dons limitée aux associations agréées"]},
 why:"La Voie, programme intégral (845 mesures), lu en entier.",u:U};
})();

/* ===== Jean-Luc Mélenchon : « L'Avenir en commun », 5e édition, 22 chapitres sur melenchon2027.fr, lus en entier le 23 déc. 2026. Aucune note ne change ; faits ajoutés ou précisés. ===== */
(()=>{const A=(o,i,x)=>{o[i]=o[i]+NBW(x)};
const m=POS.monde.melenchon;m[0]=m[0].replace("Sortie du commandement intégré de l'OTAN",NBW("Sortie immédiate du commandement intégré de l'OTAN, puis de l'OTAN elle-même, par étapes ; refus de consacrer 5 % du PIB à la défense, comme le demandent les États-Unis"));
const pa=TH.pa.d.melenchon.d;
A(pa.med,2," ; première tranche d'électricité, de gaz et d'eau gratuite ; aides au logement +10 % ; taxe d'habitation rétablie, calculée selon les revenus, dont 80 % des ménages seraient exonérés");
A(pa.fam,2," ; crédit d'impôt par enfant, montant non précisé ; mais fin du quotient conjugal : un couple marié aux revenus inégaux peut payer plus d'impôt");
const cl=TH.clim.d.melenchon.d;
A(cl.tra,2," ; mais moratoire sur les zones à faibles émissions (ZFE) dans leur forme actuelle");
A(cl.ele,2," ; nouveaux réacteurs EPR2 abandonnés, aucun réacteur prolongé au-delà de 60 ans");
const d=DEMO.melenchon;d.why=d.why.replace("Point discuté",NBW("Il prévoit aussi le vote obligatoire et le vote à 16 ans ; une loi d'amnistie pour des syndicalistes, des Gilets jaunes et des militant·es condamné·es pour leur participation à la vie publique ; l'interdiction des sondages politiques tant que les candidat·es ne sont pas connu·es ; l'élection par le Parlement des présidents de France Télévisions et de Radio France. Point discuté"));
A(DEV.melenchon.l.pub,1," ; mais sondages politiques interdits tant que les candidat·es ne sont pas connu·es");
const x=EXTRA.melenchon.docs;x.t=NBW("L'Avenir en commun, 5e édition (1 069 mesures selon LFI), lu en entier sur son site, ses 22 chapitres ; des plans thématiques, quatre plans d'investissement détaillés (BTP et logement, automobile, textile, restauration de la nature), les accords de coalition avec ses alliés, et un budget 2027 de 24 pages chiffré mesure par mesure.");
})();

/* ===== Jean Lassalle : pas de programme 2027 ni de texte de campagne 2026 sur son site officiel (resistons-france.fr) ; fiche faite sur ses « Propositions pour la France » de 2022 (PDF de 12 pages, 14 rubriques), toujours publiées sur le site, lues en entier le 26 déc. 2026 ===== */
(()=>{const PDF="https://resistons-france.fr/wp-content/uploads/2022/03/Programme-A4-V5-25_02_22.pdf",PG="https://resistons-france.fr/",PC="https://www.pleinchamp.com/actualite/jean-lassalle-agriculteurs-reprenez-vos-reves.-parce-que-les-reves-ca-permet-de-sortir-du-cauchemar",EC="https://lessentieldeleco.fr/10008-que-devient-jean-lassalle/";
Object.assign(SRC,{jlProg22:PDF,jlSite:PG,jlPC:PC,jlEco:EC});
const S="Propositions pour la France, programme de 2022 (resistons-france.fr)",N="Rien dans son programme de 2022";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].lassalle=NBW([x,S,c,w||""])};
P("salaires","Smic porté à 1 400 € net, soit +8 % en 2022 : le Smic net actuel (1 478 € depuis juin 2026) dépasse déjà ce montant ; enseignant·es payé·es au moins 2 181 € ; AESH à temps plein à 1 700 € net","o","Montant de 2022, déjà dépassé par le Smic actuel");
P("retraites","Retraite par répartition maintenue ; âge de départ fixé selon les années cotisées ; pouvoir d'achat des retraité·es protégé de l'inflation dans la Constitution ; retraité·es représenté·es dans les caisses et au Conseil d'orientation des retraites","v","Pensions protégées de l'inflation");
P("impots","ISF rétabli et impôt sur la fortune immobilière supprimé ; TVA sur les carburants baissée de 20 % à 5,5 % ; entreprises installées dans les communes de moins de 15 000 habitants dispensées de taxe foncière et d'impôt sur les sociétés ; taxes supprimées sur les héritages agricoles","v","Plus d'impôt sur les grandes fortunes, moins sur les carburants");
P("sante","Un hôpital à moins de 40 minutes de route partout ; 20 000 lits rouverts ; 100 000 infirmier·es et aides-soignant·es recruté·es ; Sécurité sociale qui rembourse toutes les dépenses de santé, sur le modèle de l'Alsace-Moselle ; ARS remplacées par des directions départementales ; plus de places en médecine, études payées contre six ans dans un désert médical","v","Plus d'accès aux soins");
P("climat","Pas d'objectif de baisse des émissions ; « stopper l'éolien » et interdire les projets refusés par les maires ; développer le solaire et l'énergie de la mer ; centrales nucléaires prolongées de 25 ans, 4e génération et fusion","o","Effets opposés");
P("immigration","Plus de douanier·es et de forces aux frontières contre l'immigration illégale ; « respecter le droit d'asile, droit fondamental »","n","");
P("securite","6 000 gendarmes et policier·es de plus ; 2 000 bureaux de police et de gendarmerie ouverts sur de larges horaires ; conseils de quartier recréés ; réserve communale de volontaires pour aider la police municipale à la demande du maire","v","Plus de moyens et de présence");
P("justice","Médiation développée, avec d'anciens juges, militaires, gendarmes ou cadres ; plus de magistrat·es ; prisons « à taille humaine » construites pour que les peines courtes soient appliquées ; aide juridictionnelle améliorée ; formation des détenu·es avec les entreprises ; cannabis légalisé","v","Plus de moyens pour la justice");
P("education","Enseignant·es payé·es au moins 2 181 €, soit environ 700 € de plus ; bac national rétabli ; moins d'élèves par classe en primaire et en éducation prioritaire ; seconde langue, étrangère ou régionale, dès le primaire ; 500 € par élève et par an pour des voyages et des séjours ; un quart des places en IUT et à l'université pour les bacs pros","v","Plus de moyens pour l'école");
P("logement","Un toit pour chaque personne sans abri ; loi SRU appliquée ; APL augmentées, réforme de 2020 annulée ; loyers encadrés et mieux contrôlés ; location-accession ; priorité aux primo-accédant·es et aux habitant·es face aux logements touristiques","v","Logement plus accessible");
P("handicap","Allocation aux adultes handicapés déconjugalisée ; AESH formé·es, à temps plein à 1 700 € net ; aidant·es revalorisé·es ; maisons départementales du handicap réorganisées pour réduire les délais ; seuils d'âge de la prestation de compensation supprimés","v","Plus de droits et de moyens");
P("jeunesse","RSA ouvert aux jeunes, sous conditions ; prêt étudiant de 20 000 € à taux zéro garanti par l'État ; transports gratuits ou moins chers pour les jeunes ; logements intergénérationnels ; service national universel, militaire ou civil, de septembre à juin","v","Aide les jeunes");
P("services","EDF, les autoroutes et les entreprises de défense renationalisées ; un hôpital à moins de 40 minutes ; écoles, transports et services de santé maintenus ou créés dans les campagnes ; ARS remplacées par des directions départementales","v","Plus de services publics");
P("groupes","Renationalisations (EDF, autoroutes, défense) ; entreprises stratégiques rachetées par la Banque publique d'investissement ; marchés publics des collectivités ouverts d'abord aux PME, avant les multinationales","n","");
P("tpe","Pas de cotisations sociales pour l'embauche des deux premiers salarié·es ; priorité aux PME dans les marchés publics des collectivités ; aide de l'État aux TPE et PME pour embaucher des apprenti·es ; zones franches dans les petites communes","v","Moins de charges pour les petites entreprises");
P("travail","Audit du droit du travail pour « simplifier les règles » ; alternance et filières professionnelles développées","n","");
P("agri","3 Md€ pour les campagnes, « grande cause nationale » ; aides de la PAC redistribuées vers les paysan·nes « qui respectent leur terre et leurs bêtes » ; « ticket paysan » pour les circuits courts ; coopératives rendues aux exploitant·es ; taxes supprimées sur les héritages agricoles","v","Priorité aux petites exploitations");
P("animaux","Défendre la chasse et la pêche traditionnelles ; sortir des directives européennes « Habitats » et « Oiseaux » et de la Convention de Berne, qui protègent les ours, les loups et les lynx","r","Moins de protection pour les espèces sauvages");
P("culture","Argent public orienté vers la création indépendante ; aides aux médias privés conditionnées à l'indépendance de leurs propriétaires ; intermittent·es revalorisé·es ; fonds pour les lieux culturels ouverts aux plus modestes","v","Plus de moyens pour la culture");
P("numerique","Une nouvelle matière et un CAPES pour maîtriser le numérique ; fibre et 4G partout ; recherche publique en libre accès en ligne ; cyberdéfense érigée en 4e armée","n","");
P("territoires","Lois NOTRe et Maptam abrogées ; communes libres de choisir leur intercommunalité, avec leurs compétences et leur autonomie fiscale ; régions remplacées par des « provinces » historiques ; cumul député-maire et sénateur-maire rétabli","n","");
P("mer","Recherche sur les océans et la biodiversité marine ; énergie de la mer (houle, écart de température entre la surface et les grands fonds)","v","Plus de recherche marine");
P("sport","Une Fête des Sports chaque 21 septembre ; temps périscolaires consacrés au sport, à l'art et à la culture","n","");
P("outremer","Aides de l'État au tourisme ultramarin ; eau potable et assainissement assurés ; prévention des ouragans ; inégalités de santé réduites ; commandement des forces des Émirats arabes unis rapatrié à La Réunion","v","Plus d'investissements");
P("commerce","Commission européenne écartée des traités de protection des investissements ; négociation du CETA interrompue ; commerce équitable avec l'Afrique","n","");
P("europe","« Europe des Nations » : toute loi d'origine européenne débattue et votée au Parlement ; coopérations bilatérales au cas par cas ; contribution au budget européen revue ; marges de décision retrouvées sur le budget, la PAC et la directive « Habitats »","n","");
P("monde","Préparer le désengagement de l'OTAN ; engagement des forces dans un conflit décidé par référendum ou par un vote du Parlement ; ventes d'armes contrôlées par le Parlement ; traités de défense avec les anciennes colonies revus ; fin de la supervision du franc CFA par le Trésor ; une garde nationale","n","");
P("institutions","Vote blanc reconnu ; référendum d'initiative citoyenne à 700 000 signatures ; choix entre septennat et quinquennat par référendum ; Cour de justice de la République supprimée, ministres jugés par la justice ordinaire ; régimes sociaux des parlementaires alignés sur le droit commun ; un « Conseil national de la résistance » pour un nouveau contrat social","v","Plus de pouvoir aux citoyen·nes");
["egalite","discrim","famille","santenv","laicite","pompiers"].forEach(t=>P(t,N,"g","Rien à évaluer"));
SETX("lassalle",{statut:"Pas encore candidat déclaré : il a ouvert en juillet 2026 une cagnotte pour financer une éventuelle troisième candidature, et disait le 8 octobre 2026 ne pas avoir pris sa décision",
 docs:{d:"26 déc. 2026",t:"Pas de programme 2027 ni de texte de campagne 2026 sur son site officiel, resistons-france.fr. Comme pour les autres, la fiche reprend son programme précédent : les « Propositions pour la France » de 2022 (12 pages, 14 rubriques), toujours publiées sur le site et lues en entier. Elle sera refaite s'il publie un programme 2027.",u:[["Propositions pour la France, 2022 (PDF)",PDF],["Site officiel (resistons-france.fr)",PG]]},
 prog:{s:"aucun",t:"Pas de programme 2027 ; son programme de 2022 est toujours publié sur resistons-france.fr",u:PDF}});
FX("lassalle","src",s=>(s||[]).filter(x=>x[1]!==SRC.liste).concat([["Propositions pour la France, 2022 (resistons-france.fr)",PDF],["Pas encore décidé, 8 oct. 2026 (Pleinchamp)",PC],["Sa cagnotte, ouverte en juillet 2026 (L'Essentiel de l'éco)",EC]]));
BUD.lassalle={none:"Pas de chiffrage d'ensemble. Programme de 2022 : un « audit citoyen de la dette », l'ISF rétabli, 3 Md€ pour les campagnes, sans budget complet."};
DEMO.lassalle={l:"v",why:"Programme de 2022 : vote blanc reconnu ; référendum d'initiative citoyenne à 700 000 signatures ; ministres jugés par la justice ordinaire, Cour de justice de la République supprimée ; toute loi d'origine européenne votée au Parlement ; engagement militaire décidé par référendum ou par le Parlement ; ventes d'armes contrôlées par le Parlement. Aucune mesure relevée qui affaiblit un contre-pouvoir.",u:[["Propositions pour la France, 2022",PDF]]};
PROFILS.lassalle={p:"nc",why:"Non classable : son programme de 2022 mêle des mesures de gauche (ISF rétabli, renationalisations, Sécurité sociale qui rembourse tout) et des positions rurales et souverainistes (chasse, sortie des protections européennes des loups et des ours, désengagement de l'OTAN, « Europe des Nations »).",u:PDF};
const U=[["Propositions pour la France, 2022",PDF]],W="Notes calculées sur son programme de 2022, faute de programme 2027 : elles seront refaites.";
TH.sante.d.lassalle={d:{hop:[1,0,"un hôpital à moins de 40 minutes partout, 20 000 lits rouverts avec leurs soignant·es, 100 000 infirmier·es et aides-soignant·es"],prox:[1,0,"plus de places en médecine réparties sur le territoire, études payées contre six ans dans un désert médical"],rac:[1,0,"Sécurité sociale qui rembourse toutes les dépenses de santé, sur le modèle du régime d'Alsace-Moselle"],prev:[1,0,"repérage des troubles dès la maternelle, suivi psychologique des élèves harcelés, unité de gestion des crises sanitaires"]},why:W,u:U};
TH.pa.d.lassalle={d:{smic:[0.5,0,"Smic à 1 400 € net, montant de 2022 déjà dépassé : rien de plus aujourd'hui ; TVA sur les carburants de 20 % à 5,5 % : gain sans montant pour ce foyer"],med:[0.5,0,"TVA sur les carburants de 20 % à 5,5 % : gain sans montant pour ce foyer"],ret:[0.5,0,"pensions protégées de l'inflation, ce qui ne les augmente pas ; TVA sur les carburants de 20 % à 5,5 %"],fam:[0.5,0,"TVA sur les carburants de 20 % à 5,5 % ; APL augmentées, sans montant"]},why:W,u:U};
TH.sp.d.lassalle={d:{eff:[1,0,"100 000 infirmier·es et aides-soignant·es, 6 000 gendarmes et policier·es, plus de magistrat·es"],bud:[1,0,"enseignant·es payé·es au moins 2 181 €, 3 Md€ pour les campagnes, 20 000 lits rouverts ; aucune économie annoncée"],prox:[1,0,"un hôpital à moins de 40 minutes, 2 000 bureaux de police et de gendarmerie, écoles et services de santé maintenus dans les campagnes"],priv:[1,0,"EDF, les autoroutes et les entreprises de défense renationalisées"]},why:W,u:U};
TH.clim.d.lassalle={d:{obj:[0,0,"pas d'objectif de baisse des émissions"],tra:[0.5,0,"transports gratuits ou moins chers pour les jeunes seulement (compte moitié) ; la baisse de la TVA sur les carburants ne compte pas : les baisses de prix de l'énergie sont hors grille"],agr:[0.5,0,"aides de la PAC vers les paysan·nes « qui respectent leur terre et leurs bêtes », circuits courts dans les cantines ; mais aucune mesure sur les engrais ni les pesticides (compte moitié)"],eau:[0,-1,"sortir des directives européennes « Habitats » et « Oiseaux » et de la Convention de Berne, qui protègent la nature"],log:[0,0,"pas de mesure"],ele:[1,-1,"solaire et énergie de la mer développés ; mais « stopper l'éolien »"]},why:W+" Le nucléaire prolongé de 25 ans ne compte ni pour ni contre.",u:U};
DEV.lassalle={l:{pub:[0,"pas de mesure relevée"],consc:[0,"pas de mesure"],soi:[1,"cannabis légalisé, vente strictement encadrée"]},
 e:{droits:[0,"« respecter le droit d'asile », sans mesure nouvelle"],fh:[0,"pas de mesure"],rev:[1,"ISF rétabli, Smic augmenté"]},
 f:{prot:[1,"Sécurité sociale qui rembourse tout, RSA ouvert aux jeunes, allocation aux adultes handicapés déconjugalisée"],accueil:[1,"un toit pour chaque personne sans abri"],asso:[0,"pas de mesure pour les associations"]},
 why:W,u:U};
/* Comparatifs : institutions, Smic, impôt sur la fortune */
{const Wd=DEMOP.who,f=t=>Wd.find(r=>r[0]===t),add=(t,x)=>{const r=f(t);if(r&&!r[1].some(e=>e[0]==="lassalle")){r[1].push(["lassalle",x]);NBW(r[1])}};
 add("Le pouvoir de décider des citoyen·nes","référendum d'initiative citoyenne à 700 000 signatures (2022)");
 add("Le président","septennat ou quinquennat, choisi par référendum (2022)");}
{const s=F12("smic");if(s&&s.cmp&&!s.cmp.some(r=>r[0]==="lassalle"))s.cmp.push(NBW(["lassalle","Smic à 1 400 € net (2022)","Soit +8 % à l'époque ; le Smic net actuel, 1 478 € depuis juin 2026, dépasse déjà ce montant."]));}
{const s=F12("fortune");if(s&&s.cmp&&!s.cmp.some(r=>r[0]==="lassalle")){s.cmp.push(NBW(["lassalle","Rétablir l'ISF (2022)","Et supprimer l'impôt sur la fortune immobilière qui l'a remplacé."]));if(s.who&&!s.who.includes("lassalle"))s.who.push("lassalle");s.carry=Object.assign(s.carry||{},{lassalle:1})}}
})();
/* Cohérence de la grille climat : les baisses de prix de l'énergie ne comptent pas (Lalanne, Mélenchon) */
(()=>{const l=TH.clim.d.lalanne&&TH.clim.d.lalanne.d;if(l)l.tra=[1,0,NBW("transports publics gratuits ; la baisse « radicale » des taxes sur les carburants ne compte pas : les baisses de prix de l'énergie sont hors grille")];
const m=TH.clim.d.melenchon&&TH.clim.d.melenchon.d;if(m)m.tra[2]=m.tra[2].replace(/ ; mais moratoire sur les zones à faibles émissions \(ZFE\) dans leur forme actuelle/,"");})();

/* ===== Mira Markovic : pas de programme présidentiel sur parti-animaliste.fr ; fiche faite sur le communiqué de candidature (2 oct. 2026) et le programme national du Parti animaliste (2022, 14 rubriques), lus en entier le 26 déc. 2026 ===== */
(()=>{const PG="https://parti-animaliste.fr/programme-legislatives",PDF="https://parti-animaliste.fr/wp-content/uploads/2022/03/programme-national-2022.pdf",CAND="https://parti-animaliste.fr/news/communique-de-presse/mira-markovic-representera-le-parti-animaliste-a-la-presidentielle",PRES="https://parti-animaliste.fr/mira-markovic-2027";
Object.assign(SRC,{paProg:PG,paPdf:PDF,paCand:CAND,paPres:PRES});
const S="Programme national du Parti animaliste (2022) et communiqué de candidature (2 oct. 2026), parti-animaliste.fr",N="Rien dans le programme national du Parti animaliste";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].markovic=NBW([x,S,c,w||""])};
P("animaux","Un ministère indépendant de la Condition animale ; une Charte de la protection animale adossée à la Constitution ; fin de l'élevage intensif et industriel en 2027 ; chasse, pêche de loisir, corrida, combats de coqs, cirques avec animaux et courses hippiques professionnelles interdits ; fin de la pêche industrielle (navires de plus de 12 m) ; abattage sans étourdissement et fourrure interdits","v","Protège beaucoup plus les animaux");
P("agri","Fin de l'élevage intensif et industriel en 2027, éleveur·ses accompagné·es (dette rachetée par l'État, prêts à taux zéro, accès aux terres) ; subventions réorientées vers l'agriculture végétale ; aides publiques réservées aux exploitations sans pesticides ; prix planchers dans la commande publique pour les filières végétales ; production et consommation de produits animaux réduites de moitié en cinq ans","o","Transforme l'agriculture, avec des aides à la reconversion");
P("climat","Pas d'objectif chiffré de baisse des émissions ; élevage intensif arrêté et produits animaux réduits de moitié en cinq ans ; 10 % des terres et 30 % des mers laissées en libre évolution ; mais référendum local obligatoire pour toute éolienne à moins de 5 km des habitations, et droit de veto des maires","o","Effets opposés");
P("santenv","Pesticides interdits à moins d'un kilomètre des habitations ; aides agricoles réservées aux exploitations sans pesticides ; zones à faible exposition aux ondes ; fin de l'élevage intensif pour limiter les maladies venues des animaux et la résistance aux antibiotiques","v","Moins d'exposition aux pesticides");
P("sante","Approche « une seule santé » contre les pandémies : fin de l'élevage intensif et du commerce d'animaux sauvages ; un rendez-vous par an chez un·e nutritionniste remboursé à 100 % ; 5 % des études de santé consacrées à la nutrition ; rien sur l'hôpital ni sur les déserts médicaux","o","De la prévention, rien pour l'accès aux soins");
P("impots","TVA à 0 % sur les fruits, légumes, céréales et légumineuses ; TVA à 20 % sur les aliments d'origine animale (5,5 % aujourd'hui pour la plupart) et à 30 % sur le cuir, la laine ou les cosmétiques d'origine animale ; animaux de compagnie comptés dans le quotient familial ; crédit d'impôt pour le bénévolat","o","Moins de TVA sur les végétaux, plus sur les produits animaux");
P("education","Respect des animaux et éthologie dans tous les programmes ; cours de cuisine végétale du CP au bac ; dissection interdite ; éducation civique avec un fort coefficient à tous les examens","n","");
P("famille","Animaux de compagnie comptés dans le quotient familial ; un jour de congé pour le deuil d'un animal ; garde des animaux fixée par le juge en cas de séparation ; animaux admis dans les EHPAD et les hébergements d'urgence ; transport gratuit des chiens et des chats","n","");
P("securite","Armes à feu interdites aux particuliers, sauf missions de sécurité publique ; unités de police et de gendarmerie pour la protection animale dans chaque département ; fichier croisant les condamnations pour violences envers les animaux et envers les humains","n","");
P("justice","Parquets spécialisés dans les infractions envers les animaux dans chaque tribunal ; toutes ces infractions deviennent des délits ; associations de protection animale partie civile pour toutes les infractions ; fichier des auteur·ices d'infractions ouvert aux associations habilitées","o","Plus de poursuites ; un fichier ouvert à des associations");
P("institutions","Référendum d'initiative citoyenne législatif et abrogatoire « en toutes matières », à un million de signatures ; vote blanc compté ; proportionnelle aux législatives ; lanceur·ses d'alerte protégé·es ; CADA dotée d'un pouvoir de sanction ; référendum sur les grands choix énergétiques ; parlementaires autorisé·es à visiter sans prévenir élevages, abattoirs et laboratoires","v","Plus de pouvoir aux citoyen·nes");
P("europe","Porter dans l'Union européenne la fin de l'élevage intensif et de la pêche industrielle ; protection animale inscrite comme valeur fondamentale dans les traités, sans exception pour les rites religieux ou les traditions","n","");
P("monde","Exiger la fin de la chasse à la baleine et aux dauphins dans les relations diplomatiques (Japon, îles Féroé) ; trophées de chasse et fourrure interdits à l'importation","n","");
P("commerce","Clauses miroirs : importation interdite des produits issus de pratiques interdites en France (élevage intensif, pêche industrielle, gavage, fourrure) ; produits importés d'élevages intensifs taxés","n","");
P("tpe","Deux ans d'exonération de charges pour les entreprises qui créent des produits végétaux ; TVA à 0 % pour les produits 100 % recyclés fabriqués en France","n","");
P("logement","Espaces verts égaux au quart de l'emprise au sol pour chaque construction neuve de trois étages ou plus, avec toitures végétalisées et nichoirs","n","");
P("territoires","Un « Conseil des résidents animaux » dans chaque commune de plus de 5 000 habitants ; référendum local pour les antennes relais et les éoliennes à moins de 5 km des habitations ; lutte contre l'étalement urbain","n","");
P("mer","Fin de la pêche industrielle d'ici 2027 (navires de plus de 12 m) ; 30 % des mers françaises laissées en libre évolution ; étourdissement obligatoire des poissons ; moratoire sur les nouveaux élevages de poissons ; plan contre les déchets en mer","v","Protège les océans");
P("culture","Corrida, combats de coqs, cirques avec animaux, delphinariums et courses hippiques professionnelles interdits ; zoos transformés en refuges","n","");
P("sport","Chasse, pêche de loisir et courses hippiques professionnelles interdites","n","");
P("laicite","Abattage sans étourdissement interdit, ce qui vise l'abattage rituel ; références aux rites religieux retirées de l'article des traités européens sur les animaux","o","Débattu : liberté de culte");
P("outremer","30 % de la Guyane laissée en libre évolution, sans activité humaine","n","");
P("pompiers","Animaux intégrés aux plans de secours ORSEC (communiqué de candidature, 2026)","n","");
["salaires","retraites","immigration","travail","services","groupes","numerique","egalite","discrim","handicap","jeunesse"].forEach(t=>P(t,N,"g","Rien à évaluer"));
SETX("markovic",{statut:"Candidate désignée par le Parti animaliste le 2 octobre 2026 ; elle cherche ses 500 parrainages",
 parcours:"Cofondatrice du Parti animaliste en 2016 et membre de son bureau national ; psychologue pendant plus de 17 ans ; conseillère de Paris de 2014 à 2020, présentée par son parti comme la première élue de France à porter une politique explicitement animaliste. Elle a dirigé la campagne des municipales 2026 du parti.",
 docs:{d:"26 déc. 2026",t:"Pas de programme présidentiel sur parti-animaliste.fr : la page de sa candidature appelle aux parrainages. Le parti se dit « transpartisan et monothématique ». La fiche reprend son communiqué de candidature (2 oct. 2026) et le programme national du parti (2022, 14 rubriques), toujours publié et lu en entier.",u:[["Programme national, 2022",PG],["Communiqué de candidature, 2 oct. 2026",CAND],["Page de campagne",PRES]]},
 prog:{s:"aucun",t:"Pas de programme présidentiel ; le programme national du Parti animaliste (2022) est toujours publié",u:PG}});
FX("markovic","src",s=>(s||[]).filter(x=>x[1]!==SRC.liste).concat([["Programme national du Parti animaliste, 2022",PG],["Communiqué de candidature, 2 oct. 2026",CAND]]));
BUD.markovic={none:"Pas de chiffrage. Recettes : TVA à 20 % sur les aliments d'origine animale et à 30 % sur les produits animaux non alimentaires. Dépenses : un ministère de la Condition animale, la reconversion des éleveur·ses (dette rachetée par l'État), des fonds pour les animaux saisis et la stérilisation, sans montant."};
DEMO.markovic={l:"v",why:"Référendum d'initiative citoyenne « en toutes matières » à un million de signatures ; vote blanc compté ; proportionnelle ; lanceur·ses d'alerte protégé·es ; CADA dotée d'un pouvoir de sanction. Aucune mesure relevée qui affaiblit un contre-pouvoir. Point discuté : un fichier des auteur·ices d'infractions envers les animaux serait ouvert à des associations habilitées.",u:[["Programme national, 2022",PG]]};
PROFILS.markovic={p:"nc",why:"Non classable : le Parti animaliste se dit « transpartisan et monothématique ». Son programme porte sur la condition animale et ne dit rien des salaires, des retraites ni de l'immigration.",u:PG};
const U=[["Programme national, 2022",PG]],W="Pas de programme présidentiel : notes calculées sur le programme national du parti (2022).";
TH.sante.d.markovic={d:{hop:[0,0,"pas de mesure"],prox:[0,0,"pas de mesure"],rac:[0.5,0,"un rendez-vous par an chez un·e nutritionniste remboursé à 100 % (compte moitié : un seul acte)"],prev:[1,0,"pesticides interdits à moins d'un kilomètre des habitations, fin de l'élevage intensif contre les maladies venues des animaux, nutrition enseignée aux soignant·es"]},why:W,u:U};
TH.pa.d.markovic={d:{smic:[0.5,-0.5,"TVA à 0 % sur les fruits, légumes et céréales, mais à 20 % sur la viande, le lait et les œufs : gain ou perte selon ce que mange le foyer, sans montant"],med:[0.5,-0.5,"même effet des changements de TVA, selon ce que mange le foyer"],ret:[0.5,-0.5,"même effet des changements de TVA, selon ce que mange le foyer"],fam:[0.5,-0.5,"même effet des changements de TVA ; animaux de compagnie comptés dans le quotient familial, sans barème"]},why:W,u:U};
TH.sp.d.markovic={d:{eff:[0.5,0,"unités de police et de gendarmerie et parquets spécialisés pour la protection animale"],bud:[0,0,"un ministère indépendant de la Condition animale, sans montant"],prox:[0,0,"pas de mesure"],priv:[0,0,"pas de mesure"]},why:W,u:U};
TH.clim.d.markovic={d:{obj:[0,0,"pas d'objectif de baisse des émissions"],tra:[0,0,"pas de mesure"],agr:[1,0,"fin de l'élevage intensif et industriel en 2027, produits animaux réduits de moitié en cinq ans, subventions vers l'agriculture végétale"],eau:[1,0,"10 % des terres et 30 % des mers en libre évolution, pesticides interdits près des habitations, aides réservées aux exploitations sans pesticides, fin de la pêche industrielle"],log:[0,0,"pas de mesure"],ele:[0,-0.5,"un frein, pas un arrêt des aides (compte moitié) : référendum local obligatoire pour toute éolienne à moins de 5 km des habitations, veto des maires, éoliennes interdites près des zones laissées en libre évolution"]},why:W,u:U};
DEV.markovic={l:{pub:[0,"lanceur·ses d'alerte protégé·es, accès aux documents administratifs renforcé ; mais fichier des auteur·ices d'infractions envers les animaux ouvert à des associations, chasse, pêche de loisir et armes à feu interdites aux particuliers"],consc:[-1,"abattage sans étourdissement interdit, ce qui vise l'abattage rituel"],soi:[0,"pas de mesure"]},
 e:{droits:[0,"pas de mesure"],fh:[0,"pas de mesure"],rev:[0,"TVA à 0 % sur les végétaux mais à 20 % sur les produits animaux : effet selon l'alimentation"]},
 f:{prot:[0,"pas de mesure, sauf un rendez-vous de nutrition remboursé"],accueil:[0,"animaux admis dans les hébergements d'urgence, pensions pour les animaux des personnes sans abri : aide à l'accès aux droits, sans mesure de logement"],asso:[1,"associations de protection animale partie civile, dons déductibles, legs exonérés, crédit d'impôt pour le bénévolat"]},
 why:W,u:U};
{const Wd=DEMOP.who,f=t=>Wd.find(r=>r[0]===t),add=(t,x)=>{const r=f(t);if(r&&!r[1].some(e=>e[0]==="markovic")){r[1].push(["markovic",x]);NBW(r[1])}};
 add("Le pouvoir de décider des citoyen·nes","référendum d'initiative citoyenne en toutes matières, à un million de signatures");
 add("Le mode de scrutin des député·es","proportionnelle");}
{const s=F12("smic");if(s&&s.cmp&&!s.cmp.some(r=>r[0]==="markovic"))s.cmp.push(NBW(["markovic","Pas de mesure sur le Smic","Le Parti animaliste se dit « monothématique »."]));}
})();

/* ===== Antoine Mikolajczak : « L'essentiel », programme synthétique d'Équinoxe (nov. 2026, 52 pages, 12 mesures), lu en entier le 26 déc. 2026 sur le PDF officiel ; biographie officielle sur parti-equinoxe.fr ===== */
(()=>{const PG="https://parti-equinoxe.fr/programme-2027/",BIO="https://parti-equinoxe.fr/qui-est-antoine-mikolajczak/";
Object.assign(SRC,{eqProg:PG,eqBio:BIO});
const S="« L'essentiel », programme synthétique d'Équinoxe (novembre 2026), parti-equinoxe.fr",N="Rien dans « L'essentiel » : le parti l'annonce pour son programme complet";
const P=(t,x,c,w)=>{POS[t]=POS[t]||{};POS[t].mikolajczak=NBW([x,S,c,w||""])};
P("institutions","Président·e élu·e au jugement majoritaire pour un seul mandat de sept ans, recentré·e sur un rôle de garant des institutions ; gouvernement investi par un vote de confiance de l'Assemblée sur un programme publié à l'avance ; motion de censure « constructive », qui doit désigner une majorité de remplacement ; Assemblée élue avec deux voix par électeur·ice : 350 député·es de circonscription et 227 à la proportionnelle nationale ; sièges tirés au sort en proportion du vote blanc ; Sénat tiré au sort parmi les élu·es locaux, à parité ; deux mandats au plus pour une même fonction (sauf maires des petites communes)","v","Pouvoir plus partagé, moins présidentiel");
P("climat","Contribution carbone sur le carburant, le fioul et le gaz, d'au moins 100 € la tonne en 2030, sur une trajectoire fixée démocratiquement ; recettes rendues en totalité : 80 % en revenu carbone mensuel, 20 % pour une Caisse nationale de la transition énergétique (prêts à taux zéro pour l'isolation, les pompes à chaleur, les bornes) ; taxe carbone aux frontières ; écoscore obligatoire ; Chambre citoyenne de 150 personnes tirées au sort, avec un droit de veto sur les lois contraires à la trajectoire écologique","v","Baisse des émissions, recettes rendues aux ménages");
P("impots","Contribution carbone redistribuée (environ 75 € par mois et par personne, plus un complément pour les ménages modestes et ruraux) ; une taxe Territoire, unique et progressive, remplace la taxe d'habitation et la taxe foncière, payée par chaque habitant·e selon ses moyens ; taxe « santé » sur les produits gras, salés, sucrés, alcoolisés et ultra-transformés ; prix minimum de 0,50 € pour 10 grammes d'alcool pur","o","Nouvelles taxes, recettes carbone rendues");
P("transports","Carburant taxé selon ses émissions (environ 13,50 € de plus pour un plein de 45 litres, compensés par le revenu carbone ; billet de train inchangé) ; une gare connectée dans chaque « pays » d'ici 2040 ; prêts à taux zéro pour les bornes de recharge","o","Carburant plus cher, compensé par le revenu carbone");
P("territoires","Départements et intercommunalités remplacés par environ 350 « pays », dessinés en trois ans par une Assise des territoires (citoyen·nes tiré·es au sort, élu·es, expert·es) ; un seul échelon responsable par compétence ; communes libres de s'associer ; dotations de l'État fondues en une dotation unique ; péréquation renforcée entre territoires riches et pauvres ; d'ici 2040, chaque « pays » a un réseau hospitalier et d'urgence, une gare et un pôle universitaire","n","");
P("sante","Installation des médecins libéraux conditionnée aux besoins de chaque territoire ; contrat d'engagement de service public par défaut pour les étudiant·es en médecine (payé·es pendant leurs études, puis exercice en zone sous-dotée ou à l'hôpital public), avec droit de le refuser ; médicobus triplés ; consultations dans les hôpitaux de proximité et les Ehpad ; nouvelles facultés de médecine en zones sous-dotées ; tâches confiées aux infirmier·es, pharmacien·nes et kinés ; un Défenseur de la santé ; publicité interdite pour les aliments trop gras, salés, sucrés ou ultra-transformés ; « L'alcool est dangereux pour la santé » sur les étiquettes","v","Plus de médecins là où il en manque, plus de prévention");
P("santenv","Recommandations de l'Anses et interdictions européennes sur les pesticides respectées en France, fin des dérogations d'urgence ; un Défenseur de la santé peut suspendre des projets aux effets sanitaires mal évalués (par exemple de grands travaux autoroutiers) ; marchés publics attribués selon l'impact sur la santé et l'environnement","v","Moins de pesticides, projets contrôlés");
P("agri","Alimentation durable inscrite dans la Constitution ; expérimentations de sécurité sociale de l'alimentation poursuivies ; foncier agricole en agroécologie sécurisé, installation de fermes aidée ; filières clés protégées des produits hors normes (clause de sauvegarde) ; prix minimum d'importation par des droits de douane calés sur les coûts de production européens ; formations agricoles tournées vers l'agroécologie ; marges de la grande distribution rendues publiques, encadrées sur le bio et le local","v","Protège la production française");
P("commerce","Défense commerciale de l'Union européenne plus réactive ; clauses de sauvegarde sanitaires, sociales et environnementales pour entrer sur le marché européen ; traités de libre-échange suspendus ou renégociés au cas par cas ; taxe carbone aux frontières","n","");
P("tpe","Commande publique plus accessible aux PME locales (démarches simplifiées, garanties Bpifrance pour les groupements) ; crédit facilité pour les PME industrielles écologiques et stratégiques ; impôts et normes sur les équipements fixés pour plusieurs années ; codes juridiques simplifiés","n","");
P("groupes","Aides publiques aux entreprises sous conditions : pas de condamnation pour atteinte à l'environnement ou fraude fiscale, activité en France, puis objectifs d'emploi à tenir ; contrôle des investissements étrangers étendu au numérique, à l'agroalimentaire et aux médias ; commande publique orientée vers la souveraineté (défense, énergie, numérique)","n","");
P("services","Démarches pré-remplies ; aides sociales regroupées dans un organisme unique et versées automatiquement quand c'est possible ; guichets France Services et accompagnement par téléphone ; d'ici 2040, hôpital, gare et pôle universitaire dans chaque « pays » ; bâtiments publics (mairies, bibliothèques, maisons de quartier) ouverts gratuitement comme lieux de rencontre","v","Plus de services près de chez soi");
P("education","Voies technologiques et professionnelles valorisées, apprentissage soutenu (CAP, bac pro) ; capacités de formation multipliées dans les secteurs vitaux ; socle commun sur les transitions (économie circulaire, santé environnementale, éducation civique, intelligence artificielle) ; une « heure du territoire » au collège et au lycée ; éducation à l'alimentation et jardins pédagogiques à l'école primaire ; plus de mouvement dans la journée des élèves","n","");
P("travail","Reconversion des salarié·es des secteurs en déclin accompagnée ; validation des acquis de l'expérience facilitée ; conditions de travail renvoyées au programme complet","n","");
P("retraites","Pénibilité des métiers des secteurs vitaux et stratégiques mieux prise en compte ; une réforme de simplification des retraites annoncée, sans détail","n","");
P("logement","Logement confié aux « pays » ; habitat partagé (logements inclusifs, colocations entre générations) facilité ; prêts à taux zéro pour l'isolation et les pompes à chaleur ; l'accès au logement est renvoyé au programme complet","n","");
P("famille","Revenu carbone versé par personne, enfants compris (environ 300 € par mois pour un couple avec deux enfants, avant la hausse des prix) ; compagnons d'intelligence artificielle soumis à l'autorisation des parents avant 16 ans","n","");
P("numerique","Régulation européenne des plateformes : algorithmes opaques, captation de l'attention, interfaces trompeuses, robots conversationnels ; compagnons d'intelligence artificielle soumis à l'autorisation des parents avant 16 ans ; commande publique souveraine dans le numérique","n","");
P("jeunesse","Apprentissage et orientation vers les métiers manuels et techniques ; service civique et bénévolat valorisés ; compagnons d'intelligence artificielle soumis à l'autorisation des parents avant 16 ans","n","");
P("culture","Bibliothèques, maisons de quartier et autres bâtiments publics ouverts gratuitement aux associations et aux habitant·es ; contrôle des investissements étrangers étendu aux médias","n","");
P("sport","Activité physique sur prescription pour les seniors ; enfants moins assis à l'école ; « prescription sociale » vers les associations sportives et culturelles contre l'isolement","n","");
P("handicap","Seule mention : accompagnement des personnes en situation de handicap dans les guichets France Services","n","");
P("egalite","Parité au Sénat tiré au sort et dans les assemblées de « pays » ; violences sexistes et sexuelles renvoyées au programme complet","n","");
P("justice","Magistrat·es du parquet rendu·es complètement indépendant·es du ministère de la Justice ; atteintes graves à la probité des élu·es (corruption, détournement de fonds, prise illégale d'intérêts) punies notamment d'inéligibilité définitive, par des juridictions spécialisées ; Haute Autorité pour la transparence de la vie publique renforcée","v","Justice plus indépendante du gouvernement");
P("europe","Défense commerciale de l'Union européenne plus réactive ; relocalisation industrielle coordonnée à l'échelle européenne pour les secteurs stratégiques (semi-conducteurs, batteries, chimie…) ; régulation européenne des plateformes numériques","n","");
P("outremer","Rien, sinon que la carte des « pays » reste à préciser pour les outre-mer","g","Rien à évaluer");
["salaires","immigration","discrim","securite","monde","mer","laicite","animaux","pompiers"].forEach(t=>P(t,N,"g","Rien à évaluer"));
SETX("mikolajczak",{statut:"Candidat désigné en avril 2026 par les adhérent·es d'Équinoxe, au jugement majoritaire",
 parcours:"Ingénieur diplômé de l'ICAM de Lille, 28 ans, élevé dans une famille ouvrière de Picardie. Il a monté pendant cinq ans des projets locaux d'énergies renouvelables avec des élu·es, des agriculteur·ices et des habitant·es. Membre d'Équinoxe (parti créé en 2021) depuis les européennes de 2024, d'abord organisateur d'actions de terrain, puis responsable du groupe local du 5e arrondissement de Paris ; candidat aux municipales de 2026. Sa biographie officielle ne mentionne aucun mandat.",
 docs:{d:"26 déc. 2026",t:"« L'essentiel », programme synthétique publié par Équinoxe en novembre 2026 (52 pages, 12 mesures sur trois priorités : décider collectivement, produire en France, vivre en bonne santé), lu en entier. Le parti annonce un programme complet, un chiffrage sur cinq ans et des cahiers thématiques ; il y renvoie les violences sexistes et sexuelles, les discriminations, le logement, le pouvoir d'achat, les conditions de travail et l'immigration.",u:[["Programme 2027, « L'essentiel »",PG],["Biographie du candidat",BIO]]},
 prog:{s:"partiel",t:"« L'essentiel » : 12 mesures (novembre 2026) ; programme complet et chiffrage annoncés",u:PG}});
FX("mikolajczak","src",s=>(s||[]).filter(x=>x[1]!==SRC.liste&&x[1]!==SRC.mikoV).concat([["Programme 2027, « L'essentiel » (Équinoxe)",PG],["Biographie du candidat (Équinoxe)",BIO]]));
BUD.mikolajczak={none:"Pas encore de chiffrage : le parti annonce un chiffrage sur cinq ans. Les recettes de la contribution carbone sont rendues en totalité : 80 % reviennent aux ménages, 20 % financent des prêts à taux zéro. Dépenses annoncées sans montant : contrat de service public payé à tous les étudiant·es en médecine qui le gardent, médicobus triplés, nouvelles facultés, hôpital, gare et pôle universitaire dans chaque « pays » d'ici 2040."};
DEMO.mikolajczak={l:"v",why:"Président·e élu·e au jugement majoritaire pour un seul mandat de sept ans, avec moins de pouvoirs ; gouvernement investi par l'Assemblée ; 227 député·es sur 577 à la proportionnelle ; deux mandats au plus pour une même fonction ; parquet indépendant du ministère de la Justice ; Haute Autorité pour la transparence renforcée. Point discuté : une Chambre de 150 citoyen·nes tiré·es au sort pourrait bloquer une loi votée contraire à la trajectoire écologique, à condition de proposer une autre solution ; le Parlement garde le pouvoir de voter et d'adapter les lois.",u:[["« L'essentiel », chapitres 1 et 2",PG]]};
PROFILS.mikolajczak={p:"nc",why:"Non classable pour l'instant : le parti se présente comme une candidature indépendante, et « L'essentiel » renvoie les salaires, le pouvoir d'achat, les retraites et l'immigration à son programme complet.",u:PG};
const U=[["« L'essentiel », novembre 2026",PG]],W="Notes calculées sur « L'essentiel » (12 mesures) : le programme complet annoncé pourra les changer.";
TH.sante.d.mikolajczak={d:{hop:[1,0,"d'ici 2040, un réseau hospitalier et d'urgence dans chaque « pays » ; consultations de médecine générale dans les hôpitaux de proximité et les Ehpad des zones sous-dotées"],prox:[1,0,"installation des médecins libéraux conditionnée aux besoins, contrat de service public par défaut pour les étudiant·es en médecine, médicobus triplés, nouvelles facultés en zones sous-dotées"],rac:[0,0,"rien sur les remboursements ; le bilan de prévention, déjà gratuit, est mieux mis en avant"],prev:[1,0,"Défenseur de la santé, fin des dérogations sur les pesticides, publicité interdite pour la malbouffe, prix minimum de l'alcool, santé mentale dans les bilans de prévention"]},why:W,u:U};
TH.pa.d.mikolajczak={d:{smic:[0.5,-0.5,"revenu carbone d'environ 75 € par mois, plus un complément pour les ménages modestes, contre des prix en hausse d'environ 3 % : le parti dit les ménages modestes gagnants, sans chiffrer le gain net ; mais la taxe Territoire ferait payer les locataires, exonéré·es depuis la fin de la taxe d'habitation, sans barème publié"],med:[0.5,-0.5,"revenu carbone d'environ 75 € par mois : gain net seulement si elle émet moins que la moyenne ; taxe Territoire progressive sans barème publié"],ret:[0.5,-0.5,"revenu carbone et complément pour les ménages modestes ; taxe Territoire progressive sans barème, perte ou gain selon qu'elle est locataire ou propriétaire"],fam:[0.5,-0.5,"environ 300 € par mois de revenu carbone pour quatre personnes, plus le complément, contre la hausse des prix (environ 13,50 € par plein) ; taxe Territoire pour les deux parents, sans barème publié"]},why:W+" Le pouvoir d'achat est renvoyé au programme complet.",u:U};
TH.sp.d.mikolajczak={d:{eff:[0,0,"pas de création de postes chiffrée"],bud:[0,0,"pas de budget annoncé ; dotations fondues en une seule, péréquation renforcée entre territoires"],prox:[1,0,"d'ici 2040, un hôpital, une gare et un pôle universitaire dans chaque « pays » ; guichets France Services et aide par téléphone ; aides sociales versées automatiquement"],priv:[0,0,"pas de mesure"]},why:W,u:U};
TH.clim.d.mikolajczak={d:{obj:[0,0,"pas d'objectif chiffré de baisse des émissions : une trajectoire « fixée démocratiquement », gardée par une Chambre citoyenne avec droit de veto"],tra:[1,0,"carburant taxé selon ses émissions, recettes rendues aux ménages ; une gare dans chaque « pays » d'ici 2040"],agr:[0.5,0,"agroécologie aidée (foncier, formations), fin des dérogations sur les pesticides, deux repas végétariens par semaine en restauration collective ; pas de mesure sur l'élevage (compte moitié)"],eau:[1,0,"recommandations de l'Anses et interdictions européennes sur les pesticides respectées, sans dérogations d'urgence ; projets nocifs suspendus par le Défenseur de la santé, industries installées en priorité sur les friches"],log:[1,0,"fioul et gaz taxés, prêts à taux zéro pour l'isolation et les pompes à chaleur"],ele:[0,0,"rien sur l'éolien ni le solaire dans « L'essentiel »"]},why:W,u:U};
DEV.mikolajczak={l:{pub:[1,"parquet rendu indépendant du ministère de la Justice"],consc:[0,"pas de mesure"],soi:[0,"pas de mesure"]},
 e:{droits:[0,"pas de mesure ; les discriminations sont renvoyées au programme complet"],fh:[1,"parité au Sénat tiré au sort et dans les assemblées de « pays » ; violences sexistes renvoyées au programme complet"],rev:[1,"revenu carbone qui avantage les ménages modestes, taxe Territoire progressive, péréquation entre territoires riches et pauvres"]},
 f:{prot:[1,"aides sociales versées automatiquement par un organisme unique, sécurité sociale de l'alimentation expérimentée"],accueil:[0,"pas de mesure"],asso:[1,"bénévolat et service civique valorisés, bâtiments publics ouverts gratuitement aux associations, « prescription sociale » vers les associations"]},
 why:W,u:U};
{const Wd=DEMOP.who,f=t=>Wd.find(r=>r[0]===t),set=(t,x)=>{const r=f(t);if(!r)return;const e=r[1].find(e=>e[0]==="mikolajczak");if(e)e[1]=x;else r[1].push(["mikolajczak",x]);NBW(r[1])};
 set("Le mode de scrutin des député·es","mixte : 227 député·es sur 577 à la proportionnelle nationale, sièges tirés au sort selon le vote blanc");
 set("Le président","élu au jugement majoritaire pour un seul mandat de sept ans, garant des institutions");
 set("Le pouvoir de décider des citoyen·nes","Chambre citoyenne de 150 tiré·es au sort avec droit de veto écologique ; Sénat tiré au sort parmi les élu·es locaux");
 set("Les juges","parquet complètement indépendant du ministère de la Justice");}
{const s=F12("smic");if(s&&s.cmp&&!s.cmp.some(r=>r[0]==="mikolajczak"))s.cmp.push(NBW(["mikolajczak","Pas de mesure sur le Smic","« L'essentiel » renvoie le pouvoir d'achat au programme complet."]));}
})();

/* Candidatures pas encore déclarées : comptées à part sur l'accueil (26 déc. 2026) */
CANDS.forEach(c=>{if(c.id==="lassalle")c.nondecl=1});

/* ===== Mélenchon : plan thématique santé (nov. 2026), lu en entier le 26 déc. 2026 ; notes inchangées ===== */
(()=>{const U="https://melenchon2027.fr/programme/plans-thematiques/sante/";SRC.lfiPlanSante=U;
const p=POS.sante.melenchon;POS.sante.melenchon=NBW(["« 100 % Sécu » : complémentaires intégrées à la Sécurité sociale, soins prescrits remboursés à 100 % (dentaire, optique et audition compris) ; franchises médicales supprimées ; 100 000 soignant·es et médecins de plus à l'hôpital et 300 000 dans le médico-social et les Ehpad, avec des effectifs minimum par patient·e ; urgences et maternités rouvertes pour un service de santé public à moins de 30 minutes ; installation des médecins régulée et centres de santé publics ; 2 500 postes de psychologues et au moins 360 lits de pédopsychiatrie ; hôpital sorti du tout-T2A ; cannabis légalisé sous monopole d'État","L'Avenir en commun et plan thématique santé, nov. 2026",p[2],p[3]||""]);
if(DEV.melenchon&&DEV.melenchon.l&&DEV.melenchon.l.soi)DEV.melenchon.l.soi[1]+=" ; cannabis légalisé sous monopole d'État (plan santé)";
FX("melenchon","docs",d=>d?Object.assign({},d,{d:"26 déc. 2026",t:d.t+" Ses 13 plans thématiques complètent ce programme : le plan santé a été lu en entier le 26 déc. 2026, les 12 autres restent à lire.",u:(d.u||[]).concat([["Plan thématique santé",U]])}):d);
})();

/* ===== Mélenchon : plan thématique pauvreté (nov. 2026), lu en entier le 27 déc. 2026 ; notes inchangées ===== */
(()=>{const U="https://melenchon2027.fr/plans-thematiques/pauvrete/";SRC.lfiPlanPauvrete=U;const S="L'Avenir en commun et plan thématique pauvreté, nov. 2026";
const up=(t,txt)=>{const p=POS[t]&&POS[t].melenchon;if(p)POS[t].melenchon=NBW([txt,S,p[2],p[3]||""])};
up("salaires","Smic à 1 700 € net dès l'élection, minima sociaux relevés ; salaires indexés sur l'inflation, privé et public ; garantie d'autonomie au seuil de pauvreté (1 337 € par mois pour une personne seule) pour toute personne résidant en France, en commençant par les moins de 25 ans, versée automatiquement et sans contrepartie ; minimum vieillesse porté au seuil de pauvreté");
up("logement","Zéro sans-abri à la fin du quinquennat, avec le « logement d'abord » ; 200 000 logements publics par an ; loyers gelés puis encadrés partout ; aucune expulsion sans relogement et loi Kasbarian abrogée ; garantie universelle des loyers ; meublés touristiques limités à 60 jours par an ; coupures d'énergie interdites toute l'année");
up("services","Services publics à 15-30 minutes de chaque domicile, avec des guichets physiques rouverts ; moratoire sur les fermetures d'écoles, de maternités, de postes et de gares ; prestations sociales versées automatiquement ; EDF-Engie, SNCF et autoroutes de retour dans le public");
const d=TH.pa.d.melenchon;if(d){d.d.med[2]+=" ; coupures d'énergie interdites, frais bancaires plafonnés, carburant plafonné à 1,70 € le litre (plan pauvreté)";d.d.ret[2]+=" ; minimum vieillesse porté au seuil de pauvreté";d.u=(d.u||[]).concat([["Plan thématique pauvreté",U]])}
if(DEV.melenchon&&DEV.melenchon.f&&DEV.melenchon.f.prot)DEV.melenchon.f.prot[1]+=" ; garantie d'autonomie au seuil de pauvreté, versée automatiquement (plan pauvreté)";
if(DEMO.melenchon)DEMO.melenchon.why+=" Le plan pauvreté prévoit un « état d'urgence sociale » : en cas de crise, le gouvernement pourrait bloquer des prix et des loyers ou geler des remboursements de crédits par une procédure accélérée, pour une durée limitée, ses mesures devant être ratifiées par le Parlement.";
FX("melenchon","docs",x=>x?Object.assign({},x,{d:"27 déc. 2026",t:x.t.replace("le plan santé a été lu en entier le 26 déc. 2026, les 12 autres restent à lire.","les plans santé et pauvreté ont été lus en entier les 26 et 27 déc. 2026, les 11 autres restent à lire."),u:(x.u||[]).concat([["Plan thématique pauvreté",U]])}):x);
})();

/* ===== Mélenchon : plan thématique eau (déc. 2026), lu en entier le 27 déc. 2026 ; notes inchangées ===== */
(()=>{const U="https://melenchon2027.fr/programme/plans-thematiques/eau/";SRC.lfiPlanEau=U;const S="L'Avenir en commun et plan thématique eau, 2026";
const up=(t,txt)=>{const p=POS[t]&&POS[t].melenchon;if(p)POS[t].melenchon=NBW([txt,S,p[2],p[3]||""])};
up("santenv","Zones tampons sans pesticides autour des habitations, crèches, écoles et hôpitaux ; glyphosate et néonicotinoïdes interdits ; sortie planifiée des pesticides et engrais de synthèse, à commencer par les zones de captage d'eau potable ; fin de la fabrication et de la vente des produits contenant des PFAS ; PFAS, microplastiques et résidus de médicaments recherchés dans toutes les eaux ; dépollution de l'eau payée par les pollueurs et non plus sur la facture ; indemnisation intégrale des victimes du chlordécone");
up("services","Services publics à 15-30 minutes de chaque domicile, avec des guichets physiques rouverts ; moratoire sur les fermetures d'écoles, de maternités, de postes et de gares ; prestations sociales versées automatiquement ; EDF-Engie, SNCF et autoroutes de retour dans le public ; eau 100 % publique, premiers mètres cubes gratuits, abonnement supprimé, fontaines, douches et toilettes publiques gratuites");
up("outremer",POS.outremer.melenchon[0]+" ; canalisations rénovées en priorité outre-mer, financées par une taxe sur les embouteilleurs d'eau ; approvisionnement en eau potable intégré aux plans de secours");
const c=TH.clim.d.melenchon;if(c){c.d.eau[2]+=" ; sortie planifiée des pesticides et engrais de synthèse, plan national pour désimperméabiliser les sols et restaurer haies et zones humides (plan eau)";c.u=(c.u||[]).concat([["Plan thématique eau",U]])}
FX("melenchon","docs",x=>x?Object.assign({},x,{t:x.t.replace("les plans santé et pauvreté ont été lus en entier les 26 et 27 déc. 2026, les 11 autres restent à lire.","les plans santé, pauvreté et eau ont été lus en entier les 26 et 27 déc. 2026, les 10 autres restent à lire."),u:(x.u||[]).concat([["Plan thématique eau",U]])}):x);
})();

/* ===== Mélenchon : plans thématiques ruralités, handicap et enfance (2026), lus en entier le 27 déc. 2026 ; notes inchangées ===== */
(()=>{const UR="https://melenchon2027.fr/programme/plans-thematiques/ruralite/",UH="https://melenchon2027.fr/programme/plans-thematiques/handicap/",UE="https://melenchon2027.fr/plans-thematiques/enfance/";
Object.assign(SRC,{lfiPlanRuralite:UR,lfiPlanHandicap:UH,lfiPlanEnfance:UE});
const add=(t,txt,src,key)=>{const p=POS[t]&&POS[t].melenchon;if(!p)return;if(key&&p[0].includes(key))return;POS[t].melenchon=NBW([p[0]+" ; "+txt,p[1].includes(src)?p[1]:p[1]+" ; "+src,p[2],p[3]||""])};
const R="plan thématique ruralités, 2026",H="plan thématique handicap, 2026",E="plan thématique enfance, 2026";
add("territoires","fusions forcées de communes refusées ; dotation des communes rééquilibrée et indexée sur l'inflation ; fonds de soutien aux communes rurales ; ingénierie publique gratuite pour les petites communes ; statut de l'élu·e renforcé",R,"fusions forcées");
add("egalite","parité imposée dans les exécutifs municipaux et intercommunaux, maire et premier·e adjoint·e compris",R,"exécutifs municipaux");
add("education","écoles rurales à 15 minutes de transport au plus, classes uniques maintenues, transports scolaires gratuits",R,"classes uniques");
add("numerique","fibre et réseau mobile de qualité partout, sous contrôle public ; guichets et formulaires papier maintenus à côté des démarches en ligne",R,"formulaires papier");
add("travail","garantie d'emploi : tout·e chômeur·se de longue durée peut être embauché·e au moins au Smic dans un secteur utile",R,"garantie d'emploi");
add("handicap","pensions d'invalidité aussi au niveau du Smic ; prestation de compensation financée en totalité, y compris après 60 ans ; droit opposable en cas de refus de la MDPH et droits maintenus à vie pour un handicap irréversible ; statut d'aidant·e familial·e rémunéré ; classes ULIS de 10 élèves au plus ; refus de soins liés au handicap sanctionnés",H,"aidant");
add("justice","justice des mineur·es ramenée aux principes de l'ordonnance de 1945 (l'éducatif d'abord) ; plus de nouveaux centres éducatifs fermés ; 10 000 agent·es de la Protection judiciaire de la jeunesse sur 5 ans et 235 juges des enfants de plus",E,"ordonnance de 1945");
add("famille","loi de programmation contre les violences faites aux enfants, fondée sur les préconisations de la Ciivise ; ordonnance de protection de l'enfant ; aide sociale à l'enfance réorganisée en service public national ; allocation de soutien familial revalorisée ; pensions alimentaires défiscalisées jusqu'aux 25 ans de l'enfant ; plus d'aides publiques aux crèches privées lucratives ; « autorité parentale » remplacée par « responsabilité parentale »",E,"Ciivise");
add("immigration","présomption de minorité et fin des tests osseux pour les mineur·es étranger·es isolé·es",E,"tests osseux");
FX("melenchon","docs",x=>x?Object.assign({},x,{t:x.t.replace("les plans santé, pauvreté et eau ont été lus en entier les 26 et 27 déc. 2026, les 10 autres restent à lire.","les plans santé, pauvreté, eau, ruralités, handicap et enfance ont été lus en entier les 26 et 27 déc. 2026, les 7 autres restent à lire."),u:(x.u||[]).concat([["Plan thématique ruralités",UR],["Plan thématique handicap",UH],["Plan thématique enfance",UE]])}):x);
})();

/* ===== Mélenchon : plans thématiques féminisme, enseignement supérieur et mer (2026), lus en entier le 27 déc. 2026 ; notes inchangées ===== */
(()=>{const UF="https://melenchon2027.fr/programme/plans-thematiques/feminisme/",UU="https://melenchon2027.fr/programme/plans-thematiques/esr/",UM="https://melenchon2027.fr/programme/plans-thematiques/mer/";
Object.assign(SRC,{lfiPlanFeminisme:UF,lfiPlanEsr:UU,lfiPlanMer:UM});
const add=(t,txt,src,key)=>{const p=POS[t]&&POS[t].melenchon;if(!p)return;if(key&&p[0].includes(key))return;POS[t].melenchon=NBW([p[0]+" ; "+txt,p[1].includes(src)?p[1]:p[1]+" ; "+src,p[2],p[3]||""])};
const F="plan thématique féminisme, 2026",U="plan thématique enseignement supérieur, 2026",M="plan thématique mer, 2026";
add("egalite","dans chaque entreprise, une commission de contrôle : faute de preuve de l'égalité salariale, prime d'au moins 10 % du salaire brut aux salariées ; congé d'au moins 10 jours pour les démarches des victimes de violences ; aide d'urgence aux victimes de violences conjugales portée au seuil de pauvreté (1 337 € par mois) ; cellule d'urgence dans chaque commissariat et plainte possible à l'hôpital ; fin de la requalification des viols en délits, cours d'assises rétablies ; deepfakes sexuels sans consentement punis comme des crimes ; arrêt menstruel payé à 100 %",F,"prime d'au moins 10 %");
add("sante","double clause de conscience des médecins sur l'IVG supprimée et un centre IVG dans chaque hôpital ; contraception remboursée en totalité ; PMA prise en charge pour toutes les personnes en capacité de procréer, personnes trans comprises",F,"clause de conscience");
add("travail","temps partiel subi encadré et heures complémentaires payées comme des heures sup ; contrats précaires limités à 10 % des effectifs dans les PME et 5 % dans les grandes entreprises ; pénibilité reconnue dans les métiers très féminisés",F,"contrats précaires");
add("impots","quotient conjugal supprimé (fin de l'imposition commune des couples mariés ou pacsés), remplacé par un crédit d'impôt par enfant pour toutes les familles",F,"quotient conjugal");
add("famille","pensions alimentaires prélevées et reversées automatiquement par l'Aripa ; allocation de soutien familial maintenue en cas de remise en couple",F,"Aripa");
add("immigration","aide médicale d'État intégrée à la Sécurité sociale",F,"aide médicale");
add("education","250 000 places de plus dans le supérieur public et MonMaster supprimé ; 40 000 personnels titulaires recrutés en 5 ans ; recherche portée à 3 % du PIB d'ici 2032 ; crédit d'impôt recherche supprimé au profit de crédits stables pour les laboratoires ; Agence nationale de la recherche et HCÉRES supprimés ; lois LRU et Fioraso abrogées ; écoles privées du supérieur interdites de but lucratif ; 8 000 contrats doctoraux de plus par an",U,"250 000 places");
add("jeunesse","repas à 1 € au Crous pour tous les étudiant·es ; hausse des frais d'inscription des étudiant·es étranger·es hors Union européenne annulée",U,"repas à 1");
add("mer","navires-usines interdits dans les 12 milles côtiers, réservés à la pêche durable et artisanale ; chalutage de fond interdit ; moratoire sur les fermes-usines aquacoles et l'exploitation minière des grands fonds ; forages pétroliers et gaziers en mer réellement interdits ; 30 % des eaux protégées d'ici 2030, dont un tiers strictement ; yachts de plus de 50 m interdits de mouillage ; fonds national contre l'érosion des côtes ; Chantiers de l'Atlantique gardés publics, atelier de réparation navale de Brest nationalisé, statut d'intermittent de la réparation navale",M,"navires-usines");
add("animaux","élevage de poulpes interdit ; commerce d'ailerons de requin et vente de homards vivants aux particuliers interdits",M,"poulpes");
add("transports","canal Seine-Nord Europe arrêté ; quais de tous les ports électrifiés d'ici 2030",M,"Seine-Nord");
add("outremer","plan contre les sargasses aux Antilles",M,"sargasses");
if(TH.clim.d.melenchon){const e=TH.clim.d.melenchon.d.ele;if(e&&!e[2].includes("hydrolien"))e[2]+=" ; 5 GW d'hydrolien en 2050 (plan mer)"}
FX("melenchon","docs",x=>x?Object.assign({},x,{t:x.t.replace("les plans santé, pauvreté, eau, ruralités, handicap et enfance ont été lus en entier les 26 et 27 déc. 2026, les 7 autres restent à lire.","les plans santé, pauvreté, eau, ruralités, handicap, enfance, féminisme, enseignement supérieur et mer ont été lus en entier les 26 et 27 déc. 2026, les 4 autres restent à lire."),u:(x.u||[]).concat([["Plan thématique féminisme",UF],["Plan thématique enseignement supérieur",UU],["Plan thématique mer",UM]])}):x);
})();

/* ===== Mélenchon : plans thématiques condition animale, laïcité, outre-mer et sport (2026), lus en entier le 27 déc. 2026 ; notes inchangées ===== */
(()=>{const UA="https://melenchon2027.fr/programme/plans-thematiques/condition-animale/",UL="https://melenchon2027.fr/programme/plans-thematiques/laicite/",UO="https://melenchon2027.fr/programme/plans-thematiques/outre-mer/",US="https://melenchon2027.fr/programme/plans-thematiques/sport/";
Object.assign(SRC,{lfiPlanAnimaux:UA,lfiPlanLaicite:UL,lfiPlanOutremer:UO,lfiPlanSport:US});
const add=(t,txt,src,key)=>{const p=POS[t]&&POS[t].melenchon;if(!p)return;if(key&&p[0].includes(key))return;POS[t].melenchon=NBW([p[0]+" ; "+txt,p[1].includes(src)?p[1]:p[1]+" ; "+src,p[2],p[3]||""])};
const A="plan thématique condition animale, 2026",L="plan thématique laïcité, 2026",O="plan thématique outre-mer, 2026",S="plan thématique sport, 2026";
add("animaux","sortie de l'élevage en cage et accès quotidien au plein air pour toute nouvelle exploitation ; mutilations des animaux d'élevage et broyage des poussins interdits ; fourrure interdite ; transport des animaux vivants limité à 8 heures et fin de leur transport par bateau ; caméras obligatoires dans les abattoirs ; corrida abolie et animaux sauvages interdits dans tous les spectacles ; expériences sur les singes, les chiens et les chats interdites ; chasse à courre interdite, pas de chasse le week-end, les jours fériés et pendant les vacances scolaires ; vente d'animaux de compagnie en animalerie, sur Internet et entre particuliers interdite ; publicité pour les produits animaux encadrée comme celle du tabac et de l'alcool",A,"chasse à courre");
add("laicite","ministres, préfet·es et élu·es interdit·es de cérémonies religieuses dans l'exercice de leurs fonctions, sauf événement exceptionnel ; titre de « chanoine de Latran » refusé par le président ; loi « séparatisme » et contrat d'engagement républicain abrogés ; Observatoire de la laïcité rétabli ; loi Carle abrogée et subventions facultatives des collectivités aux écoles privées interdites ; avantages fiscaux des cultes non prévus par la loi de 1905 supprimés ; service public laïc et gratuit des obsèques",L,"chanoine");
add("laicite","fin des règlements qui interdisent les tenues et signes religieux dans les compétitions sportives et les piscines, sauf règles de sécurité et d'hygiène",S,"piscines");
add("outremer","2 Md€ par an d'investissements publics, 10 Md€ sur le quinquennat ; aucun groupe de distribution au-delà de 25 % des parts de marché ; prix des colis alignés sur ceux de l'Hexagone ; à Mayotte, prestations sociales et droit du travail alignés, aide médicale d'État créée et droit du sol rétabli ; 5 000 logements sociaux par an à La Réunion ; 4 février jour férié national en mémoire des victimes de l'esclavage ; Kanaky-Nouvelle-Calédonie : référendum national en septembre 2027 puis consultation locale en décembre 2027 pour organiser l'indépendance, avec un accord d'association à la France, et amnistie des militant·es kanak condamné·es pour leur seul engagement politique ; Polynésie : dialogue avec l'ONU sur toutes les options, jusqu'à la pleine souveraineté, et atolls de Moruroa et Fangataufa rendus",O,"Kanaky");
add("sport","pass Sport porté à 200 € et ouvert de 3 à 18 ans et aux adultes à faibles revenus ; taxe sur la vente d'équipements sportifs ; Agence nationale du sport supprimée ; statut de bénévole avec trimestres de retraite ; sport sur ordonnance remboursé pour les maladies chroniques ; multipropriété des clubs professionnels interdite ; au moins un match par journée de chaque compétition diffusé gratuitement sur la TNT et chaîne publique de sport ; tests de féminité interdits",S,"pass Sport");
add("numerique","fin de la vidéosurveillance algorithmique expérimentée depuis les Jeux olympiques",S,"vidéosurveillance algorithmique");
if(TH.clim.d.melenchon){const g=TH.clim.d.melenchon.d.agr;if(g&&!g[2].includes("menus végétariens"))g[2]+=" ; au moins 50 % de menus végétariens et végétaliens dans la restauration collective d'ici 2032 (plan condition animale)"}
FX("melenchon","docs",x=>x?Object.assign({},x,{t:x.t.replace("les plans santé, pauvreté, eau, ruralités, handicap, enfance, féminisme, enseignement supérieur et mer ont été lus en entier les 26 et 27 déc. 2026, les 4 autres restent à lire.","les 13 plans thématiques publiés au 27 déc. 2026 ont tous été lus en entier les 26 et 27 déc. 2026 ; d'autres sont annoncés."),u:(x.u||[]).concat([["Plan thématique condition animale",UA],["Plan thématique laïcité",UL],["Plan thématique outre-mer",UO],["Plan thématique sport",US]])}):x);
})();

/* ===== Le Pen : relecture complète de marinelepen.com (journal de campagne, sept.-déc. 2026, et matériel), 27 déc. 2026 ===== */
(()=>{const M="https://marinelepen.com/actualites/";
const U={ret:M+"marine-le-pen-presente-sa-reforme-pour-reparer-le-systeme-de-retraites",log:M+"liberer-la-construction-au-grand-oral-de-la-construction-marine-le-pen-presente-son-plan-pour-le-logement",bud:M+"marine-le-pen-presente-un-plan-de-redressement-budgetaire-pour-la-france",om:M+"la-france-au-grand-large-une-vision-pour-loutre-mer",enf:M+"protection-de-lenfance-a-moissac-marine-le-pen-annonce-une-grande-cause-nationale",bxl:M+"deplacement-a-bruxelles-pour-une-renaissance-europeenne",hb:M+"discours-de-marine-le-pen-a-henin-beaumont",orl:M+"discours-de-marine-le-pen-a-orleans",jb:M+"discours-de-jordan-bardella-a-orleans",may:M+"discours-de-marine-a",col:M+"discours-de-colmar-banquet-de-noel",rus:M+"communique-de-marine-le-pen-et-jordan-bardella-sur-la-deterioration-de-la-situation-securitaire-en-europe-et-les-actions-hybrides-russes",actu:"https://marinelepen.com/actualites"};
Object.assign(SRC,{mlpRet:U.ret,mlpLog:U.log,mlpBud:U.bud,mlpOm:U.om,mlpEnf:U.enf,mlpBxl:U.bxl,mlpHb:U.hb,mlpOrl:U.orl,mlpJb:U.jb,mlpMay:U.may,mlpActu:U.actu});
const S={ret:"Site de campagne : réforme des retraites, 17 nov. 2026",log:"Site de campagne : plan logement, 19 nov. 2026",bud:"Site de campagne : plan budgétaire, 6 oct. 2026",om:"Site de campagne : projet pour l'outre-mer, 27 nov. 2026",enf:"Site de campagne : protection de l'enfance, 12 oct. 2026",bxl:"Site de campagne : discours de Bruxelles, 14 oct. 2026",hb:"Discours d'Hénin-Beaumont, 13 sept. 2026",orl:"Discours d'Orléans, 25 oct. 2026",jb:"Discours de Jordan Bardella, son futur Premier ministre, Orléans, 25 oct. 2026",may:"Discours de Mayotte, 13 déc. 2026",col:"Discours de Colmar, 18 déc. 2026",rus:"Communiqué avec Jordan Bardella, 19 sept. 2026"};
const set=(t,txt,src,col,eff)=>{const p=POS[t]&&POS[t].lepen;POS[t].lepen=NBW([txt,src,col||(p&&p[2])||"n",eff!==undefined?eff:((p&&p[3])||"")])};
const add=(t,txt,src)=>{const p=POS[t]&&POS[t].lepen;if(!p)return;POS[t].lepen=NBW([p[0]+" ; "+txt,src+(p[1]?" ; "+p[1]:""),p[2],p[3]||""])};

set("retraites","Réforme de 2023 abrogée au 1er janvier 2028. Âge de départ de 60 à 62 ans et 160 à 168 trimestres pour le taux plein selon l'âge du premier emploi stable (avant 20 ans : 60 ans et 160 trimestres ; à 23 ans ou plus : 62 ans et 168 trimestres, donc pas de taux plein avant 65 ans) ; taux plein automatique gardé à 67 ans. Trimestres plus durs à valider : il faudrait au moins un mi-temps sur trois mois, environ 225 heures, et plus seulement un salaire de 150 heures au Smic (1 803 € brut en 2026) ; le chômage ne validerait plus que quatre trimestres au plus, plus deux entre 55 et 65 ans et deux entre 60 et 65 ans ; il faudrait « au moins 160 trimestres pour liquider sa retraite ». Décote doublée : 2,5 % par trimestre manquant au lieu de 1,25 %, jusqu'à 50 % de la pension (Public Sénat avait rapporté 5 %). Pensions indexées pendant cinq ans ; majoration pour trois enfants portée de 10 à 12 % pour les mères ; plus de cotisations retraite et chômage pour qui a tous ses droits et continue à travailler. Capitalisation obligatoire gérée par la Caisse des dépôts, sans cotisation en plus : au moins 12 Md€ par an pris sur le 1 % logement, le Fnal et la moitié des fonds de la formation professionnelle, plus 25 Md€ du Fonds de réserve des retraites ; environ 60 000 € en fin de carrière pour qui commence à travailler en 2028, selon sa campagne",S.ret+" ; Public Sénat, 17 nov. 2026","o","Avance le départ pour les carrières complètes commencées tôt, mais durcit l'accès au taux plein : perdant pour la plupart des intermittent·es, les temps partiels, les chômeur·ses et les carrières hachées ; la capitalisation est financée en prenant sur le logement et la formation");

set("logement","« Priorité nationale » pour le logement social et le logement étudiant, et APL réservées aux Français ; lois SRU et ZAN abrogées ; le DPE ne pourrait plus interdire de louer un logement ; normes plus strictes que le minimum européen supprimées, RE2020 comprise ; MaPrimeRénov' remplacé par un prêt à taux zéro « 100 % Rénov' » ; terrains publics prêtés gratuitement aux constructeurs contre des loyers modérés ; bureaux vides transformés en logements, taxés si nécessaire ; 100 000 logements sociaux par an ; HLM vendus à leurs locataires ; familles « délinquantes » expulsées des HLM et privées de logement social pendant trois ans ; squats évacués en quelques jours ; plus-values exonérées après 15 ans de détention au lieu de 30",S.hb+" ; "+S.log,"r","Les étranger·es en situation régulière passeraient après les autres pour un logement social et perdraient les APL ; la fin des règles sur les passoires thermiques et de la loi SRU retire des protections aux locataires modestes");

set("services","140 Md€ d'économies nettes en 2032 par rapport à 2026 et dépenses publiques sous 50 % du PIB : la plupart des agences de l'État supprimées, plus de 120 taxes supprimées, millefeuille territorial simplifié, Sécurité sociale réorganisée ; 15 Md€ attendus dès la première année de l'immigration et de la priorité nationale, jusqu'à 29 Md€ ; une infirmière scolaire dans chaque établissement ; règle d'or budgétaire dans la Constitution par référendum",S.bud+" ; Public Sénat, 6 oct. 2026","r","Des économies de cette ampleur supposent de réduire des services publics");

set("impots","Impôt sur la fortune immobilière remplacé par un impôt sur la fortune financière, qui épargne l'immobilier et les biens professionnels ; flat tax gardée ; TVA de 20 % à 5,5 % sur l'électricité, le gaz, le fioul et les carburants ; TVA supprimée sur cent produits de première nécessité ; demi-part fiscale pour les veuves et les veufs ; 20 Md€ d'impôts de production en moins (CFE, CVAE et C3S supprimées) ; multinationales imposées sur leur chiffre d'affaires réalisé en France ; au moins 30 Md€ de baisses d'impôts nettes",S.bud+" ; "+S.jb,"o","Fait payer davantage les patrimoines financiers, mais exonère l'immobilier ; les baisses de TVA profitent à tous les ménages");

set("salaires","TVA ramenée de 20 % à 5,5 % sur l'électricité, le gaz, le fioul et les carburants ; TVA supprimée sur un panier de cent produits de première nécessité ; intéressement et participation élargis ; pas de hausse du Smic",S.hb+" ; "+S.jb+" ; "+S.orl,"v","Baisse des factures pour tous les ménages");

set("outremer","Un ministère d'État des Outre-mer et du domaine maritime ; une loi-programme sur dix ans : effort de l'État relevé de 10 %, près de 3 Md€ de plus d'ici 2032 ; octroi de mer limité aux produits qui concurrencent la production locale (1,8 Md€, collectivités compensées) ; défiscalisations ciblées et commande publique réservée aux entreprises locales ; bouclier tarifaire pour les billets vers l'Hexagone ; plan d'urgence pour l'eau, avec une dotation gérée par les préfets et l'eau potable partout en 18 mois ; victimes du chlordécone indemnisées en priorité ; à Mayotte, second pôle hospitalier, droit du sol aboli, frégate entre Mtsamboro et Anjouan, aides aux Comores suspendues tant qu'elles ne reprennent pas leurs ressortissant·es",S.om+" ; "+S.may,"n","Plus d'argent public et des prix moins chers promis, avec un durcissement migratoire à Mayotte");

set("mer","Un ministère d'État des Outre-mer et du domaine maritime, chargé aussi de protéger les zones économiques exclusives ; base interarmées renforcée à Nouméa ; rien sur la pêche, sinon des normes européennes à adapter",S.om+" ; "+S.may,"g","Pas de mesure précise pour la mer ou la pêche");

set("famille","Une part fiscale entière dès le 2e enfant ; demi-part pour les veuves et les veufs ; dons d'argent en famille moins taxés ; prêt à taux zéro pour les parents dès le 3e enfant (amendement de Jean-Philippe Tanguy) ; protection de l'enfance reprise par l'État avec un ministère, des règles nationales et un accompagnement au-delà de 18 ans ; l'Aide sociale à l'enfance renommée « Aide sociale à la famille », pour aider les parents avant de leur retirer un enfant ; mineur·es étranger·es isolé·es sorti·es de la protection de l'enfance, leur minorité évaluée par l'État ; allocations familiales suspendues pour les familles de mineur·es récidivistes",S.bud+" ; "+S.enf+" ; "+S.jb+" ; LCP, 6 oct. 2026","o","Les baisses d'impôt profitent surtout aux familles qui paient l'impôt sur le revenu ; les mineur·es isolé·es seraient séparé·es des autres enfants protégés, et des familles perdraient leurs allocations");

add("justice","proxénétisme sur les moins de 15 ans puni comme un crime ; plus de viols sur mineur·es jugés comme de simples délits ; préfet à la place du département en cas de défaillances répétées de la protection de l'enfance ; places de prison et centres de détention pour mineur·es ; « casseur-payeur »",S.enf+" ; "+S.jb);

set("securite","Présomption de légitime défense pour les forces de l'ordre ; prison pour qui s'en prend à un policier ; personnes « dangereuses » connues de la police interdites de manifester ; la seule participation à un attroupement violent lourdement sanctionnée (« responsabilité collective ») ; milices d'ultra-gauche inscrites sur la liste des organisations terroristes, cartels traités comme des terroristes ; étrangers condamnés expulsés automatiquement et définitivement",S.jb+" ; "+S.orl,"r","Moins de contrôle sur l'usage de la force, et des sanctions pour la seule présence dans une manifestation qui dégénère");

add("immigration","grand référendum sur l'immigration après l'élection ; aides sociales supprimées pour les migrant·es à leur arrivée ; embaucher un·e étranger·e hors Union européenne coûterait 1 000 € par an à l'employeur",S.may+" ; "+S.log);

set("europe","Contribution nette au budget européen plafonnée à 5 Md€ par an (près de 10 Md€ aujourd'hui) ; aucun nouvel élargissement ; préférence européenne dans la commande publique ; la France fixerait elle-même le prix de son électricité ; impôt sur les sociétés unique de 20 à 25 % pour les grandes entreprises dans l'Union ; contribution de chaque pays liée à l'intensité carbone de son économie, vraie taxe carbone aux frontières ; aucun texte européen au-dessus de la Constitution ; défense à 55 Md€ (2022) ; abandon du marché carbone ETS2",S.bxl+" ; "+S.orl+" ; « 22 mesures » 2022 ; communiqué RN sept. 2026","n","");

set("monde","Défense nationale, sans mise en commun, et arme nucléaire gardée sous contrôle exclusivement français ; « nous n'enverrons pas nos jeunes mourir » dans « des guerres qui ne sont pas les nôtres » ; politique étrangère d'« indépendance, équidistance, constance » ; condamne les actions hybrides russes et veut pouvoir débattre du niveau de l'aide à l'Ukraine en cherchant une issue diplomatique ; refuser tout transfert à l'Union européenne en défense et en diplomatie (2024)",S.orl+" ; "+S.rus+" ; Programme du RN aux législatives, juin 2024","n","");

set("education","Salaires des enseignant·es relevés, sans chiffre ; une infirmière scolaire dans chaque établissement ; vouvoiement obligatoire, tenue unique, élèves perturbateurs écartés ; téléphones portables interdits ; primaire recentrée sur lire, écrire, compter ; Parcoursup réformé et réforme du lycée annulée ; apprentissage et filières manuelles valorisés",S.jb+" ; "+S.bud,"o","Une infirmière par établissement et des enseignant·es mieux payé·es, sans chiffre ; le reste porte surtout sur la discipline");

set("jeunesse","Pas d'impôt sur le revenu avant 30 ans, sous plafond ; permis de conduire gratuit pour les jeunes au casier judiciaire vierge ; cotisation étudiante (CVEC, 105 €) supprimée ; « priorité nationale » pour le logement étudiant ; prime d'activité pour les jobs étudiants et 100 000 logements étudiants en cinq ans (2022)",S.bud+" ; « 22 mesures », 2022","o","Des gratuités utiles, mais l'exonération d'impôt profite surtout aux jeunes les mieux payés, et le logement étudiant serait attribué selon la nationalité");

set("institutions","Réviser la Constitution par référendum en contournant le Parlement ; y inscrire la priorité nationale, la « communauté nationale » comme seule communauté reconnue et l'interdiction du communautarisme ; aucun texte, même européen, au-dessus de la Constitution ; règle d'or budgétaire par référendum ; proportionnelle avec prime majoritaire ; référendum d'initiative citoyenne à 500 000 signatures (2022)",S.orl+" ; "+S.bud+" ; Public Sénat, 2022 et 2026","r","Contourne le Parlement et le contrôle de constitutionnalité");

set("climat","Garde l'objectif de neutralité carbone en 2050 ; relance du nucléaire et de l'hydraulique ; arrêter l'éolien et démonter peu à peu les parcs (2022) ; fonds vert transformé en fonds de prévention des catastrophes naturelles ; loi Hulot abrogée, pour autoriser à nouveau la recherche d'hydrocarbures en France",S.bud+" ; "+S.orl+" ; « 22 mesures », 2022 ; RTE, 2021","r","Démonter des parcs qui produisent déjà une électricité bas carbone ; selon RTE, la neutralité carbone est impossible sans développer fortement les renouvelables");

add("agri","« exception agriculturelle » pour sortir l'agriculture des accords de libre-échange, et clauses miroirs ; suramortissement de 150 % pour robotiser les fermes",S.om+" ; "+S.bud);
add("tpe","suramortissement de 150 % pour robotiser les TPE-PME ; Pacte Dutreil renforcé ; commande publique : critère de localisation, trois rangs de sous-traitance au plus",S.bud+" ; "+S.log);
set("commerce","Préférence européenne dans la commande publique ; « exception agriculturelle » hors des accords de libre-échange et clauses miroirs ; vraie taxe carbone aux frontières ; contre l'accord avec le Mercosur",S.bxl+" ; "+S.om+" ; Europe 1","n","");
set("discrim","« Priorité nationale » pour l'emploi, le logement et les aides, inscrite dans la Constitution, et APL réservées aux Français ; aides sociales supprimées pour les migrant·es à leur arrivée ; « postes les plus stratégiques de l'État » fermés aux Français binationaux (2024)",S.hb+" ; "+S.orl+" ; "+S.may+" ; conférence de presse du RN, 24 juin 2024","r","Discrimine selon la nationalité, y compris entre Français");
add("laicite","combat contre « l'obscurantisme sectaire de l'idéologie islamiste » ; interdiction du communautarisme inscrite dans la Constitution",S.orl);
add("territoires","simplification du millefeuille territorial ; une Alsace qui « existe institutionnellement »",S.orl+" ; "+S.col);
set("sante","Plan d'urgence de 20 Md€ et arrêt des fermetures de lits et de maternités (2022) ; une infirmière scolaire dans chaque établissement ; second pôle hospitalier à Mayotte et soignant·es d'outre-mer mieux payé·es ; ses économies supplémentaires financeraient l'accès aux soins dentaires, optiques et auditifs, sans mesure précise",S.bud+" ; "+S.om+" ; "+S.may+" ; « 22 mesures », 2022","v","Plus de moyens pour l'hôpital");
set("animaux","Pas de mesure : son plan budgétaire cite la « cause animale » parmi ce que financeraient des économies supplémentaires",S.bud,"g","");
["handicap","sport","numerique"].forEach(t=>set(t,"Aucune mesure sur son site de campagne (septembre-décembre 2026) ni dans le programme du RN de 2024","Site de campagne et documents du RN, 2024-2026","g",""));
add("travail","intéressement et participation élargis ; plus de cotisations retraite et chômage pour qui a tous ses droits et continue à travailler ; cumul emploi-retraite assoupli",S.orl+" ; "+S.ret);
set("egalite","Pas de mesure sur l'égalité femmes-hommes ; sa réforme des retraites porterait la majoration de pension pour trois enfants de 10 à 12 % pour les mères",S.ret,"n","");

/* Ce que ça change pour vous */
E8.futur.c.lepen=["m","Perdant·e pour la plupart des intermittent·es et pour les carrières avec des trous (temps partiel, contrats courts, chômage). Un trimestre ne se validerait plus avec un salaire (1 803 € brut aujourd'hui), mais avec au moins un mi-temps sur trois mois, environ 225 heures : 507 heures dans l'année en valideraient au mieux deux. Le chômage ne validerait plus que quatre trimestres au plus (plus deux entre 55 et 65 ans, et deux entre 60 et 65 ans), et la décote doublerait : 2,5 % par trimestre manquant au lieu de 1,25 %, jusqu'à 50 % de la pension. Gagnant·e avec une carrière complète commencée tôt : départ entre 60 et 62 ans, taux plein avec 40 à 42 annuités au lieu de 43 (qui commence à 23 ans l'a à 65 ans). Capitalisation obligatoire sans cotisation en plus (l'argent est pris sur les fonds du logement et de la formation) : environ 60 000 € en fin de carrière pour qui commence à travailler en 2028, selon sa campagne.",U.ret,S.ret];
E8.fonction.c.lepen=["p","140 Md€ d'économies nettes d'ici 2032, dont la suppression de la plupart des agences de l'État : des économies de cette ampleur supposent de réduire des services publics.",U.bud,S.bud];
E8.resident.c.lepen=["p","« Priorité nationale » : passer après les Français pour l'emploi, le logement social et les aides ; APL réservées aux Français ; plus d'aides sociales à l'arrivée en France.",U.hb,S.hb+" ; "+S.may];
E8.smic.c.lepen=["m","TVA à 5,5 % sur l'électricité, le gaz, le fioul et les carburants, et supprimée sur cent produits de première nécessité ; pas de hausse du Smic (le RN a voté contre le Smic à 1 500 € net en 2022)",U.jb,S.jb+" ; vote du 20 juill. 2022"];

/* Thermomètres et devise : mêmes règles que pour toutes les candidatures */
TH.clim.d.lepen.d.obj=[1,-2,"garde l'objectif de neutralité carbone en 2050 (plan budgétaire, oct. 2026) ; mais demande la suspension du Pacte vert européen, transforme le fonds vert en fonds contre les catastrophes naturelles et abrogerait la loi Hulot pour autoriser à nouveau la recherche d'hydrocarbures"];
TH.clim.d.lepen.d.log=[1,-1,"prêt à taux zéro « 100 % Rénov' » à la place de MaPrimeRénov' ; mais le DPE ne pourrait plus interdire de louer une passoire thermique, et les normes plus strictes que le minimum européen, RE2020 comprise, seraient supprimées"];
TH.clim.d.lepen.why="Elle garde l'objectif de neutralité carbone en 2050 et relance le nucléaire et l'hydroélectricité, mais n'a publié aucune mesure chiffrée de baisse des émissions.";
TH.clim.d.lepen.u=[["Plan budgétaire, 6 oct. 2026",U.bud],["Plan logement, 19 nov. 2026",U.log],["Discours d'Orléans, 25 oct. 2026",U.orl]].concat(TH.clim.d.lepen.u||[]);
TH.sante.d.lepen.d.hop=[1,0,"plan d'urgence de 20 Md€, arrêt des fermetures de lits et de maternités (2022) ; second pôle hospitalier à Mayotte (déc. 2026)"];
TH.sante.d.lepen.d.prev=[1,0,"une infirmière scolaire dans chaque établissement (plan budgétaire, oct. 2026)"];
TH.sante.d.lepen.d.rac=[0,0,"accès aux soins dentaires, optiques et auditifs cité parmi ce que financeraient des économies supplémentaires, sans mesure précise"];
TH.sante.d.lepen.why="Pas de programme santé : la note repose sur son plan budgétaire d'octobre 2026, son discours de Mayotte et, pour l'hôpital, son programme de 2022.";
TH.sante.d.lepen.u=[["Plan budgétaire, 6 oct. 2026",U.bud],["Discours de Mayotte, 13 déc. 2026",U.may],["Programme de 2022 (votons-2027.fr)","https://votons-2027.fr/candidats/le-pen/programme"]];
TH.sp.d.lepen.d.eff=[1,-1,"une infirmière scolaire dans chaque établissement, plus de pompiers et de policier·es outre-mer ; mais la plupart des agences de l'État supprimées"];
TH.sp.d.lepen.u=[["Plan budgétaire, 6 oct. 2026",U.bud]].concat(TH.sp.d.lepen.u||[]);
const pa=TH.pa.d.lepen.d;
pa.smic=[0.5,0,"TVA de 20 % à 5,5 % sur l'électricité, le gaz, le fioul et les carburants (environ 12 % de moins sur ces factures), et supprimée sur cent produits de première nécessité : pas de montant publié"];
pa.med=[0.5,0,"mêmes baisses de TVA, sans montant publié"];
pa.ret=[0.5,0,"mêmes baisses de TVA ; pensions indexées pendant cinq ans ; demi-part fiscale pour les veuves et les veufs, sans effet si la pension est trop faible pour payer l'impôt"];
pa.fam=[0.5,0,"mêmes baisses de TVA ; la part fiscale entière dès le 2e enfant ne change rien à une famille qui ne paie pas d'impôt sur le revenu"];
TH.pa.d.lepen.why="Les baisses de TVA réduisent de 12 % le prix de l'énergie (1,055 / 1,20) et de 5,5 % celui de cent produits de première nécessité, dont la liste n'est pas publiée : le gain dépend de la consommation. Ses 140 Md€ d'économies, détaillées seulement en partie, ne sont pas comptés ici.";
TH.pa.d.lepen.u=[["Plan budgétaire, 6 oct. 2026",U.bud],["Discours de Jordan Bardella, 25 oct. 2026",U.jb]].concat(TH.pa.d.lepen.u||[]);
const dv=DEV.lepen;
dv.l.pub=[-1,"présomption de légitime défense pour les forces de l'ordre ; la seule participation à un attroupement violent sanctionnée, des personnes interdites de manifester ; majorité pénale abaissée à 16 ans"];
dv.e.droits=[-1,"« priorité nationale » pour l'emploi, le logement et les aides, inscrite dans la Constitution, APL réservées aux Français ; postes de l'État fermés aux Français binationaux ; fin du droit du sol"];
dv.e.fh=[0,"majoration de pension pour trois enfants portée à 12 % pour les mères ; mais trimestres plus durs à valider pour les temps partiels, occupés surtout par des femmes"];
dv.e.rev=[0,"impôt sur la fortune immobilière remplacé par un impôt sur la fortune financière, flat tax gardée : effet non chiffré"];
dv.f.prot=[-1,"allocations familiales suspendues pour les familles de mineur·es récidivistes ; aides réservées selon la nationalité, plus d'aides sociales à l'arrivée"];
dv.why="Pas de programme complet : la note repose sur son site de campagne (septembre-décembre 2026) et, quand rien de plus récent n'existe, sur les documents du RN de 2022 et 2024.";
dv.u=[["Discours d'Hénin-Beaumont",U.hb],["Discours de Jordan Bardella",U.jb],["Réforme des retraites",U.ret]].concat(dv.u||[]);
DEMO.lepen.why=DEMO.lepen.why.replace("Elle propose aussi le référendum d'initiative citoyenne et la proportionnelle (2022).","Son futur Premier ministre, Jordan Bardella, veut aussi sanctionner la seule participation à un attroupement violent et interdire de manifester à des personnes connues de la police (oct. 2026). Elle propose par ailleurs la proportionnelle avec prime majoritaire (2026) et le référendum d'initiative citoyenne (2022).");
DEMO.lepen.u=[["Discours d'Orléans",U.orl],["Discours de Jordan Bardella",U.jb]].concat(DEMO.lepen.u||[]);

/* Fiche : documents, programme, chiffrage */
SETX("lepen",{
 docs:{d:"27 déc. 2026",t:"Pas de programme complet, mais son journal de campagne publie des plans et des discours : plan budgétaire (6 oct.), protection de l'enfance (12 oct.), Europe (14 oct.), logement (19 nov.), retraites (24 nov.), outre-mer (27 nov.), discours d'Hénin-Beaumont, d'Orléans, de Rome, de Mayotte et de Colmar, et un discours de Jordan Bardella. La rubrique matériel ne contient que des tracts, des lettres (énergie, sécurité et immigration, maires, pompiers) et des visuels sans mesure. Tout a été lu en entier le 27 déc. 2026 ; la vérification du 23 déc. n'avait regardé que le matériel.",u:[["Journal de campagne",U.actu],["Plan budgétaire",U.bud],["Réforme des retraites",U.ret],["Plan logement",U.log],["Outre-mer",U.om],["Matériel de campagne",SRC.siteLePen]]},
 prog:{s:"partiel",t:"Pas de programme complet : des plans publiés sur son site de campagne (budget, retraites, logement, outre-mer, protection de l'enfance) et des discours, septembre-décembre 2026",u:U.actu},
 ch:["obj","Des totaux et quelques mesures chiffrées, sur son site (plan budgétaire du 6 oct. 2026) : 140 Md€ d'économies nettes en 2032 par rapport à 2026, au moins 30 Md€ de baisses d'impôts nettes, 15 à 29 Md€ attendus de l'immigration et de la priorité nationale, 1,8 Md€ pour l'octroi de mer, 12 Md€ par an pour la capitalisation. Pas de détail ligne par ligne publié.",U.bud],
 old:{y:"2022",t:"Marine Le Pen n'a pas publié de programme complet pour 2027. Les positions de cette page viennent d'abord des plans et des discours de son site de campagne (septembre-décembre 2026), puis, quand rien de plus récent n'existe, de son programme de 2022 (« 22 mesures ») et des programmes du RN de 2024."}});
FX("lepen","src",s=>(s||[]).concat([["Plan budgétaire, 6 oct. 2026 (site de campagne)",U.bud],["Réforme des retraites, 24 nov. 2026 (site de campagne)",U.ret],["Plan logement, 19 nov. 2026 (site de campagne)",U.log],["Outre-mer, 27 nov. 2026 (site de campagne)",U.om],["Protection de l'enfance, 12 oct. 2026 (site de campagne)",U.enf],["Discours de Bruxelles, 14 oct. 2026",U.bxl],["Discours d'Orléans, 25 oct. 2026",U.orl],["Discours de Jordan Bardella, 25 oct. 2026",U.jb],["Discours de Mayotte, 13 déc. 2026",U.may]]));
})();

/* ===== Retailleau : contrôle de avecretailleau.fr le 27 déc. 2026 (aucun nouveau thème depuis le 23 déc.) ; petites entreprises complétées ===== */
(()=>{const P="https://www.avecretailleau.fr/projet/";const S="Projet, avecretailleau.fr, déc. 2026";
Object.assign(SRC,{rtTransm:P+"mesure/liberer-et-faciliter-la-transmission-des-entreprises",rt100:P+"mesure/supprimer-100-regles-qui-penalisent-le-plus-les-entreprises",rtNormes:P+"mesure/limiter-le-cout-des-nouvelles-regles-pour-les-entreprises",rtFisc:P+"mesure/reduire-de-60-le-handicap-fiscal-de-nos-entreprises-par",rtCompt:P+"theme/comptes-publics"});
POS.tpe.retailleau=NBW(["Cent règles supprimées par ordonnances dès l'été 2027, dont le seuil de 50 salarié·es relevé à 100 pour toutes les obligations, le comité social et économique (CSE) obligatoire seulement à partir de 50 salarié·es, l'obligation de sécurité de l'employeur ramenée à une obligation de moyens ; toute nouvelle règle soumise à un « test PME » et compensée par une suppression de même coût ; droits de succession sur une TPE, une PME ou une ferme payés seulement à la vente, tant que l'activité continue ; cotisations patronales et impôts de production baissés (C3S et CVAE supprimées, part industrielle de la CFE exonérée)",S,"o","Moins de charges et de règles pour les petites entreprises, mais moins d'obligations envers leurs salarié·es (CSE, sécurité au travail)"]);
const sp=POS.securite.retailleau;if(sp&&!sp[0].startsWith("Chapitre sécurité"))POS.securite.retailleau=NBW(["Chapitre sécurité annoncé, pas encore publié. Ailleurs : cybersécurité (« Vauban numérique ») ; Viginum renforcé contre la désinformation",sp[1]+" ; "+S,sp[2],sp[3]]);
E8.fonction.c.retailleau=["p","197 Md€ d'économies d'ici 2032, détaillées sur son site : 400 000 départs en retraite non remplacés, les 1 153 agences et opérateurs de l'État supprimés ou rapatriés, 5 Md€ en confiant au privé « ce qu'il fait mieux » : des économies de cette ampleur supposent de réduire des services publics.",SRC.rtCompt,S];
SETX("retailleau",{docs:Object.assign({},EXTRA.retailleau.docs,{d:"27 déc. 2026",t:"150 mesures sur 14 thèmes, chacune avec son contexte, son engagement et son financement ; 6 thèmes annoncés mais pas encore publiés (justice, sécurité, culture, santé, tourisme, écologie), toujours « à venir » le 27 déc. 2026 ; deux simulateurs et 60 questions-réponses.",u:[["Le projet (avecretailleau.fr)","https://www.avecretailleau.fr/projet"],["Comptes publics",SRC.rtCompt]]})});
FX("retailleau","src",s=>(s||[]).concat([["Transmission des entreprises (avecretailleau.fr)",SRC.rtTransm],["Cent règles supprimées (avecretailleau.fr)",SRC.rt100],["Coût des nouvelles règles (avecretailleau.fr)",SRC.rtNormes],["Impôts des entreprises (avecretailleau.fr)",SRC.rtFisc]]));
})();

/* ===== Philippe : sujets « Pas encore vérifié » remplis depuis edouardphilippe.fr le 27 déc. 2026 (18 thèmes et moteur de recherche du site) ===== */
(()=>{const B="https://www.edouardphilippe.fr/programme";SRC.phEnt=B+"/entreprises";const S="Programme, edouardphilippe.fr, déc. 2026";
const set=(t,a,s,c,e)=>{POS[t].philippe=NBW([a,s,c,e])};
set("tpe","Aucune mesure propre aux petites entreprises. Pour toutes : aucun nouvel impôt ni nouvelle norme pendant le quinquennat, une loi par an pour supprimer des normes, déclaration au lieu d'autorisation pour de nombreuses procédures, délais divisés par deux ; plus de cotisation patronale au-delà de la 37e heure ; pacte Dutreil maintenu pour transmettre les entreprises familiales ; 50 Md€ d'impôts de production en moins contre 50 Md€ d'aides en moins",S+" (Entreprises et industrie, Finances publiques)","o","Moins de normes pour toutes les entreprises, mais les impôts de production pèsent surtout sur les moyennes et grandes, et les aides supprimées ne sont pas listées");
set("territoires","Les maires touchent la TVA des logements neufs construits dans leur commune et décident de l'encadrement des loyers, de l'attribution des logements sociaux et des aides à la rénovation et à la pierre ; incitations fiscales au logement privé dans les communes à plus de 40 % de logements sociaux ; pouvoir de police des maires renforcé ; un quart de l'effort budgétaire porté par l'État et les collectivités",S+" (Logement, Sécurité, Finances publiques)","n","");
set("sport","Seulement « favoriser le sport dès l'école, puis tout au long de la vie », contre le surpoids et l'obésité : sans mesure",S+" (Santé)","g","Trop vague pour être évalué");
set("culture","Aucune mesure : la culture n'est pas un des 18 thèmes de son programme, et son moteur de recherche répond « le programme ne traite pas encore ce sujet » pour le patrimoine et les artistes",S,"g","");
set("mer","Aucune mesure sur la mer ou la pêche ; seulement deux fois plus de navires outre-mer, contre le narcotrafic",S+" (Outre-mer)","g","");
set("animaux","Aucune mesure : son moteur de recherche répond « le programme ne traite pas encore ce sujet »",S,"g","");
ECO.austerite.forEach(r=>{if(r[0]==="philippe")r[1]="Près de 150 Md€ d'économies, 250 000 postes de fonctionnaires en moins, déficit sous 2,5 % du PIB"});
BUDGET.philippe="Près de 150 Md€ d'économies pour un déficit sous 2,5 % du PIB ; pas de détail mesure par mesure";
SETX("philippe",{docs:Object.assign({},EXTRA.philippe.docs,{d:"27 déc. 2026",t:"Programme « volume 1 » publié en 18 thèmes sur son site, mis à jour jusqu'au 21 décembre 2026. D'autres propositions sont annoncées. Le 27 déc. 2026, son moteur de recherche répond « le programme ne traite pas encore ce sujet » pour les animaux, le patrimoine, le monde rural, la mer ou les indépendants ; rien non plus sur la culture ou la laïcité."})});
FX("philippe","src",s=>(s||[]).concat([["Entreprises et industrie (edouardphilippe.fr)",SRC.phEnt]]));
})();

/* ===== Glucksmann : sujets « Pas encore vérifié » remplis le 27 déc. 2026 depuis « Notre vision pour la France, Acte I » (Place publique, 42 chantiers) ; rien de neuf sur glucks2027.fr depuis le 23 déc. ===== */
(()=>{const S="Place publique, « Acte I », 2026";
const set=(t,a,c,e,s)=>{POS[t].glucksmann=NBW([a,s||S,c,e])};
set("handicap","Un référent social unique pour tout le parcours ; accessibilité universelle étendue à tous les handicaps (cognitifs, sensoriels, mentaux), en priorité dans les transports en commun ; obligation d'accessibilité rétablie pour tous les logements neufs ; bureaux de vote, sites et documents électoraux accessibles ; pour les aidant·es, un service de relais et de répit et une indemnité d'aidant familial à l'étude","v","Plus d'accessibilité et des démarches simplifiées");
set("sport","Plan « Sport pour tous » ; Pass'Sport Santé à tous les âges ; rénovation des équipements conditionnée au sport féminin et au parasport, premier contrat pro des jeunes sportives et athlètes handisport exonéré de charges ; contribution solidaire sur les gros transferts, au profit des équipements et des associations ; fédérations aux pouvoirs de régulation accrus","v","Le sport plus accessible");
set("famille","Protection de l'enfance : pilotage commun État-départements, contrôle indépendant avec aides ou sanctions pour les départements défaillants, plafond de suivis par professionnel·le de l'ASE, plus aucune structure à but lucratif ; crèches privées strictement encadrées, avec un statut de crèche « sous contrat » ; indemnité d'aidant familial à l'étude","v","Mieux protéger les enfants");
set("justice","« Choc » de justice de proximité pour les délits mineurs (médiation, travaux d'intérêt général, sanctions pédagogiques) ; deux fois plus de Maisons du droit et de la justice ; justice restaurative développée ; peines adaptées et prisons rénovées contre la surpopulation ; plus d'effectifs judiciaires et pénitentiaires, mieux payés","v","Une justice plus proche et plus de moyens");
set("discrim","Défenseur des droits renforcé, avec injonctions et sanctions ; formation obligatoire aux discriminations pour policier·es, magistrat·es, soignant·es et enseignant·es ; récépissés de contrôle d'identité généralisés ; filiation des couples LGBTQIA+ alignée sur celle des couples hétérosexuels ; droit à l'autodétermination de genre ; pratiques de conversion interdites dans toute l'UE ; lieux de culte juifs et musulmans protégés","v","Protège contre les discriminations");
set("laicite","Laïcité garantie à l'école ; Miviludes renforcée contre les dérives sectaires ; régimes dérogatoires à la loi de 1905 abolis progressivement ; classes découvertes et colonies pour tous les enfants ; un « rite de passage républicain » à la majorité ; comité indépendant pour contrôler le contrat d'engagement républicain des associations","n","");
set("territoires","Service public de transport rural, trains légers dans les zones rurales ; fonds national pour aider les collectivités à acheter du foncier et y construire du logement abordable, droit de préemption élargi sur les immeubles vides ; deux fois plus de Maisons du droit, surtout dans les zones isolées","n","");
set("mer","Quotas de pêche redistribués au profit de la pêche artisanale et côtière ; méga-chalutiers exclus des eaux côtières ; aires marines protégées « réellement protégées » du chalutage ; transmission des activités de pêche facilitée","v","Mieux protéger les ressources marines et les petits pêcheurs");
set("outremer","Conglomérats démantelés contre la vie chère ; prix des produits de première nécessité plafonnés, tarifs des télécoms et des livres alignés sur l'Hexagone ; une part de l'octroi de mer réservée aux investissements locaux ; plan « Eau » ; transports adaptés (bus, téléphériques, liaisons maritimes) ; en Nouvelle-Calédonie, retour à l'esprit des accords de Nouméa","v","Moins de vie chère et de meilleurs services essentiels");
set("animaux","Plan pour les animaux de compagnie (traçabilité, commerce encadré, stérilisation) ; moratoire sur la chasse des espèces menacées ; fin progressive de l'élevage en cage et interdiction de l'élevage pour la fourrure, à porter au niveau européen ; abattoirs modernisés et abattoirs mobiles ; faire reconnaître que l'abattage rituel est compatible avec un étourdissement réversible, comme en Belgique ; moins d'animaux dans la recherche","v","Mieux protéger les animaux");
SETX("glucksmann",{docs:Object.assign({},EXTRA.glucksmann.docs,{d:"27 déc. 2026",t:"Sur glucks2027.fr : un livret de 24 pages sur la révolution écologique (« les 100 premiers jours », 9 nov. 2026), un simulateur de salaire et un cahier de campagne (travail, école, écologie, numérique, déc. 2026) ; rien de neuf au 27 déc. 2026. Pas encore de programme complet : pour les autres sujets, la fiche s'appuie sur « Notre vision pour la France, Acte I », le projet de Place publique en 42 chantiers."})});
})();

/* ===== Lisnard : lien « Programme » vers son site officiel (27 déc. 2026) ===== */
SETX("lisnard",{prog:Object.assign({},EXTRA.lisnard.prog,{t:"Pas encore de programme officiel : au 27 décembre 2026, son site de campagne lisnard2027.fr indique qu'il « ouvre prochainement ». En attendant : les textes d'orientation et les 245 mesures de Nouvelle Énergie, et ses discours",u:"https://www.unenouvelleenergie.fr/notre-programme/"})});
POS.tpe.glucksmann=NBW(["Commerce de proximité en zone rurale et TPE-PME soutenus par des accompagnements ciblés, en priorité pour les projets sociaux ou écologiques, financés par une « taxe Amazon » sur les grandes plateformes de vente en ligne à l'étude ; accords de branche de nouveau prioritaires sur les accords d'entreprise ; agence de financement de l'économie sociale et solidaire","Place publique, « Acte I », 2026","v","Soutient le petit commerce face aux grandes plateformes"]);

/* ===== Villepin : sujets « Pas encore vérifié » remplis le 27 déc. 2026 depuis « Réussir à nouveau » (258 propositions, lafrancehumaniste.fr) ===== */
(()=>{const S="« Réussir à nouveau », lafrancehumaniste.fr, 20 nov. 2026";
const set=(t,a,c,e)=>{POS[t].villepin=NBW([a,S,c,e||""])};
set("travail","Charte des droits sociaux dans la Constitution, avec un domaine réservé aux partenaires sociaux (durée du travail, salaires, revalorisation du Smic) ; adhésion à un syndicat proposée à chaque embauche, avec un chèque syndical payé par l'État ; « sécurité sociale professionnelle » avec un revenu de transition et un droit à la requalification ; objectif « zéro accident du travail mortel » en 2032 ; consultation régulière sur l'IA dans les entreprises de plus de 50 salarié·es ; un juge professionnel dans chaque formation des prud'hommes","v","Plus de protections et de voix pour les salarié·es");
set("pompiers","Réserve citoyenne nationale de volontaires formés aux gestes de secours, avec un registre communal des compétences pour les catastrophes ; associations intégrées aux plans communaux de sauvegarde, exercices communs avec les secours ; un espace de fraîcheur à moins de 20 minutes pendant les canicules ; plans d'adaptation au climat signés avec les grandes villes","v","Mieux préparé aux catastrophes");
set("education","Métiers de l'enseignement revalorisés d'au moins 10 % ; moyens de l'éducation prioritaire répartis selon le profil social des élèves plutôt que par zones ; le privé sous contrat tenu de prendre sa part de la mixité sociale ; voie de présélection des futur·es enseignant·es dès le bac, réservée aux boursier·es ; 100 heures de pratique artistique par an ; internats d'excellence pour les métiers artisanaux et industriels ; enseignant·es spécialisé·es référent·es pour l'école inclusive ; exposition des enfants à l'IA graduée","v","Plus de moyens et de mixité à l'école");
set("sport","Loi de programmation 2028-2032 pour le droit au sport : « savoir-bouger » garanti à chaque enfant à la fin du CM2, plan « adolescentes en mouvement », équipements publics tous accessibles d'ici 2032 ; activité physique adaptée remboursée pour les malades ; Maisons des sports dans chaque bassin de vie ; États généraux du sport fin 2027 ; une part des revenus des jeunes sportif·ves mise à l'abri jusqu'à 18 ans","v","Le sport plus accessible");
set("culture","Statut des artistes avec un revenu garanti de 1 000 € par mois, géré par des chambres des artistes élues ; Maisons des Arts dans chaque bassin de vie ; taxe sur les billets des grandes salles et des festivals à but lucratif pour financer les petites salles ; taxe sur les contenus culturels générés par IA au profit de la création humaine, auteur·rices rémunéré·es quand leurs œuvres entraînent les IA ; 4 % de l'impôt sur le revenu affectés à l'audiovisuel public ; règles anticoncentration des médias revues","v","Plus de revenus et de moyens pour la création");
set("laicite","Aucune proposition consacrée à la laïcité ; le contrat d'engagement républicain imposé aux associations serait remplacé par une « charte des engagements réciproques »","n");
set("territoires","DATAR régionales et directions départementales de l'équipement recréées ; sous-préfectures renforcées, avec des délégué·es de l'État affecté·es aux mairies ; autonomie fiscale des collectivités renforcée ; Conseil des communes réuni chaque mois avec l'Élysée ; services publics essentiels à moins de vingt minutes ; plan « 10 000 cafés » pour les communes de moins de 3 500 habitants ; Plan Montagne 2050 et préfets de massif","n");
set("mer","Concertation pour un Plan Littoral 2050 (recul du trait de côte, assurances, tourisme) ; trois préfets maritimes outre-mer contre les trafics ; rien sur la pêche","g","Trop vague pour être évalué");
set("outremer","Loi-programme de développement sur quinze ans, construite avec chaque territoire, défiscalisation modulée selon les territoires et les secteurs ; Outre-mer dans le domaine réservé du Président, avec un secrétaire général à l'Élysée ; trois préfets maritimes (Fort-de-France, Saint-Denis, Papeete) contre les trafics et l'immigration illégale ; évolution institutionnelle possible jusqu'à l'autonomie si les populations le veulent ; retour au consensus en Nouvelle-Calédonie","n");
set("animaux","Aucune des 258 propositions ne porte sur la condition animale","g");
set("numerique","Consortium européen pour les modèles d'IA les plus avancés ; autorité de sûreté de l'IA ; coût énergétique des requêtes d'IA affiché ; « allocation universelle » d'usage de l'IA imposée aux fournisseurs ; CSG sur l'usage de l'IA par les entreprises ; algorithmes de défilement infini interdits ; Arcom habilitée à suspendre des contenus de plateformes ; déclaration des droits cognitifs en 2028","n");
set("tpe","Simplification administrative négociée avec les organisations de PME, aides à la trésorerie et aux fonds propres, commande publique plus accessible ; transmission d'entreprise de son vivant sans droits de succession, à un proche ou non, si les titres sont conservés ; impôts de production intégrés dans l'impôt sur les sociétés ; électricité au prix de production pour 95 % de la facture ; plus de 400 taxes ramenées à neuf impôts","v","Moins de formalités et de charges fixes pour les petites entreprises");
set("groupes","Contrats d'intérêt général avec les entreprises de plus de 1 000 salarié·es : leurs aides conditionnées à l'emploi des seniors, des jeunes et des personnes handicapées, à la baisse des émissions, à la R&D et à la limitation des ventes de titres hors d'Europe ; 30 % des sièges de leurs conseils d'administration aux salarié·es ; participation obligatoire dès 50 salarié·es, un euro pour deux euros de dividendes, dont la moitié pour la moitié la moins payée ; impôts de production intégrés dans l'impôt sur les sociétés","v","Les grands groupes partagent davantage avec leurs salarié·es");
set("commerce","Taxe carbone aux frontières de l'UE étendue et relevée progressivement ; « Buy European Act » pour orienter la commande publique ; une direction générale contre l'espionnage économique","n");
set("monde","Pacte de souveraineté européen et OTAN réformée ; effort de la loi de programmation militaire maintenu ; traité de l'ONU sur la sécurité de l'IA et nouveau traité de l'espace proposés ; aide au développement relancée ; francophonie comme premier espace de coopération","n");
SETX("villepin",{docs:Object.assign({},EXTRA.villepin.docs,{d:"27 déc. 2026",t:"Programme « Réussir à nouveau » : 258 propositions en 25 chapitres, publiées sur le site de La France humaniste le 20 novembre 2026 ; tous les thèmes de la fiche renseignés le 27 déc. 2026."})});
})();

/* ===== Roussel : sujets « Pas encore vérifié » remplis le 27 déc. 2026 ; d'abord les documents de campagne 2026 (bibliothèque de fabienroussel2027.fr), puis le programme de 2022 ===== */
(()=>{const R="https://www.fabienroussel2027.fr/resources/";
Object.assign(SRC,{rsPME:R+"ZXolDQ2YjnR1AjXONvShY/files/jONNyuDLMuFcElm6UtCRR",rsPomp:R+"tQ96wibziGLI0GbGcB5Dy/files/2vdU50dw8RdP4fOrXpfw3i",rsBib:"https://www.fabienroussel2027.fr/ressources",rs22:"https://assets.nationbuilder.com/pcf/pages/13815/attachments/original/1643123394/document_-_exe_8p_programme_stc.pdf?1643123394",rs22agri:"https://assets.nationbuilder.com/fabienroussel2022/pages/658/attachments/original/1647619657/prog_agriculture.pdf?1647619657"});
const P22="« La France des jours heureux », programme de 2022 (version de 8 pages)";
const set=(t,a,s,c,e)=>{POS[t].roussel=NBW([a,s,c,e||""])};
set("pompiers","Flotte de bombardiers d'eau renforcée par une filière française et européenne, nouvelles bases, 5 000 camions contre les feux de forêt ; plus de moyens pour les services d'incendie et de secours ; 21 000 sapeurs-pompiers professionnels de plus et un vrai statut pour les volontaires","Tract « Des moyens pour nos pompiers », fabienroussel2027.fr, 2026","v","Plus de moyens contre les feux");
set("tpe","« Pacte pour les PME, les artisans et les commerçants » : prêts à taux très bas, voire négatif, pour les TPE et PME qui investissent et embauchent ; impôts plus bas pour les petites entreprises, plus hauts pour les multinationales et les gros actionnaires ; factures d'énergie baissées de 30 % ; aides à la modernisation et à la rénovation énergétique ; 60 % de la commande publique aux entreprises françaises ; loyers commerciaux encadrés ; meilleure protection sociale des indépendant·es","« Lettre aux PME », fabienroussel2027.fr, déc. 2026","v","Moins de charges fixes pour les petites entreprises");
set("territoires","Commerces de proximité soutenus dans les centres-villes et les villages, avec des services publics maintenus et des loyers commerciaux encadrés (2026) ; petites lignes de train rouvertes (2022)","« Lettre aux PME », fabienroussel2027.fr, déc. 2026 ; "+P22,"n");
set("institutions","Fin de la « monarchie présidentielle » et élections à la proportionnelle ; droit de pétition à partir de 500 000 signatures, référendum d'initiative citoyenne à partir d'un million ; droit de vote des personnes étrangères aux élections locales et européennes (2022)",P22,"v","Plus de pouvoir aux citoyen·nes");
set("discrim","Racisme et antisémitisme « durement » sanctionnés ; plan de prévention et d'éducation contre les LGBTQI-phobies (2022)",P22,"v","Protège contre les discriminations");
set("laicite","Observatoire indépendant de la laïcité ; la laïcité comme pilier d'une nouvelle République (2022)",P22,"n");
set("handicap","Seule mesure en 2022 : l'AAH calculée sans les revenus du conjoint, en vigueur depuis octobre 2023 ; un « droit effectif à l'autonomie », sans détail",P22,"g","Déjà appliqué ; le reste trop vague pour être évalué");
set("agri","Prix plancher fixé chaque année par filière à partir des coûts de production ; objectif de 500 000 agriculteur·rices en 2030, aide à l'installation des jeunes doublée ; aides de la PAC concentrées sur les 60 premiers hectares et plafonnées à 150 000 € par ferme ; sortie des pesticides de synthèse d'ici 2030 ; assurance récolte publique ; aucune retraite agricole sous 1 200 € ; importations hors normes lourdement taxées (2022)","Programme agricole de 2022, fabienroussel2022","v","De meilleurs revenus pour les petites fermes");
set("commerce","Traités de libre-échange remis en cause, remplacés par des traités de coopération (2022) ; 60 % de la commande publique aux entreprises françaises (2026)",P22+" ; « Lettre aux PME », 2026","n");
const g=POS.groupes.roussel;POS.groupes.roussel=NBW([g[0]+" ; la moitié des droits de vote dans les conseils d'administration pour les salarié·es (Échirolles, 15 déc. 2026)",g[1]+" ; actualités, fabienroussel2027.fr, déc. 2026","v","Plus de pouvoir aux salarié·es dans les grandes entreprises"]);
SETX("roussel",{docs:Object.assign({},EXTRA.roussel.docs,{d:"27 déc. 2026",t:"20 mesures publiées sur son site de campagne, chacune avec une courte présentation, et une bibliothèque de tracts et de lettres (PME, pompiers, retraité·es, jeunesse, climat, services publics). Pas de chiffrage d'ensemble. Pour le reste, la fiche reprend son programme de 2022 ; famille, mer, outre-mer, animaux, sport et numérique restent à vérifier dans sa version complète.",u:(EXTRA.roussel.docs.u||[]).concat([["Bibliothèque de la campagne",SRC.rsBib]])})});
FX("roussel","src",s=>(s||[]).concat([["Lettre aux PME (fabienroussel2027.fr)",SRC.rsPME],["Tract pompiers (fabienroussel2027.fr)",SRC.rsPomp],["Programme de 2022, version de 8 pages (PCF)",SRC.rs22],["Programme agricole de 2022",SRC.rs22agri]]));
})();

/* ===== Roussel : programme complet de 2022 (« La France des jours heureux », 180 propositions) lu le 27 déc. 2026 pour les sujets restants ===== */
(()=>{SRC.rs22full="https://d3n8a8pro7vhmx.cloudfront.net/fabienroussel2022/pages/217/attachments/original/1643038967/exe_la_france_des_jours_heureux_LIVRE_stc.pdf?1643038967";
const S="« La France des jours heureux », programme complet de 2022";
const set=(t,a,c,e)=>{POS[t].roussel=NBW([a,S,c,e||""])};
set("handicap","Prestation universelle d'autonomie sans barrière d'âge, à la place de la PCH et de l'APA, et un revenu d'existence pour les personnes qui ne peuvent pas travailler ; accompagnement à domicile financé à 100 % ; obligation d'adaptation des logements neufs rétablie, aides publiques conditionnées à l'accessibilité ; obligations d'embauche des entreprises renforcées ; AESH recrutées en nombre, avec un statut ; service public de l'autonomie (2022)","v","Plus d'autonomie et d'accessibilité");
set("famille","Congé parental garanti aux deux parents, aligné sur la durée du congé maternité ; maternités de proximité rouvertes ; aide à la parentalité au retour de maternité partout ; PMI renforcée, avec un suivi régulier des tout-petits ; repas à 1 € à la cantine (2022)","v","Plus de soutien aux parents");
set("sport","Licences sportives payées à 50 % par l'État, selon des critères sociaux ; budget du sport doublé tout de suite, jusqu'à 1 % du budget de l'État en six ans ; 100 000 emplois associatifs d'utilité publique, notamment dans le sport et la culture (2022)","v","Le sport plus accessible");
set("mer","Grand ministère de la Mer ; conférence sur l'« économie bleue » pour la pêche artisanale, la rémunération des marins-pêcheurs et la construction navale ; ports et chantiers navals non privatisés, lutte contre les pavillons de complaisance et la pollution en mer ; traité mondial pour protéger les océans et moratoire sur l'exploitation minière des fonds marins ; 30 % d'espaces protégés sur terre et en mer (2022)","v","Mieux protéger la mer et les petits pêcheurs");
set("outremer","Une conférence dans chaque territoire d'outre-mer pour mettre fin aux écarts de prestations sociales et de droits avec l'Hexagone ; loi de programmation pour rattraper les retards de services publics (santé, transports, éducation, logement, eau) ; tarifs aériens et maritimes encadrés pour la continuité territoriale ; octroi de mer et fiscalité spécifique revus ; forêts primaires de Guyane protégées et projet de mine Montagne d'Or abandonné ; discussion sur l'autonomie avec les élu·es (2022)","v","Plus d'égalité avec l'Hexagone");
set("animaux","Élevages industriels limités et contrôlés, fin des structures comme la « ferme des mille vaches » ; fin des conditions indignes de transport et d'abattage des animaux (2022)","v","Mieux protéger les animaux d'élevage");
set("numerique","Lois jugées liberticides abrogées, dont la loi « Sécurité globale » ; protection contre la surveillance numérique de masse ; création protégée face à l'industrie numérique américaine (2022)","n");
set("institutions","Fin de l'élection du président au suffrage universel direct et primauté au Parlement ; 49.3 et article 40 de la Constitution abrogés ; proportionnelle intégrale ; référendum d'initiative citoyenne à partir d'un million de signatures, droit de pétition à 500 000 ; droit de vote des personnes étrangères aux élections locales et européennes (2022)","v","Plus de pouvoir au Parlement et aux citoyen·nes");
set("laicite","Observatoire indépendant de la laïcité ; débat avec les populations concernées pour sortir du Concordat d'Alsace-Moselle et des régimes particuliers d'outre-mer (2022)","n");
set("territoires","Commerces de proximité soutenus dans les centres-villes et les villages, avec des services publics maintenus et des loyers commerciaux encadrés (2026) ; République organisée à partir des communes et des départements, lois NOTRe et MAPTAM abrogées, clause de compétence générale rétablie, découpage des grandes régions revu ; petites lignes de train rouvertes (2022)","n");
POS.territoires.roussel[1]="« Lettre aux PME », fabienroussel2027.fr, déc. 2026 ; "+S;
SETX("roussel",{docs:Object.assign({},EXTRA.roussel.docs,{t:"20 mesures publiées sur son site de campagne, chacune avec une courte présentation, et une bibliothèque de tracts et de lettres (PME, pompiers, retraité·es, jeunesse, climat, services publics). Pas de chiffrage d'ensemble. Pour les sujets que ces documents ne traitent pas, la fiche reprend son programme complet de 2022, « La France des jours heureux » (180 propositions)."})});
FX("roussel","src",s=>(s||[]).concat([["Programme complet de 2022 (PCF)",SRC.rs22full]]));
})();

/* ===== Polony : livres Handicap et Outre-mer, propositions Alexandrie, Forêts, Entretien, Produire et Corse (npolony.fr, lus le 27 déc. 2026) ===== */
(()=>{const B="https://www.npolony.fr/projet/";
Object.assign(SRC,{npHand:B+"handicap",npOM:B+"outre-mer",npAlex:B+"alexandrie",npForets:B+"forets",npEntretien:B+"entretien",npProduire:B+"produire",npCorse:B+"corse"});
const H="Livre Handicap « Une France qui n'oublie personne », npolony.fr (version 4, 1er déc. 2026)",OM="Livre Outre-mer « Aux avant-postes de la France », npolony.fr (version 9, 29 nov. 2026)",AP="« Les autres propositions », npolony.fr",M="« 15 mesures pour changer la France », npolony.fr, déc. 2026",RIEN="Aucune mesure relevée dans les 15 mesures, les 15 autres propositions et les 3 livres publiés (outre-mer, handicap, école) ; son programme complet est annoncé pour janvier 2027";
const P=(t,x,s,c,w)=>{POS[t].polony=NBW([x,s,c,w||""])};
P("handicap","Plan en dix promesses : une solution scolaire pour chaque enfant (classes ULIS, places en IME), AESH fonctionnaires ; garder une part de l'AAH quand on travaille ; congé handicap de 16 semaines, payé selon le salaire, pour les parents et les proches aidants ; aides versées dès le dépôt du dossier à la MDPH ; bilans de dépistage remboursés à 100 % ; plan d'urgence contre les déserts psychiatriques ; gares et métros rendus accessibles et Fonds national handicap pour les communes ; droit au répit pour les aidants",H,"v","Plus de droits et d'accompagnement");
P("sport","Seule mesure relevée : le sport adapté dans chaque école (équipements, professeur·es d'EPS formé·es, partenariats avec les clubs handisport)",H,"v","Plus de sport pour les élèves handicapés");
P("numerique","Programme « Alexandrie » : les objets connectés devront continuer à marcher sans les serveurs du fabricant ; réparation logicielle et interopérabilité renforcées ; avant l'achat d'un jeu, d'un film ou d'une musique, durée de service et conditions de fin d'accès affichées, remboursements facilités ; outre-mer, téléphone et Internet aux mêmes prix que dans l'Hexagone",AP+" (Alexandrie) ; "+OM,"v","Mieux protégé·e face aux géants du numérique");
P("culture","Programme « Alexandrie » : la BnF renforcée pour conserver les jeux vidéo, logiciels et œuvres numériques, même quand un studio disparaît ; cultures et langues locales valorisées (Corse) ; son livre Culture est encore en rédaction",AP+" (Alexandrie, Corse)","v","Mieux conserver le patrimoine");
P("pompiers","Grand plan national de protection des forêts, avec plus de personnel et d'argent pour l'Office national des forêts ; filière française de bombardiers d'eau ; première flotte européenne contre les incendies",AP+" (Forêts)","v","Plus de moyens contre les feux de forêt");
P("services","Inventaire national de l'état réel des infrastructures, puis plan sur dix ans pour remettre à niveau ponts, voies ferrées, réseaux électriques, barrages, écoles, hôpitaux et réseaux d'eau ; 20 000 médecins dans les déserts médicaux (voir Santé)",AP+" (Entretien) ; "+M,"v","Services publics mieux entretenus");
P("territoires","Corse : pas de révision de la Constitution, mais plus de moyens d'agir pour la collectivité et les communes (levier fiscal, clause de compétence générale), un CHU et plus d'énergie produite sur l'île ; outre-mer : fiscalité locale rénovée, ingénierie publique pour les maires, normes simplifiées",AP+" (Corse) ; "+OM,"n");
P("mer","Loi de programmation pour la puissance maritime : patrouilleurs, drones et satellites pour surveiller les eaux d'outre-mer et lutter contre la pêche illégale ; ports, froid et conserveries pour transformer le poisson sur place ; inventaire public des ressources, fonds marins compris, avant toute décision ; débat sur une exploration pétrolière au large de la Guyane, qui demanderait une loi",OM,"n");
P("outremer","Pacte 2027-2037 en quinze engagements : eau potable 24 heures sur 24 d'ici 2032 ; observatoire des marges contre la vie chère ; octroi de mer supprimé sur les produits sans équivalent local, pertes des communes compensées ; continuité territoriale du fret et mêmes prix de téléphone et d'Internet que dans l'Hexagone ; fonds souverain pour produire sur place ; départementalisation de Mayotte achevée ; pas d'« État associé » pour la Nouvelle-Calédonie",OM+" ; "+M,"v","Plus d'égalité avec l'Hexagone");
P("monde","Politique « non alignée » : ni supplétif des États-Unis dans l'Indo-Pacifique, ni cession de ce rôle à l'Inde ; partenariats « d'égal à égal », à commencer par le Brésil ; son livre Europe et monde est encore en rédaction",OM,"n");
P("travail","Pas de mesure sur le droit du travail ou l'assurance chômage ; la contribution sur les gains de l'IA financerait en partie la reconversion des salarié·es concerné·es",M,"n");
P("tpe","Pas de mesure propre aux petites entreprises au niveau national ; outre-mer seulement : délais de paiement des hôpitaux et collectivités raccourcis, avances de trésorerie, heures supplémentaires exonérées au-delà d'un quota",OM,"n");
P("groupes","Fonds souverain d'au moins 400 Md€, alimenté par l'épargne des Français, pour un million d'emplois industriels d'ici 2040 ; aucune aide publique sans contrepartie productive ; l'État pourrait prendre des participations dans les secteurs stratégiques ; contribution sur les gains de l'IA versés en dividendes",M+" ; "+AP+" (Produire)","n");
for(const t of ["laicite","discrim","animaux"])P(t,RIEN,M+" ; "+AP,"g");
SETX("polony",{docs:Object.assign({},EXTRA.polony.docs,{d:"27 déc. 2026",t:"15 mesures détaillées (document de 20 pages), 15 autres propositions présentées en vidéo et trois livres thématiques sur quatorze (outre-mer, handicap, école). Programme complet et chiffré promis pour janvier 2027."})});
FX("polony","src",s=>(s||[]).concat([["Livre Handicap",SRC.npHand],["Livre Outre-mer",SRC.npOM]]));
})();

/* ===== Riner : riner2027.fr relu le 27 déc. 2026 (accueil, dix engagements, lettre, actualités) : toujours aucune mesure précise ===== */
(()=>{const S="Engagements prioritaires, riner2027.fr, déc. 2026",R="Aucune mesure : son site de campagne (dix engagements, lettre ouverte, actualités) n'aborde pas ce sujet (relu le 27 déc. 2026)";
const P=(t,x,s)=>{POS[t].riner=NBW([x,s||"",  "g",""])};
P("travail","« Récompenser l'effort, baisser les charges sur les salaires » : sans mesure",S);
P("territoires","Engagement « Santé & Territoires » : « en finir avec les déserts médicaux » ; rien sur les collectivités",S);
P("agri","Investir dans « son agriculture » pour la souveraineté : sans mesure",S);
P("numerique","Investir dans « sa cybersécurité » : sans mesure",S);
P("tpe","« Réduire les normes qui entravent [...] la compétitivité des entreprises » : sans mesure",S);
P("jeunesse","« Préparer nos jeunes aux défis et aux métiers de demain » : sans mesure",S);
P("famille","Rencontre avec des parents solos (23 nov. 2026), sans proposition",  "riner2027.fr, actualités, 23 nov. 2026");
P("discrim","Rencontre avec une association de mentorat contre les inégalités (23 nov. 2026), sans proposition","riner2027.fr, actualités, 23 nov. 2026");
P("outremer","Déplacements en Guadeloupe sur l'eau potable (27 déc. 2026), sans proposition publiée","riner2027.fr, agenda, déc. 2026");
for(const t of ["institutions","pompiers","laicite","logement","transports","mer","animaux","groupes","commerce"])P(t,R);
})();

/* ===== Zemmour : sujets restants tirés de son programme de 2022 « Pour que la France reste la France » (73 pages, PDF officiel de campagne), lu le 27 déc. 2026 ===== */
(()=>{SRC.ez22="https://assets.nationbuilder.com/themes/61c071ce4764e8b1483d1a8c/attachments/original/1648220408/programme_eric_zemmour_presidentielle_2022.pdf";
const S="« Pour que la France reste la France », programme de 2022",S26="Priorités, ericzemmour.fr, déc. 2026",BG="« Budget 2027 », plan de Reconquête, budget2027.fr";
const P=(t,x,s,c,w)=>{POS[t].zemmour=NBW([x,s,c,w||""])};
P("institutions","Référendum sur l'immigration, la sécurité et la justice le jour des législatives ; référendum obligatoire pour toute révision de la Constitution et tout nouveau traité européen ; lois françaises au-dessus des traités signés avant elles ; le Parlement réuni en Congrès pourrait passer outre une censure du Conseil constitutionnel, à la majorité des 3/5 (2022)",S,"r","Moins de contrôle des juges sur les lois");
P("pompiers","Aucune mesure relevée : ni dans ses priorités de 2026, ni dans son programme de 2022 (pas de chapitre sur les secours)",S26+" ; "+S,"g");
P("handicap","15 000 places de plus en établissements pour adultes ; 50 000 AESH de plus, accompagnement étendu à l'université ; statut des aidants familiaux, avec congés payés et droit au répit ; AAH sans les revenus du conjoint, déjà en vigueur depuis octobre 2023 (2022)",S,"v","Plus de places et d'accompagnant·es");
P("jeunesse","Service militaire volontaire pour 10 000 jeunes par an ; apprenti·es exonéré·es de cotisations jusqu'au Smic (au lieu de 79 % du Smic) ; campus régionaux de la formation professionnelle (2022) ; fin du collège unique (2026)",S+" ; "+S26,"n");
P("sport","Sport tout au long de la scolarité avec les clubs, à l'université et sur ordonnance ; athlètes voilées interdites en compétition officielle, athlètes trans obligé·es de concourir selon leur sexe de naissance ; neutralité politique imposée au mouvement sportif (2022)",S,"o","Plus de sport à l'école, mais des athlètes exclu·es");
P("famille","Prime de 10 000 € à la naissance en zone rurale ; allocations familiales sans condition de ressources, plafond du quotient familial doublé, 60 000 places de crèche ; fin de la PMA sans père (2022) ; allocations familiales réservées aux Français (2026)",S+" ; "+S26,"o","Plus d'aides pour les familles françaises ; PMA fermée aux femmes seules et aux couples de femmes");
P("laicite","Voile islamique interdit dans l'espace public ; minarets et mosquées « imposantes » interdits ; Frères musulmans et salafistes interdits ; contrôle strict des imams et fin des financements étrangers du culte musulman ; loi sur les prénoms rétablie par référendum (2022)",S,"r","Moins de liberté religieuse pour les musulman·es");
P("logement","Logement social réservé aux Français (2026) ; loi SRU et droit au logement opposable (DALO) supprimés, fin du droit au maintien dans les HLM, offices HLM obligés de vendre là où il y a plus d'un tiers de logements sociaux ; pas de droits de mutation pour un premier achat jusqu'à 250 000 €, squatteurs expulsés en 72 heures (2022)",S26+" ; "+S,"r","Moins de logements sociaux, plus d'aides à l'achat");
P("transports","40 centimes de taxes en moins par litre de carburant (2026) ; permis à points supprimé, retour aux 90 km/h, fin des zones à faibles émissions, amendes de stationnement plafonnées à 17 €, contrôle technique tous les trois ans ; petites lignes de train prioritaires pour la SNCF (2022)",S26+" ; "+S,"o","Conduire coûte moins cher ; moins de sécurité routière et de lutte contre la pollution");
P("agri","Fin des centrales d'achat communes de la grande distribution, plus de produits locaux dans les cantines ; moratoire sur les traités de libre-échange, importations interdites si elles ne respectent pas nos normes ; plus de normes européennes « surtransposées » ; aide aux jeunes agriculteurs augmentée, transmission familiale sans droits de succession ; mode d'abattage indiqué sur la viande (2022)",S,"o","Soutient le revenu paysan ; moins de normes environnementales");
P("territoires","1 000 médecins salariés par l'État dans les déserts médicaux, services hospitaliers de proximité, gendarmeries maintenues dans les villages, pas de fermeture d'école rurale sans l'accord du maire, fibre et 4G/5G partout (2022) ; mais 800 000 postes publics en moins dans son plan budgétaire de 2026",S+" ; "+BG,"o","Plus de services dans les campagnes, moins d'agents publics au total");
P("mer","Fonds marins explorés et exploités ; fin de tous les projets d'éoliennes en mer ; quotas de pêche plus favorables, flottes d'outre-mer sorties de la politique commune des pêches, plus d'élevage marin ; produits de la mer interdits s'ils ne respectent pas les normes européennes ; surveillance maritime renforcée (2022)",S,"o","Plus de pêche, moins de protection des fonds marins");
P("outremer","Plan santé et accès à l'eau ; pêche, agriculture et tourisme soutenus ; fin définitive des référendums d'indépendance en Nouvelle-Calédonie ; contrôle des frontières renforcé en Guyane et à Mayotte (2022)",S,"n");
P("animaux","Plus de moyens pour les refuges et contre les trafics ; contrôles de maltraitance renforcés dans les abattoirs et les élevages intensifs, sanctions alourdies ; mode d'abattage, avec ou sans étourdissement, indiqué sur la viande (2022)",S,"v","Mieux protéger les animaux");
P("numerique","Cloud et cybersécurité souverains ; données sensibles hébergées en France, par la loi ; haut débit pour tous ; toutes les démarches possibles en ligne ; programmation enseignée au collège et au lycée ; plus-values sur les cryptomonnaies exonérées si elles sont réinvesties (2022)",S,"v","Plus de souveraineté numérique");
P("tpe","Impôt sur les sociétés à 15 % pour les PME, artisans, commerçants et agriculteurs jusqu'à 300 000 € de bénéfices ; transmission d'entreprise familiale sans droits de donation ni de succession ; deux embauches en CDI sans cotisations patronales pendant deux ans sous 11 salarié·es ; « prime zéro charges » jusqu'à trois mois de salaire (2022)",S,"v","Moins d'impôts et de charges pour les petites entreprises");
P("groupes","30 Md€ d'impôts de production en moins (C3S, CVAE et CFE supprimées) ; aides publiques à rembourser en cas de délocalisation ; participation des salarié·es étendue aux entreprises de plus de 11 personnes ; consultation obligatoire du CSE à partir de 250 salarié·es seulement, au lieu de 50 (2022)",S,"o","Moins d'impôts pour les entreprises, moins de poids pour les CSE");
P("commerce","Une part de la commande publique réservée aux entreprises françaises ; « Patrie-score » sur les produits ; taxe carbone aux frontières de l'Union ; investissements étrangers contrôlés ; stocks de médicaments et de biens stratégiques ; moratoire sur les traités de libre-échange (2022)",S,"n");
FX("zemmour","src",s=>(s||[]).concat([["Programme de 2022 (PDF officiel)",SRC.ez22]]));
})();

/* ===== Dupont-Aignan : 17 sujets restants, lus dans « Notre projet » sur debout-la-france.fr (pages thématiques, lues le 27 déc. 2026) ===== */
(()=>{const B="https://www.debout-la-france.fr/projet/",S=p=>"« Notre projet », debout-la-france.fr ("+p+")";
const P=(t,x,p,c,w)=>{POS[t].dupontaignan=NBW([x,S(p),c,w||""])};
P("handicap","AAH augmentée d'environ 300 € pour les handicaps lourds, au niveau du seuil de pauvreté ; complément de ressources rétabli ; part fiscale complète dès le premier enfant handicapé ; AEEH sans obligation pour un parent d'arrêter de travailler ; place en établissement garantie après décision de la MDA ; quota de 6 % contrôlé, apprenti·es handicapé·es doublé·es ; calendrier pour faire enfin appliquer la loi de 2005 sur l'accessibilité ; plus d'AESH, au plus trois élèves par AESH","Handicap, 2026","v","Plus de revenus et d'accompagnement");
P("sport","Piscine à 1 € ; pass'Sport de 50 € pour tous les 6-18 ans ; sport à l'école, au collège et au lycée avec les clubs ; équipements adaptés aux personnes handicapées ; aides aux communes pour les clubs ; salaires des dirigeant·es de fédérations encadrés","Sport et associations","v","Le sport plus accessible");
P("culture","Budget d'entretien du patrimoine doublé à 1 Md€ par an, pris sur l'audiovisuel public, dont le budget serait divisé par deux (4 Md€ à 2 Md€) ; régime des intermittent·es maintenu et clarifié ; musées gratuits le dimanche ; pass Culture remplacé par un « ticket découverte » annuel pour les 14-18 ans ; écriture inclusive proscrite","Culture et patrimoine, 2026","o","Plus pour le patrimoine, moitié moins pour l'audiovisuel public");
P("justice","Peines de prison de moins d'un an à nouveau exécutées en prison ; peines planchers élargies ; perpétuité réelle ; référendum sur la peine de mort pour les meurtres d'enfants ; majorité pénale à 16 ans, aides sociales suspendues aux familles de mineurs délinquants ; budget de la justice porté de 10,1 à 15 Md€, plus de magistrats et de greffiers ; syndicats de magistrats remplacés par des associations ; jurys populaires rétablis","Justice, 2026","r","Peines plus lourdes, moins de marge pour les juges");
P("territoires","Régions et conseils régionaux supprimés au profit des départements et de l'État ; communes libres de quitter leur intercommunalité ; dotations des communes de moins de 5 000 habitants revalorisées ; maternités qui ne ferment plus, un hôpital avec urgences, scanner et IRM à moins de 45 minutes ; bourse aux étudiant·es en médecine contre trois ans en zone sous-dotée ; plus de zones blanches ; moratoire sur le « zéro artificialisation nette » et Office français de la biodiversité dissous","Équilibre du territoire, 2026","v","Plus de services et de moyens pour les communes rurales");
P("mer","Grand ministère de la Mer et des Outre-mer ; inventaire et exploitation des ressources des fonds marins (terres rares, nodules) « dans un cadre écologique strict » ; politique nationale des pêches, plan de désendettement des pêcheurs, arrêts biologiques rémunérés ; aires marines protégées étendues à 30 % des eaux françaises, dont 15 % en protection forte ; lutte contre le plastique en mer","Politique de la mer ; Environnement et énergie","o","Plus d'aires protégées et d'aide aux pêcheurs, mais exploitation des fonds marins");
P("outremer","Billets d'avion entre l'outre-mer et l'Hexagone deux fois moins chers ; octroi de mer remplacé par la TVA sur les produits sans concurrence locale ; réseaux d'eau potable remis à niveau ; écoles construites et rénovées ; autant de médecins par habitant que dans l'Hexagone ; plus de places au service militaire adapté ; frontières renforcées en Guyane et à Mayotte ; corps électoral dégelé en Nouvelle-Calédonie","Outre-mer, 2026","v","Plus d'égalité avec l'Hexagone");
P("animaux","Vidéosurveillance obligatoire dans les abattoirs ; abattage avec étourdissement négocié avec les cultes ; label « bien-être animal » ; refuges soutenus ; expérimentation animale interdite quand une alternative existe ; interdiction à vie d'avoir un animal pour qui l'abandonne ; plus de TVA sur les frais vétérinaires ; viande de cheval interdite","Bien-être animal","v","Mieux protéger les animaux");
P("numerique","Fonds souverain pour l'IA ; cloud souverain indépendant de Google, Amazon et Microsoft ; logiciels publics français pour les administrations ; transferts de données hors de France strictement encadrés ; géants du numérique obligés de payer leurs impôts en France ; cours d'IA dès le collège ; moins de données publiques en accès libre (open data)","Intelligence artificielle, 2026","v","Plus de souveraineté numérique, moins de données ouvertes");
P("tpe","Électricité deux fois moins chère (11 centimes le kWh, tarif national) ; 40 centimes de moins par litre de carburant ; normes divisées par deux, « zéro taxe et zéro norme supplémentaire » pour les TPE-PME ; impôts de production en baisse ; crédit d'impôt pour les entreprises qui réinvestissent en France","Produire en France, 2026","v","Moins de coûts et de normes pour les petites entreprises");
P("groupes","Impôts de production en baisse et crédit d'impôt si les bénéfices sont réinvestis en France ; monopole d'EDF rétabli ; décret « Montebourg » étendu à tous les secteurs, avec actions préférentielles, contre les rachats étrangers ; fonds de 4 Md€ par an pour l'investissement et les relocalisations","Produire en France, 2026","o","Moins d'impôts pour qui produit en France, plus de protection contre les rachats");
P("commerce","« Buy French Act » : commande publique réservée aux entreprises qui produisent en France, si le prix n'est pas plus de 50 % plus cher ; droits de douane compensateurs sur les importations qui ne respectent pas nos normes ; accords de libre-échange renégociés à la sortie de l'Union ; étiquetage du pays de fabrication obligatoire","Produire en France, 2026","n");
P("monde","Sortie du commandement intégré de l'OTAN ; sortie de l'Union européenne pour une « Europe des nations » ; paix en Ukraine puis partenariat avec la Russie ; aide au développement concentrée sur les pays francophones ; grand média de la francophonie (RFI, France 24, TV5 Monde)","Affaires étrangères, 2026","n");
P("education","Salaires nets des professeur·es +15 % en quatre ans ; 30 % d'heures de français et de maths en plus en primaire ; examen d'entrée au collège et brevet obligatoire pour aller au lycée ; retour des filières S, ES et L ; uniforme et signes religieux interdits pour tous ; programme d'éducation à la vie affective et sexuelle (EVARS) supprimé ; allocations familiales liées à l'assiduité ; plus de classes autorisées dans le privé","Éducation, 2026","o","Plus d'heures de fondamentaux et de salaire pour les profs ; plus de sélection et de sanctions");
P("jeunesse","Service national pour l'emploi pour les 18-25 ans sans diplôme, sur le modèle du service militaire adapté ; bourses au mérite dès le lycée ; Parcoursup réformé ; pass'Sport pour tous les 6-18 ans ; « ticket découverte » culturel pour les 14-18 ans","Éducation ; Sport ; Culture","n");
P("santenv","Plan contre la pollution des mers : 30 % d'aires marines protégées, zone de contrôle des émissions de soufre en Méditerranée, stations d'épuration ; obsolescence programmée sanctionnée ; constructions neuves poussées vers les friches ; mais Office français de la biodiversité dissous, et rien sur les pesticides ni sur la qualité de l'air","Environnement et énergie ; Équilibre du territoire, 2026","o","Moins de pollution en mer, moins de contrôle de la biodiversité");
P("pompiers","Pas de mesure sur les moyens des secours ; seulement des peines planchers pour toute agression de pompiers","Justice, 2026","g");
SETX("dupontaignan",{docs:Object.assign({},EXTRA.dupontaignan.docs,{d:"27 déc. 2026"})});
})();

/* ===== Kazib : 17 sujets restants. Rien dans les premières mesures 2026 → programme de 2022 (« Un programme révolutionnaire », 68 pages, lien donné sur anasse2027.fr/programme), lu le 27 déc. 2026 : sommaire, p. 14, 16-17, 19, 23-32, 35-36, 43, 50-54, 58-60, 62-63. ===== */
(()=>{SRC.rp22="https://anasse2027.fr/programme/programme-2022.pdf";
const S="« Un programme révolutionnaire », programme de 2022 (anasse2027.fr)";
const P=(t,x,c,w)=>{POS[t].kazib=NBW([x,S,c,w||""])};
const N="Aucune mesure : ni ses premières mesures de 2026 (six axes et dépliant), ni son programme de 2022 n'abordent ce sujet (relu le 27 déc. 2026)";
P("impots","En 2022 : TVA supprimée ; impôt sur le revenu beaucoup plus progressif, jusqu'à 100 % sur les revenus du capital au-delà de 260 000 € ; impôt sur la fortune rétabli ; impôt sur les sociétés à 50 % au moins ; amendes plus lourdes contre la fraude fiscale","v","Moins d'impôts pour la plupart, beaucoup plus pour les plus riches");
P("transports","En 2022 : transports gratuits partout ; développement « sans précédent » des transports collectifs, en expropriant les grands groupes de l'automobile et de la métallurgie","v","Gratuité pour tous et toutes");
P("justice","En 2022 : juges élus au suffrage direct ; procès avec jurés populaires généralisés ; magistrat·es payé·es au salaire médian","n","Change qui juge, sans dire comment l'indépendance serait garantie");
P("famille","En 2022 : PMA et filiation garanties pour les personnes trans ; moyens « massifs » pour les structures d'accueil des jeunes LGBTI victimes de violences dans leur famille ; allocation d'autonomie pour tous les jeunes dès 16 ans","v","Plus de droits et de protection");
P("agri","En 2022 : aides et crédits à taux zéro réservés en priorité aux petits producteurs et aux éleveurs, plutôt qu'aux grands groupes ; grande distribution expropriée","v","Pour les petites exploitations");
P("tpe","En 2022 : crédits à taux zéro pour les petits producteurs, artisans et commerçants menacés de faillite, par un monopole public du crédit ; les aides publiques leur iraient en priorité","v","Plus de crédit pour les petites entreprises");
P("numerique","En 2022 : accès au téléphone et à internet gratuit","v","Gratuité");
P("outremer","En 2022 : droit à l'autodétermination et à l'indépendance pour la Guadeloupe, la Kanaky-Nouvelle-Calédonie, la Guyane, La Réunion, la Martinique et la Polynésie, avec des réparations ; en 2026 : « libération de la Kanaky »","n","");
P("territoires","En 2022 : droit à l'autodétermination, y compris à la séparation, pour le Pays basque nord, la Bretagne et la Corse","n","");
P("europe","En 2022 : « ni Frexit ni Europe du capital » ; ni sortie de l'Union ni défense de l'Union actuelle, mais des « États-Unis socialistes d'Europe » dirigés par des gouvernements ouvriers","n","");
P("handicap","Aucune mesure propre au handicap ; seulement la hausse de toutes les allocations et des minima sociaux (2026 et 2022)","g");
P("sport",N,"g");P("culture",N,"g");P("pompiers",N,"g");P("mer",N,"g");P("animaux",N,"g");P("commerce",N,"g");
const d=EXTRA.kazib.docs;SETX("kazib",{docs:Object.assign({},d,{d:"27 déc. 2026",t:"Premières mesures en six axes sur son site et dans un dépliant de 4 pages ; le programme 2027 est « en cours d'élaboration ». Pour les sujets absents, nous reprenons le programme de 2022 que son site met en lien, et la fiche le signale.",u:d.u.concat([["Le programme de 2022 (anasse2027.fr)",SRC.rp22]])}),old:{y:"2022",t:"Anasse Kazib n'a pas encore publié de programme pour 2027. Les positions de cette page viennent de ses premières mesures de 2026 (six axes et dépliant) et, pour les sujets qui n'y figurent pas, du programme de 2022 de Révolution permanente, signalé comme tel."}});
})();
FX("kazib","src",s=>(s||[]).concat([["Programme de 2022 (anasse2027.fr)",SRC.rp22]]));

/* ===== Egger : 22 sujets restants, relus dans le programme de 28 pages (13 thèmes, p. 11 à 26) le 27 déc. 2026 ===== */
(()=>{const S="Programme de Solution démocratique, nov. 2026";
const P=(t,x,c,w)=>{POS[t].egger=NBW([x,S,c,w||""])};
const N="Aucune mesure : son programme (13 thèmes, 28 pages) n'aborde pas ce sujet (relu le 27 déc. 2026)";
const E="Aucune mesure : le chapitre « Économie et budget » ne dit que comment voter le budget (référendum chaque année, aucun déficit sans l'accord des électeurs, budget proposé par les citoyen·nes) (relu le 27 déc. 2026)";
P("salaires",E,"g");P("impots",E,"g");P("travail",E,"g");
P("tpe","Protéger celles et ceux qui travaillent, entreprennent ou investissent, quelle que soit la taille de leur investissement, contre les changements soudains de la loi et les excès de bureaucratie ; rien de plus précis","n");
P("groupes","Même règle pour toutes les entreprises : les protéger des changements soudains de la loi et des excès de bureaucratie ; rien de plus précis","n");
P("commerce","Pas de mesure propre au commerce ; tout traité qui engage durablement la France, commercial ou non, ne serait ratifié qu'avec l'accord des électeurs","g");
P("pompiers","Pas de mesure sur les secours ; en cas de crise, les décisions d'urgence seraient validées par le Parlement puis par un vote citoyen rapide, et la population « préparée aux crises »","g");
P("santenv","Pas de mesure précise : un bilan des politiques de protection de l'environnement (efficacité, qui en paie le coût) et les principales politiques soumises à référendum","g");
P("jeunesse","Pas de mesure pour les jeunes ; pour l'enseignement supérieur, une commission de spécialistes étudierait les modèles étrangers « les plus performants et les plus inclusifs »","g");
P("famille","Pas de mesure pour les familles ; des études puis des consultations sur l'avenir démographique (vieillissement, faible natalité)","g");
["handicap","sport","culture","egalite","discrim","laicite","logement","transports","agri","mer","animaux","numerique"].forEach(t=>P(t,N,"g"));
SETX("egger",{docs:Object.assign({},EXTRA.egger.docs,{d:"27 déc. 2026"})});
})();

/* ===== Asselineau : 10 sujets restants, relus dans le programme présidentiel de 2022 (27 engagements, upr.fr) le 27 déc. 2026 ; source officielle pour l'Europe ; chiffrage reclassé (2022, sans chiffrage d'ensemble) ===== */
(()=>{const S="Programme présidentiel de 2022, upr.fr (programme 2027 en cours d'élaboration)";
const P=(t,x,c,w)=>{POS[t].asselineau=NBW([x,S,c,w||""])};
P("travail","Un million d'emplois promis en trois ans grâce à la sortie de l'euro et à la baisse des cotisations des PME ; allocations chômage supprimées après deux refus d'offres d'embauche ; emplois aidés réduits ; plus de participation des salarié·es au capital, reprises d'usines par des coopératives","o","Plus d'emplois annoncés, mais des chômeur·ses sanctionné·es");
P("tpe","Cotisations patronales des PME (moins de 50 M€ de chiffre d'affaires) baissées de 50 % ; normes simplifiées ; 5 % de cotisations en moins pour les entreprises qui respectent l'égalité salariale","v","Moins de charges pour les petites entreprises");
P("commerce","Contrôle des changes, des capitaux et des marchandises ; négociations de type TAFTA arrêtées et CETA dénoncé ; retour au franc pour rééquilibrer la balance commerciale en trois ans","n");
P("territoires","Conseils régionaux supprimés et conseillers départementaux divisés par deux ; dotations des communes de moins de 5 000 habitants remontées au niveau de 2014 ; fusions de communes soumises à référendum ; obligations de service public renforcées dans les zones rurales","v","Plus de moyens pour les petites communes");
P("santenv","Pesticides dangereux pour la santé et la biodiversité interdits, dont le glyphosate ; règles plus strictes pour la restauration rapide et la qualité de ses produits ; moratoire de 5 ans sur les nouvelles zones commerciales en périphérie des villes de moins de 30 000 habitants","v","Moins de pesticides");
P("sport","Cours de sport pour enfants et ados dans les installations des écoles, en dehors des heures de classe ; part des clubs détenue par des actionnaires étrangers limitée","v","Sport plus accessible aux jeunes");
P("egalite","5 % de cotisations en moins pour les entreprises qui respectent l'égalité salariale femmes-hommes ; toutes les plaintes pour violences traitées, éloignement du conjoint violent et bracelets anti-rapprochement appliqués","v","Contre les inégalités et les violences");
P("discrim","Aucune mesure contre les discriminations ; fin des subventions publiques aux groupes jugés « communautaristes, racialistes, sexistes ou séparatistes » ; naturalisation réservée à qui montre une « claire volonté d'assimilation »","o","Moins d'aides à certaines associations");
P("pompiers","Aucune mesure : son programme de 2022 (27 engagements) n'aborde pas ce sujet (relu le 27 déc. 2026)","g");
P("mer","Aucune mesure sur la pêche ou le littoral ; seule la « défense maritime » est citée parmi les priorités de l'armée (relu le 27 déc. 2026)","g");
P("europe","Dénoncer les traités européens, sortir de l'Union européenne et de l'euro, et de l'OTAN (« Frexit »)","n");
SETX("asselineau",{ch:["partiel","Programme de 2022 : plus de 27 Md€ d'économies par an annoncées, dont 12 Md€ de contribution à l'Union européenne ; pas de chiffrage d'ensemble.",EXTRA.asselineau.ch[2]],docs:Object.assign({},EXTRA.asselineau.docs,{d:"27 déc. 2026"})});
})();

/* ===== Lassalle et Markovic : transports, relus le 27 déc. 2026 ===== */
POS.transports.lassalle=NBW(["Transports publics gratuits ou à tarif préférentiel pour les jeunes ; transports maintenus ou créés dans les campagnes pour les désenclaver ; autoroutes renationalisées ; TVA sur les carburants baissée de 20 % à 5,5 % ; équipements urbains adaptés aux personnes à mobilité réduite","Propositions pour la France, programme de 2022 (resistons-france.fr)","v","Moins cher, surtout pour les jeunes et les campagnes"]);
POS.transports.markovic=NBW(["Passages pour la faune sur les routes et les voies ferrées (écoponts) ; recherche et équipements contre les collisions entre animaux et véhicules, ralentisseurs sur les zones à risque ; l'avenir des voitures thermiques tranché par un grand débat national puis un référendum","Programme national du Parti animaliste (2022) et communiqué de candidature (2 oct. 2026), parti-animaliste.fr","n",""]);

/* ===== Kazib traité comme les autres (27 déc. 2026) : là où ses mesures 2026 sont muettes, le programme de 2022 compte aussi dans les thermomètres et les fiches santé, retraites, logement et climat ===== */
(()=>{const S2="Programme (6 axes) et dépliant, anasse2027.fr, 2026 ; programme de 2022 pour le reste";
const U22=["Le programme de 2022 (anasse2027.fr)",SRC.rp22];
const A=(t,add,c,w)=>{const o=POS[t].kazib;POS[t].kazib=NBW([o[0]+" ; en 2022 : "+add,S2,c||o[2],w===undefined?o[3]:w])};
A("sante","Sécurité sociale universelle qui rembourse intégralement les soins, payée par les cotisations patronales, mutuelles intégrées ; industrie pharmaceutique nationalisée sans indemnité");
A("retraites","minimum vieillesse et pensions au moins au niveau du Smic, quelle que soit la carrière ; taux plein après 37,5 années de cotisation ; travail de nuit interdit dans les secteurs non essentiels");
A("logement","logements vides réquisitionnés sans indemnité, marchands de sommeil expropriés, loyers baissés dans les zones de spéculation, plan de construction de logements sociaux « éco-compatibles »");
POS.climat.kazib=NBW(["En 2026 : production planifiée « dans le respect de l'environnement », sans mesure précise ; en 2022 : transports publics gratuits partout et développement « sans précédent » des transports collectifs, groupes de l'automobile et de la métallurgie expropriés ; sortie des énergies fossiles et du nucléaire voulue, en expropriant le secteur de l'énergie, sans calendrier ; aucun objectif chiffré",S2,"o","Des mesures pour les transports, aucun objectif ni calendrier"]);
const W="Mesures de 2026 et, pour ce qu'elles ne couvrent pas, programme de 2022 (signalé « en 2022 »). Programme 2027 en cours d'élaboration : la note pourra changer.";
const T=TH.sante.d.kazib;T.d.rac=[1,0,"en 2022 : Sécurité sociale universelle qui rembourse intégralement les soins, payée par les cotisations patronales ; en 2026 : avortement, PMA et transitions libres et gratuits"];T.why=W;T.u=T.u.concat([U22]);
const P=TH.pa.d.kazib;P.d.ret=[1,0,"en 2022 : pensions au moins au niveau du Smic, soit au moins 270 € de plus par mois pour cette retraitée avec le Smic actuel (1 478 € net), selon notre calcul ; retraite à 60 ans (2026)"];P.why=P.why+" "+W;P.u=P.u.concat([U22]);
const C=TH.clim.d.kazib;C.d.tra=[1,0,"en 2022 : transports publics gratuits partout, développement « sans précédent » des transports collectifs, groupes de l'automobile expropriés pour réorienter leur production"];C.d.log=[0.5,0,"en 2022 : plan de construction de logements sociaux « éco-compatibles » et rénovation de logements vides, sans objectif d'économie d'énergie (compte moitié)"];C.d.ele=[0,0,"en 2022 : sortie des énergies fossiles et du nucléaire voulue, en expropriant le secteur de l'énergie, sans calendrier ni mesure pour l'éolien et le solaire"];C.why=W;C.u=C.u.concat([U22]);
const V=TH.sp.d.kazib;V.why=W;V.u=(V.u||[]).concat([U22]);
})();

/* ===== « N'en parle pas » sans endroit : cases relues sur les sites officiels le 27 déc. 2026 (santé et environnement, égalité) ; sources vides complétées ===== */
(()=>{const A1="Place publique, « Acte I », 2026",D="27 déc. 2026";
const P=(t,id,x,s,c,w)=>{POS[t][id]=NBW([x,s,c,w||""])};
P("santenv","glucksmann","Glyphosate, néonicotinoïdes et objets du quotidien contenant des PFAS interdits ; zones sans pesticides autour des captages d'eau, des écoles et des établissements sensibles ; intrants chimiques « massivement » réduits ; règlements européens sur la qualité de l'air et de l'eau",A1+" (chantiers 14 et 15)","v","Moins d'exposition aux produits dangereux");
P("agri","glucksmann","Aides de la PAC réformées : fin des aides à l'hectare, plafonnement, soutien aux petites fermes, au bio et aux jeunes ; revenu de transition écologique ; prix planchers ; mesures miroirs et refus du Mercosur ; intrants chimiques « massivement » réduits ; cantines bio et locales",A1+" (chantier 14)","v","Plus de revenu pour la plupart des agriculteur·rices");
P("egalite","glucksmann","Plan d'un milliard d'euros contre les violences sexistes et sexuelles, sur le modèle espagnol, bracelets anti-rapprochement généralisés ; contraception gratuite, protections périodiques remboursées, congé menstruel ; congé parental réformé et droit opposable à une place de garde ; écarts de salaire rendus transparents et employeurs discriminants plus sanctionnés",A1+" (chantier 38)","v","Contre les violences et les inégalités");
P("santenv","villepin","Un Institut de santé environnementale pour étudier l'effet des pollutions et des pesticides sur la santé ; usage des pesticides divisé par deux d'ici 2030 ; une juridiction spécialisée pour l'eau, l'air, le sol et le vivant ; des « sanctuaires de fraîcheur » à moins de 20 minutes pendant les canicules","« Réussir à nouveau », lafrancehumaniste.fr, 20 nov. 2026 (propositions 23, 217 à 219)","v","Moins de pesticides, mieux étudiés");
P("santenv","philippe","Rien sur les pesticides ni la pollution : le moteur de recherche de son programme répond « le programme ne traite pas encore ce sujet » ; un plan pour rendre toutes les rivières baignables ; plus aucune règle agricole française au-delà des règles européennes (« zéro surtransposition »)","Programme, edouardphilippe.fr (Adaptation climatique), nov.-déc. 2026","o","Rivières plus propres, mais moins de règles agricoles");
P("santenv","roussel","Rien dans ses 20 mesures de 2026 ; en 2022 : plan de sortie des pesticides de synthèse d'ici 2030, avec un accompagnement de tous les agriculteur·rices et des moyens pour le biocontrôle ; importations qui ne respectent pas nos normes sanitaires lourdement taxées ; une police sanitaire et environnementale européenne","Programme pour l'agriculture et l'alimentation, 2022 (fabienroussel2022.fr, p. 4) ; « Ce que nous ferons », fabienroussel2027.fr","v","Moins de pesticides");
P("santenv","lepen","Aucune mesure sur les pesticides, les PFAS ou la pollution dans ses documents de 2026 (discours d'Orléans, tracts, plans) ni dans ses « 22 mesures » de 2022 ; elle promet une « réduction drastique des normes » et de rompre avec la « décroissance » agricole","Site de campagne marinelepen.com (relu le "+D+") ; « 22 mesures », 2022","g");
P("santenv","zemmour","Aucune mesure sur les pesticides, les PFAS ou la pollution, ni dans ses priorités de 2026, ni dans son programme de 2022 ; il veut seulement ne plus « surtransposer » les normes européennes en agriculture (2022)","Priorités, ericzemmour.fr, déc. 2026 ; « Pour que la France reste la France », programme de 2022","g");
P("egalite","polony","Aucune mesure sur l'égalité femmes-hommes dans ses 15 mesures, ses 15 autres propositions et ses 3 livres publiés (Outre-mer, Handicap, École) ; la mesure 15 vise les violences sexuelles sur les enfants","Le projet, npolony.fr (relu le "+D+")","g");
const L="Textes de campagne, npa-revolutionnaires.org (juin-nov. 2026)";
["culture","numerique","mer","sport","famille","animaux"].forEach(t=>{const o=POS[t].labib;if(o&&!o[1])POS[t].labib=NBW([o[0],L,o[2],o[3]])});
for(const t of Object.keys(POS)){const o=POS[t].riner;if(o&&!o[1]&&o[2]==="g")POS[t].riner=NBW([o[0],"Site de campagne, riner2027.fr",o[2],o[3]])}
})();

/* ===== Lisnard : sources officielles à la place de votons-2027.fr (tout relu sur unenouvelleenergie.fr le 28 déc. 2026 :
   trois axes, cinq pages thématiques, carnets santé et agriculture, Livre noir de la bureaucratie, questions-réponses).
   Retiré car introuvable sur son site : gouvernement de 12 ministres, loi d'habilitation dans les 30 premiers jours,
   DRH de l'État, fin des charges patronales pour l'emploi à domicile au Smic.
   Le PDF du discours de Saint-Raphaël ne répond plus (accès refusé) : lien vers la vidéo de sa chaîne officielle. ===== */
(()=>{const oldStR=SRC.neStR;
Object.assign(SRC,{
 neEduP:"https://www.unenouvelleenergie.fr/notre-programme/education/",
 neSecP:"https://www.unenouvelleenergie.fr/notre-programme/securite/",
 neSanP:"https://www.unenouvelleenergie.fr/notre-programme/sante/",
 neAgrP:"https://www.unenouvelleenergie.fr/notre-programme/agriculture/",
 neImmP:"https://www.unenouvelleenergie.fr/notre-programme/immigration/",
 neCSan:"https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/05/Livret-Sante-Nouvelle-Energie.pdf",
 neCAgr:"https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/06/AGRICULTURE.pdf",
 neNoir:"https://www.unenouvelleenergie.fr/api/media/file/Nouvelle_energie_Livre_noir_pages_20_24_inversees.pdf",
 neBur:"https://www.unenouvelleenergie.fr/david-lisnard-devoile-son-plan-pour-en-finir-avec-la-bureaucratie/",
 neAgen:"https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-des-normes-et-des-agences-de-l-etat/",
 neStR:"https://www.youtube.com/watch?v=f3-ZBwDk9a8"
});
const sp=x=>x.replace(/[\u00a0\u202f]/g,' ');
const gq=x=>typeof x==='string'?x.replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»'):x;
const fin=a=>NBW(a).map(gq);
const LN="Livre noir de la bureaucratie (Nouvelle Énergie, 2026)",AX1="axe « Être maître de notre destin »",AX2="axe « Réussir une nouvelle ambition française »",AX3="axe « Générer un renouveau civique »",
 Q="Questions-réponses du site de Nouvelle Énergie, nov. 2026",SR="Discours de Saint-Raphaël, 3 juill. 2026",
 VIDE="trois axes, cinq pages thématiques, carnets santé et agriculture, Livre noir de la bureaucratie, relus le 28 déc. 2026",
 PRG="Site de Nouvelle Énergie, « Notre programme » et documents liés";
const S=(t,src,rep,c)=>{const o=POS[t].lisnard;let x=sp(o[0]);for(const [a,b] of rep||[]){if(!x.includes(a)){console.warn("Lisnard "+t+" : texte introuvable",a);continue}x=x.replace(a,b)}POS[t].lisnard=fin([x,src,c||o[2],sp(o[3]||"")])};
S("institutions",SR+" ; programme de Nouvelle Énergie, "+AX1+" et page « Immigration » ; "+Q,
 [["un gouvernement de 12 ministres ; une loi pour réformer l'État par ordonnances, déposée dans les 30 premiers jours ; des directeurs d'administration révocables",
   "la moitié des agences et opérateurs de l'État supprimée par ordonnances ; des directeurs d'administration centrale recrutés sur contrats d'objectifs, et un « spoil system » pour la haute administration"]]);
S("impots",Q+" ; programme, "+AX2+" ; "+LN,[["(10 nov. 2026) ;","(10 nov. 2026), le Livre noir parlant de remplacer l'IFI par un impôt foncier sur la valeur réelle des biens ;"]]);
S("travail","Programme de Nouvelle Énergie, "+AX2+" ; "+LN+" ; "+Q);
S("services","BFMTV et Le Figaro, 22 nov. 2026, via le site de Nouvelle Énergie ; programme, "+AX1+" ; "+LN);
S("sante","Page « Santé » et carnet santé de Nouvelle Énergie (mai 2026) ; discours de La Gagne, 29 août 2026");
S("pompiers",LN);
S("handicap",LN+" ; "+SR);
S("santenv",LN+" ; carnet agriculture et "+AX3+" ; Assemblée nationale (distances actuelles) ; Pleinchamp (loi Duplomb)");
S("climat","Programme de Nouvelle Énergie, "+AX3+" ; "+LN);
S("education","Page « Éducation » et "+AX3+" du programme de Nouvelle Énergie ; "+LN);
S("jeunesse",LN+" ; programme de Nouvelle Énergie, "+AX3+" et page « Sécurité »");
S("sport",LN+" ; carnet santé de Nouvelle Énergie (mai 2026)");
S("culture","Programme de Nouvelle Énergie, "+AX3);
S("famille","Programme de Nouvelle Énergie, "+AX2+" et page « Éducation » ; "+LN+" ; "+SR);
S("justice","Programme de Nouvelle Énergie, "+AX2+" et page « Sécurité » ; "+SR+" ; "+Q,[["« vraie perpétuité »","perpétuité réelle"]]);
POS.egalite.lisnard=fin(["Aucune mesure sur l'égalité femmes-hommes dans son programme ("+VIDE+")",PRG,"g",""]);
POS.mer.lisnard=fin(["Aucune mesure sur la pêche ou la mer : le programme ne cite la mer que comme un lieu où stocker du carbone ("+VIDE+")",PRG,"g",""]);
S("discrim","Pages « Immigration » et « Sécurité » du programme de Nouvelle Énergie ; "+LN,[["limitée aux soins vitaux","limitée aux soins vitaux, aux maladies transmissibles et à la grossesse"]]);
S("securite","Programme de Nouvelle Énergie, page « Sécurité » et "+AX2);
S("logement",SR+" ; "+LN+" ; programme, "+AX2);
S("transports","Programme de Nouvelle Énergie, "+AX2+" ; "+Q);
S("outremer","Programme de Nouvelle Énergie, page « Sécurité »");
POS.animaux.lisnard=fin(["Demander que le sexage des œufs, qui évite d'éliminer les poussins mâles, devienne obligatoire dans toute l'Union européenne ; faute d'accord sous deux ans, suspendre l'obligation française, et faire de même pour toutes les règles françaises de bien-être animal qui n'ont pas d'équivalent aux frontières",LN,POS.animaux.lisnard[2],sp(POS.animaux.lisnard[3]||"")]);
S("numerique",LN+" ; programme, "+AX2);
S("tpe",LN+" ; "+Q+" (successions) ; discours de Benfeld, 25 sept. 2026",[["plus de charges patronales pour l'emploi à domicile payé au Smic ; ",""]]);
S("groupes","Programme de Nouvelle Énergie, "+AX2+" ; "+LN);
S("commerce","Page « Agriculture » et carnet agriculture de Nouvelle Énergie (2026) ; "+LN);
S("immigration","Programme de Nouvelle Énergie, page « Immigration » et "+AX2);
S("europe","Programme de Nouvelle Énergie, "+AX1+" ; page « Agriculture » et carnet agriculture");
const left=THEMES.filter(t=>POS[t.id].lisnard&&/votons/.test(POS[t.id].lisnard[1])).map(t=>t.id);if(left.length)console.warn("Lisnard : votons encore cité",left);
/* fiche, profil, démocratie, thermomètres, fiches pratiques */
const c=CANDS.find(x=>x.id==="lisnard");
const rep=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=rep(o[i]);return o}if(o&&typeof o==='object'){for(const k of Object.keys(o))o[k]=rep(o[k]);return o}return o===oldStR?SRC.neStR:o};
[c,EXTRA.lisnard,PROFILS.lisnard,DEMO.lisnard,TH.sante.d.lisnard,TH.pa.d.lisnard,TH.sp.d.lisnard,TH.clim.d.lisnard].forEach(rep);
c.src=c.src.filter(s=>!/votons/.test(s[1])).map(s=>/Saint-Raphaël/.test(s[0])?[s[0].replace("(PDF)","(vidéo)"),s[1]]:s);
c.src.splice(1,0,["Livre noir de la bureaucratie (PDF)",SRC.neNoir],["Carnet santé (PDF)",SRC.neCSan],["Carnet agriculture (PDF)",SRC.neCAgr]);
PROFILS.lisnard.u=SRC.neImmP;
DEMO.lisnard.u=DEMO.lisnard.u.map(s=>/votons/.test(s[1])?["Programme, page Immigration (Nouvelle Énergie)",SRC.neImmP]:/Saint-Raphaël/.test(s[0])?[s[0]+" (vidéo)",s[1]]:s);
{const r=DEMOP.who.find(r=>sp(r[0])==="Le pouvoir du Parlement");const e=r&&r[1].find(x=>x[0]==="lisnard");if(e)e[1]=gq(NB12("réformer l'État par ordonnances, dont la suppression de la moitié des agences et opérateurs publics"));else console.warn("DEMOP Lisnard introuvable")}
TH.sante.d.lisnard.u=[["Page « Santé » du programme",SRC.neSanP],["Carnet santé (PDF)",SRC.neCSan],["Sécurité sociale (questions-réponses)",SRC.neSecu]];
TH.clim.d.lisnard.u=[["Programme, axe « Générer un renouveau civique »",SRC.neAxe3],["Livre noir de la bureaucratie (PDF)",SRC.neNoir],["Carnet agriculture (PDF)",SRC.neCAgr]];
{const f=FICHES.find(x=>x.id==="ecole");if(f)f.kidSrc=[["Programme, page Éducation (Nouvelle Énergie)",SRC.neEduP],["Livre noir de la bureaucratie (PDF)",SRC.neNoir]]}
SETX("lisnard",{prog:Object.assign({},EXTRA.lisnard.prog,{t:gq("Pas encore de programme officiel : au 28 décembre 2026, son site de campagne lisnard2027.fr indique qu'il « ouvre prochainement ». En attendant : sur le site de Nouvelle Énergie, trois textes d'orientation, cinq pages thématiques, deux carnets (santé, agriculture), le « Livre noir de la bureaucratie » et des questions-réponses, plus ses discours")}),
 docs:{d:"28 déc. 2026",t:gq(NB12("Trois textes d'orientation et cinq pages thématiques (éducation, sécurité, santé, agriculture, immigration), deux carnets (santé, agriculture), un « Livre noir de la bureaucratie » de 24 pages et des questions-réponses. Rien sur les droits des femmes ni sur la mer. Le PDF de son discours de Saint-Raphaël n'est plus accessible : nous renvoyons à la vidéo. Son programme officiel n'est pas encore présenté.")),
  u:[["Notre programme",SRC.nePrg],["Livre noir (PDF)",SRC.neNoir],["Carnet santé (PDF)",SRC.neCSan],["Carnet agriculture (PDF)",SRC.neCAgr],["Est-il chiffré ?",SRC.neFAQchif]]}});
})();

/* ===== Philippe (groupes, commerce) et Arthaud (logement) : relus sur les sites officiels le 28 déc. 2026, plus de renvoi à votons-2027.fr ===== */
(()=>{const PE="Programme, page « Entreprises et industrie », edouardphilippe.fr (18 nov. 2026)";
POS.groupes.philippe=NBW([POS.groupes.philippe[0],PE,POS.groupes.philippe[2],POS.groupes.philippe[3]||""]);
POS.commerce.philippe=NBW(["Protéger le marché européen face à la Chine : dans les secteurs stratégiques, imposer aux entreprises chinoises des transferts de technologie, des quotas de production et des coentreprises ; un prix du carbone aux frontières européennes ; achever le marché unique européen et l'union des marchés de capitaux",PE,POS.commerce.philippe[2],POS.commerce.philippe[3]||""]);
POS.logement.arthaud=NBW(["Pas de mesure sur le logement : son dépliant de campagne dénonce les « loyers exorbitants » sans rien proposer","Dépliant de campagne, 3 nov. 2026, nathalie-arthaud.info","g",POS.logement.arthaud[3]||""]);
})();

/* ===== v41 : « Pour vous » en trois colonnes, cases à cocher (2 janv. 2027).
   Chaque case renvoie aux sujets qui la concernent (th) et, quand il existe, au calcul déjà fait pour cette situation (calc = id d'EFFETS).
   wait : sujet pas encore créé ; en attendant, on montre les sujets les plus proches et on le dit. ===== */
const CASES=[
 {id:'qui',t:'Qui je suis',g:[
  ['Mon âge',[
   ['lyceen','Lycéen·ne',['education','jeunesse']],
   ['etudiant','Étudiant·e',['jeunesse','education','logement'],'etudiant'],
   ['jeune','Moins de 30 ans',['jeunesse','travail','logement']],
   ['retraite','Retraité·e',['retraites','sante','salaires'],'retraite'],
   ['dependance','Personne âgée en perte d\'autonomie',['sante','handicap','services']]]],
  ['Moi',[
   ['femme','Femme ou personne non binaire',['egalite','discrim','sante']],
   ['lgbt','Personne LGBTQIA+',['discrim','famille','egalite']],
   ['trans','Personne trans',['discrim','sante']],
   ['aah','Personne handicapée',['handicap','services'],'aah'],
   ['religion','Je porte un signe religieux',['laicite','discrim']],
   ['resident','Je vis en France sans la nationalité française',['immigration','discrim'],'resident'],
   ['binational','Binational·e',['immigration','discrim']]]],
  ['Ma famille',[
   ['parent','Parent',['famille','education'],'parent'],
   ['solo','Parent solo',['famille','salaires','logement'],'parent'],
   ['nombreuse','Famille nombreuse',['famille','impots']],
   ['seule','Je veux faire un enfant seule',['famille','sante','discrim']],
   ['femmes','Couple de femmes',['famille','discrim']],
   ['copar','Coparentalité',['famille']],
   ['recompo','Famille recomposée',['famille','impots']],
   ['enceinte','J\'attends un enfant',['famille','sante','travail']],
   ['aidant','Proche aidant·e',['handicap','sante','travail']]]],
  ['Où je vis',[
   ['campagne','À la campagne',['territoires','services','transports','sante']],
   ['quartier','Dans un quartier populaire',['services','securite','discrim','logement']],
   ['outremer','En outre-mer',['outremer','services']],
   ['voiture','Je dépends de ma voiture',['transports','salaires','climat']]]],
  ['Mon logement',[
   ['locataire','Locataire',['logement']],
   ['hlm','En HLM ou en attente d\'un HLM',['logement','services']],
   ['proprio','Propriétaire',['logement','impots']],
   ['sanslogis','Sans logement stable',['logement','services']]]]]},
 {id:'job',t:'Mon travail, mes revenus',g:[
  ['Mes revenus',[
   ['smic','Au Smic',['salaires','impots','travail'],'smic'],
   ['r2000','Moins de 2 000 € net par mois',['salaires','impots']],
   ['r4000','De 2 000 à 4 000 € net par mois',['salaires','impots']],
   ['r4000p','Plus de 4 000 € net par mois',['impots','salaires']],
   ['chomage','Au chômage ou au RSA',['travail','salaires'],'chomage'],
   ['apl','Je touche les APL ou la prime d\'activité',['logement','salaires']]]],
  ['Mon statut',[
   ['ouvrier','Ouvrier·e',['salaires','travail','retraites']],
   ['employe','Employé·e',['salaires','travail']],
   ['cadre','Cadre',['impots','travail','retraites']],
   ['precaire','En intérim ou en CDD',['travail','salaires']],
   ['apprenti','Apprenti·e',['jeunesse','travail','education']],
   ['fonction','Agent·e du service public',['services','salaires'],'fonction'],
   ['cheminot','Cheminot·e (SNCF)',['transports','retraites','services']],
   ['auto','Auto-entrepreneur·e',['tpe','impots'],'auto'],
   ['artisan','Artisan·e',['tpe','impots']],
   ['commercant','Commerçant·e',['tpe','impots','commerce']],
   ['tpe','Patron·ne de TPE ou de PME',['tpe','impots'],'tpe'],
   ['liberal','Profession libérale',['tpe','impots']],
   ['plateforme','Livreur·euse ou chauffeur·euse de plateforme',['travail','numerique']]]],
  ['Mon métier',[
   ['soignant','Soignant·e',['sante','services','salaires']],
   ['aidedom','Aide à domicile',['handicap','sante','salaires']],
   ['enseignant','Enseignant·e',['education','services','salaires']],
   ['police','Policier·e ou gendarme',['securite','justice']],
   ['militaire','Militaire',['europe','monde']],
   ['pompier','Pompier·e volontaire',['pompiers']],
   ['culture','Intermittent·e, métiers de la culture',['culture'],'culture'],
   ['auteur','Artiste-auteur·e',['culture','tpe']],
   ['agri_petit','Agriculteur·rice, petite ou moyenne exploitation',['agri','commerce','santenv'],'agri_petit'],
   ['agri_grand','Agriculteur·rice, grande exploitation',['agri','commerce','santenv'],'agri_grand'],
   ['peche','Pêcheur·euse',['mer','commerce']],
   ['routier','Chauffeur·euse routier·e',['transports','travail']]]],
  ['Mon avenir',[
   ['ia','Mon métier est menacé par l\'IA',['numerique','travail']],
   ['futur','Bientôt à la retraite',['retraites'],'futur'],
   ['penible','Métier pénible ou carrière longue',['retraites','travail']],
   ['trous','Carrière avec des trous (chômage, temps partiel, enfants)',['retraites','travail','egalite']]]]]},
 {id:'val',t:'Ce qui compte pour moi',g:[
  ['',[
   ['v_climat','Le climat',['climat'],'ecolo'],
   ['v_biodiv','La biodiversité et les pesticides',['santenv','agri']],
   ['v_eau','L\'eau',['santenv','agri','climat'],null,1],
   ['v_alim','L\'agriculture et l\'alimentation',['agri']],
   ['v_pa','Le pouvoir d\'achat',['salaires']],
   ['v_sante','La santé et les déserts médicaux',['sante']],
   ['v_mentale','La santé mentale',['sante'],null,1],
   ['v_ecole','L\'école',['education']],
   ['v_jeunes','Les jeunes',['jeunesse']],
   ['v_sport','Le sport',['sport']],
   ['v_culture','La culture',['culture']],
   ['v_animaux','Le bien-être animal',['animaux']],
   ['v_mer','La mer',['mer']],
   ['v_femmes','Les droits des femmes',['egalite']],
   ['v_lgbt','Les droits LGBTQIA+',['discrim','famille'],null,1],
   ['v_discrim','Les discriminations',['discrim']],
   ['v_laicite','La laïcité',['laicite']],
   ['v_securite','La sécurité',['securite']],
   ['v_justice','La justice',['justice']],
   ['v_demo','La démocratie',['institutions']],
   ['v_ia','Le numérique et l\'IA',['numerique']],
   ['v_europe','L\'Europe et la défense',['europe']],
   ['v_monde','La paix et la politique étrangère',['monde']],
   ['v_immig','L\'immigration',['immigration']],
   ['v_logement','Le logement',['logement']],
   ['v_transports','Les transports',['transports']],
   ['v_impots','Les impôts',['impots']],
   ['v_services','Les services publics',['services']],
   ['v_handicap','Le handicap',['handicap']]]]]}];
const CASE={};CASES.forEach(col=>col.g.forEach(([gt,it])=>it.forEach(([id,l,th,calc,wait])=>{CASE[id]={id,l,th,calc:calc||null,wait:!!wait,col:col.id}})));
/* Correction : dans cinq calculs, le lien de la source était rangé à la place du montant (il s'affichait « https://… € par mois »). On le range en source. */
EFFETS.forEach(p=>Object.values(p.c).forEach(e=>{if(typeof e[2]==='string'&&/^https?:/.test(e[2])){e[4]=e[2];e[2]=null}}));
