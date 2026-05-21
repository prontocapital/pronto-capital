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
    summary: "Quick support when you need cash urgently.",
    turnaround: "Same day / within 12 hours",
    helper: "For urgent personal or business needs.",
    maxAmount: 20_000_000,
    flyerMode: "composed",
    flyerImage: "/emergency_loan.jpg",
    flyerAlt: "Emergency Express loan product image",
    flyerBadge: "Quick Loan",
    flyerTitleLines: ["EMERGENCY", "EXPRESS"],
    flyerTagline: "Quick cash when you need it most.",
    flyerImagePosition: "center right",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Valid ID and basic documents" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "clock", label: "Fast approvals on a complete file" },
      { icon: "wallet", label: "Quick support for urgent needs" },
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
    summary: "A simple way to manage school fees and related education costs.",
    turnaround: "Within 24 hours",
    helper: "For term fees and related education costs.",
    maxAmount: 15_000_000,
    flyerMode: "composed",
    flyerImage: "/school_fees_loan.jpg",
    flyerAlt: "Kalekke Kasome school fees loan product image",
    flyerBadge: "School Fees Loan",
    flyerTitleLines: ["KALEKKE", "KASOME"],
    flyerTagline: "Keep school fees on track, term after term.",
    flyerImagePosition: "72% center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "School fees details / requirements" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "clock", label: "Fast review and clear guidance" },
      { icon: "calendar", label: "Repay in manageable instalments" },
      { icon: "hands", label: "Support through the school term" }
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
    summary: "Finance a vehicle for personal use or for work.",
    turnaround: "Within 24 hours",
    helper: "For personal or productive vehicle finance.",
    maxAmount: 60_000_000,
    flyerMode: "composed",
    flyerImage: "/vehicle_acquisition.jpg",
    flyerAlt: "Tambula Nga Boss vehicle acquisition image",
    flyerBadge: "Vehicle Acquisition",
    flyerTitleLines: ["TAMBULA", "NGA BOSS"],
    flyerTagline: "Drive your ambition forward with practical vehicle finance.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "document", label: "Proforma / vehicle details" },
      { icon: "shield", label: "Valuation and verification" },
      { icon: "calendar", label: "Clear repayment plan" }
    ],
    benefits: [
      { icon: "car", label: "Own the right vehicle for your needs" },
      { icon: "growth", label: "Grow income with a productive asset" },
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
    summary: "Support your business with money for stock, improvements, or growth.",
    turnaround: "Within 24 hours",
    helper: "For stock, working capital, and expansion.",
    maxAmount: 30_000_000,
    flyerMode: "composed",
    flyerImage: "/business_loan.jpg",
    flyerAlt: "Gumite Business Loan product image",
    flyerBadge: "Business Loan",
    flyerTitleLines: ["GUMITE", "BUSINESS"],
    flyerTagline: "Grow stock, grow sales, and strengthen your business.",
    flyerImagePosition: "center right",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Basic business details" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "wallet", label: "Buy stock and supplies" },
      { icon: "calendar", label: "Short-cycle repayment options" },
      { icon: "growth", label: "Keep your business moving" }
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
    summary: "Short-term business cash-flow support for traders and SMEs.",
    turnaround: "Within 24 hours",
    helper: "For shorter-cycle stock, supply, and cash-flow support.",
    maxAmount: 20_000_000,
    flyerMode: "composed",
    flyerImage: "/working_capital.jpg",
    flyerAlt: "Working Capital loan product image",
    flyerBadge: "Cash Flow Loan",
    flyerTitleLines: ["WORKING", "CAPITAL"],
    flyerTagline: "Keep your business moving with short-cycle support.",
    flyerImagePosition: "center right",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Basic business details" },
      { icon: "shield", label: "Affordability & valuation checks" }
    ],
    benefits: [
      { icon: "clock", label: "Fast processing for urgent stock needs" },
      { icon: "calendar", label: "Short-cycle repayment options" },
      { icon: "growth", label: "Keep your business moving" }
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
    summary: "Short-cycle finance for supplier payments, order fulfilment, and cash-flow timing gaps.",
    turnaround: "Within 24 hours",
    helper: "For businesses with invoices, LPOs, and visible turnover cycles.",
    maxAmount: 25_000_000,
    flyerMode: "composed",
    flyerImage: "/invoice_financing.jpg",
    flyerAlt: "Invoice financing flyer image with business paperwork and office setting",
    flyerBadge: "Invoice / LPO Loan",
    flyerTitleLines: ["INVOICE", "FINANCING"],
    flyerTagline: "Fund supplier payments and keep orders moving.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "document", label: "Invoice or LPO support documents" },
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "shield", label: "Business cash-flow review" }
    ],
    benefits: [
      { icon: "wallet", label: "Bridge supplier payment gaps" },
      { icon: "clock", label: "Move faster on active orders" },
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
    summary: "Small-ticket finance for side income, microbusiness growth, and informal trade.",
    turnaround: "Within 24 hours",
    helper: "For side-income earners, freelancers, and small informal businesses.",
    maxAmount: 10_000_000,
    flyerMode: "composed",
    flyerImage: "/dream_business.jpg",
    flyerAlt: "Finance Your Dream flyer image for business growth and aspiration",
    flyerBadge: "Side Hustle Loan",
    flyerTitleLines: ["FINANCE", "YOUR DREAM"],
    flyerTagline: "Small-ticket funding for hustle growth and side income.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Valid ID and basic documents" },
      { icon: "shield", label: "Affordability assessment" }
    ],
    benefits: [
      { icon: "wallet", label: "Start or expand side income" },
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
    summary: "Finance for repairs, renovations, fittings, and finishing works at home.",
    turnaround: "Within 24 hours",
    helper: "For practical home upgrades and property improvement needs.",
    maxAmount: 30_000_000,
    flyerMode: "composed",
    flyerImage: "/home_improvement.jpg",
    flyerAlt: "Home improvement flyer image with residential property details",
    flyerBadge: "Home Improvement",
    flyerTitleLines: ["HOME", "IMPROVEMENT"],
    flyerTagline: "Upgrade, repair, and improve your home with confidence.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Project details or cost plan" },
      { icon: "shield", label: "Valuation and affordability checks" }
    ],
    benefits: [
      { icon: "hands", label: "Fund repairs and finishing works" },
      { icon: "calendar", label: "Manageable repayment structure" },
      { icon: "growth", label: "Improve home value and comfort" }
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
    summary: "A flexible personal-needs loan for family plans, travel, medical, and household expenses.",
    turnaround: "Within 24 hours",
    helper: "For planned personal needs backed by a clear repayment source.",
    maxAmount: 20_000_000,
    flyerMode: "composed",
    flyerImage: "/personal_loan.jpg",
    flyerAlt: "Personal loan flyer image showing a client handling cash",
    flyerBadge: "Personal Loan",
    flyerTitleLines: ["PERSONAL", "LOAN"],
    flyerTagline: "Flexible support for family, travel, medical, and household needs.",
    flyerImagePosition: "center center",
    requirements: [
      { icon: "logbook", label: "Motor vehicle logbook" },
      { icon: "document", label: "Valid ID and supporting documents" },
      { icon: "calendar", label: "Predictable repayment source" }
    ],
    benefits: [
      { icon: "wallet", label: "Cover planned personal expenses" },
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
