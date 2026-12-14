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
            "This website does not collect or store application details or documents. Contact the academy by phone or email to confirm a safe way to provide the passport image. Do not send it by email unless the academy confirms that is the correct method."
        }
      }
    },
    galleryItems: [],
    news: []
  }
];
