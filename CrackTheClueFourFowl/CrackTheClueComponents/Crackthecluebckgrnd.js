import { ImageBackground, ScrollView } from 'react-native';
import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../CrackTheClueStore/Crackthecluecntxt';
import { forPlayBackgrounds } from '../CrackTheClueCnsts/forPlayBackgrounds';

const Crackthecluebckgrnd = ({ children }) => {
  const { forPlayFlowId, setForPlayFlowId } = useStore();

  useEffect(() => {
    loadForPlayBackground();
  }, []);

  const loadForPlayBackground = async () => {
    const savedForPlayBg = await AsyncStorage.getItem('forplayflow_background');
    setForPlayFlowId(savedForPlayBg ? parseInt(savedForPlayBg) : 1);
  };

  const selectedBG = forPlayBackgrounds[forPlayFlowId] || forPlayBackgrounds[1];

  return (
    <ImageBackground source={selectedBG} style={{ flex: 1 }} blurRadius={1}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </ImageBackground>
  );
};

export default Crackthecluebckgrnd;
