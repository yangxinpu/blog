import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AeroShards from './components/aero-shards';
import TechText from './components/tech-text';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const rootRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context((self) => {
      const q = self.selector as (selector: string) => HTMLElement[];

      // Hero 滚动视差淡出（TechText 自身负责字符入场与指针交互）
      gsap.to(q('.home-content'), {
        opacity: 0,
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.home-section')[0],
          start: 'top top',
          end: 'bottom 35%',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  
  return (
    <div ref={rootRef} className="home-page">
      <section className="home-section">
        <div className="home-shards">
          <AeroShards
            backgroundColor="var(--bg)"
            shardColor="var(--primary-400)"
            accentColor="var(--accent-blue)"
            placement="full"
            flow="stream"
            material="pearl"
            detail="balanced"
            effect="none"
            scale={0.8}
            spread={1}
            depth={1}
            speed={0.8}
            spin={0.8}
            interaction="repel"
            density={1.5}
            shardSize={1}
            stretch={0.7}
            turbulence={0.7}
            glow={0.9}
            edgeSoftness={2}
            bloom={0.45}
            grain={0.05}
            chromaticAberration={0.0075}
            transitionDuration={1}
            interactionRadius={1.5}
            interactionStrength={0.5}
            rippleIntensity={1}
            holdToGather={false}
            paused={false}
          />
        </div>
        <div className="home-overlay" />
        <div className="home-content">
          <div className="home-hero-copy">
            {/* 关闭指针悬浮/拖拽/踢字与自动游荡镜头：仅保留 assemble 入场，入场后用与背景同向的环境微动保持连贯 */}
            <TechText
              segments={[
                { text: 'Humans Steer,\n', color: 'var(--accent-blue)' },
                { text: 'Agents Execute', color: 'var(--primary-300)' }
              ]}
              align="left"
              fontSize={400}
              fontWeight={700}
              letterSpacing={-0.07}
              accentColor="var(--text)"
              intro="assemble"
              introDuration={1.8}
              gradientFrom="var(--accent-blue-deep)"
              gradientVia="var(--accent-blue)"
              gradientTo="var(--primary-300)"
              gradientAngle="diagonal"
              ambient="flow"
              shadow
              reveal="off"
              sweep={false}
              selection={false}
              labels={false}
              draggable={false}
              clickKick={false}
              className="home-tech-text"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
