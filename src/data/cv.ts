/**
 * CV content for /cv/ in both languages. No date of birth, phone or address here: the site is
 * public; the PDF CV with personal data is built separately.
 */
import type { Lang } from '../i18n';
import type { OrgId } from './orgs';

export interface Entry {
  /** Fixed id, the same in both languages: anchor on /cv/ and key in `cvProjects`. */
  id: string;
  period: string;
  title: string;
  place: string;
  /** Organisation of the place: the place text links to its website and shows its card. */
  org?: OrgId;
  note?: string;
}

interface Cv {
  headings: { education: string; experience: string; volunteering: string; languages: string; skills: string };
  education: Entry[];
  experience: Entry[];
  volunteering: Entry[];
  languages: { name: string; level: string }[];
  skills: { group: string; items: string[] }[];
}

const skills = (l: Lang) => [
  { group: l === 'en' ? 'Programming' : 'Programmierung', items: ['Python', 'Java', 'Go', 'C/C++', 'TypeScript'] },
  {
    group: 'Machine Learning & Computer Vision',
    items: ['PyTorch', 'TensorFlow/Keras', 'Ultralytics YOLO', 'scikit-learn', 'NumPy', 'pandas', 'Polars', 'Knowledge distillation', 'Diffusion models', 'ONNX · TFLite · NCNN'],
  },
  { group: l === 'en' ? 'LLMs & agents' : 'LLMs & Agenten', items: ['LangChain', 'LangGraph', 'RAG', 'Azure OpenAI', 'OpenRouter', 'Chainlit', 'Streamlit', 'Claude Code'] },
  { group: 'MLOps & Data', items: ['MLflow', 'ClearML', 'Databricks', 'Docker', 'GitLab CI/CD', 'GitHub Actions', 'Terraform', 'Ansible', 'uv'] },
  { group: 'Cloud', items: ['Azure', 'AWS', 'GCP'] },
  { group: l === 'en' ? 'Ways of working' : 'Arbeitsweise', items: ['Scrum (incl. Scrum Master)', 'Kanban', 'Jira', 'AI-assisted development'] },
];

export const cv: Record<Lang, Cv> = {
  en: {
    headings: { education: 'Education', experience: 'Experience', volunteering: 'Volunteering', languages: 'Languages', skills: 'Skills' },
    education: [
      { id: 'exchange', period: '02/2027 – 06/2027', title: 'Exchange semester', place: 'Tecnológico de Monterrey, Guadalajara, Mexico', org: 'tec' },
      { id: 'msc', period: 'since 03/2025', title: 'M.Sc. Computer Science (in progress)', place: 'Hochschule Karlsruhe', org: 'hka', note: "Master's thesis at inovex: real-time object recognition on embedded platforms" },
      { id: 'bsc', period: '03/2021 – 02/2025', title: 'B.Sc. Computer Science (grade 1.4)', place: 'Hochschule Karlsruhe', org: 'hka', note: "Bachelor's thesis at inovex: synthetic datasets via inpainting for object detectors" },
      { id: 'kit', period: '10/2018 – 02/2021', title: 'B.Sc. Computer Science (changed to HKA)', place: 'Karlsruhe Institute of Technology (KIT)', org: 'kit' },
      { id: 'abitur', period: '2010 – 2018', title: 'Abitur', place: 'Humboldt-Gymnasium Karlsruhe', org: 'humboldt' },
    ],
    experience: [
      { id: 'inovex-ws-2026', period: 'since 10/2026', title: 'Working student, Data & AI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-master-thesis', period: '03/2026 – 09/2026', title: "Master's thesis", place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-ws-2025', period: '02/2025 – 02/2026', title: 'Working student, Data & AI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-bachelor-thesis', period: '09/2024 – 01/2025', title: "Bachelor's thesis", place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-ws-2023', period: '04/2023 – 08/2024', title: 'Working student, Data & AI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-internship', period: '10/2022 – 03/2023', title: 'Internship, Data & AI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'hka-tutor', period: '10/2021 – 09/2022', title: 'Tutor, introduction to Java programming', place: 'Hochschule Karlsruhe', org: 'hka' },
    ],
    volunteering: [{ id: 'jfbw', period: 'since 2016', title: 'Youth leader', place: 'Jugendfreizeit- und Bildungswerk Karlsruhe', org: 'jfbw', note: 'Leading holiday camps for children and teenagers' }],
    languages: [
      { name: 'German', level: 'native' },
      { name: 'English', level: 'fluent' },
    ],
    skills: skills('en'),
  },
  de: {
    headings: { education: 'Ausbildung', experience: 'Berufserfahrung', volunteering: 'Ehrenamt', languages: 'Sprachen', skills: 'Kenntnisse' },
    education: [
      { id: 'exchange', period: '02/2027 – 06/2027', title: 'Auslandssemester', place: 'Tecnológico de Monterrey, Guadalajara, Mexiko', org: 'tec' },
      { id: 'msc', period: 'seit 03/2025', title: 'M.Sc. Informatik (laufend)', place: 'Hochschule Karlsruhe', org: 'hka', note: 'Masterarbeit bei inovex: Echtzeit-Objekterkennung auf Embedded-Plattformen' },
      { id: 'bsc', period: '03/2021 – 02/2025', title: 'B.Sc. Informatik (Note 1,4)', place: 'Hochschule Karlsruhe', org: 'hka', note: 'Bachelorarbeit bei inovex: synthetische Datensätze per Inpainting für Objektdetektoren' },
      { id: 'kit', period: '10/2018 – 02/2021', title: 'B.Sc. Informatik (Wechsel an die HKA)', place: 'Karlsruher Institut für Technologie (KIT)', org: 'kit' },
      { id: 'abitur', period: '2010 – 2018', title: 'Abitur', place: 'Humboldt-Gymnasium Karlsruhe', org: 'humboldt' },
    ],
    experience: [
      { id: 'inovex-ws-2026', period: 'seit 10/2026', title: 'Werkstudent Daten & KI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-master-thesis', period: '03/2026 – 09/2026', title: 'Masterarbeit', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-ws-2025', period: '02/2025 – 02/2026', title: 'Werkstudent Daten & KI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-bachelor-thesis', period: '09/2024 – 01/2025', title: 'Bachelorarbeit', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-ws-2023', period: '04/2023 – 08/2024', title: 'Werkstudent Daten & KI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'inovex-internship', period: '10/2022 – 03/2023', title: 'Praktikum Daten & KI', place: 'inovex, Karlsruhe', org: 'inovex' },
      { id: 'hka-tutor', period: '10/2021 – 09/2022', title: 'Tutor, Einführung in die Programmierung mit Java', place: 'Hochschule Karlsruhe', org: 'hka' },
    ],
    volunteering: [{ id: 'jfbw', period: 'seit 2016', title: 'Jugendleiter', place: 'Jugendfreizeit- und Bildungswerk Karlsruhe', org: 'jfbw', note: 'Leitung von Kinder- und Jugendfreizeiten in den Ferien' }],
    languages: [
      { name: 'Deutsch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'fließend' },
    ],
    skills: skills('de'),
  },
};

/**
 * Project links on /cv/, written once for both languages, keyed by entry id. Each link opens
 * the project's hover card (ProjectRef):
 * - `title`: the entry title itself (thesis entries under Experience);
 * - `note`: the entry's note line (thesis notes under Education);
 * - `projects`: one line per project title below the entry (a project may carry a prefix).
 * Checked at build time (`checkCvLinks`).
 */
/** A project in a CV line: its slug, optionally with a prefix such as "Project work: ". */
export type CvProject = string | { slug: string; prefix: Record<Lang, string> };

export const cvLinks: Record<string, { title?: string; note?: string; projects?: CvProject[] }> = {
  'inovex-master-thesis': { title: 'master-thesis' },
  'inovex-ws-2025': { projects: ['travel-agent', 'zero-trust-reasoning', 'startup-creator', 'inovex-gpt'] },
  'inovex-bachelor-thesis': { title: 'bachelor-thesis' },
  'inovex-ws-2023': { projects: ['cosmic-x'] },
  msc: { note: 'master-thesis', projects: [{ slug: 'outpainting', prefix: { en: 'Project work: ', de: 'Projektarbeit: ' } }] },
  bsc: { note: 'bachelor-thesis' },
};

const entriesOf = (lang: Lang) => [...cv[lang].experience, ...cv[lang].education, ...cv[lang].volunteering];
const slugsOf = (id: string) => {
  const l = cvLinks[id];
  return l ? [l.title, l.note, ...(l.projects ?? []).map((p) => (typeof p === 'string' ? p : p.slug))].filter(Boolean) as string[] : [];
};

/**
 * Throws if the CV ids differ between the languages, if `cvLinks` names an unknown entry or
 * project slug, or links a note on an entry without one. `slugs`: all project slugs.
 */
export function checkCvLinks(slugs: string[]) {
  const ids = entriesOf('en').map((e) => e.id);
  if (ids.join() !== entriesOf('de').map((e) => e.id).join()) throw new Error('cv.ts: entry ids differ between en and de');
  for (const id of Object.keys(cvLinks)) {
    if (!ids.includes(id)) throw new Error(`cv.ts: cvLinks names unknown entry "${id}"`);
    for (const slug of slugsOf(id)) if (!slugs.includes(slug)) throw new Error(`cv.ts: unknown project "${slug}" under "${id}"`);
    if (cvLinks[id].note && (['en', 'de'] as Lang[]).some((l) => !entriesOf(l).find((e) => e.id === id)?.note)) {
      throw new Error(`cv.ts: cvLinks links the note of "${id}", which has none`);
    }
  }
}
