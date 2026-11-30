'use client';

import { useTranslation, Language } from '@/lib/i18n/TranslationContext';
import { Dropdown, DropdownOption } from './Dropdown';

const SUPPORTED_LANGUAGES: DropdownOption<Language>[] = [
  { value: 'en', label: 'English' },
  { value: 'it', label: 'Italiano' },
  { value: 'fr', label: 'Français' },
];

export function LanguageSelector() {
  const { t, language, setLanguage } = useTranslation();

  return (
    <Dropdown<Language>
      value={language}
      options={SUPPORTED_LANGUAGES}
      onChange={setLanguage}
      label={t('settings.language')}
      className="min-w-[120px]"
    />
  );
}