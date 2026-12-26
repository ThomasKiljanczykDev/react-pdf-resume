import type { ReactNode } from 'react';

import { Link } from '@react-pdf/renderer';

import type { DetailedExperienceEntryProps } from '@/resume/DetailedExperience/DetailedExperienceEntry';
import type { EducationEntryProps } from '@/resume/Education/EducationEntry';
import linkStyle from '@/resume/misc/linkStyle';
import type { SkillEntryProps } from '@/resume/Skills/SkillEntry';

const educationData: EducationEntryProps[] = [
    {
        school: 'Poznan University of Technology',
        degree: 'M.Eng',
        graduationDate: '09/2022',
        details: [
            'Contributed to ProcessM project (grant no. LIDER/14/0086/L-10/18/NCBR/2019)',
            'Speciality - Intelligent Internet Technologies (AI, web development)'
        ]
    },
    {
        school: 'Poznan University of Technology',
        degree: 'B.Eng',
        graduationDate: '02/2021',
        details: [
            "Received the Poznan University of Technology Rector's Scholarship",
            'Speciality - Security of IT Systems'
        ]
    }
];

const detailedExperienceData: DetailedExperienceEntryProps[] = [
    {
        company: 'Relativity',
        position: 'Senior Software Engineer',
        location: 'Cracow (Remote)',
        employment: 'full-time',
        date: '12/2025 - Present',
        details: [
            'Migrating a legacy .NET Framework and Angular app to .NET 10 and React microfrontends, turning a lift-and-shift deployment into scalable, cloud-native services',
            'Halved pull request CI time (.NET: 12-13 to 6 min, similar on frontend) through NuGet and build caching, test sharding and pipeline decomposition',
            'Sped up AI agent commit loops with pnpm v12 and a TypeScript 6 + 7 setup, cutting git hooks from 4s to 2s',
            'Championing code quality: zero-warning lint, type and analyzer rules, strict nullability, documented guidelines for developers and AI agents, and DDD adoption',
            'Built an agent skill (backed by deterministic scripts) that implements design prototypes in production code, saving an estimated 2-3 days each',
            'Helping design AI software factory processes that reduce manual input in code generation'
        ]
    },
    {
        company: 'Deltologic',
        position: 'Full Stack Software Engineer Contractor (.Net, Node.js, React, AWS)',
        location: 'Poznan (Remote)',
        employment: 'part-time',
        date: '12/2025 - Present',
        details: [
            'Developing and maintaining .NET and React applications with heavy use of AI code generation; driving AWS infrastructure improvements',
            'Migrated a database from RDS SQL Server to Aurora PostgreSQL after a 3-month schema cleanup, cutting monthly database costs from $1,600 to $600 and resolving performance bottlenecks with serverless scaling',
            'Built a custom migrator with AI after AWS DMS proved unreliable: much faster, resilient and richly logged for rehearsals; the one-off cutover ran flawlessly',
            'Secured a client application by moving hardcoded secrets and secrets stored in environment variables to AWS Secrets Manager'
        ]
    },
    {
        company: 'Deltologic',
        position: 'Senior Full Stack Software Engineer (.Net, Node.js, React, AWS)',
        location: 'Poznan',
        employment: 'full-time',
        date: '07/2023 - 11/2025',
        details: [
            'Led engineering on an AWS .NET/React project, coordinating with other subcontractors',
            'Migrated multiple .NET Framework applications to .NET 8',
            'Improved observability by integrating Datadog via OpenTelemetry in a .NET/React stack',
            'Built Node.js projects, including AWS Lambda-based APIs and Chrome extensions',
            'Interviewed and assessed engineering candidates in the technical stage of recruitment'
        ]
    },
    {
        company: 'Freelance',
        position: 'Freelance Software Engineer',
        location: 'Remote',
        employment: 'part-time',
        date: '10/2024 - Present',
        details: [
            'Building custom web applications and APIs using .NET, TypeScript/JavaScript, and React',
            'Delivering end-to-end, from requirements to deployment and maintenance'
        ]
    }
];

const earlierExperienceData: DetailedExperienceEntryProps[] = [
    {
        company: 'Capgemini',
        position: 'Full Stack Software Engineer (.Net)',
        location: 'Poznan',
        employment: 'full-time',
        date: '04/2022 - 06/2023',
        details: [
            'Developed and maintained an ASP.NET MVC (.NET Framework) application',
            'Introduced CI/CD pipelines, automating build and deployment for the project',
            'Negotiated adoption of JetBrains tooling with the client, improving developer productivity'
        ]
    },
    {
        company: 'Inetum',
        position: 'Junior Full Stack Software Engineer (.Net, React)',
        location: 'Poznan',
        employment: 'part-time',
        date: '01/2021 - 03/2022',
        details: [
            'Built multiple .NET Core microservices and new .NET Core web APIs',
            'Maintained a .NET Framework web application with a React frontend',
            'Created a standardized Android Virtual Device configuration mirroring the production device, enabling consistent Xamarin development across the team'
        ]
    },
    {
        company: 'Inetum',
        position: 'Junior QA Automation Engineer (Groovy, .Net, Azure)',
        location: 'Poznan',
        employment: 'part-time',
        date: '10/2019 - 12/2020',
        details: [
            'Developed regression test automation in Groovy and Geb for the kdprevent software',
            'Reworked a .NET/Python test automation framework for an Azure-based project'
        ]
    },
    {
        company: 'Inetum',
        position: 'QA Automation Engineer Intern (Java, Groovy)',
        location: 'Poznan',
        employment: 'part-time',
        date: '07/2019 - 09/2019',
        details: [
            'Developed regression test automation in Groovy and Geb for the kdprevent software',
            'Built a Java and Selenium test automation framework for a business client'
        ]
    }
];

const skillsData: SkillEntryProps[] = [
    {
        name: '.Net',
        skills: [
            'C#',
            'ASP.NET Core',
            'ABP.IO',
            'Entity Framework Core',
            'Hangfire',
            'OpenTelemetry',
            'SignalR',
            'Playwright'
        ]
    },
    {
        name: 'React / Node.js',
        skills: [
            'TypeScript',
            'JavaScript',
            'NestJS',
            'Vite',
            'Redux',
            'TanStack',
            'Electron.js',
            'ESLint',
            'pnpm'
        ]
    },
    {
        name: 'Android',
        skills: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Hilt', 'Room']
    },
    {
        name: 'AI Engineering',
        skills: ['Claude Code', 'Agent Skills', 'MCP', 'Agent Guardrails']
    },
    {
        name: 'Databases',
        skills: ['SQL Server', 'PostgreSQL', 'Redis', 'MongoDB', 'Azure Cosmos DB']
    },
    {
        name: 'AWS',
        skills: [
            'ECS',
            'RDS',
            'Lambda',
            'CloudWatch',
            'CloudFront',
            'S3',
            'Route 53',
            'EC2',
            'IAM',
            'Code Deploy',
            'CDK',
            'Aurora',
            'Secrets Manager'
        ]
    },
    {
        name: 'Tools and Software',
        skills: ['JetBrains IDEs', 'GitHub Actions', 'CI/CD', 'Docker', 'Datadog']
    }
];

interface LanguageDataEntry {
    name: string;
    level: string;
}

const languagesData: LanguageDataEntry[] = [
    {
        name: 'Polish',
        level: 'native'
    },
    {
        name: 'English',
        level: 'C1'
    }
];

const chromeBoilerplateLink =
    'https://github.com/ThomasKiljanczykDev/Chrome-Extension-Boilerplate-React-Vite';
const lyricCastLink = 'https://github.com/ThomasKiljanczykDev/LyricCast-public';
const medTimerLink = 'https://github.com/Futsch1/medTimer';

interface DetailedProjectDataEntry {
    name: string;
    link: string;
    date: string;
    description: ReactNode;
}

const detailedProjectsData: DetailedProjectDataEntry[] = [
    {
        name: 'Device-Manager-for-BleBox',
        link: 'https://github.com/ThomasKiljanczykDev/Device-Manager-for-BleBox',
        date: '05/2026',
        description:
            'Tauri desktop app to configure BleBox smart-home action triggers; React/TypeScript UI, Rust backend, mDNS device discovery.'
    },
    {
        name: 'Chrome-Extension-Boilerplate-React-Vite',
        link: chromeBoilerplateLink,
        date: '03/2024 - Present',
        description:
            'Open-source Chrome MV3 extension boilerplate: React 19, TypeScript, Vite 8, CRXJS, TanStack Router.'
    },
    {
        name: 'LyricCast',
        link: lyricCastLink,
        date: '10/2020 - Present',
        description: (
            <>
                Android app casting song lyrics to TVs via Google Cast for churches; Kotlin,
                Compose, Hilt, Room, JS Cast receiver. Available on{' '}
                <Link
                    style={linkStyle}
                    src="https://play.google.com/store/apps/details?id=dev.thomas_kiljanczyk.lyriccast"
                >
                    Google Play
                </Link>
                .
            </>
        )
    }
];

interface OpenSourceDataEntry {
    name: string;
    link: string;
    date: string;
    description: string;
    details: string[];
}

const openSourceData: OpenSourceDataEntry[] = [
    {
        name: 'MedTimer',
        link: medTimerLink,
        date: '02/2026 - Present',
        description:
            'Open-source Android medication reminder app (Kotlin, 620+ GitHub stars), available on Google Play and F-Droid. #2 human contributor: 288 commits, 37 merged PRs, 22+ PR reviews.',
        details: [
            'Migrated remaining Java code to Kotlin, adopting coroutines and Flow across data, reminder and statistics layers',
            'Introduced Hilt dependency injection across the app and split DAOs and repositories per entity',
            'Split the monolithic app into core and feature Gradle modules (domain, database, datastore, reminders, UI) and moved to a version catalog',
            'Rewrote statistics and overview screens in Jetpack Compose, reworked instrumented tests and added database seeding',
            'Authored coding guidelines for AI-generated code and Compose'
        ]
    },
    {
        name: 'zstd-jni',
        link: 'https://github.com/luben/zstd-jni',
        date: '07/2026 - 08/2026',
        description:
            'JNI bindings for the Zstandard compression library for Java, Android and other JVM languages (1,000+ GitHub stars). 5 merged PRs, shipped in 1.5.7-13.',
        details: [
            "Migrated the Android AAR build to Gradle Kotlin DSL with a version catalog and NDK 29, eliminating Google Play's 16 KB page-size warning",
            'Added nullability annotations and missing null checks across the public API',
            'Fixed broken CI and updated GitHub Actions steps to current versions'
        ]
    }
];

interface ContactData {
    location: string;
    phone: string;
    phoneDisplay: string;
    email: string;
    linkedInAccount: string;
    gitHubAccount: string;
}

const contactData: ContactData = {
    location: 'Poznan, Poland',
    phone: '+48507642433',
    phoneDisplay: '(+48) 507 642 433',
    email: 'thomas.kiljanczyk.dev@gmail.com',
    linkedInAccount: 'thomas-kiljanczyk-dev',
    gitHubAccount: 'ThomasKiljanczykDev'
};

interface HeaderData {
    name: string;
    summary: string;
}

const headerData: HeaderData = {
    name: 'Tomasz Kiljanczyk',
    summary:
        'Full-stack (.NET, React/TypeScript) and Android (Kotlin, Compose) developer, building with AI agents. 7+ years in IT.'
};

interface FooterData {
    repository: string;
}

const footerData: FooterData = {
    repository: 'react-pdf-resume'
};

export {
    educationData,
    detailedExperienceData,
    earlierExperienceData,
    skillsData,
    languagesData,
    detailedProjectsData,
    openSourceData,
    contactData,
    headerData,
    footerData
};
