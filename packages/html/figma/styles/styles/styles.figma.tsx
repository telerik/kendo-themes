import { Column, Frame, Page } from '../../shared/layout';
import ColorSwatches from './styles-color-swatches';
import DarkPalettes from './styles-dark-palettes';
import Effects from './styles-effects';
import Elevation from './styles-elevation';
import LightPalettes from './styles-light-palettes';
import Typography from './styles-typography';

export const componentName = 'Styles';
export const page = 'Styles';

export default function Styles({ theme = 'meridian' }: { theme?: string }) {
    return (
        <Page name="Styles page" data-fk-scene="Styles" gap={96} style={{ fontFamily: 'Inter, sans-serif' }}>
            {theme !== 'meridian' ? (
                <Frame
                    name="Meridian-only notice"
                    role="status"
                    style={{
                        maxWidth: 720,
                        padding: 32,
                        border: '1px solid var(--kendo-color-border)',
                        borderRadius: 8,
                        color: 'var(--kendo-color-on-app-surface)',
                        backgroundColor: 'var(--kendo-color-app-surface)',
                    }}
                >
                    This Styles reference page documents the Meridian kit only. Select Meridian to restore all six
                    reference boards.
                </Frame>
            ) : (
                <Column name="Styles boards" gap={96}>
                    <LightPalettes />
                    <ColorSwatches />
                    <DarkPalettes />
                    <Typography />
                    <Elevation />
                    <Effects />
                </Column>
            )}
        </Page>
    );
}
