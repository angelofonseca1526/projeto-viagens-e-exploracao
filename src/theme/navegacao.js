import { Ionicons } from '@expo/vector-icons';
export const opcoesDaPilha = cores => ({ headerStyle:{backgroundColor:cores.superficie}, headerTintColor:cores.primaria, contentStyle:{backgroundColor:cores.fundo} });
export const opcoesDasAbas = cores => ({ headerShown:false, tabBarActiveTintColor:cores.primaria, tabBarInactiveTintColor:cores.textoSuave, tabBarStyle:{backgroundColor:cores.superficie,borderTopColor:cores.borda}, sceneStyle:{backgroundColor:cores.fundo} });
export const iconeDaAba = nome => ({color,size}) => <Ionicons name={nome} color={color} size={size}/>;
