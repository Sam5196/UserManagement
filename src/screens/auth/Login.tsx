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
import CustomInput from '../../components/CustomInput';
import { _loginuser } from '../../assets';
import { authStore } from '../../store/authStore';

export default function LoginScreen({ navigation }: any) {
  const { control, handleSubmit } = useForm();

  const {
    hydrateFromCache,
    clearError,
    login,
    isAuthenticated,
    loading,
    error,
  } = authStore();

  useEffect(() => {
    hydrateFromCache();
    clearError();
  }, [hydrateFromCache, clearError]);

  useEffect(() => {
    if (isAuthenticated) {
      navigation.replace('Users');
    }
  }, [isAuthenticated, navigation]);

  const onSubmit = async (data: any) => {
    const ok = await login(data.email, data.password);
    if (ok) navigation.replace('Users');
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
              <Text style={styles.title}>Login Here</Text>
            </View>

            <View style={styles.form}>
              <CustomInput
                control={control}
                name="email"
                label="Email"
                keyboardType="email-address"
                leftIcon="email"
                rules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Enter a valid email',
                  },
                }}
              />

              <CustomInput
                control={control}
                name="password"
                label="Password"
                secureTextEntry
                leftIcon="lock-outline"
                rules={{
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Minimum 6 characters',
                  },
                }}
              />
            </View>

            {error ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit)}
              loading={loading}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              Login
            </Button>

            <Text style={styles.footerText}>
              New here?{' '}
              <Text
                style={styles.linkText}
                onPress={() => {
                  clearError();
                  navigation.navigate('Register');
                }}
              >
                Create an account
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
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#4F46E5',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  card: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 4,
    width: '100%',
  },
  form: {
    marginTop: 12,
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
    fontWeight: '600',
  },
  errorBanner: {
    marginTop: 10,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
  },
  errorText: {
    color: '#B91C1C',
    fontWeight: '600',
  },
  footerText: {
    marginTop: 14,
    textAlign: 'center',
    color: '#6B7280',
  },
  linkText: {
    color: '#4F46E5',
    fontWeight: '800',
  },
});
