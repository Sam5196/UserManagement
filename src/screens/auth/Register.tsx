import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { useForm } from 'react-hook-form';
import { Button, Text, Card } from 'react-native-paper';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import CustomInput from '../../components/CustomInput';
import { _loginuser } from '../../assets';
import { authStore } from '../../store/authStore';

type FormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup
    .string()
    .min(6, 'Minimum 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Confirm password is required'),
});

export default function RegisterScreen({ navigation }: any) {
  const {
    register,
    loading,
    error,
    hydrateFromCache,
    isAuthenticated,
    clearError,
  } = authStore();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    hydrateFromCache();
    clearError();
    if (isAuthenticated) {
      navigation.replace('Users');
    }
  }, [hydrateFromCache, isAuthenticated, navigation, clearError]);

  const onSubmit = async (values: FormValues) => {
    const ok = await register(values.email, values.password);
    if (!ok) return;

    navigation.replace('Login');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Card style={styles.card} mode="elevated">
          <Card.Content>
            <View style={styles.header}>
              <View>
                <Image
                  source={_loginuser}
                  style={styles.image}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.title}>Create your account</Text>
            </View>

            {error ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <CustomInput
              control={control}
              name="email"
              label="Email"
              keyboardType="email-address"
              leftIcon="email"
            />

            <CustomInput
              control={control}
              name="password"
              label="Password"
              secureTextEntry
              leftIcon="lock-outline"
            />

            <CustomInput
              control={control}
              name="confirmPassword"
              label="Confirm Password"
              secureTextEntry
              leftIcon="lock-outline"
            />

            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit)}
              loading={loading || isSubmitting}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              Register
            </Button>

            <Text style={styles.footerText}>
              Already have an account?{' '}
              <Text
                style={styles.linkText}
                onPress={() => {
                  clearError();
                  navigation.navigate('Login');
                }}
              >
                Login
              </Text>
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  header: {
    marginBottom: 18,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 6,
    textAlign: 'center',
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 6,
  },
  card: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 4,
    width: '100%',
  },
  errorBanner: {
    marginBottom: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
  },
  errorText: {
    color: '#B91C1C',
    fontWeight: '600',
  },
  button: {
    marginTop: 10,
    borderRadius: 10,
  },
  buttonContent: {
    paddingVertical: 6,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  footerText: {
    marginTop: 14,
    textAlign: 'center',
    color: '#6B7280',
  },
  linkText: {
    color: '#4F46E5',
    fontWeight: '700',
  },
});

