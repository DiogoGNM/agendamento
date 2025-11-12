import { useLocation, useNavigate } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { services, user } from '../../lib/mockData';

const BookingSummary = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { serviceId, date, time } = location.state;

  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return <div>Serviço não encontrado</div>;
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Header
        title="Confirme seu Agendamento"
        leftAction={
          <button onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        }
      />
      <main className="flex-grow p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 bg-white dark:bg-gray-800/50 p-4 min-h-[72px] rounded-xl shadow-sm">
            <div className="flex items-center gap-4 flex-grow">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 shrink-0 size-12">
                <span className="material-symbols-outlined text-2xl">local_car_wash</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-gray-900 dark:text-gray-100 text-base font-medium leading-normal line-clamp-1">
                  {service.name}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">
                  Serviço
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-gray-800/50 p-4 min-h-[72px] rounded-xl shadow-sm">
            <div className="flex items-center gap-4 flex-grow">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 shrink-0 size-12">
                <span className="material-symbols-outlined text-2xl">calendar_month</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-gray-900 dark:text-gray-100 text-base font-medium leading-normal line-clamp-1">
                  {new Date(date).toLocaleDateString()}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">
                  {time}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-gray-800/50 p-4 min-h-[72px] rounded-xl shadow-sm">
            <div className="flex items-center gap-4 flex-grow">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 shrink-0 size-12">
                <span className="material-symbols-outlined text-2xl">directions_car</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-gray-900 dark:text-gray-100 text-base font-medium leading-normal line-clamp-1">
                  {user.vehicle.make} {user.vehicle.model} - {user.vehicle.licensePlate}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">
                  Veículo
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="sticky bottom-0 bg-white dark:bg-background-dark p-4 border-t border-gray-200 dark:border-gray-700/50">
        <div className="flex justify-between items-center gap-x-6 py-2 mb-4">
          <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">
            Valor Total
          </p>
          <p className="text-gray-900 dark:text-gray-100 text-xl font-bold leading-normal text-right">
            R$ {service.price.toFixed(2)}
          </p>
        </div>
        <Button
          onClick={() => navigate('/appointments')}
          size="lg"
          className="w-full"
        >
          Confirmar e Agendar
        </Button>
      </footer>
    </div>
  );
};

export default BookingSummary;
