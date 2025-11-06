import * as Yup from 'yup'

import { Button, FAB, HelperText, IconButton, List, Modal, Portal, Surface, Text, TextInput, Tooltip } from 'react-native-paper';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { View, ScrollView } from 'react-native';
import { styles } from '@/lib/styles';
import { FC, useState } from 'react';
import { Formik } from 'formik';
import { useMaterial3ThemeContext } from '@/lib/theme';

import useSWR from 'swr'
import { authClient } from '@/lib/auth-client';
import Storage from '@/lib/storage';

interface APIError {
  success: boolean
  message: string
}
interface ITodoItem {
  id: number
  title: string
  description: string
  createdAt: number
  done: number
}
type APITodos = { todos: ITodoItem[] }
type APIResponse = APIError | APITodos

const fetcher = (url: string, token: string) => {
  fetch(`https://efe2e78ed38c.ngrok-free.app${url}`, {
    headers: {
      Authorization: `Bearer ${token}`
    },
  }).then(r => r.json())
}

const TodoItem: FC<ITodoItem> = ({ title, description, createdAt, id, done }) => {
  const deleteItem = () => {

  }
  const doneItem = () => {

  }

  const getFormattedDate = () => {
    const d = new Date(createdAt * 1000) // convert from seconds to milliseconds
    return d.getDate().toString()
  }

  return (
    <Tooltip key={`item-${id}`} title={getFormattedDate()}>
      <List.Item
        title={title}
        description={description}
        onPress={() => { }}
        titleStyle={done ? { textDecorationStyle: 'solid', textDecorationLine: 'line-through', textDecorationColor: '#ddd' } : {}}
        descriptionStyle={done ? { textDecorationStyle: 'solid', textDecorationLine: 'line-through', textDecorationColor: '#ddd' } : {}}
        disabled={!!done}
        right={() => {
          return (
            <>
              <IconButton iconColor='red' icon='delete' onPress={deleteItem} />
              <IconButton iconColor='green' icon='check' onPress={doneItem} />
            </>
          )
        }}
      />
    </Tooltip>
  )
}

const TodoList = ({ index, done }: { done: boolean, index: number }) => {
  const token = Storage.getItem("bearer_token");
  console.log(token)
  const { data, isLoading, error } = useSWR<APIResponse>([`/todos?page=${index}&done=${+done}`, token], ([url, token]) => fetcher(url, token));
  if (isLoading || !data || error) return <View><Text>{JSON.stringify({ data, error })}</Text></View>
  if ('success' in data) return <SafeAreaView> <View> <Text>{data.message}</Text> </View> </SafeAreaView>
  return data.todos.map(item => <TodoItem key={item.id} {...item} />)
}

const TodoListSection: FC<{ subheader: string, done: boolean }> = ({ subheader, done }) => {
  const pages = []
  const [cnt, setCnt] = useState(1)
  for (let i = 1; i <= cnt; i++) {
    pages.push(<TodoList done={done} index={i} key={i} />)
  }

  return (
    <List.Section>
      <List.Subheader>{subheader}</List.Subheader>
      {pages}
    </List.Section>
  )
}

const TodoForm: FC<{ onDismiss: () => void }> = ({ onDismiss }) => {
  const addItem = () => {

  }

  const initialValues = {
    title: '',
    description: ''
  }

  return (
    <Formik
      validateOnMount
      initialValues={initialValues}
      onSubmit={addItem}
      validationSchema={Yup.object().shape({
        title: Yup.string()
          .max(64, 'Task cannot be more than 64 characters')
          .required('Please enter a title'),
        description: Yup.string().optional(),
      })}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, isValid }) => (
        <View style={{ gap: 6 }}>
          <View>
            <Surface elevation={0}>
              <TextInput
                maxLength={64}
                label="Title"
                value={values.title}
                error={!!errors.title}
                onBlur={handleBlur('title')}
                right={64 - values.title.length}
                placeholder="What to do..."
                onChangeText={handleChange('title')}
              />
              <HelperText type="error" visible={!!errors.title}>
                {errors.title}
              </HelperText>
            </Surface>

            <Surface elevation={0}>
              <TextInput
                maxLength={64}
                label="Description"
                value={values.description}
                error={!!errors.description}
                onBlur={handleBlur('description')}
                right={64 - values.description.length}
                placeholder="What not to do..."
                onChangeText={handleChange('description')}
              />
              <HelperText type="error" visible={!!errors.description}>
                {errors.description}
              </HelperText>
            </Surface>
          </View>

          <View style={{ gap: 4 }}>
            <Button mode="contained" onPress={() => handleSubmit()} disabled={!isValid}>
              Add
            </Button>
            <Button mode="text" onPress={onDismiss}>
              Dismiss
            </Button>
          </View>
        </View>
      )}
    </Formik>
  )
}

export default function HomeScreen() {
  const p = useSafeAreaInsets()

  const [newTodoModal, setNewModalTodo] = useState(false);
  const showModal = () => setNewModalTodo(true);
  const hideModal = () => setNewModalTodo(false);

  const { theme } = useMaterial3ThemeContext();
  const containerStyle = {
    backgroundColor: theme.dark.surface,
    margin: 20,
    padding: 20,
    gap: 32
  };

  return (
    <SafeAreaView style={styles.homeScreen}>
      <Portal>
        <Modal visible={newTodoModal} onDismiss={hideModal} contentContainerStyle={containerStyle}>
          <Text variant='headlineLarge'> Add a new to-do </Text>

          <TodoForm onDismiss={hideModal} />
        </Modal>
      </Portal>

      <Text variant='displayLarge'> To-Do's </Text>

      <Button onPress={() => {
        authClient.signOut()
      }}>
        Sign out
      </Button>

      <ScrollView>
        <TodoListSection subheader='Not yet complete' done={false} />
        {/* <TodoListSection subheader='Completed' done={true} /> */}
      </ScrollView>

      <FAB
        icon='plus'
        size='large'
        style={{ ...styles.fab, bottom: p.bottom * 2, right: p.bottom }} // nice positioning trick
        onPress={showModal}
      />
    </SafeAreaView>
  );
}
