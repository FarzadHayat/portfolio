import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

// Hero singleton
const hero = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,mdoc,yaml}", base: "./src/content/hero" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      title: z.string(),
      description: z.string(),
      avatar: image(),
      location: z.string().optional(),
      socialLinks: z.array(
        z.object({
          url: z.string(),
          icon: z.enum([
            "GitHub",
            "LinkedIn",
            "Twitter",
            "Bluesky",
            "Instagram",
            "YouTube",
            "Email",
            "FolderCode",
            "Sponsor",
          ]),
          label: z.string(),
        })
      ),
    }),
});

// Work experience collection
const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,mdoc,yaml}", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      location: z.string().optional(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      logo: image().optional(),
      link: z.string().url().optional(),
      skills: z.array(z.string()).optional(),
    }),
});

// Education collection
const education = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx,mdoc,yaml}",
    base: "./src/content/education",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      logo: image().optional(),
      link: z.string().url().optional(),
    }),
});

// Projects collection
const projects = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx,mdoc,yaml}",
    base: "./src/content/projects",
  }),
  schema: ({ image }) =>
    z.object({
      featured: z.boolean().optional().default(false),
      archived: z.boolean().optional().default(false),
      order: z.number().int().optional(),
      title: z.string(),
      description: z.string(),
      image: image(),
      imageAlt: z.string().optional(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      skills: z.array(z.string()),
      demoLink: z.string().url().optional(),
      slidesLink: z.string().url().optional(),
      sourceLink: z.string().url().optional(),
      downloadLink: z.string().url().optional(),
    }),
});

// Hackathons collection
const hackathons = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx,mdoc,yaml}",
    base: "./src/content/hackathons",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      location: z.string(),
      description: z.string(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      logo: image().optional(),
      sourceLink: z.string().url().optional(),
      project: reference("projects").optional(),
    }),
});

// Blog collection
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,mdoc,yaml}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).optional(),
    }),
});

// About singleton
const about = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,mdoc,yaml}", base: "./src/content/about" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      photo: image().optional(),
      link: z.string().url().optional(),
    }),
});

// General singleton
const general = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,mdoc,yaml}", base: "./src/content/general" }),
  schema: z.object({
    enableThemeSelector: z.boolean(),
    extraLinksEnabled: z.boolean(),
    extraLinks: z.array(
      z.object({
        link: z.string(),
        icon: z.enum([
          "Flower2",
          "BookOpen",
          "FileText",
          "CodeXml",
          "Mail",
          "Home",
          "User",
          "Briefcase",
          "GraduationCap",
          "Award",
          "Link",
        ]),
        label: z.string(),
        displayOn: z.enum(["both", "dock", "fab"]).optional().default("both"),
      })
    ),
    showAboutSection: z.boolean(),
    showProjectsSection: z.boolean(),
    showBlogSection: z.boolean(),
    showWorkSection: z.boolean(),
    showEducationSection: z.boolean(),
    showCertificationsSection: z.boolean(),
    showHackathonsSection: z.boolean(),
    showSpotifySection: z.boolean(),
    spotifyPlaylistUrl: z.string().url(),
    showContactSection: z.boolean(),
    showQuizCta: z.boolean().default(false),
  }),
});

// Contact singleton
const contact = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,mdoc,yaml}", base: "./src/content/contact" }),
  schema: z.object({
    icon: z.enum(["MessageCircleCode", "Mail", "Phone"]),
    linkUrl: z.string().url(),
    linkText: z.string(),
    footerIcon: z.enum(["Pickaxe", "Hammer", "Heart"]),
    footerText: z.string(),
    footerLinkText: z.string(),
    footerLinkUrl: z.string().url(),
  }),
});

// Certifications collection
const certifications = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx,mdoc,yaml}",
    base: "./src/content/certifications",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      logo: image().optional(),
      link: z.string().url().optional(),
    }),
});

// Quiz singleton
const quiz = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/quiz" }),
  schema: z.object({
    questions: z.array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).length(4),
        correctIndex: z.number().int().min(0).max(3),
        category: z.enum(["tech", "personal", "career"]),
        funFact: z.string().optional(),
      })
    ),
  }),
});

// Referrals collection
const services = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    icon: z.enum(["Globe", "Bot", "ShieldCheck", "Workflow", "Cloud", "AppWindow"]),
    summary: z.string(),
    proof: z.string(),
    project: reference("projects").optional(),
  }),
});

const referrals = defineCollection({
  loader: glob({
    pattern: "**/*.yaml",
    base: "./src/content/referrals",
  }),
  schema: z
    .object({
      name: z.string(),
      category: z.string(),
      benefit: z.string(),
      code: z.string().optional(),
      url: z.string().url().optional(),
      keywords: z.array(z.string()).optional(),
      active: z.boolean().default(true),
    })
    .refine((data) => Boolean(data.code?.trim() || data.url?.trim()), {
      message: "At least one of code or url is required",
    }),
});

export const collections = {
  hero,
  work,
  education,
  projects,
  hackathons,
  blog,
  about,
  general,
  contact,
  certifications,
  quiz,
  referrals,
  services,
};
