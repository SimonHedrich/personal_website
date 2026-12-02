/**
 * CV content for /cv/ in both languages. No date of birth, phone or address here: the site is
 * public; the PDF CV with personal data is built separately.
 */
import type { Lang } from '../i18n';

export interface Entry {
  period: string;
  title: string;
  place: string;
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
      { period: '02/2027 – 06/2027', title: 'Exchange semester', place: 'Tecnológico de Monterrey, Guadalajara, Mexico' },
      { period: 'since 03/2025', title: 'M.Sc. Computer Science (in progress)', place: 'Hochschule Karlsruhe', note: "Master's thesis at inovex: real-time object recognition on embedded platforms" },
      { period: '03/2021 – 02/2025', title: 'B.Sc. Computer Science', place: 'Hochschule Karlsruhe', note: "Bachelor's thesis at inovex: synthetic datasets via inpainting for object detectors" },
      { period: '10/2018 – 02/2021', title: 'Computer Science (B.Sc.), changed university', place: 'Karlsruhe Institute of Technology (KIT)' },
      { period: '2010 – 2018', title: 'Abitur', place: 'Humboldt-Gymnasium Karlsruhe' },
    ],
    experience: [
      { period: 'since 10/2026', title: 'Working student, Data & AI', place: 'inovex, Karlsruhe' },
      { period: '03/2026 – 09/2026', title: "Master's thesis", place: 'inovex, Karlsruhe' },
      { period: '02/2025 – 02/2026', title: 'Working student, Data & AI', place: 'inovex, Karlsruhe', note: 'inovex-gpt, multi-agent systems, Travel Agent, Zero-Trust Reasoning' },
      { period: '09/2024 – 01/2025', title: "Bachelor's thesis", place: 'inovex, Karlsruhe' },
      { period: '04/2023 – 08/2024', title: 'Working student, Data & AI', place: 'inovex, Karlsruhe', note: 'Research project COSMIC-X: anomaly detection and explainable AI on sensor data' },
      { period: '10/2022 – 03/2023', title: 'Internship, Data & AI', place: 'inovex, Karlsruhe' },
      { period: '10/2021 – 09/2022', title: 'Tutor, introduction to Java programming', place: 'Hochschule Karlsruhe' },
    ],
    volunteering: [{ period: 'since 2016', title: 'Youth leader', place: 'Jugendfreizeit- und Bildungswerk Karlsruhe', note: 'Leading holiday camps for children and teenagers' }],
    languages: [
      { name: 'German', level: 'native' },
      { name: 'English', level: 'fluent' },
    ],
    skills: skills('en'),
  },
  de: {
    headings: { education: 'Ausbildung', experience: 'Berufserfahrung', volunteering: 'Ehrenamt', languages: 'Sprachen', skills: 'Kenntnisse' },
    education: [
      { period: '02/2027 – 06/2027', title: 'Auslandssemester', place: 'Tecnológico de Monterrey, Guadalajara, Mexiko' },
      { period: 'seit 03/2025', title: 'M.Sc. Informatik (laufend)', place: 'Hochschule Karlsruhe', note: 'Masterarbeit bei inovex: Echtzeit-Objekterkennung auf Embedded-Plattformen' },
      { period: '03/2021 – 02/2025', title: 'B.Sc. Informatik', place: 'Hochschule Karlsruhe', note: 'Bachelorarbeit bei inovex: synthetische Datensätze per Inpainting für Objektdetektoren' },
      { period: '10/2018 – 02/2021', title: 'Informatik (B.Sc.), Hochschulwechsel', place: 'Karlsruher Institut für Technologie (KIT)' },
      { period: '2010 – 2018', title: 'Abitur', place: 'Humboldt-Gymnasium Karlsruhe' },
    ],
    experience: [
      { period: 'seit 10/2026', title: 'Werkstudent Daten & KI', place: 'inovex, Karlsruhe' },
      { period: '03/2026 – 09/2026', title: 'Masterarbeit', place: 'inovex, Karlsruhe' },
      { period: '02/2025 – 02/2026', title: 'Werkstudent Daten & KI', place: 'inovex, Karlsruhe', note: 'inovex-gpt, Multi-Agenten-Systeme, Travel Agent, Zero-Trust Reasoning' },
      { period: '09/2024 – 01/2025', title: 'Bachelorarbeit', place: 'inovex, Karlsruhe' },
      { period: '04/2023 – 08/2024', title: 'Werkstudent Daten & KI', place: 'inovex, Karlsruhe', note: 'Forschungsprojekt COSMIC-X: Anomalieerkennung und Explainable AI auf Sensordaten' },
      { period: '10/2022 – 03/2023', title: 'Praktikum Daten & KI', place: 'inovex, Karlsruhe' },
      { period: '10/2021 – 09/2022', title: 'Tutor, Einführung in die Programmierung mit Java', place: 'Hochschule Karlsruhe' },
    ],
    volunteering: [{ period: 'seit 2016', title: 'Jugendleiter', place: 'Jugendfreizeit- und Bildungswerk Karlsruhe', note: 'Leitung von Kinder- und Jugendfreizeiten in den Ferien' }],
    languages: [
      { name: 'Deutsch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'fließend' },
    ],
    skills: skills('de'),
  },
};
