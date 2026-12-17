
import Logo from "../../../assets/projects/PersonalWebsite/Website.png";
/*import FirstMeeting from "../../../assets/projects/CaseWind/FirstMeeting.png";*/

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

export const CombatRobot: ProjectData = {
  id: "combat-robot",

  title: "Combat Robot",

  category: "Featured",

  description: "",

  image: Logo,

  path: "/personal-website/projects/featured/combatrobot",

  meta: {
    type: "Website Development",
    date: "September 4, 2026 - Present",
    role: "Lone Developer",
    organization: "N/A",
  },

  overview: [
    ``,
    "",
  ],

  contributions: [
    ``,

    ``,

    ``,

    ``,
  ],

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

  results: [
    ``,

    ``,
  ],

  /*
  gallery: [
    // Image
    {
      type: "image",
      src: FirstMeeting,
      title: "Project Image",
      description: "",
    },

    // Video
    {
      type: "video",
      src: ProjectVideo,
      title: "Project Demonstration",
      description: "",
      mimeType: "video/mp4",
    },

    // PDF
    {
      type: "pdf",
      src: ProjectPresentation,
      title: "Project Presentation",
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