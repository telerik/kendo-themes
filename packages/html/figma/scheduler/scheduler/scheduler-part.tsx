import type { ReactNode } from 'react';
import './scheduler.css';

export function SchedulerPart({ width, children }: { width?: number; children: ReactNode }) {
    return <div className="scheduler-part" style={{ width }}>{children}</div>;
}
