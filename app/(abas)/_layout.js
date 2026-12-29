import { Tabs } from 'expo-router';
import { iconeDaAba, opcoesDasAbas, useTema } from '@/theme';
export default function LayoutAbas(){const {cores}=useTema();return <Tabs screenOptions={opcoesDasAbas(cores)}><Tabs.Screen name="index" options={{title:'Mapa',tabBarIcon:iconeDaAba('map-outline')}}/><Tabs.Screen name="passaporte" options={{title:'Passaporte',tabBarIcon:iconeDaAba('book-outline')}}/><Tabs.Screen name="sobre" options={{title:'Sobre',tabBarIcon:iconeDaAba('information-circle-outline')}}/></Tabs>}
