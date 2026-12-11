import { describe } from 'vitest';
import { runSuite } from './suite';
import { kendoangular } from './fixtures/kendoangular';

describe.each([ kendoangular ])('$name', runSuite);
