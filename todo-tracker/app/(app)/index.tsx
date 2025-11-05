import * as Yup from 'yup'

import { Button, FAB, HelperText, IconButton, List, Modal, Portal, Surface, Text, TextInput, Tooltip } from 'react-native-paper';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { View, ScrollView } from 'react-native';
import { styles } from '@/lib/styles';
import { useState } from 'react';
import { Formik } from 'formik';
import { useMaterial3ThemeContext } from '@/lib/theme';

export default function HomeScreen() {
  const p = useSafeAreaInsets()

  const done = [
    {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    },
    {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    }
  ]
  const todos = [
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
    , {
      title: 'First item',
      description: 'Item description'
    },
    {
      title: 'Second item',
      description: 'Item description'
    },
    {
      title: 'Third item',
      description: 'Item description'
    }
  ]

  const deleteItem = (idx: number) => {

  }
  const doneItem = (idx: number) => {

  }
  const addItem = () => {

  }

  const [visible, setVisible] = useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const { theme } = useMaterial3ThemeContext();
  const containerStyle = {
    backgroundColor: theme.dark.surface,
    margin: 20,
    padding: 20,
    gap: 32
  };

  const initialValues = {
    title: '',
    description: ''
  }

  return (
    <SafeAreaView style={{ ...styles.screen, justifyContent: undefined, paddingVertical: 15, paddingRight: 0 }}>
      <Portal>
        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={containerStyle}>
          <Text variant='headlineLarge'> Add a new to-do </Text>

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
                  <Button mode="text" onPress={hideModal}>
                    Dismiss
                  </Button>
                </View>
              </View>
            )}
          </Formik>
        </Modal>
      </Portal>

      <Text variant='displayLarge'> To-Do's </Text>

      <ScrollView>
        <List.Section>
          <List.Subheader>Not yet completed</List.Subheader>
          {todos.map((data, idx) => {
            return (
              <Tooltip title="DATE ADDEDE TODO">
                <List.Item
                  title={data.title}
                  description={data.description}
                  key={`item-${idx}`}
                  onPress={() => { }}
                  right={() => {
                    return (
                      <>
                        <IconButton iconColor='red' icon='delete' onPress={() => deleteItem(idx)} />
                        <IconButton iconColor='green' icon='check' onPress={() => doneItem(idx)} />
                      </>
                    )
                  }}
                />
              </Tooltip>
            )
          })}
        </List.Section>
        <List.Section>
          <List.Subheader>Completed</List.Subheader>
          {done.map((data, idx) => {
            return (
              <Tooltip title="DATE ADDED TODO">
                <List.Item
                  title={data.title}
                  description={data.description}
                  key={`item-${idx}`}
                  onPress={() => { }}
                  titleStyle={{ textDecorationStyle: 'solid', textDecorationLine: 'line-through', textDecorationColor: '#ddd' }}
                  descriptionStyle={{ textDecorationStyle: 'solid', textDecorationLine: 'line-through', textDecorationColor: '#ddd' }}
                  disabled
                  right={() => {
                    return (
                      <>
                        <IconButton iconColor='red' icon='delete' onPress={() => deleteItem(idx)} />
                        <IconButton iconColor='green' icon='check' onPress={() => doneItem(idx)} />
                      </>
                    )
                  }}
                />
              </Tooltip>
            )
          })}
        </List.Section>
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
