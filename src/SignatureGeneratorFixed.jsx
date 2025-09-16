import React, { useEffect, useMemo, useRef, useState } from "react";

// Signature Generator — Fixed Layout
// • Preview button kept
// • Headshot sizing unsquished
// • Social icons evenly spaced and aligned to the exact width of the two tagline lines
// • Fix for parser error: removed regex literals with backslash escapes in tests; use .includes instead

// --------------------
// Utils
// --------------------
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function escapeHtml(s = "") {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --------------------
// HTML builder
// --------------------
function buildSignatureHTML({ fullName, designation, phone, email, photoDataUrl, socialWidthPx }) {
  // Use empty strings in the markup when fields are blank (no sample data in output)
  const nameHTML = escapeHtml(fullName || "");
  const titleHTML = escapeHtml(designation || "");
  const phoneHTML = escapeHtml(phone || "");
  const emailHTML = escapeHtml(email || "");

  // Clean circular placeholder avatar
  const placeholderSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"96\" height=\"96\"><circle cx=\"48\" cy=\"48\" r=\"48\" fill=\"#eeeeee\"/></svg>`;
  const placeholderDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(placeholderSvg)}`;
  const photoSrc = photoDataUrl || placeholderDataUri;

  // If socialWidthPx is provided, lock the social row width (px) to match the measured tagline width
  const socialsWidthStyle = socialWidthPx ? `${Math.round(socialWidthPx)}px` : "100%";

  // Build optional rows only when content is present
  const nameRow = nameHTML ? `
    <tr>
      <td style=\"padding:8px 0 5px;border:0\">
        <p style=\"line-height:1.2;margin:0;font-weight:bold;font-family:Arial;font-size:16px;color:rgb(56,56,56)\">${nameHTML}</p>
      </td>
    </tr>` : "";

  const titleRow = titleHTML ? `
    <tr>
      <td style=\"padding:0 0 5px;border:0\">
        <p style=\"line-height:1.2;margin:0;font-style:italic;font-family:Arial;font-size:13px;color:rgb(95,91,89)\">${titleHTML}</p>
      </td>
    </tr>` : "";

  const phoneRow = phoneHTML ? `
    <tr>
      <td style=\"padding:0 0 3px;border:0\">
        <table role=\"presentation\" style=\"border-collapse:collapse;width:436px;max-width:550px\"><tbody><tr style=\"vertical-align:middle\">
          <td style=\"padding:5px;text-align:center;border:0;width:25px;line-height:1.2\">
            <img src=\"https://asset-emailbadge.b-cdn.net/customize-image?icon=phone-alt&color=%23cfcfcf&size=md\" width=\"15\" alt=\"phone-alt\" />
          </td>
          <td style=\"padding:0;font-size:13px;font-style:italic;font-family:Arial;color:rgb(95,91,89);border:0\">
            <p style=\"margin:0;padding:0;line-height:1.2\">${phoneHTML}</p>
          </td>
        </tr></tbody></table>
      </td>
    </tr>` : "";

  const emailRow = emailHTML ? `
    <tr>
      <td style=\"padding:0 0 6px;border:0\">
        <p style=\"line-height:1.2;margin:0;font-family:Arial;font-size:13px;color:rgb(0,0,0)\">
          <a href=\"mailto:${emailHTML}\" style=\"color:rgb(17,85,204);text-decoration:none\">${emailHTML}</a>
        </p>
      </td>
    </tr>` : "";

  return `
  <table style=\"color:rgb(34,34,34);font-size:14px;width:550px;max-width:550px;border-collapse:collapse\">
    <tbody>
      <tr>
        <td style=\"padding:0;vertical-align:top;width:110px;border:0\">
          <img width=\"96\" height=\"96\" src=\"${photoSrc}\" alt=\"${escapeHtml(fullName || "profile photo")}\" style=\"border-radius:50%;display:block;width:96px;height:96px;object-fit:cover\" />
        </td>
        <td style=\"padding:0;vertical-align:top;border:0\">
          <table style=\"width:436px;border-collapse:collapse\"><tbody>
            ${nameRow}
            ${titleRow}
            ${phoneRow}
            ${emailRow}
            <tr>
              <td style=\"padding:0;border:0\">
                <img width=\"226\" src=\"https://public-emailbadge.b-cdn.net/media/3r7XysW19MsPHVGPJgNEXabBVKYBxpZ3HtYNrSKj.png\" border=\"0\" alt=\"\" />
              </td>
            </tr>
            <tr>
              <td style=\"padding:2px 0 0;border:0\">
                <div id=\"__tw\" style=\"display:inline-block\">
                  <p style=\"line-height:1.2;margin:0;font-family:Arial;font-size:13px;color:rgb(0,0,0)\">Shipping Platform | Robotic Fulfilment</p>
                  <p style=\"line-height:1.2;margin:0;font-family:Arial;font-size:13px;color:rgb(0,0,0)\">Same Day Delivery | eCommerce Hubs</p>
                </div>
              </td>
            </tr>
            <tr>
              <td style=\"padding:6px 0 0;border:0\">
                <table role=\"presentation\" style=\"border-collapse:collapse;width:${socialsWidthStyle};table-layout:fixed\"><tbody><tr>
                  <td style=\"border:0;padding:0;width:25%;text-align:center;vertical-align:middle\"><a href=\"https://www.instagram.com/sku_topia/\" target=\"_blank\"><img src=\"https://asset-emailbadge.b-cdn.net/customize-image?icon=instagram&color=%23cfcfcf&size=md\" width=\"20\" alt=\"instagram\" /></a></td>
                  <td style=\"border:0;padding:0;width:25%;text-align:center;vertical-align:middle\"><a href=\"https://www.facebook.com/SkutopiaOrderFulfillment\" target=\"_blank\"><img src=\"https://asset-emailbadge.b-cdn.net/customize-image?icon=facebook&color=%23cfcfcf&size=md\" width=\"20\" alt=\"facebook\" /></a></td>
                  <td style=\"border:0;padding:0;width:25%;text-align:center;vertical-align:middle\"><a href=\"https://www.linkedin.com/company/73835487/admin/\" target=\"_blank\"><img src=\"https://asset-emailbadge.b-cdn.net/customize-image?icon=linkedin&color=%23cfcfcf&size=md\" width=\"20\" alt=\"linkedin\" /></a></td>
                  <td style=\"border:0;padding:0;width:25%;text-align:center;vertical-align:middle\"><a href=\"https://www.youtube.com/c/WorkitSpaces\" target=\"_blank\"><img src=\"https://asset-emailbadge.b-cdn.net/customize-image?icon=youtube&color=%23cfcfcf&size=md\" width=\"20\" alt=\"youtube\" /></a></td>
                </tr></tbody></table>
              </td>
            </tr>
          </tbody></table>
        </td>
      </tr>
    </tbody>
  </table>`;
}

// --------------------
// Component
// --------------------
export default function SignatureGeneratorFixed() {
  const [fullName, setFullName] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  // Social width is measured from the preview DOM to match the taglines
  const [socialWidthPx, setSocialWidthPx] = useState(null);

  const html = useMemo(
    () => buildSignatureHTML({ fullName, designation, phone, email, photoDataUrl, socialWidthPx }),
    [fullName, designation, phone, email, photoDataUrl, socialWidthPx]
  );

  const renderedRef = useRef(null);

  // Measure tagline width after render and update social width (one frame later)
  const measureTaglines = () => {
    try {
      const root = renderedRef.current;
      if (!root) return;
      const el = root.querySelector && root.querySelector('#__tw');
      if (!el) return;
      const w = Math.round(el.getBoundingClientRect().width);
      if (w && w !== socialWidthPx) setSocialWidthPx(w);
    } catch (_) { /* ignore */ }
  };

  useEffect(() => {
    const t = setTimeout(measureTaglines, 0);
    return () => clearTimeout(t);
  }, [html]);

  const copyRendered = () => {
    const node = renderedRef.current;
    if (!node) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    document.execCommand("copy");
    sel.removeAllRanges();
    setCopyMessage("Rendered signature copied. Paste into Gmail signature editor.");
  };

  const openStandalone = () => {
    const blob = new Blob([
      `<!doctype html><meta charset="utf-8"><title>Signature Preview</title><div id="s">${html}</div><style>body{font-family:Arial,Helvetica,sans-serif;padding:16px;background:#f6f7f8}</style>`
    ], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  // --------------------
  // Self-tests (no regex literals with backslashes)
  // --------------------
  useEffect(() => {
    try {
      const sample = buildSignatureHTML({ fullName: "Test Name", designation: "Role", phone: "+61 400 000 000", email: "test@example.com", photoDataUrl: "", socialWidthPx: 360 });
      console.assert(sample.includes("Test Name"), "Name not injected");
      console.assert(sample.includes('mailto:test@example.com'), "Email link missing");
      console.assert(sample.includes('width="96" height="96"'), "Photo size missing");
      console.assert((sample.match(/width:25%/g) || []).length === 4, "Expected 4 equal-width social cells");
      console.assert(sample.includes('width:360px'), "Expected pixel width for socials when provided");
      // New test: ensure tagline wrapper exists for measurement
      console.assert(sample.includes('id="__tw"'), "Tagline measurement wrapper missing");
    } catch (err) {
      console.error("Self-tests failed:", err);
    }
  }, []);

  return (
    <div className="min-h-screen w-full" style={{background:"#0a0a0a", color:"#fafafa"}}>
      <div className="mx-auto" style={{maxWidth:"72rem", padding:"1.5rem"}}>
        <header style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:"1rem"}}>
          <h1 style={{fontSize:"1.5rem", fontWeight:600}}>Signature Generator (Fixed Layout)</h1>
          <div style={{display:"flex", alignItems:"center", gap:"0.5rem", opacity:0.8, fontSize:"0.875rem"}}>
            <button onClick={openStandalone} style={{borderRadius:"0.75rem", padding:"0.5rem 0.75rem", background:"#fff", color:"#000"}}>Open Preview</button>
            <span>Layout locked; edit your details</span>
          </div>
        </header>

        <div style={{display:"grid", gridTemplateColumns:"1fr", gap:"1.5rem", marginTop:"1.5rem"}}>
          <section style={{background:"#141414", borderRadius:"1rem", padding:"1rem", boxShadow:"0 1px 2px rgba(0,0,0,.2)"}}>
            <div style={{display:"grid", gap:"0.75rem"}}>
              <div>
                <label style={{display:"block", fontSize:"0.875rem", marginBottom:"0.25rem"}}>Full name</label>
                <input value={fullName} onChange={(e)=>setFullName(e.target.value)} placeholder="Full Name" style={{width:"100%", borderRadius:"0.75rem", background:"#1f1f1f", padding:"0.5rem 0.75rem", outline:"none", border:"1px solid #2a2a2a", color:"#fafafa"}} />
              </div>
              <div>
                <label style={{display:"block", fontSize:"0.875rem", marginBottom:"0.25rem"}}>Designation</label>
                <input value={designation} onChange={(e)=>setDesignation(e.target.value)} placeholder="Job Title" style={{width:"100%", borderRadius:"0.75rem", background:"#1f1f1f", padding:"0.5rem 0.75rem", outline:"none", border:"1px solid #2a2a2a", color:"#fafafa"}} />
              </div>
              <div>
                <label style={{display:"block", fontSize:"0.875rem", marginBottom:"0.25rem"}}>Phone</label>
                <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone number" style={{width:"100%", borderRadius:"0.75rem", background:"#1f1f1f", padding:"0.5rem 0.75rem", outline:"none", border:"1px solid #2a2a2a", color:"#fafafa"}} />
              </div>
              <div>
                <label style={{display:"block", fontSize:"0.875rem", marginBottom:"0.25rem"}}>Email</label>
                <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="email@company.com" style={{width:"100%", borderRadius:"0.75rem", background:"#1f1f1f", padding:"0.5rem 0.75rem", outline:"none", border:"1px solid #2a2a2a", color:"#fafafa"}} />
              </div>
              <div>
                <label style={{display:"block", fontSize:"0.875rem", marginBottom:"0.25rem"}}>Photo</label>
                <input type="file" accept="image/*" onChange={async (e)=>{
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const dataUrl = await fileToDataUrl(f);
                  setPhotoDataUrl(dataUrl);
                }} style={{width:"100%", borderRadius:"0.75rem", background:"#1f1f1f", padding:"0.5rem 0.75rem", outline:"none", border:"1px solid #2a2a2a", color:"#fafafa"}} />
              </div>
            </div>
            <div style={{marginTop:"0.75rem", display:"flex", alignItems:"center", gap:"0.5rem"}}>
              <button onClick={copyRendered} style={{borderRadius:"0.75rem", padding:"0.5rem 0.75rem", background:"#fff", color:"#000"}}>Copy Rendered</button>
              <span style={{fontSize:"0.75rem", opacity:0.8}}>{copyMessage}</span>
            </div>
          </section>

          <section style={{background:"#141414", borderRadius:"1rem", padding:"1.25rem", boxShadow:"0 1px 2px rgba(0,0,0,.2)"}}>
            <h2 style={{fontSize:"1rem", fontWeight:500, margin:"0 0 0.75rem", opacity:0.9}}>Live preview</h2>
            <div style={{background:"#fff", borderRadius:"0.75rem", padding:"1rem", color:"#000"}}>
              <div ref={renderedRef} dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
