import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import { Controller } from 'react-hook-form';

interface CustomInputProps {
  control: any;
  name: string;
  label: string;
  rules?: any;
  secureTextEntry?: boolean;
  leftIcon?: string;
  rightIcon?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric';
}

const CustomInput: React.FC<CustomInputProps> = ({
  control,
  name,
  label,
  rules = {},
  secureTextEntry = false,
  leftIcon,
  keyboardType = 'default',
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <View style={styles.container}>
          <TextInput
          autoCapitalize='none'
            label={label}
            mode="outlined"
            value={value}
            onChangeText={onChange}
            secureTextEntry={isSecure}
            keyboardType={keyboardType}
            style={styles.input}
            outlineStyle={styles.outline}
            error={!!error}
            left={leftIcon ? <TextInput.Icon icon={leftIcon} /> : undefined}
            right={
              secureTextEntry ? (
                <TextInput.Icon
                  icon={isSecure ? 'visibility' : 'visibility-off'}
                  onPress={() => setIsSecure(!isSecure)}
                />
              ) : undefined
            }
            onBlur={onBlur}
          />

          {error && (
            <HelperText type="error" visible={true}>
              {error.message || 'Invalid input'}
            </HelperText>
          )}
        </View>
      )}
    />
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#fff',
  },
  outline: {
    borderRadius: 12,
  },
});
