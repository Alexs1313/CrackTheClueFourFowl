import React, { useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { View, Image, StyleSheet, Platform } from 'react-native';
import { welcomeForPlayFlowLoader } from '../CrackTheClueCnsts/welcomeForPlayFlowLoader';
import ForPlayFlowBackground from './Crackthecluebckgrnd';
import { useNavigation } from '@react-navigation/native';

const Crackthecluewlcldr = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const forPlayTimer = setTimeout(() => {
      navigation.replace('Crackthecluewlcm');
    }, 4800);

    return () => clearTimeout(forPlayTimer);
  }, [navigation]);

  return (
    <ForPlayFlowBackground>
      {Platform.OS === 'ios' ? (
        <View style={styles.loadercnt}>
          <Image
            source={require('../../assets/images/forplayflowldrintro.png')}
            style={{ marginBottom: 30 }}
          />
        </View>
      ) : (
        <View style={styles.loadercnt}>
          <Image
            source={require('../../assets/images/icon.png')}
            style={{ width: 350, height: 350, borderRadius: 12 }}
          />
        </View>
      )}

      <View style={styles.loaderwrap}>
        <WebView
          originWhitelist={['*']}
          source={{ html: welcomeForPlayFlowLoader }}
          style={{ width: 220, height: 100, backgroundColor: 'transparent' }}
          scrollEnabled={false}
        />
      </View>
    </ForPlayFlowBackground>
  );
};

const styles = StyleSheet.create({
  loadercnt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 770,
  },
  loaderwrap: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});

export default Crackthecluewlcldr;
