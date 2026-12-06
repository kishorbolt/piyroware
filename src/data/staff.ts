export interface StaffMember {
  id: string;
  name: string;
  roleTitle?: string; // e.g. "CEO & FOUNDER", "DIRECTOR", "ASSOCIATE DIRECTOR"
  role: string;       // e.g. "Chief Executive Officer & Founder, PIYROWARE."
  designation?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  bio?: string;
  skills?: string[];
  linkedin?: string;
  github?: string;
  email?: string;
  twitter?: string;
  website?: string;
  profileUrl?: string;
}

/**
 * Official Leadership & Management Directory of PIYROWARE.
 * Reflects verified company leadership as designated.
 */
export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: "kishor-g",
    name: "Mr. Kishor G",
    roleTitle: "CEO & FOUNDER",
    role: "Chief Executive Officer & Founder, PIYROWARE.",
    designation: "Chief Executive Officer & Founder, PIYROWARE.",
    image: "/staff/kishor-g.webp",
    imageAlt: "Mr. Kishor G, CEO and Founder of PIYROWARE",
    profileUrl: "/team/kishor",
  },
  {
    id: "mohammed-afhaan-n",
    name: "Mr. Mohammed Afhaan N",
    roleTitle: "DIRECTOR",
    role: "Director, PIYROWARE.",
    designation: "Director, PIYROWARE.",
    image: "/staff/Mohammed Afhaan N.png",
    imageAlt: "Mr. Mohammed Afhaan N, Director of PIYROWARE",
    imagePosition: "50% 25%",
    profileUrl: "/team/mohammed-afhaan-n",
  },
  {
    id: "madhujith-r",
    name: "Mr. Madhujith R",
    roleTitle: "ASSOCIATE DIRECTOR",
    role: "Associate Director",
    designation: "Associate Director",
    image: "/staff/madhujith r.png",
    imageAlt: "Mr. Madhujith R, Associate Director of PIYROWARE",
  },
];
