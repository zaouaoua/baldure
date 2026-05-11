import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import GradientBackground from '../css/utils/linearGradient';
import { FONT } from '../css/utils/font';
import { toast } from '../utils/utils';
import { COLORS } from '../css/utils/color';
import { forgotPassword } from '../utils/api';

const { width, height } = Dimensions.get('window');
const isMobile = width < height;

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = useState('');

  const handleSend = async () => {
    try {
      if (!email || !email.includes('@')) {
        toast('error', 'Erreur', 'Email invalide', 3000, COLORS.toast.red);
        return;
      }

      await forgotPassword(email);
      toast('success', 'Email envoyé', 'Si un compte existe, tu vas recevoir un lien.', 4000, COLORS.toast.green);
      navigation.goBack();
    } catch (error) {
      if (error.status && error.message) {
        toast('error', error.status, error.message, 3000, COLORS.toast.red);
      } else {
        toast('error', 'Erreur', String(error), 3000, COLORS.toast.red);
      }
    }
  };

  return (
    <GradientBackground showLogo={true}>
      <View style={styles.view}>
        <Text style={[FONT.title, { marginBottom: !isMobile ? 70 : 15 }]}>Mot de passe oublié</Text>

        <Text style={[FONT.subTitle, { marginBottom: 5, marginTop: !isMobile ? 30 : 15 }]}>Email</Text>
        <View style={styles.inputView}>
          <TextInput
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            placeholder="Email"
            autoCapitalize="none"
            keyboardType={Platform.OS === 'web' ? 'default' : 'email-address'}
            returnKeyType="done"
            onSubmitEditing={handleSend}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSend}>
          <Text style={FONT.button}>Envoyer</Text>
        </TouchableOpacity>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  input: {
    height: 40,
    width: Platform.OS === 'web' ? '100%' : 250,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderRadius: 20,
    backgroundColor: 'white',
  },
  inputView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#58bdfe',
    width: !isMobile ? 300 : 320,
  },
  button: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#8fd3ff',
    height: 50,
    width: 250,
    borderRadius: 15,
    marginVertical: 10,
  },
});
