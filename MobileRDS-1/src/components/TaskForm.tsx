/**
 * componente do formulario de tarefas
 * permite criar novas tarefas com titulo e descrição
 */

import {
     View, Text,TextInput,TouchableOpacity, StyleSheet
} from 'react-native'
import type { TaskFormProps } from '../types'
import {
    colors, spacing, typography, borderRadius, shadows
} from '../styles/theme'
import { TextInput } from 'react-native/types_generated/index'

function TaskForm({
    form,
    onSubmit,
    onChange,
    submitting = false,
    editingTaskId = null,
    onCancelEdit
}: Readonly<TaskFormProps>){
return (
    //Container principal do formulario
    <View style= {styles.container}>
    <Text style={styles.tittle}>
    {editingTaskId == null ? 
    'Adicionar nova tarefa' :
     'Editar tarefa'}
    </Text>

    <View style= {Styles.formGroup}>
        <Text style= {styles.label}> 
            Titulo
        </Text>
        <TextInput
         style= {Styles.input, styles}
         placeholder="Digite o titulo da tarefa"
         value={form.title}
         onChangeText={(text) => onChange('title', text)}
         editable={!submitting}
        />
    </View>

    <View style= {Styles.formGroup}>
        <Text style= {styles.label}> 
            Descrição
        </Text>
        <TextInput
         style= {[Styles.input, styles.textarea]}
         placeholder="Adicione uma descrição (opcional)"
         value={form.description}
         onChangeText={(text) => onChange('description', text)}
         multiline
         numberOfLines={3}
         editable={!submitting}
        />
    </View>


    </View>







)
}