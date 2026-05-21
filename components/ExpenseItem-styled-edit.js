// importação do react e o hook userState para o controle de estado 

import React, { useState} from 'react';
// importa os componentes nativos para construção da interface 

import{
    View,        //container de layout
    TextInput,   // campo de entrade de texto 
    Text,        // exibição de texto
    TouchableOpacity,   //botão personalizavel 
    FlatList,
    StyleSheet,
    Alert
} from 'react-native';
 
// componetente principal 

export default HomeScreen(){
    //estado para os campos do formulário 
    const[descricao,setDescricao] = useState (''); //descrição de gastos 
    const [valor,setValor] = useState ('');   // valor do gasto 
    const [gastos,setGastos] = useState ([]); // Lista dos gastos 
    const [editandoId, setEditandoId] = useState (null); //Id do item a ser editado 

//função para adicionar um novo gasto ou atualizar um existente 

const adicionarOuAtualizarGasto = () =>{
    //validação campos não podem estar vazios 

    if(!descricao || !valor){
        Alert.alert('Erro', 'Preencha todos os campos ');
        return;
    }
}
}