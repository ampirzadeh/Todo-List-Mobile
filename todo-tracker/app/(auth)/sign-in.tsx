import { Alert } from 'react-native';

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
import { styles } from '@/lib/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';

const SignIn = () => {
  const handleSignIn = async (values: typeof initialValues) => {
    try {
      const signInResponse = await authClient.signIn.email({
        email: values.email,
        password: values.password,
      });
      Alert.alert(JSON.stringify(signInResponse));
      if (signInResponse.error) {
        Alert.alert("Error", signInResponse.error.message);
        return;
      }
    } catch (err) {
      Alert.alert(JSON.stringify({ email: err }));
      return;
    }
  };

  const initialValues = { email: '', password: '' }
  return (
    <SafeAreaView style={styles.authScreen}>
      <Image
        alt="Logo"
        source={require('@/assets/images/icon.png')}
        style={styles.logo}
      />

      <View style={{ marginVertical: 16, alignItems: 'center' }}>
        <Text variant="headlineLarge">
          Sign in
        </Text>
        <Text variant="bodyLarge" >
          Please sign in to your account
        </Text>
      </View>

      <Formik
        validateOnMount
        initialValues={initialValues}
        onSubmit={handleSignIn}
        validationSchema={Yup.object().shape({
          email: Yup.string()
            .min(3, 'Email must be at least 3 characters')
            .max(64, 'Email cannot be more than 64 characters')
            .email('Pleas enter a valid email address')
            .required('Please enter an email'),
          password: Yup.string().required('Please enter a password'),
        })}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, isValid }) => (
          <View>
            <Surface elevation={0}>
              <TextInput
                maxLength={64}
                label="Email"
                value={values.email}
                error={!!errors.email}
                onBlur={handleBlur('email')}
                right={64 - values.email.length}
                placeholder="Enter your email..."
                onChangeText={handleChange('email')}
              />
              <HelperText type="error" visible={!!errors.email}>
                {errors.email}
              </HelperText>
            </Surface>

            <Surface elevation={0}>
              <TextInput
                secureTextEntry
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


            <Button mode="contained" onPress={() => handleSubmit()} disabled={!isValid}>
              Sign in
            </Button>
          </View>
        )}
      </Formik>

      <Link href="/(auth)/sign-up" asChild>
        <Button mode='text'> Sign up </Button>
      </Link>
    </SafeAreaView>
  )
}

export default SignIn
