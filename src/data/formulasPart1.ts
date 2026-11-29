import { Formula } from '../types/math';

export const FORMULAS_PART_1: Formula[] = [
  // ======================== ALGÈBRE (10) ========================
  {
    id: 'alg-1',
    categoryId: 'algebre',
    title: "Carré d'une somme",
    latex: '(a+b)^2 = a^2 + 2ab + b^2',
    plainSearch: '(a+b)^2 a^2+2ab+b^2 identite remarquable carre somme',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres ou expressions algébriques réels.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Développer $(x + 3)^2$.',
      steps: [
        'On identifie $a = x$ et $b = 3$.',
        'On applique $(a+b)^2 = a^2 + 2ab + b^2$.',
        'On calcule : $x^2 + 2 \\times x \\times 3 + 3^2$.',
      ],
      result: 'x^2 + 6x + 9',
    },
  },
  {
    id: 'alg-2',
    categoryId: 'algebre',
    title: "Carré d'une différence",
    latex: '(a-b)^2 = a^2 - 2ab + b^2',
    plainSearch: '(a-b)^2 a^2-2ab+b^2 identite remarquable carre difference',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres ou expressions réels.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Développer $(2x - 5)^2$.',
      steps: [
        'On identifie $a = 2x$ et $b = 5$.',
        'On applique $(a-b)^2 = a^2 - 2ab + b^2$.',
        'On calcule : $(2x)^2 - 2(2x)(5) + 5^2$.',
      ],
      result: '4x^2 - 20x + 25',
    },
  },
  {
    id: 'alg-3',
    categoryId: 'algebre',
    title: 'Différence de deux carrés',
    latex: 'a^2 - b^2 = (a-b)(a+b)',
    plainSearch: 'a^2-b^2 (a-b)(a+b) difference carres factorisation',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres ou expressions réels.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Factoriser $x^2 - 49$.',
      steps: [
        'On remarque que $49 = 7^2$, donc $x^2 - 49 = x^2 - 7^2$.',
        'On identifie $a = x$ et $b = 7$.',
        'On factorise sous la forme $(a-b)(a+b)$.',
      ],
      result: '(x - 7)(x + 7)',
    },
  },
  {
    id: 'alg-4',
    categoryId: 'algebre',
    title: "Cube d'une somme",
    latex: '(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3',
    plainSearch: '(a+b)^3 cube somme a^3+3a^2b+3ab^2+b^3',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres réels ou complexes.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Développer $(x + 2)^3$.',
      steps: [
        'On pose $a = x$ et $b = 2$.',
        'On remplace dans $a^3 + 3a^2b + 3ab^2 + b^3$.',
        'On obtient $x^3 + 3x^2(2) + 3x(4) + 8$.',
      ],
      result: 'x^3 + 6x^2 + 12x + 8',
    },
  },
  {
    id: 'alg-5',
    categoryId: 'algebre',
    title: "Cube d'une différence",
    latex: '(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3',
    plainSearch: '(a-b)^3 cube difference a^3-3a^2b+3ab^2-b^3',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres réels ou complexes.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Développer $(x - 1)^3$.',
      steps: [
        'On pose $a = x$ et $b = 1$.',
        'On applique $a^3 - 3a^2b + 3ab^2 - b^3$.',
        'On simplifie $x^3 - 3x^2(1) + 3x(1)^2 - 1^3$.',
      ],
      result: 'x^3 - 3x^2 + 3x - 1',
    },
  },
  {
    id: 'alg-6',
    categoryId: 'algebre',
    title: 'Somme de deux cubes',
    latex: 'a^3 + b^3 = (a+b)(a^2 - ab + b^2)',
    plainSearch: 'a^3+b^3 somme cubes factorisation',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres réels.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Factoriser $x^3 + 8$.',
      steps: [
        'On écrit $8 = 2^3$, soit $x^3 + 2^3$.',
        'On applique $(a+b)(a^2 - ab + b^2)$ avec $a = x$ et $b = 2$.',
        'On obtient $(x + 2)(x^2 - 2x + 2^2)$.',
      ],
      result: '(x + 2)(x^2 - 2x + 4)',
    },
  },
  {
    id: 'alg-7',
    categoryId: 'algebre',
    title: 'Différence de deux cubes',
    latex: 'a^3 - b^3 = (a-b)(a^2 + ab + b^2)',
    plainSearch: 'a^3-b^3 difference cubes factorisation',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres réels.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Factoriser $x^3 - 27$.',
      steps: [
        'On reconnaît $27 = 3^3$, donc $x^3 - 3^3$.',
        'On pose $a = x$ et $b = 3$.',
        'On applique $(a-b)(a^2 + ab + b^2)$.',
      ],
      result: '(x - 3)(x^2 + 3x + 9)',
    },
  },
  {
    id: 'alg-8',
    categoryId: 'algebre',
    title: "Produit d'une somme par une différence",
    latex: '(a+b)(a-b) = a^2 - b^2',
    plainSearch: '(a+b)(a-b) a^2-b^2 developpement identite',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Deux nombres réels.' },
    ],
    conditions: 'Valable pour tous nombres réels a et b.',
    example: {
      statement: 'Calculer rapidement $102 \\times 98$.',
      steps: [
        'On réécrit $102 = 100 + 2$ et $98 = 100 - 2$.',
        'On applique $(a+b)(a-b) = a^2 - b^2$.',
        'On calcule $100^2 - 2^2 = 10\\,000 - 4$.',
      ],
      result: '9\\,996',
    },
  },
  {
    id: 'alg-9',
    categoryId: 'algebre',
    title: 'Produit de deux facteurs (somme)',
    latex: '(x+a)(x+b) = x^2 + (a+b)x + ab',
    plainSearch: '(x+a)(x+b) x^2+(a+b)x+ab viete developpement',
    level: 'Collège',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle.' },
      { symbol: 'a, b', meaning: 'Constantes réelles.' },
    ],
    conditions: 'Valable pour tous réels x, a et b.',
    example: {
      statement: 'Développer $(x + 4)(x + 5)$.',
      steps: [
        'La somme vaut $a + b = 4 + 5 = 9$.',
        'Le produit vaut $a \\times b = 4 \\times 5 = 20$.',
        'On assemble $x^2 + 9x + 20$.',
      ],
      result: 'x^2 + 9x + 20',
    },
  },
  {
    id: 'alg-10',
    categoryId: 'algebre',
    title: 'Produit de deux facteurs (différence)',
    latex: '(x-a)(x-b) = x^2 - (a+b)x + ab',
    plainSearch: '(x-a)(x-b) x^2-(a+b)x+ab developpement',
    level: 'Collège',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle.' },
      { symbol: 'a, b', meaning: 'Constantes réelles.' },
    ],
    conditions: 'Valable pour tous réels x, a et b.',
    example: {
      statement: 'Développer $(x - 2)(x - 7)$.',
      steps: [
        'La somme vaut $2 + 7 = 9$.',
        'Le produit vaut $2 \\times 7 = 14$.',
        'On applique $x^2 - (a+b)x + ab$.',
      ],
      result: 'x^2 - 9x + 14',
    },
  },

  // ======================== PUISSANCES ET RACINES CARRÉES (10) ========================
  {
    id: 'puis-1',
    categoryId: 'puissances',
    title: 'Produit de puissances de même base',
    latex: 'a^m \\times a^n = a^{m+n}',
    plainSearch: 'a^m * a^n = a^(m+n) puissance produit exposant',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Base réelle.' },
      { symbol: 'm, n', meaning: 'Exposants entiers (ou réels si a > 0).' },
    ],
    conditions: 'Si un exposant est négatif, il faut a ≠ 0.',
    example: {
      statement: 'Simplifier $2^3 \\times 2^4$.',
      steps: [
        'Les deux facteurs ont la même base $2$.',
        'On additionne les exposants : $3 + 4 = 7$.',
        'On calcule $2^7$.',
      ],
      result: '2^7 = 128',
    },
  },
  {
    id: 'puis-2',
    categoryId: 'puissances',
    title: 'Quotient de puissances de même base',
    latex: '\\frac{a^m}{a^n} = a^{m-n}',
    plainSearch: 'a^m / a^n = a^(m-n) quotient puissance',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Base réelle non nulle.' },
      { symbol: 'm, n', meaning: 'Exposants.' },
    ],
    conditions: 'Exige impérativement a ≠ 0.',
    example: {
      statement: 'Simplifier $\\frac{5^6}{5^4}$.',
      steps: [
        'La base est $5 \\neq 0$.',
        'On soustrait les exposants : $6 - 4 = 2$.',
        'On calcule $5^2$.',
      ],
      result: '5^2 = 25',
    },
  },
  {
    id: 'puis-3',
    categoryId: 'puissances',
    title: "Puissance d'une puissance",
    latex: '(a^m)^n = a^{m \\times n}',
    plainSearch: '(a^m)^n = a^(mn) puissance de puissance',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Base réelle.' },
      { symbol: 'm, n', meaning: 'Exposants.' },
    ],
    conditions: 'Pour m ou n négatif, a ≠ 0.',
    example: {
      statement: 'Simplifier $(3^2)^3$.',
      steps: [
        'On multiplie les exposants : $2 \\times 3 = 6$.',
        'On obtient $3^6$.',
      ],
      result: '3^6 = 729',
    },
  },
  {
    id: 'puis-4',
    categoryId: 'puissances',
    title: "Puissance d'un produit",
    latex: '(ab)^n = a^n b^n',
    plainSearch: '(ab)^n = a^n b^n puissance produit',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels.' },
      { symbol: 'n', meaning: 'Exposant entier.' },
    ],
    conditions: 'Si n < 0, il faut a ≠ 0 et b ≠ 0.',
    example: {
      statement: 'Calculer $(2 \\times 5)^3$.',
      steps: [
        'On distribue l’exposant : $2^3 \\times 5^3$.',
        'On calcule $8 \\times 125$.',
      ],
      result: '1\\,000',
    },
  },
  {
    id: 'puis-5',
    categoryId: 'puissances',
    title: "Puissance d'un quotient",
    latex: '\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}',
    plainSearch: '(a/b)^n = a^n / b^n quotient puissance',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Numérateur réel.' },
      { symbol: 'b', meaning: 'Dénominateur réel non nul.' },
      { symbol: 'n', meaning: 'Exposant entier.' },
    ],
    conditions: 'Exige b ≠ 0 (et a ≠ 0 si n < 0).',
    example: {
      statement: 'Calculer $\\left(\\frac{3}{4}\\right)^2$.',
      steps: [
        'On élève numérateur et dénominateur au carré : $\\frac{3^2}{4^2}$.',
        'On calcule $3^2 = 9$ et $4^2 = 16$.',
      ],
      result: '\\frac{9}{16}',
    },
  },
  {
    id: 'puis-6',
    categoryId: 'puissances',
    title: 'Exposant zéro',
    latex: 'a^0 = 1',
    plainSearch: 'a^0 = 1 exposant nul zero',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel non nul.' },
    ],
    conditions: 'Valable uniquement pour a ≠ 0.',
    example: {
      statement: 'Calculer $2026^0$.',
      steps: [
        'Comme $2026 \\neq 0$, tout nombre non nul élevé à la puissance $0$ vaut $1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'puis-7',
    categoryId: 'puissances',
    title: 'Exposant négatif',
    latex: 'a^{-n} = \\frac{1}{a^n}',
    plainSearch: 'a^-n = 1/a^n exposant negatif inverse',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel non nul.' },
      { symbol: 'n', meaning: 'Exposant entier.' },
    ],
    conditions: 'Exige impérativement a ≠ 0.',
    example: {
      statement: 'Calculer $2^{-3}$.',
      steps: [
        'On passe à l’inverse avec exposant positif : $\\frac{1}{2^3}$.',
        'Comme $2^3 = 8$, on obtient $\\frac{1}{8}$.',
      ],
      result: '\\frac{1}{8} = 0,125',
    },
  },
  {
    id: 'puis-8',
    categoryId: 'puissances',
    title: 'Racine carrée d’un produit',
    latex: '\\sqrt{ab} = \\sqrt{a} \\times \\sqrt{b}',
    plainSearch: 'racine carree produit sqrt(ab) = sqrt(a)*sqrt(b)',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels positifs ou nuls.' },
    ],
    conditions: 'Exige a ≥ 0 et b ≥ 0.',
    example: {
      statement: 'Simplifier $\\sqrt{50}$.',
      steps: [
        'On décompose $50 = 25 \\times 2$.',
        'On applique $\\sqrt{25 \\times 2} = \\sqrt{25} \\times \\sqrt{2}$.',
        'Comme $\\sqrt{25} = 5$, on simplifie.',
      ],
      result: '5\\sqrt{2}',
    },
  },
  {
    id: 'puis-9',
    categoryId: 'puissances',
    title: "Racine carrée d'un carré",
    latex: '\\sqrt{a^2} = |a|',
    plainSearch: 'sqrt(a^2) = |a| valeur absolue racine carre',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel quelconque.' },
      { symbol: '|a|', meaning: 'Valeur absolue de a.' },
    ],
    conditions: 'Valable pour tout nombre réel a (attention si a < 0, √(a²) = -a).',
    example: {
      statement: 'Calculer $\\sqrt{(-7)^2}$.',
      steps: [
        'On applique $\\sqrt{a^2} = |a|$ avec $a = -7$.',
        'La valeur absolue de $-7$ est $7$ (et non $-7$).',
      ],
      result: '7',
    },
  },
  {
    id: 'puis-10',
    categoryId: 'puissances',
    title: "Racine carrée d'un quotient",
    latex: '\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}',
    plainSearch: 'sqrt(a/b) = sqrt(a)/sqrt(b) racine quotient',
    level: 'Collège',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel positif ou nul.' },
      { symbol: 'b', meaning: 'Nombre réel strictement positif.' },
    ],
    conditions: 'Exige a ≥ 0 et b > 0.',
    example: {
      statement: 'Simplifier $\\sqrt{\\frac{9}{16}}$.',
      steps: [
        'On sépare le numérateur et le dénominateur : $\\frac{\\sqrt{9}}{\\sqrt{16}}$.',
        'On calcule $\\sqrt{9} = 3$ et $\\sqrt{16} = 4$.',
      ],
      result: '\\frac{3}{4}',
    },
  },

  // ======================== ÉQUATIONS ET INÉQUATIONS (9) ========================
  {
    id: 'eq-1',
    categoryId: 'equations',
    title: 'Équation du premier degré',
    latex: 'ax + b = 0 \\implies x = -\\frac{b}{a}',
    plainSearch: 'ax+b=0 x=-b/a equation premier degre',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Coefficients réels.' },
      { symbol: 'x', meaning: 'Inconnue réelle.' },
    ],
    conditions: 'Exige a ≠ 0.',
    example: {
      statement: 'Résoudre $3x - 12 = 0$.',
      steps: [
        'On identifie $a = 3$ et $b = -12$.',
        'On isole $3x = 12$.',
        'On divise par $3$ : $x = \\frac{12}{3}$.',
      ],
      result: 'x = 4',
    },
  },
  {
    id: 'eq-2',
    categoryId: 'equations',
    title: 'Équation du second degré',
    latex: 'ax^2 + bx + c = 0',
    plainSearch: 'ax^2+bx+c=0 trinome second degre equation',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b, c', meaning: 'Coefficients réels.' },
      { symbol: 'x', meaning: 'Inconnue réelle.' },
    ],
    conditions: 'Exige a ≠ 0 pour être du second degré.',
    example: {
      statement: 'Identifier les coefficients de $2x^2 - 5x + 3 = 0$.',
      steps: [
        'Le coefficient de $x^2$ est $a = 2$.',
        'Le coefficient de $x$ est $b = -5$.',
        'La constante est $c = 3$.',
      ],
      result: 'a = 2,\\; b = -5,\\; c = 3',
    },
  },
  {
    id: 'eq-3',
    categoryId: 'equations',
    title: 'Discriminant du trinôme',
    latex: '\\Delta = b^2 - 4ac',
    plainSearch: 'delta b^2-4ac discriminant trinome',
    level: 'Lycée',
    variables: [
      { symbol: '\\Delta', meaning: 'Discriminant.' },
      { symbol: 'a, b, c', meaning: 'Coefficients de ax² + bx + c = 0 (a ≠ 0).' },
    ],
    conditions: 'Applicable à toute équation ax² + bx + c = 0 avec a ≠ 0.',
    example: {
      statement: 'Calculer le discriminant de $x^2 - 5x + 6 = 0$.',
      steps: [
        'On a $a = 1$, $b = -5$ et $c = 6$.',
        'On calcule $\\Delta = (-5)^2 - 4(1)(6)$.',
        'On obtient $\\Delta = 25 - 24$.',
      ],
      result: '\\Delta = 1',
    },
  },
  {
    id: 'eq-4',
    categoryId: 'equations',
    title: 'Racines réelles distinctes (Δ > 0)',
    latex: '\\begin{aligned} x_1 &= \\frac{-b - \\sqrt{\\Delta}}{2a} \\\\[6pt] x_2 &= \\frac{-b + \\sqrt{\\Delta}}{2a} \\end{aligned}',
    plainSearch: 'delta>0 x1=(-b-sqrt(delta))/(2a) x2 racines solutions',
    level: 'Lycée',
    variables: [
      { symbol: 'x_1, x_2', meaning: 'Les deux solutions réelles distinctes.' },
      { symbol: '\\Delta', meaning: 'Discriminant strictement positif.' },
    ],
    conditions: 'Valable lorsque a ≠ 0 et Δ > 0.',
    example: {
      statement: 'Résoudre $x^2 - 5x + 6 = 0$ sachant que $\\Delta = 1$.',
      steps: [
        '$\\sqrt{\\Delta} = \\sqrt{1} = 1$.',
        '$x_1 = \\frac{5 - 1}{2 \\times 1} = \\frac{4}{2} = 2$.',
        '$x_2 = \\frac{5 + 1}{2 \\times 1} = \\frac{6}{2} = 3$.',
      ],
      result: 'S = \\{2 ; 3\\}',
    },
  },
  {
    id: 'eq-5',
    categoryId: 'equations',
    title: 'Racine double (Δ = 0)',
    latex: 'x_0 = -\\frac{b}{2a}',
    plainSearch: 'delta=0 x0=-b/(2a) racine double',
    level: 'Lycée',
    variables: [
      { symbol: 'x_0', meaning: 'Solution réelle unique (racine double).' },
      { symbol: 'a, b', meaning: 'Coefficients du trinôme.' },
    ],
    conditions: 'Valable lorsque a ≠ 0 et Δ = 0.',
    example: {
      statement: 'Résoudre $x^2 - 6x + 9 = 0$.',
      steps: [
        'On calcule $\\Delta = (-6)^2 - 4(1)(9) = 36 - 36 = 0$.',
        'On applique $x_0 = -\\frac{-6}{2 \\times 1} = \\frac{6}{2}$.',
      ],
      result: 'x_0 = 3 \\implies S = \\{3\\}',
    },
  },
  {
    id: 'eq-6',
    categoryId: 'equations',
    title: 'Absence de racine réelle (Δ < 0)',
    latex: '\\Delta < 0 \\implies S_{\\mathbb{R}} = \\emptyset',
    plainSearch: 'delta<0 aucune solution reelle ensemble vide',
    level: 'Lycée',
    variables: [
      { symbol: 'S_{\\mathbb{R}}', meaning: 'Ensemble des solutions dans ℝ.' },
    ],
    conditions: 'Lorsque a ≠ 0 et Δ < 0, le trinôme garde toujours le signe de a.',
    example: {
      statement: 'Résoudre dans $\\mathbb{R}$ : $x^2 + 2x + 5 = 0$.',
      steps: [
        'On calcule $\\Delta = 2^2 - 4(1)(5) = 4 - 20 = -16$.',
        'Comme $\\Delta < 0$, il n’existe aucune solution réelle.',
      ],
      result: 'S_{\\mathbb{R}} = \\emptyset',
    },
  },
  {
    id: 'eq-7',
    categoryId: 'equations',
    title: 'Somme des racines',
    latex: 'x_1 + x_2 = -\\frac{b}{a}',
    plainSearch: 'somme racines x1+x2 = -b/a viete',
    level: 'Lycée',
    variables: [
      { symbol: 'x_1, x_2', meaning: 'Racines de ax² + bx + c = 0.' },
    ],
    conditions: 'Valable lorsque a ≠ 0 et Δ ≥ 0 (avec x₁ = x₂ si Δ = 0).',
    example: {
      statement: 'Trouver la somme des racines de $2x^2 - 10x + 3 = 0$.',
      steps: [
        'On vérifie $\\Delta = 100 - 24 = 76 > 0$.',
        'La somme vaut $S = -\\frac{-10}{2}$.',
      ],
      result: 'x_1 + x_2 = 5',
    },
  },
  {
    id: 'eq-8',
    categoryId: 'equations',
    title: 'Produit des racines',
    latex: 'x_1 \\times x_2 = \\frac{c}{a}',
    plainSearch: 'produit racines x1x2 = c/a viete',
    level: 'Lycée',
    variables: [
      { symbol: 'x_1, x_2', meaning: 'Racines de ax² + bx + c = 0.' },
    ],
    conditions: 'Valable lorsque a ≠ 0 et Δ ≥ 0.',
    example: {
      statement: 'Trouver le produit des racines de $2x^2 - 10x + 8 = 0$.',
      steps: [
        'On vérifie $\\Delta = 100 - 64 = 36 > 0$.',
        'Le produit vaut $P = \\frac{8}{2}$.',
      ],
      result: 'x_1 x_2 = 4',
    },
  },
  {
    id: 'eq-9',
    categoryId: 'equations',
    title: "Sens d'une inéquation (multiplicateur négatif)",
    latex: 'a < b \\text{ et } k < 0 \\implies ka > kb',
    plainSearch: 'inequation sens inegalite nombre negatif inverse',
    level: 'Collège',
    variables: [
      { symbol: 'a, b', meaning: 'Membres de l’inégalité.' },
      { symbol: 'k', meaning: 'Facteur réel strictement négatif.' },
    ],
    conditions: 'Multiplier ou diviser une inégalité par un nombre négatif inverse son sens.',
    example: {
      statement: 'Résoudre $-2x < 10$.',
      steps: [
        'On divise les deux membres par $-2$, qui est négatif.',
        'Le symbole $<$ s’inverse immédiatement en $>$.',
        'On obtient $x > \\frac{10}{-2}$.',
      ],
      result: 'x > -5',
    },
  },

  // ======================== LOGARITHMES (14) ========================
  {
    id: 'log-1',
    categoryId: 'logarithmes',
    title: 'Logarithme népérien de 1',
    latex: '\\ln(1) = 0',
    plainSearch: 'ln(1)=0 logarithme neperien',
    level: 'Lycée',
    variables: [
      { symbol: '\\ln', meaning: 'Fonction logarithme népérien (base e).' },
    ],
    conditions: 'Valeur remarquable exacte.',
    example: {
      statement: 'Résoudre $\\ln(x - 2) = 0$ pour $x > 2$.',
      steps: [
        'Comme $\\ln(1) = 0$, l’équation devient $\\ln(x - 2) = \\ln(1)$.',
        'Par stricte croissance de $\\ln$, on a $x - 2 = 1$.',
      ],
      result: 'x = 3',
    },
  },
  {
    id: 'log-2',
    categoryId: 'logarithmes',
    title: 'Logarithme népérien de e',
    latex: '\\ln(e) = 1',
    plainSearch: 'ln(e)=1 nombre euler logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'e', meaning: 'Base du logarithme népérien (e ≈ 2,718).' },
    ],
    conditions: 'Valeur fondamentale : e > 0.',
    example: {
      statement: 'Simplifier $\\ln(e) + \\ln(1)$.',
      steps: [
        'On remplace $\\ln(e) = 1$ et $\\ln(1) = 0$.',
        'On additionne $1 + 0$.',
      ],
      result: '1',
    },
  },
  {
    id: 'log-3',
    categoryId: 'logarithmes',
    title: 'Réciproque ln(eˣ)',
    latex: '\\ln(e^x) = x',
    plainSearch: 'ln(e^x)=x reciproque exponentielle logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Nombre réel quelconque.' },
    ],
    conditions: 'Valable pour tout x ∈ ℝ (car eˣ > 0).',
    example: {
      statement: 'Simplifier $\\ln(e^{-4})$.',
      steps: [
        'Les fonctions $\\ln$ et $\\exp$ sont réciproques.',
        'On applique directement $\\ln(e^x) = x$ avec $x = -4$.',
      ],
      result: '-4',
    },
  },
  {
    id: 'log-4',
    categoryId: 'logarithmes',
    title: 'Réciproque e^(ln x)',
    latex: 'e^{\\ln(x)} = x',
    plainSearch: 'e^(ln x)=x reciproque',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Nombre réel strictement positif.' },
    ],
    conditions: 'Valable uniquement pour x > 0.',
    example: {
      statement: 'Simplifier $e^{\\ln(7)}$.',
      steps: [
        'Comme $7 > 0$, on applique $e^{\\ln(x)} = x$.',
      ],
      result: '7',
    },
  },
  {
    id: 'log-5',
    categoryId: 'logarithmes',
    title: "Logarithme d'un produit",
    latex: '\\ln(ab) = \\ln(a) + \\ln(b)',
    plainSearch: 'ln(ab)=ln(a)+ln(b) produit logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels strictement positifs.' },
    ],
    conditions: 'Exige a > 0 et b > 0.',
    example: {
      statement: 'Exprimer $\\ln(6)$ en fonction de $\\ln(2)$ et $\\ln(3)$.',
      steps: [
        'On écrit $6 = 2 \\times 3$.',
        'On applique $\\ln(2 \\times 3) = \\ln(2) + \\ln(3)$.',
      ],
      result: '\\ln(2) + \\ln(3)',
    },
  },
  {
    id: 'log-6',
    categoryId: 'logarithmes',
    title: "Logarithme d'un quotient",
    latex: '\\ln\\left(\\frac{a}{b}\\right) = \\ln(a) - \\ln(b)',
    plainSearch: 'ln(a/b)=ln(a)-ln(b) quotient logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels strictement positifs.' },
    ],
    conditions: 'Exige a > 0 et b > 0.',
    example: {
      statement: 'Simplifier $\\ln(10) - \\ln(2)$.',
      steps: [
        'On applique $\\ln(a) - \\ln(b) = \\ln(a/b)$.',
        'On obtient $\\ln\\left(\\frac{10}{2}\\right)$.',
      ],
      result: '\\ln(5)',
    },
  },
  {
    id: 'log-7',
    categoryId: 'logarithmes',
    title: "Logarithme d'une puissance",
    latex: '\\ln(a^n) = n\\ln(a)',
    plainSearch: 'ln(a^n)=n ln(a) puissance logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'a', meaning: 'Réel strictement positif.' },
      { symbol: 'n', meaning: 'Exposant réel (ou entier).' },
    ],
    conditions: 'Exige a > 0.',
    example: {
      statement: 'Simplifier $\\ln(8)$ en fonction de $\\ln(2)$.',
      steps: [
        'On écrit $8 = 2^3$.',
        'On applique $\\ln(2^3) = 3\\ln(2)$.',
      ],
      result: '3\\ln(2)',
    },
  },
  {
    id: 'log-8',
    categoryId: 'logarithmes',
    title: "Logarithme d'une racine carrée",
    latex: '\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln(a)',
    plainSearch: 'ln(sqrt(a)) = 1/2 ln(a) racine logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel strictement positif.' },
    ],
    conditions: 'Exige a > 0.',
    example: {
      statement: 'Simplifier $\\ln(\\sqrt{e})$.',
      steps: [
        'On applique $\\ln(\\sqrt{e}) = \\frac{1}{2}\\ln(e)$.',
        'Comme $\\ln(e) = 1$, on obtient $\\frac{1}{2} \\times 1$.',
      ],
      result: '\\frac{1}{2}',
    },
  },
  {
    id: 'log-9',
    categoryId: 'logarithmes',
    title: "Logarithme de l'inverse",
    latex: '\\ln\\left(\\frac{1}{a}\\right) = -\\ln(a)',
    plainSearch: 'ln(1/a) = -ln(a) inverse logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel strictement positif.' },
    ],
    conditions: 'Exige a > 0.',
    example: {
      statement: 'Simplifier $\\ln\\left(\\frac{1}{5}\\right) + \\ln(5)$.',
      steps: [
        'On remplace $\\ln\\left(\\frac{1}{5}\\right) = -\\ln(5)$.',
        'On calcule $-\\ln(5) + \\ln(5)$.',
      ],
      result: '0',
    },
  },
  {
    id: 'log-10',
    categoryId: 'logarithmes',
    title: 'Logarithme de e puissance a',
    latex: '\\ln(e^a) = a',
    plainSearch: 'ln(e^a)=a logarithme puissance e',
    level: 'Lycée',
    variables: [
      { symbol: 'a', meaning: 'Nombre réel quelconque.' },
    ],
    conditions: 'Valable pour tout a ∈ ℝ.',
    example: {
      statement: 'Calculer $\\ln(e^3) - \\ln(e^2)$.',
      steps: [
        '$\\ln(e^3) = 3$ et $\\ln(e^2) = 2$.',
        'On soustrait : $3 - 2 = 1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'log-11',
    categoryId: 'logarithmes',
    title: 'Logarithme en base quelconque a',
    latex: '\\log_a(x) = \\frac{\\ln(x)}{\\ln(a)}',
    plainSearch: 'log_a(x)=ln(x)/ln(a) changement base logarithme decimal',
    level: 'Lycée',
    variables: [
      { symbol: 'a', meaning: 'Base strictement positive et différente de 1.' },
      { symbol: 'x', meaning: 'Argument strictement positif.' },
    ],
    conditions: 'Exige a > 0, a ≠ 1 et x > 0.',
    example: {
      statement: 'Calculer $\\log_2(8)$.',
      steps: [
        'On utilise $\\log_2(8) = \\frac{\\ln(8)}{\\ln(2)}$.',
        'Comme $8 = 2^3$, $\\ln(8) = 3\\ln(2)$.',
        'On simplifie $\\frac{3\\ln(2)}{\\ln(2)}$.',
      ],
      result: '3',
    },
  },
  {
    id: 'log-12',
    categoryId: 'logarithmes',
    title: 'Domaine de définition de ln(x)',
    latex: 'D_{\\ln} = ]0 ; +\\infty[ \\iff x > 0',
    plainSearch: 'ln(x) defini uniquement x>0 domaine definition',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle.' },
    ],
    conditions: 'ln(x) n’existe pas pour x ≤ 0 dans ℝ.',
    example: {
      statement: 'Déterminer le domaine de $f(x) = \\ln(2x - 6)$.',
      steps: [
        'On impose l’argument strictement positif : $2x - 6 > 0$.',
        'On résout $2x > 6 \\implies x > 3$.',
      ],
      result: 'D_f = ]3 ; +\\infty[',
    },
  },
  {
    id: 'log-13',
    categoryId: 'logarithmes',
    title: 'Dérivée de ln(x)',
    latex: '(\\ln x)\' = \\frac{1}{x}',
    plainSearch: '(ln x)\' = 1/x derivee logarithme',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle strictement positive.' },
    ],
    conditions: 'Valable sur ]0 ; +∞[ (x > 0).',
    example: {
      statement: 'Calculer le nombre dérivé de $f(x) = \\ln(x)$ en $x = 4$.',
      steps: [
        'On utilise $f\'(x) = \\frac{1}{x}$.',
        'On évalue en $x = 4$ : $f\'(4) = \\frac{1}{4}$.',
      ],
      result: '0,25',
    },
  },
  {
    id: 'log-14',
    categoryId: 'logarithmes',
    title: 'Dérivée de eˣ (lien exp/ln)',
    latex: '(e^x)\' = e^x',
    plainSearch: '(e^x)\'=e^x derivee exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Variable réelle.' },
    ],
    conditions: 'Valable sur tout ℝ.',
    example: {
      statement: 'Calculer la pente de la tangente à $y = e^x$ en $x = 0$.',
      steps: [
        'La dérivée de $e^x$ est $e^x$.',
        'En $x = 0$, la pente vaut $e^0 = 1$.',
      ],
      result: '1',
    },
  },

  // ======================== EXPONENTIELLES (7) ========================
  {
    id: 'exp-1',
    categoryId: 'exponentielles',
    title: 'Exponentielle en zéro',
    latex: 'e^0 = 1',
    plainSearch: 'e^0=1 exponentielle zero',
    level: 'Lycée',
    variables: [
      { symbol: 'e', meaning: 'Constante d’Euler (e ≈ 2,71828).' },
    ],
    conditions: 'Valeur exacte fondamentale.',
    example: {
      statement: 'Calculer $f(0)$ pour $f(x) = 3e^{2x} + 1$.',
      steps: [
        'On remplace $x$ par $0$ : $3e^{0} + 1$.',
        'Comme $e^0 = 1$, on obtient $3 \\times 1 + 1$.',
      ],
      result: '4',
    },
  },
  {
    id: 'exp-2',
    categoryId: 'exponentielles',
    title: "Produit d'exponentielles",
    latex: 'e^a \\times e^b = e^{a+b}',
    plainSearch: 'e^a * e^b = e^(a+b) produit exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels quelconques.' },
    ],
    conditions: 'Valable pour tous réels a et b.',
    example: {
      statement: 'Simplifier $e^{2x} \\times e^{3x-1}$.',
      steps: [
        'On additionne les exposants : $2x + (3x - 1) = 5x - 1$.',
      ],
      result: 'e^{5x - 1}',
    },
  },
  {
    id: 'exp-3',
    categoryId: 'exponentielles',
    title: "Quotient d'exponentielles",
    latex: '\\frac{e^a}{e^b} = e^{a-b}',
    plainSearch: 'e^a / e^b = e^(a-b) quotient exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels quelconques.' },
    ],
    conditions: 'Valable pour tous réels a et b (car eᵇ ≠ 0).',
    example: {
      statement: 'Simplifier $\\frac{e^5}{e^2}$.',
      steps: [
        'On soustrait les exposants : $5 - 2 = 3$.',
      ],
      result: 'e^3',
    },
  },
  {
    id: 'exp-4',
    categoryId: 'exponentielles',
    title: "Puissance d'une exponentielle",
    latex: '(e^a)^b = e^{ab}',
    plainSearch: '(e^a)^b = e^(ab) puissance exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Nombres réels.' },
    ],
    conditions: 'Valable pour tous réels a et b.',
    example: {
      statement: 'Simplifier $(e^{2x})^3$.',
      steps: [
        'On multiplie les exposants : $2x \\times 3 = 6x$.',
      ],
      result: 'e^{6x}',
    },
  },
  {
    id: 'exp-5',
    categoryId: 'exponentielles',
    title: 'Inverse exponentiel',
    latex: 'e^{-x} = \\frac{1}{e^x}',
    plainSearch: 'e^-x = 1/e^x inverse exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Nombre réel.' },
    ],
    conditions: 'Valable pour tout x ∈ ℝ.',
    example: {
      statement: 'Simplifier $e^x \\times e^{-x}$.',
      steps: [
        'On écrit $e^x \\times \\frac{1}{e^x} = \\frac{e^x}{e^x}$.',
        'Ou bien $e^{x - x} = e^0$.',
      ],
      result: '1',
    },
  },
  {
    id: 'exp-6',
    categoryId: 'exponentielles',
    title: 'Dérivée de eᵘ',
    latex: '(e^u)\' = u\' e^u',
    plainSearch: '(e^u)\' = u\' e^u derivee exponentielle composee',
    level: 'Lycée',
    variables: [
      { symbol: 'u', meaning: 'Fonction dérivable sur un intervalle I.' },
      { symbol: 'u\'', meaning: 'Dérivée de u.' },
    ],
    conditions: 'u doit être dérivable sur l’intervalle considéré.',
    example: {
      statement: 'Dériver $f(x) = e^{3x + 2}$.',
      steps: [
        'On pose $u(x) = 3x + 2$, donc $u\'(x) = 3$.',
        'On applique $(e^u)\' = u\' e^u$.',
      ],
      result: 'f\'(x) = 3e^{3x + 2}',
    },
  },
  {
    id: 'exp-7',
    categoryId: 'exponentielles',
    title: 'Positivité stricte de l’exponentielle',
    latex: 'e^x > 0 \\quad (\\forall x \\in \\mathbb{R})',
    plainSearch: 'e^x > 0 positif strictement exponentielle',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Tout nombre réel.' },
    ],
    conditions: 'Toujours vraie sur ℝ : eˣ ne s’annule jamais.',
    example: {
      statement: 'Étudier le signe de $(x - 2)e^x$.',
      steps: [
        'Pour tout réel $x$, $e^x > 0$.',
        'Le signe du produit est donc uniquement celui de $(x - 2)$.',
        'Positif pour $x > 2$, nul en $x = 2$, négatif pour $x < 2$.',
      ],
      result: '\\text{Signe de } (x - 2)',
    },
  },

  // ======================== TRIGONOMÉTRIE (10) ========================
  {
    id: 'trig-1',
    categoryId: 'trigonometrie',
    title: 'Relation fondamentale de trigonométrie',
    latex: '\\sin^2(x) + \\cos^2(x) = 1',
    plainSearch: 'sin^2(x)+cos^2(x)=1 trigonometrie relation fondamentale pythagore',
    level: 'Collège',
    variables: [
      { symbol: 'x', meaning: 'Mesure d’un angle en radians ou degrés.' },
    ],
    conditions: 'Valable pour tout réel x.',
    example: {
      statement: 'Calculer $\\sin(x)$ sachant que $\\cos(x) = 0{,}6$ et $x \\in [0 ; \\frac{\\pi}{2}]$.',
      steps: [
        '$\\sin^2(x) = 1 - \\cos^2(x) = 1 - 0{,}6^2 = 1 - 0{,}36 = 0{,}64$.',
        'Comme $x \\in [0 ; \\frac{\\pi}{2}]$, $\\sin(x) \\ge 0$.',
        'Donc $\\sin(x) = \\sqrt{0{,}64}$.',
      ],
      result: '\\sin(x) = 0{,}8',
    },
  },
  {
    id: 'trig-2',
    categoryId: 'trigonometrie',
    title: 'Définition de la tangente',
    latex: '\\tan(x) = \\frac{\\sin(x)}{\\cos(x)}',
    plainSearch: 'tan(x)=sin(x)/cos(x) tangente trigonometrie',
    level: 'Collège',
    variables: [
      { symbol: 'x', meaning: 'Angle en radians.' },
    ],
    conditions: 'Exige cos(x) ≠ 0, soit x ≠ π/2 + kπ (k ∈ ℤ).',
    example: {
      statement: 'Calculer $\\tan\\left(\\frac{\\pi}{4}\\right)$.',
      steps: [
        'On sait que $\\sin\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$ et $\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$.',
        'Le quotient de deux nombres égaux non nuls vaut $1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'trig-3',
    categoryId: 'trigonometrie',
    title: 'Lien entre tangente et cosinus',
    latex: '1 + \\tan^2(x) = \\frac{1}{\\cos^2(x)}',
    plainSearch: '1+tan^2(x)=1/cos^2(x) trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle en radians.' },
    ],
    conditions: 'Valable pour cos(x) ≠ 0.',
    example: {
      statement: 'Calculer $\\cos^2(x)$ si $\\tan(x) = 2$.',
      steps: [
        '$1 + \\tan^2(x) = 1 + 2^2 = 5$.',
        'Donc $\\frac{1}{\\cos^2(x)} = 5$.',
        'On inverse : $\\cos^2(x) = \\frac{1}{5}$.',
      ],
      result: '\\frac{1}{5} = 0{,}2',
    },
  },
  {
    id: 'trig-4',
    categoryId: 'trigonometrie',
    title: 'Sinus d’une somme',
    latex: '\\sin(a+b) = \\sin(a)\\cos(b) + \\cos(a)\\sin(b)',
    plainSearch: 'sin(a+b) addition trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Mesures d’angles réels.' },
    ],
    conditions: 'Valable pour tous réels a et b.',
    example: {
      statement: 'Calculer $\\sin(75^\\circ)$ avec $75^\\circ = 45^\\circ + 30^\\circ$.',
      steps: [
        '$\\sin(45^\\circ)\\cos(30^\\circ) + \\cos(45^\\circ)\\sin(30^\\circ)$.',
        '$= \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2}$.',
      ],
      result: '\\frac{\\sqrt{6} + \\sqrt{2}}{4}',
    },
  },
  {
    id: 'trig-5',
    categoryId: 'trigonometrie',
    title: 'Sinus d’une différence',
    latex: '\\sin(a-b) = \\sin(a)\\cos(b) - \\cos(a)\\sin(b)',
    plainSearch: 'sin(a-b) soustraction trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Mesures d’angles réels.' },
    ],
    conditions: 'Valable pour tous réels a et b.',
    example: {
      statement: 'Calculer $\\sin(15^\\circ)$ avec $15^\\circ = 45^\\circ - 30^\\circ$.',
      steps: [
        '$\\sin(45^\\circ)\\cos(30^\\circ) - \\cos(45^\\circ)\\sin(30^\\circ)$.',
        '$= \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2}$.',
      ],
      result: '\\frac{\\sqrt{6} - \\sqrt{2}}{4}',
    },
  },
  {
    id: 'trig-6',
    categoryId: 'trigonometrie',
    title: 'Cosinus d’une somme',
    latex: '\\cos(a+b) = \\cos(a)\\cos(b) - \\sin(a)\\sin(b)',
    plainSearch: 'cos(a+b) addition cosinus trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Mesures d’angles réels.' },
    ],
    conditions: 'Valable pour tous réels a et b.',
    example: {
      statement: 'Simplifier $\\cos\\left(x + \\frac{\\pi}{2}\\right)$.',
      steps: [
        '$\\cos(x)\\cos\\left(\\frac{\\pi}{2}\\right) - \\sin(x)\\sin\\left(\\frac{\\pi}{2}\\right)$.',
        'Comme $\\cos(\\pi/2) = 0$ et $\\sin(\\pi/2) = 1$, on obtient $0 - \\sin(x)$.',
      ],
      result: '-\\sin(x)',
    },
  },
  {
    id: 'trig-7',
    categoryId: 'trigonometrie',
    title: 'Cosinus d’une différence',
    latex: '\\cos(a-b) = \\cos(a)\\cos(b) + \\sin(a)\\sin(b)',
    plainSearch: 'cos(a-b) difference cosinus trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'a, b', meaning: 'Mesures d’angles réels.' },
    ],
    conditions: 'Valable pour tous réels a et b.',
    example: {
      statement: 'Simplifier $\\cos(a - a)$.',
      steps: [
        '$\\cos(a)\\cos(a) + \\sin(a)\\sin(a) = \\cos^2(a) + \\sin^2(a)$.',
        'Par la relation fondamentale, cette somme vaut $1$.',
      ],
      result: '1',
    },
  },
  {
    id: 'trig-8',
    categoryId: 'trigonometrie',
    title: 'Duplication du sinus',
    latex: '\\sin(2x) = 2\\sin(x)\\cos(x)',
    plainSearch: 'sin(2x)=2sin(x)cos(x) duplication trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle réel.' },
    ],
    conditions: 'Valable pour tout réel x.',
    example: {
      statement: 'Calculer $2\\sin\\left(\\frac{\\pi}{8}\\right)\\cos\\left(\\frac{\\pi}{8}\\right)$.',
      steps: [
        'On reconnaît $\\sin(2x)$ avec $x = \\frac{\\pi}{8}$.',
        'Donc $2x = \\frac{\\pi}{4}$, et $\\sin\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$.',
      ],
      result: '\\frac{\\sqrt{2}}{2}',
    },
  },
  {
    id: 'trig-9',
    categoryId: 'trigonometrie',
    title: 'Duplication du cosinus',
    latex: '\\cos(2x) = \\cos^2(x) - \\sin^2(x)',
    plainSearch: 'cos(2x)=cos^2(x)-sin^2(x) duplication trigonometrie',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle réel.' },
    ],
    conditions: 'Équivaut aussi à 2cos²(x) - 1 ou 1 - 2sin²(x).',
    example: {
      statement: 'Vérifier la formule pour $x = \\frac{\\pi}{6}$.',
      steps: [
        '$\\cos^2(\\pi/6) - \\sin^2(\\pi/6) = \\left(\\frac{\\sqrt{3}}{2}\\right)^2 - \\left(\\frac{1}{2}\\right)^2 = \\frac{3}{4} - \\frac{1}{4} = \\frac{1}{2}$.',
        'Or $\\cos(2 \\times \\pi/6) = \\cos(\\pi/3) = \\frac{1}{2}$.',
      ],
      result: '\\frac{1}{2}',
    },
  },
  {
    id: 'trig-10',
    categoryId: 'trigonometrie',
    title: 'Duplication de la tangente',
    latex: '\\tan(2x) = \\frac{2\\tan(x)}{1 - \\tan^2(x)}',
    plainSearch: 'tan(2x)=2tan(x)/(1-tan^2(x)) duplication tangente',
    level: 'Lycée',
    variables: [
      { symbol: 'x', meaning: 'Angle réel.' },
    ],
    conditions: 'Exige cos(x) ≠ 0, cos(2x) ≠ 0 et tan²(x) ≠ 1.',
    example: {
      statement: 'Calculer $\\tan(2x)$ si $\\tan(x) = \\frac{1}{2}$.',
      steps: [
        'Numérateur : $2 \\times \\frac{1}{2} = 1$.',
        'Dénominateur : $1 - \\left(\\frac{1}{2}\\right)^2 = 1 - \\frac{1}{4} = \\frac{3}{4}$.',
        'Quotient : $\\frac{1}{3/4} = \\frac{4}{3}$.',
      ],
      result: '\\frac{4}{3}',
    },
  },
];
