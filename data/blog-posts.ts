export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  heroImage: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-prepare-for-a-logbook-loan",
    title: "How to Prepare for a Logbook Loan Application",
    excerpt:
      "A simple guide to the first documents, checks, and expectations that can help your application move more smoothly.",
    category: "Application Guide",
    publishedAt: "21 May 2026",
    readTime: "4 min read",
    heroImage:
      "https://plus.unsplash.com/premium_photo-1664298923393-0fa06f1220e4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600",
    body: [
      "The first step in a logbook loan application is clarity. Before you submit an enquiry, it helps to know the exact reason for the loan, the amount you are targeting, and how you expect to repay it. That early clarity makes conversations with the lender faster and more productive.",
      "You should also prepare the basic items that are commonly requested early in the process. These may include a valid ID, your vehicle logbook details, and supporting information linked to the purpose of the loan such as business context, school fee requirements, or a vehicle quotation.",
      "A complete file helps reduce delays, but it is also important to understand that speed does not remove review. Final approval still depends on valuation, affordability, documentation, and the lender’s internal process. A strong application is not only fast; it is also well prepared."
    ]
  },
  {
    slug: "using-working-capital-well",
    title: "Using Working Capital Well in a Growing Business",
    excerpt:
      "Working capital can unlock momentum when it is tied to the right short-cycle need instead of being spread too thin.",
    category: "Business Tips",
    publishedAt: "18 May 2026",
    readTime: "5 min read",
    heroImage:
      "https://images.unsplash.com/photo-1758611972515-23399a8786df?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600",
    body: [
      "Working capital is most effective when it solves a short, practical business gap. That could mean restocking fast-moving items, managing a seasonal cash-flow dip, or keeping operations stable while waiting for customer payments.",
      "The most common mistake is using short-term working capital for long-term obligations that do not quickly generate cash. When the repayment cycle is shorter than the return cycle, pressure builds quickly. Matching the loan to a short-turn need helps protect the business and improves repayment confidence.",
      "For traders, shop owners, and SMEs, discipline matters as much as access. A simple plan for where the money goes, how quickly it should return, and what repayment window is realistic can turn working capital into a useful growth tool instead of a burden."
    ]
  },
  {
    slug: "questions-to-ask-before-you-borrow",
    title: "Questions to Ask Before You Borrow",
    excerpt:
      "Borrowing decisions get better when clients ask practical questions about cost, timing, requirements, and repayment fit before they commit.",
    category: "Borrowing Basics",
    publishedAt: "14 May 2026",
    readTime: "3 min read",
    heroImage:
      "https://plus.unsplash.com/premium_photo-1663089237457-bf6fb6b7d861?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1600",
    body: [
      "Before taking a loan, it helps to ask a few direct questions. How long is the approval likely to take on a complete file? What security is usually required? Which charges appear early in the process, and which terms are only confirmed after review?",
      "It is equally important to ask whether the repayment period genuinely matches your income or cash-flow pattern. A facility that looks affordable at first can become stressful if the repayment structure does not fit the timing of your earnings.",
      "Simple questions create better borrowing decisions. They reduce surprises, make the process easier to understand, and help the borrower and lender start from the same expectations."
    ]
  }
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
