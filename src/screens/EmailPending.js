import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import GradientBackground from '../css/utils/linearGradient';
import { FONT } from '../css/utils/font';
import { toast } from '../utils/utils';
import { COLORS } from '../css/utils/color';
import { resendVerification } from '../utils/api';

const { width, height } = Dimensions.get('window');
const isMobile = width < height;

export default function EmailPending() {
  const route = useRoute();
  const navigation = useNavigation();

  const initialEmail = route.params?.email || '';
  const [email] = useState(initialEmail);

  const handleResend = async () => {
    try {
      if (!email || !email.includes('@')) {
        toast('error', 'Erreur', 'Email invalide', 3000, COLORS.toast.red);
        return;
      }
      await resendVerification(email);
      toast('success', 'Envoyé', "Email de validation renvoyé (si le compte existe).", 4000, COLORS.toast.green);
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
        <Text style={[FONT.title, { marginBottom: !isMobile ? 70 : 15 }]}>Validation email</Text>

        <Text style={styles.text}>
          Un email de validation a été envoyé à :
        </Text>
        <Text style={styles.email}>{email}</Text>

        <Text style={styles.text}>
          Tant que tu n'as pas validé, tu ne peux pas te connecter.
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleResend}>
          <Text style={FONT.button}>Renvoyer l'email</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('login')}>
          <Text style={styles.linkText}>J'ai validé, me connecter</Text>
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
  text: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 6,
    maxWidth: 320,
  },
  email: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 14,
    maxWidth: 320,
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
  linkButton: {
    marginTop: 10,
  },
  linkText: {
    color: 'white',
    textDecorationLine: 'underline',
    fontSize: 16,
  },
});
