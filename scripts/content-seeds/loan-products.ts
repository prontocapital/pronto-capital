import type { ProductIconKey } from "@/components/product-icons";

export type LoanProduct = {
  id: string;
  name: string;
  summary: string;
  turnaround: string;
  helper: string;
  maxAmount: number;
  flyerImage: string;
  flyerAlt: string;
  flyerMode?: "image" | "composed";
  flyerBadge?: string;
  flyerTitleLines?: string[];
  flyerTagline?: string;
  flyerImagePosition?: string;
  requirements: Array<{
    icon: ProductIconKey;
    label: string;
  }>;
  benefits: Array<{
    icon: ProductIconKey;
    label: string;
  }>;
  audience: Array<{
    icon: ProductIconKey;
    label: string;
  }>;
};

export const loanProducts: LoanProduct[] = [
  {
    id: "express",
    name: "Emergency Express",
    summary: "Fast support when an urgent need cannot wait.",
    turnaround: "Same day / within 12 hours",
    helper: "For urgent personal or business needs.",
    maxAmount: 20_000_000,
    flyerMode: "composed",
    flyerImage: "/emergency-express-uganda.png",
    flyerAlt: "Ugandan borrower speaking with a lending advisor for urgent support",
    flyerBadge: "Quick Loan",
    flyerTitleLines: ["EMERGENCY", "EXPRESS"],
    flyerTagline: "Breathe easier when the need is urgent.",
    flyerImagePosition: "center right",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Valid ID and basic documents" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "clock", label: "Fast response when timing matters" },
      { icon: "wallet", label: "Support for urgent pressure" },
      { icon: "calendar", label: "Short, flexible repayment options" }
    ],
    audience: [
      { icon: "briefcase", label: "Salaried workers" },
      { icon: "shop", label: "Business owners" },
      { icon: "car", label: "Vehicle owners" }
    ]
  },
  {
    id: "school",
    name: "Kalekke Kasome",
    summary: "Help keep school plans moving when fees are due.",
    turnaround: "Within 24 hours",
    helper: "For term fees and related education costs.",
    maxAmount: 15_000_000,
    flyerMode: "composed",
    flyerImage: "/school-fees-uganda.png",
    flyerAlt: "Ugandan parent and child speaking with a lending advisor at school",
    flyerBadge: "School Fees Loan",
    flyerTitleLines: ["KALEKKE", "KASOME"],
    flyerTagline: "Keep the term moving with less worry.",
    flyerImagePosition: "72% center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "School fees details / requirements" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "clock", label: "Fast review when fees are close" },
      { icon: "calendar", label: "Repay in manageable instalments" },
      { icon: "hands", label: "Support for the school term" }
    ],
    audience: [
      { icon: "hands", label: "Parents & guardians" },
      { icon: "school", label: "School fees" },
      { icon: "car", label: "Your vehicle security" }
    ]
  },
  {
    id: "tambula",
    name: "Tambula Nga Boss",
    summary: "Move with confidence in a vehicle that supports your life or work.",
    turnaround: "Within 24 hours",
    helper: "For personal or productive vehicle finance.",
    maxAmount: 60_000_000,
    flyerMode: "composed",
    flyerImage: "/vehicle-finance-uganda-suv.png",
    flyerAlt: "Ugandan client and lending advisor beside a premium SUV for vehicle finance",
    flyerBadge: "Vehicle Acquisition",
    flyerTitleLines: ["TAMBULA", "NGA BOSS"],
    flyerTagline: "Drive the plan forward with confidence.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "document", label: "Proforma / vehicle details" },
      { icon: "shield", label: "Valuation and verification" },
      { icon: "calendar", label: "Clear repayment plan" }
    ],
    benefits: [
      { icon: "car", label: "Get closer to the vehicle you need" },
      { icon: "growth", label: "Turn transport into opportunity" },
      { icon: "hands", label: "Structured repayments that fit cash flow" }
    ],
    audience: [
      { icon: "briefcase", label: "Business growth" },
      { icon: "car", label: "Reliable vehicles" },
      { icon: "growth", label: "Finance that empowers" }
    ]
  },
  {
    id: "gumite",
    name: "Gumite Business Loan",
    summary: "Give your business the stock, cash flow, or push it needs to grow.",
    turnaround: "Within 24 hours",
    helper: "For stock, working capital, and expansion.",
    maxAmount: 30_000_000,
    flyerMode: "composed",
    flyerImage: "/business-loan-uganda-shop.png",
    flyerAlt: "Ugandan shop owner reviewing business loan paperwork in a stocked shop",
    flyerBadge: "Business Loan",
    flyerTitleLines: ["GUMITE", "BUSINESS"],
    flyerTagline: "Restock, reopen possibilities, and keep selling.",
    flyerImagePosition: "center right",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Basic business details" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "wallet", label: "Restock with more confidence" },
      { icon: "calendar", label: "Short-cycle repayment options" },
      { icon: "growth", label: "Keep customers and sales moving" }
    ],
    audience: [
      { icon: "shop", label: "Traders" },
      { icon: "shop", label: "Shop owners" },
      { icon: "briefcase", label: "MSMEs" }
    ]
  },
  {
    id: "working-capital",
    name: "Working Capital",
    summary: "Short-term support to keep stock, suppliers, and daily business moving.",
    turnaround: "Within 24 hours",
    helper: "For shorter-cycle stock, supply, and cash-flow support.",
    maxAmount: 20_000_000,
    flyerMode: "composed",
    flyerImage: "/working-capital-uganda-stock.png",
    flyerAlt: "Ugandan trader reviewing stock and working capital support in a shop",
    flyerBadge: "Cash Flow Loan",
    flyerTitleLines: ["WORKING", "CAPITAL"],
    flyerTagline: "Bridge the gap before momentum slows.",
    flyerImagePosition: "center right",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Basic business details" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "clock", label: "Fast processing for stock pressure" },
      { icon: "calendar", label: "Short-cycle repayment options" },
      { icon: "growth", label: "Protect business momentum" }
    ],
    audience: [
      { icon: "shop", label: "Buy stock" },
      { icon: "wallet", label: "Manage cash flow" },
      { icon: "growth", label: "Grow your business" }
    ]
  },
  {
    id: "invoice",
    name: "Invoice Financing / LPO",
    summary: "Bridge payment gaps so active orders do not stall.",
    turnaround: "Within 24 hours",
    helper: "For businesses with invoices, LPOs, and visible turnover cycles.",
    maxAmount: 25_000_000,
    flyerMode: "composed",
    flyerImage: "/invoice-financing-uganda.png",
    flyerAlt: "Ugandan business owner reviewing invoice financing paperwork in an office",
    flyerBadge: "Invoice / LPO Loan",
    flyerTitleLines: ["INVOICE", "FINANCING"],
    flyerTagline: "Keep the order alive while payment catches up.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "document", label: "Invoice or LPO support documents" },
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "shield", label: "Business cash-flow review" }
    ],
    benefits: [
      { icon: "wallet", label: "Bridge supplier payment pressure" },
      { icon: "clock", label: "Move active orders faster" },
      { icon: "growth", label: "Protect business momentum" }
    ],
    audience: [
      { icon: "briefcase", label: "Contractors" },
      { icon: "shop", label: "Distributors" },
      { icon: "growth", label: "Order-driven businesses" }
    ]
  },
  {
    id: "side-hustle",
    name: "Finance Your Dream",
    summary: "Small-ticket finance for the idea, hustle, or side income you want to grow.",
    turnaround: "Within 24 hours",
    helper: "For side-income earners, freelancers, and small informal businesses.",
    maxAmount: 10_000_000,
    flyerMode: "composed",
    flyerImage: "/side-hustle-uganda-market.png",
    flyerAlt: "Ugandan market entrepreneur discussing side hustle finance with an advisor",
    flyerBadge: "Side Hustle Loan",
    flyerTitleLines: ["FINANCE", "YOUR DREAM"],
    flyerTagline: "Give your dream a practical first push.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Valid ID and basic documents" },
      { icon: "shield", label: "Affordability assessment" }
    ],
    benefits: [
      { icon: "wallet", label: "Start or grow side income" },
      { icon: "clock", label: "Quick response for smaller needs" },
      { icon: "hands", label: "Flexible support for hustle growth" }
    ],
    audience: [
      { icon: "shop", label: "Market traders" },
      { icon: "briefcase", label: "Freelancers" },
      { icon: "growth", label: "Side businesses" }
    ]
  },
  {
    id: "home",
    name: "Home Improvement Loan",
    summary: "Support repairs, finishing, and upgrades that make home feel complete.",
    turnaround: "Within 24 hours",
    helper: "For practical home upgrades and property improvement needs.",
    maxAmount: 30_000_000,
    flyerMode: "composed",
    flyerImage: "/home-improvement-uganda.png",
    flyerAlt: "Ugandan homeowners reviewing home improvement plans at a residential compound",
    flyerBadge: "Home Improvement",
    flyerTitleLines: ["HOME", "IMPROVEMENT"],
    flyerTagline: "Make the place you live feel more complete.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Project details or cost plan" },
      { icon: "shield", label: "Valuation and affordability checks" }
    ],
    benefits: [
      { icon: "hands", label: "Fund repairs and finishing works" },
      { icon: "calendar", label: "Manageable repayment structure" },
      { icon: "growth", label: "Improve comfort and value at home" }
    ],
    audience: [
      { icon: "hands", label: "Homeowners" },
      { icon: "briefcase", label: "Landlords" },
      { icon: "growth", label: "Property improvers" }
    ]
  },
  {
    id: "personal",
    name: "Personal Loan",
    summary: "Flexible support for family plans, medical needs, travel, and household expenses.",
    turnaround: "Within 24 hours",
    helper: "For planned personal needs backed by a clear repayment source.",
    maxAmount: 20_000_000,
    flyerMode: "composed",
    flyerImage: "/personal-loan-uganda-family.png",
    flyerAlt: "Ugandan family reviewing personal loan options with a lending advisor at home",
    flyerBadge: "Personal Loan",
    flyerTitleLines: ["PERSONAL", "LOAN"],
    flyerTagline: "Handle personal plans with less pressure.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Valid ID and supporting documents" },
      { icon: "calendar", label: "Predictable repayment source" }
    ],
    benefits: [
      { icon: "wallet", label: "Cover important personal expenses" },
      { icon: "clock", label: "Fast response on complete files" },
      { icon: "calendar", label: "Short-term repayment options" }
    ],
    audience: [
      { icon: "briefcase", label: "Salaried earners" },
      { icon: "hands", label: "Family needs" },
      { icon: "wallet", label: "Personal plans" }
    ]
  }
];
