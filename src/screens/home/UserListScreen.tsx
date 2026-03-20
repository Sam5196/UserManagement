import React, { useEffect, useLayoutEffect } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';
import { FAB, IconButton, Text as PaperText } from 'react-native-paper';
import { userStore } from '../../store/userStore';
import UserCard from '../../components/UserCard';
import { authStore } from '../../store/authStore';

export default function UserListScreen({ navigation }: any) {
  const {
    users,
    loading,
    error,
    fetchUsers,
    loadMore,
    deleteUser,
    hydrateFromCache: hydrateUsersFromCache,
  } = userStore();

  const { logout, isAuthenticated, hydrateFromCache, hydrated } = authStore();

  useEffect(() => {
    hydrateFromCache();
  }, [hydrateFromCache]);

  useEffect(() => {
    if (!hydrated) return;

    if (!isAuthenticated) {
      navigation.replace('Login');
      return;
    }

    hydrateUsersFromCache();
    fetchUsers(1);
  }, [
    fetchUsers,
    isAuthenticated,
    hydrated,
    navigation,
    hydrateUsersFromCache,
  ]);

  const renderItem = ({ item }: any) => (
    <UserCard
      user={item}
      onPress={() => navigation.navigate('UserDetail', { user: item })}
      onDelete={() => deleteUser(item.id)}
    />
  );

  const renderEmpty = () => {
    if (loading) {
      return null;
    }

    return (
      <View style={styles.emptyContainer}>
        <PaperText style={styles.emptyTitle}>No users yet</PaperText>
        <PaperText style={styles.emptySubtitle}>
          Pull to refresh or add a new user.
        </PaperText>
      </View>
    );
  };
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon="logout"
          size={24}
          onPress={() => {
            logout();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          }}
        />
      ),
    });
  }, [navigation, logout]);
  return (
    <View style={styles.container}>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <IconButton
            icon="refresh"
            size={24}
            onPress={() => fetchUsers(1)}
            iconColor="#4F46E5"
          />
        </View>
      ) : null}

      <FlatList
        data={users}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && users.length > 0 ? (
            <ActivityIndicator style={{ margin: 16 }} />
          ) : null
        }
        ListEmptyComponent={renderEmpty}
        refreshing={loading && users.length === 0}
        onRefresh={() => fetchUsers(1)}
      />

      <FAB
        icon="add"
        style={styles.fab}
        color="#fff"
        onPress={() => navigation.navigate('UserForm', { mode: 'add' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 12,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  emptySubtitle: {
    marginTop: 4,
    color: '#6B7280',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FEE2E2',
  },
  errorText: {
    color: '#B91C1C',
    marginRight: 4,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    backgroundColor: '#4F46E5',
  },
});
