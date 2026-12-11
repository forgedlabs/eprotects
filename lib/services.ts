/**
 * ============================================================================
 * SERVICES DATA
 * ============================================================================
 *
 * Single source of truth for the 8 eProtects services — used by the homepage
 * services grid (components/services-grid.tsx) and the individual service
 * pages (app/services/[slug]/page.tsx).
 *
 * `image` points to /public/images/services/<slug>.jpg — these files don't
 * exist yet. Until real photography is supplied, cards and hero banners fall
 * back to an icon-forward panel (see services-grid.tsx / service page).
 */

export interface ServiceSection {
  heading: string;
  body: string;
}

export interface Service {
  slug: string;
  icon:
    | "ShieldCheck"
    | "Boxes"
    | "PartyPopper"
    | "Car"
    | "HardHat"
    | "ConciergeBell"
    | "Building2"
    | "Siren";
  navLabel: string;
  teaser: string;
  heroTitle: string;
  heroLead: string;
  sections: ServiceSection[];
  ctaHeading: string;
  ctaBody: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  relatedSlugs: string[];
}

export const services: Service[] = [
  {
    slug: "security-guarding",
    icon: "ShieldCheck",
    navLabel: "Security Guarding",
    teaser:
      "A steadfast physical presence that controls access and manages daily traffic — without the fortress mentality.",
    heroTitle: "Dynamic Physical Security Without the Fortress Mentality",
    heroLead:
      "Facility protection requires constant observation and quick judgment, but it should not alienate your workforce. We provide a steadfast physical presence that controls access, mitigates risk, and manages the daily flow of people. By applying the rigorous operational discipline of logistics to human spaces, we deliver security that is highly vigilant, structurally sound, and genuinely approachable.",
    sections: [
      {
        heading: "The Operational Ambassador",
        body: "A security officer at a corporate campus or commercial facility is more than a physical deterrent. They are the initial point of contact regulating the movement of your enterprise.\n\nTraditional guarding often relies on intimidation, creating friction at the front doors. We replace posturing with process. Our personnel operate as operational ambassadors. They enforce strict access control and monitor vulnerable transit points while maintaining a respectful, communicative posture. We secure the premises without making the space feel hostile to the people who belong there.",
      },
      {
        heading: "The Logistics of Moving People",
        body: "Securing an active building is an exercise in dynamic logistics. Variables change by the minute — from a sudden influx of three hundred employees during a morning shift change to an unscheduled vendor arriving at the loading bay. Managing this movement requires disciplined flexibility.\n\nDuring baseline operations, our officers focus on facilitation. They clear access bottlenecks, redirect lost visitors, and keep transit corridors moving. But when an anomaly occurs — an unauthorized badge scan, a disruptive visitor, or an unsecured perimeter door — that helpfulness instantly pivots into strict protocol. Guided by strong emotional intelligence, they de-escalate through calm communication and resolve the issue quickly, keeping your core business uninterrupted.",
      },
      {
        heading: "Applying the Manufacturing Standard",
        body: "We do not believe in passive observation. Drawing from our background in premium manufacturing and transport, we treat physical guarding as a measurable discipline.\n\nThis translates to precise shift handovers, structured digital incident logging, and methodical perimeter checks. Our officers actively monitor for subtle deviations in daily traffic patterns, identifying vulnerabilities long before they escalate into operational disruptions.\n\nFurthermore, eProtects operates with a horizontal organizational structure. Rather than waiting for a distant regional manager to approve a tactical adjustment, our floor supervisors maintain a direct line to executive leadership. This ensures rapid issue resolution and agile decision-making based on immediate, ground-level realities.",
      },
      {
        heading: "Who Wears the Uniform",
        body: "The effectiveness of a guarding detail ultimately comes down to the judgment of the individual on post. We do not hire aggressive enforcers. We deploy disciplined problem-solvers, defined by clear communication, preemptive observation, and cultural fluency drawn from our diverse international foundation.",
      },
      {
        heading: "Tactical Integration",
        body: "Deploying a new security team must solve problems, not create them. Before our officers arrive on site, we conduct a granular assessment of your facility's layout and daily traffic patterns.\n\nWe map peak transit times, identify vulnerable secondary access points, and study your corporate culture. This data informs a customized set of site instructions. When our personnel take their posts, they already understand the specific rhythm of your operation. The result is a highly controlled physical space, managed by professionals dedicated to the continuity of your business.",
      },
    ],
    ctaHeading: "Ready to Stabilize Your Daily Operations?",
    ctaBody:
      "Schedule a consultation to discuss your facility's traffic flow and perimeter vulnerabilities with our leadership team.",
    seoTitle: "Premium Security Guarding Services | eProtects",
    metaDescription:
      "eProtects provides dynamic security guarding driven by analytical vigilance and operational discipline. Secure your facility with highly capable, approachable personnel.",
    image: "/images/services/security-guarding.jpg",
    relatedSlugs: ["object-security", "reception-hospitality-security", "mobile-patrols"],
  },
  {
    slug: "object-security",
    icon: "Boxes",
    navLabel: "Object Security",
    teaser:
      "Structural defense and inventory accountability for warehouses, industrial sites, and high-value properties.",
    heroTitle: "Structural Defense and Inventory Accountability",
    heroLead:
      "Securing a static facility is an exercise in data collection and risk mitigation. We protect industrial sites, distribution hubs, and high-value properties by locking down physical variables. By treating facility security with the exactness of an accounting audit, we protect your bottom line from inventory shrinkage, unauthorized access, and structural liability.",
    sections: [
      {
        heading: "The Accounting Mindset in Physical Space",
        body: "Object security demands a fundamentally different operational posture than guarding an active corporate lobby. Instead of facilitating the movement of people, the goal is controlling a dormant environment. Whether we are watching a warehouse holding high-value electronics overnight or a research facility over a long weekend, the financial objective remains the same: preserving inventory and preventing costly disruptions.\n\nLosses from theft, vandalism, or compromised materials do not just affect a single quarter's balance sheet — they derail project timelines, disrupt supply chains, and inflate insurance premiums. We replace assumptions with active observation, ensuring you have an accurate picture of your property's physical status at all times.",
      },
      {
        heading: "Holding the Line on After-Hours Traffic",
        body: "Even during off-hours, a commercial site rarely powers down completely. Our officers act as the gatekeepers for your structural boundaries. They verify credentials, log vehicle license plates, and cross-reference access requests directly against your approved operational manifests, completely removing guesswork from the equation.",
      },
      {
        heading: "Shift Reports That Read Like an Audit",
        body: "We train our personnel to observe their surroundings with the attention to detail required of an inventory clerk — verifying locked doors, identifying failed exterior lighting, checking security seals, and logging anomalies with precise timestamps and spatial coordinates.\n\nWhen a structural vulnerability is detected, the issue is not buried in middle management. Because eProtects operates with a horizontal structure, critical information escalates directly to our leadership and your facility managers.",
      },
      {
        heading: "A Clean Start for the Morning Shift",
        body: "The true test of off-hours security is how quietly it integrates with your standard business day. Before your primary workforce arrives, our personnel prepare the site, deactivate alarms according to your schedule, and compile the overnight logs — so your facility manager starts the day with a concise, factual briefing.",
      },
      {
        heading: "Identifying the Blind Spots First",
        body: "We do not deploy personnel to stand blindly by a door. Every partnership begins by actively searching for the gaps in your current setup — walking your property lines, mapping blind spots, and testing hardware on physical access points to build a tailored operational directive.",
      },
    ],
    ctaHeading: "Ready to Close Your Structural Blind Spots?",
    ctaBody:
      "Schedule a site audit with our leadership team. We will identify your structural vulnerabilities and establish a clear, accountable protective protocol for your facility.",
    seoTitle: "Premium Object Security & Asset Protection | eProtects",
    metaDescription:
      "eProtects provides analytical, data-driven object security for industrial facilities and high-value sites. Protect your bottom line with accountable perimeter control.",
    image: "/images/services/object-security.jpg",
    relatedSlugs: ["security-guarding", "mobile-patrols", "construction-site-security"],
  },
  {
    slug: "event-security",
    icon: "PartyPopper",
    navLabel: "Event Security",
    teaser:
      "Engineered crowd logistics and adaptive risk management for live events of every scale.",
    heroTitle: "Engineered Crowd Logistics and Adaptive Risk Management",
    heroLead:
      "Live events are inherently unpredictable. From sudden shifts in crowd density to unexpected delays at the gates, managing a large-scale gathering requires structural resilience. We apply the precision of international transport logistics to temporary physical spaces, ensuring your attendees move safely, your operational timeline remains intact, and your brand reputation is fiercely protected against the unexpected.",
    sections: [
      {
        heading: "The Physics of High-Volume Movement",
        body: "Moving thousands of people through a temporary footprint is an exercise in dynamic logistics. Instead of reacting to bottlenecks after they form, our teams utilize pressure-valve zoning and dynamic queue management to maintain steady ingress across general admission, VIP, press, and backstage flows — anticipating choke points before a localized delay becomes a safety hazard.",
      },
      {
        heading: "Hospitality as a Tactical Crowd-Control Asset",
        body: "At a corporate conference or a cultural festival, the personnel operating the gates are the first human interaction a guest has with your brand. A calm, respected crowd is a fundamentally safer crowd. Our officers facilitate entry, provide clear directions, and answer questions rather than barking orders — and our diverse international foundation gives our teams the cultural fluency to navigate multicultural crowds and language barriers with patience.",
      },
      {
        heading: "Quiet De-escalation Under Pressure",
        body: "When you place thousands of people in a confined space, anomalies will happen. Our personnel are selected for emotional intelligence and trained to resolve issues discreetly, stepping in calmly to isolate and neutralize disruptions without stopping the show or creating a public spectacle. Our horizontal organizational structure empowers floor supervisors to make rapid, informed decisions on the ground.",
      },
      {
        heading: "The Pre-Event Logistical Audit",
        body: "Resilience on the day of the show is built weeks in advance. Our leadership team integrates directly with your planners to secure the most vulnerable — and often overlooked — phases of an event: load-in and load-out, establishing strict vendor accountability and mapping emergency egress routes based on actual barricade placements rather than outdated drawings.",
      },
    ],
    ctaHeading: "Ready to Protect Your Event Timeline?",
    ctaBody:
      "Connect with our planning team to audit your upcoming venue layout and engineer a resilient, logistics-driven crowd management strategy.",
    seoTitle: "Premium Event Security & Crowd Logistics | eProtects",
    metaDescription:
      "Secure your event timeline and protect your brand reputation with eProtects. We apply transport logistics and active hospitality to event crowd management.",
    image: "/images/services/event-security.jpg",
    relatedSlugs: ["reception-hospitality-security", "temporary-security-solutions", "construction-site-security"],
  },
  {
    slug: "mobile-patrols",
    icon: "Car",
    navLabel: "Mobile Patrols",
    teaser:
      "Randomized, accountable security sweeps that deter threats and deliver documented proof of your property's integrity.",
    heroTitle: "Strategic Geographic Coverage and Verifiable Deterrence",
    heroLead:
      "Securing a multi-site commercial footprint or an expansive industrial park presents a distinct operational challenge: stationing a continuous guard at every door is financially impractical, but leaving the property unchecked is an open liability. Mobile patrols bridge this gap. We provide randomized, accountable security sweeps that actively deter threats and deliver documented proof of your property's integrity.",
    sections: [
      {
        heading: "The Economics of Intermittent Protection",
        body: "Most mobile patrol services fail because distance breeds complacency. We treat geographic coverage as a dynamic operation — creating the psychological illusion of a constant presence across multiple locations, optimizing your security budget without sacrificing structural oversight.",
      },
      {
        heading: "Engineered Unpredictability",
        body: "A security patrol loses its deterrent value the moment a routine is established. Our logistics team engineers patrol routes to actively disrupt timelines — arrival times are deliberately randomized, making it impossible to anticipate the patrol and serving as an effective psychological barrier against trespassing, vandalism, and theft.",
      },
      {
        heading: "Proof of Presence: The Accounting Standard",
        body: "We apply the documentation standards of an accounting audit to our patrol logs. An eProtects officer exits the vehicle and executes a predefined physical verification — testing doors, inspecting loading dock hardware, and scanning designated checkpoints. Every action generates a timestamped digital record.",
      },
      {
        heading: "Absorbing the 3:00 AM Disruptions",
        body: "When a facility alarm triggers in the middle of the night, your management team should not be forced out of bed to answer the call. Because our officers are already mobilized within your geographic sector, they transit to the triggered alarm to conduct a methodical sweep, stabilize the environment, and report the ground reality directly to your leadership.",
      },
      {
        heading: "Mapping the Geographic Strategy",
        body: "A proactive patrol strategy is established long before the first vehicle is dispatched. Our operations team physically walks your properties to identify structural blind spots and vulnerable perimeters, then constructs a customized route plan and defined digital checkpoints built specifically for the realities of your environment.",
      },
    ],
    ctaHeading: "Ready to Establish Verifiable Coverage?",
    ctaBody:
      "Contact our operations team to discuss your property locations and design a randomized, accountable patrol schedule that proves its value every night.",
    seoTitle: "Premium Mobile Security Patrols & Alarm Response | eProtects",
    metaDescription:
      "eProtects provides strategic mobile security patrols and rapid alarm response. Protect your commercial properties with unpredictable, verifiable geographic coverage.",
    image: "/images/services/mobile-patrols.jpg",
    relatedSlugs: ["security-guarding", "object-security", "construction-site-security"],
  },
  {
    slug: "construction-site-security",
    icon: "HardHat",
    navLabel: "Construction Site Security",
    teaser:
      "Rugged asset protection and timeline preservation for active, ever-changing job sites.",
    heroTitle: "Rugged Asset Protection and Timeline Preservation",
    heroLead:
      "A commercial build is a high-value, inherently chaotic footprint. We shield your project timeline and protect your raw materials by bringing the operational discipline of premium manufacturing to the raw terrain of the job site. From managing the morning contractor rush to securing vulnerable perimeters in the dark, our proactive presence holds the line so your crews can execute the work.",
    sections: [
      {
        heading: "The Financial Reality of a Breached Site",
        body: "In commercial construction, security is a direct extension of project management. The true damage from theft or tampering is measured in stalled subsequent crews, idle labor costs, blown handover deadlines, and skyrocketing insurance premiums. We deploy disciplined personnel to establish strict structural control over the mud and chaos, isolating your assets from external threats and mitigating internal shrinkage.",
      },
      {
        heading: "Controlling the Morning Rush",
        body: "A typical job site experiences a massive, rotating influx of labor every morning. We apply our logistics background directly to your front gates using daily approved contractor lists and digital access manifests — processing authorized crews without creating a bottleneck while holding unscheduled arrivals at the fence line until site management clears them.",
      },
      {
        heading: "Holding the Line in the Dark",
        body: "When the daily crews clock out, millions of dollars in tools and materials are left exposed in an environment that physically shifts every single day. During off-hours, our personnel execute active patrols across the footprint, checking temporary fencing and securing equipment staging areas, trained to navigate changing, unlit conditions safely.",
      },
      {
        heading: "The Second Set of Eyes on Site Liability",
        body: "Our officers also serve as an observant extension of your site management team, trained to look for operational anomalies with an auditor's attention to detail — identifying unsecured trenches, compromised scaffolding, or a heavy equipment gate left unchained, and reporting it directly to site leadership during the morning briefing.",
      },
      {
        heading: "Adapting to the Build Cycle",
        body: "A construction footprint is not a static building — it evolves weekly. Our operations team works closely with your general contractors to map the initial perimeter, define access protocols, and adjust patrol routes and checkpoints as the physical reality of the site changes.",
      },
    ],
    ctaHeading: "Ready to Lock Down the Footprint?",
    ctaBody:
      "Contact our operations team to establish strict access control and secure your perimeter before the copper, custom materials, and heavy plant machinery arrive on site.",
    seoTitle: "Premium Construction Site Security Services | eProtects",
    metaDescription:
      "Protect your project timeline and raw materials with eProtects. We provide rugged, logistics-driven construction site security and strict access control.",
    image: "/images/services/construction-site-security.jpg",
    relatedSlugs: ["object-security", "mobile-patrols", "security-guarding"],
  },
  {
    slug: "reception-hospitality-security",
    icon: "ConciergeBell",
    navLabel: "Reception & Hospitality Security",
    teaser:
      "Strict access control delivered as exceptional, concierge-level service for premium front-of-house environments.",
    heroTitle: "The Velvet Rope Approach to Front-of-House Protection",
    heroLead:
      "In premium corporate environments, luxury residences, and high-end hotels, the reception desk is the most critical interaction point of the property. We provide a refined alternative to visible guarding: strict access control delivered as exceptional, concierge-level service. We protect your physical space, safeguard your high-level relationships, and ensure your front-of-house aesthetic remains polished and welcoming.",
    sections: [
      {
        heading: "Protecting the Front-of-House Aesthetic",
        body: "The physical perimeter must be secured, but the security apparatus cannot degrade the curated environment you have built. Before deployment, our operations team evaluates the cultural tone of your property, and our officers adopt your specific wardrobe standards, grooming expectations, and internal communication protocols — operating as brand ambassadors rather than visible guards.",
      },
      {
        heading: "The Logistics of Luxury",
        body: "Beneath the polished presentation, our personnel operate with a highly analytical mindset. Managing the schedules of executive board members, coordinating secure arrivals, and filtering access across multiple VIP tiers requires intense coordination — our officers track authorized access manifests and maintain verifiable oversight of the space, replacing guesswork with preparation.",
      },
      {
        heading: "High-Stakes Emotional Intelligence",
        body: "In front-facing environments, the ability to read a room prevents minor misunderstandings from escalating into public spectacles. Our personnel rely on advanced emotional intelligence to intercept and redirect unauthorized individuals, manage sudden influxes of guests, and de-escalate frustration — all without raising the volume of the room.",
      },
      {
        heading: "A Cosmopolitan Baseline for Global Operations",
        body: "Premium properties attract a global clientele. The foundation of eProtects is built on a diverse international journey spanning Ghana and Belgium, giving our reception personnel the cultural fluency to navigate multicultural nuances and communicate with patience across language barriers.",
      },
      {
        heading: "Agile Problem-Solving at the Threshold",
        body: "Friction at the front desk is a business risk. eProtects operates with a flat organizational structure, empowering our reception personnel to make intelligent, rapid decisions on the ground rather than waiting for a distant regional manager to respond.",
      },
    ],
    ctaHeading: "Ready to Align Your Security with Your Brand?",
    ctaBody:
      "Schedule a conversation with our leadership team to discuss your front-of-house aesthetic and establish a security presence that elevates your guest experience.",
    seoTitle: "Premium Reception & Hospitality Security Services | eProtects",
    metaDescription:
      "Elevate your front-of-house experience with eProtects. We provide concierge-level reception security and strict access control for luxury environments.",
    image: "/images/services/reception-hospitality-security.jpg",
    relatedSlugs: ["corporate-security", "event-security", "security-guarding"],
  },
  {
    slug: "corporate-security",
    icon: "Building2",
    navLabel: "Corporate Security",
    teaser:
      "Discreet, analytical protection for executive leadership and enterprise continuity.",
    heroTitle: "Protecting Executive Leadership and Enterprise Continuity",
    heroLead:
      "A physical vulnerability within a global enterprise immediately becomes a financial and reputational liability. We provide discreet, highly analytical corporate security designed to protect your executive team and insulate your core operations from external threats and internal friction. We manage the physical risks so your leadership can govern without interruption.",
    sections: [
      {
        heading: "Treating Vulnerability as a Measurable Liability",
        body: "Security at the corporate level cannot rely on generic guarding templates. Before we assign personnel to your executive team or corporate campus, our leadership conducts a rigorous structural audit of your physical exposure — mapping C-suite travel patterns, evaluating off-site retreat protocols, and identifying structural gaps in your corporate campus.",
      },
      {
        heading: "Executive Protection and Cultural Intelligence",
        body: "Our close protection officers operate with quiet authority, blending into the executive environment without drawing unnecessary public attention. Rooted in a diverse international background spanning Ghana and Belgium, our teams possess the geopolitical awareness and cultural fluency required to protect global leaders across multinational environments.",
      },
      {
        heading: "Securing High-Stakes Corporate Transitions",
        body: "We deploy specialized personnel to manage the physical realities of high-stakes corporate transitions — securing the perimeter during hostile terminations, protecting sensitive assets during facility closures, and maintaining strict confidentiality during off-site merger negotiations.",
      },
      {
        heading: "Eliminating Bureaucracy in Threat Management",
        body: "Because eProtects operates with a horizontal organizational structure, we eliminate the administrative bottlenecks that delay critical action. Our ground-level supervisors communicate directly with our executive leadership and your internal security directors, ensuring rapid decision-making based on immediate, ground-level realities.",
      },
    ],
    ctaHeading: "Request a Strategic Corporate Audit",
    ctaBody:
      "Connect with our leadership team to audit your enterprise vulnerabilities and establish a resilient, discreet security framework for your executive board.",
    seoTitle: "Premium Corporate Security & Executive Protection | eProtects",
    metaDescription:
      "eProtects provides discreet, analytical corporate security and executive protection. Protect your business continuity and leadership with strategic risk mitigation.",
    image: "/images/services/corporate-security.jpg",
    relatedSlugs: ["reception-hospitality-security", "object-security", "event-security"],
  },
  {
    slug: "temporary-security-solutions",
    icon: "Siren",
    navLabel: "Temporary Security Solutions",
    teaser:
      "Rapid dispatch to stabilize disrupted environments after a breach, failure, or unexpected hazard.",
    heroTitle: "Rapid Dispatch for Unforeseen Vulnerabilities",
    heroLead:
      "A sudden physical exposure leaves your assets, data, and personnel at risk. We deploy adaptable security professionals to stabilize disrupted environments, restoring logistical control after a system failure, perimeter breach, or unexpected hazard. By acting decisively, we protect your footprint until permanent structural integrity is restored.",
    sections: [
      {
        heading: "Structural Control in a Crisis",
        body: "A compromised facility requires decisive intervention rather than a long-term strategy review. The personnel dispatched to an exposed site must interpret the environment and establish control without a guided tour or a polished onboarding phase — securing the perimeter and preventing further exposure so your organization can focus on recovery.",
      },
      {
        heading: "Eliminating Bureaucracy to Accelerate Dispatch",
        body: "Administrative delays are severe liabilities during an active exposure. Because eProtects operates with a flat, horizontal organizational structure, you communicate directly with leadership capable of making operational decisions on the spot — allocating personnel and putting teams in transit based on the ground reality.",
      },
      {
        heading: "Applying Discipline Without a Blueprint",
        body: "We dispatch adaptable problem-solvers who rely on analytical observation and sound judgment. Upon arrival, our officers seek out on-site management for a concise briefing, assess the physical gaps, and establish a hard boundary — whether that means securing a shattered entrance or conducting a documented overnight fire-watch.",
      },
      {
        heading: "Anchoring the Environment with Calm Authority",
        body: "The eProtects hospitality paradigm remains active even during rapid-response deployments. Our personnel project a calm, grounded presence, directing traffic away from hazards and answering questions from confused staff with patience — establishing authority through clear communication rather than intimidation.",
      },
      {
        heading: "The Exit Strategy and Intelligence Handover",
        body: "We deploy specifically to bridge the gap between a sudden vulnerability and a permanent structural repair. Before withdrawing, our personnel conduct a thorough intelligence handover, briefing your facility managers on exactly what occurred and leaving your facility secure, accounted for, and fully restored to your internal control.",
      },
    ],
    ctaHeading: "Close Your Physical Vulnerability Today",
    ctaBody:
      "Connect with our emergency dispatch to secure your exposed facility. We will assess your ground reality and put adaptable, disciplined personnel in transit to close the gap.",
    seoTitle: "Temporary Security Solutions & Rapid Dispatch | eProtects",
    metaDescription:
      "eProtects provides rapid dispatch temporary security to stabilize unforeseen vulnerabilities. Secure your compromised facility with disciplined, adaptable personnel.",
    image: "/images/services/temporary-security-solutions.jpg",
    relatedSlugs: ["mobile-patrols", "security-guarding", "object-security"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
