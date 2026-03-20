import React from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { Avatar, Button, Text, Card, IconButton } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { launchImageLibrary } from 'react-native-image-picker';
import { User, userStore } from '../../store/userStore';
import CustomInput from '../../components/CustomInput';
import { RootStackParamList } from '../../navigation/AppNavigator';


type UserFormRouteProp = RouteProp<RootStackParamList, 'UserForm'>;

interface FormValues {
  first_name: string;
  last_name: string;
  email: string;
  avatar?: string;
}

const schema = yup.object().shape({
  first_name: yup.string().required('First name is required'),
  last_name: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
});

export default function UserFormScreen() {
  const route = useRoute<UserFormRouteProp>();
  const navigation = useNavigation<any>();
  const { mode , onSuccess} = route.params;
  const existingUser = (route.params as any).user as User | undefined;

  const { addUser, updateUser } = userStore();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      first_name: existingUser?.first_name ?? '',
      last_name: existingUser?.last_name ?? '',
      email: existingUser?.email ?? '',
      avatar: existingUser?.avatar,
    },
  });

  const avatar = watch('avatar');

  const onPickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
    });

    if (result.assets && result.assets[0]?.uri) {
      setValue('avatar', result.assets[0].uri);
    }
  };

  const onSubmit = (values: FormValues) => {
    if (mode === 'add') {
      addUser({
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        avatar:
          values.avatar ??
          'https://ui-avatars.com/api/?name=' +
          encodeURIComponent(
            `${values.first_name} ${values.last_name}`.trim(),
          ),
      });
      navigation.goBack();
      return;
    } else if (existingUser) {
      const updated: User = {
        ...existingUser,
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        avatar:
          values.avatar ??
          existingUser.avatar ??
          'https://ui-avatars.com/api/?name=' +
          encodeURIComponent(
            `${values.first_name} ${values.last_name}`.trim(),
          ),
      };

      updateUser(updated);

      // Replace form with detail so user doesn't land back on list
      // navigation.replace('UserDetail', { user: updated });
      navigation.goBack();
      onSuccess?.();
      return;
    }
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
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <View style={styles.avatarWrapper}>
                <TouchableOpacity onPress={onPickImage} activeOpacity={0.8}>
                  {avatar || existingUser?.avatar ? (
                    <Avatar.Image
                      size={96}
                      source={{
                        uri: avatar || existingUser?.avatar,
                      }}
                    />
                  ) : (
                    <Avatar.Icon size={96} icon="person" />
                  )}
                  <View style={styles.pencilBadge}>
                    <IconButton icon="edit" size={16} iconColor="#fff" />
                  </View>
                </TouchableOpacity>
              </View>
              <Text style={styles.title}>
                {mode === 'add' ? 'Add New User' : 'Edit User'}
              </Text>
              <Text style={styles.subtitle}>
                Fill in the details below to {mode === 'add' ? 'create' : 'update'} a user.
              </Text>
            </View>

            <CustomInput
              control={control}
              name="first_name"
              label="First Name"
              rules={{ required: 'First name is required' }}
              leftIcon="person"
            />

            <CustomInput
              control={control}
              name="last_name"
              label="Last Name"
              rules={{ required: 'Last name is required' }}
              leftIcon="person"
            />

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

            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit)}
              loading={isSubmitting}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              {mode === 'add' ? 'Create User' : 'Save Changes'}
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#F9FAFB',
  },
  card: {
    borderRadius: 16,
    paddingVertical: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrapper: {
    marginBottom: 8,
  },
  pencilBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    backgroundColor: '#4F46E5',
    borderRadius: 999,
  },
  title: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  button: {
    marginTop: 12,
    borderRadius: 10,
  },
  buttonContent: {
    paddingVertical: 6,
  },
});

