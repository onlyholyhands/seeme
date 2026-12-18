import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Initial Admin User
  const defaultUsername = process.env.ADMIN_DEFAULT_USERNAME || "admin";
  const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(defaultPassword, 12);

  await prisma.adminUser.upsert({
    where: { username: defaultUsername },
    update: {},
    create: {
      username: defaultUsername,
      passwordHash,
      name: "Administrator",
    },
  });
  console.log(`Admin user ensured: ${defaultUsername}`);

  // 2. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      ownerName: "Francisco Pacheco",
      headline: "Mobile Software Engineer",
      bioEn: "Mobile Developer based in Málaga, deeply focused on building modern Android experiences with Kotlin and Jetpack Compose.",
      bioEs: "Desarrollador Mobile afincado en Málaga, enfocado en construir experiencias Android modernas con Kotlin y Jetpack Compose.",
      location: "Málaga, ES",
      email: "franciscopachecojob@gmail.com",
      statusEn: "Open to work",
      statusEs: "Disponible",
      resumeUrl: "/docs/Resume_Francisco_Pacheco_Mobile_Engineer.pdf",
      copyright: "© 2026 · FRANCISCO PACHECO · MÁLAGA",
      seoTitle: "Francisco Pacheco — Mobile Kotlin Developer",
      seoDescription: "Portfolio of Francisco Pacheco, Mobile Software Engineer specializing in Kotlin, Jetpack Compose, and Clean Architecture.",
    },
  });
  console.log("Site settings seeded.");

  // 3. Skills
  const skillsData = [
    { name: "Kotlin", category: "Mobile", isFeatured: true, sortOrder: 1 },
    { name: "Jetpack Compose", category: "Mobile", isFeatured: true, sortOrder: 2 },
    { name: "Swift", category: "Mobile", isFeatured: true, sortOrder: 3 },
    { name: "Android SDK", category: "Mobile", isFeatured: true, sortOrder: 4 },
    { name: "Kotlin Multiplatform", category: "Mobile", isFeatured: true, sortOrder: 5 },
    { name: "SwiftUI", category: "Mobile", isFeatured: false, sortOrder: 6 },
    { name: "Clean Architecture", category: "Architecture", isFeatured: true, sortOrder: 7 },
    { name: "MVVM", category: "Architecture", isFeatured: true, sortOrder: 8 },
    { name: "Flow / Coroutines", category: "Architecture", isFeatured: true, sortOrder: 9 },
    { name: "Room", category: "Data", isFeatured: true, sortOrder: 10 },
    { name: "Retrofit", category: "Data", isFeatured: true, sortOrder: 11 },
    { name: "Python", category: "Backend", isFeatured: true, sortOrder: 12 },
    { name: "FastAPI", category: "Backend", isFeatured: true, sortOrder: 13 },
    { name: "GitLab CI/CD", category: "DevOps", isFeatured: true, sortOrder: 14 },
    { name: "Jenkins", category: "DevOps", isFeatured: true, sortOrder: 15 },
    { name: "Docker", category: "DevOps", isFeatured: true, sortOrder: 16 },
    { name: "Bash Scripting", category: "DevOps", isFeatured: true, sortOrder: 17 },
    { name: "AWS", category: "Cloud", isFeatured: true, sortOrder: 18 },
  ];

  for (const s of skillsData) {
    await prisma.skill.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }
  console.log("Skills seeded.");

  // 4. Projects
  const projectsData = [
    {
      title: "Minerva",
      slug: "minerva",
      tagKey: "proj5_tag",
      shortDescEn: "Educational intelligence platform using ML to predict academic risk. Full-stack: FastAPI + scikit-learn backend (RandomForest, F1: 0.985) and native Android app built with Kotlin + Jetpack Compose.",
      shortDescEs: "Plataforma de inteligencia educativa que utiliza ML para predecir el riesgo académico. Full-stack: backend FastAPI + scikit-learn y app nativa Android con Kotlin + Jetpack Compose.",
      fullDescEn: "Minerva is an educational intelligence platform designed to predict academic risk in real time. It couples an asynchronous FastAPI backend running scikit-learn machine learning models with a native Android application engineered in Kotlin and Jetpack Compose under Clean Architecture.",
      fullDescEs: "Minerva es una plataforma de inteligencia educativa diseñada para predecir el riesgo académico en tiempo real con FastAPI y Kotlin/Jetpack Compose.",
      category: "Full-Stack Mobile",
      status: "published",
      isFeatured: true,
      coverImage: "/img/projects/minerva-cover.png",
      sortOrder: 1,
      githubUrl: "https://github.com/pach24/Minerva",
      problem: "Identifying students at academic risk early enough to intervene effectively.",
      approach: "Built a predictive model (RandomForest) with an F1 score of 0.985 served via FastAPI, integrated into a responsive native Android UI.",
      solution: "Real-time risk scoring, predictive dashboards, and offline synchronization.",
      outcomes: "Demonstrated 98.5% predictive accuracy and modular multiplatform architecture.",
      skills: ["Python", "FastAPI", "Kotlin", "Jetpack Compose"],
    },
    {
      title: "S&R",
      slug: "schednd",
      tagKey: "proj2_tag",
      shortDescEn: "Android application built for tabletop RPG groups to simplify session planning. Automatically highlights the best dates based on group attendance availability.",
      shortDescEs: "Aplicación Android desarrollada para grupos de rol de mesa para simplificar la planificación de sesiones según disponibilidad.",
      fullDescEn: "Android application built for tabletop RPG groups to coordinate sessions without endless messaging. Automatically highlights the best dates based on group attendance availability with real-time Firebase sync.",
      fullDescEs: "Aplicación Android desarrollada para grupos de rol para coordinar sesiones con sincronización en tiempo real en Firebase.",
      category: "Native Android",
      status: "published",
      isFeatured: true,
      coverImage: "/img/projects/s&r-cover.png",
      sortOrder: 2,
      githubUrl: "https://github.com/pach24/Schednd",
      problem: "Coordinating multi-player tabletop schedules across varying member availability.",
      approach: "Designed a clean MVVM architecture in Jetpack Compose connected to Firebase real-time listeners.",
      solution: "Instant attendance polling and automated schedule consensus calculation.",
      outcomes: "Simplified planning workflow and reliable offline-first support.",
      skills: ["Kotlin", "Jetpack Compose", "MVVM"],
    },
    {
      title: "IberQube",
      slug: "iberqube",
      tagKey: "proj1_tag",
      shortDescEn: "Native Android application built with Jetpack Compose for energy bill management. Features Clean Architecture, multi-module setup, and real-time data source switching (Retrofit/RetroMock).",
      shortDescEs: "Aplicación nativa Android construida con Jetpack Compose para la gestión de facturas de energía con Clean Architecture.",
      fullDescEn: "Native Android application built with Jetpack Compose for energy bill management. Features Clean Architecture, multi-module setup, and real-time data source switching between Retrofit and RetroMock.",
      fullDescEs: "Aplicación nativa Android para gestión de facturas energéticas con multi-módulo y Clean Architecture.",
      category: "Enterprise Android",
      status: "published",
      isFeatured: true,
      coverImage: "/img/projects/IB2026FranciscoPG-cover.jpg",
      sortOrder: 3,
      githubUrl: "https://github.com/pach24/IB2026FranciscoPG",
      problem: "Enterprise energy management requiring reliable offline caching, secure authentication, and seamless mock/live data transitions.",
      approach: "Multi-module Gradle architecture decoupling domain models, Room local cache, and Retrofit network layers.",
      solution: "Real-time consumption telemetry and bill comparison dashboards.",
      outcomes: "High stability, test coverage, and enterprise compliance.",
      skills: ["Jetpack Compose", "Clean Architecture", "Retrofit", "Room"],
    },
    {
      title: "Flow Portfolio",
      slug: "flow-portfolio",
      tagKey: "proj3_tag",
      shortDescEn: "Designed and developed from scratch to showcase selected work, front-end skills, and personal branding.",
      shortDescEs: "Diseñado y desarrollado desde cero para mostrar trabajos seleccionados, habilidades frontend y marca personal.",
      fullDescEn: "Personal developer portfolio engineered with dynamic canvas physics, magnetic micro-interactions, responsive typography, and an administrative CMS for content management.",
      fullDescEs: "Portfolio personal con físicas canvas interactivas y CMS administrativo.",
      category: "Web & Systems",
      status: "published",
      isFeatured: true,
      coverImage: "/img/projects/portfolio-cover.png",
      sortOrder: 4,
      liveUrl: "#",
      skills: ["Kotlin", "Clean Architecture"],
    },
    {
      title: "QORA",
      slug: "qora",
      tagKey: "FLAGSHIP · IN PROGRESS",
      shortDescEn: "Multi-tenant hospitality and restaurant operations platform with QR table access, kitchen order routing, and real-time event delivery.",
      shortDescEs: "Plataforma multi-inquilino para hostelería y restauración con pedidos QR, enrutamiento a cocina y eventos en tiempo real.",
      fullDescEn: "QORA is a multi-tenant platform for hotels, restaurants, and eateries. It delivers QR-based table ordering, tenant-scoped operational dashboards, real-time ticket routing across meal prep, kitchen, and bar stations, and centralized administrative oversight.",
      fullDescEs: "QORA es una plataforma multi-inquilino para restaurantes y hoteles con pedidos QR y dashboards en tiempo real.",
      category: "Multi-Tenant Platform",
      status: "published",
      isFeatured: true,
      coverImage: "/img/projects/minerva-cover.png",
      sortOrder: 5,
      problem: "Hospitality venues struggle with disjointed ordering, delayed kitchen notifications, and high fees from aggregator platforms.",
      approach: "Engineered tenant isolation with dedicated data scoping, QR session initiation, and real-time WebSocket event dispatching.",
      solution: "End-to-end order tracking from customer smartphone to kitchen display system.",
      outcomes: "In active development: tenant isolation verified, real-time gateway architecture defined.",
      skills: ["Docker", "Clean Architecture"],
    },
  ];

  for (const p of projectsData) {
    const { skills, ...projectFields } = p;
    const project = await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        ...projectFields,
        publishedAt: new Date(),
      },
    });

    if (skills && skills.length > 0) {
      for (const skillName of skills) {
        const skill = await prisma.skill.findUnique({ where: { name: skillName } });
        if (skill) {
          await prisma.projectSkill.upsert({
            where: {
              projectId_skillId: {
                projectId: project.id,
                skillId: skill.id,
              },
            },
            update: {},
            create: {
              projectId: project.id,
              skillId: skill.id,
            },
          });
        }
      }
    }
  }
  console.log("Projects seeded.");

  // 5. Experiences
  const experiences = [
    {
      type: "work",
      roleEn: "Android Developer",
      roleEs: "Desarrollador Android",
      company: "Viewnext · IBM Group",
      location: "Málaga, ES",
      startDate: "JAN 2026",
      endDate: "MAY 2026",
      isCurrent: true,
      descEn: "Developed high-quality native Android solutions following enterprise-level standards and agile methodologies.",
      descEs: "Desarrollo de soluciones Android nativas de alta calidad siguiendo estándares empresariales y metodologías ágiles.",
      pointsEn: JSON.stringify([
        "<b>Architecture:</b> Applied Clean Architecture principles across a multi-module setup to decouple business logic from framework dependencies.",
        "<b>Modern UI:</b> Built a 100% reactive UI using Jetpack Compose, implementing advanced navigation, custom animations, and complex state management.",
        "<b>Data Strategy:</b> Managed complex data flows using Flow/Coroutines, integrating Room as a local cache and Retrofit for API communication.",
      ]),
      pointsEs: JSON.stringify([
        "<b>Arquitectura:</b> Aplicación de principios Clean Architecture en un entorno multi-módulo para desacoplar lógica y dependencias.",
        "<b>UI Moderna:</b> Interfaz 100% reactiva con Jetpack Compose, navegación avanzada y animaciones fluidas.",
        "<b>Estrategia de Datos:</b> Gestión reactiva con Flow/Coroutines, integrando Room como caché local y Retrofit para API.",
      ]),
      tags: JSON.stringify(["Kotlin", "Clean Architecture", "Unit Testing", "Jetpack Compose", "Mockk"]),
      sortOrder: 1,
      isPublished: true,
      notifTitle: "First App Shipped! 🚀",
      notifContent: "Enterprise module is officially live. Real users are finally touching your code!",
      notifApp: "Milestone",
      notifLink: "#",
      notifLinkText: "View Repo on GitHub",
    },
    {
      type: "devops",
      roleEn: "Mobile DevOps & Infrastructure Lab",
      roleEs: "Laboratorio DevOps e Infraestructura Mobile",
      company: "Personal Project",
      location: "Remote",
      startDate: "2025",
      endDate: "2025",
      isCurrent: false,
      descEn: "<b>Description:</b> Built a complete automated deployment environment simulating production mobile workflows.",
      descEs: "<b>Descripción:</b> Entorno de despliegue automatizado completo simulando flujos de trabajo móviles de producción.",
      pointsEn: JSON.stringify([
        "Configured Linux Virtual Machines to host build servers and artifact repositories.",
        "Orchestrated Jenkins pipelines triggered by Git hooks for automatic code analysis and APK generation.",
        "<b>Achievements:</b> Automated the entire build-test-deploy cycle using Jenkins and Docker.",
        "Reduced manual configuration errors by scripting server setups with Bash.",
        "Implemented centralized logging for build monitoring.",
      ]),
      pointsEs: JSON.stringify([
        "Configuración de Máquinas Virtuales Linux para servidores de compilación y artefactos.",
        "Orquestación de pipelines Jenkins activados por Git hooks para análisis automático y APKs.",
        "<b>Logros:</b> Automatización completa de ciclo build-test-deploy con Jenkins y Docker.",
        "Reducción de errores manuales mediante scripting con Bash.",
        "Monitorización centralizada de logs de compilación.",
      ]),
      tags: JSON.stringify(["Jenkins", "Docker", "Linux", "Bash Scripting", "Fastlane"]),
      sortOrder: 2,
      isPublished: true,
      notifTitle: "Pipeline Green ✅",
      notifContent: "100 consecutive successful builds. Jenkins is actually happy for once.",
      notifApp: "DevOps Lab",
    },
    {
      type: "education",
      roleEn: "Multiplatform App Development (DAM)",
      roleEs: "Desarrollo de Aplicaciones Multiplataforma (DAM)",
      company: "Higher Tech Education Degree",
      location: "Málaga, ES",
      startDate: "2024",
      endDate: "2026",
      isCurrent: false,
      descEn: "Specialized in software engineering principles, native mobile development, and multiplatform architectures.",
      descEs: "Especialización en ingeniería de software, desarrollo móvil nativo y arquitecturas multiplataforma.",
      pointsEn: JSON.stringify([
        "Specialized in software engineering principles, native mobile development, and multiplatform architectures.",
        "Completed intensive projects in Kotlin (Android) and Swift (iOS).",
      ]),
      pointsEs: JSON.stringify([
        "Especializado en principios de ingeniería de software y desarrollo móvil nativo.",
        "Proyectos intensivos completados en Kotlin (Android) y Swift (iOS).",
      ]),
      tags: JSON.stringify(["Kotlin", "Swift", "Java", "SQL", "Software Engineering"]),
      sortOrder: 3,
      isPublished: true,
      notifTitle: "DAM Degree Unlocked! 🎓",
      notifContent: "Final Project graded 10/10. You've officially reached 'Multiplatform Developer' level.",
      notifApp: "Achievement",
      notifLink: "#",
      notifLinkText: "View Final Project",
    },
  ];

  for (const exp of experiences) {
    const existing = await prisma.experience.findFirst({
      where: { roleEn: exp.roleEn, company: exp.company },
    });
    if (!existing) {
      await prisma.experience.create({ data: exp });
    }
  }
  console.log("Experience seeded.");

  // 6. Social Links
  const socialLinks = [
    { platform: "GitHub", url: "https://github.com/pach24", label: "@pach24", sortOrder: 1, isVisible: true },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/franciscopachecogomez/", label: "Francisco Pacheco", sortOrder: 2, isVisible: true },
  ];

  for (const link of socialLinks) {
    const existing = await prisma.socialLink.findFirst({ where: { platform: link.platform } });
    if (!existing) {
      await prisma.socialLink.create({ data: link });
    }
  }
  console.log("Social links seeded.");

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
