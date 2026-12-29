import { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { cores } from './tokens';
const Contexto = createContext(null);
export function TemaProvider({ children }) {
 const sistema = useColorScheme();
 const [escuro, setEscuro] = useState(sistema === 'dark');
 useEffect(() => setEscuro(sistema === 'dark'), [sistema]);
 return <Contexto.Provider value={{ cores: escuro ? cores.escuro : cores.claro, escuro, alternarTema: () => setEscuro(valor => !valor) }}>{children}</Contexto.Provider>;
}
export function useTema() { const valor = useContext(Contexto); if (!valor) throw new Error('TemaProvider ausente'); return valor; }
