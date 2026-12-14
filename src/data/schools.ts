import { SchoolConfig } from "../types";

export const SCHOOLS_DATA: SchoolConfig[] = [
  {
    id: "graben-highlight-academy",
    name: "GRABEN HIGHLIGHT ACADEMY NURSERY SCHOOL",
    location: "Gisenyi Sector",
    district: "Rubavu",
    logoUrl: "/assets/graben-highlight-academy-mark.png",
    heroImageUrl: "/assets/graben-highlight-academy-home.jpeg",
    tagline: "A Way to Learn, A Place to Make, A World to Change.",
    primaryColor: "#111827",
    secondaryColor: "#6d3428",
    accentColor: "#c58a2a",
    contact: {
      email: {
        status: "approved",
        value: "garbenhighlightacademy@gmail.com"
      },
      phone: {
        status: "approved",
        value: ["+250 786 963 260", "+250 786 318 236"]
      },
      address: { status: "pending-approval" }
    },
    content: {
      introduction: {
        status: "approved",
        value:
          "Welcome to Graben Highlight Academy Nursery School, where every child is valued, encouraged, and inspired to learn. We create a nurturing environment that builds knowledge, creativity, confidence, and the foundation for a brighter future."
      },
      nursery: { status: "pending-approval" },
      primary: { status: "pending-approval" },
      admissions: {
        status: "approved",
        value: {
          informationToProvide: [
            "Student's name and the names of both parents or guardians",
            "Parent or guardian phone number",
            "Child's age or date of birth",
            "Family location"
          ],
          registrationLevels: [
            "Transfer from another school",
            "New registration"
          ],
          documents: ["Image of the child's passport"],
          submissionGuidance:
            "Complete the admissions inquiry form to save its details in this browser and prepare an email. The passport image is not uploaded or stored by the website; attach it manually to the prepared email before sending."
        }
      }
    },
    galleryItems: [],
    news: []
  }
];
