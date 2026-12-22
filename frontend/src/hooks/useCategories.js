import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoryError, setCategoryError] = useState('');

  const fetchCategories = useCallback(async () => {
    try {
      setLoadingCategories(true);
      setCategoryError('');
      const response = await api.get('/categories/');
      setCategories(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Erro ao buscar categorias:', err);
      setCategoryError('Não foi possível carregar as categorias.');
    } finally {
      setLoadingCategories(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = useCallback(async (name) => {
    const trimmed = String(name || '').trim();
    if (!trimmed) return null;

    const response = await api.post('/categories/', { name: trimmed });
    const created = response.data;

    setCategories((prev) => {
      if (prev.some((cat) => cat.id === created.id)) return prev;
      return [...prev, created].sort((a, b) => a.name.localeCompare(b.name));
    });

    return created;
  }, []);

  return {
    categories,
    setCategories,
    loadingCategories,
    categoryError,
    refetchCategories: fetchCategories,
    createCategory,
  };
}