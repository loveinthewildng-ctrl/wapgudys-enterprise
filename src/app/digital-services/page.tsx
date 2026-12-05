import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { divisions } from "@/data/site";
import { servicePackageCategories } from "@/data/service-packages";

export const metadata: Metadata = {
  title: "Digital Services & Packages",
  description: "Explore Wapgudys Enterprise digital service packages for social media management, websites, advertising, branding and content creation."
};

export default function DigitalServicesPage() {
  const division = divisions.find((item) => item.slug === "digital-services")!;
  return <>
    <section className="page-hero">
      <div className="shell">
        <span className="eyebrow">Digital services / Packages</span>
        <h1>Practical support.<br/><em>Clear deliverables.</em></h1>
        <p>{division.description} Explore service scopes and starting prices, then contact us to discuss the right fit for your brief.</p>
      </div>
    </section>
    <section className="section-pad">
      <div className="shell">
        <div className="package-intro">
          <div><span className="eyebrow">Service catalogue</span><h2>Choose the support your business needs.</h2></div>
          <p>Each package is a starting scope. We can tailor a proposal where your requirements, platforms or delivery schedule call for a different arrangement.</p>
        </div>
        <div className="package-category-list">
          {servicePackageCategories.map((category, index) => <section className="package-category" id={category.slug} key={category.slug}>
            <div className="package-category-heading">
              <div><span className="eyebrow">0{index + 1} / SERVICE CATEGORY</span><h2>{category.category}</h2></div>
              <div><p>{category.intro}</p><small>{category.unit}</small></div>
            </div>
            <div className="package-grid">
              {category.packages.map((item, packageIndex) => <article className={packageIndex === 1 ? "package-card package-card-featured" : "package-card"} key={item.name}>
                <div className="package-card-top"><span>0{packageIndex + 1} / {item.name}</span><small>{item.period}</small></div>
                <h3>{item.name}</h3>
                <div className="package-price">{item.price}<span>{item.period === "/ month" ? "per month" : "one-time fee"}</span></div>
                <p className="package-description">{item.description}</p>
                <div className="package-includes">WHAT’S INCLUDED</div>
                <ul>{item.features.map((feature) => <li key={feature}><Check size={14}/><span>{feature}</span></li>)}</ul>
                <Link className="package-enquire" href={`/contact?service=${encodeURIComponent(category.category + " — " + item.name)}`}>Enquire about this package <ArrowUpRight size={15}/></Link>
              </article>)}
            </div>
          </section>)}
        </div>
        <div className="package-notes">
          <div><strong>Before you book</strong><p>Prices are indicative starting rates in Nigerian naira. Final fees are confirmed after a project brief and scope review. Work begins after written approval and the agreed initial payment.</p></div>
          <div><strong>Third-party costs</strong><p>Advertising budgets, domains, hosting, premium themes or plugins, stock assets, paid software, printing, travel and other third-party expenses are not included unless stated in your quotation.</p></div>
          <div><strong>Need a tailored scope?</strong><p>Share your business goals, preferred platforms, timeline and expected deliverables. We will recommend a suitable package or prepare a custom quotation.</p><Link className="text-link" href="/contact?service=Custom%20digital%20services%20quotation">Request a custom quotation <ArrowUpRight size={15}/></Link></div>
        </div>
      </div>
    </section>
  </>;
}
