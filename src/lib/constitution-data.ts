export interface ConstitutionArticle {
  id: string;
  number: number;
  title: string;
  part: string;
  schedule?: string;
  category: string;
  fullText: string;
  simpleExplanation: string;
  amendments: Amendment[];
  caseReferences: CaseReference[];
  keywords: string[];
  isBookmarked?: boolean;
}

export interface Amendment {
  id: string;
  amendmentNumber: number;
  year: number;
  title: string;
  summary: string;
  reason: string;
  impactTags: string[];
  articlesAffected: number[];
}

export interface CaseReference {
  id: string;
  caseName: string;
  year: number;
  court: string;
  citation: string;
  relevance: string;
}

// Sample constitution articles data
export const constitutionArticles: ConstitutionArticle[] = [
  {
    id: "art-1",
    number: 1,
    title: "Name and territory of the Union",
    part: "Part I - The Union and its Territory",
    category: "Union and Territory",
    fullText: "India, that is Bharat, shall be a Union of States.",
    simpleExplanation: "This article establishes that India (also called Bharat) is a union of states, not a federation. It defines the basic structure of the country.",
    amendments: [],
    caseReferences: [
      {
        id: "case-1",
        caseName: "State of West Bengal v. Union of India",
        year: 1963,
        court: "Supreme Court",
        citation: "AIR 1963 SC 1241",
        relevance: "Interpretation of Union of States"
      }
    ],
    keywords: ["union", "states", "bharat", "india", "territory"]
  },
  {
    id: "art-14",
    number: 14,
    title: "Equality before law",
    part: "Part III - Fundamental Rights",
    category: "Fundamental Rights",
    fullText: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
    simpleExplanation: "Everyone is equal before the law. The government cannot discriminate against anyone and must treat all people fairly under the law.",
    amendments: [],
    caseReferences: [
      {
        id: "case-2",
        caseName: "Maneka Gandhi v. Union of India",
        year: 1978,
        court: "Supreme Court",
        citation: "AIR 1978 SC 597",
        relevance: "Expanded interpretation of Article 14"
      }
    ],
    keywords: ["equality", "law", "discrimination", "protection", "fundamental rights"]
  },
  {
    id: "art-19",
    number: 19,
    title: "Protection of certain rights regarding freedom of speech etc.",
    part: "Part III - Fundamental Rights",
    category: "Fundamental Rights",
    fullText: "All citizens shall have the right to freedom of speech and expression, to assemble peaceably and without arms, to form associations or unions, to move freely throughout the territory of India, to reside and settle in any part of the territory of India, and to practise any profession, or to carry on any occupation, trade or business.",
    simpleExplanation: "Citizens have six fundamental freedoms: speech, assembly, association, movement, residence, and profession. These can be restricted only for specific reasons mentioned in the Constitution.",
    amendments: [
      {
        id: "amend-1",
        amendmentNumber: 1,
        year: 1951,
        title: "First Amendment",
        summary: "Added reasonable restrictions on freedom of speech",
        reason: "To address judicial interpretations that were too broad",
        impactTags: ["Fundamental Rights", "Speech"],
        articlesAffected: [19]
      }
    ],
    caseReferences: [
      {
        id: "case-3",
        caseName: "Shreya Singhal v. Union of India",
        year: 2015,
        court: "Supreme Court",
        citation: "(2015) 5 SCC 1",
        relevance: "Section 66A of IT Act struck down for violating Article 19"
      }
    ],
    keywords: ["freedom", "speech", "expression", "assembly", "association", "movement", "profession"]
  },
  {
    id: "art-21",
    number: 21,
    title: "Protection of life and personal liberty",
    part: "Part III - Fundamental Rights",
    category: "Fundamental Rights",
    fullText: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
    simpleExplanation: "Everyone has the right to life and personal liberty. The government can only take these away following proper legal procedures, not arbitrarily.",
    amendments: [],
    caseReferences: [
      {
        id: "case-4",
        caseName: "Maneka Gandhi v. Union of India",
        year: 1978,
        court: "Supreme Court",
        citation: "AIR 1978 SC 597",
        relevance: "Established 'procedure established by law' must be fair, just and reasonable"
      },
      {
        id: "case-5",
        caseName: "Francis Coralie Mullin v. Administrator, Union Territory of Delhi",
        year: 1981,
        court: "Supreme Court",
        citation: "AIR 1981 SC 746",
        relevance: "Right to life includes right to live with human dignity"
      }
    ],
    keywords: ["life", "liberty", "procedure", "law", "dignity", "fundamental rights"]
  },
  {
    id: "art-32",
    number: 32,
    title: "Right to Constitutional Remedies",
    part: "Part III - Fundamental Rights",
    category: "Fundamental Rights",
    fullText: "The right to move the Supreme Court by appropriate proceedings for the enforcement of the fundamental rights is guaranteed.",
    simpleExplanation: "This is called the 'heart and soul' of the Constitution. It gives you the right to directly approach the Supreme Court when your fundamental rights are violated.",
    amendments: [],
    caseReferences: [
      {
        id: "case-6",
        caseName: "Minerva Mills v. Union of India",
        year: 1980,
        court: "Supreme Court",
        citation: "AIR 1980 SC 1789",
        relevance: "Article 32 is part of basic structure and cannot be amended"
      }
    ],
    keywords: ["constitutional remedies", "supreme court", "fundamental rights", "enforcement", "writ"]
  }
];

// Categories for filtering
export const constitutionCategories = [
  "All",
  "Union and Territory",
  "Fundamental Rights",
  "Directive Principles",
  "Union Government",
  "State Government",
  "Relations between Union and States",
  "Finance, Property, Contracts and Suits",
  "Trade and Commerce",
  "Services",
  "Elections",
  "Special Provisions",
  "Amendment Procedure",
  "Miscellaneous"
];

// Parts for filtering
export const constitutionParts = [
  "All",
  "Part I - The Union and its Territory",
  "Part II - Citizenship",
  "Part III - Fundamental Rights",
  "Part IV - Directive Principles of State Policy",
  "Part V - The Union",
  "Part VI - The States",
  "Part VII - States in the B part of the First Schedule",
  "Part VIII - The Union Territories",
  "Part IX - The Panchayats",
  "Part IXA - The Municipalities",
  "Part X - The Scheduled and Tribal Areas",
  "Part XI - Relations between the Union and the States",
  "Part XII - Finance, Property, Contracts and Suits",
  "Part XIII - Trade, Commerce and Intercourse within the territory of India",
  "Part XIV - Services Under the Union and the States",
  "Part XIVA - Tribunals",
  "Part XV - Elections",
  "Part XVI - Special Provisions Relating to Certain Classes",
  "Part XVII - Official Language",
  "Part XVIII - Emergency Provisions",
  "Part XIX - Miscellaneous",
  "Part XX - Amendment of the Constitution",
  "Part XXI - Temporary, Transitional and Special Provisions"
];