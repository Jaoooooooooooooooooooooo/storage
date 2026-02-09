
import { User, Session } from '../types';
import { storageService } from './storageService';

const USERS_KEY = 'app_users';
const SESSION_KEY = 'app_session';

// Simulação de hash simples (Base64 triplo) conforme solicitado para fins didáticos
const simpleHash = (password: string): string => {
  return btoa(btoa(btoa(password)));
};

export const authService = {
  register: (nome: string, email: string, senha: string): { success: boolean; message: string } => {
    const users = storageService.get<User[]>(USERS_KEY) || [];
    
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Este e-mail já está registrado.' };
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      nome,
      email,
      senhaHash: simpleHash(senha)
    };

    storageService.set(USERS_KEY, [...users, newUser]);
    return { success: true, message: 'Usuário registrado com sucesso!' };
  },

  login: (email: string, senha: string): { success: boolean; message: string; userId?: string } => {
    const users = storageService.get<User[]>(USERS_KEY) || [];
    const user = users.find(u => u.email === email);

    if (!user || user.senhaHash !== simpleHash(senha)) {
      return { success: false, message: 'E-mail ou senha inválidos.' };
    }

    const session: Session = { userId: user.id };
    storageService.set(SESSION_KEY, session);
    
    return { success: true, message: 'Login realizado com sucesso!', userId: user.id };
  },

  logout: (): void => {
    storageService.remove(SESSION_KEY);
  },

  getSession: (): Session | null => {
    return storageService.get<Session>(SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    const session = authService.getSession();
    if (!session) return null;
    
    const users = storageService.get<User[]>(USERS_KEY) || [];
    return users.find(u => u.id === session.userId) || null;
  }
};
