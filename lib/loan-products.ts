export type LoanProduct = {
  id: string;
  name: string;
  summary: string;
  bestFor: string;
  indicativeLoanSize: string;
  indicativeTenor: string;
  security: string;
  turnaround: string;
  helper: string;
  maxAmount: number;
};

export const loanProducts: LoanProduct[] = [
  {
    id: "express",
    name: "Emergency Express Loan",
    summary: "Quick support when you need cash urgently.",
    bestFor: "Salaried workers, business owners, and vehicle owners.",
    indicativeLoanSize: "UGX 20,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Same day / within 12 hours",
    helper: "For urgent personal or business needs.",
    maxAmount: 20_000_000
  },
  {
    id: "school",
    name: "School Fees Loan",
    summary: "A simple way to manage school fees and related education costs.",
    bestFor: "Parents, guardians, salaried workers, and business owners.",
    indicativeLoanSize: "UGX 15,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours",
    helper: "For term fees and related education costs.",
    maxAmount: 15_000_000
  },
  {
    id: "car",
    name: "Motor Vehicle Loan",
    summary: "Finance a vehicle for personal use or for work.",
    bestFor: "Professionals, entrepreneurs, fleet users, and small businesses.",
    indicativeLoanSize: "UGX 60,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours",
    helper: "For personal or productive vehicle finance.",
    maxAmount: 60_000_000
  },
  {
    id: "business",
    name: "Bridge Business Loan",
    summary: "Support your business with money for stock, improvements, or growth.",
    bestFor: "Traders, wholesalers, retailers, shop owners, and owner-managed enterprises.",
    indicativeLoanSize: "UGX 30,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours",
    helper: "For stock, working capital, and expansion.",
    maxAmount: 30_000_000
  },
  {
    id: "invoice",
    name: "Invoice Financing / LPO Loan",
    summary: "Keep your business moving while you wait for payments to come in.",
    bestFor: "Contractors, distributors, traders, and growing businesses.",
    indicativeLoanSize: "UGX 25,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours on a complete file",
    helper: "For businesses waiting on invoices or local purchase orders.",
    maxAmount: 25_000_000
  },
  {
    id: "hustle",
    name: "Side Hustle Loan",
    summary: "Small, helpful finance for side businesses and everyday hustle.",
    bestFor: "Market traders, freelancers, and side-business operators.",
    indicativeLoanSize: "UGX 10,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours",
    helper: "For smaller working-capital needs and side-business support.",
    maxAmount: 10_000_000
  },
  {
    id: "home",
    name: "Home Improvement Loan",
    summary: "For repairs, finishing, fittings, and home upgrades.",
    bestFor: "Homeowners, salaried workers, landlords, and small property improvers.",
    indicativeLoanSize: "UGX 30,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours",
    helper: "For repairs, fittings, and practical home upgrades.",
    maxAmount: 30_000_000
  },
  {
    id: "personal",
    name: "Personal Loan",
    summary: "For personal plans, family needs, travel, or medical expenses.",
    bestFor: "Salaried earners and customers with predictable repayment sources.",
    indicativeLoanSize: "UGX 20,000,000",
    indicativeTenor: "6 months",
    security: "Motor vehicle logbook",
    turnaround: "Within 24 hours",
    helper: "For personal plans, family needs, travel, or medical costs.",
    maxAmount: 20_000_000
  }
];
