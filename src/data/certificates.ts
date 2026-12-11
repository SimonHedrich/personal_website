/** Certificates listed on the home page; the PDFs are served from public/certificates/. */
export interface Certificate {
  title: string;
  pdf: string;
}

export const certificates: Certificate[] = [
  { title: 'STACKIT AI Engineer Fundamentals', pdf: '/certificates/stackit-ai-engineer-fundamentals.pdf' },
  { title: 'STACKIT Cloud Engineer Fundamentals', pdf: '/certificates/stackit-cloud-engineer-fundamentals.pdf' },
  { title: 'STACKIT Security Engineer Fundamentals', pdf: '/certificates/stackit-security-engineer-fundamentals.pdf' },
  { title: 'STACKIT Partner Fundamentals', pdf: '/certificates/stackit-partner-fundamentals.pdf' },
];
