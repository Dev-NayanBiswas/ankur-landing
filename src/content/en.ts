import type { Messages } from "@/content/types";
import { SCHOOLS } from "@/lib/site";

export const en: Messages = {
  skip: "Skip to content",
  nav: {
    product: "Product",
    students: "For students",
    vision: "Vision",
    pricing: "Pricing",
    login: "Log in",
    book: "Book a demo",
    bookShort: "Demo",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    primary: "Primary",
  },
  hero: {
    tagline: "Every student grows differently.",
    words: ["Run", "your", "whole", "school", "from", "one", "place."],
    sub: "Fees, attendance, results and parent updates in one system, in English and Bangla. Live in 7 days, with your data moved for you.",
    primary: "Book a 15-min demo",
    secondary: "See the product",
    stats: [
      { value: 50, suffix: "+", label: "schools use Ankur" },
      { value: 7, suffix: " days", label: "from demo to go-live" },
      { value: 2, suffix: " languages", label: "English and Bangla, every screen" },
    ],
    mockEyebrow: "Greenfield School · today",
    mockTitle: "The office, before assembly ends",
    mockRows: [
      { label: "Collected", value: "৳18,500" },
      { label: "Class 5-B", value: "36 present, 2 absent" },
      { label: "Guardians", value: "Told within a minute" },
    ],
  },
  tuesday: {
    kicker: "Sample day",
    title: "A Tuesday at Greenfield School",
    lede: "One school day, from the first register to the Sunday report the principal actually reads.",
    events: [
      {
        time: "7:58 am",
        title: "Attendance opens",
        detail: "Teachers mark their class on their phone",
      },
      {
        time: "8:10 am",
        title: "Class 5-B: 36 present, 2 absent",
        detail: "Both guardians told within a minute",
      },
      {
        time: "10:00 am",
        title: "Class 2-A not marked yet",
        detail: "Reminder sent to the class teacher",
      },
      {
        time: "11:30 am",
        title: "৳18,500 collected, 6 receipts",
        detail: "Bank, bKash and cash, in one cash book",
      },
      {
        time: "1:15 pm",
        title: "“Who was absent 3 days this week?”",
        detail: "Principal asks Ankur, gets 4 names",
      },
      {
        time: "3:00 pm",
        title: "Class diary sent to 7 sections",
        detail: "Parents see today’s work and homework",
      },
      {
        time: "8:00 am Sun",
        title: "Weekly report for the principal",
        detail: "Collection, dues, attendance, students to watch",
      },
    ],
  },
  schoolsLabel: "Schools on Ankur",
  schools: [...SCHOOLS],
  office: {
    kicker: "Product",
    title: "Your office already does this work. Ankur does it faster.",
    lede: "Ankur replaces the registers, spreadsheets and phone calls a school runs on today.",
    today: "Today",
    with: "With Ankur",
    tabs: [
      {
        id: "fees",
        label: "Fees",
        today: "Dues in Excel, a receipt book, calls to chase late payers.",
        with: "Who owes what right now, receipts in seconds.",
      },
      {
        id: "attendance",
        label: "Attendance",
        today: "Paper registers, parents hear days later.",
        with: "One minute on a phone, guardians told the same morning.",
      },
      {
        id: "results",
        label: "Results",
        today: "Nights copying marks by hand.",
        with: "Your grading rules and report card, printed for a whole class at once.",
      },
      {
        id: "parents",
        label: "Parents",
        today: "Paper notices that never reach home.",
        with: "Dues, homework and notices on their phone, in Bangla or English.",
      },
    ],
    fees: {
      receipt: "RCP-GES-000112",
      status: "Paid",
      student: "Ayaan Rahman, 7-B",
      amount: "৳6,500",
      copies: ["Student copy", "Office copy", "Print"],
    },
    attendance: {
      rows: [
        { name: "Aarav Chowdhury", present: true },
        { name: "Anika Tabassum", present: false },
        { name: "Arif Hasan", present: true },
      ],
      present: "Present",
      absent: "Absent",
      note: "Guardian notified at 8:11 am",
    },
    results: {
      subjects: [
        { name: "English", grade: "A*" },
        { name: "Maths", grade: "B" },
        { name: "Science", grade: "A" },
      ],
      cards: "38 cards",
      print: "Print all",
    },
    parents: {
      messages: [
        {
          when: "Ankur, 8:11 am",
          text: "Ayaan is absent today. Reply to tell his class teacher why.",
        },
        {
          when: "Ankur, 5:30 pm",
          text: "Maths 4.2 is due tomorrow. Not handed in yet.",
        },
      ],
    },
  },
  ask: {
    kicker: "Ask Ankur",
    title: "Ask your school anything. Watch Ankur answer.",
    lede: "Principals ask in plain words. Ankur reads your school’s own attendance, fees and marks, and answers in seconds with names and numbers you can act on.",
    note: "Ankur only reads your records; it never changes them.",
    sample: "Sample school data.",
    window: "Ask Ankur",
    school: "Greenfield School",
    prompts: [
      {
        id: "absent",
        question: "Who was absent 3 days this week?",
        steps: [
          "Reading attendance, Sunday to Thursday",
          "Checking 438 students in 14 sections",
          "Sorting by days missed",
        ],
        lead: "4 students were absent 3 or more days this week.",
        rows: [
          { name: "Imran Kabir", meta: "9-C", detail: "4 days" },
          { name: "Rafid Ahmed", meta: "7-B", detail: "3 days" },
          { name: "Nusrat Jahan", meta: "5-A", detail: "3 days" },
          { name: "Sadia Karim", meta: "2-B", detail: "3 days" },
        ],
      },
      {
        id: "dues",
        question: "How much is still due for November?",
        steps: [
          "Opening November invoices",
          "Reading the cash book",
          "Leaving the open names in fees",
        ],
        lead: "November invoices went to 438 students. Collected this month is ৳8,42,500.",
        rows: [
          { name: "Cash book", meta: "This month", detail: "৳8,42,500" },
          { name: "Invoices", meta: "1 Nov", detail: "438 sent" },
          { name: "Latest receipt", meta: "Ayaan Rahman, 7-B", detail: "৳6,500" },
        ],
      },
      {
        id: "maths",
        question: "Which students are slipping in Maths?",
        steps: [
          "Reading Maths marks this term",
          "Checking homework handed in",
          "Flagging the class teacher",
        ],
        lead: "Rafid Ahmed in 7-B is flagged for Ms Shirin.",
        rows: [
          { name: "Rafid Ahmed", meta: "7-B", detail: "Down 16 points" },
          { name: "Homework", meta: "Algebra", detail: "2 not handed in" },
          { name: "Next step", meta: "Guardian", detail: "Call today" },
        ],
      },
    ],
    placeholder: "Ask about attendance, fees or marks",
    send: "Send",
    replay: "Replay",
    miss: "This page answers from Greenfield’s sample records. Try one of the questions above.",
  },
  roles: {
    kicker: "One login each",
    title: "One system. Everyone sees what they need.",
    lede: "One login each for the office, teachers, parents and students, on a computer or a phone.",
    people: [
      {
        id: "principal",
        label: "Principal",
        title: "Your whole school on one screen.",
        body: "Start the day knowing what needs you: money, attendance and students who need help.",
        points: [
          "Collection and dues, by class and by age",
          "Which classes have not taken attendance",
          "A weekly report, every Sunday morning",
        ],
      },
      {
        id: "accountant",
        label: "Accountant",
        title: "The cash book, without the chase.",
        body: "Bank, bKash and cash land in one register, with a receipt the guardian can keep.",
        points: [
          "Who has paid, and who still owes",
          "Receipts in seconds, student copy and office copy",
          "Past dues come across when you move",
        ],
      },
      {
        id: "teacher",
        label: "Teacher",
        title: "Mark the class, then teach.",
        body: "Attendance takes about a minute on a phone. The diary goes home the same day.",
        points: [
          "Present and absent, from the phone",
          "Homework and the class diary",
          "A flag when a student needs you",
        ],
      },
      {
        id: "parent",
        label: "Parent",
        title: "Home hears the school the same day.",
        body: "Dues, homework and notices arrive on their phone, in Bangla or English.",
        points: [
          "An absence message the same morning",
          "Homework they can actually see",
          "A receipt without a trip to the office",
        ],
      },
      {
        id: "student",
        label: "Student",
        title: "Their work, not the whole school.",
        body: "Students see the diary, the homework and the results the school has published.",
        points: [
          "Today’s class diary",
          "What is due, and what is missing",
          "Results when the school releases them",
        ],
      },
    ],
    metrics: [
      { label: "Collection", value: "৳8,42,500", detail: "Collected this month" },
      { label: "Dues", value: "By class and age", detail: "Updated when a receipt prints" },
      { label: "Attendance", value: "Class 2-A", detail: "Not marked yet" },
    ],
  },
  help: {
    kicker: "For students",
    title: "See who needs help before results fall.",
    lede: "Ankur already holds attendance, homework and marks. So it can tell a teacher which student needs attention, and why, while there is still time to act.",
    points: [
      {
        title: "Ask Ankur",
        body: "“Who was absent three days this week?”",
      },
      {
        title: "Early warning",
        body: "Students slipping in attendance or marks.",
      },
      {
        title: "Learning gaps",
        body: "Who is weak in which topic.",
      },
      {
        title: "Reports for parents",
        body: "A clear note for every family.",
      },
    ],
    initials: "RA",
    name: "Rafid Ahmed, Class 7-B",
    flagged: "Flagged for Ms Shirin, class teacher",
    flags: [
      { label: "Absent 3 days this week", detail: "usually 0" },
      { label: "2 Maths homework not handed in", detail: "Algebra" },
      { label: "Maths tests this term", detail: "down 16 points" },
    ],
    nextLabel: "Suggested next step",
    next: "Call his guardian today, and give him the linear equations practice set.",
  },
  modules: {
    kicker: "The whole school",
    title: "Everything a school runs on.",
    lede: "Switch on only what you need. Ten parts of the school day, in one login.",
    items: [
      { id: "fees", title: "Fees and accounts", body: "Invoices, receipts, dues, cash book" },
      { id: "attendance", title: "Attendance", body: "Students and staff, with leave" },
      { id: "exams", title: "Exams and results", body: "Your grading, your report card" },
      { id: "admissions", title: "Admissions", body: "Enquiry to enrolment" },
      { id: "homework", title: "Homework and diary", body: "Set, hand in, send home" },
      { id: "routine", title: "Class routine", body: "From your teachers and subjects" },
      { id: "notices", title: "Notices and events", body: "With photos, to every family" },
      { id: "certificates", title: "Certificates", body: "TC and testimonials, your letterhead" },
      { id: "reports", title: "Reports", body: "Ready-made, or build your own" },
      { id: "inventory", title: "Inventory", body: "Books, uniforms and supplies" },
    ],
  },
  golive: {
    kicker: "From demo to the first day",
    title: "Live in 7 days.",
    lede: "We move your data from Excel or your old software, past dues included. Your team is trained before the first day.",
    steps: [
      {
        when: "Day 1",
        title: "15-minute demo",
        body: "See Ankur with your own school in mind.",
      },
      {
        when: "Days 2–4",
        title: "We move your data",
        body: "Students, guardians, classes and dues, checked with you.",
      },
      {
        when: "Day 5",
        title: "Training",
        body: "Office, accounts and teachers, in one day.",
      },
      {
        when: "Day 7",
        title: "You go live",
        body: "A named person supports you after launch.",
      },
    ],
  },
  trust: {
    kicker: "Trust",
    title: "Your school’s data stays yours.",
    points: [
      {
        title: "Separate encrypted data per school",
        body: "No school can see another school’s data.",
      },
      {
        title: "Backups",
        body: "Backed up and encrypted. Restores are tested, not just promised.",
      },
      {
        title: "Role-based access",
        body: "You decide who sees fees, marks and records.",
      },
      {
        title: "Full audit trail",
        body: "Every change is recorded: who did what, and when.",
      },
    ],
  },
  quotes: {
    kicker: "From the schools",
    title: "What vice principals say",
    items: [
      {
        quote:
          "It feels professional and easy to use. It gives a student-friendly interface, and our teachers benefit immensely.",
        name: "Dr. Afsana Amin",
        role: "Vice Principal, Cherry Blossoms International School",
        initials: "AA",
      },
      {
        quote:
          "The team is incredibly fast and consistently active in delivering solutions. Their quick responsiveness makes them an invaluable partner.",
        name: "Taslim Alam Tuhin",
        role: "Vice Principal, Cosmopolitan Laboratory Institute",
        initials: "TA",
      },
    ],
    previous: "Previous quote",
    next: "Next quote",
  },
  pricing: {
    kicker: "Pricing",
    title: "It depends on your school’s size and the modules you use.",
    body: "Message us and we’ll send it the same day.",
    whatsapp: "Ask on WhatsApp",
    phoneLabel: "or call",
  },
  faq: {
    kicker: "Questions principals ask",
    title: "Before the demo",
    items: [
      {
        q: "How long does it take to start?",
        a: "About 7 days from the demo. We import your data and train your team.",
      },
      {
        q: "Can you move our data from Excel?",
        a: "Yes, including past dues, and from your old software too. You check everything before it goes live.",
      },
      {
        q: "Does it work on a phone?",
        a: "Yes. Teachers, parents and students use it on their phones and can install it like an app.",
      },
      {
        q: "Does it work in Bangla and English?",
        a: "Fully, in both. Each person picks their language.",
      },
      {
        q: "Does Ankur replace teachers?",
        a: "No. It takes the paperwork off them, so they have more time for students.",
      },
    ],
  },
  cta: {
    title: "See Ankur with your own school in mind.",
    body: "15 minutes, no commitment. We’ll show you your day: fees, attendance and parents.",
    button: "Book a 15-min demo",
  },
  footer: {
    tagline: "Every student grows differently.",
    blurb: "School management, and help for every student, for English-medium schools.",
    contact: "Contact",
    salesLabel: "Demos and pricing",
    helloLabel: "Hello",
    addressLabel: "Dhaka",
    privacy: "Privacy",
    terms: "Terms",
    rights: "© 2026 Ankur. All rights reserved.",
  },
  demo: {
    title: "Book a 15-min demo",
    body: "Tell us the school and a number. A person from Ankur replies the same day.",
    name: "Your name",
    school: "School",
    phone: "Phone",
    submit: "Request the demo",
    close: "Close",
    thanksTitle: "We’ll call you shortly.",
    thanks: "This stays on your browser. If it’s urgent, WhatsApp the number on this page.",
    errors: {
      name: "Please tell us your name.",
      school: "Which school is this for?",
      phone: "Enter a phone number we can reach.",
    },
  },
  vision: {
    kicker: "অঙ্কুর · Ankur · sprout",
    title: "Every student grows differently.",
    lede: "Ankur means sprout. We are building the system that helps each one grow, starting with the school around them.",
    problemTitle: "40 students. One lesson. One pace.",
    problem:
      "Some students fall behind and quietly stay there. Some are ready for more and get bored. It is not the teacher’s fault: one person cannot follow forty paths at once.",
    lanes: [
      { title: "Keeping pace", body: "Most of the class, moving with the lesson." },
      { title: "Falling behind", body: "Gaps grow every week." },
      { title: "Ahead, and bored", body: "Waiting for the class." },
    ],
    soilTitle: "The soil",
    soil: "Attendance, results, homework, fees and every conversation with parents, in one place. To help a student, you first need to know them.",
    sproutTitle: "The sprout",
    sprout: "The right practice, the right help from a teacher, and parents who know how their child is really doing.",
    going: "Where we are going.",
    horizons: [
      {
        when: "Today",
        title: "One system to run the school",
        body: "Fees, attendance, results and parents in one place, with tools that show teachers who needs help and why.",
      },
      {
        when: "Next",
        title: "A learning path for every student",
        body: "Every week, each student gets practice at their own level, and each teacher knows the next step.",
      },
      {
        when: "Our aim",
        title: "Every classroom in the world",
        body: "A school where no student is left behind, and none is held back.",
      },
    ],
    founderTitle: "Built by teachers and engineers.",
    founder:
      "Ankur began in classrooms. Our founder taught for more than eight years before building software for schools, and saw the same thing every year: good teachers, and too little time to see each student. We build in Bangladesh, with more than 50 schools, and we design for every classroom in the world.",
    cta: "Book a 15-min demo",
  },
  privacy: {
    title: "Privacy",
    updated: "Updated 26 November 2026",
    sections: [
      {
        title: "A separate record for every school",
        body: "Each school’s students, guardians, fees, marks and messages stay in that school’s own encrypted data. No school can see another school’s records.",
      },
      {
        title: "Backups",
        body: "School data is backed up and encrypted. Restores are tested, not just promised. Ask sales@getankur.ai for the written agreement your school signs.",
      },
      {
        title: "Who can see what",
        body: "Access is by role. The school decides who sees fees, marks and records. Every change is recorded: who did what, and when.",
      },
      {
        title: "This page",
        body: "This is the public summary of how Ankur handles school data. It is not the contract. Demo requests on this site store the name, school and phone only in your browser until you send them to us on WhatsApp or by phone.",
      },
    ],
  },
  terms: {
    title: "Terms",
    updated: "Updated 26 November 2026",
    sections: [
      {
        title: "The product",
        body: "Ankur is school management software for English-medium schools. The modules a school uses, and the fee, are agreed with that school. Pricing on this site is an invitation to ask, not a quote.",
      },
      {
        title: "A demo",
        body: "A 15-minute demo is a conversation. It does not start a subscription. We move a school’s data only after the school asks us to, and the school checks it before go-live.",
      },
      {
        title: "School data",
        body: "Ankur reads a school’s records to answer questions. It does not change those records on its own. The school keeps its data, with role-based access and an audit trail.",
      },
      {
        title: "Contact",
        body: "Questions about these terms: hello@getankur.ai. Demos and pricing: sales@getankur.ai or +880 1975-053808. 34 Awal Center, Kemal Ataturk, Banani C/A, Dhaka-1213.",
      },
    ],
  },
  notFound: {
    title: "That page is not on this site.",
    body: "The product, the vision and pricing are still here.",
    home: "Back to Ankur",
  },
};
