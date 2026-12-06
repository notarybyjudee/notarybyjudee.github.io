// ======================================================
// YOUR BUSINESS DETAILS & PRICES. Edit here; every page updates.
// ======================================================
const BUSINESS = {
  name:       "Notary by Judee",
  tagline:    "Mobile notary that comes to you, across Broward & Palm Beach County.",
  area:       "Based in Fort Lauderdale (33314), serving all of Broward and Palm Beach County",
  phone:      "954-881-5344",
  email:      "NotarybyJudee@gmail.com",
  hours:      ["Weekends: 8am–8pm", "Weekdays: by request"],
  commission: "Florida Commissioned Notary Public",
  // REQUEST FORM DELIVERY: paste your Web3Forms access key between the quotes
  // (get it free at web3forms.com, it arrives by email). Leave "" to use FormSubmit instead.
  web3formsKey: "8f5b54ce-3140-4345-9216-2f8d2dcacf02",

  stampFee:   10,     // Florida maximum per notarial act
  ronFee:     25,     // Florida maximum per online notarization

  // Your profile links. Paste the full web address between the quotes.
  // A button only appears on the site once its link is filled in.
  profiles: {
    snapdocs:     "https://notary.snapdocs.com/notary-public/florida/fort-lauderdale/judee-bathard",   // e.g. "https://www.snapdocs.com/..."
    signingAgent: "https://www.signingagent.com/profile/161544835",   // e.g. "https://www.signingagent.com/profile/..."
    yelp:         "https://www.yelp.com/biz/notary-by-judee-davie",
    thumbtack:    "https://www.thumbtack.com/fl/fort-lauderdale/notary-public/notarybyjudee/service/573778643316006946",
    mobileNotaryNet: "https://mobilenotarynet.com/notary/fort-lauderdale-fl/judee-bathard",
    notaryNearMe: "https://www.notarynearme.com/notaries/florida/fort-lauderdale/33314/judee-bathard",
    googleReview: "https://g.page/r/CcVnLWhyiinZEAE/review",   // link that opens the Google review form
    proof:        ""    // optional: a Proof page or invite link, if you have one
  },

  // id is used by the request form. "travel": true means the travel zone fee is added.
  services: [
    { id:"meet",    name:"Meet-Up Notarization", price:10,  per:"per stamp",  travel:false,
      desc:"Meet me at a public spot near Fort Lauderdale / 33314. No travel fee, just $10 per notarized signature." },
    { id:"mobile",  name:"Mobile Notary",        price:35,  per:"travel from", travel:true, featured:true,
      desc:"I come to your home, office, hospital or care facility. Travel fee by zone plus $10 per stamp." },
    { id:"ron",     name:"Remote Online Notarization", price:25, per:"per notarization", travel:false,
      desc:"Notarize by secure video from anywhere, through Proof. No travel, no printing. Florida limit: $25." },
    { id:"loan",    name:"Loan Signing",         price:150, per:"per package", travel:"far",
      desc:"Experienced loan signing agent. Refinance, purchase, HELOC and seller packages. Printing and Zone 1–2 travel included." },
    { id:"jail",    name:"Jail & Detention Notary", quote:true, price:150, per:"starting at", travel:false,
      desc:"Powers of attorney, affidavits and other documents for someone in a Broward or Palm Beach County jail. I follow each facility's rules, and Florida law lets a deputy confirm identity when the jail holds the ID. Broward jails: $150 including the first signature, $10 each additional signature. Palm Beach jails by quote.",
      hint:"Tell me the person's full name, which jail (and booking number if you have it), the document and when you need it." },
    { id:"wedding", name:"Wedding Ceremony",     price:30,  per:"ceremony",   travel:true,
      desc:"Simple, heartfelt ceremonies (Florida marriage license required). Travel by zone." },

    // CAREER SERVICES (by phone or video). "career": true keeps them out of the notary price list.
    { id:"c-resume",  career:true, name:"Resume Writing",            price:150, per:"starting at",
      desc:"A polished, ATS-friendly resume built from a 1-on-1 interview about your experience and goals." },
    { id:"c-refresh", career:true, name:"Resume Review & Refresh",   price:75,  per:"starting at",
      desc:"Already have a resume? I'll edit, reformat and strengthen it, with notes on what to change and why." },
    { id:"c-cover",   career:true, name:"Cover Letter",              price:50,  per:"per letter",
      desc:"A tailored cover letter for the job you want. $35 when added to a resume package." },
    { id:"c-linkedin",career:true, name:"LinkedIn Profile Makeover", price:75,  per:"starting at",
      desc:"Headline, About section and experience rewritten so recruiters can find you." },
    { id:"c-consult", career:true, name:"HR Career Consultation",    price:60,  per:"per hour",
      desc:"Job search strategy, interview practice, salary questions or workplace concerns, from an HR professional's point of view." },
    { id:"c-bundle",  career:true, name:"Career Starter Bundle",     price:225, per:"bundle",
      desc:"Resume writing + cover letter + LinkedIn makeover. Save $50.", featured:true },

    // DESIGN SERVICES. Delivered digitally (print-ready PDF + images). group:"design" puts them in their own section.
    { id:"d-flyer",   career:true, group:"design", name:"Event Flyer",               price:60,  per:"starting at",
      desc:"An eye-catching flyer for your party, church event, fundraiser or business. Print-ready PDF plus a version for social media. 2 rounds of changes." },
    { id:"d-invite",  career:true, group:"design", name:"Invitation",                price:45,  per:"starting at",
      desc:"Birthdays, showers, weddings, reunions and grand openings. Digital to text or email, and print-ready." },
    { id:"d-social",  career:true, group:"design", name:"Social Media Graphics",     price:50,  per:"set of 3",
      desc:"Matching posts and stories for Instagram and Facebook to promote your event or business." },
    { id:"d-program", career:true, group:"design", name:"Program, Menu or Booklet",  price:75,  per:"starting at",
      desc:"Event programs, menus, obituary programs and info sheets, designed and laid out for printing." },
    { id:"d-cards",   career:true, group:"design", name:"Business Cards & Branding", price:75,  per:"starting at",
      desc:"Business card design, plus matching colors and a simple logo-style mark for small businesses." },
    { id:"d-package", career:true, group:"design", name:"Event Marketing Package",   price:135, per:"package",
      desc:"Flyer + invitation + 3 social media graphics, all in one matching look. Save $20 and look polished everywhere.", featured:true },

    // CATCH-ALLS: "quote" requests with no set price. One per section, plus a general one.
    { id:"n-other", career:true, group:"q", quote:true, cat:"notary", name:"Other notary request",
      desc:"Another document, an unusual location, or several stops? Tell me what you need.",
      hint:"Tell me about the document(s), how many signers and where you are." },
    { id:"c-other", career:true, group:"q", quote:true, cat:"career", name:"Other career help",
      desc:"Federal resumes, career change, job offer questions, HR advice for a small business and more.",
      hint:"Tell me where you are in your career and what you'd like help with." },
    { id:"d-other", career:true, group:"q", quote:true, cat:"design", name:"Other design project",
      desc:"Banners, signs, brochures, labels, church or school materials. If it's printed or posted, ask me.",
      hint:"Tell me about your event or business, what you need designed and when you need it." },
    { id:"other",   career:true, group:"q", quote:true, cat:"other", name:"Something else / not sure",
      desc:"", hint:"Tell me what you need help with. Notary, paperwork, resumes, design, anything." }
  ],

  // Travel zones, measured from Davie 33314
  zones: [
    { name:"Zone 1: up to 10 miles",  fee:35, places:"Davie, Plantation, Fort Lauderdale, Dania Beach, Hollywood, Cooper City, Sunrise, Lauderhill, Hallandale, east Pembroke Pines & Miramar" },
    { name:"Zone 2: 10–20 miles",     fee:50, places:"Weston, west Pembroke Pines & Miramar, Tamarac, Coral Springs, Margate, Coconut Creek, Pompano Beach" },
    { name:"Zone 3: 20–35 miles",     fee:70, places:"Parkland, Deerfield Beach, Boca Raton, Delray Beach" },
    { name:"Zone 4: 35+ miles",       fee:90, places:"Boynton Beach, Lake Worth, Wellington, West Palm Beach and north (call for a quote past 50 miles)" }
  ],

  // DEPOSITS: paste your payment links. The deposit section stays hidden until at least one is filled in.
  deposit: {
    amount:  25,     // suggested deposit shown to clients
    square:  "",     // Square payment link, e.g. "https://square.link/u/..."
    paypal:  "",     // e.g. "https://paypal.me/yourname"
    cashapp: "",     // e.g. "https://cash.app/$YourCashtag"
    venmo:   "",     // e.g. "https://venmo.com/u/YourName"
    zelle:   "NotarybyJudee@gmail.com"   // shown as text (Zelle has no link). Set to "" to hide.
  },

  witnessFee: 25,   // per witness I bring
  extras: [
    { id:"print",    name:"Printing / scanning",                 fee:15, desc:"I print your emailed documents, or scan them back to you." },
    { id:"facility", name:"Hospital or nursing facility",  fee:25, desc:"Covers extra wait time, parking and facility check-in." },
    { id:"rush",     name:"Rush / same-day",                     fee:25, desc:"Same-day or within 3 hours, when available." }
  ]
};
