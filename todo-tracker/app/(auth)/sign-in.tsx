import { Alert, StyleSheet } from 'react-native';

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

const styles = StyleSheet.create({
  minWidth: {
    minWidth: 500
  },
  screen: {
    flex: 1,
    gap: 16,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    height: 125,
    width: 125,
    borderRadius: 16,
    marginBottom: 32,
    marginHorizontal: 'auto',
  }
})

const SignIn = () => {
  const handleSignIn = async (values: typeof initialValues) => {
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
    <Surface style={styles.screen}>
      <Image
        alt="Logo"
        source={require('@/assets/images/icon.png')}
        style={styles.logo}
      />

      <Text variant="headlineLarge">
        Sign in
      </Text>
      <Text variant="bodyLarge" >
        Please sign in to your account
      </Text>

      <Formik
        initialValues={initialValues}
        onSubmit={handleSignIn}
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
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <>
            <Surface style={styles.minWidth} elevation={0}>
              <TextInput
                maxLength={64}
                label="Username"
                value={values.username}
                error={!!errors.username}
                onBlur={handleBlur('username')}
                right={64 - values.username.length}
                placeholder="Enter your username..."
                onChangeText={handleChange('username')}
              />
              <HelperText type="error" visible={!!errors.username}>
                {errors.username}
              </HelperText>
            </Surface>

            <Surface style={styles.minWidth} elevation={0}>
              <TextInput
                maxLength={64}
                label="Password"
                value={values.password}
                error={!!errors.password}
                onBlur={handleBlur('password')}
                right={64 - values.password.length}
                placeholder="Enter your password..."
                onChangeText={handleChange('password')}
              />
              <HelperText type="error" visible={!!errors.password}>
                {errors.password}
              </HelperText>
            </Surface>


            <Button style={styles.minWidth} mode="contained" onPress={() => handleSubmit()}>
              Sign in
            </Button>
          </>
        )}
      </Formik>

      <Link style={styles.minWidth} href="/(auth)/sign-up" asChild>
        <Button mode='contained-tonal'> Sign up </Button>
      </Link>
    </Surface>
  )
}

export default SignIn

