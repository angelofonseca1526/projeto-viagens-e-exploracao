import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { espaco, useTema } from '@/theme';
export default function Tela({children,rolar=false,comCabecalho=false,style}) {
 const {cores}=useTema();
 return <SafeAreaView edges={comCabecalho?['left','right','bottom']:['top','left','right']} style={[s.flex,{backgroundColor:cores.fundo}]}>{rolar?<KeyboardAvoidingView style={s.flex} behavior="padding"><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.conteudo,{paddingBottom:espaco.xl},style]}>{children}</ScrollView></KeyboardAvoidingView>:<View style={[s.flex,s.conteudo,style]}>{children}</View>}</SafeAreaView>;
}
const s=StyleSheet.create({flex:{flex:1},conteudo:{width:'100%',maxWidth:960,alignSelf:'center',padding:espaco.md,gap:espaco.md}});
