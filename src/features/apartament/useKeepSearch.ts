import { useLocation } from 'react-router-dom';

// Preserve the current query string (filters / view) across internal apartament
// navigation, so shared filters survive moving between listing and explorer.
export function useKeepSearch(): (pathname: string) => { pathname: string; search: string } {
  const { search } = useLocation();
  return (pathname: string) => ({ pathname, search });
}
