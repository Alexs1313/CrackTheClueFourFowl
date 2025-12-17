import { NavigationContainer } from '@react-navigation/native';
import { SoundContextProvider } from './CrackTheClueFourFowl/CrackTheClueStore/Crackthecluecntxt';
import Crackthecluestck from './CrackTheClueFourFowl/CrackTheClueNavigation/Crackthecluestck';

const App = () => {
  return (
    <NavigationContainer>
      <SoundContextProvider>
        <Crackthecluestck />
      </SoundContextProvider>
    </NavigationContainer>
  );
};

export default App;
