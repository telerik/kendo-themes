import { useLayoutEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/**
 * Renders portalled parts (popups) under document.body, positioned below the anchor.
 * Needed because the specs render popups inline (RFC §5.1 readiness: extract the popup part).
 */
export const Floating = ({ anchor, children, ...props }: {
    anchor: () => HTMLElement | null;
    children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) => {
    const [ pos, setPos ] = useState<{ top: number; left: number; width: number } | null>(null);

    useLayoutEffect(() => {
        const update = () => {
            const r = anchor()?.getBoundingClientRect();
            if (r) { setPos({ top: r.bottom + window.scrollY, left: r.left + window.scrollX, width: r.width }); }
        };
        update();
        window.addEventListener('resize', update);
        window.addEventListener('scroll', update, true);
        return () => {
            window.removeEventListener('resize', update);
            window.removeEventListener('scroll', update, true);
        };
    }, []);

    return createPortal(
        <div {...props} className="ip-floating" style={{ position: 'absolute', zIndex: 10000, top: pos?.top ?? -9999, left: pos?.left ?? 0, minWidth: pos?.width }}>
            {children}
        </div>,
        document.body
    );
};
