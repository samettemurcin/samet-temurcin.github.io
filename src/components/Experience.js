import styles from './Experience.module.css';
import { publicAsset } from '../publicAsset';

const experiences = [
  {
    logoSrc: publicAsset('/images/AvTechTyee.png'),
    company: 'AvTechTyee',
    title: 'Quality Engineering Intern',
    date: 'July 2026 - Present | Washington, WA',
    skills: ['CMM', 'Power BI', 'Oracle', 'Avante', 'Agile', 'Data Visualization'],
    bullets: [
      'Earned CMM (Coordinate Measuring Machine) operator certification through hands-on training and currently developing an automated measurement and reporting project to reduce dimensional error margins and produce to-spec golden parts for precision-machined components supplied to Boeing aerospace programs',
      'Build Power BI dashboards using AI-assisted tools to visualize calibration and quality-inspection data from structures team inspection reports and engineering drawings, collaborating in an Agile workflow while using Avante and Oracle to cross-check production schedules and part data for dimensional-tolerance analysis',
    ],
  },
  {
    logoSrc: publicAsset('/images/1772594512179.png'),
    company: 'The Benevolent Bandwidth',
    title: 'Contributor | Developer',
    date: 'Feb 2026 - Present | Remote',
    skills: [
      'Python',
      'Kotlin',
      'ML Kit',
      'Android SDK',
      'ETL',
      'Unit Testing',
      'Open Food Facts API',
    ],
    bullets: [
      'Built an end-to-end OCR pipeline for an open-source Android ingredient scanner using ML Kit Text Recognition v2 and Kotlin, replacing a stubbed flow with live on-device inference',
      'Designed OcrEngine, OcrNormalizer, and OcrResult components following an ETL pattern; built a rules-based NOVA classifier covering 30+ ultra-processing markers',
      'Managed data governance for a 400+ product dataset sourced from the Open Food Facts API: cleaned and validated records with multi-language auto-translation, enforced data-quality standards across classification logic, and wrote 9 unit tests that caught 2 data errors before release',
    ],
  },
  {
    logoSrc: publicAsset('/images/Miuul.png'),
    company: 'Miuul',
    title: 'Data Analyst Intern',
    date: 'Oct 2023 - Feb 2024 | Remote',
    skills: ['Python', 'SQL', 'Scikit-learn', 'Tableau', 'Machine Learning'],
    bullets: [
      'Developed ML models (logistic regression, decision trees) for churn prediction, improving retention by 15% with 85% accuracy',
      'Built interactive Tableau dashboards for reporting and visualization, communicating analytical insights to cross-functional team members and stakeholders',
      'Analyzed customer behavior patterns using Python and SQL to inform pricing strategy and retention decisions for sales leadership',
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-heading">
      <div className={styles.inner}>
        <h2 id="experience-heading" className={styles.heading}>
          Experience
        </h2>

        <ol className={styles.timeline}>
          {experiences.map((job) => (
            <li key={job.company} className={styles.item}>
              <div className={styles.marker} aria-hidden="true">
                <span className={styles.dot} />
              </div>
              <article className={styles.card}>
                <div className={styles.cardRow}>
                  <div className={styles.logo}>
                    <img
                      src={job.logoSrc}
                      alt=""
                      className={styles.logoImg}
                      width={48}
                      height={48}
                    />
                  </div>
                  <div className={styles.cardMain}>
                    <h3 className={styles.company}>{job.company}</h3>
                    <p className={styles.jobTitle}>{job.title}</p>
                    <p className={styles.date}>{job.date}</p>
                    <ul className={styles.skills} aria-label="Skills">
                      {job.skills.map((skill) => (
                        <li key={skill} className={styles.pill}>
                          {skill}
                        </li>
                      ))}
                    </ul>
                    <ul className={styles.bullets}>
                      {job.bullets.map((text) => (
                        <li key={text} className={styles.bullet}>
                          {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
