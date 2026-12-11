import { describe } from 'vitest';
import { runSuite } from './suite';
import { slice } from './fixtures/slice';
import { kendoreact } from './fixtures/kendoreact';

describe.each([ slice, kendoreact ])('$name', runSuite);
