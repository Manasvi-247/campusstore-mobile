import { useEffect, useState } from 'react';

import { Catalog, CATALOG_API_URL, savedCatalog } from '@/data/catalog';

export function useCatalog() {
  const [catalog, setCatalog] = useState<Catalog>(savedCatalog);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let isActive = true;
    fetch(CATALOG_API_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return response.json();
      })
      .then((data: Catalog) => {
        if (!isActive) return;
        setCatalog(data);
        setIsLive(true);
      })
      .catch(() => {
        if (isActive) setIsLive(false);
      });
    return () => {
      isActive = false;
    };
  }, []);

  return { catalog, isLive };
}
