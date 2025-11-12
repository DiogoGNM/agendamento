import { useState } from 'react';
import { Header } from '../../components/Header';
import { appointments, services } from '../../lib/mockData';

const ManageAppointments = () => {
  const [filter, setFilter] = useState('Todos');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'Canceled':
        return 'bg-red-100 text-red-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAppointments =
    filter === 'Todos'
      ? appointments
      : appointments.filter((a) => a.status === filter);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      <Header title="Gerenciar Agendamentos" />
      <main className="flex-1">
        <div className="flex px-4 py-2">
          {/* Search Bar */}
        </div>
        <div className="flex px-4 py-2">
          {['Todos', 'Agendado', 'Concluído', 'Cancelado'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`flex-1 rounded-md px-3 py-1 text-sm font-medium ${
                filter === status
                  ? 'bg-white shadow'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 p-4">
          {filteredAppointments.map((appointment) => {
            const service = services.find(
              (s) => s.id === appointment.serviceId
            );
            return (
              <div
                key={appointment.id}
                className="flex flex-col gap-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <p className="text-slate-900 dark:text-white text-base font-semibold leading-normal">
                      {appointment.customer.name} - {appointment.vehicle.make}{' '}
                      {appointment.vehicle.model} ({appointment.vehicle.licensePlate})
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">
                      {new Date(appointment.date).toLocaleTimeString()} -{' '}
                      {service?.name}
                    </p>
                  </div>
                  <button className="text-slate-500 dark:text-slate-400 -mr-2 -mt-2">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>
                <div className="flex items-center justify-start mt-1">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default ManageAppointments;
