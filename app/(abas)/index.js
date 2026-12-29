import { Text, View, StyleSheet } from 'react-native';
import { Tela } from '@/components/ui';
import { espaco, fonte, raio, useTema } from '@/theme';
export default function Mapa(){const {cores}=useTema();return <Tela><Text style={[s.titulo,{color:cores.texto}]}>🌍 Projeto Viagens e Exploracao</Text><Text style={{color:cores.textoSuave}}>Seu mapa de viagens começa aqui.</Text><View style={[s.cartao,{backgroundColor:cores.superficie,borderColor:cores.borda}]}><Text style={{fontSize:fonte.destaque,textAlign:'center'}}>📍 🗺️ ⭐</Text><Text style={{color:cores.texto,textAlign:'center'}}>Em breve: mapa interativo, destinos visitados e favoritos.</Text></View></Tela>}
const s=StyleSheet.create({titulo:{fontSize:fonte.titulo,fontWeight:'bold'},cartao:{padding:espaco.lg,borderRadius:raio.lg,borderWidth:1,gap:espaco.md}});
