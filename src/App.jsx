// Created: 2026-06-17 11:51:21
import './styles/global.css';
import './styles/animations.css';
import './styles/app.css';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, currentDance, currentDanceIndex, danceList, toggle, nextDance, prevDance, selectDance } =
    useAnimation();

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} currentDance={currentDance} />
      <AnimationControls
        isPlaying={isPlaying}
        currentDanceIndex={currentDanceIndex}
        danceList={danceList}
        onToggle={toggle}
        onNext={nextDance}
        onPrev={prevDance}
        onSelect={selectDance}
      />
    </Layout>
  );
}
