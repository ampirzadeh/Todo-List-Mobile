import { Alert, View } from 'react-native';

import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { Formik } from 'formik'
import React from 'react'
import {
  Button,
  Surface,
  TextInput,
  HelperText,
  Text,
} from 'react-native-paper'
import * as Yup from 'yup'
import { authClient } from '@/lib/auth-client';
import { styles as authScreenStyles } from '@/lib/styles';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignUp = () => {
  const handleSignUp = async (values: typeof initialValues) => {
    const signInResponse = await authClient.signIn.email({
      email: values.username,
      password: values.password,
    });
    if (signInResponse.error) {
      Alert.alert("Error", signInResponse.error.message);
      return;
    }
  };

  const initialValues = { username: '', password: '' }
  return (
    <SafeAreaView style={authScreenStyles.screen}>
      <Image
        alt="Logo"
        source={require('@/assets/images/icon.png')}
        style={authScreenStyles.logo}
      />

      <View style={{ marginVertical: 16, alignItems: 'center' }}>
        <Text variant="headlineLarge">
          Sign up
        </Text>
        <Text variant="bodyLarge" >
          Please create a new account
        </Text>
      </View>

      <Formik
        validateOnMount
        initialValues={initialValues}
        onSubmit={handleSignUp}
        validationSchema={Yup.object().shape({
          username: Yup.string()
            .min(3, 'Username must be at least 3 characters')
            .max(64, 'Username cannot be more than 64 characters')
            .required('Please enter a username'),
          password: Yup.string()
            .min(8, 'Password must be at least 8 characters.')
            .matches(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
              'Must include 1 uppercase, 1 lowercase, 1 number and 1 special case character',
            )
            .required('Please enter a password'),
        })}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, isValid }) => (
          <View>
            <Surface elevation={0}>
              <TextInput
                maxLength={64}
                label="Username"
                value={values.username}
                error={!!errors.username}
                onBlur={handleBlur('username')}
                right={64 - values.username.length}
                placeholder="Choose a username..."
                onChangeText={handleChange('username')}
              />
              <HelperText type="error" visible={!!errors.username}>
                {errors.username}
              </HelperText>
            </Surface>

            <Surface elevation={0}>
              <TextInput
                maxLength={64}
                label="Password"
                value={values.password}
                error={!!errors.password}
                onBlur={handleBlur('password')}
                right={64 - values.password.length}
                placeholder="Enter a password..."
                onChangeText={handleChange('password')}
              />
              <HelperText type="error" visible={!!errors.password}>
                {errors.password}
              </HelperText>
            </Surface>


            <Button mode="contained" onPress={() => handleSubmit()} disabled={!isValid}>
              Sign up
            </Button>
          </View>
        )}
      </Formik>

      <Link href="/(auth)/sign-in" asChild>
        <Button mode='text'> Sign in </Button>
      </Link>
    </SafeAreaView>
  )
}

export default SignUp
