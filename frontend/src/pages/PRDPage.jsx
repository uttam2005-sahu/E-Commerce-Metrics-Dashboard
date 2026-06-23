import { CheckCircle2, FileText } from "lucide-react";

const sections = [
  {
    title: "1. Product Overview",
    items: [
      "Project topic: E-Commerce Metrics Dashboard.",
      "Product name: CommercePulse Dashboard.",
      "Purpose: help business, product, and analytics teams monitor e-commerce performance using mock data.",
      "Scope: analytics dashboard only, not a shopping website, checkout system, payment gateway, or marketplace clone.",
    ],
  },
  {
    title: "2. Problem Statement",
    items: [
      "Revenue, orders, refunds, customer behavior, product performance, and funnel drop-offs are difficult to review without a central dashboard.",
      "Teams need quick views of business health, top products, low-performing categories, marketing efficiency, and order status.",
      "Decision makers need actionable recommendations instead of disconnected tables.",
    ],
  },
  {
    title: "3. Target Users",
    items: [
      "Business Analyst: tracks revenue, AOV, sales trends, product performance, regions, and customer segments.",
      "Product Manager: reviews funnel conversion, drop-offs, product problems, PRD, and wireframes.",
      "Admin / Demo User: explores all mock orders, products, customers, marketing channels, and business metrics.",
    ],
  },
  {
    title: "4. Core Metrics",
    items: [
      "Revenue, total orders, net orders, average order value, conversion rate, refund rate, cart abandonment, top products, category performance, new vs returning customers, CLV, regional revenue, and ROAS.",
      "Conversion rate is calculated as purchases divided by visitors.",
      "Cart abandonment is calculated as add-to-cart users who did not purchase.",
      "Refund rate is calculated as refunded orders divided by total orders.",
    ],
  },
  {
    title: "5. Functional Requirements",
    items: [
      "Simple role-based demo login stored in localStorage.",
      "Dashboard overview with KPI cards, revenue charts, category charts, status breakdown, top products, and insights.",
      "Dedicated pages for sales, products, customers, funnel, marketing, and orders.",
      "SQLite database is created automatically and seeded with demo data when empty.",
      "REST APIs expose dashboard, sales, product, customer, funnel, marketing, order, and executive insight data.",
    ],
  },
  {
    title: "6. Non-Functional Requirements",
    items: [
      "Beginner-friendly local setup on Windows 11 and VS Code.",
      "Responsive layout for desktop and mobile screens.",
      "No real private company data, logos, or copied branding.",
      "Portfolio-ready README, PRD page, and wireframes page.",
    ],
  },
  {
    title: "7. Success Criteria",
    items: [
      "A reviewer can run backend and frontend locally.",
      "The dashboard shows live data from local API calls, not static-only UI data.",
      "The project clearly explains business value, metrics logic, system scope, and future improvements.",
    ],
  },
];

export default function PRDPage() {
  return (
    <div className="page-shell space-y-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
          <FileText className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold text-teal">Product requirement document</p>
          <h1 className="mt-1 text-3xl font-semibold text-ink">CommercePulse Dashboard PRD</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Portfolio PRD for a full-stack e-commerce metrics dashboard focused on business analytics and decision support.
          </p>
        </div>
      </div>

      <section className="grid gap-4 xl:grid-cols-2">
        {sections.map((section) => (
          <article key={section.title} className="rounded-lg border border-line bg-panel p-5 shadow-sm">
            <h2 className="text-base font-semibold text-ink">{section.title}</h2>
            <ul className="mt-4 space-y-3">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}
