
import InnovationImage from "../../../assets/projects/InnovationProject/InnovationImage.png";
import InnovationVideo from "../../../assets/projects/InnovationProject/InnovationVideo.mp4";
import InnovationPresentation from "../../../assets/projects/InnovationProject/InnovationPresentation.pdf";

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

export const ClearEar: ProjectData = {
  id: "clear-ear",

  title: "Clear Ear",

  category: "Archive",

  description: "",

  image: InnovationImage,

  path: "/personal-website/projects/archive/clearear",

  meta: {
    type: "Idea Pitch",
    date: "October 8, 2026 - December 7, 2026",
    /* role: "Lone Developer", */
    /* organization: "N/A", */
  },

  /*
  overview: [
    "",
    "",
  ],
  */

  /*
  contributions: [
    "",
    "",
    "",
    "",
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
    "",
    "",
  ],
  */

  gallery: [
    {
      type: "video",
      src: InnovationVideo,
      title: "Project Demonstration",
      description: "A demonstration of the innovation project.",
      mimeType: "video/mp4",
    },

    {
      type: "pdf",
      src: InnovationPresentation,
      title: "Final Idea Pitch Presentation",
      description: "The complete presentation for the innovation project.",
    },

    /*
    Example image:

    {
      type: "image",
      src: InnovationGalleryImage,
      title: "Project Image",
      description: "An image documenting the project.",
    },
    */

    /*
    Example video with thumbnail:

    {
      type: "video",
      src: AnotherVideo,
      title: "Project Testing",
      description: "Footage of project testing.",
      poster: VideoThumbnail,
      mimeType: "video/mp4",
    },
    */

    /*
    Example PDF with thumbnail:

    {
      type: "pdf",
      src: AnotherPresentation,
      title: "Research Presentation",
      description: "Supporting research and documentation.",
      thumbnail: PresentationThumbnail,
    },
    */
  ],

  /*
  skills: [
    "R&D",
    "Presentation Skills",
  ],
  */
};