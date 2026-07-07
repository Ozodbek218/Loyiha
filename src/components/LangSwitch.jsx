import { useI18n } from '../context/I18nContext.jsx';
import './LangSwitch.css';

export function LangSwitch() {
  const { lang, setLang } = useI18n();

  return (
    <div className="lang-switch">
      {['uz', 'ru', 'en'].map(l => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`lang-btn ${lang === l ? 'lang-btn-active' : 'lang-btn-inactive'}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}