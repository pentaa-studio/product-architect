// Les activités de chaque séance. Pour en ajouter : copier un bloc, changer l'id.
// kind : poll (sondage, plusieurs questions), word (nuage de mots), quiz (QCM noté).
// Dans un quiz, "ok" est l'index de la bonne réponse (0 = la première). Jamais envoyé aux téléphones.

export const SESSIONS = {
  s1: {
    deck: true,
    title: 'Séance 1 · Comprendre et qualifier',
    acts: [
      {
        id: 'depart', kind: 'poll', title: "D'où partez-vous ?",
        // always : posé dans l'espace à la première visite, sans que le formateur l'ouvre.
        always: true,
        questions: [
          { q: "Avez-vous déjà travaillé sur un produit ou une initiative IA ?", o: ['Oui', 'Non'] },
          { q: "Utilisez-vous l'IA dans votre travail ?", o: ['Chaque jour', 'De temps en temps', 'Presque jamais'] },
          { q: "Avez-vous déjà prototypé une app en langage naturel (vibe coding) ?", o: ['Oui', 'Non', "C'est quoi ?"] },
        ],
      },
      {
        id: 'tri', kind: 'poll', title: "Le tri des 8 US : l'IA, et quelle place ?",
        questions: [
          { q: "US1 · Décrire mon humeur", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US2 · Mes favoris", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US3 · Partager une playlist", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US4 · Le récap du lundi", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US5 · Taguer le catalogue", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US6 · Quand je zappe", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US7 · Pourquoi ce titre ?", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
          { q: "US8 · Ma semaine en musique", o: ["Sans IA", "IA invisible", "Fonction visible", "Cœur du produit"] },
        ],
      },
      {
        id: 'brique', kind: 'poll', title: 'Quelle brique pour chaque US ?',
        questions: [
          { q: "US1 · Décrire mon humeur", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US2 · Mes favoris", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US3 · Partager une playlist", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US4 · Le récap du lundi", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US5 · Taguer le catalogue", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US6 · Quand je zappe", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US7 · Pourquoi ce titre ?", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
          { q: "US8 · Ma semaine en musique", o: ["Sans IA", "Automatisation", "Workflow IA", "Assistant", "Agent"] },
        ],
      },
      {
        id: 'catalogue', kind: 'poll', title: 'Question flash · Le catalogue',
        questions: [{ q: "Est-ce qu'un LLM connaît le catalogue de Music Moods ?", o: ['Oui', 'Non'] }],
      },
      { id: 'ia', kind: 'word', title: "En un mot, c'est quoi l'IA pour vous ?", max: 3, always: true },
      {
        id: 'place1', kind: 'poll', title: "Brique 4 · La place de l'IA",
        questions: [{ q: "Dans Music Moods, la playlist d'humeur est…", o: ['Invisible', 'Une fonction visible', 'Le cœur du produit'] }],
      },
      {
        id: 'qcm', kind: 'quiz', title: 'QCM · 10 questions sur la séance',
        questions: [
          { q: "Un LLM a d'abord été entraîné à…", o: ['Chercher des réponses sur internet', 'Prédire le mot suivant', 'Appliquer des règles écrites par des humains', 'Comprendre le sens comme un humain'], ok: 1 },
          { q: "Via une API, comme dans un produit, on paie un LLM…", o: ['Au token', 'Au nombre d\'utilisateurs', 'À la réponse, prix fixe', 'Uniquement à l\'abonnement mensuel'], ok: 0 },
          { q: "La fenêtre de contexte, c'est…", o: ['La mémoire de toutes vos conversations passées', 'Le nombre maximum de tokens que le modèle lit à la fois', "L'interface où l'on tape sa question", 'La liste des outils auxquels il a accès'], ok: 1 },
          { q: "Un LLM connaît-il le catalogue de Music Moods ?", o: ['Oui, il connaît toutes les chansons', 'Oui, s\'il a accès à internet', 'Non : il faut lui donner le catalogue dans son contexte', 'Non, et on ne peut rien y faire'], ok: 2 },
          { q: "La suppression du bruit dans Google Meet, c'est une IA…", o: ['Invisible', 'Fonction visible', 'Cœur du produit', "Ce n'est pas de l'IA"], ok: 0 },
          { q: "« Je veux trier mes playlists par date d'écoute. » Verdict de la grille ?", o: ["Clairement de l'IA", 'Peut-être, creusez', 'Pas d\'IA, du dev classique', 'Un agent'], ok: 2 },
          { q: "En plus des 3 questions de la grille, laquelle faut-il toujours se poser ?", o: ['Le CEO en a-t-il envie ?', 'Peut-on tolérer une erreur ?', 'Combien de tokens fait l\'US ?', 'Les concurrents le font-ils ?'], ok: 1 },
          { q: "Chaque avis App Store est classé par l'IA, puis un ticket Jira est créé. Le chemin est fixé à l'avance. C'est…", o: ['Une automatisation', 'Un workflow IA', 'Un assistant', 'Un agent'], ok: 1 },
          { q: "Agent = modèle + …", o: ['Prompt', 'Harnais', 'Base de données', 'Interface'], ok: 1 },
          { q: "Le MCP, c'est…", o: ['Un modèle d\'Anthropic', 'Une prise standard entre l\'IA et vos outils', 'Une méthode d\'entraînement', 'Un type d\'agent'], ok: 1 },
        ],
      },
      {
        id: 'retient', kind: 'poll', title: "Ce qu'on retient",
        questions: [{ q: 'Lequel vous a le plus servi ?', o: ['Comprendre', 'Qualifier', 'Choisir'] }],
      },
      { id: 'repart', kind: 'word', title: 'Un mot pour dire avec quoi vous repartez', max: 1 },
    ],
  },
  s2: {
    deck: true,
    title: 'Séance 2 · Cadrer la valeur',
    acts: [
      {
        id: 'kpi', kind: 'poll', title: 'Brique 4 · Les KPI',
        questions: [{ q: 'Quel KPI la direction de Music Moods regarde-t-elle en premier ?', o: ['La rétention des abonnés', 'Le revenu par abonné', 'Le NPS', "Le temps d'écoute"] }],
      },
      {
        id: 'v1', kind: 'poll', title: 'Brique 7 · Le MVD',
        questions: [{ q: "Pour la V1 de la playlist d'humeur, on part sur…", o: ['Du prompting, catalogue dans le prompt', 'Un RAG', 'Du fine-tuning', 'Notre propre modèle'] }],
      },
      {
        id: 'chaine', kind: 'quiz', title: 'Quiz · À quel niveau de la chaîne ?',
        questions: [
          { q: 'Le % de titres réels dans les playlists générées', o: ['Opérationnel', 'Activation', 'Stratégique'], ok: 0 },
          { q: "Le taux d'écoute complète des playlists", o: ['Opérationnel', 'Activation', 'Stratégique'], ok: 1 },
          { q: 'Le taux de rétention des abonnés à 3 mois', o: ['Opérationnel', 'Activation', 'Stratégique'], ok: 2 },
          { q: 'Le temps de réponse du modèle', o: ['Opérationnel', 'Activation', 'Stratégique'], ok: 0 },
          { q: 'La part des playlists ajoutées aux favoris', o: ['Opérationnel', 'Activation', 'Stratégique'], ok: 1 },
        ],
      },
      {
        id: 'qcm', kind: 'quiz', title: 'QCM · 10 questions sur la séance',
        questions: [
          { q: "Les trois niveaux de la chaîne d'impact, dans l'ordre :", o: ['Stratégique, activation, opérationnel', 'Opérationnel, activation, stratégique', 'Activation, opérationnel, stratégique', 'Données, modèle, UX'], ok: 1 },
          { q: "Le taux d'écoute complète des playlists générées est un indicateur…", o: ['Opérationnel', "D'activation", 'Stratégique', 'De coût'], ok: 1 },
          { q: "Un modèle très précis que personne n'utilise…", o: ['Rapporte quand même', 'Ne rapporte rien', 'Finit toujours par rapporter', 'Est un KPI stratégique'], ok: 1 },
          { q: "Dans le retour d'expérience sur le churn, la première version reposait sur…", o: ['Un modèle de deep learning', 'Un agent', 'Des règles simples, sans IA', 'Un fine-tuning'], ok: 2 },
          { q: "Une hypothèse de la chaîne d'impact s'écrit…", o: ['Si…, alors…, ce qui…', 'En tant que…, je veux…', 'Étant donné…, quand…, alors…', 'Objectif, résultats clés'], ok: 0 },
          { q: "Chez Anthropic, un token généré coûte, par rapport à un token lu…", o: ['Le même prix', 'Moins cher', 'Environ 5 fois plus cher', '100 fois plus cher'], ok: 2 },
          { q: "Qu'est-ce qui fait le plus grimper la facture de tokens ?", o: ["Le nombre d'écrans de l'app", 'Le volume, la taille du contexte et le choix du modèle', 'Le nombre de développeurs', 'La langue des réponses'], ok: 1 },
          { q: "Pour adapter un modèle à son métier, on commence par…", o: ['Le fine-tuning', 'Entraîner son propre modèle', 'Le prompting, puis le RAG si besoin', 'Le modèle le plus gros'], ok: 2 },
          { q: "Le MVD, c'est le…", o: ['Minimum Viable Design', 'Minimum Valuable Data', 'Maximum Value Delivered', 'Model Validation Dataset'], ok: 1 },
          { q: "Lequel n'est PAS un coût caché d'un projet IA ?", o: ["L'évaluation des réponses", 'La conduite du changement', 'La maintenance des prompts', 'Le nom de la fonctionnalité'], ok: 3 },
        ],
      },
      {
        id: 'retient', kind: 'poll', title: "Ce qu'on retient",
        questions: [{ q: 'Lequel vous a le plus servi ?', o: ['Prouver', 'Chiffrer', 'Commencer petit'] }],
      },
      { id: 'repart', kind: 'word', title: 'Un mot pour dire avec quoi vous repartez', max: 1 },
    ],
  },
  s3: {
    deck: true,
    title: 'Séance 3 · Une journée de PM',
    acts: [
      {
        id: 'veille-vu', kind: 'poll', title: 'La veille · GPT‑6.3 Astra',
        questions: [{ q: 'GPT‑6.3 Astra est sorti : vous l\'avez vu passer ?', o: ["Oui, j'ai lu l'annonce", "J'en ai entendu parler", 'Première nouvelle'] }],
      },
      {
        id: 'veille-mm', kind: 'poll', title: 'La veille · Pour Music Moods',
        questions: [{ q: 'Le son et la vidéo en natif : utile pour Music Moods ?', o: ["Oui : lire l'humeur dans la voix", "Plus tard : une vidéo de l'instant", 'Non : pas pour notre MVP'] }],
      },
      { id: 'sources', kind: 'word', title: 'Qui suivez-vous ? Un nom, un compte, une newsletter', max: 3 },
      { id: 'demo-1', kind: 'poll', title: 'Pitch 1', questions: [{ q: 'Le pitch 1, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-2', kind: 'poll', title: 'Pitch 2', questions: [{ q: 'Le pitch 2, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-3', kind: 'poll', title: 'Pitch 3', questions: [{ q: 'Le pitch 3, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-4', kind: 'poll', title: 'Pitch 4', questions: [{ q: 'Le pitch 4, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-5', kind: 'poll', title: 'Pitch 5', questions: [{ q: 'Le pitch 5, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-6', kind: 'poll', title: 'Pitch 6', questions: [{ q: 'Le pitch 6, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-7', kind: 'poll', title: 'Pitch 7', questions: [{ q: 'Le pitch 7, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-8', kind: 'poll', title: 'Pitch 8', questions: [{ q: 'Le pitch 8, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-9', kind: 'poll', title: 'Pitch 9', questions: [{ q: 'Le pitch 9, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-10', kind: 'poll', title: 'Pitch 10', questions: [{ q: 'Le pitch 10, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-11', kind: 'poll', title: 'Pitch 11', questions: [{ q: 'Le pitch 11, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'demo-12', kind: 'poll', title: 'Pitch 12', questions: [{ q: 'Le pitch 12, pour vous ?', o: ["Je l'utiliserais", 'Intrigué', "J'ai volé une idée"] }] },
      { id: 'prix-demo', kind: 'word', title: 'Prix 1 · La démo qui donne envie : un prénom (pas le vôtre)', max: 1 },
      { id: 'prix-pattern', kind: 'word', title: "Prix 2 · Le pattern qu'on volerait : un prénom (pas le vôtre)", max: 1 },
      { id: 'prix-chiffre', kind: 'word', title: 'Prix 3 · Le chiffre le plus solide : un prénom (pas le vôtre)', max: 1 },
      {
        id: 'retient', kind: 'poll', title: 'Ce que vous emportez',
        questions: [{ q: 'Lequel vous servira le plus ?', o: ['Comprendre', 'Cadrer', 'Lancer', 'Designer', 'Prototyper'] }],
      },
      { id: 'repart', kind: 'word', title: 'Un mot pour dire avec quoi vous repartez', max: 1 },
    ],
  },
};


export function findAct(room, id) {
  const s = SESSIONS[room] || SESSIONS.s1;
  return s.acts.find(a => a.id === id) || null;
}

// Version sans les bonnes réponses, pour les téléphones.
export function publicAct(a) {
  if (!a) return null;
  return {
    id: a.id, kind: a.kind, title: a.title, max: a.max,
    questions: (a.questions || []).map(x => ({ q: x.q, o: x.o })),
  };
}
