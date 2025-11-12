import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { services } from '../../lib/mockData';

const ManageServices = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <Header
        title="Administração de Serviços"
        leftAction={
          <button onClick={() => navigate('/admin')}>
            <span className="material-symbols-outlined">menu</span>
          </button>
        }
        rightAction={
          <button onClick={() => navigate('/admin/services/new')}>
            <span className="material-symbols-outlined">add</span>
          </button>
        }
      />
      <main className="flex-1 overflow-y-auto pb-8">
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col gap-4 p-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-40 w-full bg-slate-200 dark:bg-slate-800">
                  <img
                    alt={service.name}
                    className="h-full w-full object-cover"
                    src={service.imageUrl}
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                    {service.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {service.description}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-sm font-medium">
                    <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                      <span className="material-symbols-outlined text-base">
                        attach_money
                      </span>
                      R$ {service.price.toFixed(2)}
                    </span>
                    <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                      <span className="material-symbols-outlined text-base">
                        schedule
                      </span>
                      {service.duration} min
                    </span>
                  </div>
                  <div className="mt-4 flex w-full gap-3">
                    <Button
                      onClick={() => navigate(`/admin/services/edit/${service.id}`)}
                      className="flex-1"
                    >
                      <span className="material-symbols-outlined text-lg">edit</span>
                      Editar
                    </Button>
                    <Button variant="ghost" className="border border-red-500/50 bg-red-500/10 text-red-600 hover:bg-red-500/20">
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManageServices;
