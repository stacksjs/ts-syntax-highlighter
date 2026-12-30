[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.22...v0.2.23)

## 🐛 Bug Fixes

- **sql**: color keywords in any case ([24cf6f1](https://github.com/stacksjs/ts-syntax-highlighter/commit/24cf6f1)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.21...v0.2.22)

## ✨ Features

- **grammars**: add stacktrace grammar with exception, frame, location, and vendor scopes ([4428140](https://github.com/stacksjs/ts-syntax-highlighter/commit/4428140)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.20...v0.2.21)

## ✨ Features

- highlight dotenv files and preserve closing string scopes ([a2bf6ae](https://github.com/stacksjs/ts-syntax-highlighter/commit/a2bf6ae)) _(by Chris Breuer)_

## 💚 Continuous Integration

- name the Pantry publish token PANTRY_TOKEN ([fd9e077](https://github.com/stacksjs/ts-syntax-highlighter/commit/fd9e077)) _(by Chris)_

## Contributors

- _Chris_
- _Chris Breuer_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.19...v0.2.20)

## ✨ Features

- add a browser entry and token classes as CSS ([cf04a45](https://github.com/stacksjs/ts-syntax-highlighter/commit/cf04a45)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.18...v0.2.19)

## 🐛 Bug Fixes

- publish precise async generator declarations ([e2184cf](https://github.com/stacksjs/ts-syntax-highlighter/commit/e2184cf)) _(by Chris)_ ([#484](https://github.com/stacksjs/ts-syntax-highlighter/issues/484))

## 🔧 Chores

- **release**: publish checked artifacts with Pantry controls ([f34bc05](https://github.com/stacksjs/ts-syntax-highlighter/commit/f34bc05)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.17...v0.2.18)

## 🐛 Bug Fixes

- match tokenizer rules only at the current position ([72dc642](https://github.com/stacksjs/ts-syntax-highlighter/commit/72dc642)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.18 ([96f7568](https://github.com/stacksjs/ts-syntax-highlighter/commit/96f7568)) _(by Chris <chrisbreuer93@gmail.com>)_
- run @stacksjs/logsmith, not the unrelated npm 'logsmith' ([3322ea4](https://github.com/stacksjs/ts-syntax-highlighter/commit/3322ea4)) _(by Chris <chrisbreuer93@gmail.com>)_
- release through @stacksjs/bumpx, not the unrelated npm 'bumpx' ([507d55e](https://github.com/stacksjs/ts-syntax-highlighter/commit/507d55e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.16...v0.2.17)

## 🐛 Bug Fixes

- **tokenizer**: a saved state has to name the rule that opened the frame ([7a155b4](https://github.com/stacksjs/ts-syntax-highlighter/commit/7a155b4)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.17 ([9f7e3a9](https://github.com/stacksjs/ts-syntax-highlighter/commit/9f7e3a9)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.15...v0.2.16)

## 🚀 Features

- **themes**: sixteen first-party themes, six of them for readers colour cannot serve ([817b558](https://github.com/stacksjs/ts-syntax-highlighter/commit/817b558)) _(by Chris <chrisbreuer93@gmail.com>)_
- **benchmarks**: throughput in MB/s per language, both tokenizers side by side ([68bf612](https://github.com/stacksjs/ts-syntax-highlighter/commit/68bf612)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **tokenizer**: a fast path that answers first must not answer for the grammar ([0522692](https://github.com/stacksjs/ts-syntax-highlighter/commit/0522692)) _(by Chris <chrisbreuer93@gmail.com>)_
- **docs**: use the config keys bunpress actually has ([288432e](https://github.com/stacksjs/ts-syntax-highlighter/commit/288432e)) _(by Chris <chrisbreuer93@gmail.com>)_

## ⚡ Performance Improvements

- **worker**: resolve one grammar, not forty-eight ([feb5dac](https://github.com/stacksjs/ts-syntax-highlighter/commit/feb5dac)) _(by Chris <chrisbreuer93@gmail.com>)_
- **tokenizer**: the first-character table reaches inside includes too ([c5e95f2](https://github.com/stacksjs/ts-syntax-highlighter/commit/c5e95f2)) _(by Chris <chrisbreuer93@gmail.com>)_
- **tokenizer**: a one-character pattern is decidable, and 'includes("")' is true ([fb14a64](https://github.com/stacksjs/ts-syntax-highlighter/commit/fb14a64)) _(by Chris <chrisbreuer93@gmail.com>)_
- **tokenizer**: compile the repository, and answer word lists with a set ([3392151](https://github.com/stacksjs/ts-syntax-highlighter/commit/3392151)) _(by Chris <chrisbreuer93@gmail.com>)_
- **tokenizer**: try only the patterns that can start with this character ([acb52a5](https://github.com/stacksjs/ts-syntax-highlighter/commit/acb52a5)) _(by Chris <chrisbreuer93@gmail.com>)_
- **highlighter**: resolve languages and themes lazily, and keep the renderer ([36b7b7c](https://github.com/stacksjs/ts-syntax-highlighter/commit/36b7b7c)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.16 ([95874df](https://github.com/stacksjs/ts-syntax-highlighter/commit/95874df)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.14...v0.2.15)

## 🐛 Bug Fixes

- **build**: build the CLI the bin field points at ([74c654f](https://github.com/stacksjs/ts-syntax-highlighter/commit/74c654f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.15 ([ed471f6](https://github.com/stacksjs/ts-syntax-highlighter/commit/ed471f6)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.13...v0.2.14)

## 🐛 Bug Fixes

- **markdown**: let the grammar's own patterns run ([5e3445d](https://github.com/stacksjs/ts-syntax-highlighter/commit/5e3445d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.14 ([03f19a8](https://github.com/stacksjs/ts-syntax-highlighter/commit/03f19a8)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.12...v0.2.13)

## 🐛 Bug Fixes

- **tokenizer**: a URL is not a comment, and a heading is not plain text ([58ab532](https://github.com/stacksjs/ts-syntax-highlighter/commit/58ab532)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.13 ([0f5402e](https://github.com/stacksjs/ts-syntax-highlighter/commit/0f5402e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.11...v0.2.12)

## 🚀 Features

- **tokenizer**: $VAR is a variable in the five languages that are full of it ([551e485](https://github.com/stacksjs/ts-syntax-highlighter/commit/551e485)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.12 ([23be16f](https://github.com/stacksjs/ts-syntax-highlighter/commit/23be16f)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.10...v0.2.11)

## 🐛 Bug Fixes

- **worker**: importing the package must not start a tokenizer ([b47103d](https://github.com/stacksjs/ts-syntax-highlighter/commit/b47103d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.11 ([8eecb0b](https://github.com/stacksjs/ts-syntax-highlighter/commit/8eecb0b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.9...v0.2.10)

## 🚀 Features

- **worker**: tokenize off the calling thread, with tokens that clone cheaply ([fbd2ee1](https://github.com/stacksjs/ts-syntax-highlighter/commit/fbd2ee1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.10 ([f9ab5a3](https://github.com/stacksjs/ts-syntax-highlighter/commit/f9ab5a3)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.8...v0.2.9)

## 🚀 Features

- **themes**: read a theme somebody else published ([977d60e](https://github.com/stacksjs/ts-syntax-highlighter/commit/977d60e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.9 ([cdb45d4](https://github.com/stacksjs/ts-syntax-highlighter/commit/cdb45d4)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.7...v0.2.8)

## 🧹 Chores

- release v0.2.8 ([320fab9](https://github.com/stacksjs/ts-syntax-highlighter/commit/320fab9)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.6...v0.2.7)

## 🐛 Bug Fixes

- **release**: stop trying to npm-publish the vscode extension ([38ea140](https://github.com/stacksjs/ts-syntax-highlighter/commit/38ea140)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.7 ([696516d](https://github.com/stacksjs/ts-syntax-highlighter/commit/696516d)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.5...v0.2.6)

## 🐛 Bug Fixes

- **fast**: emit whitespace so the token stream reproduces its input ([3aab122](https://github.com/stacksjs/ts-syntax-highlighter/commit/3aab122)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- link the community as stacksjs.com/discord ([a3c96c0](https://github.com/stacksjs/ts-syntax-highlighter/commit/a3c96c0)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.6 ([cdbcfec](https://github.com/stacksjs/ts-syntax-highlighter/commit/cdbcfec)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.4...v0.2.5)

## 🐛 Bug Fixes

- **pkg**: drop sideEffects:false, it broke the published dist ([8b627cc](https://github.com/stacksjs/ts-syntax-highlighter/commit/8b627cc)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.5 ([ed49e44](https://github.com/stacksjs/ts-syntax-highlighter/commit/ed49e44)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: declare bun ^1.3.14 in deps.yaml ([4731045](https://github.com/stacksjs/ts-syntax-highlighter/commit/4731045)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.3...v0.2.4)

## 🐛 Bug Fixes

- **pkg**: apply sideEffects:false to the published sub-packages ([7c40755](https://github.com/stacksjs/ts-syntax-highlighter/commit/7c40755)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.4 ([917f1ba](https://github.com/stacksjs/ts-syntax-highlighter/commit/917f1ba)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.2...v0.2.3)

## 🧹 Chores

- release v0.2.3 ([bb1cb3d](https://github.com/stacksjs/ts-syntax-highlighter/commit/bb1cb3d)) _(by Chris <chrisbreuer93@gmail.com>)_
- add release:patch script ([fde6305](https://github.com/stacksjs/ts-syntax-highlighter/commit/fde6305)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.1...v0.2.2)

## 🐛 Bug Fixes

- **scripts**: stop double-generating CHANGELOG on release ([5385581](https://github.com/stacksjs/ts-syntax-highlighter/commit/5385581)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **renderer**: consistent diff-indicator class order ([8e15d3e](https://github.com/stacksjs/ts-syntax-highlighter/commit/8e15d3e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add setup-bun to publish-commit job ([f0c92b8](https://github.com/stacksjs/ts-syntax-highlighter/commit/f0c92b8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- correct corrupted actions/checkout version ([856f813](https://github.com/stacksjs/ts-syntax-highlighter/commit/856f813)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- resolve typecheck errors ([aaa242e](https://github.com/stacksjs/ts-syntax-highlighter/commit/aaa242e)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🤖 Continuous Integration

- **buddy-bot**: add daily cleanup cron to workflow ([d2af2ce](https://github.com/stacksjs/ts-syntax-highlighter/commit/d2af2ce)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **buddy-bot**: regenerate workflow from current template ([12b9f41](https://github.com/stacksjs/ts-syntax-highlighter/commit/12b9f41)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- drop redundant setup-bun (pantry installs bun via deps.yaml) ([3ede090](https://github.com/stacksjs/ts-syntax-highlighter/commit/3ede090)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.2.2 ([68a10b5](https://github.com/stacksjs/ts-syntax-highlighter/commit/68a10b5)) _(by Chris <chrisbreuer93@gmail.com>)_
- **pkg**: add sideEffects:false for bundler tree-shaking (publint) ([439bc97](https://github.com/stacksjs/ts-syntax-highlighter/commit/439bc97)) _(by Chris <chrisbreuer93@gmail.com>)_
- upgrade to TypeScript 7 ([89c69fe](https://github.com/stacksjs/ts-syntax-highlighter/commit/89c69fe)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.37 ([01b83ec](https://github.com/stacksjs/ts-syntax-highlighter/commit/01b83ec)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.35 ([8717150](https://github.com/stacksjs/ts-syntax-highlighter/commit/8717150)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.33 ([e447d26](https://github.com/stacksjs/ts-syntax-highlighter/commit/e447d26)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up @stacksjs/logsmith 0.2.3 ([276653b](https://github.com/stacksjs/ts-syntax-highlighter/commit/276653b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up buddy-bot 0.9.20 ([2fb684d](https://github.com/stacksjs/ts-syntax-highlighter/commit/2fb684d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([1def85a](https://github.com/stacksjs/ts-syntax-highlighter/commit/1def85a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add `getConfig()` ([469075a](https://github.com/stacksjs/ts-syntax-highlighter/commit/469075a)) _(by Chris <chrisbreuer93@gmail.com>)_
- refresh bun.lock to pick up bun-plugin-dtsx@0.9.18 ([7e24b56](https://github.com/stacksjs/ts-syntax-highlighter/commit/7e24b56)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock and apply pickier --fix ([089c537](https://github.com/stacksjs/ts-syntax-highlighter/commit/089c537)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock ([351b867](https://github.com/stacksjs/ts-syntax-highlighter/commit/351b867)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up latest pickier ([81d9d5e](https://github.com/stacksjs/ts-syntax-highlighter/commit/81d9d5e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([a37f470](https://github.com/stacksjs/ts-syntax-highlighter/commit/a37f470)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up pickier 0.1.21 ([659fc84](https://github.com/stacksjs/ts-syntax-highlighter/commit/659fc84)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fix lint errors ([1a98e9a](https://github.com/stacksjs/ts-syntax-highlighter/commit/1a98e9a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency @vscode/vsce to 3.7.2-12 (updated) (#463) ([e19d295](https://github.com/stacksjs/ts-syntax-highlighter/commit/e19d295)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#463](https://github.com/stacksjs/ts-syntax-highlighter/issues/463), [#463](https://github.com/stacksjs/ts-syntax-highlighter/issues/463))
- **deps**: update github actions (rebased) (#465) ([8e44660](https://github.com/stacksjs/ts-syntax-highlighter/commit/8e44660)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#465](https://github.com/stacksjs/ts-syntax-highlighter/issues/465), [#465](https://github.com/stacksjs/ts-syntax-highlighter/issues/465))
- **deps**: update dependency typescript to 6.0.2 (rebased) (#466) ([c63e66b](https://github.com/stacksjs/ts-syntax-highlighter/commit/c63e66b)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#466](https://github.com/stacksjs/ts-syntax-highlighter/issues/466), [#466](https://github.com/stacksjs/ts-syntax-highlighter/issues/466))
- add pantry to gitignore ([bcc3537](https://github.com/stacksjs/ts-syntax-highlighter/commit/bcc3537)) _(by Chris <chrisbreuer93@gmail.com>)_
- update dependencies ([456003f](https://github.com/stacksjs/ts-syntax-highlighter/commit/456003f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([870c4e0](https://github.com/stacksjs/ts-syntax-highlighter/commit/870c4e0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([5ccea5b](https://github.com/stacksjs/ts-syntax-highlighter/commit/5ccea5b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove @stacksjs/docs ([4261059](https://github.com/stacksjs/ts-syntax-highlighter/commit/4261059)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use Pantry action for publish-commit and add job dependencies ([fe4bac2](https://github.com/stacksjs/ts-syntax-highlighter/commit/fe4bac2)) _(by Chris <chrisbreuer93@gmail.com>)_
- fix better-dx version to ^0.2.7 ([688e479](https://github.com/stacksjs/ts-syntax-highlighter/commit/688e479)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- migrate to better-dx ([65f553a](https://github.com/stacksjs/ts-syntax-highlighter/commit/65f553a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update lockfile ([caf59c3](https://github.com/stacksjs/ts-syntax-highlighter/commit/caf59c3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- revert bun-plugin-dtsx to 0.9.9 ([603375c](https://github.com/stacksjs/ts-syntax-highlighter/commit/603375c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update github actions (rebased) (#462) ([2814228](https://github.com/stacksjs/ts-syntax-highlighter/commit/2814228)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#462](https://github.com/stacksjs/ts-syntax-highlighter/issues/462), [#462](https://github.com/stacksjs/ts-syntax-highlighter/issues/462))
- **deps**: update all non-major dependencies (rebased) (#464) ([440a6d3](https://github.com/stacksjs/ts-syntax-highlighter/commit/440a6d3)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#464](https://github.com/stacksjs/ts-syntax-highlighter/issues/464), [#464](https://github.com/stacksjs/ts-syntax-highlighter/issues/464))
- wip ([073c349](https://github.com/stacksjs/ts-syntax-highlighter/commit/073c349)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update CLAUDE.md with project context and crosswind details ([0590f97](https://github.com/stacksjs/ts-syntax-highlighter/commit/0590f97)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add proper claude code guidelines ([9a6a53d](https://github.com/stacksjs/ts-syntax-highlighter/commit/9a6a53d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry monorepo action instead of pantry-setup ([aab411b](https://github.com/stacksjs/ts-syntax-highlighter/commit/aab411b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c4f0c3a](https://github.com/stacksjs/ts-syntax-highlighter/commit/c4f0c3a)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update github actions (#461) ([83c5024](https://github.com/stacksjs/ts-syntax-highlighter/commit/83c5024)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#461](https://github.com/stacksjs/ts-syntax-highlighter/issues/461), [#461](https://github.com/stacksjs/ts-syntax-highlighter/issues/461))
- **deps**: update github actions (rebased) (#458) ([891dece](https://github.com/stacksjs/ts-syntax-highlighter/commit/891dece)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#458](https://github.com/stacksjs/ts-syntax-highlighter/issues/458), [#458](https://github.com/stacksjs/ts-syntax-highlighter/issues/458))
- **deps**: update all non-major dependencies (rebased) (#459) ([ca2f5b2](https://github.com/stacksjs/ts-syntax-highlighter/commit/ca2f5b2)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#459](https://github.com/stacksjs/ts-syntax-highlighter/issues/459), [#459](https://github.com/stacksjs/ts-syntax-highlighter/issues/459))
- **deps**: update all non-major dependencies (rebased) (#454) ([5a24b73](https://github.com/stacksjs/ts-syntax-highlighter/commit/5a24b73)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#454](https://github.com/stacksjs/ts-syntax-highlighter/issues/454), [#454](https://github.com/stacksjs/ts-syntax-highlighter/issues/454))
- **deps**: update dependency @vscode/vsce to 3.7.1 (rebased) (#455) ([b83a6ef](https://github.com/stacksjs/ts-syntax-highlighter/commit/b83a6ef)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#455](https://github.com/stacksjs/ts-syntax-highlighter/issues/455), [#455](https://github.com/stacksjs/ts-syntax-highlighter/issues/455))
- **deps**: update github actions (rebased) (#453) ([4ae8b50](https://github.com/stacksjs/ts-syntax-highlighter/commit/4ae8b50)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#453](https://github.com/stacksjs/ts-syntax-highlighter/issues/453), [#453](https://github.com/stacksjs/ts-syntax-highlighter/issues/453))
- **deps**: update dependency shiki to 4.0.1 (rebased) (#456) ([9ae286d](https://github.com/stacksjs/ts-syntax-highlighter/commit/9ae286d)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#456](https://github.com/stacksjs/ts-syntax-highlighter/issues/456), [#456](https://github.com/stacksjs/ts-syntax-highlighter/issues/456))
- wip ([d48df9e](https://github.com/stacksjs/ts-syntax-highlighter/commit/d48df9e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5de7f09](https://github.com/stacksjs/ts-syntax-highlighter/commit/5de7f09)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0068d41](https://github.com/stacksjs/ts-syntax-highlighter/commit/0068d41)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1def6e8](https://github.com/stacksjs/ts-syntax-highlighter/commit/1def6e8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([4554403](https://github.com/stacksjs/ts-syntax-highlighter/commit/4554403)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([db25ced](https://github.com/stacksjs/ts-syntax-highlighter/commit/db25ced)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fe23a92](https://github.com/stacksjs/ts-syntax-highlighter/commit/fe23a92)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([775928c](https://github.com/stacksjs/ts-syntax-highlighter/commit/775928c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([049197f](https://github.com/stacksjs/ts-syntax-highlighter/commit/049197f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8b09cb5](https://github.com/stacksjs/ts-syntax-highlighter/commit/8b09cb5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b06b888](https://github.com/stacksjs/ts-syntax-highlighter/commit/b06b888)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0928fb6](https://github.com/stacksjs/ts-syntax-highlighter/commit/0928fb6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([be3eb06](https://github.com/stacksjs/ts-syntax-highlighter/commit/be3eb06)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([aac3d2f](https://github.com/stacksjs/ts-syntax-highlighter/commit/aac3d2f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([66b54c6](https://github.com/stacksjs/ts-syntax-highlighter/commit/66b54c6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([7660209](https://github.com/stacksjs/ts-syntax-highlighter/commit/7660209)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f69b8c1](https://github.com/stacksjs/ts-syntax-highlighter/commit/f69b8c1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([eafdec3](https://github.com/stacksjs/ts-syntax-highlighter/commit/eafdec3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b434b2c](https://github.com/stacksjs/ts-syntax-highlighter/commit/b434b2c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([cb5b09b](https://github.com/stacksjs/ts-syntax-highlighter/commit/cb5b09b)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.0...v0.2.1)

### 🧹 Chores

- release v0.2.1 ([d72676a](https://github.com/stacksjs/ts-syntax-highlighter/commit/d72676a))
- fix lint issues ([7feefff](https://github.com/stacksjs/ts-syntax-highlighter/commit/7feefff))

### Contributors

- Adelino Ngomacha <adelinob335@gmail.com>

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.2.0...HEAD)

### 🧹 Chores

- fix lint issues ([7feefff](https://github.com/stacksjs/ts-syntax-highlighter/commit/7feefff))

### Contributors

- Adelino Ngomacha <adelinob335@gmail.com>

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.1.0...v0.2.0)

### 🚀 Features

- add support to more languages ([ab20218](https://github.com/stacksjs/ts-syntax-highlighter/commit/ab20218))

### 🧹 Chores

- release v0.2.0 ([d8df68b](https://github.com/stacksjs/ts-syntax-highlighter/commit/d8df68b))
- wip ([321a102](https://github.com/stacksjs/ts-syntax-highlighter/commit/321a102))
- wip ([117787f](https://github.com/stacksjs/ts-syntax-highlighter/commit/117787f))
- wip ([81689e9](https://github.com/stacksjs/ts-syntax-highlighter/commit/81689e9))
- wip ([cc2467e](https://github.com/stacksjs/ts-syntax-highlighter/commit/cc2467e))
- wip ([3abe17e](https://github.com/stacksjs/ts-syntax-highlighter/commit/3abe17e))
- wip ([9eb8388](https://github.com/stacksjs/ts-syntax-highlighter/commit/9eb8388))

### Contributors

- Adelino Ngomacha <adelinob335@gmail.com>

[Compare changes](https://github.com/stacksjs/ts-syntax-highlighter/compare/v0.1.0...HEAD)

### 🚀 Features

- add support to more languages ([ab20218](https://github.com/stacksjs/ts-syntax-highlighter/commit/ab20218))

### 🧹 Chores

- wip ([321a102](https://github.com/stacksjs/ts-syntax-highlighter/commit/321a102))
- wip ([117787f](https://github.com/stacksjs/ts-syntax-highlighter/commit/117787f))
- wip ([81689e9](https://github.com/stacksjs/ts-syntax-highlighter/commit/81689e9))
- wip ([cc2467e](https://github.com/stacksjs/ts-syntax-highlighter/commit/cc2467e))
- wip ([3abe17e](https://github.com/stacksjs/ts-syntax-highlighter/commit/3abe17e))
- wip ([9eb8388](https://github.com/stacksjs/ts-syntax-highlighter/commit/9eb8388))

### Contributors

- Adelino Ngomacha <adelinob335@gmail.com>

### 🧹 Chores

- wip ([f02fdc6](https://github.com/stacksjs/ts-syntax-highlighter/commit/f02fdc6))
- wip ([354e499](https://github.com/stacksjs/ts-syntax-highlighter/commit/354e499))
- wip ([8a47ee7](https://github.com/stacksjs/ts-syntax-highlighter/commit/8a47ee7))
- wip ([d1fafd1](https://github.com/stacksjs/ts-syntax-highlighter/commit/d1fafd1))
- wip ([9fe639d](https://github.com/stacksjs/ts-syntax-highlighter/commit/9fe639d))
- wip ([e6f8344](https://github.com/stacksjs/ts-syntax-highlighter/commit/e6f8344))
- wip ([941286d](https://github.com/stacksjs/ts-syntax-highlighter/commit/941286d))
- wip ([e8a9fa6](https://github.com/stacksjs/ts-syntax-highlighter/commit/e8a9fa6))
- wip ([9aff648](https://github.com/stacksjs/ts-syntax-highlighter/commit/9aff648))
- wip ([dd2cc97](https://github.com/stacksjs/ts-syntax-highlighter/commit/dd2cc97))
- wip ([3aa755f](https://github.com/stacksjs/ts-syntax-highlighter/commit/3aa755f))
- wip ([ed3eb2c](https://github.com/stacksjs/ts-syntax-highlighter/commit/ed3eb2c))
- wip ([4d2144d](https://github.com/stacksjs/ts-syntax-highlighter/commit/4d2144d))
- wip ([c8386da](https://github.com/stacksjs/ts-syntax-highlighter/commit/c8386da))
- wip ([09e3265](https://github.com/stacksjs/ts-syntax-highlighter/commit/09e3265))
- wip ([39fffcd](https://github.com/stacksjs/ts-syntax-highlighter/commit/39fffcd))
- wip ([0c2dde4](https://github.com/stacksjs/ts-syntax-highlighter/commit/0c2dde4))
- wip ([913f789](https://github.com/stacksjs/ts-syntax-highlighter/commit/913f789))
- initial commit ([23e845e](https://github.com/stacksjs/ts-syntax-highlighter/commit/23e845e))

### Contributors

- Chris <chrisbreuer93@gmail.com>
- cab-mikee <mike.cabz32@gmail.com>
