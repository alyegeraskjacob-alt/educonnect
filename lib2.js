LIB.push(...[
['Investissement','Bases de l’investissement','Épargne de précaution d’abord. Diversifiez, investissez sur la durée, comprenez les risques et les frais. Info éducative, pas un conseil financier.'],
['Investissement','Intérêts composés','Les gains génèrent eux-mêmes des gains. Plus on commence tôt, plus l’effet est important.'],
['Investissement','Budget 50/30/20','Idée simple : 50 % besoins, 30 % envies, 20 % épargne ou remboursement de dettes. À adapter à votre situation.'],
['Entrepreneuriat','De l’idée au projet','Testez le problème auprès de vrais clients, créez un prototype simple, apprenez vite, puis améliorez (MVP).'],
['Entrepreneuriat','Business plan simple','Problème, solution, marché, concurrence, financement, équipe, plan d’action sur 12 mois.'],
['Entrepreneuriat','Résilience','Échouer fait partie du chemin. Analysez, ajustez, recommencez avec de meilleures informations.'],
['Développement personnel','Habitudes','Commencez petit : 2 minutes par jour. Associez la nouvelle habitude à une routine existante.'],
['Développement personnel','Confiance en soi','Fixez des petits objectifs, célébrez les progrès, apprenez de vos erreurs, entourez-vous de personnes bienveillantes.'],
['Développement personnel','Parler en public','Préparez 3 idées clés, entraînez-vous à voix haute, respirez lentement, regardez votre public.'],
['Développement personnel','Objectifs SMART','Spécifique, Mesurable, Atteignable, Réaliste, Temporel. Ex. : lire 10 pages par jour pendant 30 jours.'],
['Conseils','Orientation','Listez vos intérêts, vos forces et les métiers qui vous attirent. Rencontrez des professionnels et testez avec un stage.'],
['Conseils','Communiquer avec ses professeurs','Posez des questions précises, montrez ce que vous avez déjà essayé, demandez des conseils de progression.'],
['Détente','Quiz culture G : le saviez-vous ?','Le miel ne périme presque pas. Les pieuvres ont trois cœurs. Cliquez sur « Demander à l’IA » pour un mini-quiz !'],
['Détente','Jeux pour le cerveau','Sudoku, échecs, énigmes logiques, mots croisés : excellents pour la concentration et le raisonnement.'],
['Détente','Pause active','Marchez 5 minutes, étirez-vous, buvez de l’eau, regardez au loin pour reposer les yeux.'],
['Livres','Google Books','Recherchez dans des millions de livres : extraits, aperçus et parfois lecture complète gratuite.','https://books.google.com'],
['Livres','Google Scholar','Articles scientifiques, thèses et livres académiques. Utile pour citer des sources fiables.','https://scholar.google.com'],
['Recherche approfondie','Google Scholar','Recherchez des articles académiques, voyez qui les a cités et créez des alertes sur un sujet.','https://scholar.google.com'],
['Recherche approfondie','Google Books','Pour trouver quels livres parlent de votre sujet et lire des extraits.','https://books.google.com'],
['Livres','Gallica (BnF)','Bibliothèque numérique de la BnF : livres anciens, revues et documents en accès libre.','https://gallica.bnf.fr'],
['Livres','Wikisource','Textes littéraires du domaine public, gratuits et lisibles en ligne.','https://fr.wikisource.org'],
['Livres','Project Gutenberg','Plus de 70 000 livres gratuits du domaine public, en plusieurs langues.','https://www.gutenberg.org'],
['Livres','Open Library','Catalogue de livres à emprunter numériquement ou à rechercher.','https://openlibrary.org'],
['Livres','Internet Archive','Livres, revues et documents numérisés, consultables ou empruntables.','https://archive.org'],
['Livres','OpenStax','Manuels universitaires gratuits en sciences, maths, économie (surtout en anglais).','https://openstax.org'],
['Livres','Cairn.info','Revues et livres de sciences humaines et sociales (une partie en accès libre).','https://www.cairn.info'],
['Livres','OAPEN / DOAB','Livres académiques en accès libre.','https://www.oapen.org'],
['Livres','Livre : Atomic Habits (James Clear)','Habitudes et développement personnel.','https://openlibrary.org/search?q=Atomic%20Habits%20James%20Clear'],
['Livres','Livre : Sapiens (Yuval Noah Harari)','Histoire de l’humanité et culture générale.','https://openlibrary.org/search?q=Sapiens%20Harari'],
['Livres','Livre : Père riche, père pauvre (Robert Kiyosaki)','Introduction accessible à l’argent et à l’investissement.','https://openlibrary.org/search?q=Rich%20Dad%20Poor%20Dad'],
['Livres','Livre : The Lean Startup (Eric Ries)','Lancer un projet vite, tester et apprendre.','https://openlibrary.org/search?q=The%20Lean%20Startup%20Eric%20Ries'],
['Livres','Livre : Thinking, Fast and Slow (Daniel Kahneman)','Comprendre comment nous pensons et décidons.','https://openlibrary.org/search?q=Thinking%20Fast%20and%20Slow'],
['Livres','Livre : Life 3.0 (Max Tegmark)','Réflexion sur l’intelligence artificielle et notre avenir.','https://openlibrary.org/search?q=Life%203.0%20Tegmark'],
['Livres','Livre : L’investisseur intelligent (Benjamin Graham)','Classique de l’investissement à long terme.','https://openlibrary.org/search?q=The%20Intelligent%20Investor'],
['Livres','Livre : Le Petit Prince (Antoine de Saint-Exupéry)','Classique littéraire à lire à tout âge.','https://openlibrary.org/search?q=Le%20Petit%20Prince']]);
let cat='Tout';
function renderLib(){const cs=['Tout',...new Set(LIB.map(x=>x[0]))];$('cats').innerHTML=cs.map(c=>`<button class="${c===cat?'':'s'}" onclick="cat='${c}';renderLib()">${c}</button>`).join('');
 const q=$('ls').value.toLowerCase();
 $('lib').innerHTML=LIB.filter(x=>(cat==='Tout'||x[0]===cat)&&(x[1]+x[2]).toLowerCase().includes(q)).map(x=>`<div class="card"><span class="tag">${x[0]}</span><h3 style="margin:6px 0 4px">${esc(x[1])}</h3><div>${esc(x[2])}</div>${x[3]?`<p><a href="${x[3]}" target="_blank" rel="noopener">Ouvrir le lien ↗</a></p>`:''}<button class="s" style="margin-top:8px" onclick="askAbout('${esc(x[1]).replace(/'/g,'')}')">Demander à l’IA</button></div>`).join('')||'<p class="mu">Aucun résultat.</p>'}
function askAbout(t){show('ai');ask('Explique-moi en détail avec un exemple : '+t)}
renderLib();
