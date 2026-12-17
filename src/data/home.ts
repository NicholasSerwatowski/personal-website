export type HomePageData = {
  hero?: {
    eyebrow?: string;
    name?: string;
    title?: string;
  };

  about?: {
    eyebrow?: string;
    heading?: string;
    paragraphs?: string[];

    card?: {
      title?: string;
      text?: string;
    };
  };

  skills?: {
    eyebrow?: string;
    heading?: string;
  };

  highlights?: {
    eyebrow?: string;
    heading?: string;
  };

  selectedWork?: {
    eyebrow?: string;
    heading?: string;
  };

  resume?: {
    eyebrow?: string;
    heading?: string;
    previewAlt?: string;
    downloadText?: string;
  };

  contact?: {
    eyebrow?: string;
    heading?: string;
    text?: string;

    email?: {
      text?: string;
      link?: string;
    };

    linkedin?: {
      text?: string;
      link?: string;
    };
  };
};

export const homePage: HomePageData = {
  hero: {
    eyebrow: "Hello, I'm",

    name: "Nicholas Serwatowski",

    title:
      `Mechanical & Aerospace Engineering Student | Robotics Enthusiast |
      Builder | Musician | Community Leader`,
  },

  about: {
    eyebrow: "About Me",

    heading:
      `I'm driven by solving practical problems with innovative solutions.`,

    paragraphs: [
      `I'm a Mechanical & Aerospace Engineering student at Case Western
      Reserve University, and I care about building things that are useful,
      well-designed, and worth trusting. What motivates me most is the
      process of taking something I don't understand, breaking it down,
      and figuring out how it works. I tend to see the world as one big
      problem to solve, and I genuinely enjoy looking for the patterns
      and principles that make it all make sense.`,

      `I grew up in Papillion, Nebraska, where I first became interested
      in patterns through music and brain puzzles. I started playing violin
      before moving to piano, which eventually led me into percussion and a
      variety of band activities throughout school. Music was probably my
      first real introduction to recognizing patterns and relationships.
      The more I played, the more I started noticing those same ideas in
      mathematics. I became fascinated by the way mathematical patterns
      could show up in things that seemed completely unrelated.`,

      `That curiosity eventually led me to math and physics. I liked that
      they gave me a way to describe and understand the world around me.
      But I didn't just want to understand how things worked on paper.
      I wanted to do something with that understanding. I became
      fascinated by the idea of using those principles to design, build,
      test, and improve something in the real world. That is what ultimately
      drew me to mechanical and aerospace engineering.`,

      `Today, I get to pursue that interest through my coursework and hands-on
      projects at Case Western. Whether I'm designing and building a combat robot
      with CWRUBotix, working on a wind turbine through Case Wind, or simply
      taking something apart to understand it, I enjoy the same process:
      understand the problem, find the patterns, build a solution, and see
      if it actually works.`,

      `Outside of engineering, I still find myself drawn to the same things
      that started this whole journey—music, puzzles, learning, and anything
      that gives me an excuse to figure out how something works.`,
    ],

    /*
    card: {
      title: "Now looking for",

      text: "Internship and research opportunities where I can develop my skills in mechanical and aerospace engineering, while contributing to meaningful projects.",
    },
    */
   
  },

/*
  skills: {
    eyebrow: "Skills",

    heading:
      "Core strengths that support modern engineering and product development.",
  },
*/

/*
  highlights: {
    eyebrow: "Highlights",

    heading: "Experiences in my life I'm proud of",
  },
*/

/*
  selectedWork: {
    eyebrow: "Selected Work",

    heading:
      "Projects that reflect how I think, design, and build.",
  },
*/

  resume: {
    eyebrow: "Resume",

    heading:
      "A snapshot of my experience and skills.",

    previewAlt: "Nicholas Serwatowski Resume Preview",

    downloadText: "Download Resume",
  },

  contact: {
    eyebrow: "Contact",

    heading:
      "Let's talk about how I can contribute to your team.",

    text:
      "I'm looking for opportunities where I can develop my skills in mechanical and aerospace engineering, while contributing to meaningful projects.",

    email: {
      text: "Email Me",
      link: "mailto:nick.serwatowski@gmail.com",
    },

    linkedin: {
      text: "LinkedIn",
      link: "https://www.linkedin.com/in/nicholasserwatowski/",
    },
  },
};