import { asset } from "@/lib/asset";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import type { L } from "@/lib/i18n";
import { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  SiAngular,
  SiApache,
  SiApachekafka,
  SiElasticsearch,
  SiGithub,
  SiKotlin,
  SiMysql,
  SiOracle,
  SiRabbitmq,
  SiRedis,
  SiSonarqube,
  SiSpringboot,
} from "react-icons/si";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, Icon: IconType): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <Icon className="h-full w-full" aria-label={title} />,
});
// Text mark for tools without a usable logo.
const textMark = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold leading-none">{mark}</span>,
});

const PROJECT_SKILLS = {
  angular: brand("Angular", SiAngular),
  java: brand("Java", FaJava),
  kotlin: brand("Kotlin", SiKotlin),
  springBoot: brand("Spring Boot", SiSpringboot),
  oracle: brand("Oracle", SiOracle),
  mysql: brand("MySQL", SiMysql),
  redis: brand("Redis", SiRedis),
  kafka: brand("Kafka", SiApachekafka),
  rabbitmq: brand("RabbitMQ", SiRabbitmq),
  elasticsearch: brand("Elasticsearch", SiElasticsearch),
  sonarqube: brand("SonarQube", SiSonarqube),
  github: brand("GitHub", SiGithub),
  dubbo: brand("Dubbo", SiApache),
  zookeeper: textMark("ZooKeeper", "ZK"),
  mybatis: textMark("MyBatis / MyBatis-Plus", "MB"),
  ecloud: textMark("eCloud", "eC"),
};

export type Project = {
  id: string;
  category: L;
  title: string;
  /** Card artwork; any aspect ratio (tall pages pan on hover). */
  src: string;
  period: L;
  role: L;
  skills: { frontend: Skill[]; backend: Skill[] };
  content: (t: (text: L) => string) => ReactNode;
  github?: string;
  live?: string;
};

const Section = ({ title, items }: { title: string; items: string[] }) => (
  <>
    <TypographyH3 className="my-4 mt-8">{title}</TypographyH3>
    <ul className="font-mono list-disc ml-5 space-y-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </>
);

const Meta = ({ period, role, stack }: { period: string; role: string; stack: string }) => (
  <div className="font-mono text-sm text-muted-foreground space-y-1 mb-6">
    <p>{role}</p>
    <p>{period}</p>
    <p>{stack}</p>
  </div>
);

const STACK: L = { en: "Tech stack:", fr: "Environnement technique :" };
const MISSIONS: L = { en: "What I did", fr: "Missions" };

const projects: Project[] = [
  {
    id: "festibed",
    category: { en: "Full-stack · personal project", fr: "Full-stack · projet personnel" },
    title: "FestiBed",
    src: asset("/assets/projects-screenshots/festibed/cover.svg"),
    period: { en: "Since Oct 2026", fr: "Depuis oct. 2026" },
    role: { en: "Full-stack developer", fr: "Développeur full-stack" },
    skills: {
      frontend: [PROJECT_SKILLS.angular],
      backend: [
        PROJECT_SKILLS.kotlin,
        PROJECT_SKILLS.springBoot,
        PROJECT_SKILLS.oracle,
        PROJECT_SKILLS.sonarqube,
        PROJECT_SKILLS.ecloud,
        PROJECT_SKILLS.github,
      ],
    },
    content(t) {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            {t({
              en: "A booking platform for festivals and accommodation.",
              fr: "Plateforme de réservation de festivals et d'hébergements.",
            })}
          </TypographyP>
          <Meta
            role={t(this.role)}
            period={t(this.period)}
            stack={`${t(STACK)} Angular, Kotlin, Spring Boot, Oracle, Sonar, eCloud, GitHub`}
          />
          <TypographyP className="font-mono">
            {t({
              en: "A booking platform for festival-goers, organisers and hosts, built on public open data published on data.gouv.fr.",
              fr: "Développement d'une plateforme de réservation destinée aux festivaliers, aux organisateurs et aux hébergeurs à partir de données publiques de data.gouv.fr.",
            })}
          </TypographyP>
          <Section
            title={t(MISSIONS)}
            items={[
              t({
                en: "Collected and analysed the CSV files published on data.gouv.fr; handled missing values, duplicates and format inconsistencies; normalised dates, categories, postcodes and INSEE codes.",
                fr: "Collecte et analyse des fichiers CSV publiés sur data.gouv.fr ; traitement des valeurs manquantes, des doublons et des incohérences de format ; normalisation des dates, catégories, codes postaux et codes INSEE.",
              }),
              t({
                en: "Designed an Oracle relational database modelling festivals, editions, territories, funding bodies and accommodation providers.",
                fr: "Conception d'une base relationnelle Oracle et modélisation des festivals, éditions, territoires, organismes financeurs et établissements d'hébergement.",
              }),
              t({
                en: "Designed and built the back-end features and APIs with Kotlin and Spring Boot.",
                fr: "Conception et développement des fonctionnalités back-end et des API avec Kotlin et Spring Boot.",
              }),
              t({
                en: "Built the platform's pages and interactions in Angular, then integrated the back-end APIs.",
                fr: "Développement des pages et des interactions de la plateforme avec Angular, puis intégration des API back-end.",
              }),
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "derivatives-trading",
    category: { en: "Fintech · back-end", fr: "Fintech · back-end" },
    title: "Derivatives Trading Platform",
    src: asset("/assets/projects-screenshots/derivatives-trading/cover.svg"),
    period: { en: "Oct 2023 – Jul 2024", fr: "oct. 2023 – juil. 2024" },
    role: { en: "Back-end developer", fr: "Développeur back-end" },
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.springBoot,
        PROJECT_SKILLS.mysql,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.mybatis,
        PROJECT_SKILLS.kafka,
      ],
    },
    content(t) {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            {t({
              en: "Currency futures for corporate risk hedging.",
              fr: "Contrats à terme sur devises pour la couverture de risques des entreprises.",
            })}
          </TypographyP>
          <Meta
            role={t(this.role)}
            period={t(this.period)}
            stack={`${t(STACK)} Spring Boot, MySQL, Redis, MyBatis-Plus, Kafka`}
          />
          <TypographyP className="font-mono">
            {t({
              en: "A financial services platform that lets companies hedge their risks by trading currency futures contracts.",
              fr: "Plateforme de services financiers dédiée à la couverture de risques via des transactions de contrats à terme sur devises pour les entreprises.",
            })}
          </TypographyP>
          <Section
            title={t(MISSIONS)}
            items={[
              t({
                en: "Modelled the domain with Domain-Driven Design to structure the transaction flows (order management, matching engine, risk control) and improve maintainability.",
                fr: "Modélisation du domaine selon l'approche DDD pour structurer les flux transactionnels (gestion des ordres, moteur de matching, contrôle des risques) et amélioration de la maintenabilité.",
              }),
              t({
                en: "Optimised critical paths: lower query latency and a faster matching engine thanks to Kafka.",
                fr: "Optimisation des performances critiques : réduction de la latence des requêtes et amélioration du moteur de matching grâce à l'intégration de Kafka.",
              }),
              t({
                en: "Implemented a distributed architecture with redundancy and fault tolerance, ensuring high availability and automatic recovery.",
                fr: "Mise en œuvre d'une architecture distribuée avec mécanismes de redondance et de tolérance aux pannes, garantissant la haute disponibilité et reprise automatique du système.",
              }),
              t({
                en: "Used Redis for high-frequency data to improve transaction response times.",
                fr: "Utilisation de Redis pour la gestion des données à haute fréquence et l'amélioration du temps de réponse des transactions.",
              }),
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "lottery",
    category: { en: "Marketing · micro-service", fr: "Marketing · micro-service" },
    title: "Lottery Draw System",
    src: asset("/assets/projects-screenshots/lottery/cover.svg"),
    period: { en: "Mar 2023 – Oct 2023", fr: "mars 2023 – oct. 2023" },
    role: { en: "Back-end developer & project lead", fr: "Développeur back-end & chef de projet" },
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.springBoot,
        PROJECT_SKILLS.mybatis,
        PROJECT_SKILLS.dubbo,
        PROJECT_SKILLS.rabbitmq,
        PROJECT_SKILLS.mysql,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.elasticsearch,
        PROJECT_SKILLS.zookeeper,
      ],
    },
    content(t) {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            {t({
              en: "High-performance prize draws for a marketing platform.",
              fr: "Tirages au sort haute performance pour une plateforme marketing.",
            })}
          </TypographyP>
          <Meta
            role={t(this.role)}
            period={t(this.period)}
            stack={`${t(STACK)} Spring Boot, MyBatis, Dubbo, RabbitMQ, MySQL, Redis, Elasticsearch, ZooKeeper`}
          />
          <TypographyP className="font-mono">
            {t({
              en: "Designed and built a micro-service at the heart of a marketing platform, used for user acquisition, activation and retention through high-performance prize draws.",
              fr: "Conception et développement d'un micro-service au cœur d'une plateforme marketing, dédié à l'acquisition, l'activation et la fidélisation via des mécanismes de tirage au sort haute performance.",
            })}
          </TypographyP>
          <Section
            title={t(MISSIONS)}
            items={[
              t({
                en: "Designed a DDD architecture that decouples the rule engine, the draw strategies and the rewards module.",
                fr: "Conception d'une architecture DDD avec découplage du moteur de règles, des stratégies de tirage et du module de récompenses.",
              }),
              t({
                en: "Built a decentralised rule engine for user segmentation, with flexibly composable filters run by an internal execution engine.",
                fr: "Mise en place d'un moteur de règles décentralisé pour la segmentation d'utilisateurs et la composition flexible de filtres via un moteur d'exécution interne.",
              }),
              t({
                en: "Implemented database/table routing and sharding plus Redis stock management, handling peaks of 5,000–8,000 TPS during promotional events.",
                fr: "Implémentation d'un mécanisme de routage et de sharding base/table + gestion de stock Redis, supportant des pics de 5000–8000 TPS lors d'événements promotionnels.",
              }),
            ]}
          />
        </div>
      );
    },
  },
];

export default projects;
