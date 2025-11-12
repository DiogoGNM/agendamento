import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { services } from '../../lib/mockData';

const ChooseService = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(services[0].id);
  const navigate = useNavigate();

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
  };

  const handleNext = () => {
    navigate('/schedule', { state: { serviceId: selectedServiceId } });
  };

  return (
    <div className="flex h-screen w-full flex-col">
      <Header
        title="Escolha o Serviço"
        leftAction={
          <button onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        }
      />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className={`flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 bg-white dark:bg-gray-800/50 shadow-lg transition-all duration-300 ${
                selectedServiceId === service.id
                  ? 'border-primary ring-4 ring-primary/20'
                  : 'border-transparent'
              }`}
              onClick={() => handleSelectService(service.id)}
            >
              <div className="relative w-full">
                <img
                  className="h-40 w-full object-cover"
                  src={service.imageUrl}
                  alt={service.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-white text-4xl">
                    water_drop
                  </span>
                  <p className="text-xl font-bold text-white">{service.name}</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 p-4">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-gray-600 dark:text-gray-300">
                    {service.description}
                  </p>
                  {selectedServiceId === service.id && (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                      <span className="material-symbols-outlined text-base text-white">
                        check
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-base">
                      schedule
                    </span>
                    <span>{service.duration} min</span>
                  </div>
                  <p className="text-right text-lg font-bold text-gray-800 dark:text-gray-200">
                    R$ {service.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="sticky bottom-0 z-10 bg-background-light/80 p-4 backdrop-blur-sm dark:bg-background-dark/80">
        <Button onClick={handleNext} size="lg" className="w-full">
          Avançar para Agendar
        </Button>
      </footer>
    </div>
  );
};

export default ChooseService;
