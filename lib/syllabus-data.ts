export type CourseType = "theory" | "lab"

export type Course = {
  code: string
  title: string
  credits: number
  hours: number
  type: CourseType
  category: string
  topics: string[]
  description: string
}

export const courses: Course[] = [
  {
    code: "Phy 131",
    title: "Physics I",
    credits: 3,
    hours: 3,
    type: "theory",
    category: "Science",
    description: "Foundational physics covering heat, optics, waves, and acoustics.",
    topics: [
      "Pyrometry & Calorimetry",
      "X-rays & Properties",
      "Surface Tension",
      "Solar Energy",
      "Geometrical Optics",
      "Waves & Oscillations",
      "Architectural Acoustics",
    ],
  },
  {
    code: "Chem 131",
    title: "Chemistry",
    credits: 3,
    hours: 3,
    type: "theory",
    category: "Science",
    description: "Modern chemistry from atomic structure to separation techniques.",
    topics: [
      "Nuclear Chemistry",
      "Molecular Orbital Theory",
      "Periodic Classification",
      "Semiconductor Chemistry",
      "Hydrocarbons",
      "Colloidal Solutions",
      "Distillation & Chromatography",
      "Spectrophotometry",
    ],
  },
  {
    code: "Math 131",
    title: "Calculus and Geometry",
    credits: 4,
    hours: 4,
    type: "theory",
    category: "Mathematics",
    description: "Differential & integral calculus plus 2D/3D coordinate geometry.",
    topics: [
      "Limits & L'Hospital's Rule",
      "Leibnitz Theorem",
      "Rolle's & Mean Value Theorem",
      "Taylor's Theorem",
      "Partial Differentiation",
      "Maxima-Minima (Lagrange)",
      "Beta & Gamma Functions",
      "2D & 3D Coordinate Geometry",
    ],
  },
  {
    code: "Hum 131",
    title: "Sociology and Industrial Psychology",
    credits: 3,
    hours: 3,
    type: "theory",
    category: "Humanities",
    description: "Social structures and the psychology of the industrial workplace.",
    topics: [
      "Society & Institutions",
      "Culture & Civilization",
      "Urbanization Issues",
      "Individual Psychology",
      "Group Psychology",
      "Personality Theories",
      "Work Stress",
    ],
  },
  {
    code: "ME 111",
    title: "Thermal Engineering",
    credits: 3,
    hours: 3,
    type: "theory",
    category: "Core ME",
    description: "Thermodynamics, steam systems, and internal combustion engines.",
    topics: [
      "Thermodynamic Systems",
      "Zeroth Law",
      "First Law of Thermodynamics",
      "Work & Heat Transfer",
      "Energy Sources",
      "Steam Properties",
      "Boilers & Power Plants",
      "Otto & Diesel Cycles",
    ],
  },
  {
    code: "Chem 132",
    title: "Chemistry Lab",
    credits: 1.5,
    hours: 3,
    type: "lab",
    category: "Science",
    description: "Volumetric analysis through titration experiments.",
    topics: [
      "KMnO4 Standardization",
      "Ferrous Ion Determination",
      "K2Cr2O7 Titration",
      "Iodometric Cu Analysis",
      "Calcium in CaCO3",
      "Brass Composition (Zn/Cu)",
    ],
  },
  {
    code: "ME 112",
    title: "Thermal Engineering Lab",
    credits: 0.75,
    hours: 1.5,
    type: "lab",
    category: "Core ME",
    description: "Hands-on study of internal combustion engines.",
    topics: [
      "IC Engine Models",
      "Engine Performance Tests",
      "Component Identification",
      "Cycle Analysis",
    ],
  },
  {
    code: "ME 152",
    title: "Welding and Foundry",
    credits: 0.75,
    hours: 1.5,
    type: "lab",
    category: "Workshop",
    description: "Foundry, welding, and sheet metal fabrication practices.",
    topics: [
      "Sand Molding",
      "Pattern Making",
      "Metal Casting",
      "Arc & Gas Welding",
      "Soldering & Brazing",
      "Sheet Metal Joints",
      "Duct Fabrication",
    ],
  },
  {
    code: "ME 172",
    title: "Mechanical Drawing & AutoCAD",
    credits: 1.5,
    hours: 3,
    type: "lab",
    category: "Workshop",
    description: "Engineering drawing fundamentals plus AutoCAD basics.",
    topics: [
      "Orthographic Projection",
      "Sectional Views",
      "Isometric Views",
      "Dimensioning",
      "AutoCAD 2D Drawing",
      "Layers & Snap",
      "Drawing Editing Tools",
    ],
  },
]

export const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0)
export const totalHours = 25
export const theoryCount = courses.filter((c) => c.type === "theory").length
export const labCount = courses.filter((c) => c.type === "lab").length
export const totalTopics = courses.reduce((sum, c) => sum + c.topics.length, 0)
