'use client';

/**
 * A Control Center tile in the mobile menu: translucent glass built from a
 * soft gradient, a thin rim, inset edge shading and a gloss streak across the
 * top. Pure CSS, so it looks the same in every browser, including iOS Safari.
 * Renders as any element (`as="a"`, `as="button"`, …) and passes props through.
 */
export default function GlassTile({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component className={`mcc-glass ${className}`} {...props}>
      <span className="mcc-gloss" aria-hidden="true" />
      {children}
    </Component>
  );
}
