import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function HoverTextRevealHero(props) {
    const { rootRef, reducedMotion, item1Title = 'What we do', item1Body = '', item2Title = 'Who we work with', item2Body = '', item3Title = 'How long it takes', item3Body = '', titleColor = '#ffffff', bodyColor = '#9aa1ad', accentColor = '#5b8def', titleSize = 36, bodySize = 18, headingFontFamily = 'Inter', headingFontWeight = '700', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '700';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const items = [
        { title: item1Title, body: item1Body },
        { title: item2Title, body: item2Body },
        { title: item3Title, body: item3Body },
    ];
    const [hover, setHover] = React.useState(-1);
    const [autoIdx, setAutoIdx] = React.useState(0);
    const t = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion || hover >= 0)
            return;
        t.current += delta;
        const slot = Math.floor((t.current / 3) % items.length);
        if (slot !== autoIdx)
            setAutoIdx(slot);
    });
    const activeIdx = hover >= 0 ? hover : autoIdx;
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-htr2-wrap", style: { fontFamily: ff }, children: items.map((it, i) => (_jsxs("div", { className: `crazygl-htr2-row ${i === activeIdx ? 'is-active' : ''}`, onPointerEnter: () => setHover(i), onPointerLeave: () => setHover(-1), children: [_jsx("div", { className: "crazygl-htr2-title", style: { color: i === activeIdx ? accentColor : titleColor, fontWeight: weight, fontSize: `${titleSize}px` }, children: it.title }), _jsx("div", { className: "crazygl-htr2-body", style: { color: bodyColor, fontSize: `${bodySize}px` }, children: it.body })] }, i))) }) })] }));
}
export default function HoverTextReveal(props) { return _jsx(CrazyGLWrapper, { hero: HoverTextRevealHero, metadata: metadata, ...props }); }
export { metadata };
