import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";

const PDFS = "public/pdfs";
function mkdir(p) {
  if (!existsSync(p)) mkdirSync(p, { recursive: true });
}
mkdir(PDFS);

function pdf(title, bodyLines) {
  // Build a minimal but valid PDF-1.4 document
  const contentStream = [];
  contentStream.push("BT");
  contentStream.push("/F1 20 Tf");
  contentStream.push("72 720 Td");
  contentStream.push(`(${escapePdf(title)}) Tj`);
  let y = 700;
  for (const line of bodyLines) {
    contentStream.push("0 -20 Td");
    contentStream.push(`(${escapePdf(line)}) Tj`);
    y -= 20;
  }
  contentStream.push("ET");
  const stream = contentStream.join("\n");

  // Build objects
  const obj1 = `<< /Type /Catalog /Pages 2 0 R >>`;
  const obj2 = `<< /Type /Pages /Kids [3 0 R] /Count 1 >>`;
  const obj3 = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`;
  const obj4 = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  const obj5 = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`;

  const objects = [obj1, obj2, obj3, obj4, obj5];
  const offsets = [];
  let xrefContent = "xref\n0 6\n0000000000 65535 f \n";
  let pos = 0;
  const header = "%PDF-1.4\n";
  pos += header.length;
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pos);
    const objStr = `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    pos += objStr.length;
    xrefContent += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  const trailerStart = "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n";
  const startxrefPos = pos;
  pos += trailerStart.length + String(startxrefPos).length + 1 + "%%EOF\n".length;

  const pdfContent =
    header +
    objects.map((o, i) => `${i + 1} 0 obj\n${o}\nendobj\n`).join("") +
    xrefContent +
    trailerStart +
    startxrefPos +
    "\n%%EOF\n";

  return pdfContent;
}

function escapePdf(s) {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

const pdfs = {
  // Products (6)
  "pdfs/water-supply-din-specs.pdf": [
    "Water Supply & Irrigation Pipes (DIN 8061/8062)",
    "Specification Sheet",
    "",
    "Standard: DIN 8061/8062",
    "Pressure Ratings: 4, 6, 10, 16 BAR",
    "Length: 6 meters (incl. socket)",
    "Connection: Rubber ring joint",
    "Color: Dark Grey",
    "Material: UPVC",
    "Service Life: 50+ years",
    "",
    "Placeholder PDF - replace with actual datasheet",
  ],
  "pdfs/water-supply-bs-specs.pdf": [
    "Water Supply & Irrigation Pipes (BS 3505)",
    "Specification Sheet",
    "",
    "Standard: BS 3505",
    "Pressure Classes: Class C, D, E, T",
    "Length: 6 meters (incl. socket)",
    "Connection: Solvent cement / Rubber ring",
    "Color: Dark Grey",
    "Material: UPVC",
    "",
    "Placeholder PDF - replace with actual datasheet",
  ],
  "pdfs/drainage-gravity-specs.pdf": [
    "Drainage & Sewerage Under Gravity Pipes",
    "Specification Sheet",
    "",
    "Standard: DIN 19534 / EN 1401",
    "Stiffness Class: SN 4, SN 8 kN/m²",
    "Length: 6 meters",
    "Connection: Rubber ring / Solvent cement",
    "Color: Golden Brown / Terracotta",
    "Material: UPVC",
    "",
    "Placeholder PDF - replace with actual datasheet",
  ],
  "pdfs/sewerage-egyptian-specs.pdf": [
    "Sewerage Pipes (Egyptian Standards)",
    "Specification Sheet",
    "",
    "Standard: Egyptian Standard ES 4711",
    "Diameter Range: 110 - 400 mm",
    "Length: 6 meters",
    "Connection: Rubber ring joint",
    "Color: Terracotta",
    "Material: UPVC",
    "",
    "Placeholder PDF - replace with actual datasheet",
  ],
  "pdfs/sewerage-astm-specs.pdf": [
    "Sewerage Pipes (ASTM Standards)",
    "Specification Sheet",
    "",
    "Standard: ASTM D3034 / ASTM F679",
    "SDR Range: SDR 26, SDR 35, SDR 41",
    "Diameter Range: 100 - 675 mm",
    "Length: 6 meters",
    "Connection: Gasketed integral bell",
    "Color: Green / White",
    "Material: UPVC",
    "",
    "Placeholder PDF - replace with actual datasheet",
  ],
  "pdfs/telephone-duct-specs.pdf": [
    "Telephone Duct Pipes",
    "Specification Sheet",
    "",
    "Standard: Custom / Telecom specs",
    "Diameter Range: 40 - 160 mm",
    "Length: 6 meters",
    "Connection: Push-fit / Solvent cement",
    "Color: Grey / Black",
    "Material: UPVC",
    "",
    "Placeholder PDF - replace with actual datasheet",
  ],

  // Certificates (9)
  "pdfs/iso-9001-certificate.pdf": [
    "ISO 9001:2015 Quality Management System",
    "Certificate",
    "",
    "Issuer: TUV Rheinland / EGAC",
    "Issue Date: 2024-01-15",
    "Expiry Date: 2027-01-14",
    "Scope: Design, manufacture and supply of UPVC pipes",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/iso-14001-certificate.pdf": [
    "ISO 14001:2015 Environmental Management System",
    "Certificate",
    "",
    "Issuer: TUV Rheinland / EGAC",
    "Issue Date: 2024-01-15",
    "Expiry Date: 2027-01-14",
    "Scope: Environmental management for UPVC pipes manufacturing",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/iso-45001-certificate.pdf": [
    "ISO 45001:2018 Occupational Health & Safety",
    "Certificate",
    "",
    "Issuer: TUV Rheinland / EGAC",
    "Issue Date: 2024-01-15",
    "Expiry Date: 2027-01-14",
    "Scope: OH&S management for UPVC pipes manufacturing facility",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/egyptian-standard-certificate.pdf": [
    "Egyptian Standard Mark (ES 4711 / ES 1620)",
    "Certificate",
    "",
    "Issuer: Egyptian Organization for Standardization (EOS)",
    "Issue Date: 2023-06-01",
    "Expiry Date: 2026-05-31",
    "Scope: UPVC pipes for water supply and sewerage",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/din-cert-certificate.pdf": [
    "DIN CERTCO Certification (DIN 8061/8062)",
    "Certificate",
    "",
    "Issuer: DIN CERTCO / SKZ",
    "Issue Date: 2023-03-10",
    "Expiry Date: 2026-03-09",
    "Scope: UPVC pipes for water supply per DIN 8061/8062",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/bsi-kitemark-certificate.pdf": [
    "BSI Kitemark (BS 3505 / BS 4346)",
    "Certificate",
    "",
    "Issuer: British Standards Institution (BSI)",
    "Issue Date: 2022-11-20",
    "Expiry Date: 2025-11-19",
    "Scope: UPVC pipes for water supply per BS 3505",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/astm-compliance-certificate.pdf": [
    "ASTM Compliance Certification (D3034 / F679)",
    "Certificate",
    "",
    "Issuer: Intertek / NSF",
    "Issue Date: 2023-09-01",
    "Expiry Date: 2026-08-31",
    "Scope: UPVC sewer pipes per ASTM D3034 and F679",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/wras-approval-certificate.pdf": [
    "WRAS Approval (Water Regulations Advisory Scheme)",
    "Certificate",
    "",
    "Issuer: WRAS (UK)",
    "Issue Date: 2023-05-15",
    "Expiry Date: 2028-05-14",
    "Scope: UPVC pipes and fittings for potable water in UK",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
  "pdfs/ksa-saso-certificate.pdf": [
    "SASO Certification (Saudi Standards)",
    "Certificate",
    "",
    "Issuer: Saudi Standards, Metrology and Quality Organization",
    "Issue Date: 2024-02-01",
    "Expiry Date: 2027-01-31",
    "Scope: UPVC pipes for water supply per SASO standards",
    "",
    "Placeholder PDF - replace with actual certificate",
  ],
};

for (const [relPath, lines] of Object.entries(pdfs)) {
  const fullPath = join(PDFS, relPath.replace("pdfs/", ""));
  writeFileSync(fullPath, pdf(relPath, lines));
  console.log("Created:", relPath);
}

console.log("\nDone. Created", Object.keys(pdfs).length, "placeholder PDFs.");
