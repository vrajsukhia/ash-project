import { useTranslation } from 'react-i18next';

const milestones = [
  {
    year: '2022',
    titleKey: 'about.milestones.2022.title',
    descKey: 'about.milestones.2022.desc',
  },
  {
    year: '2023',
    titleKey: 'about.milestones.2023.title',
    descKey: 'about.milestones.2023.desc',
  },
  {
    year: '2024',
    titleKey: 'about.milestones.2024.title',
    descKey: 'about.milestones.2024.desc',
  },
];

const partners = [
  { nameKey: 'about.partners.mea.name', roleKey: 'about.partners.mea.role' },
  { nameKey: 'about.partners.indiapost.name', roleKey: 'about.partners.indiapost.role' },
  { nameKey: 'about.partners.vfs.name', roleKey: 'about.partners.vfs.role' },
  { nameKey: 'about.partners.nic.name', roleKey: 'about.partners.nic.role' },
  { nameKey: 'about.partners.uidai.name', roleKey: 'about.partners.uidai.role' },
];

const team = [
  { nameKey: 'about.team.ashray.name', roleKey: 'about.team.ashray.role' },
  { nameKey: 'about.team.rahil.name', roleKey: 'about.team.rahil.role' },
  { nameKey: 'about.team.niyati.name', roleKey: 'about.team.niyati.role' },
  { nameKey: 'about.team.nisha.name', roleKey: 'about.team.nisha.role' },
];

function About() {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <section className="card">
        <h1>{t('about.mission')}</h1>
        <p>
          {t('about.missionDesc')}
        </p>
      </section>

      <section className="card">
        <h2>{t('about.partnerships')}</h2>
        <div className="partner-grid">
          {partners.map((partner) => (
            <div key={partner.nameKey} className="partner-card">
              <h3>{t(partner.nameKey)}</h3>
              <p>{t(partner.roleKey)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>{t('about.milestones')}</h2>
        <div className="timeline">
          {milestones.map((milestone) => (
            <div key={milestone.year} className="timeline-item">
              <span className="timeline-year">{milestone.year}</span>
              <div>
                <h3>{t(milestone.titleKey)}</h3>
                <p>{t(milestone.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>{t('about.team')}</h2>
        <div className="grid grid-2">
          {team.map((member) => (
            <div key={member.nameKey} className="team-card">
              <div className="icon-circle">👤</div>
              <h3>{t(member.nameKey)}</h3>
              <p>{t(member.roleKey)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
