export type Amendment = {
  id: string;
  articleNumber: string;
  originalText: string;
  modifiedText: string;
  amendmentName: string;
  amendmentDate: string;
  summary: string;
};

export const amendmentData: Amendment[] = [
  {
    id: 'art1',
    articleNumber: '1',
    originalText: '(1) India, that is, Bharat, shall be a Union of States.\n(2) The States and the territories thereof shall be as specified in the First Schedule.',
    modifiedText: '(1) India, that is, Bharat, shall be a Union of States.\n(2) The States and the territories thereof shall be the States and their territories specified in the First Schedule.',
    amendmentName: 'Seventh Amendment Act, 1956',
    amendmentDate: '1956',
    summary: 'The 7th Amendment reorganized the states on linguistic lines and altered the classification of states for administrative purposes.'
  },
  {
    id: 'art3',
    articleNumber: '3',
    originalText: 'Parliament may by law—\n(a) form a new State by separation of territory from any State or by uniting two or more States or parts of States or by uniting any territory to a part of any State;',
    modifiedText: 'Parliament may by law—\n(a) form a new State by separation of territory from any State or by uniting two or more States or parts of States or by uniting any territory to a part of any State;\nProvided that no Bill for the purpose shall be introduced in either House of Parliament except on the recommendation of the President and unless, where the proposal contained in the Bill affects the area, boundaries or name of any of the States, the Bill has been referred by the President to the Legislature of that State for expressing its views thereon within such period as may be specified in the reference or within such further period as the President may allow and the period so specified or allowed has expired.',
    amendmentName: 'Fifth Amendment Act, 1955',
    amendmentDate: '1955',
    summary: 'The 5th Amendment empowered the President to prescribe a time limit for a State Legislature to express its views on proposed Central laws relating to the formation of new States and alteration of areas, boundaries, or names of existing States.'
  },
   {
    id: 'art11',
    articleNumber: '11',
    originalText: 'Nothing in the foregoing provisions of this Part shall derogate from the power of Parliament to make any provision with respect to the acquisition and termination of citizenship and all other matters relating to citizenship.',
    modifiedText: 'Nothing in the foregoing provisions of this Part shall derogate from the power of Parliament to make any provision with respect to the acquisition and termination of citizenship and all other matters relating to citizenship. The Citizenship Act, 1955 was enacted by the Parliament in exercise of this power.',
    amendmentName: 'Not an amendment, but a legislative action.',
    amendmentDate: '1955',
    summary: 'Article 11 empowers Parliament to regulate the right of citizenship by law. The Citizenship Act, 1955, was passed under this article, providing the framework for acquisition and termination of Indian citizenship.'
  },
  {
    id: 'art15',
    articleNumber: '15',
    originalText: '(3) Nothing in this article shall prevent the State from making any special provision for women and children.',
    modifiedText: '(3) Nothing in this article shall prevent the State from making any special provision for women and children.\n(4) Nothing in this article or in clause (2) of article 29 shall prevent the State from making any special provision for the advancement of any socially and educationally backward classes of citizens or for the Scheduled Castes and the Scheduled Tribes.',
    amendmentName: 'First Amendment Act, 1951',
    amendmentDate: '1951',
    summary: 'The 1st Amendment added Clause (4) to Article 15, enabling the state to make special provisions for the advancement of socially and educationally backward classes, including Scheduled Castes and Scheduled Tribes, thereby validating reservations.'
  },
  {
    id: 'art16',
    articleNumber: '16',
    originalText: '(4) Nothing in this article shall prevent the State from making any provision for the reservation of appointments or posts in favour of any backward class of citizens which, in the opinion of the State, is not adequately represented in the services under the State.',
    modifiedText: '(4) Nothing in this article shall prevent the State from making any provision for the reservation of appointments or posts in favour of any backward class of citizens which, in the opinion of the State, is not adequately represented in the services under the State.\n(4A) Nothing in this article shall prevent the State from making any provision for reservation in matters of promotion, with consequential seniority, to any class or classes of posts in the services under the State in favour of the Scheduled Castes and the Scheduled Tribes which, in the opinion of the State, are not adequately represented in the services under the State.',
    amendmentName: 'Seventy-seventh Amendment Act, 1995',
    amendmentDate: '1995',
    summary: 'The 77th Amendment introduced Clause (4A) to Article 16, permitting the government to provide reservation in promotion for Scheduled Castes and Scheduled Tribes in government jobs.'
  },
  {
    id: 'art19',
    articleNumber: '19',
    originalText: '(2) Nothing in sub-clause (a) of clause (1) shall affect the operation of any existing law in so far as it relates to, or prevent the State from making any law relating to, libel, slander, defamation, contempt of court or any matter which offends against decency or morality or which undermines the security of, or tends to overthrow, the State.',
    modifiedText: '(2) Nothing in sub-clause (a) of clause (1) shall affect the operation of any existing law, or prevent the State from making any law, in so far as such law imposes reasonable restrictions on the exercise of the right conferred by the said sub-clause in the interests of the sovereignty and integrity of India, the security of the State, friendly relations with foreign States, public order, decency or morality, or in relation to contempt of court, defamation or incitement to an offence.',
    amendmentName: 'First Amendment Act, 1951',
    amendmentDate: '1951',
    summary: 'The First Amendment broadened the scope of permissible restrictions on the right to freedom of speech by adding new grounds such as "public order" and "friendly relations with foreign states".'
  },
  {
    id: 'art21',
    articleNumber: '21',
    originalText: 'No person shall be deprived of his life or personal liberty except according to procedure established by law.',
    modifiedText: 'No person shall be deprived of his life or personal liberty except according to procedure established by law.\n21A. The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may, by law, determine.',
    amendmentName: 'Eighty-sixth Amendment Act, 2002',
    amendmentDate: '2002',
    summary: 'The 86th Amendment introduced Article 21A, making the Right to Education a Fundamental Right for children between the ages of 6 and 14.'
  },
  {
    id: 'art31',
    articleNumber: '31',
    originalText: '31. Compulsory acquisition of property.\n(1) No person shall be deprived of his property save by authority of law.\n(2) No property, movable or immovable, including any interest in, or in any company owning, any commercial or industrial undertaking, shall be taken possession of or acquired for public purposes under any law authorising the taking of such possession or such acquisition, unless the law provides for compensation for the property taken possession of or acquired and either fixes the amount of the compensation, or specifies the principles on which, and the manner in which, the compensation is to be determined and given.',
    modifiedText: '[REPEALED]',
    amendmentName: 'Forty-fourth Amendment Act, 1978',
    amendmentDate: '1978',
    summary: 'The 44th Amendment repealed Article 31, which had guaranteed the Right to Property as a Fundamental Right. It was re-enacted as a constitutional right under Article 300A, signifying that the state could no longer take private property without due legal process, but it was not a fundamental right.'
  },
  {
    id: 'art32',
    articleNumber: '32',
    originalText: '(4) The right guaranteed by this article shall not be suspended except as otherwise provided for by this Constitution.',
    modifiedText: '(4) The right guaranteed by this article shall not be suspended except as otherwise provided for by this Constitution. The power of the Supreme Court to issue writs cannot be curtailed even during an emergency.',
    amendmentName: 'Forty-fourth Amendment Act, 1978',
    amendmentDate: '1978',
    summary: 'The 44th Amendment clarified that the right to move the Supreme Court for the enforcement of fundamental rights under Article 32 cannot be suspended, except for rights under Articles 20 and 21 during a Proclamation of Emergency.'
  },
  {
    id: 'art39',
    articleNumber: '39',
    originalText: 'The State shall, in particular, direct its policy towards securing—\n(f) that childhood and youth are protected against exploitation and against moral and material abandonment.',
    modifiedText: 'The State shall, in particular, direct its policy towards securing—\n(f) that children are given opportunities and facilities to develop in a healthy manner and in conditions of freedom and dignity and that childhood and youth are protected against exploitation and against moral and material abandonment.',
    amendmentName: 'Forty-second Amendment Act, 1976',
    amendmentDate: '1976',
    summary: 'The 42nd Amendment expanded sub-clause (f) of Article 39 to ensure that children are provided with opportunities for healthy development in an environment of freedom and dignity, strengthening protection against exploitation.'
  },
  {
    id: 'art43A',
    articleNumber: '43A',
    originalText: 'This article did not exist in the original constitution.',
    modifiedText: '43A. The State shall take steps, by suitable legislation or in any other way, to secure the participation of workers in the management of undertakings, establishments or other organisations engaged in any industry.',
    amendmentName: 'Forty-second Amendment Act, 1976',
    amendmentDate: '1976',
    summary: 'The 42nd Amendment added Article 43A as a Directive Principle, directing the State to ensure workers\' participation in the management of industries, promoting industrial democracy.'
  },
  {
    id: 'art74',
    articleNumber: '74',
    originalText: '(1) There shall be a Council of Ministers with the Prime Minister at the head to aid and advise the President in the exercise of his functions.',
    modifiedText: '(1) There shall be a Council of Ministers with the Prime Minister at the head to aid and advise the President who shall, in the exercise of his functions, act in accordance with such advice:\nProvided that the President may require the Council of Ministers to reconsider such advice, either generally or otherwise, and the President shall act in accordance with the advice tendered after such reconsideration.',
    amendmentName: 'Forty-fourth Amendment Act, 1978',
    amendmentDate: '1978',
    summary: 'The 44th Amendment clarified that the President is bound by the advice of the Council of Ministers but granted the President the power to send the advice back for reconsideration once.'
  },
  {
    id: 'art105',
    articleNumber: '105',
    originalText: '(3) In other respects, the powers, privileges and immunities of each House of Parliament, and of the members and the committees of each House, shall be such as may from time to time be defined by Parliament by law, and, until so defined, shall be those of the House of Commons of the Parliament of the United Kingdom, and of its members and committees, at the commencement of this Constitution.',
    modifiedText: '(3) In other respects, the powers, privileges and immunities of each House of Parliament, and of the members and the committees of each House, shall be such as may from time to time be defined by Parliament by law, and, until so defined, shall be those of that House and of its members and committees immediately before the coming into force of section 15 of the Constitution (Forty-fourth Amendment) Act, 1978.',
    amendmentName: 'Forty-fourth Amendment Act, 1978',
    amendmentDate: '1978',
    summary: 'The 44th Amendment delinked parliamentary privileges from those of the British House of Commons, stating they would be as defined by Parliament by law, and until then, as they were before the amendment came into force.'
  },
  {
    id: 'art226',
    articleNumber: '226',
    originalText: '(1) Notwithstanding anything in article 32, every High Court shall have power, throughout the territories in relation to which it exercises jurisdiction, to issue to any person or authority, including in appropriate cases any Government, within those territories directions, orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, or any of them, for the enforcement of any of the rights conferred by Part III and for any other purpose.',
    modifiedText: '(1) Notwithstanding anything in article 32, every High Court shall have power, throughout the territories in relation to which it exercises jurisdiction, to issue to any person or authority, including in appropriate cases any Government, within those territories directions, orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, or any of them, for the enforcement of any of the rights conferred by Part III and for any other purpose.\n(3) The power conferred on a High Court by clause (1) shall not be in derogation of the power conferred on the Supreme Court by clause (2) of article 32.',
    amendmentName: 'Forty-second Amendment Act, 1976',
    amendmentDate: '1976',
    summary: 'The 42nd Amendment curtailed the writ jurisdiction of the High Courts by limiting it to cases involving a substantial injury or a substantial failure of justice. These restrictions were later removed by the 44th Amendment, restoring the original scope.'
  },
  {
    id: 'art368',
    articleNumber: '368',
    originalText: 'An amendment of this Constitution may be initiated only by the introduction of a Bill for the purpose in either House of Parliament, and when the Bill is passed in each House by a majority of the total membership of that House and by a majority of not less than two-thirds of the members of that House present and voting, it shall be presented to the President for his assent and upon his assent being given to the Bill, the Constitution shall stand amended in accordance with the terms of the Bill.',
    modifiedText: '(1) Notwithstanding anything in this Constitution, Parliament may in exercise of its constituent power amend by way of addition, variation or repeal any provision of this Constitution in accordance with the procedure laid down in this article.\n(4) No amendment of this Constitution (including the provisions of Part III) made or purporting to have been made under this article [whether before or after the commencement of section 55 of the Constitution (Forty-second Amendment) Act, 1976] shall be called in question in any court on any ground.\n(5) For the removal of doubts, it is hereby declared that there shall be no limitation whatever on the constituent power of Parliament to amend by way of addition, variation or repeal the provisions of this Constitution under this article.',
    amendmentName: 'Forty-second Amendment Act, 1976',
    amendmentDate: '1976',
    summary: 'The 42nd Amendment made significant changes to Article 368 to establish parliamentary supremacy, asserting that there is no limitation on Parliament\'s power to amend the Constitution and that such amendments cannot be challenged in court. The Supreme Court later struck down clauses (4) and (5) in the Minerva Mills case, reinforcing the basic structure doctrine.'
  }
];
