import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Button from '../ui/Button';

export default function CategoryModal({
  isOpen,
  category,
  onClose,
  onSave,
  onDelete,
}) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isOpen && category) {
      setName(category.name || '');
      setError('');
      setConfirmDelete(false);
    }
  }, [isOpen, category]);

  if (!isOpen || !category) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Informe um nome para a categoria.');
      return;
    }

    setError('');
    setIsSaving(true);
    try {
      await onSave(category.id, trimmed);
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao renomear categoria.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setError('');
    setIsDeleting(true);
    try {
      await onDelete(category.id);
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao apagar categoria.');
    } finally {
      setIsDeleting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-brandCard rounded-xl p-6 w-full max-w-md shadow-lg border border-brandBorder"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-brandText mb-4">
          Editar Categoria
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="category-edit-name"
              className="block text-sm font-medium mb-1 text-brandText"
            >
              Nome da Categoria
            </label>
            <input
              id="category-edit-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm bg-gray-50 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
              required
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 font-medium">{error}</p>
          )}

          {confirmDelete && (
            <div className="flex flex-col gap-2 bg-amber-50 p-3 rounded-lg border border-amber-200">
              <span className="text-xs text-amber-900 font-semibold leading-relaxed">
                Apagar esta categoria? Os assuntos dentro dela não serão excluídos — ficarão sem categoria.
              </span>
              <div className="flex justify-end gap-2 pt-1">
                <Button
                  type="button"
                  btnType="cancelar"
                  title="Não"
                  className="text-xs py-1 px-3"
                  disabled={isDeleting}
                  onClick={() => setConfirmDelete(false)}
                />
                <Button
                  type="button"
                  btnType="excluir"
                  title={isDeleting ? 'Apagando...' : 'Sim, Apagar'}
                  className="text-xs py-1 px-3"
                  disabled={isDeleting}
                  onClick={handleDelete}
                />
              </div>
            </div>
          )}

          <div className="flex justify-between items-center gap-2 pt-2 border-t border-gray-100">
            <Button
              type="button"
              btnType="excluir"
              title="Apagar"
              disabled={isSaving || isDeleting}
              onClick={() => setConfirmDelete(true)}
            />

            <div className="flex gap-2">
              <Button
                type="button"
                btnType="cancelar"
                title="Cancelar"
                disabled={isSaving || isDeleting}
                onClick={onClose}
              />
              <Button
                type="submit"
                btnType="criar"
                title={isSaving ? 'Salvando...' : 'Salvar'}
                disabled={isSaving || isDeleting}
              />
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.getElementById('modal')
  );
}