//Llamar componentes q se crea
import React from 'react'
/* import { HomeMundoScreen } from './src/screens/HomeMundoScreen'; */
/* import { ContadorScreen } from './src/screens/ContadorScreen'; */
/* import { BoxObjectModelScreen } from './src/screens/BoxObjectModelScreen'; */
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlexScreen } from './src/screens/FlexScreen';
/* import { PosicionAbsolutaScreen } from './src/screens/PosicionAbsolutaScreen'; */
/* import { PositionRelativeScreen } from './src/screens/PositionRelativeScreen'; */
/* import { DimensionesScreen } from './src/screens/DimensionesScreen'; */

const App = () => {
  return (
  <SafeAreaView style = {{flex: 1}} > 
  {/* <HomeMundoScreen/> */}
  {/* <ContadorScreen/> */}
  {/* <BoxObjectModelScreen/> */}
  {/* <DimensionesScreen/> */}
  {/* <PositionRelativeScreen/> */}
  {/* <PosicionAbsolutaScreen/> */}
  {/* <FlexScreen/> */}
  </SafeAreaView>
  )
}

export default App;