import { Text, View } from 'react-native';
import { Tela } from '@/components/ui';
import { fonte, espaco, raio, useTema } from '@/theme';
export default function Passaporte(){const {cores}=useTema();return <Tela><Text style={{color:cores.texto,fontSize:fonte.titulo,fontWeight:'bold'}}>📘 Passaporte virtual</Text><View style={{padding:espaco.lg,borderRadius:raio.lg,backgroundColor:cores.superficie,gap:espaco.md}}><Text style={{color:cores.texto}}>Sua coleção de carimbos aparecerá aqui.</Text><Text style={{color:cores.textoSuave}}>Comece registrando seus destinos na próxima etapa.</Text></View></Tela>}
