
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

export const ThingID: ProjectData = {
  id: "thingid",

  title: "ThingID",

  category: "Personal",

  description: "",

  image: Logo,

  path: "/personal-website/projects/personal/thingid",

  meta: {
    type: "Website Development",
    date: "September 6, 2026",
    role: "Lone Developer",
    organization: "N/A",
  },

  overview: [
    `2. The “Internet for Physical Objects”

Give every physical object a digital identity.

Scan a QR/NFC tag on:

bike → ownership + maintenance + warranty + parts + resale history

laptop → owner + warranty + repair history

camera → serial number + accessories + insurance documentation

engineering equipment → manuals + calibration + maintenance

Essentially:

Every object gets a webpage.

Then ownership can be transferred.

That could eventually become infrastructure for resale, repair, insurance, warranties, and authentication.

Potential: ★★★★★
Yes. And I think the clarification “I want a use for everybody” changes the direction in a really important way.

You don't necessarily want an app for engineers, students, homeowners, etc. You want something that taps into a universal human behavior:

owning things
losing things
buying things
sharing things
learning things
making decisions
remembering things
going places
communicating
needing help
wasting resources

That's where I'd look for something with Amazon-scale potential.

First: let's go much deeper on the Physical Object Internet

One important caveat: the underlying concept isn't completely unprecedented. The IoT industry has been working toward connected/identifiable objects for years. There are also formal standards around IoT identities and interoperability, and ISO published an IoT interoperability data standard in August 2026.

There's also the W3C Web of Things, which describes digital representations of physical "Things" and standardized ways of describing how they can be interacted with.

So I wouldn't pitch the company as:

"I invented the Internet of Things."

Instead, I'd ask:

Why doesn't an ordinary person have a universal digital layer for everything they own?

That's the opportunity.

Imagine every object has a "digital twin"

You buy a $600 bicycle.

Today, its information is scattered across:

Amazon

receipt

Manufacturer

serial number
warranty
manual

Bike shop

maintenance records

Your phone

photos

Insurance company

proof of ownership

Facebook Marketplace

eventual resale listing

Your brain

"I think I bought it in 2024..."

That's ridiculous.

Instead:

Your bicycle
┌─────────────────────────────┐
│         MY BICYCLE          │
│                             │
│ Trek FX 3                   │
│ ID: POI-48291               │
│                             │
│ Owner: Nicholas             │
│ Purchased: May 2025         │
│                             │
│ Warranty       ✓            │
│ Receipt        ✓            │
│ Manual         ✓            │
│ Maintenance    4 records    │
│ Insurance      ✓            │
│                             │
│ [Locate] [Repair] [Sell]   │
└─────────────────────────────┘

That digital identity follows the object, not the owner.

And that creates a crazy number of possibilities
You sell the bike.

Instead of creating a Craigslist listing from scratch:

Transfer ownership.

The buyer receives:

Trek FX 3
2025
4 maintenance records
Original purchase verified
Warranty remaining

The object's history comes with it.

You lose the bike.

Locate.

You need to repair it.

Repair.

The system already knows:

Exact model
Exact year
Components
Previous repairs

So it can find compatible parts and instructions.

You insure it.

Insurance.

Instead of proving:

"I own a Trek FX 3 and it cost $700."

You share the object's verified record.

You want to sell it.

Sell.

The marketplace automatically knows what it is.

You lend it to someone.

Temporary possession.

Owner: Nicholas
Current holder: Alex
Until: September 12
Now generalize it

Not bicycles.

Everything.

Your:

phone
laptop
TV
furniture
car
clothes
tools
appliances
jewelry
musical instruments
luggage
children's toys
collectibles
sporting equipment
books
artwork

Eventually even:

buildings
vehicles
industrial equipment
infrastructure

The EU is already describing IoT as spanning household equipment, vehicles, wearables, industrial machinery and sensors, while noting that proprietary systems remain fragmented.

And the really interesting thing is that standards bodies are still actively working on hardware identity and governance. IEEE currently has a project specifically addressing hardware identity and asset governance for autonomous devices.

So there's a real underlying problem here.

But here's how I'd make YOUR version different

Don't start by trying to make every object smart.

That's a trap.

Start with:

Give every object a page.

You don't need Bluetooth.

You don't need Wi-Fi.

You don't need special hardware.

You need a QR code / NFC tag / serial number.

Scan:

"What is this?"

And your app opens its digital identity.

That's something you could build for $0.

Then gradually add:

QR → NFC → Bluetooth → Wi-Fi → APIs → sensors → autonomous devices

You're building upward.`,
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