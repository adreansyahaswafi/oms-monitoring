export function AppIcon({ type }) {
  const props = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" };

  switch (type) {
    case "dashboard":
      return <svg {...props}><path d="M3 13h8V3H3zM13 21h8v-6h-8zM13 11h8V3h-8zM3 21h8v-4H3z" /></svg>;
    case "orders":
      return <svg {...props}><path d="M4 6h16M4 12h16M4 18h10" /></svg>;
    case "sla":
      return <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case "incidents":
      return <svg {...props}><path d="M12 9v4" /><path d="M12 17h.01" /><path d="m10.3 3.86-7.16 12.4A2 2 0 0 0 4.86 19h14.28a2 2 0 0 0 1.72-2.74l-7.16-12.4a2 2 0 0 0-3.4 0Z" /></svg>;
    case "analytics":
      return <svg {...props}><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-8" /><path d="M22 20v-5" /></svg>;
    case "reports":
      return <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></svg>;
    case "users":
      return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="9.5" cy="7" r="4" /><path d="M20 8v6" /><path d="M23 11h-6" /></svg>;
    case "settings":
      return <svg {...props}><path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 0 1-4 0v-.09a1.7 1.7 0 0 0-1.39-1.67 1.7 1.7 0 0 0-1.78.43l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2.8a2 2 0 0 1 0-4h.09a1.7 1.7 0 0 0 1.67-1.39 1.7 1.7 0 0 0-.43-1.78l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2.8a2 2 0 0 1 4 0v.09a1.7 1.7 0 0 0 1.39 1.67 1.7 1.7 0 0 0 1.78-.43l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c0 .38.14.75.4 1 .3.28.68.43 1.1.4H21a2 2 0 0 1 0 4h-.09a1.7 1.7 0 0 0-1.51.6Z" /></svg>;
    default:
      return <svg {...props}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

export function LoginIllustration() {
  return (
    <svg className="svg-chart" viewBox="0 0 560 300" fill="none">
      <rect x="18" y="22" width="524" height="250" rx="34" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.14)" />
      <rect x="52" y="72" width="198" height="132" rx="22" fill="rgba(255,255,255,0.11)" />
      <rect x="268" y="98" width="150" height="104" rx="22" fill="rgba(255,255,255,0.16)" />
      <rect x="428" y="64" width="72" height="72" rx="18" fill="rgba(255,255,255,0.18)" />
      <rect x="416" y="208" width="74" height="74" rx="18" fill="rgba(255,255,255,0.12)" />
      <path d="M82 160C104 135 137 166 162 142C185 120 208 127 232 112" stroke="#57aeff" strokeWidth="4" strokeLinecap="round" />
      <path d="M113 200V138M156 200v-38M198 200v-72" stroke="#95dbff" strokeWidth="8" strokeLinecap="round" />
      <path d="M292 172C316 136 344 168 370 144C388 127 404 130 417 115" stroke="#2b78ff" strokeWidth="4" strokeLinecap="round" />
      <rect x="293" y="114" width="62" height="10" rx="5" fill="rgba(255,255,255,0.54)" />
      <rect x="293" y="136" width="104" height="10" rx="5" fill="rgba(255,255,255,0.34)" />
      <rect x="293" y="158" width="88" height="10" rx="5" fill="rgba(255,255,255,0.22)" />
      <circle cx="464" cy="100" r="24" stroke="#69e3af" strokeWidth="12" strokeDasharray="110 48" />
    </svg>
  );
}
