export interface AmendmentDetail {
  id: string;
  amendmentNumber: number;
  year: number;
  title: string;
  summary: string;
  reason: string;
  impactTags: string[];
  articlesAffected: number[];
  fullText: string;
  keyChanges: string[];
  politicalContext: string;
  legalImpact: string;
}

export const amendmentsTimeline: AmendmentDetail[] = [
  {
    id: "amend-1",
    amendmentNumber: 1,
    year: 1951,
    title: "First Amendment Act, 1951",
    summary: "Added reasonable restrictions on freedom of speech and expression, and empowered the state to make special provisions for socially and educationally backward classes.",
    reason: "To address judicial interpretations that were limiting the government's ability to implement social reforms and land redistribution.",
    impactTags: ["Fundamental Rights", "Social Justice", "Land Reforms"],
    articlesAffected: [15, 19, 85, 87, 174, 176, 341, 342, 372, 376],
    fullText: "The Constitution (First Amendment) Act, 1951, was enacted to address several issues that had arisen in the early years of the Constitution's implementation...",
    keyChanges: [
      "Added Article 15(4) allowing special provisions for backward classes",
      "Modified Article 19 to include 'reasonable restrictions' on freedom of speech",
      "Added Ninth Schedule to protect certain laws from judicial review",
      "Inserted provisions for reservation in educational institutions"
    ],
    politicalContext: "The amendment was necessitated by several Supreme Court judgments that struck down progressive legislation, particularly related to land reforms and reservations.",
    legalImpact: "Established the principle of reasonable restrictions and created the Ninth Schedule, fundamentally changing the balance between fundamental rights and state power."
  },
  {
    id: "amend-42",
    amendmentNumber: 42,
    year: 1976,
    title: "Forty-Second Amendment Act, 1976",
    summary: "Known as the 'Mini Constitution', it made extensive changes including adding 'Socialist' and 'Secular' to the Preamble and strengthening the Directive Principles.",
    reason: "To strengthen the Directive Principles of State Policy and reduce the power of judiciary during the Emergency period.",
    impactTags: ["Preamble", "Directive Principles", "Fundamental Duties", "Emergency"],
    articlesAffected: [31, 39, 43, 48, 131, 134, 136, 145, 226, 227, 323],
    fullText: "The Constitution (Forty-Second Amendment) Act, 1976, was one of the most controversial amendments, enacted during the Emergency...",
    keyChanges: [
      "Added 'Socialist', 'Secular', and 'Integrity' to the Preamble",
      "Inserted Part IVA containing Fundamental Duties (Article 51A)",
      "Curtailed the power of judicial review",
      "Extended the term of Lok Sabha and State Assemblies from 5 to 6 years",
      "Made Directive Principles supreme over Fundamental Rights"
    ],
    politicalContext: "Enacted during the Emergency (1975-77) under Indira Gandhi's government to consolidate power and limit judicial interference.",
    legalImpact: "Significantly altered the constitutional balance, though many provisions were later struck down or modified by subsequent amendments and judicial decisions."
  },
  {
    id: "amend-44",
    amendmentNumber: 44,
    year: 1978,
    title: "Forty-Fourth Amendment Act, 1978",
    summary: "Reversed many changes made by the 42nd Amendment, restored the balance between Fundamental Rights and Directive Principles.",
    reason: "To undo the damage caused by the 42nd Amendment and restore democratic values after the Emergency.",
    impactTags: ["Fundamental Rights", "Emergency", "Democratic Restoration"],
    articlesAffected: [19, 22, 30, 31, 38, 83, 172, 352, 356, 359],
    fullText: "The Constitution (Forty-Fourth Amendment) Act, 1978, was enacted by the Janata government to restore the constitutional balance...",
    keyChanges: [
      "Restored the primacy of Fundamental Rights over Directive Principles",
      "Made the right to property a legal right instead of fundamental right",
      "Restored the original term of Lok Sabha and State Assemblies to 5 years",
      "Strengthened safeguards against misuse of Emergency provisions",
      "Restored the power of judicial review"
    ],
    politicalContext: "Enacted by the Janata Party government after the Emergency ended, as part of democratic restoration efforts.",
    legalImpact: "Restored constitutional democracy and judicial review, establishing important precedents for limiting emergency powers."
  },
  {
    id: "amend-73",
    amendmentNumber: 73,
    year: 1992,
    title: "Seventy-Third Amendment Act, 1992",
    summary: "Provided constitutional status to Panchayati Raj institutions, establishing a three-tier system of local self-government in rural areas.",
    reason: "To strengthen grassroots democracy and ensure effective participation of people in local governance.",
    impactTags: ["Panchayati Raj", "Local Government", "Rural Development", "Democracy"],
    articlesAffected: [40, 243, 244],
    fullText: "The Constitution (Seventy-Third Amendment) Act, 1992, added Part IX to the Constitution dealing with Panchayats...",
    keyChanges: [
      "Added Part IX (Articles 243 to 243O) dealing with Panchayats",
      "Established three-tier Panchayati Raj system",
      "Provided for reservation of seats for SCs, STs, and women",
      "Made provisions for State Election Commissions",
      "Added Eleventh Schedule listing 29 subjects for Panchayats"
    ],
    politicalContext: "Part of economic liberalization and democratic decentralization efforts in the 1990s.",
    legalImpact: "Constitutionalized local self-government and created a new tier of governance, empowering rural communities."
  },
  {
    id: "amend-74",
    amendmentNumber: 74,
    year: 1992,
    title: "Seventy-Fourth Amendment Act, 1992",
    summary: "Provided constitutional status to urban local bodies (municipalities), establishing democratic institutions in urban areas.",
    reason: "To strengthen urban governance and ensure democratic participation in city administration.",
    impactTags: ["Municipalities", "Urban Government", "Local Democracy"],
    articlesAffected: [243, 244],
    fullText: "The Constitution (Seventy-Fourth Amendment) Act, 1992, added Part IXA to the Constitution dealing with Municipalities...",
    keyChanges: [
      "Added Part IXA (Articles 243P to 243ZG) dealing with Municipalities",
      "Established different types of municipalities based on population",
      "Provided for reservation in urban local bodies",
      "Created State Election Commissions for municipal elections",
      "Added Twelfth Schedule listing 18 subjects for municipalities"
    ],
    politicalContext: "Companion to the 73rd Amendment, part of comprehensive local governance reforms.",
    legalImpact: "Democratized urban governance and created constitutional framework for city administration."
  },
  {
    id: "amend-86",
    amendmentNumber: 86,
    year: 2002,
    title: "Eighty-Sixth Amendment Act, 2002",
    summary: "Made education a fundamental right for children aged 6-14 years and added it as a fundamental duty for parents.",
    reason: "To ensure universal elementary education and fulfill India's commitment to education for all.",
    impactTags: ["Education", "Fundamental Rights", "Child Rights"],
    articlesAffected: [21, 45, 51],
    fullText: "The Constitution (Eighty-Sixth Amendment) Act, 2002, inserted Article 21A making education a fundamental right...",
    keyChanges: [
      "Inserted Article 21A making free and compulsory education a fundamental right",
      "Modified Article 45 to focus on early childhood care for children below 6 years",
      "Added clause (k) to Article 51A making education of children a fundamental duty",
      "Enabled the Right to Education Act, 2009"
    ],
    politicalContext: "Part of India's commitment to achieving Education for All goals and Millennium Development Goals.",
    legalImpact: "Created justiciable right to education and led to comprehensive education legislation."
  },
  {
    id: "amend-101",
    amendmentNumber: 101,
    year: 2016,
    title: "One Hundred and First Amendment Act, 2016",
    summary: "Introduced Goods and Services Tax (GST), creating a unified indirect tax system across India.",
    reason: "To create a unified national market and simplify the complex indirect tax structure.",
    impactTags: ["Taxation", "Economic Reform", "Federalism"],
    articlesAffected: [246, 248, 249, 250, 268, 269, 270, 271, 286, 366, 368],
    fullText: "The Constitution (One Hundred and First Amendment) Act, 2016, was a landmark amendment that restructured India's indirect tax system...",
    keyChanges: [
      "Inserted Article 246A giving concurrent power to tax goods and services",
      "Added Article 269A for levy and collection of GST",
      "Created GST Council as a constitutional body",
      "Abolished multiple indirect taxes and created unified GST",
      "Provided for compensation to states for revenue loss"
    ],
    politicalContext: "Result of extensive consultation between Centre and states, representing cooperative federalism.",
    legalImpact: "Fundamentally restructured India's federal tax system and created new institutions for tax governance."
  },
  {
    id: "amend-103",
    amendmentNumber: 103,
    year: 2019,
    title: "One Hundred and Third Amendment Act, 2019",
    summary: "Provided 10% reservation for economically weaker sections (EWS) in higher education and public employment.",
    reason: "To provide affirmative action for economically disadvantaged sections of society not covered by existing reservations.",
    impactTags: ["Reservation", "Economic Justice", "Social Welfare"],
    articlesAffected: [15, 16],
    fullText: "The Constitution (One Hundred and Third Amendment) Act, 2019, inserted clauses in Articles 15 and 16 to provide reservation for EWS...",
    keyChanges: [
      "Inserted clause (6) in Article 15 for reservation in educational institutions",
      "Inserted clause (6) in Article 16 for reservation in public employment",
      "Created income-based reservation for the first time",
      "Set income limit for EWS eligibility",
      "Extended reservation beyond traditional caste-based categories"
    ],
    politicalContext: "Implemented before 2019 general elections as part of social welfare expansion.",
    legalImpact: "Introduced economic criteria for reservation, expanding the scope of affirmative action in India."
  }
];

// Impact tags for filtering
export const impactTags = [
  "All",
  "Fundamental Rights",
  "Directive Principles", 
  "Social Justice",
  "Economic Reform",
  "Federalism",
  "Democracy",
  "Emergency",
  "Education",
  "Reservation",
  "Local Government",
  "Taxation",
  "Land Reforms",
  "Child Rights",
  "Women's Rights"
];