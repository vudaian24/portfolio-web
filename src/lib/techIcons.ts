// Icons for the tech-skill chips (About skills, project tags, case study stack).
//
// Every icon is a static SVG under public/icons:
// - public/icons/aws: AWS Architecture Icons (official asset package, 48 px
//   service icons, plus the AWS Cloud group logo for plain "AWS"), used for
//   AWS services.
// - public/icons/brands: brand logos from Simple Icons (CC0, brand colour
//   baked in), plus the official External Secrets (Apache-2.0), jq, systemd
//   (LGPL-2.1) and LocalStack (mark only, from localstack/docs) logos, and a
//   neutral sparkle for OpenAI, which has no Simple Icons entry.
//
// `tone` marks logos whose brand colour lacks contrast on one theme: "dark"
// logos are lightened in dark mode, "light" logos darkened in light mode
// (see .tech-icon in globals.css).

export type TechIcon = {
  src: string;
  tone?: "dark" | "light";
};

const aws = (name: string): TechIcon => ({ src: `/icons/aws/${name}.svg` });
const brand = (name: string, tone?: TechIcon["tone"]): TechIcon => ({
  src: `/icons/brands/${name}.svg`,
  ...(tone ? { tone } : {}),
});

export const TECH_ICONS = {
  // AWS services
  aws: aws("aws"),
  awsAurora: aws("aurora"),
  awsBedrock: aws("bedrock"),
  awsCloudfront: aws("cloudfront"),
  awsCloudwatch: aws("cloudwatch"),
  awsEcr: aws("ecr"),
  awsEcs: aws("ecs"),
  awsEks: aws("eks"),
  awsElasticache: aws("elasticache"),
  awsEventbridge: aws("eventbridge"),
  awsFargate: aws("fargate"),
  awsIam: aws("iam"),
  awsLambda: aws("lambda"),
  awsSecretsManager: aws("secrets-manager"),
  awsSes: aws("ses"),
  awsSqs: aws("sqs"),
  awsSystemsManager: aws("systems-manager"),
  awsVpc: aws("vpc"),
  awsWaf: aws("waf"),
  // Tools and brands
  argo: brand("argo"),
  bash: brand("gnubash"),
  cloudflare: brand("cloudflare"),
  docker: brand("docker"),
  externalSecrets: brand("external-secrets"),
  gemini: brand("googlegemini"),
  githubActions: brand("githubactions"),
  grafana: brand("grafana"),
  helm: brand("helm", "dark"),
  jenkins: brand("jenkins"),
  jq: brand("jq", "dark"),
  kubernetes: brand("kubernetes"),
  langchain: brand("langchain", "light"),
  linux: brand("linux", "light"),
  liquibase: brand("liquibase"),
  localstack: brand("localstack"),
  mongodb: brand("mongodb"),
  mysql: brand("mysql"),
  nestjs: brand("nestjs"),
  nginx: brand("nginx"),
  nodejs: brand("nodejs"),
  openai: brand("openai"),
  postgresql: brand("postgresql"),
  prometheus: brand("prometheus"),
  proxmox: brand("proxmox"),
  python: brand("python"),
  redis: brand("redis"),
  sonarqube: brand("sonarqube"),
  systemd: brand("systemd"),
  terraform: brand("terraform"),
  trivy: brand("trivy", "dark"),
  typescript: brand("typescript"),
} as const satisfies Record<string, TechIcon>;

export type TechIconId = keyof typeof TECH_ICONS;

/** Project, case-study and experience tags; each shows its icons before the label. */
export const TAG_ICONS = {
  AWS: ["aws"],
  Bash: ["bash"],
  Jenkins: ["jenkins"],
  LocalStack: ["localstack"],
  "Amazon EKS": ["awsEks"],
  // No ELB icon in public/icons/aws; the chip shows the label only
  ALB: [],
  "Argo CD": ["argo"],
  "Aurora PostgreSQL": ["awsAurora"],
  "AWS Bedrock": ["awsBedrock"],
  "CloudFront + WAF": ["awsCloudfront", "awsWaf"],
  Cloudflare: ["cloudflare"],
  Docker: ["docker"],
  "ECS Fargate": ["awsEcs", "awsFargate"],
  ECR: ["awsEcr"],
  EKS: ["awsEks"],
  ElastiCache: ["awsElasticache"],
  EventBridge: ["awsEventbridge"],
  "External Secrets": ["externalSecrets"],
  Gemini: ["gemini"],
  "GitHub Actions": ["githubActions"],
  "Grafana Cloud": ["grafana"],
  Helm: ["helm"],
  Lambda: ["awsLambda"],
  LangChain: ["langchain"],
  Liquibase: ["liquibase"],
  OpenAI: ["openai"],
  Prometheus: ["prometheus"],
  SonarQube: ["sonarqube"],
  "SQS / SES": ["awsSqs", "awsSes"],
  SSM: ["awsSystemsManager"],
  Terraform: ["terraform"],
} as const satisfies Record<string, readonly TechIconId[]>;

export type TechTag = keyof typeof TAG_ICONS;
