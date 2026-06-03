import {createContext, useState, useContext} from 'react';
import {User} from '@supabase/supabase-js';
//import {api} from '../services/api';
interface AuthContextProps {
    user: User | null;
    setAuth: (authUser: User | null) => void;
}

const authContext = createContext({} as AuthContextProps);

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const [user, setUser] = useState<User | null>(null);

    function setAuth(authUser: User | null) {
        setUser(authUser);  
    }

    return (

        <authContext.Provider value={{user: user, setAuth}}>
            {children}
        </authContext.Provider>
    );

}; 
export const useAuth = () => useContext(authContext); 