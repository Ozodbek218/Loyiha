import { useI18n } from '../context/I18nContext.jsx';
import './AboutPage.css';

export function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">{t.about_page.h1}</h1>
        
        <p className="about-lead">
          {t.about_page.lead}
        </p>

        <div className="about-grid">
          {/* Left Image */}
          <img
            src="https://www.krosswood.com/cdn/shop/files/Door_S-045_Bedroom_SecondaryGuest_Designer_sSignature_20260329_1.jpg?v=1774888454&width=1024"
            className="about-image"
            alt=""
          />

          {/* Mission Section */}
          <div className="about-mission">
            <h3 className="mission-title">{t.about_page.mission}</h3>
            <p className="mission-text">
              {t.about_page.mission_text}
            </p>

            <div className="milestones-grid">
              <div className="milestone-card">2009 — Founded</div>
              <div className="milestone-card">2016 — Blum partner</div>
              <div className="milestone-card">2024 — 2nd workshop</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <h3 className="team-title">{t.about_page.team}</h3>
        
        <div className="team-grid">
          {['Xojiakbar V. — Founder', 'Ahmadxon A. — Lead Designer', 'Ozodbek T. — Master Joiner', 'Otabek A. — PM'].map(n => (
            <div key={n} className="team-member">
              {n}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}