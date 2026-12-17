
import HammerAssembly from "../../../assets/projects/ManufacturedHammer/HammerAssembly.jpg";
import HammerParts from "../../../assets/projects/ManufacturedHammer/HammerParts.jpg";
import Hammer1 from "../../../assets/projects/ManufacturedHammer/Hammer1.jpg";
import Hammer2 from "../../../assets/projects/ManufacturedHammer/Hammer2.jpg";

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

export const ManufacturedHammer: ProjectData = {
  id: "manufactured-hammer",

  title: "Manufactured Hammer",

  category: "Featured",

  description: "",

  image: Hammer1,

  path: "/personal-website/projects/featured/manufacturedhammer",

  meta: {
    type: "Manufacturing Project",
    date: "August 25, 2026 - December 1, 2026",
    /* role: "N/A", */
    /* organization: "N/A", */
  },

  overview: [
    `As part of my class EMAE 160, I have manufactured a hammer using
    conventional machining processes and engineering drawings. I began
    by interpreting a provided SolidWorks drawing to determine finished
    dimensions, selecting 1018 steel bar stock, and cutting the head and
    handle material with a horizontal band saw.`,

    `I used a milling machine to bring the hammer head to length and a
    metal lathe to machine grooves, reduce a section of the handle's
    diameter using automatic feed, and center-drill and peck-drill its
    through-hole. For the hammer head, I used a combination square and
    layout dye to mark hole locations, center-drilled them on a milling
    machine, and drilled them on a drill press. I machined a countersink
    and counterbore on one side of the hammer head and an additional
    through-hole on the other. I chamfered the holes with a drill-press
    chamfering tool, tapped one head through-hole, tapped the handle
    through-hole on the lathe, and reamed one head through-hole to its
    specified diameter. I also added chamfers to the sides of the hammer head.`,

    `Using a CNC mill, I engraved my initials and the university abbreviation
    on the head. I used analog calipers throughout the process to check dimensions
    against the specifications. I then deburred and polished both components.
    For final assembly, I shortened an external threaded section with a hacksaw,
    secured it in the handle with Loctite, and used an acorn nut to fasten the
    head to the handle.`,

    `Through this project, I have developed hands-on experience with conventional
    and CNC machining, precision measurement, engineering drawing interpretation,
    drilling, reaming, threading and tapping, surface finishing, and mechanical assembly.`,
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
      src: Hammer2,
      title: "Finished Product",
      description: "",
    },
    {
      src: HammerAssembly,
      title: "Assembly View",
      description: "",
    },
    {
      src: HammerParts,
      title: "Components",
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
