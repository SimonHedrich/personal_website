/** Publications and talks, newest first. Titles stay in their original language. */
export interface Publication {
  year: string;
  title: string;
  venue: { en: string; de: string };
  /** Where the title links to, unless `project` is set. */
  url?: string;
  /** Project slug: the title links to that project's page on this site instead. */
  project?: string;
  /** Secondary links shown after the venue, e.g. Zenodo (DOI) or PDF. */
  links?: { label: string; url: string }[];
  bibtex?: string;
}

export const publications: Publication[] = [
  {
    year: '2026',
    title: 'Real-Time Object Recognition with Neural Networks on Embedded Platforms',
    venue: { en: "Master's thesis · Hochschule Karlsruhe, with inovex", de: 'Masterarbeit · Hochschule Karlsruhe, bei inovex' },
    project: 'master-thesis',
    links: [{ label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.24789169' }],
    bibtex: `@mastersthesis{hedrich2026realtime,
  author = {Hedrich, Simon},
  title  = {Real-Time Object Recognition with Neural Networks on Embedded Platforms},
  school = {Hochschule Karlsruhe},
  year   = {2026},
  doi    = {10.5281/zenodo.24789169}
}`,
  },
  {
    year: '2026',
    title: 'Mastering the Hex: A Case Study in Reinforcement Learning for Strategy Games',
    venue: { en: 'Talk · PyCon DE & PyData 2026', de: 'Vortrag · PyCon DE & PyData 2026' },
    url: 'https://pycon.de/archive/2026/talks/mastering-the-hex-a-case-study-in-reinforcement-learning-for-strategy-games/',
  },
  {
    year: '2025',
    title: 'Generative Outpainting for Robust Human Pose Estimation from Partial Views',
    venue: { en: 'Conference paper · with M. Möller and A. Laubenheimer', de: 'Konferenzbeitrag · mit M. Möller und A. Laubenheimer' },
    project: 'outpainting',
    links: [{ label: 'PDF', url: 'https://www.h-ka.de/fileadmin/Hochschule_Karlsruhe_HKA/Bilder_WE-ISRG/Publications/Generative_Outpainting_for_Robust_Human_Pose_Estimation_from_Partial_Views.pdf' }],
    bibtex: `@inproceedings{moeller2025outpainting,
  author = {M{\\"o}ller, Matthias and Hedrich, Simon and Laubenheimer, Astrid},
  title  = {Generative Outpainting for Robust Human Pose Estimation from Partial Views},
  year   = {2025}
}`,
  },
  {
    year: '2025',
    title: 'Generating synthetic datasets using inpainting for the optimization of object detectors',
    venue: { en: "Bachelor's thesis · Hochschule Karlsruhe, with inovex", de: 'Bachelorarbeit · Hochschule Karlsruhe, bei inovex' },
    project: 'bachelor-thesis',
    links: [{ label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.22882790' }],
    bibtex: `@thesis{hedrich2025inpainting,
  author = {Hedrich, Simon},
  title  = {Generating synthetic datasets using inpainting for the optimization of object detectors},
  type   = {Bachelor's thesis},
  school = {Hochschule Karlsruhe},
  year   = {2025},
  doi    = {10.5281/zenodo.22882790}
}`,
  },
];
