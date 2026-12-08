import {
  PRIMARY_URL,
  entityIds,
  metaData,
  personIdentity,
  socialLinks,
  ventures,
} from "./config";
import type { LabProject } from "./projects-data";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getRootEntityGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": entityIds.website,
        url: `${PRIMARY_URL}/`,
        name: metaData.title,
        description: metaData.description,
        inLanguage: "en-US",
        publisher: { "@id": entityIds.person },
        author: { "@id": entityIds.person },
      },
      {
        "@type": "Person",
        "@id": entityIds.person,
        name: personIdentity.fullName,
        givenName: personIdentity.givenName,
        familyName: personIdentity.familyName,
        alternateName: [...personIdentity.alternateNames],
        url: `${PRIMARY_URL}/`,
        mainEntityOfPage: { "@id": `${PRIMARY_URL}/#profilepage` },
        image: {
          "@type": "ImageObject",
          url: personIdentity.portraitUrl,
        },
        description: personIdentity.biography.join(" "),
        jobTitle: personIdentity.schemaJobTitle,
        nationality: {
          "@type": "Country",
          name: personIdentity.nationality,
        },
        homeLocation: {
          "@type": "Place",
          name: metaData.location,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: personIdentity.alumniOf.name,
        },
        award: [...personIdentity.awards],
        sameAs: [socialLinks.github, socialLinks.linkedin],
        knowsAbout: [...personIdentity.knowsAbout],
        worksFor: { "@id": entityIds.homies },
        affiliation: [{ "@id": entityIds.homies }],
      },
      {
        "@type": "Organization",
        "@id": entityIds.homies,
        name: ventures.homies.legalName,
        alternateName: [ventures.homies.name, "Homies Studio"],
        url: ventures.homies.website,
        mainEntityOfPage: `${PRIMARY_URL}/homies`,
        logo: {
          "@type": "ImageObject",
          url: `${PRIMARY_URL}/homies-logo.png`,
        },
        email: ventures.homies.emailAddress,
        description: ventures.homies.description,
        founder: { "@id": entityIds.person },
        sameAs: [
          ventures.homies.website,
          ventures.homies.agencyPortal,
          ventures.homies.linkedin,
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": entityIds.custos,
        name: ventures.custos.name,
        alternateName: ["CUSTOS AI", "CUSTOS AD"],
        applicationCategory: "SecurityApplication",
        operatingSystem: "Linux, Cross-platform",
        url: `${PRIMARY_URL}/custos`,
        sameAs: [ventures.custos.website, ventures.custos.github],
        description: ventures.custos.description,
        author: { "@id": entityIds.person },
        creator: { "@id": entityIds.person },
        keywords: ventures.custos.areas.join(", "),
      },
    ],
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${PRIMARY_URL}/` : `${PRIMARY_URL}${item.path}`,
    })),
  };
}

export function getHomePageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${PRIMARY_URL}/#profilepage`,
        url: `${PRIMARY_URL}/`,
        name: metaData.title,
        description: metaData.description,
        isPartOf: { "@id": entityIds.website },
        mainEntity: { "@id": entityIds.person },
        about: [
          { "@id": entityIds.person },
          { "@id": entityIds.custos },
          { "@id": entityIds.homies },
        ],
      },
      getBreadcrumbSchema([{ name: "Parimi Varun Thej", path: "/" }]),
    ],
  };
}

export function getCustosPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PRIMARY_URL}/custos#webpage`,
        url: `${PRIMARY_URL}/custos`,
        name: "CUSTOS — AI Security & Surveillance Intelligence | Parimi Varun Thej",
        description: ventures.custos.description,
        isPartOf: { "@id": entityIds.website },
        about: { "@id": entityIds.custos },
        mainEntity: { "@id": entityIds.custos },
        author: { "@id": entityIds.person },
      },
      getBreadcrumbSchema([
        { name: "Parimi Varun Thej", path: "/" },
        { name: "CUSTOS", path: "/custos" },
      ]),
    ],
  };
}

export function getHomiesPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${PRIMARY_URL}/homies#webpage`,
        url: `${PRIMARY_URL}/homies`,
        name: "Homies Digital Solutions Pvt. Ltd. | Founded by Parimi Varun Thej",
        description: ventures.homies.description,
        isPartOf: { "@id": entityIds.website },
        about: { "@id": entityIds.homies },
        mainEntity: { "@id": entityIds.homies },
        author: { "@id": entityIds.person },
      },
      getBreadcrumbSchema([
        { name: "Parimi Varun Thej", path: "/" },
        { name: "Homies Digital Solutions Pvt. Ltd.", path: "/homies" },
      ]),
    ],
  };
}

export function getProjectsPageSchema(projects: LabProject[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PRIMARY_URL}/projects#webpage`,
        url: `${PRIMARY_URL}/projects`,
        name: "Engineering Projects & Prototypes — Parimi Varun Thej",
        description:
          "Technical projects, embedded hardware systems, FPGA designs, IoT devices, and computer vision prototypes built by Parimi Varun Thej (Varunthej).",
        isPartOf: { "@id": entityIds.website },
        author: { "@id": entityIds.person },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              "@id": `${PRIMARY_URL}/projects#${project.slug}`,
              name: project.title,
              headline: project.subtitle,
              description: project.summary,
              url: `${PRIMARY_URL}/projects#${project.slug}`,
              dateCreated: String(project.year),
              keywords: [...project.tags, ...project.techStack].join(", "),
              author: { "@id": entityIds.person },
              creator: { "@id": entityIds.person },
            },
          })),
        },
      },
      getBreadcrumbSchema([
        { name: "Parimi Varun Thej", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
    ],
  };
}

export function getNotesPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PRIMARY_URL}/notes#webpage`,
        url: `${PRIMARY_URL}/notes`,
        name: "Notes From the Build — Parimi Varun Thej (Varunthej)",
        description:
          "Engineering notes, founder essays, and lessons on sales & marketing, building a business, self-learning, CUSTOS, and Homies Digital Solutions Pvt. Ltd.",
        isPartOf: { "@id": entityIds.website },
        author: { "@id": entityIds.person },
      },
      getBreadcrumbSchema([
        { name: "Parimi Varun Thej", path: "/" },
        { name: "Notes", path: "/notes" },
      ]),
    ],
  };
}

export function getNotePostSchema(post: {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  tags?: string;
  image?: string;
}) {
  const pageUrl = `${PRIMARY_URL}/notes/${post.slug}`;
  const imageUrl = post.image
    ? `${PRIMARY_URL}${post.image}`
    : `${PRIMARY_URL}/og?title=${encodeURIComponent(post.title)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: post.title,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        description: post.summary,
        keywords: post.tags,
        image: imageUrl,
        url: pageUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        isPartOf: { "@id": entityIds.website },
        author: { "@id": entityIds.person },
        publisher: { "@id": entityIds.person },
      },
      getBreadcrumbSchema([
        { name: "Parimi Varun Thej", path: "/" },
        { name: "Notes", path: "/notes" },
        { name: post.title, path: `/notes/${post.slug}` },
      ]),
    ],
  };
}
