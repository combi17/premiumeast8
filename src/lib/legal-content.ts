import type { Locale } from "@/components/PreferencesProvider";

export type LegalSlug = "gdpr" | "cookies" | "anpc";

export interface LegalTable {
  columns: [string, string] | [string, string, string];
  rows: readonly (readonly string[])[];
}

export interface LegalLink {
  label: string;
  description: string;
  href: string;
  external?: boolean;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  table?: LegalTable;
  links?: readonly LegalLink[];
}

export interface LegalDocument {
  slug: LegalSlug;
  navLabel: string;
  title: string;
  subtitle: string;
  updatedLabel: string;
  sections: readonly LegalSection[];
}

export const LEGAL_OPERATOR = {
  company: "PREMIUM EAST8 GROUP SRL",
  brand: "Premium East8",
  addressRo: "Str. Sirenelor nr. 49-55, ap. 37, Sector 5, București, România",
  addressEn: "49-55 Sirenelor St., Apt. 37, Sector 5, Bucharest, Romania",
  cui: "52252787",
  regCom: "J2025057290006",
  contactEmail: "contact@east8.ro",
  dpoEmail: "dpo@east8.ro",
  phone: "+40 766 346 388",
  domain: "premium-east8.com",
} as const;

export const LEGAL_UI = {
  en: {
    home: "Home",
    legal: "Legal",
    documentsHeading: "Legal Documents",
    onThisPage: "On This Page",
    operatorHeading: "Data Controller & Trader",
    updatedPrefix: "Last updated:",
    taxIdLabel: "Tax ID (CUI)",
    tradeRegLabel: "Trade Register",
    addressLabel: "Registered Office",
    contactLabel: "Contact",
    dpoLabel: "Data Protection",
    needHelpTitle: "Questions regarding your rights or compliance?",
    needHelpBody:
      "Contact our team directly for any data protection inquiry, cookie question, or consumer assistance request.",
    contactCta: "Contact Us",
  },
  ro: {
    home: "Acasă",
    legal: "Legal",
    documentsHeading: "Documente legale",
    onThisPage: "Pe această pagină",
    operatorHeading: "Operator & Identificare societate",
    updatedPrefix: "Ultima actualizare:",
    taxIdLabel: "CUI",
    tradeRegLabel: "Nr. Reg. Com.",
    addressLabel: "Sediu social",
    contactLabel: "Contact",
    dpoLabel: "Protecția datelor",
    needHelpTitle: "Întrebări privind drepturile tale sau conformitatea?",
    needHelpBody:
      "Contactează-ne direct pentru orice solicitare privind protecția datelor, cookie-uri sau informarea consumatorilor.",
    contactCta: "Contactează-ne",
  },
} as const;

const EN_DOCS: Record<LegalSlug, LegalDocument> = {
  gdpr: {
    slug: "gdpr",
    navLabel: "GDPR",
    title: "GDPR — Personal Data Processing",
    subtitle:
      "How PREMIUM EAST8 GROUP SRL collects, uses, safeguards, and retains your personal data in full compliance with Regulation (EU) 2016/679 (GDPR) and Romanian Law No. 190/2018.",
    updatedLabel: "December 2026",
    sections: [
      {
        id: "controller",
        heading: "1. Who we are and how to contact us",
        paragraphs: [
          "Protecting your personal data is a fundamental commitment of Premium East8. This Privacy Notice explains transparently how we process personal data when you browse premium-east8.com, request a consultation or property viewing, or engage our real estate advisory services across Romania, the UAE (Dubai), and Spain.",
          "The data controller is PREMIUM EAST8 GROUP SRL, a Romanian legal entity with its registered office at 49-55 Sirenelor St., Apt. 37, Sector 5, Bucharest, Romania, Tax ID (CUI) 52252787, Trade Register No. J2025057290006.",
          "For any questions or requests regarding your personal data, you may contact our Data Protection Officer at dpo@east8.ro, contact@east8.ro, or by post at the registered office address marked “Attn: Data Protection Officer”.",
        ],
      },
      {
        id: "data-categories",
        heading: "2. Categories of personal data we process",
        paragraphs: [
          "We collect personal data directly from you so that you remain in control of the information you share:",
        ],
        bullets: [
          "Inquiry & advisory data: full name, email address, phone number (if provided), target market (Romania, UAE, or Spain), mandate type (investment, private residence, or corporate office lease), referenced property code, and any optional brief details you submit via our forms, email, or phone.",
          "Contractual & invoicing data: where you proceed with a real estate brokerage or advisory mandate, identification and billing details required by Romanian civil, fiscal, and anti-money-laundering legislation.",
          "Technical security data: when you submit a form on our website, your IP address is processed transiently as a one-way cryptographic hash (SHA-256) strictly for abuse prevention and rate limiting, alongside standard encrypted server access logs for cybersecurity. We do not use IP addresses for advertising profiles.",
        ],
      },
      {
        id: "special-categories",
        heading: "3. Sensitive data and minors",
        paragraphs: [
          "We do not collect or process special categories of personal data (Article 9 GDPR) through this website, nor do we intentionally collect personal data from individuals under the age of 16.",
        ],
      },
      {
        id: "purposes-legal-bases",
        heading: "4. Purposes and legal bases of processing",
        table: {
          columns: ["Purpose", "Legal Basis (GDPR)"],
          rows: [
            [
              "Responding to property viewing requests, private consultations, preparing tailored property shortlists, and supporting lease or acquisition negotiations.",
              "Art. 6(1)(b) — steps taken at your request prior to entering into a contract, or performance of an advisory contract.",
            ],
            [
              "Issuing invoices, maintaining statutory accounting records, and complying with fiscal or real estate regulatory obligations.",
              "Art. 6(1)(c) — compliance with legal obligations applicable to PREMIUM EAST8 GROUP SRL.",
            ],
            [
              "Protecting the platform against cyberattacks, spam, and form abuse (rate limiting), and establishing or defending legal claims.",
              "Art. 6(1)(f) — our legitimate interest in securing our website and operations while respecting your fundamental rights.",
            ],
            [
              "Sending periodic market briefings or off-market alerts unrelated to an active inquiry.",
              "Art. 6(1)(a) — your explicit prior consent, which you may withdraw at any time without affecting prior processing.",
            ],
          ],
        },
      },
      {
        id: "retention",
        heading: "5. How long we keep your data",
        paragraphs: [
          "We retain personal data only for as long as necessary to fulfill the purpose for which it was collected:",
        ],
        bullets: [
          "Consultation and property viewing inquiries: retained for the duration of our advisory correspondence and for no more than 5 years from your last interaction with us.",
          "Financial, contractual, and invoicing documents: retained for 10 years in accordance with Romanian accounting legislation (Law No. 82/1991).",
          "Technical anti-abuse rate-limit hashes: automatically purged shortly after the temporary security window expires.",
        ],
      },
      {
        id: "recipients-transfers",
        heading: "6. Recipients and international transfers",
        paragraphs: [
          "We never sell your personal data. Depending on your request, limited access may be granted under strict confidentiality and GDPR Article 28 Data Processing Agreements to:",
        ],
        bullets: [
          "Cloud infrastructure, managed database, and storage providers (e.g., Railway) and transactional email notification providers (e.g., Resend) used strictly to operate this platform.",
          "Accounting, legal, notary, and IT security partners necessary for executing your brokerage mandate.",
          "Competent public authorities only where required by law.",
        ],
      },
      {
        id: "cross-border",
        heading: "7. Cross-border advisory transfers (EU & UAE)",
        paragraphs: [
          "Data processed for Romania and Spain mandates remains primarily within the European Economic Area (EEA) or with processors offering recognized GDPR safeguards such as Standard Contractual Clauses (Article 46 GDPR).",
          "Where you explicitly request a property acquisition or corporate lease in the United Arab Emirates (Dubai), sharing your inquiry details with vetted local legal counsel or developers occurs strictly at your instruction as necessary to perform pre-contractual steps or the contract you requested (Article 49(1)(b) GDPR).",
        ],
      },
      {
        id: "security",
        heading: "8. Data security",
        paragraphs: [
          "We apply industry-standard technical and organizational safeguards, including HTTPS/TLS encryption for all data in transit, isolated private database networking, strict access controls, cryptographic password hashing, and HttpOnly/Secure session cookies for internal administration.",
        ],
      },
      {
        id: "your-rights",
        heading: "9. Your rights under GDPR",
        paragraphs: [
          "You may exercise any of the rights below free of charge by writing to dpo@east8.ro. We respond to valid requests within 1 month (extendable by up to 2 additional months for complex requests, with prior notice).",
        ],
        table: {
          columns: ["Right", "Description"],
          rows: [
            [
              "Access (Art. 15)",
              "Request confirmation of whether we process your personal data and receive a copy along with processing details.",
            ],
            [
              "Rectification (Art. 16)",
              "Request correction of inaccurate personal data or completion of incomplete information.",
            ],
            [
              "Erasure (Art. 17)",
              "Request deletion of your personal data when it is no longer needed, consent is withdrawn, or processing is unlawful, subject to statutory retention duties.",
            ],
            [
              "Restriction (Art. 18)",
              "Request temporary restriction of processing while accuracy is verified or an objection is being assessed.",
            ],
            [
              "Portability (Art. 20)",
              "Receive data you provided based on consent or contract in a structured, machine-readable format.",
            ],
            [
              "Objection (Art. 21)",
              "Object at any time to processing based on legitimate interest, or unconditionally to direct marketing.",
            ],
            [
              "Automated Decisions (Art. 22)",
              "We do not make decisions producing legal or similarly significant effects based solely on automated processing.",
            ],
          ],
        },
      },
      {
        id: "authority",
        heading: "10. Supervisory authority (ANSPDCP)",
        paragraphs: [
          "Without limiting your right to contact us first so we can resolve any concern promptly and amicably, you have the right to lodge a complaint with Romania’s supervisory authority:",
          "National Supervisory Authority for Personal Data Processing (ANSPDCP) — 28-30 G-ral. Gheorghe Magheru Blvd., Sector 1, 010336, Bucharest, Romania · Tel: +40 318 059 211 / +40 318 059 212 · Email: anspdcp@dataprotection.ro.",
        ],
        links: [
          {
            label: "ANSPDCP Official Portal",
            description: "dataprotection.ro — National Supervisory Authority for Personal Data Processing",
            href: "https://www.dataprotection.ro/",
            external: true,
          },
        ],
      },
    ],
  },

  cookies: {
    slug: "cookies",
    navLabel: "Cookie Policy",
    title: "Cookie Policy",
    subtitle:
      "Clear, accurate disclosure of the strictly necessary browser storage and cookies used by premium-east8.com in compliance with Law No. 506/2004, the ePrivacy Directive, and GDPR.",
    updatedLabel: "December 2026",
    sections: [
      {
        id: "overview",
        heading: "1. What cookies and browser storage are",
        paragraphs: [
          "Cookies are small text files placed by a website in your browser to support essential technical functions such as secure authentication. Modern web applications also use browser local storage (localStorage) to remember your interface preferences locally on your device without sending tracking data to third-party ad networks.",
          "Neither cookies nor local storage contain executable code, viruses, or spyware, and they cannot access files on your computer or phone.",
        ],
      },
      {
        id: "what-we-use",
        heading: "2. What premium-east8.com actually stores",
        paragraphs: [
          "We follow a strict privacy-by-design approach. Public visitors are not tracked for advertising, and no third-party marketing or behavioral analytics cookies are deployed on this website. Below is the complete inventory of storage entries used:",
        ],
        table: {
          columns: ["Name & Type", "Category & Duration", "Purpose"],
          rows: [
            [
              "pe8-locale (localStorage)",
              "Functional preference · Persistent until cleared",
              "Remembers your chosen display language (English or Romanian) across visits.",
            ],
            [
              "pe8-theme (localStorage)",
              "Accessibility preference · Persistent until cleared",
              "Remembers your optional Light or Dark accessibility theme preference.",
            ],
            [
              "premium-east8-saved-properties (localStorage)",
              "Functional preference · Persistent until cleared",
              "Stores the IDs of properties you shortlist using the heart icon on this device.",
            ],
            [
              "pe8_admin_session (HTTP Cookie)",
              "Strictly necessary · 12 hours (HttpOnly, Secure, SameSite=Lax)",
              "Set exclusively when an authorized administrator signs in to the internal /admin console. Never set for public visitors.",
            ],
          ],
        },
      },
      {
        id: "no-tracking",
        heading: "3. Third-party services and map tiles",
        paragraphs: [
          "We do not run Google AdSense, Meta Pixel, retargeting scripts, or third-party advertising networks on premium-east8.com.",
          "When you open the interactive Split View map on the Properties page, your browser downloads vector map tiles directly from OpenFreeMap (an open-source mapping infrastructure that does not set advertising cookies). If you choose to follow external links (such as WhatsApp, LinkedIn, Facebook, or ANPC), those external websites operate under their own privacy and cookie policies.",
        ],
      },
      {
        id: "manage-cookies",
        heading: "4. How to manage or delete cookies and site data",
        paragraphs: [
          "You can view, block, or delete cookies and local storage at any time directly from your browser’s privacy settings. Clearing local storage will simply reset your saved property shortlist, language selection (back to English), and theme preference (back to Light).",
        ],
        bullets: [
          "Google Chrome: Settings → Privacy and security → Third-party cookies / Site settings → View permissions and data stored across sites.",
          "Apple Safari: Settings / Preferences → Privacy → Manage Website Data.",
          "Mozilla Firefox: Settings → Privacy & Security → Cookies and Site Data → Manage Data.",
          "Microsoft Edge: Settings → Cookies and site permissions → Manage and delete cookies and site data.",
        ],
      },
      {
        id: "updates",
        heading: "5. Updates to this policy",
        paragraphs: [
          "If we introduce optional analytics or additional third-party tools in the future, we will update this Cookie Policy before enabling them and implement an explicit prior consent mechanism in full compliance with Law No. 506/2004 and GDPR.",
          "For any questions regarding this Cookie Policy, please write to contact@east8.ro or dpo@east8.ro.",
        ],
      },
    ],
  },

  anpc: {
    slug: "anpc",
    navLabel: "ANPC",
    title: "ANPC — Consumer Protection",
    subtitle:
      "Mandatory corporate identification, consumer rights information, and official Alternative Dispute Resolution (SAL) channels in compliance with Romanian consumer law and ANPC Order No. 270/2026.",
    updatedLabel: "December 2026",
    sections: [
      {
        id: "identification",
        heading: "1. Trader identification (Law No. 365/2002)",
        paragraphs: [
          "In accordance with Romanian Law No. 365/2002 on electronic commerce and Government Ordinance No. 21/1992 on consumer protection, the operator of premium-east8.com is identified as follows:",
        ],
        table: {
          columns: ["Detail", "Information"],
          rows: [
            ["Company Name", "PREMIUM EAST8 GROUP SRL"],
            ["Brand Name", "Premium East8 — Real Estate Since 2004"],
            ["Registered Office", "49-55 Sirenelor St., Apt. 37, Sector 5, Bucharest, Romania"],
            ["Tax ID (CUI)", "52252787"],
            ["Trade Register", "J2025057290006 (registered 30.07.2025)"],
            ["Email & Phone", "contact@east8.ro · +40 766 346 388"],
            [
              "Scope of Website",
              "Informational portfolio and private consultation intake for residential buyers, investors, and corporate office tenants. No online checkout or automated payment processing takes place on this website.",
            ],
          ],
        },
      },
      {
        id: "transparency",
        heading: "2. Consumer transparency & amicable resolution",
        paragraphs: [
          "All property prices displayed on premium-east8.com are presented transparently in EUR (with indicative auto-converted AED equivalents for UAE properties and RON equivalents for Romanian properties). Any brokerage mandate, advisory fee, or contractual term is always communicated clearly in writing prior to signing.",
          "If you have any dissatisfaction or question regarding our real estate advisory services, we encourage you to contact us first at contact@east8.ro or via our Contact page so we can address and resolve the matter promptly and amicably.",
        ],
      },
      {
        id: "anpc-sal",
        heading: "3. ANPC & Alternative Dispute Resolution (SAL)",
        paragraphs: [
          "Under Government Ordinance No. 38/2015 on alternative dispute resolution between consumers and traders, as updated by ANPC Order No. 270/2026 (amending Order No. 449/2022), individual consumers have the right to use the official Alternative Dispute Resolution (SAL) mechanism operated by Romania’s National Authority for Consumer Protection (ANPC).",
          "National Authority for Consumer Protection (ANPC) — 72 Aviatorilor Blvd., Sector 1, 011865, Bucharest, Romania · Consumer Info Line: 021 9551.",
        ],
        links: [
          {
            label: "ANPC — Soluționarea Alternativă a Litigiilor (SAL)",
            description: "reclamatiisal.anpc.ro — Official Alternative Dispute Resolution portal",
            href: "https://reclamatiisal.anpc.ro/",
            external: true,
          },
          {
            label: "ANPC — National Authority for Consumer Protection",
            description: "anpc.ro — Official consumer protection portal & complaints",
            href: "https://anpc.ro/",
            external: true,
          },
        ],
      },
      {
        id: "eu-odr-update",
        heading: "4. Note regarding the discontinued EU ODR (SOL) platform",
        paragraphs: [
          "Pursuant to Regulation (EU) 2024/3228, the former European Online Dispute Resolution platform (ODR / SOL at ec.europa.eu/consumers/odr) was permanently discontinued by the European Commission on 20 July 2025, and in accordance with ANPC Order No. 270/2026 legacy SOL badges and links have been removed.",
          "For cross-border consumer questions within the European Union (for example, involving residential services in Spain), consumers may also consult the European Consumer Centre Romania (ECC Romania).",
        ],
        links: [
          {
            label: "European Consumer Centre Romania (ECC Romania)",
            description: "eccromania.ro — Free guidance for cross-border EU consumer matters",
            href: "https://eccromania.ro/",
            external: true,
          },
        ],
      },
    ],
  },
};

const RO_DOCS: Record<LegalSlug, LegalDocument> = {
  gdpr: {
    slug: "gdpr",
    navLabel: "GDPR",
    title: "GDPR — Prelucrarea datelor cu caracter personal",
    subtitle:
      "Modul în care PREMIUM EAST8 GROUP SRL colectează, utilizează, protejează și păstrează datele tale cu caracter personal în deplină conformitate cu Regulamentul (UE) 2016/679 (GDPR) și Legea nr. 190/2018.",
    updatedLabel: "Decembrie 2026",
    sections: [
      {
        id: "controller",
        heading: "1. Cine suntem și cum ne poți contacta",
        paragraphs: [
          "Asigurarea dreptului la protecția datelor cu caracter personal reprezintă un angajament fundamental al Premium East8. Această notă de informare explică în mod transparent cum prelucrăm datele tale atunci când navighezi pe premium-east8.com, trimiți o solicitare de consultație sau vizionare ori colaborezi cu noi pentru servicii de consultanță imobiliară în România, EAU (Dubai) și Spania.",
          "Operatorul datelor cu caracter personal este PREMIUM EAST8 GROUP SRL, persoană juridică română cu sediul social în București, Str. Sirenelor nr. 49-55, ap. 37, Sector 5, CUI 52252787, Nr. Reg. Com. J2025057290006.",
          "Pentru orice întrebări sau solicitări privind exercitarea drepturilor tale, poți contacta Responsabilul cu protecția datelor la adresa dpo@east8.ro, contact@east8.ro sau prin poștă/curier la adresa sediului social, cu mențiunea „În atenția Responsabilului cu protecția datelor”.",
        ],
      },
      {
        id: "data-categories",
        heading: "2. Ce categorii de date cu caracter personal prelucrăm",
        paragraphs: [
          "Colectăm datele cu caracter personal direct de la tine, astfel încât să păstrezi controlul asupra informațiilor furnizate:",
        ],
        bullets: [
          "Date transmise voluntar prin formulare, email sau telefon: nume și prenume, adresă de email, număr de telefon (dacă este oferit), piața de interes (România, EAU sau Spania), tipul solicitării (investiție, reședință privată sau birouri corporate), codul de referință al proprietății și mesajul opțional.",
          "Date contractuale și de facturare: în cazul încheierii unui contract de consultanță sau intermediere imobiliară, datele de identificare și facturare necesare conform legislației civile, fiscale și privind prevenirea spălării banilor.",
          "Date tehnice de securitate: la trimiterea unui formular, adresa IP este prelucrată temporar sub formă de amprentă criptografică (SHA-256) strict pentru protecția împotriva abuzurilor (limitarea cererilor repetate), alături de jurnalele criptate ale serverului pentru securitate cibernetică. Nu folosim adresa IP pentru profilare publicitară.",
        ],
      },
      {
        id: "special-categories",
        heading: "3. Date sensibile și minori",
        paragraphs: [
          "Nu colectăm și nu prelucrăm prin intermediul acestui website categorii speciale de date cu caracter personal (Art. 9 GDPR) și nu urmărim colectarea datelor persoanelor cu vârsta sub 16 ani.",
        ],
      },
      {
        id: "purposes-legal-bases",
        heading: "4. Scopurile și temeiurile legale ale prelucrării",
        table: {
          columns: ["Scopul prelucrării", "Temeiul legal (GDPR)"],
          rows: [
            [
              "Răspunsul la solicitările de vizionare și consultație privată, transmiterea de oferte imobiliare personalizate și asistența în negocierea sau încheierea contractelor.",
              "Art. 6 alin. (1) lit. b) — demersuri la cererea ta înainte de încheierea unui contract sau executarea contractului.",
            ],
            [
              "Emiterea facturilor, păstrarea evidențelor contabile și îndeplinirea obligațiilor legale și fiscale.",
              "Art. 6 alin. (1) lit. c) — îndeplinirea obligațiilor legale care revin PREMIUM EAST8 GROUP SRL.",
            ],
            [
              "Protejarea website-ului împotriva atacurilor cibernetice, a spam-ului și a tentativelor de abuz, precum și apărarea drepturilor în instanță.",
              "Art. 6 alin. (1) lit. f) — interesul nostru legitim de a securiza platforma și activitatea, cu respectarea drepturilor tale fundamentale.",
            ],
            [
              "Transmiterea de analize de piață sau informări periodice fără legătură cu o solicitare activă.",
              "Art. 6 alin. (1) lit. a) — consimțământul tău explicit și prealabil, pe care îl poți retrage oricând.",
            ],
          ],
        },
      },
      {
        id: "retention",
        heading: "5. Cât timp păstrăm datele tale",
        paragraphs: [
          "Păstrăm datele cu caracter personal exclusiv pe durata necesară îndeplinirii scopurilor pentru care au fost colectate:",
        ],
        bullets: [
          "Solicitări de consultație și vizionare: pe durata corespondenței și nu mai mult de 5 ani de la ultima ta interacțiune cu noi.",
          "Documente contabile, contracte și facturi: 10 ani, conform legislației contabile din România (Legea nr. 82/1991).",
          "Amprente tehnice anti-abuz (rate limiting): șterse automat la scurt timp după expirarea ferestrei temporare de securitate.",
        ],
      },
      {
        id: "recipients-transfers",
        heading: "6. Destinatarii datelor",
        paragraphs: [
          "Nu vindem niciodată datele tale cu caracter personal. În funcție de solicitare, putem oferi acces limitat, în baza unor obligații stricte de confidențialitate și a acordurilor de prelucrare (Art. 28 GDPR), către:",
        ],
        bullets: [
          "Furnizori de găzduire cloud, bază de date securizată (Railway) și livrare email tranzacțional (Resend, dacă este activat), strict pentru operarea tehnică a platformei.",
          "Furnizori de servicii contabile, juridice, notariale și mentenanță IT implicați în derularea mandatului.",
          "Autorități publice competente, exclusiv în baza unei obligații legale.",
        ],
      },
      {
        id: "cross-border",
        heading: "7. Transferuri internaționale de date (UE și EAU)",
        paragraphs: [
          "Datele aferente mandatelor din România și Spania sunt prelucrate cu prioritate în Spațiul Economic European (SEE) sau prin furnizori care oferă garanții recunoscute GDPR, inclusiv Clauze Contractuale Standard (Art. 46 GDPR).",
          "Atunci când soliciți explicit consultanță pentru achiziții sau închirieri în Emiratele Arabe Unite (Dubai), transmiterea datelor necesare către parteneri juridici locali sau dezvoltatori se face exclusiv la solicitarea ta, ca demers necesar pentru executarea măsurilor precontractuale sau a contractului (Art. 49 alin. (1) lit. b) GDPR).",
        ],
      },
      {
        id: "security",
        heading: "8. Securitatea datelor",
        paragraphs: [
          "Implementăm măsuri tehnice și organizatorice adecvate standardelor actuale: criptare HTTPS/TLS în tranzit, bază de date izolată în rețea privată, control strict al accesului, parole stocate cu algoritmi criptografici moderni și cookie-uri de sesiune HttpOnly/Secure pentru administrarea internă.",
        ],
      },
      {
        id: "your-rights",
        heading: "9. Drepturile tale conform GDPR",
        paragraphs: [
          "Îți poți exercita oricare dintre drepturile de mai jos printr-o solicitare la dpo@east8.ro. Răspundem cererilor valide în termen de cel mult 1 lună (termen ce poate fi prelungit cu până la 2 luni în cazuri complexe, cu informare prealabilă).",
        ],
        table: {
          columns: ["Drept", "Descriere"],
          rows: [
            [
              "Accesul (Art. 15)",
              "Poți solicita confirmarea prelucrării datelor tale și o copie a acestora, împreună cu detaliile prelucrării.",
            ],
            [
              "Rectificarea (Art. 16)",
              "Poți cere corectarea datelor inexacte sau completarea celor incomplete.",
            ],
            [
              "Ștergerea (Art. 17)",
              "Poți solicita ștergerea datelor atunci când nu mai sunt necesare, ai retras consimțământul sau prelucrarea este ilegală, sub rezerva obligațiilor legale de păstrare.",
            ],
            [
              "Restricționarea (Art. 18)",
              "Poți cere limitarea temporară a prelucrării pe durata verificării exactității datelor sau a unei opoziții.",
            ],
            [
              "Portabilitatea (Art. 20)",
              "Poți primi datele furnizate în baza consimțământului sau contractului într-un format structurat, utilizat curent.",
            ],
            [
              "Opoziția (Art. 21)",
              "Te poți opune oricând prelucrării bazate pe interes legitim sau, fără motivare, marketingului direct.",
            ],
            [
              "Decizii automate (Art. 22)",
              "Nu luăm decizii cu efect juridic sau impact semnificativ bazate exclusiv pe prelucrare automată.",
            ],
          ],
        },
      },
      {
        id: "authority",
        heading: "10. Autoritatea de supraveghere (ANSPDCP)",
        paragraphs: [
          "Fără a afecta dreptul tău de a ne contacta în prealabil pentru o soluționare rapidă și amiabilă, ai dreptul de a depune o plângere la autoritatea națională de supraveghere:",
          "Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP) — B-dul G-ral. Gheorghe Magheru nr. 28-30, Sector 1, cod poștal 010336, București · Tel: +40 318 059 211 / +40 318 059 212 · Email: anspdcp@dataprotection.ro.",
        ],
        links: [
          {
            label: "Portalul oficial ANSPDCP",
            description: "dataprotection.ro — Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal",
            href: "https://www.dataprotection.ro/",
            external: true,
          },
        ],
      },
    ],
  },

  cookies: {
    slug: "cookies",
    navLabel: "Politica de cookie-uri",
    title: "Politica de cookie-uri",
    subtitle:
      "Informare clară și actualizată privind cookie-urile și tehnologiile de stocare locală utilizate de premium-east8.com, în conformitate cu Legea nr. 506/2004, Directiva ePrivacy și GDPR.",
    updatedLabel: "Decembrie 2026",
    sections: [
      {
        id: "overview",
        heading: "1. Ce sunt cookie-urile și stocarea locală",
        paragraphs: [
          "Cookie-urile sunt fișiere text de mici dimensiuni salvate de browser pentru a susține funcții tehnice esențiale, cum ar fi autentificarea securizată. Aplicațiile web moderne folosesc și stocarea locală a browserului (localStorage) pentru a reține preferințele tale de interfață direct pe dispozitiv, fără a trimite date către rețele de publicitate.",
          "Cookie-urile și datele din localStorage sunt pasive — nu conțin cod executabil, viruși sau spyware și nu pot accesa fișierele de pe dispozitivul tău.",
        ],
      },
      {
        id: "what-we-use",
        heading: "2. Ce stochează efectiv premium-east8.com",
        paragraphs: [
          "Aplicăm principiul minimizării datelor din design. Nu folosim cookie-uri de publicitate, pixeli de urmărire sau rețele terțe de remarketing pentru vizitatorii publici. Mai jos este lista completă a elementelor stocate de platformă:",
        ],
        table: {
          columns: ["Denumire & Tip", "Categorie & Durată", "Scop"],
          rows: [
            [
              "pe8-locale (localStorage)",
              "Preferință funcțională · Persistentă până la ștergere",
              "Reține limba aleasă pentru interfață (Engleză sau Română) între vizite.",
            ],
            [
              "pe8-theme (localStorage)",
              "Preferință accesibilitate · Persistentă până la ștergere",
              "Reține tema aleasă (Luminoasă sau Întunecată pentru accesibilitate).",
            ],
            [
              "premium-east8-saved-properties (localStorage)",
              "Preferință funcțională · Persistentă până la ștergere",
              "Păstrează lista proprietăților salvate cu pictograma inimă pe acest dispozitiv.",
            ],
            [
              "pe8_admin_session (Cookie HTTP)",
              "Strict necesar · 12 ore (HttpOnly, Secure, SameSite=Lax)",
              "Plasat exclusiv la autentificarea administratorilor în panoul intern /admin. Nu este setat niciodată pentru vizitatorii publici.",
            ],
          ],
        },
      },
      {
        id: "no-tracking",
        heading: "3. Servicii terțe și hărți interactive",
        paragraphs: [
          "Nu utilizăm Google AdSense, Meta Pixel sau scripturi publicitare terțe pe premium-east8.com.",
          "Atunci când deschizi vizualizarea cu hartă din pagina Proprietăți, browserul încarcă date vectoriale de hartă de la OpenFreeMap (serviciu open-source de cartografie care nu plasează cookie-uri publicitare). Accesarea linkurilor externe (WhatsApp, LinkedIn, Facebook sau ANPC) este guvernată de politicile acelor platforme.",
        ],
      },
      {
        id: "manage-cookies",
        heading: "4. Cum poți gestiona sau șterge cookie-urile",
        paragraphs: [
          "Poți vizualiza, bloca sau șterge oricând cookie-urile și datele stocate local din setările de confidențialitate ale browserului tău. Ștergerea datelor locale va reseta doar lista proprietăților salvate, limba (înapoi la Engleză) și tema (înapoi la Luminoasă).",
        ],
        bullets: [
          "Google Chrome: Setări → Confidențialitate și securitate → Cookie-uri terță parte / Setări pentru site-uri → Date stocate pe site-uri.",
          "Apple Safari: Setări / Preferințe → Confidențialitate → Gestionare date site-uri web.",
          "Mozilla Firefox: Setări → Confidențialitate și securitate → Cookie-uri și date ale site-urilor → Gestionare date.",
          "Microsoft Edge: Setări → Cookie-uri și permisiuni pentru site → Gestionare și ștergere cookie-uri și date ale site-urilor.",
        ],
      },
      {
        id: "updates",
        heading: "5. Actualizarea politicii",
        paragraphs: [
          "Dacă vom introduce în viitor instrumente opționale de analiză a traficului sau servicii terțe suplimentare, vom actualiza această Politică de cookie-uri în prealabil și vom implementa un mecanism de consimțământ explicit conform Legii nr. 506/2004 și GDPR.",
          "Pentru întrebări privind această politică, ne poți scrie la contact@east8.ro sau dpo@east8.ro.",
        ],
      },
    ],
  },

  anpc: {
    slug: "anpc",
    navLabel: "ANPC",
    title: "ANPC — Protecția Consumatorilor",
    subtitle:
      "Date obligatorii de identificare ale societății, informarea consumatorilor și canalele oficiale de Soluționare Alternativă a Litigiilor (SAL), actualizate conform Ordinului ANPC nr. 270/2026.",
    updatedLabel: "Decembrie 2026",
    sections: [
      {
        id: "identification",
        heading: "1. Date de identificare societate (Legea nr. 365/2002)",
        paragraphs: [
          "În conformitate cu Legea nr. 365/2002 privind comerțul electronic și OG nr. 21/1992 privind protecția consumatorilor, operatorul platformei premium-east8.com este:",
        ],
        table: {
          columns: ["Element", "Informații oficiale"],
          rows: [
            ["Denumire societate", "PREMIUM EAST8 GROUP SRL"],
            ["Brand", "Premium East8 — Imobiliare din 2004"],
            ["Sediu social", "Str. Sirenelor nr. 49-55, ap. 37, Sector 5, București, România"],
            ["CUI", "52252787"],
            ["Nr. Reg. Com.", "J2025057290006 (înregistrat la 30.07.2025)"],
            ["Contact", "contact@east8.ro · +40 766 346 388"],
            [
              "Natura website-ului",
              "Portofoliu informativ și preluare solicitări de consultanță imobiliară pentru cumpărători, investitori și chiriași corporate. Pe website nu se efectuează plăți online sau comenzi automate.",
            ],
          ],
        },
      },
      {
        id: "transparency",
        heading: "2. Transparență și soluționare amiabilă",
        paragraphs: [
          "Prețurile afișate pe premium-east8.com sunt exprimate transparent în EUR (cu echivalent informativ convertit automat în AED pentru proprietățile din EAU și în RON pentru proprietățile din România). Condițiile de colaborare, comisioanele și termenii contractuali sunt prezentați clar, în scris, înainte de semnarea oricărui contract de intermediere sau consultanță.",
          "Pentru orice sesizare sau nelămurire legată de serviciile noastre, te rugăm să ne contactezi mai întâi la contact@east8.ro sau prin pagina de Contact pentru o rezolvare rapidă și amiabilă.",
        ],
      },
      {
        id: "anpc-sal",
        heading: "3. ANPC și Soluționarea Alternativă a Litigiilor (SAL)",
        paragraphs: [
          "În temeiul OG nr. 38/2015 privind soluționarea alternativă a litigiilor dintre consumatori și comercianți și al Ordinului ANPC nr. 270/2026 (care modifică Ordinul nr. 449/2022), consumatorii persoane fizice pot apela gratuit la mecanismul oficial de Soluționare Alternativă a Litigiilor (SAL) administrat de Autoritatea Națională pentru Protecția Consumatorilor (ANPC).",
          "Autoritatea Națională pentru Protecția Consumatorilor (ANPC) — B-dul Aviatorilor nr. 72, Sector 1, cod poștal 011865, București · Telefonul Consumatorilor: 021 9551.",
        ],
        links: [
          {
            label: "ANPC — Soluționarea Alternativă a Litigiilor (SAL)",
            description: "reclamatiisal.anpc.ro — Platforma oficială SAL",
            href: "https://reclamatiisal.anpc.ro/",
            external: true,
          },
          {
            label: "ANPC — Autoritatea Națională pentru Protecția Consumatorilor",
            description: "anpc.ro — Portalul oficial ANPC și depunere sesizări",
            href: "https://anpc.ro/",
            external: true,
          },
        ],
      },
      {
        id: "eu-odr-update",
        heading: "4. Notă privind închiderea platformei europene SOL (ODR)",
        paragraphs: [
          "În conformitate cu Regulamentul (UE) 2024/3228, vechea platformă europeană de Soluționare Online a Litigiilor (SOL / ODR — ec.europa.eu/consumers/odr) a fost închisă definitiv de Comisia Europeană la 20 iulie 2025. În acord cu Ordinul ANPC nr. 270/2026, trimiterile și pictogramele SOL au fost eliminate.",
          "Pentru aspecte privind drepturile consumatorilor în tranzacții transfrontaliere din Uniunea Europeană (de exemplu, Spania), poți consulta și Centrul European al Consumatorilor România (ECC Romania).",
        ],
        links: [
          {
            label: "Centrul European al Consumatorilor România (ECC Romania)",
            description: "eccromania.ro — Informare și asistență gratuită pentru consumatorii UE",
            href: "https://eccromania.ro/",
            external: true,
          },
        ],
      },
    ],
  },
};

export const LEGAL_DOCUMENTS: Record<Locale, Record<LegalSlug, LegalDocument>> = {
  en: EN_DOCS,
  ro: RO_DOCS,
};

export const LEGAL_SLUGS: readonly LegalSlug[] = ["gdpr", "cookies", "anpc"];
