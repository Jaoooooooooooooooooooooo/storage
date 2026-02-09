
import React, { useState, useEffect } from 'react';
import { authService } from './services/authService';
import { View, User } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('LOGIN');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authData, setAuthData] = useState({ email: '', password: '', name: '' });
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setCurrentView('DASHBOARD');
    }
  }, []);

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setCurrentView('LOGIN');
    setAuthData({ email: '', password: '', name: '' });
    setMessage({ text: 'Sessão encerrada.', type: 'success' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const result = authService.login(authData.email, authData.password);
    if (result.success) {
      const user = authService.getCurrentUser();
      setCurrentUser(user);
      setCurrentView('DASHBOARD');
      setMessage(null);
    } else {
      setMessage({ text: result.message, type: 'error' });
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const result = authService.register(authData.name, authData.email, authData.password);
    if (result.success) {
      setCurrentView('LOGIN');
      setMessage({ text: 'Conta criada! Agora você pode fazer login.', type: 'success' });
      setAuthData(prev => ({ ...prev, password: '' }));
    } else {
      setMessage({ text: result.message, type: 'error' });
    }
  };

  if (currentView === 'DASHBOARD' && currentUser) {
    return (
      <Layout title="Dashboard de Contatos" showLogout onLogout={handleLogout}>
        <Dashboard user={currentUser} />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
          <div className="text-center mb-8">
            <div className="bg-indigo-600 text-white w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 11h-6"/><path d="M19 8v6"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              {currentView === 'LOGIN' ? 'Acessar Conta' : 'Criar Conta'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {currentView === 'LOGIN' ? 'Entre com seus dados para continuar.' : 'Preencha os campos para se registrar.'}
            </p>
          </div>

          {message && (
            <div className={`mb-6 p-3 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={currentView === 'LOGIN' ? handleLogin : handleRegister} className="space-y-4">
            {currentView === 'REGISTER' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  required
                  value={authData.name}
                  onChange={(e) => setAuthData({ ...authData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
              <input 
                type="email" 
                required
                value={authData.email}
                onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="exemplo@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
              <input 
                type="password" 
                required
                minLength={6}
                value={authData.password}
                onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 mt-2"
            >
              {currentView === 'LOGIN' ? 'Entrar' : 'Registrar'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            {currentView === 'LOGIN' ? (
              <p>Não tem uma conta? <button onClick={() => { setCurrentView('REGISTER'); setMessage(null); }} className="text-indigo-600 font-bold hover:underline">Crie uma agora</button></p>
            ) : (
              <p>Já possui conta? <button onClick={() => { setCurrentView('LOGIN'); setMessage(null); }} className="text-indigo-600 font-bold hover:underline">Faça login</button></p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
