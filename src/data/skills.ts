import type { Skill, SkillCategory } from '@/types'
import { categories } from '@/types'

export { categories }
export type { Skill, SkillCategory }

export const skills: Skill[] = [
  {
    id: 'entra',
    name: 'Entra ID',
    category: 'cloud',
    weight: 1.05,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description:
          'Microsoft Entra ID for identity: Azure AD, B2C, and the token path in front of customer and dealer apps.',
      },
    ],
    relatedSkills: ['oauth', 'oidc', 'msal', 'tokens', 'pkce'],
  },
  {
    id: 'appservice',
    name: 'App Service',
    category: 'cloud',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Azure App Service for hosted APIs and web apps in the GM stack.',
      },
    ],
    relatedSkills: ['aks', 'docker', 'dotnet', 'aspnet'],
  },
  {
    id: 'keyvault',
    name: 'Key Vault',
    category: 'cloud',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Managed application secrets and keys with Azure Key Vault as part of the Azure service stack.',
      },
    ],
    relatedSkills: ['entra', 'terraform', 'appconfig'],
  },
  {
    id: 'appconfig',
    name: 'App Config',
    category: 'cloud',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Azure App Configuration for feature flags and environment settings.',
      },
    ],
    relatedSkills: ['keyvault', 'terraform', 'appservice'],
  },
  {
    id: 'aks',
    name: 'AKS',
    category: 'cloud',
    weight: 1.2,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Worked with containerized services on Azure Kubernetes Service and introduced controlled releases using Kubernetes and Argo Rollouts.',
      },
    ],
    relatedSkills: ['kubernetes', 'argorollouts', 'acr', 'docker', 'terraform', 'microservices'],
  },
  {
    id: 'servicebus',
    name: 'Service Bus',
    category: 'cloud',
    weight: 1.0,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Azure Service Bus for async work between microservices.',
      },
    ],
    relatedSkills: ['microservices', 'rest', 'aks'],
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'cloud',
    weight: 1.05,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Infrastructure as Code with Terraform across Azure resources.',
      },
    ],
    relatedSkills: ['aks', 'keyvault', 'appconfig', 'azdo'],
  },
  {
    id: 'pcf',
    name: 'PCF',
    category: 'cloud',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Pivotal Cloud Foundry on the way in. The work since has been migrating those apps onto Azure.',
      },
    ],
    relatedSkills: ['aks', 'docker', 'cicd'],
  },
  {
    id: 'az900',
    name: 'AZ-900',
    category: 'cloud',
    weight: 0.85,
    contexts: [
      {
        organization: 'Certification',
        description:
          'Microsoft Certified: Azure Fundamentals (AZ-900), covering foundational Azure cloud concepts and services.',
      },
    ],
    relatedSkills: ['terraform', 'aks', 'appservice'],
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'languages',
    weight: 1.3,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description:
          'Developed C# APIs and services as part of the .NET backend for enterprise applications at General Motors.',
      },
      {
        organization: 'Hawaiian Airlines',
        role: 'Software engineer intern',
        year: '2021 — 2022',
        description: 'C# on the Hawaiian mobile client.',
      },
    ],
    relatedSkills: ['dotnet', 'aspnet', 'xamarin'],
  },
  {
    id: 'dotnet',
    name: '.NET',
    category: 'languages',
    weight: 1.3,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Refactored a legacy .NET API into modular services, with shared observability across application workflows.',
      },
    ],
    relatedSkills: ['csharp', 'aspnet', 'dapper', 'xunit', 'otel'],
  },
  {
    id: 'aspnet',
    name: 'ASP.NET Core',
    category: 'backend',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Built ASP.NET Core APIs as part of the backend for enterprise applications and distributed services.',
      },
    ],
    relatedSkills: ['dotnet', 'rest', 'csharp'],
  },
  {
    id: 'ts',
    name: 'TypeScript',
    category: 'languages',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Typed frontends on Angular 19 — the UI half of the GM applications.',
      },
    ],
    relatedSkills: ['angular', 'js', 'rxjs'],
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'languages',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        description:
          'JavaScript is part of my frontend toolkit alongside TypeScript and Angular.',
      },
    ],
    relatedSkills: ['ts', 'html', 'css'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    weight: 0.9,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'Python in the toolbox for scripting and AI coursework at UT Austin.',
      },
    ],
    relatedSkills: ['pytorch', 'huggingface', 'numpy', 'ml'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    weight: 0.85,
    contexts: [
      {
        organization: 'Languages',
        description:
          'Java is part of my programming language toolkit alongside C#, Python, TypeScript, and SQL.',
      },
    ],
    relatedSkills: ['csharp', 'ts'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    weight: 1.05,
    contexts: [
      {
        organization: 'General Motors',
        description: 'SQL against Postgres, MySQL, and SQLite depending on the system.',
      },
    ],
    relatedSkills: ['postgres', 'mysql', 'sqlite', 'dapper'],
  },
  {
    id: 'xamarin',
    name: 'Xamarin',
    category: 'languages',
    weight: 1.05,
    contexts: [
      {
        organization: 'Hawaiian Airlines',
        role: 'Software engineer intern',
        year: '2021 — 2022',
        description:
          'Xamarin Forms on the Hawaiian Airlines app: maps, geolocation, and a live flight widget.',
      },
    ],
    relatedSkills: ['sqlite', 'csharp', 'dotnet', 'jenkins'],
  },
  {
    id: 'microservices',
    name: 'Microservices',
    category: 'architecture',
    weight: 1.25,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Architected and developed microservices for a custom CRM ecosystem, enabling business administrators to configure campaigns, delivery platforms, and personalized customer-facing content.',
      },
    ],
    relatedSkills: ['rest', 'eventdriven', 'servicebus', 'aks', 'otel', 'datadog'],
  },
  {
    id: 'rest',
    name: 'REST',
    category: 'backend',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Developed reusable REST APIs for the services behind campaigns, delivery platforms, and customer-facing content.',
      },
    ],
    relatedSkills: ['microservices', 'aspnet', 'postman'],
  },
  {
    id: 'oauth',
    name: 'OAuth 2.0',
    category: 'architecture',
    weight: 1.05,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Worked with OAuth 2.0 as part of application authorization and API security.',
      },
    ],
    relatedSkills: ['oidc', 'pkce', 'msal', 'entra', 'tokens'],
  },
  {
    id: 'oidc',
    name: 'OIDC',
    category: 'architecture',
    weight: 1.0,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Used OpenID Connect for application sign-in alongside OAuth 2.0.',
      },
    ],
    relatedSkills: ['oauth', 'entra', 'msal'],
  },
  {
    id: 'pkce',
    name: 'PKCE',
    category: 'architecture',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Used PKCE with authorization code flows for public clients.',
      },
    ],
    relatedSkills: ['oauth', 'oidc', 'msal'],
  },
  {
    id: 'msal',
    name: 'MSAL',
    category: 'architecture',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Used MSAL for Microsoft identity integration and token acquisition.',
      },
    ],
    relatedSkills: ['entra', 'oauth', 'tokens'],
  },
  {
    id: 'tokens',
    name: 'Tokens',
    category: 'architecture',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Token-based authentication across the API surface.',
      },
    ],
    relatedSkills: ['oauth', 'msal', 'entra'],
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'data',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Worked with PostgreSQL as part of the data layer for enterprise applications and distributed services.',
      },
    ],
    relatedSkills: ['sql', 'dapper', 'redis', 'dbeaver'],
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'data',
    weight: 1.0,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Redis for cache and fast lookups next to the databases.',
      },
    ],
    relatedSkills: ['postgres', 'microservices'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'data',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        description:
          'MySQL is part of my relational database toolkit alongside PostgreSQL and SQL.',
      },
    ],
    relatedSkills: ['sql', 'dbeaver'],
  },
  {
    id: 'dapper',
    name: 'Dapper',
    category: 'data',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Used Dapper for SQL data access from .NET services.',
      },
    ],
    relatedSkills: ['sql', 'postgres', 'csharp', 'dotnet'],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'data',
    weight: 0.85,
    contexts: [
      {
        organization: 'Hawaiian Airlines',
        role: 'Software engineer intern',
        year: '2021 — 2022',
        description: 'SQLite on the Hawaiian Airlines mobile client.',
      },
    ],
    relatedSkills: ['xamarin', 'sql'],
  },
  {
    id: 'gha',
    name: 'GitHub Actions',
    category: 'devops',
    weight: 1.3,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Automated organization-wide container delivery with reusable GitHub Actions that publish images to Azure Container Registry and update GitOps image tags for Argo CD.',
      },
    ],
    relatedSkills: ['acr', 'argocd', 'gitops', 'cicd', 'docker', 'github-mcp'],
  },
  {
    id: 'azdo',
    name: 'Azure DevOps',
    category: 'devops',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Azure DevOps pipelines as part of building CI/CD for the Azure migration.',
      },
    ],
    relatedSkills: ['cicd', 'docker', 'aks', 'terraform'],
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    category: 'devops',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Automated container delivery with reusable workflows that connect image publishing, GitOps updates, and Kubernetes deployment.',
      },
    ],
    relatedSkills: ['gha', 'acr', 'gitops', 'argocd', 'argorollouts', 'docker', 'azdo'],
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Worked with containerized services and delivery workflows that publish images to Azure Container Registry.',
      },
    ],
    relatedSkills: ['acr', 'kubernetes', 'aks', 'cicd'],
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'devops',
    weight: 0.85,
    contexts: [
      {
        organization: 'Hawaiian Airlines',
        role: 'Software engineer intern',
        year: '2021 — 2022',
        description: 'Jenkins on the Hawaiian Airlines internship stack.',
      },
    ],
    relatedSkills: ['xamarin', 'cicd'],
  },
  {
    id: 'datadog',
    name: 'Datadog',
    category: 'observability',
    weight: 1.3,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Instrumented critical workflows and built metric monitors, SLO alerts, and dashboards to improve application reliability and performance.',
      },
    ],
    relatedSkills: ['otel', 'otlp', 'synthetics', 'slo', 'incidentagent', 'datadog-mcp'],
  },
  {
    id: 'otel',
    name: 'OpenTelemetry',
    category: 'observability',
    weight: 1.25,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Standardized organization-wide observability through a shared OpenTelemetry library with PII masking, span enrichment, and log filtering.',
      },
    ],
    relatedSkills: ['otlp', 'datadog', 'dotnet', 'microservices'],
  },
  {
    id: 'kibana',
    name: 'Kibana',
    category: 'observability',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        description: 'Kibana for log search when the trail is in Elastic.',
      },
    ],
    relatedSkills: ['grafana', 'datadog', 'otel'],
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'observability',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        description: 'Grafana dashboards for the metrics that Datadog is not already covering.',
      },
    ],
    relatedSkills: ['datadog', 'kibana', 'otel'],
  },
  {
    id: 'synthetics',
    name: 'Synthetic Monitors',
    category: 'observability',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description:
          'Engineered reusable, multi-environment browser and API synthetic monitoring with Playwright, incident paging, detailed logs, and BrowserStack video replays.',
      },
    ],
    relatedSkills: ['playwright', 'browserstack', 'datadog', 'slo', 'oncall'],
  },
  {
    id: 'slo',
    name: 'SLOs',
    category: 'observability',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description:
          'Established service-level objectives, instrumented critical workflows, and implemented metric monitors, SLO alerts, and dashboards.',
      },
    ],
    relatedSkills: ['datadog', 'synthetics', 'webhooks', 'oncall'],
  },
  {
    id: 'webhooks',
    name: 'Webhook Alerts',
    category: 'observability',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description: 'Webhook alerts from the observability stack into Slack and ServiceNow.',
      },
    ],
    relatedSkills: ['datadog', 'slo', 'pagerduty', 'oncall'],
  },
  {
    id: 'oncall',
    name: 'On-call',
    category: 'observability',
    weight: 1.05,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description: 'On-call for P1s on the customer and dealer-facing services.',
      },
    ],
    relatedSkills: ['pagerduty', 'slo', 'datadog', 'jira'],
  },
  {
    id: 'pagerduty',
    name: 'PagerDuty',
    category: 'observability',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        role: 'Software engineer',
        year: '2022 — Present',
        description: 'PagerDuty for on-call at GM.',
      },
    ],
    relatedSkills: ['oncall', 'webhooks', 'slo', 'datadog'],
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'ai',
    weight: 1.15,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'PyTorch for deep learning coursework in the MS at UT Austin.',
      },
    ],
    relatedSkills: ['python', 'numpy', 'deeplearning', 'neuralnets', 'huggingface'],
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'ai',
    weight: 1.05,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'Hugging Face for NLP work in the MS at UT Austin.',
      },
    ],
    relatedSkills: ['pytorch', 'nlp', 'python', 'deeplearning'],
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'ai',
    weight: 0.95,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'NumPy for numerical work in the MS at UT Austin.',
      },
    ],
    relatedSkills: ['python', 'pytorch', 'ml'],
  },
  {
    id: 'deeplearning',
    name: 'Deep Learning',
    category: 'ai',
    weight: 1.15,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'Deep learning as part of the MS in Artificial Intelligence at UT Austin.',
      },
    ],
    relatedSkills: ['pytorch', 'neuralnets', 'ml', 'huggingface'],
  },
  {
    id: 'nlp',
    name: 'NLP',
    category: 'ai',
    weight: 1.1,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description:
          'Natural language processing coursework in the MS at UT Austin.',
      },
    ],
    relatedSkills: ['huggingface', 'pytorch', 'deeplearning', 'ml'],
  },
  {
    id: 'neuralnets',
    name: 'Neural Networks',
    category: 'ai',
    weight: 1.05,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'Neural networks as part of the MS at UT Austin.',
      },
    ],
    relatedSkills: ['deeplearning', 'pytorch', 'ml'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'ai',
    weight: 1.15,
    contexts: [
      {
        organization: 'UT Austin',
        role: 'M.S. Artificial Intelligence',
        year: '2025 — Present',
        description: 'Machine learning coursework in the MS at UT Austin.',
      },
    ],
    relatedSkills: ['python', 'numpy', 'deeplearning', 'nlp'],
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    weight: 1.3,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Developed Angular frontends for enterprise applications, with TypeScript and RxJS in the framework toolkit.',
      },
    ],
    relatedSkills: ['ts', 'rxjs', 'otel', 'html', 'css', 'aem'],
  },
  {
    id: 'rxjs',
    name: 'RxJS',
    category: 'frontend',
    weight: 1.0,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'RxJS inside Angular for async UI state and HTTP streams.',
      },
    ],
    relatedSkills: ['angular', 'ts'],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    weight: 0.8,
    contexts: [
      {
        organization: 'General Motors',
        description: 'HTML for the markup under Angular views on GM customer and dealer apps.',
      },
    ],
    relatedSkills: ['css', 'angular'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    weight: 0.8,
    contexts: [
      {
        organization: 'General Motors',
        description: 'CSS for layout and styling on those Angular surfaces.',
      },
    ],
    relatedSkills: ['html', 'angular'],
  },
  {
    id: 'aem',
    name: 'AEM',
    category: 'frontend',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        description: 'AEM integration on the content side of the frontend.',
      },
    ],
    relatedSkills: ['angular', 'html'],
  },
  {
    id: 'xunit',
    name: 'xUnit',
    category: 'tools',
    weight: 0.95,
    contexts: [
      {
        organization: 'General Motors',
        description: 'xUnit for .NET unit tests.',
      },
    ],
    relatedSkills: ['moq', 'csharp', 'dotnet'],
  },
  {
    id: 'moq',
    name: 'Moq',
    category: 'tools',
    weight: 0.85,
    contexts: [
      {
        organization: 'General Motors',
        description: 'Moq to isolate the code under test.',
      },
    ],
    relatedSkills: ['xunit', 'csharp'],
  },
  {
    id: 'selenium',
    name: 'Selenium',
    category: 'tools',
    weight: 0.9,
    contexts: [
      {
        organization: 'General Motors',
        description: 'Selenium for browser automation where Playwright is not the runner.',
      },
    ],
    relatedSkills: ['playwright', 'jasmine'],
  },
  {
    id: 'jasmine',
    name: 'Jasmine',
    category: 'tools',
    weight: 0.85,
    contexts: [
      {
        organization: 'General Motors',
        description: 'Jasmine for Angular unit tests.',
      },
    ],
    relatedSkills: ['angular', 'ts'],
  },
  {
    id: 'sonar',
    name: 'SonarQube',
    category: 'tools',
    weight: 0.85,
    contexts: [
      {
        organization: 'General Motors',
        description: 'SonarQube on the pipeline for quality gates.',
      },
    ],
    relatedSkills: ['cicd', 'azdo'],
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'tools',
    weight: 0.85,
    contexts: [
      {
        organization: 'APIs',
        description: 'Postman for exercising APIs by hand and in collections.',
      },
    ],
    relatedSkills: ['rest', 'insomnia'],
  },
  {
    id: 'insomnia',
    name: 'Insomnia',
    category: 'tools',
    weight: 0.8,
    contexts: [
      {
        organization: 'APIs',
        description:
          'Used Insomnia as an HTTP client for exploring and exercising APIs.',
      },
    ],
    relatedSkills: ['postman', 'rest'],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    weight: 0.9,
    contexts: [
      {
        organization: 'Always',
        description: 'Git for source history on GM and Hawaiian work — every change that shipped.',
      },
    ],
    relatedSkills: ['gha', 'azdo'],
  },
  {
    id: 'dbeaver',
    name: 'DBeaver',
    category: 'tools',
    weight: 0.8,
    contexts: [
      {
        organization: 'Data',
        description:
          'Used DBeaver to inspect relational databases and work with SQL.',
      },
    ],
    relatedSkills: ['postgres', 'mysql', 'sql'],
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'tools',
    weight: 0.85,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description: 'Jira to track GM work: stories, incidents, and the on-call follow-up.',
      },
    ],
    relatedSkills: ['agile', 'scrum', 'atlassian-mcp'],
  },
  {
    id: 'playwright',
    name: 'Playwright',
    category: 'tools',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Built reusable Playwright browser and API synthetic monitoring across multiple environments, with incident paging, detailed logs, and BrowserStack video replays.',
      },
    ],
    relatedSkills: ['synthetics', 'browserstack', 'rest', 'datadog', 'selenium', 'playwright-mcp'],
  },
  {
    id: 'agile',
    name: 'Agile',
    category: 'methods',
    weight: 0.85,
    contexts: [
      {
        organization: 'Methods',
        description: 'Agile delivery with the rest of the GM and internship teams.',
      },
    ],
    relatedSkills: ['scrum', 'safe', 'jira'],
  },
  {
    id: 'scrum',
    name: 'Scrum',
    category: 'methods',
    weight: 0.85,
    contexts: [
      {
        organization: 'Methods',
        description: 'Scrum as the working cadence.',
      },
    ],
    relatedSkills: ['agile', 'safe'],
  },
  {
    id: 'safe',
    name: 'SAFe',
    category: 'methods',
    weight: 0.85,
    contexts: [
      {
        organization: 'Methods',
        description:
          'Worked with SAFe as part of team delivery practices.',
      },
    ],
    relatedSkills: ['agile', 'scrum'],
  },
  {
    id: 'azure',
    name: 'Azure',
    category: 'cloud',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Worked across the Azure cloud platform for enterprise applications, container delivery, and distributed systems.',
      },
    ],
    relatedSkills: ['aks', 'containerapps', 'acr', 'servicebus', 'terraform', 'az900'],
  },
  {
    id: 'containerapps',
    name: 'Container Apps',
    category: 'cloud',
    weight: 1.0,
    contexts: [
      {
        organization: 'Technical skills',
        description:
          'Azure Container Apps is part of my cloud toolkit for running containerized applications.',
      },
    ],
    relatedSkills: ['azure', 'docker', 'acr', 'aks'],
  },
  {
    id: 'acr',
    name: 'ACR',
    category: 'cloud',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Automated image publishing to Azure Container Registry through reusable GitHub Actions, connecting container builds to GitOps delivery.',
      },
    ],
    relatedSkills: ['gha', 'docker', 'argocd', 'gitops', 'aks'],
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'devops',
    weight: 1.2,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Introduced progressive delivery on Kubernetes using Argo Rollouts and feature flags to control releases and reduce customer exposure to regressions.',
      },
    ],
    relatedSkills: ['aks', 'argorollouts', 'argocd', 'docker', 'progressivedelivery'],
  },
  {
    id: 'argocd',
    name: 'Argo CD',
    category: 'devops',
    weight: 1.2,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Automated GitOps image-tag updates through Argo CD as part of organization-wide container delivery.',
      },
    ],
    relatedSkills: ['gitops', 'gha', 'acr', 'kubernetes', 'cicd'],
  },
  {
    id: 'gitops',
    name: 'GitOps',
    category: 'devops',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Connected reusable build workflows to GitOps image-tag updates, keeping container delivery aligned with Argo CD.',
      },
    ],
    relatedSkills: ['argocd', 'gha', 'acr', 'git', 'cicd'],
  },
  {
    id: 'argorollouts',
    name: 'Argo Rollouts',
    category: 'devops',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Introduced Argo Rollouts with Kubernetes and feature flags for controlled, progressive releases.',
      },
    ],
    relatedSkills: ['kubernetes', 'progressivedelivery', 'featureflags', 'argocd'],
  },
  {
    id: 'progressivedelivery',
    name: 'Progressive Delivery',
    category: 'architecture',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Introduced progressive delivery to release changes in a controlled way and reduce customer exposure to deployment regressions.',
      },
    ],
    relatedSkills: ['argorollouts', 'kubernetes', 'featureflags', 'slo'],
  },
  {
    id: 'featureflags',
    name: 'Feature Flags',
    category: 'architecture',
    weight: 1.0,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Combined feature flags with Kubernetes and Argo Rollouts to control releases and limit exposure to deployment regressions.',
      },
    ],
    relatedSkills: ['progressivedelivery', 'argorollouts', 'appconfig'],
  },
  {
    id: 'eventdriven',
    name: 'Event-Driven Systems',
    category: 'architecture',
    weight: 1.05,
    contexts: [
      {
        organization: 'Technical skills',
        description:
          'Event-driven systems are part of my distributed-systems toolkit alongside microservices, REST APIs, and Azure Service Bus.',
      },
    ],
    relatedSkills: ['microservices', 'servicebus', 'rest'],
  },
  {
    id: 'mediatr',
    name: 'MediatR',
    category: 'backend',
    weight: 0.95,
    contexts: [
      {
        organization: 'Technical skills',
        description:
          'MediatR is part of my .NET architecture toolkit for structuring application request handling.',
      },
    ],
    relatedSkills: ['dotnet', 'aspnet', 'csharp'],
  },
  {
    id: 'otlp',
    name: 'OTLP',
    category: 'observability',
    weight: 1.15,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Enabled direct OTLP ingestion as part of the shared OpenTelemetry approach, reducing reliance on telemetry-sidecar infrastructure.',
      },
    ],
    relatedSkills: ['otel', 'datadog', 'microservices'],
  },
  {
    id: 'browserstack',
    name: 'BrowserStack',
    category: 'tools',
    weight: 1.1,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Integrated BrowserStack video replays into Playwright synthetic monitoring so incident investigations include browser execution evidence alongside detailed logs.',
      },
    ],
    relatedSkills: ['playwright', 'synthetics', 'oncall', 'browserstack-mcp'],
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'ai',
    weight: 1.0,
    contexts: [
      {
        organization: 'Technical skills',
        description:
          'Retrieval-augmented generation is part of my applied AI toolkit for combining retrieved knowledge with language-model responses.',
      },
    ],
    relatedSkills: ['llm', 'semanticretrieval', 'python'],
  },
  {
    id: 'llm',
    name: 'LLM Integration',
    category: 'ai',
    weight: 1.05,
    contexts: [
      {
        organization: 'Technical skills',
        description:
          'LLM integration is part of my applied AI toolkit alongside retrieval-augmented generation and semantic retrieval.',
      },
    ],
    relatedSkills: ['rag', 'semanticretrieval', 'python'],
  },
  {
    id: 'semanticretrieval',
    name: 'Semantic Retrieval',
    category: 'ai',
    weight: 1.0,
    contexts: [
      {
        organization: 'Technical skills',
        description:
          'Semantic retrieval is part of my applied AI toolkit for finding relevant knowledge to support retrieval-augmented generation.',
      },
    ],
    relatedSkills: ['rag', 'llm', 'python'],
  },
  {
    id: 'incidentagent',
    name: 'Incident-Triage Agent',
    category: 'ai',
    weight: 1.25,
    contexts: [
      {
        organization: 'General Motors',
        year: '2022 — Present',
        description:
          'Led a winning internal AI hackathon team to build a reusable incident-triage agent that integrated operational telemetry and engineering knowledge. Evaluated answer quality and refined agent skills to steer responses.',
      },
    ],
    relatedSkills: ['otel', 'datadog', 'oncall', 'synthetics', 'agents'],
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'ai-tools',
    weight: 1.15,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Use Claude in daily AI-assisted workflows, directing agents and subagents with task-specific skills and instructions while considering token usage.',
      },
    ],
    relatedSkills: ['agents', 'mcp', 'copilot', 'codex'],
  },
  {
    id: 'codex',
    name: 'Codex',
    category: 'ai-tools',
    weight: 1.1,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Use Codex as part of my AI coding toolkit, providing task-specific instructions and selecting tools and permissions appropriate to the work.',
      },
    ],
    relatedSkills: ['agents', 'mcp', 'claude', 'cursor'],
  },
  {
    id: 'glean',
    name: 'Glean',
    category: 'ai-tools',
    weight: 1.0,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Use Glean as part of my AI toolkit alongside coding assistants and MCP-enabled engineering workflows.',
      },
    ],
    relatedSkills: ['glean-mcp', 'agents', 'mcp'],
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    category: 'ai-tools',
    weight: 1.15,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Use GitHub Copilot daily as part of my coding workflow, steering tasks with instructions and considering token usage when working with AI tools.',
      },
    ],
    relatedSkills: ['agents', 'claude', 'cursor', 'github-mcp'],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'ai-tools',
    weight: 1.05,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Use Cursor as part of my AI-assisted development toolkit, with task-specific instructions and appropriately scoped tool access.',
      },
    ],
    relatedSkills: ['agents', 'mcp', 'codex', 'copilot'],
  },
  {
    id: 'agents',
    name: 'Agent Workflows',
    category: 'methods',
    weight: 1.15,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Coordinate agents and subagents with task-specific skills and instructions to carry out engineering tasks. Consider token usage and give MCP tools permissions appropriate to each task.',
      },
    ],
    relatedSkills: ['claude', 'codex', 'copilot', 'cursor', 'mcp', 'incidentagent'],
  },
  {
    id: 'mcp',
    name: 'MCP',
    category: 'mcp',
    weight: 1.2,
    contexts: [
      {
        organization: 'AI-assisted engineering',
        description:
          'Use Model Context Protocol integrations to connect agents to Datadog, Atlassian, Glean, Playwright, BrowserStack, and GitHub. Select the right tools for each task and scope access with appropriate permissions.',
      },
    ],
    relatedSkills: ['datadog-mcp', 'atlassian-mcp', 'glean-mcp', 'playwright-mcp', 'browserstack-mcp', 'github-mcp', 'agents'],
  },
  {
    id: 'datadog-mcp',
    name: 'Datadog MCP',
    category: 'mcp',
    weight: 1.1,
    contexts: [
      {
        organization: 'MCP workflows',
        description:
          'Use Datadog MCP tools to bring observability context into AI-assisted engineering workflows, selecting tools and permissions appropriate to the task.',
      },
    ],
    relatedSkills: ['datadog', 'otel', 'mcp', 'incidentagent'],
  },
  {
    id: 'atlassian-mcp',
    name: 'Atlassian MCP',
    category: 'mcp',
    weight: 1.0,
    contexts: [
      {
        organization: 'MCP workflows',
        description:
          'Use Atlassian MCP tools to access engineering context within agent workflows, with tool permissions scoped to the task.',
      },
    ],
    relatedSkills: ['mcp', 'agents', 'jira'],
  },
  {
    id: 'glean-mcp',
    name: 'Glean MCP',
    category: 'mcp',
    weight: 1.0,
    contexts: [
      {
        organization: 'MCP workflows',
        description:
          'Use Glean through MCP as part of AI-assisted workflows, choosing relevant tools and appropriate access for each task.',
      },
    ],
    relatedSkills: ['glean', 'mcp', 'agents'],
  },
  {
    id: 'playwright-mcp',
    name: 'Playwright MCP',
    category: 'mcp',
    weight: 1.05,
    contexts: [
      {
        organization: 'MCP workflows',
        description:
          'Use Playwright MCP tools for browser-related tasks in agent workflows, with access and permissions matched to the task.',
      },
    ],
    relatedSkills: ['playwright', 'mcp', 'agents', 'browserstack-mcp'],
  },
  {
    id: 'browserstack-mcp',
    name: 'BrowserStack MCP',
    category: 'mcp',
    weight: 1.05,
    contexts: [
      {
        organization: 'MCP workflows',
        description:
          'Use BrowserStack MCP tools within AI-assisted browser and testing workflows, selecting relevant tools with appropriately scoped permissions.',
      },
    ],
    relatedSkills: ['browserstack', 'playwright-mcp', 'mcp', 'agents'],
  },
  {
    id: 'github-mcp',
    name: 'GitHub MCP',
    category: 'mcp',
    weight: 1.05,
    contexts: [
      {
        organization: 'MCP workflows',
        description:
          'Use GitHub MCP tools to connect agent workflows with repository context, selecting the tools and permissions needed for the task.',
      },
    ],
    relatedSkills: ['git', 'gha', 'copilot', 'mcp', 'agents'],
  },
]

export const skillsById = Object.fromEntries(skills.map((skill) => [skill.id, skill])) as Record<
  string,
  Skill
>

export function getSkill(id: string): Skill | undefined {
  return skillsById[id]
}

export const filters = [{ id: 'all', label: 'All' }, ...categories] as const
