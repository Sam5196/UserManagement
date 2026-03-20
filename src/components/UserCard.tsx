import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Avatar, IconButton } from 'react-native-paper';

interface Props {
  user: any;
  onPress: () => void;
  onDelete: () => void;
}

export default function UserCard({ user, onPress, onDelete }: Props) {
  return (
    <Card style={styles.card} onPress={onPress} mode="elevated">
      <Card.Title
        title={`${user.first_name} ${user.last_name}`}
        titleStyle={styles.title}
        subtitle={user.email}
        subtitleStyle={styles.subtitle}
        left={() => (
          <Avatar.Image
            size={44}
            source={{ uri: user.avatar }}
            style={styles.avatar}
          />
        )}
        right={props => (
          <IconButton
            {...props}
            icon="delete"
            onPress={onDelete}
            iconColor="#DC2626"
          />
        )}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 4,
    borderRadius: 14,
  },
  avatar: {
    backgroundColor: '#EEF2FF',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
});
