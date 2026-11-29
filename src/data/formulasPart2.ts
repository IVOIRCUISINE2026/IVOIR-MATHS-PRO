import { Formula } from '../types/math';

export const FORMULAS_PART_2: Formula[] = [
  // ======================== PROBABILITÉS (14) ========================
  {
    id: 'prob-1',
    categoryId: 'probabilites',
    title: 'Probabilité en situation d’équiprobabilité',
    latex: 'P(A) = \\frac{\\text{Nombre de cas favorables}}{\\text{Nombre de cas possibles}}',
    plainSearch: 'P(A) cas favorables cas possibles equiprobabilite',
    level: 'Collège',
    variables: [
      { symbol: 'A', meaning: 'Événement étudié.' },
      { symbol: 'P(A)', meaning: 'Probabilité de réalisation de A.' },
    ],
    conditions: 'Valable uniquement lorsque toutes les issues élémentaires ont la même chance de se produire.',
    example: {
      statement: 'On lance un dé équilibré à 6 faces. Quelle est la probabilité d’obtenir un nombre pair ?',
      steps: [
        'Issues possibles : $\\{1, 2, 3, 4, 5, 6\\}$ soit $6$ cas.',
        'Cas favorables (pairs) : $\\{2, 4, 6\\}$ soit $3$ cas.',
        'On calcule $P(A) = \\frac{3}{6} = \\frac{1}{2}$.',
      ],
      result: '0{,}5',
    },
  },
  {
    id: 'prob-2',
    categoryId: 'probabilites',
    title: 'Encadrement d’une probabilité',
    latex: '0 \\le P(A) \\le 1',
    plainSearch: '0<=P(A)<=1 encadrement probabilite',
    level: 'Collège',
    variables: [
      { symbol: 'P(A)', meaning: 'Probabilité d’un événement A quelconque.' },
    ],
    conditions: 'Toujours vraie pour toute probabilité.',
    example: {
      statement: 'Une élève trouve $P(A) = 1{,}25$ dans un exercice. Est-ce possible ?',
      steps: [
        'Toute probabilité doit être comprise entre $0$ et $1$.',
        'Comme $1{,}25 > 1$, ce résultat est impossible.',
      ],
      result: '\\text{Résultat impossible}',
    },
  },
  {
    id: 'prob-3',
    categoryId: 'probabilites',
    title: 'Probabilité de l’événement certain',
    latex: 'P(\\Omega) = 1',
    plainSearch: 'P(Omega)=1 univers evenement certain',
    level: 'Lycée',
    variables: [
      { symbol: '\\Omega', meaning: 'Univers des issues possibles.' },
    ],
    conditions: 'L’univers Ω regroupe toutes les issues de l’expérience aléatoire.',
    example: {
      statement: 'Un sac contient 3 billes vertes et 2 billes blanches. Probabilité de tirer une bille verte ou blanche ?',
      steps: [
        'L’événement « verte ou blanche » couvre tout l’univers $\\Omega$.',
        'On a $\\frac{3+2}{5} = \\frac{5}{5} = 1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'prob-4',
    categoryId: 'probabilites',
    title: 'Probabilité de l’événement impossible',
    latex: 'P(\\emptyset) = 0',
    plainSearch: 'P(vide)=0 evenement impossible',
    level: 'Collège',
    variables: [
      { symbol: '\\emptyset', meaning: 'Événement impossible (ensemble vide).' },
    ],
    conditions: 'Un événement ne contenant aucune issue a une probabilité nulle.',
    example: {
      statement: 'Probabilité d’obtenir $7$ avec un dé classique numéroté de $1$ à $6$.',
      steps: [
        'Aucune face ne porte le chiffre $7$ : c’est l’événement impossible $\\emptyset$.',
      ],
      result: '0',
    },
  },
  {
    id: 'prob-5',
    categoryId: 'probabilites',
    title: 'Probabilité de l’événement contraire',
    latex: 'P(\\overline{A}) = 1 - P(A)',
    plainSearch: 'P(A barre)=1-P(A) evenement contraire',
    level: 'Collège',
    variables: [
      { symbol: '\\overline{A}', meaning: 'Événement contraire (complémentaire) de A.' },
    ],
    conditions: 'Valable pour tout événement A.',
    example: {
      statement: 'La probabilité qu’il pleuve à Abidjan demain est $0{,}35$. Quelle est la probabilité qu’il ne pleuve pas ?',
      steps: [
        'On utilise $P(\\overline{A}) = 1 - P(A)$.',
        '$P(\\overline{A}) = 1 - 0{,}35 = 0{,}65$.',
      ],
      result: '0{,}65',
    },
  },
  {
    id: 'prob-6',
    categoryId: 'probabilites',
    title: 'Probabilité d’une réunion (formule générale)',
    latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
    plainSearch: 'P(AUB)=P(A)+P(B)-P(AnB) reunion intersection',
    level: 'Lycée',
    variables: [
      { symbol: 'A \\cup B', meaning: 'Réunion : A ou B se réalise.' },
      { symbol: 'A \\cap B', meaning: 'Intersection : A et B se réalisent ensemble.' },
    ],
    conditions: 'Valable pour tous événements A et B d’un même univers.',
    example: {
      statement: 'Dans une classe, $P(M)=0{,}6$ (maths), $P(P)=0{,}5$ (physique), et $P(M \\cap P)=0{,}3$. Calculer $P(M \\cup P)$.',
      steps: [
        'On applique $P(M \\cup P) = 0{,}6 + 0{,}5 - 0{,}3$.',
        'On obtient $1{,}1 - 0{,}3 = 0{,}8$.',
      ],
      result: '0{,}8',
    },
  },
  {
    id: 'prob-7',
    categoryId: 'probabilites',
    title: 'Réunion d’événements incompatibles',
    latex: 'P(A \\cup B) = P(A) + P(B)',
    plainSearch: 'incompatibles P(AUB)=P(A)+P(B)',
    level: 'Collège',
    variables: [
      { symbol: 'A, B', meaning: 'Événements incompatibles (A ∩ B = ∅).' },
    ],
    conditions: 'Valable uniquement si A et B ne peuvent pas se produire simultanément.',
    example: {
      statement: 'On tire une carte : $P(\\text{Roi}) = \\frac{4}{32}$ et $P(\\text{As}) = \\frac{4}{32}$. Calculer $P(\\text{Roi ou As})$.',
      steps: [
        'Une carte ne peut pas être à la fois Roi et As : ils sont incompatibles.',
        'On additionne : $\\frac{4}{32} + \\frac{4}{32} = \\frac{8}{32} = \\frac{1}{4}$.',
      ],
      result: '0{,}25',
    },
  },
  {
    id: 'prob-8',
    categoryId: 'probabilites',
    title: 'Probabilité d’une intersection (formule générale)',
    latex: 'P(A \\cap B) = P(A) \\times P(B \\mid A)',
    plainSearch: 'P(AnB)=P(A)*P(B|A) conditionnelle intersection',
    level: 'Lycée',
    variables: [
      { symbol: 'P(B \\mid A)', meaning: 'Probabilité de B sachant que A est réalisé.' },
    ],
    conditions: 'Exige P(A) > 0.',
    example: {
      statement: 'Si $P(A) = 0{,}4$ et $P(B \\mid A) = 0{,}7$, calculer $P(A \\cap B)$.',
      steps: [
        'On multiplie : $0{,}4 \\times 0{,}7$.',
      ],
      result: '0{,}28',
    },
  },
  {
    id: 'prob-9',
    categoryId: 'probabilites',
    title: 'Intersection d’événements indépendants',
    latex: 'P(A \\cap B) = P(A) \\times P(B)',
    plainSearch: 'independants P(AnB)=P(A)*P(B)',
    level: 'Lycée',
    variables: [
      { symbol: 'A, B', meaning: 'Deux événements indépendants.' },
    ],
    conditions: 'Valable uniquement lorsque A et B sont indépendants.',
    example: {
      statement: 'On lance deux pièces équilibrées. Probabilité d’avoir deux fois Pile ?',
      steps: [
        'Les deux lancers sont indépendants : $P(A) = 0{,}5$ et $P(B) = 0{,}5$.',
        'On multiplie : $0{,}5 \\times 0{,}5 = 0{,}25$.',
      ],
      result: '0{,}25',
    },
  },
  {
    id: 'prob-10',
    categoryId: 'probabilites',
    title: 'Probabilité conditionnelle P(B|A)',
    latex: 'P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}',
    plainSearch: 'P(B|A)=P(AnB)/P(A) probabilite conditionnelle sachant',
    level: 'Lycée',
    variables: [
      { symbol: 'P(B \\mid A)', meaning: 'Probabilité de B sachant A (notée aussi P_A(B)).' },
    ],
    conditions: 'Exige impérativement P(A) > 0.',
    example: {
      statement: 'Si $P(A) = 0{,}5$ et $P(A \\cap B) = 0{,}2$, calculer $P(B \\mid A)$.',
      steps: [
        'On divise : $P(B \\mid A) = \\frac{0{,}2}{0{,}5}$.',
      ],
      result: '0{,}4',
    },
  },
  {
    id: 'prob-11',
    categoryId: 'probabilites',
    title: 'Espérance mathématique',
    latex: 'E(X) = \\sum_{i} x_i \\, P(X = x_i)',
    plainSearch: 'E(X) esperance variable aleatoire',
    level: 'Lycée',
    variables: [
      { symbol: 'x_i', meaning: 'Valeurs prises par la variable aléatoire X.' },
      { symbol: 'P(X=x_i)', meaning: 'Probabilité associée à chaque valeur.' },
    ],
    conditions: 'Pour une variable aléatoire discrète.',
    example: {
      statement: 'Un jeu rapporte $0$ F avec proba $0{,}5$, $100$ F avec proba $0{,}3$ et $500$ F avec proba $0{,}2$. Calculer $E(X)$.',
      steps: [
        '$E(X) = 0 \\times 0{,}5 + 100 \\times 0{,}3 + 500 \\times 0{,}2$.',
        '$= 0 + 30 + 100$.',
      ],
      result: '130\\text{ F}',
    },
  },
  {
    id: 'prob-12',
    categoryId: 'probabilites',
    title: 'Variance (formule de König-Huygens)',
    latex: 'V(X) = E(X^2) - [E(X)]^2',
    plainSearch: 'V(X)=E(X^2)-[E(X)]^2 variance probabilites',
    level: 'Lycée',
    variables: [
      { symbol: 'V(X)', meaning: 'Variance de la variable aléatoire X.' },
      { symbol: 'E(X^2)', meaning: 'Espérance de X² : Σ xᵢ² P(X=xᵢ).' },
    ],
    conditions: 'V(X) est toujours positive ou nulle.',
    example: {
      statement: 'Si $E(X) = 3$ et $E(X^2) = 13$, calculer $V(X)$.',
      steps: [
        'On applique $V(X) = E(X^2) - [E(X)]^2$.',
        '$V(X) = 13 - 3^2 = 13 - 9$.',
      ],
      result: '4',
    },
  },
  {
    id: 'prob-13',
    categoryId: 'probabilites',
    title: 'Écart-type d’une variable aléatoire',
    latex: '\\sigma(X) = \\sqrt{V(X)}',
    plainSearch: 'sigma(X)=sqrt(V(X)) ecart-type',
    level: 'Lycée',
    variables: [
      { symbol: '\\sigma(X)', meaning: 'Écart-type (mesure la dispersion autour de E(X)).' },
    ],
    conditions: 'Exige V(X) ≥ 0 (toujours vérifié).',
    example: {
      statement: 'Sachant que $V(X) = 4$, calculer l’écart-type $\\sigma(X)$.',
      steps: [
        '$\\sigma(X) = \\sqrt{4} = 2$.',
      ],
      result: '2',
    },
  },
  {
    id: 'prob-14',
    categoryId: 'probabilites',
    title: 'Combinaisons (coefficient binomial)',
    latex: 'C(n,k) = \\binom{n}{k} = \\frac{n!}{k!(n-k)!}',
    plainSearch: 'C(n,k) combinaisons factorielle binomial',
    level: 'Lycée',
    variables: [
      { symbol: 'n', meaning: 'Nombre total d’éléments.' },
      { symbol: 'k', meaning: 'Nombre d’éléments choisis sans ordre.' },
    ],
    conditions: 'n et k entiers naturels avec 0 ≤ k ≤ n.',
    example: {
      statement: 'Combien de comités de $2$ élèves peut-on former parmi $5$ ?',
      steps: [
        '$C(5,2) = \\frac{5!}{2!(5-2)!} = \\frac{5 \\times 4 \\times 3!}{2 \\times 1 \\times 3!}$.',
        '$= \\frac{20}{2} = 10$.',
      ],
      result: '10',
    },
  },

  // ======================== SUITES NUMÉRIQUES (8) ========================
  {
    id: 'sui-1',
    categoryId: 'suites',
    title: 'Relation de récurrence (suite arithmétique)',
    latex: 'u_{n+1} = u_n + r',
    plainSearch: 'u(n+1)=u(n)+r suite arithmetique raison',
    level: 'Lycée',
    variables: [
      { symbol: 'u_n', meaning: 'Terme de rang n.' },
      { symbol: 'r', meaning: 'Raison arithmétique constante.' },
    ],
    conditions: 'Valable pour tout entier naturel n.',
    example: {
      statement: 'Si $u_0 = 5$ et $r = 3$, calculer $u_1$ et $u_2$.',
      steps: [
        '$u_1 = u_0 + 3 = 5 + 3 = 8$.',
        '$u_2 = u_1 + 3 = 8 + 3 = 11$.',
      ],
      result: 'u_1 = 8,\\; u_2 = 11',
    },
  },
  {
    id: 'sui-2',
    categoryId: 'suites',
    title: 'Terme général arithmétique (à partir de u₀)',
    latex: 'u_n = u_0 + nr',
    plainSearch: 'un = u0 + nr suite arithmetique terme general',
    level: 'Lycée',
    variables: [
      { symbol: 'u_0', meaning: 'Premier terme (rang 0).' },
      { symbol: 'r', meaning: 'Raison arithmétique.' },
      { symbol: 'n', meaning: 'Rang du terme (n ∈ ℕ).' },
    ],
    conditions: 'Pour une suite arithmétique définie à partir du rang 0.',
    example: {
      statement: 'Avec $u_0 = 5$ et $r = 3$, calculer $u_{10}$.',
      steps: [
        '$u_{10} = 5 + 10 \\times 3 = 5 + 30$.',
      ],
      result: '35',
    },
  },
  {
    id: 'sui-3',
    categoryId: 'suites',
    title: 'Terme général arithmétique (à partir de u₁)',
    latex: 'u_n = u_1 + (n-1)r',
    plainSearch: 'un = u1 + (n-1)r suite arithmetique',
    level: 'Lycée',
    variables: [
      { symbol: 'u_1', meaning: 'Premier terme (rang 1).' },
      { symbol: 'n', meaning: 'Rang du terme (n ≥ 1).' },
    ],
    conditions: 'Pour une suite arithmétique débutant à u₁.',
    example: {
      statement: 'Avec $u_1 = 4$ et $r = 2$, calculer $u_6$.',
      steps: [
        '$u_6 = 4 + (6 - 1) \\times 2 = 4 + 5 \\times 2$.',
      ],
      result: '14',
    },
  },
  {
    id: 'sui-4',
    categoryId: 'suites',
    title: 'Somme des termes d’une suite arithmétique',
    latex: 'S = n \\times \\frac{\\text{premier terme} + \\text{dernier terme}}{2}',
    plainSearch: 'somme suite arithmetique S = n(premier+dernier)/2',
    level: 'Lycée',
    variables: [
      { symbol: 'n', meaning: 'Nombre total de termes additionnés.' },
      { symbol: 'S', meaning: 'Somme des n termes consécutifs.' },
    ],
    conditions: 'Attention : de u₀ à uₙ, il y a (n + 1) termes !',
    example: {
      statement: 'Calculer la somme $1 + 2 + 3 + \\dots + 10$.',
      steps: [
        'Il y a $n = 10$ termes, premier terme $= 1$, dernier terme $= 10$.',
        '$S = 10 \\times \\frac{1 + 10}{2} = 5 \\times 11$.',
      ],
      result: '55',
    },
  },
  {
    id: 'sui-5',
    categoryId: 'suites',
    title: 'Relation de récurrence (suite géométrique)',
    latex: 'u_{n+1} = q \\times u_n',
    plainSearch: 'u(n+1) = q * u(n) suite geometrique raison',
    level: 'Lycée',
    variables: [
      { symbol: 'q', meaning: 'Raison géométrique constante.' },
    ],
    conditions: 'Valable pour tout entier naturel n.',
    example: {
      statement: 'Si $u_0 = 3$ et $q = 2$, calculer $u_1$ et $u_2$.',
      steps: [
        '$u_1 = 2 \\times 3 = 6$.',
        '$u_2 = 2 \\times 6 = 12$.',
      ],
      result: 'u_1 = 6,\\; u_2 = 12',
    },
  },
  {
    id: 'sui-6',
    categoryId: 'suites',
    title: 'Terme général géométrique (à partir de u₀)',
    latex: 'u_n = u_0 \\times q^n',
    plainSearch: 'un = u0 * q^n suite geometrique',
    level: 'Lycée',
    variables: [
      { symbol: 'u_0', meaning: 'Terme initial.' },
      { symbol: 'q', meaning: 'Raison géométrique.' },
    ],
    conditions: 'Si n = 0 et q = 0, convention 0⁰ = 1 dans ce contexte.',
    example: {
      statement: 'Avec $u_0 = 3$ et $q = 2$, calculer $u_5$.',
      steps: [
        '$u_5 = 3 \\times 2^5 = 3 \\times 32$.',
      ],
      result: '96',
    },
  },
  {
    id: 'sui-7',
    categoryId: 'suites',
    title: 'Terme général géométrique (à partir de u₁)',
    latex: 'u_n = u_1 \\times q^{n-1}',
    plainSearch: 'un = u1 * q^(n-1) suite geometrique',
    level: 'Lycée',
    variables: [
      { symbol: 'u_1', meaning: 'Premier terme (rang 1).' },
      { symbol: 'n', meaning: 'Rang n ≥ 1.' },
    ],
    conditions: 'Pour une suite géométrique débutant à u₁.',
    example: {
      statement: 'Avec $u_1 = 5$ et $q = 3$, calculer $u_4$.',
      steps: [
        '$u_4 = 5 \\times 3^{4-1} = 5 \\times 3^3 = 5 \\times 27$.',
      ],
      result: '135',
    },
  },
  {
    id: 'sui-8',
    categoryId: 'suites',
    title: 'Somme des termes d’une suite géométrique',
    latex: 'S = u_0 \\frac{1 - q^{n+1}}{1 - q}',
    plainSearch: 'somme suite geometrique u0(1-q^(n+1))/(1-q)',
    level: 'Lycée',
    variables: [
      { symbol: 'u_0', meaning: 'Premier terme de la somme.' },
      { symbol: 'q', meaning: 'Raison géométrique.' },
      { symbol: 'n+1', meaning: 'Nombre de termes de u₀ à uₙ.' },
    ],
    conditions: 'Exige q ≠ 1 (si q = 1, S = (n + 1) × u₀).',
    example: {
      statement: 'Calculer $1 + 2 + 4 + 8$ (ici $u_0 = 1, q = 2, n = 3$).',
      steps: [
        'Il y a $n + 1 = 4$ termes.',
        '$S = 1 \\times \\frac{1 - 2^4}{1 - 2} = \\frac{1 - 16}{-1} = \\frac{-15}{-1}$.',
      ],
      result: '15',
    },
  },

  // ======================== DÉRIVÉES (14) ========================
  {
    id: 'der-1',
    categoryId: 'derivees',
    title: 'Dérivée d’une constante',
    latex: '(k)\' = 0',
    plainSearch: '(k)\'=0 derivee constante',
    level: 'Lycée',
    variables: [
      { symbol: 'k', meaning: 'Nombre réel constant.' },
    ],
    conditions: 'Valable sur tout ℝ.',
    example: {
      statement: 'Dériver $f(x) = 2026$.',
      steps: [
        'La fonction est constante, son taux de variation est nul.',
      ],
      result: 'f\'(x) = 0',
    },
  },
  {
    id: 'der-2',
    categoryId: 'derivees',
    title: 'Dérivée de la fonction identité x',
    latex: '(x)\' = 1',
    plainSearch: '(x)\'=1 derivee identite',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle.' },
    ],
    conditions: 'Valable sur tout ℝ.',
    example: {
      statement: 'Dériver $f(x) = 5x + 3$.',
      steps: [
        '$(5x)\' = 5 \\times (x)\' = 5 \\times 1 = 5$ et $(3)\' = 0$.',
      ],
      result: 'f\'(x) = 5',
    },
  },
  {
    id: 'der-3',
    categoryId: 'derivees',
    title: 'Dérivée d’une puissance xⁿ',
    latex: '(x^n)\' = n x^{n-1}',
    plainSearch: '(x^n)\'=nx^(n-1) derivee puissance polynome',
    level: 'Lycée',
    variables: [
      { symbol: 'n', meaning: 'Exposant entier ou réel.' },
    ],
    conditions: 'Pour n ∈ ℕ*, valable sur ℝ. Pour n < 0, exige x ≠ 0.',
    example: {
      statement: 'Dériver $f(x) = x^4$.',
      steps: [
        'On descend l’exposant $4$ devant et on diminue de $1$ : $4x^{4-1}$.',
      ],
      result: '4x^3',
    },
  },
  {
    id: 'der-4',
    categoryId: 'derivees',
    title: 'Dérivée de la fonction inverse',
    latex: '\\left(\\frac{1}{x}\\right)\' = -\\frac{1}{x^2}',
    plainSearch: '(1/x)\'=-1/x^2 derivee inverse',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle non nulle.' },
    ],
    conditions: 'Valable sur ]-∞ ; 0[ et sur ]0 ; +∞[ (x ≠ 0).',
    example: {
      statement: 'Calculer le nombre dérivé de $\\frac{1}{x}$ en $x = 2$.',
      steps: [
        'On applique $-\\frac{1}{2^2}$.',
      ],
      result: '-\\frac{1}{4}',
    },
  },
  {
    id: 'der-5',
    categoryId: 'derivees',
    title: 'Dérivée de la racine carrée',
    latex: '(\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}',
    plainSearch: '(sqrt(x))\'=1/(2sqrt(x)) derivee racine',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle strictement positive.' },
    ],
    conditions: 'Dérivable uniquement sur ]0 ; +∞[ (x > 0).',
    example: {
      statement: 'Calculer la dérivée de $\\sqrt{x}$ en $x = 9$.',
      steps: [
        '$f\'(9) = \\frac{1}{2\\sqrt{9}} = \\frac{1}{2 \\times 3}$.',
      ],
      result: '\\frac{1}{6}',
    },
  },
  {
    id: 'der-6',
    categoryId: 'derivees',
    title: 'Dérivée de l’exponentielle',
    latex: '(e^x)\' = e^x',
    plainSearch: '(e^x)\'=e^x derivee exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle.' },
    ],
    conditions: 'Dérivable sur tout ℝ.',
    example: {
      statement: 'Dériver $f(x) = 4e^x - 2x$.',
      steps: [
        '$(4e^x)\' = 4e^x$ et $(-2x)\' = -2$.',
      ],
      result: '4e^x - 2',
    },
  },
  {
    id: 'der-7',
    categoryId: 'derivees',
    title: 'Dérivée du logarithme népérien',
    latex: '(\\ln x)\' = \\frac{1}{x}',
    plainSearch: '(ln x)\'=1/x derivee logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle strictement positive.' },
    ],
    conditions: 'Valable sur ]0 ; +∞[.',
    example: {
      statement: 'Dériver $f(x) = 3\\ln(x) + 1$ sur $]0 ; +\\infty[$.',
      steps: [
        '$f\'(x) = 3 \\times \\frac{1}{x} + 0$.',
      ],
      result: '\\frac{3}{x}',
    },
  },
  {
    id: 'der-8',
    categoryId: 'derivees',
    title: 'Dérivée du sinus',
    latex: '(\\sin x)\' = \\cos x',
    plainSearch: '(sin x)\'=cos x derivee sinus',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle en radians.' },
    ],
    conditions: 'Valable sur tout ℝ (x exprimé en radians).',
    example: {
      statement: 'Calculer $(\\sin x)\'$ en $x = 0$.',
      steps: [
        '$\\cos(0) = 1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'der-9',
    categoryId: 'derivees',
    title: 'Dérivée du cosinus',
    latex: '(\\cos x)\' = -\\sin x',
    plainSearch: '(cos x)\'=-sin x derivee cosinus',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle en radians.' },
    ],
    conditions: 'Valable sur tout ℝ (x en radians).',
    example: {
      statement: 'Calculer $(\\cos x)\'$ en $x = \\frac{\\pi}{2}$.',
      steps: [
        '$-\\sin\\left(\\frac{\\pi}{2}\\right) = -1$.',
      ],
      result: '-1',
    },
  },
  {
    id: 'der-10',
    categoryId: 'derivees',
    title: 'Dérivée de la tangente',
    latex: '(\\tan x)\' = 1 + \\tan^2(x) = \\frac{1}{\\cos^2(x)}',
    plainSearch: '(tan x)\'=1+tan^2(x) derivee tangente',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle en radians.' },
    ],
    conditions: 'Valable pour x ≠ π/2 + kπ (cos(x) ≠ 0).',
    example: {
      statement: 'Calculer $(\\tan x)\'$ en $x = 0$.',
      steps: [
        '$1 + \\tan^2(0) = 1 + 0 = 1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'der-11',
    categoryId: 'derivees',
    title: 'Dérivée d’une somme',
    latex: '(u + v)\' = u\' + v\'',
    plainSearch: '(u+v)\'=u\'+v\' derivee somme',
    level: 'Lycée',
    variables: [
      { symbol: 'u, v', meaning: 'Fonctions dérivables sur un intervalle I.' },
    ],
    conditions: 'u et v doivent être dérivables sur I.',
    example: {
      statement: 'Dériver $f(x) = x^2 + e^x$.',
      steps: [
        '$(x^2)\' = 2x$ et $(e^x)\' = e^x$.',
      ],
      result: '2x + e^x',
    },
  },
  {
    id: 'der-12',
    categoryId: 'derivees',
    title: 'Dérivée d’un produit',
    latex: '(uv)\' = u\'v + uv\'',
    plainSearch: '(uv)\'=u\'v+uv\' derivee produit',
    level: 'Lycée',
    variables: [
      { symbol: 'u, v', meaning: 'Fonctions dérivables sur un intervalle I.' },
    ],
    conditions: 'u et v doivent être dérivables sur I.',
    example: {
      statement: 'Dériver $f(x) = x e^x$.',
      steps: [
        'On pose $u(x) = x$ ($u\' = 1$) et $v(x) = e^x$ ($v\' = e^x$).',
        '$f\'(x) = 1 \\cdot e^x + x \\cdot e^x = (1 + x)e^x$.',
      ],
      result: '(x + 1)e^x',
    },
  },
  {
    id: 'der-13',
    categoryId: 'derivees',
    title: 'Dérivée d’un quotient',
    latex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
    plainSearch: '(u/v)\'=(u\'v-uv\')/v^2 derivee quotient',
    level: 'Lycée',
    variables: [
      { symbol: 'u, v', meaning: 'Fonctions dérivables sur I.' },
    ],
    conditions: 'Exige v(x) ≠ 0 sur tout l’intervalle I.',
    example: {
      statement: 'Dériver $f(x) = \\frac{x}{x + 1}$ sur $]-1 ; +\\infty[$.',
      steps: [
        '$u(x) = x \\implies u\'(x) = 1$ ; $v(x) = x + 1 \\implies v\'(x) = 1$.',
        '$f\'(x) = \\frac{1 \\cdot (x + 1) - x \\cdot 1}{(x + 1)^2} = \\frac{x + 1 - x}{(x + 1)^2}$.',
      ],
      result: '\\frac{1}{(x + 1)^2}',
    },
  },
  {
    id: 'der-14',
    categoryId: 'derivees',
    title: 'Dérivée d’une fonction composée',
    latex: '(f(u))\' = u\' \\times f\'(u)',
    plainSearch: '(f(u))\'=u\'*f\'(u) derivee composee chaine',
    level: 'Lycée',
    variables: [
      { symbol: 'u', meaning: 'Fonction dérivable sur I.' },
      { symbol: 'f', meaning: 'Fonction dérivable sur u(I).' },
    ],
    conditions: 'u dérivable sur I et f dérivable sur l’image u(I).',
    example: {
      statement: 'Dériver $g(x) = (2x + 1)^3$.',
      steps: [
        'On pose $u(x) = 2x + 1$ ($u\' = 2$) et $f(t) = t^3$ ($f\'(t) = 3t^2$).',
        '$g\'(x) = 2 \\times 3(2x + 1)^2$.',
      ],
      result: '6(2x + 1)^2',
    },
  },

  // ======================== GÉOMÉTRIE PLANE (10) ========================
  {
    id: 'gp-1',
    categoryId: 'geometrie-plane',
    title: 'Aire et périmètre du carré',
    latex: '\\begin{aligned} A &= c^2 \\\\[4pt] P &= 4c \\end{aligned}',
    plainSearch: 'carre aire A=c^2 perimetre P=4c geometrie',
    level: 'Primaire',
    variables: [
      { symbol: 'c', meaning: 'Longueur du côté du carré.' },
      { symbol: 'A, P', meaning: 'Aire et périmètre.' },
    ],
    conditions: 'c > 0 dans la même unité de longueur.',
    example: {
      statement: 'Calculer l’aire et le périmètre d’un carré de côté $c = 5\\text{ cm}$.',
      steps: [
        'Aire : $A = 5^2 = 25\\text{ cm}^2$.',
        'Périmètre : $P = 4 \\times 5 = 20\\text{ cm}$.',
      ],
      result: 'A = 25\\text{ cm}^2,\\; P = 20\\text{ cm}',
    },
  },
  {
    id: 'gp-2',
    categoryId: 'geometrie-plane',
    title: 'Aire et périmètre du rectangle',
    latex: '\\begin{aligned} A &= L \\times l \\\\[4pt] P &= 2(L + l) \\end{aligned}',
    plainSearch: 'rectangle aire A=L*l perimetre P=2(L+l)',
    level: 'Primaire',
    variables: [
      { symbol: 'L', meaning: 'Longueur du rectangle.' },
      { symbol: 'l', meaning: 'Largeur du rectangle.' },
    ],
    conditions: 'L > 0 et l > 0 exprimés dans la même unité.',
    example: {
      statement: 'Un terrain rectangulaire mesure $L = 12\\text{ m}$ sur $l = 8\\text{ m}$.',
      steps: [
        '$A = 12 \\times 8 = 96\\text{ m}^2$.',
        '$P = 2(12 + 8) = 2 \\times 20 = 40\\text{ m}$.',
      ],
      result: 'A = 96\\text{ m}^2,\\; P = 40\\text{ m}',
    },
  },
  {
    id: 'gp-3',
    categoryId: 'geometrie-plane',
    title: 'Aire du triangle',
    latex: 'A = \\frac{b \\times h}{2}',
    plainSearch: 'triangle aire A=(b*h)/2 base hauteur',
    level: 'Primaire',
    variables: [
      { symbol: 'b', meaning: 'Longueur de la base.' },
      { symbol: 'h', meaning: 'Hauteur relative à cette base.' },
    ],
    conditions: 'b > 0 et h > 0 dans la même unité.',
    example: {
      statement: 'Calculer l’aire d’un triangle de base $10\\text{ cm}$ et de hauteur $6\\text{ cm}$.',
      steps: [
        '$A = \\frac{10 \\times 6}{2} = \\frac{60}{2}$.',
      ],
      result: '30\\text{ cm}^2',
    },
  },
  {
    id: 'gp-4',
    categoryId: 'geometrie-plane',
    title: 'Aire du parallélogramme',
    latex: 'A = b \\times h',
    plainSearch: 'parallelogramme aire A=b*h',
    level: 'Collège',
    variables: [
      { symbol: 'b', meaning: 'Longueur d’un côté (base).' },
      { symbol: 'h', meaning: 'Hauteur correspondante.' },
    ],
    conditions: 'b > 0 et h > 0 dans la même unité.',
    example: {
      statement: 'Base $b = 9\\text{ cm}$, hauteur $h = 4\\text{ cm}$. Calculer l’aire.',
      steps: [
        '$A = 9 \\times 4 = 36\\text{ cm}^2$.',
      ],
      result: '36\\text{ cm}^2',
    },
  },
  {
    id: 'gp-5',
    categoryId: 'geometrie-plane',
    title: 'Aire du trapèze',
    latex: 'A = \\frac{(B + b) \\times h}{2}',
    plainSearch: 'trapeze aire A=(B+b)*h/2 grande petite base',
    level: 'Collège',
    variables: [
      { symbol: 'B', meaning: 'Grande base.' },
      { symbol: 'b', meaning: 'Petite base.' },
      { symbol: 'h', meaning: 'Hauteur du trapèze.' },
    ],
    conditions: 'B, b, h > 0 dans la même unité.',
    example: {
      statement: 'Calculer l’aire d’un trapèze avec $B = 10\\text{ cm}$, $b = 6\\text{ cm}$, $h = 5\\text{ cm}$.',
      steps: [
        '$A = \\frac{(10 + 6) \\times 5}{2} = \\frac{16 \\times 5}{2} = 8 \\times 5$.',
      ],
      result: '40\\text{ cm}^2',
    },
  },
  {
    id: 'gp-6',
    categoryId: 'geometrie-plane',
    title: 'Aire du losange',
    latex: 'A = \\frac{D \\times d}{2}',
    plainSearch: 'losange aire A=(D*d)/2 diagonales',
    level: 'Collège',
    variables: [
      { symbol: 'D', meaning: 'Grande diagonale.' },
      { symbol: 'd', meaning: 'Petite diagonale.' },
    ],
    conditions: 'D > 0 et d > 0 dans la même unité.',
    example: {
      statement: 'Un losange a pour diagonales $D = 8\\text{ cm}$ et $d = 5\\text{ cm}$.',
      steps: [
        '$A = \\frac{8 \\times 5}{2} = \\frac{40}{2}$.',
      ],
      result: '20\\text{ cm}^2',
    },
  },
  {
    id: 'gp-7',
    categoryId: 'geometrie-plane',
    title: 'Aire du disque',
    latex: 'A = \\pi r^2',
    plainSearch: 'disque aire A=pi r^2 rayon pi',
    level: 'Primaire',
    variables: [
      { symbol: 'r', meaning: 'Rayon du disque.' },
      { symbol: '\\pi', meaning: 'Pi (π ≈ 3,14159).' },
    ],
    conditions: 'r > 0 (si on donne le diamètre d, r = d/2).',
    example: {
      statement: 'Calculer l’aire d’un disque de rayon $r = 3\\text{ cm}$.',
      steps: [
        '$A = \\pi \\times 3^2 = 9\\pi\\text{ cm}^2$.',
        'Valeur approchée : $9 \\times 3{,}14 \\approx 28{,}26\\text{ cm}^2$.',
      ],
      result: '9\\pi \\approx 28{,}27\\text{ cm}^2',
    },
  },
  {
    id: 'gp-8',
    categoryId: 'geometrie-plane',
    title: 'Périmètre (circonférence) du cercle',
    latex: 'P = 2\\pi r',
    plainSearch: 'cercle perimetre circonference P=2pi r',
    level: 'Primaire',
    variables: [
      { symbol: 'r', meaning: 'Rayon du cercle.' },
    ],
    conditions: 'r > 0 (équivaut à P = π × diamètre).',
    example: {
      statement: 'Calculer la circonférence d’un cercle de rayon $r = 5\\text{ cm}$.',
      steps: [
        '$P = 2 \\times \\pi \\times 5 = 10\\pi\\text{ cm}$.',
      ],
      result: '10\\pi \\approx 31{,}42\\text{ cm}',
    },
  },
  {
    id: 'gp-9',
    categoryId: 'geometrie-plane',
    title: 'Théorème de Pythagore (triangle rectangle)',
    latex: 'a^2 + b^2 = c^2',
    plainSearch: 'pythagore triangle rectangle a^2+b^2=c^2 hypotenuse',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Côtés de l’angle droit.' },
      { symbol: 'c', meaning: 'Hypoténuse (côté le plus long, opposé à l’angle droit).' },
    ],
    conditions: 'Valable uniquement dans un triangle rectangle.',
    example: {
      statement: 'Les côtés de l’angle droit mesurent $3\\text{ cm}$ et $4\\text{ cm}$. Calculer l’hypoténuse $c$.',
      steps: [
        '$c^2 = 3^2 + 4^2 = 9 + 16 = 25$.',
        'Comme $c > 0$, $c = \\sqrt{25}$.',
      ],
      result: 'c = 5\\text{ cm}',
    },
  },
  {
    id: 'gp-10',
    categoryId: 'geometrie-plane',
    title: 'Théorème de Thalès',
    latex: '\\frac{AB}{AC} = \\frac{AD}{AE} = \\frac{BD}{CE}',
    plainSearch: 'thales AB/AC=AD/AE=BD/CE droites paralleles',
    level: 'Collège',
    variables: [
      { symbol: 'A, B, C', meaning: 'Points alignés sur une première droite.' },
      { symbol: 'A, D, E', meaning: 'Points alignés sur une seconde droite sécante.' },
    ],
    conditions: 'Configuration adaptée : (BD) et (CE) doivent être parallèles, et dénominateurs non nuls.',
    example: {
      statement: 'Avec $(BD) \\parallel (CE)$, $AB = 3$, $AC = 6$, $AD = 4$. Calculer $AE$.',
      steps: [
        'On écrit $\\frac{AB}{AC} = \\frac{AD}{AE} \\implies \\frac{3}{6} = \\frac{4}{AE}$.',
        'Produit en croix : $3 \\times AE = 6 \\times 4 = 24$.',
        '$AE = \\frac{24}{3}$.',
      ],
      result: 'AE = 8',
    },
  },

  // ======================== GÉOMÉTRIE DANS L'ESPACE (8) ========================
  {
    id: 'ge-1',
    categoryId: 'geometrie-espace',
    title: 'Volume du cube',
    latex: 'V = a^3',
    plainSearch: 'cube volume V=a^3 arete',
    level: 'Primaire',
    variables: [
      { symbol: 'a', meaning: 'Longueur d’une arête du cube.' },
    ],
    conditions: 'a > 0.',
    example: {
      statement: 'Calculer le volume d’un cube d’arête $a = 4\\text{ cm}$.',
      steps: [
        '$V = 4^3 = 4 \\times 4 \\times 4$.',
      ],
      result: '64\\text{ cm}^3',
    },
  },
  {
    id: 'ge-2',
    categoryId: 'geometrie-espace',
    title: 'Volume du pavé droit',
    latex: 'V = L \\times l \\times h',
    plainSearch: 'pave droit parallelepipede volume V=L*l*h',
    level: 'Primaire',
    variables: [
      { symbol: 'L, l, h', meaning: 'Longueur, largeur et hauteur.' },
    ],
    conditions: 'L, l, h > 0 exprimés dans la même unité.',
    example: {
      statement: 'Un carton mesure $50\\text{ cm} \\times 30\\text{ cm} \\times 20\\text{ cm}$. Calculer son volume.',
      steps: [
        '$V = 50 \\times 30 \\times 20 = 30\\,000\\text{ cm}^3$.',
        'Soit $30\\text{ litres}$.',
      ],
      result: '30\\,000\\text{ cm}^3 = 30\\text{ L}',
    },
  },
  {
    id: 'ge-3',
    categoryId: 'geometrie-espace',
    title: 'Volume du cylindre',
    latex: 'V = \\pi r^2 h',
    plainSearch: 'cylindre volume V=pi r^2 h',
    level: 'Collège',
    variables: [
      { symbol: 'r', meaning: 'Rayon du disque de base.' },
      { symbol: 'h', meaning: 'Hauteur du cylindre.' },
    ],
    conditions: 'r > 0 et h > 0 dans la même unité.',
    example: {
      statement: 'Un bidon cylindrique a pour rayon $r = 2\\text{ dm}$ et hauteur $h = 5\\text{ dm}$.',
      steps: [
        '$V = \\pi \\times 2^2 \\times 5 = 20\\pi\\text{ dm}^3$.',
      ],
      result: '20\\pi \\approx 62{,}83\\text{ L}',
    },
  },
  {
    id: 'ge-4',
    categoryId: 'geometrie-espace',
    title: 'Volume du cône de révolution',
    latex: 'V = \\frac{\\pi r^2 h}{3}',
    plainSearch: 'cone volume V=pi r^2 h / 3',
    level: 'Collège',
    variables: [
      { symbol: 'r', meaning: 'Rayon de la base.' },
      { symbol: 'h', meaning: 'Hauteur du cône.' },
    ],
    conditions: 'r > 0 et h > 0 dans la même unité.',
    example: {
      statement: 'Calculer le volume d’un cône de rayon $3\\text{ cm}$ et de hauteur $7\\text{ cm}$.',
      steps: [
        '$V = \\frac{\\pi \\times 3^2 \\times 7}{3} = \\frac{63\\pi}{3}$.',
      ],
      result: '21\\pi \\approx 65{,}97\\text{ cm}^3',
    },
  },
  {
    id: 'ge-5',
    categoryId: 'geometrie-espace',
    title: 'Volume de la boule',
    latex: 'V = \\frac{4}{3}\\pi r^3',
    plainSearch: 'boule sphere volume V=4/3 pi r^3',
    level: 'Collège',
    variables: [
      { symbol: 'r', meaning: 'Rayon de la boule.' },
    ],
    conditions: 'r > 0.',
    example: {
      statement: 'Calculer le volume d’une boule de rayon $r = 3\\text{ cm}$.',
      steps: [
        '$V = \\frac{4}{3} \\times \\pi \\times 3^3 = \\frac{4}{3} \\times 27\\pi = 4 \\times 9\\pi$.',
      ],
      result: '36\\pi \\approx 113{,}10\\text{ cm}^3',
    },
  },
  {
    id: 'ge-6',
    categoryId: 'geometrie-espace',
    title: 'Aire de la sphère',
    latex: 'S = 4\\pi r^2',
    plainSearch: 'sphere aire surface S=4pi r^2',
    level: 'Collège',
    variables: [
      { symbol: 'r', meaning: 'Rayon de la sphère.' },
    ],
    conditions: 'r > 0.',
    example: {
      statement: 'Calculer la surface d’un ballon sphérique de rayon $10\\text{ cm}$.',
      steps: [
        '$S = 4 \\times \\pi \\times 10^2 = 400\\pi\\text{ cm}^2$.',
      ],
      result: '400\\pi \\approx 1\\,256{,}64\\text{ cm}^2',
    },
  },
  {
    id: 'ge-7',
    categoryId: 'geometrie-espace',
    title: 'Volume du prisme droit',
    latex: 'V = \\text{Aire de base} \\times \\text{hauteur}',
    plainSearch: 'prisme droit volume aire base hauteur',
    level: 'Collège',
    variables: [
      { symbol: '\\text{Aire de base}', meaning: 'Aire du polygone de base.' },
      { symbol: '\\text{hauteur}', meaning: 'Distance entre les deux bases parallèles.' },
    ],
    conditions: 'Aire et hauteur dans des unités cohérentes.',
    example: {
      statement: 'Un prisme a pour base un triangle d’aire $12\\text{ cm}^2$ et pour hauteur $8\\text{ cm}$.',
      steps: [
        '$V = 12 \\times 8 = 96\\text{ cm}^3$.',
      ],
      result: '96\\text{ cm}^3',
    },
  },
  {
    id: 'ge-8',
    categoryId: 'geometrie-espace',
    title: 'Volume de la pyramide',
    latex: 'V = \\frac{\\text{Aire de base} \\times \\text{hauteur}}{3}',
    plainSearch: 'pyramide volume aire base hauteur / 3',
    level: 'Collège',
    variables: [
      { symbol: '\\text{Aire de base}', meaning: 'Aire de la base polygonale.' },
      { symbol: '\\text{hauteur}', meaning: 'Distance orthogonale du sommet à la base.' },
    ],
    conditions: 'Aire > 0 et hauteur > 0.',
    example: {
      statement: 'Une pyramide a une base carrée de côté $6\\text{ cm}$ et une hauteur de $10\\text{ cm}$.',
      steps: [
        'Aire de base $= 6^2 = 36\\text{ cm}^2$.',
        '$V = \\frac{36 \\times 10}{3} = 12 \\times 10$.',
      ],
      result: '120\\text{ cm}^3',
    },
  },

  // ======================== STATISTIQUES (8) ========================
  {
    id: 'stat-1',
    categoryId: 'statistiques',
    title: 'Moyenne arithmétique',
    latex: '\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}',
    plainSearch: 'moyenne x barre somme xi / n statistiques',
    level: 'Collège',
    variables: [
      { symbol: 'x_i', meaning: 'Valeurs de la série statistique.' },
      { symbol: 'n', meaning: 'Effectif total.' },
    ],
    conditions: 'Exige n ≥ 1.',
    example: {
      statement: 'Calculer la moyenne des notes : $12, 15, 13, 16$.',
      steps: [
        'Somme : $12 + 15 + 13 + 16 = 56$.',
        'On divise par $n = 4$ : $\\bar{x} = \\frac{56}{4}$.',
      ],
      result: '14',
    },
  },
  {
    id: 'stat-2',
    categoryId: 'statistiques',
    title: 'Moyenne pondérée',
    latex: '\\bar{x} = \\frac{\\sum n_i x_i}{\\sum n_i}',
    plainSearch: 'moyenne ponderee coefficients effectifs ni xi',
    level: 'Collège',
    variables: [
      { symbol: 'x_i', meaning: 'Valeur.' },
      { symbol: 'n_i', meaning: 'Effectif ou coefficient associé à xᵢ.' },
    ],
    conditions: 'La somme des effectifs (ou coefficients) Σnᵢ doit être > 0.',
    example: {
      statement: 'Un élève obtient $14$ (coef. $3$) et $10$ (coef. $1$). Calculer sa moyenne.',
      steps: [
        'Numérateur : $3 \\times 14 + 1 \\times 10 = 42 + 10 = 52$.',
        'Somme des coefficients : $3 + 1 = 4$.',
        '$\\bar{x} = \\frac{52}{4}$.',
      ],
      result: '13',
    },
  },
  {
    id: 'stat-3',
    categoryId: 'statistiques',
    title: 'Étendue d’une série',
    latex: '\\text{Étendue} = x_{\\max} - x_{\\min}',
    plainSearch: 'etendue valeur maximale minimale statistiques',
    level: 'Collège',
    variables: [
      { symbol: 'x_{\\max}', meaning: 'Plus grande valeur de la série.' },
      { symbol: 'x_{\\min}', meaning: 'Plus petite valeur de la série.' },
    ],
    conditions: 'Série contenant au moins une valeur numérique.',
    example: {
      statement: 'Notes : $8, 11, 14, 17, 12$. Calculer l’étendue.',
      steps: [
        '$x_{\\max} = 17$ et $x_{\\min} = 8$.',
        '$17 - 8 = 9$.',
      ],
      result: '9',
    },
  },
  {
    id: 'stat-4',
    categoryId: 'statistiques',
    title: 'Variance statistique',
    latex: 'V = \\frac{\\sum (x_i - \\bar{x})^2}{n}',
    plainSearch: 'variance statistiques V = somme (xi-xbarre)^2 / n',
    level: 'Lycée',
    variables: [
      { symbol: '\\bar{x}', meaning: 'Moyenne de la série.' },
      { symbol: 'n', meaning: 'Effectif total.' },
    ],
    conditions: 'Exige n ≥ 1. Toujours positive ou nulle.',
    example: {
      statement: 'Pour la série $\\{2, 4, 6\\}$, la moyenne est $\\bar{x} = 4$. Calculer la variance.',
      steps: [
        'Écarts au carré : $(2-4)^2 = 4$, $(4-4)^2 = 0$, $(6-4)^2 = 4$.',
        'Moyenne des carrés : $V = \\frac{4 + 0 + 4}{3}$.',
      ],
      result: '\\frac{8}{3} \\approx 2{,}67',
    },
  },
  {
    id: 'stat-5',
    categoryId: 'statistiques',
    title: 'Écart-type statistique',
    latex: '\\sigma = \\sqrt{V}',
    plainSearch: 'ecart-type sigma sqrt(V) dispersion',
    level: 'Lycée',
    variables: [
      { symbol: '\\sigma', meaning: 'Écart-type (même unité que les données).' },
      { symbol: 'V', meaning: 'Variance de la série.' },
    ],
    conditions: 'V ≥ 0.',
    example: {
      statement: 'Si la variance d’une série de tailles vaut $25\\text{ cm}^2$, calculer l’écart-type.',
      steps: [
        '$\\sigma = \\sqrt{25} = 5\\text{ cm}$.',
      ],
      result: '5\\text{ cm}',
    },
  },
  {
    id: 'stat-6',
    categoryId: 'statistiques',
    title: 'Fréquence',
    latex: 'f = \\frac{\\text{effectif}}{\\text{Effectif total}}',
    plainSearch: 'frequence effectif / effectif total',
    level: 'Collège',
    variables: [
      { symbol: 'f', meaning: 'Fréquence comprise entre 0 et 1.' },
    ],
    conditions: 'L’effectif total doit être > 0. La somme de toutes les fréquences vaut 1.',
    example: {
      statement: 'Dans une classe de $40$ élèves, $10$ portent des lunettes. Quelle est leur fréquence ?',
      steps: [
        '$f = \\frac{10}{40} = \\frac{1}{4}$.',
      ],
      result: '0{,}25',
    },
  },
  {
    id: 'stat-7',
    categoryId: 'statistiques',
    title: 'Pourcentage',
    latex: 'p = f \\times 100',
    plainSearch: 'pourcentage frequence * 100',
    level: 'Primaire',
    variables: [
      { symbol: 'f', meaning: 'Fréquence (proportion).' },
      { symbol: 'p', meaning: 'Pourcentage (%).' },
    ],
    conditions: 'La somme des pourcentages d’une répartition complète vaut 100 %.',
    example: {
      statement: 'Convertir la fréquence $f = 0{,}25$ en pourcentage.',
      steps: [
        '$p = 0{,}25 \\times 100 = 25\\%$.',
      ],
      result: '25\\%',
    },
  },
  {
    id: 'stat-8',
    categoryId: 'statistiques',
    title: 'Médiane d’une série ordonnée',
    latex: '\\begin{aligned} n \\text{ impair : } & Me = x_{\\frac{n+1}{2}} \\\\[6pt] n \\text{ pair : } & Me = \\frac{x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}}{2} \\end{aligned}',
    plainSearch: 'mediane valeur centrale serie ordonnee',
    level: 'Collège',
    variables: [
      { symbol: 'n', meaning: 'Effectif total.' },
      { symbol: 'Me', meaning: 'Valeur qui partage la série ordonnée en deux moitiés égales.' },
    ],
    conditions: 'Impérativement ranger les valeurs par ordre croissant avant de chercher la médiane.',
    example: {
      statement: 'Trouver la médiane de $18, 9, 14, 11, 16$.',
      steps: [
        'On ordonne : $9, 11, 14, 16, 18$.',
        'Effectif $n = 5$ (impair) : la valeur centrale est la $3^\\text{e}$ valeur.',
      ],
      result: 'Me = 14',
    },
  },

  // ======================== MATRICES ET SYSTÈMES (4) ========================
  {
    id: 'mat-1',
    categoryId: 'matrices',
    title: 'Déterminant d’une matrice 2×2',
    latex: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
    plainSearch: 'determinant matrice 2x2 ad-bc',
    level: 'Supérieur',
    variables: [
      { symbol: 'a, b, c, d', meaning: 'Coefficients réels ou complexes de la matrice.' },
    ],
    conditions: 'La matrice est inversible si et seulement si ad - bc ≠ 0.',
    example: {
      statement: 'Calculer le déterminant de $A = \\begin{pmatrix} 3 & 2 \\\\ 1 & 4 \\end{pmatrix}$.',
      steps: [
        'On applique $ad - bc = (3 \\times 4) - (2 \\times 1)$.',
        '$= 12 - 2$.',
      ],
      result: '10',
    },
  },
  {
    id: 'mat-2',
    categoryId: 'matrices',
    title: 'Inverse d’une matrice 2×2',
    latex: 'A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
    plainSearch: 'inverse matrice 2x2 A^-1 1/(ad-bc)',
    level: 'Supérieur',
    variables: [
      { symbol: 'A^{-1}', meaning: 'Matrice inverse vérifiant A · A⁻¹ = I₂.' },
    ],
    conditions: 'Exige impérativement ad - bc ≠ 0.',
    example: {
      statement: 'Inverser $A = \\begin{pmatrix} 3 & 2 \\\\ 1 & 4 \\end{pmatrix}$ sachant que $\\det(A) = 10$.',
      steps: [
        'On échange $a$ et $d$, et on change les signes de $b$ et $c$ : $\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}$.',
        'On multiplie par $\\frac{1}{10}$.',
      ],
      result: '\\begin{pmatrix} 0{,}4 & -0{,}2 \\\\ -0{,}1 & 0{,}3 \\end{pmatrix}',
    },
  },
  {
    id: 'mat-3',
    categoryId: 'matrices',
    title: 'Règle de Cramer (système 2×2)',
    latex: '\\begin{aligned} x &= \\frac{D_x}{D} = \\frac{e d - b f}{a d - b c} \\\\[6pt] y &= \\frac{D_y}{D} = \\frac{a f - e c}{a d - b c} \\end{aligned}',
    plainSearch: 'regle cramer systeme deux equations Dx Dy D',
    level: 'Lycée',
    variables: [
      { symbol: 'D', meaning: 'Déterminant principal ad - bc du système ax+by=e, cx+dy=f.' },
      { symbol: 'D_x, D_y', meaning: 'Déterminants obtenus en remplaçant la colonne correspondante par (e, f).' },
    ],
    conditions: 'Solution unique si et seulement si D = ad - bc ≠ 0.',
    example: {
      statement: 'Résoudre $\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}$.',
      steps: [
        '$D = 2(-1) - 1(1) = -3 \\neq 0$.',
        '$D_x = 5(-1) - 1(1) = -6 \\implies x = \\frac{-6}{-3} = 2$.',
        '$D_y = 2(1) - 5(1) = -3 \\implies y = \\frac{-3}{-3} = 1$.',
      ],
      result: '(x, y) = (2, 1)',
    },
  },
  {
    id: 'mat-4',
    categoryId: 'matrices',
    title: 'Produit matriciel',
    latex: 'C_{ij} = \\sum_{k=1}^{p} A_{ik} B_{kj}',
    plainSearch: 'produit matriciel Cij = somme Aik Bkj',
    level: 'Supérieur',
    variables: [
      { symbol: 'A', meaning: 'Matrice de taille m × p.' },
      { symbol: 'B', meaning: 'Matrice de taille p × n.' },
      { symbol: 'C_{ij}', meaning: 'Coefficient ligne i, colonne j du produit C = AB.' },
    ],
    conditions: 'Le nombre de colonnes de A doit être égal au nombre de lignes de B.',
    example: {
      statement: 'Calculer le coefficient $C_{11}$ de $\\begin{pmatrix} 1 & 2 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.',
      steps: [
        'On multiplie ligne 1 de A par colonne 1 de B : $1 \\times 3 + 2 \\times 4$.',
        '$= 3 + 8$.',
      ],
      result: 'C_{11} = 11',
    },
  },
];
