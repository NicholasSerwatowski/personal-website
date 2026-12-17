
import Model from "../../../assets/projects/JarOpener/Model.jpg";
import Prototype from "../../../assets/projects/JarOpener/Prototype.pdf";
import Consumer from "../../../assets/projects/JarOpener/Consumer.pdf";
import ExplodeAndCollapse from "../../../assets/projects/JarOpener/ExplodeAndCollapse.mp4";
import UnscrewingJar from "../../../assets/projects/JarOpener/UnscrewingJar.mp4";
import GearRotation from "../../../assets/projects/JarOpener/GearRotation.mp4";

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

export const JarOpener: ProjectData = {
  id: "jar-opener",

  title: "Jar Opener",

  category: "Featured",

  description: "",

  image: Model,

  path: "/personal-website/projects/featured/jaropener",

  meta: {
    type: "Engineering Design Project",
    date: "September 23, 2026 - November 24, 2026",
    /* role: "", */
    /* organization: "", */
  },

  overview: [
    `For my class "Mechanical Manufacturing", I proposed a hands-free jar
    opener concept that was selected for development by my four-person
    engineering team. We collaborated throughout the research, design,
    and refinement process, developing two versions of the product: a
    machinable prototype and a redesigned consumer product.`,

    `For the prototype, we researched existing jar-opening products and design
    considerations, explored potential solutions, and developed a detailed 3D
    assembly in SolidWorks. We designed individual components using a combination
    of custom-manufactured and purchased parts, while considering material selection,
    manufacturability, component fit, and tolerances. We created detailed part and
    assembly drawings and used SolidWorks motion studies to animate the assembly and
    demonstrate how the device operates. We divided component design responsibilities
    among team members and incorporated feedback from a class presentation into design
    revisions.`,

    `This project strengthened my skills in Solidworks, particularly in 3D
    modeling, creating assemblies and engineering drawings, conducting motion
    studies, and producing product visualizations. I also gained a better understanding
    of the mechanical engineering design process, including material selection,
    tolerancing, manufacturability, and design for mass production. Additionally,
    working in a team of four improved my ability to coordinate responsibilities,
    collaborate on design decisions, and integrate individual contributions into a
    complete product. Presenting our designs and explaining our engineering decisions
    also helped me develop my technical communication and presentation skills.`,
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

  gallery: [
    {
      type: "pdf",
      src: Prototype,
      title: "Prototype",
      description: "",
    },

    {
      type: "pdf",
      src: Consumer,
      title: "Consumer Product",
      description: "",
    },

    {
      type: "video",
      src: ExplodeAndCollapse,
      title: "Explode and Collapse Animation",
      description: "",
    },

    {
      type: "video",
      src: UnscrewingJar,
      title: "Unscrewing the Jar Animation",
      description: "",
    },

    {
      type: "video",
      src: GearRotation,
      title: "Internal Gears Animation",
      description: "",
    },

  ],

  /*
  skills: [
    "R&D",
    "Presentation Skills",
  ],
  */
};