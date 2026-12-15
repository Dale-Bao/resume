import { M1_MIAGE, type Programme } from "./miage";
import { asset } from "@/lib/asset";
import type { Lang, L } from "@/lib/i18n";

// order = keycap layout, 6 per row
export enum SkillNames {
  JAVA = "java",
  KOTLIN = "kotlin",
  SPRING_BOOT = "springboot",
  JS = "js",
  VUE = "vue",
  ANGULAR = "angular",
  HTML5 = "html5",
  MYSQL = "mysql",
  ORACLE = "oracle",
  POSTGRES = "postgres",
  REDIS = "redis",
  ELASTICSEARCH = "elasticsearch",
  KAFKA = "kafka",
  RABBITMQ = "rabbitmq",
  DOCKER = "docker",
  JENKINS = "jenkins",
  MAVEN = "maven",
  NGINX = "nginx",
  LINUX = "linux",
  GIT = "git",
  GITHUB = "github",
  SONARQUBE = "sonarqube",
  LOGSTASH = "logstash",
  KIBANA = "kibana",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: L;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const devicon = (name: string) => `${DEVICON}/${name}/${name}-original.svg`;
const keyLogo = (name: string) => asset(`/assets/keyboard/logos/${name}.svg`);

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JAVA]: {
    id: 1,
    name: "java",
    label: "Java",
    shortDescription: {
      en: "my main language for 7+ years of back-end work",
      fr: "mon langage principal depuis plus de 7 ans",
    },
    color: "#f89820",
    icon: devicon("java"),
    keyboardIcon: keyLogo("java"),
    keyboardColor: "#e76f00",
  },
  [SkillNames.KOTLIN]: {
    id: 2,
    name: "kotlin",
    label: "Kotlin",
    shortDescription: {
      en: "concise, null-safe APIs on the JVM",
      fr: "des API concises et null-safe sur la JVM",
    },
    color: "#7f52ff",
    icon: devicon("kotlin"),
    keyboardIcon: keyLogo("kotlin"),
    keyboardColor: "#7f52ff",
  },
  [SkillNames.SPRING_BOOT]: {
    id: 3,
    name: "springboot",
    label: "Spring Boot",
    shortDescription: {
      en: "micro-services and REST APIs, banking-grade",
      fr: "micro-services et API REST, niveau bancaire",
    },
    color: "#6db33f",
    icon: devicon("spring"),
    keyboardIcon: keyLogo("springboot"),
    keyboardColor: "#5a9e2f",
  },
  [SkillNames.JS]: {
    id: 4,
    name: "js",
    label: "JavaScript",
    shortDescription: {
      en: "the glue of every web front-end",
      fr: "la colle de tous les front-ends web",
    },
    color: "#f0db4f",
    icon: devicon("javascript"),
    keyboardIcon: keyLogo("js"),
    keyboardColor: "#ff9408",
  },
  [SkillNames.VUE]: {
    id: 5,
    name: "vue",
    label: "Vue",
    shortDescription: {
      en: "reactive UIs for internal and client apps",
      fr: "des interfaces réactives pour applis internes et clients",
    },
    color: "#41b883",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    keyboardIcon: keyLogo("vue"),
    keyboardColor: "#00b880",
  },
  [SkillNames.ANGULAR]: {
    id: 6,
    name: "angular",
    label: "Angular",
    shortDescription: {
      en: "structured front-ends, used on FestiBed",
      fr: "des front-ends structurés, utilisé sur FestiBed",
    },
    color: "#dd0031",
    icon: devicon("angular"),
    keyboardIcon: keyLogo("angular"),
    keyboardColor: "#c3002f",
  },
  [SkillNames.HTML5]: {
    id: 7,
    name: "html5",
    label: "HTML5",
    shortDescription: {
      en: "mobile H5 pages and semantic markup",
      fr: "pages mobiles H5 et balisage sémantique",
    },
    color: "#e34f26",
    icon: devicon("html5"),
    keyboardIcon: keyLogo("html5"),
    keyboardColor: "#e34f26",
  },
  [SkillNames.MYSQL]: {
    id: 8,
    name: "mysql",
    label: "MySQL",
    shortDescription: {
      en: "sharding by database and table for high TPS",
      fr: "sharding base/table pour un TPS élevé",
    },
    color: "#4479a1",
    icon: devicon("mysql"),
    keyboardIcon: keyLogo("mysql"),
    keyboardColor: "#00758f",
  },
  [SkillNames.ORACLE]: {
    id: 9,
    name: "oracle",
    label: "Oracle",
    shortDescription: {
      en: "relational modelling for banking data",
      fr: "modélisation relationnelle de données bancaires",
    },
    color: "#f80000",
    icon: devicon("oracle"),
    keyboardIcon: keyLogo("oracle"),
    keyboardColor: "#c74634",
  },
  [SkillNames.POSTGRES]: {
    id: 10,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: {
      en: "the open-source relational workhorse",
      fr: "le cheval de trait relationnel open source",
    },
    color: "#336791",
    icon: devicon("postgresql"),
    keyboardIcon: keyLogo("postgres"),
    keyboardColor: "#146888",
  },
  [SkillNames.REDIS]: {
    id: 11,
    name: "redis",
    label: "Redis",
    shortDescription: {
      en: "caching, stock counters and hot data",
      fr: "cache, gestion de stock et données chaudes",
    },
    color: "#dc382d",
    icon: devicon("redis"),
    keyboardIcon: keyLogo("redis"),
    keyboardColor: "#d82c20",
  },
  [SkillNames.ELASTICSEARCH]: {
    id: 12,
    name: "elasticsearch",
    label: "Elasticsearch",
    shortDescription: {
      en: "full-text search and log analytics",
      fr: "recherche plein texte et analyse de logs",
    },
    color: "#00bfb3",
    icon: devicon("elasticsearch"),
    keyboardIcon: keyLogo("elasticsearch"),
    keyboardColor: "#00a9a5",
  },
  [SkillNames.KAFKA]: {
    id: 13,
    name: "kafka",
    label: "Kafka",
    shortDescription: {
      en: "event streaming for the matching engine",
      fr: "streaming d'événements pour le moteur de matching",
    },
    color: "#ffffff",
    icon: devicon("apachekafka"),
    keyboardIcon: keyLogo("kafka"),
    keyboardColor: "#231f20",
  },
  [SkillNames.RABBITMQ]: {
    id: 14,
    name: "rabbitmq",
    label: "RabbitMQ",
    shortDescription: {
      en: "reliable async messaging between services",
      fr: "messagerie asynchrone fiable entre services",
    },
    color: "#ff6600",
    icon: devicon("rabbitmq"),
    keyboardIcon: keyLogo("rabbitmq"),
    keyboardColor: "#ff6600",
  },
  [SkillNames.DOCKER]: {
    id: 15,
    name: "docker",
    label: "Docker",
    shortDescription: {
      en: "same container from laptop to production",
      fr: "le même conteneur du poste à la production",
    },
    color: "#2496ed",
    icon: devicon("docker"),
    keyboardIcon: keyLogo("docker"),
    keyboardColor: "#009fe8",
  },
  [SkillNames.JENKINS]: {
    id: 16,
    name: "jenkins",
    label: "Jenkins",
    shortDescription: {
      en: "CI/CD pipelines that build and ship",
      fr: "des pipelines CI/CD qui construisent et livrent",
    },
    color: "#d24939",
    icon: devicon("jenkins"),
    keyboardIcon: keyLogo("jenkins"),
    keyboardColor: "#335061",
  },
  [SkillNames.MAVEN]: {
    id: 17,
    name: "maven",
    label: "Maven",
    shortDescription: {
      en: "builds and dependencies for Java projects",
      fr: "builds et dépendances des projets Java",
    },
    color: "#c71a36",
    icon: devicon("maven"),
    keyboardIcon: keyLogo("maven"),
    keyboardColor: "#c71a36",
  },
  [SkillNames.NGINX]: {
    id: 18,
    name: "nginx",
    label: "Nginx",
    shortDescription: {
      en: "reverse proxy and load balancing",
      fr: "reverse proxy et répartition de charge",
    },
    color: "#009639",
    icon: devicon("nginx"),
    keyboardIcon: keyLogo("nginx"),
    keyboardColor: "#00a20b",
  },
  [SkillNames.LINUX]: {
    id: 19,
    name: "linux",
    label: "Linux",
    shortDescription: {
      en: "where all my services run",
      fr: "là où tournent tous mes services",
    },
    color: "#fcc624",
    icon: devicon("linux"),
    keyboardIcon: keyLogo("linux"),
    keyboardColor: "#333537",
  },
  [SkillNames.GIT]: {
    id: 20,
    name: "git",
    label: "Git",
    shortDescription: {
      en: "branches, reviews and clean history",
      fr: "branches, revues et historique propre",
    },
    color: "#f1502f",
    icon: devicon("git"),
    keyboardIcon: keyLogo("git"),
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 21,
    name: "github",
    label: "GitHub",
    shortDescription: {
      en: "code hosting and team collaboration",
      fr: "hébergement du code et travail en équipe",
    },
    color: "#ffffff",
    icon: devicon("github"),
    keyboardIcon: keyLogo("github"),
    keyboardColor: "#24292f",
  },
  [SkillNames.SONARQUBE]: {
    id: 22,
    name: "sonarqube",
    label: "SonarQube",
    shortDescription: {
      en: "code quality gates on every build",
      fr: "contrôle qualité du code à chaque build",
    },
    color: "#4e9bcd",
    icon: devicon("sonarqube"),
    keyboardIcon: keyLogo("sonarqube"),
    keyboardColor: "#126ed3",
  },
  [SkillNames.LOGSTASH]: {
    id: 23,
    name: "logstash",
    label: "Logstash",
    shortDescription: {
      en: "the L in ELK: log collection pipelines",
      fr: "le L d'ELK : collecte des logs",
    },
    color: "#00bfb3",
    icon: devicon("logstash"),
    keyboardIcon: keyLogo("logstash"),
    keyboardColor: "#005571",
  },
  [SkillNames.KIBANA]: {
    id: 24,
    name: "kibana",
    label: "Kibana",
    shortDescription: {
      en: "the K in ELK: dashboards over logs",
      fr: "le K d'ELK : tableaux de bord sur les logs",
    },
    color: "#e8478b",
    icon: devicon("kibana"),
    keyboardIcon: keyLogo("kibana"),
    keyboardColor: "#e8478b",
  },
};

/** "YYYY-MM" or "present". */
export type MonthStamp = `${number}-${number}` | "present";

const MONTHS: Record<Lang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
};

export const formatMonth = (stamp: MonthStamp, lang: Lang) => {
  if (stamp === "present") return lang === "fr" ? "Aujourd'hui" : "Present";
  const [year, month] = stamp.split("-").map(Number);
  return `${MONTHS[lang][month - 1]} ${year}`;
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: MonthStamp; end: MonthStamp }[];
  title: L;
  company: string;
  location: L;
  /** Optional one-line note shown under the company. */
  note?: L;
  description: L[];
  skills: SkillNames[];
  /** Key projects delivered in this role. */
  projects?: ExperienceProject[];
};

export type ExperienceProject = {
  name: L;
  role: L;
  stack: string;
  summary: L;
  highlights: L[];
};

const PROJECT_DERIVATIVES: ExperienceProject = {
  name: { en: "Financial derivatives trading platform", fr: "Plateforme de trading de produits dérivés" },
  role: { en: "Back-end developer", fr: "Développeur back-end" },
  stack: "Spring Boot · MySQL · Redis · MyBatis-Plus · Kafka · MQ · DDD",
  summary: {
    en: "Hedging platform that lets companies trade foreign-currency futures.",
    fr: "Plateforme de couverture permettant aux entreprises de négocier des contrats à terme sur devises.",
  },
  highlights: [
    {
      en: "Built the platform architecture on a DDD layered structure; took part in requirements analysis, feasibility studies, technology selection and domain modelling.",
      fr: "Construction de l'architecture de la plateforme selon une structure en couches DDD ; participation à l'analyse des besoins, aux études de faisabilité, au choix des technologies et à la modélisation du domaine.",
    },
    {
      en: "Optimised the code to cut trade-request latency and speed up order matching, using Kafka for efficient trade processing.",
      fr: "Optimisation du code pour réduire la latence des ordres et accélérer l'appariement, avec Kafka pour un traitement efficace des transactions.",
    },
    {
      en: "Maintained the distributed architecture so load is shared across nodes, with real-time and accurate trade execution.",
      fr: "Maintenance de l'architecture distribuée pour répartir la charge entre les nœuds, avec une exécution des transactions en temps réel et fiable.",
    },
    {
      en: "Designed redundancy and failover so the platform recovers automatically when a node or service fails.",
      fr: "Conception de mécanismes de redondance et de tolérance aux pannes pour un rétablissement automatique en cas de défaillance d'un nœud ou d'un service.",
    },
  ],
};

const PROJECT_EDU_PLATFORM: ExperienceProject = {
  name: { en: "Xingwen smart education platform", fr: "Plateforme éducative Xingwen" },
  role: { en: "Back-end developer & project manager", fr: "Développeur back-end & chef de projet" },
  stack: "Vue · Spring Boot · MySQL · Redis · MyBatis-Plus · RocketMQ · XXL-Job",
  summary: {
    en: "Learning platform for students (B2C) and management platform for training organisations (B2B).",
    fr: "Plateforme d'apprentissage pour les apprenants (B2C) et de gestion pour les organismes de formation (B2B).",
  },
  highlights: [
    {
      en: "Designed the whole database schema, developed the back end and built simple H5 pages.",
      fr: "Conception de l'ensemble du schéma de base de données, développement du back-end et de pages H5 simples.",
    },
    {
      en: "Learners follow paid courses through on-demand video, live streams and articles; developed the coupon module.",
      fr: "Les apprenants suivent les cours payants en vidéo à la demande, en direct ou en format texte ; développement du module de coupons.",
    },
    {
      en: "Developed the community module; the platform pays organisations automatically, deducting fees and taxes by rule, and lets them manage courses and reconcile accounts.",
      fr: "Développement du module communautaire ; la plateforme reverse automatiquement les recettes aux organismes, déduction faite des frais et taxes, et leur permet de gérer leurs cours et de rapprocher leurs comptes.",
    },
  ],
};

const PROJECT_DB_ROUTER: ExperienceProject = {
  name: { en: "DB-Router: database routing component", fr: "DB-Router : composant de routage de bases de données" },
  role: { en: "Back-end developer", fr: "Développeur back-end" },
  stack: "AOP · AbstractRoutingDataSource · MyBatis Plugin (StatementHandler) · hashing · ThreadLocal",
  summary: {
    en: "Routing component for sharded databases: database + table sharding, database-only or table-only, two-key routing, with pluggable monitoring, scanning and strategy rules. Validated with Strict Avalanche Criterion (SAC) tests for an even hash spread.",
    fr: "Composant de routage pour bases partitionnées : partitionnement base + table, base seule ou table seule, routage sur deux champs, avec règles de supervision, d'analyse et de stratégie extensibles. Validé par des tests SAC (critère d'avalanche strict) pour garantir une bonne dispersion.",
  },
  highlights: [
    {
      en: "Designed the component's architecture, splitting responsibilities with design patterns.",
      fr: "Conception de l'architecture du composant, en répartissant les responsabilités à l'aide de patrons de conception.",
    },
    {
      en: "Compared square, division, multiplication, hash and Fibonacci hashing with avalanche tests, then implemented the best fit for routing.",
      fr: "Comparaison des hachages par carré, division, multiplication, hachage classique et Fibonacci via des tests d'avalanche, puis implémentation de la méthode la plus adaptée.",
    },
    {
      en: "Wrote a MyBatis plugin that rewrites table names in SQL at runtime, plus monitoring and logging of executed SQL for debugging.",
      fr: "Développement d'un plugin MyBatis qui réécrit dynamiquement les noms de tables dans le SQL, avec supervision et journalisation des requêtes pour le débogage.",
    },
  ],
};

const PROJECT_LOTTERY: ExperienceProject = {
  name: { en: "Lottery: marketing campaign microservice", fr: "Lottery : microservice de tirage au sort marketing" },
  role: { en: "Back-end developer", fr: "Développeur back-end" },
  stack: "Spring Boot · MyBatis · Dubbo · MQ · MySQL · XDB-Router · Elasticsearch · ZooKeeper",
  summary: {
    en: "Key microservice of the marketing platform, used to acquire, activate and retain users. DDD split it into domain services: rule engine, draw strategies, campaign mechanics and prize delivery.",
    fr: "Microservice clé de la plateforme marketing, destiné à l'acquisition, l'activation et la fidélisation des utilisateurs. Le DDD l'a découpé en services de domaine : moteur de règles, stratégies de tirage, mécaniques de campagne et distribution des lots.",
  },
  highlights: [
    {
      en: "Set up the whole system architecture on a DDD layered structure.",
      fr: "Mise en place de toute l'architecture du système selon une structure en couches DDD.",
    },
    {
      en: "Combined factory, proxy, template, composite and strategy patterns for a system that is easy to maintain and extend.",
      fr: "Combinaison des patrons fabrique, proxy, patron de méthode, composite et stratégie pour un système facile à maintenir et à faire évoluer.",
    },
    {
      en: "Built a decentralised rule engine for user filtering (eligibility, audience, risk control, A/B testing), composable through logic extensions.",
      fr: "Création d'un moteur de règles décentralisé pour le filtrage des utilisateurs (éligibilité, ciblage, contrôle des risques, tests A/B), composable par extensions.",
    },
    {
      en: "For flash-sale peaks of 5,000–8,000 TPS, developed the XDB-Router Spring Boot starter: flexible sharding, Redis stock sharding and sliding stock blocks. Proven in several major sales and horizontally scalable.",
      fr: "Pour des pics de ventes flash de 5 000 à 8 000 TPS, développement du starter Spring Boot XDB-Router : partitionnement flexible, partitionnement du stock dans Redis et blocs de stock glissants. Éprouvé lors de plusieurs grandes promotions et scalable horizontalement.",
    },
  ],
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2025-03", end: "2025-06" }],
    title: {
      en: "Senior Software Design & Development Engineer",
      fr: "Ingénieur Senior de Conception et Développement",
    },
    company: "Industrial and Commercial Bank of China (ICBC)",
    location: { en: "Hangzhou, China", fr: "Hangzhou, Chine" },
    note: {
      en: "One of the four largest banks in China",
      fr: "Une des 4 plus grandes banques en Chine",
    },
    description: [
      {
        en: "Designed and developed banking applications and a financing platform for farmers.",
        fr: "Conception et développement d'applications bancaires et d'une plateforme de financement destinée aux agriculteurs.",
      },
    ],
    skills: [SkillNames.JAVA, SkillNames.SPRING_BOOT],
  },
  {
    id: 2,
    periods: [{ start: "2023-10", end: "2024-07" }],
    title: {
      en: "Senior Software Design & Development Engineer",
      fr: "Ingénieur Senior de Conception et Développement",
    },
    company: "China Merchants Bank",
    location: { en: "Hangzhou, China", fr: "Hangzhou, Chine" },
    description: [
      {
        en: "Designed and developed banking applications and financial platforms, notably for derivative products.",
        fr: "Conception et développement d'applications bancaires et de plateformes financières, notamment dans le domaine des produits dérivés.",
      },
      {
        en: "Built Java back-end services and integrated components into a distributed architecture.",
        fr: "Développement de services backend en Java et participation à l'intégration de composants dans une architecture distribuée.",
      },
    ],
    skills: [
      SkillNames.JAVA,
      SkillNames.SPRING_BOOT,
      SkillNames.MYSQL,
      SkillNames.REDIS,
      SkillNames.KAFKA,
    ],
    projects: [PROJECT_DERIVATIVES],
  },
  {
    id: 3,
    periods: [{ start: "2017-08", end: "2023-10" }],
    title: {
      en: "Project Manager & Developer",
      fr: "Chef de projet & Développeur",
    },
    company: "Hangzhou Xueneng Technology Co., Ltd.",
    location: { en: "Hangzhou, China", fr: "Hangzhou, Chine" },
    description: [
      {
        en: "Developed and optimised full-stack web applications.",
        fr: "Développement et optimisation d'applications web full-stack.",
      },
      {
        en: "Managed projects end to end, from requirements gathering to delivery.",
        fr: "Gestion de projets, du recueil des besoins à la livraison.",
      },
      {
        en: "Coordinated developers and worked directly with clients.",
        fr: "Coordination des développeurs et échanges avec les clients.",
      },
    ],
    skills: [
      SkillNames.JAVA,
      SkillNames.SPRING_BOOT,
      SkillNames.VUE,
      SkillNames.MYSQL,
      SkillNames.REDIS,
      SkillNames.RABBITMQ,
      SkillNames.ELASTICSEARCH,
    ],
    projects: [PROJECT_EDU_PLATFORM, PROJECT_LOTTERY, PROJECT_DB_ROUTER],
  },
  {
    id: 4,
    periods: [{ start: "2017-02", end: "2017-08" }],
    title: {
      en: "Software Engineer (internship)",
      fr: "Ingénieur Logiciel (stage)",
    },
    company: "Hangzhou Buchang Technology Co., Ltd.",
    location: { en: "Hangzhou, China", fr: "Hangzhou, Chine" },
    description: [
      {
        en: "Developed university–industry cooperation projects.",
        fr: "Développement de projets de coopération université-entreprise.",
      },
    ],
    skills: [SkillNames.JAVA, SkillNames.JS],
  },
];

export type Education = {
  id: number;
  start: MonthStamp;
  end: MonthStamp;
  degree: L;
  school: L;
  location: L;
  /** Clickable: opens courses + skills. */
  programme?: Programme;
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    start: "2026-09",
    end: "present",
    degree: {
      en: "Master's degree in MIAGE (Information Systems & Business Computing)",
      fr: "Master MIAGE",
    },
    school: { en: "Université Grenoble Alpes", fr: "Université Grenoble Alpes" },
    location: { en: "Grenoble, France", fr: "Grenoble, France" },
    programme: M1_MIAGE,
  },
  {
    id: 2,
    start: "2025-09",
    end: "2026-06",
    degree: {
      en: "Intensive French language programme",
      fr: "Formation intensive d'apprentissage du français",
    },
    school: { en: "Université de Lorraine", fr: "Université de Lorraine" },
    location: { en: "Metz, France", fr: "Metz, France" },
  },
  {
    id: 3,
    start: "2013-09",
    end: "2017-06",
    degree: {
      en: "Bachelor's degree in Computer Science",
      fr: "Licence en Informatique",
    },
    school: {
      en: "Zhejiang University of Science and Technology",
      fr: "Université de Science et Technologie de Zhejiang",
    },
    location: { en: "Hangzhou, China", fr: "Hangzhou, Chine" },
  },
];

export const LANGUAGES: { name: L; level: L }[] = [
  { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "Fluent", fr: "Courant" } },
  { name: { en: "Chinese", fr: "Chinois" }, level: { en: "Native", fr: "Langue maternelle" } },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
