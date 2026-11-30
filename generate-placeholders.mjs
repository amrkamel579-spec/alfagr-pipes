import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";

const PUBLIC = "public";
const IMG = join(PUBLIC, "images");

function mkdir(p) {
  if (!existsSync(p)) mkdirSync(p, { recursive: true });
}

function svg(text, subtitle, width = 600, height = 400, accent = "#1d4ed8") {
  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${accent};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${accent};stop-opacity:0.6" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#f3f4f6" />
  <rect x="0" y="0" width="${width}" height="${height * 0.35}" fill="url(#g)" />
  <text x="${width / 2}" y="${height * 0.2}" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">${text}</text>
  <text x="${width / 2}" y="${height * 0.55}" font-family="Arial, sans-serif" font-size="16" fill="#6b7280" text-anchor="middle">${subtitle}</text>
  <rect x="${width * 0.1}" y="${height * 0.7}" width="${width * 0.8}" height="${height * 0.25}" fill="#e5e7eb" />
  <text x="${width / 2}" y="${height * 0.82}" font-family="Arial, sans-serif" font-size="14" fill="#9ca3af" text-anchor="middle">Image placeholder</text>
</svg>`;
}

const images = {
  // Root
  "images/logo.svg": svg("AF", "Al Fagr Pipes", 400, 200, "#1d4ed8"),
  "images/og-image.svg": svg("Al Fagr Pipes", "Excellence in UPVC Pipe Manufacturing", 1200, 630, "#1d4ed8"),

  // Hero (already exists as JPG, skip)

  // Products (6)
  "images/products/water-supply-din.svg": svg("Water Supply & Irrigation", "DIN 8061/8062", 600, 400, "#059669"),
  "images/products/water-supply-bs.svg": svg("Water Supply & Irrigation", "BS 3505", 600, 400, "#059669"),
  "images/products/drainage-gravity.svg": svg("Drainage & Sewerage", "Gravity Flow", 600, 400, "#dc2626"),
  "images/products/sewerage-egyptian.svg": svg("Sewerage Pipes", "Egyptian Standard", 600, 400, "#dc2626"),
  "images/products/sewerage-astm.svg": svg("Sewerage Pipes", "ASTM D3034 / F679", 600, 400, "#dc2626"),
  "images/products/telephone-duct.svg": svg("Telephone Duct", "Cable Protection", 600, 400, "#7c3aed"),

  // Certificates (8)
  "images/certificates/iso-9001.svg": svg("ISO 9001:2015", "Quality Management", 600, 400, "#1d4ed8"),
  "images/certificates/iso-14001.svg": svg("ISO 14001:2015", "Environmental Management", 600, 400, "#059669"),
  "images/certificates/iso-45001.svg": svg("ISO 45001:2018", "Occupational Health & Safety", 600, 400, "#dc2626"),
  "images/certificates/egyptian-standard.svg": svg("Egyptian Standard", "ES 4711 / ES 1620", 600, 400, "#2563eb"),
  "images/certificates/din-cert.svg": svg("DIN CERTCO", "DIN 8061/8062", 600, 400, "#7c3aed"),
  "images/certificates/bsi-kitemark.svg": svg("BSI Kitemark", "BS 3505 / BS 4346", 600, 400, "#0ea5e9"),
  "images/certificates/astm-compliance.svg": svg("ASTM Compliance", "D3034 / F679", 600, 400, "#d97706"),
  "images/certificates/wras-approval.svg": svg("WRAS Approval", "Potable Water", 600, 400, "#059669"),
  "images/certificates/ksa-saso.svg": svg("SASO Certification", "Saudi Standards", 600, 400, "#dc2626"),

  // News (5)
  "images/news/ksa-export.svg": svg("KSA Export Contract", "Saudi Arabia 2024", 600, 400, "#1d4ed8"),
  "images/news/new-capital.svg": svg("New Administrative Capital", "Irrigation Network", 600, 400, "#059669"),
  "images/news/iso-recertification.svg": svg("ISO Recertification", "Triple Certification 2024", 600, 400, "#dc2626"),
  "images/news/factory-expansion.svg": svg("Factory Expansion", "50,000 Tons/Year", 600, 400, "#7c3aed"),
  "images/news/sustainability.svg": svg("Green Pipes Program", "Sustainability Initiative", 600, 400, "#059669"),

  // Projects (18)
  "images/projects/cairo-water-1.svg": svg("Greater Cairo Water Supply", "Network Expansion", 600, 400, "#1d4ed8"),
  "images/projects/cairo-water-2.svg": svg("Greater Cairo Water Supply", "Network Expansion", 600, 400, "#1d4ed8"),
  "images/projects/cairo-water-3.svg": svg("Greater Cairo Water Supply", "Network Expansion", 600, 400, "#1d4ed8"),
  "images/projects/alex-sewerage-1.svg": svg("Alexandria Sewerage", "System Rehabilitation", 600, 400, "#dc2626"),
  "images/projects/alex-sewerage-2.svg": svg("Alexandria Sewerage", "System Rehabilitation", 600, 400, "#dc2626"),
  "images/projects/new-capital-irrigation-1.svg": svg("New Capital Irrigation", "Green Spaces Network", 600, 400, "#059669"),
  "images/projects/new-capital-irrigation-2.svg": svg("New Capital Irrigation", "Green Spaces Network", 600, 400, "#059669"),
  "images/projects/new-capital-irrigation-3.svg": svg("New Capital Irrigation", "Green Spaces Network", 600, 400, "#059669"),
  "images/projects/ksa-export-1.svg": svg("KSA Water Supply", "Riyadh Region", 600, 400, "#7c3aed"),
  "images/projects/ksa-export-2.svg": svg("KSA Water Supply", "Riyadh Region", 600, 400, "#7c3aed"),
  "images/projects/industrial-drainage-1.svg": svg("10th of Ramadan Drainage", "Industrial Zone", 600, 400, "#d97706"),
  "images/projects/industrial-drainage-2.svg": svg("10th of Ramadan Drainage", "Industrial Zone", 600, 400, "#d97706"),
  "images/projects/telecom-duct-1.svg": svg("Telecom Egypt Duct", "Fiber Optic Network", 600, 400, "#2563eb"),
  "images/projects/telecom-duct-2.svg": svg("Telecom Egypt Duct", "Fiber Optic Network", 600, 400, "#2563eb"),
};

for (const [relPath, content] of Object.entries(images)) {
  const fullPath = join(PUBLIC, relPath);
  mkdir(join(fullPath, ".."));
  writeFileSync(fullPath, content);
  console.log("Created:", relPath);
}

console.log("\nDone. Created", Object.keys(images).length, "placeholder images.");
