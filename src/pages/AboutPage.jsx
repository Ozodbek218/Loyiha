import { useI18n } from '../context/I18nContext.jsx';
import './AboutPage.css';

const TEAM_COLORS = ['#8B5E3C', '#C68B59', '#6B7B3A', '#4A6D8C', '#9B5B6E', '#7B6B8C', '#5C8A6B', '#8C7B5C'];

export function AboutPage() {
  const { t } = useI18n();
  const members = t.about_page.team_members || [];
  const values = t.about_page.mission_values || [];
  const milestones = t.about_page.milestones || [];
  const stats = t.about_page.stats || [];

  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">{t.about_page.h1}</h1>
        
        <p className="about-lead">
          {t.about_page.lead}
        </p>

        {/* Mission + Image */}
        <div className="about-grid">
          <img
            src="https://www.krosswood.com/cdn/shop/files/Door_S-045_Bedroom_SecondaryGuest_Designer_sSignature_20260329_1.jpg?v=1774888454&width=1024"
            className="about-image"
            alt=""
          />

          <div className="about-mission">
            <h3 className="mission-title">{t.about_page.mission}</h3>
            <p className="mission-text">{t.about_page.mission_text}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {stats.map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <h3 className="section-title">{t.about_page.mission}</h3>
        <div className="values-grid">
          {values.map((v, i) => (
            <div key={i} className="value-card">
              <div className="value-icon">{['✦', '🛡', '⚡', '🌿'][i]}</div>
              <div className="value-title">{v.title}</div>
              <div className="value-text">{v.text}</div>
            </div>
          ))}
        </div>

        {/* Milestones */}
        <div className="milestones-row">
          {milestones.map((m, i) => (
            <div key={i} className="milestone-card">
              <div className="milestone-year">{m.year}</div>
              <div className="milestone-text">{m.text}</div>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <h3 className="team-title">{t.about_page.team}</h3>
        
        <div className="team-grid">
          {members.map((m, i) => {
            const initials = m.name.split(' ').map(w => w[0]).join('').slice(0, 2);
            return (
              <div key={i} className="team-card">
                <div className="team-avatar" style={{ backgroundColor: TEAM_COLORS[i % TEAM_COLORS.length] }}>
                  {initials}
                </div>
                <div className="team-info">
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                  <div className="team-bio">{m.bio}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}