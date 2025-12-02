import { useLanguage } from '@/contexts/language-context';

export const useLocalization = () => {
  const { t } = useLanguage();
  return t;
};
