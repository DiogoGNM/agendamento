import { Header } from '../../components/Header';
import { appointments, services } from '../../lib/mockData';

const MyAppointments = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Header title="Meus Agendamentos" />
      <main className="flex-1 pb-24">
        <nav className="sticky top-16 z-10 bg-background-light dark:bg-background-dark">
          <div className="flex border-b border-gray-200 dark:border-gray-800">
            <a
              className="flex flex-1 flex-col items-center justify-center border-b-[3px] border-primary py-3 text-primary"
              href="#"
            >
              <p className="text-sm font-bold">Próximos</p>
            </a>
            <a
              className="flex flex-1 flex-col items-center justify-center border-b-[3px] border-b-transparent py-3 text-gray-500 dark:text-gray-400"
              href="#"
            >
              <p className="text-sm font-bold">Histórico</p>
            </a>
          </div>
        </nav>
        <div className="flex flex-col gap-3 p-4">
          {appointments.map((appointment) => {
            const service = services.find((s) => s.id === appointment.serviceId);
            if (!service) return null;
            return (
              <div
                key={appointment.id}
                className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">soap</span>
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {service.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {appointment.vehicle.make} {appointment.vehicle.model}
                    </p>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {new Date(appointment.date).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      appointment.status === 'Confirmed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {appointment.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="text-sm font-semibold text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">
                      Reagendar
                    </button>
                    <button className="text-sm font-semibold text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-500">
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <div className="fixed bottom-6 right-6 z-20">
        <button className="flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105">
          <span className="material-symbols-outlined">add</span>
        </button>
      </div>
    </div>
  );
};

export default MyAppointments;
