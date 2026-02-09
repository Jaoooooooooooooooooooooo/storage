
export interface User {
  id: string;
  nome: string;
  email: string;
  senhaHash: string;
}

export interface Session {
  userId: string;
}

export interface Contact {
  id: string;
  nome: string;
  telefone: string;
  email: string;
}

export type View = 'LOGIN' | 'REGISTER' | 'DASHBOARD';
