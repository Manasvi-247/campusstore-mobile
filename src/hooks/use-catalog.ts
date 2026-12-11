import { useEffect, useState } from 'react';

import type { Catalog } from '@/types/catalog';
import { friendlyError, toCategory, toProductDetails } from '@/utils/rows';
import { supabase, supabaseConfigError } from '../../utils/supabase';

export type CatalogStatus = 'loading' | 'ready' | 'error';

const EMPTY: Catalog = { categories: [], products: [] };

export function useCatalog() {
  const [catalog, setCatalog] = useState<Catalog>(EMPTY);
  const [status, setStatus] = useState<CatalogStatus>(supabase ? 'loading' : 'error');
  const [error, setError] = useState(supabaseConfigError);

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    Promise.all([
      supabase.from('category').select('id,name,image').order('id'),
      supabase
        .from('products')
        .select('id,name,image,category_id,quantity,price,label,description,tags,trending')
        .order('id'),
    ]).then(([categoryResult, productResult]) => {
      if (!active) return;
      const failure = categoryResult.error ?? productResult.error;
      if (failure) {
        setError(friendlyError(failure.message));
        setStatus('error');
        return;
      }
      setCatalog({
        categories: (categoryResult.data ?? []).map(toCategory),
        products: (productResult.data ?? []).map(toProductDetails),
      });
      setStatus('ready');
    });

    return () => {
      active = false;
    };
  }, []);

  return { catalog, status, error };
}
