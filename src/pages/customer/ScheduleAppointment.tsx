import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';

const availableTimes = [
  '09:00',
  '10:00',
  '11:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
];

const ScheduleAppointment = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>('11:00');
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/summary', {
      state: {
        ...navigate.location.state,
        date: selectedDate,
        time: selectedTime,
      },
    });
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <Header
        title="Escolha a data e horário"
        leftAction={
          <button onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        }
      />
      <main className="flex-1 pb-28">
        {/* Calendar Picker (Simplified) */}
        <div className="flex items-center justify-center p-4">
          <div className="flex w-full max-w-sm flex-1 flex-col gap-0.5">
            <div className="flex items-center p-1 justify-between">
              <button>
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </button>
              <p className="text-base font-bold">
                {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </p>
              <button>
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
            <div className="grid grid-cols-7 text-center">
              {/* Calendar days would be rendered here */}
              <div className="h-12">1</div>
              <div className="h-12">2</div>
              <div className="h-12">3</div>
              <div className="h-12">4</div>
              <div className="h-12 bg-primary text-white rounded-full">5</div>
              <div className="h-12">6</div>
              <div className="h-12">7</div>
            </div>
          </div>
        </div>
        <div className="px-4">
          <hr />
        </div>
        {/* Time Slot Section */}
        <div>
          <h3 className="text-lg font-bold px-4 pb-2 pt-4">
            Horários para {selectedDate.toLocaleDateString()}
          </h3>
          <div className="flex gap-3 p-4 flex-wrap">
            {availableTimes.map((time) => (
              <button
                key={time}
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg px-4 border ${
                  selectedTime === time
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}
                onClick={() => setSelectedTime(time)}
              >
                <p>{time}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
      <div className="fixed bottom-0 left-0 right-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-t">
        <div className="p-4">
          <Button
            onClick={handleNext}
            disabled={!selectedTime}
            size="lg"
            className="w-full"
          >
            Confirmar e Continuar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleAppointment;
