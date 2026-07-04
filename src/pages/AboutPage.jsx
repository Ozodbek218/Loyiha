import { useI18n } from '../context/I18nContext.jsx';
import './AboutPage.css';

export function AboutPage() {
  const { t } = useI18n();
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
      <h1 className="font-display text-[44px]">{t.about_page.h1}</h1>
      <p className="text-zinc-600 dark:text-zinc-300 text-[17px] max-w-3xl mt-3">{t.about_page.lead}</p>
      <div className="grid lg:grid-cols-2 gap-10 mt-8">
        <img
          src="https://images.pexels.com/photos/7166633/pexels-photo-7166633.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1100&h=720"
          className="rounded-3xl object-cover h-[380px] w-full ring-1 ring-[#e5d4c3] dark:ring-zinc-800"
          alt=""
        />
        <div>
          <h3 className="font-display text-[28px] mb-2">{t.about_page.mission}</h3>
          <p className="text-zinc-600 dark:text-zinc-300">{t.about_page.mission_text}</p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-white dark:bg-zinc-900 rounded-xl px-4 py-4 ring-1 ring-[#eadfd2] dark:ring-zinc-800">2009 — Founded</div>
            <div className="bg-white dark:bg-zinc-900 rounded-xl px-4 py-4 ring-1 ring-[#eadfd2] dark:ring-zinc-800">2016 — Blum partner</div>
            <div className="bg-white dark:bg-zinc-900 rounded-xl px-4 py-4 ring-1 ring-[#eadfd2] dark:ring-zinc-800">2024 — 2nd workshop</div>
          </div>
        </div>
      </div>
      <h3 className="font-display text-[30px] mt-12 mb-4">{t.about_page.team}</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {['Rustam X. — Founder', 'Aziza K. — Lead Designer', 'Timur N. — Master Joiner', 'Malika S. — PM'].map(n => (
          <div key={n} className="bg-white dark:bg-zinc-900 rounded-2xl p-5 ring-1 ring-[#eadfd2] dark:ring-zinc-800 text-zinc-800 dark:text-zinc-200">{n}</div>
        ))}
      </div>
    </div>
  );
}
