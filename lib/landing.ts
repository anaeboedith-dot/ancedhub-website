import type { PhotoId } from "./photos";

/**
 * Dedicated service and industry pages. Each page targets one search intent:
 * the direct term people type (in `title` and `h1`) and the related questions they ask (in `faqs`).
 * Plain language only. No prices, no invented results, no client names.
 */

export type Faq = { q: string; a: string };
type Photo = { id: PhotoId; position?: string };

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  photo?: Photo;
  why: { title: string; body: string };
  includes: { t: string; d: string }[];
  outcomes: string[];
  tools?: string;
  faqs: Faq[];
  related: string[];
  industries: string[];
  demo?: { label: string; href: string };
};

export type IndustryPage = {
  slug: string;
  name: string;
  /** Plural noun for the businesses, used in headings, e.g. "estate agents". */
  who: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  photo?: Photo;
  pains: string[];
  automations: { t: string; d: string }[];
  day: { time: string; t: string }[];
  faqs: Faq[];
  services: string[];
  demo?: { label: string; href: string };
};

/** The same four steps apply to every project. */
export const HOW_WE_WORK = [
  { t: "A free 30-minute call", d: "We look at how your business runs today and find the task that costs you the most time or money." },
  { t: "A plan and a fixed price", d: "You get a short plan showing exactly what will be built, which tools it uses and the price, before any work starts." },
  { t: "Built and tested on sample data", d: "We build the system and test every step with sample customers, so nothing reaches a real customer until it works." },
  { t: "Live, with your team trained", d: "We switch it on, train each person for their role and stay with you while the first real customers come through." },
];

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "business-process-automation",
    name: "Business process automation",
    title: "Business Process Automation Services",
    description: "Business process automation for growing businesses. We automate enquiries, bookings, reminders, documents, payments and reports with the tools you already use.",
    h1: "Business process automation that takes repetitive work off your team.",
    lead: "If your team spends hours each day copying details between apps, sending the same messages and chasing the same updates, we build systems that do that work for them. Your customers notice faster replies. Your team gets their time back for the work that needs a person.",
    photo: { id: "frontDesk", position: "50% 30%" },
    why: {
      title: "What business process automation means in practice",
      body: "A business process is any task your team repeats the same way: answering an enquiry, confirming a booking, sending an invoice, asking for a missing document. Automation means a system does those steps for you, in the right order and at the right time, and only hands over to a person when a decision is needed. We connect the tools you already pay for, such as WhatsApp, email, Google Sheets, your calendar and your accounting or CRM software, so there is no big new system for your team to learn.",
    },
    includes: [
      { t: "Enquiries answered and assigned", d: "Every message from WhatsApp, email and your website lands in one place, gets a quick reply and is given to a named person." },
      { t: "Bookings and reminders", d: "Customers book into real free times and get reminders before they are due, so fewer people forget to turn up." },
      { t: "Document collection", d: "Customers are asked for what is missing and reminded until the file is complete, with a clear view of what has arrived." },
      { t: "Invoices and payment follow-up", d: "Invoices and reminders go out on schedule, and you can see who has paid without opening a spreadsheet." },
      { t: "Data moved between your apps", d: "Details typed once flow into your CRM, sheets and accounting software, so nobody copies them by hand." },
      { t: "A daily summary for the owner", d: "One short report each morning showing what came in, what was handled and what still needs you." },
    ],
    outcomes: [
      "Hours of copying, typing and chasing taken off your team every week.",
      "Customers get a reply in minutes, including at night and on weekends.",
      "Fewer mistakes, because details are entered once and reused.",
      "You can see the state of the business without asking anyone.",
    ],
    tools: "WhatsApp Business, Gmail and Outlook, Google Sheets and Calendar, Zoho, HubSpot, Shopify, n8n and Zapier.",
    faqs: [
      { q: "Which business processes should I automate first?", a: "Start with the task your team repeats most often and that costs you money when it goes wrong, usually replying to enquiries, booking appointments or chasing payments. On the free call we look at how your business runs and point to the one process that will save the most time." },
      { q: "Do I need to change the software I already use?", a: "Usually not. We connect the tools you already have, such as WhatsApp, email, Google Sheets and your CRM. If a tool is missing, we recommend the simplest option and set it up for you." },
      { q: "How long does it take to automate a process?", a: "A single process, such as enquiry replies or appointment reminders, typically takes one to three weeks from the plan to going live, including testing and training. Larger projects are split into stages so you see results early." },
      { q: "How much does business automation cost?", a: "It depends on how many steps and tools are involved. After the free call you get a fixed price for the work, so you know the full cost before anything starts. We do not publish a price list because every business is set up differently." },
      { q: "Will automation replace my staff?", a: "No. It takes the repetitive part of their day off them, so they can spend more time on customers and work that needs judgement. Most clients use the time saved to grow without hiring extra admin help." },
    ],
    related: ["whatsapp-automation", "appointment-booking-automation", "business-process-optimization"],
    industries: ["clinics", "professional-services", "facility-management"],
    demo: { label: "Watch the front desk system working", href: "/demos" },
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp automation",
    title: "WhatsApp Business Automation and Chatbots",
    description: "WhatsApp automation for businesses: instant replies, bookings, reminders and follow-up on the official WhatsApp Business Platform, with your team in control.",
    h1: "WhatsApp automation that replies, books and follows up for you.",
    lead: "Your customers already message you on WhatsApp. We set up your business number on the official WhatsApp Business Platform so every message gets a quick, accurate reply, appointments are booked in the chat and reminders go out on time. When a customer needs a person, the chat goes straight to the right member of your team.",
    photo: { id: "dentalWide", position: "40% 40%" },
    why: {
      title: "Why WhatsApp is worth automating",
      body: "For many businesses WhatsApp is now the busiest front door, and it is the hardest to keep up with. Messages arrive at night, the same questions come in all day and replies depend on whoever has the phone. An automated WhatsApp assistant answers with your approved information, collects the details you need, offers real booking times and keeps a record of every conversation, while your team stays in control of anything that needs judgement.",
    },
    includes: [
      { t: "Instant replies to common questions", d: "Prices, opening hours, locations and services answered straight away, using only information you approve." },
      { t: "Booking inside the chat", d: "Customers choose from real free times and get a confirmation without anyone typing it out." },
      { t: "Reminders with confirm and reschedule buttons", d: "A reminder before each appointment that the customer answers with one tap." },
      { t: "Hand-over to a person", d: "When a customer asks for a person or a question needs judgement, the chat goes to the right team member with the history attached." },
      { t: "Follow-up messages", d: "Approved messages for missed appointments, quotes not yet accepted and customers due to come back." },
      { t: "A record of every conversation", d: "Each chat is logged with the customer's details, so nothing depends on one person's phone." },
    ],
    outcomes: [
      "Customers get an answer in seconds, at any hour.",
      "Fewer missed appointments, thanks to one-tap reminders.",
      "Your team handles only the chats that need a person.",
      "Every enquiry is recorded and followed up.",
    ],
    tools: "The official WhatsApp Business Platform (Cloud API), your calendar, Google Sheets or your CRM, and n8n.",
    faqs: [
      { q: "Do I need the WhatsApp Business API for automation?", a: "For automated replies, bookings and reminders at scale, yes. We set up your number on the official WhatsApp Business Platform, which Meta provides for businesses. It can sit alongside the WhatsApp Business app on a different number if you want to keep chatting from your phone." },
      { q: "Will customers know they are talking to an automated assistant?", a: "Yes. We set it up to say so clearly, and to hand over to a person whenever the customer asks or the question needs one. Being upfront builds trust and follows WhatsApp's rules." },
      { q: "Can the WhatsApp assistant answer in more than one language?", a: "Yes, it can reply in the languages your customers use. We test every answer with you before it goes live, so nothing goes out that you have not approved." },
      { q: "Is it allowed to send reminders and follow-ups on WhatsApp?", a: "Yes, as long as the customer has agreed to hear from you and the message uses a template approved by WhatsApp. We prepare and submit these templates for you." },
      { q: "What does WhatsApp automation cost to run?", a: "WhatsApp charges per conversation for some message types, and the amount depends on your country and volume. We explain the running costs on the free call, and you pay WhatsApp directly from your own account, so there is no markup." },
    ],
    related: ["appointment-booking-automation", "lead-follow-up-automation", "ai-automation"],
    industries: ["clinics", "spas-and-salons", "real-estate"],
    demo: { label: "Watch the WhatsApp demos", href: "/demos" },
  },
  {
    slug: "appointment-booking-automation",
    name: "Appointment booking and reminders",
    title: "Appointment Booking and Reminder Automation",
    description: "Automated appointment booking and reminders by WhatsApp, email and SMS. Customers book real free times, confirm with one tap and no-shows drop.",
    h1: "Appointment booking and reminders that run on their own.",
    lead: "Customers book into times when you are actually free, get a reminder before the visit and can confirm or move it with one tap. Missed appointments are followed up and rebooked, and your team stops spending the day on the phone confirming tomorrow's diary.",
    photo: { id: "clinic", position: "50% 28%" },
    why: {
      title: "Why bookings are worth automating",
      body: "Every empty slot is income you cannot get back, and most no-shows are people who simply forgot. Manual booking also creates double bookings and long phone calls to find a time that works. An automated booking system reads your real availability, sends the right reminder at the right time and frees the slot quickly when someone cancels, so it can be offered to someone else.",
    },
    includes: [
      { t: "Online booking from your website or WhatsApp", d: "Customers see only the times you are free and book in a few taps." },
      { t: "Reminders that ask for a reply", d: "A reminder the day before and on the day, with buttons to confirm or reschedule." },
      { t: "Missed appointment follow-up", d: "Anyone who does not arrive gets a polite message offering a new time." },
      { t: "Waiting list and cancellations", d: "Freed slots are offered to people waiting for an earlier time." },
      { t: "Rebooking reminders", d: "Customers due for their next visit are invited back at the right moment." },
      { t: "Your diary in one place", d: "Bookings land in your calendar or booking software, with no double entry." },
    ],
    outcomes: [
      "Fewer no-shows and fewer empty slots.",
      "No more double bookings.",
      "Less time on the phone confirming appointments.",
      "More repeat visits from customers invited back on time.",
    ],
    tools: "Google Calendar, Outlook, Zoho Bookings or your existing booking software, WhatsApp and email.",
    faqs: [
      { q: "How do automated appointment reminders reduce no-shows?", a: "Most no-shows happen because people forget or cannot easily reschedule. A reminder that arrives at the right time, with one-tap buttons to confirm or move the appointment, fixes both. Slots freed by cancellations can then be offered to other customers." },
      { q: "Can reminders go by WhatsApp, SMS and email?", a: "Yes. We use the channel your customers answer most, usually WhatsApp, with email or SMS as a backup for customers who prefer it." },
      { q: "Will this work with the booking system I already have?", a: "Often, yes. Many booking and calendar tools can be connected. If yours cannot, we recommend a simple option and move your existing appointments across." },
      { q: "Can customers book outside opening hours?", a: "Yes. Customers can book at any time into the slots you make available, and the confirmation goes out straight away." },
    ],
    related: ["whatsapp-automation", "business-process-automation", "lead-follow-up-automation"],
    industries: ["clinics", "spas-and-salons", "gyms"],
    demo: { label: "Watch the clinic booking demo", href: "/demos" },
  },
  {
    slug: "lead-follow-up-automation",
    name: "Lead follow-up automation",
    title: "Lead Follow-Up Automation",
    description: "Lead follow-up automation that replies to every new enquiry within minutes, asks a few qualifying questions and books a call, then follows up until they answer.",
    h1: "Lead follow-up that answers every enquiry while it is still warm.",
    lead: "The business that replies first usually wins the customer. We set up a system that greets every new enquiry within minutes, day or night, asks a few simple questions, books a call in the customer's own time zone and follows up politely until they reply.",
    photo: { id: "boutiqueWide", position: "62% 45%" },
    why: {
      title: "Why slow follow-up loses customers",
      body: "People who enquire are often contacting several businesses at once. If your reply arrives the next morning, they may have already chosen someone else. Leads also go cold when nobody is sure who should follow up. Automated follow-up makes the first reply instant, keeps every lead in one list with a clear next step and makes sure nobody is forgotten after the first message.",
    },
    includes: [
      { t: "An instant first reply", d: "Every enquiry from your website, WhatsApp, email or social media gets a reply within minutes." },
      { t: "A few qualifying questions", d: "Simple questions that tell you what the customer needs, their budget range and when they want to start." },
      { t: "A call booked automatically", d: "Customers pick a time that suits them, shown in their own time zone." },
      { t: "Polite follow-up", d: "A short series of reminders for leads who go quiet, stopping as soon as they reply." },
      { t: "One list of every lead", d: "All enquiries in one place, with the source, status and next step for each." },
      { t: "Alerts for hot leads", d: "Your team is told straight away when a lead is ready to talk." },
    ],
    outcomes: [
      "Every new lead contacted the same day, usually within minutes.",
      "More booked calls from the enquiries you already get.",
      "No leads lost between team members.",
      "A clear view of where your enquiries come from.",
    ],
    tools: "Your website forms, WhatsApp, Gmail or Outlook, Google Sheets, Zoho CRM or HubSpot, and your calendar.",
    faqs: [
      { q: "How fast should I reply to a new lead?", a: "As fast as possible, ideally within minutes. People often contact several businesses at once, and the first useful reply tends to win. Automation lets you reply instantly at any hour without someone watching the inbox." },
      { q: "Will automated follow-up feel robotic to customers?", a: "Not if it is written well. We write the messages with you in your own tone, keep them short and helpful, and stop the sequence as soon as the customer replies so a person can take over." },
      { q: "Do I need a CRM for lead follow-up?", a: "Not necessarily. A well-structured Google Sheet works for many small businesses. If you already use a CRM such as Zoho CRM or HubSpot, we connect to it." },
      { q: "Can it follow up leads from social media ads?", a: "Yes. Leads from Facebook and Instagram lead forms, your website and WhatsApp can all feed the same follow-up system." },
    ],
    related: ["whatsapp-automation", "ai-automation", "business-process-automation"],
    industries: ["real-estate", "professional-services", "recruitment-agencies"],
    demo: { label: "Watch the lead follow-up demo", href: "/demos" },
  },
  {
    slug: "ai-automation",
    name: "AI automation",
    title: "AI Automation for Small and Growing Businesses",
    description: "Practical AI automation for business: AI that reads enquiries and documents, drafts replies from your approved information and sorts work for your team.",
    h1: "AI automation that does useful work, with your team in control.",
    lead: "We use AI where it genuinely saves time: reading messages and documents, sorting requests, drafting replies from information you have approved and summarizing what happened each day. Every system is tested before it goes live, and a person stays in charge of anything that needs judgement.",
    photo: { id: "recruiter", position: "60% 40%" },
    why: {
      title: "Where AI helps, and where it should not",
      body: "AI is good at reading and sorting: understanding what a customer is asking, pulling details out of a document, deciding which team member a request belongs to and writing a first draft. It should not invent prices, make promises or decide things that carry risk. We design every AI step with clear limits, so it only answers from information you provide and passes anything uncertain to a person.",
    },
    includes: [
      { t: "An AI assistant for enquiries", d: "Understands what customers ask on WhatsApp, email or your website and answers from your approved information." },
      { t: "Document reading", d: "Pulls names, dates, amounts and missing items out of forms, CVs, invoices and shipping documents." },
      { t: "Smart sorting", d: "Reads each request and sends it to the right person or queue, with a short summary." },
      { t: "Draft replies for your team", d: "Prepares a reply for a person to check and send, saving typing on routine answers." },
      { t: "Daily summaries", d: "Turns the day's messages and activity into a short report you can read in a minute." },
      { t: "Clear limits and hand-over", d: "Rules that stop the AI from guessing, with anything uncertain passed to a person." },
    ],
    outcomes: [
      "Routine reading, sorting and typing taken off your team.",
      "Faster replies without lowering accuracy.",
      "Information pulled from documents without manual data entry.",
      "AI you can trust, because it only uses what you approve.",
    ],
    tools: "OpenAI and Anthropic models, n8n, WhatsApp, email, Google Workspace and your CRM.",
    faqs: [
      { q: "How can a small business use AI automation?", a: "The most useful places are usually answering common customer questions, reading documents and forms, sorting incoming requests and writing daily summaries. These save hours of routine work without asking AI to make risky decisions." },
      { q: "Will the AI make things up?", a: "We design it not to. The assistant answers only from information you approve, such as your services, prices and policies, and passes anything it is unsure about to a person. Every answer path is tested before going live." },
      { q: "Is our data safe when we use AI?", a: "We use business AI services that do not train on your data, keep customer information in your own accounts and give each person only the access they need. We also explain on the free call what data each step uses." },
      { q: "Do we need technical staff to run it?", a: "No. We build, test and maintain the system, and train your team to use it. Day to day, your team simply works with the requests and drafts it prepares." },
    ],
    related: ["whatsapp-automation", "business-process-automation", "lead-follow-up-automation"],
    industries: ["recruitment-agencies", "logistics", "professional-services"],
  },
  {
    slug: "digital-transformation",
    name: "Digital transformation",
    title: "Digital Transformation for Small and Growing Businesses",
    description: "Digital transformation for growing businesses: move from paper, spreadsheets and scattered chats to simple systems your team uses, one process at a time.",
    h1: "Digital transformation, one process at a time.",
    lead: "If your business still runs on paper forms, scattered spreadsheets and messages on personal phones, we help you move to simple digital systems that your team actually uses. We start with the process that costs you the most, prove the result and build from there.",
    photo: { id: "trainingWide", position: "55% 45%" },
    why: {
      title: "What digital transformation means for a growing business",
      body: "For a small or medium business, digital transformation is not a big expensive project. It means replacing the manual steps that slow you down with tools that keep information in one place, reply to customers on time and show you what is happening without asking around. Done one process at a time, it costs less, disrupts less and pays for itself sooner.",
    },
    includes: [
      { t: "A review of how work gets done today", d: "We map how enquiries, bookings, jobs, documents and payments move through your business." },
      { t: "A step-by-step plan", d: "A short plan that puts the processes in order, starting with the one that loses you the most time or money." },
      { t: "The right tools, set up properly", d: "Software chosen to fit your business and budget, set up around how you work." },
      { t: "Records moved across", d: "Customer lists, stock, jobs and documents moved from spreadsheets and paper into the new system." },
      { t: "Automation of the repetitive steps", d: "Replies, reminders, follow-ups and reports that run on their own." },
      { t: "Training until it sticks", d: "Hands-on training for each role, so the new way of working actually replaces the old one." },
    ],
    outcomes: [
      "Information in one place instead of on paper and personal phones.",
      "A business that runs the same way whoever is on shift.",
      "Owners who can see the numbers without chasing them.",
      "Room to grow without adding admin staff at the same pace.",
    ],
    faqs: [
      { q: "Where should a small business start with digital transformation?", a: "Start with the process that hurts most, usually customer enquiries, bookings or getting paid. Fixing one process well shows results within weeks and builds your team's confidence for the next step." },
      { q: "Is digital transformation expensive?", a: "It does not have to be. We use tools you already have wherever possible and only add what you need. Working one process at a time also spreads the cost, and each step is priced up front." },
      { q: "How do we get our team to use new systems?", a: "By setting the system up around how they already work and training each person for their own role. We also stay involved during the first weeks, which is when most new systems are abandoned." },
      { q: "Do you work with businesses outside Qatar and Nigeria?", a: "Yes. We work remotely with businesses worldwide, with calls arranged in your time zone." },
    ],
    related: ["business-process-optimization", "software-setup-and-training", "business-process-automation"],
    industries: ["facility-management", "logistics", "retail-and-online-stores"],
  },
  {
    slug: "business-process-optimization",
    name: "Business process optimization",
    title: "Business Process Optimization and Process Mapping",
    description: "Business process optimization for growing businesses: we map how work really flows, remove the delays and double handling, then automate what is left.",
    h1: "Business process optimization that finds where your time and money go.",
    lead: "Before anything is automated, it pays to fix the process itself. We map how work really moves through your business, find the delays, the double handling and the steps nobody owns, and redesign the flow so it is simpler. Then we automate the parts that repeat.",
    photo: { id: "process", position: "50% 30%" },
    why: {
      title: "Why optimize before you automate",
      body: "Automating a messy process only makes the mess happen faster. Most delays come from a handful of causes: information typed twice, unclear ownership, approvals that wait in someone's inbox and customers asked for the same thing more than once. Mapping the process step by step makes these visible, so the fix is often simpler and cheaper than expected.",
    },
    includes: [
      { t: "A process map", d: "A clear picture of each step, who does it, which tool it uses and how long it takes." },
      { t: "The bottlenecks, named", d: "Where work waits, where it is done twice and where it gets lost between people." },
      { t: "A simpler design", d: "The redesigned process with fewer steps, clear owners and the right checks in the right places." },
      { t: "An automation plan", d: "Which steps should be automated, in what order and what each will save." },
      { t: "Clear measures", d: "Simple numbers to track, such as reply time, jobs completed and payments collected on time." },
      { t: "Help putting it in place", d: "We set up the new process and train your team, rather than leaving you with a report." },
    ],
    outcomes: [
      "Fewer steps and fewer handovers in your core processes.",
      "Clear ownership, so work stops waiting on unclear responsibility.",
      "Automation built on a process that already works.",
      "Numbers that show whether things are improving.",
    ],
    faqs: [
      { q: "What is business process optimization?", a: "It means looking closely at how a piece of work gets done, such as handling an enquiry or completing a job, and removing the steps that waste time, cause mistakes or leave customers waiting. The result is a simpler process that is easier to run and to automate." },
      { q: "What is process mapping?", a: "Process mapping is drawing out every step of a process, who does it and which tool is used. It makes delays and duplicate work visible, so you can fix the real cause instead of guessing." },
      { q: "How long does a process review take?", a: "For one core process, the mapping and redesign usually takes a few days, mostly short conversations with the people who do the work. We keep it practical and focused on changes you can make quickly." },
      { q: "Do we have to automate after the review?", a: "No. Some improvements need no automation at all. We recommend automation only where it clearly saves time or money, and you decide what goes ahead." },
    ],
    related: ["business-process-automation", "digital-transformation", "software-setup-and-training"],
    industries: ["facility-management", "logistics", "professional-services"],
  },
  {
    slug: "software-setup-and-training",
    name: "Software setup and team training",
    title: "Business Software Setup and Team Training",
    description: "Business software setup and team training: we choose the right tools, set them up around how you work, move your records across and train each person.",
    h1: "Business software set up properly, with your team trained to use it.",
    lead: "New software often fails because it was never set up around how the business works, or nobody showed the team how to use it. We help you choose the right tools, configure them for your processes, move your existing records across and train every person until they are confident.",
    photo: { id: "trainingWide", position: "55% 45%" },
    why: {
      title: "Why software projects stall, and how we prevent it",
      body: "Most businesses already pay for software that is only half used. The usual reasons are a setup that does not match how the team works, old records left behind in spreadsheets and training that was a single rushed session. We start with your processes, set the software up to match them, bring your data with you and train each role on the tasks they actually do.",
    },
    includes: [
      { t: "Help choosing the right tools", d: "Honest advice on which software fits your size, budget and way of working, including whether you need anything new at all." },
      { t: "Setup around your processes", d: "Fields, stages, permissions and automations configured to match how your business runs." },
      { t: "Records moved across", d: "Customers, contacts, products and history moved from spreadsheets or old systems, checked for accuracy." },
      { t: "Connections to your other tools", d: "Your email, WhatsApp, website forms and accounting software linked so information flows between them." },
      { t: "Role-based training", d: "Hands-on sessions for each role, with short guides your team can come back to." },
      { t: "Support after go-live", d: "We stay with you through the first weeks to answer questions and adjust the setup." },
    ],
    outcomes: [
      "Software your team uses every day, not just pays for.",
      "Clean records in one place, with no spreadsheet copies.",
      "New staff trained faster with clear guides.",
      "Reports you can trust because the data is complete.",
    ],
    tools: "Zoho One, Zoho CRM, Zoho Desk, Freshdesk, HubSpot, Shopify and Google Workspace.",
    faqs: [
      { q: "Which business software do you set up?", a: "We work most with Zoho (including Zoho CRM, Zoho Desk and Zoho One), Freshdesk, HubSpot, Shopify and Google Workspace. We recommend what fits your business, and if nothing on the market fits, we can build something simple for you." },
      { q: "Can you train our team on software we already have?", a: "Yes. We often start by checking how the software is set up, fixing what gets in the way, then training each person on the tasks they do every day." },
      { q: "Will we lose our existing data when we switch?", a: "No. We move your records across, check them against the originals and keep the old files until you are happy that everything is in place." },
      { q: "How long does software setup take?", a: "A focused setup for one team, such as a helpdesk or a CRM, typically takes two to four weeks including data migration and training. Larger setups are done in stages." },
    ],
    related: ["helpdesk-setup", "digital-transformation", "business-process-automation"],
    industries: ["professional-services", "facility-management", "retail-and-online-stores"],
  },
  {
    slug: "helpdesk-setup",
    name: "Helpdesk setup",
    title: "Helpdesk Setup for Freshdesk and Zoho Desk",
    description: "Helpdesk setup on Freshdesk and Zoho Desk: one inbox for email, WhatsApp and web, tickets routed to the right person, saved replies and clear reports.",
    h1: "A helpdesk that puts every customer message in one place.",
    lead: "When customer messages are spread across personal inboxes and phones, some are answered twice and some never. We set up a helpdesk on Freshdesk or Zoho Desk where every message becomes a ticket with an owner, a deadline and a full history, then train your team to run it.",
    photo: { id: "frontDesk", position: "50% 30%" },
    why: {
      title: "What a properly set up helpdesk changes",
      body: "A helpdesk turns scattered messages into an organized queue. Each request is assigned to the right person, common questions are answered with saved replies, overdue tickets are flagged and managers can see response times at a glance. The difference between a helpdesk that works and one that is ignored is almost always the setup and the training.",
    },
    includes: [
      { t: "All channels in one inbox", d: "Email, WhatsApp, website forms and social messages arriving as tickets in one place." },
      { t: "Automatic routing", d: "Tickets sent to the right team or person based on topic, customer or language." },
      { t: "Saved replies and a help centre", d: "Approved answers for common questions, and self-help articles customers can read themselves." },
      { t: "Response time targets", d: "Clear targets with alerts when a ticket is about to run late." },
      { t: "Reports for managers", d: "Volume, response times and satisfaction, without building spreadsheets." },
      { t: "Team training", d: "Role-based sessions for agents and managers, plus short reference guides." },
    ],
    outcomes: [
      "No customer message lost in a personal inbox.",
      "Faster, more consistent replies.",
      "Managers can see workload and response times at a glance.",
      "New team members productive sooner.",
    ],
    tools: "Freshdesk and Zoho Desk, connected to email, WhatsApp and your website.",
    faqs: [
      { q: "Should we use Freshdesk or Zoho Desk?", a: "Both are strong. Zoho Desk often suits businesses already using other Zoho apps, while Freshdesk is quick to start with and easy for new teams. We recommend one after looking at your channels, team size and budget." },
      { q: "Can WhatsApp messages go into the helpdesk?", a: "Yes. WhatsApp conversations can arrive as tickets alongside email and website messages, so your team works from one queue." },
      { q: "How long does a helpdesk setup take?", a: "Most helpdesk setups take one to three weeks, including channel connections, routing rules, saved replies and training." },
      { q: "Do you help with an existing helpdesk that is not working well?", a: "Yes. We review the current setup, fix routing, rules and reports, clean up old tickets and retrain the team." },
    ],
    related: ["software-setup-and-training", "whatsapp-automation", "ai-automation"],
    industries: ["retail-and-online-stores", "logistics", "professional-services"],
  },
  {
    slug: "online-store-setup",
    name: "Online store setup",
    title: "Online Store Setup on Shopify",
    description: "Online store setup on Shopify: products, payments, shipping and order updates set up for you, with WhatsApp and email automation and your team trained.",
    h1: "An online store set up to sell, with the admin work automated.",
    lead: "We set up your online store on Shopify with your products, payments, shipping and policies ready to go, then automate the work around it: order updates, customer questions and abandoned cart reminders. Your team is trained to run it day to day.",
    photo: { id: "boutiqueWide", position: "62% 45%" },
    why: {
      title: "What a store needs beyond a nice design",
      body: "A good-looking store is only the start. Sales depend on clear product pages, smooth checkout, accurate stock, quick answers to questions and timely order updates. We set up the store and the systems around it, so you are not spending your evenings answering where-is-my-order messages.",
    },
    includes: [
      { t: "Store design and setup", d: "A clean, fast storefront on Shopify, set up with your brand, pages and policies." },
      { t: "Products and collections", d: "Products, variants, photos and descriptions added and organized so customers find them easily." },
      { t: "Payments and shipping", d: "Payment methods, shipping zones and rates configured for the markets you sell to." },
      { t: "Order updates", d: "Confirmation, shipping and delivery messages by email and WhatsApp." },
      { t: "Abandoned cart reminders", d: "Friendly reminders to customers who left items in their cart." },
      { t: "Training to run the store", d: "Your team learns to add products, manage orders and handle returns." },
    ],
    outcomes: [
      "A store that is ready to take orders.",
      "Fewer where-is-my-order messages.",
      "Sales recovered from abandoned carts.",
      "A team that can run the store without calling a developer.",
    ],
    tools: "Shopify, WhatsApp, email and your shipping and payment providers.",
    faqs: [
      { q: "Why do you build online stores on Shopify?", a: "Shopify is reliable, secure and easy for small teams to run, with payments, shipping and apps built in. For businesses that need something simpler, such as a WhatsApp catalogue, we recommend that instead." },
      { q: "How long does it take to set up a Shopify store?", a: "A typical store with a few dozen products takes two to four weeks, depending on how ready your product photos and descriptions are." },
      { q: "Can you move my existing store to Shopify?", a: "Yes. We move your products, customers and order history across and set up redirects so you keep your search rankings." },
      { q: "Who pays for Shopify and the apps?", a: "You do, directly, from your own account. You keep full ownership of the store, the data and the logins." },
    ],
    related: ["helpdesk-setup", "whatsapp-automation", "lead-follow-up-automation"],
    industries: ["retail-and-online-stores", "spas-and-salons", "logistics"],
  },
];

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "clinics",
    name: "Clinics",
    who: "clinics",
    title: "Automation for Clinics: Bookings, Reminders and Follow-Up",
    description: "Clinic automation for dental, dermatology and aesthetic clinics: WhatsApp booking, appointment reminders, missed visit follow-up and treatment plan reminders.",
    h1: "Clinic automation that fills your diary and keeps patients coming back.",
    lead: "Missed appointments, unanswered WhatsApp messages and treatment plans that are never completed cost clinics more than most owners realize. We set up systems that confirm every appointment, follow up every missed visit and remind patients when their next treatment is due.",
    photo: { id: "clinic", position: "50% 28%" },
    pains: [
      "Reception spends the morning on the phone confirming tomorrow's appointments.",
      "Patients who miss a visit are never contacted again.",
      "WhatsApp messages sent after hours wait until the next day.",
      "Treatment plans are started but never finished.",
    ],
    automations: [
      { t: "Booking on WhatsApp and online", d: "Patients book into real free slots for the right practitioner and treatment." },
      { t: "Reminders with one-tap confirm", d: "A reminder the day before and on the day, with buttons to confirm or reschedule." },
      { t: "Missed appointment recovery", d: "Patients who do not arrive are offered a new time the same day." },
      { t: "Treatment plan follow-up", d: "Patients with unfinished plans are reminded and invited to book the next stage." },
      { t: "Recall reminders", d: "Check-ups, cleanings and repeat treatments booked at the right interval." },
    ],
    day: [
      { time: "9:40pm", t: "A patient asks on WhatsApp about teeth whitening. The assistant answers with your approved information and offers three times." },
      { time: "9:43pm", t: "She books Thursday at 10:30am. The booking lands in your diary and she gets a confirmation." },
      { time: "Wednesday", t: "She gets a reminder and taps Confirm. Reception does not need to call." },
      { time: "Thursday", t: "A different patient misses their slot. They are offered a new time within the hour and rebook." },
    ],
    faqs: [
      { q: "How can a clinic reduce no-shows?", a: "Send reminders at the right time with one-tap buttons to confirm or reschedule, follow up every missed visit the same day and offer freed slots to patients on a waiting list. Together these recover a large share of lost appointments." },
      { q: "Is patient information kept private?", a: "Yes. Messages use the official WhatsApp Business Platform, patient details stay in your own systems and each staff member only sees what they need. We set it up to follow the data protection rules that apply where you operate." },
      { q: "Does this work with our clinic management software?", a: "Often, yes. We connect to many booking and practice systems. If yours cannot be connected, we use a shared calendar or sheet that your team updates in one place." },
    ],
    services: ["appointment-booking-automation", "whatsapp-automation", "lead-follow-up-automation"],
    demo: { label: "Watch the Clinic Revenue Recovery demo", href: "/demos" },
  },
  {
    slug: "spas-and-salons",
    name: "Spas and salons",
    who: "spas and salons",
    title: "Automation for Spas and Salons: Booking and Rebooking",
    description: "Spa and salon automation: online and WhatsApp booking, reminders before every appointment, rebooking invitations and reviews, without extra front desk staff.",
    h1: "Spa and salon automation that keeps every chair and room booked.",
    lead: "Clients want to book on WhatsApp at night, forget appointments made weeks ago and drift away when nobody invites them back. We set up booking, reminders and rebooking invitations that run on their own, so your team can focus on the client in front of them.",
    pains: [
      "Booking requests arrive on Instagram and WhatsApp while therapists are busy.",
      "Clients forget appointments made weeks in advance.",
      "Regular clients stop coming and nobody notices for months.",
      "Last-minute cancellations leave gaps that are never filled.",
    ],
    automations: [
      { t: "Booking from WhatsApp, Instagram and your website", d: "Clients pick a service, therapist and time from real availability." },
      { t: "Reminders before each visit", d: "Reminders with one tap to confirm, reschedule or add a service." },
      { t: "Rebooking invitations", d: "Clients are invited back when their next treatment is usually due." },
      { t: "Gap filling", d: "Cancelled slots are offered to clients who asked for an earlier time." },
      { t: "Review requests", d: "Happy clients are asked for a review shortly after their visit." },
    ],
    day: [
      { time: "11:15pm", t: "A client asks on Instagram for a massage on Saturday. She is sent a booking link and picks 2pm with her usual therapist." },
      { time: "Friday", t: "She gets a reminder and adds a facial with one tap." },
      { time: "Saturday", t: "A 4pm client cancels. The slot is offered to two clients on the waiting list and filled in twenty minutes." },
      { time: "Six weeks later", t: "She is invited to rebook her regular treatment." },
    ],
    faqs: [
      { q: "How do spas and salons get more repeat bookings?", a: "By inviting clients back at the right moment, based on how often they usually come, and making rebooking take one tap. Automated rebooking invitations do this for every client without anyone keeping a list." },
      { q: "Can clients choose their therapist or stylist?", a: "Yes. Booking can be set up by service, staff member and room, using each person's real availability." },
      { q: "Will this replace our booking software?", a: "Not if it works for you. We connect reminders and rebooking to your existing system where possible, and only recommend a change if it is holding you back." },
    ],
    services: ["appointment-booking-automation", "whatsapp-automation", "lead-follow-up-automation"],
  },
  {
    slug: "gyms",
    name: "Gyms and fitness studios",
    who: "gyms and fitness studios",
    title: "Automation for Gyms and Fitness Studios",
    description: "Gym and fitness studio automation: class bookings, membership renewal reminders, trial follow-up and member questions on WhatsApp, without extra staff.",
    h1: "Gym automation that books classes, renews memberships and follows up trials.",
    lead: "Gyms and studios lose members quietly: a trial that was never followed up, a renewal nobody reminded them about, a member who stopped coming. We set up systems that handle bookings, renewals and member questions on time, and flag members who are drifting away.",
    pains: [
      "Trial visitors are never followed up after their first session.",
      "Memberships expire without a reminder.",
      "The same questions about class times and prices come in all day.",
      "Members stop attending and nobody notices until they cancel.",
    ],
    automations: [
      { t: "Class booking and waitlists", d: "Members book classes, join waitlists and are told when a place opens." },
      { t: "Trial follow-up", d: "Trial visitors get a welcome, a check-in after their session and an offer to join." },
      { t: "Renewal reminders", d: "Members are reminded before their membership ends, with a simple way to renew." },
      { t: "Answers to common questions", d: "Class times, prices and opening hours answered instantly on WhatsApp." },
      { t: "Attendance alerts", d: "Members who have not visited for a while get a friendly nudge, and staff are alerted." },
    ],
    day: [
      { time: "7:05am", t: "A visitor finishes a free trial class. At noon she gets a thank-you message and a question about her goals." },
      { time: "Next day", t: "She replies and is offered a starter membership with a link to join." },
      { time: "Monthly", t: "Members whose membership ends in seven days get a renewal reminder." },
      { time: "Weekly", t: "Members who have not attended for three weeks get a friendly check-in." },
    ],
    faqs: [
      { q: "How can a gym improve trial conversion?", a: "Follow up every trial within a few hours, ask about the person's goals and make a clear offer while the experience is fresh. Automation makes sure this happens for every trial, not just when staff remember." },
      { q: "Can members book classes on WhatsApp?", a: "Yes. Members can ask for a class and receive a booking link or book directly in the chat, with waitlist updates sent automatically." },
      { q: "Does this work with our gym management software?", a: "We connect to many systems. Where a direct connection is not possible, we use exports or a shared sheet so your team does not type anything twice." },
    ],
    services: ["appointment-booking-automation", "lead-follow-up-automation", "whatsapp-automation"],
  },
  {
    slug: "retail-and-online-stores",
    name: "Retail and online stores",
    who: "retailers and online stores",
    title: "Automation for Retail and Online Stores",
    description: "Retail and ecommerce automation: order updates, customer questions on WhatsApp, abandoned cart reminders and returns handled from one place.",
    h1: "Retail automation that answers customers and keeps orders moving.",
    lead: "Where is my order, do you have this in my size, how do I return it: the same questions arrive all day across WhatsApp, Instagram and email. We set up your store and the systems around it so customers get answers straight away and your team handles only what needs a person.",
    photo: { id: "boutiqueWide", position: "62% 45%" },
    pains: [
      "Customers message several times asking where their order is.",
      "Questions arrive on WhatsApp, Instagram and email, and some are missed.",
      "Shoppers leave items in their cart and never come back.",
      "Returns are tracked in a notebook or someone's memory.",
    ],
    automations: [
      { t: "Order updates", d: "Confirmation, dispatch and delivery messages sent automatically by WhatsApp and email." },
      { t: "One inbox for customer questions", d: "Messages from every channel in one place, with common questions answered instantly." },
      { t: "Abandoned cart reminders", d: "A friendly reminder to customers who left items in their cart." },
      { t: "Returns and exchanges", d: "A simple returns request that is tracked from start to refund." },
      { t: "Stock alerts", d: "Customers told when an item is back, and your team warned when stock runs low." },
    ],
    day: [
      { time: "8:20pm", t: "A customer asks on WhatsApp if a dress comes in a medium. The assistant checks stock and sends the product link." },
      { time: "8:31pm", t: "She orders. The confirmation and expected delivery date go out straight away." },
      { time: "Next day", t: "Her dispatch message includes the tracking link, so she does not need to ask." },
      { time: "Two days later", t: "Another shopper who left items in her cart gets a reminder and completes the order." },
    ],
    faqs: [
      { q: "How do online stores reduce where-is-my-order messages?", a: "By sending clear updates at each stage: order confirmed, dispatched with tracking, and delivered. When customers know what is happening, they do not need to ask." },
      { q: "Can customers shop through WhatsApp?", a: "Yes. Customers can ask questions, get product links and receive order updates on WhatsApp, with your store handling the checkout." },
      { q: "Do you build the store too?", a: "Yes. We set up online stores on Shopify, including products, payments and shipping, and automate the work around them." },
    ],
    services: ["online-store-setup", "helpdesk-setup", "whatsapp-automation"],
  },
  {
    slug: "logistics",
    name: "Logistics and freight",
    who: "logistics and freight companies",
    title: "Automation for Logistics and Freight Companies",
    description: "Logistics and freight automation: shipping documents checked and chased, customers sent delivery updates and every shipment tracked in one place.",
    h1: "Logistics automation that checks documents and keeps customers updated.",
    lead: "In freight and logistics, a single missing or incorrect document can hold a shipment for days, and customers call constantly for updates. We set up systems that collect and check documents, chase what is missing and keep customers informed at every stage.",
    pains: [
      "Shipments are delayed because a document is missing or has an error.",
      "Staff spend hours chasing clients for paperwork.",
      "Customers call and message for updates throughout the day.",
      "Shipment status lives in emails, chats and spreadsheets.",
    ],
    automations: [
      { t: "Document collection and checking", d: "Clients upload documents, which are checked for missing details and inconsistencies." },
      { t: "Automatic chasing", d: "Clients are reminded about missing documents until the file is complete." },
      { t: "Delivery and status updates", d: "Customers get updates at each stage without calling." },
      { t: "One shipment tracker", d: "Every shipment with its documents, status and owner in one place." },
      { t: "Exception alerts", d: "Your team is warned when a shipment is at risk of delay." },
    ],
    day: [
      { time: "Monday", t: "A client books a shipment and is sent a link to upload the commercial invoice and packing list." },
      { time: "Monday", t: "The packing list weight does not match the invoice. The client is asked to correct it before it reaches customs." },
      { time: "Tuesday", t: "The certificate of origin is still missing. The client gets a reminder and uploads it." },
      { time: "Thursday", t: "The shipment clears and the customer is told automatically." },
    ],
    faqs: [
      { q: "Can automation check shipping documents?", a: "Yes. It can read invoices, packing lists and other documents, compare key details such as weights, values and descriptions, and flag missing items or mismatches before the file goes further." },
      { q: "Will customers still be able to speak to a person?", a: "Yes. Automated updates handle the routine questions, and anything unusual goes to the right team member with the shipment history attached." },
      { q: "Does this work with our existing systems?", a: "We connect to your email, shared drives and tracking tools where possible, and keep the shipment tracker in a tool your team already uses." },
    ],
    services: ["ai-automation", "business-process-automation", "business-process-optimization"],
  },
  {
    slug: "recruitment-agencies",
    name: "Recruitment agencies",
    who: "recruitment agencies",
    title: "Automation for Recruitment Agencies",
    description: "Recruitment automation: CVs filed and sorted, candidates acknowledged, documents collected and tracked, and interviews scheduled without the manual chasing.",
    h1: "Recruitment automation that keeps candidates moving and files complete.",
    lead: "Recruiters lose hours every week acknowledging applications, chasing documents and scheduling interviews. We set up systems that file and sort applications, keep candidates informed, collect the documents each placement needs and track every file until it is ready.",
    photo: { id: "recruiter", position: "60% 40%" },
    pains: [
      "Applications pile up in an inbox with no reply to the candidate.",
      "Candidates are chased again and again for the same documents.",
      "Interview scheduling takes long back-and-forth emails.",
      "Nobody can see at a glance which files are complete.",
    ],
    automations: [
      { t: "Application filing and sorting", d: "CVs saved to the right role and sorted against your criteria, with a short summary for the recruiter." },
      { t: "Candidate acknowledgements", d: "Every applicant gets a reply and clear next steps." },
      { t: "Document collection", d: "Candidates are asked for passports, certificates and references and reminded until everything is in." },
      { t: "Interview scheduling", d: "Candidates pick a time from the recruiter's real availability." },
      { t: "A file tracker", d: "Every candidate's documents and status in one view." },
    ],
    day: [
      { time: "9:00am", t: "Forty applications arrive for a role. Each candidate gets an acknowledgement and each CV is filed with a short summary." },
      { time: "10:30am", t: "The recruiter shortlists eight. Each is sent a link to book an interview." },
      { time: "Next day", t: "Shortlisted candidates are asked for their documents, with reminders for anything missing." },
      { time: "Friday", t: "The recruiter sees which files are complete and ready to submit." },
    ],
    faqs: [
      { q: "Can recruitment automation screen CVs?", a: "It can file, sort and summarize CVs against your criteria so recruiters see the strongest matches first. The decision on who to shortlist stays with your recruiters." },
      { q: "How do we stop chasing candidates for documents?", a: "Send each candidate a clear list and upload link, track what has arrived and send automatic reminders for anything missing. Recruiters only step in when a reminder does not work." },
      { q: "Is candidate data handled safely?", a: "Yes. Documents are stored in your own systems with access limited by role, and we set the process up to follow the data protection rules that apply to you." },
    ],
    services: ["ai-automation", "lead-follow-up-automation", "business-process-automation"],
  },
  {
    slug: "facility-management",
    name: "Facility management and cleaning",
    who: "facility management and cleaning companies",
    title: "Automation for Facility Management and Cleaning Companies",
    description: "Facility management and cleaning automation: job requests logged, staff scheduled, clients updated and invoices sent, all run from one shared desk.",
    h1: "Facility management automation that runs jobs, staff and clients from one desk.",
    lead: "Cleaning and facility management companies juggle job requests, staff schedules, client updates and invoices across phones, chats and spreadsheets. We set up one shared desk where every request is logged, assigned and followed through, with clients updated automatically.",
    photo: { id: "frontDesk", position: "50% 30%" },
    pains: [
      "Job requests arrive by phone, WhatsApp and email and some are lost.",
      "Staff schedules are kept in a spreadsheet only one person understands.",
      "Clients call to ask whether a team is on its way.",
      "Invoices go out late because job details are incomplete.",
    ],
    automations: [
      { t: "One log for every job request", d: "Requests from every channel logged with a reference, an owner and a deadline." },
      { t: "Staff scheduling", d: "Jobs assigned to available staff, with details sent to their phones." },
      { t: "Client updates", d: "Clients told when a job is booked, when the team is on the way and when it is done." },
      { t: "Quotes and invoices", d: "Quotes sent quickly and invoices raised as soon as a job is completed." },
      { t: "A daily owner report", d: "Jobs completed, jobs pending and payments due, every morning." },
    ],
    day: [
      { time: "8:10am", t: "A client asks on WhatsApp for an office deep clean on Thursday. The request is logged with a reference and confirmed." },
      { time: "8:25am", t: "The job is assigned to an available team, who receive the address and checklist." },
      { time: "Thursday", t: "The client is told when the team is on the way and when the job is complete." },
      { time: "Thursday evening", t: "The invoice goes out automatically with the completed job details." },
    ],
    faqs: [
      { q: "How can a cleaning company manage bookings and staff in one place?", a: "Log every job request in one shared system, assign each job to an available team member and send clients automatic updates. This replaces scattered chats and spreadsheets with one view of the day." },
      { q: "Can staff receive their jobs on their phones?", a: "Yes. Staff receive job details, addresses and checklists on their phones and can mark jobs as done, which updates the client and triggers the invoice." },
      { q: "Do we need expensive field service software?", a: "Not always. Many smaller companies run well on tools they already have, connected properly. We recommend dedicated software only when you have outgrown that." },
    ],
    services: ["business-process-automation", "business-process-optimization", "digital-transformation"],
    demo: { label: "Watch the front desk demo", href: "/demos" },
  },
  {
    slug: "real-estate",
    name: "Real estate",
    who: "estate agents and property companies",
    title: "Automation for Real Estate Agencies",
    description: "Real estate automation: every property enquiry answered in minutes, buyers and tenants qualified, viewings booked and follow-up sent until they decide.",
    h1: "Real estate automation that answers every enquiry and books viewings.",
    lead: "Property enquiries come in at all hours from portals, WhatsApp and social media, and the agent who replies first usually gets the viewing. We set up systems that answer every enquiry in minutes, ask the key questions, book viewings and follow up until the buyer or tenant decides.",
    pains: [
      "Portal enquiries wait hours for a reply while agents are at viewings.",
      "Agents ask every lead the same qualifying questions by hand.",
      "Viewings are arranged through long back-and-forth messages.",
      "Leads who do not buy straight away are never contacted again.",
    ],
    automations: [
      { t: "Instant reply to every enquiry", d: "Leads from portals, WhatsApp and your website get a reply within minutes, with property details." },
      { t: "Lead qualification", d: "Budget, area, move-in date and financing questions asked automatically." },
      { t: "Viewing booking", d: "Leads choose a viewing time from the agent's real availability." },
      { t: "Reminders and follow-up", d: "Viewing reminders, then follow-up messages with similar properties." },
      { t: "One lead list for the team", d: "Every lead with its source, status and assigned agent in one place." },
    ],
    day: [
      { time: "10:50pm", t: "A tenant enquires about a two-bedroom flat through a property portal. She gets a reply with photos and three viewing times." },
      { time: "10:54pm", t: "She answers the qualifying questions and books Saturday at 11am." },
      { time: "Friday", t: "She gets a reminder with the address and the agent's name." },
      { time: "Next week", t: "After the viewing she is sent two similar flats and books a second viewing." },
    ],
    faqs: [
      { q: "How can estate agents respond to leads faster?", a: "Connect portal, website and WhatsApp enquiries to an automatic first reply that sends property details and viewing times within minutes, then hands qualified leads to an agent." },
      { q: "Can it work with property portals?", a: "Yes. Most portals send enquiries by email or through an integration, and both can feed the automatic reply and lead list." },
      { q: "What happens to leads who are not ready to buy or rent?", a: "They receive occasional, useful follow-up messages with new listings that match what they asked for, so they come back to you when they are ready." },
    ],
    services: ["lead-follow-up-automation", "whatsapp-automation", "appointment-booking-automation"],
    demo: { label: "Watch the lead follow-up demo", href: "/demos" },
  },
  {
    slug: "professional-services",
    name: "Professional services",
    who: "consultancies and professional firms",
    title: "Automation for Consultancies and Professional Services Firms",
    description: "Professional services automation: new client enquiries answered, onboarding forms and documents collected, meetings booked and invoices chased automatically.",
    h1: "Professional services automation for smooth client onboarding.",
    lead: "Consultancies, accountants, agencies and other professional firms lose hours onboarding each new client: forms, documents, engagement letters, meeting scheduling and invoice reminders. We set up a process that welcomes clients, collects what you need and keeps work moving without manual chasing.",
    photo: { id: "process", position: "50% 30%" },
    pains: [
      "New enquiries wait days for a reply during busy periods.",
      "Onboarding forms and documents are chased by email again and again.",
      "Booking meetings takes several emails across time zones.",
      "Invoices are paid late because nobody follows up.",
    ],
    automations: [
      { t: "New enquiry response", d: "Every enquiry gets a prompt reply and a link to book a first meeting." },
      { t: "Client onboarding", d: "Forms, documents and agreements sent and tracked until complete." },
      { t: "Meeting scheduling", d: "Clients book meetings in their own time zone from your real availability." },
      { t: "Invoice reminders", d: "Polite reminders before and after the due date, stopping when paid." },
      { t: "A client status board", d: "Every client's onboarding stage, documents and next step in one view." },
    ],
    day: [
      { time: "Monday", t: "A prospective client enquires through your website and books a discovery call in their time zone." },
      { time: "Wednesday", t: "After the call, they receive the onboarding form and document list." },
      { time: "Friday", t: "Two documents are still missing. They get a reminder and upload them." },
      { time: "Month end", t: "The invoice goes out, with a reminder three days after the due date." },
    ],
    faqs: [
      { q: "How can a consultancy automate client onboarding?", a: "Send a single onboarding pack with forms, document requests and the agreement, track what has been completed and send reminders for anything outstanding. Your team only steps in when something needs their judgement." },
      { q: "Can clients in other countries book meetings easily?", a: "Yes. Booking links show times in the client's own time zone, so there is no back-and-forth to find a slot." },
      { q: "Will this work with our accounting software?", a: "Most accounting tools can be connected so invoices and payment status flow through automatically." },
    ],
    services: ["lead-follow-up-automation", "business-process-automation", "software-setup-and-training"],
  },
];

/** One-line summaries for cards on the Services and Industries pages. */
export const INDUSTRY_SUMMARY: Record<string, string> = {
  clinics: "Patients who miss appointments are contacted and rebooked, and unfinished treatment plans are followed up.",
  "spas-and-salons": "Clients book online, get a reminder before each visit and are invited back when it is time to rebook.",
  gyms: "Class bookings, membership renewals and trial follow-up are handled on time, without extra staff.",
  "retail-and-online-stores": "Order updates, customer questions and returns are managed from one place.",
  logistics: "Shipping documents are checked and chased, and customers get delivery updates without calling.",
  "recruitment-agencies": "Applications are filed, candidates kept informed and documents tracked until every file is ready.",
  "facility-management": "Job requests, staff schedules, client updates and invoices are run from one shared desk.",
  "real-estate": "Every property enquiry is answered in minutes and viewings are booked without the back-and-forth.",
  "professional-services": "New clients are welcomed, onboarded and invoiced without manual chasing.",
};

export const serviceBySlug = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const industryBySlug = (slug: string) => INDUSTRY_PAGES.find((s) => s.slug === slug);

/** Service name for use mid-sentence: lowercases the first letter, but keeps names like WhatsApp and AI. */
export const inSentence = (name: string) => (/^(WhatsApp|AI)\b/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1));
