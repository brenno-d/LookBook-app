import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { useState } from 'react';
import StackNav from './src/navigation/Stacks';

export default function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <NavigationContainer>
      <StackNav
        isLogged={isLogged}
        setIsLogged={setIsLogged}
        user={user}
        setUser={setUser}
      />
    </NavigationContainer>
  );
}