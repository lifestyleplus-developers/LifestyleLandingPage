'use client';

import { useId } from 'react';

/** Knob centres (SVG units) for the left (off) and right (on) ends of each switch. */
const KNOB_LEFT_X = 5.5;
const KNOB_TRAVEL = 13;

/**
 * One iOS-style switch. Off: an outlined track with a solid knob on the left.
 * On: a filled track with the knob cut out on the right. Flipping slides the
 * knob across while the track fills or empties.
 */
function Switch({ on, x, y, width, height, strokeWidth, knobRadius }) {
  const maskId = useId();
  const cy = y + height / 2;
  const radius = height / 2;

  return (
    <g className={`cc-switch ${on ? 'cc-switch-on' : ''}`}>
      <mask id={maskId}>
        <rect x="0" y="0" width="24" height="24" fill="white" />
        <circle className="cc-knob" cx={KNOB_LEFT_X} cy={cy} r={knobRadius} fill="black" />
      </mask>
      <rect
        x={x} y={y} width={width} height={height} rx={radius}
        stroke="currentColor" strokeWidth={strokeWidth} fill="none"
      />
      <rect
        className="cc-fill"
        x={x} y={y} width={width} height={height} rx={radius}
        fill="currentColor" mask={`url(#${maskId})`}
      />
      <circle className="cc-knob cc-knob-solid" cx={KNOB_LEFT_X} cy={cy} r={knobRadius - 0.5} fill="currentColor" />
    </g>
  );
}

/**
 * The menu button, drawn as iPhone's Control Center switches. Closed: top off,
 * bottom on. Opening flips both, like turning the switches; closing flips them back.
 */
export default function ControlCenterToggleIcon({ open }) {
  return (
    <svg
      className="cc-icon"
      width="24" height="24" viewBox="0 0 24 24" fill="none"
      xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
      style={{ '--cc-knob-travel': `${KNOB_TRAVEL}px` }}
    >
      <Switch on={open} x={2} y={3} width={20} height={7} strokeWidth={2} knobRadius={2.5} />
      <Switch on={!open} x={1} y={14} width={22} height={9} strokeWidth={2} knobRadius={2.5} />
    </svg>
  );
}
