import * as React from 'react';
import { render } from '@testing-library/react';
import type { Fixture, PageProps } from './data';

export const reactMount = (Page: (props: PageProps) => React.ReactElement): Fixture['mount'] =>
    (host, props) => render(<Page {...props} />, { container: host }).unmount;
