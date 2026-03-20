import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { Avatar, Card, Text, Button } from 'react-native-paper';
import { RootStackParamList } from '../../navigation/AppNavigator';

type UserDetailRouteProp = RouteProp<RootStackParamList, 'UserDetail'>;

export default function UserDetailScreen() {
  const route = useRoute<UserDetailRouteProp>();
  const navigation = useNavigation<any>();
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          <Avatar.Image size={96} source={{ uri: user.avatar }} />
          <Text style={styles.name}>
            {user.first_name} {user.last_name}
          </Text>
          <Text style={styles.email}>{user.email}</Text>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button
            mode="contained"
            onPress={() =>
              navigation.navigate('UserForm', {
                mode: 'edit', user, onSuccess: () => {
                  navigation.goBack();
                }
              })
            }
          >
            Edit User
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F9FAFB',
  },
  card: {
    borderRadius: 16,
    paddingVertical: 8,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 8,
  },
  name: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  email: {
    fontSize: 16,
    color: '#6B7280',
  },
  actions: {
    justifyContent: 'center',
    paddingBottom: 16,
  },
});
