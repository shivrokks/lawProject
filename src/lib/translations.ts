

type DetailedArticle = {
    article: string;
    description: string;
};

type ConstitutionPart = {
    id: string;
    title: string;
    articles: string;
    description: string;
    detailedArticles: DetailedArticle[];
};

type TimelineEvent = {
    year: number;
    title: string;
    description: string;
};

type LegendTranslation = {
    description: string;
    notableCases: string;
    impact: string;
};

type TranslationSet = {
    authPage: {
        title: string;
    },
    authForm: {
        welcomeBack: string;
        signInToContinue: string;
        usernameLabel: string;
        usernamePlaceholder: string;
        passwordLabel: string;
        passwordPlaceholder: string;
        signInButton: string;
        orContinueWith: string;
        googleButton: string;
        createAccount: string;
        usePhoneOrGoogle: string;
        phoneLabel: string;
        phonePlaceholder: string;
        otpLabel: string;
        otpPlaceholder: string;
        sendOtpButton: string;
        verifyOtpButton: string;
        signInTab: string;
        signUpTab: string;
        signInFailed: string;
        invalidCredentials: string;
        noAccount: string;
        otpSent: string;
        otpSentTo: string;
    },
    setupProfilePage: {
        title: string;
    },
    setupProfileForm: {
        oneLastStep: string;
        createUsernamePassword: string;
        usernameLabel: string;
        usernamePlaceholder: string;
        passwordLabel: string;
        passwordPlaceholder: string;
        completeProfileButton: string;
        genderLabel: string;
        genderPlaceholder: string;
    },
    selectLanguagePage: {
        title: string;
    },
    languageSelectorForm: {
        selectYourLanguage: string;
        choosePreferredLanguage: string;
        languageLabel: string;
        selectLanguagePlaceholder: string;
        goToDashboardButton: string;
    },
    dashboard: {
        nav: {
            courtroom: string;
            constitutionGuide: string;
            constitutionExplorer: string;
            aiPerformanceAnalytics: string;
            nearbyCourts: string;
            courtGuide: string;
            legalLegends: string;
            settings: string;
        },
        toggleMenu: string;
        nyayaSahayak: string;
    },
    myAccountDialog: {
        myAccount: string;
        manageDetails: string;
        profileTab: string;
        changePasswordTab: string;
        resetPasswordTab: string;
        uploadAvatarHint: string;
        avatarUpdated: string;
        newAvatarSaved: string;
        invalidFile: string;
        selectValidImage: string;
        usernameLabel: string;
        phoneLabel: string;
        emailLabel: string;
        genderLabel: string;
        selectGenderPlaceholder: string;
        male: string;
        female: string;
        languageLabel: string;
        languageUpdated: string;
        languageChanged: string;
        genderUpdated: string;
        genderSaved: string;
        profileUpdated: string;
        detailsSaved: string;
        editProfileButton: string;
        cancelButton: string;
        saveButton: string;
        oldPasswordLabel: string;
        newPasswordLabel: string;
        confirmPasswordLabel: string;
        changePasswordButton: string;
        passwordChangedSuccess: string;
        incorrectOldPassword: string;
        error: string;
        couldNotFindUserData: string;
        phoneNumberLabel: string;
        otpLabel: string;
        otpPlaceholder: string;
        newPasswordPlaceholder: string;
        otpSent: string;
        otpSentToPhone: string;
        passwordResetSuccess: string;
        phoneMismatch: string;
        couldNotReset: string;
        sendOtpButton: string;
        resetAndVerifyButton: string;
        signOutButton: string;
    },
    courtroomSim: {
        title: string;
        description: string;
        trialPaused: string;
        cameraAccessDenied: string;
        enableCamera: string;
        evidenceScreenTitle: string;
        evidenceScreenDescription: string;
        firTab: string;
        chargeSheetTab: string;
        forensicReportTab: string;
        firTitle: string;
        firDescription: string;
        imageEvidenceTitle: string;
        imageEvidenceDescription: string;
        videoForensicsTitle: string;
        videoForensicsDescription: string;
        videoPlaceholder: string;
        livePerformanceTitle: string;
        livePerformanceDescriptionRunning: string;
        livePerformanceDescriptionPaused: string;
        voiceMetrics: string;
        bodyLanguage: string;
        goodPosture: string;
        slouching: string;
        calmGestures: string;
        fidgeting: string;
        objectionAccuracy: string;
        success: string;
        lastFailed: string;
        raiseObjection: string;
        trialNotActive: string;
        pleaseStartTrial: string;
        cameraAccessRequired: string;
        grantCameraAccess: string;
        simulationPaused: string;
        endTrialButton: string;
        startTrialButton: string;
    },
    constitutionExplorer: {
        timelineTitle: string;
        timelineDescription: string;
        viewEventForYear: string;
        diffToolTitle: string;
        diffToolDescription: string;
        selectArticlePlaceholder: string;
        amendedArticlesLabel: string;
        inlineViewLabel: string;
        inlineComparisonTitle: string;
        originalTextTitle: string;
        modifiedTextTitle: string;
        pleaseSelectArticle: string;
        summarizerTitle: string;
        summarizerDescription: string;
        articleNumberLabel: string;
        articleNumberPlaceholder: string;
        generateSummaryButton: string;
        anErrorOccurred: string;
        failedToGenerateSummary: string;
        summaryAccordionTitle: string;
        rightsInvolved: string;
        keyJudgments: string;
        amendments: string;
        limitationsAndExceptions: string;
        downloadSummaryButton: string;
        downloadInitiated: string;
        downloadInfo: string;
        timelineEvents: TimelineEvent[];
    },
    constitutionGuide: {
        title: string;
        description: string;
        searchPlaceholder: string;
        viewMore: string;
        noPartsFound: string;
        parts: ConstitutionPart[];
    },
    courtGuide: {
        rulesTitle: string;
        rulesDescription: string;
        districtCourtTab: string;
        highCourtTab: string;
        supremeCourtTab: string;
        filingTitle: string;
        filingContent: string;
        proceedingsTitle: string;
        proceedingsContent: string;
        jurisdictionTitle: string;
        jurisdictionContent: string;
        appellateJurisdictionTitle: string;
        appellateJurisdictionContent: string;
        lawyersConductTitle: string;
        lawyersConductContent: string;
        slpTitle: string;
        slpContent: string;
        courtLanguageTitle: string;
        courtLanguageContent: string;
        dressCodeTitle: string;
        dressCodeDescription: string;
        advocatesMen: string;
        advocatesMenDesc: string;
        advocatesWomen: string;
        advocatesWomenDesc: string;
        judges: string;
        judgesDesc: string;
        lawStudents: string;
        lawStudentsDesc: string;
        etiquetteTitle: string;
        etiquetteDescription: string;
        do: string;
        dont: string;
        respectTitle: string;
        respectDesc: string;
        speakClearlyTitle: string;
        speakClearlyDesc: string;
        composureTitle: string;
        composureDesc: string;
        distractionsTitle: string;
        distractionsDesc: string;
        addressCounselTitle: string;
        addressCounselDesc: string;
        misleadCourtTitle: string;
        misleadCourtDesc: string;
    },
    legalLegends: {
        title: string;
        description: string;
        notableCasesLabel: string;
        impactLabel: string;
        legends: {
            ambedkar: LegendTranslation;
            khanna: LegendTranslation;
            faliNariman: LegendTranslation;
            palkhivala: LegendTranslation;
            jaising: LegendTranslation;
            sorabjee: LegendTranslation;
            jethmalani: LegendTranslation;
            iyer: LegendTranslation;
            bhagwati: LegendTranslation;
            rfNariman: LegendTranslation;
            venugopal: LegendTranslation;
            seth: LegendTranslation;
            baxi: LegendTranslation;
            misra: LegendTranslation;
            malhotra: LegendTranslation;
        }
    },
    nearbyCourts: {
        title: string;
        descriptionLoading: string;
        descriptionLocated: string;
        descriptionDefault: string;
        loadingText: string;
        errorTitle: string;
        errorPermission: string;
        errorTimeout: string;
        errorUnsupported: string;
        tryAgain: string;
        demoTitle: string;
        demoDescription: string;
        noCourtsTitle: string;
        noCourtsDescription: string;
        distanceAway: string;
    },
    nyayaBot: {
        popoverTitle: string;
        popoverDescription: string;
        welcomeMessage: string;
        inputPlaceholder: string;
        errorTitle: string;
        errorDescription: string;
    },
    performanceAnalytics: {
        loading: {
            overallTitle: string;
            overallDescription: string;
            metricsTitle: string;
            feedbackTitle: string;
            progressTitle: string;
        },
        noAnalysis: string;
        couldNotLoad: string;
        overallScore: string;
        objectionAccuracy: string;
        proceduralAdherence: string;
        confidenceClarity: string;
        strengths: string;
        areasForImprovement: string;
        suggestedFocus: string;
        performanceOverTimeDescription: string;
        analysisFailed: string;
        couldNotGenerate: string;
    },
    settings: {
        title: string;
        description: string;
        retentionPolicy: string;
        retentionPolicyDesc: string;
        bciCompliance: string;
        bciComplianceDesc: string;
        biasMitigation: string;
        biasMitigationDesc: string;
        disclaimer: string;
        disclaimerDesc: string;
    },
    ladyJustice: {
        title: string;
        description: string;
    }
};

// ================================= ENGLISH =================================
const enTimelineEvents: TimelineEvent[] = [
  { year: 1951, title: 'First Amendment', description: 'This amendment significantly altered Article 19(2) by introducing "public order," "friendly relations with foreign states," and "incitement to an offence" as new grounds for imposing reasonable restrictions on freedom of speech and expression. It also validated land reform laws (Zamindari abolition) by adding Articles 31A and 31B and the Ninth Schedule, insulating them from judicial review.' },
  { year: 1967, title: 'Golaknath v. State of Punjab', description: 'In a landmark 6-5 majority decision, the Supreme Court held that Parliament has no power to amend Fundamental Rights under Part III of the Constitution. The Court declared that a constitutional amendment under Article 368 was an ordinary "law" under Article 13(2), and therefore could not take away or abridge Fundamental Rights. This ruling asserted the supremacy of these rights over parliamentary power.' },
  { year: 1973, title: 'Kesavananda Bharati v. State of Kerala', description: 'Overruling its decision in Golaknath, a 13-judge bench established the "Basic Structure Doctrine." While upholding Parliament\'s power to amend any part of the Constitution, the Court held that this power was not absolute and could not be used to alter its "basic structure" or framework. This historic judgment created a crucial check on Parliament\'s amending power, safeguarding democracy, federalism, and judicial review.' },
  { year: 1976, title: '42nd Amendment (The "Mini-Constitution")', description: 'Enacted during the Emergency, this amendment made sweeping changes to the Constitution, earning it the nickname "Mini-Constitution." It added "Socialist," "Secular," and "Integrity" to the Preamble, introduced Fundamental Duties for citizens, and curtailed the power of judicial review by High Courts and the Supreme Court. The amendment aimed to establish parliamentary supremacy.' },
  { year: 1978, title: '44th Amendment', description: 'This amendment was enacted to reverse many of the controversial provisions of the 42nd Amendment. It restored the jurisdiction of the Supreme Court and High Courts and replaced the term "internal disturbance" with "armed rebellion" for proclaiming a National Emergency. Crucially, it removed the Right to Property from the list of Fundamental Rights, making it a legal right under Article 300-A.' },
  { year: 1985, title: '52nd Amendment (Anti-Defection Law)', description: 'To combat political defections, this amendment added the Tenth Schedule to the Constitution. It lays down the process by which legislators may be disqualified on grounds of defection by the presiding officer of a legislature based on a petition by any other member of the house. The decision of the presiding officer was initially made immune from judicial review, though this was later struck down.' },
  { year: 2002, title: '86th Amendment', description: 'This amendment introduced Article 21-A into the Constitution, making free and compulsory education a Fundamental Right for all children between the ages of six and fourteen. It also modified Article 45 (DPSP) to direct the state to provide early childhood care and education for all children until they complete the age of six years, and added a new Fundamental Duty under Article 51-A to provide educational opportunities.' },
  { year: 2019, title: 'Article 370 Abrogation', description: 'Through a Presidential Order, the special status granted to Jammu and Kashmir under Article 370 of the Constitution was rendered inoperative. This move fully integrated the state with the Union of India, making the entire Constitution of India applicable. Simultaneously, the state of Jammu and Kashmir was bifurcated into two Union Territories: Jammu & Kashmir and Ladakh.' },
];

const enConstitutionParts: ConstitutionPart[] = [
    {
        id: 'Part I',
        title: 'The Union and its Territory',
        articles: 'Articles 1–4',
        description: 'Covers the name and territory of the Union, admission of new States, and formation or alteration of existing States.',
        detailedArticles: [
            { article: 'Article 1', description: 'Defines India, that is, Bharat, as a Union of States. Specifies the territory of India, comprising the territories of the States and the Union territories.' },
            { article: 'Article 2', description: 'Empowers Parliament to admit into the Union, or establish, new States on such terms and conditions as it thinks fit.' },
            { article: 'Article 3', description: 'Authorizes Parliament to form a new State, increase or diminish the area of any State, alter its boundaries, or change its name.' },
            { article: 'Article 4', description: 'Clarifies that laws made under Articles 2 and 3 are not to be considered as amendments of the Constitution under Article 368.' }
        ]
    },
    {
        id: 'Part II',
        title: 'Citizenship',
        articles: 'Articles 5–11',
        description: 'Details citizenship at the commencement of the Constitution and grants Parliament the power to regulate it.',
        detailedArticles: [
            { article: 'Article 5', description: 'Determines citizenship for people at the commencement of the Constitution based on domicile in India.' },
            { article: 'Article 6', description: 'Grants citizenship rights to persons who have migrated to India from Pakistan.' },
            { article: 'Article 7', description: 'Specifies citizenship rights for certain migrants who moved to Pakistan but later returned to India.' },
            { article: 'Article 8', description: 'Provides citizenship rights for persons of Indian origin residing outside India.' },
            { article: 'Article 9', description: 'States that a person who voluntarily acquires citizenship of a foreign country shall not be a citizen of India.' },
            { article: 'Article 10', description: 'Ensures the continuance of citizenship rights, subject to laws made by Parliament.' },
            { article: 'Article 11', description: 'Empowers Parliament to make any provision with respect to the acquisition and termination of citizenship.' }
        ]
    },
    {
        id: 'Part III',
        title: 'Fundamental Rights',
        articles: 'Articles 12–35',
        description: 'Guarantees fundamental rights, including equality, freedom, and protection against exploitation.',
        detailedArticles: [
            { article: 'Article 12', description: 'Defines the term "State" to include the Government and Parliament of India, state governments, and all local or other authorities.' },
            { article: 'Article 13', description: 'Declares that laws inconsistent with or in derogation of Fundamental Rights shall be void.' },
            { article: 'Article 14', description: 'Guarantees to every person equality before the law and the equal protection of the laws within the territory of India.' },
            { article: 'Article 15', description: 'Prohibits the state from discriminating against any citizen on grounds only of religion, race, caste, sex, or place of birth.' }
        ]
    },
    {
        id: 'Part IV',
        title: 'Directive Principles of State Policy',
        articles: 'Articles 36–51',
        description: 'Contains guidelines for the state to establish a social and economic democracy. These are not enforceable by courts.',
        detailedArticles: [
            { article: 'Article 36', description: 'Defines "State" for the purposes of this Part, similar to Article 12.' },
            { article: 'Article 37', description: 'Declares that the provisions of this Part are not enforceable by any court but are fundamental in the governance of the country.' },
            { article: 'Article 38', description: 'Directs the state to secure a social order for the promotion of the welfare of the people.' },
            { article: 'Article 39', description: 'Outlines certain principles of policy to be followed by the state, such as adequate means of livelihood and equal pay for equal work.' },
        ]
    },
    {
        id: 'Part IVA',
        title: 'Fundamental Duties',
        articles: 'Article 51A',
        description: 'Enumerates the fundamental duties of citizens, like respecting the Constitution and promoting harmony.',
        detailedArticles: [
            { article: 'Article 51A', description: 'Lists the fundamental duties of every citizen, which include abiding by the Constitution, cherishing the ideals of the freedom struggle, and protecting the environment.' }
        ]
    },
    {
        id: 'Part V',
        title: 'The Union',
        articles: 'Articles 52–151',
        description: 'Describes the structure and powers of the Union government, including the President, Parliament, and Supreme Court.',
        detailedArticles: [
            { article: 'Article 52', description: 'Establishes the office of the President of India.' },
            { article: 'Article 72', description: 'Grants the President the power to grant pardons, reprieves, respites or remissions of punishment.' },
            { article: 'Article 79', description: 'Provides for the constitution of Parliament, which consists of the President and the two Houses (Lok Sabha and Rajya Sabha).' },
            { article: 'Article 124', description: 'Deals with the establishment and constitution of the Supreme Court of India.' }
        ]
    },
    {
        id: 'Part VI',
        title: 'The States',
        articles: 'Articles 152–237',
        description: 'Outlines the framework for state governments, including the Governor, state legislature, and High Courts.',
        detailedArticles: [
            { article: 'Article 153', description: 'Establishes the office of the Governor for each state.' },
            { article: 'Article 161', description: 'Grants the Governor the power to grant pardons, reprieves, etc.' },
            { article: 'Article 168', description: 'Provides for the constitution of Legislatures in States.' },
            { article: 'Article 214', description: 'States that there shall be a High Court for each State.' }
        ]
    },
    {
        id: 'Part VII',
        title: 'States in the B Schedule of the First Schedule',
        articles: 'Article 238 (Repealed)',
        description: 'This part was repealed by the 7th Amendment Act in 1956, which reorganized the states.',
        detailedArticles: [
            { article: 'Article 238', description: 'This article, relating to the application of provisions of Part VI to States in Part B of the First Schedule, was repealed by the Constitution (Seventh Amendment) Act, 1956.' }
        ]
    },
    {
        id: 'Part VIII',
        title: 'The Union Territories',
        articles: 'Articles 239–242',
        description: 'Specifies the administration of Union Territories by the President through an administrator.',
        detailedArticles: [
            { article: 'Article 239', description: 'Deals with the administration of Union Territories by the President, acting through an administrator (Lieutenant Governor or Chief Commissioner).' },
            { article: 'Article 239AA', description: 'Contains special provisions with respect to Delhi, establishing it as the National Capital Territory.' }
        ]
    },
    {
        id: 'Part IX',
        title: 'The Panchayats',
        articles: 'Articles 243–243O',
        description: 'Provides a constitutional basis for Panchayati Raj institutions as units of local self-government.',
        detailedArticles: [
            { article: 'Article 243A', description: 'Empowers the Gram Sabha to exercise such powers and perform such functions at the village level as the Legislature of a State may provide.' },
            { article: 'Article 243G', description: 'Vests Panchayats with powers, authority, and responsibilities to enable them to function as institutions of self-government.' }
        ]
    },
    {
        id: 'Part IXA',
        title: 'The Municipalities',
        articles: 'Articles 243P–243ZG',
        description: 'Provides a framework for urban local self-government through Municipalities.',
        detailedArticles: [
            { article: 'Article 243Q', description: 'Provides for the constitution of three types of Municipalities: a Nagar Panchayat for a transitional area, a Municipal Council for a smaller urban area, and a Municipal Corporation for a larger urban area.' },
            { article: 'Article 243W', description: 'Endows Municipalities with powers and responsibilities to prepare plans for economic development and social justice.' }
        ]
    },
    {
        id: 'Part IXB',
        title: 'The Co-operative Societies',
        articles: 'Articles 243ZH–243ZT',
        description: 'Deals with the incorporation, regulation, and winding up of co-operative societies.',
        detailedArticles: [
            { article: 'Article 243ZH', description: 'Defines various terms related to co-operative societies.' },
            { article: 'Article 243ZJ', description: 'Specifies the number and term of members of the board and its office bearers.' }
        ]
    },
    {
        id: 'Part X',
        title: 'The Scheduled and Tribal Areas',
        articles: 'Articles 244–244A',
        description: 'Contains provisions for the administration of Scheduled Areas and Tribal Areas.',
        detailedArticles: [
            { article: 'Article 244', description: 'Provides for the administration of Scheduled Areas and Tribal Areas, with the provisions of the Fifth and Sixth Schedules applying respectively.' },
            { article: 'Article 244A', description: 'Allows for the formation of an autonomous State comprising certain tribal areas in Assam and creation of a local Legislature or Council of Ministers.' }
        ]
    },
    {
        id: 'Part XI',
        title: 'Relations between the Union and the States',
        articles: 'Articles 245–263',
        description: 'Defines the legislative, administrative, and financial relations between the Union and the States.',
        detailedArticles: [
            { article: 'Article 245', description: 'Defines the extent of laws made by Parliament and by the Legislatures of States.' },
            { article: 'Article 254', description: 'Addresses inconsistency between laws made by Parliament and laws made by the Legislatures of States, establishing the supremacy of Union law.' },
            { article: 'Article 262', description: 'Provides for the adjudication of disputes relating to waters of inter-State rivers or river valleys.' }
        ]
    },
    {
        id: 'Part XII',
        title: 'Finance, Property, Contracts and Suits',
        articles: 'Articles 264–300A',
        description: 'Covers matters related to finance, borrowing, property, contracts, rights, and suits involving the government.',
        detailedArticles: [
            { article: 'Article 265', description: 'Mandates that no tax shall be levied or collected except by authority of law.' },
            { article: 'Article 280', description: 'Provides for the establishment of a Finance Commission to recommend the distribution of revenues between the Union and the States.' },
            { article: 'Article 300A', description: 'States that no person shall be deprived of his property save by authority of law. This was moved from Fundamental Rights.' }
        ]
    },
    {
        id: 'Part XIII',
        title: 'Trade, Commerce and Intercourse within the Territory of India',
        articles: 'Articles 301–307',
        description: 'Guarantees the freedom of trade, commerce, and intercourse throughout the territory of India.',
        detailedArticles: [
            { article: 'Article 301', description: 'Guarantees freedom of trade, commerce, and intercourse throughout the territory of India, subject to the other provisions of this Part.' },
            { article: 'Article 302', description: 'Empowers Parliament to impose restrictions on trade, commerce, and intercourse in the public interest.' }
        ]
    },
    {
        id: 'Part XIV',
        title: 'Services under the Union and the States',
        articles: 'Articles 308–323',
        description: 'Deals with public services, including the Public Service Commissions for the Union and for the States.',
        detailedArticles: [
            { article: 'Article 311', description: 'Provides safeguards to civil servants against arbitrary dismissal, removal or reduction in rank.' },
            { article: 'Article 315', description: 'Provides for the establishment of a Public Service Commission for the Union and a Public Service Commission for each State.' }
        ]
    },
    {
        id: 'Part XIVA',
        title: 'Tribunals',
        articles: 'Articles 323A–323B',
        description: 'Empowers Parliament and state legislatures to establish tribunals for specific disputes.',
        detailedArticles: [
            { article: 'Article 323A', description: 'Allows Parliament to provide for the adjudication of disputes relating to recruitment and conditions of service of persons appointed to public services.' },
            { article: 'Article 323B', description: 'Authorizes the appropriate Legislature to provide for the establishment of tribunals for other matters, such as taxation and foreign exchange.' }
        ]
    },
    {
        id: 'Part XV',
        title: 'Elections',
        articles: 'Articles 324–329A',
        description: 'Provides for an independent Election Commission to ensure free and fair elections.',
        detailedArticles: [
            { article: 'Article 324', description: 'Vests the superintendence, direction, and control of elections in an Election Commission.' },
            { article: 'Article 326', description: 'Provides for elections to the House of the People and to the Legislative Assemblies of States to be on the basis of adult suffrage.' }
        ]
    },
    {
        id: 'Part XVI',
        title: 'Special Provisions relating to Certain Classes',
        articles: 'Articles 330–342',
        description: 'Contains special provisions for the reservation of seats for Scheduled Castes, Scheduled Tribes, and Anglo-Indians.',
        detailedArticles: [
            { article: 'Article 330', description: 'Provides for the reservation of seats for Scheduled Castes and Scheduled Tribes in the House of the People (Lok Sabha).' },
            { article: 'Article 338', description: 'Establishes the National Commission for Scheduled Castes to safeguard their interests.' }
        ]
    },
    {
        id: 'Part XVII',
        title: 'Official Language',
        articles: 'Articles 343–351',
        description: 'Specifies the official language of the Union, regional languages, and the language of the judiciary.',
        detailedArticles: [
            { article: 'Article 343', description: 'Declares Hindi in Devanagari script as the official language of the Union and English as the associate official language for a period of 15 years from the commencement of the Constitution.' },
            { article: 'Article 351', description: 'Directs the Union to promote the spread of the Hindi language.' }
        ]
    },
    {
        id: 'Part XVIII',
        title: 'Emergency Provisions',
        articles: 'Articles 352–360',
        description: 'Details provisions for National Emergency, State Emergency (President\'s Rule), and Financial Emergency.',
        detailedArticles: [
            { article: 'Article 352', description: 'Allows the President to declare a National Emergency on the grounds of war, external aggression, or armed rebellion.' },
            { article: 'Article 356', description: 'Empowers the President to impose President\'s Rule in a state if the constitutional machinery fails.' },
            { article: 'Article 360', description: 'Provides for the declaration of a Financial Emergency if the financial stability of India is threatened.' }
        ]
    },
    {
        id: 'Part XIX',
        title: 'Miscellaneous',
        articles: 'Articles 361–367',
        description: 'Includes miscellaneous provisions, such as protection for the President and Governors.',
        detailedArticles: [
            { article: 'Article 361', description: 'Provides legal immunity to the President and Governors from criminal proceedings during their term of office.' }
        ]
    },
    {
        id: 'Part XX',
        title: 'Amendment of the Constitution',
        articles: 'Article 368',
        description: 'Outlines the procedure for amending the Constitution, balancing flexibility with rigidity.',
        detailedArticles: [
            { article: 'Article 368', description: 'Empowers Parliament to amend the Constitution and lays down the procedure for it, which requires a special majority.' }
        ]
    },
    {
        id: 'Part XXI',
        title: 'Temporary, Transitional and Special Provisions',
        articles: 'Articles 369–392',
        description: 'Contains temporary, transitional, and special provisions for certain states.',
        detailedArticles: [
            { article: 'Article 370', description: 'Granted special autonomous status to Jammu and Kashmir. (Its operational effectiveness was altered in 2019).' }
        ]
    },
    {
        id: 'Part XXII',
        title: 'Short Title, Commencement, Authoritative Text in Hindi and Repeals',
        articles: 'Articles 393–395',
        description: 'Includes the short title of the Constitution, its commencement date, and repeals of previous acts.',
        detailedArticles: [
            { article: 'Article 393', description: 'States that the Constitution may be called the "Constitution of India".' },
            { article: 'Article 395', description: 'Repeals the Indian Independence Act, 1947, and the Government of India Act, 1935.' }
        ]
    },
];

const en: TranslationSet = {
    authPage: {
        title: 'NyayaSahayak',
    },
    authForm: {
        welcomeBack: 'Welcome Back',
        signInToContinue: 'Sign in to continue to your virtual courtroom.',
        usernameLabel: 'Username',
        usernamePlaceholder: 'your_username',
        passwordLabel: 'Password',
        passwordPlaceholder: '••••••••',
        signInButton: 'Sign In',
        orContinueWith: 'Or continue with',
        googleButton: 'Google',
        createAccount: 'Create an Account',
        usePhoneOrGoogle: 'Use your phone number or Google to get started.',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'Send OTP',
        verifyOtpButton: 'Verify OTP & Sign Up',
        signInTab: "Sign In",
        signUpTab: "Sign Up",
        signInFailed: "Sign In Failed",
        invalidCredentials: "Invalid username or password.",
        noAccount: "No account found. Please sign up.",
        otpSent: "OTP Sent",
        otpSentTo: "An OTP has been sent to {phone}.",
    },
    setupProfilePage: {
        title: 'NyayaSahayak',
    },
    setupProfileForm: {
        oneLastStep: 'One Last Step',
        createUsernamePassword: 'Create a username and password for your account.',
        usernameLabel: 'Username',
        usernamePlaceholder: 'your_username',
        passwordLabel: 'Password',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'Complete Profile & Continue',
        genderLabel: 'Gender',
        genderPlaceholder: 'Select your gender',
    },
    selectLanguagePage: {
        title: 'NyayaSahayak',
    },
    languageSelectorForm: {
        selectYourLanguage: 'Select Your Language',
        choosePreferredLanguage: 'Choose your preferred language for the application interface.',
        languageLabel: 'Language',
        selectLanguagePlaceholder: 'Select a language',
        goToDashboardButton: 'Go to Dashboard',
    },
    dashboard: {
        nav: {
            courtroom: "Courtroom",
            constitutionGuide: "Constitution Guide",
            constitutionExplorer: "Constitution Explorer",
            aiPerformanceAnalytics: "AI Performance Analytics",
            nearbyCourts: "Nearby Courts",
            courtGuide: "Court Guide",
            legalLegends: "Legal Legends",
            settings: "Settings & Compliance",
        },
        toggleMenu: "Toggle Menu",
        nyayaSahayak: "NyayaSahayak",
    },
    myAccountDialog: {
        myAccount: "My Account",
        manageDetails: "View and manage your account details here.",
        profileTab: "Profile",
        changePasswordTab: "Change Password",
        resetPasswordTab: "Reset Password",
        uploadAvatarHint: "Upload",
        avatarUpdated: "Avatar Updated",
        newAvatarSaved: "Your new avatar has been saved.",
        invalidFile: "Invalid File",
        selectValidImage: "Please select a valid image file (PNG, JPG).",
        usernameLabel: "Username",
        phoneLabel: "Phone",
        emailLabel: "Email",
        genderLabel: "Gender",
        selectGenderPlaceholder: "Select gender",
        male: "Male",
        female: "Female",
        languageLabel: "Language",
        languageUpdated: "Language Updated",
        languageChanged: "Interface language has been changed.",
        genderUpdated: "Gender Updated",
        genderSaved: "Your gender has been saved.",
        profileUpdated: "Profile Updated",
        detailsSaved: "Your details have been saved.",
        editProfileButton: "Edit Profile",
        cancelButton: "Cancel",
        saveButton: "Save",
        oldPasswordLabel: "Old Password",
        newPasswordLabel: "New Password",
        confirmPasswordLabel: "Confirm New Password",
        changePasswordButton: "Change Password",
        passwordChangedSuccess: "Password changed successfully.",
        incorrectOldPassword: "Incorrect old password.",
        error: "Error",
        couldNotFindUserData: "Could not find user data.",
        phoneNumberLabel: "Phone Number",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "New password must be at least 8 characters.",
        otpSent: "OTP Sent",
        otpSentToPhone: "An OTP has been sent to your phone.",
        passwordResetSuccess: "Password has been reset successfully.",
        phoneMismatch: "Phone number does not match the account.",
        couldNotReset: "Could not reset password. Please try again.",
        sendOtpButton: "Send OTP",
        resetAndVerifyButton: "Reset & Verify",
        signOutButton: "Sign Out",
    },
    courtroomSim: {
        title: "Courtroom View",
        description: "Your live webcam feed for body language analysis.",
        trialPaused: "Trial Paused",
        cameraAccessDenied: "Camera Access Denied",
        enableCamera: "Please enable camera permissions in your browser settings to use this feature.",
        evidenceScreenTitle: "Digital Evidence Screen",
        evidenceScreenDescription: "Review and present evidence here. Use the controls to interact.",
        firTab: "FIR",
        chargeSheetTab: "Charge Sheet",
        forensicReportTab: "Forensic Report",
        firTitle: "First Information Report",
        firDescription: "AI has highlighted potentially relevant clauses.",
        imageEvidenceTitle: "Image Evidence: Crime Scene",
        imageEvidenceDescription: "Drag to pan, scroll to zoom.",
        videoForensicsTitle: "Video Forensics: CCTV Footage",
        videoForensicsDescription: "Use the scrubber to navigate the timeline.",
        videoPlaceholder: "Video Player Placeholder",
        livePerformanceTitle: "Live Performance & Controls",
        livePerformanceDescriptionRunning: "The simulation is running.",
        livePerformanceDescriptionPaused: "Start the trial to get live feedback.",
        voiceMetrics: "VOICE METRICS",
        bodyLanguage: "BODY LANGUAGE",
        goodPosture: "Good Posture",
        slouching: "Slouching",
        calmGestures: "Calm Gestures",
        fidgeting: "Fidgeting",
        objectionAccuracy: "OBJECTION ACCURACY",
        success: "Success",
        lastFailed: "Last failed",
        raiseObjection: "RAISE OBJECTION",
        trialNotActive: "Trial Not Active",
        pleaseStartTrial: "Please start the trial to raise an objection.",
        cameraAccessRequired: "Camera Access Required",
        grantCameraAccess: "Please grant camera access to proceed.",
        simulationPaused: "The simulation is paused.",
        endTrialButton: "End Trial",
        startTrialButton: "Start Trial",
    },
    constitutionExplorer: {
        timelineTitle: "Constitutional Timeline",
        timelineDescription: "Slide or click an icon to see how constitutional interpretations have evolved.",
        viewEventForYear: "View event for",
        diffToolTitle: "Amendment Diff Tool",
        diffToolDescription: "Select an article to see how it was changed by amendments.",
        selectArticlePlaceholder: "Select an article...",
        amendedArticlesLabel: "Amended Articles",
        inlineViewLabel: "Inline View",
        inlineComparisonTitle: "Inline Comparison",
        originalTextTitle: "Original Text",
        modifiedTextTitle: "Modified Text",
        pleaseSelectArticle: "Please select an article to view the comparison.",
        summarizerTitle: "AI Article Summarizer",
        summarizerDescription: "Get a quick, structured summary of any constitutional article.",
        articleNumberLabel: "Article Number",
        articleNumberPlaceholder: "e.g., 21",
        generateSummaryButton: "Generate Summary",
        anErrorOccurred: "An error occurred",
        failedToGenerateSummary: "Failed to generate summary. Please try again.",
        summaryAccordionTitle: "Article {articleNumber} Summary",
        rightsInvolved: "Rights Involved",
        keyJudgments: "Key Judgments",
        amendments: "Amendments",
        limitationsAndExceptions: "Limitations & Exceptions",
        downloadSummaryButton: "Download Summary",
        downloadInitiated: "Download Initiated",
        downloadInfo: "Check the console for the summary data. PDF generation can be hooked up here.",
        timelineEvents: enTimelineEvents,
    },
    constitutionGuide: {
        title: 'Constitution of India Guide',
        description: 'A complete guide to the Parts of the Indian Constitution. Search by part, title, or article number.',
        searchPlaceholder: "Search parts, e.g., 'Part III' or 'Fundamental Rights'...",
        viewMore: "View more to see details",
        noPartsFound: "No parts found matching your search.",
        parts: enConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "Courtroom Rules & Regulations",
        rulesDescription: "General procedures and rules for different court levels in India.",
        districtCourtTab: "District Court",
        highCourtTab: "High Court",
        supremeCourtTab: "Supreme Court",
        filingTitle: "Filing and Documentation",
        filingContent: "Cases are initiated by filing a plaint or petition, which must be accompanied by all relevant documents. All submissions must be properly stamped, paginated, and indexed according to the court's rules to ensure they are accepted for hearing. With the rise of digitization, many district courts are now encouraging or mandating e-filing through designated portals, which simplifies the process and creates a digital record.",
        proceedingsTitle: "Proceedings",
        proceedingsContent: "Proceedings are generally conducted in the regional language of the state, although English may also be used, depending on the court and the preferences of the parties involved. The trial's core consists of the examination-in-chief, cross-examination, and re-examination of witnesses, where evidence is presented and challenged. Adherence to the Code of Civil Procedure or Code of Criminal Procedure is mandatory.",
        jurisdictionTitle: "Jurisdiction",
        jurisdictionContent: "District Courts are the principal courts of original civil jurisdiction in a district. Their authority is defined by territorial limits, meaning they hear cases arising within their geographical area, and pecuniary limits, which cap the monetary value of the disputes they can adjudicate. They also serve as the primary criminal courts for serious offenses under the Code of Criminal Procedure.",
        appellateJurisdictionTitle: "Appellate Jurisdiction",
        appellateJurisdictionContent: "High Courts primarily exercise appellate jurisdiction, hearing appeals from the judgments of lower courts, including District Courts and various tribunals. This allows for a review of legal and factual findings to correct errors made at the trial stage. Under Article 226 of the Constitution, they also possess original jurisdiction to issue writs for the enforcement of Fundamental Rights and for other legal purposes.",
        lawyersConductTitle: "Conduct of Lawyers",
        lawyersConductContent: "Lawyers appearing before the High Court must adhere to a strict code of conduct prescribed by the Advocates Act and the Bar Council of India. This includes specific dress code requirements, such as the gown worn by Senior Advocates, and professional etiquette when addressing the bench. Their primary duty is to the court, ensuring that arguments are presented truthfully and respectfully.",
        slpTitle: "Special Leave Petitions (SLP)",
        slpContent: "Under Article 136 of the Constitution, the Supreme Court has extraordinary discretionary power to grant 'special leave' to appeal against any judgment, decree, or order from any court or tribunal in India. This is not a right but a privilege granted only in cases involving a substantial question of law or a gross miscarriage of justice. An SLP allows the apex court to hear cases of national importance or where there is a significant legal error.",
        courtLanguageTitle: "Court Language",
        courtLanguageContent: "According to Article 348 of the Constitution, all proceedings in the Supreme Court of India must be conducted exclusively in English. This ensures uniformity and clarity in the nation's highest court, as judgments and orders from the Supreme Court set binding precedents for all other courts across the country. All filings, oral arguments, and written submissions must therefore be in English.",
        dressCodeTitle: "Official Dress Code",
        dressCodeDescription: "Mandatory attire for maintaining courtroom decorum.",
        advocatesMen: "Advocates (Men)",
        advocatesMenDesc: "Male advocates are required to wear a black buttoned-up coat, chapkan, achkan, or sherwani, along with a white shirt and a white band (necktie). A black advocate's gown is worn over this ensemble during court proceedings. This formal attire is mandated by the Bar Council of India to maintain professionalism and decorum in the court.",
        advocatesWomen: "Advocates (Women)",
        advocatesWomenDesc: "Female advocates must adhere to a professional dress code that includes a white saree or a white salwar-kameez with a black coat. Alternatively, they can wear a white shirt with black trousers or a skirt. A white band and a black advocate's gown are essential components of the attire, ensuring a uniform and dignified appearance in court.",
        judges: "Judges",
        judgesDesc: "Judges in India wear a formal black gown over a white shirt and trousers, complemented by a white neckband. This attire distinguishes them from the advocates and symbolizes their authority and impartiality. The specific design of the gown and other elements may vary slightly based on the traditions of the particular court, whether it is a lower court, High Court, or the Supreme Court.",
        lawStudents: "Law Students/Interns",
        lawStudentsDesc: "Formal attire, typically a white shirt, black trousers, and a black coat/blazer. The neckband is generally not worn by interns.",
        etiquetteTitle: "Courtroom Etiquette & Behavior",
        etiquetteDescription: "Guidelines for professional conduct inside the court. Following these demonstrates respect for the judicial process.",
        do: "Do",
        dont: "Don't",
        respectTitle: "Show Proper Respect",
        respectDesc: "Always bow to the court upon entering and leaving. Stand when the judges enter or leave the courtroom. Address the judge formally as \"Your Lordship/Ladyship\" or \"Your Honour\" to maintain the dignity of the court.",
        speakClearlyTitle: "Speak Clearly and Patiently",
        speakClearlyDesc: "Articulate your arguments clearly and at a moderate pace. Wait for your turn to speak and never interrupt the judge or opposing counsel. Patience and clarity are key to being persuasive and professional.",
        composureTitle: "Maintain Composure",
        composureDesc: "Remain calm and professional, even during contentious arguments. Emotional outbursts or disrespectful behavior can undermine your credibility and are viewed as contemptuous by the court. Professionalism is paramount.",
        distractionsTitle: "Cause Distractions",
        distractionsDesc: "Never use mobile phones, eat, or chew gum inside the courtroom. All electronic devices must be switched off or in complete silent mode. Any form of distraction disrespects the court's proceedings.",
        addressCounselTitle: "Address Counsel Directly",
        addressCounselDesc: "Avoid addressing the opposing counsel directly during arguments. All submissions, objections, and remarks must be directed to the judge. This maintains procedural order and prevents personal confrontations.",
        misleadCourtTitle: "Mislead the Court",
        misleadCourtDesc: "Never present false information or knowingly mislead the court. An advocate's primary duty is to the court and the administration of justice. Dishonesty can lead to severe professional consequences, including disbarment.",
    },
    legalLegends: {
        title: "Inspiring Legal Legends",
        description: "Discover the stories of legal minds who shaped India's judicial landscape.",
        notableCasesLabel: "Notable Cases",
        impactLabel: "Impact",
        legends: {
            ambedkar: {
                description: "Principal architect of the Indian Constitution. He fought against caste discrimination and laid the foundation for equality and social justice in India.",
                notableCases: "Drafting of the Indian Constitution, Temple Entry Movement",
                impact: "Abolished untouchability and introduced fundamental rights, ensuring equality in Indian society."
            },
            khanna: {
                description: "Known for his powerful dissent in the ADM Jabalpur case during the Emergency. He stood courageously for civil liberties and democracy.",
                notableCases: "ADM Jabalpur v. Shivkant Shukla (1976)",
                impact: "His dissent became a symbol of judicial independence and later influenced human rights jurisprudence in India."
            },
            faliNariman: {
                description: "One of India’s most respected constitutional lawyers. He represented India in major international arbitrations and shaped key legal doctrines.",
                notableCases: "Golaknath Case, Narmada Dam Case",
                impact: "Strengthened constitutional interpretation and environmental rights, defending the rule of law."
            },
            palkhivala: {
                description: "A legendary constitutional expert and economist. His courtroom advocacy shaped India’s democracy and protected its Constitution.",
                notableCases: "Kesavananda Bharati v. State of Kerala",
                impact: "Introduced the Basic Structure Doctrine, ensuring Parliament cannot destroy core constitutional values."
            },
            jaising: {
                description: "India’s leading human rights and women’s rights advocate. First woman appointed as Additional Solicitor General of India.",
                notableCases: "Mary Roy Case, Githa Hariharan Case",
                impact: "Pioneered gender equality in personal laws and helped enact the Domestic Violence Act."
            },
            sorabjee: {
                description: "A celebrated constitutional lawyer and former Attorney General. He championed civil liberties and press freedom.",
                notableCases: "Indian Express Newspapers Case, S.R. Bommai Case",
                impact: "Defended freedom of expression and reinforced federalism in Indian politics."
            },
            jethmalani: {
                description: "A bold and outspoken criminal lawyer. Known for defending high-profile and controversial cases with legal brilliance.",
                notableCases: "Harshad Mehta Case, Rajiv Gandhi Assassination Case",
                impact: "Strengthened the right to legal defense and drew national attention to legal reform needs."
            },
            iyer: {
                description: "A reformist judge known for his socially progressive rulings. Expanded the scope of human rights through his verdicts.",
                notableCases: "Maneka Gandhi Case, Sunil Batra Case",
                impact: "Brought justice closer to the poor and made PILs a powerful legal tool for the common man."
            },
            bhagwati: {
                description: "Introduced and popularized Public Interest Litigation in India. His judgments redefined access to justice.",
                notableCases: "Hussainara Khatoon Case, Olga Tellis Case",
                impact: "Made justice more accessible to the underprivileged and protected the right to livelihood."
            },
            rfNariman: {
                description: "A modern legal thinker and Supreme Court judge known for landmark rulings on individual rights.",
                notableCases: "Section 377 Decriminalization, Triple Talaq Case",
                impact: "Advanced LGBTQ+ rights and gender equality, setting progressive legal standards."
            },
            venugopal: {
                description: "Former Attorney General of India and senior advocate. Played a central role in key constitutional debates.",
                notableCases: "Ayodhya Dispute, NJAC Case",
                impact: "Preserved judicial independence and influenced landmark constitutional verdicts."
            },
            seth: {
                description: "First woman Chief Justice of a High Court in India. Advocate of legal education and gender justice.",
                notableCases: "Justice Verma Committee (post 2012 Delhi Gang Rape)",
                impact: "Helped introduce stronger laws against sexual assault and pushed reforms for women’s safety."
            },
            baxi: {
                description: "A leading legal scholar and academic. Known for contributions in human rights law and social justice.",
                notableCases: "Advocacy around Bhopal Gas Tragedy",
                impact: "Promoted environmental justice and corporate accountability in Indian legal thought."
            },
            misra: {
                description: "45th Chief Justice of India. Delivered judgments on privacy, dignity, and constitutional values.",
                notableCases: "Right to Privacy Case, Section 377 Case, Aadhaar Case",
                impact: "Reaffirmed privacy as a fundamental right and shaped the legal framework for digital rights."
            },
            malhotra: {
                description: "First woman directly elevated from the bar to the Supreme Court. Known for balanced and thoughtful opinions.",
                notableCases: "Sabarimala Case (Dissent), LGBTQ+ Rights Case",
                impact: "Strengthened the discourse on religious freedom and gender justice in constitutional law."
            }
        }
    },
    nearbyCourts: {
        title: "Nearby Courts List",
        descriptionLoading: "Fetching your location...",
        descriptionLocated: "Showing simulated court locations for {city}.",
        descriptionDefault: "Enable location to see the list.",
        loadingText: "Waiting for location permission...",
        errorTitle: "Location Error",
        errorPermission: "Location access denied. Please enable it in your browser settings to find nearby courts.",
        errorTimeout: "Location access denied or timed out. Please enable it in your browser settings to find nearby courts.",
        errorUnsupported: "Geolocation is not supported by your browser.",
        tryAgain: "Try again",
        demoTitle: "Demonstration Feature",
        demoDescription: "This feature uses your browser's location to simulate finding courts. We've detected you're likely near **{city}** and are showing placeholder court data for that area for educational purposes.",
        noCourtsTitle: "No Courts Found",
        noCourtsDescription: "We couldn't find any simulated courts for your location. Our database currently includes major cities like Delhi, Mumbai, Bangalore, Chennai, and Kolkata.",
        distanceAway: "km away",
    },
    nyayaBot: {
        popoverTitle: "NyayaBot",
        popoverDescription: "Your AI Legal Assistant",
        welcomeMessage: "Hello! I'm NyayaBot. How can I assist you with Indian law today?",
        inputPlaceholder: "Ask about a case or law...",
        errorTitle: "An error occurred",
        errorDescription: "NyayaBot is having trouble responding. Please try again.",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "Overall Performance",
            overallDescription: "A summary of your current skill level.",
            metricsTitle: "Key Metrics",
            feedbackTitle: "AI-Powered Feedback",
            progressTitle: "Performance Over Time",
        },
        noAnalysis: "No Analysis Available",
        couldNotLoad: "Could not load your performance data.",
        overallScore: "Overall Score",
        objectionAccuracy: "Objection Accuracy",
        proceduralAdherence: "Procedural Adherence",
        confidenceClarity: "Confidence & Clarity",
        strengths: "Strengths",
        areasForImprovement: "Areas for Improvement",
        suggestedFocus: "Suggested Focus",
        performanceOverTimeDescription: "Your overall score from the last 10 sessions.",
        analysisFailed: "Analysis Failed",
        couldNotGenerate: "Could not generate your performance analysis. Please try again later.",
    },
    settings: {
        title: "Regulatory Compliance & Framework",
        description: "Our commitment to data privacy, security, and ethical standards.",
        retentionPolicy: "Data Retention Policy:",
        retentionPolicyDesc: "All user-generated content, including recordings and submissions, is automatically and permanently deleted after 30 days to protect your privacy.",
        bciCompliance: "BCI Compliance:",
        bciComplianceDesc: "Our modules and content adhere to the standards set by the Bar Council of India, including Chapter II (Standards of Professional Conduct and Etiquette) and Chapter VI (Rules Relating to Advocates: Restrictions on advertising).",
        biasMitigation: "Bias Mitigation:",
        biasMitigationDesc: "We conduct monthly bias audits on our AI models to ensure fairness and impartiality across all demographics.",
        disclaimer: "Disclaimer:",
        disclaimerDesc: "NyayaSahayak is an educational tool designed to supplement legal training. It is not a substitute for licensed legal practice or advice.",
    },
    ladyJustice: {
        title: "The Symbolism of Lady Justice",
        description: "The <strong class=\"font-semibold text-foreground\">scales</strong> (taraju) represent the weighing of evidence and arguments from both parties. The <strong class=\"font-semibold text-foreground\">blindfold</strong> stands for objectivity—that justice should not be swayed by personal identity or status. The <strong class=\"font-semibold text-foreground\">sword</strong> symbolizes the court's authority and its power to enforce decisions. Together, they reflect the fundamental values of fairness, equality, and the rule of law.",
    }
};

// ================================= HINDI =================================
const hiTimelineEvents: TimelineEvent[] = [
    { year: 1951, title: 'पहला संशोधन', description: 'इस संशोधन ने अनुच्छेद 19(2) में "सार्वजनिक व्यवस्था," "विदेशी राज्यों के साथ मैत्रीपूर्ण संबंध," और "अपराध के लिए उकसाना" को भाषण और अभिव्यक्ति की स्वतंत्रता पर उचित प्रतिबंध लगाने के लिए नए आधार के रूप में पेश करके महत्वपूर्ण रूप से बदल दिया। इसने अनुच्छेद 31A और 31B और नौवीं अनुसूची को जोड़कर भूमि सुधार कानूनों (जमींदારી उन्मूलन) को भी मान्य किया, जिससे उन्हें न्यायिक समीक्षा से बचाया जा सके।' },
    { year: 1967, title: 'गोलकनाथ बनाम पंजाब राज्य', description: '6-5 के ऐतिहासिक बहुमत के फैसले में, सर्वोच्च न्यायालय ने माना कि संसद को संविधान के भाग III के तहत मौलिक अधिकारों में संशोधन करने की कोई शक्ति नहीं है। न्यायालय ने घोषणा की कि अनुच्छेद 368 के तहत एक संवैधानिक संशोधन अनुच्छेद 13 (2) के तहत एक साधारण "कानून" था, और इसलिए मौलिक अधिकारों को छीन या कम नहीं कर सकता था। इस फैसले ने संसदीय शक्ति पर इन अधिकारों की सर्वोच्चता का दावा किया।' },
    { year: 1973, title: 'केशवानंद भारती बनाम केरल राज्य', description: 'गोलकनाथ में अपने फैसले को पलटते हुए, 13-न्यायाधीशों की पीठ ने "मूल संरचना सिद्धांत" की स्थापना की। संविधान के किसी भी हिस्से में संशोधन करने की संसद की शक्ति को बरकरार रखते हुए, न्यायालय ने माना कि यह शक्ति पूर्ण नहीं थी और इसका उपयोग इसकी "मूल संरचना" या ढांचे को बदलने के लिए नहीं किया जा सकता था। इस ऐतिहासिक फैसले ने संसद की संशोधन शक्ति पर एक महत्वपूर्ण जांच बनाई, जिससे लोकतंत्र, संघवाद और न्यायिक समीक्षा की रक्षा हुई।' },
    { year: 1976, title: '42वां संशोधन ("लघु-संविधान")', description: 'आपातकाल के दौरान अधिनियमित, इस संशोधन ने संविधान में व्यापक बदलाव किए, जिससे इसे "लघु-संविधान" का उपनाम मिला। इसने प्रस्तावना में "समाजवादी," "धर्मनिरपेक्ष," और "अखंडता" को जोड़ा, नागरिकों के लिए मौलिक कर्तव्यों को पेश किया, और उच्च न्यायालयों और सर्वोच्च न्यायालय की न्यायिक समीक्षा की शक्ति को कम कर दिया। संशोधन का उद्देश्य संसदीय सर्वोच्चता स्थापित करना था।' },
    { year: 1978, title: '44वां संशोधन', description: 'यह संशोधन 42वें संशोधन के कई विवादास्पद प्रावधानों को उलटने के लिए अधिनियमित किया गया था। इसने सर्वोच्च न्यायालय और उच्च न्यायालयों के अधिकार क्षेत्र को बहाल किया और राष्ट्रीय आपातकाल की घोषणा के लिए "आंतरिक अशांति" शब्द को "सशस्त्र विद्रोह" से बदल दिया। महत्वपूर्ण रूप से, इसने संपत्ति के अधिकार को मौलिक अधिकारों की सूची से हटा दिया, इसे अनुच्छेद 300-ए के तहत एक कानूनी अधिकार बना दिया।' },
    { year: 1985, title: '52वां संशोधन (दल-बदल विरोधी कानून)', description: 'राजनीतिक दलबदल से निपटने के लिए, इस संशोधन ने संविधान में दसवीं अनुसूची को जोड़ा। यह उस प्रक्रिया को निर्धारित करता है जिसके द्वारा विधायकों को सदन के किसी अन्य सदस्य द्वारा याचिका के आधार पर एक विधायिका के पीठासीन अधिकारी द्वारा दलबदल के आधार पर अयोग्य घोषित किया जा सकता है। पीठासीन अधिकारी का निर्णय शुरू में न्यायिक समीक्षा से मुक्त था, हालांकि इसे बाद में रद्द कर दिया गया था।' },
    { year: 2002, title: '86वां संशोधन', description: 'इस संशोधन ने संविधान में अनुच्छेद 21-ए को पेश किया, जिससे छह से चौदह वर्ष की आयु के सभी बच्चों के लिए मुफ्त और अनिवार्य शिक्षा एक मौलिक अधिकार बन गई। इसने अनुच्छेद 45 (डीपीएसपी) को भी संशोधित किया ताकि राज्य को छह वर्ष की आयु पूरी करने तक सभी बच्चों के लिए प्रारंभिक बचपन की देखभाल और शिक्षा प्रदान करने का निर्देश दिया जा सके, और शैक्षिक अवसर प्रदान करने के लिए अनुच्छेद 51-ए के तहत एक नया मौलिक कर्तव्य जोड़ा।' },
    { year: 2019, title: 'अनुच्छेद 370 का निरसन', description: 'एक राष्ट्रपति के आदेश के माध्यम से, संविधान के अनुच्छेद 370 के तहत जम्मू और कश्मीर को दिए गए विशेष दर्जे को निष्क्रिय कर दिया गया। इस कदम ने राज्य को भारत संघ के साथ पूरी तरह से एकीकृत कर दिया, जिससे भारत का पूरा संविधान लागू हो गया। इसके साथ ही, जम्मू और कश्मीर राज्य को दो केंद्र शासित प्रदेशों: जम्मू और कश्मीर और लद्दाख में विभाजित कर दिया गया।' },
];

const hiConstitutionParts: ConstitutionPart[] = [
    {
        id: 'भाग I',
        title: 'संघ और उसका राज्यक्षेत्र',
        articles: 'अनुच्छेद 1-4',
        description: 'संघ का नाम और राज्यक्षेत्र, नए राज्यों का प्रवेश, और मौजूदा राज्यों के गठन या परिवर्तन को शामिल करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 1', description: 'भारत, यानी भारत को राज्यों के संघ के रूप में परिभाषित करता है। भारत के क्षेत्र को निर्दिष्ट करता है, जिसमें राज्यों और केंद्र शासित प्रदेशों के क्षेत्र शामिल हैं।' },
            { article: 'अनुच्छेद 2', description: 'संसद को संघ में नए राज्यों को शामिल करने, या स्थापित करने की शक्ति देता है, जैसा वह उचित समझे।' },
            { article: 'अनुच्छेद 3', description: 'संसद को एक नया राज्य बनाने, किसी भी राज्य का क्षेत्र बढ़ाने या घटाने, उसकी सीमाओं को बदलने, या उसका नाम बदलने के लिए अधिकृत करता है।' },
            { article: 'अनुच्छेद 4', description: 'स्पष्ट करता है कि अनुच्छेद 2 और 3 के तहत बनाए गए कानूनों को अनुच्छेद 368 के तहत संविधान का संशोधन नहीं माना जाएगा।' }
        ]
    },
    {
        id: 'भाग II',
        title: 'नागरिकता',
        articles: 'अनुच्छेद 5-11',
        description: 'संविधान के प्रारंभ में नागरिकता का विवरण देता है और संसद को इसे विनियमित करने की शक्ति प्रदान करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 5', description: 'संविधान के प्रारंभ में भारत में अधिवास के आधार पर लोगों के लिए नागरिकता निर्धारित करता है।' },
            { article: 'अनुच्छेद 6', description: 'पाकिस्तान से भारत में प्रवास करने वाले व्यक्तियों को नागरिकता का अधिकार प्रदान करता है।' },
            { article: 'अनुच्छेद 7', description: 'पाकिस्तान चले गए लेकिन बाद में भारत लौट आए कुछ प्रवासियों के लिए नागरिकता के अधिकार निर्दिष्ट करता है।' },
            { article: 'अनुच्छेद 8', description: 'भारत के बाहर रहने वाले भारतीय मूल के व्यक्तियों के लिए नागरिकता का अधिकार प्रदान करता है।' },
            { article: 'अनुच्छेद 9', description: 'यह बताता है कि जो व्यक्ति स्वेच्छा से किसी विदेशी देश की नागरिकता प्राप्त करता है, वह भारत का नागरिक नहीं होगा।' },
            { article: 'अनुच्छेद 10', description: 'संसद द्वारा बनाए गए कानूनों के अधीन नागरिकता के अधिकारों की निरंतरता सुनिश्चित करता है।' },
            { article: 'अनुच्छेद 11', description: 'संसद को नागरिकता के अधिग्रहण और समाप्ति के संबंध में कोई भी प्रावधान करने का अधिकार देता है।' }
        ]
    },
    {
        id: 'भाग III',
        title: 'मौलिक अधिकार',
        articles: 'अनुच्छेद 12-35',
        description: 'समानता, स्वतंत्रता और शोषण के खिलाफ संरक्षण सहित मौलिक अधिकारों की गारंटी देता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 12', description: '"राज्य" शब्द को भारत सरकार और संसद, राज्य सरकारों और सभी स्थानीय या अन्य प्राधिकरणों को शामिल करने के लिए परिभाषित करता है।' },
            { article: 'अनुच्छेद 13', description: 'घोषित करता है कि मौलिक अधिकारों के साथ असंगत या उनके अल्पीकरण में कानून शून्य होंगे।' },
            { article: 'अनुच्छेद 14', description: 'प्रत्येक व्यक्ति को भारत के क्षेत्र में कानून के समक्ष समानता और कानूनों के समान संरक्षण की गारंटी देता है।' },
            { article: 'अनुच्छेद 15', description: 'राज्य को केवल धर्म, नस्ल, जाति, लिंग या जन्म स्थान के आधार पर किसी भी नागरिक के साथ भेदभाव करने से रोकता है।' }
        ]
    },
    {
        id: 'भाग IV',
        title: 'राज्य की नीति के निदेशक सिद्धांत',
        articles: 'अनुच्छेद 36-51',
        description: 'एक सामाजिक और आर्थिक लोकतंत्र स्थापित करने के लिए राज्य के लिए दिशानिर्देश शामिल हैं। ये न्यायालयों द्वारा लागू करने योग्य नहीं हैं।',
        detailedArticles: [
            { article: 'अनुच्छेद 36', description: 'इस भाग के प्रयोजनों के लिए "राज्य" को परिभाषित करता है, अनुच्छेद 12 के समान।' },
            { article: 'अनुच्छेद 37', description: 'घोषित करता है कि इस भाग के प्रावधान किसी भी अदालत द्वारा लागू नहीं किए जा सकते हैं, लेकिन देश के शासन में मौलिक हैं।' },
            { article: 'अनुच्छेद 38', description: 'राज्य को लोगों के कल्याण को बढ़ावा देने के लिए एक सामाजिक व्यवस्था सुरक्षित करने का निर्देश देता है।' },
            { article: 'अनुच्छेद 39', description: 'राज्य द्वारा पालन की जाने वाली नीति के कुछ सिद्धांतों की रूपरेखा, जैसे कि आजीविका के पर्याप्त साधन और समान काम के लिए समान वेतन।' }
        ]
    },
    {
        id: 'भाग IVA',
        title: 'मौलिक कर्तव्य',
        articles: 'अनुच्छेद 51A',
        description: 'नागरिकों के मौलिक कर्तव्यों की गणना करता है, जैसे संविधान का सम्मान करना और सद्भाव को बढ़ावा देना।',
        detailedArticles: [
            { article: 'अनुच्छेद 51A', description: 'प्रत्येक नागरिक के मौलिक कर्तव्यों की सूची देता है, जिसमें संविधान का पालन करना, स्वतंत्रता संग्राम के आदर्शों को संजोना और पर्यावरण की रक्षा करना शामिल है।' }
        ]
    },
    {
        id: 'भाग V',
        title: 'संघ',
        articles: 'अनुच्छेद 52-151',
        description: 'राष्ट्रपति, संसद और सर्वोच्च न्यायालय सहित संघ सरकार की संरचना और शक्तियों का वर्णन करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 52', description: 'भारत के राष्ट्रपति के पद की स्थापना करता है।' },
            { article: 'अनुच्छेद 72', description: 'राष्ट्रपति को क्षमा, दंडादेश का निलंबन, राहत या सजा में छूट देने की शक्ति प्रदान करता है।' },
            { article: 'अनुच्छेद 79', description: 'संसद के गठन का प्रावधान करता है, जिसमें राष्ट्रपति और दो सदन (लोकसभा और राज्यसभा) शामिल हैं।' },
            { article: 'अनुच्छेद 124', description: 'भारत के सर्वोच्च न्यायालय की स्थापना और गठन से संबंधित है।' }
        ]
    },
    {
        id: 'भाग VI',
        title: 'राज्य',
        articles: 'अनुच्छेद 152-237',
        description: 'राज्यपाल, राज्य विधानमंडल और उच्च न्यायालयों सहित राज्य सरकारों के लिए रूपरेखा की रूपरेखा तैयार करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 153', description: 'प्रत्येक राज्य के लिए राज्यपाल के पद की स्थापना करता है।' },
            { article: 'अनुच्छेद 161', description: 'राज्यपाल को क्षमा, दंडादेश का निलंबन, आदि प्रदान करने की शक्ति देता है।' },
            { article: 'अनुच्छेद 168', description: 'राज्यों में विधानमंडलों के गठन का प्रावधान करता है।' },
            { article: 'अनुच्छेद 214', description: 'यह बताता है कि प्रत्येक राज्य के लिए एक उच्च न्यायालय होगा।' }
        ]
    },
    {
        id: 'भाग VII',
        title: 'पहली अनुसूची के भाग बी में राज्य',
        articles: 'अनुच्छेद 238 (निरस्त)',
        description: 'यह भाग 1956 में 7वें संशोधन अधिनियम द्वारा निरस्त कर दिया गया था, जिसने राज्यों का पुनर्गठन किया था।',
        detailedArticles: [
            { article: 'अनुच्छेद 238', description: 'यह अनुच्छेद, जो पहली अनुसूची के भाग बी में राज्यों के लिए भाग VI के प्रावधानों के आवेदन से संबंधित था, संविधान (सातवां संशोधन) अधिनियम, 1956 द्वारा निरस्त कर दिया गया था।' }
        ]
    },
    {
        id: 'भाग VIII',
        title: 'केंद्र शासित प्रदेश',
        articles: 'अनुच्छेद 239-242',
        description: 'एक प्रशासक के माध्यम से राष्ट्रपति द्वारा केंद्र शासित प्रदेशों के प्रशासन को निर्दिष्ट करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 239', description: 'राष्ट्रपति द्वारा केंद्र शासित प्रदेशों के प्रशासन से संबंधित है, जो एक प्रशासक (उपराज्यपाल या मुख्य आयुक्त) के माध्यम से कार्य करता है।' },
            { article: 'अनुच्छेद 239AA', description: 'दिल्ली के संबंध में विशेष प्रावधान शामिल हैं, इसे राष्ट्रीय राजधानी क्षेत्र के रूप में स्थापित किया गया है।' }
        ]
    },
    {
        id: 'भाग IX',
        title: 'पंचायतें',
        articles: 'अनुच्छेद 243-243O',
        description: 'पंचायती राज संस्थाओं को स्थानीय स्वशासन की इकाइयों के रूप में एक संवैधानिक आधार प्रदान करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 243A', description: 'ग्राम सभा को ऐसी शक्तियों का प्रयोग करने और ग्राम स्तर पर ऐसे कार्यों का प्रदर्शन करने का अधिकार देता है जैसा कि किसी राज्य का विधानमंडल प्रदान कर सकता है।' },
            { article: 'अनुच्छेद 243G', description: 'पंचायतों को शक्तियों, अधिकार और जिम्मेदारियों से निहित करता है ताकि वे स्वशासन की संस्थाओं के रूप में कार्य कर सकें।' }
        ]
    },
    {
        id: 'भाग IXA',
        title: 'नगरपालिकाएं',
        articles: 'अनुच्छेद 243P-243ZG',
        description: 'नगर पालिकाओं के माध्यम से शहरी स्थानीय स्वशासन के लिए एक रूपरेखा प्रदान करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 243Q', description: 'तीन प्रकार की नगर पालिकाओं के गठन का प्रावधान करता है: एक संक्रमणकालीन क्षेत्र के लिए नगर पंचायत, एक छोटे शहरी क्षेत्र के लिए नगर परिषद, और एक बड़े शहरी क्षेत्र के लिए नगर निगम।' },
            { article: 'अनुच्छेद 243W', description: 'नगर पालिकाओं को आर्थिक विकास और सामाजिक न्याय के लिए योजनाएं तैयार करने के लिए शक्तियों और जिम्मेदारियों से संपन्न करता है।' }
        ]
    },
    {
        id: 'भाग IXB',
        title: 'सहकारी समितियाँ',
        articles: 'अनुच्छेद 243ZH-243ZT',
        description: 'सहकारी समितियों के निगमन, विनियमन और समापन से संबंधित है।',
        detailedArticles: [
            { article: 'अनुच्छेद 243ZH', description: 'सहकारी समितियों से संबंधित विभिन्न शब्दों को परिभाषित करता है।' },
            { article: 'अनुच्छेद 243ZJ', description: 'बोर्ड के सदस्यों और उसके पदाधिकारियों की संख्या और कार्यकाल को निर्दिष्ट करता है।' }
        ]
    },
    {
        id: 'भाग X',
        title: 'अनुसूचित और जनजातीय क्षेत्र',
        articles: 'अनुच्छेद 244-244A',
        description: 'अनुसूचित क्षेत्रों और जनजातीय क्षेत्रों के प्रशासन के लिए प्रावधान शामिल हैं।',
        detailedArticles: [
            { article: 'अनुच्छेद 244', description: 'अनुसूचित क्षेत्रों और जनजातीय क्षेत्रों के प्रशासन के लिए प्रावधान करता है, जिसमें क्रमशः पांचवीं और छठी अनुसूचियों के प्रावधान लागू होते हैं।' },
            { article: 'अनुच्छेद 244A', description: 'असम में कुछ आदिवासी क्षेत्रों को मिलाकर एक स्वायत्त राज्य के गठन और एक स्थानीय विधानमंडल या मंत्रिपरिषद के निर्माण की अनुमति देता है।' }
        ]
    },
    {
        id: 'भाग XI',
        title: 'संघ और राज्यों के बीच संबंध',
        articles: 'अनुच्छेद 245-263',
        description: 'संघ और राज्यों के बीच विधायी, प्रशासनिक और वित्तीय संबंधों को परिभाषित करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 245', description: 'संसद और राज्यों के विधानमंडलों द्वारा बनाए गए कानूनों की सीमा को परिभाषित करता है।' },
            { article: 'अनुच्छेद 254', description: 'संसद और राज्यों के विधानमंडलों द्वारा बनाए गए कानूनों के बीच असंगति को संबोधित करता है, संघ कानून की सर्वोच्चता स्थापित करता है।' },
            { article: 'अनुच्छेद 262', description: 'अंतर-राज्यीय नदियों या नदी घाटियों के पानी से संबंधित विवादों के अधिनिर्णय का प्रावधान करता है।' }
        ]
    },
    {
        id: 'भाग XII',
        title: 'वित्त, संपत्ति, अनुबंध और वाद',
        articles: 'अनुच्छेद 264-300A',
        description: 'सरकार से जुड़े वित्त, उधार, संपत्ति, अनुबंध, अधिकार और वादों से संबंधित मामलों को शामिल करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 265', description: 'यह अनिवार्य करता है कि कानून के अधिकार के बिना कोई कर नहीं लगाया या एकत्र किया जाएगा।' },
            { article: 'अनुच्छेद 280', description: 'संघ और राज्यों के बीच राजस्व के वितरण की सिफारिश करने के लिए एक वित्त आयोग की स्थापना का प्रावधान करता है।' },
            { article: 'अनुच्छेद 300A', description: 'यह बताता है कि किसी भी व्यक्ति को कानून के अधिकार के बिना उसकी संपत्ति से वंचित नहीं किया जाएगा। इसे मौलिक अधिकारों से हटा दिया गया था।' }
        ]
    },
    {
        id: 'भाग XIII',
        title: 'भारत के राज्यक्षेत्र के भीतर व्यापार, वाणिज्य और समागम',
        articles: 'अनुच्छेद 301-307',
        description: 'भारत के पूरे क्षेत्र में व्यापार, वाणिज्य और समागम की स्वतंत्रता की गारंटी देता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 301', description: 'इस भाग के अन्य प्रावधानों के अधीन, भारत के पूरे क्षेत्र में व्यापार, वाणिज्य और समागम की स्वतंत्रता की गारंटी देता है।' },
            { article: 'अनुच्छेद 302', description: 'संसद को सार्वजनिक हित में व्यापार, वाणिज्य और समागम पर प्रतिबंध लगाने का अधिकार देता है।' }
        ]
    },
    {
        id: 'भाग XIV',
        title: 'संघ और राज्यों के अधीन सेवाएं',
        articles: 'अनुच्छेद 308-323',
        description: 'संघ और राज्यों के लिए लोक सेवा आयोगों सहित सार्वजनिक सेवाओं से संबंधित है।',
        detailedArticles: [
            { article: 'अनुच्छेद 311', description: 'सिविल सेवकों को मनमानी बर्खास्तगी, हटाने या पद में कमी के खिलाफ सुरक्षा उपाय प्रदान करता है।' },
            { article: 'अनुच्छेद 315', description: 'संघ के लिए एक लोक सेवा आयोग और प्रत्येक राज्य के लिए एक लोक सेवा आयोग की स्थापना का प्रावधान करता है।' }
        ]
    },
    {
        id: 'भाग XIVA',
        title: 'अधिकरण',
        articles: 'अनुच्छेद 323A-323B',
        description: 'संसद और राज्य विधानसभाओं को विशिष्ट विवादों के लिए अधिकरण स्थापित करने का अधिकार देता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 323A', description: 'संसद को सार्वजनिक सेवाओं में नियुक्त व्यक्तियों की भर्ती और सेवा की शर्तों से संबंधित विवादों के अधिनिर्णय के लिए प्रावधान करने की अनुमति देता है।' },
            { article: 'अनुच्छेद 323B', description: 'उपयुक्त विधानमंडल को अन्य मामलों, जैसे कि कराधान और विदेशी मुद्रा के लिए अधिकरणों की स्थापना के लिए प्रावधान करने के लिए अधिकृत करता है।' }
        ]
    },
    {
        id: 'भाग XV',
        title: 'चुनाव',
        articles: 'अनुच्छेद 324-329A',
        description: 'स्वतंत्र और निष्पक्ष चुनाव सुनिश्चित करने के लिए एक स्वतंत्र चुनाव आयोग का प्रावधान करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 324', description: 'एक चुनाव आयोग में चुनावों के अधीक्षण, निर्देशन और नियंत्रण का निहित करता है।' },
            { article: 'अनुच्छेद 326', description: 'लोक सभा और राज्यों की विधान सभाओं के चुनाव वयस्क मताधिकार के आधार पर होने का प्रावधान करता है।' }
        ]
    },
    {
        id: 'भाग XVI',
        title: 'कुछ वर्गों से संबंधित विशेष प्रावधान',
        articles: 'अनुच्छेद 330-342',
        description: 'अनुसूचित जातियों, अनुसूचित जनजातियों और एंग्लो-इंडियंस के लिए सीटों के आरक्षण के लिए विशेष प्रावधान शामिल हैं।',
        detailedArticles: [
            { article: 'अनुच्छेद 330', description: 'लोक सभा में अनुसूचित जातियों और अनुसूचित जनजातियों के लिए सीटों के आरक्षण का प्रावधान करता है।' },
            { article: 'अनुच्छेद 338', description: 'अनुसूचित जातियों के हितों की रक्षा के लिए राष्ट्रीय अनुसूचित जाति आयोग की स्थापना करता है।' }
        ]
    },
    {
        id: 'भाग XVII',
        title: 'राजभाषा',
        articles: 'अनुच्छेद 343-351',
        description: 'संघ की राजभाषा, क्षेत्रीय भाषाओं और न्यायपालिका की भाषा को निर्दिष्ट करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 343', description: 'देवनागरी लिपि में हिंदी को संघ की राजभाषा और संविधान के प्रारंभ से 15 वर्ष की अवधि के लिए अंग्रेजी को सह-राजभाषा घोषित करता है।' },
            { article: 'अनुच्छेद 351', description: 'संघ को हिंदी भाषा के प्रसार को बढ़ावा देने का निर्देश देता है।' }
        ]
    },
    {
        id: 'भाग XVIII',
        title: 'आपातकालीन प्रावधान',
        articles: 'अनुच्छेद 352-360',
        description: 'राष्ट्रीय आपातकाल, राज्य आपातकाल (राष्ट्रपति शासन), और वित्तीय आपातकाल के लिए प्रावधानों का विवरण देता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 352', description: 'राष्ट्रपति को युद्ध, बाहरी आक्रमण या सशस्त्र विद्रोह के आधार पर राष्ट्रीय आपातकाल की घोषणा करने की अनुमति देता है।' },
            { article: 'अनुच्छेद 356', description: 'राष्ट्रपति को संवैधानिक तंत्र विफल होने पर किसी राज्य में राष्ट्रपति शासन लगाने का अधिकार देता है।' },
            { article: 'अनुच्छेद 360', description: 'यदि भारत की वित्तीय स्थिरता को खतरा हो तो वित्तीय आपातकाल की घोषणा का प्रावधान करता है।' }
        ]
    },
    {
        id: 'भाग XIX',
        title: 'विविध',
        articles: 'अनुच्छेद 361-367',
        description: 'राष्ट्रपति और राज्यपालों के लिए संरक्षण जैसे विविध प्रावधान शामिल हैं।',
        detailedArticles: [
            { article: 'अनुच्छेद 361', description: 'राष्ट्रपति और राज्यपालों को उनके पद की अवधि के दौरान आपराधिक कार्यवाही से कानूनी छूट प्रदान करता है।' }
        ]
    },
    {
        id: 'भाग XX',
        title: 'संविधान का संशोधन',
        articles: 'अनुच्छेद 368',
        description: 'लचीलेपन के साथ कठोरता को संतुलित करते हुए, संविधान में संशोधन की प्रक्रिया की रूपरेखा तैयार करता है।',
        detailedArticles: [
            { article: 'अनुच्छेद 368', description: 'संसद को संविधान में संशोधन करने का अधिकार देता है और इसके लिए प्रक्रिया निर्धारित करता है, जिसके लिए एक विशेष बहुमत की आवश्यकता होती है।' }
        ]
    },
    {
        id: 'भाग XXI',
        title: 'अस्थायी, संक्रमणकालीन और विशेष प्रावधान',
        articles: 'अनुच्छेद 369-392',
        description: 'कुछ राज्यों के लिए अस्थायी, संक्रमणकालीन और विशेष प्रावधान शामिल हैं।',
        detailedArticles: [
            { article: 'अनुच्छेद 370', description: 'जम्मू और कश्मीर को विशेष स्वायत्त दर्जा प्रदान किया। (2019 में इसकी परिचालन प्रभावशीलता को बदल दिया गया था)।' }
        ]
    },
    {
        id: 'भाग XXII',
        title: 'संक्षिप्त शीर्षक, प्रारंभ, हिंदी में आधिकारिक पाठ और निरसन',
        articles: 'अनुच्छेद 393-395',
        description: 'संविधान का संक्षिप्त शीर्षक, इसकी प्रारंभ तिथि और पिछले अधिनियमों का निरसन शामिल है।',
        detailedArticles: [
            { article: 'अनुच्छेद 393', description: 'यह बताता है कि इस संविधान को "भारत का संविधान" कहा जा सकता है।' },
            { article: 'अनुच्छेद 395', description: 'भारतीय स्वतंत्रता अधिनियम, 1947, और भारत सरकार अधिनियम, 1935 को निरस्त करता है।' }
        ]
    },
];

const hi: TranslationSet = {
    authPage: {
        title: 'न्यायसहायक',
    },
    authForm: {
        welcomeBack: 'वापसी पर स्वागत है',
        signInToContinue: 'अपने वर्चुअल कोर्टरूम में जारी रखने के लिए साइन इन करें।',
        usernameLabel: 'उपयोगकर्ता नाम',
        usernamePlaceholder: 'आपका_उपयोगकर्ता_नाम',
        passwordLabel: 'पासवर्ड',
        passwordPlaceholder: '••••••••',
        signInButton: 'साइन इन करें',
        orContinueWith: 'या इसके साथ जारी रखें',
        googleButton: 'गूगल',
        createAccount: 'खाता बनाएं',
        usePhoneOrGoogle: 'शुरू करने के लिए अपने फ़ोन नंबर या गूगल का उपयोग करें।',
        phoneLabel: 'फ़ोन नंबर',
        phonePlaceholder: '9876543210',
        otpLabel: 'ओटीपी',
        otpPlaceholder: '123456',
        sendOtpButton: 'ओटीपी भेजें',
        verifyOtpButton: 'ओटीपी सत्यापित करें और साइन अप करें',
        signInTab: "साइन इन",
        signUpTab: "साइन अप",
        signInFailed: "साइन इन विफल",
        invalidCredentials: "अमान्य उपयोगकर्ता नाम या पासवर्ड।",
        noAccount: "कोई खाता नहीं मिला। कृपया साइन अप करें।",
        otpSent: "ओटीपी भेजा गया",
        otpSentTo: "एक ओटीपी {phone} पर भेजा गया है।",
    },
    setupProfilePage: {
        title: 'न्यायसहायक',
    },
    setupProfileForm: {
        oneLastStep: 'एक अंतिम चरण',
        createUsernamePassword: 'अपने खाते के लिए एक उपयोगकर्ता नाम और पासवर्ड बनाएं।',
        usernameLabel: 'उपयोगकर्ता नाम',
        usernamePlaceholder: 'आपका_उपयोगकर्ता_नाम',
        passwordLabel: 'पासवर्ड',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'प्रोफ़ाइल पूरी करें और जारी रखें',
        genderLabel: 'लिंग',
        genderPlaceholder: 'अपना लिंग चुनें',
    },
    selectLanguagePage: {
        title: 'न्यायसहायक',
    },
    languageSelectorForm: {
        selectYourLanguage: 'अपनी भाषा चुनें',
        choosePreferredLanguage: 'एप्लिकेशन इंटरफ़ेस के लिए अपनी पसंदीदा भाषा चुनें।',
        languageLabel: 'भाषा',
        selectLanguagePlaceholder: 'एक भाषा चुनें',
        goToDashboardButton: 'डैशबोर्ड पर जाएं',
    },
    dashboard: {
        nav: {
            courtroom: "कोर्टरूम",
            constitutionGuide: "संविधान गाइड",
            constitutionExplorer: "संविधान एक्सप्लोरर",
            aiPerformanceAnalytics: "एआई प्रदर्शन विश्लेषण",
            nearbyCourts: "आस-पास के न्यायालय",
            courtGuide: "न्यायालय गाइड",
            legalLegends: "कानूनी दिग्गज",
            settings: "सेटिंग्स और अनुपालन",
        },
        toggleMenu: "मेनू टॉगल करें",
        nyayaSahayak: "न्यायसहायक",
    },
    myAccountDialog: {
        myAccount: "मेरा खाता",
        manageDetails: "यहां अपने खाते का विवरण देखें और प्रबंधित करें।",
        profileTab: "प्रोफ़ाइल",
        changePasswordTab: "पासवर्ड बदलें",
        resetPasswordTab: "पासवर्ड रीसेट करें",
        uploadAvatarHint: "अपलोड",
        avatarUpdated: "अवतार अपडेट किया गया",
        newAvatarSaved: "आपका नया अवतार सहेज लिया गया है।",
        invalidFile: "अमान्य फ़ाइल",
        selectValidImage: "कृपया एक मान्य छवि फ़ाइल (PNG, JPG) चुनें।",
        usernameLabel: "उपयोगकर्ता नाम",
        phoneLabel: "फ़ोन",
        emailLabel: "ईमेल",
        genderLabel: "लिंग",
        selectGenderPlaceholder: "लिंग चुनें",
        male: "पुरुष",
        female: "महिला",
        languageLabel: "भाषा",
        languageUpdated: "भाषा अपडेट की गई",
        languageChanged: "इंटरफ़ेस की भाषा बदल दी गई है।",
        genderUpdated: "लिंग अपडेट किया गया",
        genderSaved: "आपका लिंग सहेज लिया गया है।",
        profileUpdated: "प्रोफ़ाइल अपडेट की गई",
        detailsSaved: "आपके विवरण सहेज लिए गए हैं।",
        editProfileButton: "प्रोफ़ाइल संपादित करें",
        cancelButton: "रद्द करें",
        saveButton: "सहेजें",
        oldPasswordLabel: "पुराना पासवर्ड",
        newPasswordLabel: "नया पासवर्ड",
        confirmPasswordLabel: "नए पासवर्ड की पुष्टि करें",
        changePasswordButton: "पासवर्ड बदलें",
        passwordChangedSuccess: "पासवर्ड सफलतापूर्वक बदल दिया गया।",
        incorrectOldPassword: "गलत पुराना पासवर्ड।",
        error: "त्रुटि",
        couldNotFindUserData: "उपयोगकर्ता डेटा नहीं मिल सका।",
        phoneNumberLabel: "फ़ोन नंबर",
        otpLabel: "ओटीपी",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "नया पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
        otpSent: "ओटीपी भेजा गया",
        otpSentToPhone: "आपके फ़ोन पर एक ओटीपी भेजा गया है।",
        passwordResetSuccess: "पासवर्ड सफलतापूर्वक रीसेट कर दिया गया है।",
        phoneMismatch: "फ़ोन नंबर खाते से मेल नहीं खाता।",
        couldNotReset: "पासवर्ड रीसेट नहीं किया जा सका। कृपया पुनः प्रयास करें।",
        sendOtpButton: "ओटीपी भेजें",
        resetAndVerifyButton: "रीसेट और सत्यापित करें",
        signOutButton: "साइन आउट",
    },
    courtroomSim: {
        title: "कोर्टरूम व्यू",
        description: "शारीरिक भाषा विश्लेषण के लिए आपका लाइव वेबकैम फ़ीड।",
        trialPaused: "ट्रायल रुका हुआ है",
        cameraAccessDenied: "कैमरा एक्सेस अस्वीकृत",
        enableCamera: "इस सुविधा का उपयोग करने के लिए कृपया अपनी ब्राउज़र सेटिंग्स में कैमरा अनुमतियों को सक्षम करें।",
        evidenceScreenTitle: "डिजिटल साक्ष्य स्क्रीन",
        evidenceScreenDescription: "यहां साक्ष्य की समीक्षा करें और प्रस्तुत करें। बातचीत करने के लिए नियंत्रणों का उपयोग करें।",
        firTab: "एफआईआर",
        chargeSheetTab: "चार्ज शीट",
        forensicReportTab: "फोरेंसिक रिपोर्ट",
        firTitle: "प्रथम सूचना रिपोर्ट",
        firDescription: "एआई ने संभावित रूप से प्रासंगिक खंडों को उजागर किया है।",
        imageEvidenceTitle: "छवि साक्ष्य: अपराध स्थल",
        imageEvidenceDescription: "पैन करने के लिए खींचें, ज़ूम करने के लिए स्क्रॉल करें।",
        videoForensicsTitle: "वीडियो फोरेंसिक्स: सीसीटीवी फुटेज",
        videoForensicsDescription: "टाइमलाइन पर नेविगेट करने के लिए स्क्रबर का उपयोग करें।",
        videoPlaceholder: "वीडियो प्लेयर प्लेसहोल्डर",
        livePerformanceTitle: "लाइव प्रदर्शन और नियंत्रण",
        livePerformanceDescriptionRunning: "सिमुलेशन चल रहा है।",
        livePerformanceDescriptionPaused: "लाइव फीडबैक पाने के लिए ट्रायल शुरू करें।",
        voiceMetrics: "आवाज मीट्रिक्स",
        bodyLanguage: "शारीरिक भाषा",
        goodPosture: "अच्छी मुद्रा",
        slouching: "झुकना",
        calmGestures: "शांत हावभाव",
        fidgeting: "बेचैनी",
        objectionAccuracy: "आपत्ति सटीकता",
        success: "सफलता",
        lastFailed: "पिछली बार विफल",
        raiseObjection: "आपत्ति उठाएं",
        trialNotActive: "ट्रायल सक्रिय नहीं है",
        pleaseStartTrial: "आपत्ति उठाने के लिए कृपया ट्रायल शुरू करें।",
        cameraAccessRequired: "कैमरा एक्सेस आवश्यक",
        grantCameraAccess: "आगे बढ़ने के लिए कृपया कैमरा एक्सेस प्रदान करें।",
        simulationPaused: "सिमुलेशन रुका हुआ है।",
        endTrialButton: "ट्रायल समाप्त करें",
        startTrialButton: "ट्रायल शुरू करें",
    },
    constitutionExplorer: {
        timelineTitle: "संवैधानिक समयरेखा",
        timelineDescription: "यह देखने के लिए स्लाइड करें या किसी आइकन पर क्लिक करें कि संवैधानिक व्याख्याएं कैसे विकसित हुई हैं।",
        viewEventForYear: "के लिए ईवेंट देखें",
        diffToolTitle: "संशोधन अंतर उपकरण",
        diffToolDescription: "यह देखने के लिए एक लेख चुनें कि संशोधनों द्वारा इसे कैसे बदला गया था।",
        selectArticlePlaceholder: "एक लेख चुनें...",
        amendedArticlesLabel: "संशोधित लेख",
        inlineViewLabel: "इनलाइन व्यू",
        inlineComparisonTitle: "इनलाइन तुलना",
        originalTextTitle: "मूल पाठ",
        modifiedTextTitle: "संशोधित पाठ",
        pleaseSelectArticle: "तुलना देखने के लिए कृपया एक लेख चुनें।",
        summarizerTitle: "एआई अनुच्छेद सारांशक",
        summarizerDescription: "किसी भी संवैधानिक अनुच्छेद का त्वरित, संरचित सारांश प्राप्त करें।",
        articleNumberLabel: "अनुच्छेद संख्या",
        articleNumberPlaceholder: "जैसे, 21",
        generateSummaryButton: "सारांश उत्पन्न करें",
        anErrorOccurred: "एक त्रुटि हुई",
        failedToGenerateSummary: "सारांश उत्पन्न करने में विफल। कृपया पुनः प्रयास करें।",
        summaryAccordionTitle: "अनुच्छेद {articleNumber} सारांश",
        rightsInvolved: "शामिल अधिकार",
        keyJudgments: "मुख्य निर्णय",
        amendments: "संशोधन",
        limitationsAndExceptions: "सीमाएं और अपवाद",
        downloadSummaryButton: "सारांश डाउनलोड करें",
        downloadInitiated: "डाउनलोड शुरू किया गया",
        downloadInfo: "सारांश डेटा के लिए कंसोल देखें। पीडीएफ जनरेशन को यहां जोड़ा जा सकता है।",
        timelineEvents: hiTimelineEvents,
    },
    constitutionGuide: {
        title: 'भारत का संविधान गाइड',
        description: 'भारतीय संविधान के भागों के लिए एक पूर्ण गाइड। भाग, शीर्षक, या अनुच्छेद संख्या द्वारा खोजें।',
        searchPlaceholder: "भाग खोजें, जैसे, 'भाग III' या 'मौलिक अधिकार'...",
        viewMore: "विवरण देखने के लिए और देखें",
        noPartsFound: "आपकी खोज से मेल खाने वाले कोई भाग नहीं मिले।",
        parts: hiConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "कोर्टरूम के नियम और विनियम",
        rulesDescription: "भारत में विभिन्न न्यायालय स्तरों के लिए सामान्य प्रक्रियाएं और नियम।",
        districtCourtTab: "जिला न्यायालय",
        highCourtTab: "उच्च न्यायालय",
        supremeCourtTab: "उच्चतम न्यायालय",
        filingTitle: "फाइलिंग और दस्तावेज़ीकरण",
        filingContent: "मामले एक वाद या याचिका दायर करके शुरू किए जाते हैं, जिसके साथ सभी प्रासंगिक दस्तावेज होने चाहिए। सभी प्रस्तुतियों को न्यायालय के नियमों के अनुसार ठीक से मुहरबंद, पृष्ठ संख्यांकित और अनुक्रमित किया जाना चाहिए ताकि उन्हें सुनवाई के लिए स्वीकार किया जा सके। डिजिटलीकरण के उदय के साथ, कई जिला अदालतें अब निर्दिष्ट पोर्टलों के माध्यम से ई-फाइलिंग को प्रोत्साहित या अनिवार्य कर रही हैं, जो प्रक्रिया को सरल बनाता है और एक डिजिटल रिकॉर्ड बनाता है।",
        proceedingsTitle: "कार्यवाही",
        proceedingsContent: "कार्यवाही आम तौर पर राज्य की क्षेत्रीय भाषा में आयोजित की जाती है, हालांकि अंग्रेजी का भी उपयोग किया जा सकता है, जो अदालत और इसमें शामिल पक्षों की वरीयताओं पर निर्भर करता है। मुकदमे का मूल साक्षियों की मुख्य परीक्षा, प्रति-परीक्षा और पुनः-परीक्षा से युक्त होता है, जहां साक्ष्य प्रस्तुत और चुनौती दी जाती है। नागरिक प्रक्रिया संहिता या आपराधिक प्रक्रिया संहिता का पालन अनिवार्य है।",
        jurisdictionTitle: "क्षेत्राधिकार",
        jurisdictionContent: "जिला न्यायालय एक जिले में मूल नागरिक क्षेत्राधिकार के प्रमुख न्यायालय हैं। उनका अधिकार क्षेत्रीय सीमाओं द्वारा परिभाषित किया गया है, जिसका अर्थ है कि वे अपने भौगोलिक क्षेत्र के भीतर उत्पन्न होने वाले मामलों की सुनवाई करते हैं, और आर्थिक सीमाएं, जो वे न्याय कर सकने वाले विवादों के मौद्रिक मूल्य को सीमित करती हैं। वे आपराधिक प्रक्रिया संहिता के तहत गंभीर अपराधों के लिए प्राथमिक आपराधिक न्यायालय के रूप में भी काम करते हैं।",
        appellateJurisdictionTitle: "अपीलीय क्षेत्राधिकार",
        appellateJurisdictionContent: "उच्च न्यायालय मुख्य रूप से अपीलीय क्षेत्राधिकार का प्रयोग करते हैं, जो जिला न्यायालयों और विभिन्न न्यायाधिकरणों सहित निचली अदालतों के निर्णयों से अपील की सुनवाई करते हैं। यह परीक्षण चरण में की गई त्रुटियों को ठीक करने के लिए कानूनी और तथ्यात्मक निष्कर्षों की समीक्षा की अनुमति देता है। संविधान के अनुच्छेद 226 के तहत, उनके पास मौलिक अधिकारों के प्रवर्तन और अन्य कानूनी उद्देश्यों के लिए रिट जारी करने का मूल क्षेत्राधिकार भी है।",
        lawyersConductTitle: "वकीलों का आचरण",
        lawyersConductContent: "उच्च न्यायालय के समक्ष उपस्थित होने वाले वकीलों को अधिवक्ता अधिनियम और भारतीय बार काउंसिल द्वारा निर्धारित आचरण की एक सख्त संहिता का पालन करना चाहिए। इसमें विशिष्ट ड्रेस कोड आवश्यकताएं शामिल हैं, जैसे कि वरिष्ठ अधिवक्ताओं द्वारा पहना जाने वाला गाउन, और बेंच को संबोधित करते समय पेशेवर शिष्टाचार। उनका प्राथमिक कर्तव्य अदालत के प्रति है, यह सुनिश्चित करना कि तर्क सच्चाई और सम्मानपूर्वक प्रस्तुत किए जाएं।",
        slpTitle: "विशेष अनुमति याचिकाएं (एसएलपी)",
        slpContent: "संविधान के अनुच्छेद 136 के तहत, सर्वोच्च न्यायालय के पास भारत में किसी भी अदालत या न्यायाधिकरण से किसी भी निर्णय, डिक्री या आदेश के खिलाफ अपील करने के लिए 'विशेष अनुमति' देने की असाधारण विवेकाधीन शक्ति है। यह एक अधिकार नहीं बल्कि एक विशेषाधिकार है जो केवल उन मामलों में दिया जाता है जिनमें कानून का एक बड़ा सवाल या न्याय का घोर गर्भपात शामिल हो। एक एसएलपी सर्वोच्च न्यायालय को राष्ट्रीय महत्व के मामलों या जहां एक महत्वपूर्ण कानूनी त्रुटि है, की सुनवाई करने की अनुमति देता है।",
        courtLanguageTitle: "न्यायालय की भाषा",
        courtLanguageContent: "संविधान के अनुच्छेद 348 के अनुसार, भारत के सर्वोच्च न्यायालय में सभी कार्यवाही विशेष रूप से अंग्रेजी में आयोजित की जानी चाहिए। यह देश की सर्वोच्च अदालत में एकरूपता और स्पष्टता सुनिश्चित करता है, क्योंकि सर्वोच्च न्यायालय के निर्णय और आदेश देश भर की अन्य सभी अदालतों के लिए बाध्यकारी मिसाल कायम करते हैं। इसलिए सभी फाइलिंग, मौखिक तर्क और लिखित प्रस्तुतियां अंग्रेजी में होनी चाहिए।",
        dressCodeTitle: "आधिकारिक ड्रेस कोड",
        dressCodeDescription: "कोर्टरूम की मर्यादा बनाए रखने के लिए अनिवार्य पोशाक।",
        advocatesMen: "अधिवक्ता (पुरुष)",
        advocatesMenDesc: "पुरुष अधिवक्ताओं को एक काले बटन-अप कोट, चपकन, अचकन, या शेरवानी, साथ ही एक सफेद शर्ट और एक सफेद बैंड (नेक टाई) पहनना आवश्यक है। इस पहनावे के ऊपर अदालत की कार्यवाही के दौरान एक काला अधिवक्ता का गाउन पहना जाता है। यह औपचारिक पोशाक भारतीय बार काउंसिल द्वारा अदालत में व्यावसायिकता और मर्यादा बनाए रखने के लिए अनिवार्य है।",
        advocatesWomen: "अधिवक्ता (महिलाएं)",
        advocatesWomenDesc: "महिला अधिवक्ताओं को एक पेशेवर ड्रेस कोड का पालन करना चाहिए जिसमें एक सफेद साड़ी या एक काले कोट के साथ एक सफेद सलवार-कमीज शामिल है। वैकल्पिक रूप से, वे काली पतलून या स्कर्ट के साथ एक सफेद शर्ट पहन सकती हैं। एक सफेद बैंड और एक काला अधिवक्ता का गाउन पोशाक के आवश्यक घटक हैं, जो अदालत में एक समान और गरिमापूर्ण उपस्थिति सुनिश्चित करते हैं।",
        judges: "न्यायाधीश",
        judgesDesc: "भारत में न्यायाधीश एक सफेद शर्ट और पतलून के ऊपर एक औपचारिक काला गाउन पहनते हैं, जो एक सफेद नेकबैंड द्वारा पूरक होता है। यह पोशाक उन्हें अधिवक्ताओं से अलग करती है और उनके अधिकार और निष्पक्षता का प्रतीक है। गाउन और अन्य तत्वों का विशिष्ट डिजाइन विशेष अदालत की परंपराओं के आधार पर थोड़ा भिन्न हो सकता है, चाहे वह निचली अदालत हो, उच्च न्यायालय हो, या सर्वोच्च न्यायालय हो।",
        lawStudents: "कानून के छात्र/इंटर्न",
        lawStudentsDesc: "औपचारिक पोशाक, आमतौर पर एक सफेद शर्ट, काली पतलून, और एक काला कोट/ब्लेज़र। नेकबैंड आमतौर पर इंटर्न द्वारा नहीं पहना जाता है।",
        etiquetteTitle: "कोर्टरूम शिष्टाचार और व्यवहार",
        etiquetteDescription: "अदालत के अंदर पेशेवर आचरण के लिए दिशानिर्देश। इनका पालन करना न्यायिक प्रक्रिया के प्रति सम्मान प्रदर्शित करता है।",
        do: "करें",
        dont: "न करें",
        respectTitle: "उचित सम्मान दिखाएं",
        respectDesc: "अदालत में प्रवेश करते और छोड़ते समय हमेशा झुकें। जब न्यायाधीश अदालत कक्ष में प्रवेश करते हैं या छोड़ते हैं तो खड़े हों। अदालत की गरिमा बनाए रखने के लिए न्यायाधीश को औपचारिक रूप से \"योर लॉर्डशिप/लेडीशिप\" या \"योर ऑनर\" के रूप में संबोधित करें।",
        speakClearlyTitle: "स्पष्ट और धैर्यपूर्वक बोलें",
        speakClearlyDesc: "अपने तर्कों को स्पष्ट रूप से और मध्यम गति से व्यक्त करें। बोलने के लिए अपनी बारी की प्रतीक्षा करें और न्यायाधीश या विरोधी वकील को कभी न टोकें। प्रेरक और पेशेवर होने के लिए धैर्य और स्पष्टता महत्वपूर्ण हैं।",
        composureTitle: "संयम बनाए रखें",
        composureDesc: "विवादास्पद तर्कों के दौरान भी शांत और पेशेवर बने रहें। भावनात्मक विस्फोट या अपमानजनक व्यवहार आपकी विश्वसनीयता को कमजोर कर सकता है और अदालत द्वारा अवमाननापूर्ण माना जाता है। व्यावसायिकता सर्वोपरि है।",
        distractionsTitle: "ध्यान भटकाने का कारण बनें",
        distractionsDesc: "कोर्टरूम के अंदर कभी भी मोबाइल फोन का उपयोग न करें, खाएं, या च्यूइंग गम चबाएं। सभी इलेक्ट्रॉनिक उपकरणों को बंद या पूरी तरह से साइलेंट मोड में होना चाहिए। किसी भी प्रकार का ध्यान भटकाना अदालत की कार्यवाही का अनादर करता है।",
        addressCounselTitle: "वकील को सीधे संबोधित करें",
        addressCounselDesc: "तर्कों के दौरान विरोधी वकील को सीधे संबोधित करने से बचें। सभी प्रस्तुतियाँ, आपत्तियाँ और टिप्पणियाँ न्यायाधीश को निर्देशित की जानी चाहिए। यह प्रक्रियात्मक व्यवस्था बनाए रखता है और व्यक्तिगत टकराव को रोकता है।",
        misleadCourtTitle: "अदालत को गुमराह करें",
        misleadCourtDesc: "कभी भी गलत जानकारी प्रस्तुत न करें या जानबूझकर अदालत को गुमराह न करें। एक वकील का प्राथमिक कर्तव्य अदालत और न्याय प्रशासन के प्रति है। बेईमानी से गंभीर पेशेवर परिणाम हो सकते हैं, जिसमें बार से हटाया जाना भी शामिल है।",
    },
    legalLegends: {
        title: "प्रेरणादायक कानूनी दिग्गज",
        description: "भारत के न्यायिक परिदृश्य को आकार देने वाले कानूनी दिमागों की कहानियों की खोज करें।",
        notableCasesLabel: "उल्लेखनीय मामले",
        impactLabel: "प्रभाव",
        legends: {
            ambedkar: {
                description: "भारतीय संविधान के प्रमुख वास्तुकार। उन्होंने जातिगत भेदभाव के खिलाफ लड़ाई लड़ी और भारत में समानता और सामाजिक न्याय की नींव रखी।",
                notableCases: "भारतीय संविधान का मसौदा तैयार करना, मंदिर प्रवेश आंदोलन",
                impact: "अस्पृश्यता को समाप्त किया और मौलिक अधिकारों को पेश किया, जिससे भारतीय समाज में समानता सुनिश्चित हुई।"
            },
            khanna: {
                description: "आपातकाल के दौरान एडीएम जबलपुर मामले में अपने शक्तिशाली असंतोष के लिए जाने जाते हैं। उन्होंने नागरिक स्वतंत्रता और लोकतंत्र के लिए साहसपूर्वक खड़े हुए।",
                notableCases: "एडीएम जबलपुर बनाम शिवकांत शुक्ला (1976)",
                impact: "उनका असंतोष न्यायिक स्वतंत्रता का प्रतीक बन गया और बाद में भारत में मानवाधिकार न्यायशास्त्र को प्रभावित किया।"
            },
            faliNariman: {
                description: "भारत के सबसे सम्मानित संवैधानिक वकीलों में से एक। उन्होंने प्रमुख अंतरराष्ट्रीय मध्यस्थता में भारत का प्रतिनिधित्व किया और प्रमुख कानूनी सिद्धांतों को आकार दिया।",
                notableCases: "गोलकनाथ केस, नर्मदा बांध केस",
                impact: "संवैधानिक व्याख्या और पर्यावरण अधिकारों को मजबूत किया, कानून के शासन का बचाव किया।"
            },
            palkhivala: {
                description: "एक महान संवैधानिक विशेषज्ञ और अर्थशास्त्री। उनकी courtroom वकालत ने भारत के लोकतंत्र को आकार दिया और इसके संविधान की रक्षा की।",
                notableCases: "केशवानंद भारती बनाम केरल राज्य",
                impact: "मूल संरचना सिद्धांत पेश किया, यह सुनिश्चित करते हुए कि संसद मुख्य संवैधानिक मूल्यों को नष्ट नहीं कर सकती है।"
            },
            jaising: {
                description: "भारत की अग्रणी मानवाधिकार और महिला अधिकार अधिवक्ता। भारत की पहली महिला अतिरिक्त सॉलिसिटर जनरल नियुक्त।",
                notableCases: "मेरी रॉय केस, गीता हरिहरन केस",
                impact: "व्यक्तिगत कानूनों में लैंगिक समानता का मार्ग प्रशस्त किया और घरेलू हिंसा अधिनियम को लागू करने में मदद की।"
            },
            sorabjee: {
                description: "एक प्रसिद्ध संवैधानिक वकील और पूर्व अटॉर्नी जनरल। उन्होंने नागरिक स्वतंत्रता और प्रेस की स्वतंत्रता का समर्थन किया।",
                notableCases: "इंडियन एक्सप्रेस न्यूजपेपर्स केस, एस.आर. बोम्मई केस",
                impact: "अभिव्यक्ति की स्वतंत्रता का बचाव किया और भारतीय राजनीति में संघवाद को मजबूत किया।"
            },
            jethmalani: {
                description: "एक साहसी और मुखर आपराधिक वकील। कानूनी प्रतिभा के साथ हाई-प्रोफाइल और विवादास्पद मामलों का बचाव करने के लिए जाने जाते हैं।",
                notableCases: "हर्षद मेहता केस, राजीव गांधी हत्याकांड केस",
                impact: "कानूनी बचाव के अधिकार को मजबूत किया और कानूनी सुधार की जरूरतों पर राष्ट्रीय ध्यान आकर्षित किया।"
            },
            iyer: {
                description: "अपने सामाजिक रूप से प्रगतिशील फैसलों के लिए जाने जाने वाले एक सुधारवादी न्यायाधीश। अपने फैसलों के माध्यम से मानवाधिकारों के दायरे का विस्तार किया।",
                notableCases: "मानेका गांधी केस, सुनील बत्रा केस",
                impact: "न्याय को गरीबों के करीब लाया और PIL को आम आदमी के लिए एक शक्तिशाली कानूनी उपकरण बनाया।"
            },
            bhagwati: {
                description: "भारत में जनहित याचिका (PIL) का परिचय और लोकप्रिय बनाया। उनके फैसलों ने न्याय तक पहुंच को फिर से परिभाषित किया।",
                notableCases: "हुसैनारा खातून केस, ओल्गा टेलिस केस",
                impact: "वंचितों के लिए न्याय को अधिक सुलभ बनाया और आजीविका के अधिकार की रक्षा की।"
            },
            rfNariman: {
                description: "एक आधुनिक कानूनी विचारक और सर्वोच्च न्यायालय के न्यायाधीश जो व्यक्तिगत अधिकारों पर ऐतिहासिक फैसलों के लिए जाने जाते हैं।",
                notableCases: "धारा 377 का गैर-अपराधीकरण, तीन तलाक केस",
                impact: "LGBTQ+ अधिकारों और लैंगिक समानता को आगे बढ़ाया, प्रगतिशील कानूनी मानक स्थापित किए।"
            },
            venugopal: {
                description: "भारत के पूर्व अटॉर्नी जनरल और वरिष्ठ अधिवक्ता। प्रमुख संवैधानिक बहसों में केंद्रीय भूमिका निभाई।",
                notableCases: "अयोध्या विवाद, NJAC केस",
                impact: "न्यायिक स्वतंत्रता को संरक्षित किया और ऐतिहासिक संवैधानिक फैसलों को प्रभावित किया।"
            },
            seth: {
                description: "भारत में एक उच्च न्यायालय की पहली महिला मुख्य न्यायाधीश। कानूनी शिक्षा और लैंगिक न्याय की हिमायती।",
                notableCases: "न्यायमूर्ति वर्मा समिति (2012 दिल्ली सामूहिक बलात्कार के बाद)",
                impact: "यौन उत्पीड़न के खिलाफ मजबूत कानून बनाने में मदद की और महिलाओं की सुरक्षा के लिए सुधारों को आगे बढ़ाया।"
            },
            baxi: {
                description: "एक प्रमुख कानूनी विद्वान और शिक्षाविद। मानवाधिकार कानून और सामाजिक न्याय में योगदान के लिए जाने जाते हैं।",
                notableCases: "भोपाल गैस त्रासदी के आसपास की वकालत",
                impact: "भारतीय कानूनी विचार में पर्यावरणीय न्याय और कॉर्पोरेट जवाबदेही को बढ़ावा दिया।"
            },
            misra: {
                description: "भारत के 45वें मुख्य न्यायाधीश। गोपनीयता, गरिमा और संवैधानिक मूल्यों पर फैसले दिए।",
                notableCases: "निजता का अधिकार केस, धारा 377 केस, आधार केस",
                impact: "निजता को एक मौलिक अधिकार के रूप में फिर से पुष्टि की और डिजिटल अधिकारों के लिए कानूनी ढांचा तैयार किया।"
            },
            malhotra: {
                description: "बार से सीधे सर्वोच्च न्यायालय में पदोन्नत होने वाली पहली महिला। संतुलित और विचारशील रायों के लिए जानी जाती हैं।",
                notableCases: "सबरीमाला केस (असंतोष), LGBTQ+ अधिकार केस",
                impact: "संवैधानिक कानून में धार्मिक स्वतंत्रता और लैंगिक न्याय पर विमर्श को मजबूत किया।"
            }
        }
    },
    nearbyCourts: {
        title: "आस-पास के न्यायालयों की सूची",
        descriptionLoading: "आपके स्थान का पता लगाया जा रहा है...",
        descriptionLocated: "{city} के लिए नकली अदालत स्थान दिखाए जा रहे हैं।",
        descriptionDefault: "सूची देखने के लिए स्थान सक्षम करें।",
        loadingText: "स्थान की अनुमति की प्रतीक्षा है...",
        errorTitle: "स्थान त्रुटि",
        errorPermission: "स्थान पहुंच अस्वीकृत। आस-पास के न्यायालयों को खोजने के लिए कृपया इसे अपनी ब्राउज़र सेटिंग्स में सक्षम करें।",
        errorTimeout: "स्थान पहुंच अस्वीकृत या समय समाप्त। आस-पास के न्यायालयों को खोजने के लिए कृपया इसे अपनी ब्राउज़र सेटिंग्स में सक्षम करें।",
        errorUnsupported: "आपका ब्राउज़र जियोलोकेशन का समर्थन नहीं करता है।",
        tryAgain: "पुनः प्रयास करें",
        demoTitle: "प्रदर्शन सुविधा",
        demoDescription: "यह सुविधा आस-पास के न्यायालयों को खोजने का अनुकरण करने के लिए आपके ब्राउज़र के स्थान का उपयोग करती है। हमने पता लगाया है कि आप संभवतः **{city}** के पास हैं और उस क्षेत्र के लिए शैक्षिक उद्देश्यों के लिए प्लेसहोल्डर कोर्ट डेटा दिखा रहे हैं।",
        noCourtsTitle: "कोई न्यायालय नहीं मिला",
        noCourtsDescription: "हमें आपके स्थान के लिए कोई नकली अदालत नहीं मिल सकी। हमारे डेटाबेस में वर्तमान में दिल्ली, मुंबई, बैंगलोर, चेन्नई और कोलकाता जैसे प्रमुख शहर शामिल हैं।",
        distanceAway: "किमी दूर",
    },
    nyayaBot: {
        popoverTitle: "न्यायबॉट",
        popoverDescription: "आपका एआई कानूनी सहायक",
        welcomeMessage: "नमस्ते! मैं न्यायबॉट हूँ। मैं आज भारतीय कानून के साथ आपकी कैसे सहायता कर सकता हूँ?",
        inputPlaceholder: "किसी मामले या कानून के बारे में पूछें...",
        errorTitle: "एक त्रुटि हुई",
        errorDescription: "न्यायबॉट को जवाब देने में परेशानी हो रही है। कृपया पुनः प्रयास करें।",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "समग्र प्रदर्शन",
            overallDescription: "आपके वर्तमान कौशल स्तर का सारांश।",
            metricsTitle: "प्रमुख मीट्रिक्स",
            feedbackTitle: "एआई-संचालित फीडबैक",
            progressTitle: "समय के साथ प्रदर्शन",
        },
        noAnalysis: "कोई विश्लेषण उपलब्ध नहीं है",
        couldNotLoad: "आपका प्रदर्शन डेटा लोड नहीं किया जा सका।",
        overallScore: "समग्र स्कोर",
        objectionAccuracy: "आपत्ति सटीकता",
        proceduralAdherence: "प्रक्रियात्मक पालन",
        confidenceClarity: "आत्मविश्वास और स्पष्टता",
        strengths: "ताकत",
        areasForImprovement: "सुधार के लिए क्षेत्र",
        suggestedFocus: "सुझाया गया फोकस",
        performanceOverTimeDescription: "पिछले 10 सत्रों से आपका समग्र स्कोर।",
        analysisFailed: "विश्लेषण विफल",
        couldNotGenerate: "आपका प्रदर्शन विश्लेषण उत्पन्न नहीं किया जा सका। कृपया बाद में पुनः प्रयास करें।",
    },
    settings: {
        title: "नियामक अनुपालन और ढांचा",
        description: "डेटा गोपनीयता, सुरक्षा और नैतिक मानकों के प्रति हमारी प्रतिबद्धता।",
        retentionPolicy: "डेटा प्रतिधारण नीति:",
        retentionPolicyDesc: "आपकी गोपनीयता की रक्षा के लिए रिकॉर्डिंग और सबमिशन सहित सभी उपयोगकर्ता-जनित सामग्री 30 दिनों के बाद स्वचालित रूप से और स्थायी रूप से हटा दी जाती है।",
        bciCompliance: "बीसीआई अनुपालन:",
        bciComplianceDesc: "हमारे मॉड्यूल और सामग्री भारतीय बार काउंसिल द्वारा निर्धारित मानकों का पालन करते हैं, जिसमें अध्याय II (पेशेवर आचरण और शिष्टाचार के मानक) और अध्याय VI (अधिवक्ताओं से संबंधित नियम: विज्ञापन पर प्रतिबंध) शामिल हैं।",
        biasMitigation: "पूर्वाग्रह शमन:",
        biasMitigationDesc: "हम सभी जनसांख्यिकी में निष्पक्षता और निष्पक्षता सुनिश्चित करने के लिए अपने एआई मॉडल पर मासिक पूर्वाग्रह ऑडिट करते हैं।",
        disclaimer: "अस्वीकरण:",
        disclaimerDesc: "न्यायसहायक एक शैक्षिक उपकरण है जिसे कानूनी प्रशिक्षण के पूरक के लिए डिज़ाइन किया गया है। यह लाइसेंस प्राप्त कानूनी अभ्यास या सलाह का विकल्प नहीं है।",
    },
    ladyJustice: {
        title: "न्याय की देवी का प्रतीकवाद",
        description: "<strong class=\"font-semibold text-foreground\">तराजू</strong> दोनों पक्षों के सबूतों और तर्कों के वजन का प्रतिनिधित्व करता है। <strong class=\"font-semibold text-foreground\">आंखों पर पट्टी</strong> निष्पक्षता के लिए खड़ी है - कि न्याय को व्यक्तिगत पहचान या स्थिति से प्रभावित नहीं होना चाहिए। <strong class=\"font-semibold text-foreground\">तलवार</strong> अदालत के अधिकार और निर्णयों को लागू करने की उसकी शक्ति का प्रतीक है। साथ में, वे निष्पक्षता, समानता और कानून के शासन के मौलिक मूल्यों को दर्शाते हैं।",
    }
};

// ================================= TAMIL =================================
const taTimelineEvents: TimelineEvent[] = [
    { year: 1951, title: 'முதல் திருத்தம்', description: 'இந்த திருத்தம் பேச்சு மற்றும் கருத்து சுதந்திரத்திற்கான நியாயமான கட்டுப்பாடுகளை விதிப்பதற்கான புதிய காரணங்களாக "பொது ஒழுங்கு," "வெளிநாட்டு மாநிலங்களுடனான நட்புறவு," மற்றும் "குற்றத்திற்கு தூண்டுதல்" ஆகியவற்றை அறிமுகப்படுத்தி, பிரிவு 19(2)-ஐ கணிசமாக மாற்றியது. இது நில சீர்திருத்த சட்டங்களை (ஜமீன்தாரி ஒழிப்பு) சட்டப்பிரிவு 31A மற்றும் 31B மற்றும் ஒன்பதாவது அட்டவணையைச் சேர்ப்பதன் மூலம் உறுதிப்படுத்தியது, அவற்றை நீதித்துறை மறுஆய்விலிருந்து பாதுகாக்கிறது.' },
    { year: 1967, title: 'கோலக்நாத் எதிராக பஞ்சாப் மாநிலம்', description: 'ஒரு முக்கிய 6-5 பெரும்பான்மை தீர்ப்பில், அரசியலமைப்பின் பகுதி III இன் கீழ் உள்ள அடிப்படை உரிமைகளை திருத்த பாராளுமன்றத்திற்கு அதிகாரம் இல்லை என்று உச்ச நீதிமன்றம் கூறியது. நீதிமன்றம், பிரிவு 368-ன் கீழ் ஒரு அரசியலமைப்பு திருத்தம் பிரிவு 13(2)-ன் கீழ் ஒரு சாதாரண "சட்டம்" என்று அறிவித்தது, எனவே அடிப்படை உரிமைகளைப் பறிக்கவோ அல்லது குறைக்கவோ முடியாது. இந்த தீர்ப்பு பாராளுமன்ற அதிகாரத்தின் மீது இந்த உரிமைகளின் மேலாதிக்கத்தை உறுதிப்படுத்தியது.' },
    { year: 1973, title: 'கேசவானந்த பாரதி எதிராக கேரள மாநிலம்', description: 'கோலக்நாத்தில் தனது தீர்ப்பை ரத்து செய்து, 13 நீதிபதிகள் கொண்ட அமர்வு "அடிப்படை கட்டமைப்பு கோட்பாட்டை" நிறுவியது. அரசியலமைப்பின் எந்தப் பகுதியையும் திருத்துவதற்கான பாராளுமன்றத்தின் அதிகாரத்தை உறுதி செய்யும் போது, இந்த அதிகாரம் முழுமையானது அல்ல என்றும், அதன் "அடிப்படை கட்டமைப்பு" அல்லது கட்டமைப்பை மாற்றுவதற்குப் பயன்படுத்த முடியாது என்றும் நீதிமன்றம் கூறியது. இந்த வரலாற்றுத் தீர்ப்பு பாராளுமன்றத்தின் திருத்த அதிகாரத்தின் மீது ஒரு முக்கியமான சோதனையை உருவாக்கியது, ஜனநாயகம், கூட்டாட்சி மற்றும் நீதித்துறை மறுஆய்வைப் பாதுகாக்கிறது.' },
    { year: 1976, title: '42வது திருத்தம் ("மினி-அரசியலமைப்பு")', description: 'நெருக்கடி நிலையின் போது இயற்றப்பட்ட இந்தத் திருத்தம், அரசியலமைப்பில் பெரும் மாற்றங்களைச் செய்தது, இது "மினி-அரசியலமைப்பு" என்ற புனைப்பெயரைப் பெற்றது. இது முகவுரையில் "சோசலிஸ்ட்," "மதச்சார்பற்ற," மற்றும் "ஒருமைப்பாடு" ஆகியவற்றைச் சேர்த்தது, குடிமக்களுக்கான அடிப்படைக் கடமைகளை அறிமுகப்படுத்தியது, மேலும் உயர் நீதிமன்றங்கள் மற்றும் உச்ச நீதிமன்றத்தின் நீதித்துறை மறுஆய்வு அதிகாரத்தைக் குறைத்தது. இந்த திருத்தம் பாராளுமன்ற மேலாதிக்கத்தை நிறுவுவதை நோக்கமாகக் கொண்டது.' },
    { year: 1978, title: '44வது திருத்தம்', description: '42வது திருத்தத்தின் பல சர்ச்சைக்குரிய விதிகளை மாற்றியமைக்க இந்தத் திருத்தம் இயற்றப்பட்டது. இது உச்ச நீதிமன்றம் மற்றும் உயர் நீதிமன்றங்களின் அதிகார வரம்பை மீட்டெடுத்தது மற்றும் தேசிய அவசரநிலையை அறிவிப்பதற்காக "உள்நாட்டு குழப்பம்" என்ற சொல்லை "ஆயுதக் கிளர்ச்சி" என்று மாற்றியது. முக்கியமாக, இது சொத்துரிமையை அடிப்படை உரிமைகள் பட்டியலிலிருந்து நீக்கி, பிரிவு 300-A இன் கீழ் சட்டப்பூர்வ உரிமையாக மாற்றியது.' },
    { year: 1985, title: '52வது திருத்தம் (கட்சித் தாவல் தடைச் சட்டம்)', description: 'அரசியல் கட்சித் தாவல்களை எதிர்த்துப் போராட, இந்தத் திருத்தம் அரசியலமைப்பில் பத்தாவது அட்டவணையைச் சேர்த்தது. இது ஒரு சட்டமன்றத்தின் தலைமை அதிகாரி, சபையின் வேறு எந்த உறுப்பினரின் மனுவின் அடிப்படையில் கட்சித் தாவல் காரணமாக சட்டமன்ற உறுப்பினர்களை தகுதி நீக்கம் செய்யும் செயல்முறையை அமைக்கிறது. தலைமை அதிகாரியின் முடிவு ஆரம்பத்தில் நீதித்துறை மறுஆய்விலிருந்து விலக்கு அளிக்கப்பட்டது, இருப்பினும் இது பின்னர் ரத்து செய்யப்பட்டது.' },
    { year: 2002, title: '86வது திருத்தம்', description: 'இந்தத் திருத்தம் அரசியலமைப்பில் பிரிவு 21-A ஐ அறிமுகப்படுத்தியது, ஆறு முதல் பதினான்கு வயதுக்குட்பட்ட அனைத்து குழந்தைகளுக்கும் இலவச மற்றும் கட்டாயக் கல்வியை அடிப்படை உரிமையாக்கியது. இது பிரிவு 45 (DPSP)-ஐயும் மாற்றியமைத்தது, ஆறு வயது முடியும் வரை அனைத்து குழந்தைகளுக்கும் ஆரம்பகால குழந்தைப் பராமரிப்பு மற்றும் கல்வியை வழங்க மாநிலத்திற்கு உத்தரவிட்டது, மேலும் கல்வி வாய்ப்புகளை வழங்குவதற்காக பிரிவு 51-A இன் கீழ் ஒரு புதிய அடிப்படைக் கடமையைச் சேர்த்தது.' },
    { year: 2019, title: 'பிரிவு 370 ரத்து', description: 'ஒரு ஜனாதிபதி உத்தரவின் மூலம், அரசியலமைப்பின் 370 வது பிரிவின் கீழ் ஜம்மு மற்றும் காஷ்மீருக்கு வழங்கப்பட்ட சிறப்பு அந்தஸ்து செயலிழக்கப்பட்டது. இந்த நடவடிக்கை மாநிலத்தை இந்திய ஒன்றியத்துடன் முழுமையாக ஒருங்கிணைத்தது, முழு இந்திய அரசியலமைப்பையும் பொருந்தச் செய்தது. அதே நேரத்தில், ஜம்மு மற்றும் காஷ்மீர் மாநிலம் ஜம்மு & காஷ்மீர் மற்றும் லடாக் என இரண்டு யூனியன் பிரதேசங்களாகப் பிரிக்கப்பட்டது.' },
];

const taConstitutionParts: ConstitutionPart[] = [
    {
        id: 'பகுதி I',
        title: 'யூனியன் மற்றும் அதன் பிரதேசம்',
        articles: 'பிரிவுகள் 1-4',
        description: 'யூனியனின் பெயர் மற்றும் பிரதேசம், புதிய மாநிலங்களின் சேர்க்கை மற்றும் தற்போதுள்ள மாநிலங்களை உருவாக்குதல் அல்லது மாற்றுதல் ஆகியவற்றை உள்ளடக்கியது.',
        detailedArticles: [
            { article: 'பிரிவு 1', description: 'இந்தியாவை, அதாவது பாரதத்தை, மாநிலங்களின் யூனியனாக வரையறுக்கிறது. மாநிலங்கள் மற்றும் யூனியன் பிரதேசங்களின் பிரதேசங்களை உள்ளடக்கிய இந்தியாவின் பிரதேசத்தைக் குறிப்பிடுகிறது.' },
            { article: 'பிரிவு 2', description: 'பாராளுமன்றத்திற்கு யூனியனில் புதிய மாநிலங்களைச் சேர்க்க அல்லது நிறுவ, அது பொருத்தமானதாகக் கருதும் விதிமுறைகள் மற்றும் நிபந்தனைகளின் பேரில் அதிகாரம் அளிக்கிறது.' },
            { article: 'பிரிவு 3', description: 'பாராளுமன்றத்திற்கு ஒரு புதிய மாநிலத்தை உருவாக்க, எந்த மாநிலத்தின் பகுதியையும் அதிகரிக்க அல்லது குறைக்க, அதன் எல்லைகளை மாற்ற அல்லது அதன் பெயரை மாற்ற அதிகாரம் அளிக்கிறது.' },
            { article: 'பிரிவு 4', description: 'பிரிவு 2 மற்றும் 3-ன் கீழ் செய்யப்பட்ட சட்டங்கள், பிரிவு 368-ன் கீழ் அரசியலமைப்பின் திருத்தங்களாகக் கருதப்படாது என்பதைத் தெளிவுபடுத்துகிறது.' }
        ]
    },
    {
        id: 'பகுதி II',
        title: 'குடியுரிமை',
        articles: 'பிரிவுகள் 5-11',
        description: 'அரசியலமைப்பு தொடங்கியவுடன் குடியுரிமையை விவரிக்கிறது மற்றும் அதை ஒழுங்குபடுத்துவதற்கான அதிகாரத்தை பாராளுமன்றத்திற்கு வழங்குகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 5', description: 'இந்தியாவில் வசிப்பிடத்தின் அடிப்படையில் அரசியலமைப்பு தொடங்கியவுடன் மக்களுக்கான குடியுரிமையை தீர்மானிக்கிறது.' },
            { article: 'பிரிவு 6', description: 'பாகிஸ்தானில் இருந்து இந்தியாவிற்கு குடிபெயர்ந்த நபர்களுக்கு குடியுரிமை உரிமைகளை வழங்குகிறது.' },
            { article: 'பிரிவு 7', description: 'பாகிஸ்தானுக்குச் சென்று பின்னர் இந்தியாவிற்குத் திரும்பிய சில குடியேறியவர்களுக்கான குடியுரிமை உரிமைகளைக் குறிப்பிடுகிறது.' },
            { article: 'பிரிவு 8', description: 'இந்தியாவிற்கு வெளியே வசிக்கும் இந்திய வம்சாவளியைச் சேர்ந்த நபர்களுக்கு குடியுரிமை உரிமைகளை வழங்குகிறது.' },
            { article: 'பிரிவு 9', description: 'ஒரு வெளிநாட்டு நாட்டின் குடியுரிமையை தானாக முன்வந்து பெறும் ஒரு நபர் இந்தியாவின் குடிமகனாக இருக்க மாட்டார் என்று கூறுகிறது.' },
            { article: 'பிரிவு 10', description: 'பாராளுமன்றம் இயற்றும் சட்டங்களுக்கு உட்பட்டு குடியுரிமை உரிமைகள் தொடர்வதை உறுதி செய்கிறது.' },
            { article: 'பிரிவு 11', description: 'குடியுரிமை பெறுதல் மற்றும் நிறுத்துதல் தொடர்பாக எந்தவொரு ஏற்பாட்டையும் செய்ய பாராளுமன்றத்திற்கு அதிகாரம் அளிக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி III',
        title: 'அடிப்படை உரிமைகள்',
        articles: 'பிரிவுகள் 12-35',
        description: 'சமத்துவம், சுதந்திரம் மற்றும் சுரண்டலுக்கு எதிரான பாதுகாப்பு உள்ளிட்ட அடிப்படை உரிமைகளை உறுதி செய்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 12', description: '"அரசு" என்ற சொல்லை இந்திய அரசு மற்றும் பாராளுமன்றம், மாநில அரசுகள் மற்றும் அனைத்து உள்ளூர் அல்லது பிற அதிகாரிகளையும் உள்ளடக்கியதாக வரையறுக்கிறது.' },
            { article: 'பிரிவு 13', description: 'அடிப்படை உரிமைகளுக்கு முரணான அல்லது அவமதிக்கும் சட்டங்கள் செல்லாது என்று அறிவிக்கிறது.' },
            { article: 'பிரிவு 14', description: 'இந்தியாவின் எல்லைக்குள் உள்ள ஒவ்வொரு நபருக்கும் சட்டத்தின் முன் சமத்துவத்தையும், சட்டங்களின் சமமான பாதுகாப்பையும் உறுதி செய்கிறது.' },
            { article: 'பிரிவு 15', description: 'மதம், இனம், சாதி, பாலினம் அல்லது பிறந்த இடம் ஆகியவற்றின் அடிப்படையில் மட்டுமே எந்தவொரு குடிமகனுக்கும் எதிராக அரசு பாகுபாடு காட்டுவதைத் தடுக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி IV',
        title: 'அரசின் வழிகாட்டு நெறிமுறைகள்',
        articles: 'பிரிவுகள் 36-51',
        description: 'ஒரு சமூக மற்றும் பொருளாதார ஜனநாயகத்தை நிறுவுவதற்கான வழிகாட்டுதல்களைக் கொண்டுள்ளது. இவை நீதிமன்றங்களால் செயல்படுத்த முடியாதவை.',
        detailedArticles: [
            { article: 'பிரிவு 36', description: 'இந்த பகுதியின் நோக்கங்களுக்காக "அரசு" என்பதை வரையறுக்கிறது, பிரிவு 12-ஐப் போன்றது.' },
            { article: 'பிரிவு 37', description: 'இந்த பகுதியின் விதிகள் எந்த நீதிமன்றத்தாலும் செயல்படுத்தப்படாது, ஆனால் நாட்டின் நிர்வாகத்தில் அடிப்படையானவை என்று அறிவிக்கிறது.' },
            { article: 'பிரிவு 38', description: 'மக்களின் நலனை மேம்படுத்துவதற்காக ஒரு சமூக ஒழுங்கைப் பாதுகாக்க அரசுக்கு வழிகாட்டுகிறது.' },
            { article: 'பிரிவு 39', description: 'போதுமான வாழ்வாதாரங்கள் மற்றும் சம வேலைக்கு சம ஊதியம் போன்ற அரசு பின்பற்ற வேண்டிய கொள்கையின் சில கொள்கைகளை கோடிட்டுக் காட்டுகிறது.' }
        ]
    },
    {
        id: 'பகுதி IVA',
        title: 'அடிப்படைக் கடமைகள்',
        articles: 'பிரிவு 51A',
        description: 'அரசியலமைப்பை மதிப்பது மற்றும் நல்லிணக்கத்தை மேம்படுத்துவது போன்ற குடிமக்களின் அடிப்படைக் கடமைகளை பட்டியலிடுகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 51A', description: 'ஒவ்வொரு குடிமகனின் அடிப்படைக் கடமைகளையும் பட்டியலிடுகிறது, இதில் அரசியலமைப்புக்குக் கட்டுப்படுவது, சுதந்திரப் போராட்டத்தின் இலட்சியங்களை மதிப்பது மற்றும் சுற்றுச்சூழலைப் பாதுகாப்பது ஆகியவை அடங்கும்.' }
        ]
    },
    {
        id: 'பகுதி V',
        title: 'யூனியன்',
        articles: 'பிரிவுகள் 52–151',
        description: 'ஜனாதிபதி, பாராளுமன்றம் மற்றும் உச்ச நீதிமன்றம் உள்ளிட்ட யூனியன் அரசாங்கத்தின் கட்டமைப்பு மற்றும் அதிகாரங்களை விவரிக்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 52', description: 'இந்திய ஜனாதிபதி பதவியை நிறுவுகிறது.' },
            { article: 'பிரிவு 72', description: 'மன்னிப்பு, தண்டனைக் குறைப்பு, தண்டனை ஒத்திவைப்பு அல்லது தண்டனை மாற்றுவதற்கான அதிகாரத்தை ஜனாதிபதிக்கு வழங்குகிறது.' },
            { article: 'பிரிவு 79', description: 'பாராளுமன்றத்தின் அரசியலமைப்பிற்கான ஏற்பாடுகளைச் செய்கிறது, இதில் ஜனாதிபதி மற்றும் இரண்டு அவைகள் ( மக்களவை மற்றும் மாநிலங்களவை) உள்ளன.' },
            { article: 'பிரிவு 124', description: 'இந்திய உச்ச நீதிமன்றத்தின் ίδρυση మరియు அரசியலமைப்புடன் தொடர்புடையது.' }
        ]
    },
    {
        id: 'பகுதி VI',
        title: 'மாநிலங்கள்',
        articles: 'பிரிவுகள் 152–237',
        description: 'ஆளுநர், மாநில சட்டமன்றம் மற்றும் உயர் நீதிமன்றங்கள் உள்ளிட்ட மாநில அரசாங்கங்களுக்கான கட்டமைப்பை கோடிட்டுக் காட்டுகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 153', description: 'ஒவ்வொரு மாநிலத்திற்கும் ஆளுநர் பதவியை நிறுவுகிறது.' },
            { article: 'பிரிவு 161', description: 'மன்னிப்பு, தண்டனைக் குறைப்பு போன்றவற்றை வழங்குவதற்கான அதிகாரத்தை ஆளுநருக்கு வழங்குகிறது.' },
            { article: 'பிரிவு 168', description: 'மாநிலங்களில் சட்டமன்றங்களின் அரசியலமைப்பிற்கான ஏற்பாடுகளைச் செய்கிறது.' },
            { article: 'பிரிவு 214', description: 'ஒவ்வொரு மாநிலத்திற்கும் ஒரு உயர் நீதிமன்றம் இருக்க வேண்டும் என்று கூறுகிறது.' }
        ]
    },
    {
        id: 'பகுதி VII',
        title: 'முதல் அட்டவணையின் பி அட்டவணையில் உள்ள மாநிலங்கள்',
        articles: 'பிரிவு 238 (நீக்கப்பட்டது)',
        description: 'இந்த பகுதி 1956 இல் 7வது திருத்தச் சட்டத்தால் நீக்கப்பட்டது, இது மாநிலங்களை மறுசீரமைத்தது.',
        detailedArticles: [
            { article: 'பிரிவு 238', description: 'முதல் அட்டவணையின் பகுதி B இல் உள்ள மாநிலங்களுக்கு பகுதி VI இன் விதிகளைப் பயன்படுத்துவது தொடர்பான இந்த கட்டுரை, அரசியலமைப்பு (ஏழாவது திருத்தம்) சட்டம், 1956 ஆல் நீக்கப்பட்டது.' }
        ]
    },
    {
        id: 'பகுதி VIII',
        title: 'யூனியன் பிரதேசங்கள்',
        articles: 'பிரிவுகள் 239–242',
        description: 'ஒரு நிர்வாகி மூலம் ஜனாதிபதியால் யூனியன் பிரதேசங்களின் நிர்வாகத்தைக் குறிப்பிடுகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 239', description: 'ஒரு நிர்வாகி (துணை நிலை ஆளுநர் அல்லது தலைமை ஆணையர்) மூலம் செயல்படும் ஜனாதிபதியால் யூனியன் பிரதேசங்களின் நிர்வாகத்துடன் தொடர்புடையது.' },
            { article: 'பிரிவு 239AA', description: 'டெல்லி தொடர்பாக சிறப்பு ஏற்பாடுகளைக் கொண்டுள்ளது, அதை தேசிய தலைநகர் பிரதேசமாக நிறுவுகிறது.' }
        ]
    },
    {
        id: 'பகுதி IX',
        title: 'பஞ்சாயத்துகள்',
        articles: 'பிரிவுகள் 243–243O',
        description: 'பஞ்சாயத்து ராஜ் நிறுவனங்களுக்கு உள்ளூர் சுய-அரசாங்கத்தின் அலகுகளாக ஒரு அரசியலமைப்பு அடிப்படையை வழங்குகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 243A', description: 'ஒரு மாநிலத்தின் சட்டமன்றம் வழங்கக்கூடிய கிராம அளவில் அத்தகைய அதிகாரங்களைப் பயன்படுத்தவும், அத்தகைய செயல்பாடுகளைச் செய்யவும் கிராம சபைக்கு அதிகாரம் அளிக்கிறது.' },
            { article: 'பிரிவு 243G', description: 'பஞ்சாயத்துகளுக்கு அதிகாரங்கள், அதிகாரம் மற்றும் பொறுப்புகளை அளிக்கிறது, அவை சுய-அரசாங்கத்தின் நிறுவனங்களாக செயல்பட உதவுகிறது.' }
        ]
    },
    {
        id: 'பகுதி IXA',
        title: 'நகராட்சிகள்',
        articles: 'பிரிவுகள் 243P–243ZG',
        description: 'நகராட்சிகள் மூலம் நகர்ப்புற உள்ளூர் சுய-அரசாங்கத்திற்கான ஒரு கட்டமைப்பை வழங்குகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 243Q', description: 'மூன்று வகையான நகராட்சிகளின் அரசியலமைப்பிற்கான ஏற்பாடுகளைச் செய்கிறது: ஒரு இடைநிலை பகுதிக்கு ஒரு நகர் பஞ்சாயத்து, ஒரு சிறிய நகர்ப்புற பகுதிக்கு ஒரு நகராட்சி மன்றம், மற்றும் ஒரு பெரிய நகர்ப்புற பகுதிக்கு ஒரு மாநகராட்சி.' },
            { article: 'பிரிவு 243W', description: 'பொருளாதார மேம்பாடு மற்றும் சமூக நீதிக்கான திட்டங்களைத் தயாரிக்க நகராட்சிகளுக்கு அதிகாரங்கள் மற்றும் பொறுப்புகளை அளிக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி IXB',
        title: 'கூட்டுறவு சங்கங்கள்',
        articles: 'பிரிவுகள் 243ZH–243ZT',
        description: 'கூட்டுறவு சங்கங்களின் ίδρυση, ஒழுங்குமுறை மற்றும் கலைப்புடன் தொடர்புடையது.',
        detailedArticles: [
            { article: 'பிரிவு 243ZH', description: 'கூட்டுறவு சங்கங்கள் தொடர்பான பல்வேறு சொற்களை வரையறுக்கிறது.' },
            { article: 'பிரிவு 243ZJ', description: 'குழுவின் உறுப்பினர்கள் மற்றும் அதன் पदाधिकारियों संख्या மற்றும் பதவிக்காலத்தைக் குறிப்பிடுகிறது.' }
        ]
    },
    {
        id: 'பகுதி X',
        title: 'பட்டியலிடப்பட்ட மற்றும் பழங்குடிப் பகுதிகள்',
        articles: 'பிரிவுகள் 244–244A',
        description: 'பட்டியலிடப்பட்ட பகுதிகள் மற்றும் பழங்குடிப் பகுதிகளின் நிர்வாகத்திற்கான ஏற்பாடுகளைக் கொண்டுள்ளது.',
        detailedArticles: [
            { article: 'பிரிவு 244', description: 'பட்டியலிடப்பட்ட பகுதிகள் மற்றும் பழங்குடிப் பகுதிகளின் நிர்வாகத்திற்கான ஏற்பாடுகளைச் செய்கிறது, முறையே ஐந்தாவது மற்றும் ஆறாவது அட்டவணைகளின் விதிகள் பொருந்தும்.' },
            { article: 'பிரிவு 244A', description: 'அசாமில் சில பழங்குடிப் பகுதிகளை உள்ளடக்கிய ஒரு தன்னாட்சி மாநிலத்தை உருவாக்கவும், ஒரு உள்ளூர் சட்டமன்றம் அல்லது அமைச்சர்கள் குழுவை உருவாக்கவும் அனுமதிக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XI',
        title: 'யூனியன் மற்றும் மாநிலங்களுக்கு இடையிலான உறவுகள்',
        articles: 'பிரிவுகள் 245–263',
        description: 'யூனியன் மற்றும் மாநிலங்களுக்கு இடையிலான சட்டமன்ற, நிர்வாக மற்றும் நிதி உறவுகளை வரையறுக்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 245', description: 'பாராளுமன்றம் மற்றும் மாநிலங்களின் சட்டமன்றங்களால் இயற்றப்பட்ட சட்டங்களின் அளவை வரையறுக்கிறது.' },
            { article: 'பிரிவு 254', description: 'பாராளுமன்றம் இயற்றிய சட்டங்களுக்கும், மாநிலங்களின் சட்டமன்றங்கள் இயற்றிய சட்டங்களுக்கும் இடையிலான முரண்பாடுகளைக் கையாள்கிறது, யூனியன் சட்டத்தின் மேலாதிக்கத்தை நிறுவுகிறது.' },
            { article: 'பிரிவு 262', description: 'மாநிலங்களுக்கு இடையிலான ஆறுகள் அல்லது ஆற்றுப் பள்ளத்தாக்குகளின் நீர் தொடர்பான споров தீர்ப்புக்கான ஏற்பாடுகளைச் செய்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XII',
        title: 'நிதி, சொத்து, ஒப்பந்தங்கள் மற்றும் வழக்குகள்',
        articles: 'பிரிவுகள் 264–300A',
        description: 'அரசாங்கத்துடன் தொடர்புடைய நிதி, கடன், சொத்து, ஒப்பந்தங்கள், உரிமைகள் மற்றும் வழக்குகள் தொடர்பான விஷயங்களை உள்ளடக்கியது.',
        detailedArticles: [
            { article: 'பிரிவு 265', description: 'சட்டத்தின் அதிகாரமின்றி எந்த வரியும் விதிக்கப்படவோ அல்லது வசூலிக்கப்படவோ கூடாது என்று கட்டளையிடுகிறது.' },
            { article: 'பிரிவு 280', description: 'யூனியன் மற்றும் மாநிலங்களுக்கு இடையில் வருவாய் விநியோகத்தை பரிந்துரைக்க ஒரு நிதி ஆணையத்தை ίδρυση செய்வதற்கான ஏற்பாடுகளைச் செய்கிறது.' },
            { article: 'பிரிவு 300A', description: 'எந்தவொரு நபரும் சட்டத்தின் அதிகாரமின்றி தனது சொத்திலிருந்து वंचितப்பட மாட்டார் என்று கூறுகிறது. இது அடிப்படை உரிமைகளிலிருந்து மாற்றப்பட்டது.' }
        ]
    },
    {
        id: 'பகுதி XIII',
        title: 'இந்தியாவின் எல்லைக்குள் வர்த்தகம், வணிகம் மற்றும் போக்குவரத்து',
        articles: 'பிரிவுகள் 301–307',
        description: 'இந்தியாவின் முழுப் பகுதி முழுவதும் வர்த்தகம், வணிகம் மற்றும் போக்குவரத்தின் சுதந்திரத்தை உறுதி செய்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 301', description: 'இந்தியாவின் முழுப் பகுதி முழுவதும் வர்த்தகம், வணிகம் மற்றும் போக்குவரத்தின் சுதந்திரத்தை உறுதி செய்கிறது, இந்த பகுதியின் பிற விதிகளுக்கு உட்பட்டு.' },
            { article: 'பிரிவு 302', description: 'பொது நலனில் வர்த்தகம், வணிகம் மற்றும் போக்குவரத்தின் மீது கட்டுப்பாடுகளை விதிக்க பாராளுமன்றத்திற்கு அதிகாரம் அளிக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XIV',
        title: 'யூனியன் மற்றும் மாநிலங்களின் கீழ் சேவைகள்',
        articles: 'பிரிவுகள் 308–323',
        description: 'யூனியன் மற்றும் மாநிலங்களுக்கான பொது சேவை ஆணையங்கள் உள்ளிட்ட பொது சேவைகளுடன் தொடர்புடையது.',
        detailedArticles: [
            { article: 'பிரிவு 311', description: 'சிவில் சேவகர்களுக்கு தன்னிச்சையான பணிநீக்கம், తొలగింపు அல்லது पदावनतिக்கு எதிராக பாதுகாப்பு அளிக்கிறது.' },
            { article: 'பிரிவு 315', description: 'யூனியனுக்கான ஒரு பொது சேவை ஆணையம் மற்றும் ஒவ்வொரு மாநிலத்திற்கும் ஒரு பொது சேவை ஆணையத்தை ίδρυση செய்வதற்கான ஏற்பாடுகளைச் செய்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XIVA',
        title: 'தீர்ப்பாயங்கள்',
        articles: 'பிரிவுகள் 323A–323B',
        description: 'பாராளுமன்றம் மற்றும் மாநில சட்டமன்றங்களுக்கு குறிப்பிட்ட споров தீர்ப்பாயங்களை ίδρυση செய்ய அதிகாரம் அளிக்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 323A', description: 'பொது சேவைகளுக்கு நியமிக்கப்பட்ட நபர்களின் ஆட்சேர்ப்பு மற்றும் சேவை நிபந்தனைகள் தொடர்பான споров தீர்ப்புக்கான ஏற்பாடுகளைச் செய்ய பாராளுமன்றத்தை அனுமதிக்கிறது.' },
            { article: 'பிரிவு 323B', description: 'வரி விதிப்பு மற்றும் அந்நிய செலாவணி போன்ற பிற விஷயங்களுக்கான தீர்ப்பாயங்களை ίδρυση செய்ய பொருத்தமான சட்டமன்றத்திற்கு அதிகாரம் அளிக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XV',
        title: 'தேர்தல்கள்',
        articles: 'பிரிவுகள் 324–329A',
        description: 'சுதந்திரமான மற்றும் நியாயமான தேர்தல்களை உறுதி செய்ய ஒரு சுயாதீனமான தேர்தல் ஆணையத்திற்கான ஏற்பாடுகளைச் செய்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 324', description: 'ஒரு தேர்தல் ஆணையத்தில் தேர்தல்களின் மேற்பார்வை, வழிகாட்டுதல் மற்றும் கட்டுப்பாட்டை அளிக்கிறது.' },
            { article: 'பிரிவு 326', description: 'மக்கள் சபை மற்றும் மாநிலங்களின் சட்டமன்றங்களுக்கான தேர்தல்கள் வயது வந்தோர் வாக்குரிமையின் அடிப்படையில் இருக்க வேண்டும் என்பதற்கான ஏற்பாடுகளைச் செய்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XVI',
        title: 'சில வகுப்புகள் தொடர்பான சிறப்பு ஏற்பாடுகள்',
        articles: 'பிரிவுகள் 330–342',
        description: 'பட்டியலிடப்பட்ட சாதிகள், பட்டியலிடப்பட்ட பழங்குடியினர் மற்றும் ஆங்கிலோ-இந்தியர்களுக்கான இட ஒதுக்கீட்டிற்கான சிறப்பு ஏற்பாடுகளைக் கொண்டுள்ளது.',
        detailedArticles: [
            { article: 'பிரிவு 330', description: 'மக்கள் சபையில் (மக்களவை) பட்டியலிடப்பட்ட சாதிகள் மற்றும் பட்டியலிடப்பட்ட பழங்குடியினருக்கான இட ஒதுக்கீட்டிற்கான ஏற்பாடுகளைச் செய்கிறது.' },
            { article: 'பிரிவு 338', description: 'பட்டியலிடப்பட்ட சாதிகளின் நலன்களைப் பாதுகாக்க தேசிய பட்டியலிடப்பட்ட சாதிகள் ஆணையத்தை நிறுவுகிறது.' }
        ]
    },
    {
        id: 'பகுதி XVII',
        title: 'அதிகாரப்பூர்வ மொழி',
        articles: 'பிரிவுகள் 343–351',
        description: 'யூனியனின் அதிகாரப்பூர்வ மொழி, பிராந்திய மொழிகள் மற்றும் நீதித்துறையின் மொழியைக் குறிப்பிடுகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 343', description: 'தேவநாகரி எழுத்துருவில் இந்தியை யூனியனின் அதிகாரப்பூர்வ மொழியாகவும், அரசியலமைப்பு தொடங்கியதிலிருந்து 15 வருட காலத்திற்கு ஆங்கிலத்தை ಸಹ-அதிகாரப்பூர்வ மொழியாகவும் அறிவிக்கிறது.' },
            { article: 'பிரிவு 351', description: 'இந்தி மொழியின் பரவலை ஊக்குவிக்க யூனியனுக்கு வழிகாட்டுகிறது.' }
        ]
    },
    {
        id: 'பகுதி XVIII',
        title: 'அவசரகால ஏற்பாடுகள்',
        articles: 'பிரிவுகள் 352–360',
        description: 'தேசிய அவசரநிலை, மாநில அவசரநிலை (ஜனாதிபதி ஆட்சி) மற்றும் நிதி அவசரநிலைக்கான ஏற்பாடுகளை விவரிக்கிறது.',
        detailedArticles: [
            { article: 'பிரிவு 352', description: 'போர், வெளிப்புற ஆக்கிரமிப்பு அல்லது ஆயுதக் கிளர்ச்சியின் அடிப்படையில் தேசிய அவசரநிலையை அறிவிக்க ஜனாதிபதியை அனுமதிக்கிறது.' },
            { article: 'பிரிவு 356', description: 'அரசியலமைப்பு இயந்திரம் தோல்வியுற்றால் ஒரு மாநிலத்தில் ஜனாதிபதி ஆட்சியை ಹೇರಲು ஜனாதிபதிக்கு அதிகாரம் அளிக்கிறது.' },
            { article: 'பிரிவு 360', description: 'இந்தியாவின் நிதி ஸ்திரத்தன்மைக்கு அச்சுறுத்தல் ஏற்பட்டால் நிதி அவசரநிலையை அறிவிப்பதற்கான ஏற்பாடுகளைச் செய்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XIX',
        title: 'இதர',
        articles: 'பிரிவுகள் 361–367',
        description: 'ஜனாதிபதி மற்றும் ஆளுநர்களுக்கான பாதுகாப்பு போன்ற இதர ஏற்பாடுகளை உள்ளடக்கியது.',
        detailedArticles: [
            { article: 'பிரிவு 361', description: 'ஜனாதிபதி மற்றும் ஆளுநர்களுக்கு அவர்களின் பதவிக் காலத்தில் குற்றவியல் நடவடிக்கைகளிலிருந்து சட்டப் பாதுகாப்பு அளிக்கிறது.' }
        ]
    },
    {
        id: 'பகுதி XX',
        title: 'அரசியலமைப்பின் திருத்தம்',
        articles: 'பிரிவு 368',
        description: 'வளைந்து கொடுக்கும் தன்மை மற்றும் விறைப்புத்தன்மையை சமநிலைப்படுத்தி, அரசியலமைப்பைத் திருத்துவதற்கான நடைமுறையை கோடிட்டுக் காட்டுகிறது.',
        detailedArticles: [
            { article: 'பிரிவு 368', description: 'அரசியலமைப்பைத் திருத்த பாராளுமன்றத்திற்கு அதிகாரம் அளிக்கிறது மற்றும் அதற்கான நடைமுறையை నిర్దేశిస్తుంది, இதற்கு ஒரு சிறப்புப் பெரும்பான்மை தேவை.' }
        ]
    },
    {
        id: 'பகுதி XXI',
        title: 'தற்காலிக, இடைநிலை மற்றும் சிறப்பு ஏற்பாடுகள்',
        articles: 'பிரிவுகள் 369–392',
        description: 'சில மாநிலங்களுக்கான தற்காலிக, இடைநிலை மற்றும் சிறப்பு ஏற்பாடுகளைக் கொண்டுள்ளது.',
        detailedArticles: [
            { article: 'பிரிவு 370', description: 'ஜம்மு மற்றும் காஷ்மீருக்கு சிறப்பு தன்னாட்சி அந்தஸ்து வழங்கப்பட்டது. (அதன் செயல்பாட்டுத் திறன் 2019 இல் மாற்றப்பட்டது).' }
        ]
    },
    {
        id: 'பகுதி XXII',
        title: 'குறுகிய தலைப்பு, தொடக்கம், இந்தியில் அதிகாரப்பூர்வ உரை மற்றும் ரத்துசெய்தல்',
        articles: 'பிரிவுகள் 393–395',
        description: 'அரசியலமைப்பின் குறுகிய தலைப்பு, அதன் தொடக்கத் தேதி மற்றும் முந்தைய சட்டங்களை ரத்துசெய்தல் ஆகியவற்றை உள்ளடக்கியது.',
        detailedArticles: [
            { article: 'பிரிவு 393', description: 'இந்த அரசியலமைப்பை "இந்தியாவின் அரசியலமைப்பு" என்று அழைக்கலாம் என்று கூறுகிறது.' },
            { article: 'பிரிவு 395', description: 'இந்திய சுதந்திரச் சட்டம், 1947, மற்றும் இந்திய அரசாங்கச் சட்டம், 1935 ஆகியவற்றை ரத்துசெய்கிறது.' }
        ]
    },
];

const ta: TranslationSet = {
    authPage: {
        title: 'நியாயசஹாயக்',
    },
    authForm: {
        welcomeBack: 'மீண்டும் வருக',
        signInToContinue: 'உங்கள் மெய்நிகர் நீதிமன்ற அறைக்குத் தொடர உள்நுழையவும்.',
        usernameLabel: 'பயனர்பெயர்',
        usernamePlaceholder: 'உங்கள்_பயனர்பெயர்',
        passwordLabel: 'கடவுச்சொல்',
        passwordPlaceholder: '••••••••',
        signInButton: 'உள்நுழையவும்',
        orContinueWith: 'அல்லது இதனுடன் தொடரவும்',
        googleButton: 'கூகிள்',
        createAccount: 'ஒரு கணக்கை உருவாக்கவும்',
        usePhoneOrGoogle: 'தொடங்குவதற்கு உங்கள் தொலைபேசி எண் அல்லது கூகிளைப் பயன்படுத்தவும்.',
        phoneLabel: 'தொலைபேசி எண்',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'OTP அனுப்பவும்',
        verifyOtpButton: 'OTP ஐ சரிபார்த்து பதிவுபெறுக',
        signInTab: "உள்நுழையவும்",
        signUpTab: "பதிவுபெறுக",
        signInFailed: "உள்நுழைவு தோல்வியடைந்தது",
        invalidCredentials: "தவறான பயனர்பெயர் அல்லது கடவுச்சொல்.",
        noAccount: "கணக்கு எதுவும் கிடைக்கவில்லை. தயவுசெய்து பதிவுபெறுக.",
        otpSent: "OTP அனுப்பப்பட்டது",
        otpSentTo: "ஒரு OTP {phone} க்கு அனுப்பப்பட்டுள்ளது.",
    },
    setupProfilePage: {
        title: 'நியாயசஹாயக்',
    },
    setupProfileForm: {
        oneLastStep: 'ஒரு கடைசி படி',
        createUsernamePassword: 'உங்கள் கணக்கிற்கு ஒரு பயனர்பெயர் மற்றும் கடவுச்சொல்லை உருவாக்கவும்.',
        usernameLabel: 'பயனர்பெயர்',
        usernamePlaceholder: 'உங்கள்_பயனர்பெயர்',
        passwordLabel: 'கடவுச்சொல்',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'சுயவிவரத்தை பூர்த்தி செய்து தொடரவும்',
        genderLabel: 'பாலினம்',
        genderPlaceholder: 'உங்கள் பாலினத்தைத் தேர்ந்தெடுக்கவும்',
    },
    selectLanguagePage: {
        title: 'நியாயசஹாயக்',
    },
    languageSelectorForm: {
        selectYourLanguage: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
        choosePreferredLanguage: 'பயன்பாட்டு இடைமுகத்திற்கு நீங்கள் விரும்பும் மொழியைத் தேர்வுசெய்க.',
        languageLabel: 'மொழி',
        selectLanguagePlaceholder: 'ஒரு மொழியைத் தேர்ந்தெடுக்கவும்',
        goToDashboardButton: 'டாஷ்போர்டுக்குச் செல்லவும்',
    },
    dashboard: {
        nav: {
            courtroom: "நீதிமன்றம்",
            constitutionGuide: "அரசியலமைப்பு வழிகாட்டி",
            constitutionExplorer: "அரசியலமைப்பு எக்ஸ்ப்ளோரர்",
            aiPerformanceAnalytics: "AI செயல்திறன் பகுப்பாய்வு",
            nearbyCourts: "அருகிலுள்ள நீதிமன்றங்கள்",
            courtGuide: "நீதிமன்ற வழிகாட்டி",
            legalLegends: "சட்ட மேதைகள்",
            settings: "அமைப்புகள் & இணக்கம்",
        },
        toggleMenu: "மெனுவை மாற்று",
        nyayaSahayak: "நியாயசஹாயக்",
    },
    myAccountDialog: {
        myAccount: "எனது கணக்கு",
        manageDetails: "உங்கள் கணக்கு விவரங்களை இங்கே காணலாம் மற்றும் நிர்வகிக்கலாம்.",
        profileTab: "சுயவிவரம்",
        changePasswordTab: "கடவுச்சொல்லை மாற்று",
        resetPasswordTab: "கடவுச்சொல்லை மீட்டமை",
        uploadAvatarHint: "பதிவேற்று",
        avatarUpdated: "சுயவிவரப் படம் புதுப்பிக்கப்பட்டது",
        newAvatarSaved: "உங்கள் புதிய சுயவிவரப் படம் சேமிக்கப்பட்டது.",
        invalidFile: "தவறான கோப்பு",
        selectValidImage: "தயவுசெய்து ஒரு சரியான படக் கோப்பைத் தேர்ந்தெடுக்கவும் (PNG, JPG).",
        usernameLabel: "பயனர்பெயர்",
        phoneLabel: "தொலைபேசி",
        emailLabel: "மின்னஞ்சல்",
        genderLabel: "பாலினம்",
        selectGenderPlaceholder: "பாலினத்தைத் தேர்ந்தெடுக்கவும்",
        male: "ஆண்",
        female: "பெண்",
        languageLabel: "மொழி",
        languageUpdated: "மொழி புதுப்பிக்கப்பட்டது",
        languageChanged: "இடைமுக மொழி மாற்றப்பட்டுள்ளது.",
        genderUpdated: "பாலினம் புதுப்பிக்கப்பட்டது",
        genderSaved: "உங்கள் பாலினம் சேமிக்கப்பட்டுள்ளது.",
        profileUpdated: "சுயவிவரம் புதுப்பிக்கப்பட்டது",
        detailsSaved: "உங்கள் விவரங்கள் சேமிக்கப்பட்டன.",
        editProfileButton: "சுயவிவரத்தைத் திருத்து",
        cancelButton: "ரத்துசெய்",
        saveButton: "சேமி",
        oldPasswordLabel: "பழைய கடவுச்சொல்",
        newPasswordLabel: "புதிய கடவுச்சொல்",
        confirmPasswordLabel: "புதிய கடவுச்சொல்லை உறுதிப்படுத்தவும்",
        changePasswordButton: "கடவுச்சொல்லை மாற்று",
        passwordChangedSuccess: "கடவுச்சொல் வெற்றிகரமாக மாற்றப்பட்டது.",
        incorrectOldPassword: "தவறான பழைய கடவுச்சொல்.",
        error: "பிழை",
        couldNotFindUserData: "பயனர் தரவைக் கண்டுபிடிக்க முடியவில்லை.",
        phoneNumberLabel: "தொலைபேசி எண்",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "புதிய கடவுச்சொல் குறைந்தது 8 எழுத்துகள் கொண்டதாக இருக்க வேண்டும்.",
        otpSent: "OTP அனுப்பப்பட்டது",
        otpSentToPhone: "உங்கள் தொலைபேசிக்கு ஒரு OTP அனுப்பப்பட்டுள்ளது.",
        passwordResetSuccess: "கடவுச்சொல் வெற்றிகரமாக மீட்டமைக்கப்பட்டுள்ளது.",
        phoneMismatch: "தொலைபேசி எண் கணக்குடன் பொருந்தவில்லை.",
        couldNotReset: "கடவுச்சொல்லை மீட்டமைக்க முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
        sendOtpButton: "OTP அனுப்பவும்",
        resetAndVerifyButton: "மீட்டமைத்து சரிபார்க்கவும்",
        signOutButton: "வெளியேறு",
    },
    courtroomSim: {
        title: "நீதிமன்றக் காட்சி",
        description: "உடல் மொழி பகுப்பாய்விற்கான உங்கள் நேரடி வெப்கேம் ஊட்டம்.",
        trialPaused: "விசாரணை இடைநிறுத்தப்பட்டது",
        cameraAccessDenied: "கேமரா அணுகல் மறுக்கப்பட்டது",
        enableCamera: "இந்த அம்சத்தைப் பயன்படுத்த உங்கள் உலாவி அமைப்புகளில் கேமரா அனுமதிகளை இயக்கவும்.",
        evidenceScreenTitle: "டிஜிட்டல் சான்றுகள் திரை",
        evidenceScreenDescription: "சான்றுகளை இங்கே மதிப்பாய்வு செய்து சமர்ப்பிக்கவும். தொடர்புகொள்ள கட்டுப்பாடுகளைப் பயன்படுத்தவும்.",
        firTab: "முதல் தகவல் அறிக்கை",
        chargeSheetTab: "குற்றப்பத்திரிகை",
        forensicReportTab: "தடயவியல் அறிக்கை",
        firTitle: "முதல் தகவல் அறிக்கை",
        firDescription: "AI சாத்தியமான தொடர்புடைய உட்பிரிவுகளை முன்னிலைப்படுத்தியுள்ளது.",
        imageEvidenceTitle: "பட சான்று: குற்றக் காட்சி",
        imageEvidenceDescription: "பான் செய்ய இழுக்கவும், பெரிதாக்க உருட்டவும்.",
        videoForensicsTitle: "காணொளி தடயவியல்: சிசிடிவி காட்சிகள்",
        videoForensicsDescription: "நேரக்கோட்டில் செல்ல ஸ்க்ரப்பரைப் பயன்படுத்தவும்.",
        videoPlaceholder: "காணொளி பிளேயர் ஒதுக்கிடம்",
        livePerformanceTitle: "நேரடி செயல்திறன் & கட்டுப்பாடுகள்",
        livePerformanceDescriptionRunning: " உருவகப்படுத்துதல் இயங்குகிறது.",
        livePerformanceDescriptionPaused: "நேரடி கருத்தைப் பெற விசாரணையைத் தொடங்கவும்.",
        voiceMetrics: "குரல் மெட்ரிக்குகள்",
        bodyLanguage: "உடல் மொழி",
        goodPosture: "நல்ல தோரணை",
        slouching: "கூனல்",
        calmGestures: "அமைதியான சைகைகள்",
        fidgeting: "ஓயாதிருத்தல்",
        objectionAccuracy: "ஆட்சேபனை துல்லியம்",
        success: "வெற்றி",
        lastFailed: "கடைசியாக தோல்வியடைந்தது",
        raiseObjection: "ஆட்சேபனையை எழுப்புங்கள்",
        trialNotActive: "விசாரணை செயலில் இல்லை",
        pleaseStartTrial: "ஆட்சேபனையை எழுப்ப விசாரணையைத் தொடங்கவும்.",
        cameraAccessRequired: "கேமரா அணுகல் தேவை",
        grantCameraAccess: "தொடர கேமரா அணுகலை வழங்கவும்.",
        simulationPaused: "உருவகப்படுத்துதல் இடைநிறுத்தப்பட்டுள்ளது.",
        endTrialButton: "விசாரணையை முடி",
        startTrialButton: "விசாரணையைத் தொடங்கு",
    },
    constitutionExplorer: {
        timelineTitle: "அரசியலமைப்பு காலவரிசை",
        timelineDescription: "அரசியலமைப்பு விளக்கங்கள் எவ்வாறு உருவாகியுள்ளன என்பதைக் காண ஸ்லைடு செய்யவும் அல்லது ஒரு ஐகானைக் கிளிக் செய்யவும்.",
        viewEventForYear: "இதற்கான நிகழ்வைக் காண்க",
        diffToolTitle: "திருத்த வேறுபாட்டுக் கருவி",
        diffToolDescription: "திருத்தங்களால் அது எவ்வாறு மாற்றப்பட்டது என்பதைக் காண ஒரு கட்டுரையைத் தேர்ந்தெடுக்கவும்.",
        selectArticlePlaceholder: "ஒரு கட்டுரையைத் தேர்ந்தெடுக்கவும்...",
        amendedArticlesLabel: "திருத்தப்பட்ட கட்டுரைகள்",
        inlineViewLabel: "இன்லைன் காட்சி",
        inlineComparisonTitle: "இன்லைன் ஒப்பீடு",
        originalTextTitle: "அசல் உரை",
        modifiedTextTitle: "மாற்றப்பட்ட உரை",
        pleaseSelectArticle: "ஒப்பீட்டைக் காண ஒரு கட்டுரையைத் தேர்ந்தெடுக்கவும்.",
        summarizerTitle: "AI கட்டுரை சுருக்கி",
        summarizerDescription: "எந்தவொரு அரசியலமைப்பு கட்டுரையினதும் விரைவான, கட்டமைக்கப்பட்ட சுருக்கத்தைப் பெறுங்கள்.",
        articleNumberLabel: "கட்டுரை எண்",
        articleNumberPlaceholder: "எ.கா., 21",
        generateSummaryButton: "சுருக்கத்தை உருவாக்கு",
        anErrorOccurred: "ஒரு பிழை ஏற்பட்டது",
        failedToGenerateSummary: "சுருக்கத்தை உருவாக்கத் தவறிவிட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
        summaryAccordionTitle: "கட்டுரை {articleNumber} சுருக்கம்",
        rightsInvolved: "சம்பந்தப்பட்ட உரிமைகள்",
        keyJudgments: "முக்கிய தீர்ப்புகள்",
        amendments: "திருத்தங்கள்",
        limitationsAndExceptions: "வரம்புகள் & விதிவிலக்குகள்",
        downloadSummaryButton: "சுருக்கத்தைப் பதிவிறக்கவும்",
        downloadInitiated: "பதிவிறக்கம் தொடங்கப்பட்டது",
        downloadInfo: "சுருக்கத் தரவிற்காக கன்சோலைச் சரிபார்க்கவும். PDF உருவாக்கம் இங்கே இணைக்கப்படலாம்.",
        timelineEvents: taTimelineEvents,
    },
    constitutionGuide: {
        title: 'இந்திய அரசியலமைப்பு வழிகாட்டி',
        description: 'இந்திய அரசியலமைப்பின் பகுதிகளுக்கான ஒரு முழுமையான வழிகாட்டி. பகுதி, தலைப்பு அல்லது கட்டுரை எண்ணின் மூலம் தேடவும்.',
        searchPlaceholder: "பகுதிகளைத் தேடுங்கள், எ.கா., 'பகுதி III' அல்லது 'அடிப்படை உரிமைகள்'...",
        viewMore: "விவரங்களைக் காண மேலும் காண்க",
        noPartsFound: "உங்கள் தேடலுடன் பொருந்தக்கூடிய பகுதிகள் எதுவும் கிடைக்கவில்லை.",
        parts: taConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "நீதிமன்ற விதிகள் & ஒழுங்குமுறைகள்",
        rulesDescription: "இந்தியாவில் வெவ்வேறு நீதிமன்ற நிலைகளுக்கான பொதுவான நடைமுறைகள் மற்றும் விதிகள்.",
        districtCourtTab: "மாவட்ட நீதிமன்றம்",
        highCourtTab: "உயர் நீதிமன்றம்",
        supremeCourtTab: "உச்ச நீதிமன்றம்",
        filingTitle: "தாக்கல் மற்றும் ஆவணப்படுத்தல்",
        filingContent: "வழக்குகள் ஒரு புகார் அல்லது மனுவைத் தாக்கல் செய்வதன் மூலம் தொடங்கப்படுகின்றன, அதனுடன் அனைத்து தொடர்புடைய ஆவணங்களும் இருக்க வேண்டும். அனைத்து சமர்ப்பிப்புகளும் நீதிமன்றத்தின் விதிகளின்படி சரியாக முத்திரையிடப்பட்டு, பக்கமிடப்பட்டு, குறியிடப்பட வேண்டும், அவை விசாரணைக்கு ஏற்றுக்கொள்ளப்படுவதை உறுதிசெய்யும். டிஜிட்டல் மயமாக்கலின் வளர்ச்சியுடன், பல மாவட்ட நீதிமன்றங்கள் இப்போது நியமிக்கப்பட்ட போர்ட்டல்கள் மூலம் மின்-தாக்கல் செய்வதை ஊக்குவிக்கின்றன அல்லது கட்டாயமாக்குகின்றன, இது செயல்முறையை எளிதாக்குகிறது மற்றும் ஒரு டிஜிட்டல் பதிவை உருவாக்குகிறது.",
        proceedingsTitle: "நடவடிக்கைகள்",
        proceedingsContent: "நடவடிக்கைகள் பொதுவாக மாநிலத்தின் பிராந்திய மொழியில் நடத்தப்படுகின்றன, இருப்பினும் ஆங்கிலமும் பயன்படுத்தப்படலாம், இது நீதிமன்றம் மற்றும் சம்பந்தப்பட்ட தரப்பினரின் விருப்பங்களைப் பொறுத்தது. விசாரணையின் மையமானது சாட்சிகளின் முதன்மை விசாரணை, குறுக்கு விசாரணை மற்றும் மறு விசாரணை ஆகியவற்றைக் கொண்டுள்ளது, அங்கு சான்றுகள் சமர்ப்பிக்கப்பட்டு சவால் செய்யப்படுகின்றன. சிவில் நடைமுறைச் சட்டம் அல்லது குற்றவியல் நடைமுறைச் சட்டத்தைக் கடைப்பிடிப்பது கட்டாயமாகும்.",
        jurisdictionTitle: "அதிகார வரம்பு",
        jurisdictionContent: "மாவட்ட நீதிமன்றங்கள் ஒரு மாவட்டத்தில் அசல் சிவில் அதிகார வரம்பின் முதன்மை நீதிமன்றங்கள் ஆகும். அவற்றின் அதிகாரம் பிராந்திய வரம்புகளால் வரையறுக்கப்படுகிறது, அதாவது அவை தங்கள் புவியியல் பகுதிக்குள் எழும் வழக்குகளை விசாரிக்கின்றன, மற்றும் பண வரம்புகள், அவை தீர்ப்பளிக்கக்கூடிய споров मौद्रिक मूल्य को सीमित करती हैं. அவை குற்றவியல் நடைமுறைச் சட்டத்தின் கீழ் கடுமையான குற்றங்களுக்கான முதன்மை குற்றவியல் நீதிமன்றங்களாகவும் செயல்படுகின்றன.",
        appellateJurisdictionTitle: "மேல்முறையீட்டு அதிகார வரம்பு",
        appellateJurisdictionContent: "உயர் நீதிமன்றங்கள் முதன்மையாக மேல்முறையீட்டு அதிகார வரம்பைப் பயன்படுத்துகின்றன, மாவட்ட நீதிமன்றங்கள் மற்றும் பல்வேறு தீர்ப்பாயங்கள் உள்ளிட்ட கீழ் நீதிமன்றங்களின் தீர்ப்புகளுக்கு எதிரான மேல்முறையீடுகளை விசாரிக்கின்றன. இது விசாரணை கட்டத்தில் செய்யப்பட்ட பிழைகளை சரிசெய்ய சட்ட மற்றும் உண்மை கண்டறிதல்களை மதிப்பாய்வு செய்ய அனுமதிக்கிறது. அரசியலமைப்பின் 226 வது பிரிவின் கீழ், அடிப்படை உரிமைகளை அமல்படுத்துவதற்கும் பிற சட்ட நோக்கங்களுக்காகவும் ரிட்களை வழங்குவதற்கான அசல் அதிகார வரம்பையும் அவை கொண்டுள்ளன.",
        lawyersConductTitle: "வழக்கறிஞர்களின் நடத்தை",
        lawyersConductContent: "உயர்நீதிமன்றத்தில் ஆஜராகும் வழக்கறிஞர்கள், வழக்கறிஞர்கள் சட்டம் மற்றும் இந்திய பார் கவுன்சில் பரிந்துரைத்துள்ள கடுமையான நடத்தை விதிகளை கடைபிடிக்க வேண்டும். இதில் மூத்த வழக்கறிஞர்கள் அணியும் கவுன் போன்ற குறிப்பிட்ட ஆடை குறியீடு தேவைகள் மற்றும் பெஞ்சை உரையாற்றும் போது தொழில்முறை ஆசாரம் ஆகியவை அடங்கும். அவர்களின் முதன்மைக் கடமை நீதிமன்றத்திற்கு ஆகும், வாதங்கள் உண்மையாகவும் மரியாதையுடனும் முன்வைக்கப்படுவதை உறுதி செய்கிறது.",
        slpTitle: "சிறப்பு விடுப்பு மனுக்கள் (SLP)",
        slpContent: "அரசியலமைப்பின் 136 வது பிரிவின் கீழ், உச்சநீதிமன்றம் இந்தியாவில் உள்ள எந்தவொரு நீதிமன்றம் அல்லது தீர்ப்பாயத்திடமிருந்து எந்தவொரு தீர்ப்பு, ஆணை அல்லது உத்தரவுக்கு எதிராக மேல்முறையீடு செய்ய 'சிறப்பு விடுப்பு' வழங்குவதற்கான அசாதாரண விருப்ப அதிகாரத்தைக் கொண்டுள்ளது. இது ஒரு உரிமை அல்ல, ஆனால் சட்டத்தின் கணிசமான கேள்வி அல்லது நீதியின் மொத்தத் தவறு சம்பந்தப்பட்ட வழக்குகளில் மட்டுமே வழங்கப்படும் ஒரு பாக்கியம். ஒரு எஸ்எல்பி உச்சநீதிமன்றம் தேசிய முக்கியத்துவம் வாய்ந்த வழக்குகளை அல்லது குறிப்பிடத்தக்க சட்டப் பிழை உள்ள இடங்களில் விசாரிக்க அனுமதிக்கிறது.",
        courtLanguageTitle: "நீதிமன்ற மொழி",
        courtLanguageContent: "அரசியலமைப்பின் 348 வது பிரிவின்படி, இந்திய உச்ச நீதிமன்றத்தில் அனைத்து நடவடிக்கைகளும் பிரத்தியேகமாக ஆங்கிலத்தில் நடத்தப்பட வேண்டும். இது நாட்டின் உச்ச நீதிமன்றத்தில் единообразие மற்றும் தெளிவை உறுதி செய்கிறது, ஏனெனில் உச்ச நீதிமன்றத்தின் தீர்ப்புகள் மற்றும் உத்தரவுகள் நாடு முழுவதும் உள்ள மற்ற அனைத்து நீதிமன்றங்களுக்கும் கட்டுப்படுத்தும் முன்னுதாரணங்களை அமைக்கின்றன. எனவே அனைத்துத் தாக்கல்களும், வாய்மொழி வாதங்களும், எழுத்துப்பூர்வ சமர்ப்பிப்புகளும் ஆங்கிலத்தில் இருக்க வேண்டும்.",
        dressCodeTitle: "அதிகாரப்பூர்வ ஆடைக் குறியீடு",
        dressCodeDescription: "நீதிமன்றத்தின் கண்ணியத்தைப் பேணுவதற்கான கட்டாய உடை.",
        advocatesMen: "வழக்கறிஞர்கள் (ஆண்கள்)",
        advocatesMenDesc: "ஆண் வழக்கறிஞர்கள் ஒரு கருப்பு பொத்தான் கொண்ட கோட், சப்பான், அचकன் அல்லது ஷெர்வானி, ஒரு வெள்ளை சட்டை மற்றும் ஒரு வெள்ளை பேண்ட் (நெக்டை) அணிய வேண்டும். இந்த ஆடைக்கு மேல் நீதிமன்ற நடவடிக்கைகளின் போது ஒரு கருப்பு வழக்கறிஞர் கவுன் அணியப்படுகிறது. இந்த முறையான உடை நீதிமன்றத்தில் தொழில்முறை மற்றும் கண்ணியத்தைப் பேணுவதற்காக இந்திய பார் கவுன்சிலால் கட்டாயப்படுத்தப்பட்டுள்ளது.",
        advocatesWomen: "வழக்கறிஞர்கள் (பெண்கள்)",
        advocatesWomenDesc: "பெண் வழக்கறிஞர்கள் ஒரு வெள்ளை புடவை அல்லது ஒரு கருப்பு கோட் உடன் ஒரு வெள்ளை சல்வார்-கமீஸ் உள்ளிட்ட ஒரு தொழில்முறை ஆடைக் குறியீட்டைக் கடைப்பிடிக்க வேண்டும். மாற்றாக, அவர்கள் கருப்பு கால்சட்டை அல்லது பாவாடையுடன் ஒரு வெள்ளை சட்டை அணியலாம். ஒரு வெள்ளை பேண்ட் மற்றும் ஒரு கருப்பு வழக்கறிஞர் கவுன் ஆகியவை உடையின் அத்தியாவசியக் கூறுகளாகும், இது நீதிமன்றத்தில் ஒரு சீரான மற்றும் கண்ணியமான தோற்றத்தை உறுதி செய்கிறது.",
        judges: "நீதிபதிகள்",
        judgesDesc: "இந்தியாவில் உள்ள நீதிபதிகள் ஒரு வெள்ளை சட்டை மற்றும் கால்சட்டையின் மீது ஒரு முறையான கருப்பு கவுன் அணிந்து, ஒரு வெள்ளை நெக்பேண்டால் பூர்த்தி செய்யப்படுகிறார்கள். இந்த உடை அவர்களை வழக்கறிஞர்களிடமிருந்து வேறுபடுத்துகிறது மற்றும் அவர்களின் அதிகாரம் மற்றும் பாரபட்சமற்ற தன்மையைக் குறிக்கிறது. கவுன் மற்றும் பிற கூறுகளின் குறிப்பிட்ட வடிவமைப்பு, அது கீழ் நீதிமன்றம், உயர் நீதிமன்றம் அல்லது உச்ச நீதிமன்றமாக இருந்தாலும், குறிப்பிட்ட நீதிமன்றத்தின் மரபுகளின் அடிப்படையில் சற்று மாறுபடலாம்.",
        lawStudents: "சட்ட மாணவர்கள்/பயிற்றுனர்கள்",
        lawStudentsDesc: "முறையான உடை, பொதுவாக ஒரு வெள்ளை சட்டை, கருப்பு கால்சட்டை மற்றும் ஒரு கருப்பு கோட்/பிளேசர். நெக்பேண்ட் பொதுவாக பயிற்றுனர்களால் அணியப்படுவதில்லை.",
        etiquetteTitle: "நீதிமன்ற நன்னடத்தை & நடத்தை",
        etiquetteDescription: "நீதிமன்றத்திற்குள் தொழில்முறை நடத்தைக்கான வழிகாட்டுதல்கள். இவற்றைப் பின்பற்றுவது நீதித்துறை செயல்முறைக்கு மரியாதையை நிரூபிக்கிறது.",
        do: "செய்யுங்கள்",
        dont: "செய்யாதீர்கள்",
        respectTitle: "சரியான மரியாதையைக் காட்டுங்கள்",
        respectDesc: "நுழையும்போதும் வெளியேறும்போதும் எப்போதும் நீதிமன்றத்திற்கு தலைவணங்கவும். நீதிபதிகள் நீதிமன்ற அறைக்குள் நுழையும்போது அல்லது வெளியேறும்போதும் எழுந்து நிற்கவும். நீதிமன்றத்தின் கண்ணியத்தைப் பேணுவதற்காக நீதிபதியை \"உங்கள் மாண்புமிகு\" அல்லது \"உங்கள் கனம்\" என்று முறையாக உரையாற்றவும்.",
        speakClearlyTitle: "தெளிவாகவும் பொறுமையாகவும் பேசுங்கள்",
        speakClearlyDesc: "உங்கள் வாதங்களை தெளிவாகவும் மிதமான வேகத்திலும் உச்சரிக்கவும். பேசுவதற்கு உங்கள் முறை வரும் வரை காத்திருக்கவும், நீதிபதியையோ அல்லது எதிர் தரப்பு வழக்கறிஞரையோ ஒருபோதும் குறுக்கிடாதீர்கள். பொறுமையும் தெளிவும் வற்புறுத்துவதற்கும் தொழில் ரீதியாக இருப்பதற்கும் முக்கியம்.",
        composureTitle: "அமைதியைக் கடைப்பிடிக்கவும்",
        composureDesc: "சர்ச்சைக்குரிய வாதங்களின் போது கூட அமைதியாகவும் தொழில் ரீதியாகவும் இருங்கள். உணர்ச்சிவசப்பட்ட வெடிப்புகள் அல்லது மரியாதையற்ற நடத்தை உங்கள் நம்பகத்தன்மையைக் குறைக்கும் மற்றும் நீதிமன்றத்தால் அவமதிப்பாகக் கருதப்படுகிறது. தொழில்முறை மிக முக்கியம்.",
        distractionsTitle: "கவனச்சிதறல்களை ஏற்படுத்தாதீர்கள்",
        distractionsDesc: "நீதிமன்றத்திற்குள் ஒருபோதும் மொபைல் போன்களைப் பயன்படுத்தாதீர்கள், சாப்பிடாதீர்கள் அல்லது சூயிங்கம் மெல்லாதீர்கள். அனைத்து மின்னணு சாதனங்களும் அணைக்கப்பட வேண்டும் அல்லது முழுமையான அமைதி பயன்முறையில் இருக்க வேண்டும். எந்தவொரு கவனச்சிதறலும் நீதிமன்றத்தின் நடவடிக்கைகளை அவமதிக்கிறது.",
        addressCounselTitle: "வழக்கறிஞரை நேரடியாக உரையாற்றாதீர்கள்",
        addressCounselDesc: "வாதங்களின் போது எதிர் தரப்பு வழக்கறிஞரை நேரடியாக உரையாற்றுவதைத் தவிர்க்கவும். அனைத்து சமர்ப்பிப்புகளும், ஆட்சேபனைகளும், கருத்துக்களும் நீதிபதிக்கு அனுப்பப்பட வேண்டும். இது நடைமுறை ஒழுங்கைப் பராமரிக்கிறது மற்றும் தனிப்பட்ட மோதல்களைத் தடுக்கிறது.",
        misleadCourtTitle: "நீதிமன்றத்தை தவறாக வழிநடத்தாதீர்கள்",
        misleadCourtDesc: "ஒருபோதும் தவறான தகவல்களை வழங்காதீர்கள் அல்லது தெரிந்தே நீதிமன்றத்தை தவறாக வழிநடத்தாதீர்கள். ஒரு வழக்கறிஞரின் முதன்மைக் கடமை நீதிமன்றத்திற்கும் நீதி நிர்வாகத்திற்கும் ஆகும். நேர்மையின்மை, பார் கவுன்சிலில் இருந்து நீக்கப்படுவது உட்பட கடுமையான தொழில்முறை விளைவுகளுக்கு வழிவகுக்கும்.",
    },
    legalLegends: {
        title: "ஊக்கமளிக்கும் சட்ட மேதைகள்",
        description: "இந்தியாவின் நீதித்துறை நிலப்பரப்பை வடிவமைத்த சட்ட மேதைகளின் கதைகளைக் கண்டறியுங்கள்.",
        notableCasesLabel: "குறிப்பிடத்தக்க வழக்குகள்",
        impactLabel: "தாக்கம்",
        legends: {
            ambedkar: {
                description: "இந்திய அரசியலமைப்பின் முதன்மை சிற்பி. அவர் சாதிப் பாகுபாட்டிற்கு எதிராகப் போராடி, இந்தியாவில் சமத்துவம் மற்றும் சமூக நீதிக்கான அடித்தளத்தை அமைத்தார்.",
                notableCases: "இந்திய அரசியலமைப்பை உருவாக்குதல், கோயில் நுழைவு இயக்கம்",
                impact: "தீண்டாமையை ஒழித்து, அடிப்படை உரிமைகளை அறிமுகப்படுத்தி, இந்திய சமூகத்தில் சமத்துவத்தை உறுதி செய்தார்."
            },
            khanna: {
                description: "நெருக்கடி நிலையின் போது ஏடிஎம் ஜபல்பூர் வழக்கில் தனது சக்திவாய்ந்த எதிர்ப்பிற்காக அறியப்பட்டவர். அவர் குடிமைச் சுதந்திரங்கள் மற்றும் ஜனநாயகத்திற்காக ധൈര്യമായി நின்றார்.",
                notableCases: "ஏடிஎம் ஜபல்பூர் எதிராக சிவகாந்த் சுக்லா (1976)",
                impact: "அவரது எதிர்ப்பு நீதித்துறை சுதந்திரத்தின் симвоலாக மாறியது மற்றும் பின்னர் இந்தியாவில் மனித உரிமைகள் न्यायशास्त्रத்தை ప్రభావితం చేసింది."
            },
            faliNariman: {
                description: "இந்தியாவின் மிகவும் மதிக்கப்படும் அரசியலமைப்பு வழக்கறிஞர்களில் ஒருவர். அவர் முக்கிய சர்வதேச మధ్యవర్తిత్వங்களில் இந்தியாவைப் பிரதிநிதித்துவப்படுத்தினார் மற்றும் முக்கிய சட்டக் கோட்பாடுகளை ರೂಪಿಸಿದರು.",
                notableCases: "கோலக்நாத் வழக்கு, நர்மதா அணை வழக்கு",
                impact: "அரசியலமைப்பு விளக்கம் மற்றும் சுற்றுச்சூழல் உரிமைகளை బలపరిచారు, சட்டத்தின் ஆட்சியைப் பாதுகாத்தார்."
            },
            palkhivala: {
                description: "ஒரு புகழ்பெற்ற அரசியலமைப்பு நிபுணர் மற்றும் பொருளாதார நிபுணர். அவரது நீதிமன்ற அறை வாதம் இந்தியாவின் ஜனநாயகத்தை ರೂಪಿಸಿತು மற்றும் அதன் அரசியலமைப்பைப் பாதுகாத்தது.",
                notableCases: "கேசவானந்த பாரதி எதிராக கேரள மாநிலம்",
                impact: "அடிப்படை கட்டமைப்பு கோட்பாட்டை அறிமுகப்படுத்தினார், பாராளுமன்றம் முக்கிய அரசியலமைப்பு மதிப்புகளை அழிக்க முடியாது என்பதை உறுதி செய்தார்."
            },
            jaising: {
                description: "இந்தியாவின் முன்னணி மனித உரிமைகள் மற்றும் பெண்கள் உரிமைகள் வழக்கறிஞர். இந்தியாவின் முதல் பெண் கூடுதல் சொலிசிட்டர் ஜெனரலாக நியமிக்கப்பட்டவர்.",
                notableCases: "மேரி ராய் வழக்கு, கீதா ஹரிஹரன் வழக்கு",
                impact: "தனிப்பட்ட சட்டங்களில் பாலின சமத்துவத்திற்கு முன்னோடியாக இருந்தார் மற்றும் குடும்ப வன்முறைச் சட்டத்தை இயற்ற உதவினார்."
            },
            sorabjee: {
                description: "ஒரு புகழ்பெற்ற அரசியலமைப்பு வழக்கறிஞர் மற்றும் முன்னாள் அட்டர்னி ஜெனரல். அவர் குடிமைச் சுதந்திரங்கள் மற்றும் பத்திரிகை சுதந்திரத்திற்காக వాదించారు.",
                notableCases: "இந்தியன் எக்ஸ்பிரஸ் செய்தித்தாள்கள் வழக்கு, எஸ்.ஆர். பொம்மை வழக்கு",
                impact: "கருத்து சுதந்திரத்தைப் பாதுகாத்தார் மற்றும் இந்திய அரசியலில் கூட்டாட்சியை வலுப்படுத்தினார்."
            },

            jethmalani: {
                description: "ஒரு தைரியமான மற்றும் வெளிப்படையான குற்றவியல் வழக்கறிஞர். சட்டப்பூர்வ புத்திசாலித்தனத்துடன் உயர் மட்ட மற்றும் சர்ச்சைக்குரிய வழக்குகளைப் பாதுகாப்பதற்காக அறியப்பட்டவர்.",
                notableCases: "ஹர்ஷத் மேத்தா வழக்கு, ராஜீவ் காந்தி படுகொலை வழக்கு",
                impact: "சட்டப்பூர்வ பாதுகாப்பு உரிமையை வலுப்படுத்தினார் மற்றும் சட்ட சீர்திருத்தத் தேவைகளுக்கு தேசிய கவனத்தை ஈர்த்தார்."
            },
            iyer: {
                description: "தனது சமூக முற்போக்கான தீர்ப்புகளுக்காக அறியப்பட்ட ஒரு சீர்திருத்தவாத நீதிபதி. தனது தீர்ப்புகள் மூலம் மனித உரிமைகளின் ವ್ಯಾಪ್తిని విస్తరించారు.",
                notableCases: "மேனகா காந்தி வழக்கு, சுனில் பத்ரா வழக்கு",
                impact: "நீதியை ஏழைகளுக்கு நெருக்கமாகக் கொண்டுவந்தார் மற்றும் பொது நலன் வழக்குகளை சாதாரண மனிதனுக்கு ஒரு சக்திவாய்ந்த சட்டக் கருவியாக மாற்றினார்."
            },
            bhagwati: {
                description: "இந்தியாவில் பொது நலன் வழக்குகளை அறிமுகப்படுத்தி பிரபலப்படுத்தினார். அவரது தீர்ப்புகள் நீதிக்கான அணுகலை పునర్నిర్వచించాయి.",
                notableCases: "ஹுசைனாரா খাতூன் வழக்கு, ஓல்கா டெல்லிஸ் வழக்கு",
                impact: "பின்தங்கியவர்களுக்கு நீதியை আরও ಸುಲಭವಾಗಿ கிடைக்கச் செய்தார் மற்றும் வாழ்வாதார உரிமையைப் பாதுகாத்தார்."
            },
            rfNariman: {
                description: "தனிநபர் உரிமைகள் மீதான முக்கிய தீர்ப்புகளுக்காக அறியப்பட்ட ஒரு நவீன சட்ட சிந்தனையாளர் மற்றும் உச்ச நீதிமன்ற நீதிபதி.",
                notableCases: "பிரிவு 377 குற்றமற்றதாக்குதல், முத்தலாக் வழக்கு",
                impact: "LGBTQ+ உரிமைகள் மற்றும் பாலின சமத்துவத்தை முன்னேற்றினார், முற்போக்கான சட்டத் தரங்களை அமைத்தார்."
            },
            venugopal: {
                description: "இந்தியாவின் முன்னாள் அட்டர்னி ஜெனரல் மற்றும் மூத்த வழக்கறிஞர். முக்கிய அரசியலமைப்பு விவாதங்களில் ஒரு முக்கிய ಪಾತ್ರವನ್ನು ವಹಿಸಿದರು.",
                notableCases: "அயோத்தி தகராறு, NJAC வழக்கு",
                impact: "நீதித்துறை சுதந்திரத்தைப் பாதுகாத்தார் மற்றும் முக்கிய அரசியலமைப்பு தீர்ப்புகளை ప్రభావితం செய்தார்."
            },
            seth: {
                description: "இந்தியாவில் ஒரு உயர் நீதிமன்றத்தின் முதல் பெண் தலைமை நீதிபதி. சட்டக் கல்வி மற்றும் பாலின நீதியின் வழக்கறிஞர்.",
                notableCases: "நீதிபதி வர்மா குழு (2012 டெல்லி കൂട്ടബലാത്സംഗத்திற்குப் பிறகு)",
                impact: "பாலியல் வன்கொடுமைக்கு எதிரான வலுவான சட்டங்களை அறிமுகப்படுத்த உதவினார் மற்றும் பெண்கள் பாதுகாப்பிற்கான சீர்திருத்தங்களைத் தள்ளினார்."
            },
            baxi: {
                description: "ஒரு முன்னணி சட்ட அறிஞர் மற்றும் கல்வியாளர். மனித உரிமைகள் சட்டம் மற்றும் சமூக நீதியில் பங்களிப்புகளுக்காக அறியப்பட்டவர்.",
                notableCases: "போபால் எரிவாயு ದುರಂತத்தைச் சுற்றியுள்ள வாதம்",
                impact: "இந்திய சட்ட சிந்தனையில் சுற்றுச்சூழல் நீதி மற்றும் பெருநிறுவனப் பொறுப்புணர்வை ஊக்குவித்தார்."
            },
            misra: {
                description: "இந்தியாவின் 45வது தலைமை நீதிபதி. தனியுரிமை, கண்ணியம் மற்றும் அரசியலமைப்பு மதிப்புகள் மீதான தீர்ப்புகளை வழங்கினார்.",
                notableCases: "தனியுரிமை உரிமை வழக்கு, பிரிவு 377 வழக்கு, ஆதார் வழக்கு",
                impact: "தனியுரிமையை ஒரு அடிப்படை உரிமையாக పునరుద్ఘాటించారు மற்றும் டிஜிட்டல் உரிமைகளுக்கான சட்டக் கட்டமைப்பை ರೂಪಿಸಿದರು."
            },
            malhotra: {
                description: "பார் கவுன்சிலில் இருந்து நேரடியாக உச்ச நீதிமன்றத்திற்கு உயர்த்தப்பட்ட முதல் பெண். சமநிலையான மற்றும் சிந்தனைமிக்க கருத்துக்களுக்காக அறியப்பட்டவர்.",
                notableCases: "சபரிமலை வழக்கு (எதிர்ப்பு), LGBTQ+ உரிமைகள் வழக்கு",
                impact: "அரசியலமைப்புச் சட்டத்தில் மத சுதந்திரம் மற்றும் பாலின நீதி குறித்த விவாதத்தை வலுப்படுத்தினார்."
            }
        }
    },
    nearbyCourts: {
        title: "அருகிலுள்ள நீதிமன்றங்களின் பட்டியல்",
        descriptionLoading: "உங்கள் இருப்பிடத்தைப் பெறுகிறது...",
        descriptionLocated: "{city} க்கான உருவகப்படுத்தப்பட்ட நீதிமன்ற இருப்பிடங்களைக் காட்டுகிறது.",
        descriptionDefault: "பட்டியலைக் காண இருப்பிடத்தை இயக்கவும்.",
        loadingText: "இருப்பிட அனுமதிக்கு காத்திருக்கிறது...",
        errorTitle: "இருப்பிடப் பிழை",
        errorPermission: "இருப்பிட அணுகல் மறுக்கப்பட்டது. அருகிலுள்ள நீதிமன்றங்களைக் கண்டுபிடிக்க உங்கள் உலாவி அமைப்புகளில் அதை இயக்கவும்.",
        errorTimeout: "இருப்பிட அணுகல் மறுக்கப்பட்டது அல்லது நேரம் முடிந்தது. அருகிலுள்ள நீதிமன்றங்களைக் கண்டுபிடிக்க உங்கள் உலாவி அமைப்புகளில் அதை இயக்கவும்.",
        errorUnsupported: "உங்கள் உலாவியால் புவிஇருப்பிடம் ஆதரிக்கப்படவில்லை.",
        tryAgain: "மீண்டும் முயற்சிக்கவும்",
        demoTitle: "செயல்விளக்க அம்சம்",
        demoDescription: "இந்த அம்சம் நீதிமன்றங்களைக் கண்டுபிடிப்பதை உருவகப்படுத்த உங்கள் உலாவியின் இருப்பிடத்தைப் பயன்படுத்துகிறது. நீங்கள் **{city}** க்கு அருகில் இருப்பதாக நாங்கள் கண்டறிந்துள்ளோம், மேலும் கல்வி நோக்கங்களுக்காக அந்தப் பகுதிக்கான ஒதுக்கிட நீதிமன்றத் தரவைக் காட்டுகிறோம்.",
        noCourtsTitle: "நீதிமன்றங்கள் எதுவும் கிடைக்கவில்லை",
        noCourtsDescription: "உங்கள் இருப்பிடத்திற்கான உருவகப்படுத்தப்பட்ட நீதிமன்றங்கள் எதையும் எங்களால் கண்டுபிடிக்க முடியவில்லை. எங்கள் தரவுத்தளத்தில் தற்போது டெல்லி, மும்பை, பெங்களூரு, சென்னை மற்றும் கொல்கத்தா போன்ற முக்கிய நகரங்கள் உள்ளன.",
        distanceAway: "கிமீ தொலைவில்",
    },
    nyayaBot: {
        popoverTitle: "நியாயபாட்",
        popoverDescription: "உங்கள் AI சட்ட உதவியாளர்",
        welcomeMessage: "வணக்கம்! நான் நியாயபாட். இன்று இந்திய சட்டத்துடன் நான் உங்களுக்கு எப்படி உதவ முடியும்?",
        inputPlaceholder: "ஒரு வழக்கு அல்லது சட்டம் பற்றி கேளுங்கள்...",
        errorTitle: "ஒரு பிழை ஏற்பட்டது",
        errorDescription: "நியாயபாட் பதிலளிப்பதில் சிக்கல் உள்ளது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "ஒட்டுமொத்த செயல்திறன்",
            overallDescription: "உங்கள் தற்போதைய திறன் அளவின் சுருக்கம்.",
            metricsTitle: "முக்கிய அளவீடுகள்",
            feedbackTitle: "AI-இயங்கும் பின்னூட்டம்",
            progressTitle: "காலப்போக்கில் செயல்திறன்",
        },
        noAnalysis: "பகுப்பாய்வு எதுவும் கிடைக்கவில்லை",
        couldNotLoad: "உங்கள் செயல்திறன் தரவை ஏற்ற முடியவில்லை.",
        overallScore: "ஒட்டுமொத்த மதிப்பெண்",
        objectionAccuracy: "ஆட்சேபனை துல்லியம்",
        proceduralAdherence: "நடைமுறை पालनம்",
        confidenceClarity: "தன்னம்பிக்கை & தெளிவு",
        strengths: "பலங்கள்",
        areasForImprovement: "மேம்பாட்டிற்கான பகுதிகள்",
        suggestedFocus: "பரிந்துரைக்கப்பட்ட கவனம்",
        performanceOverTimeDescription: "கடந்த 10 அமர்வுகளிலிருந்து உங்கள் ஒட்டுமொத்த மதிப்பெண்.",
        analysisFailed: "பகுப்பாய்வு தோல்வியடைந்தது",
        couldNotGenerate: "உங்கள் செயல்திறன் பகுப்பாய்வை உருவாக்க முடியவில்லை. தயவுசெய்து பின்னர் மீண்டும் முயற்சிக்கவும்.",
    },
    settings: {
        title: "ஒழுங்குமுறை இணக்கம் & கட்டமைப்பு",
        description: "தரவு தனியுரிமை, பாதுகாப்பு மற்றும் நெறிமுறைத் தரங்களுக்கான எங்கள் அர்ப்பணிப்பு.",
        retentionPolicy: "தரவு தக்கவைப்புக் கொள்கை:",
        retentionPolicyDesc: "பதிவுகள் மற்றும் சமர்ப்பிப்புகள் உட்பட அனைத்து பயனர் உருவாக்கிய உள்ளடக்கமும், உங்கள் தனியுரிமையைப் பாதுகாக்க 30 நாட்களுக்குப் பிறகு தானாகவே மற்றும் நிரந்தரமாக நீக்கப்படும்.",
        bciCompliance: "BCI இணக்கம்:",
        bciComplianceDesc: "எங்கள் தொகுதிகள் மற்றும் உள்ளடக்கம் இந்திய பார் கவுன்சில் நிர்ணயித்த தரங்களுக்கு இணங்குகின்றன, இதில் அத்தியாயம் II (தொழில்முறை நடத்தை மற்றும் ஆசாரத்தின் தரநிலைகள்) மற்றும் அத்தியாயம் VI (வழக்கறிஞர்கள் தொடர்பான விதிகள்: விளம்பரத்தில் கட்டுப்பாடுகள்) ஆகியவை அடங்கும்.",
        biasMitigation: "சார்பு தணிப்பு:",
        biasMitigationDesc: "அனைத்து மக்கள்தொகை முழுவதும் நேர்மை மற்றும் பாரபட்சமற்ற தன்மையை உறுதிப்படுத்த எங்கள் AI மாதிரிகளில் மாதாந்திர சார்பு தணிக்கைகளை நாங்கள் நடத்துகிறோம்.",
        disclaimer: "பொறுப்புத்துறப்பு:",
        disclaimerDesc: "நியாயசஹாயக் என்பது சட்டப் பயிற்சியை நிறைவு செய்வதற்காக வடிவமைக்கப்பட்ட ஒரு கல்வி கருவியாகும். இது உரிமம் பெற்ற சட்டப் பயிற்சி அல்லது ஆலோசனைக்கு மாற்றாக இல்லை.",
    },
    ladyJustice: {
        title: "நீதி தேவதையின் குறியீட்டுவாதம்",
        description: "<strong class=\"font-semibold text-foreground\">தராசு</strong> இரு தரப்பினரின் சான்றுகள் மற்றும் வாதங்களை எடைபோடுவதைக் குறிக்கிறது. <strong class=\"font-semibold text-foreground\">கண்கட்டி</strong> புறநிலைத்தன்மையைக் குறிக்கிறது - நீதி தனிப்பட்ட அடையாளம் அல்லது அந்தஸ்தால் பாதிக்கப்படக்கூடாது. <strong class=\"font-semibold text-foreground\">வாள்</strong> நீதிமன்றத்தின் அதிகாரத்தையும் அதன் முடிவுகளைச் செயல்படுத்தும் சக்தியையும் குறிக்கிறது. ஒன்றாக, அவை நேர்மை, சமத்துவம் மற்றும் சட்டத்தின் ஆட்சியின் அடிப்பட மதிப்புகளைப் பிரதிபலிக்கின்றன.",
    }
};

// ================================= TELUGU =================================
const teTimelineEvents: TimelineEvent[] = [
  { year: 1951, title: 'మొదటి సవరణ', description: 'ఈ సవరణ ప్రసంగం మరియు భావప్రకటనా స్వేచ్ఛపై సహేతుకమైన ఆంక్షలు విధించడానికి కొత్త కారణాలుగా "ప్రజా ஒழுங்கு," "విదేశీ రాష్ట్రాలతో స్నేహపూర్వక సంబంధాలు," మరియు "నేరానికి ప్రేరేపణ"ను ప్రవేశపెట్టి, ఆర్టికల్ 19(2)ని గణనీయంగా మార్చింది. ఇది ఆర్టికల్ 31A మరియు 31B మరియు తొమ్మిదవ షెడ్యూల్‌ను జోడించడం ద్వారా భూ సంస్కరణల చట్టాలను (జమీందారీ రద్దు) ధృవీకరించింది, వాటిని న్యాయ సమీక్ష నుండి కాపాడుతుంది.' },
  { year: 1967, title: 'గోలక్‌నాథ్ వర్సెస్ పంజాబ్ రాష్ట్రం', description: 'ఒక మైలురాయి 6-5 మెజారిటీ తీర్పులో, రాజ్యాంగంలోని పార్ట్ III కింద ప్రాథమిక హక్కులను సవరించడానికి పార్లమెంటుకు అధికారం లేదని సుప్రీం కోర్టు పేర్కొంది. కోర్టు, ఆర్టికల్ 368 కింద రాజ్యాంగ సవరణ ఆర్టికల్ 13(2) కింద ఒక సాధారణ "చట్టం" అని ప్రకటించింది, అందువల్ల ప్రాథమిక హక్కులను తీసివేయడం లేదా తగ్గించడం సాధ్యం కాదు. ఈ తీర్పు పార్లమెంటరీ అధికారంపై ఈ హక్కుల ఆధిపత్యాన్ని నొక్కి చెప్పింది.' },
  { year: 1973, title: 'కేశవానంద భారతి వర్సెస్ కేరళ రాష్ట్రం', description: 'గోలక్‌నాథ్‌లో తన నిర్ణయాన్ని రద్దు చేస్తూ, 13 మంది న్యాయమూర్తుల ధర్మాసనం "ప్రాథమిక నిర్మాణ సిద్ధాంతాన్ని" స్థాపించింది. రాజ్యాంగంలోని ఏ భాగాన్నైనా సవరించే పార్లమెంటు అధికారాన్ని సమర్థిస్తూ, ఈ అధికారం సంపూర్ణమైనది కాదని మరియు దాని "ప్రాథమిక నిర్మాణం" లేదా ఫ్రేమ్‌వర్క్‌ను మార్చడానికి ఉపయోగించరాదని కోర్టు పేర్కొంది. ఈ చారిత్రాత్మక తీర్పు పార్లమెంటు యొక్క సవరణ అధికారంపై ఒక కీలకమైన నియంత్రణను సృష్టించింది, ప్రజాస్వామ్యం, ఫెడరలిజం మరియు న్యాయ సమీక్షను కాపాడుతుంది.' },
  { year: 1976, title: '42వ సవరణ ("మినీ-రాజ్యాంగం")', description: 'అత్యవసర పరిస్థితి సమయంలో అమల్లోకి వచ్చిన ఈ సవరణ, రాజ్యాంగంలో విస్తృత మార్పులు చేసింది, దీనికి "మినీ-రాజ్యాంగం" అనే మారుపేరు వచ్చింది. ఇది పీఠికకు "సోషలిస్ట్," "లౌకిక," మరియు "సమగ్రత"ను జోడించింది, పౌరులకు ప్రాథమిక విధులను ప్రవేశపెట్టింది మరియు హైకోర్టులు మరియు సుప్రీం కోర్టు యొక్క న్యాయ సమీక్ష అధికారాన్ని తగ్గించింది. ఈ సవరణ పార్లమెంటరీ ఆధిపత్యాన్ని స్థాపించడాన్ని లక్ష్యంగా చేసుకుంది.' },
  { year: 1978, title: '44వ సవరణ', description: 'ఈ సవరణ 42వ సవరణ యొక్క అనేక వివాదాస్పద నిబంధనలను రద్దు చేయడానికి అమల్లోకి వచ్చింది. ఇది సుప్రీం కోర్టు మరియు హైకోర్టుల అధికార పరిధిని పునరుద్ధరించింది మరియు జాతీయ అత్యవసర పరిస్థితిని ప్రకటించడానికి "అంతర్గత అశాంతి" అనే పదాన్ని "సాయుధ తిరుగుబాటు"తో భర్తీ చేసింది. ముఖ్యంగా, ఇది ఆస్తి హక్కును ప్రాథమిక హక్కుల జాబితా నుండి తొలగించి, ఆర్టికల్ 300-A కింద చట్టపరమైన హక్కుగా మార్చింది.' },
  { year: 1985, title: '52వ సవరణ (పార్టీ ఫిరాయింపుల నిరోధక చట్టం)', description: 'రాజకీయ పార్టీ ఫిరాయింపులను ఎదుర్కోవడానికి, ఈ సవరణ రాజ్యాంగానికి పదవ షెడ్యూల్‌ను జోడించింది. ఇది సభలోని ఏ ఇతర సభ్యుని పిటిషన్ ఆధారంగా ఒక శాసనసభ యొక్క ప్రిసైడింగ్ అధికారిచే పార్టీ ఫిరాయింపుల కారణంగా శాసనసభ్యులను అనర్హులుగా ప్రకటించే ప్రక్రియను నిర్దేశిస్తుంది. ప్రిసైడింగ్ అధికారి నిర్ణయం ప్రారంభంలో న్యాయ సమీక్ష నుండి మినహాయించబడింది, అయితే ఇది తరువాత రద్దు చేయబడింది.' },
  { year: 2002, title: '86వ సవరణ', description: 'ఈ సవరణ రాజ్యాంగంలోకి ఆర్టికల్ 21-Aను ప్రవేశపెట్టింది, ఆరు నుండి పద్నాలుగు సంవత్సరాల వయస్సు గల పిల్లలందరికీ ఉచిత మరియు నిర్బంధ విద్యను ప్రాథమిక హక్కుగా చేసింది. ఇది ఆర్టికల్ 45 (DPSP)ని కూడా సవరించింది, ఆరు సంవత్సరాల వయస్సు పూర్తి చేసే వరకు పిల్లలందరికీ బాల్య సంరక్షణ మరియు విద్యను అందించాలని రాష్ట్రానికి ఆదేశించింది, మరియు విద్యా అవకాశాలను అందించడానికి ఆర్టికల్ 51-A కింద ఒక కొత్త ప్రాథమిక విధిని జోడించింది.' },
  { year: 2019, title: 'ఆర్టికల్ 370 రద్దు', description: 'ఒక రాష్ట్రపతి ఉత్తర్వు ద్వారా, రాజ్యాంగంలోని ఆర్టికల్ 370 కింద జమ్మూ మరియు కాశ్మీర్‌కు మంజూరు చేయబడిన ప్రత్యేక హోదాను నిలిపివేయబడింది. ఈ చర్య రాష్ట్రాన్ని భారత యూనియన్‌తో పూర్తిగా విలీనం చేసింది, మొత్తం భారత రాజ్యాంగాన్ని వర్తింపజేసింది. ఏకకాలంలో, జమ్మూ మరియు కాశ్మీర్ రాష్ట్రాన్ని జమ్మూ & కాశ్మీర్ మరియు లడఖ్ అనే రెండు కేంద్ర పాలిత ప్రాంతాలుగా విభజించారు.' },
];

const teConstitutionParts: ConstitutionPart[] = [
    {
        id: 'భాగం I',
        title: 'యూనియన్ మరియు దాని భూభాగం',
        articles: 'ఆర్టికల్స్ 1-4',
        description: 'యూనియన్ పేరు మరియు భూభాగం, కొత్త రాష్ట్రాల ప్రవేశం మరియు ప్రస్తుత రాష్ట్రాల ఏర్పాటు లేదా మార్పును కవర్ చేస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 1', description: 'భారతదేశాన్ని, అంటే భారత్‌ను, రాష్ట్రాల యూనియన్‌గా నిర్వచిస్తుంది. రాష్ట్రాలు మరియు కేంద్ర పాలిత ప్రాంతాల భూభాగాలను కలిగి ఉన్న భారతదేశ భూభాగాన్ని నిర్దేశిస్తుంది.' },
            { article: 'ఆర్టికల్ 2', description: 'పార్లమెంటుకు యూనియన్‌లో కొత్త రాష్ట్రాలను చేర్చుకోవడానికి లేదా స్థాపించడానికి, అది సరైనదని భావించే నిబంధనలు మరియు షరతులపై అధికారం ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 3', description: 'పార్లమెంటుకు ఒక కొత్త రాష్ట్రాన్ని ఏర్పాటు చేయడానికి, ఏ రాష్ట్రం యొక్క ప్రాంతాన్ని పెంచడానికి లేదా తగ్గించడానికి, దాని సరిహద్దులను మార్చడానికి లేదా దాని పేరును మార్చడానికి అధికారం ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 4', description: 'ఆర్టికల్స్ 2 మరియు 3 కింద చేసిన చట్టాలు, ఆర్టికల్ 368 కింద రాజ్యాంగ సవరణలుగా పరిగణించబడవు అని స్పష్టం చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం II',
        title: 'పౌరసత్వం',
        articles: 'ఆర్టికల్స్ 5-11',
        description: 'రాజ్యాంగం ప్రారంభమైనప్పుడు పౌరసత్వాన్ని వివరిస్తుంది మరియు దానిని నియంత్రించే అధికారాన్ని పార్లమెంటుకు ఇస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 5', description: 'భారతదేశంలో నివాసం ఆధారంగా రాజ్యాంగం ప్రారంభమైనప్పుడు ప్రజలకు పౌరసత్వాన్ని నిర్ధారిస్తుంది.' },
            { article: 'ఆర్టికల్ 6', description: 'పాకిస్తాన్ నుండి భారతదేశానికి వలస వచ్చిన వ్యక్తులకు పౌరసత్వ హక్కులను ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 7', description: 'పాకిస్తాన్‌కు వెళ్లి తరువాత భారతదేశానికి తిరిగి వచ్చిన కొన్ని వలసదారులకు పౌరసత్వ హక్కులను నిర్దేశిస్తుంది.' },
            { article: 'ఆర్టికల్ 8', description: 'భారతదేశం వెలుపల నివసిస్తున్న భారత సంతతికి చెందిన వ్యక్తులకు పౌరసత్వ హక్కులను అందిస్తుంది.' },
            { article: 'ఆర్టికల్ 9', description: 'ఒక విదేశీ దేశం యొక్క పౌరసత్వాన్ని స్వచ్ఛందంగా పొందిన వ్యక్తి భారతదేశ పౌరుడు కాదని పేర్కొంది.' },
            { article: 'ఆర్టికల్ 10', description: 'పార్లమెంటు చేసిన చట్టాలకు లోబడి పౌరసత్వ హక్కుల కొనసాగింపును నిర్ధారిస్తుంది.' },
            { article: 'ఆర్టికల్ 11', description: 'పౌరసత్వం పొందడం మరియు రద్దు చేయడం గురించి ఏ నిబంధననైనా చేయడానికి పార్లమెంటుకు అధికారం ఇస్తుంది.' }
        ]
    },
    {
        id: 'భాగం III',
        title: 'ప్రాథమిక హక్కులు',
        articles: 'ఆర్టికల్స్ 12-35',
        description: 'సమానత్వం, స్వేచ్ఛ మరియు దోపిడీకి వ్యతిరేకంగా రక్షణతో సహా ప్రాథమిక హక్కులకు హామీ ఇస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 12', description: '"రాష్ట్రం" అనే పదాన్ని భారత ప్రభుత్వం మరియు పార్లమెంటు, రాష్ట్ర ప్రభుత్వాలు మరియు అన్ని స్థానిక లేదా ఇతర అధికారులను చేర్చడానికి నిర్వచిస్తుంది.' },
            { article: 'ఆర్టికల్ 13', description: 'ప్రాథమిక హక్కులకు విరుద్ధమైన లేదా వాటిని కించపరిచే చట్టాలు చెల్లవని ప్రకటిస్తుంది.' },
            { article: 'ఆర్టికల్ 14', description: 'భారతదేశ భూభాగంలో ప్రతి వ్యక్తికి చట్టం ముందు సమానత్వం మరియు చట్టాల సమాన రక్షణకు హామీ ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 15', description: 'మతం, జాతి, కులం, లింగం లేదా పుట్టిన ప్రదేశం ఆధారంగా మాత్రమే ఏ పౌరుడి పట్ల వివక్ష చూపకుండా రాష్ట్రాన్ని నిషేధిస్తుంది.' }
        ]
    },
    {
        id: 'భాగం IV',
        title: 'రాష్ట్ర విధాన నిర్దేశక సూత్రాలు',
        articles: 'ఆర్టికల్స్ 36-51',
        description: 'ఒక సామాజిక మరియు ఆర్థిక ప్రజాస్వామ్యాన్ని స్థాపించడానికి రాష్ట్రానికి మార్గదర్శకాలను కలిగి ఉంది. ఇవి కోర్టులచే అమలు చేయబడవు.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 36', description: 'ఈ భాగం యొక్క ప్రయోజనాల కోసం "రాష్ట్రం" ను నిర్వచిస్తుంది, ఆర్టికల్ 12 వలె.' },
            { article: 'ఆర్టికల్ 37', description: 'ఈ భాగంలోని నిబంధనలు ఏ కోర్టుచే అమలు చేయబడవు కానీ దేశ పాలనలో ప్రాథమికమైనవి అని ప్రకటిస్తుంది.' },
            { article: 'ఆర్టికల్ 38', description: 'ప్రజల సంక్షేమాన్ని ప్రోత్సహించడానికి ఒక సామాజిక క్రమాన్ని భద్రపరచాలని రాష్ట్రాన్ని నిర్దేశిస్తుంది.' },
            { article: 'ఆర్టికల్ 39', description: 'போதுமான வாழ்வாதారங்கள் மற்றும் சம வேலைக்கு சம ஊதியம் போன்ற அரசு பின்பற்ற வேண்டிய கொள்கையின் சில கொள்கைகளை கோடிட்டுக் காட்டுகிறது.' }
        ]
    },
    {
        id: 'భాగం IVA',
        title: 'ప్రాథమిక విధులు',
        articles: 'ఆర్టికల్ 51A',
        description: 'రాజ్యాంగాన్ని గౌరవించడం మరియు సామరస్యాన్ని ప్రోత్సహించడం వంటి పౌరుల ప్రాథమిక విధులను లెక్కిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 51A', description: 'ప్రతి పౌరుడి ప్రాథమిక విధులను జాబితా చేస్తుంది, ఇందులో రాజ్యాంగానికి కట్టుబడి ఉండటం, స్వాతంత్ర్య పోరాట ఆదర్శాలను గౌరవించడం మరియు పర్యావరణాన్ని పరిరక్షించడం ఉన్నాయి.' }
        ]
    },
    {
        id: 'భాగం V',
        title: 'కేంద్ర ప్రభుత్వం',
        articles: 'ఆర్టికల్స్ 52–151',
        description: 'రాష్ట్రపతి, పార్లమెంటు మరియు సుప్రీం కోర్టుతో సహా కేంద్ర ప్రభుత్వ నిర్మాణం మరియు అధికారాలను వివరిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 52', description: 'భారత రాష్ట్రపతి కార్యాలయాన్ని ఏర్పాటు చేస్తుంది.' },
            { article: 'ఆర్టికల్ 72', description: 'రాష్ట్రపతికి క్షమాభిక్ష, శిక్షను తగ్గించడం, శిక్షను వాయిదా వేయడం లేదా శిక్షను మార్చడానికి అధికారం ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 79', description: 'పార్లమెంటు యొక్క రాజ్యాంగం కోసం నిబంధనలు చేస్తుంది, ఇందులో రాష్ట్రపతి మరియు రెండు సభలు (లోక్‌సభ మరియు రాజ్యసభ) ఉంటాయి.' },
            { article: 'ఆర్టికల్ 124', description: 'భారత సుప్రీం కోర్టు స్థాపన మరియు రాజ్యాంగంతో వ్యవహరిస్తుంది.' }
        ]
    },
    {
        id: 'భాగం VI',
        title: 'రాష్ట్రాలు',
        articles: 'ఆర్టికల్స్ 152–237',
        description: 'గవర్నర్, రాష్ట్ర శాసనసభ మరియు హైకోర్టులతో సహా రాష్ట్ర ప్రభుత్వాల కోసం ఫ్రేమ్‌వర్క్‌ను கோடிட்டுக் காட்டுகிறது.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 153', description: 'ప్రతి రాష్ట్రానికి గవర్నర్ కార్యాలయాన్ని ఏర్పాటు చేస్తుంది.' },
            { article: 'ఆర్టికల్ 161', description: 'గవర్నర్‌కు క్షమాభిక్ష, శిక్షను తగ్గించడం మొదలైనవి మంజూరు చేసే అధికారాన్ని ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 168', description: 'రాష్ట్రాలలో శాసనసభల రాజ్యాంగం కోసం నిబంధనలు చేస్తుంది.' },
            { article: 'ఆర్టికల్ 214', description: 'ప్రతి రాష్ట్రానికి ఒక హైకోర్టు ఉండాలని పేర్కొంది.' }
        ]
    },
    {
        id: 'భాగం VII',
        title: 'మొదటి షెడ్యూల్ యొక్క బి షెడ్యూల్‌లోని రాష్ట్రాలు',
        articles: 'ఆర్టికల్ 238 (రద్దు చేయబడింది)',
        description: 'ఈ భాగం 1956 లో 7వ సవరణ చట్టం ద్వారా రద్దు చేయబడింది, ఇది రాష్ట్రాలను పునర్వ్యవస్థీకరించింది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 238', description: 'మొదటి షెడ్యూల్ యొక్క పార్ట్ B లోని రాష్ట్రాలకు పార్ట్ VI యొక్క నిబంధనల అనువర్తనానికి సంబంధించిన ఈ ఆర్టికల్, రాజ్యాంగం (ఏడవ సవరణ) చట్టం, 1956 ద్వారా రద్దు చేయబడింది.' }
        ]
    },
    {
        id: 'భాగం VIII',
        title: 'కేంద్ర పాలిత ప్రాంతాలు',
        articles: 'ఆర్టికల్స్ 239–242',
        description: 'ఒక నిర్వాహకుడి ద్వారా రాష్ట్రపతిచే కేంద్ర పాలిత ప్రాంతాల పరిపాలనను నిర్దేశిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 239', description: 'ఒక నిర్వాహకుడి (లెఫ్టినెంట్ గవర్నర్ లేదా చీఫ్ కమిషనర్) ద్వారా పనిచేసే రాష్ట్రపతిచే కేంద్ర పాలిత ప్రాంతాల పరిపాలనతో వ్యవహరిస్తుంది.' },
            { article: 'ఆర్టికల్ 239AA', description: 'ఢిల్లీకి సంబంధించి ప్రత్యేక నిబంధనలను కలిగి ఉంది, దానిని జాతీయ రాజధాని ప్రాంతంగా ఏర్పాటు చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం IX',
        title: 'పంచాయతీలు',
        articles: 'ఆర్టికల్స్ 243–243O',
        description: 'పంచాయతీ రాజ్ సంస్థలకు స్థానిక స్వపరిపాలన యొక్క యూనిట్లుగా ఒక రాజ్యాంగ आधार प्रदान చేస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 243A', description: 'ఒక రాష్ట్ర శాసనసభ అందించగల గ్రామ స్థాయిలో అటువంటి అధికారాలను వినియోగించుకోవడానికి మరియు అటువంటి విధులను ನಿರ್ವಹಿಸಲು గ్రామ సభకు అధికారం ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 243G', description: 'పంచాయతీలకు అధికారాలు, అధికారం మరియు బాధ్యతలను அளிக்கிறது, అవి స్వయం-పాలన యొక్క సంస్థలుగా పనిచేయడానికి உதவுகிறது.' }
        ]
    },
    {
        id: 'భాగం IXA',
        title: 'మునిసిపాలిటీలు',
        articles: 'ఆర్టికల్స్ 243P–243ZG',
        description: 'మునిసిపాలిటీల ద్వారా పట్టణ స్థానిక స్వపరిపాలన కోసం ఒక ఫ్రేమ్‌వర్క్‌ను అందిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 243Q', description: 'మూడు రకాల మునిసిపాలిటీల రాజ్యాంగం కోసం నిబంధనలు చేస్తుంది: ఒక పరివర్తన ప్రాంతానికి ఒక నగర పంచాయతీ, ఒక చిన్న పట్టణ ప్రాంతానికి ఒక మునిసిపల్ కౌన్సిల్, మరియు ఒక పెద్ద పట్టణ ప్రాంతానికి ఒక మునిసిపల్ కార్పొరేషన్.' },
            { article: 'ఆర్టికల్ 243W', description: 'ఆర్థికాభివృద్ధి మరియు సామాజిక న్యాయం కోసం ప్రణాళికలను తయారు చేయడానికి మునిసిపాలిటీలకు అధికారాలు మరియు బాధ్యతలను அளிக்கிறது.' }
        ]
    },
    {
        id: 'భాగం IXB',
        title: 'సహకార సంఘాలు',
        articles: 'ఆర్టికల్స్ 243ZH–243ZT',
        description: 'సహకార సంఘాల ίδρυση, నియంత్రణ మరియు రద్దుతో వ్యవహరిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 243ZH', description: 'సహకార సంఘాలకు సంబంధించిన వివిధ పదాలను నిర్వచిస్తుంది.' },
            { article: 'ఆర్టికల్ 243ZJ', description: 'బోర్డు సభ్యులు మరియు దాని पदाधिकारियों సంఖ్య మరియు పదవీకాలాన్ని నిర్దేశిస్తుంది.' }
        ]
    },
    {
        id: 'భాగం X',
        title: 'షెడ్యూల్డ్ మరియు గిరిజన ప్రాంతాలు',
        articles: 'ఆర్టికల్స్ 244–244A',
        description: 'షెడ్యూల్డ్ ప్రాంతాలు మరియు గిరిజన ప్రాంతాల పరిపాలన కోసం నిబంధనలను కలిగి ఉంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 244', description: 'షెడ్యూల్డ్ ప్రాంతాలు మరియు గిరిజన ప్రాంతాల పరిపాలన కోసం నిబంధనలు చేస్తుంది, వరుసగా ఐదవ మరియు ఆరవ షెడ్యూల్స్ యొక్క నిబంధనలు వర్తిస్తాయి.' },
            { article: 'ఆర్టికల్ 244A', description: 'అస్సాంలో కొన్ని గిరిజన ప్రాంతాలను కలిగి ఉన్న ఒక స్వయంప్రతిపత్త రాష్ట్రాన్ని ఏర్పాటు చేయడానికి మరియు ఒక స్థానిక శాసనసభ లేదా మంత్రి మండలిని ఏర్పాటు చేయడానికి అనుమతిస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XI',
        title: 'కేంద్ర మరియు రాష్ట్రాల మధ్య సంబంధాలు',
        articles: 'ఆర్టికల్స్ 245–263',
        description: 'కేంద్ర మరియు రాష్ట్రాల మధ్య శాసన, పరిపాలనా మరియు ఆర్థిక సంబంధాలను నిర్వచిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 245', description: 'పార్లమెంటు మరియు రాష్ట్రాల శాసనసభలచే చేయబడిన చట్టాల పరిధిని నిర్వచిస్తుంది.' },
            { article: 'ఆర్టికల్ 254', description: 'పార్లమెంటు చేసిన చట్టాలు మరియు రాష్ట్రాల శాసనసభలు చేసిన చట్టాల మధ్య అస్థిరతను పరిష్కరిస్తుంది, కేంద్ర చట్టం యొక్క ఆధిపత్యాన్ని స్థాపిస్తుంది.' },
            { article: 'ఆర్టికల్ 262', description: 'అంతర్-రాష్ట్ర నదులు లేదా నదీ లోయల జలాలకు సంబంధించిన వివాదాల தீர்ப்பு కోసం నిబంధనలు చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XII',
        title: 'ఆర్థిక, ఆస్తి, ఒప్పందాలు మరియు దావాలు',
        articles: 'ఆర్టికల్స్ 264–300A',
        description: 'ప్రభుత్వంతో సంబంధం ఉన్న ఆర్థిక, రుణాలు, ఆస్తి, ఒప్పందాలు, హక్కులు మరియు దావాలకు సంబంధించిన విషయాలను కవర్ చేస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 265', description: 'చట్టం యొక్క అధికారం లేకుండా ఏ పన్ను విధించరాదు లేదా వసూలు చేయరాదు అని ఆదేశిస్తుంది.' },
            { article: 'ఆర్టికల్ 280', description: 'కేంద్ర మరియు రాష్ట్రాల మధ్య ఆదాయాల పంపిణీని సిఫార్సు చేయడానికి ఒక ఆర్థిక కమిషన్‌ను ίδρυση చేయడానికి నిబంధనలు చేస్తుంది.' },
            { article: 'ఆర్టికల్ 300A', description: 'ఏ వ్యక్తి అయినా చట్టం యొక్క అధికారం లేకుండా తన ఆస్తి నుండి वंचितం చేయబడడు అని పేర్కొంది. ఇది ప్రాథమిక హక్కుల నుండి మార్చబడింది.' }
        ]
    },
    {
        id: 'భాగం XIII',
        title: 'భారతదేశ భూభాగంలో వాణిజ్యం, వ్యాపారం మరియు రవాణా',
        articles: 'ఆర్టికల్స్ 301–307',
        description: 'భారతదేశం యొక్క మొత్తం భూభాగంలో వాణిజ్యం, వ్యాపారం మరియు రవాణా స్వేచ్ఛను హామీ ఇస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 301', description: 'భారతదేశం యొక్క మొత్తం భూభాగంలో వాణిజ్యం, వ్యాపారం మరియు రవాణా స్వేచ్ఛను హామీ ఇస్తుంది, ఈ భాగం యొక్క ఇతర నిబంధనలకు లోబడి.' },
            { article: 'ఆర్టికల్ 302', description: 'ప్రజా ప్రయోజనాల దృష్ట్యా వాణిజ్యం, వ్యాపారం మరియు రవాణాపై ఆంక్షలు విధించే అధికారాన్ని పార్లమెంటుకు ఇస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XIV',
        title: 'కేంద్ర మరియు రాష్ట్రాల కింద సేవలు',
        articles: 'ఆర్టికల్స్ 308–323',
        description: 'కేంద్ర మరియు రాష్ట్రాల కోసం పబ్లిక్ సర్వీస్ కమిషన్‌లతో సహా ప్రభుత్వ సేవలతో వ్యవహరిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 311', description: 'సివిల్ సర్వెంట్లకు αυθαίρεత తొలగింపు, తొలగింపు లేదా पदावनతికి எதிராக రక్షణ కల్పిస్తుంది.' },
            { article: 'ఆర్టికల్ 315', description: 'కేంద్రానికి ఒక పబ్లిక్ సర్వీస్ కమిషన్ మరియు ప్రతి రాష్ట్రానికి ఒక పబ్లిక్ సర్వీస్ కమిషన్‌ను ίδρυση చేయడానికి నిబంధనలు చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XIVA',
        title: 'ట్రిబ్యునల్స్',
        articles: 'ఆర్టికల్స్ 323A–323B',
        description: 'పార్లమెంటు మరియు రాష్ట్ర శాసనసభలకు నిర్దిష్ట వివాదాల కోసం ట్రిబ్యునల్స్‌ను ίδρυση చేసే అధికారం ఇస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 323A', description: 'ప్రభుత్వ సేవలకు నియమించబడిన వ్యక్తుల నియామకం మరియు సేవా నిబంధనలకు సంబంధించిన వివాదాల தீர்ப்பு కోసం నిబంధనలు చేయడానికి పార్లమెంటును అనుమతిస్తుంది.' },
            { article: 'ఆర్టికల్ 323B', description: 'పన్నులు మరియు విదేశీ మారకం వంటి ఇతర విషయాల కోసం ట్రిబ్యునల్స్‌ను ίδρυση చేయడానికి తగిన శాసనసభకు అధికారం ఇస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XV',
        title: 'ఎన్నికలు',
        articles: 'ఆర్టికల్స్ 324–329A',
        description: 'స్వతంత్ర మరియు నిష్పక్షపాత ఎన్నికలను నిర్ధారించడానికి ఒక స్వతంత్ర ఎన్నికల కమిషన్ కోసం నిబంధనలు చేస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 324', description: 'ఒక ఎన్నికల కమిషన్‌లో ఎన్నికల పర్యవేక్షణ, మార్గదర్శకత్వం మరియు నియంత్రణను అందిస్తుంది.' },
            { article: 'ఆర్టికల్ 326', description: 'ప్రజల సభ మరియు రాష్ట్రాల శాసనసభలకు ఎన్నికలు వయోజన ఓటు హక్కు ఆధారంగా జరగాలని నిబంధనలు చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XVI',
        title: 'కొన్ని వర్గాలకు సంబంధించిన ప్రత్యేక నిబంధనలు',
        articles: 'ఆర్టికల్స్ 330–342',
        description: 'షెడ్యూల్డ్ కులాలు, షెడ్యూల్డ్ తెగలు మరియు ఆంగ్లో-ఇండియన్లకు సీట్ల రిజర్వేషన్ కోసం ప్రత్యేక నిబంధనలను కలిగి ఉంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 330', description: 'ప్రజల సభలో (లోక్‌సభ) షెడ్యూల్డ్ కులాలు మరియు షెడ్యూల్డ్ తెగలకు సీట్ల రిజర్వేషన్ కోసం నిబంధనలు చేస్తుంది.' },
            { article: 'ఆర్టికల్ 338', description: 'షెడ్యూల్డ్ కులాల ప్రయోజనాలను కాపాడటానికి జాతీయ షెడ్యూల్డ్ కులాల కమిషన్‌ను ఏర్పాటు చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XVII',
        title: 'అధికారిక భాష',
        articles: 'ఆర్టికల్స్ 343–351',
        description: 'కేంద్ర అధికారిక భాష, ప్రాంతీయ భాషలు మరియు న్యాయవ్యవస్థ యొక్క భాషను నిర్దేశిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 343', description: 'దేవనాగరి లిపిలో హిందీని కేంద్ర అధికారిక భాషగా మరియు రాజ్యాంగం ప్రారంభమైనప్పటి నుండి 15 సంవత్సరాల కాలానికి ఇంగ్లీషును సహ-అధికారిక భాషగా ప్రకటిస్తుంది.' },
            { article: 'ఆర్టికల్ 351', description: 'హిందీ భాష వ్యాప్తిని ప్రోత్సహించడానికి కేంద్రాన్ని నిర్దేశిస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XVIII',
        title: 'అత్యవసర నిబంధనలు',
        articles: 'ఆర్టికల్స్ 352–360',
        description: 'జాతీయ అత్యవసర పరిస్థితి, రాష్ట్ర అత్యవసర పరిస్థితి (రాష్ట్రపతి పాలన) మరియు ఆర్థిక అత్యవసర పరిస్థితి కోసం నిబంధనలను వివరిస్తుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 352', description: 'యుద్ధం, బాహ్య దాడి లేదా సాయుధ తిరుగుబాటు ఆధారంగా జాతీయ అత్యవసర పరిస్థితిని ప్రకటించడానికి రాష్ట్రపతిని అనుమతిస్తుంది.' },
            { article: 'ఆర్టికల్ 356', description: 'రాజ్యాంగ యంత్రాంగం విఫలమైతే ఒక రాష్ట్రంలో రాష్ట్రపతి పాలనను ಹೇರಲು రాష్ట్రపతికి అధికారం ఇస్తుంది.' },
            { article: 'ఆర్టికల్ 360', description: 'భారతదేశ ఆర్థిక స్థిరత్వానికి ముప్పు వాటిల్లినట్లయితే ఆర్థిక అత్యవసర పరిస్థితిని ప్రకటించడానికి నిబంధనలు చేస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XIX',
        title: 'ఇతరాలు',
        articles: 'ఆర్టికల్స్ 361–367',
        description: 'రాష్ట్రపతి మరియు గవర్నర్లకు రక్షణ వంటి ఇతర నిబంధనలను కలిగి ఉంటుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 361', description: 'రాష్ట్రపతి మరియు గవర్నర్లకు వారి పదవీకాలంలో క్రిమినల్ നടപടികളிலிருந்து చట్టపరమైన రక్షణ కల్పిస్తుంది.' }
        ]
    },
    {
        id: 'భాగం XX',
        title: 'రాజ్యాంగ సవరణ',
        articles: 'ఆర్టికల్ 368',
        description: 'వளைந்து கொடுக்கும் தன்மை మరియు விறைப்புத்தன்மையை సమநிலைப்படுத்தி, రాజ్యాంగాన్ని సవరించడానికి ప్రక్రియను கோடிட்டுக் காட்டுகிறது.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 368', description: 'రాజ్యాంగాన్ని సవరించడానికి పార్లమెంటుకు అధికారం ఇస్తుంది మరియు దాని కోసం ప్రక్రియను నిర్దేశిస్తుంది, దీనికి ఒక ప్రత్యేక మెజారిటీ అవసరం.' }
        ]
    },
    {
        id: 'భాగం XXI',
        title: 'తాత్కాలిక, పరివర్తన మరియు ప్రత్యేక నిబంధనలు',
        articles: 'ఆర్టికల్స్ 369–392',
        description: 'కొన్ని రాష్ట్రాల కోసం తాత్కాలిక, పరివర్తన మరియు ప్రత్యేక నిబంధనలను కలిగి ఉంటుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 370', description: 'జమ్మూ మరియు కాశ్మీర్‌కు ప్రత్యేక స్వయంప్రతిపత్త హోదా మంజూరు చేయబడింది. (దాని ಕಾರ್ಯಾಚರಣೆಯ సామర్థ్యం 2019 లో మార్చబడింది).' }
        ]
    },
    {
        id: 'భాగం XXII',
        title: 'చిన్న శీర్షిక, ప్రారంభం, హిందీలో అధికారిక పాఠం మరియు రద్దులు',
        articles: 'ఆర్టికల్స్ 393–395',
        description: 'రాజ్యాంగం యొక్క చిన్న శీర్షిక, దాని ప్రారంభ తేదీ మరియు మునుపటి చట్టాల రద్దులను కలిగి ఉంటుంది.',
        detailedArticles: [
            { article: 'ఆర్టికల్ 393', description: 'ఈ రాజ్యాంగాన్ని "భారత రాజ్యాంగం" అని పిలవవచ్చని పేర్కొంది.' },
            { article: 'ఆర్టికల్ 395', description: 'భారత స్వాతంత్ర్య చట్టం, 1947, మరియు భారత ప్రభుత్వ చట్టం, 1935 ను రద్దు చేస్తుంది.' }
        ]
    },
];

const te: TranslationSet = {
    authPage: {
        title: 'న్యాయసహాయక్',
    },
    authForm: {
        welcomeBack: 'తిరిగి స్వాగతం',
        signInToContinue: 'మీ వర్చువల్ కోర్ట్‌రూమ్‌కు కొనసాగడానికి సైన్ ఇన్ చేయండి.',
        usernameLabel: 'వినియోగదారు పేరు',
        usernamePlaceholder: 'మీ_వినియోగదారు_పేరు',
        passwordLabel: 'పాస్‌వర్డ్',
        passwordPlaceholder: '••••••••',
        signInButton: 'సైన్ ఇన్ చేయండి',
        orContinueWith: 'లేదా దీనితో కొనసాగండి',
        googleButton: 'గూగుల్',
        createAccount: 'ఒక ఖాతాను సృష్టించండి',
        usePhoneOrGoogle: 'ప్రారంభించడానికి మీ ఫోన్ నంబర్ లేదా గూగుల్‌ను ఉపయోగించండి.',
        phoneLabel: 'ఫోన్ నంబర్',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'OTP పంపండి',
        verifyOtpButton: 'OTPని ధృవీకరించి సైన్ అప్ చేయండి',
        signInTab: "సైన్ ఇన్",
        signUpTab: "సైన్ అప్",
        signInFailed: "సైన్ ఇన్ విఫలమైంది",
        invalidCredentials: "తప్పుడు వినియోగదారు పేరు లేదా పాస్‌వర్డ్.",
        noAccount: "ఖాతా కనుగొనబడలేదు. దయచేసి సైన్ అప్ చేయండి.",
        otpSent: "OTP పంపబడింది",
        otpSentTo: "ఒక OTP {phone} కు పంపబడింది.",
    },
    setupProfilePage: {
        title: 'న్యాయసహాయక్',
    },
    setupProfileForm: {
        oneLastStep: 'ఒక చివరి దశ',
        createUsernamePassword: 'మీ ఖాతా కోసం ఒక వినియోగదారు పేరు మరియు పాస్‌వర్డ్‌ను సృష్టించండి.',
        usernameLabel: 'వినియోగదారు పేరు',
        usernamePlaceholder: 'మీ_వినియోగదారు_పేరు',
        passwordLabel: 'పాస్‌వర్డ్',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'ప్రొఫైల్‌ను పూర్తి చేసి కొనసాగండి',
        genderLabel: 'లింగం',
        genderPlaceholder: 'మీ లింగాన్ని ఎంచుకోండి',
    },
    selectLanguagePage: {
        title: 'న్యాయసహాయక్',
    },
    languageSelectorForm: {
        selectYourLanguage: 'మీ భాషను ఎంచుకోండి',
        choosePreferredLanguage: 'అప్లికేషన్ ఇంటర్‌ఫేస్ కోసం మీకు ఇష్టమైన భాషను ఎంచుకోండి.',
        languageLabel: 'భాష',
        selectLanguagePlaceholder: 'ఒక భాషను ఎంచుకోండి',
        goToDashboardButton: 'డాష్‌బోర్డ్‌కు వెళ్లండి',
    },
    dashboard: {
        nav: {
            courtroom: "కోర్ట్‌రూమ్",
            constitutionGuide: "రాజ్యాంగ మార్గదర్శి",
            constitutionExplorer: "రాజ్యాంగ ఎక్స్‌ప్లోరర్",
            aiPerformanceAnalytics: "AI పనితీరు విశ్లేషణ",
            nearbyCourts: "సమీప కోర్టులు",
            courtGuide: "కోర్టు మార్గదర్శి",
            legalLegends: "చట్టపరమైన దిగ్గజాలు",
            settings: "సెట్టింగ్‌లు & అనుకూలత",
        },
        toggleMenu: "మెనూను టోగుల్ చేయండి",
        nyayaSahayak: "న్యాయసహాయక్",
    },
    myAccountDialog: {
        myAccount: "నా ఖాతా",
        manageDetails: "మీ ఖాతా వివరాలను ఇక్కడ వీక్షించండి మరియు నిర్వహించండి.",
        profileTab: "ప్రొఫైల్",
        changePasswordTab: "పాస్‌వర్డ్ మార్చండి",
        resetPasswordTab: "పాస్‌వర్డ్‌ను రీసెట్ చేయండి",
        uploadAvatarHint: "అప్‌లోడ్ చేయండి",
        avatarUpdated: "అవతార్ నవీకరించబడింది",
        newAvatarSaved: "మీ కొత్త అవతార్ సేవ్ చేయబడింది.",
        invalidFile: "తప్పుడు ఫైల్",
        selectValidImage: "దయచేసి సరైన చిత్ర ఫైల్‌ను ఎంచుకోండి (PNG, JPG).",
        usernameLabel: "వినియోగదారు పేరు",
        phoneLabel: "ఫోన్",
        emailLabel: "ఇమెయిల్",
        genderLabel: "లింగం",
        selectGenderPlaceholder: "లింగాన్ని ఎంచుకోండి",
        male: "పురుషుడు",
        female: "స్త్రీ",
        languageLabel: "భాష",
        languageUpdated: "భాష నవీకరించబడింది",
        languageChanged: "ఇంటర్‌ఫేస్ భాష మార్చబడింది.",
        genderUpdated: "లింగం నవీకరించబడింది",
        genderSaved: "మీ లింగం సేవ్ చేయబడింది.",
        profileUpdated: "ప్రొఫైల్ నవీకరించబడింది",
        detailsSaved: "మీ వివరాలు సేవ్ చేయబడ్డాయి.",
        editProfileButton: "ప్రొఫైల్‌ను సవరించండి",
        cancelButton: "రద్దు చేయండి",
        saveButton: "సేవ్ చేయండి",
        oldPasswordLabel: "పాత పాస్‌వర్డ్",
        newPasswordLabel: "కొత్త పాస్‌వర్డ్",
        confirmPasswordLabel: "కొత్త పాస్‌వర్డ్‌ను నిర్ధారించండి",
        changePasswordButton: "పాస్‌వర్డ్ మార్చండి",
        passwordChangedSuccess: "పాస్‌వర్డ్ విజయవంతంగా మార్చబడింది.",
        incorrectOldPassword: "తప్పుడు పాత పాస్‌వర్డ్.",
        error: "లోపం",
        couldNotFindUserData: "వినియోగదారు డేటా కనుగొనబడలేదు.",
        phoneNumberLabel: "ఫోన్ నంబర్",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "కొత్త పాస్‌వర్డ్ కనీసం 8 అక్షరాలు ఉండాలి.",
        otpSent: "OTP పంపబడింది",
        otpSentToPhone: "మీ ఫోన్‌కు ఒక OTP పంపబడింది.",
        passwordResetSuccess: "పాస్‌వర్డ్ విజయవంతంగా రీసెట్ చేయబడింది.",
        phoneMismatch: "ఫోన్ నంబర్ ఖాతాతో సరిపోలడం లేదు.",
        couldNotReset: "పాస్‌వర్డ్‌ను రీసెట్ చేయడం సాధ్యం కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.",
        sendOtpButton: "OTP పంపండి",
        resetAndVerifyButton: "రీసెట్ చేసి ధృవీకరించండి",
        signOutButton: "సైన్ అవుట్ చేయండి",
    },
    courtroomSim: {
        title: "కోర్ట్‌రూమ్ వీక్షణ",
        description: "శరీర భాష విశ్లేషణ కోసం మీ ప్రత్యక్ష వెబ్‌క్యామ్ ఫీడ్.",
        trialPaused: "విచారణ నిలిపివేయబడింది",
        cameraAccessDenied: "కెమెరా యాక్సెస్ నిరాకరించబడింది",
        enableCamera: "ఈ లక్షణాన్ని ఉపయోగించడానికి మీ బ్రౌజర్ సెట్టింగ్‌లలో కెమెరా అనుమతులను ప్రారంభించండి.",
        evidenceScreenTitle: "డిజిటల్ సాక్ష్యం స్క్రీన్",
        evidenceScreenDescription: "సాక్ష్యాన్ని ఇక్కడ సమీక్షించండి మరియు ప్రదర్శించండి. పరస్పర చర్య చేయడానికి నియంత్రణలను ఉపయోగించండి.",
        firTab: "FIR",
        chargeSheetTab: "ఛార్జ్ షీట్",
        forensicReportTab: "ఫోరెన్సిక్ నివేదిక",
        firTitle: "మొదటి సమాచార నివేదిక",
        firDescription: "AI సంభావ్య సంబంధిత నిబంధనలను హైలైట్ చేసింది.",
        imageEvidenceTitle: "చిత్ర సాక్ష్యం: నేర స్థలం",
        imageEvidenceDescription: "పాన్ చేయడానికి లాగండి, జూమ్ చేయడానికి స్క్రోల్ చేయండి.",
        videoForensicsTitle: "వీడియో ఫోరెన్సిక్స్: CCTV ఫుటేజ్",
        videoForensicsDescription: "టైమ్‌లైన్‌లో నావిగేట్ చేయడానికి స్క్రబ్బర్‌ను ఉపయోగించండి.",
        videoPlaceholder: "వీడియో ప్లేయర్ ప్లేస్‌హోల్డర్",
        livePerformanceTitle: "ప్రత్యక్ష ప్రదర్శన & నియంత్రణలు",
        livePerformanceDescriptionRunning: "సిమ్యులేషన్ నడుస్తోంది.",
        livePerformanceDescriptionPaused: "ప్రత్యక్ష అభిప్రాయాన్ని పొందడానికి విచారణను ప్రారంభించండి.",
        voiceMetrics: "వాయిస్ మెట్రిక్స్",
        bodyLanguage: "శరీర భాష",
        goodPosture: "మంచి భంగిమ",
        slouching: "వంగి ఉండటం",
        calmGestures: "ప్రశాంతమైన హావభావాలు",
        fidgeting: "చిరాకు పడటం",
        objectionAccuracy: "అభ్యంతర ఖచ్చితత్వం",
        success: "విజయం",
        lastFailed: "చివరిసారి విఫలమైంది",
        raiseObjection: "అభ్యంతరం లేవనెత్తండి",
        trialNotActive: "విచారణ చురుకుగా లేదు",
        pleaseStartTrial: "అభ్యంతరం లేవనెత్తడానికి దయచేసి విచారణను ప్రారంభించండి.",
        cameraAccessRequired: "కెమెరా యాక్సెస్ అవసరం",
        grantCameraAccess: "కొనసాగడానికి దయచేసి కెమెరా యాక్సెస్ ఇవ్వండి.",
        simulationPaused: "సిమ్యులేషన్ నిలిపివేయబడింది.",
        endTrialButton: "విచారణ ముగించండి",
        startTrialButton: "విచారణ ప్రారంభించండి",
    },
    constitutionExplorer: {
        timelineTitle: "రాజ్యాంగ కాలక్రమం",
        timelineDescription: "రాజ్యాంగ వివరణలు ఎలా అభివృద్ధి చెందాయో చూడటానికి స్లయిడ్ చేయండి లేదా ఒక చిహ్నాన్ని క్లిక్ చేయండి.",
        viewEventForYear: "కోసం ఈవెంట్‌ను వీక్షించండి",
        diffToolTitle: "సవరణ వ్యత్యాస సాధనం",
        diffToolDescription: "సవరణల ద్వారా అది ఎలా మార్చబడిందో చూడటానికి ఒక కథనాన్ని ఎంచుకోండి.",
        selectArticlePlaceholder: "ఒక కథనాన్ని ఎంచుకోండి...",
        amendedArticlesLabel: "సవరించిన కథనాలు",
        inlineViewLabel: "ఇన్‌లైన్ వీక్షణ",
        inlineComparisonTitle: "ఇన్‌లైన్ పోలిక",
        originalTextTitle: "అసలు వచనం",
        modifiedTextTitle: "సవరించిన వచనం",
        pleaseSelectArticle: "పోలికను చూడటానికి దయచేసి ఒక కథనాన్ని ఎంచుకోండి.",
        summarizerTitle: "AI కథన సారాంశకర్త",
        summarizerDescription: "ఏదైనా రాజ్యాంగ కథనం యొక్క శీఘ్ర, నిర్మాణాత్మక సారాంశాన్ని పొందండి.",
        articleNumberLabel: "కథనం సంఖ్య",
        articleNumberPlaceholder: "ఉదా., 21",
        generateSummaryButton: "సారాంశాన్ని రూపొందించండి",
        anErrorOccurred: "ఒక లోపం సంభవించింది",
        failedToGenerateSummary: "సారాంశాన్ని రూపొందించడంలో విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
        summaryAccordionTitle: "కథనం {articleNumber} సారాంశం",
        rightsInvolved: "సంబంధిత హక్కులు",
        keyJudgments: "కీలక తీర్పులు",
        amendments: "సవరణలు",
        limitationsAndExceptions: "పరిమితులు & మినహాయింపులు",
        downloadSummaryButton: "సారాంశాన్ని డౌన్‌లోడ్ చేయండి",
        downloadInitiated: "డౌన్‌లోడ్ ప్రారంభించబడింది",
        downloadInfo: "సారాంశ డేటా కోసం కన్సోల్‌ను తనిఖీ చేయండి. PDF ఉత్పత్తి ఇక్కడ హుక్ చేయబడవచ్చు.",
        timelineEvents: teTimelineEvents,
    },
    constitutionGuide: {
        title: 'భారత రాజ్యాంగ మార్గదర్శి',
        description: 'భారత రాజ్యాంగంలోని భాగాలకు పూర్తి మార్గదర్శి. భాగం, శీర్షిక లేదా కథన సంఖ్య ద్వారా శోధించండి.',
        searchPlaceholder: "భాగాలను శోధించండి, ఉదా., 'భాగం III' లేదా 'ప్రాథమిక హక్కులు'...",
        viewMore: "వివరాలను చూడటానికి మరిన్ని చూడండి",
        noPartsFound: "మీ శోధనకు సరిపోయే భాగాలు కనుగొనబడలేదు.",
        parts: teConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "కోర్ట్‌రూమ్ నియమాలు & నిబంధనలు",
        rulesDescription: "భారతదేశంలోని వివిధ కోర్టు స్థాయిలకు సాధారణ విధానాలు మరియు నియమాలు.",
        districtCourtTab: "జిల్లా కోర్టు",
        highCourtTab: "హైకోర్టు",
        supremeCourtTab: "సుప్రీం కోర్టు",
        filingTitle: "ఫైలింగ్ మరియు డాక్యుమెంటేషన్",
        filingContent: "కేసులు ఒక ఫిర్యాదు లేదా పిటిషన్‌ను దాఖలు చేయడం ద్వారా ప్రారంభించబడతాయి, దానితో పాటు అన్ని సంబంధిత పత్రాలు ఉండాలి. అన్ని సమర్పణలు కోర్టు నిబంధనల ప్రకారం సరిగ్గా స్టాంప్ చేయబడి, పేజీలు వేయబడి, సూచిక చేయబడి ఉండాలి, అవి విచారణకు అంగీకరించబడతాయని నిర్ధారించడానికి. డిజిటలైజేషన్ పెరుగుదలతో, అనేక జిల్లా కోర్టులు ఇప్పుడు నిర్దేశిత పోర్టల్‌ల ద్వారా ఇ-ఫైలింగ్‌ను ప్రోత్సహిస్తున్నాయి లేదా తప్పనిసరి చేస్తున్నాయి, ఇది ప్రక్రియను సులభతరం చేస్తుంది మరియు ఒక డిజిటల్ రికార్డును సృష్టిస్తుంది.",
        proceedingsTitle: "కార్యకలాపాలు",
        proceedingsContent: "కార్యకలాపాలు సాధారణంగా రాష్ట్ర ప్రాంతీయ భాషలో నిర్వహించబడతాయి, అయితే ఇంగ్లీష్ కూడా ఉపయోగించబడవచ్చు, ఇది కోర్టు మరియు సంబంధిత పార్టీల ప్రాధాన్యతలపై ఆధారపడి ఉంటుంది. విచారణ యొక్క ప్రధాన భాగం సాక్షుల ప్రధాన పరీక్ష, క్రాస్-ఎగ్జామినేషన్ మరియు పునఃపరీక్షను కలిగి ఉంటుంది, ఇక్కడ సాక్ష్యం ప్రదర్శించబడి సవాలు చేయబడుతుంది. సివిల్ ప్రొసీజర్ కోడ్ లేదా క్రిమినల్ ప్రొసీజర్ కోడ్‌కు కట్టుబడి ఉండటం తప్పనిసరి.",
        jurisdictionTitle: "అధికార పరిధి",
        jurisdictionContent: "జిల్లా కోర్టులు ఒక జిల్లాలో అసలు సివిల్ అధికార పరిధి యొక్క ప్రధాన కోర్టులు. వాటి అధికారం ప్రాదేశిక పరిమితుల ద్వారా నిర్వచించబడింది, అంటే అవి వాటి భౌగోళిక ప్రాంతంలో తలెత్తే కేసులను విచారిస్తాయి, మరియు ద్రవ్య పరిమితులు, అవి తీర్పు చెప్పగల వివాదాల ద్రవ్య విలువను పరిమితం చేస్తాయి. అవి క్రిమినల్ ప్రొసీజర్ కోడ్ కింద తీవ్రమైన నేరాలకు ప్రాథమిక క్రిమినల్ కోర్టులుగా కూడా పనిచేస్తాయి.",
        appellateJurisdictionTitle: "అప్పీలేట్ అధికార పరిధి",
        appellateJurisdictionContent: "హైకోర్టులు ప్రధానంగా అప్పీలేట్ అధికార పరిధిని వినియోగిస్తాయి, జిల్లా కోర్టులు మరియు వివిధ ట్రిబ్యునళ్లతో సహా దిగువ కోర్టుల తీర్పుల నుండి అప్పీళ్లను విచారిస్తాయి. ఇది విచారణ దశలో చేసిన లోపాలను సరిదిద్దడానికి చట్టపరమైన మరియు వాస్తవ అన్వేషణలను సమీక్షించడానికి అనుమతిస్తుంది. రాజ్యాంగంలోని ఆర్టికల్ 226 కింద, ప్రాథమిక హక్కుల అమలు కోసం మరియు ఇతర చట్టపరమైన ప్రయోజనాల కోసం రిట్‌లను జారీ చేయడానికి అసలు అధికార పరిధిని కూడా కలిగి ఉన్నాయి.",
        lawyersConductTitle: "న్యాయవాదుల ప్రవర్తన",
        lawyersConductContent: "హైకోర్టు ముందు హాజరయ్యే న్యాయవాదులు, అడ్వకేట్స్ యాక్ట్ మరియు బార్ కౌన్సిల్ ఆఫ్ ఇండియా నిర్దేశించిన కఠినమైన ప్రవర్తనా నియమావళికి కట్టుబడి ఉండాలి. ఇందులో సీనియర్ న్యాయవాదులు ధరించే గౌను వంటి నిర్దిష్ట దుస్తుల కోడ్ అవసరాలు మరియు బెంచ్‌ను ఉద్దేశించి ప్రసంగించేటప్పుడు వృత్తిపరమైన మర్యాదలు ఉన్నాయి. వారి ప్రాథమిక విధి కోర్టు పట్ల ఉంటుంది, వాదనలు నిజాయితీగా మరియు గౌరవప్రదంగా ప్రదర్శించబడతాయని నిర్ధారిస్తుంది.",
        slpTitle: "ప్రత్యేక లీవ్ పిటిషన్లు (SLP)",
        slpContent: "రాజ్యాంగంలోని ఆర్టికల్ 136 కింద, సుప్రీంకోర్టుకు భారతదేశంలోని ఏ కోర్టు లేదా ట్రిబ్యునల్ నుండి ఏ తీర్పు, డిక్రీ లేదా ఉత్తర్వుకు వ్యతిరేకంగా అప్పీల్ చేయడానికి 'ప్రత్యేక సెలవు' మంజూరు చేయడానికి అసాధారణ విచక్షణాధికారం ఉంది. ఇది ఒక హక్కు కాదు, కానీ చట్టం యొక్క గణనీయమైన ప్రశ్న లేదా న్యాయం యొక్క స్థూల తప్పిదం ఉన్న కేసులలో మాత్రమే మంజూరు చేయబడిన ఒక విశేషం. ఒక SLP సుప్రీంకోర్టు జాతీయ ప్రాముఖ్యత ఉన్న కేసులను లేదా గణనీయమైన చట్టపరమైన లోపం ఉన్న చోట విచారించడానికి అనుమతిస్తుంది.",
        courtLanguageTitle: "కోర్టు భాష",
        courtLanguageContent: "రాజ్యాంగంలోని ఆర్టికల్ 348 ప్రకారం, భారత సుప్రీంకోర్టులోని అన్ని కార్యకలాపాలు ప్రత్యేకంగా ఇంగ్లీషులో నిర్వహించబడాలి. ఇది దేశంలోని అత్యున్నత న్యాయస్థానంలో ఏకరూపత మరియు స్పష్టతను నిర్ధారిస్తుంది, ఎందుకంటే సుప్రీంకోర్టు నుండి తీర్పులు మరియు ఉత్తర్వులు దేశంలోని అన్ని ఇతర కోర్టులకు కట్టుబడి ఉండే పూర్వాపరాలను నిర్దేశిస్తాయి. అందువల్ల అన్ని ఫైలింగ్‌లు, మౌఖిక వాదనలు మరియు వ్రాతపూర్వక సమర్పణలు ఇంగ్లీషులో ఉండాలి.",
        dressCodeTitle: "అధికారిక దుస్తుల కోడ్",
        dressCodeDescription: "కోర్ట్‌రూమ్ మర్యాదను పాటించడానికి తప్పనిసరి దుస్తులు.",
        advocatesMen: "న్యాయవాదులు (పురుషులు)",
        advocatesMenDesc: "పురుష న్యాయవాదులు ఒక నల్ల బటన్-అప్ కోట్, చప్కాన్, అచ్కాన్ లేదా షేర్వానీ, ఒక తెల్ల చొక్కా మరియు ఒక తెల్ల బ్యాండ్ (నెక్ టై) ధరించాలి. ఈ దుస్తులపై కోర్టు కార్యకలాపాల సమయంలో ఒక నల్ల న్యాయవాది గౌను ధరిస్తారు. ఈ అధికారిక దుస్తులు కోర్టులో వృత్తి నైపుణ్యం మరియు మర్యాదను పాటించడానికి బార్ కౌన్సిల్ ఆఫ్ ఇండియాచే తప్పనిసరి చేయబడ్డాయి.",
        advocatesWomen: "న్యాయవాదులు (మహిళలు)",
        advocatesWomenDesc: "మహిళా న్యాయవాదులు ఒక తెల్ల చీర లేదా ఒక నల్ల కోటుతో ఒక తెల్ల సల్వార్-కమీజుతో సహా ఒక వృత్తిపరమైన దుస్తుల కోడ్‌కు కట్టుబడి ఉండాలి. ప్రత్యామ్నాయంగా, వారు నల్ల ప్యాంటు లేదా స్కర్టుతో ఒక తెల్ల చొక్కా ధరించవచ్చు. ఒక తెల్ల బ్యాండ్ మరియు ఒక నల్ల న్యాయవాది గౌను దుస్తుల యొక్క ముఖ్యమైన భాగాలు, కోర్టులో ఒకే రకమైన మరియు గౌరవప్రదమైన రూపాన్ని నిర్ధారిస్తాయి.",
        judges: "న్యాయమూర్తులు",
        judgesDesc: "భారతదేశంలోని న్యాయమూర్తులు ఒక తెల్ల చొక్కా మరియు ప్యాంటుపై ఒక అధికారిక నల్ల గౌను ధరిస్తారు, ఒక తెల్ల నెక్ బ్యాండ్ ద్వారా పూర్తి చేయబడుతుంది. ఈ దుస్తులు వారిని న్యాయవాదుల నుండి వేరు చేస్తాయి మరియు వారి అధికారం మరియు నిష్పాక్షికతను సూచిస్తాయి. గౌను మరియు ఇతర అంశాల యొక్క నిర్దిష్ట రూపకల్పన, అది దిగువ కోర్టు, హైకోర్టు లేదా సుప్రీంకోర్టు అయినా, నిర్దిష్ట కోర్టు యొక్క సంప్రదాయాల ఆధారంగా కొద్దిగా మారవచ్చు.",
        lawStudents: "చట్ట విద్యార్థులు/ఇంటర్న్‌లు",
        lawStudentsDesc: "అధికారిక దుస్తులు, సాధారణంగా ఒక తెల్ల చొక్కా, నల్ల ప్యాంటు మరియు ఒక నల్ల కోటు/బ్లేజర్. నెక్ బ్యాండ్ సాధారణంగా ఇంటర్న్‌లచే ధరించబడదు.",
        etiquetteTitle: "కోర్ట్‌రూమ్ మర్యాద & ప్రవర్తన",
        etiquetteDescription: "కోర్టు లోపల వృత్తిపరమైన ప్రవర్తన కోసం మార్గదర్శకాలు. వీటిని పాటించడం న్యాయ ప్రక్రియ పట్ల గౌరవాన్ని ప్రదర్శిస్తుంది.",
        do: "చేయండి",
        dont: "చేయవద్దు",
        respectTitle: "సరైన గౌరవం చూపండి",
        respectDesc: "ప్రవేశించేటప్పుడు మరియు నిష్క్రమించేటప్పుడు ఎల్లప్పుడూ కోర్టుకు నమస్కరించండి. న్యాయమూర్తులు కోర్ట్‌రూమ్‌లోకి ప్రవేశించినప్పుడు లేదా నిష్క్రమించినప్పుడు నిలబడండి. కోర్టు యొక్క గౌరవాన్ని కాపాడటానికి న్యాయమూర్తిని అధికారికంగా \"యువర్ లార్డ్‌షిప్/లేడీషిప్\" లేదా \"యువర్ ఆనర్\" అని సంబోధించండి.",
        speakClearlyTitle: "స్పష్టంగా మరియు ఓపికగా మాట్లాడండి",
        speakClearlyDesc: "మీ వాదనలను స్పష్టంగా మరియు మితమైన వేగంతో వ్యక్తీకరించండి. మాట్లాడటానికి మీ వంతు కోసం వేచి ఉండండి మరియు న్యాయమూర్తిని లేదా ప్రత్యర్థి న్యాయవాదిని ఎప్పుడూ అంతరాయం కలిగించవద్దు. ఒప్పించడానికి మరియు వృత్తిపరంగా ఉండటానికి ఓపిక మరియు స్పష్టత కీలకం.",
        composureTitle: "సంయమనం పాటించండి",
        composureDesc: "వివాదాస్పద వాదనల సమయంలో కూడా ప్రశాంతంగా మరియు వృత్తిపరంగా ఉండండి. భావోద్వేగ విస్ఫోటనాలు లేదా అగౌరవకరమైన ప్రవర్తన మీ విశ్వసనీయతను దెబ్బతీస్తాయి మరియు కోర్టుచే ధిక్కారంగా పరిగణించబడతాయి. వృత్తి నైపుణ్యం అత్యంత ముఖ్యం.",
        distractionsTitle: "అంతరాయాలు కలిగించవద్దు",
        distractionsDesc: "కోర్ట్‌రూమ్‌లో ఎప్పుడూ మొబైల్ ఫోన్‌లను ఉపయోగించవద్దు, తినవద్దు లేదా చూయింగ్ గమ్ నమలవద్దు. అన్ని ఎలక్ట్రానిక్ పరికరాలు స్విచ్ ఆఫ్ చేయబడి లేదా పూర్తి నిశ్శబ్ద మోడ్‌లో ఉండాలి. ఏ రకమైన అంతరాయం కోర్టు కార్యకలాపాలను అగౌరవపరుస్తుంది.",
        addressCounselTitle: "న్యాయవాదిని నేరుగా సంబోధించవద్దు",
        addressCounselDesc: "వాదనల సమయంలో ప్రత్యర్థి న్యాయవాదిని నేరుగా సంబోధించడం మానుకోండి. అన్ని సమర్పణలు, అభ్యంతరాలు మరియు వ్యాఖ్యలు న్యాయమూర్తికి నిర్దేశించబడాలి. ఇది ప్రక్రియాత్మక క్రమాన్ని నిర్వహిస్తుంది మరియు వ్యక్తిగత ఘర్షణలను నివారిస్తుంది.",
        misleadCourtTitle: "కోర్టును తప్పుదోవ పట్టించవద్దు",
        misleadCourtDesc: "ఎప్పుడూ తప్పుడు సమాచారాన్ని ప్రదర్శించవద్దు లేదా తెలిసి కోర్టును తప్పుదోవ పట్టించవద్దు. ఒక న్యాయవాది యొక్క ప్రాథమిక విధి కోర్టు మరియు న్యాయ పరిపాలన పట్ల ఉంటుంది. నిజాయితీ లేకపోవడం, బార్ నుండి బహిష్కరణతో సహా తీవ్రమైన వృత్తిపరమైన పరిణామాలకు దారితీస్తుంది.",
    },
    legalLegends: {
        title: "ప్రేరణాత్మక చట్టపరమైన దిగ్గజాలు",
        description: "భారతదేశ న్యాయవ్యవస్థను తీర్చిదిద్దిన చట్టపరమైన మేధావుల కథలను కనుగొనండి.",
        notableCasesLabel: "గుర్తించదగిన కేసులు",
        impactLabel: "ప్రభావం",
        legends: {
            ambedkar: {
                description: "భారత రాజ్యాంగ ప్రధాన శిల్పి. అతను కుల వివక్షకు వ్యతిరేకంగా పోరాడి, భారతదేశంలో సమానత్వం మరియు సామాజిక న్యాయానికి పునాది వేశాడు.",
                notableCases: "భారత రాజ్యాంగ ముసాయిదా, ఆలయ ప్రవేశ ఉద్యమం",
                impact: "అంటరానితనాన్ని రద్దు చేసి, ప్రాథమిక హక్కులను ప్రవేశపెట్టి, భారత సమాజంలో సమానత్వాన్ని నిర్ధారించారు."
            },
            khanna: {
                description: "అత్యవసర పరిస్థితి సమయంలో ఏడీఎం జబల్పూర్ కేసులో తన శక్తివంతమైన అసమ్మతికి ప్రసిద్ధి. అతను పౌర స్వేచ్ఛలు మరియు ప్రజాస్వామ్యం కోసం ధైర్యంగా నిలబడ్డాడు.",
                notableCases: "ఏడీఎం జబల్పూర్ వర్సెస్ శివకాంత్ శుక్లా (1976)",
                impact: "అతని అసమ్మతి న్యాయ స్వాతంత్ర్యానికి చిహ్నంగా మారింది మరియు తరువాత భారతదేశంలో మానవ హక్కుల న్యాయశాస్త్రాన్ని ప్రభావితం చేసింది."
            },
            faliNariman: {
                description: "భారతదేశం యొక్క అత్యంత గౌరవనీయమైన రాజ్యాంగ న్యాయవాదులలో ఒకరు. అతను ప్రధాన అంతర్జాతీయ మధ్యవర్తిత్వాలలో భారతదేశానికి ప్రాతినిధ్యం వహించాడు మరియు కీలకమైన చట్టపరమైన సిద్ధాంతాలను రూపొందించాడు.",
                notableCases: "గోలక్‌నాథ్ కేసు, నర్మదా డ్యామ్ కేసు",
                impact: "రాజ్యాంగ వివరణ మరియు పర్యావరణ హక్కులను బలోపేతం చేసి, చట్ట పాలనను పరిరక్షించారు."
            },
            palkhivala: {
                description: "ఒక పురాణ రాజ్యాంగ నిపుణుడు మరియు ఆర్థికవేత్త. అతని కోర్ట్‌రూమ్ వాదన భారతదేశ ప్రజాస్వామ్యాన్ని రూపొందించింది మరియు దాని రాజ్యాంగాన్ని పరిరక్షించింది.",
                notableCases: "కేశవానంద భారతి వర్సెస్ కేరళ రాష్ట్రం",
                impact: "ప్రాథమిక నిర్మాణ సిద్ధాంతాన్ని ప్రవేశపెట్టి, పార్లమెంటు ప్రధాన రాజ్యాంగ విలువలను నాశనం చేయలేదని నిర్ధారించారు."
            },
            jaising: {
                description: "భారతదేశం యొక్క ప్రముఖ మానవ హక్కులు మరియు మహిళా హక్కుల న్యాయవాది. భారతదేశపు మొట్టమొదటి మహిళా అదనపు సొలిసిటర్ జనరల్‌గా నియమితులయ్యారు.",
                notableCases: "మేరీ రాయ్ కేసు, గీతా హరిహరన్ కేసు",
                impact: "వ్యక్తిగత చట్టాలలో లింగ సమానత్వానికి మార్గదర్శకత్వం వహించారు మరియు గృహ హింస చట్టాన్ని అమలు చేయడంలో సహాయపడ్డారు."
            },
            sorabjee: {
                description: "ఒక ప్రసిద్ధ రాజ్యాంగ న్యాయవాది మరియు మాజీ అటార్నీ జనరల్. అతను పౌర స్వేచ్ఛలు మరియు పత్రికా స్వేచ్ఛను సమర్థించాడు.",
                notableCases: "ఇండియన్ ఎక్స్‌ప్రెస్ న్యూస్‌పేపర్స్ కేసు, ఎస్.ఆర్. బొమ్మై కేసు",
                impact: "భావ ప్రకటనా స్వేచ్ఛను పరిరక్షించారు మరియు భారత రాజకీయాలలో ఫెడరలిజాన్ని బలోపేతం చేశారు."
            },
            jethmalani: {
                description: "ఒక ధైర్యమైన మరియు నిష్కపటమైన క్రిమినల్ లాయర్. చట్టపరమైన ప్రతిభతో హై-ప్రొఫైల్ మరియు వివాదాస్పద కేసులను సమర్థించినందుకు ప్రసిద్ధి.",
                notableCases: "హర్షద్ మెహతా కేసు, రాజీవ్ గాంధీ హత్య కేసు",
                impact: "చట్టపరమైన రక్షణ హక్కును బలోపేతం చేశారు మరియు చట్టపరమైన సంస్కరణల అవసరాలపై జాతీయ దృష్టిని ఆకర్షించారు."
            },
            iyer: {
                description: "తన సామాజికంగా ప్రగతిశీల తీర్పులకు ప్రసిద్ధి చెందిన ఒక సంస్కరణవాద న్యాయమూర్తి. తన తీర్పుల ద్వారా మానవ హక్కుల పరిధిని విస్తరించారు.",
                notableCases: "మనేకా గాంధీ కేసు, సునీల్ బాత్రా కేసు",
                impact: "న్యాయాన్ని పేదలకు చేరువ చేశారు మరియు PILలను సామాన్యులకు ఒక శక్తివంతమైన చట్టపరమైన సాధనంగా మార్చారు."
            },
            bhagwati: {
                description: "భారతదేశంలో ప్రజా ప్రయోజన వ్యాజ్యాన్ని ప్రవేశపెట్టి ప్రాచుర్యం కల్పించారు. అతని తీర్పులు న్యాయం పొందే అవకాశాన్ని పునర్నిర్వచించాయి.",
                notableCases: "హుస్సేనారా ఖాటూన్ కేసు, ఓల్గా టెల్లిస్ కేసు",
                impact: "అణగారిన వర్గాలకు న్యాయాన్ని మరింత అందుబాటులోకి తెచ్చారు మరియు జీవనోపాధి హక్కును పరిరక్షించారు."
            },
            rfNariman: {
                description: "ఒక ఆధునిక చట్టపరమైన ఆలోచనాపరుడు మరియు సుప్రీంకోర్టు న్యాయమూర్తి, వ్యక్తిగత హక్కులపై మైలురాయి తీర్పులకు ప్రసిద్ధి.",
                notableCases: "సెక్షన్ 377 నేరరహితం, ట్రిపుల్ తలాక్ కేసు",
                impact: "LGBTQ+ హక్కులు మరియు లింగ సమానత్వాన్ని ముందుకు తీసుకెళ్లారు, ప్రగతిశీల చట్టపరమైన ప్రమాణాలను నెలకొల్పారు."
            },
            venugopal: {
                description: "భారత మాజీ అటార్నీ జనరల్ మరియు సీనియర్ న్యాయవాది. కీలకమైన రాజ్యాంగ చర్చలలో కేంద్ర పాత్ర పోషించారు.",
                notableCases: "అయోధ్య వివాదం, NJAC కేసు",
                impact: "న్యాయ స్వాతంత్ర్యాన్ని పరిరక్షించారు మరియు మైలురాయి రాజ్యాంగ తీర్పులను ప్రభావితం చేశారు."
            },
            seth: {
                description: "భారతదేశంలో ఒక హైకోర్టుకు మొదటి మహిళా ప్రధాన న్యాయమూర్తి. న్యాయ విద్య మరియు లింగ న్యాయం యొక్క న్యాయవాది.",
                notableCases: "జస్టిస్ వర్మ కమిటీ (2012 ఢిల్లీ గ్యాంగ్ రేప్ తర్వాత)",
                impact: "లైంగిక వేధింపులకు వ్యతిరేకంగా బలమైన చట్టాలను ప్రవేశపెట్టడంలో సహాయపడ్డారు మరియు మహిళల భద్రత కోసం సంస్కరణలను ముందుకు నడిపారు."
            },
            baxi: {
                description: "ఒక ప్రముఖ చట్టపరమైన పండితుడు మరియు విద్యావేత్త. మానవ హక్కుల చట్టం మరియు సామాజిక న్యాయంలో చేసిన కృషికి ప్రసిద్ధి.",
                notableCases: "భోపాల్ గ్యాస్ దుర్ఘటన చుట్టూ వాదన",
                impact: "భారతీయ చట్టపరమైన ఆలోచనలో పర్యావరణ న్యాయం మరియు కార్పొరేట్ జవాబుదారీతనాన్ని ప్రోత్సహించారు."
            },
            misra: {
                description: "భారతదేశ 45వ ప్రధాన న్యాయమూర్తి. గోప్యత, గౌరవం మరియు రాజ్యాంగ విలువలపై తీర్పులు ఇచ్చారు.",
                notableCases: "గోప్యతా హక్కు కేసు, సెక్షన్ 377 కేసు, ఆధార్ కేసు",
                impact: "గోప్యతను ప్రాథమిక హక్కుగా పునరుద్ఘాటించారు మరియు డిజిటల్ హక్కుల కోసం చట్టపరమైన ఫ్రేమ్‌వర్క్‌ను రూపొందించారు."
            },
            malhotra: {
                description: "బార్ నుండి నేరుగా సుప్రీంకోర్టుకు పదోన్నతి పొందిన మొదటి మహిళ. సమతుల్య మరియు ఆలోచనాత్మక అభిప్రాయాలకు ప్రసిద్ధి.",
                notableCases: "శబరిమల కేసు (అసమ్మతి), LGBTQ+ హక్కుల కేసు",
                impact: "రాజ్యాంగ చట్టంలో మత స్వేచ్ఛ మరియు లింగ న్యాయంపై చర్చను బలోపేతం చేశారు."
            }
        }
    },
    nearbyCourts: {
        title: "సమీప కోర్టుల జాబితా",
        descriptionLoading: "మీ స్థానాన్ని పొందుతోంది...",
        descriptionLocated: "{city} కోసం అనుకరణ కోర్టు స్థానాలను చూపుతోంది.",
        descriptionDefault: "జాబితాను చూడటానికి స్థానాన్ని ప్రారంభించండి.",
        loadingText: "స్థాన అనుమతి కోసం వేచి ఉంది...",
        errorTitle: "స్థాన లోపం",
        errorPermission: "స్థాన యాక్సెస్ నిరాకరించబడింది. సమీప కోర్టులను కనుగొనడానికి దయచేసి మీ బ్రౌజర్ సెట్టింగ్‌లలో దాన్ని ప్రారంభించండి.",
        errorTimeout: "స్థాన యాక్సెస్ నిరాకరించబడింది లేదా సమయం ముగిసింది. సమీప కోర్టులను కనుగొనడానికి దయచేసి మీ బ్రౌజర్ సెట్టింగ్‌లలో దాన్ని ప్రారంభించండి.",
        errorUnsupported: "మీ బ్రౌజర్ జియోలొకేషన్‌కు మద్దతు ఇవ్వదు.",
        tryAgain: "మళ్ళీ ప్రయత్నించండి",
        demoTitle: "ప్రదర్శన లక్షణం",
        demoDescription: "ఈ లక్షణం కోర్టులను కనుగొనడాన్ని అనుకరించడానికి మీ బ్రౌజర్ యొక్క స్థానాన్ని ఉపయోగిస్తుంది. మీరు **{city}** కు సమీపంలో ఉన్నారని మేము గుర్తించాము మరియు ఆ ప్రాంతం కోసం విద్యా ప్రయోజనాల కోసం ప్లేస్‌హోల్డర్ కోర్టు డేటాను చూపుతున్నాము.",
        noCourtsTitle: "కోర్టులు కనుగొనబడలేదు",
        noCourtsDescription: "మీ స్థానం కోసం మేము ఏ అనుకరణ కోర్టులను కనుగొనలేకపోయాము. మా డేటాబేస్ ప్రస్తుతం ఢిల్లీ, ముంబై, బెంగళూరు, చెన్నై మరియు కోల్‌కతా వంటి ప్రధాన నగరాలను కలిగి ఉంది.",
        distanceAway: "కిమీ దూరంలో",
    },
    nyayaBot: {
        popoverTitle: "న్యాయబాట్",
        popoverDescription: "మీ AI చట్టపరమైన సహాయకుడు",
        welcomeMessage: "నమస్కారం! నేను న్యాయబాట్. ఈ రోజు నేను భారతీయ చట్టంతో మీకు ఎలా సహాయపడగలను?",
        inputPlaceholder: "ఒక కేసు లేదా చట్టం గురించి అడగండి...",
        errorTitle: "ఒక లోపం సంభవించింది",
        errorDescription: "న్యాయబాట్‌కు ప్రతిస్పందించడంలో సమస్య ఉంది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "మొత్తం పనితీరు",
            overallDescription: "మీ ప్రస్తుత నైపుణ్య స్థాయి యొక్క సారాంశం.",
            metricsTitle: "కీలక కొలమానాలు",
            feedbackTitle: "AI-ఆధారిత అభిప్రాయం",
            progressTitle: "కాలక్రమేణా పనితీరు",
        },
        noAnalysis: "విశ్లేషణ అందుబాటులో లేదు",
        couldNotLoad: "మీ పనితీరు డేటాను లోడ్ చేయడం సాధ్యం కాలేదు.",
        overallScore: "మొత్తం స్కోరు",
        objectionAccuracy: "అభ్యంతర ఖచ్చితత్వం",
        proceduralAdherence: "విధానపరమైన కట్టుబడి",
        confidenceClarity: "విశ్వాసం & స్పష్టత",
        strengths: "బలాలు",
        areasForImprovement: "మెరుగుదల కోసం ప్రాంతాలు",
        suggestedFocus: "సూచించబడిన దృష్టి",
        performanceOverTimeDescription: "గత 10 సెషన్‌ల నుండి మీ మొత్తం స్కోరు.",
        analysisFailed: "విశ్లేషణ విఫలమైంది",
        couldNotGenerate: "మీ పనితీరు విశ్లేషణను రూపొందించడం సాధ్యం కాలేదు. దయచేసి తరువాత మళ్ళీ ప్రయత్నించండి.",
    },
    settings: {
        title: "నియంత్రణ అనుకూలత & ఫ్రేమ్‌వర్క్",
        description: "డేటా గోప్యత, భద్రత మరియు నైతిక ప్రమాణాలకు మా నిబద్ధత.",
        retentionPolicy: "డేటా నిలుపుదల విధానం:",
        retentionPolicyDesc: "రికార్డింగ్‌లు మరియు సమర్పణలతో సహా అన్ని వినియోగదారు-సృష్టించిన కంటెంట్, మీ గోప్యతను పరిరక్షించడానికి 30 రోజుల తర్వాత స్వయంచాలకంగా మరియు శాశ్వతంగా తొలగించబడుతుంది.",
        bciCompliance: "BCI అనుకూలత:",
        bciComplianceDesc: "మా మాడ్యూల్స్ మరియు కంటెంట్ బార్ కౌన్సిల్ ఆఫ్ ఇండియా నిర్దేశించిన ప్రమాణాలకు కట్టుబడి ఉంటాయి, ఇందులో చాప్టర్ II (వృత్తిపరమైన ప్రవర్తన మరియు మర్యాద యొక్క ప్రమాణాలు) మరియు చాప్టర్ VI (న్యాయవాదులకు సంబంధించిన నియమాలు: ప్రకటనలపై ఆంక్షలు) ఉన్నాయి.",
        biasMitigation: "పక్షపాత ఉపశమనం:",
        biasMitigationDesc: "అన్ని జనాభా అంతటా నిష్పక్షపాతం మరియు నిష్పాక్షికతను నిర్ధారించడానికి మేము మా AI నమూనాలపై నెలవారీ పక్షపాత ఆడిట్‌లను నిర్వహిస్తాము.",
        disclaimer: "నిరాకరణ:",
        disclaimerDesc: "న్యాయసహాయక్ అనేది చట్టపరమైన శిక్షణను పూర్తి చేయడానికి రూపొందించబడిన ఒక విద్యా సాధనం. ఇది లైసెన్స్ పొందిన చట్టపరమైన అభ్యాసం లేదా సలహాకు ప్రత్యామ్నాయం కాదు.",
    },
    ladyJustice: {
        title: "న్యాయ దేవత యొక్క ప్రతీకవాదం",
        description: "<strong class=\"font-semibold text-foreground\">త్రాసు</strong> ఇరుపక్షాల నుండి సాక్ష్యాలు మరియు వాదనలను తూచడాన్ని సూచిస్తుంది. <strong class=\"font-semibold text-foreground\">కళ్లకు గంతలు</strong> నిష్పాక్షికతకు ప్రతీక - న్యాయం వ్యక్తిగత గుర్తింపు లేదా హోదా ద్వారా ప్రభావితం కాకూడదు. <strong class=\"font-semibold text-foreground\">కత్తి</strong> కోర్టు అధికారాన్ని మరియు నిర్ణయాలను అమలు చేసే దాని శక్తిని సూచిస్తుంది. కలిసి, అవి నిష్పక్షపాతం, సమానత్వం మరియు చట్ట పాలన యొక్క ప్రాథమిక విలువలను ప్రతిబింబిస్తాయి.",
    }
};

// ================================= KANNADA =================================
const knTimelineEvents: TimelineEvent[] = [
  { year: 1951, title: 'ಮೊದಲ ತಿದ್ದುಪಡಿ', description: 'ಈ ತಿದ್ದುಪಡಿಯು ವಾಕ್ ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯದ ಮೇಲೆ ನ್ಯಾಯಯುತ ನಿರ್ಬಂಧಗಳನ್ನು ವಿಧಿಸಲು ಹೊಸ ಆಧಾರಗಳಾಗಿ "ಸಾರ್ವಜನಿಕ ಸುವ್ಯವಸ್ಥೆ," "ವಿದೇಶಿ ರಾಜ್ಯಗಳೊಂದಿಗೆ ಸೌಹಾರ್ದಯುತ ಸಂಬಂಧಗಳು," ಮತ್ತು "ಅಪರಾಧಕ್ಕೆ ಪ್ರಚೋದನೆ"ಯನ್ನು ಪರಿಚಯಿಸುವ ಮೂಲಕ ಆರ್ಟಿಕಲ್ 19(2) ಅನ್ನು ಗಮನಾರ್ಹವಾಗಿ ಬದಲಾಯಿಸಿತು. ಇದು ಆರ್ಟಿಕಲ್ 31A ಮತ್ತು 31B ಮತ್ತು ಒಂಬತ್ತನೇ ಅನುಸೂಚಿಯನ್ನು ಸೇರಿಸುವ ಮೂಲಕ ಭೂ ಸುಧಾರಣಾ ಕಾನೂನುಗಳನ್ನು (ಜಮೀನ್ದಾರಿ ರದ್ದು) ಮೌಲ್ಯೀಕರಿಸಿತು, ಅವುಗಳನ್ನು ನ್ಯಾಯಾಂಗ ಪರಿಶೀಲನೆಯಿಂದ ರಕ್ಷಿಸಿತು.' },
  { year: 1967, title: 'ಗೋಲಕನಾಥ್ ವಿರುದ್ಧ ಪಂಜಾಬ್ ರಾಜ್ಯ', description: 'ಒಂದು ಹೆಗ್ಗುರುತಾದ 6-5 ಬಹುಮತದ ತೀರ್ಪಿನಲ್ಲಿ, ಸಂವಿಧಾನದ ಭಾಗ III ರ ಅಡಿಯಲ್ಲಿ ಮೂಲಭೂತ ಹಕ್ಕುಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಲು ಸಂಸತ್ತಿಗೆ ಯಾವುದೇ ಅಧಿಕಾರವಿಲ್ಲ ಎಂದು ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ತೀರ್ಪು ನೀಡಿತು. ನ್ಯಾಯಾಲಯವು, ಆರ್ಟಿಕಲ್ 368 ರ ಅಡಿಯಲ್ಲಿ ಒಂದು ಸಾಂವಿಧಾನಿಕ ತಿದ್ದುಪಡಿಯು ಆರ್ಟಿಕಲ್ 13(2) ರ ಅಡಿಯಲ್ಲಿ ಒಂದು ಸಾಮಾನ್ಯ "ಕಾನೂನು" ಎಂದು ಘೋಷಿಸಿತು, ಆದ್ದರಿಂದ ಮೂಲಭೂತ ಹಕ್ಕುಗಳನ್ನು ಕಸಿದುಕೊಳ್ಳಲು ಅಥವಾ ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಈ ತೀರ್ಪು ಸಂಸದೀಯ ಅಧಿಕಾರದ ಮೇಲೆ ಈ ಹಕ್ಕುಗಳ ಶ್ರೇಷ್ಠತೆಯನ್ನು ಪ್ರತಿಪಾದಿಸಿತು.' },
  { year: 1973, title: 'ಕೇಶವಾನಂದ ಭಾರತಿ ವಿರುದ್ಧ ಕೇರಳ ರಾಜ್ಯ', description: 'ಗೋಲಕನಾಥ್‌ನಲ್ಲಿ ತನ್ನ ನಿರ್ಧಾರವನ್ನು ರದ್ದುಗೊಳಿಸಿ, 13 ನ್ಯಾಯಾಧೀಶರ ಪೀಠವು "ಮೂಲಭೂತ ರಚನಾ ಸಿದ್ಧಾಂತವನ್ನು" ಸ್ಥಾಪಿಸಿತು. ಸಂವಿಧಾನದ ಯಾವುದೇ ಭಾಗವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡುವ ಸಂಸತ್ತಿನ ಅಧಿಕಾರವನ್ನು ಎತ್ತಿಹಿಡಿಯುವಾಗ, ಈ ಅಧಿಕಾರವು ಸಂಪೂರ್ಣವಲ್ಲ ಮತ್ತು ಅದರ "ಮೂಲಭೂತ ರಚನೆ" ಅಥವಾ ಚೌಕಟ್ಟನ್ನು ಬದಲಾಯಿಸಲು ಬಳಸಲಾಗುವುದಿಲ್ಲ ಎಂದು ನ್ಯಾಯಾಲಯವು ತೀರ್ಪು ನೀಡಿತು. ಈ ಐತಿಹಾಸಿಕ ತೀರ್ಪು ಸಂಸತ್ತಿನ ತಿದ್ದುಪಡಿ ಅಧಿಕಾರದ ಮೇಲೆ ಒಂದು ಪ್ರಮುಖ ನಿಯಂತ್ರಣವನ್ನು ಸೃಷ್ಟಿಸಿತು, ಪ್ರಜಾಪ್ರಭುತ್ವ, ಒಕ್ಕೂಟ ವ್ಯವಸ್ಥೆ ಮತ್ತು ನ್ಯಾಯಾಂಗ ಪರಿಶೀಲನೆಯನ್ನು ರಕ್ಷಿಸಿತು.' },
  { year: 1976, title: '42ನೇ ತಿದ್ದುಪಡಿ ("ಮಿನಿ-ಸಂವಿಧಾನ")', description: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ಸಮಯದಲ್ಲಿ ಜಾರಿಗೆ ಬಂದ ಈ ತಿದ್ದುಪಡಿಯು ಸಂವಿಧಾನದಲ್ಲಿ ವ್ಯಾಪಕ ಬದಲಾವಣೆಗಳನ್ನು ಮಾಡಿತು, ಇದು "ಮಿನಿ-ಸಂವಿಧಾನ" ಎಂಬ ಅಡ್ಡಹೆಸರನ್ನು ಗಳಿಸಿತು. ಇದು ಪೀಠಿಕೆಗೆ "ಸಮಾಜವಾದಿ," "ಜಾತ್ಯತೀತ," ಮತ್ತು "ಸಮಗ್ರತೆ"ಯನ್ನು ಸೇರಿಸಿತು, ನಾಗರಿಕರಿಗೆ ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಪರಿಚಯಿಸಿತು, ಮತ್ತು ಉಚ್ಚ ನ್ಯಾಯಾಲಯಗಳು ಮತ್ತು ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯದ ನ್ಯಾಯಾಂಗ ಪರಿಶೀಲನಾ ಅಧಿಕಾರವನ್ನು ಮೊಟಕುಗೊಳಿಸಿತು. ಈ ತಿದ್ದುಪಡಿಯು ಸಂಸದೀಯ ಶ್ರೇಷ್ಠತೆಯನ್ನು ಸ್ಥಾಪಿಸುವ ಗುರಿಯನ್ನು ಹೊಂದಿತ್ತು.' },
  { year: 1978, title: '44ನೇ ತಿದ್ದುಪಡಿ', description: 'ಈ ತಿದ್ದುಪಡಿಯು 42ನೇ ತಿದ್ದುಪಡಿಯ ಅನೇಕ ವಿವಾದಾತ್ಮಕ ನಿಬಂಧನೆಗಳನ್ನು ಹಿಮ್ಮೆಟ್ಟಿಸಲು ಜಾರಿಗೆ ಬಂದಿತು. ಇದು ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ ಮತ್ತು ಉಚ್ಚ ನ್ಯಾಯಾಲಯಗಳ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯನ್ನು ಪುನಃಸ್ಥಾಪಿಸಿತು ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಘೋಷಿಸಲು "ಆಂತರಿಕ ಅಡಚಣೆ" ಎಂಬ ಪದವನ್ನು "ಸಶಸ್ತ್ರ ಬಂಡಾಯ"ದಿಂದ ಬದಲಾಯಿಸಿತು. ಮುಖ್ಯವಾಗಿ, ಇದು ಆಸ್ತಿ ಹಕ್ಕನ್ನು ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಿ, ಅದನ್ನು ಆರ್ಟಿಕಲ್ 300-A ಅಡಿಯಲ್ಲಿ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕನ್ನಾಗಿ ಮಾಡಿತು.' },
  { year: 1985, title: '52ನೇ ತಿದ್ದುಪಡಿ (ಪಕ್ಷಾಂತರ ವಿರೋಧಿ ಕಾನೂನು)', description: 'ರಾಜಕೀಯ ಪಕ್ಷಾಂತರಗಳನ್ನು ಎದುರಿಸಲು, ಈ ತಿದ್ದುಪಡಿಯು ಸಂವಿಧಾನಕ್ಕೆ ಹತ್ತನೇ ಅನುಸೂಚಿಯನ್ನು ಸೇರಿಸಿತು. ಇದು ಸದನದ ಯಾವುದೇ ಇತರ ಸದಸ್ಯರ ಅರ್ಜಿಯ ಆಧಾರದ ಮೇಲೆ ಶಾಸಕಾಂಗದ ಅಧ್ಯಕ್ಷರಿಂದ ಪಕ್ಷಾಂತರದ ಆಧಾರದ ಮೇಲೆ ಶಾಸಕರನ್ನು ಅನರ್ಹಗೊಳಿಸುವ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿಗದಿಪಡಿಸುತ್ತದೆ. ಅಧ್ಯಕ್ಷರ ನಿರ್ಧಾರವನ್ನು ಆರಂಭದಲ್ಲಿ ನ್ಯಾಯಾಂಗ ಪರಿಶೀಲನೆಯಿಂದ ವಿನಾಯಿತಿ ನೀಡಲಾಗಿತ್ತು, ಆದರೂ ಇದನ್ನು ನಂತರ ರದ್ದುಪಡಿಸಲಾಯಿತು.' },
  { year: 2002, title: '86ನೇ ತಿದ್ದುಪಡಿ', description: 'ಈ ತಿದ್ದುಪಡಿಯು ಸಂವಿಧಾನಕ್ಕೆ ಆರ್ಟಿಕಲ್ 21-A ಅನ್ನು ಪರಿಚಯಿಸಿತು, ಆರು ರಿಂದ ಹದಿನಾಲ್ಕು ವರ್ಷ ವಯಸ್ಸಿನ ಎಲ್ಲಾ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡాయ ಶಿಕ್ಷಣವನ್ನು ಮೂಲಭೂತ ಹಕ್ಕನ್ನಾಗಿ ಮಾಡಿತು. ಇದು ಆರ್ಟಿಕಲ್ 45 (DPSP) ಅನ್ನು ಸಹ ಮಾರ್ಪಡಿಸಿತು, ಆರು ವರ್ಷ ವಯಸ್ಸನ್ನು ಪೂರ್ಣಗೊಳಿಸುವವರೆಗೆ ಎಲ್ಲಾ ಮಕ್ಕಳಿಗೆ ಬಾಲ್ಯಪೂರ್ವ ಆರೈಕೆ ಮತ್ತು ಶಿಕ್ಷಣವನ್ನು ಒದಗಿಸಲು ರಾಜ್ಯಕ್ಕೆ ನಿರ್ದೇಶನ ನೀಡಿತು, ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಅವಕಾಶಗಳನ್ನು ಒದಗಿಸಲು ಆರ್ಟಿಕಲ್ 51-A ಅಡಿಯಲ್ಲಿ ಹೊಸ ಮೂಲಭೂತ ಕರ್ತವ್ಯವನ್ನು ಸೇರಿಸಿತು.' },
  { year: 2019, title: 'ಆರ್ಟಿಕಲ್ 370 ರದ್ದತಿ', description: 'ಒಂದು ರಾಷ್ಟ್ರಪತಿ ಆದೇಶದ ಮೂಲಕ, ಸಂವಿಧಾನದ ಆರ್ಟಿಕಲ್ 370 ರ ಅಡಿಯಲ್ಲಿ ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರಕ್ಕೆ ನೀಡಲಾದ ವಿಶೇಷ ಸ್ಥಾನಮಾನವನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಯಿತು. ಈ ಕ್ರಮವು ರಾಜ್ಯವನ್ನು ಭಾರತ ಒಕ್ಕೂಟದೊಂದಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಸಂಯೋಜಿಸಿತು, ಇಡೀ ಭಾರತ ಸಂವಿಧಾನವನ್ನು ಅನ್ವಯಿಸುವಂತೆ ಮಾಡಿತು. ಏಕಕಾಲದಲ್ಲಿ, ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರ ರಾಜ್ಯವನ್ನು ಜಮ್ಮು & ಕಾಶ್ಮೀರ ಮತ್ತು ಲಡಾಖ್ ಎಂಬ ಎರಡು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳಾಗಿ ವಿಭಜಿಸಲಾಯಿತು.' },
];

const knConstitutionParts: ConstitutionPart[] = [
    {
        id: 'ಭಾಗ I',
        title: 'ಒಕ್ಕೂಟ ಮತ್ತು ಅದರ ಭೂಪ್ರದೇಶ',
        articles: 'ಲೇಖನಗಳು 1-4',
        description: 'ಒಕ್ಕೂಟದ ಹೆಸರು ಮತ್ತು ಭೂಪ್ರದೇಶ, ಹೊಸ ರಾಜ್ಯಗಳ ಪ್ರವೇಶ ಮತ್ತು ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ರಾಜ್ಯಗಳ ರಚನೆ ಅಥವಾ ಬದಲಾವಣೆಯನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 1', description: 'ಭಾರತವನ್ನು, ಅಂದರೆ ಭಾರತ್ ಅನ್ನು, ರಾಜ್ಯಗಳ ಒಕ್ಕೂಟವೆಂದು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳ ಭೂಪ್ರದೇಶಗಳನ್ನು ಒಳಗೊಂಡಿರುವ ಭಾರತದ ಭೂಪ್ರದೇಶವನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 2', description: 'ಸಂಸತ್ತು ತಾನು ಸೂಕ್ತವೆಂದು ಭಾವಿಸುವ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳ ಮೇಲೆ ಹೊಸ ರಾಜ್ಯಗಳನ್ನು ಒಕ್ಕೂಟಕ್ಕೆ ಸೇರಿಸಿಕೊಳ್ಳಲು ಅಥವಾ ಸ್ಥಾಪಿಸಲು ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 3', description: 'ಸಂಸತ್ತು ಹೊಸ ರಾಜ್ಯವನ್ನು ರಚಿಸಲು, ಯಾವುದೇ ರಾಜ್ಯದ ಪ್ರದೇಶವನ್ನು ಹೆಚ್ಚಿಸಲು ಅಥವಾ ಕಡಿಮೆ ಮಾಡಲು, ಅದರ ಗಡಿಗಳನ್ನು ಬದಲಾಯಿಸಲು ಅಥವಾ ಅದರ ಹೆಸರನ್ನು ಬದಲಾಯಿಸಲು ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 4', description: 'ಲೇಖನಗಳು 2 ಮತ್ತು 3 ರ ಅಡಿಯಲ್ಲಿ ಮಾಡಿದ ಕಾನೂನುಗಳನ್ನು ಲೇಖನ 368 ರ ಅಡಿಯಲ್ಲಿ ಸಂವಿಧಾನದ ತಿದ್ದುಪಡಿಗಳೆಂದು ಪರಿಗಣಿಸಲಾಗುವುದಿಲ್ಲ ಎಂದು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ II',
        title: 'ಪೌರತ್ವ',
        articles: 'ಲೇಖನಗಳು 5-11',
        description: 'ಸಂವಿಧಾನದ ಪ್ರಾರಂಭದಲ್ಲಿ ಪೌರತ್ವವನ್ನು ವಿವರಿಸುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ನಿಯಂತ್ರಿಸುವ ಅಧಿಕಾರವನ್ನು ಸಂಸತ್ತಿಗೆ ನೀಡುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 5', description: 'ಭಾರತದಲ್ಲಿನ ನಿವಾಸದ ಆಧಾರದ ಮೇಲೆ ಸಂವಿಧಾನದ ಪ್ರಾರಂಭದಲ್ಲಿ ಜನರಿಗೆ ಪೌರತ್ವವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 6', description: 'ಪಾಕಿಸ್ತಾನದಿಂದ ಭಾರತಕ್ಕೆ ವಲಸೆ ಬಂದ ವ್ಯಕ್ತಿಗಳಿಗೆ ಪೌರತ್ವ ಹಕ್ಕುಗಳನ್ನು ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 7', description: 'ಪಾಕಿಸ್ತಾನಕ್ಕೆ ತೆರಳಿ ನಂತರ ಭಾರತಕ್ಕೆ ಹಿಂದಿರುಗಿದ ಕೆಲವು ವಲಸಿಗರಿಗೆ ಪೌರತ್ವ ಹಕ್ಕುಗಳನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 8', description: 'ಭಾರತದ ಹೊರಗೆ ವಾಸಿಸುತ್ತಿರುವ ಭಾರತೀಯ ಮೂಲದ ವ್ಯಕ್ತಿಗಳಿಗೆ ಪೌರತ್ವ ಹಕ್ಕುಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 9', description: 'ಸ್ವಯಂಪ್ರೇರಣೆಯಿಂದ ವಿದೇಶಿ ದೇಶದ ಪೌರತ್ವವನ್ನು ಪಡೆದ ವ್ಯಕ್ತಿಯು ಭಾರತದ ಪ್ರಜೆಯಾಗಿರುವುದಿಲ್ಲ ಎಂದು ಹೇಳುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 10', description: 'ಸಂಸತ್ತು ಮಾಡಿದ ಕಾನೂನುಗಳಿಗೆ ಒಳಪಟ್ಟು ಪೌರತ್ವ ಹಕ್ಕುಗಳ ಮುಂದುವರಿಕೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 11', description: 'ಪೌರತ್ವದ ಸ್ವಾಧೀನ ಮತ್ತು ಮುಕ್ತಾಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದಂತೆ ಯಾವುದೇ ನಿಬಂಧನೆಯನ್ನು ಮಾಡಲು ಸಂಸತ್ತಿಗೆ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ III',
        title: 'ಮೂಲಭೂತ ಹಕ್ಕುಗಳು',
        articles: 'ಲೇಖನಗಳು 12-35',
        description: 'ಸಮಾನತೆ, ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಶೋಷಣೆಯ ವಿರುದ್ಧ ರಕ್ಷಣೆ ಸೇರಿದಂತೆ ಮೂಲಭೂತ ಹಕ್ಕುಗಳನ್ನು ಖಾತರಿಪಡಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 12', description: '"ರಾಜ್ಯ" ಎಂಬ ಪದವನ್ನು ಭಾರತ ಸರ್ಕಾರ ಮತ್ತು ಸಂಸತ್ತು, ರಾಜ್ಯ ಸರ್ಕಾರಗಳು ಮತ್ತು ಎಲ್ಲಾ ಸ್ಥಳೀಯ ಅಥವಾ ಇತರ ಪ್ರಾಧಿಕಾರಗಳನ್ನು ಸೇರಿಸಲು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 13', description: 'ಮೂಲಭೂತ ಹಕ್ಕುಗಳಿಗೆ ಅಸಂಗತವಾದ ಅಥವಾ ಅವುಗಳನ್ನು ಕించపరిచే ಕಾನೂನುಗಳು ಶೂನ್ಯವೆಂದು ಘೋಷಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 14', description: 'ಭಾರತದ ಭೂಪ್ರದೇಶದೊಳಗೆ ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿಗೂ ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಮತ್ತು ಕಾನೂನುಗಳ ಸಮಾನ ರಕ್ಷಣೆಯನ್ನು ಖಾತರಿಪಡಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 15', description: 'ಕೇವಲ ಧರ್ಮ, ಜನಾಂಗ, ಜಾತಿ, ಲಿಂಗ ಅಥವಾ ಜನ್ಮಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ಯಾವುದೇ ನಾಗರಿಕನ ವಿರುದ್ಧ ತಾರತಮ್ಯ ಮಾಡುವುದನ್ನು ರಾಜ್ಯವನ್ನು ನಿಷೇಧಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ IV',
        title: 'ರಾಜ್ಯ ನೀತಿಯ ನಿರ್ದೇಶಕ ತತ್ವಗಳು',
        articles: 'ಲೇಖನಗಳು 36-51',
        description: 'ಒಂದು ಸಾಮಾಜಿಕ ಮತ್ತು ಆರ್ಥಿಕ ಪ್ರಜಾಪ್ರಭುತ್ವವನ್ನು ಸ್ಥಾಪಿಸಲು ರಾಜ್ಯಕ್ಕೆ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಒಳಗೊಂಡಿದೆ. ಇವುಗಳನ್ನು ನ್ಯಾಯಾಲಯಗಳಿಂದ ಜಾರಿಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 36', description: 'ಈ ಭಾಗದ ಉದ್ದೇಶಗಳಿಗಾಗಿ "ರಾಜ್ಯ"ವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ, ಲೇಖನ 12 ರಂತೆಯೇ.' },
            { article: 'ಲೇಖನ 37', description: 'ಈ ಭಾಗದ ನಿಬಂಧನೆಗಳು ಯಾವುದೇ ನ್ಯಾಯಾಲಯದಿಂದ ಜಾರಿಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ ಆದರೆ ದೇಶದ ಆಡಳಿತದಲ್ಲಿ ಮೂಲಭೂತವಾಗಿವೆ ಎಂದು ಘೋಷಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 38', description: 'ಜನರ ಕಲ್ಯಾಣವನ್ನು ಉತ್ತೇಜಿಸಲು ಒಂದು ಸಾಮಾಜಿಕ ಕ್ರಮವನ್ನು ಭದ್ರಪಡಿಸಲು ರಾಜ್ಯಕ್ಕೆ ನಿರ್ದೇಶಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 39', description: 'ರಾಜ್ಯವು ಅನುಸರಿಸಬೇಕಾದ ನೀತಿಯ ಕೆಲವು ತತ್ವಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಸಾಕಷ್ಟು ಜೀವನೋಪಾಯದ ಸಾಧನಗಳು ಮತ್ತು ಸಮಾನ ಕೆಲಸಕ್ಕೆ ಸಮಾನ ವೇತನ.' }
        ]
    },
    {
        id: 'ಭಾಗ IVA',
        title: 'ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು',
        articles: 'ಲೇಖನ 51A',
        description: 'ಸಂವಿಧಾನವನ್ನು ಗೌರವಿಸುವುದು ಮತ್ತು ಸಾಮರಸ್ಯವನ್ನು ಉತ್ತೇಜಿಸುವುದು ಮುಂತಾದ ನಾಗರಿಕರ ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 51A', description: 'ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನ ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಪಟ್ಟಿಮಾಡುತ್ತದೆ, ಇದರಲ್ಲಿ ಸಂವಿಧಾನಕ್ಕೆ ಬದ್ಧರಾಗಿರುವುದು, ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟದ ಆದರ್ಶಗಳನ್ನು ಗೌರವಿಸುವುದು ಮತ್ತು ಪರಿಸರವನ್ನು ರಕ್ಷಿಸುವುದು ಸೇರಿವೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ V',
        title: 'ಕೇಂದ್ರ',
        articles: 'ಲೇಖನಗಳು 52–151',
        description: 'ರಾಷ್ಟ್ರಪತಿ, ಸಂಸತ್ತು ಮತ್ತು ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ ಸೇರಿದಂತೆ ಕೇಂದ್ರ ಸರ್ಕಾರದ ರಚನೆ ಮತ್ತು ಅಧಿಕಾರಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 52', description: 'ಭಾರತದ ರಾಷ್ಟ್ರಪತಿ ಕಚೇರಿಯನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 72', description: 'ರಾಷ್ಟ್ರಪತಿಗೆ ಕ್ಷಮೆ, ದಂಡನೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು, ದಂಡನೆಯನ್ನು ಮುಂದೂಡಲು ಅಥವಾ ದಂಡನೆಯನ್ನು ಬದಲಾಯಿಸಲು ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 79', description: 'ಸಂಸತ್ತಿನ ಸಂವಿಧಾನಕ್ಕೆ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಇದರಲ್ಲಿ ರಾಷ್ಟ್ರಪತಿ ಮತ್ತು ಎರಡು ಸದನಗಳು (ಲೋಕಸಭೆ ಮತ್ತು ರಾಜ್ಯಸಭೆ) ಸೇರಿವೆ.' },
            { article: 'ಲೇಖನ 124', description: 'ಭಾರತದ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯದ ಸ್ಥಾಪನೆ ಮತ್ತು ಸಂವಿಧಾನದೊಂದಿಗೆ ವ್ಯವಹರಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ VI',
        title: 'ರಾಜ್ಯಗಳು',
        articles: 'ಲೇಖನಗಳು 152–237',
        description: 'ರಾಜ್ಯಪಾಲರು, ರಾಜ್ಯ ಶಾಸಕಾಂಗ ಮತ್ತು ಉಚ್ಚ ನ್ಯಾಯಾಲಯಗಳು ಸೇರಿದಂತೆ ರಾಜ್ಯ ಸರ್ಕಾರಗಳಿಗೆ ಚೌಕಟ್ಟನ್ನು ವಿವರಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 153', description: 'ಪ್ರತಿ ರಾಜ್ಯಕ್ಕೆ ರಾಜ್ಯಪಾಲರ ಕಚೇರಿಯನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 161', description: 'ರಾಜ್ಯಪಾಲರಿಗೆ ಕ್ಷಮೆ, ದಂಡನೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುವುದು ಇತ್ಯಾದಿಗಳನ್ನು ನೀಡಲು ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 168', description: 'ರಾಜ್ಯಗಳಲ್ಲಿ ಶಾಸಕಾಂಗಗಳ ಸಂವಿಧಾನಕ್ಕೆ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 214', description: 'ಪ್ರತಿ ರಾಜ್ಯಕ್ಕೆ ಒಂದು ಉಚ್ಚ ನ್ಯಾಯಾಲಯವಿರಬೇಕು ಎಂದು ಹೇಳುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ VII',
        title: 'ಮೊದಲ ಅನುಸೂಚಿಯ ಬಿ ಅನುಸೂಚಿಯಲ್ಲಿನ ರಾಜ್ಯಗಳು',
        articles: 'ಲೇಖನ 238 (ರದ್ದುಪಡಿಸಲಾಗಿದೆ)',
        description: 'ಈ ಭಾಗವನ್ನು 1956 ರಲ್ಲಿ 7ನೇ ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆಯಿಂದ ರದ್ದುಪಡಿಸಲಾಯಿತು, ಇದು ರಾಜ್ಯಗಳನ್ನು ಪುನರ್ರಚಿಸಿತು.',
        detailedArticles: [
            { article: 'ಲೇಖನ 238', description: 'ಮೊದಲ ಅನುಸೂಚಿಯ ಭಾಗ B ಯಲ್ಲಿನ ರಾಜ್ಯಗಳಿಗೆ ಭಾಗ VI ರ ನಿಬಂಧನೆಗಳ ಅನ್ವಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಈ ಲೇಖನವನ್ನು ಸಂವಿಧಾನ (ಏಳನೇ ತಿದ್ದುಪಡಿ) ಕಾಯ್ದೆ, 1956 ರಿಂದ ರದ್ದುಪಡಿಸಲಾಯಿತು.' }
        ]
    },
    {
        id: 'ಭಾಗ VIII',
        title: 'ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು',
        articles: 'ಲೇಖನಗಳು 239–242',
        description: 'ಒಬ್ಬ ಆಡಳಿತಾಧಿಕಾರಿಯ ಮೂಲಕ ರಾಷ್ಟ್ರಪತಿಯಿಂದ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳ ಆಡಳಿತವನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 239', description: 'ಒಬ್ಬ ಆಡಳಿತಾಧಿಕಾರಿಯ (ಲೆಫ್ಟಿನೆಂಟ್ ಗವರ್ನರ್ ಅಥವಾ ಮುಖ್ಯ ಆಯುಕ್ತ) ಮೂಲಕ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ರಾಷ್ಟ್ರಪತಿಯಿಂದ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳ ಆಡಳಿತದೊಂದಿಗೆ ವ್ಯವಹರಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 239AA', description: 'ದೆಹಲಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ವಿಶೇಷ ನಿಬಂಧನೆಗಳನ್ನು ಒಳಗೊಂಡಿದೆ, ಅದನ್ನು ರಾಷ್ಟ್ರೀಯ ರಾಜಧಾನಿ ಪ್ರದೇಶವಾಗಿ ಸ್ಥಾಪಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ IX',
        title: 'ಪಂಚಾಯತ್‌ಗಳು',
        articles: 'ಲೇಖನಗಳು 243–243O',
        description: 'ಪಂಚಾಯತ್ ರಾಜ್ ಸಂಸ್ಥೆಗಳಿಗೆ ಸ್ಥಳೀಯ ಸ್ವ-ಆಡಳಿತದ ಘಟಕಗಳಾಗಿ ಸಾಂವಿಧಾನಿಕ ಆಧಾರವನ್ನು ಒದಗಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 243A', description: 'ಒಂದು ರಾಜ್ಯದ ಶಾಸಕಾಂಗವು ಒದಗಿಸಬಹುದಾದ ಗ್ರಾಮ ಮಟ್ಟದಲ್ಲಿ ಅಂತಹ ಅಧಿಕಾರಗಳನ್ನು ಚಲಾಯಿಸಲು ಮತ್ತು ಅಂತಹ ಕಾರ್ಯಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಗ್ರಾಮಸಭೆಗೆ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 243G', description: 'ಪಂಚಾಯತ್‌ಗಳಿಗೆ ಅಧಿಕಾರಗಳು, ಅಧಿಕಾರ ಮತ್ತು ಜವಾಬ್ದಾರಿಗಳನ್ನು ನೀಡುತ್ತದೆ, ಅವು ಸ್ವ-ಆಡಳಿತದ ಸಂಸ್ಥೆಗಳಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ IXA',
        title: 'ಪುರಸಭೆಗಳು',
        articles: 'ಲೇಖನಗಳು 243P–243ZG',
        description: 'ಪುರಸಭೆಗಳ ಮೂಲಕ ನಗರ ಸ್ಥಳೀಯ ಸ್ವ-ಆಡಳಿತಕ್ಕಾಗಿ ಒಂದು ಚೌಕಟ್ಟನ್ನು ಒದಗಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 243Q', description: 'ಮೂರು ರೀತಿಯ ಪುರಸಭೆಗಳ ಸಂವಿಧಾನಕ್ಕೆ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ: ಒಂದು ಪರಿವರ್ತನಾ ಪ್ರದೇಶಕ್ಕೆ ನಗರ ಪಂಚಾಯತ್, ಒಂದು ಸಣ್ಣ ನಗರ ಪ್ರದೇಶಕ್ಕೆ ಪುರಸಭಾ ಪರಿಷತ್ತು, ಮತ್ತು ಒಂದು ದೊಡ್ಡ ನಗರ ಪ್ರದೇಶಕ್ಕೆ ಮಹಾನಗರ ಪಾಲಿಕೆ.' },
            { article: 'ಲೇಖನ 243W', description: 'ಆರ್ಥಿಕ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಸಾಮಾಜಿಕ ನ್ಯಾಯಕ್ಕಾಗಿ ಯೋಜನೆಗಳನ್ನು ತಯಾರಿಸಲು ಪುರಸಭೆಗಳಿಗೆ ಅಧಿಕಾರಗಳು ಮತ್ತು ಜವಾಬ್ದಾರಿಗಳನ್ನು ನೀಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ IXB',
        title: 'ಸಹಕಾರಿ ಸಂಘಗಳು',
        articles: 'ಲೇಖನಗಳು 243ZH–243ZT',
        description: 'ಸಹಕಾರಿ ಸಂಘಗಳ ίδρυση, ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮಾಪ್ತಿಯೊಂದಿಗೆ ವ್ಯವಹರಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 243ZH', description: 'ಸಹಕಾರಿ ಸಂಘಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ವಿವಿಧ ಪದಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 243ZJ', description: 'ಮಂಡಳಿಯ ಸದಸ್ಯರು ಮತ್ತು ಅದರ ಪದಾಧಿಕಾರಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಅಧಿಕಾರಾವಧಿಯನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ X',
        title: 'ಪರಿಶಿಷ್ಟ ಮತ್ತು ಬುಡಕಟ್ಟು ಪ್ರದೇಶಗಳು',
        articles: 'ಲೇಖನಗಳು 244–244A',
        description: 'ಪರಿಶಿಷ್ಟ ಪ್ರದೇಶಗಳು ಮತ್ತು ಬುಡಕಟ್ಟು ಪ್ರದೇಶಗಳ ಆಡಳಿತಕ್ಕಾಗಿ ನಿಬಂಧನೆಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 244', description: 'ಪರಿಶಿಷ್ಟ ಪ್ರದೇಶಗಳು ಮತ್ತು ಬುಡಕಟ್ಟು ಪ್ರದೇಶಗಳ ಆಡಳಿತಕ್ಕಾಗಿ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಕ್ರಮವಾಗಿ ಐದನೇ ಮತ್ತು ಆರನೇ ಅನುಸೂಚಿಗಳ ನಿಬಂಧನೆಗಳು ಅನ್ವಯಿಸುತ್ತವೆ.' },
            { article: 'ಲೇಖನ 244A', description: 'ಅಸ್ಸಾಂನಲ್ಲಿ ಕೆಲವು ಬುಡಕಟ್ಟು ಪ್ರದೇಶಗಳನ್ನು ಒಳಗೊಂಡ ಒಂದು ಸ್ವಾಯತ್ತ ರಾಜ್ಯವನ್ನು ರಚಿಸಲು ಮತ್ತು ಒಂದು ಸ್ಥಳೀಯ ಶಾಸಕಾಂಗ ಅಥವಾ ಮಂತ್ರಿಮಂಡಲವನ್ನು ರಚಿಸಲು ಅನುಮತಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XI',
        title: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯಗಳ ನಡುವಿನ ಸಂಬಂಧಗಳು',
        articles: 'ಲೇಖನಗಳು 245–263',
        description: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯಗಳ ನಡುವಿನ ಶಾಸಕಾಂಗ, ಆಡಳಿತಾತ್ಮಕ ಮತ್ತು ಆರ್ಥಿಕ ಸಂಬಂಧಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 245', description: 'ಸಂಸತ್ತು ಮತ್ತು ರಾಜ್ಯಗಳ ಶಾಸಕಾಂಗಗಳಿಂದ ಮಾಡಿದ ಕಾನೂನುಗಳ ವ್ಯಾಪ್ತಿಯನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 254', description: 'ಸಂಸತ್ತು ಮಾಡಿದ ಕಾನೂನುಗಳು ಮತ್ತು ರಾಜ್ಯಗಳ ಶಾಸಕಾಂಗಗಳು ಮಾಡಿದ ಕಾನೂನುಗಳ ನಡುವಿನ ಅಸಂಗತತೆಯನ್ನು ಪರಿಹರಿಸುತ್ತದೆ, ಕೇಂದ್ರ ಕಾನೂನಿನ ಶ್ರೇಷ್ಠತೆಯನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 262', description: 'ಅಂತರ-ರಾಜ್ಯ ನದಿಗಳು ಅಥವಾ ನದೀ ಕಣಿವೆಗಳ ನೀರಿಗೆ ಸಂಬಂಧಿಸಿದ వివాదాల தீர்ப்புಗಾಗಿ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XII',
        title: 'ಹಣಕಾಸು, ಆಸ್ತಿ, ಒಪ್ಪಂದಗಳು ಮತ್ತು ದಾವೆಗಳು',
        articles: 'ಲೇಖನಗಳು 264–300A',
        description: 'ಸರ್ಕಾರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಹಣಕಾಸು, ಸಾಲ, ಆಸ್ತಿ, ಒಪ್ಪಂದಗಳು, ಹಕ್ಕುಗಳು ಮತ್ತು ದಾವೆಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ವಿಷಯಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 265', description: 'ಕಾನೂನಿನ ಅಧಿಕಾರವಿಲ್ಲದೆ ಯಾವುದೇ ತೆರಿಗೆಯನ್ನು ವಿಧಿಸಲಾಗುವುದಿಲ್ಲ ಅಥವಾ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ ಎಂದು ಆದೇಶಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 280', description: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯಗಳ ನಡುವೆ ಆದಾಯದ ಹಂಚಿಕೆಯನ್ನು ಶಿಫಾರಸು ಮಾಡಲು ಒಂದು ಹಣಕಾಸು ಆಯೋಗವನ್ನು ίδρυση ಮಾಡಲು ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 300A', description: 'ಯಾವುದೇ ವ್ಯಕ್ತಿಯನ್ನು ಕಾನೂನಿನ ಅಧಿಕಾರವಿಲ್ಲದೆ ಅವನ ಆಸ್ತಿಯಿಂದ ವಂಚಿತಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ ಎಂದು ಹೇಳುತ್ತದೆ. ಇದನ್ನು ಮೂಲಭೂತ ಹಕ್ಕುಗಳಿಂದ ಸರಿಸಲಾಗಿದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XIII',
        title: 'ಭಾರತದ ಭೂಪ್ರದೇಶದೊಳಗೆ ವ್ಯಾಪಾರ, ವಾಣಿಜ್ಯ ಮತ್ತು ಸಂಚಾರ',
        articles: 'ಲೇಖನಗಳು 301–307',
        description: 'ಭಾರತದ ಸಂಪೂರ್ಣ ಭೂಪ್ರದೇಶದಾದ್ಯಂತ ವ್ಯಾಪಾರ, ವಾಣಿಜ್ಯ ಮತ್ತು ಸಂಚಾರದ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಖಾತರಿಪಡಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 301', description: 'ಭಾರತದ ಸಂಪೂರ್ಣ ಭೂಪ್ರದೇಶದಾದ್ಯಂತ ವ್ಯಾಪಾರ, ವಾಣಿಜ್ಯ ಮತ್ತು ಸಂಚಾರದ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಖಾತರಿಪಡಿಸುತ್ತದೆ, ಈ ಭಾಗದ ಇತರ ನಿಬಂಧನೆಗಳಿಗೆ ಒಳಪಟ್ಟು.' },
            { article: 'ಲೇಖನ 302', description: 'ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿಯಲ್ಲಿ ವ್ಯಾಪಾರ, ವಾಣಿಜ್ಯ ಮತ್ತು ಸಂಚಾರದ ಮೇಲೆ ನಿರ್ಬಂಧಗಳನ್ನು ವಿಧಿಸಲು ಸಂಸತ್ತಿಗೆ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XIV',
        title: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯಗಳ ಅಡಿಯಲ್ಲಿ ಸೇವೆಗಳು',
        articles: 'ಲೇಖನಗಳು 308–323',
        description: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯಗಳಿಗೆ ಸಾರ್ವಜನಿಕ ಸೇವಾ ಆಯೋಗಗಳು ಸೇರಿದಂತೆ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳೊಂದಿಗೆ ವ್ಯವಹರಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 311', description: 'ನಾಗರಿಕ ಸೇವಕರಿಗೆ αυθαίρεత ವಜಾ, తొలగింపు ಅಥವಾ पदावनतिக்கு ವಿರುದ್ಧವಾಗಿ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 315', description: 'ಕೇಂದ್ರಕ್ಕೆ ಒಂದು ಸಾರ್ವಜನಿಕ ಸೇವಾ ಆಯೋಗ ಮತ್ತು ಪ್ರತಿ ರಾಜ್ಯಕ್ಕೆ ಒಂದು ಸಾರ್ವಜನಿಕ ಸೇವಾ ಆಯೋಗವನ್ನು ίδρυση ಮಾಡಲು ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XIVA',
        title: 'ನ್ಯಾಯಮಂಡಳಿಗಳು',
        articles: 'ಲೇಖನಗಳು 323A–323B',
        description: 'ಸಂಸತ್ತು ಮತ್ತು ರಾಜ್ಯ ಶಾಸಕಾಂಗಗಳಿಗೆ ನಿರ್ದಿಷ್ಟ వివాదాల కోసం ನ್ಯಾಯಮಂಡಳಿಗಳನ್ನು ίδρυση ಮಾಡಲು ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 323A', description: 'ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಿಗೆ ನೇಮಕಗೊಂಡ ವ್ಯಕ್ತಿಗಳ ನೇಮಕಾತಿ ಮತ್ತು ಸೇವಾ шарттары தொடர்பான వివాదాల தீர்ப்புಗಾಗಿ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡಲು ಸಂಸತ್ತಿಗೆ ಅನುಮತಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 323B', description: 'ತೆರಿಗೆ ಮತ್ತು ವಿದೇಶಿ ವಿನಿಮಯದಂತಹ ಇತರ ವಿಷಯಗಳಿಗಾಗಿ ನ್ಯಾಯಮಂಡಳಿಗಳನ್ನು ίδρυση ಮಾಡಲು ಸೂಕ್ತ ಶಾಸಕಾಂಗಕ್ಕೆ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XV',
        title: 'ಚುನಾವಣೆಗಳು',
        articles: 'ಲೇಖನಗಳು 324–329A',
        description: 'ಸ್ವತಂತ್ರ ಮತ್ತು ನ್ಯಾಯಸಮ್ಮತ ಚುನಾವಣೆಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಒಂದು ಸ್ವತಂತ್ರ ಚುನಾವಣಾ ಆಯೋಗಕ್ಕೆ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 324', description: 'ಒಂದು ಚುನಾವಣಾ ಆಯೋಗದಲ್ಲಿ ಚುನಾವಣೆಗಳ ಮೇಲ್ವಿಚಾರಣೆ, ನಿರ್ದೇಶನ ಮತ್ತು ನಿಯಂತ್ರಣವನ್ನು ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 326', description: 'ಜನರ ಸದನ ಮತ್ತು ರಾಜ್ಯಗಳ ಶಾಸಕಾಂಗ ಸಭೆಗಳಿಗೆ ಚುನಾವಣೆಗಳು ವಯಸ್ಕ ಮತದಾನದ ಆಧಾರದ ಮೇಲೆ ನಡೆಯಬೇಕೆಂದು ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XVI',
        title: 'ಕೆಲವು ವರ್ಗಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ವಿಶೇಷ ನಿಬಂಧನೆಗಳು',
        articles: 'ಲೇಖನಗಳು 330–342',
        description: 'ಪರಿಶಿಷ್ಟ ಜಾತಿಗಳು, ಪರಿಶಿಷ್ಟ ಪಂಗಡಗಳು ಮತ್ತು ಆಂಗ್ಲೋ-ಇಂಡಿಯನ್‌ಗಳಿಗೆ ಸ್ಥಾನಗಳ ಮೀಸಲಾತಿಗಾಗಿ ವಿಶೇಷ ನಿಬಂಧನೆಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 330', description: 'ಜನರ ಸದನದಲ್ಲಿ (ಲೋಕಸಭೆ) ಪರಿಶಿಷ್ಟ ಜಾತಿಗಳು ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡಗಳಿಗೆ ಸ್ಥಾನಗಳ ಮೀಸಲಾತಿಗಾಗಿ ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 338', description: 'ಪರಿಶಿಷ್ಟ ಜಾತಿಗಳ ಹಿತಾಸಕ್ತಿಗಳನ್ನು ಕಾಪಾಡಲು ರಾಷ್ಟ್ರೀಯ ಪರಿಶಿಷ್ಟ ಜಾತಿಗಳ ಆಯೋಗವನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XVII',
        title: 'ಅಧಿಕೃತ ಭಾಷೆ',
        articles: 'ಲೇಖನಗಳು 343–351',
        description: 'ಕೇಂದ್ರದ ಅಧಿಕೃತ ಭಾಷೆ, ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳು ಮತ್ತು ನ್ಯಾಯಾಂಗದ ಭಾಷೆಯನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 343', description: 'ದೇವನಾಗರಿ ಲಿಪಿಯಲ್ಲಿ ಹಿಂದಿಯನ್ನು ಕೇಂದ್ರದ ಅಧಿಕೃತ ಭಾಷೆಯಾಗಿ ಮತ್ತು ಸಂವಿಧಾನದ ಪ್ರಾರಂಭದಿಂದ 15 ವರ್ಷಗಳ ಅವಧಿಗೆ ಇಂಗ್ಲಿಷ್ ಅನ್ನು ಸಹ-ಅಧಿಕೃತ ಭಾಷೆಯಾಗಿ ಘೋಷಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 351', description: 'ಹಿಂದಿ ಭಾಷೆಯ ಪ್ರಸಾರವನ್ನು ಉತ್ತೇಜಿಸಲು ಕೇಂದ್ರಕ್ಕೆ ನಿರ್ದೇಶಿಸುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XVIII',
        title: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ನಿಬಂಧನೆಗಳು',
        articles: 'ಲೇಖನಗಳು 352–360',
        description: 'ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿ, ರಾಜ್ಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿ (ರಾಷ್ಟ್ರಪತಿ ಆಳ್ವಿಕೆ) ಮತ್ತು ಆರ್ಥಿಕ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಾಗಿ ನಿಬಂಧನೆಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 352', description: 'ಯುದ್ಧ, ಬಾಹ್ಯ ಆಕ್ರಮಣ ಅಥವಾ ಸಶಸ್ತ್ರ ಬಂಡಾಯದ ಆಧಾರದ ಮೇಲೆ ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಘೋಷಿಸಲು ರಾಷ್ಟ್ರಪತಿಗೆ ಅನುಮತಿಸುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 356', description: 'ಸಾಂವಿಧಾನಿಕ ಯಂತ್ರವು ವಿಫಲವಾದರೆ ಒಂದು ರಾಜ್ಯದಲ್ಲಿ ರಾಷ್ಟ್ರಪತಿ ಆಳ್ವಿಕೆಯನ್ನು ಹೇರಲು ರಾಷ್ಟ್ರಪತಿಗೆ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 360', description: 'ಭಾರತದ ಆರ್ಥಿಕ ಸ್ಥಿರತೆಗೆ ಅಪಾಯವಿದ್ದರೆ ಆರ್ಥಿಕ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಘೋಷಿಸಲು ನಿಬಂಧನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XIX',
        title: 'ಇತರೆ',
        articles: 'ಲೇಖನಗಳು 361–367',
        description: 'ರಾಷ್ಟ್ರಪತಿ ಮತ್ತು ರಾಜ್ಯಪಾಲರಿಗೆ ರಕ್ಷಣೆ ಮುಂತಾದ ಇತರೆ ನಿಬಂಧನೆಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 361', description: 'ರಾಷ್ಟ್ರಪತಿ ಮತ್ತು ರಾಜ್ಯಪಾಲರಿಗೆ ಅವರ ಅಧಿಕಾರಾವಧಿಯಲ್ಲಿ ಕ್ರಿಮಿನಲ್ നടപടികളிலிருந்து ಕಾನೂನು ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XX',
        title: 'ಸಂವಿಧಾನದ ತಿದ್ದುಪಡಿ',
        articles: 'ಲೇಖನ 368',
        description: 'ಹೊಂದಿಕೊಳ್ಳುವಿಕೆ ಮತ್ತು ಬಿಗಿತವನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ, ಸಂವಿಧಾನವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡುವ ಕಾರ್ಯವಿಧಾನವನ್ನು ವಿವರಿಸುತ್ತದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 368', description: 'ಸಂವಿಧಾನವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಲು ಸಂಸತ್ತಿಗೆ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ ಮತ್ತು ಅದಕ್ಕಾಗಿ ಕಾರ್ಯವಿಧಾನವನ್ನು నిర్దేశిస్తుంది, ಇದಕ್ಕೆ ವಿಶೇಷ ಬಹುಮತದ ಅಗತ್ಯವಿದೆ.' }
        ]
    },
    {
        id: 'ಭಾಗ XXI',
        title: 'ತಾತ್ಕಾಲಿಕ, ಪರಿವರ್ತನಾ ಮತ್ತು ವಿಶೇಷ ನಿಬಂಧನೆಗಳು',
        articles: 'ಲೇಖನಗಳು 369–392',
        description: 'ಕೆಲವು ರಾಜ್ಯಗಳಿಗೆ ತಾತ್ಕಾಲಿಕ, ಪರಿವರ್ತನಾ ಮತ್ತು ವಿಶೇಷ ನಿಬಂಧನೆಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 370', description: 'ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರಕ್ಕೆ ವಿಶೇಷ ಸ್ವಾಯತ್ತ ಸ್ಥಾನಮಾನವನ್ನು ನೀಡಲಾಯಿತು. (ಅದರ ಕಾರ್ಯಾಚರಣೆಯ ಸಾಮರ್ಥ್ಯವನ್ನು 2019 ರಲ್ಲಿ ಬದಲಾಯಿಸಲಾಯಿತು).' }
        ]
    },
    {
        id: 'ಭಾಗ XXII',
        title: 'ಸಣ್ಣ ಶೀರ್ಷಿಕೆ, ಪ್ರಾರಂಭ, ಹಿಂದಿಯಲ್ಲಿ ಅಧಿಕೃತ ಪಠ್ಯ ಮತ್ತು ರದ್ದತಿಗಳು',
        articles: 'ಲೇಖನಗಳು 393–395',
        description: 'ಸಂವಿಧಾನದ ಸಣ್ಣ ಶೀರ್ಷಿಕೆ, ಅದರ ಪ್ರಾರಂಭ ದಿನಾಂಕ ಮತ್ತು ಹಿಂದಿನ ಕಾಯ್ದೆಗಳ ರದ್ದತಿಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
        detailedArticles: [
            { article: 'ಲೇಖನ 393', description: 'ಈ ಸಂವಿಧಾನವನ್ನು "ಭಾರತದ ಸಂವಿಧಾನ" ಎಂದು ಕರೆಯಬಹುದು ಎಂದು ಹೇಳುತ್ತದೆ.' },
            { article: 'ಲೇಖನ 395', description: 'ಭಾರತೀಯ ಸ್ವಾತಂತ್ರ್ಯ ಕಾಯ್ದೆ, 1947, ಮತ್ತು ಭಾರತ ಸರ್ಕಾರದ ಕಾಯ್ದೆ, 1935 ಅನ್ನು ರದ್ದುಗೊಳಿಸುತ್ತದೆ.' }
        ]
    },
];

const kn: TranslationSet = {
    authPage: {
        title: 'ನ್ಯಾಯಸಹಾಯಕ್',
    },
    authForm: {
        welcomeBack: 'ಮರಳಿ ಸ್ವಾಗತ',
        signInToContinue: 'ನಿಮ್ಮ ವರ್ಚುವಲ್ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಮುಂದುವರಿಯಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.',
        usernameLabel: 'ಬಳಕೆದಾರಹೆಸರು',
        usernamePlaceholder: 'ನಿಮ್ಮ_ಬಳಕೆದಾರಹೆಸರು',
        passwordLabel: 'ಗುಪ್ತಪದ',
        passwordPlaceholder: '••••••••',
        signInButton: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
        orContinueWith: 'ಅಥವಾ ಇದರೊಂದಿಗೆ ಮುಂದುವರಿಸಿ',
        googleButton: 'ಗೂಗಲ್',
        createAccount: 'ಖಾತೆಯನ್ನು ರಚಿಸಿ',
        usePhoneOrGoogle: 'ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಗೂಗಲ್ ಬಳಸಿ.',
        phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'OTP ಕಳುಹಿಸಿ',
        verifyOtpButton: 'OTP ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸೈನ್ ಅಪ್ ಮಾಡಿ',
        signInTab: "ಸೈನ್ ಇನ್",
        signUpTab: "ಸೈನ್ ಅಪ್",
        signInFailed: "ಸೈನ್ ಇನ್ ವಿಫಲವಾಗಿದೆ",
        invalidCredentials: "ಅಮಾನ್ಯ ಬಳಕೆದಾರಹೆಸರು ಅಥವಾ ಗುಪ್ತಪದ.",
        noAccount: "ಯಾವುದೇ ಖಾತೆ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಸೈನ್ ಅಪ್ ಮಾಡಿ.",
        otpSent: "OTP ಕಳುಹಿಸಲಾಗಿದೆ",
        otpSentTo: "ಒಂದು OTP {phone} ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.",
    },
    setupProfilePage: {
        title: 'ನ್ಯಾಯಸಹಾಯಕ್',
    },
    setupProfileForm: {
        oneLastStep: 'ಒಂದು ಕೊನೆಯ ಹೆಜ್ಜೆ',
        createUsernamePassword: 'ನಿಮ್ಮ ಖಾತೆಗಾಗಿ ಬಳಕೆದಾರಹೆಸರು ಮತ್ತು ಗುಪ್ತಪದವನ್ನು ರಚಿಸಿ.',
        usernameLabel: 'ಬಳಕೆದಾರಹೆಸರು',
        usernamePlaceholder: 'ನಿಮ್ಮ_ಬಳಕೆದಾರಹೆಸರು',
        passwordLabel: 'ಗುಪ್ತಪದ',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ಮುಂದುವರಿಸಿ',
        genderLabel: 'ಲಿಂಗ',
        genderPlaceholder: 'ನಿಮ್ಮ ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    },
    selectLanguagePage: {
        title: 'ನ್ಯಾಯಸಹಾಯಕ್',
    },
    languageSelectorForm: {
        selectYourLanguage: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        choosePreferredLanguage: 'ಅಪ್ಲಿಕೇಶನ್ ಇಂಟರ್ಫೇಸ್‌ಗಾಗಿ ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        languageLabel: 'ಭಾಷೆ',
        selectLanguagePlaceholder: 'ಒಂದು ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        goToDashboardButton: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ',
    },
    dashboard: {
        nav: {
            courtroom: "ನ್ಯಾಯಾಲಯ",
            constitutionGuide: "ಸಂವಿಧಾನ ಮಾರ್ಗದರ್ಶಿ",
            constitutionExplorer: "ಸಂವಿಧಾನ ಎಕ್ಸ್‌ಪ್ಲೋರರ್",
            aiPerformanceAnalytics: "AI ಕಾರ್ಯಕ್ಷಮತೆ ವಿಶ್ಲೇಷಣೆ",
            nearbyCourts: "ಹತ್ತಿರದ ನ್ಯಾಯಾಲಯಗಳು",
            courtGuide: "ನ್ಯಾಯಾಲಯ ಮಾರ್ಗದರ್ಶಿ",
            legalLegends: "ಕಾನೂನು ದಂತಕಥೆಗಳು",
            settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಅನುಸರಣೆ",
        },
        toggleMenu: "ಮೆನುವನ್ನು ಟಾಗల్ ಮಾಡಿ",
        nyayaSahayak: "ನ್ಯಾಯಸಹಾಯಕ್",
    },
    myAccountDialog: {
        myAccount: "ನನ್ನ ಖಾತೆ",
        manageDetails: "ನಿಮ್ಮ ಖಾತೆ ವಿವರಗಳನ್ನು ಇಲ್ಲಿ ವೀಕ್ಷಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ.",
        profileTab: "ಪ್ರೊಫೈಲ್",
        changePasswordTab: "ಗುಪ್ತಪದವನ್ನು ಬದಲಾಯಿಸಿ",
        resetPasswordTab: "ಗುಪ್ತಪದವನ್ನು ಮರುಹೊಂದಿಸಿ",
        uploadAvatarHint: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        avatarUpdated: "ಅವತಾರ್ ನವೀಕರಿಸಲಾಗಿದೆ",
        newAvatarSaved: "ನಿಮ್ಮ ಹೊಸ ಅವತಾರ್ ಉಳಿಸಲಾಗಿದೆ.",
        invalidFile: "ಅಮಾನ್ಯ ಫೈಲ್",
        selectValidImage: "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಚಿತ್ರ ಫೈಲ್ (PNG, JPG) ಆಯ್ಕೆಮಾಡಿ.",
        usernameLabel: "ಬಳಕೆದಾರಹೆಸರು",
        phoneLabel: "ಫೋನ್",
        emailLabel: "ಇಮೇಲ್",
        genderLabel: "ಲಿಂಗ",
        selectGenderPlaceholder: "ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        male: "ಪುರುಷ",
        female: "ಮಹಿಳೆ",
        languageLabel: "ಭಾಷೆ",
        languageUpdated: "ಭಾಷೆ ನವೀಕರಿಸಲಾಗಿದೆ",
        languageChanged: "ಇಂಟರ್ಫೇಸ್ ಭಾಷೆ ಬದಲಾಗಿದೆ.",
        genderUpdated: "ಲಿಂಗ ನವೀಕರಿಸಲಾಗಿದೆ",
        genderSaved: "ನಿಮ್ಮ ಲಿಂಗವನ್ನು ಉಳಿಸಲಾಗಿದೆ.",
        profileUpdated: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ",
        detailsSaved: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ.",
        editProfileButton: "ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ",
        cancelButton: "ರದ್ದುಮಾಡಿ",
        saveButton: "ಉಳಿಸಿ",
        oldPasswordLabel: "ಹಳೆಯ ಗುಪ್ತಪದ",
        newPasswordLabel: "ಹೊಸ ಗುಪ್ತಪದ",
        confirmPasswordLabel: "ಹೊಸ ಗುಪ್ತಪದವನ್ನು ದೃಢೀಕರಿಸಿ",
        changePasswordButton: "ಗುಪ್ತಪದವನ್ನು ಬದಲಾಯಿಸಿ",
        passwordChangedSuccess: "ಗುಪ್ತಪದವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಬದಲಾಯಿಸಲಾಗಿದೆ.",
        incorrectOldPassword: "ತಪ್ಪಾದ ಹಳೆಯ ಗುಪ್ತಪದ.",
        error: "ದೋಷ",
        couldNotFindUserData: "ಬಳಕೆದಾರರ ಡೇಟಾವನ್ನು ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        phoneNumberLabel: "ಫೋನ್ ಸಂಖ್ಯೆ",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "ಹೊಸ ಗುಪ್ತಪದವು ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು.",
        otpSent: "OTP ಕಳುಹಿಸಲಾಗಿದೆ",
        otpSentToPhone: "ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಒಂದು OTP ಕಳುಹಿಸಲಾಗಿದೆ.",
        passwordResetSuccess: "ಗುಪ್ತಪದವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಮರುಹೊಂದಿಸಲಾಗಿದೆ.",
        phoneMismatch: "ಫೋನ್ ಸಂಖ್ಯೆ ಖಾತೆಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.",
        couldNotReset: "ಗುಪ್ತಪದವನ್ನು ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        sendOtpButton: "OTP ಕಳುಹಿಸಿ",
        resetAndVerifyButton: "ಮರುಹೊಂದಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ",
        signOutButton: "ಸೈನ್ ಔಟ್ ಮಾಡಿ",
    },
    courtroomSim: {
        title: "ನ್ಯಾಯಾಲಯದ ನೋಟ",
        description: "ದೇಹ ಭಾಷೆ ವಿಶ್ಲೇಷಣೆಗಾಗಿ ನಿಮ್ಮ ಲೈವ್ ವೆಬ್‌ಕ್ಯಾಮ್ ಫೀಡ್.",
        trialPaused: "ವಿಚಾರಣೆ ವಿರಾಮಗೊಂಡಿದೆ",
        cameraAccessDenied: "ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ",
        enableCamera: "ಈ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಬಳಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಅನುಮತಿಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
        evidenceScreenTitle: "ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ ಪರದೆ",
        evidenceScreenDescription: "ಇಲ್ಲಿ ಸಾಕ್ಷ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪ್ರಸ್ತುತಪಡಿಸಿ. ಸಂವಹನ ನಡೆಸಲು ನಿಯಂತ್ರಣಗಳನ್ನು ಬಳಸಿ.",
        firTab: "FIR",
        chargeSheetTab: "ಚಾರ್ಜ್ ಶೀಟ್",
        forensicReportTab: "ವಿಧಿವಿಜ್ಞಾನ ವರದಿ",
        firTitle: "ಪ್ರಥಮ ಮಾಹಿತಿ ವರದಿ",
        firDescription: "AI ಸಂಭಾವ್ಯ ಸಂಬಂಧಿತ ಷರತ್ತುಗಳನ್ನು ಹೈಲೈಟ್ ಮಾಡಿದೆ.",
        imageEvidenceTitle: "ಚಿತ್ರ ಸಾಕ್ಷ್ಯ: ಅಪರಾಧ ಸ್ಥಳ",
        imageEvidenceDescription: "ಪ್ಯಾన్ ಮಾಡಲು ಎಳೆಯಿರಿ, ಜೂಮ್ ಮಾಡಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ.",
        videoForensicsTitle: "ವೀಡಿಯೊ ವಿಧಿವಿಜ್ಞಾನ: CCTV ಫೂಟೇಜ್",
        videoForensicsDescription: "ಟೈಮ್‌ಲೈನ್‌ನಲ್ಲಿ ನ್ಯಾವಿಗೇಟ್ ಮಾಡಲು ಸ್ಕ್ರಬ್ಬರ್ ಬಳಸಿ.",
        videoPlaceholder: "ವೀಡಿಯೊ ಪ್ಲೇಯರ್ ಪ್ಲೇಸ್‌ಹೋಲ್ಡರ್",
        livePerformanceTitle: "ಲೈವ್ ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ನಿಯಂತ್ರಣಗಳು",
        livePerformanceDescriptionRunning: "ಸಿಮ್ಯುಲೇಶನ್ ಚಾಲನೆಯಲ್ಲಿದೆ.",
        livePerformanceDescriptionPaused: "ಲೈವ್ ಪ್ರತಿಕ್ರಿಯೆ ಪಡೆಯಲು ವಿಚಾರಣೆ ಪ್ರಾರಂಭಿಸಿ.",
        voiceMetrics: "ಧ್ವನಿ ಮೆಟ್ರಿಕ್ಸ್",
        bodyLanguage: "ದೇಹ ಭಾಷೆ",
        goodPosture: "ಉತ್ತಮ ಭಂಗಿ",
        slouching: "ಬಾಗುವುದು",
        calmGestures: "ಶಾಂತ ಹಾವಭಾವಗಳು",
        fidgeting: "ಚಡಪಡಿಕೆ",
        objectionAccuracy: "ಆಕ್ಷೇಪಣೆ ನಿಖರತೆ",
        success: "ಯಶಸ್ಸು",
        lastFailed: "ಕೊನೆಯದಾಗಿ ವಿಫಲವಾಗಿದೆ",
        raiseObjection: "ಆಕ್ಷೇಪಣೆ ಎತ್ತಿ",
        trialNotActive: "ವಿಚಾರಣೆ ಸಕ್ರಿಯವಾಗಿಲ್ಲ",
        pleaseStartTrial: "ಆಕ್ಷೇಪಣೆ ಎತ್ತಲು ದಯವಿಟ್ಟು ವಿಚಾರಣೆ ಪ್ರಾರಂಭಿಸಿ.",
        cameraAccessRequired: "ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶ ಅಗತ್ಯವಿದೆ",
        grantCameraAccess: "ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶ ನೀಡಿ.",
        simulationPaused: "ಸಿಮ್ಯುಲೇಶನ್ ವಿರಾಮಗೊಂಡಿದೆ.",
        endTrialButton: "ವಿಚಾರಣೆ ಮುಕ್ತಾಯಗೊಳಿಸಿ",
        startTrialButton: "ವಿಚಾರಣೆ ಪ್ರಾರಂಭಿಸಿ",
    },
    constitutionExplorer: {
        timelineTitle: "ಸಾಂವಿಧಾನಿಕ ಕಾಲಾನುಕ್ರಮ",
        timelineDescription: "ಸಾಂವಿಧಾನಿಕ ವ್ಯಾಖ್ಯಾನಗಳು ಹೇಗೆ ವಿಕಸನಗೊಂಡಿವೆ ಎಂಬುದನ್ನು ನೋಡಲು ಸ್ಲೈಡ್ ಮಾಡಿ ಅಥವಾ ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
        viewEventForYear: "ಗಾಗಿ ಈವೆಂಟ್ ವೀಕ್ಷಿಸಿ",
        diffToolTitle: "ತಿದ್ದುಪಡಿ ವ್ಯತ್ಯಾಸ ಸಾಧನ",
        diffToolDescription: "ತಿದ್ದುಪಡಿಗಳಿಂದ ಅದು ಹೇಗೆ ಬದಲಾಗಿದೆ ಎಂಬುದನ್ನು ನೋಡಲು ಒಂದು ಲೇಖನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        selectArticlePlaceholder: "ಒಂದು ಲೇಖನವನ್ನು ಆಯ್ಕೆಮಾಡಿ...",
        amendedArticlesLabel: "ತಿದ್ದುಪಡಿ ಮಾಡಿದ ಲೇಖನಗಳು",
        inlineViewLabel: "ಇನ್‌ಲೈನ್ ವೀಕ್ಷಣೆ",
        inlineComparisonTitle: "ಇನ್‌ಲೈನ್ ಹೋಲಿಕೆ",
        originalTextTitle: "ಮೂಲ ಪಠ್ಯ",
        modifiedTextTitle: "ಮಾರ್ಪಡಿಸಿದ ಪಠ್ಯ",
        pleaseSelectArticle: "ಹೋಲಿಕೆ ನೋಡಲು ದಯವಿಟ್ಟು ಒಂದು ಲೇಖನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        summarizerTitle: "AI ಲೇಖನ ಸಾರಾಂಶಕಾರ",
        summarizerDescription: "ಯಾವುದೇ ಸಾಂವಿಧಾನಿಕ ಲೇಖನದ ತ್ವರಿತ, ರಚನಾತ್ಮಕ ಸಾರಾಂಶವನ್ನು ಪಡೆಯಿರಿ.",
        articleNumberLabel: "ಲೇಖನ ಸಂಖ್ಯೆ",
        articleNumberPlaceholder: "ಉದಾ., 21",
        generateSummaryButton: "ಸಾರಾಂಶವನ್ನು ರಚಿಸಿ",
        anErrorOccurred: "ದೋಷ ಸಂಭವಿಸಿದೆ",
        failedToGenerateSummary: "ಸಾರಾಂಶವನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        summaryAccordionTitle: "ಲೇಖನ {articleNumber} ಸಾರಾಂಶ",
        rightsInvolved: "ಸಂಬಂಧಿತ ಹಕ್ಕುಗಳು",
        keyJudgments: "ಪ್ರಮುಖ ತೀರ್ಪುಗಳು",
        amendments: "ತಿದ್ದುಪಡಿಗಳು",
        limitationsAndExceptions: "ಮಿತಿಗಳು ಮತ್ತು ವಿನಾಯಿತಿಗಳು",
        downloadSummaryButton: "ಸಾರಾಂಶವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        downloadInitiated: "ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ",
        downloadInfo: "ಸಾರಾಂಶ ಡೇಟಾಕ್ಕಾಗಿ ಕನ್ಸೋಲ್ ಪರಿಶೀಲಿಸಿ. PDF ಉತ್ಪಾದನೆಯನ್ನು ಇಲ್ಲಿ ಸಂಪರ್ಕಿಸಬಹುದು.",
        timelineEvents: knTimelineEvents,
    },
    constitutionGuide: {
        title: 'ಭಾರತ ಸಂವಿಧಾನ ಮಾರ್ಗದರ್ಶಿ',
        description: 'ಭಾರತ ಸಂವಿಧಾನದ ಭಾಗಗಳಿಗೆ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ. ಭಾಗ, ಶೀರ್ಷಿಕೆ ಅಥವಾ ಲೇಖನ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ.',
        searchPlaceholder: "ಭಾಗಗಳನ್ನು ಹುಡುಕಿ, ಉದಾ., 'ಭಾಗ III' ಅಥವಾ 'ಮೂಲಭೂತ ಹಕ್ಕುಗಳು'...",
        viewMore: "ವಿವರಗಳನ್ನು ನೋಡಲು ಇನ್ನಷ್ಟು ವೀಕ್ಷಿಸಿ",
        noPartsFound: "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಯಾವುದೇ ಭಾಗಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
        parts: knConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "ನ್ಯಾಯಾಲಯದ ನಿಯಮಗಳು ಮತ್ತು ನಿಬಂಧನೆಗಳು",
        rulesDescription: "ಭಾರತದಲ್ಲಿ ವಿವಿಧ ನ್ಯಾಯಾಲಯ ಮಟ್ಟಗಳಿಗೆ ಸಾಮಾನ್ಯ ಕಾರ್ಯವಿಧಾನಗಳು ಮತ್ತು ನಿಯಮಗಳು.",
        districtCourtTab: "ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ",
        highCourtTab: "ಉಚ್ಚ ನ್ಯಾಯಾಲಯ",
        supremeCourtTab: "ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ",
        filingTitle: "ಫೈಲಿಂಗ್ ಮತ್ತು ದಾಖಲಾತಿ",
        filingContent: "ಪ್ರಕರಣಗಳನ್ನು ಒಂದು ದೂರು ಅಥವಾ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸುವ ಮೂಲಕ ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತದೆ, ಅದರೊಂದಿಗೆ ಎಲ್ಲಾ ಸಂಬಂಧಿತ ದಾಖಲೆಗಳು ಇರಬೇಕು. ಎಲ್ಲಾ ಸಲ್ಲಿಕೆಗಳನ್ನು ನ್ಯಾಯಾಲಯದ ನಿಯಮಗಳ ಪ್ರಕಾರ ಸರಿಯಾಗಿ ಮುದ್ರೆಯೊತ್ತಬೇಕು, ಪುಟಾಂಕನ ಮಾಡಬೇಕು ಮತ್ತು ಸೂಚಿಕೆ ಮಾಡಬೇಕು, ಅವುಗಳನ್ನು ವಿಚಾರಣೆಗೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು. ಡಿಜಿಟಲೀಕರಣದ ಏರಿಕೆಯೊಂದಿಗೆ, ಅನೇಕ ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು ಈಗ ಗೊತ್ತುಪಡಿಸಿದ ಪೋರ್ಟಲ್‌ಗಳ ಮೂಲಕ ಇ-ಫೈಲಿಂಗ್ ಅನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತಿವೆ ಅಥವಾ ಕಡ್ಡాయಗೊಳಿಸುತ್ತಿವೆ, ಇದು ಪ್ರಕ್ರಿಯೆಯನ್ನು ಸರಳಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಡಿಜಿಟಲ್ ದಾಖಲೆಯನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ.",
        proceedingsTitle: "ನಡಾವಳಿಗಳು",
        proceedingsContent: "ನಡಾವಳಿಗಳು ಸಾಮಾನ್ಯವಾಗಿ ರಾಜ್ಯದ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಯಲ್ಲಿ ನಡೆಸಲ್ಪಡುತ್ತವೆ, ಆದರೂ ಇಂಗ್ಲಿಷ್ ಅನ್ನು ಸಹ ಬಳಸಬಹುದು, ಇದು ನ್ಯಾಯಾಲಯ ಮತ್ತು ಸಂಬಂಧಪಟ್ಟ ಪಕ್ಷಗಳ ಆದ್ಯತೆಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ವಿಚಾರಣೆಯ ತಿರುಳು ಸಾಕ್ಷಿಗಳ ಮುಖ್ಯ ಪರೀಕ್ಷೆ, ಅಡ್ಡ ಪರೀಕ್ಷೆ ಮತ್ತು ಮರು ಪರೀಕ್ಷೆಯನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ, ಅಲ್ಲಿ ಸಾಕ್ಷ್ಯವನ್ನು ಪ್ರಸ್ತುತಪಡಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಸವಾಲು ಮಾಡಲಾಗುತ್ತದೆ. ಸಿವಿಲ್ ಪ್ರೊಸೀಜರ್ ಕೋಡ್ ಅಥವಾ ಕ್ರಿಮಿನಲ್ ಪ್ರೊಸೀಜರ್ ಕೋಡ್‌ಗೆ ಬದ್ಧರಾಗಿರುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ.",
        jurisdictionTitle: "ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ",
        jurisdictionContent: "ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು ಒಂದು ಜಿಲ್ಲೆಯಲ್ಲಿ ಮೂಲ ಸಿವಿಲ್ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯ ಪ್ರಮುಖ ನ್ಯಾಯಾಲಯಗಳಾಗಿವೆ. ಅವುಗಳ ಅಧಿಕಾರವನ್ನು ಪ್ರಾದೇಶಿಕ ಮಿತಿಗಳಿಂದ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿದೆ, ಅಂದರೆ ಅವು ತಮ್ಮ ಭೌಗೋಳಿಕ ಪ್ರದೇಶದೊಳಗೆ ಉದ್ಭವಿಸುವ ಪ್ರಕರಣಗಳನ್ನು ವಿಚಾರಿಸುತ್ತವೆ, ಮತ್ತು ಹಣಕಾಸಿನ ಮಿತಿಗಳು, ಅವುಗಳು ತೀರ್ಪು ನೀಡಬಹುದಾದ ವಿವಾದಗಳ ಹಣಕಾಸಿನ ಮೌಲ್ಯವನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತವೆ. ಅವು ಕ್ರಿಮಿನಲ್ ಪ್ರೊಸೀಜರ್ ಕೋಡ್ ಅಡಿಯಲ್ಲಿ ಗಂಭೀರ ಅಪರಾಧಗಳಿಗೆ ಪ್ರಾಥಮಿಕ ಕ್ರಿಮಿನಲ್ ನ್ಯಾಯಾಲಯಗಳಾಗಿಯೂ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.",
        appellateJurisdictionTitle: "ಮೇಲ್ಮನವಿ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ",
        appellateJurisdictionContent: "ಉಚ್ಚ ನ್ಯಾಯಾಲಯಗಳು ಪ್ರಾಥಮಿಕವಾಗಿ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯನ್ನು ಚಲಾಯಿಸುತ್ತವೆ, ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು ಮತ್ತು ವಿವಿಧ ನ್ಯಾಯಮಂಡಳಿಗಳು ಸೇರಿದಂತೆ ಕೆಳ ನ್ಯಾಯಾಲಯಗಳ ತೀರ್ಪುಗಳಿಂದ ಮೇಲ್ಮನವಿಗಳನ್ನು ವಿಚಾರಿಸುತ್ತವೆ. ಇದು ವಿಚಾರಣಾ ಹಂತದಲ್ಲಿ ಮಾಡಿದ ದೋಷಗಳನ್ನು ಸರಿಪಡಿಸಲು ಕಾನೂನು ಮತ್ತು ವಾಸ್ತವಿಕ ಸಂಶೋಧನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಅನುಮತಿಸುತ್ತದೆ. ಸಂವಿಧಾನದ 226 ನೇ ವಿಧಿಯ ಅಡಿಯಲ್ಲಿ, ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ಮತ್ತು ಇತರ ಕಾನೂನು ಉದ್ದೇಶಗಳಿಗಾಗಿ ರಿಟ್‌ಗಳನ್ನು ಹೊರಡಿಸಲು ಮೂಲ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯನ್ನು ಸಹ ಹೊಂದಿವೆ.",
        lawyersConductTitle: "ವಕೀಲರ ನಡತೆ",
        lawyersConductContent: "ಉಚ್ಚ ನ್ಯಾಯಾಲಯದ ಮುಂದೆ ಹಾಜರಾಗುವ ವಕೀಲರು, ವಕೀಲರ ಕಾಯ್ದೆ ಮತ್ತು ಭಾರತೀಯ ವಕೀಲರ ಪರಿಷತ್ತು ನಿಗದಿಪಡಿಸಿದ ಕಟ್ಟುನಿಟ್ಟಾದ ನಡವಳಿಕೆ ಸಂಹಿತೆಗೆ ಬದ್ಧರಾಗಿರಬೇಕು. ಇದರಲ್ಲಿ ಹಿರಿಯ ವಕೀಲರು ಧರಿಸುವ ಗೌನ್‌ನಂತಹ ನಿರ್ದಿಷ್ಟ ಉಡುಪು ಕೋಡ್ ಅವಶ್ಯಕತೆಗಳು ಮತ್ತು ಪೀಠವನ್ನು ಉದ್ದೇಶಿಸಿ ಮಾತನಾಡುವಾಗ ವೃತ್ತಿಪರ ಶಿಷ್ಟಾಚಾರಗಳು ಸೇರಿವೆ. ಅವರ ಪ್ರಾಥಮಿಕ ಕರ್ತವ್ಯ ನ್ಯಾಯಾಲಯಕ್ಕೆ, ವಾದಗಳನ್ನು ಸತ್ಯವಾಗಿ ಮತ್ತು ಗೌರವಯುತವಾಗಿ ಪ್ರಸ್ತುತಪಡಿಸಲಾಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವುದು.",
        slpTitle: "ವಿಶೇಷ ರಜೆ ಅರ್ಜಿಗಳು (SLP)",
        slpContent: "ಸಂವಿಧಾನದ 136 ನೇ ವಿಧಿಯ ಅಡಿಯಲ್ಲಿ, ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯವು ಭಾರತದ ಯಾವುದೇ ನ್ಯಾಯಾಲಯ ಅಥವಾ ನ್ಯಾಯಮಂಡಳಿಯಿಂದ ಯಾವುದೇ ತೀರ್ಪು, ಆದೇಶ ಅಥವಾ ಆದೇಶದ ವಿರುದ್ಧ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಲು 'ವಿಶೇಷ ರಜೆ' ನೀಡಲು ಅಸಾಧಾರಣ ವಿವೇಚನಾಧಿಕಾರವನ್ನು ಹೊಂದಿದೆ. ಇದು ಹಕ್ಕಲ್ಲ, ಆದರೆ ಕಾನೂನಿನ ಗಣನೀಯ ಪ್ರಶ್ನೆ ಅಥವಾ ನ್ಯಾಯದ ಘೋರ ತಪ್ಪುದಾರಿಗೆಳೆಯುವಿಕೆ ಇರುವ ಪ್ರಕರಣಗಳಲ್ಲಿ ಮಾತ್ರ ನೀಡಲಾಗುವ ಒಂದು ಸವಲತ್ತು. ಒಂದು SLP ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯವು ರಾಷ್ಟ್ರೀಯ ಪ್ರಾಮುಖ್ಯತೆಯ ಪ್ರಕರಣಗಳನ್ನು ಅಥವಾ ಗಣನೀಯ ಕಾನೂನು ದೋಷವಿರುವಲ್ಲಿ ವಿಚಾರಿಸಲು ಅನುಮತಿಸುತ್ತದೆ.",
        courtLanguageTitle: "ನ್ಯಾಯಾಲಯದ ಭಾಷೆ",
        courtLanguageContent: "ಸಂವಿಧಾನದ 348 ನೇ ವಿಧಿಯ ಪ್ರಕಾರ, ಭಾರತದ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯದಲ್ಲಿನ ಎಲ್ಲಾ ನಡಾವಳಿಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ನಡೆಸಬೇಕು. ಇದು ದೇಶದ ಅತ್ಯುನ್ನತ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಏಕರೂಪತೆ ಮತ್ತು ಸ್ಪಷ್ಟತೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ, ಏಕೆಂದರೆ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯದ ತೀರ್ಪುಗಳು ಮತ್ತು ಆದೇಶಗಳು ದೇಶಾದ್ಯಂತದ ಎಲ್ಲಾ ಇತರ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಬದ್ಧವಾದ ಪೂರ್ವನಿದರ್ಶನಗಳನ್ನು ಸ್ಥಾಪಿಸುತ್ತವೆ. ಆದ್ದರಿಂದ ಎಲ್ಲಾ ಫೈಲಿಂಗ್‌ಗಳು, ಮೌಖಿಕ ವಾದಗಳು ಮತ್ತು ಲಿಖಿತ ಸಲ್ಲಿಕೆಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿರಬೇಕು.",
        dressCodeTitle: "ಅಧಿಕೃತ ಉಡುಪು ಕೋಡ್",
        dressCodeDescription: "ನ್ಯಾಯಾಲಯದ ಘನತೆಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲು ಕಡ್ಡాయ ಉಡುಗೆ.",
        advocatesMen: "ವಕೀಲರು (ಪುರುಷರು)",
        advocatesMenDesc: "ಪುರುಷ ವಕೀಲರು ಕಪ್ಪು ಬಟನ್-ಅಪ್ ಕೋಟ್, ಚಪ್ಕನ್, ಅಚ್ಕನ್, ಅಥವಾ ಶೆರ್ವಾನಿ, ಬಿಳಿ ಶರ್ಟ್ ಮತ್ತು ಬಿಳಿ ಬ್ಯಾಂಡ್ (ನೆಕ್ ಟೈ) ಧರಿಸಬೇಕು. ಈ ಉಡುಪಿನ ಮೇಲೆ ನ್ಯಾಯಾಲಯದ ನಡಾವಳಿಗಳ ಸಮಯದಲ್ಲಿ ಕಪ್ಪು ವಕೀಲರ ಗೌನ್ ಧರಿಸಲಾಗುತ್ತದೆ. ಈ ಔಪಚಾರಿಕ ಉಡುಪನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ವೃತ್ತಿಪರತೆ ಮತ್ತು ಘನತೆಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲು ಭಾರತೀಯ ವಕೀಲರ ಪರಿಷತ್ತು ಕಡ್ಡಾಯಗೊಳಿಸಿದೆ.",
        advocatesWomen: "ವಕೀಲರು (ಮಹಿಳೆಯರು)",
        advocatesWomenDesc: "ಮಹಿಳಾ ವಕೀಲರು ಬಿಳಿ ಸೀರೆ ಅಥವಾ ಕಪ್ಪು ಕೋಟ್‌ನೊಂದಿಗೆ ಬಿಳಿ ಸಲ್ವಾರ್-ಕಮೀಜ್ ಅನ್ನು ಒಳಗೊಂಡಿರುವ ವೃತ್ತಿಪರ ಉಡುಪು ಕೋಡ್‌ಗೆ ಬದ್ಧರಾಗಿರಬೇಕು. ಪರ್ಯಾಯವಾಗಿ, ಅವರು ಕಪ್ಪು ಪ್ಯಾಂಟ್ ಅಥವಾ ಸ್ಕರ್ಟ್‌ನೊಂದಿಗೆ ಬಿಳಿ ಶರ್ಟ್ ಧರಿಸಬಹುದು. ಬಿಳಿ ಬ್ಯಾಂಡ್ ಮತ್ತು ಕಪ್ಪು ವಕೀಲರ ಗೌನ್ ಉಡುಪಿನ ಅತ್ಯಗತ್ಯ ಘಟಕಗಳಾಗಿವೆ, ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಏಕರೂಪದ ಮತ್ತು ಗಂಭೀರ ನೋಟವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.",
        judges: "ನ್ಯಾಯಾಧೀಶರು",
        judgesDesc: "ಭಾರತದಲ್ಲಿ ನ್ಯಾಯಾಧೀಶರು ಬಿಳಿ ಶರ್ಟ್ ಮತ್ತು ಪ್ಯಾಂಟ್ ಮೇಲೆ ಔಪಚಾರಿಕ ಕಪ್ಪು ಗೌನ್ ಧರಿಸುತ್ತಾರೆ, ಬಿಳಿ ನೆಕ್‌ಬ್ಯಾಂಡ್‌ನಿಂದ ಪೂರಕವಾಗಿರುತ್ತದೆ. ಈ ಉಡುಪು ಅವರನ್ನು ವಕೀಲರಿಂದ ಪ್ರತ್ಯೇಕಿಸುತ್ತದೆ ಮತ್ತು ಅವರ ಅಧಿಕಾರ ಮತ್ತು ನಿಷ್ಪಕ್ಷಪಾತವನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ. ಗೌನ್ ಮತ್ತು ಇತರ ಅಂಶಗಳ ನಿರ್ದಿಷ್ಟ ವಿನ್ಯಾಸ, ಅದು ಕೆಳ ನ್ಯಾಯಾಲಯ, ಉಚ್ಚ ನ್ಯಾಯಾಲಯ ಅಥವಾ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯವಾಗಿರಲಿ, ನಿರ್ದಿಷ್ಟ ನ್ಯಾಯಾಲಯದ ಸಂಪ್ರದಾಯಗಳ ಆಧಾರದ ಮೇಲೆ ಸ್ವಲ್ಪ ಬದಲಾಗಬಹುದು.",
        lawStudents: "ಕಾನೂನು ವಿದ್ಯಾರ್ಥಿಗಳು/ಇಂಟರ್ನ್‌ಗಳು",
        lawStudentsDesc: "ಔಪಚಾರಿಕ ಉಡುಗೆ, ಸಾಮಾನ್ಯವಾಗಿ ಬಿಳಿ ಶರ್ಟ್, ಕಪ್ಪು ಪ್ಯಾಂಟ್ ಮತ್ತು ಕಪ್ಪು ಕೋಟ್/ಬ್ಲೇಜರ್. ನೆಕ್‌ಬ್ಯಾಂಡ್ ಅನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಇಂಟರ್ನ್‌ಗಳು ಧರಿಸುವುದಿಲ್ಲ.",
        etiquetteTitle: "ನ್ಯಾಯಾಲಯದ ಶಿಷ್ಟಾಚಾರ ಮತ್ತು ನಡವಳಿಕೆ",
        etiquetteDescription: "ನ್ಯಾಯಾಲಯದೊಳಗೆ ವೃತ್ತಿಪರ ನಡವಳಿಕೆಗಾಗಿ ಮಾರ್ಗಸೂಚಿಗಳು. ಇವುಗಳನ್ನು ಅನುಸರಿಸುವುದು ನ್ಯಾಯಾಂಗ ಪ್ರಕ್ರಿಯೆಗೆ ಗೌರವವನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತದೆ.",
        do: "ಮಾಡಿ",
        dont: "ಮಾಡಬೇಡಿ",
        respectTitle: "ಸರಿಯಾದ ಗೌರವ ತೋರಿಸಿ",
        respectDesc: "ಪ್ರವೇಶಿಸುವಾಗ ಮತ್ತು ನಿರ್ಗಮಿಸುವಾಗ ಯಾವಾಗಲೂ ನ್ಯಾಯಾಲಯಕ್ಕೆ ನಮಸ್ಕರಿಸಿ. ನ್ಯಾಯಾಧೀಶರು ನ್ಯಾಯಾಲಯದೊಳಗೆ ಪ್ರವೇಶಿಸುವಾಗ ಅಥವಾ ನಿರ್ಗಮಿಸುವಾಗ ನಿಂತುಕೊಳ್ಳಿ. ನ್ಯಾಯಾಲಯದ ಘನತೆಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲು ನ್ಯಾಯಾಧೀಶರನ್ನು ಔಪಚಾರಿಕವಾಗಿ \"ಯುವರ್ ಲಾರ್ಡ್‌ಶಿಪ್/ಲೇಡಿಶಿಪ್\" ಅಥವಾ \"ಯುವರ್ ಆನರ್\" ಎಂದು ಸಂಬೋಧಿಸಿ.",
        speakClearlyTitle: "ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ತಾಳ್ಮೆಯಿಂದ ಮಾತನಾಡಿ",
        speakClearlyDesc: "ನಿಮ್ಮ ವಾದಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಮಧ್ಯಮ ವೇಗದಲ್ಲಿ ವ್ಯಕ್ತಪಡಿಸಿ. ಮಾತನಾಡಲು ನಿಮ್ಮ ಸರದಿಗಾಗಿ ಕಾಯಿರಿ ಮತ್ತು ನ್ಯಾಯಾಧೀಶರು ಅಥವಾ ಎದುರಾಳಿ ವಕೀಲರನ್ನು ಎಂದಿಗೂ ಅಡ್ಡಿಪಡಿಸಬೇಡಿ. ಮನವೊಲಿಸಲು ಮತ್ತು ವೃತ್ತಿಪರರಾಗಿರಲು ತಾಳ್ಮೆ ಮತ್ತು ಸ್ಪಷ್ಟತೆ ಮುಖ್ಯ.",
        composureTitle: "ಸಂಯಮವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ",
        composureDesc: "ವಿವಾದಾತ್ಮಕ ವಾದಗಳ ಸಮಯದಲ್ಲಿಯೂ ಶಾಂತವಾಗಿ ಮತ್ತು ವೃತ್ತಿಪರರಾಗಿರಿ. ಭಾವನಾತ್ಮಕ ಆಕ್ರೋಶಗಳು ಅಥವಾ ಅಗೌರವಯುತ ನಡವಳಿಕೆಯು ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ದುರ್ಬಲಗೊಳಿಸಬಹುದು ಮತ್ತು ನ್ಯಾಯಾಲಯದಿಂದ ತಿರಸ್ಕಾರಾರ್ಹವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ವೃತ್ತಿಪರತೆ ಅತ್ಯಂತ ಮುಖ್ಯ.",
        distractionsTitle: "ಗೊಂದಲಗಳನ್ನು ಉಂಟುಮಾಡಬೇಡಿ",
        distractionsDesc: "ನ್ಯಾಯಾಲಯದೊಳಗೆ ಎಂದಿಗೂ ಮೊಬೈಲ್ ಫೋನ್‌ಗಳನ್ನು ಬಳಸಬೇಡಿ, ತಿನ್ನಬೇಡಿ ಅಥವಾ ಚೂಯಿಂಗ್ ಗಮ್ ಅಗಿಯಬೇಡಿ. ಎಲ್ಲಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಧನಗಳನ್ನು ಸ್ವಿಚ್ ಆಫ್ ಮಾಡಬೇಕು ಅಥವಾ ಸಂಪೂರ್ಣ ಮೂಕ ಮೋಡ್‌ನಲ್ಲಿರಬೇಕು. ಯಾವುದೇ ರೀತಿಯ ಗೊಂದಲವು ನ್ಯಾಯಾಲಯದ ನಡಾವಳಿಗಳನ್ನು ಅಗೌರವಿಸುತ್ತದೆ.",
        addressCounselTitle: "ವಕೀಲರನ್ನು ನೇರವಾಗಿ ಸಂಬೋಧಿಸಬೇಡಿ",
        addressCounselDesc: "ವಾದಗಳ ಸಮಯದಲ್ಲಿ ಎದುರಾಳಿ ವಕೀಲರನ್ನು ನೇರವಾಗಿ ಸಂಬೋಧಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ. ಎಲ್ಲಾ ಸಲ್ಲಿಕೆಗಳು, ಆಕ್ಷೇಪಣೆಗಳು ಮತ್ತು ಟೀಕೆಗಳನ್ನು ನ್ಯಾಯಾಧೀಶರಿಗೆ ನಿರ್ದೇಶಿಸಬೇಕು. ಇದು ಕಾರ್ಯವಿಧಾನದ ಕ್ರಮವನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸಂಘರ್ಷಗಳನ್ನು ತಡೆಯುತ್ತದೆ.",
        misleadCourtTitle: "ನ್ಯಾಯಾಲಯವನ್ನು ದಾರಿತಪ್ಪಿಸಬೇಡಿ",
        misleadCourtDesc: "ಎಂದಿಗೂ ತಪ್ಪು ಮಾಹಿತಿಯನ್ನು ಪ್ರಸ್ತುತಪಡಿಸಬೇಡಿ ಅಥವಾ ತಿಳಿದೂ ನ್ಯಾಯಾಲಯವನ್ನು ದಾರಿತಪ್ಪಿಸಬೇಡಿ. ಒಬ್ಬ ವಕೀಲರ ಪ್ರಾಥಮಿಕ ಕರ್ತವ್ಯ ನ್ಯಾಯಾಲಯ ಮತ್ತು ನ್ಯಾಯದ ಆಡಳಿತಕ್ಕೆ. ಅಪ್ರಾಮಾಣಿಕತೆಯು ವಕೀಲರ ವೃತ್ತಿಯಿಂದ ವಜಾಗೊಳಿಸುವುದು ಸೇರಿದಂತೆ ಗಂಭೀರ ವೃತ್ತಿಪರ ಪರಿಣಾಮಗಳಿಗೆ ಕಾರಣವಾಗಬಹುದು.",
    },
    legalLegends: {
        title: "ಪ್ರೇರಣಾದಾಯಕ ಕಾನೂನು ದಂತಕಥೆಗಳು",
        description: "ಭಾರತದ ನ್ಯಾಯಾಂಗ ಭೂದೃಶ್ಯವನ್ನು ರೂಪಿಸಿದ ಕಾನೂನು ಮನಸ್ಸುಗಳ ಕಥೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
        notableCasesLabel: "ಗಮನಾರ್ಹ ಪ್ರಕರಣಗಳು",
        impactLabel: "ಪರಿಣಾಮ",
        legends: {
            ambedkar: {
                description: "ಭಾರತ ಸಂವಿಧಾನದ ಪ್ರಧಾನ ಶಿಲ್ಪಿ. ಅವರು ಜಾತಿ ತಾರತಮ್ಯದ ವಿರುದ್ಧ ಹೋರಾಡಿ, ಭಾರತದಲ್ಲಿ ಸಮಾನತೆ ಮತ್ತು ಸಾಮಾಜಿಕ ನ್ಯಾಯಕ್ಕೆ ಅಡಿಪಾಯ ಹಾಕಿದರು.",
                notableCases: "ಭಾರತ ಸಂವಿಧಾನದ ಕರಡು ರಚನೆ, ದೇವಾಲಯ ಪ್ರವೇಶ ಚಳುವಳಿ",
                impact: "ಅಸ್ಪೃಶ್ಯತೆಯನ್ನು ರದ್ದುಪಡಿಸಿದರು ಮತ್ತು ಮೂಲಭೂತ ಹಕ್ಕುಗಳನ್ನು ಪರಿಚಯಿಸಿದರು, ಭಾರತೀಯ ಸಮಾಜದಲ್ಲಿ ಸಮಾನತೆಯನ್ನು ಖಚಿತಪಡಿಸಿದರು."
            },
            khanna: {
                description: "ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ಸಮಯದಲ್ಲಿ ಎಡಿಎಂ ಜಬಲ್ಪುರ್ ಪ್ರಕರಣದಲ್ಲಿ ತಮ್ಮ ಶಕ್ತಿಯುತ ಭಿನ್ನಾಭಿಪ್ರಾಯಕ್ಕಾಗಿ ಹೆಸರುವಾಸಿ. ಅವರು ನಾಗರಿಕ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಪ್ರಜಾಪ್ರಭುತ್ವಕ್ಕಾಗಿ ಧೈర్యವಾಗಿ ನಿಂತರು.",
                notableCases: "ಎಡಿಎಂ ಜಬಲ್ಪುರ್ ವಿ. ಶಿವಕಾಂತ್ ಶುಕ್ಲಾ (1976)",
                impact: "ಅವರ ಭಿನ್ನಾಭಿಪ್ರಾಯವು ನ್ಯಾಯಾಂಗ ಸ್ವಾತಂತ್ರ್ಯದ ಸಂಕೇತವಾಯಿತು ಮತ್ತು ನಂತರ ಭಾರತದಲ್ಲಿ ಮಾನವ ಹಕ್ಕುಗಳ ನ್ಯಾಯಶಾಸ್ತ್ರವನ್ನು ಪ್ರಭಾವಿಸಿತು."
            },
            faliNariman: {
                description: "ಭಾರತದ ಅತ್ಯಂತ ಗೌರವಾನ್ವಿತ ಸಾಂವಿಧಾನಿಕ ವಕೀಲರಲ್ಲಿ ಒಬ್ಬರು. ಅವರು ಪ್ರಮುಖ ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಧ್ಯಸ್ಥಿಕೆಗಳಲ್ಲಿ ಭಾರತವನ್ನು ಪ್ರತಿನಿಧಿಸಿದರು ಮತ್ತು ಪ್ರಮುಖ ಕಾನೂನು ಸಿದ್ಧಾಂತಗಳನ್ನು ರೂಪಿಸಿದರು.",
                notableCases: "ಗೋಲಕನಾಥ ಪ್ರಕರಣ, ನರ್ಮದಾ ಅಣೆಕಟ್ಟು ಪ್ರಕರಣ",
                impact: "ಸಾಂವಿಧಾನಿಕ ವ್ಯಾಖ್ಯಾನ ಮತ್ತು ಪರಿಸರ ಹಕ್ಕುಗಳನ್ನು ಬಲಪಡಿಸಿದರು, ಕಾನೂನಿನ ಆಳ್ವಿಕೆಯನ್ನು ರಕ್ಷಿಸಿದರು."
            },
            palkhivala: {
                description: "ಒಬ್ಬ ಪೌರಾಣಿಕ ಸಾಂವಿಧಾನಿಕ ತಜ್ಞ ಮತ್ತು ಅರ್ಥಶಾಸ್ತ್ರಜ್ಞ. ಅವರ ನ್ಯಾಯಾಲಯದ ವಾದವು ಭಾರತದ ಪ್ರಜಾಪ್ರಭುತ್ವವನ್ನು ರೂಪಿಸಿತು ಮತ್ತು ಅದರ ಸಂವಿಧಾನವನ್ನು ರಕ್ಷಿಸಿತು.",
                notableCases: "ಕೇಶವಾನಂದ ಭಾರತಿ ವಿ. ಕೇರಳ ರಾಜ್ಯ",
                impact: "ಮೂಲಭೂತ ರಚನಾ ಸಿದ್ಧಾಂತವನ್ನು ಪರಿಚಯಿಸಿದರು, ಸಂಸತ್ತು ಪ್ರಮುಖ ಸಾಂವಿಧಾನಿಕ ಮೌಲ್ಯಗಳನ್ನು ನಾಶಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ ಎಂದು ಖಚಿತಪಡಿಸಿದರು."
            },
            jaising: {
                description: "ಭಾರತದ ಪ್ರಮುಖ ಮಾನವ ಹಕ್ಕುಗಳು ಮತ್ತು ಮಹಿಳಾ ಹಕ್ಕುಗಳ ವಕೀಲೆ. ಭಾರತದ ಮೊದಲ ಮಹಿಳಾ ಹೆಚ್ಚುವರಿ ಸಾಲಿಸಿಟರ್ ಜನರಲ್ ಆಗಿ ನೇಮಕಗೊಂಡವರು.",
                notableCases: "ಮೇರಿ ರಾಯ್ ಪ್ರಕರಣ, ಗೀತಾ ಹರಿಹರನ್ ಪ್ರಕರಣ",
                impact: "ವೈಯಕ್ತಿಕ ಕಾನೂನುಗಳಲ್ಲಿ ಲಿಂಗ ಸಮಾನತೆಗೆ ಪ್ರವರ್ತಕರಾದರು ಮತ್ತು ಕೌಟುಂಬಿಕ ದೌರ್ಜನ್ಯ ಕಾಯ್ದೆಯನ್ನು ಜಾರಿಗೊಳಿಸಲು ಸಹಾಯ ಮಾಡಿದರು."
            },
            sorabjee: {
                description: "ಒಬ್ಬ ಪ್ರಸಿದ್ಧ ಸಾಂವಿಧಾನಿಕ ವಕೀಲ ಮತ್ತು ಮಾಜಿ ಅಟಾರ್ನಿ ಜನರಲ್. ಅವರು ನಾಗರಿಕ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಪತ್ರಿಕಾ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಸಮರ್ಥಿಸಿದರು.",
                notableCases: "ಇಂಡಿಯನ್ ಎಕ್ಸ್‌ಪ್ರೆಸ್ ನ್ಯೂಸ್‌ಪೇಪರ್ಸ್ ಪ್ರಕರಣ, ಎಸ್.ಆರ್. ಬೊಮ್ಮಾಯಿ ಪ್ರಕರಣ",
                impact: "ಅಭಿವ್ಯಕ್ತಿ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ರಕ್ಷಿಸಿದರು ಮತ್ತು ಭಾರತೀಯ ರಾಜಕೀಯದಲ್ಲಿ ಒಕ್ಕೂಟ ವ್ಯವಸ್ಥೆಯನ್ನು ಬಲಪಡಿಸಿದರು."
            },
            jethmalani: {
                description: "ಒಬ್ಬ ಧೈರ್ಯಶಾಲಿ ಮತ್ತು ನಿರರ್ಗಳ ಕ್ರಿಮಿನಲ್ ವಕೀಲ. ಕಾನೂನು ಪ್ರತಿಭೆಯೊಂದಿಗೆ ಉನ್ನತ ಮಟ್ಟದ ಮತ್ತು ವಿವಾದಾತ್ಮಕ ಪ್ರಕರಣಗಳನ್ನು ಸಮರ್ಥಿಸಿದ್ದಕ್ಕಾಗಿ ಹೆಸರುವಾಸಿ.",
                notableCases: "ಹರ್ಷದ್ ಮೆಹ್ತಾ ಪ್ರಕರಣ, ರಾಜೀವ್ ಗಾಂಧಿ ಹತ್ಯೆ ಪ್ರಕರಣ",
                impact: "ಕಾನೂನುಬದ್ಧ ರಕ್ಷಣೆಯ ಹಕ್ಕನ್ನು ಬಲಪಡಿಸಿದರು ಮತ್ತು ಕಾನೂನು ಸುಧಾರಣೆಯ ಅಗತ್ಯಗಳಿಗೆ ರಾಷ್ಟ್ರೀಯ ಗಮನ ಸೆಳೆದರು."
            },
            iyer: {
                description: "ತಮ್ಮ ಸಾಮಾಜಿಕವಾಗಿ ಪ್ರಗತಿಪರ ತೀರ್ಪುಗಳಿಗಾಗಿ ಹೆಸರುವಾಸಿಯಾದ ಒಬ್ಬ ಸುಧಾರಣಾವಾದಿ ನ್ಯಾಯಾಧೀಶ. ತಮ್ಮ ತೀರ್ಪುಗಳ ಮೂಲಕ ಮಾನವ ಹಕ್ಕುಗಳ ವ್ಯಾಪ್ತಿಯನ್ನು ವಿಸ್ತರಿಸಿದರು.",
                notableCases: "ಮನೇಕಾ ಗಾಂಧಿ ಪ್ರಕರಣ, ಸುನಿಲ್ ಬಾತ್ರಾ ಪ್ರಕರಣ",
                impact: "ನ್ಯಾಯವನ್ನು ಬಡವರಿಗೆ ಹತ್ತಿರ ತಂದರು ಮತ್ತು ಪಿಐಎಲ್‌ಗಳನ್ನು ಸಾಮಾನ್ಯ ಮನುಷ್ಯನಿಗೆ ಒಂದು ಶಕ್ತಿಯುತ ಕಾನೂನು ಸಾಧನವನ್ನಾಗಿ ಮಾಡಿದರು."
            },
            bhagwati: {
                description: "ಭಾರತದಲ್ಲಿ ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿ ಮೊಕದ್ದಮೆಯನ್ನು ಪರಿಚಯಿಸಿದರು ಮತ್ತು ಜನಪ್ರಿಯಗೊಳಿಸಿದರು. ಅವರ ತೀರ್ಪುಗಳು ನ್ಯಾಯದ ಪ್ರವೇಶವನ್ನು ಪುನರ್ ವ್ಯಾಖ್ಯಾನಿಸಿದವು.",
                notableCases: "ಹುಸೇನಾರಾ खातून ಪ್ರಕರಣ, ಓಲ್ಗಾ ಟೆಲ್ಲಿಸ್ ಪ್ರಕರಣ",
                impact: "ಹಿಂದುಳಿದವರಿಗೆ ನ್ಯಾಯವನ್ನು ಹೆಚ್ಚು ಸುಲಭವಾಗಿ ತಲುಪಿಸಿದರು ಮತ್ತು ಜೀವನೋಪಾಯದ ಹಕ್ಕನ್ನು ರಕ್ಷಿಸಿದರು."
            },
            rfNariman: {
                description: "ವೈಯಕ್ತಿಕ ಹಕ್ಕುಗಳ ಮೇಲಿನ ಹೆಗ್ಗುರುತಾದ ತೀರ್ಪುಗಳಿಗಾಗಿ ಹೆಸರುವಾಸಿಯಾದ ಒಬ್ಬ ಆಧುನಿಕ ಕಾನೂನು ಚಿಂತಕ ಮತ್ತು ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯದ ನ್ಯಾಯಾಧೀಶ.",
                notableCases: "ವಿಭಾಗ 377 ಅಪರಾಧಮುಕ್ತಗೊಳಿಸುವಿಕೆ, ತ್ರಿವಳಿ ತಲಾಖ್ ಪ್ರಕರಣ",
                impact: "LGBTQ+ ಹಕ್ಕುಗಳು ಮತ್ತು ಲಿಂಗ ಸಮಾನತೆಯನ್ನು ಮುನ್ನಡೆಸಿದರು, ಪ್ರಗತಿಪರ ಕಾನೂನು ಮಾನದಂಡಗಳನ್ನು ಸ್ಥಾಪಿಸಿದರು."
            },
            venugopal: {
                description: "ಭಾರತದ ಮಾಜಿ ಅಟಾರ್ನಿ ಜನರಲ್ ಮತ್ತು ಹಿರಿಯ ವಕೀಲ. ಪ್ರಮುಖ ಸಾಂವಿಧಾನಿಕ ಚರ್ಚೆಗಳಲ್ಲಿ ಕೇಂದ್ರ ಪಾತ್ರವನ್ನು ವಹಿಸಿದರು.",
                notableCases: "ಅಯೋಧ್ಯಾ ವಿವಾದ, NJAC ಪ್ರಕರಣ",
                impact: "ನ್ಯಾಯಾಂಗ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಕಾಪಾಡಿದರು ಮತ್ತು ಹೆಗ್ಗುರುತಾದ ಸಾಂವಿಧಾನಿಕ ತೀರ್ಪುಗಳನ್ನು ಪ್ರಭಾವಿಸಿದರು."
            },
            seth: {
                description: "ಭಾರತದಲ್ಲಿ ಒಂದು ಉಚ್ಚ ನ್ಯಾಯಾಲಯದ ಮೊದಲ ಮಹಿಳಾ ಮುಖ್ಯ ನ್ಯಾಯಮೂರ್ತಿ. ಕಾನೂನು ಶಿಕ್ಷಣ ಮತ್ತು ಲಿಂಗ ನ್ಯಾಯದ ವಕೀಲೆ.",
                notableCases: "ನ್ಯಾಯಮೂರ್ತಿ ವರ್ಮಾ ಸಮಿತಿ (2012 ದೆಹಲಿ ಸಾಮೂಹಿಕ ಅತ್ಯಾಚಾರದ ನಂತರ)",
                impact: "ಲೈಂಗಿಕ ದೌರ್ಜನ್ಯದ ವಿರುದ್ಧ ಬಲವಾದ ಕಾನೂನುಗಳನ್ನು ಪರಿಚಯಿಸಲು ಸಹಾಯ ಮಾಡಿದರು ಮತ್ತು ಮಹಿಳೆಯರ ಸುರಕ್ಷತೆಗಾಗಿ ಸುಧಾರಣೆಗಳನ್ನು ಪ್ರೇರೇಪಿಸಿದರು."
            },
            baxi: {
                description: "ಒಬ್ಬ ಪ್ರಮುಖ ಕಾನೂನು ವಿದ್ವಾಂಸ ಮತ್ತು ಶೈಕ್ಷಣಿಕ. ಮಾನವ ಹಕ್ಕುಗಳ ಕಾನೂನು ಮತ್ತು ಸಾಮಾಜಿಕ ನ್ಯಾಯದಲ್ಲಿನ ಕೊಡುಗೆಗಳಿಗಾಗಿ ಹೆಸರುವಾಸಿ.",
                notableCases: "ಭೋಪಾಲ್ ಅನಿಲ ದುರಂತದ ಸುತ್ತ ವಕಾಲತ್ತು",
                impact: "ಭಾರತೀಯ ಕಾನೂನು ಚಿಂತನೆಯಲ್ಲಿ ಪರಿಸರ ನ್ಯಾಯ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಉತ್ತೇಜಿಸಿದರು."
            },
            misra: {
                description: "ಭಾರತದ 45ನೇ ಮುಖ್ಯ ನ್ಯಾಯಮೂರ್ತಿ. ಗೌಪ್ಯತೆ, ಘನತೆ ಮತ್ತು ಸಾಂವಿಧಾನಿಕ ಮೌಲ್ಯಗಳ ಮೇಲೆ ತೀರ್ಪುಗಳನ್ನು ನೀಡಿದರು.",
                notableCases: "ಗೌಪ್ಯತೆಯ ಹಕ್ಕು ಪ್ರಕರಣ, ವಿಭಾಗ 377 ಪ್ರಕರಣ, ಆಧಾರ್ ಪ್ರಕರಣ",
                impact: "ಗೌಪ್ಯತೆಯನ್ನು ಮೂಲಭೂತ ಹಕ್ಕು ಎಂದು ಪುನರುಚ್ಚರಿಸಿದರು ಮತ್ತು ಡಿಜಿಟಲ್ ಹಕ್ಕುಗಳಿಗಾಗಿ ಕಾನೂನು ಚೌಕಟ್ಟನ್ನು ರೂಪಿಸಿದರು."
            },
            malhotra: {
                description: "ಬಾರ್‌ನಿಂದ ನೇರವಾಗಿ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಏರಿದ ಮೊದಲ ಮಹಿಳೆ. ಸಮತೋಲಿತ ಮತ್ತು ಚಿಂತನಶೀಲ ಅಭಿಪ್ರಾಯಗಳಿಗಾಗಿ ಹೆಸರುವಾಸಿ.",
                notableCases: "ಶಬರಿಮಲೆ ಪ್ರಕರಣ (ಭಿನ್ನಾಭಿಪ್ರಾಯ), LGBTQ+ ಹಕ್ಕುಗಳ ಪ್ರಕರಣ",
                impact: "ಸಾಂವಿಧಾನಿಕ ಕಾನೂನಿನಲ್ಲಿ ಧಾರ್ಮಿಕ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಲಿಂಗ ನ್ಯಾಯದ ಕುರಿತ ಚರ್ಚೆಯನ್ನು ಬಲಪಡಿಸಿದರು."
            }
        }
    },
    nearbyCourts: {
        title: "ಹತ್ತಿರದ ನ್ಯಾಯಾಲಯಗಳ ಪಟ್ಟಿ",
        descriptionLoading: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
        descriptionLocated: "{city} ಗಾಗಿ ಸಿಮ್ಯುಲೇಟೆಡ್ ನ್ಯಾಯಾಲಯದ ಸ್ಥಳಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
        descriptionDefault: "ಪಟ್ಟಿಯನ್ನು ನೋಡಲು ಸ್ಥಳವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
        loadingText: "ಸ್ಥಳ ಅನುಮತಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
        errorTitle: "ಸ್ಥಳ ದೋಷ",
        errorPermission: "ಸ್ಥಳ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಹತ್ತಿರದ ನ್ಯಾಯಾಲಯಗಳನ್ನು ಹುಡುಕಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅದನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
        errorTimeout: "ಸ್ಥಳ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಸಮಯ ಮೀರಿದೆ. ಹತ್ತಿರದ ನ್ಯಾಯಾಲಯಗಳನ್ನು ಹುಡುಕಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅದನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
        errorUnsupported: "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಜಿಯೋಲೊಕೇಶನ್ ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.",
        tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
        demoTitle: "ಪ್ರದರ್ಶನ ವೈಶಿಷ್ಟ್ಯ",
        demoDescription: "ಈ ವೈಶಿಷ್ಟ್ಯವು ನ್ಯಾಯಾಲಯಗಳನ್ನು ಹುಡುಕುವುದನ್ನು ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಲು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಸ್ಥಳವನ್ನು ಬಳಸುತ್ತದೆ. ನೀವು **{city}** ಹತ್ತಿರ ಇರಬಹುದೆಂದು ನಾವು ಪತ್ತೆಹಚ್ಚಿದ್ದೇವೆ ಮತ್ತು ಆ ಪ್ರದೇಶಕ್ಕಾಗಿ ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಪ್ಲೇಸ್‌ಹೋಲ್ಡರ್ ನ್ಯಾಯಾಲಯದ ಡೇಟಾವನ್ನು ತೋರಿಸುತ್ತಿದ್ದೇವೆ.",
        noCourtsTitle: "ಯಾವುದೇ ನ್ಯಾಯಾಲಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
        noCourtsDescription: "ನಿಮ್ಮ ಸ್ಥಳಕ್ಕಾಗಿ ಯಾವುದೇ ಸಿಮ್ಯುಲೇಟೆಡ್ ನ್ಯಾಯಾಲಯಗಳನ್ನು ನಾವು ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಮ್ಮ ಡೇಟಾಬೇಸ್ ಪ್ರಸ್ತುತ ದೆಹಲಿ, ಮುಂಬೈ, ಬೆಂಗಳೂರು, ಚೆನ್ನೈ ಮತ್ತು ಕೋಲ್ಕತ್ತಾದಂತಹ ಪ್ರಮುಖ ನಗರಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.",
        distanceAway: "ಕಿಮೀ ದೂರದಲ್ಲಿ",
    },
    nyayaBot: {
        popoverTitle: "ನ್ಯಾಯಬಾಟ್",
        popoverDescription: "ನಿಮ್ಮ AI ಕಾನೂನು ಸಹಾಯಕ",
        welcomeMessage: "ನಮಸ್ಕಾರ! ನಾನು ನ್ಯಾಯಬಾಟ್. ಇಂದು ನಾನು ಭಾರತೀಯ ಕಾನೂನಿನೊಂದಿಗೆ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ?",
        inputPlaceholder: "ಒಂದು ಪ್ರಕರಣ ಅಥವಾ ಕಾನೂನಿನ ಬಗ್ಗೆ ಕೇಳಿ...",
        errorTitle: "ದೋಷ ಸಂಭವಿಸಿದೆ",
        errorDescription: "ನ್ಯಾಯಬಾಟ್‌ಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು ತೊಂದರೆಯಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "ಒಟ್ಟಾರೆ ಕಾರ್ಯಕ್ಷಮತೆ",
            overallDescription: "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಕೌಶಲ್ಯ ಮಟ್ಟದ ಸಾರಾಂಶ.",
            metricsTitle: "ಪ್ರಮುಖ ಮೆಟ್ರಿಕ್ಸ್",
            feedbackTitle: "AI-ಚಾಲಿತ ಪ್ರತಿಕ್ರಿಯೆ",
            progressTitle: "ಕಾಲಾನಂತರದಲ್ಲಿ ಕಾರ್ಯಕ್ಷಮತೆ",
        },
        noAnalysis: "ಯಾವುದೇ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿಲ್ಲ",
        couldNotLoad: "ನಿಮ್ಮ ಕಾರ್ಯಕ್ಷಮತೆ ಡೇಟಾವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        overallScore: "ಒಟ್ಟಾರೆ ಅಂಕ",
        objectionAccuracy: "ಆಕ್ಷೇಪಣೆ ನಿಖರತೆ",
        proceduralAdherence: "ಕಾರ್ಯವಿಧಾನದ ಅನುಸರಣೆ",
        confidenceClarity: "ಆತ್ಮವಿಶ್ವಾಸ ಮತ್ತು ಸ್ಪಷ್ಟತೆ",
        strengths: "ಸಾಮರ್ಥ್ಯಗಳು",
        areasForImprovement: "ಸುಧಾರಣೆಗಾಗಿ ಕ್ಷೇತ್ರಗಳು",
        suggestedFocus: "ಸೂಚಿಸಿದ ಗಮನ",
        performanceOverTimeDescription: "ಕಳೆದ 10 ಅವಧಿಗಳಿಂದ ನಿಮ್ಮ ಒಟ್ಟಾರೆ ಅಂಕ.",
        analysisFailed: "ವಿಶ್ಲೇಷಣೆ ವಿಫಲವಾಗಿದೆ",
        couldNotGenerate: "ನಿಮ್ಮ ಕಾರ್ಯಕ್ಷಮತೆ ವಿಶ್ಲೇಷಣೆಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    settings: {
        title: "ನಿಯಂತ್ರಕ ಅನುಸರಣೆ ಮತ್ತು ಚೌಕಟ್ಟು",
        description: "ಡೇಟಾ ಗೌಪ್ಯತೆ, ಭದ್ರತೆ ಮತ್ತು ನೈತಿಕ ಮಾನದಂಡಗಳಿಗೆ ನಮ್ಮ ಬದ್ಧತೆ.",
        retentionPolicy: "ಡೇಟಾ ಉಳಿಸಿಕೊಳ್ಳುವ ನೀತಿ:",
        retentionPolicyDesc: "ರೆಕಾರ್ಡಿಂಗ್‌ಗಳು ಮತ್ತು ಸಲ್ಲಿಕೆಗಳು ಸೇರಿದಂತೆ ಎಲ್ಲಾ ಬಳಕೆದಾರ-ರಚಿಸಿದ ವಿಷಯವನ್ನು ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ರಕ್ಷಿಸಲು 30 ದಿನಗಳ ನಂತರ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮತ್ತು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಲಾಗುತ್ತದೆ.",
        bciCompliance: "BCI ಅನುಸರಣೆ:",
        bciComplianceDesc: "ನಮ್ಮ ಮಾಡ್ಯೂಲ್‌ಗಳು ಮತ್ತು ವಿಷಯವು ಭಾರತೀಯ ವಕೀಲರ ಪರಿಷತ್ತು ನಿಗದಿಪಡಿಸಿದ ಮಾನದಂಡಗಳಿಗೆ ಬದ್ಧವಾಗಿದೆ, ಇದರಲ್ಲಿ ಅಧ್ಯಾಯ II (ವೃತ್ತಿಪರ ನಡವಳಿಕೆ ಮತ್ತು ಶಿಷ್ಟಾಚಾರದ ಮಾನದಂಡಗಳು) ಮತ್ತು ಅಧ್ಯಾಯ VI (ವಕೀಲರಿಗೆ ಸಂಬಂಧಿಸಿದ ನಿಯಮಗಳು: ಜಾಹೀರಾತಿನ ಮೇಲಿನ ನಿರ್ಬಂಧಗಳು) ಸೇರಿವೆ.",
        biasMitigation: "ಪಕ್ಷಪಾತ ತಗ್ಗಿಸುವಿಕೆ:",
        biasMitigationDesc: "ಎಲ್ಲಾ ಜನಸಂಖ್ಯಾಶಾಸ್ತ್ರದಾದ್ಯಂತ ನ್ಯಾಯಸಮ್ಮತತೆ ಮತ್ತು ನಿಷ್ಪಕ್ಷಪಾತವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಾವು ನಮ್ಮ AI ಮಾದರಿಗಳ ಮೇಲೆ ಮಾಸಿಕ ಪಕ್ಷಪಾತ ಲೆಕ್ಕಪರಿಶೋಧನೆಗಳನ್ನು ನಡೆಸುತ್ತೇವೆ.",
        disclaimer: "ಹಕ್ಕು ನಿರಾಕರಣೆ:",
        disclaimerDesc: "ನ್ಯಾಯಸಹಾಯಕ್ ಕಾನೂನು ತರಬೇತಿಯನ್ನು ಪೂರೈಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಒಂದು ಶೈಕ್ಷಣಿಕ ಸಾಧನವಾಗಿದೆ. ಇದು ಪರವಾನಗಿ ಪಡೆದ ಕಾನೂನು ಅಭ್ಯಾಸ ಅಥವಾ ಸಲಹೆಗೆ ಬದಲಿಯಾಗಿಲ್ಲ.",
    },
    ladyJustice: {
        title: "ನ್ಯಾಯ ದೇವತೆಯ ಸಂಕೇತ",
        description: "<strong class=\"font-semibold text-foreground\">ತಕ್ಕಡಿ</strong> ಎರಡೂ ಪಕ್ಷಗಳ ಸಾಕ್ಷ್ಯಗಳು ಮತ್ತು ವಾದಗಳನ್ನು ತೂಗುವುದನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ. <strong class=\"font-semibold text-foreground\">ಕಣ್ಣುಪಟ್ಟಿ</strong> ವಸ್ತುನಿಷ್ಠತೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ - ನ್ಯಾಯವು ವೈಯಕ್ತಿಕ ಗುರುತು ಅಥವಾ ಸ್ಥಾನಮಾನದಿಂದ ಪ್ರಭಾವಿತವಾಗಬಾರದು. <strong class=\"font-semibold text-foreground\">ಖಡ್ಗ</strong> ನ್ಯಾಯಾಲಯದ ಅಧಿಕಾರ ಮತ್ತು ಅದರ ನಿರ್ಧಾರಗಳನ್ನು ಜಾರಿಗೊಳಿಸುವ ಅದರ ಶಕ್ತಿಯನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ. ಒಟ್ಟಾಗಿ, ಅವು ನ್ಯಾಯಸಮ್ಮತತೆ, ಸಮಾನತೆ ಮತ್ತು ಕಾನೂನಿನ ಆಳ್ವಿಕೆಯ ಮೂಲಭೂತ ಮೌಲ್ಯಗಳನ್ನು ಪ್ರತಿಬಿಂಬಿಸುತ್ತವೆ.",
    }
};

// ================================= BENGALI =================================
const bnTimelineEvents: TimelineEvent[] = [
  { year: 1951, title: 'প্রথম সংশোধন', description: 'এই সংশোধনটি অনুচ্ছেদ ১৯(২)-কে উল্লেখযোগ্যভাবে পরিবর্তন করে "জনশৃঙ্খলা," "বিদেশী রাষ্ট্রগুলির সাথে বন্ধুত্বপূর্ণ সম্পর্ক," এবং "অপরাধে প্ররোচনা" কে বাক ও মত প্রকাশের স্বাধীনতার উপর যুক্তিসঙ্গত বিধিনিষেধ আরোপের নতুন ভিত্তি হিসাবে প্রবর্তন করে। এটি অনুচ্ছেদ ৩১A এবং ৩১B এবং নবম তফসিল যুক্ত করে ভূমি সংস্কার আইন (জমিদারি বিলোপ) কেও বৈধতা দিয়েছে, যা তাদের বিচারিক পর্যালোচনা থেকে রক্ষা করে।' },
  { year: 1967, title: 'গোলকনাথ বনাম পাঞ্জাব রাজ্য', description: 'একটি যুগান্তকারী ৬-৫ সংখ্যাগরিষ্ঠতার রায়ে, সুপ্রিম কোর্ট রায় দেয় যে সংবিধানের তৃতীয় অংশের অধীনে মৌলিক অধিকার সংশোধনের ক্ষমতা সংসদের নেই। আদালত ঘোষণা করে যে অনুচ্ছেদ ৩৬৮-এর অধীনে একটি সাংবিধানিক সংশোধন অনুচ্ছেদ ১৩(২)-এর অধীনে একটি সাধারণ "আইন" ছিল, এবং তাই মৌলিক অধিকার কেড়ে নিতে বা সংক্ষিপ্ত করতে পারে না। এই রায় সংসদীয় ক্ষমতার উপর এই অধিকারগুলির শ্রেষ্ঠত্বকে দৃঢ় করে।' },
  { year: 1973, title: 'কেশবಾನন্দ ভারতী বনাম কেরালা রাজ্য', description: 'গোলকনাথের সিদ্ধান্তকে বাতিল করে, ১৩ বিচারপতির একটি বেঞ্চ "মৌলিক কাঠামো মতবাদ" প্রতিষ্ঠা করে। সংবিধানের যে কোনও অংশ সংশোধন করার সংসদের ক্ষমতাকে বহাল রাখার সময়, আদালত রায় দেয় যে এই ক্ষমতা নিরঙ্কুশ নয় এবং এর "মৌলিক কাঠামো" বা কাঠামো পরিবর্তন করতে ব্যবহার করা যাবে না। এই ঐতিহাসিক রায় সংসদের সংশোধন ক্ষমতার উপর একটি গুরুত্বপূর্ণ নিয়ন্ত্রণ তৈরি করে, যা গণতন্ত্র, ফেডারেলিজম এবং বিচারিক পর্যালোচনাকে রক্ষা করে।' },
  { year: 1976, title: '৪২তম সংশোধন ("মিনি-সংবিধান")', description: 'জরুরি অবস্থার সময় প্রণীত, এই সংশোধনটি সংবিধানে ব্যাপক পরিবর্তন আনে, যার ফলে এটি "মিনি-সংবিধান" ডাকনাম অর্জন করে। এটি প্রস্তাবনায় "সমাজতান্ত্রিক," "ধর্মনিরপেক্ষ," এবং "অখণ্ডতা" যুক্ত করে, নাগরিকদের জন্য মৌলিক কর্তব্য প্রবর্তন করে, এবং হাইকোর্ট এবং সুপ্রিম কোর্টের বিচারিক পর্যালোচনার ক্ষমতা হ্রাস করে। এই সংশোধনের লক্ষ্য ছিল সংসদীয় শ্রেষ্ঠত্ব প্রতিষ্ঠা করা।' },
  { year: 1978, title: '৪৪তম সংশোধন', description: 'এই সংশোধনটি ৪২তম সংশোধনের অনেক বিতর্কিত বিধান বাতিল করার জন্য প্রণীত হয়েছিল। এটি সুপ্রিম কোর্ট এবং হাইকোর্টের এখতিয়ার পুনরুদ্ধার করে এবং জাতীয় জরুরি অবস্থা ঘোষণার জন্য "অভ্যন্তরীণ গোলযোগ" শব্দটি "সশস্ত্র বিদ্রোহ" দ্বারা প্রতিস্থাপন করে। গুরুত্বপূর্ণভাবে, এটি সম্পত্তির অধিকারকে মৌলিক অধিকারের তালিকা থেকে সরিয়ে দেয়, এটিকে অনুচ্ছেদ ৩০০-A-এর অধীনে একটি আইনি অধিকার করে তোলে।' },
  { year: 1985, title: '৫২তম সংশোধন (দলত্যাগ বিরোধী আইন)', description: 'রাজনৈতিক দলত্যাগ মোকাবেলা করার জন্য, এই সংশোধনটি সংবিধানে দশম তফসিল যুক্ত করে। এটি সেই প্রক্রিয়া নির্ধারণ করে যার দ্বারা বিধায়কদের সদনের অন্য কোনও সদস্যের আবেদনের ভিত্তিতে একটি আইনসভার সভাপতির দ্বারা দলত্যাগের কারণে অযোগ্য ঘোষণা করা যেতে পারে। সভাপতির সিদ্ধান্ত প্রাথমিকভাবে বিচারিক পর্যালোচনা থেকে অব্যাহতিপ্রাপ্ত ছিল, যদিও এটি পরে বাতিল করা হয়।' },
  { year: 2002, title: '৮৬তম সংশোধন', description: 'এই সংশোধনটি সংবিধানে অনুচ্ছেদ ২১-A প্রবর্তন করে, যা ছয় থেকে চৌদ্দ বছর বয়সী সকল শিশুর জন্য বিনামূল্যে এবং বাধ্যতামূলক শিক্ষাকে একটি মৌলিক অধিকার করে তোলে। এটি অনুচ্ছেদ ৪৫ (DPSP)-কেও সংশোধন করে, ছয় বছর বয়স পূর্ণ না হওয়া পর্যন্ত সকল শিশুর জন্য শৈশবকালীন যত্ন এবং শিক্ষা প্রদানের জন্য রাজ্যকে নির্দেশ দেয়, এবং শিক্ষাগত সুযোগ প্রদানের জন্য অনুচ্ছেদ ৫১-A-এর অধীনে একটি নতুন মৌলিক কর্তব্য যুক্ত করে।' },
  { year: 2019, title: 'অনুচ্ছেদ ৩৭০ বাতিল', description: 'একটি রাষ্ট্রপতির আদেশের মাধ্যমে, সংবিধানের ৩৭০ অনুচ্ছেদের অধীনে জম্মু ও কাশ্মীরকে প্রদত্ত বিশেষ মর্যাদা অকার্যকর করা হয়। এই পদক্ষেপটি রাজ্যকে ভারতীয় ইউনিয়নের সাথে সম্পূর্ণরূপে একীভূত করে, সমগ্র ভারতীয় সংবিধানকে প্রযোজ্য করে তোলে। একই সাথে, জম্মু ও কাশ্মীর রাজ্যকে জম্মু ও কাশ্মীর এবং লাদাখ নামে দুটি কেন্দ্রশাসিত অঞ্চলে বিভক্ত করা হয়।' },
];

const bnConstitutionParts: ConstitutionPart[] = [
    {
        id: 'প্রথম পর্ব',
        title: 'ইউনিয়ন এবং তার অঞ্চল',
        articles: 'অনুচ্ছেদ ১-৪',
        description: 'ইউনিয়নের নাম এবং অঞ্চল, নতুন রাজ্যগুলির ভর্তি এবং বিদ্যমান রাজ্যগুলির গঠন বা পরিবর্তনকে অন্তর্ভুক্ত করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ১', description: 'ভারতকে, অর্থাৎ ভারত, রাজ্যগুলির একটি ইউনিয়ন হিসাবে সংজ্ঞায়িত করে। রাজ্য এবং কেন্দ্রশাসিত অঞ্চলগুলির অঞ্চলগুলি নিয়ে গঠিত ভারতের অঞ্চলকে নির্দিষ্ট করে।' },
            { article: 'অনুচ্ছেদ ২', description: 'সংসদকে ইউনিয়নে নতুন রাজ্য ভর্তি করতে বা প্রতিষ্ঠা করতে, যেমনটি উপযুক্ত মনে করে তেমন শর্তাবলীর উপর ক্ষমতা দেয়।' },
            { article: 'অনুচ্ছেদ ৩', description: 'সংসদকে একটি নতুন রাজ্য গঠন করতে, কোনও রাজ্যের এলাকা বাড়াতে বা কমাতে, তার সীমানা পরিবর্তন করতে বা তার নাম পরিবর্তন করতে ক্ষমতা দেয়।' },
            { article: 'অনুচ্ছেদ ৪', description: 'অনুচ্ছেদ ২ এবং ৩-এর অধীনে তৈরি আইনগুলি অনুচ্ছেদ ৩৬৮-এর অধীনে সংবিধানের সংশোধন হিসাবে বিবেচিত হবে না তা স্পষ্ট করে।' }
        ]
    },
    {
        id: 'দ্বিতীয় পর্ব',
        title: 'নাগরিকত্ব',
        articles: 'অনুচ্ছেদ ৫-১১',
        description: 'সংবিধানের শুরুতে নাগরিকত্বের বিবরণ দেয় এবং সংসদকে তা নিয়ন্ত্রণের ক্ষমতা দেয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৫', description: 'ভারতে বসবাসের ভিত্তিতে সংবিধানের শুরুতে মানুষের জন্য নাগরিকত্ব নির্ধারণ করে।' },
            { article: 'অনুচ্ছেদ ৬', description: 'পাকিস্তান থেকে ভারতে চলে আসা ব্যক্তিদের নাগরিকত্বের অধিকার দেয়।' },
            { article: 'অনুচ্ছেদ ৭', description: 'পাকিস্তানে চলে যাওয়া কিন্তু পরে ভারতে ফিরে আসা কিছু অভিবাসীর জন্য নাগরিকত্বের অধিকার নির্দিষ্ট করে।' },
            { article: 'অনুচ্ছেদ ৮', description: 'ভারতের বাইরে বসবাসকারী ভারতীয় বংশোদ্ভূত ব্যক্তিদের জন্য নাগরিকত্বের অধিকার প্রদান করে।' },
            { article: 'অনুচ্ছেদ ৯', description: 'যে ব্যক্তি স্বেচ্ছায় কোনও বিদেশী দেশের নাগরিকত্ব অর্জন করে সে ভারতের নাগরিক হবে না বলে উল্লেখ করে।' },
            { article: 'অনুচ্ছেদ ১০', description: 'সংসদ কর্তৃক প্রণীত আইন সাপেক্ষে নাগরিকত্বের অধিকারের ধারাবাহিকতা নিশ্চিত করে।' },
            { article: 'অনুচ্ছেদ ১১', description: 'সংসদকে নাগরিকত্ব অর্জন এবং সমাপ্তির বিষয়ে কোনও বিধান করার ক্ষমতা দেয়।' }
        ]
    },
    {
        id: 'তৃতীয় পর্ব',
        title: 'মৌলিক অধিকার',
        articles: 'অনুচ্ছেদ ১২-৩৫',
        description: 'সমতা, স্বাধীনতা এবং শোষণের বিরুদ্ধে সুরক্ষা সহ মৌলিক অধিকারের নিশ্চয়তা দেয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ১২', description: '"রাষ্ট্র" শব্দটি ভারত সরকার এবং সংসদ, রাজ্য সরকার এবং সমস্ত স্থানীয় বা অন্যান্য কর্তৃপক্ষকে অন্তর্ভুক্ত করার জন্য সংজ্ঞায়িত করে।' },
            { article: 'অনুচ্ছেদ ১৩', description: 'মৌলিক অধিকারের সাথে অসামঞ্জস্যপূর্ণ বা তাদের অবমাননাকর আইন বাতিল বলে ঘোষণা করে।' },
            { article: 'অনুচ্ছেদ ১৪', description: 'ভারতের ভূখণ্ডের মধ্যে প্রত্যেক ব্যক্তিকে আইনের দৃষ্টিতে সমতা এবং আইনের সমান সুরক্ষার নিশ্চয়তা দেয়।' },
            { article: 'অনুচ্ছেদ ১৫', description: 'শুধুমাত্র ধর্ম, জাতি, বর্ণ, লিঙ্গ বা জন্মস্থানের ভিত্তিতে কোনও নাগরিকের প্রতি বৈষম্য করা থেকে রাষ্ট্রকে নিষেধ করে।' }
        ]
    },
    {
        id: 'চতুর্থ পর্ব',
        title: 'রাষ্ট্রীয় নীতির নির্দেশমূলক নীতি',
        articles: 'অনুচ্ছেদ ৩৬-৫১',
        description: 'একটি সামাজিক এবং অর্থনৈতিক গণতন্ত্র প্রতিষ্ঠার জন্য রাষ্ট্রের জন্য নির্দেশিকা রয়েছে। এগুলি আদালত দ্বারা প্রয়োগযোগ্য নয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৬', description: 'এই অংশের উদ্দেশ্যে "রাষ্ট্র" কে সংজ্ঞায়িত করে, অনুচ্ছেদ ১২-এর মতো।' },
            { article: 'অনুচ্ছেদ ৩৭', description: 'ঘোষণা করে যে এই অংশের বিধানগুলি কোনও আদালত দ্বারা প্রয়োগযোগ্য নয় তবে দেশের শাসনে মৌলিক।' },
            { article: 'অনুচ্ছেদ ৩৮', description: 'জনগণের কল্যাণের প্রচারের জন্য একটি সামাজিক শৃঙ্খলা সুরক্ষিত করার জন্য রাষ্ট্রকে নির্দেশ দেয়।' },
            { article: 'অনুচ্ছেদ ৩৯', description: 'রাষ্ট্র দ্বারা অনুসরণ করা নীতির কিছু নীতি রূপরেখা করে, যেমন পর্যাপ্ত জীবিকার উপায় এবং সমান কাজের জন্য সমান বেতন।' }
        ]
    },
    {
        id: 'চতুর্থ পর্ব-ক',
        title: 'মৌলিক কর্তব্য',
        articles: 'অনুচ্ছেদ ৫১ক',
        description: 'সংবিধানকে সম্মান করা এবং সম্প্রীতি প্রচার করার মতো নাগরিকদের মৌলিক কর্তব্যগুলি গণনা করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৫১ক', description: 'প্রত্যেক নাগরিকের মৌলিক কর্তব্যগুলি তালিকাভুক্ত করে, যার মধ্যে সংবিধান মেনে চলা, স্বাধীনতা সংগ্রামের আদর্শকে সম্মান করা এবং পরিবেশ রক্ষা করা অন্তর্ভুক্ত।' }
        ]
    },
    {
        id: 'পঞ্চম পর্ব',
        title: 'ইউনিয়ন',
        articles: 'অনুচ্ছেদ ৫২-১৫১',
        description: 'রাষ্ট্রপতি, সংসদ এবং সুপ্রিম কোর্ট সহ ইউনিয়ন সরকারের গঠন এবং ক্ষমতা বর্ণনা করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৫২', description: 'ভারতের রাষ্ট্রপতির পদ প্রতিষ্ঠা করে।' },
            { article: 'অনুচ্ছেদ ৭২', description: 'রাষ্ট্রপতিকে ক্ষমা, দণ্ড স্থগিত, অব্যাহতি বা শাস্তি কমানোর ক্ষমতা দেয়।' },
            { article: 'অনুচ্ছেদ ৭৯', description: 'সংসদের গঠনের জন্য বিধান করে, যা রাষ্ট্রপতি এবং দুটি হাউস (লোকসভা ও রাজ্যসভা) নিয়ে গঠিত।' },
            { article: 'অনুচ্ছেদ ১২৪', description: 'ভারতের সুপ্রিম কোর্টের প্রতিষ্ঠা এবং গঠন নিয়ে কাজ করে।' }
        ]
    },
    {
        id: 'ষষ্ঠ পর্ব',
        title: 'রাজ্যগুলি',
        articles: 'অনুচ্ছেদ ১৫২-২৩৭',
        description: 'রাজ্যপাল, রাজ্য বিধানসভা এবং হাইকোর্ট সহ রাজ্য সরকারগুলির জন্য কাঠামো রূপরেখা দেয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ১৫৩', description: 'প্রতিটি রাজ্যের জন্য রাজ্যপালের পদ প্রতিষ্ঠা করে।' },
            { article: 'অনুচ্ছেদ ১৬১', description: 'রাজ্যপালকে ক্ষমা, দণ্ড স্থগিত ইত্যাদি প্রদানের ক্ষমতা দেয়।' },
            { article: 'অনুচ্ছেদ ১৬৮', description: 'রাজ্যগুলিতে আইনসভা গঠনের জন্য বিধান করে।' },
            { article: 'অনুচ্ছেদ ২১৪', description: 'প্রতিটি রাজ্যের জন্য একটি হাইকোর্ট থাকবে বলে উল্লেখ করে।' }
        ]
    },
    {
        id: 'সপ্তম পর্ব',
        title: 'প্রথম তফসিলের বি তফসিলের রাজ্যগুলি',
        articles: 'অনুচ্ছেদ ২৩৮ (বাতিল)',
        description: 'এই অংশটি ১৯৫৬ সালে ৭ম সংশোধন আইন দ্বারা বাতিল করা হয়েছিল, যা রাজ্যগুলির পুনর্গঠন করেছিল।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৩৮', description: 'এই অনুচ্ছেদটি, যা প্রথম তফসিলের পার্ট বি-তে রাজ্যগুলির জন্য পার্ট VI-এর বিধানগুলির প্রয়োগ সম্পর্কিত ছিল, সংবিধান (সপ্তম সংশোধন) আইন, ১৯৫৬ দ্বারা বাতিল করা হয়েছিল।' }
        ]
    },
    {
        id: 'অষ্টম পর্ব',
        title: 'কেন্দ্রশাসিত অঞ্চল',
        articles: 'অনুচ্ছেদ ২৩৯-২৪২',
        description: 'একজন প্রশাসকের মাধ্যমে রাষ্ট্রপতির দ্বারা কেন্দ্রশাসিত অঞ্চলগুলির প্রশাসন নির্দিষ্ট করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৩৯', description: 'একজন প্রশাসকের (লেফটেন্যান্ট গভর্নর বা প্রধান কমিশনার) মাধ্যমে কাজ করা রাষ্ট্রপতির দ্বারা কেন্দ্রশাসিত অঞ্চলগুলির প্রশাসনের সাথে কাজ করে।' },
            { article: 'অনুচ্ছেদ ২৩৯AA', description: 'দিল্লি সম্পর্কিত বিশেষ বিধান রয়েছে, এটিকে জাতীয় রাজধানী অঞ্চল হিসাবে প্রতিষ্ঠা করা হয়েছে।' }
        ]
    },
    {
        id: 'নবম পর্ব',
        title: 'পঞ্চায়েত',
        articles: 'অনুচ্ছেদ ২৪৩-২৪৩ও',
        description: 'পঞ্চায়েতি রাজ প্রতিষ্ঠানগুলিকে স্থানীয় স্ব-শাসনের একক হিসাবে একটি সাংবিধানিক ভিত্তি প্রদান করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৪৩A', description: 'গ্রামসভাকে একটি রাজ্যের আইনসভা দ্বারা প্রদত্ত গ্রাম পর্যায়ে এই ধরনের ক্ষমতা প্রয়োগ করতে এবং এই ধরনের কার্য সম্পাদন করার ক্ষমতা দেয়।' },
            { article: 'অনুচ্ছেদ ২৪৩G', description: 'পঞ্চায়েতগুলিকে ক্ষমতা, কর্তৃত্ব এবং দায়িত্ব প্রদান করে, যাতে তারা স্ব-শাসনের প্রতিষ্ঠান হিসাবে কাজ করতে পারে।' }
        ]
    },
    {
        id: 'নবম পর্ব-ক',
        title: 'পৌরসভা',
        articles: 'অনুচ্ছেদ ২৪৩পি-২৪৩জেডজি',
        description: 'পৌরসভার মাধ্যমে শহুরে স্থানীয় স্ব-শাসনের জন্য একটি কাঠামো প্রদান করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৪৩Q', description: 'তিন ধরনের পৌরসভার সংবিধানের জন্য বিধান করে: একটি পরিবর্তনশীল এলাকার জন্য একটি নগর পঞ্চায়েত, একটি ছোট শহুরে এলাকার জন্য একটি পৌর পরিষদ, এবং একটি বড় শহুরে এলাকার জন্য একটি পৌর কর্পোরেশন।' },
            { article: 'অনুচ্ছেদ ২৪৩W', description: 'পৌরসভাগুলিকে অর্থনৈতিক উন্নয়ন এবং সামাজিক ন্যায়বিচারের জন্য পরিকল্পনা তৈরি করার ক্ষমতা এবং দায়িত্ব প্রদান করে।' }
        ]
    },
    {
        id: 'নবম পর্ব-খ',
        title: 'সমবায় সমিতি',
        articles: 'অনুচ্ছেদ ২৪৩জেডএইচ-২৪৩জেডটি',
        description: 'সমবায় সমিতির অন্তর্ভুক্তি, নিয়ন্ত্রণ এবং বিলুপ্তি নিয়ে কাজ করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৪৩ZH', description: 'সমবায় সমিতি সম্পর্কিত বিভিন্ন পদ সংজ্ঞায়িত করে।' },
            { article: 'অনুচ্ছেদ ২৪৩ZJ', description: 'বোর্ডের সদস্য এবং তার पदाधिकारियों সংখ্যা এবং মেয়াদ নির্দিষ্ট করে।' }
        ]
    },
    {
        id: 'দশম পর্ব',
        title: 'তফসিলি ও উপজাতি এলাকা',
        articles: 'অনুচ্ছেদ ২৪৪-২৪৪A',
        description: 'তফসিলি এলাকা এবং উপজাতি এলাকার প্রশাসনের জন্য বিধান রয়েছে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৪৪', description: 'তফসিলি এলাকা এবং উপজাতি এলাকার প্রশাসনের জন্য বিধান করে, যেখানে যথাক্রমে পঞ্চম এবং ষষ্ঠ তফসিলের বিধানগুলি প্রযোজ্য।' },
            { article: 'অনুচ্ছেদ ২৪৪A', description: 'আসামের কিছু উপজাতি এলাকা নিয়ে একটি স্বায়ত্তশাসিত রাজ্য গঠন এবং একটি স্থানীয় আইনসভা বা মন্ত্রিসভা তৈরির অনুমতি দেয়।' }
        ]
    },
    {
        id: 'একাদশ পর্ব',
        title: 'ইউনিয়ন এবং রাজ্যগুলির মধ্যে সম্পর্ক',
        articles: 'অনুচ্ছেদ ২৪৫-২৬৩',
        description: 'ইউনিয়ন এবং রাজ্যগুলির মধ্যে আইন প্রণয়ন, প্রশাসনিক এবং আর্থিক সম্পর্ক সংজ্ঞায়িত করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৪৫', description: 'সংসদ এবং রাজ্যগুলির আইনসভা দ্বারা প্রণীত আইনের সীমা সংজ্ঞায়িত করে।' },
            { article: 'অনুচ্ছেদ ২৫৪', description: 'সংসদ দ্বারা প্রণীত আইন এবং রাজ্যগুলির আইনসভা দ্বারা প্রণীত আইনের মধ্যে অসামঞ্জস্যতা নিয়ে কাজ করে, ইউনিয়ন আইনের শ্রেষ্ঠত্ব প্রতিষ্ঠা করে।' },
            { article: 'অনুচ্ছেদ ২৬২', description: 'আন্তঃরাজ্য নদী বা নদী উপত্যকার জল সম্পর্কিত বিতর্কের নিষ্পত্তির জন্য বিধান করে।' }
        ]
    },
    {
        id: 'দ্বাদশ পর্ব',
        title: 'অর্থ, সম্পত্তি, চুক্তি এবং মামলা',
        articles: 'অনুচ্ছেদ ২৬৪-৩০০A',
        description: 'সরকারের সাথে জড়িত অর্থ, ঋণ, সম্পত্তি, চুক্তি, অধিকার এবং মামলা সম্পর্কিত বিষয়গুলি অন্তর্ভুক্ত করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ২৬৫', description: 'আইনের কর্তৃত্ব ছাড়া কোনো কর আরোপ বা সংগ্রহ করা যাবে না বলে নির্দেশ দেয়।' },
            { article: 'অনুচ্ছেদ ২৮০', description: 'ইউনিয়ন এবং রাজ্যগুলির মধ্যে রাজস্ব বন্টনের সুপারিশ করার জন্য একটি অর্থ কমিশন প্রতিষ্ঠার জন্য বিধান করে।' },
            { article: 'অনুচ্ছেদ ৩০০A', description: 'কোনো ব্যক্তিকে আইনের কর্তৃত্ব ছাড়া তার সম্পত্তি থেকে বঞ্চিত করা যাবে না বলে উল্লেখ করে। এটি মৌলিক অধিকার থেকে সরানো হয়েছিল।' }
        ]
    },
    {
        id: 'ত্রয়োদশ পর্ব',
        title: 'ভারতের ভূখণ্ডের মধ্যে বাণিজ্য, এবং লেনদেন',
        articles: 'অনুচ্ছেদ ৩০১-৩০৭',
        description: 'ভারতের সমগ্র ভূখণ্ড জুড়ে বাণিজ্য, এবং লেনদেনের স্বাধীনতার নিশ্চয়তা দেয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩০১', description: 'ভারতের সমগ্র ভূখণ্ড জুড়ে বাণিজ্য, এবং লেনদেনের স্বাধীনতার নিশ্চয়তা দেয়, এই অংশের অন্যান্য বিধান সাপেক্ষে।' },
            { article: 'অনুচ্ছেদ ৩০২', description: 'জনস্বার্থে বাণিজ্য, এবং লেনদেনের উপর বিধিনিষেধ আরোপ করার ক্ষমতা সংসদকে দেয়।' }
        ]
    },
    {
        id: 'চতুর্দশ পর্ব',
        title: 'ইউনিয়ন এবং রাজ্যগুলির অধীনে পরিষেবা',
        articles: 'অনুচ্ছেদ ৩০৮-৩২৩',
        description: 'ইউনিয়ন এবং রাজ্যগুলির জন্য লোকসেবা আয়োগ সহ জনসেবা নিয়ে কাজ করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩১১', description: 'সরকারি কর্মচারীদের αυθαίρεత বরখাস্ত, অপসারণ বা পদাবনতির বিরুদ্ধে সুরক্ষা প্রদান করে।' },
            { article: 'অনুচ্ছেদ ৩১৫', description: 'ইউনিয়নের জন্য একটি লোকসেবা আয়োগ এবং প্রতিটি রাজ্যের জন্য একটি লোকসেবা আয়োগ প্রতিষ্ঠার জন্য বিধান করে।' }
        ]
    },
    {
        id: 'চতুর্দশ পর্ব-ক',
        title: 'ট্রাইব্যুনাল',
        articles: 'অনুচ্ছেদ ৩২৩A-৩২৩B',
        description: 'সংসদ এবং রাজ্য আইনসভাগুলিকে নির্দিষ্ট বিতর্কের জন্য ট্রাইব্যুনাল প্রতিষ্ঠার ক্ষমতা দেয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩২৩A', description: 'সংসদকে সরকারি চাকরিতে নিযুক্ত ব্যক্তিদের নিয়োগ এবং চাকরির শর্ত সম্পর্কিত বিতর্কের নিষ্পত্তির জন্য বিধান করার অনুমতি দেয়।' },
            { article: 'অনুচ্ছেদ ৩২৩B', description: 'উপযুক্ত আইনসভাকে কর এবং বৈদেশিক মুদ্রার মতো অন্যান্য বিষয়ের জন্য ট্রাইব্যুনাল প্রতিষ্ঠার জন্য বিধান করার ক্ষমতা দেয়।' }
        ]
    },
    {
        id: 'পঞ্চদশ পর্ব',
        title: 'নির্বাচন',
        articles: 'অনুচ্ছেদ ৩২৪-৩২৯A',
        description: 'স্বাধীন ও সুষ্ঠু নির্বাচন নিশ্চিত করার জন্য একটি স্বাধীন নির্বাচন কমিশনের জন্য বিধান করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩২৪', description: 'একটি নির্বাচন কমিশনে নির্বাচনের তত্ত্বাবধান, নির্দেশনা এবং নিয়ন্ত্রণ অর্পণ করে।' },
            { article: 'অনুচ্ছেদ ৩২৬', description: 'লোকসভা এবং রাজ্যগুলির বিধানসভাগুলির নির্বাচন প্রাপ্তবয়স্ক ভোটাধিকারের ভিত্তিতে হওয়ার জন্য বিধান করে।' }
        ]
    },
    {
        id: 'ষোড়শ পর্ব',
        title: 'নির্দিষ্ট শ্রেণীর সম্পর্কিত বিশেষ বিধান',
        articles: 'অনুচ্ছেদ ৩৩০-৩৪২',
        description: 'তফসিলি জাতি, তফসিলি উপজাতি এবং অ্যাংলো-ইন্ডিয়ানদের জন্য আসন সংরক্ষণের জন্য বিশেষ বিধান রয়েছে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৩০', description: 'লোকসভায় (লোকসভা) তফসিলি জাতি এবং তফসিলি উপজাতিদের জন্য আসন সংরক্ষণের জন্য বিধান করে।' },
            { article: 'অনুচ্ছেদ ৩৩৮', description: 'তফসিলি জাতিদের স্বার্থ রক্ষার জন্য জাতীয় তফসিলি জাতি আয়োগ প্রতিষ্ঠা করে।' }
        ]
    },
    {
        id: 'সপ্তদশ পর্ব',
        title: 'সরকারি ভাষা',
        articles: 'অনুচ্ছেদ ৩৪৩-৩৫১',
        description: 'ইউনিয়নের সরকারি ভাষা, আঞ্চলিক ভাষা এবং বিচার বিভাগের ভাষা নির্দিষ্ট করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৪৩', description: 'দেবনাগরী লিপিতে হিন্দিকে ইউনিয়নের সরকারি ভাষা এবং সংবিধানের শুরু থেকে ১৫ বছরের জন্য ইংরেজিকে সহযোগী সরকারি ভাষা হিসাবে ঘোষণা করে।' },
            { article: 'অনুচ্ছেদ ৩৫১', description: 'ইউনিয়নকে হিন্দি ভাষার प्रसार प्रचार করার নির্দেশ দেয়।' }
        ]
    },
    {
        id: 'অষ্টাদশ পর্ব',
        title: 'জরুরি বিধান',
        articles: 'অনুচ্ছেদ ৩৫২-৩৬০',
        description: 'জাতীয় জরুরি অবস্থা, রাজ্য জরুরি অবস্থা (রাষ্ট্রপতি শাসন) এবং আর্থিক জরুরি অবস্থার জন্য বিধানগুলি বিস্তারিতভাবে বর্ণনা করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৫২', description: 'রাষ্ট্রপতিকে যুদ্ধ, বাহ্যিক আগ্রাসন বা সশস্ত্র বিদ্রোহের ভিত্তিতে জাতীয় জরুরি অবস্থা ঘোষণা করার অনুমতি দেয়।' },
            { article: 'অনুচ্ছেদ ৩৫৬', description: 'সাংবিধানিক ব্যবস্থা ব্যর্থ হলে একটি রাজ্যে রাষ্ট্রপতি শাসন আরোপ করার ক্ষমতা রাষ্ট্রপতিকে দেয়।' },
            { article: 'অনুচ্ছেদ ৩৬০', description: 'ভারতের আর্থিক স্থিতিশীলতা হুমকির মুখে পড়লে আর্থিক জরুরি অবস্থা ঘোষণার জন্য বিধান করে।' }
        ]
    },
    {
        id: 'উনবিংশ পর্ব',
        title: 'বিবিধ',
        articles: 'অনুচ্ছেদ ৩৬১-৩৬৭',
        description: 'রাষ্ট্রপতি এবং রাজ্যপালদের জন্য সুরক্ষার মতো বিবিধ বিধান অন্তর্ভুক্ত করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৬১', description: 'রাষ্ট্রপতি এবং রাজ্যপালদের তাদের பதவிக்காலத்தில் ফৌজদারি কার্যवाही থেকে আইনি সুরক্ষা প্রদান করে।' }
        ]
    },
    {
        id: 'বিংশ পর্ব',
        title: 'সংবিধানের সংশোধন',
        articles: 'অনুচ্ছেদ ৩৬৮',
        description: 'নমনীয়তা এবং কঠোরতার মধ্যে ভারসাম্য বজায় রেখে সংবিধান সংশোধনের পদ্ধতি রূপরেখা দেয়।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৬৮', description: 'সংসদকে সংবিধান সংশোধন করার ক্ষমতা দেয় এবং এর জন্য পদ্ধতি নির্ধারণ করে, যার জন্য একটি বিশেষ সংখ্যাগরিষ্ঠতার প্রয়োজন হয়।' }
        ]
    },
    {
        id: 'একবিংশ পর্ব',
        title: 'অস্থায়ী, μεταβατικό এবং বিশেষ বিধান',
        articles: 'অনুচ্ছেদ ৩৬৯-৩৯২',
        description: 'কিছু রাজ্যের জন্য অস্থায়ী, μεταβατικό এবং বিশেষ বিধান রয়েছে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৭০', description: 'জম্মু ও কাশ্মীরকে বিশেষ স্বায়ত্তশাসিত মর্যাদা প্রদান করা হয়েছিল। (এর செயல்பாட்டுத் திறன் 2019 সালে পরিবর্তন করা হয়েছিল)।' }
        ]
    },
    {
        id: 'দ্বাবিংশ পর্ব',
        title: 'সংক্ষিপ্ত শিরোনাম, প্রারম্ভ, হিন্দিতে ಅಧಿಕೃತ পাঠ্য এবং বাতিলকরণ',
        articles: 'অনুচ্ছেদ ৩৯৩-৩৯৫',
        description: 'সংবিধানের সংক্ষিপ্ত শিরোনাম, এর প্রারম্ভের তারিখ এবং পূর্ববর্তী আইনগুলির বাতিলকরণ অন্তর্ভুক্ত করে।',
        detailedArticles: [
            { article: 'অনুচ্ছেদ ৩৯৩', description: 'এই সংবিধানকে "ভারতের সংবিধান" বলা যেতে পারে বলে উল্লেখ করে।' },
            { article: 'অনুচ্ছেদ ৩৯৫', description: 'ভারতীয় স্বাধীনতা আইন, ১৯৪৭, এবং ভারত সরকার আইন, ১৯৩৫ বাতিল করে।' }
        ]
    },
];

const bn: TranslationSet = {
    authPage: {
        title: 'ন্যায়সহায়ক',
    },
    authForm: {
        welcomeBack: 'আবারো স্বাগতম',
        signInToContinue: 'আপনার ভার্চুয়াল কোর্টরুমে চালিয়ে যেতে সাইন ইন করুন।',
        usernameLabel: 'ব্যবহারকারীর নাম',
        usernamePlaceholder: 'আপনার_ব্যবহারকারীর_নাম',
        passwordLabel: 'পাসওয়ার্ড',
        passwordPlaceholder: '••••••••',
        signInButton: 'সাইন ইন করুন',
        orContinueWith: 'অথবা এর সাথে চালিয়ে যান',
        googleButton: 'গুগল',
        createAccount: 'একটি অ্যাকাউন্ট তৈরি করুন',
        usePhoneOrGoogle: 'শুরু করতে আপনার ফোন নম্বর বা গুগল ব্যবহার করুন।',
        phoneLabel: 'ফোন নম্বর',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'OTP পাঠান',
        verifyOtpButton: 'OTP যাচাই করুন এবং সাইন আপ করুন',
        signInTab: "সাইন ইন",
        signUpTab: "সাইন আপ",
        signInFailed: "সাইন ইন ব্যর্থ হয়েছে",
        invalidCredentials: "অবৈধ ব্যবহারকারীর নাম বা পাসওয়ার্ড।",
        noAccount: "কোনো অ্যাকাউন্ট পাওয়া যায়নি। অনুগ্রহ করে সাইন আপ করুন।",
        otpSent: "OTP পাঠানো হয়েছে",
        otpSentTo: "একটি OTP {phone}-এ পাঠানো হয়েছে।",
    },
    setupProfilePage: {
        title: 'ন্যায়সহায়ক',
    },
    setupProfileForm: {
        oneLastStep: 'একটি শেষ পদক্ষেপ',
        createUsernamePassword: 'আপনার অ্যাকাউন্টের জন্য একটি ব্যবহারকারীর নাম এবং পাসওয়ার্ড তৈরি করুন।',
        usernameLabel: 'ব্যবহারকারীর নাম',
        usernamePlaceholder: 'আপনার_ব্যবহারকারীর_নাম',
        passwordLabel: 'পাসওয়ার্ড',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'প্রোফাইল সম্পূর্ণ করুন এবং চালিয়ে যান',
        genderLabel: 'লিঙ্গ',
        genderPlaceholder: 'আপনার লিঙ্গ নির্বাচন করুন',
    },
    selectLanguagePage: {
        title: 'ন্যায়সহায়ক',
    },
    languageSelectorForm: {
        selectYourLanguage: 'আপনার ভাষা নির্বাচন করুন',
        choosePreferredLanguage: 'অ্যাপ্লিকেশন ইন্টারফেসের জন্য আপনার পছন্দের ভাষা নির্বাচন করুন।',
        languageLabel: 'ভাষা',
        selectLanguagePlaceholder: 'একটি ভাষা নির্বাচন করুন',
        goToDashboardButton: 'ড্যাশবোর্ডে যান',
    },
    dashboard: {
        nav: {
            courtroom: "কোর্টরুম",
            constitutionGuide: "সংবিধান গাইড",
            constitutionExplorer: "সংবিধান এক্সপ্লোরার",
            aiPerformanceAnalytics: "AI পারফরম্যান্স বিশ্লেষণ",
            nearbyCourts: "কাছাকাছি আদালত",
            courtGuide: "আদালত গাইড",
            legalLegends: "আইনি কিংবদন্তী",
            settings: "সেটিংস এবং সম্মতি",
        },
        toggleMenu: "মেনু টগল করুন",
        nyayaSahayak: "ন্যায়সহায়ক",
    },
    myAccountDialog: {
        myAccount: "আমার অ্যাকাউন্ট",
        manageDetails: "আপনার অ্যাকাউন্টের বিবরণ এখানে দেখুন এবং পরিচালনা করুন।",
        profileTab: "প্রোফাইল",
        changePasswordTab: "পাসওয়ার্ড পরিবর্তন করুন",
        resetPasswordTab: "পাসওয়ার্ড রিসেট করুন",
        uploadAvatarHint: "আপলোড করুন",
        avatarUpdated: "অবতার আপডেট করা হয়েছে",
        newAvatarSaved: "আপনার নতুন অবতার সংরক্ষণ করা হয়েছে।",
        invalidFile: "অবৈধ ফাইল",
        selectValidImage: "অনুগ্রহ করে একটি বৈধ চিত্র ফাইল (PNG, JPG) নির্বাচন করুন।",
        usernameLabel: "ব্যবহারকারীর নাম",
        phoneLabel: "ফোন",
        emailLabel: "ইমেল",
        genderLabel: "লিঙ্গ",
        selectGenderPlaceholder: "লিঙ্গ নির্বাচন করুন",
        male: "পুরুষ",
        female: "মহিলা",
        languageLabel: "ভাষা",
        languageUpdated: "ভাষা আপডেট করা হয়েছে",
        languageChanged: "ইন্টারফেসের ভাষা পরিবর্তন করা হয়েছে।",
        genderUpdated: "লিঙ্গ আপডেট করা হয়েছে",
        genderSaved: "আপনার লিঙ্গ সংরক্ষণ করা হয়েছে।",
        profileUpdated: "প্রোফাইল আপডেট করা হয়েছে",
        detailsSaved: "আপনার বিবরণ সংরক্ষণ করা হয়েছে।",
        editProfileButton: "প্রোফাইল সম্পাদনা করুন",
        cancelButton: "বাতিল করুন",
        saveButton: "সংরক্ষণ করুন",
        oldPasswordLabel: "পুরানো পাসওয়ার্ড",
        newPasswordLabel: "নতুন পাসওয়ার্ড",
        confirmPasswordLabel: "নতুন পাসওয়ার্ড নিশ্চিত করুন",
        changePasswordButton: "পাসওয়ার্ড পরিবর্তন করুন",
        passwordChangedSuccess: "পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।",
        incorrectOldPassword: "ভুল পুরানো পাসওয়ার্ড।",
        error: "ত্রুটি",
        couldNotFindUserData: "ব্যবহারকারীর ডেটা খুঁজে পাওয়া যায়নি।",
        phoneNumberLabel: "ফোন নম্বর",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "নতুন পাসওয়ার্ডটি কমপক্ষে ৮ অক্ষরের হতে হবে।",
        otpSent: "OTP পাঠানো হয়েছে",
        otpSentToPhone: "আপনার ফোনে একটি OTP পাঠানো হয়েছে।",
        passwordResetSuccess: "পাসওয়ার্ড সফলভাবে রিসেট করা হয়েছে।",
        phoneMismatch: "ফোন নম্বর অ্যাকাউন্টের সাথে মেলে না।",
        couldNotReset: "পাসওয়ার্ড রিসেট করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
        sendOtpButton: "OTP পাঠান",
        resetAndVerifyButton: "রিসেট এবং যাচাই করুন",
        signOutButton: "সাইন আউট করুন",
    },
    courtroomSim: {
        title: "কোর্টরুম ভিউ",
        description: "শরীরের ভাষা বিশ্লেষণের জন্য আপনার লাইভ ওয়েবক্যাম ফিড।",
        trialPaused: "বিচার স্থগিত",
        cameraAccessDenied: "ক্যামেরা অ্যাক্সেস প্রত্যাখ্যান করা হয়েছে",
        enableCamera: "এই বৈশিষ্ট্যটি ব্যবহার করতে অনুগ্রহ করে আপনার ব্রাউজার সেটিংসে ক্যামেরা অনুমতি সক্ষম করুন।",
        evidenceScreenTitle: "ডিজিটাল প্রমাণ স্ক্রিন",
        evidenceScreenDescription: "এখানে প্রমাণ পর্যালোচনা করুন এবং উপস্থাপন করুন। ইন্টারঅ্যাক্ট করতে নিয়ন্ত্রণগুলি ব্যবহার করুন।",
        firTab: "এফআইআর",
        chargeSheetTab: "চার্জশিট",
        forensicReportTab: "ফরেনসিক রিপোর্ট",
        firTitle: "প্রথম তথ্য প্রতিবেদন",
        firDescription: "AI সম্ভাব্য প্রাসঙ্গিক ধারাগুলি হাইলাইট করেছে।",
        imageEvidenceTitle: "চিত্র প্রমাণ: অপরাধের দৃশ্য",
        imageEvidenceDescription: "প্যান করতে টেনে আনুন, জুম করতে স্ক্রোল করুন।",
        videoForensicsTitle: "ভিডিও ফরেনসিক: সিসিটিভি ফুটেজ",
        videoForensicsDescription: "টাইমলাইনে নেভিগেট করতে স্ক্রাবার ব্যবহার করুন।",
        videoPlaceholder: "ভিডিও প্লেয়ার স্থানধারক",
        livePerformanceTitle: "লাইভ পারফরম্যান্স এবং নিয়ন্ত্রণ",
        livePerformanceDescriptionRunning: "সিমুলেশন চলছে।",
        livePerformanceDescriptionPaused: "লাইভ প্রতিক্রিয়া পেতে বিচার শুরু করুন।",
        voiceMetrics: "ভয়েস মেট্রিক্স",
        bodyLanguage: "শরীরের ভাষা",
        goodPosture: "ভাল ভঙ্গি",
        slouching: "ঝুঁকে পড়া",
        calmGestures: "শান্ত অঙ্গভঙ্গি",
        fidgeting: "ছটফট করা",
        objectionAccuracy: "আপত্তি নির্ভুলতা",
        success: "সাফল্য",
        lastFailed: "শেষবার ব্যর্থ হয়েছে",
        raiseObjection: "আপত্তি উত্থাপন করুন",
        trialNotActive: "বিচার সক্রিয় নয়",
        pleaseStartTrial: "আপত্তি উত্থাপন করতে অনুগ্রহ করে বিচার শুরু করুন।",
        cameraAccessRequired: "ক্যামেরা অ্যাক্সেস প্রয়োজন",
        grantCameraAccess: "এগিয়ে যেতে অনুগ্রহ করে ক্যামেরা অ্যাক্সেস দিন।",
        simulationPaused: "সিমুলেশনটি বিরতি দেওয়া হয়েছে।",
        endTrialButton: "বিচার শেষ করুন",
        startTrialButton: "বিচার শুরু করুন",
    },
    constitutionExplorer: {
        timelineTitle: "সাংবিধানিক সময়রেখা",
        timelineDescription: "সাংবিধানিক ব্যাখ্যাগুলি কীভাবে বিকশিত হয়েছে তা দেখতে স্লাইড করুন বা একটি আইকনে ক্লিক করুন।",
        viewEventForYear: "এর জন্য ইভেন্ট দেখুন",
        diffToolTitle: "সংশোধন পার্থক্য টুল",
        diffToolDescription: "সংশোধন দ্বারা এটি কীভাবে পরিবর্তিত হয়েছে তা দেখতে একটি নিবন্ধ নির্বাচন করুন।",
        selectArticlePlaceholder: "একটি নিবন্ধ নির্বাচন করুন...",
        amendedArticlesLabel: "সংশোধিত নিবন্ধ",
        inlineViewLabel: "ইনলাইন ভিউ",
        inlineComparisonTitle: "ইনলাইন তুলনা",
        originalTextTitle: "মূল পাঠ্য",
        modifiedTextTitle: "পরিবর্তিত পাঠ্য",
        pleaseSelectArticle: "তুলনা দেখতে অনুগ্রহ করে একটি নিবন্ধ নির্বাচন করুন।",
        summarizerTitle: "AI নিবন্ধ সারসংক্ষেপক",
        summarizerDescription: "যেকোনো সাংবিধানিক নিবন্ধের একটি দ্রুত, কাঠামোগত সারসংক্ষেপ পান।",
        articleNumberLabel: "নিবন্ধ নম্বর",
        articleNumberPlaceholder: "যেমন, ২১",
        generateSummaryButton: "সারসংক্ষেপ তৈরি করুন",
        anErrorOccurred: "একটি ত্রুটি ঘটেছে",
        failedToGenerateSummary: "সারসংক্ষেপ তৈরি করতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
        summaryAccordionTitle: "নিবন্ধ {articleNumber} সারসংক্ষেপ",
        rightsInvolved: "জড়িত অধিকার",
        keyJudgments: "মূল রায়",
        amendments: "সংশোধনী",
        limitationsAndExceptions: "সীমাবদ্ধতা এবং ব্যতিক্রম",
        downloadSummaryButton: "সারসংক্ষেপ ডাউনলোড করুন",
        downloadInitiated: "ডাউনলোড শুরু হয়েছে",
        downloadInfo: "সারসংক্ষেপ ডেটার জন্য কনসোল পরীক্ষা করুন। পিডিএফ জেনারেশন এখানে সংযুক্ত করা যেতে পারে।",
        timelineEvents: bnTimelineEvents,
    },
    constitutionGuide: {
        title: 'ভারতের সংবিধান গাইড',
        description: 'ভারতীয় সংবিধানের অংশগুলির জন্য একটি সম্পূর্ণ গাইড। অংশ, শিরোনাম বা নিবন্ধ নম্বর দ্বারা অনুসন্ধান করুন।',
        searchPlaceholder: "অংশ অনুসন্ধান করুন, যেমন, 'তৃতীয় পর্ব' বা 'মৌলিক অধিকার'...",
        viewMore: "বিস্তারিত দেখতে আরও দেখুন",
        noPartsFound: "আপনার অনুসন্ধানের সাথে মেলে এমন কোনও অংশ পাওয়া যায়নি।",
        parts: bnConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "কোর্টরুমের নিয়ম ও প্রবিধান",
        rulesDescription: "ভারতের বিভিন্ন আদালত স্তরের জন্য সাধারণ পদ্ধতি এবং নিয়ম।",
        districtCourtTab: "জেলা আদালত",
        highCourtTab: "উচ্চ আদালত",
        supremeCourtTab: "সুপ্রিম কোর্ট",
        filingTitle: "ফাইলিং এবং ডকুমেন্টেশন",
        filingContent: "মামলাগুলি একটি অভিযোগ বা আবেদনপত্র দাখিল করে শুরু করা হয়, যার সাথে সমস্ত প্রাসঙ্গিক নথি থাকতে হবে। সমস্ত দাখিলপত্র আদালতের নিয়ম অনুযায়ী সঠিকভাবে স্ট্যাম্পযুক্ত, পৃষ্ঠাঙ্কিত এবং সূচীকৃত হতে হবে, যাতে সেগুলি শুনানির জন্য গৃহীত হয়। ডিজিটাইজেশনের উত্থানের সাথে, অনেক জেলা আদালত এখন নির্দিষ্ট পোর্টালের মাধ্যমে ই-ফাইলিংকে উৎসাহিত বা বাধ্যতামূলক করছে, যা প্রক্রিয়াটিকে সহজ করে এবং একটি ডিজিটাল রেকর্ড তৈরি করে।",
        proceedingsTitle: "কার্যवाही",
        proceedingsContent: "কার্যवाही সাধারণত রাজ্যের আঞ্চলিক ভাষায় পরিচালিত হয়, যদিও ইংরেজিও ব্যবহার করা যেতে পারে, যা আদালত এবং জড়িত পক্ষগুলির পছন্দের উপর নির্ভর করে। বিচারের মূল অংশটি সাক্ষীদের প্রধান পরীক্ষা, ক্রস-এক্সামিনেশন এবং পুনঃপরীক্ষা নিয়ে গঠিত, যেখানে প্রমাণ উপস্থাপন করা হয় এবং চ্যালেঞ্জ করা হয়। সিভিল প্রসিডিওর কোড বা ক্রিমিনাল প্রসিডিওর কোড মেনে চলা বাধ্যতামূলক।",
        jurisdictionTitle: "এখতিয়ার",
        jurisdictionContent: "জেলা আদালতগুলি একটি জেলার মূল দেওয়ানি এখতিয়ারের প্রধান আদালত। তাদের কর্তৃত্ব আঞ্চলিক সীমা দ্বারা সংজ্ঞায়িত করা হয়, যার অর্থ তারা তাদের ভৌগোলিক এলাকার মধ্যে উদ্ভূত মামলাগুলি শোনে, এবং আর্থিক সীমা, যা তারা বিচার করতে পারে এমন বিরোধের আর্থিক মূল্যকে সীমাবদ্ধ করে। তারা ফৌজদারি কার্যবিধি কোডের অধীনে গুরুতর অপরাধের জন্য প্রাথমিক ফৌজদারি আদালত হিসাবেও কাজ করে।",
        appellateJurisdictionTitle: "আপিল এখতিয়ার",
        appellateJurisdictionContent: "উচ্চ আদালতগুলি প্রাথমিকভাবে আপিল এখতিয়ার প্রয়োগ করে, জেলা আদালত এবং বিভিন্ন ট্রাইব্যুনাল সহ নিম্ন আদালতের রায় থেকে আপিল শোনে। এটি বিচার পর্যায়ে করা ত্রুটিগুলি সংশোধন করার জন্য আইনি এবং বাস্তব অনুসন্ধানগুলির একটি পর্যালোচনার অনুমতি দেয়। সংবিধানের ২২৬ অনুচ্ছেদের অধীনে, তাদের মৌলিক অধিকার প্রয়োগের জন্য এবং অন্যান্য আইনি উদ্দেশ্যে রিট জারি করার মূল এখতিয়ারও রয়েছে।",
        lawyersConductTitle: "আইনজীবীদের আচরণ",
        lawyersConductContent: "উচ্চ আদালতের সামনে উপস্থিত হওয়া আইনজীবীদের অবশ্যই অ্যাডভোকেটস অ্যাক্ট এবং বার কাউন্সিল অফ ইন্ডিয়া দ্বারা নির্ধারিত একটি কঠোর আচরণবিধি মেনে চলতে হবে। এর মধ্যে রয়েছে সিনিয়র অ্যাডভোকেটদের দ্বারা পরিহিত গাউনের মতো নির্দিষ্ট পোশাক কোডের প্রয়োজনীয়তা এবং বেঞ্চকে সম্বোধন করার সময় পেশাদার শিষ্টাচার। তাদের প্রাথমিক দায়িত্ব আদালতের প্রতি, যাতে যুক্তিগুলি সত্য এবং সম্মানের সাথে উপস্থাপন করা হয়।",
        slpTitle: "বিশেষ ছুটি পিটিশন (SLP)",
        slpContent: "সংবিধানের ১৩৬ অনুচ্ছেদের অধীনে, সুপ্রিম কোর্টের ভারতের যেকোনো আদালত বা ট্রাইব্যুনালের যেকোনো রায়, ডিক্রি বা আদেশের বিরুদ্ধে আপিল করার জন্য 'বিশেষ ছুটি' মঞ্জুর করার অসাধারণ বিবেচনামূলক ক্ষমতা রয়েছে। এটি একটি অধিকার নয়, বরং আইনের একটি সারগর্ভ প্রশ্ন বা ন্যায়বিচারের একটি স্থূল গর্ভপাত জড়িত মামলাগুলিতেই কেবল মঞ্জুর করা একটি বিশেষাধিকার। একটি এসএলপি সুপ্রিম কোর্টকে জাতীয় গুরুত্বের মামলা বা যেখানে একটি উল্লেখযোগ্য আইনি ত্রুটি রয়েছে সেখানে শুনানি করার অনুমতি দেয়।",
        courtLanguageTitle: "আদালতের ভাষা",
        courtLanguageContent: "সংবিধানের ৩৪৮ অনুচ্ছেদ অনুসারে, ভারতের সুপ্রিম কোর্টের সমস্ত কার্যवाही একচেটিয়াভাবে ইংরেজিতে পরিচালিত হতে হবে। এটি দেশের সর্বোচ্চ আদালতে অভিন্নতা এবং স্পষ্টতা নিশ্চিত করে, কারণ সুপ্রিম কোর্টের রায় এবং আদেশগুলি সারা দেশের অন্যান্য সমস্ত আদালতের জন্য বাধ্যতামূলক নজির স্থাপন করে। তাই সমস্ত ফাইলিং, মৌখিক যুক্তি এবং লিখিত দাখিল অবশ্যই ইংরেজিতে হতে হবে।",
        dressCodeTitle: "অফিসিয়াল পোশাক কোড",
        dressCodeDescription: "কোর্টরুমের শালীনতা বজায় রাখার জন্য বাধ্যতামূলক পোশাক।",
        advocatesMen: "আইনজীবী (পুরুষ)",
        advocatesMenDesc: "পুরুষ আইনজীবীদের একটি কালো বোতাম-আপ কোট, চাপকান, আচকান বা শেরওয়ানি, একটি সাদা শার্ট এবং একটি সাদা ব্যান্ড (নেকটাই) পরতে হবে। এই পোশাকের উপর আদালতের কার্যवाहির সময় একটি কালো আইনজীবীর গাউন পরা হয়। এই আনুষ্ঠানিক পোশাকটি আদালতে পেশাদারিত্ব এবং শালীনতা বজায় রাখার জন্য বার কাউন্সিল অফ ইন্ডিয়া দ্বারা বাধ্যতামূলক করা হয়েছে।",
        advocatesWomen: "আইনজীবী (মহিলা)",
        advocatesWomenDesc: "মহিলা আইনজীবীদের অবশ্যই একটি পেশাদার পোশাক কোড মেনে চলতে হবে যার মধ্যে একটি সাদা শাড়ি বা একটি কালো কোটের সাথে একটি সাদা সালোয়ার-কামিজ অন্তর্ভুক্ত রয়েছে। বিকল্পভাবে, তারা কালো ট্রাউজার বা স্কার্টের সাথে একটি সাদা শার্ট পরতে পারেন। একটি সাদা ব্যান্ড এবং একটি কালো আইনজীবীর গাউন পোশাকের অপরিহার্য উপাদান, যা আদালতে একটি অভিন্ন এবং মর্যাদাপূর্ণ চেহারা নিশ্চিত করে।",
        judges: "বিচারক",
        judgesDesc: "ভারতের বিচারকরা একটি সাদা শার্ট এবং ট্রাউজারের উপর একটি আনুষ্ঠানিক কালো গাউন পরেন, যা একটি সাদা নেকব্যান্ড দ্বারা পরিপূরক। এই পোশাকটি তাদের আইনজীবীদের থেকে আলাদা করে এবং তাদের কর্তৃত্ব এবং নিরপেক্ষতার প্রতীক। গাউন এবং অন্যান্য উপাদানের নির্দিষ্ট নকশা, এটি নিম্ন আদালত, উচ্চ আদালত বা সুপ্রিম কোর্ট হোক না কেন, নির্দিষ্ট আদালতের ঐতিহ্যের উপর ভিত্তি করে সামান্য পরিবর্তিত হতে পারে।",
        lawStudents: "আইন ছাত্র/ইন্টার্ন",
        lawStudentsDesc: "আনুষ্ঠানিক পোশাক, সাধারণত একটি সাদা শার্ট, কালো ট্রাউজার্স এবং একটি কালো কোট/ব্লেজার। নেকব্যান্ড সাধারণত ইন্টার্নরা পরেন না।",
        etiquetteTitle: "কোর্টরুম শিষ্টাচার ও আচরণ",
        etiquetteDescription: "আদালতের ভিতরে পেশাদার আচরণের জন্য নির্দেশিকা। এগুলি অনুসরণ করা বিচারিক প্রক্রিয়ার প্রতি সম্মান প্রদর্শন করে।",
        do: "করুন",
        dont: "করবেন না",
        respectTitle: "সঠিক সম্মান দেখান",
        respectDesc: "প্রবেশ এবং প্রস্থানের সময় সর্বদা আদালতে প্রণাম করুন। বিচারকরা যখন কোর্টরুমে প্রবেশ করেন বা প্রস্থান করেন তখন দাঁড়ান। আদালতের মর্যাদা বজায় রাখতে বিচারককে আনুষ্ঠানিকভাবে \"ইয়োর লর্ডশিপ/লেডিশিপ\" বা \"ইয়োর অনার\" হিসাবে সম্বোধন করুন।",
        speakClearlyTitle: "স্পষ্টভাবে এবং ধৈর্য সহকারে কথা বলুন",
        speakClearlyDesc: "আপনার যুক্তিগুলি স্পষ্টভাবে এবং একটি মাঝারি গতিতে প্রকাশ করুন। কথা বলার জন্য আপনার পালা পর্যন্ত অপেক্ষা করুন এবং বিচারক বা বিরোধী আইনজীবীকে কখনও বাধা দেবেন না। ধৈর্য এবং স্পষ্টতা বিশ্বাসযোগ্য এবং পেশাদার হওয়ার চাবিকাঠি।",
        composureTitle: "সংযম বজায় রাখুন",
        composureDesc: "বিতর্কিত যুক্তির সময়ও শান্ত এবং পেশাদার থাকুন। আবেগপ্রবণ বিস্ফোরণ বা অসম্মানজনক আচরণ আপনার বিশ্বাসযোগ্যতাকে দুর্বল করতে পারে এবং আদালত দ্বারা অবমাননাকর হিসাবে দেখা হয়। পেশাদারিত্ব সর্বাগ্রে।",
        distractionsTitle: "বিভ্রান্তি সৃষ্টি করবেন না",
        distractionsDesc: "কোর্টরুমের ভিতরে কখনও মোবাইল ফোন ব্যবহার করবেন না, খাবেন না বা চুইংগাম চিবোবেন না। সমস্ত ইলেকট্রনিক ডিভাইস বন্ধ বা সম্পূর্ণ নীরব মোডে থাকতে হবে। যেকোনো ধরনের বিভ্রান্তি আদালতের কার্যवाहির প্রতি অসম্মান প্রদর্শন করে।",
        addressCounselTitle: "আইনজীবীকে সরাসরি সম্বোধন করবেন না",
        addressCounselDesc: "যুক্তির সময় বিরোধী আইনজীবীকে সরাসরি সম্বোধন করা এড়িয়ে চলুন। সমস্ত দাখিল, আপত্তি এবং মন্তব্য বিচারকের কাছে নির্দেশিত হতে হবে। এটি পদ্ধতিগত শৃঙ্খলা বজায় রাখে এবং ব্যক্তিগত সংঘাত প্রতিরোধ করে।",
        misleadCourtTitle: "আদালতকে বিভ্রান্ত করবেন না",
        misleadCourtDesc: "কখনও মিথ্যা তথ্য উপস্থাপন করবেন না বা জেনেশুনে আদালতকে বিভ্রান্ত করবেন না। একজন আইনজীবীর প্রাথমিক দায়িত্ব আদালত এবং ন্যায়বিচারের প্রশাসনের প্রতি। অসততা, বার থেকে বহিষ্কার সহ গুরুতর পেশাগত পরিণতির দিকে নিয়ে যেতে পারে।",
    },
    legalLegends: {
        title: "অনুপ্রেরণামূলক আইনি কিংবদন্তী",
        description: "ভারতের বিচারিক ভূদৃশ্যকে রূপদানকারী আইনি মননশীলদের গল্প আবিষ্কার করুন।",
        notableCasesLabel: "উল্লেখযোগ্য মামলা",
        impactLabel: "প্রভাব",
        legends: {
            ambedkar: {
                description: "ভারতীয় সংবিধানের প্রধান স্থপতি। তিনি জাতিগত বৈষম্যের বিরুদ্ধে লড়াই করেছিলেন এবং ভারতে সমতা ও সামাজিক ন্যায়বিচারের ভিত্তি স্থাপন করেছিলেন।",
                notableCases: "ভারতীয় সংবিধানের খসড়া তৈরি, মন্দির প্রবেশ আন্দোলন",
                impact: "অস্পৃশ্যতা বিলোপ করেন এবং মৌলিক অধিকার প্রবর্তন করেন, ভারতীয় সমাজে সমতা নিশ্চিত করেন।"
            },
            khanna: {
                description: "জরুরি অবস্থার সময় এডিএম জবলপুর মামলায় তার শক্তিশালী ভিন্নমতের জন্য পরিচিত। তিনি নাগরিক স্বাধীনতা এবং গণতন্ত্রের জন্য সাহসের সাথে দাঁড়িয়েছিলেন।",
                notableCases: "এডিএম জবলপুর বনাম শিবকান্ত শুক্লা (1976)",
                impact: "তার ভিন্নমত বিচারিক স্বাধীনতার প্রতীক হয়ে ওঠে এবং পরে ভারতে মানবাধিকার আইনশাস্ত্রকে প্রভাবিত করে।"
            },
            faliNariman: {
                description: "ভারতের অন্যতম সম্মানিত সাংবিধানিক আইনজীবী। তিনি প্রধান আন্তর্জাতিক সালিশিতে ভারতের প্রতিনিধিত্ব করেন এবং মূল আইনি মতবাদ গঠন করেন।",
                notableCases: "গোলকনাথ মামলা, নর্মদা বাঁধ মামলা",
                impact: "সাংবিধানিক ব্যাখ্যা এবং পরিবেশগত অধিকারকে শক্তিশালী করেছেন, আইনের শাসনের পক্ষে دفاع করেছেন।"
            },
            palkhivala: {
                description: "একজন কিংবদন্তী সাংবিধানিক বিশেষজ্ঞ এবং অর্থনীতিবিদ। তার আদালতের वकालत ভারতের গণতন্ত্রকে আকার দিয়েছে এবং এর সংবিধানকে রক্ষা করেছে।",
                notableCases: "কেশবാനন্দ ভারতী বনাম কেরালা রাজ্য",
                impact: "মৌলিক কাঠামো মতবাদ প্রবর্তন করেছেন, নিশ্চিত করেছেন যে সংসদ মূল সাংবিধানিক মূল্যবোধ ধ্বংস করতে পারে না।"
            },
            jaising: {
                description: "ভারতের নেতৃস্থানীয় মানবাধিকার এবং নারী অধিকার अधिवक्ता। ভারতের প্রথম মহিলা অতিরিক্ত সলিসিটর জেনারেল নিযুক্ত।",
                notableCases: "মেরি রয় মামলা, গীতা হরিহরণ মামলা",
                impact: "ব্যক্তিগত আইনে লিঙ্গ সমতার পথপ্রদর্শক এবং গার্ಹস্থ্য हिंसा আইন প্রণয়নে সহায়তা করেছেন।"
            },
            sorabjee: {
                description: "একজন উদযাপিত সাংবিধানিক আইনজীবী এবং প্রাক্তন অ্যাটর্নি জেনারেল। তিনি নাগরিক স্বাধীনতা এবং সংবাদপত্রের স্বাধীনতার পক্ষে ছিলেন।",
                notableCases: "ইন্ডিয়ান এক্সপ্রেস নিউজপেপার্স মামলা, এস.আর. বোম্মাই মামলা",
                impact: "মত প্রকাশের স্বাধীনতার পক্ষে دفاع করেছেন এবং ভারতীয় রাজনীতিতে संघवादকে শক্তিশালী করেছেন।"
            },
            jethmalani: {
                description: "একজন সাহসী এবং স্পষ্টভাষী ফৌজদারি আইনজীবী। আইনি প্রতিভার সাথে হাই-প্রোফাইল এবং বিতর্কিত মামলার পক্ষে دفاع করার জন্য পরিচিত।",
                notableCases: "হর্ষদ মেহতা মামলা, রাজীব গান্ধী হত্যা মামলা",
                impact: "আইনি প্রতিরক্ষার অধিকারকে শক্তিশালী করেছেন এবং আইনি সংস্কারের প্রয়োজনে জাতীয় দৃষ্টি আকর্ষণ করেছেন।"
            },
            iyer: {
                description: "তার সামাজিকভাবে প্রগতিশীল রায়ের জন্য পরিচিত একজন সংস্কারবাদী বিচারক। তার রায়ের মাধ্যমে মানবাধিকারের পরিধি প্রসারিত করেছেন।",
                notableCases: "মানেকা গান্ধী মামলা, সুনীল বাত্রা মামলা",
                impact: "ন্যায়বিচারকে गरीबों কাছে নিয়ে এসেছেন এবং PIL-কে সাধারণ মানুষের জন্য একটি শক্তিশালী আইনি হাতিয়ার বানিয়েছেন।"
            },
            bhagwati: {
                description: "ভারতে জনস্বার্থ মামলা (PIL) প্রবর্তন এবং জনপ্রিয় করেছেন। তার রায়গুলি ন্যায়বিচারের অ্যাক্সেসকে পুনরায় সংজ্ঞায়িত করেছে।",
                notableCases: "হুসেনারা খাতুন মামলা, ওলগা টেলিস মামলা",
                impact: "বঞ্চিতদের জন্য ন্যায়বিচারকে আরও সহজলভ্য করেছেন এবং জীবিকা নির্বাহের অধিকারকে রক্ষা করেছেন।"
            },
            rfNariman: {
                description: "একজন আধুনিক আইনি চিন্তাবিদ এবং সুপ্রিম কোর্টের বিচারপতি যিনি ব্যক্তিগত অধিকারের উপর যুগান্তকারী রায়ের জন্য পরিচিত।",
                notableCases: "ধারা 377 এর decriminalization, তিন তালাক মামলা",
                impact: "LGBTQ+ অধিকার এবং লিঙ্গ সমতাকে এগিয়ে নিয়েছেন, প্রগতিশীল আইনি মান নির্ধারণ করেছেন।"
            },
            venugopal: {
                description: "ভারতের প্রাক্তন অ্যাটর্নি জেনারেল এবং সিনিয়র আইনজীবী। মূল সাংবিধানিক বিতর্কে কেন্দ্রীয় ভূমিকা পালন করেছেন।",
                notableCases: "অযোধ্যা বিবাদ, NJAC মামলা",
                impact: "বিচারিক স্বাধীনতা রক্ষা করেছেন এবং যুগান্তকারী সাংবিধানিক রায়কে প্রভাবিত করেছেন।"
            },
            seth: {
                description: "ভারতে একটি হাইকোর্টের প্রথম মহিলা প্রধান বিচারপতি। আইনি শিক্ষা এবং লিঙ্গ ন্যায়বিচারের अधिवक्ता।",
                notableCases: " বিচারপতি ভার্মা কমিটি (2012 ਦਿੱਲੀ গণধর্ষণের পরে)",
                impact: "যৌন নিপীড়নের বিরুদ্ধে শক্তিশালী আইন প্রবর্তনে সহায়তা করেছেন এবং মহিলাদের সুরক্ষার জন্য সংস্কারকে এগিয়ে নিয়েছেন।"
            },
            baxi: {
                description: "একজন নেতৃস্থানীয় আইনি পণ্ডিত এবং শিক্ষাবিদ। মানবাধিকার আইন এবং সামাজিক ন্যায়বিচারে অবদানের জন্য পরিচিত।",
                notableCases: "ভোপাল গ্যাস त्रासदी ঘিরে ওকালতি",
                impact: "ভারতীয় আইনি চিন্তায় পরিবেশগত ন্যায়বিচার এবং কর্পোরেট জবাবদিহিতা প্রচার করেছেন।"
            },
            misra: {
                description: "ভারতের 45তম প্রধান বিচারপতি। গোপনীয়তা, মর্যাদা এবং সাংবিধানিক মূল্যবোধের উপর রায় দিয়েছেন।",
                notableCases: "গোপনীয়তার অধিকার মামলা, ধারা 377 মামলা, আধার মামলা",
                impact: "গোপনীয়তাকে একটি মৌলিক অধিকার হিসাবে পুনঃনিশ্চিত করেছেন এবং ডিজিটাল অধিকারের জন্য আইনি কাঠামো তৈরি করেছেন।"
            },
            malhotra: {
                description: "বার থেকে সরাসরি সুপ্রিম কোর্টে উন্নীত হওয়া প্রথম মহিলা। ভারসাম্যপূর্ণ এবং চিন্তাশীল মতামতের জন্য পরিচিত।",
                notableCases: "শাবারিমালা মামলা (ভিন্নমত), LGBTQ+ অধিকার মামলা",
                impact: "সাংবিধানিক আইনে ধর্মীয় স্বাধীনতা এবং লিঙ্গ ন্যায়বিচারের উপর আলোচনাকে শক্তিশালী করেছেন।"
            }
        }
    },
    nearbyCourts: {
        title: "কাছাকাছি আদালতগুলির তালিকা",
        descriptionLoading: "আপনার অবস্থান আনা হচ্ছে...",
        descriptionLocated: "{city} এর জন্য সিমুলেটেড আদালতের অবস্থান দেখানো হচ্ছে।",
        descriptionDefault: "তালিকা দেখতে অবস্থান সক্ষম করুন।",
        loadingText: "অবস্থান অনুমতির জন্য অপেক্ষা করা হচ্ছে...",
        errorTitle: "অবস্থান ত্রুটি",
        errorPermission: "অবস্থান অ্যাক্সেস প্রত্যাখ্যান করা হয়েছে। কাছাকাছি আদালত খুঁজে পেতে অনুগ্রহ করে আপনার ব্রাউজার সেটিংসে এটি সক্ষম করুন।",
        errorTimeout: "অবস্থান অ্যাক্সেস প্রত্যাখ্যান করা হয়েছে বা সময় শেষ হয়েছে। কাছাকাছি আদালত খুঁজে পেতে অনুগ্রহ করে আপনার ব্রাউজার সেটিংসে এটি সক্ষম করুন।",
        errorUnsupported: "আপনার ব্রাউজার জিওলোকেশন সমর্থন করে না।",
        tryAgain: "আবার চেষ্টা করুন",
        demoTitle: "প্রদর্শন বৈশিষ্ট্য",
        demoDescription: "এই বৈশিষ্ট্যটি আদালত খুঁজে বের করার অনুকরণ করতে আপনার ব্রাউজারের অবস্থান ব্যবহার করে। আমরা সনাক্ত করেছি যে আপনি সম্ভবত **{city}** এর কাছাকাছি আছেন এবং সেই এলাকার জন্য শিক্ষাগত উদ্দেশ্যে স্থানধারক আদালতের ডেটা দেখাচ্ছি।",
        noCourtsTitle: "কোনো আদালত পাওয়া যায়নি",
        noCourtsDescription: "আমরা আপনার অবস্থানের জন্য কোনো সিমুলেটেড আদালত খুঁজে পাইনি। আমাদের ডেটাবেসে বর্তমানে দিল্লি, মুম্বাই, ব্যাঙ্গালোর, চেন্নাই এবং কলকাতার মতো প্রধান শহরগুলি অন্তর্ভুক্ত রয়েছে।",
        distanceAway: "কিমি দূরে",
    },
    nyayaBot: {
        popoverTitle: "ন্যায়বট",
        popoverDescription: "আপনার এআই আইনি সহকারী",
        welcomeMessage: "নমস্কার! আমি ন্যায়বট। আজ আমি ভারতীয় আইন নিয়ে আপনাকে কীভাবে সাহায্য করতে পারি?",
        inputPlaceholder: "একটি মামলা বা আইন সম্পর্কে জিজ্ঞাসা করুন...",
        errorTitle: "একটি ত্রুটি ঘটেছে",
        errorDescription: "ন্যায়বট উত্তর দিতে সমস্যা করছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "সামগ্রিক পারফরম্যান্স",
            overallDescription: "আপনার বর্তমান দক্ষতার স্তরের একটি সারসংক্ষেপ।",
            metricsTitle: "মূল মেট্রিক্স",
            feedbackTitle: "এআই-চালিত প্রতিক্রিয়া",
            progressTitle: "সময়ের সাথে পারফরম্যান্স",
        },
        noAnalysis: "কোনো বিশ্লেষণ উপলব্ধ নেই",
        couldNotLoad: "আপনার পারফরম্যান্স ডেটা লোড করা যায়নি।",
        overallScore: "সামগ্রিক স্কোর",
        objectionAccuracy: "আপত্তি নির্ভুলতা",
        proceduralAdherence: "পদ্ধতিগত আনুগত্য",
        confidenceClarity: "আত্মবিশ্বাস ও স্পষ্টতা",
        strengths: "শক্তি",
        areasForImprovement: "উন্নতির জন্য ক্ষেত্র",
        suggestedFocus: "প্রস্তাবিত ফোকাস",
        performanceOverTimeDescription: "শেষ ১০টি সেশন থেকে আপনার সামগ্রিক স্কোর।",
        analysisFailed: "विश्लेषण ব্যর্থ হয়েছে",
        couldNotGenerate: "আপনার পারফরম্যান্স বিশ্লেষণ তৈরি করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।",
    },
    settings: {
        title: "নিয়ন্ত্রক সম্মতি ও কাঠামো",
        description: "ডেটা গোপনীয়তা, নিরাপত্তা এবং নৈতিক মানগুলির প্রতি আমাদের প্রতিশ্রুতি।",
        retentionPolicy: "ডেটা ধারণ নীতি:",
        retentionPolicyDesc: "রেকর্ডিং এবং দাখিল সহ সমস্ত ব্যবহারকারী-উত্পন্ন সামগ্রী আপনার গোপনীয়তা রক্ষার জন্য ৩০ দিন পরে স্বয়ংক্রিয়ভাবে এবং স্থায়ীভাবে মুছে ফেলা হয়।",
        bciCompliance: "বিসিআই সম্মতি:",
        bciComplianceDesc: "আমাদের মডিউল এবং বিষয়বস্তু বার কাউন্সিল অফ ইন্ডিয়া দ্বারা নির্ধারিত মানগুলি মেনে চলে, যার মধ্যে অধ্যায় II (পেশাগত আচরণ এবং শিষ্টাচারের মান) এবং অধ্যায় VI (আইনজীবীদের সম্পর্কিত নিয়ম: বিজ্ঞাপনে বিধিনিষেধ) অন্তর্ভুক্ত রয়েছে।",
        biasMitigation: "পক্ষপাত প্রশমন:",
        biasMitigationDesc: "আমরা সমস্ত জনসংখ্যার মধ্যে ন্যায্যতা এবং নিরপেক্ষতা নিশ্চিত করতে আমাদের এআই মডেলগুলিতে মাসিক পক্ষপাতিত্ব অডিট পরিচালনা করি।",
        disclaimer: "দাবিত্যাগ:",
        disclaimerDesc: "ন্যায়সহায়ক একটি শিক্ষামূলক সরঞ্জাম যা আইনি প্রশিক্ষণের পরিপূরক হিসাবে ডিজাইন করা হয়েছে। এটি লাইসেন্সপ্রাপ্ত আইনি অনুশীলন বা পরামর্শের বিকল্প নয়।",
    },
    ladyJustice: {
        title: "ন্যায়বিচারের দেবীর প্রতীক",
        description: "<strong class=\"font-semibold text-foreground\">দাঁড়িপাল্লা</strong> উভয় পক্ষের প্রমাণ এবং যুক্তির ওজন করার প্রতিনিধিত্ব করে। <strong class=\"font-semibold text-foreground\">চোখের ঠুলি</strong> বস্তুনিষ্ঠতার প্রতীক - যে ন্যায়বিচার ব্যক্তিগত পরিচয় বা মর্যাদা দ্বারা প্রভাবিত হওয়া উচিত নয়। <strong class=\"font-semibold text-foreground\">তলোয়ার</strong> আদালতের কর্তৃত্ব এবং তার সিদ্ধান্ত কার্যকর করার ক্ষমতার প্রতীক। একসাথে, তারা ন্যায্যতা, সমতা এবং আইনের শাসনের মৌলিক মূল্যবোধকে প্রতিফলিত করে।",
    }
};

// ================================= MARATHI =================================
const mrTimelineEvents: TimelineEvent[] = [
  { year: 1951, title: 'पहिली दुरुस्ती', description: 'या दुरुस्तीने अनुच्छेद १९(२) मध्ये "सार्वजनिक सुव्यवस्था," "परदेशी राज्यांशी मैत्रीपूर्ण संबंध," आणि "गुन्ह्याला प्रोत्साहन" हे भाषण आणि अभिव्यक्ती स्वातंत्र्यावर वाजवी निर्बंध घालण्यासाठी नवीन आधार म्हणून समाविष्ट करून त्यात लक्षणीय बदल केला. तसेच अनुच्छेद ३१A आणि ३१B आणि नववी अनुसूची जोडून जमीन सुधारणा कायद्यांना (जमीनदारी निर्मूलन) वैधता दिली, ज्यामुळे त्यांना न्यायिक पुनरावलोकनापासून संरक्षण मिळाले.' },
  { year: 1967, title: 'गोलकनाथ विरुद्ध पंजाब राज्य', description: 'एका ऐतिहासिक ६-५ बहुमताच्या निकालात, सर्वोच्च न्यायालयाने ठरवले की संसदेला संविधानाच्या भाग III अंतर्गत मूलभूत हक्कांमध्ये दुरुस्ती करण्याचा अधिकार नाही. न्यायालयाने घोषित केले की अनुच्छेद ३६८ अंतर्गत एक घटनात्मक दुरुस्ती अनुच्छेद १३(२) अंतर्गत एक सामान्य "कायदा" आहे, आणि म्हणूनच मूलभूत हक्क काढून घेऊ किंवा कमी करू शकत नाही. या निकालाने संसदीय अधिकारावर या हक्कांचे श्रेष्ठत्व सिद्ध केले.' },
  { year: 1973, title: 'केशवानंद भारती विरुद्ध केरळ राज्य', description: 'गोलकनाथमधील आपला निर्णय रद्द करून, १३ न्यायाधीशांच्या खंडपीठाने "मूलभूत रचना सिद्धांत" स्थापित केला. संविधानाच्या कोणत्याही भागात दुरुस्ती करण्याचा संसदेचा अधिकार कायम ठेवताना, न्यायालयाने ठरवले की हा अधिकार निरंकुश नाही आणि त्याचा "मूलभूत रचना" किंवा आराखडा बदलण्यासाठी वापर केला जाऊ शकत नाही. या ऐतिहासिक निकालाने संसदेच्या दुरुस्ती अधिकारावर एक महत्त्वपूर्ण नियंत्रण निर्माण केले, ज्यामुळे लोकशाही, संघराज्य आणि न्यायिक पुनरावलोकन सुरक्षित राहिले.' },
  { year: 1976, title: '४२वी दुरुस्ती ("मिनी-संविधान")', description: 'आणीबाणीच्या काळात लागू करण्यात आलेल्या या दुरुस्तीने संविधानात मोठे बदल केले, ज्यामुळे तिला "मिनी-संविधान" असे टोपणनाव मिळाले. यात प्रस्तावनेत "समाजवादी," "धर्मनिरपेक्ष," आणि "अखंडता" जोडले गेले, नागरिकांसाठी मूलभूत कर्तव्ये सादर केली गेली, आणि उच्च न्यायालये आणि सर्वोच्च न्यायालयाच्या न्यायिक पुनरावलोकनाच्या अधिकारात कपात केली गेली. या दुरुस्तीचा उद्देश संसदीय श्रेष्ठत्व स्थापित करणे हा होता.' },
  { year: 1978, title: '४४वी दुरुस्ती', description: 'ही दुरुस्ती ४२व्या दुरुस्तीच्या अनेक वादग्रस्त तरतुदी रद्द करण्यासाठी लागू करण्यात आली. यात सर्वोच्च न्यायालय आणि उच्च न्यायालयांचे अधिकार क्षेत्र पुनर्संचयित केले आणि राष्ट्रीय आणीबाणी घोषित करण्यासाठी "अंतर्गत अशांतता" या शब्दाऐवजी "सशस्त्र बंड" हा शब्द वापरला गेला. महत्त्वाचे म्हणजे, यात मालमत्तेचा हक्क मूलभूत हक्कांच्या यादीतून काढून टाकला, ज्यामुळे तो अनुच्छेद ३००-A अंतर्गत कायदेशीर हक्क बनला.' },
  { year: 1985, title: '५२वी दुरुस्ती (पक्षांतर विरोधी कायदा)', description: 'राजकीय पक्षांतरांना तोंड देण्यासाठी, या दुरुस्तीने संविधानात दहावी अनुसूची जोडली. यात सभागृहाच्या इतर कोणत्याही सदस्याच्या याचिकेच्या आधारावर एका विधिमंडळाच्या अध्यक्षाद्वारे पक्षांतराच्या कारणास्तव आमदारांना अपात्र ठरवण्याची प्रक्रिया निश्चित केली आहे. अध्यक्षांचा निर्णय सुरुवातीला न्यायिक पुनरावलोकनापासून मुक्त होता, जरी तो नंतर रद्द करण्यात आला.' },
  { year: 2002, title: '८६वी दुरुस्ती', description: 'या दुरुस्तीने संविधानात अनुच्छेद २१-A सादर केला, ज्यामुळे सहा ते चौदा वर्षे वयोगटातील सर्व मुलांसाठी मोफत आणि सक्तीचे शिक्षण हा मूलभूत हक्क बनला. तसेच अनुच्छेद ४५ (DPSP) मध्ये सुधारणा करून, सहा वर्षे वय पूर्ण होईपर्यंत सर्व मुलांसाठी बाल संगोपन आणि शिक्षण प्रदान करण्याचे राज्याला निर्देश दिले, आणि शैक्षणिक संधी प्रदान करण्यासाठी अनुच्छेद ५१-A अंतर्गत एक नवीन मूलभूत कर्तव्य जोडले.' },
  { year: 2019, title: 'अनुच्छेद ३७० रद्द', description: 'राष्ट्रपतींच्या आदेशानुसार, संविधानाच्या अनुच्छेद ३७० अंतर्गत जम्मू आणि काश्मीरला दिलेला विशेष दर्जा निष्क्रिय करण्यात आला. या निर्णयाने राज्याला भारतीय संघराज्यात पूर्णपणे विलीन केले, ज्यामुळे संपूर्ण भारतीय संविधान लागू झाले. त्याचबरोबर, जम्मू आणि काश्मीर राज्याचे जम्मू आणि काश्मीर आणि लडाख या दोन केंद्रशासित प्रदेशांमध्ये विभाजन करण्यात आले.' },
];

const mrConstitutionParts: ConstitutionPart[] = [
    {
        id: 'भाग I',
        title: 'संघराज्य आणि त्याचे क्षेत्र',
        articles: 'अनुच्छेद १-४',
        description: 'संघराज्याचे नाव आणि क्षेत्र, नवीन राज्यांचा प्रवेश आणि विद्यमान राज्यांची निर्मिती किंवा बदल समाविष्ट करते.',
        detailedArticles: [
            { article: 'अनुच्छेद १', description: 'भारताला, म्हणजे भारत, राज्यांचे संघराज्य म्हणून परिभाषित करते. राज्ये आणि केंद्रशासित प्रदेशांच्या क्षेत्रांचा समावेश असलेल्या भारताच्या क्षेत्राचा उल्लेख करते.' },
            { article: 'अनुच्छेद २', description: 'संसदेला संघराज्यात नवीन राज्ये दाखल करून घेण्याचा किंवा स्थापन करण्याचा अधिकार देते, जसे त्याला योग्य वाटेल तसे नियम आणि अटींवर.' },
            { article: 'अनुच्छेद ३', description: 'संसदेला नवीन राज्य तयार करण्याचा, कोणत्याही राज्याचे क्षेत्र वाढवण्याचा किंवा कमी करण्याचा, त्याच्या सीमा बदलण्याचा किंवा त्याचे नाव बदलण्याचा अधिकार देते.' },
            { article: 'अनुच्छेद ४', description: 'अनुच्छेद २ आणि ३ अंतर्गत केलेले कायदे अनुच्छेद ३६८ अंतर्गत संविधानाच्या दुरुस्ती म्हणून मानले जाणार नाहीत हे स्पष्ट करते.' }
        ]
    },
    {
        id: 'भाग II',
        title: 'नागरिकत्व',
        articles: 'अनुच्छेद ५-११',
        description: 'संविधानाच्या प्रारंभी नागरिकत्वाचे तपशील देते आणि संसदेला ते नियंत्रित करण्याचा अधिकार देते.',
        detailedArticles: [
            { article: 'अनुच्छेद ५', description: 'भारतातील अधिवासाच्या आधारावर संविधानाच्या प्रारंभी लोकांसाठी नागरिकत्व ठरवते.' },
            { article: 'अनुच्छेद ६', description: 'पाकिस्तानमधून भारतात स्थलांतरित झालेल्या व्यक्तींना नागरिकत्वाचे हक्क देते.' },
            { article: 'अनुच्छेद ७', description: 'पाकिस्तानात गेलेल्या पण नंतर भारतात परतलेल्या काही स्थलांतरितांसाठी नागरिकत्वाचे हक्क निर्दिष्ट करते.' },
            { article: 'अनुच्छेद ८', description: 'भारताबाहेर राहणाऱ्या भारतीय वंशाच्या व्यक्तींसाठी नागरिकत्वाचे हक्क प्रदान करते.' },
            { article: 'अनुच्छेद ९', description: 'जो व्यक्ती स्वेच्छेने परदेशी देशाचे नागरिकत्व घेतो तो भारताचा नागरिक राहणार नाही असे सांगते.' },
            { article: 'अनुच्छेद १०', description: 'संसदेने केलेल्या कायद्यांच्या अधीन राहून नागरिकत्वाच्या हक्कांची निरंतरता सुनिश्चित करते.' },
            { article: 'अनुच्छेद ११', description: 'नागरिकत्व मिळवणे आणि समाप्त करण्यासंबंधी कोणतीही तरतूद करण्याचा संसदेला अधिकार देते.' }
        ]
    },
    {
        id: 'भाग III',
        title: 'मूलभूत हक्क',
        articles: 'अनुच्छेद १२-३५',
        description: 'समानता, स्वातंत्र्य आणि शोषणाविरुद्ध संरक्षण यासह मूलभूत हक्कांची हमी देते.',
        detailedArticles: [
            { article: 'अनुच्छेद १२', description: '"राज्य" या शब्दाची व्याख्या भारत सरकार आणि संसद, राज्य सरकारे आणि सर्व स्थानिक किंवा इतर प्राधिकरणे यांचा समावेश करण्यासाठी करते.' },
            { article: 'अनुच्छेद १३', description: 'मूलभूत हक्कांच्या विसंगत किंवा त्यांचे अपमान करणारे कायदे रद्दबातल असतील असे घोषित करते.' },
            { article: 'अनुच्छेद १४', description: 'भारताच्या हद्दीत प्रत्येक व्यक्तीला कायद्यासमोर समानता आणि कायद्यांचे समान संरक्षण याची हमी देते.' },
            { article: 'अनुच्छेद १५', description: 'केवळ धर्म, वंश, जात, लिंग किंवा जन्मस्थानाच्या आधारावर कोणत्याही नागरिकाविरुद्ध भेदभाव करण्यापासून राज्याला प्रतिबंधित करते.' }
        ]
    },
    {
        id: 'भाग IV',
        title: 'राज्य धोरणाची निर्देशक तत्त्वे',
        articles: 'अनुच्छेद ३६-५१',
        description: 'एक सामाजिक आणि आर्थिक लोकशाही स्थापित करण्यासाठी राज्यासाठी मार्गदर्शक तत्त्वे आहेत. ही न्यायालयांद्वारे लागू केली जाऊ शकत नाहीत.',
        detailedArticles: [
            { article: 'अनुच्छेद ३६', description: 'या भागाच्या उद्देशांसाठी "राज्य" परिभाषित करते, अनुच्छेद १२ प्रमाणेच.' },
            { article: 'अनुच्छेद ३७', description: 'या भागातील तरतुदी कोणत्याही न्यायालयाद्वारे लागू केल्या जाऊ शकत नाहीत परंतु देशाच्या प्रशासनात मूलभूत आहेत असे घोषित करते.' },
            { article: 'अनुच्छेद ३८', description: 'लोकांच्या कल्याणासाठी सामाजिक सुव्यवस्था सुरक्षित करण्याचे राज्याला निर्देश देते.' },
            { article: 'अनुच्छेद ३९', description: 'राज्याने अनुसरायच्या धोरणाची काही तत्त्वे रेखांकित करते, जसे की पुरेशा उपजीविकेची साधने आणि समान कामासाठी समान वेतन.' }
        ]
    },
    {
        id: 'भाग IVA',
        title: 'मूलभूत कर्तव्ये',
        articles: 'अनुच्छेद ५१A',
        description: 'संविधानाचा आदर करणे आणि सामंजस्य वाढवणे यासारख्या नागरिकांच्या मूलभूत कर्तव्यांची गणना करते.',
        detailedArticles: [
            { article: 'अनुच्छेद ५१A', description: 'प्रत्येक नागरिकाची मूलभूत कर्तव्ये सूचीबद्ध करते, ज्यात संविधानाचे पालन करणे, स्वातंत्र्य संग्रामाच्या आदर्शांचा आदर करणे आणि पर्यावरणाचे संरक्षण करणे यांचा समावेश आहे.' }
        ]
    },
    {
        id: 'भाग V',
        title: 'संघराज्य',
        articles: 'अनुच्छेद ५२–१५१',
        description: 'राष्ट्रपती, संसद आणि सर्वोच्च न्यायालय यासह संघराज्य सरकारच्या रचना आणि अधिकारांचे वर्णन करते.',
        detailedArticles: [
            { article: 'अनुच्छेद ५२', description: 'भारताच्या राष्ट्रपती पदाची स्थापना करते.' },
            { article: 'अनुच्छेद ७२', description: 'राष्ट्रपतींना क्षमा, शिक्षा कमी करणे, शिक्षा स्थगित करणे किंवा शिक्षा बदलण्याचा अधिकार देते.' },
            { article: 'अनुच्छेद ७९', description: 'संसदेच्या घटनेसाठी तरतुदी करते, ज्यात राष्ट्रपती आणि दोन सभागृहे (लोकसभा आणि राज्यसभा) यांचा समावेश आहे.' },
            { article: 'अनुच्छेद १२४', description: 'भारताच्या सर्वोच्च न्यायालयाच्या स्थापने आणि घटनेशी संबंधित आहे.' }
        ]
    },
    {
        id: 'भाग VI',
        title: 'राज्ये',
        articles: 'अनुच्छेद १५२–२३७',
        description: 'राज्यपाल, राज्य विधानमंडळ आणि उच्च न्यायालये यासह राज्य सरकारांसाठी आराखडा रेखाटते.',
        detailedArticles: [
            { article: 'अनुच्छेद १५३', description: 'प्रत्येक राज्यासाठी राज्यपाल पदाची स्थापना करते.' },
            { article: 'अनुच्छेद १६१', description: 'राज्यपालांना क्षमा, शिक्षा कमी करणे इत्यादी देण्याचा अधिकार देते.' },
            { article: 'अनुच्छेद १६८', description: 'राज्यांमध्ये विधानमंडळांच्या घटनेसाठी तरतुदी करते.' },
            { article: 'अनुच्छेद २১৪', description: 'प्रत्येक राज्यासाठी एक उच्च न्यायालय असेल असे सांगते.' }
        ]
    },
    {
        id: 'भाग VII',
        title: 'पहिल्या अनुसूचीच्या बी अनुसूचीतील राज्ये',
        articles: 'अनुच्छेद २३८ (रद्द)',
        description: 'हा भाग १९५६ मध्ये ७व्या दुरुस्ती कायद्याने रद्द करण्यात आला, ज्याने राज्यांची पुनर्रचना केली.',
        detailedArticles: [
            { article: 'अनुच्छेद २३८', description: 'हा अनुच्छेद, जो पहिल्या अनुसूचीच्या भाग बी मधील राज्यांना भाग VI च्या तरतुदींच्या अनुप्रयोगाशी संबंधित होता, संविधान (सातवी दुरुस्ती) कायदा, १९५६ द्वारे रद्द करण्यात आला.' }
        ]
    },
    {
        id: 'भाग VIII',
        title: 'केंद्रशासित प्रदेश',
        articles: 'अनुच्छेद २३९–२४२',
        description: 'एका प्रशासकाद्वारे राष्ट्रपतीद्वारे केंद्रशासित प्रदेशांच्या प्रशासनाचा उल्लेख करते.',
        detailedArticles: [
            { article: 'अनुच्छेद २३९', description: 'एका प्रशासकाद्वारे (उपराज्यपाल किंवा मुख्य आयुक्त) काम करणार्‍या राष्ट्रपतीद्वारे केंद्रशासित प्रदेशांच्या प्रशासनाशी संबंधित आहे.' },
            { article: 'अनुच्छेद २३९AA', description: 'दिल्लीसंदर्भात विशेष तरतुदी आहेत, तिला राष्ट्रीय राजधानी क्षेत्र म्हणून स्थापित केले आहे.' }
        ]
    },
    {
        id: 'भाग IX',
        title: 'पंचायती',
        articles: 'अनुच्छेद २४३–२४३O',
        description: 'पंचायती राज संस्थांना स्थानिक स्व-शासनाचे एकक म्हणून एक घटनात्मक आधार प्रदान करते.',
        detailedArticles: [
            { article: 'अनुच्छेद २४३A', description: 'ग्रामसभेला एका राज्याच्या विधानमंडळाने प्रदान केलेल्या ग्राम स्तरावर अशा अधिकारांचा वापर करण्यास आणि अशी कार्ये करण्यास अधिकार देते.' },
            { article: 'अनुच्छेद २४३G', description: 'पंचायतींना अधिकार, अधिकार आणि जबाबदाऱ्या देते, ज्यामुळे त्यांना स्व-शासनाच्या संस्था म्हणून कार्य करण्यास सक्षम केले जाते.' }
        ]
    },
    {
        id: 'भाग IXA',
        title: 'नगरपालिका',
        articles: 'अनुच्छेद २४३P–२४३ZG',
        description: 'नगरपालिकांच्या माध्यमातून शहरी स्थानिक स्व-शासनासाठी एक आराखडा प्रदान करते.',
        detailedArticles: [
            { article: 'अनुच्छेद २४३Q', description: 'तीन प्रकारच्या नगरपालिकांच्या घटनेसाठी तरतुदी करते: एका संक्रमणकालीन क्षेत्रासाठी एक नगर पंचायत, एका लहान शहरी क्षेत्रासाठी एक नगर परिषद, आणि एका मोठ्या शहरी क्षेत्रासाठी एक महानगरपालिका.' },
            { article: 'अनुच्छेद २४३W', description: 'नगरपालिकांना आर्थिक विकास आणि सामाजिक न्यायासाठी योजना तयार करण्यासाठी अधिकार आणि जबाबदाऱ्या देते.' }
        ]
    },
    {
        id: 'भाग IXB',
        title: 'सहकारी संस्था',
        articles: 'अनुच्छेद २४३ZH–२४३ZT',
        description: 'सहकारी संस्थांच्या ίδρυση, नियमन आणि समाप्तीशी संबंधित आहे.',
        detailedArticles: [
            { article: 'अनुच्छेद २४३ZH', description: 'सहकारी संस्थांशी संबंधित विविध संज्ञा परिभाषित करते.' },
            { article: 'अनुच्छेद २४३ZJ', description: 'मंडळाचे सदस्य आणि त्याच्या पदाधिकाऱ्यांची संख्या आणि कार्यकाळ निर्दिष्ट करते.' }
        ]
    },
    {
        id: 'भाग X',
        title: 'अनुसूचित आणि आदिवासी क्षेत्रे',
        articles: 'अनुच्छेद २४४–२४४A',
        description: 'अनुसूचित क्षेत्रे आणि आदिवासी क्षेत्रांच्या प्रशासनासाठी तरतुदी आहेत.',
        detailedArticles: [
            { article: 'अनुच्छेद २४४', description: 'अनुसूचित क्षेत्रे आणि आदिवासी क्षेत्रांच्या प्रशासनासाठी तरतुदी करते, जिथे अनुक्रमे पाचवी आणि सहावी अनुसूचीच्या तरतुदी लागू होतात.' },
            { article: 'अनुच्छेद २४৪A', description: 'आसाममधील काही आदिवासी क्षेत्रे असलेला एक स्वायत्त राज्य तयार करण्यास आणि एक स्थानिक विधानमंडळ किंवा मंत्रिमंडळ तयार करण्यास परवानगी देते.' }
        ]
    },
    {
        id: 'भाग XI',
        title: 'केंद्र आणि राज्यांमधील संबंध',
        articles: 'अनुच्छेद २४५–२६३',
        description: 'केंद्र आणि राज्यांमधील कायदेविषयक, प्रशासकीय आणि आर्थिक संबंध परिभाषित करते.',
        detailedArticles: [
            { article: 'अनुच्छेद २४५', description: 'संसद आणि राज्यांच्या विधानमंडळांनी केलेल्या कायद्यांची व्याप्ती परिभाषित करते.' },
            { article: 'अनुच्छेद २५४', description: 'संसदेने केलेले कायदे आणि राज्यांच्या विधानमंडळांनी केलेले कायदे यांच्यातील विसंगती हाताळते, केंद्र कायद्याचे श्रेष्ठत्व स्थापित करते.' },
            { article: 'अनुच्छेद २६२', description: 'आंतर-राज्य नद्या किंवा नदी खोऱ्यांच्या पाण्याशी संबंधित विवादांच्या தீர்ப்புसाठी तरतुदी करते.' }
        ]
    },
    {
        id: 'भाग XII',
        title: 'वित्त, मालमत्ता, करार आणि खटले',
        articles: 'अनुच्छेद २६४–३००A',
        description: 'सरकारशी संबंधित वित्त, कर्ज, मालमत्ता, करार, हक्क आणि खटल्यांशी संबंधित बाबींचा समावेश करते.',
        detailedArticles: [
            { article: 'अनुच्छेद २६५', description: 'कायद्याच्या अधिकाराशिवाय कोणताही कर लावला किंवा गोळा केला जाणार नाही असे आदेश देते.' },
            { article: 'अनुच्छेद २८०', description: 'केंद्र आणि राज्यांमध्ये महसुलाच्या वितरणाची शिफारस करण्यासाठी एक वित्त आयोग ίδρυση करण्यासाठी तरतुदी करते.' },
            { article: 'अनुच्छेद ३००A', description: 'कोणत्याही व्यक्तीला कायद्याच्या अधिकाराशिवाय त्याच्या मालमत्तेपासून वंचित केले जाणार नाही असे सांगते. हे मूलभूत हक्कांमधून हलवले गेले होते.' }
        ]
    },
    {
        id: 'भाग XIII',
        title: 'भारताच्या हद्दीत व्यापार, वाणिज्य आणि दळणवळण',
        articles: 'अनुच्छेद ३०१–३०७',
        description: 'भारताच्या संपूर्ण हद्दीत व्यापार, वाणिज्य आणि दळणवळणाच्या स्वातंत्र्याची हमी देते.',
        detailedArticles: [
            { article: 'अनुच्छेद ३०१', description: 'भारताच्या संपूर्ण हद्दीत व्यापार, वाणिज्य आणि दळणवळणाच्या स्वातंत्र्याची हमी देते, या भागाच्या इतर तरतुदींच्या अधीन राहून.' },
            { article: 'अनुच्छेद ३०२', description: 'संसदेला सार्वजनिक हितासाठी व्यापार, वाणिज्य आणि दळणवळणावर निर्बंध घालण्याचा अधिकार देते.' }
        ]
    },
    {
        id: 'भाग XIV',
        title: 'केंद्र आणि राज्यांच्या अखत्यारीतील सेवा',
        articles: 'अनुच्छेद ३०८–३२३',
        description: 'केंद्र आणि राज्यांसाठी लोकसेवा आयोगांसह सार्वजनिक सेवांशी संबंधित आहे.',
        detailedArticles: [
            { article: 'अनुच्छेद ३११', description: 'नागरी सेवकांना αυθαίρεత बडतर्फी, తొలగింపు किंवा पदावनतिக்கு विरुद्ध संरक्षण प्रदान करते.' },
            { article: 'अनुच्छेद ३१५', description: 'केंद्रासाठी एक लोकसेवा आयोग आणि प्रत्येक राज्यासाठी एक लोकसेवा आयोग ίδρυση करण्यासाठी तरतुदी करते.' }
        ]
    },
    {
        id: 'भाग XIVA',
        title: 'न्यायाधिकरण',
        articles: 'अनुच्छेद ३২৩A–३২৩B',
        description: 'संसद आणि राज्य विधानमंडळांना विशिष्ट వివాదాల కోసం न्यायाधिकरण ίδρυση करण्याचा अधिकार देते.',
        detailedArticles: [
            { article: 'अनुच्छेद ३২৩A', description: 'संसदेला सार्वजनिक सेवांमध्ये नियुक्त केलेल्या व्यक्तींच्या भरती आणि सेवा शर्तींशी संबंधित వివాదాల தீர்ப்புसाठी तरतुदी करण्याची परवानगी देते.' },
            { article: 'अनुच्छेद ३২৩B', description: 'कर आणि परकीय चलन यासारख्या इतर बाबींसाठी न्यायाधिकरण ίδρυση करण्यासाठी योग्य विधानमंडळाला अधिकार देते.' }
        ]
    },
    {
        id: 'भाग XV',
        title: 'निवडणुका',
        articles: 'अनुच्छेद ३২৪–३२९A',
        description: 'स्वतंत्र आणि निष्पक्ष निवडणुका सुनिश्चित करण्यासाठी एक स्वतंत्र निवडणूक आयोगासाठी तरतुदी करते.',
        detailedArticles: [
            { article: 'अनुच्छेद ३২৪', description: 'एका निवडणूक आयोगात निवडणुकांचे अधीक्षण, दिग्दर्शन आणि नियंत्रण देते.' },
            { article: 'अनुच्छेद ३२६', description: 'लोकसभा आणि राज्यांच्या विधानसभांच्या निवडणुका प्रौढ मताधिकाराच्या आधारावर होण्यासाठी तरतुदी करते.' }
        ]
    },
    {
        id: 'भाग XVI',
        title: 'विशिष्ट वर्गांशी संबंधित विशेष तरतुदी',
        articles: 'अनुच्छेद ३३०–३४२',
        description: 'अनुसूचित जाती, अनुसूचित जमाती आणि अँग्लो-इंडियन्ससाठी जागांच्या आरक्षणासाठी विशेष तरतुदी आहेत.',
        detailedArticles: [
            { article: 'अनुच्छेद ३३०', description: 'लोकसभेत (लोकसभा) अनुसूचित जाती आणि अनुसूचित जमातींसाठी जागांच्या आरक्षणासाठी तरतुदी करते.' },
            { article: 'अनुच्छेद ३३८', description: 'अनुसूचित जातींच्या हितांचे रक्षण करण्यासाठी राष्ट्रीय अनुसूचित जाती आयोगाची स्थापना करते.' }
        ]
    },
    {
        id: 'भाग XVII',
        title: 'अधिकृत भाषा',
        articles: 'अनुच्छेद ३४३–३५१',
        description: 'केंद्राची अधिकृत भाषा, प्रादेशिक भाषा आणि न्यायपालिकेची भाषा निर्दिष्ट करते.',
        detailedArticles: [
            { article: 'अनुच्छेद ३४३', description: 'देवनागरी लिपीतील हिंदीला केंद्राची अधिकृत भाषा आणि संविधानाच्या प्रारंभापासून १५ वर्षांच्या कालावधीसाठी इंग्रजीला ಸಹ-अधिकृत भाषा म्हणून घोषित करते.' },
            { article: 'अनुच्छेद ३५१', description: 'केंद्राला हिंदी भाषेचा प्रसार करण्यास निर्देश देते.' }
        ]
    },
    {
        id: 'भाग XVIII',
        title: 'आणीबाणीच्या तरतुदी',
        articles: 'अनुच्छेद ३५२–३६०',
        description: 'राष्ट्रीय आणीबाणी, राज्य आणीबाणी (राष्ट्रपती राजवट) आणि आर्थिक आणीबाणीसाठी तरतुदी तपशीलवार आहेत.',
        detailedArticles: [
            { article: 'अनुच्छेद ३५२', description: 'राष्ट्रपतींना युद्ध, बाह्य आक्रमण किंवा सशस्त्र बंडाच्या आधारावर राष्ट्रीय आणीबाणी घोषित करण्याची परवानगी देते.' },
            { article: 'अनुच्छेद ३५६', description: 'घटनात्मक यंत्रणा अयशस्वी झाल्यास एका राज्यात राष्ट्रपती राजवट ಹೇರಲು राष्ट्रपतींना अधिकार देते.' },
            { article: 'अनुच्छेद ३६०', description: 'भारताची आर्थिक स्थिरता धोक्यात आल्यास आर्थिक आणीबाणी घोषित करण्यासाठी तरतुदी करते.' }
        ]
    },
    {
        id: 'भाग XIX',
        title: 'इतर',
        articles: 'अनुच्छेद ३६१–३६७',
        description: 'राष्ट्रपती आणि राज्यपालांना संरक्षण यासारख्या इतर तरतुदींचा समावेश आहे.',
        detailedArticles: [
            { article: 'अनुच्छेद ३६१', description: 'राष्ट्रपती आणि राज्यपालांना त्यांच्या பதவிக்காலத்தில் फौजदारी কার্যवाही पासून कायदेशीर संरक्षण प्रदान करते.' }
        ]
    },
    {
        id: 'भाग XX',
        title: 'संविधानाची दुरुस्ती',
        articles: 'अनुच्छेद ३६८',
        description: 'लवचिकता आणि कडकपणा यांचा समतोल साधून, संविधानात दुरुस्ती करण्याची प्रक्रिया रेखाटते.',
        detailedArticles: [
            { article: 'अनुच्छेद ३६८', description: 'संसदेला संविधानात दुरुस्ती करण्याचा अधिकार देते आणि त्यासाठी प्रक्रिया నిర్దేశిస్తుంది, ज्यासाठी विशेष बहुमताची आवश्यकता असते.' }
        ]
    },
    {
        id: 'भाग XXI',
        title: 'तात्पुरत्या, संक्रमणकालीन आणि विशेष तरतुदी',
        articles: 'अनुच्छेद ३६९–३९२',
        description: 'काही राज्यांसाठी तात्पुरत्या, संक्रमणकालीन आणि विशेष तरतुदी आहेत.',
        detailedArticles: [
            { article: 'अनुच्छेद ३७०', description: 'जम्मू आणि काश्मीरला विशेष स्वायत्त दर्जा देण्यात आला. (त्याची ಕಾರ್ಯಾಚರಣೆಯ ಸಾಮರ್ಥ్యం 2019 मध्ये बदलण्यात आली).' }
        ]
    },
    {
        id: 'भाग XXII',
        title: 'लहान शीर्षक, प्रारंभ, हिंदीमध्ये ಅಧಿಕೃತ मजकूर आणि रद्द करणे',
        articles: 'अनुच्छेद ३९३–३९५',
        description: 'संविधानाचे लहान शीर्षक, त्याची प्रारंभ तारीख आणि पूर्वीच्या कायद्यांचे रद्द करणे समाविष्ट आहे.',
        detailedArticles: [
            { article: 'अनुच्छेद ३९३', description: 'या संविधानाला "भारताचे संविधान" म्हटले जाऊ शकते असे सांगते.' },
            { article: 'अनुच्छेद ३९५', description: 'भारतीय स्वातंत्र्य कायदा, १९४७, आणि भारत सरकार कायदा, १९३५ रद्द करते.' }
        ]
    },
];

const mr: TranslationSet = {
    authPage: {
        title: 'न्यायसहायक',
    },
    authForm: {
        welcomeBack: 'पुन्हा स्वागत आहे',
        signInToContinue: 'आपल्या व्हर्च्युअल कोर्टरूममध्ये पुढे जाण्यासाठी साइन इन करा.',
        usernameLabel: 'वापरकर्तानाव',
        usernamePlaceholder: 'तुमचे_वापरकर्तानाव',
        passwordLabel: 'पासवर्ड',
        passwordPlaceholder: '••••••••',
        signInButton: 'সাইন ইন करा',
        orContinueWith: 'किंवा यासह पुढे जा',
        googleButton: 'गूगल',
        createAccount: 'एक खाते तयार करा',
        usePhoneOrGoogle: 'सुरू करण्यासाठी आपला फोन नंबर किंवा गूगल वापरा.',
        phoneLabel: 'फोन नंबर',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'OTP पाठवा',
        verifyOtpButton: 'OTP सत्यापित करा आणि साइन अप करा',
        signInTab: "সাইন ইন",
        signUpTab: "সাইন अप",
        signInFailed: "সাইন ইন अयशस्वी झाले",
        invalidCredentials: "अवैध वापरकर्तानाव किंवा पासवर्ड.",
        noAccount: "कोणतेही खाते सापडले नाही. कृपया साइन अप करा.",
        otpSent: "OTP पाठवला आहे",
        otpSentTo: "एक OTP {phone} वर पाठवला आहे.",
    },
    setupProfilePage: {
        title: 'न्यायसहायक',
    },
    setupProfileForm: {
        oneLastStep: 'एक शेवटचे पाऊल',
        createUsernamePassword: 'आपल्या खात्यासाठी एक वापरकर्तानाव आणि पासवर्ड तयार करा.',
        usernameLabel: 'वापरकर्तानाव',
        usernamePlaceholder: 'तुमचे_वापरकर्तानाव',
        passwordLabel: 'पासवर्ड',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'प्रोफाइल पूर्ण करा आणि पुढे जा',
        genderLabel: 'लिंग',
        genderPlaceholder: 'आपले लिंग निवडा',
    },
    selectLanguagePage: {
        title: 'न्यायसहायक',
    },
    languageSelectorForm: {
        selectYourLanguage: 'आपली भाषा निवडा',
        choosePreferredLanguage: 'अनुप्रयोग इंटरफेससाठी आपली पसंतीची भाषा निवडा.',
        languageLabel: 'भाषा',
        selectLanguagePlaceholder: 'एक भाषा निवडा',
        goToDashboardButton: 'डॅशबोर्डवर जा',
    },
    dashboard: {
        nav: {
            courtroom: "कोर्टरूम",
            constitutionGuide: "संविधान मार्गदर्शक",
            constitutionExplorer: "संविधान एक्सप्लोरर",
            aiPerformanceAnalytics: "AI कामगिरी विश्लेषण",
            nearbyCourts: "जवळची न्यायालये",
            courtGuide: "न्यायालय मार्गदर्शक",
            legalLegends: "कायदेशीर दिग्गज",
            settings: "सेटिंग्ज आणि अनुपालन",
        },
        toggleMenu: "मेनू टॉगल करा",
        nyayaSahayak: "न्यायसहायक",
    },
    myAccountDialog: {
        myAccount: "माझे खाते",
        manageDetails: "आपल्या खात्याचे तपशील येथे पहा आणि व्यवस्थापित करा.",
        profileTab: "प्रोफाइल",
        changePasswordTab: "पासवर्ड बदला",
        resetPasswordTab: "पासवर्ड रीसेट करा",
        uploadAvatarHint: "अपलोड करा",
        avatarUpdated: "अवतार अद्यतनित केला आहे",
        newAvatarSaved: "तुमचा नवीन अवतार जतन केला आहे.",
        invalidFile: "अवैध फाइल",
        selectValidImage: "कृपया एक वैध प्रतिमा फाइल (PNG, JPG) निवडा.",
        usernameLabel: "वापरकर्तानाव",
        phoneLabel: "फोन",
        emailLabel: "ईमेल",
        genderLabel: "लिंग",
        selectGenderPlaceholder: "लिंग निवडा",
        male: "पुरुष",
        female: "महिला",
        languageLabel: "भाषा",
        languageUpdated: "भाषा अद्यतनित केली आहे",
        languageChanged: "इंटरफेसची भाषा बदलली आहे.",
        genderUpdated: "लिंग अद्यतनित केले आहे",
        genderSaved: "तुमचे लिंग जतन केले आहे.",
        profileUpdated: "प्रोफाइल अद्यतनित केली आहे",
        detailsSaved: "तुमचे तपशील जतन केले आहेत.",
        editProfileButton: "प्रोफाइल संपादित करा",
        cancelButton: "रद्द करा",
        saveButton: "जतन करा",
        oldPasswordLabel: "जुना पासवर्ड",
        newPasswordLabel: "नवीन पासवर्ड",
        confirmPasswordLabel: "नवीन पासवर्डची पुष्टी करा",
        changePasswordButton: "पासवर्ड बदला",
        passwordChangedSuccess: "पासवर्ड यशस्वीरित्या बदलला आहे.",
        incorrectOldPassword: "चुकीचा जुना पासवर्ड.",
        error: "त्रुटी",
        couldNotFindUserData: "वापरकर्ता डेटा सापडला नाही.",
        phoneNumberLabel: "फोन नंबर",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "नवीन पासवर्ड किमान ८ अक्षरांचा असावा.",
        otpSent: "OTP पाठवला आहे",
        otpSentToPhone: "तुमच्या फोनवर एक OTP पाठवला आहे.",
        passwordResetSuccess: "पासवर्ड यशस्वीरित्या रीसेट केला आहे.",
        phoneMismatch: "फोन नंबर खात्याशी जुळत नाही.",
        couldNotReset: "पासवर्ड रीसेट करता आला नाही. कृपया पुन्हा प्रयत्न करा.",
        sendOtpButton: "OTP पाठवा",
        resetAndVerifyButton: "रीसेट करा आणि सत्यापित करा",
        signOutButton: "সাইন আউট करा",
    },
    courtroomSim: {
        title: "कोर्टरूम दृश्य",
        description: "शरीर भाषा विश्लेषणासाठी आपला थेट वेबकॅम फीड.",
        trialPaused: "खटला थांबवला आहे",
        cameraAccessDenied: "कॅमेरा प्रवेश नाकारला आहे",
        enableCamera: "हे वैशिष्ट्य वापरण्यासाठी कृपया आपल्या ब्राउझर सेटिंग्जमध्ये कॅमेरा परवानग्या सक्षम करा.",
        evidenceScreenTitle: "डिजिटल पुरावा स्क्रीन",
        evidenceScreenDescription: "येथे पुरावा पुनरावलोकन करा आणि सादर करा. संवाद साधण्यासाठी नियंत्रणे वापरा.",
        firTab: "एफआयआर",
        chargeSheetTab: "चार्जशीट",
        forensicReportTab: "फॉरेन्सिक अहवाल",
        firTitle: "प्रथम माहिती अहवाल",
        firDescription: "AI ने संभाव्य संबंधित कलमे हायलाइट केली आहेत.",
        imageEvidenceTitle: "प्रतिमा पुरावा: गुन्ह्याचे ठिकाण",
        imageEvidenceDescription: "पॅन करण्यासाठी ड्रॅग करा, झूम करण्यासाठी स्क्रोल करा.",
        videoForensicsTitle: "व्हिडिओ फॉरेन्सिक्स: सीसीटीव्ही फुटेज",
        videoForensicsDescription: "टाइमलाइनवर नेव्हिगेट करण्यासाठी स्क्रबर वापरा.",
        videoPlaceholder: "व्हिडिओ प्लेयर प्लेसहोल्डर",
        livePerformanceTitle: "थेट कामगिरी आणि नियंत्रणे",
        livePerformanceDescriptionRunning: "सिम्युलेशन चालू आहे.",
        livePerformanceDescriptionPaused: "थेट अभिप्राय मिळवण्यासाठी खटला सुरू करा.",
        voiceMetrics: "व्हॉइस मेट्रिक्स",
        bodyLanguage: "शरीर भाषा",
        goodPosture: "चांगली मुद्रा",
        slouching: "वाकणे",
        calmGestures: "शांत हावभाव",
        fidgeting: "अस्वस्थता",
        objectionAccuracy: "आक्षेप अचूकता",
        success: "यश",
        lastFailed: "शेवटच्या वेळी अयशस्वी",
        raiseObjection: "आक्षेप घ्या",
        trialNotActive: "खटला सक्रिय नाही",
        pleaseStartTrial: "आक्षेप घेण्यासाठी कृपया खटला सुरू करा.",
        cameraAccessRequired: "कॅमेरा प्रवेश आवश्यक आहे",
        grantCameraAccess: "पुढे जाण्यासाठी कृपया कॅमेरा प्रवेश द्या.",
        simulationPaused: "सिम्युलेशन थांबवले आहे.",
        endTrialButton: "खटला संपवा",
        startTrialButton: "खटला सुरू करा",
    },
    constitutionExplorer: {
        timelineTitle: "घटनात्मक टाइमलाइन",
        timelineDescription: "घटनात्मक व्याख्या कशा विकसित झाल्या आहेत हे पाहण्यासाठी स्लाइड करा किंवा एका चिन्हावर क्लिक करा.",
        viewEventForYear: "साठी इव्हेंट पहा",
        diffToolTitle: "दुरुस्ती फरक साधन",
        diffToolDescription: "दुरुस्तीद्वारे ते कसे बदलले गेले हे पाहण्यासाठी एक लेख निवडा.",
        selectArticlePlaceholder: "एक लेख निवडा...",
        amendedArticlesLabel: "दुरुस्त केलेले लेख",
        inlineViewLabel: "इनलाइन दृश्य",
        inlineComparisonTitle: "इनलाइन तुलना",
        originalTextTitle: "मूळ मजकूर",
        modifiedTextTitle: "सुधारित मजकूर",
        pleaseSelectArticle: "तुलना पाहण्यासाठी कृपया एक लेख निवडा.",
        summarizerTitle: "AI लेख सारांशक",
        summarizerDescription: "कोणत्याही घटनात्मक लेखाचा एक द्रुत, संरचित सारांश मिळवा.",
        articleNumberLabel: "लेख क्रमांक",
        articleNumberPlaceholder: "उदा., २१",
        generateSummaryButton: "सारांश तयार करा",
        anErrorOccurred: "एक त्रुटी आली",
        failedToGenerateSummary: "सारांश तयार करण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा.",
        summaryAccordionTitle: "लेख {articleNumber} सारांश",
        rightsInvolved: "संबंधित हक्क",
        keyJudgments: "मुख्य निकाल",
        amendments: "दुरुस्त्या",
        limitationsAndExceptions: "मर्यादा आणि अपवाद",
        downloadSummaryButton: "सारांश डाउनलोड करा",
        downloadInitiated: "डाउनलोड सुरू झाले",
        downloadInfo: "सारांश डेटासाठी कन्सोल तपासा. पीडीएफ निर्मिती येथे जोडली जाऊ शकते.",
        timelineEvents: mrTimelineEvents,
    },
    constitutionGuide: {
        title: 'भारतीय संविधान मार्गदर्शक',
        description: 'भारतीय संविधानाच्या भागांसाठी एक संपूर्ण मार्गदर्शक. भाग, शीर्षक किंवा लेख क्रमांकाद्वारे शोधा.',
        searchPlaceholder: "भाग शोधा, उदा., 'भाग III' किंवा 'मूलभूत हक्क'...",
        viewMore: "तपशील पाहण्यासाठी अधिक पहा",
        noPartsFound: "तुमच्या शोधाशी जुळणारे कोणतेही भाग सापडले नाहीत.",
        parts: mrConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "कोर्टरूमचे नियम आणि विनियम",
        rulesDescription: "भारतातील विविध न्यायालय स्तरांसाठी सामान्य प्रक्रिया आणि नियम.",
        districtCourtTab: "जिल्हा न्यायालय",
        highCourtTab: "उच्च न्यायालय",
        supremeCourtTab: "सर्वोच्च न्यायालय",
        filingTitle: "फायलिंग आणि दस्तऐवजीकरण",
        filingContent: "खटले एक दावा किंवा याचिका दाखल करून सुरू केले जातात, ज्यासोबत सर्व संबंधित कागदपत्रे असणे आवश्यक आहे. सर्व सादरपत्रे न्यायालयाच्या नियमांनुसार योग्यरित्या शिक्कामोर्तब, पृष्ठबद्ध आणि अनुक्रमित करणे आवश्यक आहे, जेणेकरून ते सुनावणीसाठी स्वीकारले जातील. डिजिटायझेशनच्या वाढीसह, अनेक जिल्हा न्यायालये आता नियुक्त केलेल्या पोर्टल्सद्वारे ई-फायलिंगला प्रोत्साहन देत आहेत किंवा अनिवार्य करत आहेत, ज्यामुळे प्रक्रिया सुलभ होते आणि एक डिजिटल रेकॉर्ड तयार होतो.",
        proceedingsTitle: "कार्यवाही",
        proceedingsContent: "कार्यवाही सामान्यतः राज्याच्या प्रादेशिक भाषेत चालविली जाते, तथापि इंग्रजीचा वापर देखील केला जाऊ शकतो, जे न्यायालय आणि संबंधित पक्षांच्या पसंतींवर अवलंबून असते. खटल्याचा मुख्य भाग साक्षीदारांची मुख्य तपासणी, उलटतपासणी आणि फेरतपासणी यांचा समावेश असतो, जिथे पुरावा सादर केला जातो आणि त्याला आव्हान दिले जाते. दिवाणी प्रक्रिया संहिता किंवा फौजदारी प्रक्रिया संहितेचे पालन करणे अनिवार्य आहे.",
        jurisdictionTitle: "अधिकार क्षेत्र",
        jurisdictionContent: "जिल्हा न्यायालये एका जिल्ह्यातील मूळ दिवाणी अधिकार क्षेत्राची मुख्य न्यायालये आहेत. त्यांचे अधिकार प्रादेशिक मर्यादांद्वारे परिभाषित केले जातात, म्हणजे ते त्यांच्या भौगोलिक क्षेत्रात उद्भवणारे खटले ऐकतात, आणि आर्थिक मर्यादा, जे ते न्याय करू शकणार्‍या विवादांचे आर्थिक मूल्य मर्यादित करतात. ते फौजदारी प्रक्रिया संहितेअंतर्गत गंभीर गुन्ह्यांसाठी प्राथमिक फौजदारी न्यायालये म्हणूनही काम करतात.",
        appellateJurisdictionTitle: "अपीलीय अधिकार क्षेत्र",
        appellateJurisdictionContent: "उच्च न्यायालये प्रामुख्याने अपीलीय अधिकार क्षेत्राचा वापर करतात, जिल्हा न्यायालये आणि विविध न्यायाधिकरणांसह खालच्या न्यायालयांच्या निकालांविरुद्ध अपील ऐकतात. यामुळे खटल्याच्या टप्प्यावर झालेल्या चुका सुधारण्यासाठी कायदेशीर आणि वस्तुस्थितीविषयक निष्कर्षांचे पुनरावलोकन करता येते. संविधानाच्या अनुच्छेद २२६ अंतर्गत, त्यांना मूलभूत हक्कांच्या अंमलबजावणीसाठी आणि इतर कायदेशीर उद्देशांसाठी रिट जारी करण्याचे मूळ अधिकार क्षेत्र देखील आहे.",
        lawyersConductTitle: "वकिलांचे आचरण",
        lawyersConductContent: "उच्च न्यायालयासमोर हजर होणाऱ्या वकिलांना वकील कायदा आणि भारतीय बार कौन्सिलने विहित केलेल्या कठोर आचारसंहितेचे पालन करणे आवश्यक आहे. यात ज्येष्ठ वकिलांनी परिधान केलेल्या गाऊनसारख्या विशिष्ट पोशाख कोड आवश्यकता आणि खंडपीठाला संबोधित करताना व्यावसायिक शिष्टाचार यांचा समावेश आहे. त्यांचे प्राथमिक कर्तव्य न्यायालयाप्रती आहे, ज्यामुळे युक्तिवाद सत्यतेने आणि आदराने सादर केले जातील याची खात्री होते.",
        slpTitle: "विशेष रजा याचिका (SLP)",
        slpContent: "संविधानाच्या अनुच्छेद १३६ अंतर्गत, सर्वोच्च न्यायालयाला भारतातील कोणत्याही न्यायालय किंवा न्यायाधिकरणाच्या कोणत्याही निकाल, डिक्री किंवा आदेशाविरुद्ध अपील करण्यासाठी 'विशेष रजा' मंजूर करण्याचा असाधारण विवेकाधिकार आहे. हा हक्क नाही, तर केवळ कायद्याचा महत्त्वपूर्ण प्रश्न किंवा न्यायाचा घोर विपर्यास असलेल्या प्रकरणांमध्येच मंजूर केला जाणारा एक विशेषाधिकार आहे. एक एसएलपी सर्वोच्च न्यायालयाला राष्ट्रीय महत्त्वाच्या प्रकरणांची किंवा जिथे महत्त्वपूर्ण कायदेशीर त्रुटी आहे तिथे सुनावणी करण्याची परवानगी देतो.",
        courtLanguageTitle: "न्यायालयाची भाषा",
        courtLanguageContent: "संविधानाच्या अनुच्छेद ३४८ नुसार, भारतीय सर्वोच्च न्यायालयातील सर्व कार्यवाही केवळ इंग्रजीमध्येच चालविली पाहिजे. यामुळे देशाच्या सर्वोच्च न्यायालयात एकरूपता आणि स्पष्टता सुनिश्चित होते, कारण सर्वोच्च न्यायालयाचे निकाल आणि आदेश देशभरातील इतर सर्व न्यायालयांसाठी बंधनकारक उदाहरण ठरवतात. त्यामुळे सर्व फायलिंग, तोंडी युक्तिवाद आणि लेखी सादरपत्रे इंग्रजीमध्येच असली पाहिजेत.",
        dressCodeTitle: "अधिकृत पोशाख कोड",
        dressCodeDescription: "कोर्टरूमची शिस्त राखण्यासाठी अनिवार्य पोशाख.",
        advocatesMen: "वकील (पुरुष)",
        advocatesMenDesc: "पुरुष वकिलांना काळा बटण-अप कोट, चपकन, अचकन किंवा शेरवानी, पांढरा शर्ट आणि पांढरा बँड (नेक टाय) घालणे आवश्यक आहे. या पोशाखावर न्यायालयाच्या कार्यवाहीदरम्यान काळा वकिलाचा गाऊन घातला जातो. हा औपचारिक पोशाख न्यायालयात व्यावसायिकता आणि शिस्त राखण्यासाठी भारतीय बार कौन्सिलने अनिवार्य केला आहे.",
        advocatesWomen: "वकील (महिला)",
        advocatesWomenDesc: "महिला वकिलांनी पांढरी साडी किंवा काळ्या कोटसह पांढरा सलवार-कमीझ समाविष्ट असलेल्या व्यावसायिक पोशाख कोडचे पालन करणे आवश्यक आहे. पर्यायाने, ते काळ्या पँट किंवा स्कर्टसह पांढरा शर्ट घालू शकतात. पांढरा बँड आणि काळा वकिलाचा गाऊन पोशाखाचे आवश्यक घटक आहेत, ज्यामुळे न्यायालयात एकसमान आणि प्रतिष्ठित देखावा सुनिश्चित होतो.",
        judges: "न्यायाधीश",
        judgesDesc: "भारतातील न्यायाधीश पांढऱ्या शर्ट आणि पँटवर एक औपचारिक काळा गाऊन घालतात, जो पांढऱ्या नेकबँडने पूरक असतो. हा पोशाख त्यांना वकिलांपासून वेगळे करतो आणि त्यांचे अधिकार आणि निःपक्षपातीपणाचे प्रतीक आहे. गाऊन आणि इतर घटकांची विशिष्ट रचना, ती खालची न्यायालय, उच्च न्यायालय किंवा सर्वोच्च न्यायालय असो, विशिष्ट न्यायालयाच्या परंपरेनुसार थोडी बदलू शकते.",
        lawStudents: "कायदा विद्यार्थी/इंटर्न",
        lawStudentsDesc: "औपचारिक पोशाख, सामान्यतः पांढरा शर्ट, काळी पॅन्ट आणि काळा कोट/ब्लेझर. नेकबँड सामान्यतः इंटर्नद्वारे घातला जात नाही.",
        etiquetteTitle: "कोर्टरूम शिष्टाचार आणि वर्तन",
        etiquetteDescription: "न्यायालयात व्यावसायिक वर्तनासाठी मार्गदर्शक तत्त्वे. यांचे पालन केल्याने न्यायिक प्रक्रियेबद्दल आदर दिसून येतो.",
        do: "करा",
        dont: "करू नका",
        respectTitle: "योग्य आदर दाखवा",
        respectDesc: "प्रवेश करताना आणि बाहेर पडताना नेहमी न्यायालयाला नमन करा. न्यायाधीश कोर्टरूममध्ये प्रवेश करताना किंवा बाहेर पडताना उभे रहा. न्यायालयाची प्रतिष्ठा जपण्यासाठी न्यायाधीशांना औपचारिकपणे \"युवर लॉर्डशिप/लेडीशिप\" किंवा \"युवर ऑनर\" म्हणून संबोधित करा.",
        speakClearlyTitle: "स्पष्ट आणि संयमाने बोला",
        speakClearlyDesc: "आपले युक्तिवाद स्पष्टपणे आणि मध्यम गतीने मांडा. बोलण्यासाठी आपल्या पाळीची वाट पहा आणि न्यायाधीश किंवा विरोधी वकिलाला कधीही मध्येच अडवू नका. मन वळवण्यासाठी आणि व्यावसायिक राहण्यासाठी संयम आणि स्पष्टता महत्त्वाची आहे.",
        composureTitle: "संयम राखा",
        composureDesc: "वादग्रस्त युक्तिवादांदरम्यानही शांत आणि व्यावसायिक रहा. भावनिक उद्रेक किंवा अपमानजनक वर्तन तुमची विश्वासार्हता कमी करू शकते आणि न्यायालयाद्वारे अवमानकारक मानले जाते. व्यावसायिकता सर्वोपरी आहे.",
        distractionsTitle: "व्यत्यय आणू नका",
        distractionsDesc: "कोर्टरूममध्ये कधीही मोबाईल फोन वापरू नका, खाऊ नका किंवा च्युइंग गम चघळू नका. सर्व इलेक्ट्रॉनिक उपकरणे बंद किंवा पूर्णपणे सायलेंट मोडमध्ये असणे आवश्यक आहे. कोणत्याही प्रकारचा व्यत्यय न्यायालयाच्या कार्यवाहीचा अनादर करतो.",
        addressCounselTitle: "वकिलांना थेट संबोधित करू नका",
        addressCounselDesc: "युक्तिवादांदरम्यान विरोधी वकिलांना थेट संबोधित करणे टाळा. सर्व सादरपत्रे, आक्षेप आणि टीका न्यायाधीशांना निर्देशित करणे आवश्यक आहे. यामुळे प्रक्रियात्मक सुव्यवस्था राखली जाते आणि वैयक्तिक संघर्ष टाळले जातात.",
        misleadCourtTitle: "न्यायालयाची दिशाभूल करू नका",
        misleadCourtDesc: "कधीही खोटी माहिती सादर करू नका किंवा जाणूनबुजून न्यायालयाची दिशाभूल करू नका. एका वकिलाचे प्राथमिक कर्तव्य न्यायालय आणि न्याय प्रशासनाप्रती आहे. अप्रामाणिकपणामुळे बारमधून काढून टाकण्यासह गंभीर व्यावसायिक परिणाम होऊ शकतात.",
    },
    legalLegends: {
        title: "प्रेरणादायी कायदेशीर दिग्गज",
        description: "भारताच्या न्यायिक परिदृश्याला आकार देणाऱ्या कायदेशीर विचारांच्या कथा शोधा.",
        notableCasesLabel: "उल्लेखनीय प्रकरणे",
        impactLabel: "प्रभाव",
        legends: {
            ambedkar: {
                description: "भारतीय संविधानाचे प्रमुख शिल्पकार. त्यांनी जातीय भेदभावाविरुद्ध लढा दिला आणि भारतात समानता आणि सामाजिक न्यायाचा पाया घातला.",
                notableCases: "भारतीय संविधानाचा मसुदा तयार करणे, मंदिर प्रवेश चळवळ",
                impact: "अस्पृश्यता नष्ट केली आणि मूलभूत हक्क सादर केले, भारतीय समाजात समानता सुनिश्चित केली."
            },
            khanna: {
                description: "आणीबाणीच्या काळात एडीएम जबलपूर प्रकरणात त्यांच्या शक्तिशाली असहमतीसाठी ओळखले जातात. त्यांनी नागरी स्वातंत्र्य आणि लोकशाहीसाठी धैर्याने उभे राहिले.",
                notableCases: "एडीएम जबलपूर वि. शिवकांत शुक्ला (1976)",
                impact: "त्यांची असहमती न्यायिक स्वातंत्र्याचे प्रतीक बनली आणि नंतर भारतातील मानवाधिकार न्यायशास्त्रावर प्रभाव टाकला."
            },
            faliNariman: {
                description: "भारतातील सर्वात प्रतिष्ठित घटनात्मक वकिलांपैकी एक. त्यांनी प्रमुख आंतरराष्ट्रीय लवादांमध्ये भारताचे प्रतिनिधित्व केले आणि महत्त्वाचे कायदेशीर सिद्धांत तयार केले.",
                notableCases: "गोलकनाथ प्रकरण, नर्मदा धरण प्रकरण",
                impact: "घटनात्मक व्याख्या आणि पर्यावरण हक्क बळकट केले, कायद्याच्या राज्याचे रक्षण केले."
            },
            palkhivala: {
                description: "एक কিংবদন্তী घटनात्मक तज्ञ आणि अर्थशास्त्रज्ञ. त्यांच्या courtroom वकिलीने भारताच्या लोकशाहीला आकार दिला आणि तिच्या संविधानाचे रक्षण केले.",
                notableCases: "केशवानंद भारती वि. केरळ राज्य",
                impact: "मूलभूत संरचना सिद्धांत सादर केला, ज्यामुळे संसद मुख्य घटनात्मक मूल्ये नष्ट करू शकत नाही हे सुनिश्चित झाले."
            },
            jaising: {
                description: "भारतातील आघाडीच्या मानवाधिकार आणि महिला हक्क वकील. भारताच्या पहिल्या महिला अतिरिक्त सॉलिसिटर जनरल म्हणून नियुक्त.",
                notableCases: "मेरी रॉय प्रकरण, गीता हरिहरन प्रकरण",
                impact: "वैयक्तिक कायद्यांमध्ये लैंगिक समानतेचा मार्ग मोकळा केला आणि कौटुंबिक हिंसाचार कायदा लागू करण्यास मदत केली."
            },
            sorabjee: {
                description: "एक प्रसिद्ध घटनात्मक वकील आणि माजी ऍटर्नी जनरल. त्यांनी नागरी स्वातंत्र्य आणि वृत्तपत्र स्वातंत्र्याचा पुरस्कार केला.",
                notableCases: "इंडियन एक्सप्रेस न्यूजपेपर्स प्रकरण, एस.आर. बोम्मई प्रकरण",
                impact: "अभिव्यक्ती स्वातंत्र्याचे रक्षण केले आणि भारतीय राजकारणात संघराज्यवाद बळकट केला."
            },
            jethmalani: {
                description: "एक धाडसी आणि स्पष्टवक्ता फौजदारी वकील. कायदेशीर कौशल्याने हाय-प्रोफाइल आणि वादग्रस्त प्रकरणांचा बचाव करण्यासाठी ओळखले जातात.",
                notableCases: "हर्षद मेहता प्रकरण, राजीव गांधी हत्या प्रकरण",
                impact: "कायदेशीर संरक्षणाचा हक्क बळकट केला आणि कायदेशीर सुधारणांच्या गरजेकडे राष्ट्रीय लक्ष वेधले."
            },
            iyer: {
                description: "आपल्या सामाजिकदृष्ट्या प्रगतीशील निकालांसाठी ओळखले जाणारे एक सुधारणावादी न्यायाधीश. आपल्या निकालांमधून मानवाधिकारांची व्याप्ती वाढवली.",
                notableCases: "मानेका गांधी प्रकरण, सुनील बत्रा प्रकरण",
                impact: "न्याय गरिबांच्या जवळ आणला आणि PIL ला सामान्य माणसासाठी एक शक्तिशाली कायदेशीर साधन बनवले."
            },
            bhagwati: {
                description: "भारतात जनहित याचिका (PIL) सादर केली आणि लोकप्रिय केली. त्यांच्या निकालांनी न्यायापर्यंत पोहोचण्याची व्याख्या बदलली.",
                notableCases: "हुसैनारा खातून प्रकरण, ओल्गा टेलिस प्रकरण",
                impact: "वंचितांसाठी न्याय अधिक सुलभ केला आणि उपजीविकेच्या हक्काचे रक्षण केले."
            },
            rfNariman: {
                description: "वैयक्तिक हक्कांवरील महत्त्वपूर्ण निकालांसाठी ओळखले जाणारे एक आधुनिक कायदेशीर विचारवंत आणि सर्वोच्च न्यायालयाचे न्यायाधीश.",
                notableCases: "कलम 377 चे decriminalization, तिहेरी तलाक प्रकरण",
                impact: "LGBTQ+ हक्क आणि लैंगिक समानतेला पुढे नेले, प्रगतीशील कायदेशीर मानके स्थापित केली."
            },
            venugopal: {
                description: "भारताचे माजी ऍटर्नी जनरल आणि ज्येष्ठ वकील. महत्त्वाच्या घटनात्मक चर्चांमध्ये केंद्रीय भूमिका बजावली.",
                notableCases: "अयोध्या विवाद, NJAC प्रकरण",
                impact: "न्यायिक स्वातंत्र्य जपले आणि महत्त्वपूर्ण घटनात्मक निकालांवर प्रभाव टाकला."
            },
            seth: {
                description: "भारतातील एका उच्च न्यायालयाच्या पहिल्या महिला मुख्य न्यायाधीश. कायदेशीर शिक्षण आणि लैंगिक न्यायाच्या समर्थक.",
                notableCases: "न्यायमूर्ती वर्मा समिती (2012 दिल्ली सामूहिक बलात्कारानंतर)",
                impact: "लैंगिक अत्याचाराविरोधात कठोर कायदे आणण्यास मदत केली आणि महिलांच्या सुरक्षेसाठी सुधारणांना चालना दिली."
            },
            baxi: {
                description: "एक अग्रगण्य कायदेशीर विद्वान आणि शिक्षणतज्ज्ञ. मानवाधिकार कायदा आणि सामाजिक न्यायामधील योगदानासाठी ओळखले जातात.",
                notableCases: "भोपाळ वायू दुर्घटनेभोवतीची वकिली",
                impact: "भारतीय कायदेशीर विचारात पर्यावरणीय न्याय आणि कॉर्पोरेट जबाबदारीला प्रोत्साहन दिले."
            },
            misra: {
                description: "भारताचे 45 वे सरन्यायाधीश. गोपनीयता, प्रतिष्ठा आणि घटनात्मक मूल्यांवर निकाल दिले.",
                notableCases: "गोपनीयतेचा हक्क प्रकरण, कलम 377 प्रकरण, आधार प्रकरण",
                impact: "गोपनीयतेला मूलभूत हक्क म्हणून पुन्हा पुष्टी दिली आणि डिजिटल हक्कांसाठी कायदेशीर चौकट तयार केली."
            },
            malhotra: {
                description: "बारमधून थेट सर्वोच्च न्यायालयात पदोन्नत झालेल्या पहिल्या महिला. संतुलित आणि विचारपूर्वक मतांसाठी ओळखल्या जातात.",
                notableCases: "सबरीमाला प्रकरण (असहमती), LGBTQ+ हक्क प्रकरण",
                impact: "घटनात्मक कायद्यात धार्मिक स्वातंत्र्य आणि लैंगिक न्यायावरील चर्चा बळकट केली."
            }
        }
    },
    nearbyCourts: {
        title: "जवळच्या न्यायालयांची यादी",
        descriptionLoading: "तुमचे स्थान मिळवत आहे...",
        descriptionLocated: "{city} साठी सिम्युलेटेड न्यायालयाची ठिकाणे दाखवत आहे.",
        descriptionDefault: "यादी पाहण्यासाठी स्थान सक्षम करा.",
        loadingText: "स्थान परवानगीसाठी प्रतीक्षा करत आहे...",
        errorTitle: "स्थान त्रुटी",
        errorPermission: "स्थान प्रवेश नाकारला आहे. जवळची न्यायालये शोधण्यासाठी कृपया आपल्या ब्राउझर सेटिंग्जमध्ये ते सक्षम करा.",
        errorTimeout: "स्थान प्रवेश नाकारला आहे किंवा वेळ संपली आहे. जवळची न्यायालये शोधण्यासाठी कृपया आपल्या ब्राउझर सेटिंग्जमध्ये ते सक्षम करा.",
        errorUnsupported: "तुमचा ब्राउझर जिओलोकेशनला समर्थन देत नाही.",
        tryAgain: "पुन्हा प्रयत्न करा",
        demoTitle: "प्रात्यक्षिक वैशिष्ट्य",
        demoDescription: "हे वैशिष्ट्य न्यायालये शोधण्याचे अनुकरण करण्यासाठी आपल्या ब्राउझरचे स्थान वापरते. तुम्ही **{city}** जवळ असल्याचे आम्ही ओळखले आहे आणि त्या क्षेत्रासाठी शैक्षणिक उद्देशांसाठी प्लेसहोल्डर न्यायालय डेटा दाखवत आहोत.",
        noCourtsTitle: "कोणतीही न्यायालये सापडली नाहीत",
        noCourtsDescription: "आम्ही तुमच्या स्थानासाठी कोणतीही सिम्युलेटेड न्यायालये शोधू शकलो नाही. आमच्या डेटाबेसमध्ये सध्या दिल्ली, मुंबई, बंगळूर, चेन्नई आणि कोलकाता यासारख्या प्रमुख शहरांचा समावेश आहे.",
        distanceAway: "किमी दूर",
    },
    nyayaBot: {
        popoverTitle: "न्यायबॉट",
        popoverDescription: "तुमचा एआय कायदेशीर सहायक",
        welcomeMessage: "नमस्कार! मी न्यायबॉट आहे. आज मी भारतीय कायद्यासंदर्भात तुम्हाला कशी मदत करू शकेन?",
        inputPlaceholder: "एखाद्या केस किंवा कायद्याबद्दल विचारा...",
        errorTitle: "एक त्रुटी आली",
        errorDescription: "न्यायबॉटला प्रतिसाद देण्यात अडचण येत आहे. कृपया पुन्हा प्रयत्न करा.",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "एकूण कामगिरी",
            overallDescription: "तुमच्या सध्याच्या कौशल्य पातळीचा सारांश.",
            metricsTitle: "मुख्य मेट्रिक्स",
            feedbackTitle: "एआय-चालित अभिप्राय",
            progressTitle: "कालांतराने कामगिरी",
        },
        noAnalysis: "कोणतेही विश्लेषण उपलब्ध नाही",
        couldNotLoad: "तुमचा कामगिरी डेटा लोड करता आला नाही.",
        overallScore: "एकूण गुण",
        objectionAccuracy: "आक्षेप अचूकता",
        proceduralAdherence: "प्रक्रियात्मक पालन",
        confidenceClarity: " आत्मविश्वास आणि स्पष्टता",
        strengths: "सामर्थ्ये",
        areasForImprovement: "सुधारणेसाठी क्षेत्रे",
        suggestedFocus: "सुचवलेले लक्ष",
        performanceOverTimeDescription: "मागील १० सत्रांमधील तुमचा एकूण गुण.",
        analysisFailed: "विश्लेषण अयशस्वी झाले",
        couldNotGenerate: "तुमचे कामगिरी विश्लेषण तयार करता आले नाही. कृपया नंतर पुन्हा प्रयत्न करा.",
    },
    settings: {
        title: "नियामक अनुपालन आणि आराखडा",
        description: "डेटा गोपनीयता, सुरक्षा आणि नैतिक मानकांसाठी आमची वचनबद्धता.",
        retentionPolicy: "डेटा धारणा धोरण:",
        retentionPolicyDesc: "तुमची गोपनीयता संरक्षित करण्यासाठी रेकॉर्डिंग आणि सबमिशनसह सर्व वापरकर्ता-व्युत्पन्न सामग्री ३० दिवसांनंतर स्वयंचलितपणे आणि कायमस्वरूपी हटविली जाते.",
        bciCompliance: "बीसीआय अनुपालन:",
        bciComplianceDesc: "आमचे मॉड्यूल आणि सामग्री भारतीय बार कौन्सिलने निश्चित केलेल्या मानकांचे पालन करतात, ज्यात अध्याय II (व्यावसायिक आचरण आणि शिष्टाचाराचे मानके) आणि अध्याय VI (वकिलांशी संबंधित नियम: जाहिरातीवरील निर्बंध) यांचा समावेश आहे.",
        biasMitigation: "पक्षपात कमी करणे:",
        biasMitigationDesc: "आम्ही सर्व लोकसंख्येमध्ये निष्पक्षता आणि निःपक्षपातीपणा सुनिश्चित करण्यासाठी आमच्या एआय मॉडेल्सवर मासिक पक्षपात ऑडिट करतो.",
        disclaimer: "अस्वीकरण:",
        disclaimerDesc: "न्यायसहायक हे कायदेशीर प्रशिक्षणाला पूरक म्हणून डिझाइन केलेले एक शैक्षणिक साधन आहे. हे परवानाधारक कायदेशीर सराव किंवा सल्ल्याचा पर्याय नाही.",
    },
    ladyJustice: {
        title: "न्यायदेवतेचे प्रतीक",
        description: "<strong class=\"font-semibold text-foreground\">तराजू</strong> दोन्ही बाजूंचे पुरावे आणि युक्तिवाद तोलण्याचे प्रतिनिधित्व करते. <strong class=\"font-semibold text-foreground\">डोळ्यावरील पट्टी</strong> वस्तुनिष्ठतेचे प्रतीक आहे - की न्याय वैयक्तिक ओळख किंवा स्थितीने प्रभावित होऊ नये. <strong class=\"font-semibold text-foreground\">तलवार</strong> न्यायालयाचे अधिकार आणि त्याचे निर्णय अंमलात आणण्याच्या शक्तीचे प्रतीक आहे. एकत्रितपणे, ते निष्पक्षता, समानता आणि कायद्याच्या राज्याची मूलभूत मूल्ये प्रतिबिंबित करतात.",
    }
};

// ================================= GUJARATI =================================
const guTimelineEvents: TimelineEvent[] = [
  { year: 1951, title: 'પહેલો સુધારો', description: 'આ સુધારાએ વાણી અને અભિવ્યક્તિની સ્વતંત્રતા પર વ્યાજબી નિયંત્રણો લાદવા માટે "જાહેર વ્યવસ્થા," "વિદેશી રાજ્યો સાથે મૈત્રીપૂર્ણ સંબંધો," અને "ગુના માટે ઉશ્કેરણી" જેવા નવા આધારો દાખલ કરીને અનુચ્છેદ ૧૯(૨) માં નોંધપાત્ર ફેરફાર કર્યો. તેણે અનુચ્છેદ ૩૧A અને ૩૧B અને નવમી અનુસૂચિ ઉમેરીને જમીન સુધારણા કાયદા (જમીનદારી નાબૂદી) ને પણ માન્યતા આપી, જે તેમને ન્યાયિક સમીક્ષાથી રક્ષણ આપે છે.' },
  { year: 1967, title: 'ગોલકનાથ વિરુદ્ધ પંજાબ રાજ્ય', description: 'એક સીમાચિહ્નરૂપ ૬-૫ બહુમતીના ચુકાદામાં, સુપ્રીમ કોર્ટે ઠરાવ્યું કે સંસદને બંધારણના ભાગ III હેઠળના મૂળભૂત અધિકારોમાં સુધારો કરવાની કોઈ સત્તા નથી. કોર્ટે જાહેર કર્યું કે અનુચ્છેદ ૩૬૮ હેઠળ એક બંધારણીય સુધારો અનુચ્છેદ ૧૩(૨) હેઠળ એક સામાન્ય "કાયદો" હતો, અને તેથી તે મૂળભૂત અધિકારોને છીનવી અથવા સંક્ષિપ્ત કરી શકતો નથી. આ ચુકાદાએ સંસદીય સત્તા પર આ અધિકારોની સર્વોપરિતાને સમર્થન આપ્યું.' },
  { year: 1973, title: 'કેશવાનંદ ભારતી વિરુદ્ધ કેરળ રાજ્ય', description: 'ગોલકનાથમાં પોતાના નિર્ણયને ઉલટાવીને, ૧૩-ન્યાયાધીશોની બેંચે "મૂળભૂત માળખાના સિદ્ધાંત" ની સ્થાપના કરી. બંધારણના કોઈપણ ભાગમાં સુધારો કરવાની સંસદની સત્તાને સમર્થન આપતી વખતે, કોર્ટે ઠરાવ્યું કે આ સત્તા નિરંકુશ નથી અને તેનો ઉપયોગ તેના "મૂળભૂત માળખા" અથવા માળખાને બદલવા માટે કરી શકાતો નથી. આ ઐતિહાસિક ચુકાદાએ સંસદની સુધારા સત્તા પર એક મહત્ત્વપૂર્ણ નિયંત્રણ બનાવ્યું, જે લોકશાહી, સંઘવાદ અને ન્યાયિક સમીક્ષાને સુરક્ષિત રાખે છે.' },
  { year: 1976, title: '૪૨મો સુધારો ("મિની-બંધારણ")', description: 'કટોકટી દરમિયાન ઘડવામાં આવેલો આ સુધારો, બંધારણમાં વ્યાપક ફેરફારો કર્યા, જેના કારણે તેને "મિની-બંધારણ" નું ઉપનામ મળ્યું. તેણે પ્રસ્તાવનામાં "સમાજવાદી," "બિનસાંપ્રદાયિક," અને "અખંડિતતા" ઉમેર્યું, નાગરિકો માટે મૂળભૂત ફરજો દાખલ કરી, અને ઉચ્ચ અદાલતો અને સર્વોચ્ચ અદાલતની ન્યાયિક સમીક્ષાની સત્તા ઘટાડી. આ સુધારાનો હેતુ સંસદીય સર્વોપરિતા સ્થાપિત કરવાનો હતો.' },
  { year: 1978, title: '૪૪મો સુધારો', description: 'આ સુધારો ૪૨મા સુધારાની ઘણી વિવાદાસ્પદ જોગવાઈઓને ઉલટાવવા માટે ઘડવામાં આવ્યો હતો. તેણે સર્વોચ્ચ અદાલત અને ઉચ્ચ અદાલતોના અધિકારક્ષેત્રને પુનઃસ્થાપિત કર્યું અને રાષ્ટ્રીય કટોકટી જાહેર કરવા માટે "આંતરિક અશાંતિ" શબ્દને "સશસ્ત્ર બળવો" થી બદલ્યો. મહત્ત્વપૂર્ણ રીતે, તેણે મિલકતના અધિકારને મૂળભૂત અધિકારોની સૂચિમાંથી દૂર કર્યો, તેને અનુચ્છેદ ૩૦૦-A હેઠળ કાનૂની અધિકાર બનાવ્યો.' },
  { year: 1985, title: '૫૨મો સુધારો (પક્ષપલટા વિરોધી કાયદો)', description: 'રાજકીય પક્ષપલટાનો સામનો કરવા માટે, આ સુધારાએ બંધારણમાં દસમી અનુસૂચિ ઉમેરી. તે તે પ્રક્રિયા નિર્ધારિત કરે છે જેના દ્વારા ધારાસભ્યોને ગૃહના અન્ય કોઈ સભ્યની અરજીના આધારે વિધાનસભાના અધ્યક્ષ દ્વારા પક્ષપલટાના આધારે અયોગ્ય ઠેરવી શકાય છે. અધ્યક્ષનો નિર્ણય શરૂઆતમાં ન્યાયિક સમીક્ષાથી મુક્ત હતો, જોકે તેને પાછળથી રદ કરવામાં આવ્યો હતો.' },
  { year: 2002, title: '૮૬મો સુધારો', description: 'આ સુધારાએ બંધારણમાં અનુચ્છેદ ૨૧-A દાખલ કર્યો, જે છ થી ચૌદ વર્ષની વયના તમામ બાળકો માટે મફત અને ફરજિયાત શિક્ષણને મૂળભૂત અધિકાર બનાવે છે. તેણે અનુચ્છેદ ૪૫ (DPSP) માં પણ સુધારો કર્યો, છ વર્ષની વય પૂર્ણ ન થાય ત્યાં સુધી તમામ બાળકોને બાળપણની સંભાળ અને શિક્ષણ પૂરું પાડવા રાજ્યને નિર્દેશ આપ્યો, અને શૈક્ષણિક તકો પૂરી પાડવા માટે અનુચ્છેદ ૫૧-A હેઠળ નવી મૂળભૂત ફરજ ઉમેરી.' },
  { year: 2019, title: 'અનુચ્છેદ ૩૭૦ રદ', description: 'રાષ્ટ્રપતિના આદેશ દ્વારા, બંધારણના અનુચ્છેદ ૩૭૦ હેઠળ જમ્મુ અને કાશ્મીરને આપવામાં આવેલો વિશેષ દરજ્જો નિષ્ક્રિય કરવામાં આવ્યો. આ પગલાએ રાજ્યને ભારતીય સંઘ સાથે સંપૂર્ણપણે સંકલિત કર્યું, સમગ્ર ભારતીય બંધારણને લાગુ પાડ્યું. તે જ સમયે, જમ્મુ અને કાશ્મીર રાજ્યને જમ્મુ અને કાશ્મીર અને લદ્દાખ એમ બે કેન્દ્રશાસિત પ્રદેશોમાં વિભાજિત કરવામાં આવ્યું.' },
];

const guConstitutionParts: ConstitutionPart[] = [
    {
        id: 'ભાગ I',
        title: 'સંઘ અને તેનું રાજ્યક્ષેત્ર',
        articles: 'અનુચ્છેદ ૧-૪',
        description: 'સંઘનું નામ અને રાજ્યક્ષેત્ર, નવા રાજ્યોનો પ્રવેશ અને હાલના રાજ્યોની રચના અથવા ફેરફારને આવરી લે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૧', description: 'ભારતને, એટલે કે ભારત, રાજ્યોના સંઘ તરીકે વ્યાખ્યાયિત કરે છે. રાજ્યો અને કેન્દ્રશાસિત પ્રદેશોના પ્રદેશોનો સમાવેશ કરતા ભારતના પ્રદેશનો ઉલ્લેખ કરે છે.' },
            { article: 'અનુચ્છેદ ૨', description: 'સંસદને સંઘમાં નવા રાજ્યો દાખલ કરવા અથવા સ્થાપિત કરવા માટે, જેમ તેને યોગ્ય લાગે તેવી શરતો પર સત્તા આપે છે.' },
            { article: 'અનુચ્છેદ ૩', description: 'સંસદને નવું રાજ્ય બનાવવા, કોઈપણ રાજ્યનું ક્ષેત્રફળ વધારવા કે ઘટાડવા, તેની સરહદો બદલવા કે તેનું નામ બદલવા માટે અધિકાર આપે છે.' },
            { article: 'અનુચ્છેદ ૪', description: 'અનુચ્છેદ ૨ અને ૩ હેઠળ બનાવેલા કાયદાઓને અનુચ્છેદ ૩૬૮ હેઠળ બંધારણના સુધારા તરીકે ગણવામાં આવશે નહીં તે સ્પષ્ટ કરે છે.' }
        ]
    },
    {
        id: 'ભાગ II',
        title: 'નાગરિકતા',
        articles: 'અનુચ્છેદ ૫-૧૧',
        description: 'બંધારણના પ્રારંભે નાગરિકતાની વિગતો આપે છે અને સંસદને તેને નિયંત્રિત કરવાની સત્તા આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૫', description: 'ભારતમાં રહેઠાણના આધારે બંધારણના પ્રારંભે લોકો માટે નાગરિકતા નક્કી કરે છે.' },
            { article: 'અનુચ્છેદ ૬', description: 'પાકિસ્તાનથી ભારતમાં સ્થળાંતર કરનાર વ્યક્તિઓને નાગરિકતાના અધિકારો આપે છે.' },
            { article: 'અનુચ્છેદ ૭', description: 'પાકિસ્તાનમાં ગયેલા પરંતુ પાછળથી ભારતમાં પાછા ફરેલા કેટલાક સ્થળાંતર કરનારાઓ માટે નાગરિકતાના અધિકારો નિર્દિષ્ટ કરે છે.' },
            { article: 'અનુચ્છેદ ૮', description: 'ભારત બહાર રહેતા ભારતીય મૂળના વ્યક્તિઓ માટે નાગરિકતાના અધિકારો પ્રદાન કરે છે.' },
            { article: 'અનુચ્છેદ ૯', description: 'જે વ્યક્તિ સ્વેચ્છાએ વિદેશી દેશની નાગરિકતા મેળવે છે તે ભારતનો નાગરિક રહેશે નહીં એમ જણાવે છે.' },
            { article: 'અનુચ્છેદ ૧૦', description: 'સંસદ દ્વારા બનાવેલા કાયદાઓને આધીન રહીને નાગરિકતાના હક્કોની સાતત્યતા સુનિશ્ચિત કરે છે.' },
            { article: 'અનુચ્છેદ ૧૧', description: 'નાગરિકતા મેળવવા અને સમાપ્ત કરવા સંબંધિત કોઈપણ જોગવાઈ કરવાની સંસદને સત્તા આપે છે.' }
        ]
    },
    {
        id: 'ભાગ III',
        title: 'મૂળભૂત અધિકારો',
        articles: 'અનુચ્છેદ ૧૨-૩૫',
        description: 'સમાનતા, સ્વતંત્રતા અને શોષણ સામે રક્ષણ સહિતના મૂળભૂત અધિકારોની ખાતરી આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૧૨', description: '"રાજ્ય" શબ્દની વ્યાખ્યા ભારત સરકાર અને સંસદ, રાજ્ય સરકારો અને તમામ સ્થાનિક કે અન્ય સત્તામંડળોનો સમાવેશ કરવા માટે કરે છે.' },
            { article: 'અનુચ્છેદ ૧૩', description: 'મૂળભૂત અધિકારો સાથે અસંગત અથવા તેમના અપમાનજનક કાયદાઓ રદબાતલ થશે તેવી જાહેરાત કરે છે.' },
            { article: 'અનુચ્છેદ ૧૪', description: 'ભારતના પ્રદેશમાં દરેક વ્યક્તિને કાયદા સમક્ષ સમાનતા અને કાયદાઓના સમાન રક્ષણની ખાતરી આપે છે.' },
            { article: 'અનુચ્છેદ ૧૫', description: 'ફક્ત ધર્મ, જાતિ, જ્ઞાતિ, લિંગ કે જન્મસ્થળના આધારે કોઈપણ નાગરિક સામે ભેદભાવ કરવાથી રાજ્યને પ્રતિબંધિત કરે છે.' }
        ]
    },
    {
        id: 'ભાગ IV',
        title: 'રાજ્યનીતિના માર્ગદર્શક સિદ્ધાંતો',
        articles: 'અનુચ્છેદ ૩૬-૫૧',
        description: 'એક સામાજિક અને આર્થિક લોકશાહી સ્થાપિત કરવા માટે રાજ્ય માટે માર્ગદર્શિકા ધરાવે છે. આ અદાલતો દ્વારા લાગુ કરી શકાતા નથી.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૬', description: 'આ ભાગના હેતુઓ માટે "રાજ્ય" ની વ્યાખ્યા કરે છે, અનુચ્છેદ ૧૨ જેવી જ.' },
            { article: 'અનુચ્છેદ ૩૭', description: 'જાહેર કરે છે કે આ ભાગની જોગવાઈઓ કોઈપણ અદાલત દ્વારા લાગુ કરી શકાતી નથી પરંતુ દેશના શાસનમાં મૂળભૂત છે.' },
            { article: 'અનુચ્છેદ ૩૮', description: 'લોકોના કલ્યાણ માટે સામાજિક વ્યવસ્થા સુરક્ષિત કરવા રાજ્યને નિર્દેશ આપે છે.' },
            { article: 'અનુચ્છેદ ૩૯', description: 'રાજ્ય દ્વારા અનુસરવાની નીતિના કેટલાક સિદ્ધાંતોની રૂપરેખા આપે છે, જેમ કે પર્યાપ્ત આજીવિકાના સાધનો અને સમાન કામ માટે સમાન વેતન.' }
        ]
    },
    {
        id: 'ભાગ IVA',
        title: 'મૂળભૂત ફરજો',
        articles: 'અનુચ્છેદ ૫૧A',
        description: 'બંધારણનો આદર કરવો અને સુમેળને પ્રોત્સાહન આપવા જેવી નાગરિકોની મૂળભૂત ફરજોની ગણતરી કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૫૧A', description: 'દરેક નાગરિકની મૂળભૂત ફરજોની યાદી આપે છે, જેમાં બંધારણનું પાલન કરવું, સ્વાતંત્ર્ય સંગ્રામના આદર્શોનું સન્માન કરવું અને પર્યાવરણનું રક્ષણ કરવું શામેલ છે.' }
        ]
    },
    {
        id: 'ભાગ V',
        title: 'સંઘ',
        articles: 'અનુચ્છેદ ૫૨–૧૫૧',
        description: 'રાષ્ટ્રપતિ, સંસદ અને સર્વોચ્ચ અદાલત સહિત સંઘ સરકારની રચના અને સત્તાઓનું વર્ણન કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૫૨', description: 'ભારતના રાષ્ટ્રપતિના પદની સ્થાપના કરે છે.' },
            { article: 'અનુચ્છેદ ૭૨', description: 'રાષ્ટ્રપતિને ક્ષમા, સજા ઘટાડવી, સજા મુલતવી રાખવી અથવા સજા બદલવાની સત્તા આપે છે.' },
            { article: 'અનુચ્છેદ ૭૯', description: 'સંસદની રચના માટે જોગવાઈઓ કરે છે, જેમાં રાષ્ટ્રપતિ અને બે ગૃહો (લોકસભા અને રાજ્યસભા) નો સમાવેશ થાય છે.' },
            { article: 'અનુચ્છેદ ૧૨૪', description: 'ભારતની સર્વોચ્ચ અદાલતની સ્થાપના અને રચના સાથે સંબંધિત છે.' }
        ]
    },
    {
        id: 'ભાગ VI',
        title: 'રાજ્યો',
        articles: 'અનુચ્છેદ ૧૫૨–૨૩૭',
        description: 'રાજ્યપાલ, રાજ્ય વિધાનસભા અને ઉચ્ચ અદાલતો સહિત રાજ્ય સરકારો માટે માળખાની રૂપરેખા આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૧૫૩', description: 'દરેક રાજ્ય માટે રાજ્યપાલના પદની સ્થાપના કરે છે.' },
            { article: 'અનુચ્છેદ ૧૬૧', description: 'રાજ્યપાલને ક્ષમા, સજા ઘટાડવી વગેરે આપવાની સત્તા આપે છે.' },
            { article: 'અનુચ્છેદ ૧૬૮', description: 'રાજ્યોમાં વિધાનસભાઓની રચના માટે જોગવાઈઓ કરે છે.' },
            { article: 'અનુચ્છેદ ૨૧૪', description: 'દરેક રાજ્ય માટે એક ઉચ્ચ અદાલત હોવી જોઈએ એમ જણાવે છે.' }
        ]
    },
    {
        id: 'ભાગ VII',
        title: 'પહેલી અનુસૂચિના બી અનુસૂચિમાં રાજ્યો',
        articles: 'અનુચ્છેદ ૨૩૮ (રદ)',
        description: 'આ ભાગ ૧૯૫૬ માં ૭મા સુધારા અધિનિયમ દ્વારા રદ કરવામાં આવ્યો હતો, જેણે રાજ્યોનું પુનર્ગઠન કર્યું હતું.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૩૮', description: 'આ અનુચ્છેદ, જે પહેલી અનુસૂચિના ભાગ B માં રાજ્યો માટે ભાગ VI ની જોગવાઈઓના અમલ સાથે સંબંધિત હતો, બંધારણ (સાતમો સુધારો) અધિનિયમ, ૧૯૫૬ દ્વારા રદ કરવામાં આવ્યો હતો.' }
        ]
    },
    {
        id: 'ભાગ VIII',
        title: 'કેન્દ્રશાસિત પ્રદેશો',
        articles: 'અનુચ્છેદ ૨૩૯–૨૪૨',
        description: 'એક વહીવટકર્તા દ્વારા રાષ્ટ્રપતિ દ્વારા કેન્દ્રશાસિત પ્રદેશોના વહીવટનો ઉલ્લેખ કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૩૯', description: 'એક વહીવટકર્તા (લેફ્ટનન્ટ ગવર્નર અથવા મુખ્ય કમિશનર) દ્વારા કાર્યરત રાષ્ટ્રપતિ દ્વારા કેન્દ્રશાસિત પ્રદેશોના વહીવટ સાથે સંબંધિત છે.' },
            { article: 'અનુચ્છેદ ૨૩૯AA', description: 'દિલ્હી સંબંધિત વિશેષ જોગવાઈઓ ધરાવે છે, તેને રાષ્ટ્રીય રાજધાની પ્રદેશ તરીકે સ્થાપિત કરે છે.' }
        ]
    },
    {
        id: 'ભાગ IX',
        title: 'પંચાયતો',
        articles: 'અનુચ્છેદ ૨૪૩–૨૪૩O',
        description: 'પંચાયતી રાજ સંસ્થાઓને સ્થાનિક સ્વ-શાસનના એકમો તરીકે બંધારણીય આધાર પૂરો પાડે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૪૩A', description: 'એક રાજ્યની વિધાનસભા પ્રદાન કરી શકે તેવા ગ્રામ્ય સ્તરે આવી સત્તાઓનો ઉપયોગ કરવા અને આવા કાર્યો કરવા માટે ગ્રામસભાને સત્તા આપે છે.' },
            { article: 'અનુચ્છેદ ૨૪૩G', description: 'પંચાયતોને સત્તાઓ, અધિકાર અને જવાબદારીઓ સોંપે છે, જેથી તેઓ સ્વ-શાસનની સંસ્થાઓ તરીકે કાર્ય કરી શકે.' }
        ]
    },
    {
        id: 'ભાગ IXA',
        title: 'નગરપાલિકાઓ',
        articles: 'અનુચ્છેદ ૨૪૩P–૨૪૩ZG',
        description: 'નગરપાલિકાઓ દ્વારા શહેરી સ્થાનિક સ્વ-શાસન માટે એક માળખું પૂરું પાડે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૪૩Q', description: 'ત્રણ પ્રકારની નગરપાલિકાઓની રચના માટે જોગવાઈઓ કરે છે: એક સંક્રમણશીલ વિસ્તાર માટે નગર પંચાયત, એક નાના શહેરી વિસ્તાર માટે નગરપાલિકા પરિષદ, અને એક મોટા શહેરી વિસ્તાર માટે મહાનગરપાલિકા.' },
            { article: 'અનુચ્છેદ ૨૪૩W', description: 'આર્થિક વિકાસ અને સામાજિક ન્યાય માટે યોજનાઓ તૈયાર કરવા માટે નગરપાલિકાઓને સત્તાઓ અને જવાબદારીઓ સોંપે છે.' }
        ]
    },
    {
        id: 'ભાગ IXB',
        title: 'સહકારી મંડળીઓ',
        articles: 'અનુચ્છેદ ૨૪૩ZH–૨૪૩ZT',
        description: 'સહકારી મંડળીઓના ίδρυση, નિયમન અને સમાપન સાથે સંબંધિત છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૪૩ZH', description: 'સહકારી મંડળીઓ સંબંધિત વિવિધ શબ્દોને વ્યાખ્યાયિત કરે છે.' },
            { article: 'અનુચ્છેદ ૨૪૩ZJ', description: 'બોર્ડના સભ્યો અને તેના પદાધિકારીઓની સંખ્યા અને કાર્યકાળનો ઉલ્લેખ કરે છે.' }
        ]
    },
    {
        id: 'ભાગ X',
        title: 'અનુસૂચિત અને આદિજાતિ વિસ્તારો',
        articles: 'અનુચ્છેદ ૨૪૪–૨૪૪A',
        description: 'અનુસૂચિત વિસ્તારો અને આદિજાતિ વિસ્તારોના વહીવટ માટે જોગવાઈઓ ધરાવે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૪૪', description: 'અનુસૂચિત વિસ્તારો અને આદિજાતિ વિસ્તારોના વહીવટ માટે જોગવાઈઓ કરે છે, જેમાં અનુક્રમે પાંચમી અને છઠ્ઠી અનુસૂચિની જોગવાઈઓ લાગુ પડે છે.' },
            { article: 'અનુચ્છેદ ૨૪৪A', description: 'આસામમાં કેટલાક આદિજાતિ વિસ્તારોનો સમાવેશ કરતું એક સ્વાયત્ત રાજ્ય બનાવવા અને એક સ્થાનિક વિધાનસભા કે મંત્રીમંડળ બનાવવા માટે પરવાનગી આપે છે.' }
        ]
    },
    {
        id: 'ભાગ XI',
        title: 'સંઘ અને રાજ્યો વચ્ચેના સંબંધો',
        articles: 'અનુચ્છેદ ૨૪૫–૨૬૩',
        description: 'સંઘ અને રાજ્યો વચ્ચેના કાયદાકીય, વહીવટી અને નાણાકીય સંબંધોને વ્યાખ્યાયિત કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૪૫', description: 'સંસદ અને રાજ્યોની વિધાનસભાઓ દ્વારા બનાવેલા કાયદાઓની હદ વ્યાખ્યાયિત કરે છે.' },
            { article: 'અનુચ્છેદ ૨૫૪', description: 'સંસદ દ્વારા બનાવેલા કાયદાઓ અને રાજ્યોની વિધાનસભાઓ દ્વારા બનાવેલા કાયદાઓ વચ્ચેની અસંગતતાને સંબોધે છે, સંઘ કાયદાની સર્વોપરિતા સ્થાપિત કરે છે.' },
            { article: 'અનુચ્છેદ ૨૬૨', description: 'આંતર-રાજ્ય નદીઓ કે નદી ખીણોના પાણી સંબંધિત వివాదాల தீர்ப்பு માટે જોગવાઈઓ કરે છે.' }
        ]
    },
    {
        id: 'ભાગ XII',
        title: 'નાણાં, મિલકત, કરાર અને દાવાઓ',
        articles: 'અનુચ્છેદ ૨૬૪–૩૦૦A',
        description: 'સરકાર સાથે સંકળાયેલા નાણાં, ઉધાર, મિલકત, કરાર, અધિકારો અને દાવાઓ સંબંધિત બાબતોને આવરી લે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૨૬૫', description: 'કાયદાના અધિકાર સિવાય કોઈ કર વસૂલવામાં કે એકત્રિત કરવામાં આવશે નહીં તેવો આદેશ આપે છે.' },
            { article: 'અનુચ્છેદ ૨૮૦', description: 'સંઘ અને રાજ્યો વચ્ચે આવકના વિતરણની ભલામણ કરવા માટે એક નાણાં આયોગ ίδρυση કરવા માટે જોગવાઈઓ કરે છે.' },
            { article: 'અનુચ્છેદ ૩૦૦A', description: 'કોઈપણ વ્યક્તિને કાયદાના અધિકાર સિવાય તેની મિલકતથી વંચિત કરવામાં આવશે નહીં એમ જણાવે છે. આ મૂળભૂત અધિકારોમાંથી ખસેડવામાં આવ્યું હતું.' }
        ]
    },
    {
        id: 'ભાગ XIII',
        title: 'ભારતના પ્રદેશમાં વેપાર, વાણિજ્ય અને વ્યવહાર',
        articles: 'અનુચ્છેદ ૩૦૧–૩૦૭',
        description: 'ભારતના સમગ્ર પ્રદેશમાં વેપાર, વાણિજ્ય અને વ્યવહારની સ્વતંત્રતાની ખાતરી આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૦૧', description: 'ભારતના સમગ્ર પ્રદેશમાં વેપાર, વાણિજ્ય અને વ્યવહારની સ્વતંત્રતાની ખાતરી આપે છે, આ ભાગની અન્ય જોગવાઈઓને આધીન રહીને.' },
            { article: 'અનુચ્છેદ ૩૦૨', description: 'જાહેર હિતમાં વેપાર, વાણિજ્ય અને વ્યવહાર પર નિયંત્રણો લાદવાની સંસદને સત્તા આપે છે.' }
        ]
    },
    {
        id: 'ભાગ XIV',
        title: 'સંઘ અને રાજ્યો હેઠળની સેવાઓ',
        articles: 'અનુચ્છેદ ૩૦૮–૩૨૩',
        description: 'સંઘ અને રાજ્યો માટે લોકસેવા આયોગો સહિત જાહેર સેવાઓ સાથે સંબંધિત છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૧૧', description: 'નાગરિક સેવકોને αυθαίρεత બરતરફી, తొలగింపు કે पदावनतिக்கு સામે રક્ષણ પૂરું પાડે છે.' },
            { article: 'અનુચ્છેદ ૩૧૫', description: 'સંઘ માટે એક લોકસેવા આયોગ અને દરેક રાજ્ય માટે એક લોકસેવા આયોગ ίδρυση કરવા માટે જોગવાઈઓ કરે છે.' }
        ]
    },
    {
        id: 'ભાગ XIVA',
        title: 'ટ્રિબ્યુનલો',
        articles: 'અનુચ્છેદ ૩૨૩A–૩૨૩B',
        description: 'સંસદ અને રાજ્ય વિધાનસભાઓને ચોક્કસ వివాదాల માટે ટ્રિબ્યુનલો ίδρυση કરવાની સત્તા આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૨૩A', description: 'સંસદને જાહેર સેવાઓમાં નિયુક્ત વ્યક્તિઓની ભરતી અને સેવાની શરતો સંબંધિત వివాదాల தீர்ப்பு માટે જોગવાઈઓ કરવાની પરવાનગી આપે છે.' },
            { article: 'અનુચ્છેદ ૩૨૩B', description: 'કર અને વિદેશી વિનિમય જેવી અન્ય બાબતો માટે ટ્રિબ્યુનલો ίδρυση કરવા યોગ્ય વિધાનસભાને અધિકાર આપે છે.' }
        ]
    },
    {
        id: 'ભાગ XV',
        title: 'ચૂંટણીઓ',
        articles: 'અનુચ્છેદ ૩૨૪–૩૨૯A',
        description: 'સ્વતંત્ર અને નિષ્પક્ષ ચૂંટણીઓ સુનિશ્ચિત કરવા માટે એક સ્વતંત્ર ચૂંટણી પંચ માટે જોગવાઈઓ કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૨૪', description: 'એક ચૂંટણી પંચમાં ચૂંટણીઓની દેખરેખ, નિર્દેશન અને નિયંત્રણ સોંપે છે.' },
            { article: 'અનુચ્છેદ ૩૨૬', description: 'લોકસભા અને રાજ્યોની વિધાનસભાઓની ચૂંટણીઓ પુખ્ત મતાધિકારના આધારે થવી જોઈએ તેવી જોગવાઈ કરે છે.' }
        ]
    },
    {
        id: 'ભાગ XVI',
        title: 'અમુક વર્ગો સંબંધિત વિશેષ જોગવાઈઓ',
        articles: 'અનુચ્છેદ ૩૩૦–૩૪૨',
        description: 'અનુસૂચિત જાતિઓ, અનુસૂચિત જનજાતિઓ અને એંગ્લો-ઇન્ડિયન્સ માટે બેઠકોના આરક્ષણ માટે વિશેષ જોગવાઈઓ ધરાવે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૩૦', description: 'લોકસભામાં (લોકસભા) અનુસૂચિત જાતિઓ અને અનુસૂચિત જનજાતિઓ માટે બેઠકોના આરક્ષણ માટે જોગવાઈ કરે છે.' },
            { article: 'અનુચ્છેદ ૩૩૮', description: 'અનુસૂચિત જાતિઓના હિતોનું રક્ષણ કરવા માટે રાષ્ટ્રીય અનુસૂચિત જાતિ આયોગની સ્થાપના કરે છે.' }
        ]
    },
    {
        id: 'ભાગ XVII',
        title: 'સત્તાવાર ભાષા',
        articles: 'અનુચ્છેદ ૩૪૩–૩૫૧',
        description: 'સંઘની સત્તાવાર ભાષા, પ્રાદેશિક ભાષાઓ અને ન્યાયતંત્રની ભાષાનો ઉલ્લેખ કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૪૩', description: 'દેવનાગરી લિપિમાં હિન્દીને સંઘની સત્તાવાર ભાષા અને બંધારણના પ્રારંભથી ૧૫ વર્ષના સમયગાળા માટે અંગ્રેજીને ಸಹ-સત્તાવાર ભાષા તરીકે જાહેર કરે છે.' },
            { article: 'અનુચ્છેદ ૩૫૧', description: 'સંઘને હિન્દી ભાષાના પ્રસારને પ્રોત્સાહન આપવા નિર્દેશ આપે છે.' }
        ]
    },
    {
        id: 'ભાગ XVIII',
        title: 'કટોકટીની જોગવાઈઓ',
        articles: 'અનુચ્છેદ ૩૫૨–૩૬૦',
        description: 'રાષ્ટ્રીય કટોકટી, રાજ્ય કટોકટી (રાષ્ટ્રપતિ શાસન) અને નાણાકીય કટોકટી માટેની જોગવાઈઓની વિગતો આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૫૨', description: 'રાષ્ટ્રપતિને યુદ્ધ, બાહ્ય આક્રમણ કે સશસ્ત્ર બળવાના આધારે રાષ્ટ્રીય કટોકટી જાહેર કરવાની પરવાનગી આપે છે.' },
            { article: 'અનુચ્છેદ ૩૫૬', description: 'બંધારણીય તંત્ર નિષ્ફળ જાય તો રાજ્યમાં રાષ્ટ્રપતિ શાસન ಹೇರಲು રાષ્ટ્રપતિને સત્તા આપે છે.' },
            { article: 'અનુચ્છેદ ૩૬૦', description: 'ભારતની નાણાકીય સ્થિરતા જોખમમાં હોય તો નાણાકીય કટોકટી જાહેર કરવાની જોગવાઈ કરે છે.' }
        ]
    },
    {
        id: 'ભાગ XIX',
        title: 'અન્ય',
        articles: 'અનુચ્છેદ ૩૬૧–૩૬૭',
        description: 'રાષ્ટ્રપતિ અને રાજ્યપાલોને રક્ષણ જેવી અન્ય જોગવાઈઓનો સમાવેશ કરે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૬૧', description: 'રાષ્ટ્રપતિ અને રાજ્યપાલોને તેમના பதவிக்காலத்தில் ફોજદારી কার্যवाही થી કાનૂની રક્ષણ પૂરું પાડે છે.' }
        ]
    },
    {
        id: 'ભાગ XX',
        title: 'બંધારણનો સુધારો',
        articles: 'અનુચ્છેદ ૩૬૮',
        description: 'લવચીકતા અને કઠોરતાને સંતુલિત કરીને, બંધારણમાં સુધારો કરવાની પ્રક્રિયાની રૂપરેખા આપે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૬૮', description: 'સંસદને બંધારણમાં સુધારો કરવાની સત્તા આપે છે અને તે માટે પ્રક્રિયા నిర్దేశిస్తుంది, જેના માટે વિશેષ બહુમતીની જરૂર પડે છે.' }
        ]
    },
    {
        id: 'ભાગ XXI',
        title: 'કામચલાઉ, સંક્રમણકાલીન અને વિશેષ જોગવાઈઓ',
        articles: 'અનુચ્છેદ ૩૬૯–૩૯૨',
        description: 'કેટલાક રાજ્યો માટે કામચલાઉ, સંક્રમણકાલીન અને વિશેષ જોગવાઈઓ ધરાવે છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૭૦', description: 'જમ્મુ અને કાશ્મીરને વિશેષ સ્વાયત્ત દરજ્જો આપવામાં આવ્યો. (તેની ಕಾರ್ಯಾಚರಣೆಯ ಸಾಮರ್ಥ್ಯ 2019 માં બદલવામાં આવી).' }
        ]
    },
    {
        id: 'ભાગ XXII',
        title: 'ટૂંકું શીર્ષક, પ્રારંભ, હિન્દીમાં ಅಧಿಕೃತ લખાણ અને રદ્દીકરણ',
        articles: 'અનુચ્છેદ ૩૯૩–૩૯૫',
        description: 'બંધારણનું ટૂંકું શીર્ષક, તેની પ્રારંભ તારીખ અને અગાઉના કાયદાઓનું રદ્દીકરણ શામેલ છે.',
        detailedArticles: [
            { article: 'અનુચ્છેદ ૩૯૩', description: 'આ બંધારણને "ભારતનું બંધારણ" કહી શકાય એમ જણાવે છે.' },
            { article: 'અનુચ્છેદ ૩૯૫', description: 'ભારતીય સ્વતંત્રતા અધિનિયમ, ૧૯૪૭, અને ભારત સરકાર અધિનિયમ, ૧૯૩૫ ને રદ કરે છે.' }
        ]
    },
];

const gu: TranslationSet = {
    authPage: {
        title: 'ન્યાયસહાયક',
    },
    authForm: {
        welcomeBack: 'ફરી સ્વાગત છે',
        signInToContinue: 'તમારા વર્ચ્યુઅલ કોર્ટરૂમમાં ચાલુ રાખવા માટે સાઇન ઇન કરો.',
        usernameLabel: 'વપરાશકર્તાનામ',
        usernamePlaceholder: 'તમારું_વપરાશકર્તાનામ',
        passwordLabel: 'પાસવર્ડ',
        passwordPlaceholder: '••••••••',
        signInButton: 'સાઇન ઇન કરો',
        orContinueWith: 'અથવા આની સાથે ચાલુ રાખો',
        googleButton: 'ગુગલ',
        createAccount: 'એક એકાઉન્ટ બનાવો',
        usePhoneOrGoogle: 'શરૂ કરવા માટે તમારો ફોન નંબર અથવા ગુગલનો ઉપયોગ કરો.',
        phoneLabel: 'ફોન નંબર',
        phonePlaceholder: '9876543210',
        otpLabel: 'OTP',
        otpPlaceholder: '123456',
        sendOtpButton: 'OTP મોકલો',
        verifyOtpButton: 'OTP ચકાસો અને સાઇન અપ કરો',
        signInTab: "સાઇન ઇન",
        signUpTab: "સાઇન અપ",
        signInFailed: "સાઇન ઇન નિષ્ફળ થયું",
        invalidCredentials: "અમાન્ય વપરાશકર્તાનામ અથવા પાસવર્ડ.",
        noAccount: "કોઈ એકાઉન્ટ મળ્યું નથી. કૃપા કરીને સાઇન અપ કરો.",
        otpSent: "OTP મોકલ્યો છે",
        otpSentTo: "એક OTP {phone} પર મોકલવામાં આવ્યો છે.",
    },
    setupProfilePage: {
        title: 'ન્યાયસહાયક',
    },
    setupProfileForm: {
        oneLastStep: 'એક છેલ્લું પગલું',
        createUsernamePassword: 'તમારા એકાઉન્ટ માટે એક વપરાશકર્તાનામ અને પાસવર્ડ બનાવો.',
        usernameLabel: 'વપરાશકર્તાનામ',
        usernamePlaceholder: 'તમારું_વપરાશકર્તાનામ',
        passwordLabel: 'પાસવર્ડ',
        passwordPlaceholder: '••••••••',
        completeProfileButton: 'પ્રોફાઇલ પૂર્ણ કરો અને ચાલુ રાખો',
        genderLabel: 'જાતિ',
        genderPlaceholder: 'તમારી જાતિ પસંદ કરો',
    },
    selectLanguagePage: {
        title: 'ન્યાયસહાયક',
    },
    languageSelectorForm: {
        selectYourLanguage: 'તમારી ભાષા પસંદ કરો',
        choosePreferredLanguage: 'એપ્લિકેશન ઇન્ટરફેસ માટે તમારી પસંદગીની ભાષા પસંદ કરો.',
        languageLabel: 'ભાષા',
        selectLanguagePlaceholder: 'એક ભાષા પસંદ કરો',
        goToDashboardButton: 'ડેશબોર્ડ પર જાઓ',
    },
    dashboard: {
        nav: {
            courtroom: "કોર્ટરૂમ",
            constitutionGuide: "બંધારણ માર્ગદર્શિકા",
            constitutionExplorer: "બંધારણ એક્સપ્લોરર",
            aiPerformanceAnalytics: "AI પ્રદર્શન વિશ્લેષણ",
            nearbyCourts: "નજીકની અદાલતો",
            courtGuide: "અદાલત માર્ગદર્શિકા",
            legalLegends: "કાનૂની દંતકથાઓ",
            settings: "સેટિંગ્સ અને અનુપાલન",
        },
        toggleMenu: "મેનુ ટૉગલ કરો",
        nyayaSahayak: "ન્યાયસહાયક",
    },
    myAccountDialog: {
        myAccount: "મારું એકાઉન્ટ",
        manageDetails: "તમારા એકાઉન્ટની વિગતો અહીં જુઓ અને સંચાલિત કરો.",
        profileTab: "પ્રોફાઇલ",
        changePasswordTab: "પાસવર્ડ બદલો",
        resetPasswordTab: "પાસવર્ડ રીસેટ કરો",
        uploadAvatarHint: "અપલોડ કરો",
        avatarUpdated: "અવતાર અપડેટ થયો",
        newAvatarSaved: "તમારો નવો અવતાર સાચવવામાં આવ્યો છે.",
        invalidFile: "અમાન્ય ફાઇલ",
        selectValidImage: "કૃપા કરીને માન્ય છબી ફાઇલ (PNG, JPG) પસંદ કરો.",
        usernameLabel: "વપરાશકર્તાનામ",
        phoneLabel: "ફોન",
        emailLabel: "ઇમેઇલ",
        genderLabel: "જાતિ",
        selectGenderPlaceholder: "જાતિ પસંદ કરો",
        male: "પુરુષ",
        female: "સ્ત્રી",
        languageLabel: "ભાષા",
        languageUpdated: "ભાષા અપડેટ થઈ",
        languageChanged: "ઇન્ટરફેસની ભાષા બદલવામાં આવી છે.",
        genderUpdated: "જાતિ અપડેટ થઈ",
        genderSaved: "તમારી જાતિ સાચવવામાં આવી છે.",
        profileUpdated: "પ્રોફાઇલ અપડેટ થઈ",
        detailsSaved: "તમારી વિગતો સાચવવામાં આવી છે.",
        editProfileButton: "પ્રોફાઇલ સંપાદિત કરો",
        cancelButton: "રદ કરો",
        saveButton: "સાચવો",
        oldPasswordLabel: "જૂનો પાસવર્ડ",
        newPasswordLabel: "નવો પાસવર્ડ",
        confirmPasswordLabel: "નવા પાસવર્ડની પુષ્ટિ કરો",
        changePasswordButton: "પાસવર્ડ બદલો",
        passwordChangedSuccess: "પાસવર્ડ સફળતાપૂર્વક બદલવામાં આવ્યો છે.",
        incorrectOldPassword: "ખોટો જૂનો પાસવર્ડ.",
        error: "ભૂલ",
        couldNotFindUserData: "વપરાશકર્તા ડેટા મળી શક્યો નથી.",
        phoneNumberLabel: "ફોન નંબર",
        otpLabel: "OTP",
        otpPlaceholder: "123456",
        newPasswordPlaceholder: "નવો પાસવર્ડ ઓછામાં ઓછો ૮ અક્ષરોનો હોવો જોઈએ.",
        otpSent: "OTP મોકલ્યો છે",
        otpSentToPhone: "તમારા ફોન પર એક OTP મોકલવામાં આવ્યો છે.",
        passwordResetSuccess: "પાસવર્ડ સફળતાપૂર્વક રીસેટ કરવામાં આવ્યો છે.",
        phoneMismatch: "ફોન નંબર એકાઉન્ટ સાથે મેળ ખાતો નથી.",
        couldNotReset: "પાસવર્ડ રીસેટ કરી શકાયો નથી. કૃપા કરીને ફરી પ્રયાસ કરો.",
        sendOtpButton: "OTP મોકલો",
        resetAndVerifyButton: "રીસેટ કરો અને ચકાસો",
        signOutButton: "સાઇન આઉટ કરો",
    },
    courtroomSim: {
        title: "કોર્ટરૂમ દૃશ્ય",
        description: "શરીર ભાષા વિશ્લેષણ માટે તમારો લાઇવ વેબકેમ ફીડ.",
        trialPaused: "ટ્રાયલ અટકાવવામાં આવ્યું છે",
        cameraAccessDenied: "કેમેરા ઍક્સેસ નકારવામાં આવ્યો",
        enableCamera: "આ સુવિધાનો ઉપયોગ કરવા માટે કૃપા કરીને તમારા બ્રાઉઝર સેટિંગ્સમાં કેમેરા પરવાનગીઓ સક્ષમ કરો.",
        evidenceScreenTitle: "ડિજિટલ પુરાવા સ્ક્રીન",
        evidenceScreenDescription: "અહીં પુરાવાની સમીક્ષા કરો અને રજૂ કરો. ક્રિયાપ્રતિક્રિયા કરવા માટે નિયંત્રણોનો ઉપયોગ કરો.",
        firTab: "FIR",
        chargeSheetTab: "ચાર્જશીટ",
        forensicReportTab: "ફોરેન્સિક રિપોર્ટ",
        firTitle: "પ્રથમ માહિતી અહેવાલ",
        firDescription: "AI એ સંભવિત સંબંધિત કલમોને હાઇલાઇટ કરી છે.",
        imageEvidenceTitle: "છબી પુરાવો: ગુનાનું સ્થળ",
        imageEvidenceDescription: "પાન કરવા માટે ખેંચો, ઝૂમ કરવા માટે સ્ક્રોલ કરો.",
        videoForensicsTitle: "વિડિઓ ફોરેન્સિક્સ: સીસીટીવી ફૂટેજ",
        videoForensicsDescription: "ટાઇમલાઇન પર નેવિગેટ કરવા માટે સ્ક્રબરનો ઉપયોગ કરો.",
        videoPlaceholder: "વિડિઓ પ્લેયર પ્લેસહોલ્ડર",
        livePerformanceTitle: "લાઇવ પ્રદર્શન અને નિયંત્રણો",
        livePerformanceDescriptionRunning: "સિમ્યુલેશન ચાલી રહ્યું છે.",
        livePerformanceDescriptionPaused: "લાઇવ પ્રતિસાદ મેળવવા માટે ટ્રાયલ શરૂ કરો.",
        voiceMetrics: "અવાજ મેટ્રિક્સ",
        bodyLanguage: "શરીર ભાષા",
        goodPosture: "સારી મુદ્રા",
        slouching: "વાંકા વળવું",
        calmGestures: "શાંત હાવભાવ",
        fidgeting: "ચંચળતા",
        objectionAccuracy: "આપત્તિની ચોકસાઈ",
        success: "સફળતા",
        lastFailed: "છેલ્લે નિષ્ફળ",
        raiseObjection: "આપત્તિ ઉઠાવો",
        trialNotActive: "ટ્રાયલ સક્રિય નથી",
        pleaseStartTrial: "આપત્તિ ઉઠાવવા માટે કૃપા કરીને ટ્રાયલ શરૂ કરો.",
        cameraAccessRequired: "કેમેરા ઍક્સેસ જરૂરી છે",
        grantCameraAccess: "આગળ વધવા માટે કૃપા કરીને કેમેરા ઍક્સેસ આપો.",
        simulationPaused: "સિમ્યુલેશન અટકાવવામાં આવ્યું છે.",
        endTrialButton: "ટ્રાયલ સમાપ્ત કરો",
        startTrialButton: "ટ્રાયલ શરૂ કરો",
    },
    constitutionExplorer: {
        timelineTitle: "બંધારણીય સમયરેખા",
        timelineDescription: "બંધારણીય અર્થઘટન કેવી રીતે વિકસિત થયા છે તે જોવા માટે સ્લાઇડ કરો અથવા આઇકોન પર ક્લિક કરો.",
        viewEventForYear: "માટે ઇવેન્ટ જુઓ",
        diffToolTitle: "સુધારા તફાવત સાધન",
        diffToolDescription: "સુધારા દ્વારા તે કેવી રીતે બદલાયું તે જોવા માટે એક લેખ પસંદ કરો.",
        selectArticlePlaceholder: "એક લેખ પસંદ કરો...",
        amendedArticlesLabel: "સુધારેલા લેખો",
        inlineViewLabel: "ઇનલાઇન દૃશ્ય",
        inlineComparisonTitle: "ઇનલાઇન સરખામણી",
        originalTextTitle: "મૂળ લખાણ",
        modifiedTextTitle: "સુધારેલું લખાણ",
        pleaseSelectArticle: "સરખામણી જોવા માટે કૃપા કરીને એક લેખ પસંદ કરો.",
        summarizerTitle: "AI લેખ સારાંશકાર",
        summarizerDescription: "કોઈપણ બંધારણીય લેખનો ઝડપી, સંરચિત સારાંશ મેળવો.",
        articleNumberLabel: "લેખ નંબર",
        articleNumberPlaceholder: "દા.ત., ૨૧",
        generateSummaryButton: "સારાંશ બનાવો",
        anErrorOccurred: "એક ભૂલ આવી",
        failedToGenerateSummary: "સારાંશ બનાવવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો.",
        summaryAccordionTitle: "લેખ {articleNumber} સારાંશ",
        rightsInvolved: "સંકળાયેલા અધિકારો",
        keyJudgments: "મુખ્ય ચુકાદાઓ",
        amendments: "સુધારા",
        limitationsAndExceptions: "મર્યાદાઓ અને અપવાદો",
        downloadSummaryButton: "સારાંશ ડાઉનલોડ કરો",
        downloadInitiated: "ડાઉનલોડ શરૂ થયું",
        downloadInfo: "સારાંશ ડેટા માટે કન્સોલ તપાસો. પીડીએફ જનરેશન અહીં જોડી શકાય છે.",
        timelineEvents: guTimelineEvents,
    },
    constitutionGuide: {
        title: 'ભારતીય બંધારણ માર્ગદર્શિકા',
        description: 'ભારતીય બંધારણના ભાગો માટે સંપૂર્ણ માર્ગદર્શિકા. ભાગ, શીર્ષક અથવા લેખ નંબર દ્વારા શોધો.',
        searchPlaceholder: "ભાગો શોધો, દા.ત., 'ભાગ III' અથવા 'મૂળભૂત અધિકારો'...",
        viewMore: "વિગતો જોવા માટે વધુ જુઓ",
        noPartsFound: "તમારી શોધ સાથે મેળ ખાતા કોઈ ભાગો મળ્યા નથી.",
        parts: guConstitutionParts,
    },
    courtGuide: {
        rulesTitle: "કોર્ટરૂમના નિયમો અને વિનિયમો",
        rulesDescription: "ભારતમાં વિવિધ અદાલત સ્તરો માટે સામાન્ય પ્રક્રિયાઓ અને નિયમો.",
        districtCourtTab: "જિલ્લા અદાલત",
        highCourtTab: "ઉચ્ચ અદાલત",
        supremeCourtTab: "સર્વોચ્ચ અદાલત",
        filingTitle: "ફાઇલિંગ અને દસ્તાવેજીકરણ",
        filingContent: "કેસ એક ફરિયાદ અથવા અરજી દાખલ કરીને શરૂ કરવામાં આવે છે, જેની સાથે તમામ સંબંધિત દસ્તાવેજો હોવા જોઈએ. તમામ રજૂઆતો અદાલતના નિયમો અનુસાર યોગ્ય રીતે સ્ટેમ્પ, પૃષ્ઠાંકિત અને અનુક્રમિત હોવી જોઈએ, જેથી તે સુનાવણી માટે સ્વીકારવામાં આવે. ડિજિટાઇઝેશનના ઉદય સાથે, ઘણી જિલ્લા અદાલતો હવે નિયુક્ત પોર્ટલ દ્વારા ઇ-ફાઇલિંગને પ્રોત્સાહિત કરી રહી છે અથવા ફરજિયાત બનાવી રહી છે, જે પ્રક્રિયાને સરળ બનાવે છે અને ડિજિટલ રેકોર્ડ બનાવે છે.",
        proceedingsTitle: "કાર્યવાહી",
        proceedingsContent: "કાર્યવાહી સામાન્ય રીતે રાજ્યની પ્રાદેશિક ભાષામાં હાથ ધરવામાં આવે છે, જોકે અંગ્રેજીનો પણ ઉપયોગ કરી શકાય છે, જે અદાલત અને સંબંધિત પક્ષોની પસંદગીઓ પર આધાર રાખે છે. કેસનો મુખ્ય ભાગ સાક્ષીઓની મુખ્ય તપાસ, ઉલટતપાસ અને પુનઃતપાસનો સમાવેશ કરે છે, જ્યાં પુરાવા રજૂ કરવામાં આવે છે અને પડકારવામાં આવે છે. સિવિલ પ્રોસિજર કોડ અથવા ક્રિમિનલ પ્રોસિજર કોડનું પાલન કરવું ફરજિયાત છે.",
        jurisdictionTitle: "અધિકારક્ષેત્ર",
        jurisdictionContent: "જિલ્લા અદાલતો એક જિલ્લામાં મૂળ સિવિલ અધિકારક્ષેત્રની મુખ્ય અદાલતો છે. તેમની સત્તા પ્રાદેશિક મર્યાદાઓ દ્વારા વ્યાખ્યાયિત કરવામાં આવે છે, જેનો અર્થ છે કે તેઓ તેમના ભૌગોલિક વિસ્તારમાં ઉદ્ભવતા કેસોની સુનાવણી કરે છે, અને આર્થિક મર્યાદાઓ, જે તેઓ ન્યાય કરી શકે તેવા વિવાદોના નાણાકીય મૂલ્યને મર્યાદિત કરે છે. તેઓ ક્રિમિનલ પ્રોસિજર કોડ હેઠળ ગંભીર ગુનાઓ માટે પ્રાથમિક ફોજદારી અદાલતો તરીકે પણ સેવા આપે છે.",
        appellateJurisdictionTitle: "અપીલ અધિકારક્ષેત્ર",
        appellateJurisdictionContent: "ઉચ્ચ અદાલતો મુખ્યત્વે અપીલ અધિકારક્ષેત્રનો ઉપયોગ કરે છે, જિલ્લા અદાલતો અને વિવિધ ટ્રિબ્યુનલો સહિત નીચલી અદાલતોના ચુકાદાઓ સામે અપીલની સુનાવણી કરે છે. આ કેસના તબક્કે થયેલી ભૂલોને સુધારવા માટે કાનૂની અને વાસ્તવિક તારણોની સમીક્ષા કરવાની મંજૂરી આપે છે. બંધારણના અનુચ્છેદ ૨૨૬ હેઠળ, તેમની પાસે મૂળભૂત અધિકારોના અમલ માટે અને અન્ય કાનૂની હેતુઓ માટે રિટ જારી કરવાનું મૂળ અધિકારક્ષેત્ર પણ છે.",
        lawyersConductTitle: "વકીલોનું આચરણ",
        lawyersConductContent: "ઉચ્ચ અદાલત સમક્ષ હાજર થતા વકીલોએ વકીલ અધિનિયમ અને ભારતીય બાર કાઉન્સિલ દ્વારા નિર્ધારિત કડક આચારસંહિતાનું પાલન કરવું આવશ્યક છે. આમાં વરિષ્ઠ વકીલો દ્વારા પહેરવામાં આવતા ગાઉન જેવી ચોક્કસ ડ્રેસ કોડની આવશ્યકતાઓ અને બેન્ચને સંબોધતી વખતે વ્યાવસાયિક શિષ્ટાચારનો સમાવેશ થાય છે. તેમની પ્રાથમિક ફરજ અદાલત પ્રત્યે છે, જેથી દલીલો સત્યતાપૂર્વક અને આદરપૂર્વક રજૂ કરવામાં આવે.",
        slpTitle: "ખાસ રજા અરજીઓ (SLP)",
        slpContent: "બંધારણના અનુચ્છેદ ૧૩૬ હેઠળ, સર્વોચ્ચ અદાલતને ભારતના કોઈપણ અદાલત કે ટ્રિબ્યુનલના કોઈપણ ચુકાદા, હુકમનામા કે આદેશ સામે અપીલ કરવા માટે 'ખાસ રજા' મંજૂર કરવાની અસાધારણ વિવેકાધીન સત્તા છે. આ અધિકાર નથી, પરંતુ માત્ર કાયદાના નોંધપાત્ર પ્રશ્ન અથવા ન્યાયની ઘોર ભૂલવાળા કેસોમાં જ મંજૂર કરવામાં આવતી એક વિશેષ સુવિધા છે. એક SLP સર્વોચ્ચ અદાલતને રાષ્ટ્રીય મહત્ત્વના કેસો અથવા જ્યાં નોંધપાત્ર કાનૂની ભૂલ હોય ત્યાં સુનાવણી કરવાની મંજૂરી આપે છે.",
        courtLanguageTitle: "અદાલતની ભાષા",
        courtLanguageContent: "બંધારણના અનુચ્છેદ ૩૪૮ મુજબ, ભારતીય સર્વોચ્ચ અદાલતમાં તમામ કાર્યવાહી ફક્ત અંગ્રેજીમાં જ હાથ ધરવામાં આવવી જોઈએ. આ દેશની સર્વોચ્ચ અદાલતમાં એકરૂપતા અને સ્પષ્ટતા સુનિશ્ચિત કરે છે, કારણ કે સર્વોચ્ચ અદાલતના ચુકાદાઓ અને આદેશો દેશભરની અન્ય તમામ અદાલતો માટે બંધનકર્તા ઉદાહરણો સ્થાપિત કરે છે. તેથી તમામ ફાઇલિંગ, મૌખિક દલીલો અને લેખિત રજૂઆતો અંગ્રેજીમાં હોવી જોઈએ.",
        dressCodeTitle: "અધિકૃત ડ્રેસ કોડ",
        dressCodeDescription: "કોર્ટરૂમની શિસ્ત જાળવવા માટે ફરજિયાત પોશાક.",
        advocatesMen: "વકીલો (પુરુષો)",
        advocatesMenDesc: "પુરુષ વકીલોએ કાળો બટન-અપ કોટ, ચપકન, અચકન અથવા શેરવાની, સફેદ શર્ટ અને સફેદ બેન્ડ (નેકટાઇ) પહેરવો જરૂરી છે. આ પોશાક પર કોર્ટની કાર્યવાહી દરમિયાન કાળો વકીલનો ગાઉન પહેરવામાં આવે છે. આ ઔપચારિક પોશાક કોર્ટમાં વ્યાવસાયિકતા અને શિસ્ત જાળવવા માટે ભારતીય બાર કાઉન્સિલ દ્વારા ફરજિયાત કરવામાં આવ્યો છે.",
        advocatesWomen: "વકીલો (સ્ત્રીઓ)",
        advocatesWomenDesc: "સ્ત્રી વકીલોએ સફેદ સાડી અથવા કાળા કોટ સાથે સફેદ સલવાર-કમીઝ સહિતના વ્યાવસાયિક ડ્રેસ કોડનું પાલન કરવું આવશ્યક છે. વૈકલ્પિક રીતે, તેઓ કાળા ટ્રાઉઝર અથવા સ્કર્ટ સાથે સફેદ શર્ટ પહેરી શકે છે. સફેદ બેન્ડ અને કાળો વકીલનો ગાઉન પોશાકના આવશ્યક ઘટકો છે, જે કોર્ટમાં એકસમાન અને ગૌરવપૂર્ણ દેખાવ સુનિશ્ચિત કરે છે.",
        judges: "ન્યાયાધીશો",
        judgesDesc: "ભારતમાં ન્યાયાધીશો સફેદ શર્ટ અને ટ્રાઉઝર પર એક ઔપચારિક કાળો ગાઉન પહેરે છે, જે સફેદ નેકબેન્ડ દ્વારા પૂરક હોય છે. આ પોશાક તેમને વકીલોથી અલગ પાડે છે અને તેમની સત્તા અને નિષ્પક્ષતાનું પ્રતીક છે. ગાઉન અને અન્ય તત્વોની ચોક્કસ ડિઝાઇન, તે નીચલી અદાલત, ઉચ્ચ અદાલત કે સર્વોચ્ચ અદાલત હોય, ચોક્કસ અદાલતની પરંપરાઓના આધારે થોડી અલગ હોઈ શકે છે.",
        lawStudents: "કાયદાના વિદ્યાર્થીઓ/ઇન્ટર્ન",
        lawStudentsDesc: "ઔપચારિક પોશાક, સામાન્ય રીતે સફેદ શર્ટ, કાળા ટ્રાઉઝર અને કાળો કોટ/બ્લેઝર. નેકબેન્ડ સામાન્ય રીતે ઇન્ટર્ન દ્વારા પહેરવામાં આવતો નથી.",
        etiquetteTitle: "કોર્ટરૂમ શિષ્ટાચાર અને વર્તન",
        etiquetteDescription: "અદાલતની અંદર વ્યાવસાયિક આચરણ માટે માર્ગદર્શિકા. આનું પાલન કરવાથી ન્યાયિક પ્રક્રિયા પ્રત્યે આદર પ્રદર્શિત થાય છે.",
        do: "કરો",
        dont: "ન કરો",
        respectTitle: "યોગ્ય આદર બતાવો",
        respectDesc: "પ્રવેશ કરતી વખતે અને બહાર નીકળતી વખતે હંમેશા અદાલતને નમન કરો. જ્યારે ન્યાયાધીશો કોર્ટરૂમમાં પ્રવેશ કરે કે બહાર નીકળે ત્યારે ઊભા રહો. અદાલતની ગરિમા જાળવવા માટે ન્યાયાધીશને ઔપચારિક રીતે \"યોર લોર્ડશિપ/લેડીશિપ\" અથવા \"યોર ઓનર\" તરીકે સંબોધન કરો.",
        speakClearlyTitle: "સ્પષ્ટ અને ધીરજપૂર્વક બોલો",
        speakClearlyDesc: "તમારી દલીલો સ્પષ્ટ અને મધ્યમ ગતિએ વ્યક્ત કરો. બોલવા માટે તમારા વારાની રાહ જુઓ અને ન્યાયાધીશ કે વિરોધી વકીલને ક્યારેય વચ્ચે ન રોકો. મનાવવા અને વ્યાવસાયિક રહેવા માટે ધીરજ અને સ્પષ્ટતા મુખ્ય છે.",
        composureTitle: "સંયમ જાળવો",
        composureDesc: "વિવાદાસ્પદ દલીલો દરમિયાન પણ શાંત અને વ્યાવસાયિક રહો. ભાવનાત્મક વિસ્ફોટો કે અપમાનજનક વર્તન તમારી વિશ્વસનીયતાને નબળી પાડી શકે છે અને અદાલત દ્વારા તિરસ્કારપૂર્ણ માનવામાં આવે છે. વ્યાવસાયિકતા સર્વોપરી છે.",
        distractionsTitle: "વિક્ષેપો ઊભા ન કરો",
        distractionsDesc: "કોર્ટરૂમમાં ક્યારેય મોબાઇલ ફોનનો ઉપયોગ ન કરો, ખાવું નહીં કે ચ્યુઇંગ ગમ ચાવવું નહીં. તમામ ઇલેક્ટ્રોનિક ઉપકરણો બંધ અથવા સંપૂર્ણ સાયલન્ટ મોડમાં હોવા જોઈએ. કોઈપણ પ્રકારનો વિક્ષેપ અદાલતની કાર્યવાહીનો અનાદર કરે છે.",
        addressCounselTitle: "વકીલને સીધા સંબોધન ન કરો",
        addressCounselDesc: "દલીલો દરમિયાન વિરોધી વકીલને સીધા સંબોધન કરવાનું ટાળો. તમામ રજૂઆતો, વાંધાઓ અને ટિપ્પણીઓ ન્યાયાધીશને નિર્દેશિત કરવી જોઈએ. આ પ્રક્રિયાગત ક્રમ જાળવી રાખે છે અને વ્યક્તિગત સંઘર્ષોને અટકાવે છે.",
        misleadCourtTitle: "અદાલતને ગેરમાર્ગે ન દોરો",
        misleadCourtDesc: "ક્યારેય ખોટી માહિતી રજૂ ન કરો કે જાણીજોઈને અદાલતને ગેરમાર્ગે ન દોરો. વકીલની પ્રાથમિક ફરજ અદાલત અને ન્યાયના વહીવટ પ્રત્યે છે. અપ્રમાણિકતા, બારમાંથી બરતરફી સહિત ગંભીર વ્યાવસાયિક પરિણામો તરફ દોરી શકે છે.",
    },
    legalLegends: {
        title: "પ્રેરણાદાયી કાનૂની દંતકથાઓ",
        description: "ભારતના ન્યાયિક પરિદ્રશ્યને આકાર આપનાર કાનૂની દિમાગોની વાર્તાઓ શોધો.",
        notableCasesLabel: "નોંધપાત્ર કેસો",
        impactLabel: "અસર",
        legends: {
            ambedkar: {
                description: "ભારતીય બંધારણના મુખ્ય શિલ્પી. તેમણે જાતિગત ભેદભાવ સામે લડ્યા અને ભારતમાં સમાનતા અને સામાજિક ન્યાયનો પાયો નાખ્યો.",
                notableCases: "ભારતીય બંધારણનો મુસદ્દો, મંદિર પ્રવેશ આંદોલન",
                impact: "અસ્પૃશ્યતા નાબૂદ કરી અને મૂળભૂત અધિકારો દાખલ કર્યા, ભારતીય સમાજમાં સમાનતા સુનિશ્ચિત કરી."
            },
            khanna: {
                description: "કટોકટી દરમિયાન એડીએમ જબલપુર કેસમાં તેમના શક્તિશાળી અસંમતિ માટે જાણીતા. તેમણે નાગરિક સ્વતંત્રતા અને લોકશાહી માટે હિંમતભેર ઊભા રહ્યા.",
                notableCases: "એડીએમ જબલપુર વિ. શિવકાંત શુક્લા (1976)",
                impact: "તેમનો અસંમતિ ન્યાયિક સ્વતંત્રતાનું પ્રતીક બન્યો અને પાછળથી ભારતમાં માનવ અધિકાર ન્યાયશાસ્ત્રને પ્રભાવિત કર્યો."
            },
            faliNariman: {
                description: "ભારતના સૌથી આદરણીય બંધારણીય વકીલોમાંના એક. તેમણે મુખ્ય આંતરરાષ્ટ્રીય લવાદમાં ભારતનું પ્રતિનિધિત્વ કર્યું અને મુખ્ય કાનૂની સિદ્ધાંતોને આકાર આપ્યો.",
                notableCases: "ગોલકનાથ કેસ, નર્મદા ડેમ કેસ",
                impact: "બંધારણીય અર્થઘટન અને પર્યાવરણીય અધિકારોને મજબૂત કર્યા, કાયદાના શાસનનો બચાવ કર્યો."
            },
            palkhivala: {
                description: "એક સુપ્રસિદ્ધ બંધારણીય નિષ્ણાત અને અર્થશાસ્ત્રી. તેમની કોર્ટરૂમ હિમાયતે ભારતના લોકશાહીને આકાર આપ્યો અને તેના બંધારણનું રક્ષણ કર્યું.",
                notableCases: "કેશવાનંદ ભારતી વિ. કેરળ રાજ્ય",
                impact: "મૂળભૂત માળખાના સિદ્ધાંતને દાખલ કર્યો, સુનિશ્ચિત કર્યું કે સંસદ મૂળભૂત બંધારણીય મૂલ્યોનો નાશ કરી શકે નહીં."
            },
            jaising: {
                description: "ભારતના અગ્રણી માનવ અધિકાર અને મહિલા અધિકાર હિમાયતી. ભારતના પ્રથમ મહિલા વધારાના સોલિસિટર જનરલ તરીકે નિયુક્ત.",
                notableCases: "મેરી રોય કેસ, ગીતા હરિહરન કેસ",
                impact: "વ્યક્તિગત કાયદાઓમાં લિંગ સમાનતાનો માર્ગ મોકળો કર્યો અને ઘરેલું હિંસા અધિનિયમ ઘડવામાં મદદ કરી."
            },
            sorabjee: {
                description: "એક પ્રખ્યાત બંધારણીય વકીલ અને ભૂતપૂર્વ એટર્ની જનરલ. તેમણે નાગરિક સ્વતંત્રતા અને પ્રેસની સ્વતંત્રતાનો બચાવ કર્યો.",
                notableCases: "ઇન્ડિયન એક્સપ્રેસ ન્યૂઝપેપર્સ કેસ, એસ.આર. બોમ્માઈ કેસ",
                impact: "અભિવ્યક્તિની સ્વતંત્રતાનો બચાવ કર્યો અને ભારતીય રાજકારણમાં સંઘવાદને મજબૂત કર્યો."
            },
            jethmalani: {
                description: "એક બોલ્ડ અને સ્પષ્ટવક્તા ફોજદારી વકીલ. કાનૂની પ્રતિભા સાથે હાઇ-પ્રોફાઇલ અને વિવાદાસ્પદ કેસોનો બચાવ કરવા માટે જાણીતા.",
                notableCases: "હર્ષદ મહેતા કેસ, રાજીવ ગાંધી હત્યા કેસ",
                impact: "કાનૂની બચાવના અધિકારને મજબૂત કર્યો અને કાનૂની સુધારણાની જરૂરિયાતો પર રાષ્ટ્રીય ધ્યાન દોર્યું."
            },
            iyer: {
                description: "તેમના સામાજિક રીતે પ્રગતિશીલ ચુકાદાઓ માટે જાણીતા એક સુધારાવાદી ન્યાયાધીશ. તેમના ચુકાદાઓ દ્વારા માનવ અધિકારોનો વ્યાપ વિસ્તાર્યો.",
                notableCases: "માનેકા ગાંધી કેસ, સુનિલ બત્રા કેસ",
                impact: "ન્યાયને ગરીબોની નજીક લાવ્યો અને PIL ને સામાન્ય માણસ માટે એક શક્તિશાળી કાનૂની સાધન બનાવ્યું."
            },
            bhagwati: {
                description: "ભારતમાં જાહેર હિતની અરજી (PIL) નો પરિચય કરાવ્યો અને તેને લોકપ્રિય બનાવ્યો. તેમના ચુકાદાઓએ ન્યાયની પહોંચને પુનઃવ્યાખ્યાયિત કરી.",
                notableCases: "હુસૈનારા खातून કેસ, ઓલ્ગા ટેલિસ કેસ",
                impact: "વંચિતો માટે ન્યાયને વધુ સુલભ બનાવ્યો અને આજીવિકાના અધિકારનું રક્ષણ કર્યું."
            },
            rfNariman: {
                description: "એક આધુનિક કાનૂની વિચારક અને સર્વોચ્ચ અદાલતના ન્યાયાધીશ જે વ્યક્તિગત અધિકારો પર સીમાચિહ્નરૂપ ચુકાદાઓ માટે જાણીતા છે.",
                notableCases: "કલમ 377 નું બિન-અપરાધીકરણ, ત્રિપલ તલાક કેસ",
                impact: "LGBTQ+ અધિકારો અને લિંગ સમાનતાને આગળ વધાર્યા, પ્રગતિશીલ કાનૂની ધોરણો સ્થાપિત કર્યા."
            },
            venugopal: {
                description: "ભારતના ભૂતપૂર્વ એટર્ની જનરલ અને વરિષ્ઠ વકીલ. મુખ્ય બંધારણીય ચર્ચાઓમાં કેન્દ્રીય ભૂમિકા ભજવી.",
                notableCases: "અયોધ્યા વિવાદ, NJAC કેસ",
                impact: "ન્યાયિક સ્વતંત્રતા જાળવી રાખી અને સીમાચિહ્નરૂપ બંધારણીય ચુકાદાઓને પ્રભાવિત કર્યા."
            },
            seth: {
                description: "ભારતમાં ઉચ્ચ અદાલતના પ્રથમ મહિલા મુખ્ય ન્યાયાધીશ. કાનૂની શિક્ષણ અને લિંગ ન્યાયના હિમાયતી.",
                notableCases: "ન્યાયમૂર્તિ વર્મા સમિતિ (2012 દિલ્હી ગેંગ રેપ પછી)",
                impact: "જાતીય હુમલા સામે મજબૂત કાયદા દાખલ કરવામાં મદદ કરી અને મહિલાઓની સુરક્ષા માટે સુધારાને આગળ ધપાવ્યા."
            },
            baxi: {
                description: "એક અગ્રણી કાનૂની વિદ્વાન અને શિક્ષણવિદ્. માનવ અધિકાર કાયદા અને સામાજિક ન્યાયમાં યોગદાન માટે જાણીતા.",
                notableCases: "ભોપાલ ગેસ દુર્ઘટનાની આસપાસની હિમાયત",
                impact: "ભારતીય કાનૂની વિચારમાં પર્યાવરણીય ન્યાય અને કોર્પોરેટ જવાબદારીને પ્રોત્સાહન આપ્યું."
            },
            misra: {
                description: "ભારતના 45મા મુખ્ય ન્યાયાધીશ. ગોપનીયતા, ગરિમા અને બંધારણીય મૂલ્યો પર ચુકાદા આપ્યા.",
                notableCases: "ગોપનીયતાનો અધિકાર કેસ, કલમ 377 કેસ, આધાર કેસ",
                impact: "ગોપનીયતાને મૂળભૂત અધિકાર તરીકે પુનઃપુષ્ટિ કરી અને ડિજિટલ અધિકારો માટે કાનૂની માળખું બનાવ્યું."
            },
            malhotra: {
                description: "બારમાંથી સીધા સર્વોચ્ચ અદાલતમાં પદોન્નત થનાર પ્રથમ મહિલા. સંતુલિત અને વિચારશીલ મંતવ્યો માટે જાણીતા.",
                notableCases: "સબરીમાલા કેસ (અસંમતિ), LGBTQ+ અધિકાર કેસ",
                impact: "બંધારણીય કાયદામાં ધાર્મિક સ્વતંત્રતા અને લિંગ ન્યાય પરની ચર્ચાને મજબૂત કરી."
            }
        }
    },
    nearbyCourts: {
        title: "નજીકની અદાલતોની યાદી",
        descriptionLoading: "તમારું સ્થાન મેળવી રહ્યું છે...",
        descriptionLocated: "{city} માટે સિમ્યુલેટેડ અદાલત સ્થાનો બતાવી રહ્યું છે.",
        descriptionDefault: "યાદી જોવા માટે સ્થાન સક્ષમ કરો.",
        loadingText: "સ્થાન પરવાનગી માટે રાહ જોઈ રહ્યું છે...",
        errorTitle: "સ્થાન ભૂલ",
        errorPermission: "સ્થાન ઍક્સેસ નકારવામાં આવી. નજીકની અદાલતો શોધવા માટે કૃપા કરીને તમારા બ્રાઉઝર સેટિંગ્સમાં તેને સક્ષમ કરો.",
        errorTimeout: "સ્થાન ઍક્સેસ નકારવામાં આવી અથવા સમયસમાપ્ત થઈ. નજીકની અદાલતો શોધવા માટે કૃપા કરીને તમારા બ્રાઉઝર સેટિંગ્સમાં તેને સક્ષમ કરો.",
        errorUnsupported: "તમારું બ્રાઉઝર જીઓલોકેશનને સપોર્ટ કરતું નથી.",
        tryAgain: "ફરી પ્રયાસ કરો",
        demoTitle: "પ્રદર્શન સુવિધા",
        demoDescription: "આ સુવિધા અદાલતો શોધવાનું અનુકરણ કરવા માટે તમારા બ્રાઉઝરના સ્થાનનો ઉપયોગ કરે છે. અમે શોધી કાઢ્યું છે કે તમે સંભવતઃ **{city}** ની નજીક છો અને તે વિસ્તાર માટે શૈક્ષણિક હેતુઓ માટે પ્લેસહોલ્ડર અદાલત ડેટા બતાવી રહ્યા છીએ.",
        noCourtsTitle: "કોઈ અદાલતો મળી નથી",
        noCourtsDescription: "અમે તમારા સ્થાન માટે કોઈપણ સિમ્યુલેટેડ અદાલતો શોધી શક્યા નથી. અમારા ડેટાબેઝમાં હાલમાં દિલ્હી, મુંબઈ, બેંગલુરુ, ચેન્નઈ અને કોલકાતા જેવા મુખ્ય શહેરોનો સમાવેશ થાય છે.",
        distanceAway: "કિમી દૂર",
    },
    nyayaBot: {
        popoverTitle: "ન્યાયબોટ",
        popoverDescription: "તમારો AI કાનૂની સહાયક",
        welcomeMessage: "નમસ્કાર! હું ન્યાયબોટ છું. આજે હું ભારતીય કાયદા સાથે તમને કેવી રીતે મદદ કરી શકું?",
        inputPlaceholder: "કોઈ કેસ કે કાયદા વિશે પૂછો...",
        errorTitle: "એક ભૂલ આવી",
        errorDescription: "ન્યાયબોટને પ્રતિસાદ આપવામાં મુશ્કેલી આવી રહી છે. કૃપા કરીને ફરી પ્રયાસ કરો.",
    },
    performanceAnalytics: {
        loading: {
            overallTitle: "એકંદરે પ્રદર્શન",
            overallDescription: "તમારા વર્તમાન કૌશલ્ય સ્તરનો સારાંશ.",
            metricsTitle: "મુખ્ય મેટ્રિક્સ",
            feedbackTitle: "AI-સંચાલિત પ્રતિસાદ",
            progressTitle: "સમય જતાં પ્રદર્શન",
        },
        noAnalysis: "કોઈ વિશ્લેષણ ઉપલબ્ધ નથી",
        couldNotLoad: "તમારો પ્રદર્શન ડેટા લોડ કરી શકાયો નથી.",
        overallScore: "એકંદરે સ્કોર",
        objectionAccuracy: "આપત્તિની ચોકસાઈ",
        proceduralAdherence: "પ્રક્રિયાગત પાલન",
        confidenceClarity: "આત્મવિશ્વાસ અને સ્પષ્ટતા",
        strengths: "શક્તિઓ",
        areasForImprovement: "સુધારણા માટેના ક્ષેત્રો",
        suggestedFocus: "સૂચવેલ ધ્યાન",
        performanceOverTimeDescription: "છેલ્લા ૧૦ સત્રોમાંથી તમારો એકંદરે સ્કોર.",
        analysisFailed: "વિશ્લેષણ નિષ્ફળ થયું",
        couldNotGenerate: "તમારું પ્રદર્શન વિશ્લેષણ બનાવી શકાયું નથી. કૃપા કરીને પછીથી ફરી પ્રયાસ કરો.",
    },
    settings: {
        title: "નિયમનકારી અનુપાલન અને માળખું",
        description: "ડેટા ગોપનીયતા, સુરક્ષા અને નૈતિક ધોરણો પ્રત્યે અમારી પ્રતિબદ્ધતા.",
        retentionPolicy: "ડેટા જાળવણી નીતિ:",
        retentionPolicyDesc: "રેકોર્ડિંગ્સ અને સબમિશન સહિત તમામ વપરાશકર્તા દ્વારા જનરેટ થયેલ સામગ્રી, તમારી ગોપનીયતાને સુરક્ષિત રાખવા માટે ૩૦ દિવસ પછી આપમેળે અને કાયમ માટે કાઢી નાખવામાં આવે છે.",
        bciCompliance: "BCI અનુપાલન:",
        bciComplianceDesc: "અમારા મોડ્યુલો અને સામગ્રી ભારતીય બાર કાઉન્સિલ દ્વારા નિર્ધારિત ધોરણોનું પાલન કરે છે, જેમાં પ્રકરણ II (વ્યાવસાયિક આચરણ અને શિષ્ટાચારના ધોરણો) અને પ્રકરણ VI (વકીલોને લગતા નિયમો: જાહેરાત પર પ્રતિબંધો) નો સમાવેશ થાય છે.",
        biasMitigation: "પક્ષપાત ઘટાડો:",
        biasMitigationDesc: "અમે તમામ જનસંખ્યામાં નિષ્પક્ષતા અને નિષ્પક્ષતા સુનિશ્ચિત કરવા માટે અમારા AI મોડેલો પર માસિક પક્ષપાત ઓડિટ કરીએ છીએ.",
        disclaimer: "અસ્વીકરણ:",
        disclaimerDesc: "ન્યાયસહાયક એ કાનૂની તાલીમને પૂરક બનાવવા માટે રચાયેલ એક શૈક્ષણિક સાધન છે. તે લાઇસન્સ પ્રાપ્ત કાનૂની પ્રેક્ટિસ કે સલાહનો વિકલ્પ નથી.",
    },
    ladyJustice: {
        title: "ન્યાયની દેવીનું પ્રતીક",
        description: "<strong class=\"font-semibold text-foreground\">ત્રાજવા</strong> બંને પક્ષોના પુરાવા અને દલીલોનું વજન કરવાનું પ્રતિનિધિત્વ કરે છે. <strong class=\"font-semibold text-foreground\">આંખે પાટા</strong> નિષ્પક્ષતાનું પ્રતીક છે - કે ન્યાય વ્યક્તિગત ઓળખ કે દરજ્જાથી પ્રભાવિત ન થવો જોઈએ. <strong class=\"font-semibold text-foreground\">તલવાર</strong> અદાલતની સત્તા અને તેના નિર્ણયોને લાગુ કરવાની તેની શક્તિનું પ્રતીક છે. સાથે મળીને, તે નિષ્પક્ષતા, સમાનતા અને કાયદાના શાસનના મૂળભૂત મૂલ્યોને પ્રતિબિંબિત કરે છે.",
    }
};


export const translations = {
    en: en,
    hi: hi,
    ta: ta,
    te: te,
    kn: kn,
    bn: bn,
    mr: mr,
    gu: gu,
};
