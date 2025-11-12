export const services = [
  {
    id: '1',
    name: 'Lavagem Simples',
    description: 'Limpeza externa e aspiração interna.',
    price: 50.0,
    duration: 30,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpdNLN-t6umddZ-sg2RrSZTeS2I_IPNVxSfFf4iht9vrR_3VT1a1w3-NLn2GSK8l4LkDShE7I8txoeZuite26DMzAdFtc9HAJDUPoC8OBbN03CTnOCCUAOxn_BV9GzXunj6VRGYcsX9leLIDg6aYr3cV_BC8Mp6YuwFYXCZUXNyBiYaMRqc0nUf8Qj1l-4Ph-Jub6kNCeSVdAsqEYQcLVe3ya6FG5ucjfh1s5NU3Nyw05pYCdHOXAOgpZbZyugO5eaGyKUeyszCU0',
  },
  {
    id: '2',
    name: 'Lavagem Detalhada',
    description: 'Limpeza completa com cera e cuidados especiais.',
    price: 120.0,
    duration: 90,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-bPpg7BpF6wNbIK4rsgZ9qldKUnbEgm0X3cmfWO_qOjv-yEVylZGTaLYv2PVIV1jeK3ldI8Wq-FnC8t88yOCb6wNiVB4Vx6LgfMhuZgidjOJY-Wvw7Yaw2dQj-gijBZRLczvjp8d29j3v-G9VdQqacmmsj9hUzuJtUh9rAx2U0JZyBhJV6OEp2rWVGtTccviSlj2y4sUxoVvFJzRYAZ1gdhiJWMykbEU2KuvByHuMENl6-zvWbrsi7AI9gJTalGyz_WyS2lAvLvI',
  },
  {
    id: '3',
    name: 'Polimento Técnico',
    description: 'Restauração do brilho e proteção da pintura.',
    price: 250.0,
    duration: 240,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcoOV8hXGrlbZx1NxmMiJ5gvNWhSdWbog10QBJnmaa7_FfHgwpeYa7DBSE_vCvgsdkVSopbKrPAWePeyb7nHicW4E8EWAOWqAwEqqjOqlqor6mYZh9ISmfAZqUdpyOMoYTqJh83sbrNu2B9XGG4sZ7Av72cMUOVBfFJX9eAmoWh_Di_73a0mH3Vm_IwhJ83jCBbiRn20HdHldGShUXGJOzXlJa3vseqjtL-V0apnirMHKzhUZqdfRu1E_0-M6ErRza9OCZMxEz0rc',
  },
];

export const user = {
  name: 'Test User',
  email: 'test@example.com',
  vehicle: {
    make: 'Fiat',
    model: 'Cronos',
    licensePlate: 'ABC-1234',
  },
};

export const appointments = [
  {
    id: '1',
    serviceId: '2',
    date: '2023-10-25T14:30:00',
    status: 'Confirmed',
    vehicle: {
      make: 'Honda',
      model: 'Civic',
      licensePlate: 'BRA-2E19',
    },
    customer: {
      name: 'Ana Paula',
    },
  },
  {
    id: '2',
    serviceId: '3',
    date: '2023-10-25T10:00:00',
    status: 'Completed',
    vehicle: {
      make: 'Toyota',
      model: 'Corolla',
      licensePlate: 'FEV-2024',
    },
    customer: {
      name: 'Ricardo Mendes',
    },
  },
  {
    id: '3',
    serviceId: '1',
    date: '2023-10-26T10:00:00',
    status: 'Canceled',
    vehicle: {
      make: 'Jeep',
      model: 'Renegade',
      licensePlate: 'ABC-1234',
    },
    customer: {
      name: 'Fernanda Lima',
    },
  },
  {
    id: '4',
    serviceId: '1',
    date: '2023-10-26T11:30:00',
    status: 'Pending',
    vehicle: {
      make: 'Chevrolet',
      model: 'Onix',
      licensePlate: 'XYZ-9876',
    },
    customer: {
      name: 'Carlos Souza',
    },
  },
];
