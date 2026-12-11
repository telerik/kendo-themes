// Writes the tsconfig the Angular fixture is compiled (Analog plugin) and type-checked (KA's tsc) with:
// kendo-angular-private's own compiler options and paths, plus @angular/* from its node_modules for the fixture,
// which lives outside KA. Generated because it needs KA's full path map, which a static `extends` can't merge.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = p => fileURLToPath(new URL(`../${p}`, import.meta.url));
export const ka = here('../../../../kendo-angular-private');
export const kaCompilerOptions = JSON.parse(readFileSync(`${ka}/tsconfig.base.json`, 'utf8')).compilerOptions;
export const angularFixture = here('test/fixtures/kendoangular.ts');
export const angularTsconfig = here('node_modules/.angular/tsconfig.json');

mkdirSync(here('node_modules/.angular'), { recursive: true });
writeFileSync(angularTsconfig, JSON.stringify({
    compilerOptions: {
        ...kaCompilerOptions,
        baseUrl: ka,
        rootDir: here('../../../..'),
        paths: { ...kaCompilerOptions.paths, '@angular/*': [ 'node_modules/@angular/*' ], 'zone.js': [ 'node_modules/zone.js' ] }
    },
    files: [ angularFixture, here('test/angular.test.ts') ]
}, null, 2));
