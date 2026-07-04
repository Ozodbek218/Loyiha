import { useI18n } from '../context/I18nContext.jsx';
import './LangSwitch.css';

export function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div className="flex items-center rounded-full bg-[#ece3d8] dark:bg-zinc-800 p-1 text-[11.5px] font-medium">
      {['uz', 'ru', 'en'].map(l => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 rounded-full transition ${lang === l ? 'bg-white dark:bg-zinc-700 shadow text-elite-primary dark:text-[#dfb792]' : 'text-zinc-600 dark:text-zinc-300'}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
