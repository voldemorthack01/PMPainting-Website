import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Painting Pricing & Guides Sydney | PM Painting",
  description:
    "2026 Sydney painting cost guides, Dulux vs Taubmans advice, strata compliance tips, and homeowner maintenance guides from PM Painting.",
  alternates: { canonical: "/blog" },
};

const POSTS = [
  {
    id: 1,
    title: "How Much Does It Cost to Paint a House in Sydney? (2026 Guide)",
    excerpt:
      "A transparent 2026 breakdown of interior, exterior, roof, and deck painting costs across Sydney and the Central Coast.",
    date: "Jan 15, 2026",
    category: "Cost Guide",
    slug: "/blog/cost-to-paint-house-sydney-2026",
  },
  {
    id: 2,
    title: "The Benefits of Premium Paint for Australian Weather",
    excerpt:
      "Why investing in UV-resistant Dulux and Taubmans coatings outlasts budget paint in Sydney's sun and coastal salt air.",
    date: "Jan 10, 2026",
    category: "Materials",
    slug: "/blog/benefits-of-premium-paint",
  },
  {
    id: 3,
    title: "Commercial vs Residential Painting: What's the Difference?",
    excerpt:
      "Equipment, SWMS compliance, coating durability, and after-hours scheduling explained for homeowners and strata managers.",
    date: "Jan 20, 2026",
    category: "Guide",
    slug: "/blog/commercial-vs-residential",
  },
  {
    id: 4,
    title: "Welcome to PM Painting (Formerly Sydney Gold Star Group)",
    excerpt:
      "Same family team based in Mount Colah and the same Gold Star quality—under our focused PM Painting name.",
    date: "Jan 28, 2026",
    category: "Announcement",
    slug: "/blog/welcome-to-pm-painting",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-navy-900 py-14 md:py-20 text-white border-b-4 border-gold-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/blog" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Painting Pricing &amp; Homeowner Guides
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Honest advice on painting costs, Australian weather durability, strata
            planning, and finish selection.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {POSTS.map((post) => (
            <article
              key={post.id}
              className="relative flex flex-col border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-gold-400 transition-all bg-white group"
            >
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gold-600" /> {post.date}
                  </span>
                  <span className="px-2.5 py-1 bg-gold-50 border border-gold-200 rounded-full text-gold-800 font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors">
                  <Link
                    href={post.slug}
                    className="before:absolute before:inset-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-400 rounded-2xl"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>

                <div className="inline-flex items-center gap-1.5 text-navy-900 font-bold text-sm group-hover:text-gold-600 group-hover:gap-2.5 transition-all mt-auto">
                  Read Guide <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
