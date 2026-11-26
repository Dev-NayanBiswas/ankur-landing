export type Messages = {
  skip: string;
  nav: {
    product: string;
    students: string;
    vision: string;
    pricing: string;
    login: string;
    book: string;
    bookShort: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    primary: string;
  };
  hero: {
    tagline: string;
    words: string[];
    sub: string;
    primary: string;
    secondary: string;
    stats: { value: number; suffix: string; label: string }[];
    mockEyebrow: string;
    mockTitle: string;
    mockRows: { label: string; value: string }[];
  };
  tuesday: {
    kicker: string;
    title: string;
    lede: string;
    events: { time: string; title: string; detail: string }[];
  };
  schoolsLabel: string;
  schools: string[];
  office: {
    kicker: string;
    title: string;
    lede: string;
    today: string;
    with: string;
    tabs: { id: string; label: string; today: string; with: string }[];
    fees: {
      receipt: string;
      status: string;
      student: string;
      amount: string;
      copies: string[];
    };
    attendance: {
      rows: { name: string; present: boolean }[];
      present: string;
      absent: string;
      note: string;
    };
    results: {
      subjects: { name: string; grade: string }[];
      cards: string;
      print: string;
    };
    parents: { messages: { when: string; text: string }[] };
  };
  ask: {
    kicker: string;
    title: string;
    lede: string;
    note: string;
    sample: string;
    window: string;
    school: string;
    prompts: {
      id: string;
      question: string;
      steps: string[];
      lead: string;
      rows: { name: string; meta: string; detail: string }[];
    }[];
    placeholder: string;
    send: string;
    replay: string;
    miss: string;
  };
  roles: {
    kicker: string;
    title: string;
    lede: string;
    people: { id: string; label: string; title: string; body: string; points: string[] }[];
    metrics: { label: string; value: string; detail: string }[];
  };
  help: {
    kicker: string;
    title: string;
    lede: string;
    points: { title: string; body: string }[];
    initials: string;
    name: string;
    flagged: string;
    flags: { label: string; detail: string }[];
    nextLabel: string;
    next: string;
  };
  modules: {
    kicker: string;
    title: string;
    lede: string;
    items: { id: string; title: string; body: string }[];
  };
  golive: {
    kicker: string;
    title: string;
    lede: string;
    steps: { when: string; title: string; body: string }[];
  };
  trust: {
    kicker: string;
    title: string;
    points: { title: string; body: string }[];
  };
  quotes: {
    kicker: string;
    title: string;
    items: { quote: string; name: string; role: string; initials: string }[];
    previous: string;
    next: string;
  };
  pricing: {
    kicker: string;
    title: string;
    body: string;
    whatsapp: string;
    phoneLabel: string;
  };
  faq: {
    kicker: string;
    title: string;
    items: { q: string; a: string }[];
  };
  cta: { title: string; body: string; button: string };
  footer: {
    tagline: string;
    blurb: string;
    contact: string;
    salesLabel: string;
    helloLabel: string;
    addressLabel: string;
    privacy: string;
    terms: string;
    rights: string;
  };
  demo: {
    title: string;
    body: string;
    name: string;
    school: string;
    phone: string;
    submit: string;
    close: string;
    thanksTitle: string;
    thanks: string;
    errors: { name: string; school: string; phone: string };
  };
  vision: {
    kicker: string;
    title: string;
    lede: string;
    problemTitle: string;
    problem: string;
    lanes: { title: string; body: string }[];
    soilTitle: string;
    soil: string;
    sproutTitle: string;
    sprout: string;
    going: string;
    horizons: { when: string; title: string; body: string }[];
    founderTitle: string;
    founder: string;
    cta: string;
  };
  privacy: { title: string; updated: string; sections: { title: string; body: string }[] };
  terms: { title: string; updated: string; sections: { title: string; body: string }[] };
  notFound: { title: string; body: string; home: string };
};
