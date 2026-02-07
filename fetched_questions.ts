import { Question } from './types';
import { FETCHED_NUMERICAL_QUESTIONS } from './numerical_questions_static';
import { VOCABULARY_QUESTIONS } from './vocabulary_questions';
import { generateMathQuestions } from './numerical_generator';
import { generateClericalQuestions } from './clerical_generator';

// Generate 2000 dynamic math questions (expandable to 20,000+)
export const DYNAMIC_MATH_QUESTIONS: Question[] = generateMathQuestions(2000);

// Generate 1000 dynamic clerical questions
export const DYNAMIC_CLERICAL_QUESTIONS: Question[] = generateClericalQuestions(1000);

// Source: https://1taker.com/numerical-reasoning-practice-test-civil-service-exam/
// Verified answers and explanations added.
export { FETCHED_NUMERICAL_QUESTIONS };

// Common Civil Service Exam Vocabulary (Verbal)
// Source: https://topnotcher.ph/verbal-reasoning-practice-test/
export const FETCHED_VERBAL_QUESTIONS: Question[] = [
    {
        id: 'verb_fetch_1',
        category: 'Verbal',
        level: 'Both',
        question: 'Antonym of "Mellifluous"',
        options: ['Sweet', 'Discordant', 'Smooth', 'Flowing'],
        correctAnswer: 1,
        explanation: 'Mellifluous means sweet or musical; pleasant to hear. Discordant means harsh and jarring.'
    },
    {
        id: 'verb_fetch_2',
        category: 'Verbal',
        level: 'Both',
        question: 'Synonym of "Candid"',
        options: ['Secretive', 'Frank', 'Dishonest', 'Shy'],
        correctAnswer: 1,
        explanation: 'Candid means truthful and straightforward; frank.'
    },
    {
        id: 'verb_fetch_3',
        category: 'Verbal',
        level: 'Both',
        question: 'Synonym of "Ephermeral"',
        options: ['Lasting', 'Permanent', 'Short-lived', 'Eternal'],
        correctAnswer: 2,
        explanation: 'Ephemeral means lasting for a very short time.'
    },
    {
        id: 'verb_fetch_4',
        category: 'Verbal',
        level: 'Both',
        question: 'Antonym of "Loquacious"',
        options: ['Talkative', 'Chatty', 'Silent', 'Verbose'],
        correctAnswer: 2,
        explanation: 'Loquacious means tending to talk a great deal. Silent is the opposite.'
    },
    {
        id: 'verb_fetch_5',
        category: 'Verbal',
        level: 'Both',
        question: 'Correct usage: "Neither of the boys ____ here."',
        options: ['is', 'are', 'were', 'have'],
        correctAnswer: 0,
        explanation: '"Neither" is singular when used as a subject.'
    },
    {
        id: 'verb_fetch_6',
        category: 'Verbal',
        level: 'Both',
        question: 'Correct usage: "The committee ____ decided on the matter."',
        options: ['have', 'has', 'are', 'were'],
        correctAnswer: 1,
        explanation: 'Collective nouns (committee) acting as a single unit take a singular verb (has).'
    },
    {
        id: 'verb_fetch_7',
        category: 'Verbal',
        level: 'Both',
        question: 'Analogy: Fire : Ashes :: Explosion : ?',
        options: ['Debris', 'Sound', 'Flame', 'Heat'],
        correctAnswer: 0,
        explanation: 'Ashes are the remains of a fire; Debris is the remains of an explosion.'
    },
    {
        id: 'verb_fetch_8',
        category: 'Verbal',
        level: 'Both',
        question: 'Analogy: Odometer : Distance :: Thermometer : ?',
        options: ['Heat', 'Temperature', 'Mercury', 'Weather'],
        correctAnswer: 1,
        explanation: 'Odometer measures distance; Thermometer measures temperature.'
    },
    {
        id: 'verb_fetch_9',
        category: 'Verbal',
        level: 'Both',
        question: 'Choose the correct spelling.',
        options: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'],
        correctAnswer: 2,
        explanation: 'Accommodate (two Cs, two Ms).'
    },
    {
        id: 'verb_fetch_10',
        category: 'Verbal',
        level: 'Both',
        question: 'Choose the correct spelling.',
        options: ['Occurence', 'Occurrence', 'Occurrance', 'Ocurrence'],
        correctAnswer: 1,
        explanation: 'Occurrence (two Cs, two Rs).'
    },
    {
        id: 'verb_fetch_11',
        category: 'Verbal',
        level: 'Both',
        question: 'Synonym of "Pragmatic"',
        options: ['Idealistic', 'Practical', 'Theoretical', 'Imaginative'],
        correctAnswer: 1,
        explanation: 'Pragmatic means dealing with things sensibly and realistically; practical.'
    },
    {
        id: 'verb_fetch_12',
        category: 'Verbal',
        level: 'Both',
        question: 'Antonym of "Benevolent"',
        options: ['Kind', 'Generous', 'Malevolent', 'Altruistic'],
        correctAnswer: 2,
        explanation: 'Benevolent means well-meaning and kindly. Malevolent means having or showing a wish to do evil to others.'
    },
    {
        id: 'verb_fetch_13',
        category: 'Verbal',
        level: 'Both',
        question: 'Correct usage: "Everyone ____ finished the test."',
        options: ['have', 'has', 'are', 'were'],
        correctAnswer: 1,
        explanation: '"Everyone" is an indefinite pronoun that takes a singular verb (has).'
    },
    {
        id: 'verb_fetch_14',
        category: 'Verbal',
        level: 'Both',
        question: 'She is interested ____ learning French.',
        options: ['on', 'at', 'in', 'to'],
        correctAnswer: 2,
        explanation: 'The correct preposition is "interested in".'
    },
    {
        id: 'verb_fetch_15',
        category: 'Verbal',
        level: 'Both',
        question: 'Analogy: Bird : Fly :: Fish : ?',
        options: ['Walk', 'Swim', 'Crawl', 'Run'],
        correctAnswer: 1,
        explanation: 'Birds fly; Fish swim.'
    },
    {
        id: 'verb_fetch_16',
        category: 'Verbal',
        level: 'Both',
        question: 'Choose the correct spelling.',
        options: ['Embarrasment', 'Embarassment', 'Embarrassment', 'Embarrasmant'],
        correctAnswer: 2,
        explanation: 'Embarrassment (two Rs, two Ss).'
    },
    {
        id: 'verb_fetch_17',
        category: 'Verbal',
        level: 'Both',
        question: 'Synonym of "Ubiquitous"',
        options: ['Rare', 'Scarce', 'Omnipresent', 'Hidden'],
        correctAnswer: 2,
        explanation: 'Ubiquitous means present, appearing, or found everywhere; omnipresent.'
    },
    {
        id: 'verb_fetch_18',
        category: 'Verbal',
        level: 'Both',
        question: 'Correct usage: "The data ____ analyzed yesterday."',
        options: ['is', 'was', 'were', 'has been'],
        correctAnswer: 2,
        explanation: '"Data" is plural (datum is singular), though often used as singular. In formal testing, treat as plural: "The data were analyzed".'
    },
    {
        id: 'verb_fetch_19',
        category: 'Verbal',
        level: 'Both',
        question: 'Analogy: Doctor : Hospital :: Teacher : ?',
        options: ['School', 'Class', 'Student', 'Book'],
        correctAnswer: 0,
        explanation: 'Doctor works in a Hospital; Teacher works in a School.'
    },
    {
        id: 'verb_fetch_20',
        category: 'Verbal',
        level: 'Both',
        question: 'Synonym of "Lethargic"',
        options: ['Energetic', 'Sluggish', 'Active', 'Dynamic'],
        correctAnswer: 1,
        explanation: 'Lethargic means affected by lethargy; sluggish and apathetic.'
    }
];

// Source: https://1taker.com/civil-service-exam-reviewer-clerical-operations/
// Sub-Professional Level
export const FETCHED_CLERICAL_QUESTIONS: Question[] = [
    {
        id: 'cler_fetch_1',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which department of an office is responsible for hiring new personnel?',
        options: ['Office of the President', 'Accounting Department', 'Logistic and Supply', 'Human Resource Department'],
        correctAnswer: 3,
        explanation: 'The Human Resource Department handles hiring and personnel matters.'
    },
    {
        id: 'cler_fetch_2',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which computer program should you go if you want to email a company?',
        options: ['Word', 'Excel', 'Outlook', 'Powerpoint'],
        correctAnswer: 2,
        explanation: 'Outlook is an email client application.'
    },
    {
        id: 'cler_fetch_3',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'This is a telephonic transmission of scanned documents of texts and images to a telephone number connected to a printer.',
        options: ['Photocopying Machine', 'Fax Machine', 'Typewriter', 'Inkjet Printer'],
        correctAnswer: 1,
        explanation: 'A Fax Machine transmits documents over telephone lines.'
    },
    {
        id: 'cler_fetch_4',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'The chief financial officer is responsible for the financial matters and financial management of a corporation, she is also known as the _______.',
        options: ['Auditor', 'Treasurer', 'Chief Executive Officer', 'Manager'],
        correctAnswer: 1,
        explanation: 'The Treasurer (or CFO) handles financial management.'
    },
    {
        id: 'cler_fetch_5',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which department of a company is responsible for cash register operations and payment processing?',
        options: ['Cashier', 'Billing', 'Accounting', 'Budget'],
        correctAnswer: 0,
        explanation: 'The Cashier section handles direct payments and cash registers.'
    },
    {
        id: 'cler_fetch_6',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'What is the correct filing arrangement for the following names? 1. Angeles, Mario P. 2. Angeles, Maricel P. 3. Angeles, Marissa P. 4. Angeles, Maria P.',
        options: ['4,2,1,3', '4,1,2,3', '4,3,2,1', '4,1,3,2'],
        correctAnswer: 3,
        explanation: 'Order: Maria (4), Maricel (2), Mario (1), Marissa (3). So 4, 2, 1, 3.'
    },
    {
        id: 'cler_fetch_7',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'All of the following items are found in the Official Receipt form except _____.',
        options: ['Name and address of the buyer', 'Signature of the recipient', 'Quantity of the items paid', 'Credit Card Number of the customer'],
        correctAnswer: 3,
        explanation: 'Credit Card Numbers should NOT be stored or printed on receipts for security/privacy.'
    },
    {
        id: 'cler_fetch_8',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'The method of indexing and filing where names are in alphabetized order.',
        options: ['Numeric', 'Metric', 'Geographic', 'Alphabetic'],
        correctAnswer: 3,
        explanation: 'Alphabetic filing uses names sorted alphabetically.'
    },
    {
        id: 'cler_fetch_9',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which is the best way to address a correspondence for the President of the Philippines?',
        options: ['His Excellency Ferdinand Marcos Jr.', 'His Excellency President Ferdinand Marcos Jr.', 'President Ferdinand Marcos Jr.', 'President BBM'],
        correctAnswer: 0,
        explanation: 'Formal address is "His Excellency" followed by the name.'
    },
    {
        id: 'cler_fetch_10',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'How do you address the King of England when you talk about him?',
        options: ['His Royal Highness the King', 'His Majesty King Charles III', 'King Charles III his Highness', 'King Charles III his Majesty'],
        correctAnswer: 1,
        explanation: 'Kings/Queens are addressed as "His/Her Majesty".'
    },
    {
        id: 'cler_fetch_11',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Your boss asked you to send her a soft copy of your latest résumé. An example of a soft copy is:',
        options: ['A print out copy usually in a paper', 'Original copy written in a paper', 'A copy saved in a computer and sent through email', 'A copy from a Xerox machine'],
        correctAnswer: 2,
        explanation: 'Soft copy refers to a digital file, not a physical paper.'
    },
    {
        id: 'cler_fetch_12',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'When a company asked you to submit your latest CV, what does CV stand for?',
        options: ['Curriculum Vitum', 'Curriculum Virtue', 'Curriculum Vitae', 'Curriculum Vital'],
        correctAnswer: 2,
        explanation: 'CV stands for Curriculum Vitae.'
    },
    {
        id: 'cler_fetch_13',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'It is the section of Accounting Department in a company that records goods and services that it receives and the payments it owes.',
        options: ['Budget', 'Payroll', 'Accounts Payable and Receivable', 'Inventory'],
        correctAnswer: 2,
        explanation: 'Accounts Payable tracks money owed by the company; Receivable tracks money owed to it.'
    },
    {
        id: 'cler_fetch_14',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'He is the highest ranking executive manager in a corporation and he is the top person in command in an organization.',
        options: ['Chief Financial Executive', 'Chief Executive Officer', 'Executive Admin. Officer', 'Chief Executive Assistant'],
        correctAnswer: 1,
        explanation: 'The CEO (Chief Executive Officer) is the highest ranking executive.'
    },
    {
        id: 'cler_fetch_15',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Arrange the proper filing of the following in alphabetical order: A. Lieutenant Colonel Mark David B. Atty. Elen Rodriguez C. Captain Max Aquino D. Dr. Juan Castro',
        options: ['CDAB', 'CDBA', 'BDCA', 'BCDA'],
        correctAnswer: 0,
        explanation: 'File by Surname. Aquino (C), Castro (D), David (A), Rodriguez (B). Order: C, D, A, B.'
    },
    {
        id: 'cler_fetch_16',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Arrange the proper filing of the following in alphabetical order: A. Sec. Dinky Soliman B. Sec. Richard Gordon C. Sec. Voltaire Gazmin D. Sec. Armin Luistro',
        options: ['DABC', 'DACB', 'CBDA', 'CBAD'],
        correctAnswer: 1,
        explanation: 'Gazmin (C), Gordon (B), Luistro (D), Soliman (A). Order: C, B, D, A.'
    },
    {
        id: 'cler_fetch_17',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'How much is the present Value-Added-Tax in the Philippines?',
        options: ['12% of gross profit', '12% of cost of goods sold', '12% of gross sales', '12% of net income'],
        correctAnswer: 2,
        explanation: 'VAT is 12% of gross sales/receipts.'
    },
    {
        id: 'cler_fetch_18',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'This department of the company is responsible for preparing and updating customers’ accounts:',
        options: ['Purchasing section', 'Cashier section', 'Billing Section', 'Releasing section'],
        correctAnswer: 2,
        explanation: 'The Billing Section manages customer accounts and invoices.'
    },
    {
        id: 'cler_fetch_19',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'What is the correct alphabetical order of these names? 1. De la Cruz, Juan 2. Dela Cruz, Juan 3. Delos Santos, Juan 4. Delos Reyes, Juan',
        options: ['1, 2, 4, 3', '2, 1, 4, 3', '1, 2, 3, 4', '2, 1, 3, 4'],
        correctAnswer: 0,
        explanation: 'Dela Cruz vs De la Cruz: Shorter first or as written. 1, 2, 4, 3.'
    },
    {
        id: 'cler_fetch_20',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Correct spelling of the word meaning "to receive":',
        options: ['Recieve', 'Receive', 'Riceive', 'Recieve'],
        correctAnswer: 1,
        explanation: 'Receive (I before E except after C).'
    },
    {
        id: 'cler_fetch_21',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'How should "Santos, Jose" and "Santos, Jose Jr." be filed?',
        options: ['Santos, Jose before Santos, Jose Jr.', 'Santos, Jose Jr. before Santos, Jose', 'Same order', 'Depends on age'],
        correctAnswer: 0,
        explanation: 'The name without the suffix (Jr., Sr.) comes first. Santos, Jose precedes Santos, Jose Jr.'
    },
    {
        id: 'cler_fetch_22',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which machine is used to destroy sensitive documents?',
        options: ['Photocopier', 'Printer', 'Shredder', 'Scanner'],
        correctAnswer: 2,
        explanation: 'A shredder cuts documents into strips or particles to destroy them.'
    },
    {
        id: 'cler_fetch_23',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'What is a written message used for internal communication within an organization?',
        options: ['Letter', 'Memorandum', 'Resume', 'Press Release'],
        correctAnswer: 1,
        explanation: 'A memorandum (memo) is used for internal communication.'
    },
    {
        id: 'cler_fetch_24',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Filing documents by date is called:',
        options: ['Alphabetical', 'Chronological', 'Geographical', 'Numerical'],
        correctAnswer: 1,
        explanation: 'Chronological filing is arranging documents by date.'
    },
    {
        id: 'cler_fetch_25',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which is the correct term for a bank order to pay money?',
        options: ['Check', 'Cheque', 'Checke', 'Both Check and Cheque are accepted'],
        correctAnswer: 3,
        explanation: 'Both "Check" (US) and "Cheque" (UK/standard banking) are accepted spellings, though Cheque is more formal in banking contexts.'
    },
    {
        id: 'cler_fetch_26',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'What does "cc" stand for in an email?',
        options: ['Carbon Copy', 'Correct Copy', 'Computer Copy', 'Contact Copy'],
        correctAnswer: 0,
        explanation: 'CC stands for Carbon Copy.'
    },
    {
        id: 'cler_fetch_27',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which software is best for calculating budgets?',
        options: ['Word Processing', 'Spreadsheet', 'Presentation', 'Database'],
        correctAnswer: 1,
        explanation: 'Spreadsheets (like Excel) are designed for calculations and budgets.'
    },
    {
        id: 'cler_fetch_28',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'In filing, what is the rule for "The" at the beginning of a company name (e.g., The Ayala Group)?',
        options: ['File under T', 'File under A', 'File under G', 'Ignore "The" and file under A'],
        correctAnswer: 3,
        explanation: 'Articles like "The" are usually ignored in indexing. File under "Ayala".'
    },
    {
        id: 'cler_fetch_29',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'What service allows you to track a mailed letter?',
        options: ['Ordinary Mail', 'Registered Mail', 'Air Mail', 'Surface Mail'],
        correctAnswer: 1,
        explanation: 'Registered Mail provides proof of mailing and delivery tracking.'
    },
    {
        id: 'cler_fetch_30',
        category: 'Clerical Ability',
        level: 'Sub-Professional',
        question: 'Which principle requires keeping sensitive information private?',
        options: ['Transparency', 'Confidentiality', 'Accountability', 'Responsibility'],
        correctAnswer: 1,
        explanation: 'Confidentiality is the duty to keep sensitive information private.'
    }
];

// Source: https://1taker.com/civil-service-exam-reviewer-for-analogy-and-logic/
// Professional Level
export const FETCHED_ANALYTICAL_QUESTIONS: Question[] = [
    {
        id: 'anal_fetch_1',
        category: 'Analytical',
        level: 'Professional',
        question: 'Iron: metal :: granite: ______',
        options: ['marble', 'rock', 'sand', 'solid'],
        correctAnswer: 1,
        explanation: 'Iron is a type of metal; Granite is a type of rock.'
    },
    {
        id: 'anal_fetch_2',
        category: 'Analytical',
        level: 'Professional',
        question: 'Decibel: sound :: volt: ______',
        options: ['watts', 'fire', 'electricity', 'lightning'],
        correctAnswer: 2,
        explanation: 'Decibel measures sound; Volt measures electricity (potential).'
    },
    {
        id: 'anal_fetch_3',
        category: 'Analytical',
        level: 'Professional',
        question: 'Coward: brave :: philanthropist: _______',
        options: ['selfish', 'kind', 'pessimist', 'optimist'],
        correctAnswer: 0,
        explanation: 'Antonyms: Coward is opposite of brave. Philanthropist (generous) is opposite of selfish.'
    },
    {
        id: 'anal_fetch_4',
        category: 'Analytical',
        level: 'Professional',
        question: 'Logic: reasoning :: ethics: _______',
        options: ['character', 'behavior', 'subject', 'traits'],
        correctAnswer: 1,
        explanation: 'Logic is the study of reasoning; Ethics is the study of behavior/morality.'
    },
    {
        id: 'anal_fetch_5',
        category: 'Analytical',
        level: 'Professional',
        question: 'Antenna: signal :: net: ______',
        options: ['web', 'catch', 'gross', 'fish'],
        correctAnswer: 3,
        explanation: 'Antenna catches signals; Net catches fish.'
    },
    {
        id: 'anal_fetch_6',
        category: 'Analytical',
        level: 'Professional',
        question: 'Stanza: poem :: act: ______',
        options: ['movie', 'opera', 'song', 'lyric'],
        correctAnswer: 1,
        explanation: 'Stanza is a part of a poem; Act is a part of an opera/play.'
    },
    {
        id: 'anal_fetch_7',
        category: 'Analytical',
        level: 'Professional',
        question: 'Astrology: Astronomy :: Alchemy: _________',
        options: ['Chemistry', 'Biology', 'Physics', 'Science'],
        correctAnswer: 0,
        explanation: 'Astrology is the precursor/pseudo-science to Astronomy; Alchemy is to Chemistry.'
    },
    {
        id: 'anal_fetch_8',
        category: 'Analytical',
        level: 'Professional',
        question: 'Census: population :: inventory: __________',
        options: ['accounting', 'merchandise', 'cost', 'list'],
        correctAnswer: 1,
        explanation: 'Census counts population; Inventory counts merchandise.'
    },
    {
        id: 'anal_fetch_9',
        category: 'Analytical',
        level: 'Professional',
        question: 'Oath: promise :: contract: __________',
        options: ['license', 'contact', 'agreement', 'paper'],
        correctAnswer: 2,
        explanation: 'Oath is a formal promise; Contract is a formal agreement.'
    },
    {
        id: 'anal_fetch_10',
        category: 'Analytical',
        level: 'Professional',
        question: 'Glimmer: Flicker :: murmur: _______',
        options: ['whisper', 'shout', 'rumor', 'speak'],
        correctAnswer: 0,
        explanation: 'Glimmer and Flicker are faint/unsteady light. Murmur and Whisper are faint/soft sounds.'
    },
    {
        id: 'anal_fetch_11',
        category: 'Analytical',
        level: 'Professional',
        question: 'Bouquet: flowers :: flock:',
        options: ['dogs', 'sheep', 'ship', 'cats'],
        correctAnswer: 1,
        explanation: 'Bouquet is a group of flowers; Flock is a group of sheep (or birds).'
    },
    {
        id: 'anal_fetch_12',
        category: 'Analytical',
        level: 'Professional',
        question: 'Rescind: law :: withdraw: _______',
        options: ['bank', 'candidacy', 'deposit', 'resume'],
        correctAnswer: 1,
        explanation: 'You rescind a law; You withdraw a candidacy (or offer).'
    },
    {
        id: 'anal_fetch_13',
        category: 'Analytical',
        level: 'Professional',
        question: 'Hoax: deceive :: filibuster: ______',
        options: ['delay', 'refuse', 'stop', 'none'],
        correctAnswer: 0,
        explanation: 'Hoax is used to deceive; Filibuster is used to delay (legislation).'
    },
    {
        id: 'anal_fetch_14',
        category: 'Analytical',
        level: 'Professional',
        question: 'Syllabus: course :: agenda: _______',
        options: ['subject', 'platform', 'meeting', 'lesson'],
        correctAnswer: 2,
        explanation: 'Syllabus outlines a course; Agenda outlines a meeting.'
    },
    {
        id: 'anal_fetch_15',
        category: 'Analytical',
        level: 'Professional',
        question: 'Cat: kitten :: horse: _______',
        options: ['cab', 'puppy', 'stallion', 'pony'],
        correctAnswer: 3,
        explanation: 'Kitten is a young cat. Pony is a small horse (often used in analogies for young/small, though foal is more accurate for young. Given options, Pony is the intended answer).'
    },
    {
        id: 'anal_fetch_16',
        category: 'Analytical',
        level: 'Professional',
        question: 'Evaporate: vapor :: petrify: _______',
        options: ['liquid', 'stone', 'magnify', 'cold'],
        correctAnswer: 1,
        explanation: 'Evaporate turns to vapor; Petrify turns to stone.'
    },
    {
        id: 'anal_fetch_17',
        category: 'Analytical',
        level: 'Professional',
        question: 'Canvas: painter :: marble: ________',
        options: ['sculptor', 'rock', 'statue', 'form'],
        correctAnswer: 0,
        explanation: 'Painter works on canvas; Sculptor works on marble.'
    },
    {
        id: 'anal_fetch_18',
        category: 'Analytical',
        level: 'Professional',
        question: 'Hammer: anvil :: pestle: _________',
        options: ['ground', 'grinder', 'mortar', 'knife'],
        correctAnswer: 2,
        explanation: 'Hammer strikes anvil; Pestle strikes mortar.'
    },
    {
        id: 'anal_fetch_19',
        category: 'Analytical',
        level: 'Professional',
        question: 'Librarian: books :: curator: _______',
        options: ['atlas', 'encyclopedia', 'room', 'paintings'],
        correctAnswer: 3,
        explanation: 'Librarian manages books; Curator manages paintings (museum items).'
    },
    {
        id: 'anal_fetch_20',
        category: 'Analytical',
        level: 'Professional',
        question: 'Archive: manuscript :: arsenal: ________',
        options: ['soldier', 'weapon', 'castle', 'king'],
        correctAnswer: 1,
        explanation: 'Archive stores manuscripts; Arsenal stores weapons.'
    },
    {
        id: 'anal_fetch_21',
        category: 'Analytical',
        level: 'Professional',
        question: 'Tsunami: Earthquake :: Flash Flood: ________',
        options: ['Wind', 'Rainstorm', 'Fire', 'Drought'],
        correctAnswer: 1,
        explanation: 'Tsunami is caused by an earthquake; Flash flood is typically caused by a rainstorm/heavy rain.'
    },
    {
        id: 'anal_fetch_22',
        category: 'Analytical',
        level: 'Professional',
        question: 'All mammals have hearts. Whales are mammals. Therefore:',
        options: ['Whales have hearts', 'Whales have lungs', 'Fish have hearts', 'Some mammals do not have hearts'],
        correctAnswer: 0,
        explanation: 'Deductive reasoning: Rule (All M -> H) + Case (W is M) = Result (W -> H).'
    },
    {
        id: 'anal_fetch_23',
        category: 'Analytical',
        level: 'Professional',
        question: 'Composer: Symphony :: Novelist: ________',
        options: ['Book', 'Novel', 'Writer', 'Poet'],
        correctAnswer: 1,
        explanation: 'Composer creates a symphony; Novelist creates a novel.'
    },
    {
        id: 'anal_fetch_24',
        category: 'Analytical',
        level: 'Professional',
        question: 'Pattern: A, C, F, J, ___?',
        options: ['M', 'N', 'O', 'P'],
        correctAnswer: 2,
        explanation: 'A(+2)C, C(+3)F, F(+4)J. Next is J(+5) = O.'
    },
    {
        id: 'anal_fetch_25',
        category: 'Analytical',
        level: 'Professional',
        question: 'Needle: Thread :: Hammer: ________',
        options: ['Wood', 'Nail', 'Saw', 'Drill'],
        correctAnswer: 1,
        explanation: 'Needle is used to drive thread; Hammer is used to drive nails.'
    },
    {
        id: 'anal_fetch_26',
        category: 'Analytical',
        level: 'Professional',
        question: 'No reptiles have fur. Snakes are reptiles. Therefore:',
        options: ['Snakes have fur', 'Snakes do not have fur', 'Some reptiles have fur', 'All animals have fur'],
        correctAnswer: 1,
        explanation: 'If no reptiles have fur, and snakes are reptiles, then snakes cannot have fur.'
    },
    {
        id: 'anal_fetch_27',
        category: 'Analytical',
        level: 'Professional',
        question: 'Hunger: Food :: Thirst: ________',
        options: ['Water', 'Dry', 'Heat', 'Cold'],
        correctAnswer: 0,
        explanation: 'Hunger is satisfied by food; Thirst is satisfied by water.'
    },
    {
        id: 'anal_fetch_28',
        category: 'Analytical',
        level: 'Professional',
        question: 'If it rains, the ground is wet. The ground is not wet. Therefore:',
        options: ['It rained', 'It did not rain', 'It might rain', 'The ground is dry'],
        correctAnswer: 1,
        explanation: 'Modus Tollens: If P -> Q. Not Q. Therefore Not P.'
    },
    {
        id: 'anal_fetch_29',
        category: 'Analytical',
        level: 'Professional',
        question: 'Architect: Blueprint :: Tailor: ________',
        options: ['Cloth', 'Pattern', 'Needle', 'Suit'],
        correctAnswer: 1,
        explanation: 'Architect follows a blueprint; Tailor follows a pattern.'
    },
    {
        id: 'anal_fetch_30',
        category: 'Analytical',
        level: 'Professional',
        question: 'Pattern: 1, 1, 2, 3, 5, 8, ___?',
        options: ['11', '12', '13', '14'],
        correctAnswer: 2,
        explanation: 'Fibonacci sequence: 5 + 8 = 13.'
    }
];

// Common General Information (Constitution, RA 6713)
// Sources: Topnotcher, Quizlet snippets
export const FETCHED_GENERAL_INFO_QUESTIONS: Question[] = [
    {
        id: 'gen_fetch_1',
        category: 'General Info',
        level: 'Both',
        question: 'Where does sovereignty reside in the Philippines?',
        options: ['The President', 'The Congress', 'The People', 'The Supreme Court'],
        correctAnswer: 2,
        explanation: 'Article II, Section 1: Sovereignty resides in the people and all government authority emanates from them.'
    },
    {
        id: 'gen_fetch_2',
        category: 'General Info',
        level: 'Both',
        question: 'Which authority is supreme over the military at all times?',
        options: ['Civilian authority', 'Police authority', 'Judicial authority', 'Legislative authority'],
        correctAnswer: 0,
        explanation: 'Article II, Section 3: Civilian authority is, at all times, supreme over the military.'
    },
    {
        id: 'gen_fetch_3',
        category: 'General Info',
        level: 'Both',
        question: 'The legislative power shall be vested in the ______.',
        options: ['President', 'Supreme Court', 'Congress of the Philippines', 'Ombudsman'],
        correctAnswer: 2,
        explanation: 'Article VI, Section 1: Legislative power is vested in the Congress of the Philippines.'
    },
    {
        id: 'gen_fetch_4',
        category: 'General Info',
        level: 'Both',
        question: 'What is the "writ of habeas corpus"?',
        options: ['Right to remain silent', 'Right against illegal detention', 'Right to a lawyer', 'Right to travel'],
        correctAnswer: 1,
        explanation: 'Habeas corpus is an order to produce a detained person in court to determine if the detention is lawful.'
    },
    {
        id: 'gen_fetch_5',
        category: 'General Info',
        level: 'Both',
        question: 'R.A. 6713 is also known as:',
        options: ['Anti-Hazing Law', 'Code of Conduct and Ethical Standards for Public Officials', 'Local Government Code', 'Civil Service Act'],
        correctAnswer: 1,
        explanation: 'R.A. 6713 is the Code of Conduct and Ethical Standards for Public Officials and Employees.'
    },
    {
        id: 'gen_fetch_6',
        category: 'General Info',
        level: 'Both',
        question: 'Which of the following is NOT a norm of conduct under RA 6713?',
        options: ['Professionalism', 'Justness and Sincerity', 'Political Neutrality', 'Private Enterprise'],
        correctAnswer: 3,
        explanation: 'Private Enterprise is not a norm. The norms are Commitment to public interest, Professionalism, Justness/Sincerity, Political Neutrality, Responsiveness, Nationalism, Commitment to Democracy, Simple Living.'
    },
    {
        id: 'gen_fetch_7',
        category: 'General Info',
        level: 'Both',
        question: 'What does ASEAN stand for?',
        options: ['Association of South East Asian Nations', 'Alliance of South East Asian Nations', 'Association of South East Asian Neighbors', 'Alliance of South East Asian Neighbors'],
        correctAnswer: 0,
        explanation: 'Association of Southeast Asian Nations.'
    },
    {
        id: 'gen_fetch_8',
        category: 'General Info',
        level: 'Both',
        question: 'Who is the Commander-in-Chief of the Armed Forces of the Philippines?',
        options: ['The Secretary of Defense', 'The Chief of Staff', 'The President', 'The Vice President'],
        correctAnswer: 2,
        explanation: 'Article VII, Section 18: The President shall be the Commander-in-Chief.'
    },
    {
        id: 'gen_fetch_9',
        category: 'General Info',
        level: 'Both',
        question: 'The right to vote is also known as:',
        options: ['Plebiscite', 'Suffrage', 'Election', 'Referendum'],
        correctAnswer: 1,
        explanation: 'Suffrage is the right to vote in political elections.'
    },
    {
        id: 'gen_fetch_10',
        category: 'General Info',
        level: 'Both',
        question: 'How many senators are elected in the Philippines?',
        options: ['12', '24', '20', '30'],
        correctAnswer: 1,
        explanation: 'The Senate is composed of 24 Senators.'
    },
    {
        id: 'gen_fetch_11',
        category: 'General Info',
        level: 'Both',
        question: 'Which law is known as the "Ecological Solid Waste Management Act of 2000"?',
        options: ['RA 9003', 'RA 8749', 'RA 9275', 'RA 6969'],
        correctAnswer: 0,
        explanation: 'RA 9003 provides the legal framework for the country\'s systematic, comprehensive, and ecological solid waste management program.'
    },
    {
        id: 'gen_fetch_12',
        category: 'General Info',
        level: 'Both',
        question: 'Who has the power to declare the existence of a state of war?',
        options: ['The President', 'The Senate President', 'The Congress', 'The Supreme Court'],
        correctAnswer: 2,
        explanation: 'Article VI, Section 23: The Congress, by a vote of two-thirds of both Houses in joint session assembled, voting separately, shall have the sole power to declare the existence of a state of war.'
    },
    {
        id: 'gen_fetch_13',
        category: 'General Info',
        level: 'Both',
        question: 'What is the term of office of the President of the Philippines?',
        options: ['4 years with re-election', '6 years without re-election', '6 years with re-election', '4 years without re-election'],
        correctAnswer: 1,
        explanation: 'Article VII, Section 4: The President shall not be eligible for any re-election.'
    },
    {
        id: 'gen_fetch_14',
        category: 'General Info',
        level: 'Both',
        question: 'The right of the people to information on matters of public concern shall be recognized. Access to official records... shall be afforded the citizen. This is known as:',
        options: ['Bill of Rights', 'Freedom of Information', 'Right to Privacy', 'Data Privacy Act'],
        correctAnswer: 1,
        explanation: 'This refers to the constitutional right to information / Freedom of Information (Article III, Section 7).'
    },
    {
        id: 'gen_fetch_15',
        category: 'General Info',
        level: 'Both',
        question: 'Which of the following is a prohibited act for public officials under RA 6713?',
        options: ['Simple living', 'Soliciting or accepting gifts', 'Professionalism', 'Justness'],
        correctAnswer: 1,
        explanation: 'Public officials are prohibited from soliciting or accepting gifts in connection with their office.'
    },
    {
        id: 'gen_fetch_16',
        category: 'General Info',
        level: 'Both',
        question: 'The national territory comprises the Philippine archipelago... and all other territories over which the Philippines has...',
        options: ['Sovereignty or jurisdiction', 'Ownership', 'Control', 'Power'],
        correctAnswer: 0,
        explanation: 'Article I: ...all other territories over which the Philippines has sovereignty or jurisdiction.'
    },
    {
        id: 'gen_fetch_17',
        category: 'General Info',
        level: 'Both',
        question: 'Who acts as the President if both the President and Vice President are incapacitated?',
        options: ['Speaker of the House', 'Senate President', 'Chief Justice', 'Executive Secretary'],
        correctAnswer: 1,
        explanation: 'Line of succession: President -> Vice President -> Senate President -> Speaker of the House.'
    },
    {
        id: 'gen_fetch_18',
        category: 'General Info',
        level: 'Both',
        question: 'The "Clean Air Act of 1999" is:',
        options: ['RA 9003', 'RA 8749', 'RA 9275', 'RA 6969'],
        correctAnswer: 1,
        explanation: 'RA 8749 is the Philippine Clean Air Act of 1999.'
    },
    {
        id: 'gen_fetch_19',
        category: 'General Info',
        level: 'Both',
        question: 'How many Associate Justices are there in the Supreme Court?',
        options: ['10', '12', '14', '15'],
        correctAnswer: 2,
        explanation: 'The Supreme Court is composed of a Chief Justice and 14 Associate Justices.'
    },
    {
        id: 'gen_fetch_20',
        category: 'General Info',
        level: 'Both',
        question: 'The three inherent powers of the State are:',
        options: ['Police Power, Power of Eminent Domain, Power of Taxation', 'Executive, Legislative, Judiciary', 'Life, Liberty, Property', 'Vote, Speech, Assembly'],
        correctAnswer: 0,
        explanation: 'The three inherent powers are Police Power, Eminent Domain, and Taxation.'
    },
    {
        id: 'gen_fetch_21',
        category: 'General Info',
        level: 'Both',
        question: 'What is the National Language of the Philippines?',
        options: ['Tagalog', 'Filipino', 'English', 'Cebuano'],
        correctAnswer: 1,
        explanation: 'Article XIV, Section 6: The national language of the Philippines is Filipino.'
    },
    {
        id: 'gen_fetch_22',
        category: 'General Info',
        level: 'Both',
        question: 'What is the National Flower of the Philippines?',
        options: ['Waling-waling', 'Sampaguita', 'Ilang-ilang', 'Gumamela'],
        correctAnswer: 1,
        explanation: 'The Sampaguita is the National Flower (Executive Order No. 652, 1934).'
    },
    {
        id: 'gen_fetch_23',
        category: 'General Info',
        level: 'Both',
        question: 'The branch of government that makes the laws is the:',
        options: ['Executive', 'Legislative', 'Judicial', 'Constitutional Commission'],
        correctAnswer: 1,
        explanation: 'The Legislative branch (Congress) makes the laws.'
    },
    {
        id: 'gen_fetch_24',
        category: 'General Info',
        level: 'Both',
        question: 'The branch of government that implements the laws is the:',
        options: ['Executive', 'Legislative', 'Judicial', 'Constitutional Commission'],
        correctAnswer: 0,
        explanation: 'The Executive branch (President and agencies) implements/executes the laws.'
    },
    {
        id: 'gen_fetch_25',
        category: 'General Info',
        level: 'Both',
        question: 'The branch of government that interprets the laws is the:',
        options: ['Executive', 'Legislative', 'Judicial', 'Constitutional Commission'],
        correctAnswer: 2,
        explanation: 'The Judicial branch (Supreme Court and lower courts) interprets the laws.'
    },
    {
        id: 'gen_fetch_26',
        category: 'General Info',
        level: 'Both',
        question: 'What is the longest river in the Philippines?',
        options: ['Pasig River', 'Cagayan River', 'Pampanga River', 'Agusan River'],
        correctAnswer: 1,
        explanation: 'The Cagayan River is the longest river in the Philippines.'
    },
    {
        id: 'gen_fetch_27',
        category: 'General Info',
        level: 'Both',
        question: 'What is the highest mountain in the Philippines?',
        options: ['Mt. Pulag', 'Mt. Apo', 'Mt. Mayon', 'Mt. Pinatubo'],
        correctAnswer: 1,
        explanation: 'Mt. Apo in Mindanao is the highest mountain.'
    },
    {
        id: 'gen_fetch_28',
        category: 'General Info',
        level: 'Both',
        question: 'The Philippines is also known as the:',
        options: ['Pearl of the Orient Seas', 'Land of the Morning', 'Tiger of Asia', 'Gateway to the East'],
        correctAnswer: 0,
        explanation: 'The Philippines is often called the "Pearl of the Orient Seas".'
    },
    {
        id: 'gen_fetch_29',
        category: 'General Info',
        level: 'Both',
        question: 'RA 9163 established which program for tertiary level students?',
        options: ['ROTC', 'NSTP', 'CAT', 'Boy Scouts'],
        correctAnswer: 1,
        explanation: 'RA 9163 is the National Service Training Program (NSTP) Act of 2001.'
    },
    {
        id: 'gen_fetch_30',
        category: 'General Info',
        level: 'Both',
        question: 'Which law protects women and their children from violence?',
        options: ['RA 7610', 'RA 9262', 'RA 9710', 'RA 7877'],
        correctAnswer: 1,
        explanation: 'RA 9262 is the Anti-Violence Against Women and Their Children Act of 2004 (VAWC).'
    }
];

export const ALL_FETCHED_QUESTIONS = [
    ...FETCHED_NUMERICAL_QUESTIONS,
    ...DYNAMIC_MATH_QUESTIONS,
    ...FETCHED_VERBAL_QUESTIONS,
    ...FETCHED_CLERICAL_QUESTIONS,
    ...DYNAMIC_CLERICAL_QUESTIONS,
    ...FETCHED_ANALYTICAL_QUESTIONS,
    ...FETCHED_GENERAL_INFO_QUESTIONS,
    ...VOCABULARY_QUESTIONS
];
