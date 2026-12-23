import type { Question } from '../types/question';

export const QUESTIONS_PART_2: Question[] = [
  {
    id: 51,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Physics',
    microtheme: 'Electricity, Magnetism & Units',
    question: 'What is the direction of electric field for a point charge at any point on its equipotential surface?',
    options: [
      'Radial outward',
      'Parallel to the surface',
      'Tangential',
      'Radial inward'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Electric field is always perpendicular to the equipotential surface; for a positive point charge it is radially outward (and radial to the spherical equipotential surface).'
  },
  {
    id: 52,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Physics',
    microtheme: 'Electricity, Magnetism & Units',
    question: 'The net electric charge that passes through the surface per unit time is called ________.',
    options: [
      'electric current',
      'potential difference',
      'voltage difference',
      'charge motion'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Electric current I = dQ/dt is defined as the net electric charge passing through a cross-sectional surface per unit time.'
  },
  {
    id: 53,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Physics',
    microtheme: 'Electricity, Magnetism & Units',
    question: 'Match the quantities in Column - I with their dimensions in Column - II (where M is mass, L is length, T is time and I is the current).',
    pairs: [
      { left: '(a) Permeability (μ₀)', right: '(i) ML²T⁻¹' },
      { left: '(b) Coefficient of Viscosity (η)', right: '(ii) MLT⁻²I⁻²' },
      { left: "(c) Planck's Constant (h)", right: '(iii) ML⁻¹T⁻¹' }
    ],
    options: [
      '(a)-(iii), (b)-(i), (c)-(ii)',
      '(a)-(ii), (b)-(i), (c)-(iii)',
      '(a)-(ii), (b)-(iii), (c)-(i)',
      '(a)-(i), (b)-(ii), (c)-(iii)'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Permeability μ₀ has dimensions [MLT⁻²I⁻²], Coefficient of Viscosity η has [ML⁻¹T⁻¹], and Planck’s Constant h has [ML²T⁻¹].'
  },
  {
    id: 54,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Physics',
    microtheme: 'Optics, Waves & Sound',
    question: 'If the refractive index of the medium is more than the refractive index of double concave or double convex lens, then the focal length of the lens becomes ________.',
    options: ['infinite', 'zero', 'positive', 'negative'],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'By Lens Maker’s formula, 1/f = (n_lens/n_med − 1)(1/R₁ − 1/R₂). When n_med > n_lens, the sign of focal length reverses (convex behaves as diverging/negative, and focal length sign flips).'
  },
  {
    id: 55,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Physics',
    microtheme: 'Heat & Thermodynamics',
    question: 'According to Second Law of Thermodynamics, how much will be the efficiency of a heat engine?',
    options: ['Zero', 'Infinity', 'One', 'Less than one'],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'According to the Kelvin–Planck statement of the Second Law of Thermodynamics, no heat engine can have 100% (1) efficiency; efficiency η < 1.'
  },
  {
    id: 56,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Physics',
    microtheme: 'Nuclear & Astrophysics',
    question: 'How does the nuclear force behave when the spin of nucleons are parallel?',
    options: [
      'The force is stronger',
      'The force is weaker',
      'The force remains constant',
      'The force becomes repulsive'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Nuclear force is spin-dependent; it is stronger when the spins of the two nucleons are parallel (as in the deuteron triplet state) than when antiparallel.'
  },
  {
    id: 57,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Cell Biology, Genetics & Biotech',
    question: 'Predict which of the following organisms will have the highest percentage of unsaturated phospholipids in their membranes?',
    options: [
      'Antarctic fish',
      'Desert snake',
      'Human being',
      'Polar bear'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Cold-water poikilotherms like Antarctic fish maintain membrane fluidity at sub-zero temperatures by having a high proportion of unsaturated fatty acid tails in membrane phospholipids.'
  },
  {
    id: 58,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Cell Biology, Genetics & Biotech',
    question: 'Select the organelle that contains its own DNA and 70S ribosomes but is found in eukaryotic cells.',
    options: [
      'Lysosome',
      'Mitochondria',
      'Golgi Apparatus',
      'Endoplasmic Reticulum'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'Mitochondria (and chloroplasts) are semi-autonomous organelles in eukaryotic cells containing circular DNA and 70S ribosomes.'
  },
  {
    id: 59,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Plant Kingdom, Anatomy & Physiology',
    question: 'Apomixis is a type of reproduction that results in the development of a/an:',
    options: [
      'New organism without fusion of gametes',
      'New organism from fusion products of gametes',
      'Embryo from endosperm',
      'Embryo from nucellus'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Apomixis is asexual reproduction through seeds that mimics sexual reproduction, producing a new organism without fertilization/fusion of gametes.'
  },
  {
    id: 60,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Cell Biology, Genetics & Biotech',
    question: 'Identify the correct statements about jumping genes.',
    statements: [
      '(a) These are genes that can change their positions.',
      '(b) These are also called transposons.',
      '(c) These were first discovered by Barbara McClintock in 1965.'
    ],
    options: [
      '(a) and (b)',
      '(b) and (c)',
      '(a) and (c)',
      'All of the above.'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Barbara McClintock discovered jumping genes (transposons) in maize in the late 1940s (published 1950/1951), not 1965. Thus (a) and (b) are correct.'
  },
  {
    id: 61,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Animal Kingdom & Evolution',
    question: 'Evolution of marsupials and placental mammals is an example of ________.',
    options: [
      'Divergent evolution',
      'Convergent evolution',
      'Parallel evolution',
      'Independent evolution'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'Australian marsupials and placental mammals evolved independently in similar ecological niches to develop analogous forms (e.g., Tasmanian wolf and placental wolf), a classic example of convergent evolution.'
  },
  {
    id: 62,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Human Anatomy, Hormones & Diseases',
    question: 'A polypeptide hormone Calcitonin (CT) is produced by parafollicular cells of ________ gland.',
    options: ['Salivary', 'Sweat', 'Thyroid', 'Pancreas'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Calcitonin is secreted by the parafollicular (C-cells) of the thyroid gland to regulate blood calcium levels.'
  },
  {
    id: 63,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Human Anatomy, Hormones & Diseases',
    question: 'During which stage of HIV infection do the symptoms of AIDS usually appear?',
    options: [
      'When the infecting retrovirus enters host cells',
      'When viral DNA is produced by reverse transcriptase enzyme',
      'When HIV replicates rapidly in helper T-lymphocytes and damages a large number of these cells',
      'Within 15 days of sexual contact with an infected person'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'AIDS symptoms appear when HIV progressively destroys helper T-lymphocytes (CD4+ cells), severely weakening the immune system.'
  },
  {
    id: 64,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Biology',
    microtheme: 'Plant Kingdom, Anatomy & Physiology',
    question: 'Which of the following is not a natural plant growth hormone?',
    options: ['Auxins', 'Ethylene', 'Methylene', 'Abscisic acid'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Auxins, Ethylene, and Abscisic acid (along with Gibberellins and Cytokinins) are natural plant hormones; Methylene is not.'
  },
  {
    id: 65,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Chemistry',
    microtheme: 'Acids, Bases, Solutions & Colloids',
    question: 'A colloidal dispersion of one liquid in another immiscible with it is called ________.',
    options: ['Solution', 'Foam', 'Emulsion', 'Gel'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'An emulsion is a colloidal system in which both the dispersed phase and dispersion medium are immiscible liquids (e.g., milk).'
  },
  {
    id: 66,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Chemistry',
    microtheme: 'Acids, Bases, Solutions & Colloids',
    question: 'Identify the mineral acid/acids from the following acids:',
    statements: [
      '(a) Oxalic acid',
      '(b) Sulphuric acid',
      '(c) Nitric acid',
      '(d) Hydrochloric acid'
    ],
    options: [
      'Only (a)',
      '(b), (c) and (d)',
      'Only (d)',
      'Only (b) and (c)'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'Sulphuric acid (H₂SO₄), Nitric acid (HNO₃), and Hydrochloric acid (HCl) are inorganic/mineral acids; Oxalic acid is an organic acid.'
  },
  {
    id: 67,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Chemistry',
    microtheme: 'Organic, Polymers & Everyday Chemistry',
    question: 'Chloramphenicol is a:',
    statements: [
      '(a) Narrow spectrum antibiotic',
      '(b) Broad spectrum antibiotic',
      '(c) Limited spectrum antibiotic',
      '(d) Antiseptic drug'
    ],
    options: [
      'Only (a) and (d) are correct',
      'Only (b) is correct',
      'Only (b) and (c) are correct',
      'Only (d) is correct'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'Chloramphenicol is a classic broad-spectrum antibiotic effective against both Gram-positive and Gram-negative bacteria.'
  },
  {
    id: 68,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Chemistry',
    microtheme: 'Atomic Structure, Periodic Table & Bonding',
    question: 'Which of the following elements has the highest electronegativity?',
    options: ['Oxygen', 'Nitrogen', 'Fluorine', 'Chlorine'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Fluorine has the highest electronegativity (3.98 on the Pauling scale) of all elements in the periodic table.'
  },
  {
    id: 69,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Chemistry',
    microtheme: 'Reactions, Kinetics & Coordination',
    question: 'The oxidation state of all elements in any allotropic form is ________.',
    options: ['+2', '+1', 'Zero', '-1'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Any element in its free, uncombined, or allotropic form (e.g., O₂, O₃, C diamond/graphite, S₈) has an oxidation state of zero.'
  },
  {
    id: 70,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Science & Tech',
    theme: 'Chemistry',
    microtheme: 'Reactions, Kinetics & Coordination',
    question: 'Which of the following elements forms co-ordination compounds with simple ligands such as halides?',
    options: ['Beryllium', 'Magnesium', 'Cobalt', 'None of the above.'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Transition metals like Cobalt readily form stable coordination complexes with simple ligands including halides (e.g., [CoCl₄]²⁻).'
  },
  {
    id: 71,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Union Executive, Parliament & Judiciary',
    microtheme: 'Parliament, Motions & Committees',
    question: 'Under which closure motion are only important clauses taken up for debate and voting, while the intervening clauses are skipped over and taken as passed?',
    options: [
      'Simple closure',
      'Closure by compartments',
      'Kangaroo closure',
      'Guillotine closure'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'In Kangaroo closure, only important clauses are selected for debate and voting, and the intervening clauses are skipped over and deemed passed.'
  },
  {
    id: 72,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Union Executive, Parliament & Judiciary',
    microtheme: 'President, Vice-President & Veto',
    question: 'Select the incorrect statement from the following:',
    options: [
      'The President can pardon sentences inflicted by Court Martial while the Governor cannot.',
      'The President is bound to give reasons for pardoning power.',
      'The petitioner for mercy has no right to an oral hearing by the President.',
      'The Pardoning power is to be exercised by the President on the advice of the Union Cabinet.'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'The President is NOT bound to give reasons for his order while exercising pardoning power under Article 72 (as held in Kehar Singh case).'
  },
  {
    id: 73,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Maharashtra Governance & Local Bodies',
    microtheme: 'State Executive & Advocate General',
    question: 'Who determines the remuneration of the Advocate General for the State?',
    options: ['Parliament', 'President', 'Legislative Assembly', 'Governor'],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Under Article 165(3) of the Constitution, the Advocate General holds office during the pleasure of the Governor and receives such remuneration as the Governor may determine.'
  },
  {
    id: 74,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional Framework & Rights',
    microtheme: 'Fundamental Rights, Writs & Duties',
    question: 'Select the correct statements from the following:',
    statements: [
      '(a) Prohibition is issued by a Higher Court to a Lower Court or tribunal and is intended to prohibit it from exceeding its jurisdiction.',
      '(b) Writ of prohibition can be issued against administrative agencies.',
      '(c) Writ of prohibition is issued against judicial and quasi-judicial bodies.'
    ],
    options: [
      'Only (a), (b)',
      'Only (a), (c)',
      'Only (b), (c)',
      'All of the above'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'The writ of Prohibition is issued only against judicial and quasi-judicial authorities, not against administrative authorities.'
  },
  {
    id: 75,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional Framework & Rights',
    microtheme: 'Making & Sources of Constitution',
    question: 'Which of the following statement/s is/are incorrect?',
    statements: [
      '(a) B.N. Rau was advisor of the Constituent Assembly.',
      '(b) B.N. Rau prepared draft Constitution in October, 1947.',
      '(c) A draft Constitution prepared by B.N. Rau contained 310 Articles and 8 Schedules.',
      '(d) A draft Constitution prepared by B.N. Rau contained 243 Articles and 13 Schedules.'
    ],
    options: ['(a) and (c)', '(b) and (c)', 'Only (d)', 'Only (c)'],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'B.N. Rau’s initial draft Constitution (October 1947) contained 243 Articles and 13 Schedules, not 310 Articles and 8 Schedules. Thus only (c) is incorrect.'
  },
  {
    id: 76,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Maharashtra Governance & Local Bodies',
    microtheme: '73rd & 74th Amendments (Local Govt)',
    question: 'Which of the following matters are included in the 12th schedule of the Constitution of India?',
    statements: [
      '(a) Promotion of artistic vision, fire fighting services',
      '(b) Cremation ground and electric crematorium',
      '(c) Market & fairs, rural housing',
      '(d) Protection of the interest of the handicapped and mentally retarded, protection of the environment.'
    ],
    options: [
      'Only (a), (b) and (d)',
      'Only (c) and (d)',
      'Only (a), (b) and (c)',
      'Only (b), (c) and (d)'
    ],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Markets & fairs and Rural housing belong to the 11th Schedule (Panchayats), whereas fire services, burial/cremation grounds, safeguarding interests of weaker sections/handicapped, urban environment, and cultural/aesthetic aspects are in the 12th Schedule.'
  },
  {
    id: 77,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional Framework & Rights',
    microtheme: 'Fundamental Rights, Writs & Duties',
    question: 'The National Commission to review the working of the Constitution has recommended that for effectuating fundamental duties are:',
    statements: [
      '(a) Duty to vote at elections',
      '(b) To pay taxes',
      '(c) Duty of industrial organisations to provide education to children of their employees',
      '(d) To foster a spirit of family values and responsible parenthood in the matter of education, physical and moral well-being of children'
    ],
    options: [
      'Only (a), (b)',
      'Only (c), (d)',
      'Only (a), (c), (d)',
      'All of the above'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'The Venkatachaliah Commission (NCRWC, 2002) recommended adding all four duties (voting, paying taxes, industrial organizations educating employees’ children, and fostering family values/responsible parenthood).'
  },
  {
    id: 78,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Union Executive, Parliament & Judiciary',
    microtheme: 'Parliament, Motions & Committees',
    question: 'Which of the following statement/s is incorrect about Committee on Public Undertakings of the Parliament?',
    statements: [
      '(a) Pandit Nehru recommended the creation of this Committee in 1963.',
      '(b) The Chairman of this Committee is appointed only from amongst its members who are drawn from the Lok Sabha.',
      '(c) From 1974, 15 members are elected from Lok Sabha and 7 members are elected from Rajya Sabha on this Committee.',
      '(d) The tenure of members of this Committee is two years.'
    ],
    options: [
      '(a) and (b)',
      '(a) and (d)',
      '(c) and (d)',
      '(b), (c) and (d)'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'COPU was created in 1964 on the recommendation of the Krishna Menon Committee (not Pandit Nehru in 1963), and the tenure of its members is 1 year (not 2 years). Thus (a) and (d) are incorrect.'
  },
  {
    id: 79,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Union Executive, Parliament & Judiciary',
    microtheme: 'President, Vice-President & Veto',
    question: 'Which of the following statements about Veto power of President are correct?',
    statements: [
      '(a) He/she can withhold his/her assent to the bill.',
      '(b) Governor may reserve a bill for consideration of the President in any case he/she thinks fit.',
      '(c) President can return bill to Parliament for reconsideration with message to both houses.'
    ],
    options: [
      'Only (a) and (b)',
      'Only (b) and (c)',
      'Only (a) and (c)',
      '(a), (b), (c)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Under Articles 111 and 200/201, all three statements describe valid constitutional powers of the President and Governor.'
  },
  {
    id: 80,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Union Executive, Parliament & Judiciary',
    microtheme: 'Centre-State, Emergency & Elections',
    question: 'Find the correct statements regarding Inter-State Council.',
    statements: [
      '(a) It is mentioned in Article 263.',
      '(b) The President is empowered to establish it.',
      '(c) The President of India has never exercised this power and has not so far established any such Inter-State Council under power of Article 263.'
    ],
    options: ['(a), (b), (c)', '(a), (b)', '(b), (c)', '(a), (c)'],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: 'Article 263 empowers the President to establish an Inter-State Council, which was established in 1990 on the Sarkaria Commission’s recommendation. Thus (c) is false.'
  },
  {
    id: 81,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Union Executive, Parliament & Judiciary',
    microtheme: 'Centre-State, Emergency & Elections',
    question: 'Which of the following statement/s are correct?',
    statements: [
      "(a) According to K.C. Wheare, Indian Federalism is 'quasi-federal'.",
      "(b) According to Morris Jones, Indian Federalism is 'bargaining federalism'.",
      "(c) According to C.F. Strong, Indian Federalism is 'less federalism'.",
      "(d) According to Granville Austin, Indian Federalism is 'Cooperative federalism'."
    ],
    options: [
      'Only (a) and (d)',
      'Only (a), (b) and (c)',
      'Only (a)',
      '(a), (b), (c) and (d)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'All four characterizations of Indian federalism by constitutional scholars are standard MPSC Polity references.'
  },
  {
    id: 82,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional Framework & Rights',
    microtheme: 'Amendments & Basic Structure',
    question: 'According to simple majority of the Parliament, which types of Constitutional Amendments shall be made? Choose correct statement/s.',
    statements: [
      '(a) Establishment of new States.',
      "(b) Amendment related to President's emoluments and allowances.",
      '(c) Amendment related to Directive Principles of State Policy.',
      '(d) Delimitation of Constituencies.'
    ],
    options: [
      '(a) and (c)',
      '(c) and (d)',
      '(a), (b) and (d)',
      '(a), (c) and (d)'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Formation of new states (Art 3), Second Schedule emoluments, and delimitation of constituencies can be amended by a simple majority. DPSP requires a special majority under Art 368.'
  },
  {
    id: 83,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional & Statutory Bodies',
    microtheme: 'Constitutional Bodies (CAG, NCBC)',
    question: 'Which of the following Articles of the Indian Constitution establishes the independent office of the Comptroller and Auditor General (CAG) of India?',
    options: ['Article 141', 'Article 144', 'Article 148', 'Article 149'],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Article 148 of the Constitution provides for an independent office of the Comptroller and Auditor General of India.'
  },
  {
    id: 84,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional Framework & Rights',
    microtheme: 'Preamble, Union & Citizenship',
    question: 'The provision of double citizenship to overseas citizens of India applies only to those in some specified countries. These are:',
    statements: [
      '(a) Finland',
      '(b) Israel',
      '(c) Republic of Cyprus',
      '(d) Portugal'
    ],
    options: [
      'Only (a), (b), (c)',
      'Only (b), (c), (d)',
      'Only (a), (c), (d)',
      'All of the above'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'All four (Finland, Israel, Republic of Cyprus, Portugal) were among the 16 specified countries in the original Citizenship (Amendment) Act, 2003 Fourth Schedule for PIO/OCI.'
  },
  {
    id: 85,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Polity',
    theme: 'Constitutional Framework & Rights',
    microtheme: 'Schedules, Official Language & Special Provisions',
    question: 'Match the correct pairs of the following articles of the Constitution of India with the subject.',
    pairs: [
      { left: '(a) Language to be used in the complaint for redressal of grievances', right: '(i) 350 A' },
      { left: '(b) Facilities for education in mother tongue at primary level', right: '(ii) 351' },
      { left: '(c) Special officer for linguistic minority communities', right: '(iii) 350' },
      { left: '(d) Directive for development of Hindi Language', right: '(iv) 350 B' }
    ],
    options: [
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
      '(a)-(iv), (b)-(ii), (c)-(iii), (d)-(i)',
      '(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Art 350 (representation for redressal of grievances), Art 350A (mother-tongue instruction at primary stage), Art 350B (Special Officer for linguistic minorities), Art 351 (development of Hindi).'
  },
  {
    id: 86,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'National & Governance',
    microtheme: 'Infrastructure, Education & Events',
    question: 'State the correct statement regarding Chabahar Port.',
    statements: [
      '(a) Chabahar port in Iran gives India direct access to Afghanistan, bypassing Pakistan.',
      '(b) Chabahar port provides a strategic counterweight to China, which has built Karachi port in Pakistan.',
      '(c) India Ports Global Limited is the special purpose vehicle created to operate and develop the Chabahar Port.',
      '(d) The 2026-27 budget has not allocated any funds for the Chabahar Port.'
    ],
    options: [
      '(a), (b), (c) and (d)',
      '(b), (c) and (d)',
      '(a), (c) and (d)',
      '(a), (b) and (c)'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'Statement (b) is incorrect because China developed Gwadar Port (not Karachi port) in Pakistan. (a), (c), and (d) are correct.'
  },
  {
    id: 87,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'International & Summits',
    microtheme: 'World Leaders, Elections & News',
    question: 'Who among the following became the 38th President of Chile?',
    options: [
      'Gabriel Boric',
      'Sebastian Pinera',
      'Jose Antonio Kast Rist',
      'Ricardo Lagos'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: 'José Antonio Kast Rist was elected President of Chile in late 2025 / inaugurated in March 2026 as the 38th President.'
  },
  {
    id: 88,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'National & Governance',
    microtheme: 'Union Budget, Economy & Schemes',
    question: 'Select the correct statements from the following about PM Dhan-Dhaanya Krishi Yojana.',
    statements: [
      '(a) The Union Cabinet approved the PM Dhan-Dhaanya Krishi Yojana on 16th July, 2025.',
      '(b) The scheme identifies 100 districts based on low productivity, low cropping intensity and less credit disbursement.',
      '(c) The scheme will be governed through a four-tier implementation structure.'
    ],
    options: [
      'Only (a), (b)',
      'Only (b), (c)',
      'Only (a), (c)',
      'All of the above'
    ],
    answerStatus: 'unverified'
  },
  {
    id: 89,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Awards, Sports & Indices',
    microtheme: 'Nobel, Padma & National Awards',
    question: 'Match the pairs (Nobel Prize, 2025).',
    pairs: [
      { left: '(a) Discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit', right: '(i) Maria Carina Machado' },
      { left: '(b) The development of metal-organic frameworks', right: '(ii) Fred Ramsdell' },
      { left: '(c) Discoveries concerning peripheral immune tolerance', right: '(iii) Richard Robson' },
      { left: '(d) Promoting democratic rights for the people of Venezuela', right: '(iv) John Clarke' }
    ],
    options: [
      '(a)-(i), (b)-(iii), (c)-(ii), (d)-(iv)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
      '(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)',
      '(a)-(i), (b)-(ii), (c)-(iv), (d)-(iii)'
    ],
    correctOption: 1,
    answerStatus: 'reference',
    explanation: '2025 Nobel Prizes: Physics — John Clarke (macroscopic quantum tunnelling), Chemistry — Richard Robson (MOFs), Medicine — Fred Ramsdell (peripheral immune tolerance), Peace — María Corina Machado.'
  },
  {
    id: 90,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Science, Space & Defence',
    microtheme: 'Space, Defence & Tech Events',
    question: 'Select the correct and incorrect statement/s from the following:',
    statements: [
      "(a) The 31st National Children's Science Congress (NCSC) was held in Bhopal, Madhya Pradesh from 3rd to 6th January, 2026.",
      '(b) The 31st National Children\'s Science Congress (NCSC) was held on the theme "Understanding ecosystem for Health and Wellbeing".'
    ],
    options: [
      '(a) is correct, (b) is incorrect',
      '(b) is correct, (a) is incorrect',
      'Both (a) and (b) are correct',
      'Both (a) and (b) are incorrect'
    ],
    answerStatus: 'unverified'
  },
  {
    id: 91,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Maharashtra & State Affairs',
    microtheme: 'State News, Persons & Committees',
    question: 'Which of the following is proposed as the third new district of Goa by Chief Minister of Goa?',
    options: ['Kushavati', 'Canacona', 'Dharbandora', 'Sanguem'],
    correctOption: 0,
    answerStatus: 'reference',
    explanation: 'Kushavati has been proposed as the third district of Goa (alongside North Goa and South Goa).'
  },
  {
    id: 92,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'National & Governance',
    microtheme: 'Union Budget, Economy & Schemes',
    question: 'According to the Economic Survey of India 2025-26:',
    statements: [
      '(a) An increase in immigration control across countries favoured by Indian emigrants may reduce the growth in remittances.',
      '(b) Global trade is being increasingly influenced by Geopolitical alignments and economic statecraft.',
      '(c) Trade policy at the global level is driven by protectionist and retaliatory tariffs.',
      '(d) Geoeconomic factors are now critical determinants in shaping key bilateral trade patterns.'
    ],
    options: [
      '(a), (b) and (c)',
      '(a), (c) and (d)',
      '(a) and (d)',
      '(a), (b), (c) and (d)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'All four statements reflect themes highlighted in the Economic Survey 2025-26 regarding global trade fragmentation, tariffs, geoeconomics, and remittance risks.'
  },
  {
    id: 93,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Awards, Sports & Indices',
    microtheme: 'Nobel, Padma & National Awards',
    question: "During which tenure did Shri. Suresh Kalmadi hold the presidency of the 'Asian Athletics Association'?",
    options: [
      '1990 to 2000',
      '1992 to 2008',
      '1996 to 2012',
      '2000 to 2013'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Suresh Kalmadi served as President of the Asian Athletics Association (AAA) from 2000 to 2013.'
  },
  {
    id: 94,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Science, Space & Defence',
    microtheme: 'Space, Defence & Tech Events',
    question: 'Women Technology Parks (WTPs) have been set up in which of the following states to promote gender equality and empower women through science and technology based solutions?',
    statements: [
      '(a) Gujarat',
      '(b) Tamil Nadu',
      '(c) Sikkim',
      '(d) Maharashtra',
      '(e) Uttar Pradesh'
    ],
    options: [
      'Only (b), (c), (e)',
      'Only (a), (d), (e)',
      'Only (a), (c), (d)',
      'All of the above'
    ],
    answerStatus: 'unverified'
  },
  {
    id: 95,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'National & Governance',
    microtheme: 'Infrastructure, Education & Events',
    question: "The flagship priorities of Brazil's BRICS Chairship, 2025 include the following:",
    statements: [
      '(a) Global Health Cooperation',
      '(b) Climate change',
      "(c) Promotion of women's emancipation",
      '(d) Reform of the Multilateral System',
      '(e) Trade, Investment and Finance'
    ],
    options: [
      'Only (a), (c), (d)',
      'Only (b), (d), (e)',
      'Only (a), (b), (e)',
      'All of the above.'
    ],
    correctOption: 2,
    answerStatus: 'reference',
    explanation: "Brazil's 2025 BRICS Chairship flagship priorities include Global Health Cooperation, Trade/Investment/Finance, Climate Change, AI Governance, Peace & Security Architecture Reform, and Institutional Development."
  },
  {
    id: 96,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'National & Governance',
    microtheme: 'Infrastructure, Education & Events',
    question: 'Which of the following statement/s given is/are correct?',
    statements: [
      '(a) The National Institutional Ranking Framework provides a methodology to rank educational institutions across the country.',
      '(b) The National Institutional Ranking Framework (NIRF) was launched in 2020.',
      '(c) The ranking is based on five parameters.',
      '(d) Indian Institute of Technology Madras tops in the Sustainable Development Goals (SDGs) category.'
    ],
    options: [
      '(a), (b) & (c)',
      '(a), (b) & (d)',
      '(b), (c) & (d)',
      '(a), (c) & (d)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'NIRF was launched in 2015 (not 2020), so (b) is incorrect. (a), (c), and (d) are correct.'
  },
  {
    id: 97,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Awards, Sports & Indices',
    microtheme: 'Sports & Tournaments',
    question: "How many gold, silver and bronze medals did India secure at the 'World Para Athletics Grand Prix 2026' New Delhi?",
    options: [
      'Gold - 64, Silver - 69, Bronze - 75',
      'Gold - 75, Silver - 69, Bronze - 64',
      'Gold - 75, Silver - 64, Bronze - 69',
      'Gold - 69, Silver - 75, Bronze - 64'
    ],
    answerStatus: 'unverified'
  },
  {
    id: 98,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Awards, Sports & Indices',
    microtheme: 'Nobel, Padma & National Awards',
    question: 'Arrange the classical languages of India in an appropriate order as per their recognition.',
    statements: [
      '(a) Telugu',
      '(b) Sanskrit',
      '(c) Pali',
      '(d) Odia',
      '(e) Tamil'
    ],
    options: [
      '(d), (e), (a), (b), (c)',
      '(a), (e), (b), (c), (d)',
      '(b), (a), (e), (d), (c)',
      '(e), (b), (a), (d), (c)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Chronological order of Classical Language recognition: Tamil (2004) → Sanskrit (2005) → Telugu (2008) → Odia (2014) → Pali (2024).'
  },
  {
    id: 99,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'National & Governance',
    microtheme: 'Infrastructure, Education & Events',
    question: 'Which state became the First Indian State to Constitute its 8th State Pay Commission, ahead of the January 1, 2026 expiry of the 7th Pay Commission?',
    options: ['Nagaland', 'Meghalaya', 'Manipur', 'Assam'],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Assam became the first Indian state to constitute its 8th State Pay Commission.'
  },
  {
    id: 100,
    exam: 'MPSC Rajyaseva Pre',
    year: 2026,
    paper: 'GS Paper I',
    subject: 'Current Affairs',
    theme: 'Awards, Sports & Indices',
    microtheme: 'Global Indices & Reports',
    question: 'Which of the following statement/s are correct?',
    statements: [
      '(a) The Global Multidimensional Poverty Index report is released by World Bank.',
      '(b) The 2025 report is focused on the relationship between poverty & climate change.',
      '(c) The 2025 report examines four key climate hazards: high heat, drought, flood & air pollution.',
      '(d) The report states that poverty in South Asia has greatly increased.'
    ],
    options: [
      '(a), (b), (c) and (d)',
      '(a), (b) and (c)',
      '(b), (c) and (d)',
      '(b) and (c)'
    ],
    correctOption: 3,
    answerStatus: 'reference',
    explanation: 'Global MPI is released by UNDP & OPHI (not World Bank), and poverty in South Asia has decreased significantly over time. Statements (b) and (c) are correct.'
  }
];
