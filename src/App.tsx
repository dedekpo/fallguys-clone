import { KeyboardControls } from '@react-three/drei'
import { Scene } from './view/scene/Scene'
import { movementKeyboardMap } from './platform/input/keyboard-map'

function App() {
  return (
    <KeyboardControls map={movementKeyboardMap}>
      <Scene />
    </KeyboardControls>
  )
}

export default App
