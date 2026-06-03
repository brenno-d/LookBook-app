import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from '../contexts/authcontext';
import { supabase } from '../lib/supabase';
import Login from '../screens/login';
import Signup from '../screens/signup';
import Livro from '../screens/livro';
import RootTabs from './Tabs';
import Loading from '../screens/loading';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <AuthProvider>
      <StackNav />
    </AuthProvider>
  );
}
function StackNav({ }) {
  const { setAuth } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      setAuth({ event, session });
      console.log('session ', session?.user)

      if (session) {
        setAuth(session.user)
        navigation.navigate('Main');
        return;
      }
      setAuth(null);
      navigation.navigate('Login');

    });
  }, []);
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Loading"
        component={Loading}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerBackVisible: false, gestureEnabled: false, headerShown: false }}
      />

      <Stack.Screen
        name="Signup"
        component={Signup}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Main"
        component={RootTabs}
        options={{ headerShown: false }}>
      </Stack.Screen>

      <Stack.Screen
        name="Livro"
        component={Livro}
        options={{ headerShown: false }}
      />

      

    </Stack.Navigator>
  );
}