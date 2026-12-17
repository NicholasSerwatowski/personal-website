import ARC from "../../assets/experience/certifications/ARC.jpg";
import FirstAid from "../../assets/experience/certifications/FirstAid.png";
import Matlab from "../../assets/experience/certifications/Matlab.png";
import OnRamp from "../../assets/experience/certifications/OnRamp.png";
import Solidworks from "../../assets/experience/certifications/Solidworks.jpg";
import CSWA from "../../assets/experience/certifications/CSWA.png";

export interface CertificateImage {
  image: string;
  url?: string;
  description?: string;
}

export interface Certification {
  title: string;
  organization: string;
  date: string;
  description: string;
  image?: string;
  certificates?: CertificateImage[];
  credentialId?: string;
  expiration?: string;
}

export const certifications: Certification[] = [
  {
    title: "Certified SOLIDWORKS Associate",
    organization: "Dassault Systèmes",
    date: "December 15, 2026",
    description:
      `As a Certified SOLIDWORKS Design Associate (CSWA),
      I demonstrated core proficiency in using the SOLIDWORKS
      Design application to create and evaluate 3D models.
      This certification validates my ability to build parts
      using features such as patterns, fillets, and chamfers;
      create assemblies with standard mates; analyze designs
      using dimensions, mass properties; and apply materials to
      represent real-world design intent, establishing me as a
      capable entry-level SOLIDWORKS user.`,
    image: Solidworks,

    certificates: [
      {
        image: CSWA,
        url: "https://www.credly.com/badges/15a2b67e-9a00-489e-a5c1-5b45d1155bbe/public_url",
        description: "",
      },
    ],

    credentialId: "C-VXLGDR72ZS",
    expiration: undefined,
  },
  
  {
    title: "MATLAB Onramp",
    organization: "MathWorks",
    date: "May 27, 2026",
    description:
      ``,
    image: Matlab,

    certificates: [
      {
        image: OnRamp,
        url: "https://matlabacademy.mathworks.com/progress/certificate.pdf?course=gettingstarted&release=v1&language=en&",
        description: "",
      },
    ],

    credentialId: undefined,
    expiration: undefined,
  },

  {
    title: "Adult and Pediatric First Aid/CPR/AED",
    organization: "American Red Cross",
    date: "May 26, 2026",
    description:
      ``,
    image: ARC,

    certificates: [
      {
        image: FirstAid,
        url: "https://www.redcross.org/take-a-class/qrcode?email=nick.serwatowski%40gmail.com&selectedCerts=id-02AK63B%2C&size=wallet",
        description: "",
      },
    ],

    credentialId: "02AK63B",
    expiration: "May 26, 2028",
  },
];