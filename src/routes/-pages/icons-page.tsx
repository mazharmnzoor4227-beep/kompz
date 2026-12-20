import { useState } from "react";
type Icon = { name: string; category: string; inner: string };
const ICONS: Icon[] = [{"name": "home", "category": "App Icons", "inner": "<path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/>"}, {"name": "search", "category": "App Icons", "inner": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.3-4.3\"/>"}, {"name": "heart", "category": "App Icons", "inner": "<path d=\"M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z\"/>"}, {"name": "bell", "category": "App Icons", "inner": "<path d=\"M6 16v-5a6 6 0 1 1 12 0v5l1.5 3h-15z\"/><path d=\"M10 21a2 2 0 0 0 4 0\"/>"}, {"name": "user", "category": "App Icons", "inner": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1.5-4 5-6 8-6s6.5 2 8 6\"/>"}, {"name": "settings", "category": "App Icons", "inner": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1\"/>"}, {"name": "chat", "category": "App Icons", "inner": "<path d=\"M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z\"/><path d=\"M8 11h8M8 14h5\"/>"}, {"name": "camera", "category": "App Icons", "inner": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/><path d=\"M8 7l1.5-3h5L16 7\"/>"}, {"name": "cart", "category": "App Icons", "inner": "<path d=\"M3 4h2l2.5 12h11L21 8H6\"/><circle cx=\"9\" cy=\"20\" r=\"1.6\"/><circle cx=\"17\" cy=\"20\" r=\"1.6\"/>"}, {"name": "calendar", "category": "App Icons", "inner": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>"}, {"name": "music", "category": "App Icons", "inner": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"}, {"name": "play", "category": "App Icons", "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M10 8l6 4-6 4z\"/>"}, {"name": "globe", "category": "Website Icons", "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z\"/>"}, {"name": "mail", "category": "Website Icons", "inner": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>"}, {"name": "link", "category": "Website Icons", "inner": "<path d=\"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5\"/><path d=\"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 18.5\"/>"}, {"name": "download", "category": "Website Icons", "inner": "<path d=\"M12 3v12M6 11l6 6 6-6\"/><path d=\"M4 21h16\"/>"}, {"name": "upload", "category": "Website Icons", "inner": "<path d=\"M12 15V3M6 7l6-6 6 6\"/><path d=\"M4 21h16\"/>"}, {"name": "share", "category": "Website Icons", "inner": "<circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"18\" r=\"3\"/><path d=\"M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4\"/>"}, {"name": "star", "category": "Website Icons", "inner": "<path d=\"M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z\"/>"}, {"name": "lock", "category": "Website Icons", "inner": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/><circle cx=\"12\" cy=\"15.5\" r=\"1.4\"/>"}, {"name": "eye", "category": "Website Icons", "inner": "<path d=\"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"}, {"name": "menu", "category": "Website Icons", "inner": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>"}, {"name": "arrow-right", "category": "Website Icons", "inner": "<path d=\"M4 12h16M14 6l6 6-6 6\"/>"}, {"name": "check", "category": "Website Icons", "inner": "<path d=\"M4 12.5l5 5L20 6.5\"/>"}, {"name": "cube-3d", "category": "3D Icons", "inner": "<path d=\"M12 2l9 5v10l-9 5-9-5V7z\"/><path d=\"M12 12l9-5M12 12L3 7M12 12v10\"/>"}, {"name": "sphere-3d", "category": "3D Icons", "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5 7c4 3 10 3 14 0M5 17c4-3 10-3 14 0\"/>"}, {"name": "rocket-3d", "category": "3D Icons", "inner": "<path d=\"M12 2c3 2 5 6 5 11l-5 3-5-3c0-5 2-9 5-11z\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/><path d=\"M7 13l-3 5 4-1M17 13l3 5-4-1M10 19c0 2 4 2 4 0\"/>"}, {"name": "gem-3d", "category": "3D Icons", "inner": "<path d=\"M7 3h10l4 6-9 12L3 9z\"/><path d=\"M3 9h18M12 21L8 9l2.5-6M12 21l4-12-2.5-6\"/>"}, {"name": "gift-3d", "category": "3D Icons", "inner": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\"/><path d=\"M5 12v9h14v-9M12 8v13\"/><path d=\"M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3z\"/>"}, {"name": "crown-3d", "category": "3D Icons", "inner": "<path d=\"M3 18l-1-9 6 4 4-8 4 8 6-4-1 9z\"/><path d=\"M4 21h16\"/>"}, {"name": "bolt-3d", "category": "3D Icons", "inner": "<path d=\"M13 2L4 14h6l-1 8 9-12h-6z\"/>"}, {"name": "shield-3d", "category": "3D Icons", "inner": "<path d=\"M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z\"/><path d=\"M9 12l2 2 4-4\"/>"}, {"name": "pulse-heart", "category": "Animated Icons", "inner": "<path d=\"M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z\"/>"}, {"name": "spin-loader", "category": "Animated Icons", "inner": "<path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 3v5h-5\"/>"}, {"name": "bounce-bell", "category": "Animated Icons", "inner": "<path d=\"M6 16v-5a6 6 0 1 1 12 0v5l1.5 3h-15z\"/><path d=\"M10 21a2 2 0 0 0 4 0\"/>"}, {"name": "wave-bars", "category": "Animated Icons", "inner": "<path d=\"M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4\"/>"}, {"name": "orbit-dot", "category": "Animated Icons", "inner": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"12\" cy=\"12\" r=\"8\" stroke-dasharray=\"3 4\"/><circle cx=\"20\" cy=\"12\" r=\"1.6\"/>"}, {"name": "sparkles", "category": "Animated Icons", "inner": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z\"/>"}, {"name": "typing-dots", "category": "Animated Icons", "inner": "<circle cx=\"5\" cy=\"12\" r=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"1.8\"/><circle cx=\"19\" cy=\"12\" r=\"1.8\"/>"}, {"name": "radar", "category": "Animated Icons", "inner": "<circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 12L19 5\"/><path d=\"M7.5 16.5a6.4 6.4 0 0 1 0-9M16.5 7.5a6.4 6.4 0 0 1 0 9\"/>"}];
const ANIM: Record<string, string> = {
  "pulse-heart": "animate-pulse",
  "spin-loader": "animate-spin [animation-duration:1.6s]",
  "bounce-bell": "animate-bounce",
  "wave-bars": "animate-pulse",
  "orbit-dot": "animate-spin [animation-duration:3s]",
  sparkles: "animate-pulse",
  "typing-dots": "animate-bounce",
  radar: "animate-pulse",
};
function svgText(icon: Icon) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon.inner}</svg>`;
}
export function IconsPage() {
  const [copied, setCopied] = useState("");
  const categories = [...new Set(ICONS.map((i) => i.category))];
  const download = (icon: Icon) => {
    const url = URL.createObjectURL(new Blob([svgText(icon)], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${icon.name}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "120px 20px 80px" }}>
      <h1 style={{ fontSize: 44, fontWeight: 700 }}>Icons</h1>
      <p style={{ opacity: 0.7, margin: "12px 0 20px" }}>
        Free icon packs for apps and websites: app icons, website icons, 3D icons and animated icons.
        Sources: Iconoir (MIT), Keyline Icons, NeatIcons free tier. Tap any icon to download its SVG, or grab the full pack.
      </p>
      <a href="/icons/kompz-icons.zip" download style={{ display: "inline-block", background: "#a3e635", color: "#111", padding: "12px 22px", borderRadius: 999, fontWeight: 700, marginBottom: 36 }}>
        Download full icon pack ({ICONS.length} icons, ZIP)
      </a>
      {categories.map((cat) => (
        <section key={cat} style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 22, fontWeight: 650, marginBottom: 16 }}>{cat}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 14 }}>
            {ICONS.filter((i) => i.category === cat).map((icon) => (
              <div key={icon.name} style={{ border: "1px solid #333", borderRadius: 16, padding: 18, textAlign: "center" }}>
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={ANIM[icon.name] ?? ""} style={cat === "3D Icons" ? { color: "#a3e635", filter: "drop-shadow(3px 4px 0 rgba(34,211,238,0.45))" } : undefined} dangerouslySetInnerHTML={{ __html: icon.inner }} />
                <p style={{ marginTop: 10, fontSize: 13, fontWeight: 600 }}>{icon.name}</p>
                <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 10 }}>
                  <button type="button" onClick={() => download(icon)} style={{ background: "#fff", color: "#111", padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>SVG</button>
                  <button type="button" onClick={() => { navigator.clipboard.writeText(svgText(icon)); setCopied(icon.name); }} style={{ border: "1px solid #444", padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>{copied === icon.name ? "Copied" : "Copy"}</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
