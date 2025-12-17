import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageBackground,
  Modal,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import Crackthecluebckgrnd from '../CrackTheClueComponents/Crackthecluebckgrnd';
import { useStore } from '../CrackTheClueStore/Crackthecluecntxt';
import { forPlayFlowBackgroundsList } from '../CrackTheClueData/forPlayFlowGameData';

const Cracktheclueswp = () => {
  const navigation = useNavigation();
  const [forPlayFlowTotalScore, setForPlayFlowTotalScore] = useState(0);
  const [forPlayFlowCurrentBg, setForPlayFlowCurrentBg] = useState(1);
  const [forPlayFlowBoughtBackgrounds, setForPlayFlowBoughtBackgrounds] =
    useState([1]);
  const [forPlayFlowConfirmVisible, setForPlayFlowConfirmVisible] =
    useState(false);
  const [forPlayFlowSelectedBg, setForPlayFlowSelectedBg] = useState(null);
  const { updateForPlayFlowBackground } = useStore();

  useEffect(() => {
    forPlayFlowLoadData();
  }, []);

  const forPlayFlowLoadData = async () => {
    const savedForPlayScores = await AsyncStorage.getItem(
      'forplayflow_total_score',
    );
    setForPlayFlowTotalScore(
      savedForPlayScores ? parseInt(savedForPlayScores) : 0,
    );

    const savedForPlayBackground = await AsyncStorage.getItem(
      'forplayflow_background',
    );
    setForPlayFlowCurrentBg(
      savedForPlayBackground ? parseInt(savedForPlayBackground) : 1,
    );

    const savedForPlayBoughtBackgrounds = await AsyncStorage.getItem(
      'forplayflow_bought_backgrounds',
    );
    setForPlayFlowBoughtBackgrounds(
      savedForPlayBoughtBackgrounds
        ? JSON.parse(savedForPlayBoughtBackgrounds)
        : [1],
    );
  };

  const forPlayFlowHandlePressBuy = selectedBg => {
    if (selectedBg.price > forPlayFlowTotalScore) return;
    setForPlayFlowSelectedBg(selectedBg);
    setForPlayFlowConfirmVisible(true);
  };

  const forPlayFlowConfirmBuy = async () => {
    const forPlayBg = forPlayFlowSelectedBg;
    if (!forPlayBg) return;

    const updated = [...forPlayFlowBoughtBackgrounds];
    if (!updated.includes(forPlayBg.id)) updated.push(forPlayBg.id);
    await AsyncStorage.setItem(
      'forplayflow_bought_backgrounds',
      JSON.stringify(updated),
    );
    await AsyncStorage.setItem('forplayflow_background', String(forPlayBg.id));
    await AsyncStorage.setItem(
      'forplayflow_total_score',
      String(forPlayFlowTotalScore - forPlayBg.price),
    );

    setForPlayFlowBoughtBackgrounds(updated);
    setForPlayFlowCurrentBg(forPlayBg.id);
    setForPlayFlowTotalScore(prev => prev - forPlayBg.price);

    updateForPlayFlowBackground(forPlayBg.id);

    setForPlayFlowConfirmVisible(false);
    setForPlayFlowSelectedBg(null);
  };

  const forPlayFlowSwitchBackground = async selectedBg => {
    updateForPlayFlowBackground(selectedBg.id);
    await AsyncStorage.setItem('forplayflow_background', String(selectedBg.id));
    setForPlayFlowCurrentBg(selectedBg.id);
  };

  return (
    <Crackthecluebckgrnd>
      <View style={styles.forPlayFlowContainer}>
        <View style={styles.forPlayFlowEggRow}>
          <Image
            source={require('../../assets/images/forplayflowegggame.png')}
          />
          <Text style={styles.forPlayFlowEggText}>
            X {forPlayFlowTotalScore}
          </Text>
        </View>

        <ImageBackground
          source={require('../../assets/images/forplayflowgameboard.png')}
          style={styles.forPlayFlowTitleBoard}
        >
          <Text style={styles.forPlayFlowTitle}>Egg Swap Station</Text>
        </ImageBackground>

        <View style={styles.forPlayFlowGrid}>
          {forPlayFlowBackgroundsList.map(currBack => {
            const isForPlayBought = forPlayFlowBoughtBackgrounds.includes(
              currBack.id,
            );
            const isForPlayUsing = forPlayFlowCurrentBg === currBack.id;
            const notForPlayEnough =
              currBack.price > forPlayFlowTotalScore && !isForPlayBought;

            return (
              <ImageBackground
                key={currBack.id}
                source={require('../../assets/images/forplayflores.png')}
                style={styles.forPlayFlowFrame}
              >
                <Image
                  source={currBack.image}
                  style={styles.forPlayFlowCardImage}
                />
                <TouchableOpacity
                  activeOpacity={0.7}
                  disabled={
                    isForPlayUsing || (!isForPlayBought && notForPlayEnough)
                  }
                  onPress={() => {
                    if (isForPlayBought) {
                      forPlayFlowSwitchBackground(currBack);
                    } else {
                      forPlayFlowHandlePressBuy(currBack);
                    }
                  }}
                  style={[
                    styles.forPlayFlowBtnArea,
                    notForPlayEnough &&
                      !isForPlayBought &&
                      !isForPlayUsing && { opacity: 0.6 },
                  ]}
                >
                  <ImageBackground
                    source={require('../../assets/images/forplayflowldshopbtn.png')}
                    style={[
                      styles.forPlayFlowBtnFrame,
                      { opacity: isForPlayUsing ? 0.6 : 1 },
                    ]}
                  >
                    {isForPlayUsing ? (
                      <Text style={styles.forPlayFlowUsingText}>Using</Text>
                    ) : isForPlayBought ? (
                      <Text style={styles.forPlayFlowUseText}>Use</Text>
                    ) : (
                      <Text style={styles.forPlayFlowBuyText}>
                        Swap for {currBack.price}
                      </Text>
                    )}
                  </ImageBackground>
                </TouchableOpacity>
              </ImageBackground>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.forPlayFlowMenuBtn}
          onPress={() => navigation.goBack()}
        >
          <ImageBackground
            source={require('../../assets/images/forplayflowwelcbtn.png')}
            style={styles.forPlayFlowMenuBtnInner}
          >
            <Text style={styles.forPlayFlowMenuText}>Menu</Text>
          </ImageBackground>
        </TouchableOpacity>

        <Modal
          visible={forPlayFlowConfirmVisible}
          transparent
          animationType="fade"
          statusBarTranslucent={Platform.OS === 'android'}
        >
          <View style={styles.forPlayFlowModalOverlay}>
            <ImageBackground
              source={require('../../assets/images/forplayflowmodal.png')}
              style={styles.forPlayFlowConfirmBox}
            >
              <Text style={styles.forPlayFlowConfirmText}>
                Are you sure you want to swap the eggs to get the background?
              </Text>
            </ImageBackground>

            <View style={styles.forPlayFlowConfirmButtons}>
              <TouchableOpacity onPress={forPlayFlowConfirmBuy}>
                <Image
                  source={require('../../assets/images/forplayflowmodalye.png')}
                  style={styles.forPlayFlowConfirmIcon}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setForPlayFlowConfirmVisible(false)}
              >
                <Image
                  source={require('../../assets/images/forplayflowmodalnoo.png')}
                  style={styles.forPlayFlowConfirmIcon}
                />
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </Crackthecluebckgrnd>
  );
};

const styles = StyleSheet.create({
  forPlayFlowContainer: { flex: 1, alignItems: 'center', paddingBottom: 40 },
  forPlayFlowEggRow: {
    alignSelf: 'flex-end',
    marginTop: 55,
    marginRight: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  forPlayFlowEggText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  forPlayFlowTitleBoard: {
    marginTop: 20,
    width: 320,
    height: 112,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  forPlayFlowTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  forPlayFlowGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'center',
  },
  forPlayFlowFrame: {
    width: 150,
    height: 209,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 8,
  },
  forPlayFlowCardImage: { width: 100, height: 150, resizeMode: 'cover' },
  forPlayFlowBtnArea: { width: 115, height: 32 },
  forPlayFlowBtnFrame: {
    width: 115,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  forPlayFlowUsingText: { color: '#fff', fontWeight: '700' },
  forPlayFlowBuyText: { color: '#fff', fontWeight: '700' },
  forPlayFlowUseText: { color: '#fff', fontWeight: '700' },
  forPlayFlowMenuBtn: { marginTop: 30 },
  forPlayFlowMenuBtnInner: {
    width: 160,
    height: 57,
    justifyContent: 'center',
    alignItems: 'center',
  },
  forPlayFlowMenuText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  forPlayFlowModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forPlayFlowConfirmBox: {
    width: 330,
    height: 121,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  forPlayFlowConfirmText: {
    color: '#fff',
    fontSize: 21,
    textAlign: 'center',
    fontWeight: '700',
    lineHeight: 22,
  },
  forPlayFlowConfirmButtons: {
    flexDirection: 'row',
    gap: 40,
    marginTop: 10,
  },
  forPlayFlowConfirmIcon: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
});

export default Cracktheclueswp;
