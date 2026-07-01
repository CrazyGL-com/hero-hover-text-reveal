import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function HoverTextRevealHero(props: HeroComponentProps & Record<string, any>) {
	const { rootRef, reducedMotion,
		item1Title = 'What we do', item1Body = '',
		item2Title = 'Who we work with', item2Body = '',
		item3Title = 'How long it takes', item3Body = '',
		titleColor = '#ffffff', bodyColor = '#9aa1ad', accentColor = '#5b8def',
		titleSize = 36, bodySize = 18,
		headingFontFamily = 'Inter', headingFontWeight = '700',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '700';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const items = [
		{ title: item1Title, body: item1Body },
		{ title: item2Title, body: item2Body },
		{ title: item3Title, body: item3Body },
	];

	const [hover, setHover] = React.useState<number>(-1);
	const [autoIdx, setAutoIdx] = React.useState<number>(0);
	const t = React.useRef(0);
	useHeroAnimationFrame(rootRef, ({ delta }) => {
		if (reducedMotion || hover >= 0) return;
		t.current += delta;
		const slot = Math.floor((t.current / 3) % items.length);
		if (slot !== autoIdx) setAutoIdx(slot);
	});
	const activeIdx = hover >= 0 ? hover : autoIdx;
	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div className="crazygl-htr2-wrap" style={{ fontFamily: ff }}>
					{items.map((it, i) => (
						<div key={i} className={`crazygl-htr2-row ${i === activeIdx ? 'is-active' : ''}`} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(-1)}>
							<div className="crazygl-htr2-title" style={{ color: i === activeIdx ? accentColor : titleColor, fontWeight: weight, fontSize: `${titleSize}px` }}>{it.title}</div>
							<div className="crazygl-htr2-body" style={{ color: bodyColor, fontSize: `${bodySize}px` }}>{it.body}</div>
						</div>
					))}
				</div>
			</crazygl-content>
		</>
	);
}

export default function HoverTextReveal(props: any) { return <CrazyGLWrapper hero={HoverTextRevealHero} metadata={metadata as any} {...props} />; }
export { metadata };
