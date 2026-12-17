
import CW from "../../../assets/projects/CaseWind/CaseWind.png";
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

export const CaseWind: ProjectData = {
  id: "case-wind",

  title: "Case Wind",

  category: "Featured",

  description: "",

  image: CW,

  path: "/personal-website/projects/featured/casewind",

  meta: {
    type: "Organization Creation",
    date: "February 8, 2026 - Present",
    role: "Co-Founder",
    organization: "Case Wind",
  },

  overview: [
    `Co-founded a student engineering team with two others focused on
    competing in the Clean Energy Workforce Competition (CWC+).
    We have transformed an initial club idea into a structured engineering
    project centered on designing and manufacturing a 45 cm³ model wind
    turbine, with the goal of competing in Spring 2027.`,

    `After evaluating the timeline and feasibility of establishing a
    new club through the Undergraduate Student Government, I proposed
    an approach that would allow us to prioritize team development and
    competition preparation while avoiding the administrative delays of
    forming a new organization.`,

    `Developed a detailed planning document outlining the steps required to
    establish the team, including defining its structure, pursuing funding
    opportunities, and organizing responsibilities across the competition
    timeline. I also helped initiate the team by creating shared planning
    resources in Google Drive and establishing a Discord server for team
    communication.`,

    `Within the first couple of weeks of organizing the initiative, we
    successfully held an initial interest meeting and assembled a committed
    group of 15 students interested in participating in the project.`,

    `Our engineering work includes designing a controlled DC power generator using
    SOLIDWORKS and developing custom components for 3D printing as part of the
    turbine's design and manufacturing process.`,

    `This experience strengthened my skills in strategic planning, organizational
    development, collaborative leadership, and mechanical design while helping
    transform a concept into an active engineering initiative.`,
  ],

/*
  contributions: [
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
  ],

*/

/*
  gallery: [
    // Image
    {
      type: "image",
      src: FirstMeeting,
      title: "First Meeting Preview",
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