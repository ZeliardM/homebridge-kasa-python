# Changelog
## [v3.4.1-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.4.1-beta.1)

### Other Changes

- npm-dev(deps-dev): bump typescript-eslint from 8.77.0 to 8.79.0 [#469](https://github.com/ZeliardM/homebridge-kasa-python/pull/469) (@dependabot[bot])
- npm-dev(deps-dev): bump rimraf from 6.1.6 to 6.1.7 [#468](https://github.com/ZeliardM/homebridge-kasa-python/pull/468) (@dependabot[bot])
- npm-dev(deps-dev): bump @stylistic/eslint-plugin from 6.1.1 to 6.1.2 [#467](https://github.com/ZeliardM/homebridge-kasa-python/pull/467) (@dependabot[bot])
- npm-dev(deps-dev): bump nodemon from 3.1.14 to 3.1.15 [#466](https://github.com/ZeliardM/homebridge-kasa-python/pull/466) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.7 to 5.1.9 [#465](https://github.com/ZeliardM/homebridge-kasa-python/pull/465) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.4.1-beta.0...v3.4.1-beta.1

## [v3.4.1-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.4.1-beta.0) (2026-12-28)

### Bug Fixes

- [fix] Show dimmer plugs such as the P135 as a light with brightness [#464](https://github.com/ZeliardM/homebridge-kasa-python/pull/464) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.4.1-beta.0 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.4.0...v3.4.1-beta.0

## [v3.4.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.4.0) (2026-12-24)

### Featured Changes

- [enhancement] Quieter logging when devices drop off the network [#457](https://github.com/ZeliardM/homebridge-kasa-python/pull/457) (@ZeliardM)

### Bug Fixes

- [fix] Stop sending HomeKit writes back to the controller that made them [#460](https://github.com/ZeliardM/homebridge-kasa-python/pull/460) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for release v3.4.0 [release] (@github-actions)
- [other] Update dependencies and require Node 22.20 or later on the 22.x line [#461](https://github.com/ZeliardM/homebridge-kasa-python/pull/461) (@ZeliardM)
- Convert beta releases (v3.4.0-beta.0, v3.4.0-beta.1, v3.4.0-beta.2) to regular release v3.4.0 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0...v3.4.0

## [v3.4.0-beta.2](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.4.0-beta.2) (2026-12-24)

### Other Changes

- Update CHANGELOG.md for beta release v3.4.0-beta.2 [beta-release] (@github-actions)
- [other] Update dependencies and require Node 22.20 or later on the 22.x line [#461](https://github.com/ZeliardM/homebridge-kasa-python/pull/461) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.4.0-beta.1...v3.4.0-beta.2

## [v3.4.0-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.4.0-beta.1) (2026-12-24)

### Bug Fixes

- [fix] Stop sending HomeKit writes back to the controller that made them [#460](https://github.com/ZeliardM/homebridge-kasa-python/pull/460) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.4.0-beta.1 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.4.0-beta.0...v3.4.0-beta.1

## [v3.4.0-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.4.0-beta.0) (2026-12-18)

### Featured Changes

- [enhancement] Quieter logging when devices drop off the network [#457](https://github.com/ZeliardM/homebridge-kasa-python/pull/457) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.4.0-beta.0 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0...v3.4.0-beta.0

## [v3.3.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0) (2026-12-15)

### Featured Changes

- [enhancement] Add AdaptiveLighting Features [5bad6d5](https://github.com/ZeliardM/homebridge-kasa-python/commit/5bad6d53313b58b91859f404696d6c3711d35178) (@ZeliardM)
- [enhancement] Improve polling error handling [039257d](https://github.com/ZeliardM/homebridge-kasa-python/commit/039257d01f429e653b9d8281a6e5e8d029a8410f) (@ZeliardM)
- [enhancement] Add L530EA Support [53cd544](https://github.com/ZeliardM/homebridge-kasa-python/commit/53cd5449872d77e2c75b2d5217101e7d60b37e2f) (@ZeliardM)
- [feature] Add a brightness step option for dimmers and bulbs [#439](https://github.com/ZeliardM/homebridge-kasa-python/pull/439) (@ZeliardM)
- [enhancement] Add Reduce Device Logging to log routine device messages at debug [#410](https://github.com/ZeliardM/homebridge-kasa-python/pull/410) (@ZeliardM)
- [feature] Add four device models, a broadcast discovery option, and HomeKit state fixes [#387](https://github.com/ZeliardM/homebridge-kasa-python/pull/387) (@ZeliardM)
- [feature] Update all dependencies, move to python-kasa 0.11.0.1, and fix strip discovery [#386](https://github.com/ZeliardM/homebridge-kasa-python/pull/386) (@ZeliardM)

### Bug Fixes

- [fix] Keep the Kasa API's normal output out of the error log and in order [#445](https://github.com/ZeliardM/homebridge-kasa-python/pull/445) (@ZeliardM)
- [fix] Retry after a failed start, and handle failed and dropped writes as ttlock does [#442](https://github.com/ZeliardM/homebridge-kasa-python/pull/442) (@ZeliardM)
- [fix] Send HomeKit writes without waiting for a poll to finish [#441](https://github.com/ZeliardM/homebridge-kasa-python/pull/441) (@ZeliardM)
- [fix] Update python-kasa to 0.13.0 and report unsupported encryption [#440](https://github.com/ZeliardM/homebridge-kasa-python/pull/440) (@ZeliardM)
- [fix] Keep a published release published when a late release flow updates it [#412](https://github.com/ZeliardM/homebridge-kasa-python/pull/412) (@ZeliardM)
- [fix] Upgrade pip before every install of the requirements, and keep the storage directory off sys.path [#408](https://github.com/ZeliardM/homebridge-kasa-python/pull/408) (@ZeliardM)
- [fix] Handle retargeted Dependabot pull requests, label from branch names, and stop blaming devices for Python service failures [#403](https://github.com/ZeliardM/homebridge-kasa-python/pull/403) (@ZeliardM)
- [fix] Keep accessories through Python service crashes, shutdowns, long downtime and bad configs [#402](https://github.com/ZeliardM/homebridge-kasa-python/pull/402) (@ZeliardM)
- [fix] Close the Python service to the network, honour Enable Credentials, and keep Homebridge running on a failed version check [#401](https://github.com/ZeliardM/homebridge-kasa-python/pull/401) (@ZeliardM)
- [fix] Keep devices working through discovery and network drops, move to python-kasa 0.12.0 and support Python 3.15 [#398](https://github.com/ZeliardM/homebridge-kasa-python/pull/398) (@ZeliardM)
- [fix] Fix devices stuck after a failed write, slow writes during discovery, and Adaptive Lighting turning itself off [#396](https://github.com/ZeliardM/homebridge-kasa-python/pull/396) (@ZeliardM)
- [fix] Stop deferAndCombine from dropping back-to-back requests [#388](https://github.com/ZeliardM/homebridge-kasa-python/pull/388) (@lmcquade)
- Fix manual devices never being rediscovered after going offline [#384](https://github.com/ZeliardM/homebridge-kasa-python/pull/384) (@aashishvanand)

### Other Changes

- Update CHANGELOG.md for release v3.3.0 [release] (@github-actions)
- [other] Update build, lint, test workflow [d983d96](https://github.com/ZeliardM/homebridge-kasa-python/commit/d983d962c3757610a58ccfd409ef6f631d616a9f) (@ZeliardM)
- [other] Improve Workflow Release Handling [5050983](https://github.com/ZeliardM/homebridge-kasa-python/commit/5050983c17b86fffd8f15601589323fe1a21faba) (@ZeliardM)
- [other] Release Workflow Version Handling Fixes [c2132b2](https://github.com/ZeliardM/homebridge-kasa-python/commit/c2132b26988909cf6a8dbc02c6f3923839ed7741) (@ZeliardM)
- [other] Dependabot workflow fixes [ea20de9](https://github.com/ZeliardM/homebridge-kasa-python/commit/ea20de94954a68667857c7760af71890522d6546) (@ZeliardM)
- [other] Workflow fixes for dependabot auto-merge [d1ca8b2](https://github.com/ZeliardM/homebridge-kasa-python/commit/d1ca8b27175dc98bb5ae60a5cb63252d28ad5298) (@ZeliardM)
- [other] Update rimraf, typescript-eslint and uvicorn, and refresh the lockfile [#454](https://github.com/ZeliardM/homebridge-kasa-python/pull/454) (@ZeliardM)
- npm-dev(deps-dev): bump eslint from 10.16.0 to 10.17.0 [#453](https://github.com/ZeliardM/homebridge-kasa-python/pull/453) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 26.6.11 to 26.6.12 [#452](https://github.com/ZeliardM/homebridge-kasa-python/pull/452) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.55.0 to 0.56.0 [#450](https://github.com/ZeliardM/homebridge-kasa-python/pull/450) (@dependabot[bot])
- [other] Update typescript-eslint to 8.75.0 [#449](https://github.com/ZeliardM/homebridge-kasa-python/pull/449) (@ZeliardM)
- [other] Update eventsource to 5.1.7 and scope the minimatch override to nodemon [#447](https://github.com/ZeliardM/homebridge-kasa-python/pull/447) (@ZeliardM)
- [other] Keep items open with a no-stale label instead of fixed labels [#446](https://github.com/ZeliardM/homebridge-kasa-python/pull/446) (@ZeliardM)
- [other] Update minimatch and cross-spawn in the lint tooling [#444](https://github.com/ZeliardM/homebridge-kasa-python/pull/444) (@ZeliardM)
- [other] Update axios to 1.22.0 [#443](https://github.com/ZeliardM/homebridge-kasa-python/pull/443) (@ZeliardM)
- [other] Fix issue form section parsing in the issue workflow [#438](https://github.com/ZeliardM/homebridge-kasa-python/pull/438) (@ZeliardM)
- npm-dev(deps-dev): bump @types/node from 26.6.7 to 26.6.11 [#437](https://github.com/ZeliardM/homebridge-kasa-python/pull/437) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.5 to 5.1.6 [#436](https://github.com/ZeliardM/homebridge-kasa-python/pull/436) (@dependabot[bot])
- pip(deps): bump python-kasa from 0.12.0 to 0.13.0 [#435](https://github.com/ZeliardM/homebridge-kasa-python/pull/435) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.54.0 to 0.55.0 [#434](https://github.com/ZeliardM/homebridge-kasa-python/pull/434) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.15.0 to 10.16.0 [#433](https://github.com/ZeliardM/homebridge-kasa-python/pull/433) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.5.0 to 2.5.1 [#432](https://github.com/ZeliardM/homebridge-kasa-python/pull/432) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.73.0 to 8.74.0 [#428](https://github.com/ZeliardM/homebridge-kasa-python/pull/428) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 26.6.6 to 26.6.7 [#427](https://github.com/ZeliardM/homebridge-kasa-python/pull/427) (@dependabot[bot])
- [enhancement] Refresh dependency tooling and transitive packages [#425](https://github.com/ZeliardM/homebridge-kasa-python/pull/425) (@ZeliardM)
- [other] Update Stylistic to 6.0.1 [#423](https://github.com/ZeliardM/homebridge-kasa-python/pull/423) (@ZeliardM)
- [other] Update lint dependencies and fix minimatch audit findings [#422](https://github.com/ZeliardM/homebridge-kasa-python/pull/422) (@ZeliardM)
- npm(deps): bump axios from 1.21.0 to 1.21.1 [#420](https://github.com/ZeliardM/homebridge-kasa-python/pull/420) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.4 to 5.1.5 [#419](https://github.com/ZeliardM/homebridge-kasa-python/pull/419) (@dependabot[bot])
- [other] Update rimraf to 6.1.4 [#417](https://github.com/ZeliardM/homebridge-kasa-python/pull/417) (@ZeliardM)
- [other] Refresh ESLint and anyio to their latest versions [#416](https://github.com/ZeliardM/homebridge-kasa-python/pull/416) (@ZeliardM)
- [other] Build and type check against Homebridge 2.5.0 [#414](https://github.com/ZeliardM/homebridge-kasa-python/pull/414) (@ZeliardM)
- [other] List Python 3.15 in the README's Python@latest badge [#411](https://github.com/ZeliardM/homebridge-kasa-python/pull/411) (@ZeliardM)
- [other] Refresh Node and Python dependency versions [#409](https://github.com/ZeliardM/homebridge-kasa-python/pull/409) (@ZeliardM)
- npm-dev(deps-dev): bump typescript-eslint from 8.72.0 to 8.72.1 [#407](https://github.com/ZeliardM/homebridge-kasa-python/pull/407) (@dependabot[bot])
- npm(deps): bump axios from 1.20.0 to 1.21.0 [#406](https://github.com/ZeliardM/homebridge-kasa-python/pull/406) (@dependabot[bot])
- [other] Retry release pushes when GitHub fails them [#399](https://github.com/ZeliardM/homebridge-kasa-python/pull/399) (@ZeliardM)
- [other] Fix Dependabot auto-merge when several pull requests open at once [#397](https://github.com/ZeliardM/homebridge-kasa-python/pull/397) (@ZeliardM)
- npm-dev(deps-dev): bump typescript-eslint from 8.71.2 to 8.72.0 [#395](https://github.com/ZeliardM/homebridge-kasa-python/pull/395) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.12.0 to 10.13.0 [#394](https://github.com/ZeliardM/homebridge-kasa-python/pull/394) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.2 to 5.1.3 [#393](https://github.com/ZeliardM/homebridge-kasa-python/pull/393) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 26.6.4 to 26.6.5 [#391](https://github.com/ZeliardM/homebridge-kasa-python/pull/391) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.71.1 to 8.71.2 [#390](https://github.com/ZeliardM/homebridge-kasa-python/pull/390) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.53.0 to 0.54.0 [#385](https://github.com/ZeliardM/homebridge-kasa-python/pull/385) (@dependabot[bot])
- pip(deps): bump tzdata from 2026.3 to 2026.4 [#380](https://github.com/ZeliardM/homebridge-kasa-python/pull/380) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.52.4 to 0.53.0 [#379](https://github.com/ZeliardM/homebridge-kasa-python/pull/379) (@dependabot[bot])
- pip(deps): bump anyio from 4.14.2 to 4.15.1 [#378](https://github.com/ZeliardM/homebridge-kasa-python/pull/378) (@dependabot[bot])
- pip(deps): bump quart from 0.22.0 to 0.23.1 [#377](https://github.com/ZeliardM/homebridge-kasa-python/pull/377) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.52.3 to 0.52.4 [#374](https://github.com/ZeliardM/homebridge-kasa-python/pull/374) (@dependabot[bot])
- pip(deps): bump quart from 0.21.0 to 0.22.0 [#373](https://github.com/ZeliardM/homebridge-kasa-python/pull/373) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.52.1 to 0.52.3 [#371](https://github.com/ZeliardM/homebridge-kasa-python/pull/371) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.65.0 to 8.66.0 [#366](https://github.com/ZeliardM/homebridge-kasa-python/pull/366) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.51.0 to 0.52.1 [#365](https://github.com/ZeliardM/homebridge-kasa-python/pull/365) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.7.0 to 10.8.0 [#362](https://github.com/ZeliardM/homebridge-kasa-python/pull/362) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.59.4 to 8.65.0 [#360](https://github.com/ZeliardM/homebridge-kasa-python/pull/360) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.1.1 to 2.2.1 [#359](https://github.com/ZeliardM/homebridge-kasa-python/pull/359) (@dependabot[bot])
- pip(deps): bump quart from 0.20.0 to 0.21.0 [#357](https://github.com/ZeliardM/homebridge-kasa-python/pull/357) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.1.0 to 2.1.1 [#353](https://github.com/ZeliardM/homebridge-kasa-python/pull/353) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.5.0 to 10.7.0 [#351](https://github.com/ZeliardM/homebridge-kasa-python/pull/351) (@dependabot[bot])
- pip(deps): bump anyio from 4.14.1 to 4.14.2 [#350](https://github.com/ZeliardM/homebridge-kasa-python/pull/350) (@dependabot[bot])
- pip(deps): bump tzdata from 2026.2 to 2026.3 [#347](https://github.com/ZeliardM/homebridge-kasa-python/pull/347) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.49.0 to 0.51.0 [#346](https://github.com/ZeliardM/homebridge-kasa-python/pull/346) (@dependabot[bot])
- npm(deps): bump axios from 1.16.1 to 1.18.1 [#341](https://github.com/ZeliardM/homebridge-kasa-python/pull/341) (@dependabot[bot])
- pip(deps): bump anyio from 4.14.0 to 4.14.1 [#338](https://github.com/ZeliardM/homebridge-kasa-python/pull/338) (@dependabot[bot])
- pip(deps): bump anyio from 4.13.0 to 4.14.0 [#333](https://github.com/ZeliardM/homebridge-kasa-python/pull/333) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.4.1 to 10.5.0 [#331](https://github.com/ZeliardM/homebridge-kasa-python/pull/331) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.9.1 to 25.9.3 [#329](https://github.com/ZeliardM/homebridge-kasa-python/pull/329) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.2 to 2.1.0 [#327](https://github.com/ZeliardM/homebridge-kasa-python/pull/327) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.48.0 to 0.49.0 [#325](https://github.com/ZeliardM/homebridge-kasa-python/pull/325) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.4.0 to 10.4.1 [#324](https://github.com/ZeliardM/homebridge-kasa-python/pull/324) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.47.0 to 0.48.0 [#322](https://github.com/ZeliardM/homebridge-kasa-python/pull/322) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.6.2 to 25.9.1 [#320](https://github.com/ZeliardM/homebridge-kasa-python/pull/320) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.59.2 to 8.59.4 [#319](https://github.com/ZeliardM/homebridge-kasa-python/pull/319) (@dependabot[bot])
- npm(deps): bump axios from 1.16.0 to 1.16.1 [#318](https://github.com/ZeliardM/homebridge-kasa-python/pull/318) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.3.0 to 10.4.0 [#317](https://github.com/ZeliardM/homebridge-kasa-python/pull/317) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.1 to 2.0.2 [#316](https://github.com/ZeliardM/homebridge-kasa-python/pull/316) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.46.0 to 0.47.0 [#313](https://github.com/ZeliardM/homebridge-kasa-python/pull/313) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.6.0 to 25.6.2 [#311](https://github.com/ZeliardM/homebridge-kasa-python/pull/311) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0 to 2.0.1 [#310](https://github.com/ZeliardM/homebridge-kasa-python/pull/310) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.2.1 to 10.3.0 [#306](https://github.com/ZeliardM/homebridge-kasa-python/pull/306) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.101 to 2.0.0-beta.105 [#305](https://github.com/ZeliardM/homebridge-kasa-python/pull/305) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.99 to 2.0.0-beta.101 [#301](https://github.com/ZeliardM/homebridge-kasa-python/pull/301) (@dependabot[bot])
- pip(deps): bump tzdata from 2026.1 to 2026.2 [#300](https://github.com/ZeliardM/homebridge-kasa-python/pull/300) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.45.0 to 0.46.0 [#299](https://github.com/ZeliardM/homebridge-kasa-python/pull/299) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.87 to 2.0.0-beta.89 [#295](https://github.com/ZeliardM/homebridge-kasa-python/pull/295) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.57.2 to 8.58.1 [#293](https://github.com/ZeliardM/homebridge-kasa-python/pull/293) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.5.2 to 25.6.0 [#292](https://github.com/ZeliardM/homebridge-kasa-python/pull/292) (@dependabot[bot])
- npm(deps): bump axios from 1.13.6 to 1.15.0 [#291](https://github.com/ZeliardM/homebridge-kasa-python/pull/291) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.1.0 to 10.2.0 [#290](https://github.com/ZeliardM/homebridge-kasa-python/pull/290) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.43.0 to 0.44.0 [#289](https://github.com/ZeliardM/homebridge-kasa-python/pull/289) (@dependabot[bot])
- ci(deps): bump dependabot/fetch-metadata from 2 to 3 [#288](https://github.com/ZeliardM/homebridge-kasa-python/pull/288) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.5.0 to 25.5.2 [#283](https://github.com/ZeliardM/homebridge-kasa-python/pull/283) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.42.0 to 0.43.0 [#282](https://github.com/ZeliardM/homebridge-kasa-python/pull/282) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.79 to 2.0.0-beta.84 [#281](https://github.com/ZeliardM/homebridge-kasa-python/pull/281) (@dependabot[bot])
- pip(deps): bump tzdata from 2025.3 to 2026.1 [#280](https://github.com/ZeliardM/homebridge-kasa-python/pull/280) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.57.1 to 8.57.2 [#275](https://github.com/ZeliardM/homebridge-kasa-python/pull/275) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript from 5.9.3 to 6.0.2 [#274](https://github.com/ZeliardM/homebridge-kasa-python/pull/274) (@dependabot[bot])
- pip(deps): bump anyio from 4.12.1 to 4.13.0 [#272](https://github.com/ZeliardM/homebridge-kasa-python/pull/272) (@dependabot[bot])
- Convert beta releases (v3.3.0-beta.0, v3.3.0-beta.1, v3.3.0-beta.2, v3.3.0-beta.3, v3.3.0-beta.4, v3.3.0-beta.5, v3.3.0-beta.6, v3.3.0-beta.7, v3.3.0-beta.8, v3.3.0-beta.9, v3.3.0-beta.10, v3.3.0-beta.11, v3.3.0-beta.12, v3.3.0-beta.13, v3.3.0-beta.14, v3.3.0-beta.15, v3.3.0-beta.16, v3.3.0-beta.17, v3.3.0-beta.18, v3.3.0-beta.19, v3.3.0-beta.20) to regular release v3.3.0 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.2.0...v3.3.0

## [v3.3.0-beta.20](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.20) (2026-12-15)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.20 [beta-release] (@github-actions)
- [other] Update rimraf, typescript-eslint and uvicorn, and refresh the lockfile [#454](https://github.com/ZeliardM/homebridge-kasa-python/pull/454) (@ZeliardM)
- npm-dev(deps-dev): bump eslint from 10.16.0 to 10.17.0 [#453](https://github.com/ZeliardM/homebridge-kasa-python/pull/453) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 26.6.11 to 26.6.12 [#452](https://github.com/ZeliardM/homebridge-kasa-python/pull/452) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.19...v3.3.0-beta.20

## [v3.3.0-beta.19](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.19) (2026-12-15)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.19 [beta-release] (@github-actions)
- pip(deps): bump uvicorn from 0.55.0 to 0.56.0 [#450](https://github.com/ZeliardM/homebridge-kasa-python/pull/450) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.18...v3.3.0-beta.19

## [v3.3.0-beta.18](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.18) (2026-12-07)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.18 [beta-release] (@github-actions)
- [other] Update typescript-eslint to 8.75.0 [#449](https://github.com/ZeliardM/homebridge-kasa-python/pull/449) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.17...v3.3.0-beta.18

## [v3.3.0-beta.17](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.17) (2026-12-07)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.17 [beta-release] (@github-actions)
- [other] Update eventsource to 5.1.7 and scope the minimatch override to nodemon [#447](https://github.com/ZeliardM/homebridge-kasa-python/pull/447) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.16...v3.3.0-beta.17

## [v3.3.0-beta.16](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.16) (2026-12-05)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.16 [beta-release] (@github-actions)
- [other] Keep items open with a no-stale label instead of fixed labels [#446](https://github.com/ZeliardM/homebridge-kasa-python/pull/446) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.15...v3.3.0-beta.16

## [v3.3.0-beta.15](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.15) (2026-12-05)

### Bug Fixes

- [fix] Keep the Kasa API's normal output out of the error log and in order [#445](https://github.com/ZeliardM/homebridge-kasa-python/pull/445) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.15 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.14...v3.3.0-beta.15

## [v3.3.0-beta.14](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.14) (2026-12-05)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.14 [beta-release] (@github-actions)
- [other] Update minimatch and cross-spawn in the lint tooling [#444](https://github.com/ZeliardM/homebridge-kasa-python/pull/444) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.13...v3.3.0-beta.14

## [v3.3.0-beta.13](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.13) (2026-12-04)

### Bug Fixes

- [fix] Retry after a failed start, and handle failed and dropped writes as ttlock does [#442](https://github.com/ZeliardM/homebridge-kasa-python/pull/442) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.13 [beta-release] (@github-actions)
- [other] Update axios to 1.22.0 [#443](https://github.com/ZeliardM/homebridge-kasa-python/pull/443) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.12...v3.3.0-beta.13

## [v3.3.0-beta.12](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.12) (2026-12-04)

### Featured Changes

- [feature] Add a brightness step option for dimmers and bulbs [#439](https://github.com/ZeliardM/homebridge-kasa-python/pull/439) (@ZeliardM)

### Bug Fixes

- [fix] Send HomeKit writes without waiting for a poll to finish [#441](https://github.com/ZeliardM/homebridge-kasa-python/pull/441) (@ZeliardM)
- [fix] Update python-kasa to 0.13.0 and report unsupported encryption [#440](https://github.com/ZeliardM/homebridge-kasa-python/pull/440) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.12 [beta-release] (@github-actions)
- [other] Fix issue form section parsing in the issue workflow [#438](https://github.com/ZeliardM/homebridge-kasa-python/pull/438) (@ZeliardM)
- npm-dev(deps-dev): bump @types/node from 26.6.7 to 26.6.11 [#437](https://github.com/ZeliardM/homebridge-kasa-python/pull/437) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.5 to 5.1.6 [#436](https://github.com/ZeliardM/homebridge-kasa-python/pull/436) (@dependabot[bot])
- pip(deps): bump python-kasa from 0.12.0 to 0.13.0 [#435](https://github.com/ZeliardM/homebridge-kasa-python/pull/435) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.54.0 to 0.55.0 [#434](https://github.com/ZeliardM/homebridge-kasa-python/pull/434) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.15.0 to 10.16.0 [#433](https://github.com/ZeliardM/homebridge-kasa-python/pull/433) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.5.0 to 2.5.1 [#432](https://github.com/ZeliardM/homebridge-kasa-python/pull/432) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.73.0 to 8.74.0 [#428](https://github.com/ZeliardM/homebridge-kasa-python/pull/428) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 26.6.6 to 26.6.7 [#427](https://github.com/ZeliardM/homebridge-kasa-python/pull/427) (@dependabot[bot])
- [enhancement] Refresh dependency tooling and transitive packages [#425](https://github.com/ZeliardM/homebridge-kasa-python/pull/425) (@ZeliardM)
- [other] Update Stylistic to 6.0.1 [#423](https://github.com/ZeliardM/homebridge-kasa-python/pull/423) (@ZeliardM)
- [other] Update lint dependencies and fix minimatch audit findings [#422](https://github.com/ZeliardM/homebridge-kasa-python/pull/422) (@ZeliardM)
- npm(deps): bump axios from 1.21.0 to 1.21.1 [#420](https://github.com/ZeliardM/homebridge-kasa-python/pull/420) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.4 to 5.1.5 [#419](https://github.com/ZeliardM/homebridge-kasa-python/pull/419) (@dependabot[bot])
- [other] Update rimraf to 6.1.4 [#417](https://github.com/ZeliardM/homebridge-kasa-python/pull/417) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.11...v3.3.0-beta.12

## [v3.3.0-beta.11](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.11) (2026-11-03)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.11 [beta-release] (@github-actions)
- [other] Refresh ESLint and anyio to their latest versions [#416](https://github.com/ZeliardM/homebridge-kasa-python/pull/416) (@ZeliardM)
- [other] Build and type check against Homebridge 2.5.0 [#414](https://github.com/ZeliardM/homebridge-kasa-python/pull/414) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.10...v3.3.0-beta.11

## [v3.3.0-beta.10](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.10) (2026-10-31)

### Bug Fixes

- [fix] Keep a published release published when a late release flow updates it [#412](https://github.com/ZeliardM/homebridge-kasa-python/pull/412) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.10 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.9...v3.3.0-beta.10

## [v3.3.0-beta.9](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.9) (2026-10-31)

### Featured Changes

- [enhancement] Add Reduce Device Logging to log routine device messages at debug [#410](https://github.com/ZeliardM/homebridge-kasa-python/pull/410) (@ZeliardM)

### Bug Fixes

- [fix] Upgrade pip before every install of the requirements, and keep the storage directory off sys.path [#408](https://github.com/ZeliardM/homebridge-kasa-python/pull/408) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.9 [beta-release] (@github-actions)
- [other] List Python 3.15 in the README's Python@latest badge [#411](https://github.com/ZeliardM/homebridge-kasa-python/pull/411) (@ZeliardM)
- [other] Refresh Node and Python dependency versions [#409](https://github.com/ZeliardM/homebridge-kasa-python/pull/409) (@ZeliardM)
- npm-dev(deps-dev): bump typescript-eslint from 8.72.0 to 8.72.1 [#407](https://github.com/ZeliardM/homebridge-kasa-python/pull/407) (@dependabot[bot])
- npm(deps): bump axios from 1.20.0 to 1.21.0 [#406](https://github.com/ZeliardM/homebridge-kasa-python/pull/406) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.8...v3.3.0-beta.9

## [v3.3.0-beta.8](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.8) (2026-10-27)

### Bug Fixes

- [fix] Handle retargeted Dependabot pull requests, label from branch names, and stop blaming devices for Python service failures [#403](https://github.com/ZeliardM/homebridge-kasa-python/pull/403) (@ZeliardM)
- [fix] Keep accessories through Python service crashes, shutdowns, long downtime and bad configs [#402](https://github.com/ZeliardM/homebridge-kasa-python/pull/402) (@ZeliardM)
- [fix] Close the Python service to the network, honour Enable Credentials, and keep Homebridge running on a failed version check [#401](https://github.com/ZeliardM/homebridge-kasa-python/pull/401) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.8 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.7...v3.3.0-beta.8

## [v3.3.0-beta.7](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.7) (2026-10-26)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.7 [beta-release] (@github-actions)
- [other] Retry release pushes when GitHub fails them [#399](https://github.com/ZeliardM/homebridge-kasa-python/pull/399) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.6...v3.3.0-beta.7

## [v3.3.0-beta.6](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.6) (2026-10-26)

### Bug Fixes

- [fix] Keep devices working through discovery and network drops, move to python-kasa 0.12.0 and support Python 3.15 [#398](https://github.com/ZeliardM/homebridge-kasa-python/pull/398) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.6 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.5...v3.3.0-beta.6

## [v3.3.0-beta.5](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.5) (2026-10-24)

### Bug Fixes

- [fix] Fix devices stuck after a failed write, slow writes during discovery, and Adaptive Lighting turning itself off [#396](https://github.com/ZeliardM/homebridge-kasa-python/pull/396) (@ZeliardM)
- [fix] Stop deferAndCombine from dropping back-to-back requests [#388](https://github.com/ZeliardM/homebridge-kasa-python/pull/388) (@lmcquade)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.5 [beta-release] (@github-actions)
- [other] Fix Dependabot auto-merge when several pull requests open at once [#397](https://github.com/ZeliardM/homebridge-kasa-python/pull/397) (@ZeliardM)
- npm-dev(deps-dev): bump typescript-eslint from 8.71.2 to 8.72.0 [#395](https://github.com/ZeliardM/homebridge-kasa-python/pull/395) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.12.0 to 10.13.0 [#394](https://github.com/ZeliardM/homebridge-kasa-python/pull/394) (@dependabot[bot])
- npm(deps): bump eventsource from 5.1.2 to 5.1.3 [#393](https://github.com/ZeliardM/homebridge-kasa-python/pull/393) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 26.6.4 to 26.6.5 [#391](https://github.com/ZeliardM/homebridge-kasa-python/pull/391) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.71.1 to 8.71.2 [#390](https://github.com/ZeliardM/homebridge-kasa-python/pull/390) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.4...v3.3.0-beta.5

## [v3.3.0-beta.4](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.4) (2026-10-08)

### Featured Changes

- [feature] Add four device models, a broadcast discovery option, and HomeKit state fixes [#387](https://github.com/ZeliardM/homebridge-kasa-python/pull/387) (@ZeliardM)

### Bug Fixes

- Fix manual devices never being rediscovered after going offline [#384](https://github.com/ZeliardM/homebridge-kasa-python/pull/384) (@aashishvanand)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.4 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.3...v3.3.0-beta.4

## [v3.3.0-beta.3](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.3) (2026-10-08)

### Featured Changes

- [feature] Update all dependencies, move to python-kasa 0.11.0.1, and fix strip discovery [#386](https://github.com/ZeliardM/homebridge-kasa-python/pull/386) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.3 [beta-release] (@github-actions)
- pip(deps): bump uvicorn from 0.53.0 to 0.54.0 [#385](https://github.com/ZeliardM/homebridge-kasa-python/pull/385) (@dependabot[bot])
- pip(deps): bump tzdata from 2026.3 to 2026.4 [#380](https://github.com/ZeliardM/homebridge-kasa-python/pull/380) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.52.4 to 0.53.0 [#379](https://github.com/ZeliardM/homebridge-kasa-python/pull/379) (@dependabot[bot])
- pip(deps): bump anyio from 4.14.2 to 4.15.1 [#378](https://github.com/ZeliardM/homebridge-kasa-python/pull/378) (@dependabot[bot])
- pip(deps): bump quart from 0.22.0 to 0.23.1 [#377](https://github.com/ZeliardM/homebridge-kasa-python/pull/377) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.52.3 to 0.52.4 [#374](https://github.com/ZeliardM/homebridge-kasa-python/pull/374) (@dependabot[bot])
- pip(deps): bump quart from 0.21.0 to 0.22.0 [#373](https://github.com/ZeliardM/homebridge-kasa-python/pull/373) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.52.1 to 0.52.3 [#371](https://github.com/ZeliardM/homebridge-kasa-python/pull/371) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.65.0 to 8.66.0 [#366](https://github.com/ZeliardM/homebridge-kasa-python/pull/366) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.51.0 to 0.52.1 [#365](https://github.com/ZeliardM/homebridge-kasa-python/pull/365) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.7.0 to 10.8.0 [#362](https://github.com/ZeliardM/homebridge-kasa-python/pull/362) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.59.4 to 8.65.0 [#360](https://github.com/ZeliardM/homebridge-kasa-python/pull/360) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.1.1 to 2.2.1 [#359](https://github.com/ZeliardM/homebridge-kasa-python/pull/359) (@dependabot[bot])
- pip(deps): bump quart from 0.20.0 to 0.21.0 [#357](https://github.com/ZeliardM/homebridge-kasa-python/pull/357) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.1.0 to 2.1.1 [#353](https://github.com/ZeliardM/homebridge-kasa-python/pull/353) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.5.0 to 10.7.0 [#351](https://github.com/ZeliardM/homebridge-kasa-python/pull/351) (@dependabot[bot])
- pip(deps): bump anyio from 4.14.1 to 4.14.2 [#350](https://github.com/ZeliardM/homebridge-kasa-python/pull/350) (@dependabot[bot])
- pip(deps): bump tzdata from 2026.2 to 2026.3 [#347](https://github.com/ZeliardM/homebridge-kasa-python/pull/347) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.49.0 to 0.51.0 [#346](https://github.com/ZeliardM/homebridge-kasa-python/pull/346) (@dependabot[bot])
- npm(deps): bump axios from 1.16.1 to 1.18.1 [#341](https://github.com/ZeliardM/homebridge-kasa-python/pull/341) (@dependabot[bot])
- pip(deps): bump anyio from 4.14.0 to 4.14.1 [#338](https://github.com/ZeliardM/homebridge-kasa-python/pull/338) (@dependabot[bot])
- pip(deps): bump anyio from 4.13.0 to 4.14.0 [#333](https://github.com/ZeliardM/homebridge-kasa-python/pull/333) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.4.1 to 10.5.0 [#331](https://github.com/ZeliardM/homebridge-kasa-python/pull/331) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.9.1 to 25.9.3 [#329](https://github.com/ZeliardM/homebridge-kasa-python/pull/329) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.2 to 2.1.0 [#327](https://github.com/ZeliardM/homebridge-kasa-python/pull/327) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.48.0 to 0.49.0 [#325](https://github.com/ZeliardM/homebridge-kasa-python/pull/325) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.4.0 to 10.4.1 [#324](https://github.com/ZeliardM/homebridge-kasa-python/pull/324) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.47.0 to 0.48.0 [#322](https://github.com/ZeliardM/homebridge-kasa-python/pull/322) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.6.2 to 25.9.1 [#320](https://github.com/ZeliardM/homebridge-kasa-python/pull/320) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.59.2 to 8.59.4 [#319](https://github.com/ZeliardM/homebridge-kasa-python/pull/319) (@dependabot[bot])
- npm(deps): bump axios from 1.16.0 to 1.16.1 [#318](https://github.com/ZeliardM/homebridge-kasa-python/pull/318) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.3.0 to 10.4.0 [#317](https://github.com/ZeliardM/homebridge-kasa-python/pull/317) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.1 to 2.0.2 [#316](https://github.com/ZeliardM/homebridge-kasa-python/pull/316) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.46.0 to 0.47.0 [#313](https://github.com/ZeliardM/homebridge-kasa-python/pull/313) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.6.0 to 25.6.2 [#311](https://github.com/ZeliardM/homebridge-kasa-python/pull/311) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0 to 2.0.1 [#310](https://github.com/ZeliardM/homebridge-kasa-python/pull/310) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.2...v3.3.0-beta.3

## [v3.3.0-beta.2](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.2) (2026-05-05)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.2 [beta-release] (@github-actions)
- [other] Update build, lint, test workflow [d983d96](https://github.com/ZeliardM/homebridge-kasa-python/commit/d983d962c3757610a58ccfd409ef6f631d616a9f) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.1...v3.3.0-beta.2

## [v3.3.0-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.1) (2026-05-05)

### Featured Changes

- [enhancement] Add AdaptiveLighting Features [5bad6d5](https://github.com/ZeliardM/homebridge-kasa-python/commit/5bad6d53313b58b91859f404696d6c3711d35178) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.1 [beta-release] (@github-actions)
- npm-dev(deps-dev): bump eslint from 10.2.1 to 10.3.0 [#306](https://github.com/ZeliardM/homebridge-kasa-python/pull/306) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.101 to 2.0.0-beta.105 [#305](https://github.com/ZeliardM/homebridge-kasa-python/pull/305) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.3.0-beta.0...v3.3.0-beta.1

## [v3.3.0-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.3.0-beta.0) (2026-04-25)

### Featured Changes

- [enhancement] Improve polling error handling [039257d](https://github.com/ZeliardM/homebridge-kasa-python/commit/039257d01f429e653b9d8281a6e5e8d029a8410f) (@ZeliardM)
- [enhancement] Add L530EA Support [53cd544](https://github.com/ZeliardM/homebridge-kasa-python/commit/53cd5449872d77e2c75b2d5217101e7d60b37e2f) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.3.0-beta.0 [beta-release] (@github-actions)
- [other] Improve Workflow Release Handling [5050983](https://github.com/ZeliardM/homebridge-kasa-python/commit/5050983c17b86fffd8f15601589323fe1a21faba) (@ZeliardM)
- [other] Release Workflow Version Handling Fixes [c2132b2](https://github.com/ZeliardM/homebridge-kasa-python/commit/c2132b26988909cf6a8dbc02c6f3923839ed7741) (@ZeliardM)
- [other] Dependabot workflow fixes [ea20de9](https://github.com/ZeliardM/homebridge-kasa-python/commit/ea20de94954a68667857c7760af71890522d6546) (@ZeliardM)
- [other] Workflow fixes for dependabot auto-merge [d1ca8b2](https://github.com/ZeliardM/homebridge-kasa-python/commit/d1ca8b27175dc98bb5ae60a5cb63252d28ad5298) (@ZeliardM)
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.99 to 2.0.0-beta.101 [#301](https://github.com/ZeliardM/homebridge-kasa-python/pull/301) (@dependabot[bot])
- pip(deps): bump tzdata from 2026.1 to 2026.2 [#300](https://github.com/ZeliardM/homebridge-kasa-python/pull/300) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.45.0 to 0.46.0 [#299](https://github.com/ZeliardM/homebridge-kasa-python/pull/299) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.87 to 2.0.0-beta.89 [#295](https://github.com/ZeliardM/homebridge-kasa-python/pull/295) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.57.2 to 8.58.1 [#293](https://github.com/ZeliardM/homebridge-kasa-python/pull/293) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.5.2 to 25.6.0 [#292](https://github.com/ZeliardM/homebridge-kasa-python/pull/292) (@dependabot[bot])
- npm(deps): bump axios from 1.13.6 to 1.15.0 [#291](https://github.com/ZeliardM/homebridge-kasa-python/pull/291) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.1.0 to 10.2.0 [#290](https://github.com/ZeliardM/homebridge-kasa-python/pull/290) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.43.0 to 0.44.0 [#289](https://github.com/ZeliardM/homebridge-kasa-python/pull/289) (@dependabot[bot])
- ci(deps): bump dependabot/fetch-metadata from 2 to 3 [#288](https://github.com/ZeliardM/homebridge-kasa-python/pull/288) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.5.0 to 25.5.2 [#283](https://github.com/ZeliardM/homebridge-kasa-python/pull/283) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.42.0 to 0.43.0 [#282](https://github.com/ZeliardM/homebridge-kasa-python/pull/282) (@dependabot[bot])
- npm-dev(deps-dev): bump homebridge from 2.0.0-beta.79 to 2.0.0-beta.84 [#281](https://github.com/ZeliardM/homebridge-kasa-python/pull/281) (@dependabot[bot])
- pip(deps): bump tzdata from 2025.3 to 2026.1 [#280](https://github.com/ZeliardM/homebridge-kasa-python/pull/280) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.57.1 to 8.57.2 [#275](https://github.com/ZeliardM/homebridge-kasa-python/pull/275) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript from 5.9.3 to 6.0.2 [#274](https://github.com/ZeliardM/homebridge-kasa-python/pull/274) (@dependabot[bot])
- pip(deps): bump anyio from 4.12.1 to 4.13.0 [#272](https://github.com/ZeliardM/homebridge-kasa-python/pull/272) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.2.0...v3.3.0-beta.0

## [v3.2.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.2.0) (2026-03-23)

### Featured Changes

- [feature] Update Dependabot handling [64023ea](https://github.com/ZeliardM/homebridge-kasa-python/commit/64023ea133fc1b2d1f19e3485f515fcff3e1659b) (@ZeliardM)
- [enhancement] Improve discoveryInterval handling and shutdown [ca2fa52](https://github.com/ZeliardM/homebridge-kasa-python/commit/ca2fa522e1c7ab62a03ca50d10a343a1036b4294) (@ZeliardM)
- [feature] Code refactor and clean-up [5b9082d](https://github.com/ZeliardM/homebridge-kasa-python/commit/5b9082de37ab5b8b6491e73e4561eb3eba5f9e84) (@ZeliardM)

### Bug Fixes

- [bug] Update beta escalation handling [84304fd](https://github.com/ZeliardM/homebridge-kasa-python/commit/84304fd0379e0a28e0c5e039b63decc7d9f641e3) (@ZeliardM)
- [bug] Fix release_manager.py handling of escalated drafts [1cd9b00](https://github.com/ZeliardM/homebridge-kasa-python/commit/1cd9b004c826e1c8a7edb540504d6f40b5a15689) (@ZeliardM)
- [bug] Fix powerThreshold typing in config [ffb09af](https://github.com/ZeliardM/homebridge-kasa-python/commit/ffb09af3e0c543aa4f323bd70c12579db24e7f0a) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for release v3.2.0 [release] (@github-actions)
- [other] Update dependencies [b132938](https://github.com/ZeliardM/homebridge-kasa-python/commit/b1329383b5d159adc311cce536123c62f0fd6b70) (@ZeliardM)
- [other] Update README.md [7854292](https://github.com/ZeliardM/homebridge-kasa-python/commit/785429223edbd156f959952e0ef26c56b9bdd5ad) (@ZeliardM)
- Bump flatted from 3.3.3 to 3.4.2 in the npm_and_yarn group across 1 directory [#268](https://github.com/ZeliardM/homebridge-kasa-python/pull/268) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.0.3 to 10.1.0 [#267](https://github.com/ZeliardM/homebridge-kasa-python/pull/267) (@dependabot[bot])
- npm-dev(deps-dev): bump typescript-eslint from 8.56.1 to 8.57.0 [#266](https://github.com/ZeliardM/homebridge-kasa-python/pull/266) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.3.5 to 25.5.0 [#265](https://github.com/ZeliardM/homebridge-kasa-python/pull/265) (@dependabot[bot])
- Convert beta releases (v3.2.0-beta.0, v3.2.0-beta.1) to regular release v3.2.0 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0...v3.2.0

## [v3.2.0-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.2.0-beta.1) (2026-03-22)

### Featured Changes

- [feature] Update Dependabot handling [64023ea](https://github.com/ZeliardM/homebridge-kasa-python/commit/64023ea133fc1b2d1f19e3485f515fcff3e1659b) (@ZeliardM)

### Bug Fixes

- [bug] Update beta escalation handling [84304fd](https://github.com/ZeliardM/homebridge-kasa-python/commit/84304fd0379e0a28e0c5e039b63decc7d9f641e3) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.2.0-beta.1 [beta-release] (@github-actions)
- [other] Update dependencies [b132938](https://github.com/ZeliardM/homebridge-kasa-python/commit/b1329383b5d159adc311cce536123c62f0fd6b70) (@ZeliardM)
- Bump flatted from 3.3.3 to 3.4.2 in the npm_and_yarn group across 1 directory [#268](https://github.com/ZeliardM/homebridge-kasa-python/pull/268) (@dependabot[bot])
- npm-dev(deps-dev): bump eslint from 10.0.3 to 10.1.0 [#267](https://github.com/ZeliardM/homebridge-kasa-python/pull/267) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.2.0-beta.0...v3.2.0-beta.1

## [v3.2.0-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.2.0-beta.0) (2026-03-18)

### Featured Changes

- [enhancement] Improve discoveryInterval handling and shutdown [ca2fa52](https://github.com/ZeliardM/homebridge-kasa-python/commit/ca2fa522e1c7ab62a03ca50d10a343a1036b4294) (@ZeliardM)
- [feature] Code refactor and clean-up [5b9082d](https://github.com/ZeliardM/homebridge-kasa-python/commit/5b9082de37ab5b8b6491e73e4561eb3eba5f9e84) (@ZeliardM)

### Bug Fixes

- [bug] Fix release_manager.py handling of escalated drafts [1cd9b00](https://github.com/ZeliardM/homebridge-kasa-python/commit/1cd9b004c826e1c8a7edb540504d6f40b5a15689) (@ZeliardM)
- [bug] Fix powerThreshold typing in config [ffb09af](https://github.com/ZeliardM/homebridge-kasa-python/commit/ffb09af3e0c543aa4f323bd70c12579db24e7f0a) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.2.0-beta.0 [beta-release] (@github-actions)
- [other] Update README.md [7854292](https://github.com/ZeliardM/homebridge-kasa-python/commit/785429223edbd156f959952e0ef26c56b9bdd5ad) (@ZeliardM)
- npm-dev(deps-dev): bump typescript-eslint from 8.56.1 to 8.57.0 [#266](https://github.com/ZeliardM/homebridge-kasa-python/pull/266) (@dependabot[bot])
- npm-dev(deps-dev): bump @types/node from 25.3.5 to 25.5.0 [#265](https://github.com/ZeliardM/homebridge-kasa-python/pull/265) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0...v3.2.0-beta.0

## [v3.1.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0) (2026-03-09)

### Featured Changes

- [feature] Add S515D Support [893d9b2](https://github.com/ZeliardM/homebridge-kasa-python/commit/893d9b2f7fded8e22df005d7dab1637136ddaefb) (@ZeliardM)
- [feature] Add LB130 Support [eef5a03](https://github.com/ZeliardM/homebridge-kasa-python/commit/eef5a03628c4c17240ba02adc27fee9cc87c1924) (@ZeliardM)
- [enhancement] Consolidate Discord Notification [b6eb862](https://github.com/ZeliardM/homebridge-kasa-python/commit/b6eb862ed7ba8eb5e6034eef63c318d0365796eb) (@ZeliardM)
- [feature] Add KL110B support [773d8e4](https://github.com/ZeliardM/homebridge-kasa-python/commit/773d8e491d5d3608d3b3d8196b5d15c4cfe4c61f) (@ZeliardM)
- [enhancement] Workflow refactor and code cleanup [38d7214](https://github.com/ZeliardM/homebridge-kasa-python/commit/38d72140efcbf73456764d60eff6dc5c9e6d9753) (@ZeliardM)
- [feature] Update Supported Devices [a02a7ce](https://github.com/ZeliardM/homebridge-kasa-python/commit/a02a7ce2ad5827f1e9fb36e222378357e86b1539) (@ZeliardM)
- [feature] Update Supported Devices [fff7066](https://github.com/ZeliardM/homebridge-kasa-python/commit/fff70667d47dd9e9940fe9ee4828ea8bed4be08d) (@ZeliardM)
- [feature] Fix dependabot, update dependencies, and update python handling [5ea0c01](https://github.com/ZeliardM/homebridge-kasa-python/commit/5ea0c017e0b3d03c491443e03b9251a9cafeaac7) (@ZeliardM)
- Fix name room reset [#236](https://github.com/ZeliardM/homebridge-kasa-python/pull/236) (@arjunmehta)

### Bug Fixes

- [bug] Fix convert stable release comment ordering [f80d452](https://github.com/ZeliardM/homebridge-kasa-python/commit/f80d452d00ba0dd5d6bb13197625d46705099488) (@ZeliardM)
- [bug] Fix stable release aggregation ordering [7cb4c2d](https://github.com/ZeliardM/homebridge-kasa-python/commit/7cb4c2dcd1d9afb86b20b2f1fd6a6b4c32663ded) (@ZeliardM)
- [bug] Fix Issue Validation comments to display information needed [f9075e1](https://github.com/ZeliardM/homebridge-kasa-python/commit/f9075e16e23c1004b7961b0fec7d4c6ee4d0ca39) (@ZeliardM)
- [bug] Fix offline rediscovery failure [f5807db](https://github.com/ZeliardM/homebridge-kasa-python/commit/f5807dbe71e77de953cc877a8ca638ec9dfbe0d6) (@ZeliardM)
- [bug] Update device value handling [474bac1](https://github.com/ZeliardM/homebridge-kasa-python/commit/474bac15bf58449c28175c5260a3af9e6ee82f79) (@ZeliardM)
- [bug] Update dependencies [0562b55](https://github.com/ZeliardM/homebridge-kasa-python/commit/0562b553c7d8809c4643926ba059a31ffbdee09a) (@ZeliardM)
- [bug] Fix Discord Cloudflare Error [60c69e1](https://github.com/ZeliardM/homebridge-kasa-python/commit/60c69e1cf59737c04d291be8d92fe4d55de4b9c9) (@ZeliardM)
- [bug] Fix Discord Release Posting [9f0406a](https://github.com/ZeliardM/homebridge-kasa-python/commit/9f0406a13256c13fd15c30d7795d22b63a04eb9e) (@ZeliardM)
- [bug] Additional workflow fixes [0e019df](https://github.com/ZeliardM/homebridge-kasa-python/commit/0e019dfffd1e1c38e26d10261085f0b1994e9549) (@ZeliardM)
- [bug] Fix workflows [548a8d2](https://github.com/ZeliardM/homebridge-kasa-python/commit/548a8d2c92664abd801389e3d4d2e639a221878a) (@ZeliardM)
- [bug] Fix snapshot handling and logging [636f3ee](https://github.com/ZeliardM/homebridge-kasa-python/commit/636f3ee6ebfe28ca787f25b14a61457e4bc44507) (@ZeliardM)
- [bug] Fix workflow handling for dependabot [7f09558](https://github.com/ZeliardM/homebridge-kasa-python/commit/7f09558acb9d2610b2fb16a802b17541a9e76f83) (@ZeliardM)
- [bug] Fix HSV value changes [466035f](https://github.com/ZeliardM/homebridge-kasa-python/commit/466035fce599444b82ceaadbc7f1fe633cf05954) (@ZeliardM)
- [bug] Fix credentials missing [7d0112f](https://github.com/ZeliardM/homebridge-kasa-python/commit/7d0112ff387aebecf62aa66d6b88fe00bb57dd6f) (@ZeliardM)
- [bug] Fix release full changelog handling [fd7c4dd](https://github.com/ZeliardM/homebridge-kasa-python/commit/fd7c4dd1224fb072c117a3bd90a7acff48796e26) (@ZeliardM)
- [bug] Remove old draft release on escalated migration [dae02ca](https://github.com/ZeliardM/homebridge-kasa-python/commit/dae02ca19a1ac01c6a877b83576fb707f63d4fc7) (@ZeliardM)
- [bug] Fix manual commit handling after stable releases [7cff362](https://github.com/ZeliardM/homebridge-kasa-python/commit/7cff362ef9738aeb4a511f64bf34c5f9a0841060) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for release v3.1.0 [release] (@github-actions)
- [other] Update dependencies [054c824](https://github.com/ZeliardM/homebridge-kasa-python/commit/054c8248afe99b2433aa276c7991364b11521daa) (@ZeliardM)
- [other] Fix typo in CODEOWNERS [b106a51](https://github.com/ZeliardM/homebridge-kasa-python/commit/b106a5198fb4abb9f447ed9c334ae6a41f1568d0) (@ZeliardM)
- [other] Update dependencies [eba5ea1](https://github.com/ZeliardM/homebridge-kasa-python/commit/eba5ea11b0cd3a6013defd079f69f5f1c63353f5) (@ZeliardM)
- [other] Update dependencies [4e8b1ee](https://github.com/ZeliardM/homebridge-kasa-python/commit/4e8b1ee0e8329c4af7869b33b0acaf5fa5e22d6b) (@ZeliardM)
- [other] Fix CHANGELOG.md [0a4eebe](https://github.com/ZeliardM/homebridge-kasa-python/commit/0a4eebe7681b4607a845a06180f28dcec9b57909) (@ZeliardM)
- [other] Fix and re-align version numbers [676ea8e](https://github.com/ZeliardM/homebridge-kasa-python/commit/676ea8e9aa7cd60a7856ae94e39048aa7d812a89) (@ZeliardM)
- [other] Update dependencies and requirements [0406540](https://github.com/ZeliardM/homebridge-kasa-python/commit/04065409e73ef2536468a0d1006d47d6649174d6) (@ZeliardM)
- [other] Add missing CHANGELOG.md entries [70c4b86](https://github.com/ZeliardM/homebridge-kasa-python/commit/70c4b86150f0f407df6f4f2212a33a8076871a22) (@ZeliardM)
- [other] Fix version checks [c788e8c](https://github.com/ZeliardM/homebridge-kasa-python/commit/c788e8cd6ef8a95c21b26396355aa3de5d91bd03) (@ZeliardM)
- npm(deps-dev): bump nodemon from 3.1.11 to 3.1.13 [#250](https://github.com/ZeliardM/homebridge-kasa-python/pull/250) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.2.3 to 25.3.0 [#249](https://github.com/ZeliardM/homebridge-kasa-python/pull/249) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.8.0 to 5.9.0 in the stylistic group [#248](https://github.com/ZeliardM/homebridge-kasa-python/pull/248) (@dependabot[bot])
- npm(deps-dev): bump eslint from 10.0.0 to 10.0.1 in the eslint group [#247](https://github.com/ZeliardM/homebridge-kasa-python/pull/247) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.54.0 to 8.55.0 [#244](https://github.com/ZeliardM/homebridge-kasa-python/pull/244) (@dependabot[bot])
- npm(deps): bump axios from 1.13.4 to 1.13.5 [#243](https://github.com/ZeliardM/homebridge-kasa-python/pull/243) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.2.1 to 25.2.3 [#242](https://github.com/ZeliardM/homebridge-kasa-python/pull/242) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.7.1 to 5.8.0 in the stylistic group [#241](https://github.com/ZeliardM/homebridge-kasa-python/pull/241) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#240](https://github.com/ZeliardM/homebridge-kasa-python/pull/240) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.1.0 to 25.2.1 [#238](https://github.com/ZeliardM/homebridge-kasa-python/pull/238) (@dependabot[bot])
- Fix energy monitor logging setting [#234](https://github.com/ZeliardM/homebridge-kasa-python/pull/234) (@arjunmehta)
- npm(deps-dev): bump typescript-eslint from 8.53.1 to 8.54.0 [#232](https://github.com/ZeliardM/homebridge-kasa-python/pull/232) (@dependabot[bot])
- npm(deps): bump axios from 1.13.2 to 1.13.4 [#231](https://github.com/ZeliardM/homebridge-kasa-python/pull/231) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.10 to 25.1.0 [#230](https://github.com/ZeliardM/homebridge-kasa-python/pull/230) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.9 to 25.0.10 [#228](https://github.com/ZeliardM/homebridge-kasa-python/pull/228) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.68 to 2.0.0-beta.69 [#227](https://github.com/ZeliardM/homebridge-kasa-python/pull/227) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.53.0 to 8.53.1 [#226](https://github.com/ZeliardM/homebridge-kasa-python/pull/226) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.7.0 to 5.7.1 in the stylistic group [#225](https://github.com/ZeliardM/homebridge-kasa-python/pull/225) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.8 to 25.0.9 [#223](https://github.com/ZeliardM/homebridge-kasa-python/pull/223) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.51.0 to 8.52.0 [#219](https://github.com/ZeliardM/homebridge-kasa-python/pull/219) (@dependabot[bot])
- pip(deps): bump anyio from 4.12.0 to 4.12.1 [#218](https://github.com/ZeliardM/homebridge-kasa-python/pull/218) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.6.1 to 5.7.0 in the stylistic group [#217](https://github.com/ZeliardM/homebridge-kasa-python/pull/217) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.50.1 to 8.51.0 [#214](https://github.com/ZeliardM/homebridge-kasa-python/pull/214) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.67 to 2.0.0-beta.68 [#213](https://github.com/ZeliardM/homebridge-kasa-python/pull/213) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.50.1 to 8.51.0 in the typescript-eslint group [#211](https://github.com/ZeliardM/homebridge-kasa-python/pull/211) (@dependabot[bot])
- Convert beta releases (v3.0.1-beta.0, v3.1.0-beta.0, v3.1.0-beta.1, v3.1.0-beta.2, v3.1.0-beta.3, v3.1.0-beta.4, v3.1.0-beta.5, v3.1.0-beta.6, v3.1.0-beta.7, v3.1.0-beta.8) to regular release v3.1.0 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0...v3.1.0

## [v3.1.0-beta.8](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.8) (2026-03-07)

### Featured Changes

- [feature] Add S515D Support [893d9b2](https://github.com/ZeliardM/homebridge-kasa-python/commit/893d9b2f7fded8e22df005d7dab1637136ddaefb) (@ZeliardM)

### Bug Fixes

- [bug] Fix Issue Validation comments to display information needed [f9075e1](https://github.com/ZeliardM/homebridge-kasa-python/commit/f9075e16e23c1004b7961b0fec7d4c6ee4d0ca39) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.8 [beta-release] (@github-actions)
- [other] Update dependencies [054c824](https://github.com/ZeliardM/homebridge-kasa-python/commit/054c8248afe99b2433aa276c7991364b11521daa) (@ZeliardM)
- [other] Fix typo in CODEOWNERS [b106a51](https://github.com/ZeliardM/homebridge-kasa-python/commit/b106a5198fb4abb9f447ed9c334ae6a41f1568d0) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.7...v3.1.0-beta.8

## [v3.1.0-beta.7](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.7) (2026-03-06)

### Featured Changes

- [feature] Add LB130 Support [eef5a03](https://github.com/ZeliardM/homebridge-kasa-python/commit/eef5a03628c4c17240ba02adc27fee9cc87c1924) (@ZeliardM)

### Bug Fixes

- [bug] Fix offline rediscovery failure [f5807db](https://github.com/ZeliardM/homebridge-kasa-python/commit/f5807dbe71e77de953cc877a8ca638ec9dfbe0d6) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.7 [beta-release] (@github-actions)
- [other] Update dependencies [eba5ea1](https://github.com/ZeliardM/homebridge-kasa-python/commit/eba5ea11b0cd3a6013defd079f69f5f1c63353f5) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.6...v3.1.0-beta.7

## [v3.1.0-beta.6](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.6) (2026-02-28)

### Bug Fixes

- [bug] Update device value handling [474bac1](https://github.com/ZeliardM/homebridge-kasa-python/commit/474bac15bf58449c28175c5260a3af9e6ee82f79) (@ZeliardM)
- [bug] Update dependencies [0562b55](https://github.com/ZeliardM/homebridge-kasa-python/commit/0562b553c7d8809c4643926ba059a31ffbdee09a) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.6 [beta-release] (@github-actions)
- [other] Update dependencies [4e8b1ee](https://github.com/ZeliardM/homebridge-kasa-python/commit/4e8b1ee0e8329c4af7869b33b0acaf5fa5e22d6b) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.5...v3.1.0-beta.6

## [v3.1.0-beta.5](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.5) (2026-02-21)

### Featured Changes

- [enhancement] Consolidate Discord Notification [b6eb862](https://github.com/ZeliardM/homebridge-kasa-python/commit/b6eb862ed7ba8eb5e6034eef63c318d0365796eb) (@ZeliardM)
- [feature] Add KL110B support [773d8e4](https://github.com/ZeliardM/homebridge-kasa-python/commit/773d8e491d5d3608d3b3d8196b5d15c4cfe4c61f) (@ZeliardM)

### Bug Fixes

- [bug] Fix Discord Cloudflare Error [60c69e1](https://github.com/ZeliardM/homebridge-kasa-python/commit/60c69e1cf59737c04d291be8d92fe4d55de4b9c9) (@ZeliardM)
- [bug] Fix Discord Release Posting [9f0406a](https://github.com/ZeliardM/homebridge-kasa-python/commit/9f0406a13256c13fd15c30d7795d22b63a04eb9e) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.5 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.4...v3.1.0-beta.5

## [v3.1.0-beta.4](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.4) (2026-02-21)

### Featured Changes

- [enhancement] Workflow refactor and code cleanup [38d7214](https://github.com/ZeliardM/homebridge-kasa-python/commit/38d72140efcbf73456764d60eff6dc5c9e6d9753) (@ZeliardM)
- Fix name room reset [#236](https://github.com/ZeliardM/homebridge-kasa-python/pull/236) (@arjunmehta)

### Bug Fixes

- [bug] Additional workflow fixes [0e019df](https://github.com/ZeliardM/homebridge-kasa-python/commit/0e019dfffd1e1c38e26d10261085f0b1994e9549) (@ZeliardM)
- [bug] Fix workflows [548a8d2](https://github.com/ZeliardM/homebridge-kasa-python/commit/548a8d2c92664abd801389e3d4d2e639a221878a) (@ZeliardM)
- [bug] Fix snapshot handling and logging [636f3ee](https://github.com/ZeliardM/homebridge-kasa-python/commit/636f3ee6ebfe28ca787f25b14a61457e4bc44507) (@ZeliardM)
- [bug] Fix workflow handling for dependabot [7f09558](https://github.com/ZeliardM/homebridge-kasa-python/commit/7f09558acb9d2610b2fb16a802b17541a9e76f83) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.4 [beta-release] (@github-actions)
- [other] Fix CHANGELOG.md [0a4eebe](https://github.com/ZeliardM/homebridge-kasa-python/commit/0a4eebe7681b4607a845a06180f28dcec9b57909) (@ZeliardM)
- [other] Fix and re-align version numbers [676ea8e](https://github.com/ZeliardM/homebridge-kasa-python/commit/676ea8e9aa7cd60a7856ae94e39048aa7d812a89) (@ZeliardM)
- [other] Update dependencies and requirements [0406540](https://github.com/ZeliardM/homebridge-kasa-python/commit/04065409e73ef2536468a0d1006d47d6649174d6) (@ZeliardM)
- [other] Add missing CHANGELOG.md entries [70c4b86](https://github.com/ZeliardM/homebridge-kasa-python/commit/70c4b86150f0f407df6f4f2212a33a8076871a22) (@ZeliardM)
- npm(deps-dev): bump nodemon from 3.1.11 to 3.1.13 [#250](https://github.com/ZeliardM/homebridge-kasa-python/pull/250) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.2.3 to 25.3.0 [#249](https://github.com/ZeliardM/homebridge-kasa-python/pull/249) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.8.0 to 5.9.0 in the stylistic group [#248](https://github.com/ZeliardM/homebridge-kasa-python/pull/248) (@dependabot[bot])
- npm(deps-dev): bump eslint from 10.0.0 to 10.0.1 in the eslint group [#247](https://github.com/ZeliardM/homebridge-kasa-python/pull/247) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.54.0 to 8.55.0 [#244](https://github.com/ZeliardM/homebridge-kasa-python/pull/244) (@dependabot[bot])
- npm(deps): bump axios from 1.13.4 to 1.13.5 [#243](https://github.com/ZeliardM/homebridge-kasa-python/pull/243) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.2.1 to 25.2.3 [#242](https://github.com/ZeliardM/homebridge-kasa-python/pull/242) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.7.1 to 5.8.0 in the stylistic group [#241](https://github.com/ZeliardM/homebridge-kasa-python/pull/241) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#240](https://github.com/ZeliardM/homebridge-kasa-python/pull/240) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.1.0 to 25.2.1 [#238](https://github.com/ZeliardM/homebridge-kasa-python/pull/238) (@dependabot[bot])
- Fix energy monitor logging setting [#234](https://github.com/ZeliardM/homebridge-kasa-python/pull/234) (@arjunmehta)
- npm(deps-dev): bump typescript-eslint from 8.53.1 to 8.54.0 [#232](https://github.com/ZeliardM/homebridge-kasa-python/pull/232) (@dependabot[bot])
- npm(deps): bump axios from 1.13.2 to 1.13.4 [#231](https://github.com/ZeliardM/homebridge-kasa-python/pull/231) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.10 to 25.1.0 [#230](https://github.com/ZeliardM/homebridge-kasa-python/pull/230) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.3...v3.1.0-beta.4

## [v3.1.0-beta.3](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.3) (2026-01-27)

### Bug Fixes

- [bug] Fix HSV value changes [466035f](https://github.com/ZeliardM/homebridge-kasa-python/commit/466035fce599444b82ceaadbc7f1fe633cf05954) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.3 [beta-release] (@github-actions)
- npm(deps-dev): bump @types/node from 25.0.9 to 25.0.10 [#228](https://github.com/ZeliardM/homebridge-kasa-python/pull/228) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.68 to 2.0.0-beta.69 [#227](https://github.com/ZeliardM/homebridge-kasa-python/pull/227) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.53.0 to 8.53.1 [#226](https://github.com/ZeliardM/homebridge-kasa-python/pull/226) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.7.0 to 5.7.1 in the stylistic group [#225](https://github.com/ZeliardM/homebridge-kasa-python/pull/225) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.8 to 25.0.9 [#223](https://github.com/ZeliardM/homebridge-kasa-python/pull/223) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.2...v3.1.0-beta.3

## [v3.1.0-beta.2](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.2) (2026-01-14)

### Featured Changes

- [feature] Update Supported Devices [a02a7ce](https://github.com/ZeliardM/homebridge-kasa-python/commit/a02a7ce2ad5827f1e9fb36e222378357e86b1539) (@ZeliardM)
- [feature] Update Supported Devices [fff7066](https://github.com/ZeliardM/homebridge-kasa-python/commit/fff70667d47dd9e9940fe9ee4828ea8bed4be08d) (@ZeliardM)

### Bug Fixes

- [bug] Fix credentials missing [7d0112f](https://github.com/ZeliardM/homebridge-kasa-python/commit/7d0112ff387aebecf62aa66d6b88fe00bb57dd6f) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.2 [beta-release] (@github-actions)
- npm(deps-dev): bump typescript-eslint from 8.51.0 to 8.52.0 [#219](https://github.com/ZeliardM/homebridge-kasa-python/pull/219) (@dependabot[bot])
- pip(deps): bump anyio from 4.12.0 to 4.12.1 [#218](https://github.com/ZeliardM/homebridge-kasa-python/pull/218) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.6.1 to 5.7.0 in the stylistic group [#217](https://github.com/ZeliardM/homebridge-kasa-python/pull/217) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.1...v3.1.0-beta.2

## [v3.1.0-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.1) (2026-01-03)

### Bug Fixes

- [bug] Fix release full changelog handling [fd7c4dd](https://github.com/ZeliardM/homebridge-kasa-python/commit/fd7c4dd1224fb072c117a3bd90a7acff48796e26) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.1 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.1.0-beta.0...v3.1.0-beta.1

## [v3.1.0-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.1.0-beta.0) (2026-01-03)

### Featured Changes

- [feature] Fix dependabot, update dependencies, and update python handling [5ea0c01](https://github.com/ZeliardM/homebridge-kasa-python/commit/5ea0c017e0b3d03c491443e03b9251a9cafeaac7) (@ZeliardM)

### Bug Fixes

- [bug] Remove old draft release on escalated migration [dae02ca](https://github.com/ZeliardM/homebridge-kasa-python/commit/dae02ca19a1ac01c6a877b83576fb707f63d4fc7) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.1.0-beta.0 [beta-release] (@github-actions)
- npm(deps-dev): bump typescript-eslint from 8.50.1 to 8.51.0 [#214](https://github.com/ZeliardM/homebridge-kasa-python/pull/214) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.67 to 2.0.0-beta.68 [#213](https://github.com/ZeliardM/homebridge-kasa-python/pull/213) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.50.1 to 8.51.0 in the typescript-eslint group [#211](https://github.com/ZeliardM/homebridge-kasa-python/pull/211) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.1-beta.0...v3.1.0-beta.0

## [v3.0.1-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.1-beta.0) (2026-01-01)

### Bug Fixes

- [bug] Fix manual commit handling after stable releases [7cff362](https://github.com/ZeliardM/homebridge-kasa-python/commit/7cff362ef9738aeb4a511f64bf34c5f9a0841060) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.1-beta.0 [beta-release] (@github-actions)
- [other] Fix version checks [c788e8c](https://github.com/ZeliardM/homebridge-kasa-python/commit/c788e8cd6ef8a95c21b26396355aa3de5d91bd03) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0...v3.0.1-beta.0

## [v3.0.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0) (2025-12-31)

### Breaking Changes

- [breaking] Workflow rewrites for handling dependabot and manual commits [18af1fa](https://github.com/ZeliardM/homebridge-kasa-python/commit/18af1fab19ec75e8699844da0454806d185dc263) (@ZeliardM)
- Add energy monitoring support [#118](https://github.com/ZeliardM/homebridge-kasa-python/pull/118) (@arjunmehta)

### Featured Changes

- [feature] Combine publish workflows [bdb2bfe](https://github.com/ZeliardM/homebridge-kasa-python/commit/bdb2bfea5983b73d0734e2c99bcb1b6725ec458a) (@ZeliardM)
- [feature] Update manual commit push to handle multiple commits [f421e6a](https://github.com/ZeliardM/homebridge-kasa-python/commit/f421e6a20673255357b6c547386b5bd32f2a8865) (@ZeliardM)
- [feature] Update npm publishing [83d6a2a](https://github.com/ZeliardM/homebridge-kasa-python/commit/83d6a2a3c651be86d15da40e63d3cbe056b1712d) (@ZeliardM)
- [feature] Major Workflow Re-Writes [bd664c8](https://github.com/ZeliardM/homebridge-kasa-python/commit/bd664c817167c7fe4b4b68d1dd4789e95e707673) (@ZeliardM)

### Bug Fixes

- [bug] Fix publishing error [cb793a9](https://github.com/ZeliardM/homebridge-kasa-python/commit/cb793a9bf946128876ef83d008bc2bbefab9bbd7) (@ZeliardM)
- [bug] Fix release handling [a9fd074](https://github.com/ZeliardM/homebridge-kasa-python/commit/a9fd0744ba0c67c3eb17b502207746ffe077ddd8) (@ZeliardM)
- [bug] Update publish commands [d565307](https://github.com/ZeliardM/homebridge-kasa-python/commit/d565307a870d8004c42c7bfe9f0b7e8c0640207c) (@ZeliardM)
- [bug] Fix publish workflows [bf1d409](https://github.com/ZeliardM/homebridge-kasa-python/commit/bf1d4096ba746f66c1470c6cae6f00fa90b43584) (@ZeliardM)
- [bug] Fix draft editing tag handling [59cdeea](https://github.com/ZeliardM/homebridge-kasa-python/commit/59cdeeadedb3f0fac8422d62026a5e4cf8443934) (@ZeliardM)
- [bug] Fix release matching for drafts [25e8f85](https://github.com/ZeliardM/homebridge-kasa-python/commit/25e8f8565de358528fa69b9bfa912653dc5e5250) (@ZeliardM)
- [bug] Add name search for draft releases [d187434](https://github.com/ZeliardM/homebridge-kasa-python/commit/d1874347b11fda5c6dec94624000e1cf418d5186) (@ZeliardM)
- [bug] Remove duplicate release drafts [03e8ded](https://github.com/ZeliardM/homebridge-kasa-python/commit/03e8ded05df6bc7dde79ba812d40c31cbeae0b35) (@ZeliardM)
- [bug] Remove duplicated release drafts [ac0c006](https://github.com/ZeliardM/homebridge-kasa-python/commit/ac0c00666c97db948b1ffdc0451e3043987167a0) (@ZeliardM)
- [bug] Fix release draft updating [9edd99b](https://github.com/ZeliardM/homebridge-kasa-python/commit/9edd99be9612be3d75b56d3fdfa05ab8d17a9816) (@ZeliardM)
- [bug] Fix CHANGELOG.md insertion logic [f42f349](https://github.com/ZeliardM/homebridge-kasa-python/commit/f42f349c31ebf75a3b60113b5a8880fc468403eb) (@ZeliardM)
- [bug] Fix release secret, revert CHANGELOG.md, and update finalization [0360439](https://github.com/ZeliardM/homebridge-kasa-python/commit/03604399a6ef0c38fb744e408f3af6414cc8bb24) (@ZeliardM)
- [bug] Fix multiple commit handling [3a9bdba](https://github.com/ZeliardM/homebridge-kasa-python/commit/3a9bdba7728ef87ecf1ec46e213dcf0988ead5e1) (@ZeliardM)
- [bug] Skip Merge branch commits when processing manual commits [9357f77](https://github.com/ZeliardM/homebridge-kasa-python/commit/9357f77b872a75248e472f8554304cbc3d1f7c2f) (@ZeliardM)
- [bug] Prefer package.json version number if newer than computed [d4a4c8d](https://github.com/ZeliardM/homebridge-kasa-python/commit/d4a4c8def6e84a4e12e81187f326da9c2f79c9a3) (@ZeliardM)
- [bug] Fix manual commit entry format [9d48f9f](https://github.com/ZeliardM/homebridge-kasa-python/commit/9d48f9f6c650c310fa31f186a6781736da4e7f54) (@ZeliardM)
- [bug] Fix publish and rollback handling [f21f17c](https://github.com/ZeliardM/homebridge-kasa-python/commit/f21f17c307f2dad80c5bf93617136f9cbbe9d95a) (@ZeliardM)
- [bug] Fix release_manager.py release function calls [6114fc3](https://github.com/ZeliardM/homebridge-kasa-python/commit/6114fc3fcf3a8a20909b5787efff5c8a03aa26d7) (@ZeliardM)
- [bug] Fix Discord Notifications [399e94d](https://github.com/ZeliardM/homebridge-kasa-python/commit/399e94de7f08beb2b41a822a49ea178d5b3b05e6) (@ZeliardM)
- [bug] Fix Discord Notification body trim [b3a2891](https://github.com/ZeliardM/homebridge-kasa-python/commit/b3a2891c41e0b717c9f39e11bc49494c7ba83862) (@ZeliardM)
- [bug] Fix release-publish.yml [de8c1a7](https://github.com/ZeliardM/homebridge-kasa-python/commit/de8c1a7935aac2a6d206e7fd3d1cb978dae71535) (@ZeliardM)
- [bug] Correct PR sorting [6a8a31c](https://github.com/ZeliardM/homebridge-kasa-python/commit/6a8a31c52da51fe9fa9f30b3f861f9b3c00ae4e6) (@ZeliardM)
- [bug] Correct package.json [9a49cd6](https://github.com/ZeliardM/homebridge-kasa-python/commit/9a49cd64c8efb3e3a513530653cee2097059a356) (@ZeliardM)
- [bug] Reverse sort pattern for descending instead of ascending [616410f](https://github.com/ZeliardM/homebridge-kasa-python/commit/616410f4b8e432d7963b1e0eb474275c96d10dad) (@ZeliardM)
- [bug] Fix _insert_entry logic for CHANGELOG.md [17c1242](https://github.com/ZeliardM/homebridge-kasa-python/commit/17c12420583b7ba8ed9d3aa037d0fda8060819e0) (@ZeliardM)
- [bug] Fix package.json [7ec8d40](https://github.com/ZeliardM/homebridge-kasa-python/commit/7ec8d40673e7f80ee2bfbfda2b173ecb4f5191e4) (@ZeliardM)
- [bug] Return to rebase instead of fast-forward [e943a65](https://github.com/ZeliardM/homebridge-kasa-python/commit/e943a6592838d9fa19ad19dbf5cdf06c7597dc54) (@ZeliardM)
- [bug] Add --ff-only flag [161a8c7](https://github.com/ZeliardM/homebridge-kasa-python/commit/161a8c74cd1c0d6224a7641f90701f02560c3c97) (@ZeliardM)
- [bug] Correct dependabot PR handling [fe385cc](https://github.com/ZeliardM/homebridge-kasa-python/commit/fe385cc3e5e80752e26e55718b36e00f8101031e) (@ZeliardM)
- [bug] Fast Forward instead of rebase [f135835](https://github.com/ZeliardM/homebridge-kasa-python/commit/f135835664e8b1e0f117dc587c48860c32cfae33) (@ZeliardM)
- [bug] Rebase on dependabot CHANGELOG.md update [961c558](https://github.com/ZeliardM/homebridge-kasa-python/commit/961c558f54e6fbaad85b0339e1cec10f886747bb) (@ZeliardM)
- [bug] Fix dependabot auto merge variables [28ef223](https://github.com/ZeliardM/homebridge-kasa-python/commit/28ef2233da495d3a59e009ea96da4eb9d4eb51d7) (@ZeliardM)
- [bug] Fix dependabot labeling [c431e34](https://github.com/ZeliardM/homebridge-kasa-python/commit/c431e34d4b43d9f767d78f26574c1d6ad551617d) (@ZeliardM)
- [bug] Fix dependabot auto-merge [ced37b4](https://github.com/ZeliardM/homebridge-kasa-python/commit/ced37b4194e439cb99ae2b30363cda92c06f9d1d) (@ZeliardM)
- [bug] Fix package-lock.json [5a8c61d](https://github.com/ZeliardM/homebridge-kasa-python/commit/5a8c61d170ee1d21b5293ce2823b83633033d11d) (@ZeliardM)
- [bug] Fixes for auto merge PRs and CHANGELOG.md handling [de7aec0](https://github.com/ZeliardM/homebridge-kasa-python/commit/de7aec0a20043dcbf482aeafe30c34e485d09309) (@ZeliardM)
- [bug] Fix labeler.yml [71bd2b9](https://github.com/ZeliardM/homebridge-kasa-python/commit/71bd2b9f46dbcfb823573ba7703d47019a81c5f8) (@ZeliardM)
- [bug] Fix labeler.yml and dependabot labeling [c24383b](https://github.com/ZeliardM/homebridge-kasa-python/commit/c24383b81678fce55690f0f47aef9ccbba82de8d) (@ZeliardM)
- [bug] Workflow permissions and clean-up [6a3fb55](https://github.com/ZeliardM/homebridge-kasa-python/commit/6a3fb55a5e6e9d21228c382a9fb4fbfbd9cdb4c7) (@ZeliardM)
- [bug] Fix discord-notify.yml [7acc956](https://github.com/ZeliardM/homebridge-kasa-python/commit/7acc956e76ccd341251068fe92c3a1e26f1cdba7) (@ZeliardM)
- [bug] Sort children before preforming device actions [7cbf3dd](https://github.com/ZeliardM/homebridge-kasa-python/commit/7cbf3dd98fe2951462ef005b15f0ee75e523cc3c) (@ZeliardM)
- [bug] Fix branch handling when auto-merging dependabot PRs [3dea0a2](https://github.com/ZeliardM/homebridge-kasa-python/commit/3dea0a2cef38446f4265dbd4e2a0b778b1c6188c) (@ZeliardM)
- [bug] Handle manually merged dependabot PR commits correctly [2e175f4](https://github.com/ZeliardM/homebridge-kasa-python/commit/2e175f40fac72af916b7cc28b49578c16352a12c) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for release v3.0.0 [release] (@github-actions)
- [other] Manually update CHANGELOG.md [8d00f81](https://github.com/ZeliardM/homebridge-kasa-python/commit/8d00f81027068543acd00b246e164620267398d5) (@ZeliardM)
- [other] Manually update CHANGELOG.md [bd62843](https://github.com/ZeliardM/homebridge-kasa-python/commit/bd62843cfe2f7f8770538f8eaa02d1b34f66e9d9) (@ZeliardM)
- [other] Manually add missing manual commit [d6e0f43](https://github.com/ZeliardM/homebridge-kasa-python/commit/d6e0f43206d5a09e684d25abfa041b8ad1636993) (@ZeliardM)
- [other] Clean Up Workflow Syntax [8fa1768](https://github.com/ZeliardM/homebridge-kasa-python/commit/8fa17685fb5568b9e825768cf6e3ef66d85ce02e) (@ZeliardM)
- [other] Correct package.json and CHANGELOG.md [33a11d4](https://github.com/ZeliardM/homebridge-kasa-python/commit/33a11d47e97dddb54de5eeb9326231dd947c69cb) (@ZeliardM)
- [other] Change PR Workflow triggers [d5ab470](https://github.com/ZeliardM/homebridge-kasa-python/commit/d5ab470dfb9108fa4affcab2709f96d6a1142372) (@ZeliardM)
- [other] Update README.md and npm publishing [aa57052](https://github.com/ZeliardM/homebridge-kasa-python/commit/aa5705236f10536ac6f2ab12e20545845fd23507) (@ZeliardM)
- [other] Correct CHANGELOG.md [85e90c6](https://github.com/ZeliardM/homebridge-kasa-python/commit/85e90c6640ea0958f89e7954c06bee60160b9643) (@ZeliardM)
- [other] Update Workflows [f55620b](https://github.com/ZeliardM/homebridge-kasa-python/commit/f55620b85f2895a58238e7d1682a51fdd4328799) (@ZeliardM)
- [other] Correct dependencies and CHANGELOG.md [072e1dc](https://github.com/ZeliardM/homebridge-kasa-python/commit/072e1dc5e9239bc054a90df5f196d4833c4bb417) (@ZeliardM)
- [other] Update workflows [39f8073](https://github.com/ZeliardM/homebridge-kasa-python/commit/39f8073a07e04f0171bc819f9092203c56a5ad95) (@ZeliardM)
- [other] Import clean-up and organization [decd1cf](https://github.com/ZeliardM/homebridge-kasa-python/commit/decd1cf7fbcd04e23473c457dfb85bb740343156) (@ZeliardM)
- [other] General code clean-up [0465acd](https://github.com/ZeliardM/homebridge-kasa-python/commit/0465acdf8192d930edf54cbc3567ad89c400fa49) (@ZeliardM)
- Update tsconfig.json [42b0a56](https://github.com/ZeliardM/homebridge-kasa-python/commit/42b0a56f326bb5f03fd925addc1c3b9d5425ec35) (@ZeliardM)
- Update CODEOWNERS and Workflow Python Versions [542c9e9](https://github.com/ZeliardM/homebridge-kasa-python/commit/542c9e90d1d8215857338c15b8268743a17ed2b1) (@ZeliardM)
- Update CONTRIBUTING.md [1d8adc8](https://github.com/ZeliardM/homebridge-kasa-python/commit/1d8adc80973861b53eede4ea02692ea05622f795) (@ZeliardM)
- npm(deps-dev): bump homebridge from 2.0.0-beta.55 to 2.0.0-beta.56 [#167](https://github.com/ZeliardM/homebridge-kasa-python/pull/167) (@dependabot[bot])
- npm(deps): bump eventsource from 4.0.0 to 4.1.0 [#166](https://github.com/ZeliardM/homebridge-kasa-python/pull/166) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.50 to 2.0.0-beta.53 [#161](https://github.com/ZeliardM/homebridge-kasa-python/pull/161) (@dependabot[bot])
- npm(deps): bump axios from 1.13.1 to 1.13.2 [#160](https://github.com/ZeliardM/homebridge-kasa-python/pull/160) (@dependabot[bot])
- npm(deps-dev): bump nodemon from 3.1.10 to 3.1.11 [#159](https://github.com/ZeliardM/homebridge-kasa-python/pull/159) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.10.0 to 24.10.1 [#158](https://github.com/ZeliardM/homebridge-kasa-python/pull/158) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.3 to 8.46.4 [#157](https://github.com/ZeliardM/homebridge-kasa-python/pull/157) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.3 to 8.46.4 in the typescript-eslint group [#156](https://github.com/ZeliardM/homebridge-kasa-python/pull/156) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.9.2 to 24.10.0 [#154](https://github.com/ZeliardM/homebridge-kasa-python/pull/154) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.39 to 2.0.0-beta.50 [#153](https://github.com/ZeliardM/homebridge-kasa-python/pull/153) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.2 to 8.46.3 [#152](https://github.com/ZeliardM/homebridge-kasa-python/pull/152) (@dependabot[bot])
- npm(deps-dev): bump globals from 16.4.0 to 16.5.0 [#151](https://github.com/ZeliardM/homebridge-kasa-python/pull/151) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#150](https://github.com/ZeliardM/homebridge-kasa-python/pull/150) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.2 to 8.46.3 in the typescript-eslint group [#149](https://github.com/ZeliardM/homebridge-kasa-python/pull/149) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.9.1 to 24.9.2 [#148](https://github.com/ZeliardM/homebridge-kasa-python/pull/148) (@dependabot[bot])
- npm(deps-dev): bump rimraf from 6.0.1 to 6.1.0 [#147](https://github.com/ZeliardM/homebridge-kasa-python/pull/147) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.30 to 2.0.0-beta.39 [#146](https://github.com/ZeliardM/homebridge-kasa-python/pull/146) (@dependabot[bot])
- npm(deps): bump axios from 1.12.2 to 1.13.1 [#145](https://github.com/ZeliardM/homebridge-kasa-python/pull/145) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.1 to 8.46.2 [#144](https://github.com/ZeliardM/homebridge-kasa-python/pull/144) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.8.1 to 24.9.1 [#143](https://github.com/ZeliardM/homebridge-kasa-python/pull/143) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.4.0 to 5.5.0 in the stylistic group [#142](https://github.com/ZeliardM/homebridge-kasa-python/pull/142) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.1 to 8.46.2 in the typescript-eslint group [#141](https://github.com/ZeliardM/homebridge-kasa-python/pull/141) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.37.0 to 0.38.0 [#140](https://github.com/ZeliardM/homebridge-kasa-python/pull/140) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.0 to 8.46.1 [#137](https://github.com/ZeliardM/homebridge-kasa-python/pull/137) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.7.1 to 24.8.1 [#136](https://github.com/ZeliardM/homebridge-kasa-python/pull/136) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#135](https://github.com/ZeliardM/homebridge-kasa-python/pull/135) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.0 to 8.46.1 in the typescript-eslint group [#134](https://github.com/ZeliardM/homebridge-kasa-python/pull/134) (@dependabot[bot])
- ci(deps): bump actions/setup-node from 5 to 6 [#133](https://github.com/ZeliardM/homebridge-kasa-python/pull/133) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.45.0 to 8.46.0 [#129](https://github.com/ZeliardM/homebridge-kasa-python/pull/129) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.6.2 to 24.7.1 [#128](https://github.com/ZeliardM/homebridge-kasa-python/pull/128) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#127](https://github.com/ZeliardM/homebridge-kasa-python/pull/127) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.45.0 to 8.46.0 in the typescript-eslint group [#126](https://github.com/ZeliardM/homebridge-kasa-python/pull/126) (@dependabot[bot])
- ci(deps): bump github/codeql-action from 3 to 4 [#125](https://github.com/ZeliardM/homebridge-kasa-python/pull/125) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.44.1 to 8.45.0 [#123](https://github.com/ZeliardM/homebridge-kasa-python/pull/123) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.5.2 to 24.6.2 [#122](https://github.com/ZeliardM/homebridge-kasa-python/pull/122) (@dependabot[bot])
- npm(deps): bump the typescript-eslint group with 2 updates [#121](https://github.com/ZeliardM/homebridge-kasa-python/pull/121) (@dependabot[bot])
- pip(deps): bump anyio from 4.10.0 to 4.11.0 [#120](https://github.com/ZeliardM/homebridge-kasa-python/pull/120) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.36.0 to 0.37.0 [#119](https://github.com/ZeliardM/homebridge-kasa-python/pull/119) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#188](https://github.com/ZeliardM/homebridge-kasa-python/pull/188) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#187](https://github.com/ZeliardM/homebridge-kasa-python/pull/187) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#186](https://github.com/ZeliardM/homebridge-kasa-python/pull/186) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#185](https://github.com/ZeliardM/homebridge-kasa-python/pull/185) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#184](https://github.com/ZeliardM/homebridge-kasa-python/pull/184) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#183](https://github.com/ZeliardM/homebridge-kasa-python/pull/183) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#182](https://github.com/ZeliardM/homebridge-kasa-python/pull/182) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#181](https://github.com/ZeliardM/homebridge-kasa-python/pull/181) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#180](https://github.com/ZeliardM/homebridge-kasa-python/pull/180) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#179](https://github.com/ZeliardM/homebridge-kasa-python/pull/179) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#178](https://github.com/ZeliardM/homebridge-kasa-python/pull/178) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#177](https://github.com/ZeliardM/homebridge-kasa-python/pull/177) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.47.0 to 8.48.1 [#175](https://github.com/ZeliardM/homebridge-kasa-python/pull/175) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.56 to 2.0.0-beta.63 [#174](https://github.com/ZeliardM/homebridge-kasa-python/pull/174) (@dependabot[bot])
- pip(deps): bump anyio from 4.11.0 to 4.12.0 [#173](https://github.com/ZeliardM/homebridge-kasa-python/pull/173) (@dependabot[bot])
- ci(deps): bump actions/labeler from 5 to 6 [#172](https://github.com/ZeliardM/homebridge-kasa-python/pull/172) (@dependabot[bot])
- npm(deps-dev): bump @eslint/eslintrc from 3.3.1 to 3.3.3 [#169](https://github.com/ZeliardM/homebridge-kasa-python/pull/169) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.47.0 to 8.48.0 in the typescript-eslint group [#168](https://github.com/ZeliardM/homebridge-kasa-python/pull/168) (@dependabot[bot])
- npm(deps-dev): bump eslint from 9.39.1 to 9.39.2 in the eslint group [#198](https://github.com/ZeliardM/homebridge-kasa-python/pull/198) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.48.1 to 8.49.0 in the typescript-eslint group [#197](https://github.com/ZeliardM/homebridge-kasa-python/pull/197) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.48.1 to 8.49.0 in the typescript-eslint group [#196](https://github.com/ZeliardM/homebridge-kasa-python/pull/196) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.48.1 to 8.49.0 in the typescript-eslint group [#195](https://github.com/ZeliardM/homebridge-kasa-python/pull/195) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.10.1 to 25.0.1 [#199](https://github.com/ZeliardM/homebridge-kasa-python/pull/199) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.48.1 to 8.49.0 [#193](https://github.com/ZeliardM/homebridge-kasa-python/pull/193) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.10.1 to 25.0.1 [#192](https://github.com/ZeliardM/homebridge-kasa-python/pull/192) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.50.0 to 8.50.1 [#208](https://github.com/ZeliardM/homebridge-kasa-python/pull/208) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.38.0 to 0.40.0 [#205](https://github.com/ZeliardM/homebridge-kasa-python/pull/205) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.1 to 25.0.3 [#204](https://github.com/ZeliardM/homebridge-kasa-python/pull/204) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.49.0 to 8.50.0 [#203](https://github.com/ZeliardM/homebridge-kasa-python/pull/203) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.49.0 to 8.50.0 in the typescript-eslint group [#202](https://github.com/ZeliardM/homebridge-kasa-python/pull/202) (@dependabot[bot])
- pip(deps): bump tzdata from 2025.2 to 2025.3 [#201](https://github.com/ZeliardM/homebridge-kasa-python/pull/201) (@dependabot[bot])
- Convert beta releases (v3.0.0-beta.0, v3.0.0-beta.1, v3.0.0-beta.2, v3.0.0-beta.3, v3.0.0-beta.4, v3.0.0-beta.5, v3.0.0-beta.6, v3.0.0-beta.7, v3.0.0-beta.8, v3.0.0-beta.9, v3.0.0-beta.10, v3.0.0-beta.11) to regular release v3.0.0 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.1...v3.0.0

## [v3.0.0-beta.11](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.11) (2025-12-31)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.11 [beta-release] (@github-actions)
- [other] Import clean-up and organization [decd1cf](https://github.com/ZeliardM/homebridge-kasa-python/commit/decd1cf7fbcd04e23473c457dfb85bb740343156) (@ZeliardM)
- [other] General code clean-up [0465acd](https://github.com/ZeliardM/homebridge-kasa-python/commit/0465acdf8192d930edf54cbc3567ad89c400fa49) (@ZeliardM)
- Update tsconfig.json [42b0a56](https://github.com/ZeliardM/homebridge-kasa-python/commit/42b0a56f326bb5f03fd925addc1c3b9d5425ec35) (@ZeliardM)
- Update CODEOWNERS and Workflow Python Versions [542c9e9](https://github.com/ZeliardM/homebridge-kasa-python/commit/542c9e90d1d8215857338c15b8268743a17ed2b1) (@ZeliardM)
- Update CONTRIBUTING.md [1d8adc8](https://github.com/ZeliardM/homebridge-kasa-python/commit/1d8adc80973861b53eede4ea02692ea05622f795) (@ZeliardM)
- npm(deps-dev): bump typescript-eslint from 8.50.0 to 8.50.1 [#208](https://github.com/ZeliardM/homebridge-kasa-python/pull/208) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.38.0 to 0.40.0 [#205](https://github.com/ZeliardM/homebridge-kasa-python/pull/205) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 25.0.1 to 25.0.3 [#204](https://github.com/ZeliardM/homebridge-kasa-python/pull/204) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.49.0 to 8.50.0 [#203](https://github.com/ZeliardM/homebridge-kasa-python/pull/203) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.49.0 to 8.50.0 in the typescript-eslint group [#202](https://github.com/ZeliardM/homebridge-kasa-python/pull/202) (@dependabot[bot])
- pip(deps): bump tzdata from 2025.2 to 2025.3 [#201](https://github.com/ZeliardM/homebridge-kasa-python/pull/201) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.10...v3.0.0-beta.11

## [v3.0.0-beta.10](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.10) (2025-12-13)

### Bug Fixes

- [bug] Handle manually merged dependabot PR commits correctly [2e175f4](https://github.com/ZeliardM/homebridge-kasa-python/commit/2e175f40fac72af916b7cc28b49578c16352a12c) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.10 [beta-release] (@github-actions)
- npm(deps-dev): bump @types/node from 24.10.1 to 25.0.1 [#199](https://github.com/ZeliardM/homebridge-kasa-python/pull/199) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.48.1 to 8.49.0 [#193](https://github.com/ZeliardM/homebridge-kasa-python/pull/193) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.10.1 to 25.0.1 [#192](https://github.com/ZeliardM/homebridge-kasa-python/pull/192) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.9...v3.0.0-beta.10

## [v3.0.0-beta.9](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.9) (2025-12-12)

### Bug Fixes

- [bug] Fix branch handling when auto-merging dependabot PRs [3dea0a2](https://github.com/ZeliardM/homebridge-kasa-python/commit/3dea0a2cef38446f4265dbd4e2a0b778b1c6188c) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.9 [beta-release] (@github-actions)
- [other] Correct CHANGELOG.md [85e90c6](https://github.com/ZeliardM/homebridge-kasa-python/commit/85e90c6640ea0958f89e7954c06bee60160b9643) (@ZeliardM)
- [other] Update Workflows [f55620b](https://github.com/ZeliardM/homebridge-kasa-python/commit/f55620b85f2895a58238e7d1682a51fdd4328799) (@ZeliardM)
- [other] Correct dependencies and CHANGELOG.md [072e1dc](https://github.com/ZeliardM/homebridge-kasa-python/commit/072e1dc5e9239bc054a90df5f196d4833c4bb417) (@ZeliardM)
- [other] Update workflows [39f8073](https://github.com/ZeliardM/homebridge-kasa-python/commit/39f8073a07e04f0171bc819f9092203c56a5ad95) (@ZeliardM)
- npm(deps-dev): bump eslint from 9.39.1 to 9.39.2 in the eslint group [#198](https://github.com/ZeliardM/homebridge-kasa-python/pull/198) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.48.1 to 8.49.0 in the typescript-eslint group [#197](https://github.com/ZeliardM/homebridge-kasa-python/pull/197) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.48.1 to 8.49.0 in the typescript-eslint group [#196](https://github.com/ZeliardM/homebridge-kasa-python/pull/196) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.48.1 to 8.49.0 in the typescript-eslint group [#195](https://github.com/ZeliardM/homebridge-kasa-python/pull/195) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.8...v3.0.0-beta.9

## [v3.0.0-beta.8](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.8) (2025-12-12)

### Bug Fixes

- [bug] Sort children before preforming device actions [7cbf3dd](https://github.com/ZeliardM/homebridge-kasa-python/commit/7cbf3dd98fe2951462ef005b15f0ee75e523cc3c) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.8 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.7...v3.0.0-beta.8

## [v3.0.0-beta.7](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.7) (2025-12-06)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.7 [beta-release] (@github-actions)
- [other] Update README.md and npm publishing [aa57052](https://github.com/ZeliardM/homebridge-kasa-python/commit/aa5705236f10536ac6f2ab12e20545845fd23507) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.6...v3.0.0-beta.7

## [v3.0.0-beta.6](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.6) (2025-12-06)

### Bug Fixes

- [bug] Fix discord-notify.yml [7acc956](https://github.com/ZeliardM/homebridge-kasa-python/commit/7acc956e76ccd341251068fe92c3a1e26f1cdba7) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.6 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.5...v3.0.0-beta.6

## [v3.0.0-beta.5](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.5) (2025-12-06)

### Bug Fixes

- [bug] Fix release-publish.yml [de8c1a7](https://github.com/ZeliardM/homebridge-kasa-python/commit/de8c1a7935aac2a6d206e7fd3d1cb978dae71535) (@ZeliardM)
- [bug] Correct PR sorting [6a8a31c](https://github.com/ZeliardM/homebridge-kasa-python/commit/6a8a31c52da51fe9fa9f30b3f861f9b3c00ae4e6) (@ZeliardM)
- [bug] Correct package.json [9a49cd6](https://github.com/ZeliardM/homebridge-kasa-python/commit/9a49cd64c8efb3e3a513530653cee2097059a356) (@ZeliardM)
- [bug] Reverse sort pattern for descending instead of ascending [616410f](https://github.com/ZeliardM/homebridge-kasa-python/commit/616410f4b8e432d7963b1e0eb474275c96d10dad) (@ZeliardM)
- [bug] Fix _insert_entry logic for CHANGELOG.md [17c1242](https://github.com/ZeliardM/homebridge-kasa-python/commit/17c12420583b7ba8ed9d3aa037d0fda8060819e0) (@ZeliardM)
- [bug] Fix package.json [7ec8d40](https://github.com/ZeliardM/homebridge-kasa-python/commit/7ec8d40673e7f80ee2bfbfda2b173ecb4f5191e4) (@ZeliardM)
- [bug] Return to rebase instead of fast-forward [e943a65](https://github.com/ZeliardM/homebridge-kasa-python/commit/e943a6592838d9fa19ad19dbf5cdf06c7597dc54) (@ZeliardM)
- [bug] Add --ff-only flag [161a8c7](https://github.com/ZeliardM/homebridge-kasa-python/commit/161a8c74cd1c0d6224a7641f90701f02560c3c97) (@ZeliardM)
- [bug] Correct dependabot PR handling [fe385cc](https://github.com/ZeliardM/homebridge-kasa-python/commit/fe385cc3e5e80752e26e55718b36e00f8101031e) (@ZeliardM)
- [bug] Fast Forward instead of rebase [f135835](https://github.com/ZeliardM/homebridge-kasa-python/commit/f135835664e8b1e0f117dc587c48860c32cfae33) (@ZeliardM)
- [bug] Rebase on dependabot CHANGELOG.md update [961c558](https://github.com/ZeliardM/homebridge-kasa-python/commit/961c558f54e6fbaad85b0339e1cec10f886747bb) (@ZeliardM)
- [bug] Fix dependabot auto merge variables [28ef223](https://github.com/ZeliardM/homebridge-kasa-python/commit/28ef2233da495d3a59e009ea96da4eb9d4eb51d7) (@ZeliardM)
- [bug] Fix dependabot labeling [c431e34](https://github.com/ZeliardM/homebridge-kasa-python/commit/c431e34d4b43d9f767d78f26574c1d6ad551617d) (@ZeliardM)
- [bug] Fix dependabot auto-merge [ced37b4](https://github.com/ZeliardM/homebridge-kasa-python/commit/ced37b4194e439cb99ae2b30363cda92c06f9d1d) (@ZeliardM)
- [bug] Fix package-lock.json [5a8c61d](https://github.com/ZeliardM/homebridge-kasa-python/commit/5a8c61d170ee1d21b5293ce2823b83633033d11d) (@ZeliardM)
- [bug] Fixes for auto merge PRs and CHANGELOG.md handling [de7aec0](https://github.com/ZeliardM/homebridge-kasa-python/commit/de7aec0a20043dcbf482aeafe30c34e485d09309) (@ZeliardM)
- [bug] Fix labeler.yml [71bd2b9](https://github.com/ZeliardM/homebridge-kasa-python/commit/71bd2b9f46dbcfb823573ba7703d47019a81c5f8) (@ZeliardM)
- [bug] Fix labeler.yml and dependabot labeling [c24383b](https://github.com/ZeliardM/homebridge-kasa-python/commit/c24383b81678fce55690f0f47aef9ccbba82de8d) (@ZeliardM)
- [bug] Workflow permissions and clean-up [6a3fb55](https://github.com/ZeliardM/homebridge-kasa-python/commit/6a3fb55a5e6e9d21228c382a9fb4fbfbd9cdb4c7) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.5 [beta-release] (@github-actions)
- [other] Correct package.json and CHANGELOG.md [33a11d4](https://github.com/ZeliardM/homebridge-kasa-python/commit/33a11d47e97dddb54de5eeb9326231dd947c69cb) (@ZeliardM)
- [other] Change PR Workflow triggers [d5ab470](https://github.com/ZeliardM/homebridge-kasa-python/commit/d5ab470dfb9108fa4affcab2709f96d6a1142372) (@ZeliardM)
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#188](https://github.com/ZeliardM/homebridge-kasa-python/pull/188) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#187](https://github.com/ZeliardM/homebridge-kasa-python/pull/187) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#186](https://github.com/ZeliardM/homebridge-kasa-python/pull/186) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#185](https://github.com/ZeliardM/homebridge-kasa-python/pull/185) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#184](https://github.com/ZeliardM/homebridge-kasa-python/pull/184) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#183](https://github.com/ZeliardM/homebridge-kasa-python/pull/183) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#182](https://github.com/ZeliardM/homebridge-kasa-python/pull/182) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#181](https://github.com/ZeliardM/homebridge-kasa-python/pull/181) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#180](https://github.com/ZeliardM/homebridge-kasa-python/pull/180) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#179](https://github.com/ZeliardM/homebridge-kasa-python/pull/179) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#178](https://github.com/ZeliardM/homebridge-kasa-python/pull/178) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.60 to 2.0.0-beta.64 [#177](https://github.com/ZeliardM/homebridge-kasa-python/pull/177) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.47.0 to 8.48.1 [#175](https://github.com/ZeliardM/homebridge-kasa-python/pull/175) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.56 to 2.0.0-beta.63 [#174](https://github.com/ZeliardM/homebridge-kasa-python/pull/174) (@dependabot[bot])
- pip(deps): bump anyio from 4.11.0 to 4.12.0 [#173](https://github.com/ZeliardM/homebridge-kasa-python/pull/173) (@dependabot[bot])
- ci(deps): bump actions/labeler from 5 to 6 [#172](https://github.com/ZeliardM/homebridge-kasa-python/pull/172) (@dependabot[bot])
- npm(deps-dev): bump @eslint/eslintrc from 3.3.1 to 3.3.3 [#169](https://github.com/ZeliardM/homebridge-kasa-python/pull/169) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.47.0 to 8.48.0 in the typescript-eslint group [#168](https://github.com/ZeliardM/homebridge-kasa-python/pull/168) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.4...v3.0.0-beta.5

## [v3.0.0-beta.4](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.4) (2025-12-05)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.4 [beta-release] (@github-actions)
- [other] Clean Up Workflow Syntax [8fa1768](https://github.com/ZeliardM/homebridge-kasa-python/commit/8fa17685fb5568b9e825768cf6e3ef66d85ce02e) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.3...v3.0.0-beta.4

## [v3.0.0-beta.3](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.3) (2025-12-05)

### Bug Fixes

- [bug] Fix Discord Notification body trim [b3a2891](https://github.com/ZeliardM/homebridge-kasa-python/commit/b3a2891c41e0b717c9f39e11bc49494c7ba83862) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.3 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.2...v3.0.0-beta.3

## [v3.0.0-beta.2](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.2) (2025-12-05)

### Bug Fixes

- [bug] Fix Discord Notifications [399e94d](https://github.com/ZeliardM/homebridge-kasa-python/commit/399e94de7f08beb2b41a822a49ea178d5b3b05e6) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.2 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.1...v3.0.0-beta.2

## [v3.0.0-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.1) (2025-12-05)

### Featured Changes

- [feature] Major Workflow Re-Writes [bd664c8](https://github.com/ZeliardM/homebridge-kasa-python/commit/bd664c817167c7fe4b4b68d1dd4789e95e707673) (@ZeliardM)

### Bug Fixes

- [bug] Fix publish and rollback handling [f21f17c](https://github.com/ZeliardM/homebridge-kasa-python/commit/f21f17c307f2dad80c5bf93617136f9cbbe9d95a) (@ZeliardM)
- [bug] Fix release_manager.py release function calls [6114fc3](https://github.com/ZeliardM/homebridge-kasa-python/commit/6114fc3fcf3a8a20909b5787efff5c8a03aa26d7) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.1 [beta-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v3.0.0-beta.0...v3.0.0-beta.1

## [v3.0.0-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v3.0.0-beta.0) (2025-11-27)

### Breaking Changes

- [breaking] Workflow rewrites for handling dependabot and manual commits [18af1fa](https://github.com/ZeliardM/homebridge-kasa-python/commit/18af1fab19ec75e8699844da0454806d185dc263) (@ZeliardM)
- Add energy monitoring support [#118](https://github.com/ZeliardM/homebridge-kasa-python/pull/118) (@arjunmehta)

### Featured Changes

- [feature] Combine publish workflows [bdb2bfe](https://github.com/ZeliardM/homebridge-kasa-python/commit/bdb2bfea5983b73d0734e2c99bcb1b6725ec458a) (@ZeliardM)
- [feature] Update manual commit push to handle multiple commits [f421e6a](https://github.com/ZeliardM/homebridge-kasa-python/commit/f421e6a20673255357b6c547386b5bd32f2a8865) (@ZeliardM)
- [feature] Update npm publishing [83d6a2a](https://github.com/ZeliardM/homebridge-kasa-python/commit/83d6a2a3c651be86d15da40e63d3cbe056b1712d) (@ZeliardM)

### Bug Fixes

- [bug] Fix publishing error [cb793a9](https://github.com/ZeliardM/homebridge-kasa-python/commit/cb793a9bf946128876ef83d008bc2bbefab9bbd7) (@ZeliardM)
- [bug] Fix release handling [a9fd074](https://github.com/ZeliardM/homebridge-kasa-python/commit/a9fd0744ba0c67c3eb17b502207746ffe077ddd8) (@ZeliardM)
- [bug] Update publish commands [d565307](https://github.com/ZeliardM/homebridge-kasa-python/commit/d565307a870d8004c42c7bfe9f0b7e8c0640207c) (@ZeliardM)
- [bug] Fix publish workflows [bf1d409](https://github.com/ZeliardM/homebridge-kasa-python/commit/bf1d4096ba746f66c1470c6cae6f00fa90b43584) (@ZeliardM)
- [bug] Fix draft editing tag handling [59cdeea](https://github.com/ZeliardM/homebridge-kasa-python/commit/59cdeeadedb3f0fac8422d62026a5e4cf8443934) (@ZeliardM)
- [bug] Fix release matching for drafts [25e8f85](https://github.com/ZeliardM/homebridge-kasa-python/commit/25e8f8565de358528fa69b9bfa912653dc5e5250) (@ZeliardM)
- [bug] Add name search for draft releases [d187434](https://github.com/ZeliardM/homebridge-kasa-python/commit/d1874347b11fda5c6dec94624000e1cf418d5186) (@ZeliardM)
- [bug] Remove duplicate release drafts [03e8ded](https://github.com/ZeliardM/homebridge-kasa-python/commit/03e8ded05df6bc7dde79ba812d40c31cbeae0b35) (@ZeliardM)
- [bug] Remove duplicated release drafts [ac0c006](https://github.com/ZeliardM/homebridge-kasa-python/commit/ac0c00666c97db948b1ffdc0451e3043987167a0) (@ZeliardM)
- [bug] Fix release draft updating [9edd99b](https://github.com/ZeliardM/homebridge-kasa-python/commit/9edd99be9612be3d75b56d3fdfa05ab8d17a9816) (@ZeliardM)
- [bug] Fix CHANGELOG.md insertion logic [f42f349](https://github.com/ZeliardM/homebridge-kasa-python/commit/f42f349c31ebf75a3b60113b5a8880fc468403eb) (@ZeliardM)
- [bug] Fix release secret, revert CHANGELOG.md, and update finalization [0360439](https://github.com/ZeliardM/homebridge-kasa-python/commit/03604399a6ef0c38fb744e408f3af6414cc8bb24) (@ZeliardM)
- [bug] Fix multiple commit handling [3a9bdba](https://github.com/ZeliardM/homebridge-kasa-python/commit/3a9bdba7728ef87ecf1ec46e213dcf0988ead5e1) (@ZeliardM)
- [bug] Skip Merge branch commits when processing manual commits [9357f77](https://github.com/ZeliardM/homebridge-kasa-python/commit/9357f77b872a75248e472f8554304cbc3d1f7c2f) (@ZeliardM)
- [bug] Prefer package.json version number if newer than computed [d4a4c8d](https://github.com/ZeliardM/homebridge-kasa-python/commit/d4a4c8def6e84a4e12e81187f326da9c2f79c9a3) (@ZeliardM)
- [bug] Fix manual commit entry format [9d48f9f](https://github.com/ZeliardM/homebridge-kasa-python/commit/9d48f9f6c650c310fa31f186a6781736da4e7f54) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v3.0.0-beta.0 [beta-release] (@github-actions)
- [other] Manually update CHANGELOG.md [8d00f81](https://github.com/ZeliardM/homebridge-kasa-python/commit/8d00f81027068543acd00b246e164620267398d5) (@ZeliardM)
- [other] Manually update CHANGELOG.md [bd62843](https://github.com/ZeliardM/homebridge-kasa-python/commit/bd62843cfe2f7f8770538f8eaa02d1b34f66e9d9) (@ZeliardM)
- [other] Manually add missing manual commit [d6e0f43](https://github.com/ZeliardM/homebridge-kasa-python/commit/d6e0f43206d5a09e684d25abfa041b8ad1636993) (@ZeliardM)
- npm(deps-dev): bump homebridge from 2.0.0-beta.55 to 2.0.0-beta.56 [#167](https://github.com/ZeliardM/homebridge-kasa-python/pull/167) (@dependabot[bot])
- npm(deps): bump eventsource from 4.0.0 to 4.1.0 [#166](https://github.com/ZeliardM/homebridge-kasa-python/pull/166) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.50 to 2.0.0-beta.53 [#161](https://github.com/ZeliardM/homebridge-kasa-python/pull/161) (@dependabot[bot])
- npm(deps): bump axios from 1.13.1 to 1.13.2 [#160](https://github.com/ZeliardM/homebridge-kasa-python/pull/160) (@dependabot[bot])
- npm(deps-dev): bump nodemon from 3.1.10 to 3.1.11 [#159](https://github.com/ZeliardM/homebridge-kasa-python/pull/159) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.10.0 to 24.10.1 [#158](https://github.com/ZeliardM/homebridge-kasa-python/pull/158) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.3 to 8.46.4 [#157](https://github.com/ZeliardM/homebridge-kasa-python/pull/157) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.3 to 8.46.4 in the typescript-eslint group [#156](https://github.com/ZeliardM/homebridge-kasa-python/pull/156) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.9.2 to 24.10.0 [#154](https://github.com/ZeliardM/homebridge-kasa-python/pull/154) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.39 to 2.0.0-beta.50 [#153](https://github.com/ZeliardM/homebridge-kasa-python/pull/153) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.2 to 8.46.3 [#152](https://github.com/ZeliardM/homebridge-kasa-python/pull/152) (@dependabot[bot])
- npm(deps-dev): bump globals from 16.4.0 to 16.5.0 [#151](https://github.com/ZeliardM/homebridge-kasa-python/pull/151) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#150](https://github.com/ZeliardM/homebridge-kasa-python/pull/150) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.2 to 8.46.3 in the typescript-eslint group [#149](https://github.com/ZeliardM/homebridge-kasa-python/pull/149) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.9.1 to 24.9.2 [#148](https://github.com/ZeliardM/homebridge-kasa-python/pull/148) (@dependabot[bot])
- npm(deps-dev): bump rimraf from 6.0.1 to 6.1.0 [#147](https://github.com/ZeliardM/homebridge-kasa-python/pull/147) (@dependabot[bot])
- npm(deps-dev): bump homebridge from 2.0.0-beta.30 to 2.0.0-beta.39 [#146](https://github.com/ZeliardM/homebridge-kasa-python/pull/146) (@dependabot[bot])
- npm(deps): bump axios from 1.12.2 to 1.13.1 [#145](https://github.com/ZeliardM/homebridge-kasa-python/pull/145) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.1 to 8.46.2 [#144](https://github.com/ZeliardM/homebridge-kasa-python/pull/144) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.8.1 to 24.9.1 [#143](https://github.com/ZeliardM/homebridge-kasa-python/pull/143) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.4.0 to 5.5.0 in the stylistic group [#142](https://github.com/ZeliardM/homebridge-kasa-python/pull/142) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.1 to 8.46.2 in the typescript-eslint group [#141](https://github.com/ZeliardM/homebridge-kasa-python/pull/141) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.37.0 to 0.38.0 [#140](https://github.com/ZeliardM/homebridge-kasa-python/pull/140) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.46.0 to 8.46.1 [#137](https://github.com/ZeliardM/homebridge-kasa-python/pull/137) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.7.1 to 24.8.1 [#136](https://github.com/ZeliardM/homebridge-kasa-python/pull/136) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#135](https://github.com/ZeliardM/homebridge-kasa-python/pull/135) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.46.0 to 8.46.1 in the typescript-eslint group [#134](https://github.com/ZeliardM/homebridge-kasa-python/pull/134) (@dependabot[bot])
- ci(deps): bump actions/setup-node from 5 to 6 [#133](https://github.com/ZeliardM/homebridge-kasa-python/pull/133) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.45.0 to 8.46.0 [#129](https://github.com/ZeliardM/homebridge-kasa-python/pull/129) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.6.2 to 24.7.1 [#128](https://github.com/ZeliardM/homebridge-kasa-python/pull/128) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#127](https://github.com/ZeliardM/homebridge-kasa-python/pull/127) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.45.0 to 8.46.0 in the typescript-eslint group [#126](https://github.com/ZeliardM/homebridge-kasa-python/pull/126) (@dependabot[bot])
- ci(deps): bump github/codeql-action from 3 to 4 [#125](https://github.com/ZeliardM/homebridge-kasa-python/pull/125) (@dependabot[bot])
- npm(deps-dev): bump typescript-eslint from 8.44.1 to 8.45.0 [#123](https://github.com/ZeliardM/homebridge-kasa-python/pull/123) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.5.2 to 24.6.2 [#122](https://github.com/ZeliardM/homebridge-kasa-python/pull/122) (@dependabot[bot])
- npm(deps): bump the typescript-eslint group with 2 updates [#121](https://github.com/ZeliardM/homebridge-kasa-python/pull/121) (@dependabot[bot])
- pip(deps): bump anyio from 4.10.0 to 4.11.0 [#120](https://github.com/ZeliardM/homebridge-kasa-python/pull/120) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.36.0 to 0.37.0 [#119](https://github.com/ZeliardM/homebridge-kasa-python/pull/119) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.1...v3.0.0-beta.0

## [v2.9.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.1) (2025-09-25)

### Other Changes

- Update CHANGELOG.md for release v2.9.1 [release] (@github-actions)
- Issue/cleanup [#116](https://github.com/ZeliardM/homebridge-kasa-python/pull/116) (@ZeliardM)
- npm(deps-dev): bump globals from 16.3.0 to 16.4.0 [#114](https://github.com/ZeliardM/homebridge-kasa-python/pull/114) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.3.0 to 24.5.2 [#113](https://github.com/ZeliardM/homebridge-kasa-python/pull/113) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.2.3 to 5.4.0 in the stylistic group [#112](https://github.com/ZeliardM/homebridge-kasa-python/pull/112) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#111](https://github.com/ZeliardM/homebridge-kasa-python/pull/111) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.41.0 to 8.44.0 in the typescript-eslint group [#110](https://github.com/ZeliardM/homebridge-kasa-python/pull/110) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.35.0 to 0.36.0 [#109](https://github.com/ZeliardM/homebridge-kasa-python/pull/109) (@dependabot[bot])
- ci(deps): bump actions/setup-node from 4 to 5 [#108](https://github.com/ZeliardM/homebridge-kasa-python/pull/108) (@dependabot[bot])
- ci(deps): bump actions/checkout from 4 to 5 [#107](https://github.com/ZeliardM/homebridge-kasa-python/pull/107) (@dependabot[bot])
- ci(deps): bump actions/stale from 9 to 10 [#106](https://github.com/ZeliardM/homebridge-kasa-python/pull/106) (@dependabot[bot])
- ci(deps): bump actions/setup-python from 5 to 6 [#105](https://github.com/ZeliardM/homebridge-kasa-python/pull/105) (@dependabot[bot])
- Release: v2.9.0 [#104](https://github.com/ZeliardM/homebridge-kasa-python/pull/104) (@ZeliardM)
- Bump axios from 1.11.0 to 1.12.0 in the npm_and_yarn group across 1 directory [#85](https://github.com/ZeliardM/homebridge-kasa-python/pull/85) (@dependabot[bot])
- Convert beta releases (v2.9.1-beta.0, v2.9.1-beta.1) to regular release v2.9.1 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0...v2.9.1

## [v2.9.1-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.1-beta.1) (2025-09-25)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.1-beta.1 [beta-release] (@github-actions)
- Issue/cleanup [#116](https://github.com/ZeliardM/homebridge-kasa-python/pull/116) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.1-beta.0...v2.9.1-beta.1

## [v2.9.1-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.1-beta.0) (2025-09-23)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.1-beta.0 [beta-release] (@github-actions)
- npm(deps-dev): bump globals from 16.3.0 to 16.4.0 [#114](https://github.com/ZeliardM/homebridge-kasa-python/pull/114) (@dependabot[bot])
- npm(deps-dev): bump @types/node from 24.3.0 to 24.5.2 [#113](https://github.com/ZeliardM/homebridge-kasa-python/pull/113) (@dependabot[bot])
- npm(deps-dev): bump @stylistic/eslint-plugin from 5.2.3 to 5.4.0 in the stylistic group [#112](https://github.com/ZeliardM/homebridge-kasa-python/pull/112) (@dependabot[bot])
- npm(deps-dev): bump the eslint group with 2 updates [#111](https://github.com/ZeliardM/homebridge-kasa-python/pull/111) (@dependabot[bot])
- npm(deps-dev): bump @typescript-eslint/parser from 8.41.0 to 8.44.0 in the typescript-eslint group [#110](https://github.com/ZeliardM/homebridge-kasa-python/pull/110) (@dependabot[bot])
- pip(deps): bump uvicorn from 0.35.0 to 0.36.0 [#109](https://github.com/ZeliardM/homebridge-kasa-python/pull/109) (@dependabot[bot])
- ci(deps): bump actions/setup-node from 4 to 5 [#108](https://github.com/ZeliardM/homebridge-kasa-python/pull/108) (@dependabot[bot])
- ci(deps): bump actions/checkout from 4 to 5 [#107](https://github.com/ZeliardM/homebridge-kasa-python/pull/107) (@dependabot[bot])
- ci(deps): bump actions/stale from 9 to 10 [#106](https://github.com/ZeliardM/homebridge-kasa-python/pull/106) (@dependabot[bot])
- ci(deps): bump actions/setup-python from 5 to 6 [#105](https://github.com/ZeliardM/homebridge-kasa-python/pull/105) (@dependabot[bot])
- Release: v2.9.0 [#104](https://github.com/ZeliardM/homebridge-kasa-python/pull/104) (@ZeliardM)
- Bump axios from 1.11.0 to 1.12.0 in the npm_and_yarn group across 1 directory [#85](https://github.com/ZeliardM/homebridge-kasa-python/pull/85) (@dependabot[bot])

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0...v2.9.1-beta.0

## [v2.9.0](https://github.com//releases/tag/v2.9.0) (2025-09-22)

### Featured Changes

- Fix child device sorting and calling [#93](https://github.com/ZeliardM/homebridge-kasa-python/pull/93) (@ZeliardM)

### Bug Fixes

- Issue/fix beta draft pre release [#94](https://github.com/ZeliardM/homebridge-kasa-python/pull/94) (@ZeliardM)
- Add publish date to finalized CHANGELOG.md [#92](https://github.com/ZeliardM/homebridge-kasa-python/pull/92) (@ZeliardM)
- Update section ordering in release_manager.py [#90](https://github.com/ZeliardM/homebridge-kasa-python/pull/90) (@ZeliardM)
- Fix npm-publish permissions [#89](https://github.com/ZeliardM/homebridge-kasa-python/pull/89) (@ZeliardM)
- Fix release permissions [#88](https://github.com/ZeliardM/homebridge-kasa-python/pull/88) (@ZeliardM)
- Issue/fix dependabot [#87](https://github.com/ZeliardM/homebridge-kasa-python/pull/87) (@ZeliardM)
- Issue/fix npm publish failures [#86](https://github.com/ZeliardM/homebridge-kasa-python/pull/86) (@ZeliardM)
- Fix publish version matching package version [#84](https://github.com/ZeliardM/homebridge-kasa-python/pull/84) (@ZeliardM)
- Complete release workflow consolidation - replace complex inline Python with unified release manager [#81](https://github.com/ZeliardM/homebridge-kasa-python/pull/81) (@Copilot)
- Fix workflow issues: stale management, changelog updates, dependabot integration, labeler configuration, draft release section handling, and comprehensive testing validation [#80](https://github.com/ZeliardM/homebridge-kasa-python/pull/80) (@Copilot)

### Other Changes

- Update CHANGELOG.md for release v2.9.0 [release] (@github-actions)
- Fix bullets for Update CHANGELOG.md line [#102](https://github.com/ZeliardM/homebridge-kasa-python/pull/102) (@ZeliardM)
- Issue/cleanup discord notify [#101](https://github.com/ZeliardM/homebridge-kasa-python/pull/101) (@ZeliardM)
- Issue/fix discord notify [#100](https://github.com/ZeliardM/homebridge-kasa-python/pull/100) (@ZeliardM)
- Update cmd_trim function to accept arguments [#99](https://github.com/ZeliardM/homebridge-kasa-python/pull/99) (@ZeliardM)
- Correct handling of discord webhook body [#98](https://github.com/ZeliardM/homebridge-kasa-python/pull/98) (@ZeliardM)
- Issue/fix discord notify [#97](https://github.com/ZeliardM/homebridge-kasa-python/pull/97) (@ZeliardM)
- Refactor of all workflows and scripts [#95](https://github.com/ZeliardM/homebridge-kasa-python/pull/95) (@ZeliardM)
- Truncate Discord release notes [#91](https://github.com/ZeliardM/homebridge-kasa-python/pull/91) (@ZeliardM)
- Fix CHANGELOG.md workflow not syncing properly with GitHub releases, add automated changelog maintenance, consolidate release workflows, implement comprehensive beta management system, optimize workflow code quality, and resolve Unreleased section handling [#76](https://github.com/ZeliardM/homebridge-kasa-python/pull/76) (@Copilot)
- Convert beta releases (v2.8.2-beta.0, v2.9.0-beta.0, v2.9.0-beta.1, v2.9.0-beta.2, v2.9.0-beta.3, v2.9.0-beta.4, v2.9.0-beta.5, v2.9.0-beta.6, v2.9.0-beta.7) to regular release v2.9.0 [beta-to-release] (@github-actions)

**Full Changelog**: https://github.com//compare/v2.8.1...v2.9.0

## [v2.9.0-beta.7](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.7) (2025-09-22)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.7 [beta-release] (@github-actions)
- Fix bullets for Update CHANGELOG.md line [#102](https://github.com/ZeliardM/homebridge-kasa-python/pull/102) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.6...v2.9.0-beta.7

## [v2.9.0-beta.6](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.6) (2025-09-22)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.6 [beta-release] (@github-actions)
- Issue/cleanup discord notify [#101](https://github.com/ZeliardM/homebridge-kasa-python/pull/101) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.5...v2.9.0-beta.6

## [v2.9.0-beta.5](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.5) (2025-09-21)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.5 [beta-release] (@github-actions)
- Issue/fix discord notify [#100](https://github.com/ZeliardM/homebridge-kasa-python/pull/100) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.4...v2.9.0-beta.5

## [v2.9.0-beta.4](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.4) (2025-09-19)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.4 [beta-release] (@github-actions)
- Update cmd_trim function to accept arguments [#99](https://github.com/ZeliardM/homebridge-kasa-python/pull/99) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.3...v2.9.0-beta.4

## [v2.9.0-beta.3](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.3) (2025-09-19)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.3 [beta-release] (@github-actions)
- Correct handling of discord webhook body [#98](https://github.com/ZeliardM/homebridge-kasa-python/pull/98) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.2...v2.9.0-beta.3

## [v2.9.0-beta.2](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.2) (2025-09-18)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.2 [beta-release] (@github-actions)
- Issue/fix discord notify [#97](https://github.com/ZeliardM/homebridge-kasa-python/pull/97) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.1...v2.9.0-beta.2

## [v2.9.0-beta.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.1) (2025-09-18)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.1 [beta-release] (@github-actions)
- Refactor of all workflows and scripts [#95](https://github.com/ZeliardM/homebridge-kasa-python/pull/95) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.9.0-beta.0...v2.9.0-beta.1

## [v2.9.0-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.9.0-beta.0) (2025-09-16)

### Featured Changes

- Fix child device sorting and calling [#93](https://github.com/ZeliardM/homebridge-kasa-python/pull/93) (@ZeliardM)

### Bug Fixes

- Issue/fix beta draft pre release [#94](https://github.com/ZeliardM/homebridge-kasa-python/pull/94) (@ZeliardM)
- Add publish date to finalized CHANGELOG.md [#92](https://github.com/ZeliardM/homebridge-kasa-python/pull/92) (@ZeliardM)

### Other Changes

- Update CHANGELOG.md for beta release v2.9.0-beta.0 [beta-release] (@github-actions)
- Truncate Discord release notes [#91](https://github.com/ZeliardM/homebridge-kasa-python/pull/91) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.8.2-beta.0...v2.9.0-beta.0

## [v2.8.2-beta.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.8.2-beta.0) (2025-09-15)

### Bug Fixes

- Update section ordering in release_manager.py [#90](https://github.com/ZeliardM/homebridge-kasa-python/pull/90) (@ZeliardM)
- Fix npm-publish permissions [#89](https://github.com/ZeliardM/homebridge-kasa-python/pull/89) (@ZeliardM)
- Fix release permissions [#88](https://github.com/ZeliardM/homebridge-kasa-python/pull/88) (@ZeliardM)
- Issue/fix dependabot [#87](https://github.com/ZeliardM/homebridge-kasa-python/pull/87) (@ZeliardM)
- Issue/fix npm publish failures [#86](https://github.com/ZeliardM/homebridge-kasa-python/pull/86) (@ZeliardM)
- Fix publish version matching package version [#84](https://github.com/ZeliardM/homebridge-kasa-python/pull/84) (@ZeliardM)
- Complete release workflow consolidation - replace complex inline Python with unified release manager [#81](https://github.com/ZeliardM/homebridge-kasa-python/pull/81) (@Copilot)
- Fix workflow issues: stale management, changelog updates, dependabot integration, labeler configuration, draft release section handling, and comprehensive testing validation [#80](https://github.com/ZeliardM/homebridge-kasa-python/pull/80) (@Copilot)

### Other Changes

- Update CHANGELOG.md for beta release v2.8.2-beta.0 [beta-release] (@github-actions)
- Fix CHANGELOG.md workflow not syncing properly with GitHub releases, add automated changelog maintenance, consolidate release workflows, implement comprehensive beta management system, optimize workflow code quality, and resolve Unreleased section handling [#76](https://github.com/ZeliardM/homebridge-kasa-python/pull/76) (@Copilot)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.8.1...v2.8.2-beta.0

## [v2.8.1](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.8.1) (2025-09-05)

### Featured Changes

- Prepare for scoped plugin [#73](https://github.com/ZeliardM/homebridge-kasa-python/pull/73) (@ZeliardM)

### Other Changes

- Fix release-drafter.yml [#74](https://github.com/ZeliardM/homebridge-kasa-python/pull/74) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.8.0...v2.8.1

## [v2.8.0](https://github.com/ZeliardM/homebridge-kasa-python/releases/tag/v2.8.0) (2025-09-05)

### Breaking Changes

- [breaking] Complete Rewrite of Device Discovery [04b1a07](https://github.com/ZeliardM/homebridge-kasa-python/commit/04b1a07ddeb57049cbef89af2d6b02280f3db8f6) (@ZeliardM)

### Featured Changes

- [feature] Add user configurable Python Path to config [0f23be1](https://github.com/ZeliardM/homebridge-kasa-python/commit/0f23be1b47891f1c3fd72539a461e6749d9f7ebc) (@ZeliardM)
- [feature] Add support for L535E Bulbs [2ff39e8](https://github.com/ZeliardM/homebridge-kasa-python/commit/2ff39e890e87dd03ed722ee6ea4b9c9712ea6cca) (@ZeliardM)
- [feature] Added manual support for TS15 Matter Switches, waiting on fixture file from user [6b0765a](https://github.com/ZeliardM/homebridge-kasa-python/commit/6b0765a6587f8252d22eeb4ece5ad6dd273a64e0) (@ZeliardM)
- [feature] Add KL400L10 support [11198b1](https://github.com/ZeliardM/homebridge-kasa-python/commit/11198b1523c6aba3d3543e2fc0f773c43dc6f41b) (@ZeliardM)
- [feature] Add include mac address features [e34a4c2](https://github.com/ZeliardM/homebridge-kasa-python/commit/e34a4c2c8119c9a8ebe768df20b63dd9c5eefd0a) (@ZeliardM)
- [feature] Added manual support for P400M Power Strip, waiting on fixture file from user [f581def](https://github.com/ZeliardM/homebridge-kasa-python/commit/f581def6775190cdb134c4084b2b629dab93be59) (@ZeliardM)
- [feature] Added support for S500 Wall Switch [1bf77c6](https://github.com/ZeliardM/homebridge-kasa-python/commit/1bf77c650640d31ae5faad166a4fe13b9ad07718) (@ZeliardM)
- [feature] Implement Energy Usages for PowerStrip and Plug [a341cd3](https://github.com/ZeliardM/homebridge-kasa-python/commit/a341cd3dfd4ccfb6cbe191ccebdd6676e17e9b12) (@ZeliardM)

### Bug Fixes

- [bug] Fix brew environment check errors [31b2567](https://github.com/ZeliardM/homebridge-kasa-python/commit/31b25674929ab426f8212bf1acebe867ac1f4757) (@ZeliardM)
- [bug] Fix pythonChecker error logging [d3aba8b](https://github.com/ZeliardM/homebridge-kasa-python/commit/d3aba8b969487031514beb653360528f215dfa04) (@ZeliardM)
- [bug] Fix error reporting for Python version check [9cf4912](https://github.com/ZeliardM/homebridge-kasa-python/commit/9cf4912abb64c9f054b36f4c510092d71848bdd0) (@ZeliardM)
- [bug] Fix isShuttingDown check for periodicDiscovery [ad7707d](https://github.com/ZeliardM/homebridge-kasa-python/commit/ad7707d845989271dce9174e585a7b7b51567356) (@ZeliardM)
- [bug] Fix lint and import issue with newer homebridge install [ed95052](https://github.com/ZeliardM/homebridge-kasa-python/commit/ed9505294c0673c9f6ae2c930dc2cf173087d61e) (@ZeliardM)
- [bug] Fix Homebridge version check logging [dc25dd1](https://github.com/ZeliardM/homebridge-kasa-python/commit/dc25dd16e28747fcca3b789fdf16edd71cc9240b) (@ZeliardM)
- [bug] Fix Homebridge version check [832d720](https://github.com/ZeliardM/homebridge-kasa-python/commit/832d720ac5a43eaf9b9978c3dfaa57b9ce0c2733) (@ZeliardM)

### Other Changes

- [other] Update task handling for shutdown [8703119](https://github.com/ZeliardM/homebridge-kasa-python/commit/87031192d14075795bad17df4835f5754324114e) (@ZeliardM)
- [other] Update logging [024025e](https://github.com/ZeliardM/homebridge-kasa-python/commit/024025e3bfa4a1e7c2ba823577392ff32b693662) (@ZeliardM)
- [other] Add dictionary check for hsv values [1426703](https://github.com/ZeliardM/homebridge-kasa-python/commit/1426703d558f78bcbdfdb8f8809ccca7d9557428) (@ZeliardM)
- [other] EventEmitter maxListener update [d074c08](https://github.com/ZeliardM/homebridge-kasa-python/commit/d074c0871814fb1948e6a400083147e3f456bbda) (@ZeliardM)
- [other] Update axiosError handling [35c9994](https://github.com/ZeliardM/homebridge-kasa-python/commit/35c9994545591883529c3c2628b3acd1d54d54fe) (@ZeliardM)
- [other] Update color_temp and hsv handling [6e14622](https://github.com/ZeliardM/homebridge-kasa-python/commit/6e1462212f33d5ed5db54e035bc7894ec2a6839d) (@ZeliardM)
- [other] Improved color temp handling [804bf12](https://github.com/ZeliardM/homebridge-kasa-python/commit/804bf128ef0fad558365e7ee15adba2c1a84d371) (@ZeliardM)
- [other] Improve brightness and fan speed handling [57e7bbd](https://github.com/ZeliardM/homebridge-kasa-python/commit/57e7bbd839bd3091665a9b8105b5d78766ae8a44) (@ZeliardM)
- [other] Add homebrew checking to user path for python [cfd055a](https://github.com/ZeliardM/homebridge-kasa-python/commit/cfd055ae3a11b09490b30a65432e4ae278c8bf59) (@ZeliardM)
- [other] Add strictValidation and update dependencies and requirements [fa0cb6a](https://github.com/ZeliardM/homebridge-kasa-python/commit/fa0cb6a8e410e7905dadace84e7178eae36f42aa) (@ZeliardM)
- [other] Update config.sample.json [82b6ca2](https://github.com/ZeliardM/homebridge-kasa-python/commit/82b6ca2af273edca5aab93ad5bd13b9ada539a46) (@ZeliardM)
- [other] Add anyio to requirements due to now missing on many user reports [a52e0ca](https://github.com/ZeliardM/homebridge-kasa-python/commit/a52e0ca1c2a7c191678054eaff47658796636484) (@ZeliardM)
- [other] Update node typescript config [a29fb2c](https://github.com/ZeliardM/homebridge-kasa-python/commit/a29fb2c555d2d56ac703e8b203a58403d20e23d8) (@ZeliardM)
- [other] Create OS agnostic pythonChecker.ts and update related files [1bd5112](https://github.com/ZeliardM/homebridge-kasa-python/commit/1bd5112ecf06ae865d73f546f5d29f9264839a06) (@ZeliardM)
- [other] Additional logging for getPythonHome [bff7504](https://github.com/ZeliardM/homebridge-kasa-python/commit/bff7504f817c234bddad04389215d2cf78ce5e7c) (@ZeliardM)
- [other] Update dependencies [08e3c79](https://github.com/ZeliardM/homebridge-kasa-python/commit/08e3c791dc84d2770ecaf0226b82c86a36bf41f1) (@ZeliardM)
- [other] Update requirements and dependencies [ba1ee66](https://github.com/ZeliardM/homebridge-kasa-python/commit/ba1ee666066daf749357af4208e83bda4561a277) (@ZeliardM)
- [other] Finish updating dependencies [7a03139](https://github.com/ZeliardM/homebridge-kasa-python/commit/7a03139b53c53eb606f865a1e8e7101cee5bc8cc) (@ZeliardM)
- [other] Merge branch 'v2.8.0-beta' into latest [72c801c](https://github.com/ZeliardM/homebridge-kasa-python/commit/72c801cb936cb748281cf7b54c6b185d9b43876d) (@ZeliardM)

**Full Changelog**: https://github.com/ZeliardM/homebridge-kasa-python/compare/v2.7.2...v2.8.0
