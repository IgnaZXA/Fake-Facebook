import 'react-native-gesture-handler';
import React from 'react';
import {StatusBar, ScrollView} from 'react-native';

import Header from './components/Header';


const App = () => {
  return (
    <>
      {
      /**
        * El StatusBar es el componente usado para controlar la zona del movil donde normalmente se muestra la hora, la batería el wifi etc...  
        * https://reactnative.dev/docs/statusbar  
        */
      }
      <StatusBar 
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <ScrollView>
        <Header/>
      </ScrollView>
    </>
  );
}


export default App;