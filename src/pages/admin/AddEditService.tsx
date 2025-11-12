import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { services } from '../../lib/mockData';

const AddEditService = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');

  useEffect(() => {
    if (isEditing) {
      const service = services.find((s) => s.id === id);
      if (service) {
        setName(service.name);
        setDescription(service.description);
        setPrice(service.price.toString());
        setDuration(service.duration.toString());
      }
    }
  }, [id, isEditing]);

  const handleSave = () => {
    // In a real app, you would save the data here
    navigate('/admin/services');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <Header
        title={isEditing ? 'Editar Serviço' : 'Adicionar Novo Serviço'}
        leftAction={
          <button onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        }
      />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-2xl flex-col gap-y-4 p-4 pb-28">
          <div className="flex max-w-[480px] flex-wrap items-end gap-4 py-3">
            <label className="flex w-full flex-col">
              <p className="pb-2 text-base font-medium">Nome do Serviço</p>
              <Input
                placeholder="Ex: Lavagem Completa"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>
          <div className="flex max-w-[480px] flex-wrap items-end gap-4 py-3">
            <label className="flex w-full flex-col">
              <p className="pb-2 text-base font-medium">Descrição</p>
              <textarea
                className="form-input min-h-36 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-slate-300 bg-white p-[15px] text-base font-normal leading-normal placeholder:text-slate-400 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900"
                placeholder="Descreva o que o serviço inclui"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
          </div>
          <div className="flex w-full max-w-[480px] flex-wrap items-end gap-4 py-3">
            <label className="flex min-w-40 flex-1 flex-col">
              <p className="pb-2 text-base font-medium">Valor (R$)</p>
              <Input
                inputMode="decimal"
                placeholder="150,00"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <label className="flex min-w-40 flex-1 flex-col">
              <p className="pb-2 text-base font-medium">Duração (min)</p>
              <Input
                inputMode="numeric"
                placeholder="90"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </label>
          </div>
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 z-10 w-full border-t bg-background-light/80 p-4 backdrop-blur-sm dark:border-slate-800/80 dark:bg-background-dark/80">
        <div className="mx-auto max-w-2xl">
          <Button onClick={handleSave} size="lg" className="w-full">
            Salvar Serviço
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default AddEditService;
