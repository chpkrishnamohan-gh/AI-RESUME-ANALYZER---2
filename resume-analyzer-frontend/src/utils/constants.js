// Country codes with phone prefixes
export const COUNTRY_CODES = [
  { name: "India (+91)", code: "+91" },
  { name: "United States (+1)", code: "+1" },
  { name: "United Kingdom (+44)", code: "+44" },
  { name: "Canada (+1)", code: "+1" },
  { name: "Australia (+61)", code: "+61" },
  { name: "Germany (+49)", code: "+49" },
  { name: "France (+33)", code: "+33" },
  { name: "Japan (+81)", code: "+81" },
  { name: "China (+86)", code: "+86" },
  { name: "Brazil (+55)", code: "+55" },
  { name: "South Africa (+27)", code: "+27" },
  { name: "Singapore (+65)", code: "+65" },
  { name: "United Arab Emirates (+971)", code: "+971" },
  { name: "Russia (+7)", code: "+7" },
  { name: "Mexico (+52)", code: "+52" },
  { name: "Italy (+39)", code: "+39" },
  { name: "Spain (+34)", code: "+34" },
  { name: "Netherlands (+31)", code: "+31" },
  { name: "Sweden (+46)", code: "+46" },
  { name: "Switzerland (+41)", code: "+41" }
].sort((a, b) => a.name.localeCompare(b.name));

// Navigation options
export const NAV_OPTIONS = ["User", "Feedback", "About", "Admin"];

// Feedback ratings
export const FEEDBACK_RATINGS = [
  { value: "1", label: "1 - Poor" },
  { value: "2", label: "2 - Fair" },
  { value: "3", label: "3 - Good" },
  { value: "4", label: "4 - Very Good" },
  { value: "5", label: "5 - Excellent" }
];

// API endpoints
export const API_ENDPOINTS = {
  SUBMIT_RESUME: "/resume/analyze",
  SUBMIT_FEEDBACK: "/feedback/submit",
  ADMIN_LOGIN: "/admin/login",
  GET_USER_DATA: "/admin/users",
  GET_FEEDBACK_DATA: "/admin/feedback",
  SEARCH_BY_SKILLS: "/admin/search-skills"
};

// File upload constraints
export const FILE_CONSTRAINTS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ["application/pdf"],
  ALLOWED_EXTENSIONS: [".pdf"]
};

// Validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
  PHONE: /^\d{10}$/
};