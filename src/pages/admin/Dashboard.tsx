import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200/80 bg-background-light/80 px-4 backdrop-blur-sm dark:border-gray-800/80 dark:bg-background-dark/80">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">
            local_car_wash
          </span>
          <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            CarWash Admin
          </h1>
        </div>
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-gray-800 dark:text-gray-200">
          <span className="material-symbols-outlined">account_circle</span>
        </button>
      </header>
      {/* Main Content */}
      <main className="flex-1">
        {/* Welcome Header */}
        <div className="px-5 pt-8 pb-4">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Bem-vindo, Admin!
          </h2>
          <p className="pt-2 text-base text-gray-600 dark:text-gray-400">
            Você tem 5 agendamentos hoje.
          </p>
        </div>
        {/* Action Cards */}
        <div className="flex flex-col gap-4 p-5">
          <Link
            to="/admin/services/new"
            className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-primary hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">add_circle</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Criar Novo Serviço
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Adicione novos tipos de lavagem ou pacotes.
              </p>
            </div>
            <span className="material-symbols-outlined text-gray-400 transition-transform group-hover:translate-x-1 dark:text-gray-500">
              arrow_forward_ios
            </span>
          </Link>
          <Link
            to="/admin/services"
            className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-primary hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">edit_note</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Administrar Serviços
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Edite preços, descrições ou remova serviços.
              </p>
            </div>
            <span className="material-symbols-outlined text-gray-400 transition-transform group-hover:translate-x-1 dark:text-gray-500">
              arrow_forward_ios
            </span>
          </Link>
          <Link
            to="/admin/appointments"
            className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-primary hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">calendar_month</span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Gerenciar Agendamentos
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Visualize, confirme ou cancele horários.
              </p>
            </div>
            <span className="material-symbols-outlined text-gray-400 transition-transform group-hover:translate-x-1 dark:text-gray-500">
              arrow_forward_ios
            </span>
          </Link>
        </div>
      </main>
      {/* Bottom Navigation Bar */}
      <footer className="sticky bottom-0 z-10 mt-auto flex border-t border-gray-200/80 bg-background-light/80 px-2 pt-2 pb-safe-bottom backdrop-blur-sm dark:border-gray-800/80 dark:bg-background-dark/80 sm:px-4">
        <Link
          to="/admin"
          className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg py-1 text-primary"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            home
          </span>
          <p className="text-xs font-medium tracking-wide">Início</p>
        </Link>
        <Link
          to="/admin/appointments"
          className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg py-1 text-gray-500 dark:text-gray-400"
        >
          <span className="material-symbols-outlined">event</span>
          <p className="text-xs font-medium tracking-wide">Agendamentos</p>
        </Link>
        <Link
          to="/admin/services"
          className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg py-1 text-gray-500 dark:text-gray-400"
        >
          <span className="material-symbols-outlined">design_services</span>
          <p className="text-xs font-medium tracking-wide">Serviços</p>
        </Link>
        <button className="flex flex-1 flex-col items-center justify-end gap-1 rounded-lg py-1 text-gray-500 dark:text-gray-400">
          <span className="material-symbols-outlined">settings</span>
          <p className="text-xs font-medium tracking-wide">Ajustes</p>
        </button>
      </footer>
    </div>
  );
};

export default Dashboard;
