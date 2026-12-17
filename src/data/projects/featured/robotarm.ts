
import CW from "../../../assets/projects/CaseWind/CaseWind.png";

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

export const RobotArm: ProjectData = {
  id: "modular-desktop-robot-arm",

  title: "Modular Desktop Robot Arm",

  category: "Featured",

  description: "",

  image: CW,

  path: "/personal-website/projects/featured/robotarm",

  meta: {
    type: "Engineering Project",
    date: "September 7, 2026 - Present",
    role: "Sole Creator",
    organization: "N/A",
  },

  overview: [
    ``,
    "",
  ],

  contributions: [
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
  ],

  /*
  gallery: [
    // Image
    {
      type: "image",
      src: ProjectImage,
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