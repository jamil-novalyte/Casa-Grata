import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { storeEmail, storeOrigin } from "@/data/catalog";
import { saveStylingInquiry, type StylingInquiry } from "@/data/conciergeStore";
import { Eyebrow, PageFrame, PrimaryLink } from "@/components/Storefront";

export function StylingPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("Living room");
  const [budget, setBudget] = useState("$2,500 – $6,000");
  const [dimensions, setDimensions] = useState("");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState<StylingInquiry | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const record = saveStylingInquiry({
      name: name.trim(),
      email: email.trim(),
      room,
      budget,
      dimensions: dimensions.trim(),
      notes: notes.trim(),
    });
    setSaved(record);
  };

  return <PageFrame className="styling-page">
    <section className="styling-hero">
      <div className="styling-hero-copy">
        <Eyebrow>Complimentary Atelier Service</Eyebrow>
        <h1>A second pair of eyes<br /><em>for your room.</em></h1>
        <p>Choosing large-scale furniture online comes down to proportion, wood undertone, and clear walkways. Share a few notes about your space and receive a considered three-piece pairing recommendation—with zero obligation.</p>
        <div className="styling-steps">
          <div><span>01</span><strong>Share your space</strong><small>Room dimensions, natural light direction, and any pieces staying.</small></div>
          <div><span>02</span><strong>Receive a curated brief</strong><small>We pair 3–4 complementary pieces with layout clearance notes.</small></div>
          <div><span>03</span><strong>Furnish in your own time</strong><small>Add everything at once or start with a single anchor piece.</small></div>
        </div>
      </div>
      <div className="styling-hero-visual">
        <img src="/catalog/vessel.jpg" alt="Sculptural ceramic vessel in natural morning light" />
        <span>CASA GRATA · STYLING ADVISORY</span>
      </div>
    </section>

    <section className="styling-form-section">
      <div className="styling-form-aside">
        <Eyebrow>Room brief</Eyebrow>
        <h2>Tell us what you are working with.</h2>
        <p>Every request is logged for our styling studio so we can review measurements, check current maker lead times, and reply by email.</p>
        <div className="styling-aside-links">
          <Link className="text-link" href="/looks">Browse the Lookbook first <ArrowRight size={14} /></Link>
          <Link className="text-link" href="/journal/narrow-living-room-layout">Read our narrow-room layout guide <ArrowRight size={14} /></Link>
        </div>
      </div>

      {saved ? (
        <div className="styling-confirmation" role="status">
          <span className="styling-check"><Check size={20} /></span>
          <Eyebrow>Brief received · Ref {saved.id.toUpperCase()}</Eyebrow>
          <h3>Your {saved.room.toLowerCase()} brief is in the studio queue.</h3>
          <p>We’ve saved your room notes for <strong>{saved.name}</strong> ({saved.email}). Want to attach floorplan photos right away? Send them along with one click below.</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 18 }}>
            <a
              className="button button-dark"
              href={`mailto:${storeEmail}?subject=${encodeURIComponent(`Casa Grata Styling Brief (${saved.room}) — ${saved.name}`)}&body=${encodeURIComponent(`Reference: ${saved.id}\nRoom: ${saved.room}\nBudget range: ${saved.budget}\nDimensions / Light: ${saved.dimensions || "Not specified"}\n\nNotes:\n${saved.notes || "—"}`)}`}
            >
              Attach photos via email <ArrowRight size={15} />
            </a>
            <button type="button" className="button button-outline" onClick={() => { setSaved(null); setNotes(""); setDimensions(""); }}>
              Submit another room
            </button>
          </div>
        </div>
      ) : (
        <form className="contact-form styling-brief-form" onSubmit={onSubmit}>
          <div className="styling-form-row">
            <label>Your name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" required />
            </label>
            <label>Email address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@example.com" required />
            </label>
          </div>
          <div className="styling-form-row">
            <label>Room you are furnishing
              <select value={room} onChange={(e) => setRoom(e.target.value)}>
                <option>Living room</option>
                <option>Dining room</option>
                <option>Bedroom</option>
                <option>Study / Home office</option>
                <option>Entryway</option>
                <option>Multiple rooms</option>
              </select>
            </label>
            <label>Approximate investment
              <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                <option>Under $2,500</option>
                <option>$2,500 – $6,000</option>
                <option>$6,000 – $12,000</option>
                <option>$12,000+</option>
              </select>
            </label>
          </div>
          <label>Approximate room dimensions &amp; natural light
            <input value={dimensions} onChange={(e) => setDimensions(e.target.value)} placeholder="e.g. 14 × 18 ft, south-facing windows, white oak floors" />
          </label>
          <label>What should the room feel or do?
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tell us which anchor pieces you need (e.g. curved sofa + walnut coffee table), pets/kids considerations, or pieces you already own…" required />
          </label>
          <button type="submit" className="button button-dark">Send styling brief <ArrowRight size={15} /></button>
        </form>
      )}
    </section>
  </PageFrame>;
}

export function AboutPage() {
  return <PageFrame><section className="static-content">
    <Eyebrow>About Casa Grata</Eyebrow>
    <h1>Fewer, better<br /><em>considered.</em></h1>
    <p>Casa Grata is a room-by-room interior atelier. We partner directly with independent makers and established workshops to bring cohesive rooms together in one calm storefront.</p>
    <img className="editorial-image-wide" src="/catalog/living-hero.jpg" alt="Casa Grata modern-organic living room in limestone, bouclé, and solid walnut" />
    <h2>The point of view</h2>
    <p>Modern organic is the center: warm neutrals, walnut, linen, sculptural shapes, and one quieter accent. A piece earns its place by how it sits in a room, not by filling a catalog.</p>
    <p><Link className="text-link" href="/styles/modern-organic">Read our style <ArrowRight size={14} /></Link></p>
    <h2>How an order works</h2>
    <p>Explore rooms in the Lookbook, compare dimensions and materials side by side, and add pieces to your bag. Secure payment, tax, and delivery options are confirmed through Shopify checkout, and each piece ships directly from its maker or partner studio.</p>
    <PrimaryLink href="/looks">Open the Lookbook</PrimaryLink>
  </section></PageFrame>;
}

const faqs = [
  ["How does checkout work?", "Add one or more pieces to your bag here and proceed to secure Shopify checkout, where payment, shipping, and applicable taxes are confirmed."],
  ["Who fulfills my furniture?", "Casa Grata curates and sells each piece in partnership with the maker or studio listed on the product page, who prepares and ships your order directly."],
  ["Are prices and availability live?", "Yes. Product options, pricing, and stock status sync directly from our Shopify catalog and are re-verified at checkout."],
  ["How does complimentary styling work?", "Submit your room dimensions and notes on our Styling page. Our studio puts together a tailored 3–4 piece pairing with layout clearance recommendations at no charge."],
  ["How is furniture delivered?", "Depending on size and weight, pieces ship via parcel carrier or scheduled freight. Confirm the specific service level at checkout before completing your order."],
  ["What is the return policy?", "Return eligibility and return freight terms follow each maker's policy and are confirmed prior to checkout."],
  ["How do I reach client care?", `Email ${storeEmail} with your question or the name of the piece you are considering.`],
];

export function FAQPage() {
  return <PageFrame><section className="static-content"><Eyebrow>Client care</Eyebrow><h1>Questions, <em>answered.</em></h1><p>Everything to know about our makers, styling advisory, delivery, and Shopify checkout.</p>{faqs.map(([question, answer]) => <div className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></div>)}</section></PageFrame>;
}

export function ShippingPage() {
  return <PageFrame><section className="static-content">
    <Eyebrow>Shipping</Eyebrow>
    <h1>Direct from<br /><em>the maker.</em></h1>
    <p>Pieces ship directly from each partner workshop or studio rather than a central warehouse, allowing parcel items to move quickly while larger furniture travels via specialized residential freight.</p>
    <div className="policy-block"><h2>Confirm before completing checkout</h2><ul>
      <li>Whether the piece ships via parcel carrier or scheduled freight.</li>
      <li>Whether delivery is curbside, threshold, room-of-choice, or white glove.</li>
      <li>Whether an appointment, stairs, liftgate, or assembly carries an additional fee.</li>
      <li>Eligible delivery regions for oversized items.</li>
      <li>How to inspect packaging upon arrival and note any transit damage.</li>
    </ul></div>
    <p>Exact shipping rates and service options are calculated during Shopify checkout based on your delivery address.</p>
    <p><Link className="text-link" href="/journal/furniture-freight-delivery">Questions to ask before a freight delivery <ArrowRight size={14} /></Link></p>
  </section></PageFrame>;
}

export function ReturnsPage() {
  return <PageFrame><section className="static-content">
    <Eyebrow>Returns</Eyebrow>
    <h1>Returns &amp;<br /><em>maker policies.</em></h1>
    <p>Because pieces ship directly from partner studios—including made-to-order and freight furniture—return windows and restocking or return-freight terms follow the specific maker’s policy confirmed at checkout.</p>
    <div className="policy-block"><h2>What to review before ordering</h2><ul>
      <li>Return window and original-packaging requirements for the piece.</li>
      <li>Responsibility for return freight on oversized furniture.</li>
      <li>Inspection window and photo documentation needed if transit damage occurs.</li>
      <li>Applicable maker warranty details.</li>
    </ul></div>
    <p>For assistance with an existing order or pre-purchase policy question, email {storeEmail} with the product name.</p>
  </section></PageFrame>;
}

export function PrivacyPage() {
  return <PageFrame><section className="static-content">
    <Eyebrow>Privacy</Eyebrow>
    <h1>What this site<br /><em>keeps.</em></h1>
    <p>Your browser stores your active Shopify cart ID, theme preference, and product comparison selection locally so your bag persists across visits.</p>
    <div className="policy-block"><h2>On this website</h2><ul>
      <li>Your Shopify cart reference and comparison tray stay in local browser storage until cleared.</li>
      <li>Payment card details are never entered on this domain—all payment processing happens on encrypted Shopify checkout.</li>
    </ul></div>
    <p>When you proceed to checkout, Shopify ({storeOrigin.replace("https://", "")}) processes your shipping address, payment details, and order fulfillment under Shopify’s privacy standards.</p>
    <p>Questions about privacy may be sent to {storeEmail}.</p>
  </section></PageFrame>;
}

export function TermsPage() {
  return <PageFrame><section className="static-content">
    <Eyebrow>Terms</Eyebrow>
    <h1>Storefront &amp;<br /><em>checkout terms.</em></h1>
    <p>Casa Grata presents curated room edits and live product availability. Adding an item to your bag does not reserve inventory until checkout is completed.</p>
    <div className="policy-block"><h2>Orders &amp; pricing</h2><ul>
      <li>An order is placed when payment is completed on Shopify checkout.</li>
      <li>Final price, applicable taxes, shipping charges, and return terms shown at checkout govern the purchase.</li>
      <li>Product imagery, specifications, and pricing sync from our live Shopify catalog and may be updated by partner studios as availability changes.</li>
      <li>Room edits illustrate coordinated pairings; each item is priced and purchased individually rather than as a discounted bundle.</li>
    </ul></div>
    <p>Review our <Link href="/shipping">shipping</Link> and <Link href="/returns">returns</Link> guides for additional delivery details.</p>
  </section></PageFrame>;
}

export function ContactPage() {
  return <PageFrame><section className="static-content">
    <Eyebrow>Contact</Eyebrow>
    <h1>Write to<br /><em>the house.</em></h1>
    <p>For questions on dimensions, materials, an existing order, or a room you are planning, reach out directly by email or submit a room styling brief.</p>
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", margin: "22px 0" }}>
      <a className="button button-dark" href={`mailto:${storeEmail}`}>Email {storeEmail} <ArrowRight size={15} /></a>
      <Link className="button button-outline" href="/styling">Request room styling <ArrowRight size={15} /></Link>
    </div>
  </section></PageFrame>;
}
