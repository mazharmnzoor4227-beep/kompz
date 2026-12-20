import { useState } from "react";
type Item = { name: string; category: string; source: string; prompt: string };
const TEMPLATES: Item[] = [
  { name: "Clawora Beauty Store", category: "E-commerce", source: "Mazhar's own store", prompt: "Build a premium beauty e-commerce store like Clawora Beauty: dark, animated product cards, COD checkout, PKR prices, mobile-first." },
  { name: "The Men's Fashion", category: "E-commerce", source: "Mazhar's own store", prompt: "Build a black and white men's fashion store: hanger hero, combo product photos, trending rail, FAQ, mobile-first." },
  { name: "Whitening Plus", category: "E-commerce", source: "Mazhar's own store", prompt: "Build a clean skincare store with product pages, cart and COD checkout in PKR." },
  { name: "Portfolio Template", category: "Portfolio", source: "Kompz", prompt: "Build a dark animated portfolio: hero portrait, work cards with autoplay video, detail pages, contact icons only." },
  { name: "SaaS Landing", category: "Landing", source: "BoardUI (MIT free)", prompt: "Build a SaaS landing page: hero, logo marquee, feature bento, pricing cards, testimonial wall, FAQ." },
  { name: "AI Agent Landing", category: "Landing", source: "affectUI (MIT free)", prompt: "Build an AI agent landing page: chat preview, tool chips, approval card, streaming reply demo." },
  { name: "Dashboard Starter", category: "Dashboard", source: "BoardUI (MIT free)", prompt: "Build an admin dashboard: sidebar, stats band, charts, table, dark mode." },
  { name: "Chat App Template", category: "AI Agents", source: "Arc UI (MIT free)", prompt: "Build an AI chat app: thread list, streaming messages, prompt input, tool call cards." },
  { name: "Restaurant Template", category: "Business", source: "Kompz", prompt: "Build a restaurant website: menu, gallery, booking form, WhatsApp order button." },
  { name: "Agency Template", category: "Business", source: "Kompz", prompt: "Build a digital agency site: bold hero, services, case studies, pricing, contact." },
  { name: "Gym Template", category: "Business", source: "Kompz", prompt: "Build a gym website: dark hero, class schedule, trainer cards, pricing, WhatsApp join button." },
  { name: "Real Estate Template", category: "Business", source: "BoardUI (MIT free)", prompt: "Build a real estate site: property cards with photos, filters, agent profiles, inquiry form." },
  { name: "Clothing Store", category: "E-commerce", source: "Kompz", prompt: "Build a clothing store: lookbook hero, product grid, size picker, COD checkout in PKR." },
  { name: "Course Platform", category: "Dashboard", source: "Arc UI (MIT free)", prompt: "Build a course platform: course cards, lesson player, progress rings, certificates." },
  { name: "AI Chat Product", category: "AI Agents", source: "affectUI (MIT free)", prompt: "Build an AI chat product site: streaming demo, model picker, tool chips, pricing." },
  { name: "Photographer Portfolio", category: "Portfolio", source: "Kompz", prompt: "Build a photographer portfolio: full-screen gallery, before-after slider, booking form." },
  { name: "Food Delivery", category: "E-commerce", source: "Kompz", prompt: "Build a food delivery site: menu cards, quantity steppers, cart drawer, order tracking." },
  { name: "SaaS Dashboard Pro", category: "Dashboard", source: "BoardUI (MIT free)", prompt: "Build a SaaS dashboard: sidebar, radar and radial charts, activity bars, team grid." },
];
const HEROES: Item[] = [
  { name: "Aurora Hero", category: "Hero Sections", source: "ShaderGradient (MIT)", prompt: "Build a hero over a slow aurora gradient panel with headline and two buttons." },
  { name: "Spotlight Hero", category: "Hero Sections", source: "Uiverse (MIT)", prompt: "Build a dark hero where a spotlight follows the pointer across cards." },
  { name: "Frost Glass Hero", category: "Hero Sections", source: "Libraries.dev (MIT kits)", prompt: "Build a hero with frosted glass panels over a colour gradient." },
  { name: "Countdown Launch Hero", category: "Hero Sections", source: "Uiverse (MIT)", prompt: "Build a launch hero with live countdown and email capture." },
  { name: "Agent Hero", category: "Hero Sections", source: "bencho.dev (MIT free)", prompt: "Build an AI agent hero with thinking dots, tool chips and chat preview." },
  { name: "Stats Hero", category: "Hero Sections", source: "BoardUI (MIT free)", prompt: "Build a hero with a stats band under the headline." },
  { name: "Pricing Section", category: "Sections", source: "BoardUI (MIT free)", prompt: "Build a pricing section, three tiers, middle highlighted." },
  { name: "Testimonial Section", category: "Sections", source: "Arc UI (MIT free)", prompt: "Build a masonry testimonial wall section." },
  { name: "Flip Card Hero", category: "Hero Sections", source: "Uiverse (MIT)", prompt: "Build a hero with flip cards showing product front and details on the back." },
  { name: "Gradient Text Hero", category: "Hero Sections", source: "ShaderGradient (MIT)", prompt: "Build a hero with a moving gradient headline and two buttons." },
  { name: "Bento Feature Section", category: "Sections", source: "BoardUI (MIT free)", prompt: "Build a bento feature grid with one wide tile and hover borders." },
  { name: "Team Section", category: "Sections", source: "Arc UI (MIT free)", prompt: "Build a team grid section with avatar cards that lift on hover." },
  { name: "FAQ Section", category: "Sections", source: "BoardUI (MIT free)", prompt: "Build an FAQ accordion section with smooth open and close." },
  { name: "Newsletter Section", category: "Sections", source: "BoardUI (MIT free)", prompt: "Build a newsletter capture section with success state." },
  { name: "Logo Strip Section", category: "Sections", source: "BoardUI (MIT free)", prompt: "Build a trusted-by logo strip that brightens on hover." },
  { name: "Voice Agent Hero", category: "Hero Sections", source: "Libraries.dev (MIT kits)", prompt: "Build a voice agent hero with dancing wave bars and status pill." },
];
export function StorePage({ kind }: { kind: string }) {
  const [copied, setCopied] = useState("");
  const items = kind === "Templates" ? TEMPLATES : HEROES;
  const categories = [...new Set(items.map((i) => i.category))];
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "120px 20px 80px" }}>
      <h1 style={{ fontSize: 44, fontWeight: 700 }}>{kind}</h1>
      <p style={{ opacity: 0.7, margin: "12px 0 32px" }}>Everything here is free right now, sorted category-wise. Copy the prompt for any item.</p>
      {categories.map((cat) => (
        <section key={cat} style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 650, marginBottom: 16 }}>{cat}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
            {items.filter((i) => i.category === cat).map((i) => (
              <div key={i.name} style={{ border: "1px solid #333", borderRadius: 16, padding: 20 }}>
                <div style={{ height: 140, borderRadius: 12, background: "linear-gradient(135deg,#222,#444)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>{i.name}</div>
                <h3 style={{ marginTop: 14, fontWeight: 600 }}>{i.name}</h3>
                <p style={{ opacity: 0.6, fontSize: 13 }}>{i.category} · Free · Source: {i.source}</p>
                <button type="button" onClick={() => { navigator.clipboard.writeText(i.prompt); setCopied(i.name); }} style={{ marginTop: 12, background: "#fff", color: "#111", padding: "8px 14px", borderRadius: 999, fontWeight: 600 }}>{copied === i.name ? "Prompt Copied ✓" : "Copy Prompt"}</button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
export function AdminPage() {
  const [pass, setPass] = useState(""); const [ok, setOk] = useState(false);
  if (!ok) return (<main style={{ maxWidth: 420, margin: "0 auto", padding: "140px 20px" }}><h1 style={{ fontSize: 32, fontWeight: 700 }}>Admin</h1><p style={{ opacity: 0.7, margin: "10px 0" }}>Enter admin password to manage components and templates.</p><input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Password" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #444", background: "transparent" }} /><button type="button" onClick={() => setOk(pass.length >= 4)} style={{ marginTop: 12, background: "#fff", color: "#111", padding: "10px 18px", borderRadius: 999, fontWeight: 600 }}>Open Admin</button></main>);
  return (<main style={{ maxWidth: 900, margin: "0 auto", padding: "120px 20px" }}><h1 style={{ fontSize: 36, fontWeight: 700 }}>Admin — Kompz</h1><p style={{ opacity: 0.7, marginTop: 10 }}>Manage category-wise: Components, Micro Interactions, Blocks, AI Agents, Charts, Templates, Hero Sections. Pro is off for now; everything is free.</p></main>);
}
