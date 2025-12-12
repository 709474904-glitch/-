import React, { useState } from 'react';
import { Scene } from './components/Scene';
import { UI } from './components/UI';
import { TreeMorphState } from './types';

function App() {
  const [treeState, setTreeState] = useState<TreeMorphState>(TreeMorphState.SCATTERED);

  return (
    <div className="w-full h-full relative bg-[#1a0510]">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Scene treeState={treeState} />
      </div>

      {/* UI Overlay Layer */}
      <div className="absolute inset-0 z-10">
        <UI treeState={treeState} setTreeState={setTreeState} />
      </div>
    </div>
  );
}

export default App;