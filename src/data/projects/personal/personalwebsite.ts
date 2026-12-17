
import Logo from "../../../assets/projects/PersonalWebsite/Website.png";

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  path: string;

  meta?: {
    type?: string;
    date?: string;
    role?: string;
    organization?: string;
  };

  overview?: string[];

  contributions?: string[];

  details?: {
    paragraphs?: string[];

    subsections?: {
      title?: string;
      description?: string;
    }[];
  };

  results?: string[];

  gallery?: (
    | {
        type?: "image";
        src: string;
        title: string;
        description?: string;
      }
    | {
        type: "video";
        src: string;
        title: string;
        description?: string;
        poster?: string;
        mimeType?: string;
      }
    | {
        type: "pdf";
        src: string;
        title: string;
        description?: string;
        thumbnail?: string;
      }
  )[];

  skills?: string[];
}

export const PersonalWebsite: ProjectData = {
  id: "personal-website",

  title: "Personal Website",

  category: "Personal",

  description: "",

  image: Logo,

  path: "/personal-website/projects/personal/personalwebsite",

  meta: {
    type: "Website Development",
    date: "August 3, 2026 - Present. (First version released on December 16, 2026)",
    /* role: "Lone Developer", */
    /* organization: "N/A", */
  },

  overview: [
    ``,
    "",
  ],

  /*
  contributions: [
    ``,

    ``,

    ``,

    ``,
  ],
  */

  /*
  details: {
    paragraphs: [
      "Specific Details",
      "Specific Details Extended",
    ],

    subsections: [
      {
        title: "Project Step 1",
        description: "Description",
      },
      {
        title: "Project Step 2",
        description: "Description",
      },
      {
        title: "Project Step 3",
        description: "Description",
      },
    ],
  },
  */

  /*
  results: [
    ``,

    ``,
  ],
  */

  /*
  gallery: [
    // Image
    {
      type: "image",
      src: WebsiteScreenshot,
      title: "Website Preview",
      description: "",
    },

    // Video
    {
      type: "video",
      src: WebsiteVideo,
      title: "Website Demonstration",
      description: "",
      mimeType: "video/mp4",
    },

    // PDF
    {
      type: "pdf",
      src: WebsiteDocumentation,
      title: "Website Documentation",
      description: "",
    },
  ],
  */

  /*
  skills: [
    "R&D",
    "Presentation Skills",
  ],
  */
};