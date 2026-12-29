import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TemaProvider, useTema, opcoesDaPilha } from '@/theme';
function Pilha(){const {cores,escuro}=useTema();return <><StatusBar style={escuro?'light':'dark'}/><Stack screenOptions={opcoesDaPilha(cores)}><Stack.Screen name="(abas)" options={{headerShown:false}}/></Stack></>}
export default function LayoutRaiz(){return <TemaProvider><Pilha/></TemaProvider>}
