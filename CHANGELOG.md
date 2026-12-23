# Changelog

## [2.8.3](https://github.com/chrischall/untappd-mcp/compare/v2.8.2...v2.8.3) (2026-12-23)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils to 3.17.1 ([#290](https://github.com/chrischall/untappd-mcp/issues/290)) ([09e5b59](https://github.com/chrischall/untappd-mcp/commit/09e5b5938c643a617257d302879357b61583820e))
* **deps:** bump @modelcontextprotocol/server from 2.5.0 to 2.6.0 in the production-dependencies group ([#293](https://github.com/chrischall/untappd-mcp/issues/293)) ([d5a5d2b](https://github.com/chrischall/untappd-mcp/commit/d5a5d2b471d8295bd002985190015690cd71de1b))

## [2.8.2](https://github.com/chrischall/untappd-mcp/compare/v2.8.1...v2.8.2) (2026-12-21)


### Bug Fixes

* **auth:** keep the access token across restarts instead of logging in each time ([#287](https://github.com/chrischall/untappd-mcp/issues/287)) ([b43e751](https://github.com/chrischall/untappd-mcp/commit/b43e7515ae4d6add7e7fcb99f01f682d4f03a7c9))

## [2.8.1](https://github.com/chrischall/untappd-mcp/compare/v2.8.0...v2.8.1) (2026-12-16)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils ([#283](https://github.com/chrischall/untappd-mcp/issues/283)) ([b85c522](https://github.com/chrischall/untappd-mcp/commit/b85c52288998a1a78d6998b8b04eb6ad31dd6dd1))
* **deps:** bump @modelcontextprotocol/server ([#286](https://github.com/chrischall/untappd-mcp/issues/286)) ([ad63d06](https://github.com/chrischall/untappd-mcp/commit/ad63d067c692f59cd72c554c9c79f3e9ea23b84c))

## [2.8.0](https://github.com/chrischall/untappd-mcp/compare/v2.7.0...v2.8.0) (2026-12-05)


### Features

* **server:** tell the client how the tools fit together, as MCP server instructions ([#279](https://github.com/chrischall/untappd-mcp/issues/279)) ([c844e7c](https://github.com/chrischall/untappd-mcp/commit/c844e7cd308efb35ed23a3c95b78d5b71026ce30))


### Bug Fixes

* adopt mcp-utils 3.13 shared kit (brief view, mint hints, bridge port) ([#281](https://github.com/chrischall/untappd-mcp/issues/281)) ([8ccb6e7](https://github.com/chrischall/untappd-mcp/commit/8ccb6e78be18b4067c6b739c9d58a70635b6d0fa))
* **deps:** bump cross-spawn ([#280](https://github.com/chrischall/untappd-mcp/issues/280)) ([633fd15](https://github.com/chrischall/untappd-mcp/commit/633fd15e4102cb3cb29ed37e0fe3e7561fb6bba3))
* **deps:** bump the production-dependencies group with 2 updates ([#272](https://github.com/chrischall/untappd-mcp/issues/272)) ([1fcef79](https://github.com/chrischall/untappd-mcp/commit/1fcef79fd010666fbbd82a255353fb6d157ade22))

## [2.7.0](https://github.com/chrischall/untappd-mcp/compare/v2.6.1...v2.7.0) (2026-11-07)


### Features

* **checkin:** attach check-in photos on the hosted connector ([#266](https://github.com/chrischall/untappd-mcp/issues/266)) ([88a2eff](https://github.com/chrischall/untappd-mcp/commit/88a2eff95b57f12cd0b6bb851ffd247d37283813))


### Bug Fixes

* **deps:** upgrade @chrischall/mcp-utils to 3.7.2 so uploads carry only the file's bytes ([#268](https://github.com/chrischall/untappd-mcp/issues/268)) ([a75d1c1](https://github.com/chrischall/untappd-mcp/commit/a75d1c1eb9f08dbd6ef441118b0885472f872e0b))

## [2.6.1](https://github.com/chrischall/untappd-mcp/compare/v2.6.0...v2.6.1) (2026-11-04)


### Bug Fixes

* **brief:** align the brief view with the fleet contract ([#263](https://github.com/chrischall/untappd-mcp/issues/263)) ([6352327](https://github.com/chrischall/untappd-mcp/commit/6352327eff749fe3cc0a7b8b89fb5d3f51a995f3))

## [2.6.0](https://github.com/chrischall/untappd-mcp/compare/v2.5.2...v2.6.0) (2026-11-04)


### Features

* context-group hints, a brief view on the friend feed ([#262](https://github.com/chrischall/untappd-mcp/issues/262)) ([94d3ea6](https://github.com/chrischall/untappd-mcp/commit/94d3ea6eb7ab6d5108252816bb3d643ddf0689b6))


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils ([#260](https://github.com/chrischall/untappd-mcp/issues/260)) ([cc5971e](https://github.com/chrischall/untappd-mcp/commit/cc5971e9fd7383dcadce38675e46838ccf0aa390))

## [2.5.2](https://github.com/chrischall/untappd-mcp/compare/v2.5.1...v2.5.2) (2026-11-03)


### Bug Fixes

* **cache:** two hosts opening a new cache at once no longer fail with "database is locked" ([#257](https://github.com/chrischall/untappd-mcp/issues/257)) ([17c7ffe](https://github.com/chrischall/untappd-mcp/commit/17c7ffe783906b84ed90d372022086332f59e75e)), closes [#256](https://github.com/chrischall/untappd-mcp/issues/256)

## [2.5.1](https://github.com/chrischall/untappd-mcp/compare/v2.5.0...v2.5.1) (2026-11-03)


### Bug Fixes

* stable untappd_brewery_beers shape with a username, and finish brewery-likes syncs without a total ([#254](https://github.com/chrischall/untappd-mcp/issues/254)) ([5ede705](https://github.com/chrischall/untappd-mcp/commit/5ede70523969a2d18b4b2bae4c3414fb7f0ce3e6))

## [2.5.0](https://github.com/chrischall/untappd-mcp/compare/v2.4.0...v2.5.0) (2026-11-03)


### Features

* venue history, has-visited, favorites and trip check for the Untappd cache ([#252](https://github.com/chrischall/untappd-mcp/issues/252)) ([8a64a83](https://github.com/chrischall/untappd-mcp/commit/8a64a832737d707f8a40eeb43272b695e99e7a91))


### Bug Fixes

* **deps:** bump the production-dependencies group with 3 updates ([#250](https://github.com/chrischall/untappd-mcp/issues/250)) ([c5de675](https://github.com/chrischall/untappd-mcp/commit/c5de675ed0eb4b0a21e781093fc95e71140d3311))

## [2.4.0](https://github.com/chrischall/untappd-mcp/compare/v2.3.2...v2.4.0) (2026-10-23)


### Features

* untappd_menu_pick / untappd_venue_pick + persistent, multi-process-safe cache ([#246](https://github.com/chrischall/untappd-mcp/issues/246)) ([29cf70e](https://github.com/chrischall/untappd-mcp/commit/29cf70e4864dc4b872aee1a223f73ee5a7dfebb3))


### Bug Fixes

* **deps:** bump the production-dependencies group with 3 updates ([#245](https://github.com/chrischall/untappd-mcp/issues/245)) ([25a169e](https://github.com/chrischall/untappd-mcp/commit/25a169e8f8a1ccd7ffaedbce358888e4c01d6a56))


### Documentation

* **mint:** add sample prompts for the public catalog ([#242](https://github.com/chrischall/untappd-mcp/issues/242)) ([a802120](https://github.com/chrischall/untappd-mcp/commit/a80212063df939e0a4ee4c67bf2e603a056d7a09))

## [2.3.2](https://github.com/chrischall/untappd-mcp/compare/v2.3.1...v2.3.2) (2026-10-16)


### Bug Fixes

* **cache:** leave a pre-existing user-chosen cache directory's permissions alone ([#238](https://github.com/chrischall/untappd-mcp/issues/238)) ([8e25be1](https://github.com/chrischall/untappd-mcp/commit/8e25be187cfa3d1763e4b0cf421db2909305636d))
* **deps:** bump the production-dependencies group with 4 updates ([#236](https://github.com/chrischall/untappd-mcp/issues/236)) ([6762ddb](https://github.com/chrischall/untappd-mcp/commit/6762ddbbc993ec7741fca93ceb3ee54a0a731de5))
* **plugin:** launch the published package so marketplace installs start ([#239](https://github.com/chrischall/untappd-mcp/issues/239)) ([ba86a63](https://github.com/chrischall/untappd-mcp/commit/ba86a6366868f0e715913f39865b2fcb5035bb70))

## [2.3.1](https://github.com/chrischall/untappd-mcp/compare/v2.3.0...v2.3.1) (2026-10-09)


### Bug Fixes

* annotate tools truthfully and sync manifests with the served tools ([#230](https://github.com/chrischall/untappd-mcp/issues/230)) ([51412cd](https://github.com/chrischall/untappd-mcp/commit/51412cd3ebd283d18b1662614010c990426d5780))
* declare the plugin MCP config under the mcpServers key Claude Code reads ([#233](https://github.com/chrischall/untappd-mcp/issues/233)) ([8afef51](https://github.com/chrischall/untappd-mcp/commit/8afef5156581d17acb89b1b4b6edd4ca615baeec))
* **deps:** update @chrischall/mcp-utils to 3.0.0 ([#229](https://github.com/chrischall/untappd-mcp/issues/229)) ([bfed9a0](https://github.com/chrischall/untappd-mcp/commit/bfed9a021d4726d823f0baa662c7256f25c0ebf7))
* report a token-only setup as configured ([#232](https://github.com/chrischall/untappd-mcp/issues/232)) ([bd08686](https://github.com/chrischall/untappd-mcp/commit/bd08686ec44945aef61910ca6e02e4d00d511e69)), closes [#231](https://github.com/chrischall/untappd-mcp/issues/231)
* resolve low-severity audit findings ([#227](https://github.com/chrischall/untappd-mcp/issues/227)) ([0ed47b9](https://github.com/chrischall/untappd-mcp/commit/0ed47b9bcfbdfdd8c7fb37ae2542a6208af51b73))
* **security:** send the Untappd access token in a header, not the URL ([#234](https://github.com/chrischall/untappd-mcp/issues/234)) ([5a5f7be](https://github.com/chrischall/untappd-mcp/commit/5a5f7bee8724e9762c10d8d7f122c392498dc283))

## [2.3.0](https://github.com/chrischall/untappd-mcp/compare/v2.2.4...v2.3.0) (2026-10-07)


### Features

* **deps:** support MCP_CONFIRM_ELICITATION=off for clients that never show confirmation prompts ([#225](https://github.com/chrischall/untappd-mcp/issues/225)) ([1eaa306](https://github.com/chrischall/untappd-mcp/commit/1eaa3069466d226012b7c64363ce99c0da59715e))


### Bug Fixes

* **deps:** bump the production-dependencies group with 2 updates ([#222](https://github.com/chrischall/untappd-mcp/issues/222)) ([ed59462](https://github.com/chrischall/untappd-mcp/commit/ed59462dad658ac106a432e97dfbed1434df8b4d))


### Documentation

* document MCP_CONFIRM_ELICITATION ([#226](https://github.com/chrischall/untappd-mcp/issues/226)) ([81823ca](https://github.com/chrischall/untappd-mcp/commit/81823cac6e9127a08b4c54ad4848c82b9f189000))

## [2.2.4](https://github.com/chrischall/untappd-mcp/compare/v2.2.3...v2.2.4) (2026-10-05)


### Bug Fixes

* **deps:** require @chrischall/mcp-utils 2.14.0 and MCP SDK 2.3.0 ([#218](https://github.com/chrischall/untappd-mcp/issues/218)) ([6e46fb7](https://github.com/chrischall/untappd-mcp/commit/6e46fb78591b799949aae384ef361fd8c5d28bc3))

## [2.2.3](https://github.com/chrischall/untappd-mcp/compare/v2.2.2...v2.2.3) (2026-10-03)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils to 2.10.0 ([#214](https://github.com/chrischall/untappd-mcp/issues/214)) ([49eefb7](https://github.com/chrischall/untappd-mcp/commit/49eefb7269fb93e3f42f71d2445ab9f3167cd5f4))
* **deps:** bump @chrischall/mcp-utils to 2.12.0 ([#216](https://github.com/chrischall/untappd-mcp/issues/216)) ([1ddc3fc](https://github.com/chrischall/untappd-mcp/commit/1ddc3fcd2205a345f829721744c7a8c31aa3cc19))
* **deps:** bump @chrischall/mcp-utils to 2.13.0 ([#217](https://github.com/chrischall/untappd-mcp/issues/217)) ([810fce0](https://github.com/chrischall/untappd-mcp/commit/810fce06f22feb8bcd6462c3efa027fd09471588))
* keep write approvals valid across a hosted restart (mcp-utils 2.11.0) ([#215](https://github.com/chrischall/untappd-mcp/issues/215)) ([0a5d877](https://github.com/chrischall/untappd-mcp/commit/0a5d8770cd44b181d505b68d70d0427dfeed52e5))
* report CDN/WAF blocks as edge_blocked, not a rejected credential (mcp-utils 2.9.0) ([#212](https://github.com/chrischall/untappd-mcp/issues/212)) ([9bcacbf](https://github.com/chrischall/untappd-mcp/commit/9bcacbf40e6c32cb6084d789ae55ec1761f9ede4))

## [2.2.2](https://github.com/chrischall/untappd-mcp/compare/v2.2.1...v2.2.2) (2026-09-30)


### Bug Fixes

* **deps:** bump the production-dependencies group with 4 updates ([#210](https://github.com/chrischall/untappd-mcp/issues/210)) ([3379fa5](https://github.com/chrischall/untappd-mcp/commit/3379fa5cd58cab739cf2eb6f15d4b0d1301bf1a9))

## [2.2.1](https://github.com/chrischall/untappd-mcp/compare/v2.2.0...v2.2.1) (2026-09-25)


### Bug Fixes

* **cache:** keep the local check-in cache owner-only and add untappd_cache_forget ([#206](https://github.com/chrischall/untappd-mcp/issues/206)) ([f6b8743](https://github.com/chrischall/untappd-mcp/commit/f6b87430335baab08e59a57916a5d676cb86157a))
* **checkin:** confine the photo header read to UNTAPPD_PHOTO_DIR ([#207](https://github.com/chrischall/untappd-mcp/issues/207)) ([2972754](https://github.com/chrischall/untappd-mcp/commit/2972754cd9490f993feef66b51abb37b780d99b7))
* **deps:** bump the production-dependencies group with 2 updates ([#204](https://github.com/chrischall/untappd-mcp/issues/204)) ([b5b5470](https://github.com/chrischall/untappd-mcp/commit/b5b5470aed29913e09884f61808995e560e5d09f))

## [2.2.0](https://github.com/chrischall/untappd-mcp/compare/v2.1.3...v2.2.0) (2026-09-24)


### Features

* confirm writes with a preview token instead of confirm: true ([#199](https://github.com/chrischall/untappd-mcp/issues/199)) ([169fcb4](https://github.com/chrischall/untappd-mcp/commit/169fcb4317833dcfd74afd1d31446697e42ebc89))


### Bug Fixes

* **checkin:** refuse a confirm token when the photo's bytes changed since the preview ([#202](https://github.com/chrischall/untappd-mcp/issues/202)) ([bce389a](https://github.com/chrischall/untappd-mcp/commit/bce389a9b6c6e15c8c6e3c3f11fdbb036fe0caaf)), closes [#200](https://github.com/chrischall/untappd-mcp/issues/200)

## [2.1.3](https://github.com/chrischall/untappd-mcp/compare/v2.1.2...v2.1.3) (2026-09-23)


### Bug Fixes

* **checkin:** don't report an earlier same-beer check-in as the one a timed-out check-in created ([#198](https://github.com/chrischall/untappd-mcp/issues/198)) ([4af5f0f](https://github.com/chrischall/untappd-mcp/commit/4af5f0fb22d55af3cb28f8cec97eb57fe25dc948)), closes [#196](https://github.com/chrischall/untappd-mcp/issues/196)
* **checkin:** prevent duplicate check-ins on timeout, use the drinker's timezone, vet photo uploads, and fix distinct-beers sync gaps ([#195](https://github.com/chrischall/untappd-mcp/issues/195)) ([b4130fd](https://github.com/chrischall/untappd-mcp/commit/b4130fd42bc6aed1a7ae07cb308621e75bf6d8d7))

## [2.1.2](https://github.com/chrischall/untappd-mcp/compare/v2.1.1...v2.1.2) (2026-09-23)


### Bug Fixes

* **deps:** bump dotenv from 17.4.2 to 18.0.1 ([#191](https://github.com/chrischall/untappd-mcp/issues/191)) ([7dd0804](https://github.com/chrischall/untappd-mcp/commit/7dd08049a447c4408a95304ce2b9985d0caa3695))
* **deps:** bump the production-dependencies group with 2 updates ([#190](https://github.com/chrischall/untappd-mcp/issues/190)) ([0c669e9](https://github.com/chrischall/untappd-mcp/commit/0c669e9be55279d6fc20b5cbde02181553942389))
* **deps:** require zod ^4.6.5 to match @chrischall/mcp-utils 2.4.0 ([#194](https://github.com/chrischall/untappd-mcp/issues/194)) ([fca0f41](https://github.com/chrischall/untappd-mcp/commit/fca0f419902002596c74c128928c47f2e9a42d18))
* **deps:** upgrade @chrischall/mcp-utils to 2.4.0 and @fetchproxy/* to 3.2.0 ([#193](https://github.com/chrischall/untappd-mcp/issues/193)) ([d3ec236](https://github.com/chrischall/untappd-mcp/commit/d3ec236d687e7f1627b32b1ba778aa65771aff9e))

## [2.1.1](https://github.com/chrischall/untappd-mcp/compare/v2.1.0...v2.1.1) (2026-09-21)


### Bug Fixes

* **tools:** say which writes are destructive ([#185](https://github.com/chrischall/untappd-mcp/issues/185)) ([da83b55](https://github.com/chrischall/untappd-mcp/commit/da83b55c9f52a693df1a602c7bf306140cdb5ca7))

## [2.1.0](https://github.com/chrischall/untappd-mcp/compare/v2.0.0...v2.1.0) (2026-09-19)


### Features

* **deps:** take mcp-utils 1.0.0, fixing server/discover ([#183](https://github.com/chrischall/untappd-mcp/issues/183)) ([072c099](https://github.com/chrischall/untappd-mcp/commit/072c09983efb63101f9e55c53af009a61a302336))

## [2.0.0](https://github.com/chrischall/untappd-mcp/compare/v1.11.4...v2.0.0) (2026-09-19)


### ⚠ BREAKING CHANGES

* **mcp:** migrate server to SDK v2 ([#181](https://github.com/chrischall/untappd-mcp/issues/181))

### Features

* **mcp:** migrate server to SDK v2 ([#181](https://github.com/chrischall/untappd-mcp/issues/181)) ([9083067](https://github.com/chrischall/untappd-mcp/commit/9083067f40c6c212ccf8aab23771e3038546e976))

## [1.11.4](https://github.com/chrischall/untappd-mcp/compare/v1.11.3...v1.11.4) (2026-09-16)


### Bug Fixes

* **deps:** bump the production-dependencies group with 3 updates ([#179](https://github.com/chrischall/untappd-mcp/issues/179)) ([5593525](https://github.com/chrischall/untappd-mcp/commit/5593525b4129ccc7941b54374644ee6a8b749261))

## [1.11.3](https://github.com/chrischall/untappd-mcp/compare/v1.11.2...v1.11.3) (2026-09-10)


### Bug Fixes

* **deps:** @chrischall/mcp-utils 0.26.1 ([#174](https://github.com/chrischall/untappd-mcp/issues/174)) ([8995ce3](https://github.com/chrischall/untappd-mcp/commit/8995ce34c0a43f208fc3b1bf100abce01762e383))
* **deps:** declare the peer floors mcp-utils 0.26.1 requires ([#176](https://github.com/chrischall/untappd-mcp/issues/176)) ([4370c6c](https://github.com/chrischall/untappd-mcp/commit/4370c6ce7920da77c24877445c6d49dffa483d00))

## [1.11.2](https://github.com/chrischall/untappd-mcp/compare/v1.11.1...v1.11.2) (2026-09-08)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.5 to 3.1.7 ([#171](https://github.com/chrischall/untappd-mcp/issues/171)) ([960e6bd](https://github.com/chrischall/untappd-mcp/commit/960e6bd9dd8a68845ced588b6cd3c7212d631835))

## [1.11.1](https://github.com/chrischall/untappd-mcp/compare/v1.11.0...v1.11.1) (2026-09-08)


### Bug Fixes

* **deps-dev:** bump @types/node in the dev-dependencies group ([#168](https://github.com/chrischall/untappd-mcp/issues/168)) ([0e973c7](https://github.com/chrischall/untappd-mcp/commit/0e973c7316e680ef4bc133b91a7b0b4966fb015d))
* **deps-dev:** bump the vitest group with 2 updates ([#167](https://github.com/chrischall/untappd-mcp/issues/167)) ([144044a](https://github.com/chrischall/untappd-mcp/commit/144044abfddf5bdff51f9c616ad0d053d54ed77f))
* **deps:** bump the production-dependencies group with 2 updates ([#169](https://github.com/chrischall/untappd-mcp/issues/169)) ([dee5dde](https://github.com/chrischall/untappd-mcp/commit/dee5dde046b66bf4d7eeaaa555470f1dbcc4930e))

## [1.11.0](https://github.com/chrischall/untappd-mcp/compare/v1.10.1...v1.11.0) (2026-09-07)


### Features

* **brewery:** untappd_brewery_beers takes a view, on a projector of its own ([#162](https://github.com/chrischall/untappd-mcp/issues/162)) ([906de91](https://github.com/chrischall/untappd-mcp/commit/906de916242f486714a682b9bb8a4deef0936dc2)), closes [#161](https://github.com/chrischall/untappd-mcp/issues/161)


### Documentation

* **skill:** document brewery_beers' compact shape with the other projections ([#165](https://github.com/chrischall/untappd-mcp/issues/165)) ([9f03b8b](https://github.com/chrischall/untappd-mcp/commit/9f03b8b893057bc62628ecb15a7a25b5621c8e2c)), closes [#163](https://github.com/chrischall/untappd-mcp/issues/163)

## [1.10.1](https://github.com/chrischall/untappd-mcp/compare/v1.10.0...v1.10.1) (2026-09-04)


### Documentation

* **skill:** document the `view` response-shape parameter ([#159](https://github.com/chrischall/untappd-mcp/issues/159)) ([101b254](https://github.com/chrischall/untappd-mcp/commit/101b2541115bf8a2e2ffe5e6ec4124f0671ef234))

## [1.10.0](https://github.com/chrischall/untappd-mcp/compare/v1.9.2...v1.10.0) (2026-09-04)


### Features

* **tools:** compact by default, on the fleet `view` vocabulary ([#156](https://github.com/chrischall/untappd-mcp/issues/156)) ([7c79c81](https://github.com/chrischall/untappd-mcp/commit/7c79c81f66562f338e1f543ad74b1038e49239e9))

## [1.9.2](https://github.com/chrischall/untappd-mcp/compare/v1.9.1...v1.9.2) (2026-09-02)


### Bug Fixes

* **deps:** bump qs from 6.15.3 to 6.16.0 ([#154](https://github.com/chrischall/untappd-mcp/issues/154)) ([8963f05](https://github.com/chrischall/untappd-mcp/commit/8963f05a655becc47e7db253acf1b49e32997df9))

## [1.9.1](https://github.com/chrischall/untappd-mcp/compare/v1.9.0...v1.9.1) (2026-09-02)


### Bug Fixes

* **deps-dev:** bump @types/node in the dev-dependencies group ([#151](https://github.com/chrischall/untappd-mcp/issues/151)) ([b6c188c](https://github.com/chrischall/untappd-mcp/commit/b6c188cd57c76ebb50ea5e80225c388ded59b752))
* **deps:** bump the production-dependencies group with 3 updates ([#152](https://github.com/chrischall/untappd-mcp/issues/152)) ([7710aa7](https://github.com/chrischall/untappd-mcp/commit/7710aa78e19b1488d146eb7b339919f84831ff16))

## [1.9.0](https://github.com/chrischall/untappd-mcp/compare/v1.8.7...v1.9.0) (2026-08-26)


### Features

* **auth:** take the access token from UNTAPPD_ACCESS_TOKEN ([#140](https://github.com/chrischall/untappd-mcp/issues/140)) ([210cccc](https://github.com/chrischall/untappd-mcp/commit/210ccccbb2241164baf34413004acf4c23ff14ef))


### Bug Fixes

* correct untappd's mint.yaml state.reason and UNTAPPD_UTV help ([#134](https://github.com/chrischall/untappd-mcp/issues/134)) ([f5ee117](https://github.com/chrischall/untappd-mcp/commit/f5ee1177ea2ad95f54c3efb90c8f0c93fc379540)), closes [#133](https://github.com/chrischall/untappd-mcp/issues/133)
* **deps-dev:** bump @vitest/coverage-v8 in the dev-dependencies group ([#138](https://github.com/chrischall/untappd-mcp/issues/138)) ([34a7aa4](https://github.com/chrischall/untappd-mcp/commit/34a7aa4afc8e558e344b56aae7ee474095b8e671))
* **deps-dev:** bump vitest from 4.1.10 to 4.1.11 in the vitest group ([#137](https://github.com/chrischall/untappd-mcp/issues/137)) ([d1c4be8](https://github.com/chrischall/untappd-mcp/commit/d1c4be830d5b98221883256f3f561d118726459b))
* **deps:** bump the production-dependencies group with 2 updates ([#139](https://github.com/chrischall/untappd-mcp/issues/139)) ([dbb2280](https://github.com/chrischall/untappd-mcp/commit/dbb2280e67ed859f9b8a8d27d25fc5ab2c55ea2e))

## [1.8.7](https://github.com/chrischall/untappd-mcp/compare/v1.8.6...v1.8.7) (2026-08-19)


### Bug Fixes

* **deps:** bump the production-dependencies group with 2 updates ([#130](https://github.com/chrischall/untappd-mcp/issues/130)) ([6d4c532](https://github.com/chrischall/untappd-mcp/commit/6d4c5329dafdc2d255d781fea12c8d3fb532e6ab))

## [1.8.6](https://github.com/chrischall/untappd-mcp/compare/v1.8.5...v1.8.6) (2026-08-12)


### Bug Fixes

* **deps-dev:** bump the dev-dependencies group with 2 updates ([#126](https://github.com/chrischall/untappd-mcp/issues/126)) ([bbbce40](https://github.com/chrischall/untappd-mcp/commit/bbbce40e05450638ff12eb0eab9c2ac418b0bebe))
* **deps:** bump @hono/node-server from 1.19.14 to 2.1.0 ([#129](https://github.com/chrischall/untappd-mcp/issues/129)) ([eb577e2](https://github.com/chrischall/untappd-mcp/commit/eb577e2e99fd9dc7f36d2fb9e8dbbb5623d24696))
* **deps:** bump the production-dependencies group with 2 updates ([#127](https://github.com/chrischall/untappd-mcp/issues/127)) ([babe151](https://github.com/chrischall/untappd-mcp/commit/babe151a518913abb9d9f425c4e580acc7125504))

## [1.8.5](https://github.com/chrischall/untappd-mcp/compare/v1.8.4...v1.8.5) (2026-08-07)


### Bug Fixes

* **deps:** bump ai in the production-dependencies group ([#121](https://github.com/chrischall/untappd-mcp/issues/121)) ([62decb4](https://github.com/chrischall/untappd-mcp/commit/62decb449841454d979a11a86a81bb10e34fa857))


### Refactor

* **connector:** retire the standalone Cloudflare Worker connector ([#118](https://github.com/chrischall/untappd-mcp/issues/118)) ([f696a54](https://github.com/chrischall/untappd-mcp/commit/f696a54ae75947d740107ce2cb4b142f5c95d527))


### Documentation

* correct the guidance the last change outdated ([#124](https://github.com/chrischall/untappd-mcp/issues/124)) ([b3d2b20](https://github.com/chrischall/untappd-mcp/commit/b3d2b20bee24a95e3a196e5cbc1b4478fd1b5ed3))

## [1.8.4](https://github.com/chrischall/untappd-mcp/compare/v1.8.3...v1.8.4) (2026-08-05)


### Bug Fixes

* **deps-dev:** bump the dev-dependencies group with 3 updates ([#115](https://github.com/chrischall/untappd-mcp/issues/115)) ([6f69497](https://github.com/chrischall/untappd-mcp/commit/6f69497bcf2c1b8d2bb1b0d58700378184292faa))
* **deps:** bump the production-dependencies group with 2 updates ([#116](https://github.com/chrischall/untappd-mcp/issues/116)) ([e59d23c](https://github.com/chrischall/untappd-mcp/commit/e59d23cf0d0001a5f0e6f9ef71454910fdd2051e))

## [1.8.3](https://github.com/chrischall/untappd-mcp/compare/v1.8.2...v1.8.3) (2026-08-04)


### Bug Fixes

* **deps-dev:** bump postcss from 8.5.20 to 8.5.25 ([#113](https://github.com/chrischall/untappd-mcp/issues/113)) ([443672f](https://github.com/chrischall/untappd-mcp/commit/443672fb587d81c3e433fe72aa78c45d572b5461))
* **deps:** bump fast-uri from 3.1.4 to 3.1.5 ([#112](https://github.com/chrischall/untappd-mcp/issues/112)) ([862ed2d](https://github.com/chrischall/untappd-mcp/commit/862ed2d2ad6f3f3f7ee5c0fee5090ae5121ff8c1))
* **deps:** bump hono from 4.12.31 to 4.13.0 ([#111](https://github.com/chrischall/untappd-mcp/issues/111)) ([91b77b8](https://github.com/chrischall/untappd-mcp/commit/91b77b82b0aaf8ad13e6e45e62a5fffdd3b2ea5e))
* **deps:** bump ip-address from 10.2.0 to 10.4.0 ([#109](https://github.com/chrischall/untappd-mcp/issues/109)) ([c1f0eff](https://github.com/chrischall/untappd-mcp/commit/c1f0eff74bebca6d927c68ad43d759ac88033786))

## [1.8.2](https://github.com/chrischall/untappd-mcp/compare/v1.8.1...v1.8.2) (2026-07-29)


### Bug Fixes

* **deps-dev:** bump the dev-dependencies group with 6 updates ([#106](https://github.com/chrischall/untappd-mcp/issues/106)) ([b51bdfc](https://github.com/chrischall/untappd-mcp/commit/b51bdfcae2a2f1f5c89dd622887618852e86184e))
* **deps:** bump the production-dependencies group with 3 updates ([#107](https://github.com/chrischall/untappd-mcp/issues/107)) ([57b8d52](https://github.com/chrischall/untappd-mcp/commit/57b8d5279be514518d14b25ef35be4d6d197e851))

## [1.8.1](https://github.com/chrischall/untappd-mcp/compare/v1.8.0...v1.8.1) (2026-07-27)


### Bug Fixes

* **deps-dev:** bump the dev-dependencies group with 2 updates ([#98](https://github.com/chrischall/untappd-mcp/issues/98)) ([ba4ac18](https://github.com/chrischall/untappd-mcp/commit/ba4ac1852f493f489766eb72c2ab15ccf718f142))
* **deps:** bump ai in the production-dependencies group ([#99](https://github.com/chrischall/untappd-mcp/issues/99)) ([f25b92c](https://github.com/chrischall/untappd-mcp/commit/f25b92cc9d2f3650d7ae27d96e81c7d86e612463))
* **deps:** require @chrischall/mcp-connector &gt;=1.1.1 ([#101](https://github.com/chrischall/untappd-mcp/issues/101)) ([669e7c1](https://github.com/chrischall/untappd-mcp/commit/669e7c1ac721edd4c4e439256823dc64e5747ef5))

## [1.8.0](https://github.com/chrischall/untappd-mcp/compare/v1.7.6...v1.8.0) (2026-07-24)


### Features

* **venue:** add untappd_venue_menu for full section-paged menus ([#91](https://github.com/chrischall/untappd-mcp/issues/91)) ([1e4e2ba](https://github.com/chrischall/untappd-mcp/commit/1e4e2ba1f80808fef138b280ae1857aa4c86c403))


### Bug Fixes

* **venue:** drive venue_menu paging by section availability, not beer count ([#94](https://github.com/chrischall/untappd-mcp/issues/94)) ([d9d52af](https://github.com/chrischall/untappd-mcp/commit/d9d52aff76a2f7072ec6784e385a5738536f5cac))

## [1.7.6](https://github.com/chrischall/untappd-mcp/compare/v1.7.5...v1.7.6) (2026-07-23)


### Bug Fixes

* **deps-dev:** bump the dev-dependencies group with 4 updates ([#87](https://github.com/chrischall/untappd-mcp/issues/87)) ([25e999a](https://github.com/chrischall/untappd-mcp/commit/25e999a64c092fcc04945ef93ea4673fbd35fe1a))
* **deps:** bump the production-dependencies group with 2 updates ([#88](https://github.com/chrischall/untappd-mcp/issues/88)) ([a3ae197](https://github.com/chrischall/untappd-mcp/commit/a3ae1978dbdeba0f9021a0b5cffb5a2778e96249))


### Documentation

* add efficient tap-list "what's new to a user" recipe ([#90](https://github.com/chrischall/untappd-mcp/issues/90)) ([f0d0d99](https://github.com/chrischall/untappd-mcp/commit/f0d0d9910051c6e0c3f2ac947bd8f3d5828a4386))

## [1.7.5](https://github.com/chrischall/untappd-mcp/compare/v1.7.4...v1.7.5) (2026-07-20)


### Documentation

* name both Cloudflare secrets in the deploy stub's comments ([#85](https://github.com/chrischall/untappd-mcp/issues/85)) ([c0218ba](https://github.com/chrischall/untappd-mcp/commit/c0218ba4d563c7393b84dd3488faeaa0b82d07af)), closes [#84](https://github.com/chrischall/untappd-mcp/issues/84)

## [1.7.4](https://github.com/chrischall/untappd-mcp/compare/v1.7.3...v1.7.4) (2026-07-19)


### Bug Fixes

* **ci:** run the Workers test pool in CI ([#78](https://github.com/chrischall/untappd-mcp/issues/78)) ([e5c4e1a](https://github.com/chrischall/untappd-mcp/commit/e5c4e1aacd41ccd64438aac9b87f49aca6866777))
* **deps:** move to workers-oauth-provider 0.8.x ([#82](https://github.com/chrischall/untappd-mcp/issues/82)) ([4118a97](https://github.com/chrischall/untappd-mcp/commit/4118a9744da563de508b9683c2012a7963eb710d))


### Documentation

* add CLAUDE.md ([#79](https://github.com/chrischall/untappd-mcp/issues/79)) ([7d6defd](https://github.com/chrischall/untappd-mcp/commit/7d6defdced60a3ab6df1eab34e26a8e48273334e))

## [1.7.3](https://github.com/chrischall/untappd-mcp/compare/v1.7.2...v1.7.3) (2026-07-15)


### Bug Fixes

* **deps-dev:** bump the dev-dependencies group with 4 updates ([#75](https://github.com/chrischall/untappd-mcp/issues/75)) ([6c722d4](https://github.com/chrischall/untappd-mcp/commit/6c722d44387a0e389c62af70d260855ec6263afe))
* **deps:** bump the production-dependencies group with 2 updates ([#76](https://github.com/chrischall/untappd-mcp/issues/76)) ([08d81cd](https://github.com/chrischall/untappd-mcp/commit/08d81cd1576031166514e63e67c36f29f3c05d6a))

## [1.7.2](https://github.com/chrischall/untappd-mcp/compare/v1.7.1...v1.7.2) (2026-07-13)


### Bug Fixes

* **ci:** stage skills/untappd-mcp/SKILL.md at root for mcp-publish ([#71](https://github.com/chrischall/untappd-mcp/issues/71)) ([d711125](https://github.com/chrischall/untappd-mcp/commit/d711125e43b8d52997cbcba5cf596ef1dd8c96ab))
* **plugin:** move SKILL.md into skills/ directory so plugin skills load ([#69](https://github.com/chrischall/untappd-mcp/issues/69)) ([dc649da](https://github.com/chrischall/untappd-mcp/commit/dc649dac146b885972514b6315226b49b2799876))

## [1.7.1](https://github.com/chrischall/untappd-mcp/compare/v1.7.0...v1.7.1) (2026-07-13)


### Bug Fixes

* **ci:** grant contents: read to the lockfix stub ([#65](https://github.com/chrischall/untappd-mcp/issues/65)) ([c822ecc](https://github.com/chrischall/untappd-mcp/commit/c822ecc89ff9ba48558da0cf942b0aebd872f34c))
* WCAG-crossover ink threshold + heal unrecoverable check-in cache gap ([#67](https://github.com/chrischall/untappd-mcp/issues/67)) ([82e7868](https://github.com/chrischall/untappd-mcp/commit/82e78689cf93a9d23b1a5c16d945f915e8bdd082))

## [1.7.0](https://github.com/chrischall/untappd-mcp/compare/v1.6.0...v1.7.0) (2026-07-12)


### Features

* add untappd_top_not_had (rank not-had beers off a tap list) ([#61](https://github.com/chrischall/untappd-mcp/issues/61)) ([49c85a6](https://github.com/chrischall/untappd-mcp/commit/49c85a611b915eb99c20b97531eb93ded6171355))


### Bug Fixes

* surface top_not_had API errors instead of masking them as empty ([#64](https://github.com/chrischall/untappd-mcp/issues/64)) ([ebd991c](https://github.com/chrischall/untappd-mcp/commit/ebd991ce77af8f610bb82d68b56fca970a067f2d))

## [1.6.0](https://github.com/chrischall/untappd-mcp/compare/v1.5.0...v1.6.0) (2026-07-12)


### Features

* full has-had coverage via user/beers; fix false backfill_complete ([#55](https://github.com/chrischall/untappd-mcp/issues/55)) ([29381b2](https://github.com/chrischall/untappd-mcp/commit/29381b2e22c55821166de25b1f5875021c1b2068))


### Bug Fixes

* converge check-in sync meta-state; avoid needless re-paging ([#58](https://github.com/chrischall/untappd-mcp/issues/58)) ([6bb13a0](https://github.com/chrischall/untappd-mcp/commit/6bb13a0ed1f52ca9287b0bc293752999b1ddf381))


### Refactor

* name the check-in coverage drift floor constant ([#60](https://github.com/chrischall/untappd-mcp/issues/60)) ([f893741](https://github.com/chrischall/untappd-mcp/commit/f8937414885077c458bd50fed01cffbce416785f)), closes [#59](https://github.com/chrischall/untappd-mcp/issues/59)

## [1.5.0](https://github.com/chrischall/untappd-mcp/compare/v1.4.0...v1.5.0) (2026-07-11)


### Features

* fix remote cache env wiring; add untappd_cache_not_had ([#53](https://github.com/chrischall/untappd-mcp/issues/53)) ([d38bbc7](https://github.com/chrischall/untappd-mcp/commit/d38bbc7addd003fa5d9b93c43bc30b526d943cd8))

## [1.4.0](https://github.com/chrischall/untappd-mcp/compare/v1.3.1...v1.4.0) (2026-07-11)


### Features

* check-in cache diagnostics and remote-connector (Durable Object) support ([#51](https://github.com/chrischall/untappd-mcp/issues/51)) ([696a67d](https://github.com/chrischall/untappd-mcp/commit/696a67da515e8eed91f10866f4d0dd0a1c6d726e))

## [1.3.1](https://github.com/chrischall/untappd-mcp/compare/v1.3.0...v1.3.1) (2026-07-11)


### Bug Fixes

* **deps:** bump @modelcontextprotocol/sdk to 1.29.0 and agents to 0.17.3 in /packages/mcp-connector ([#40](https://github.com/chrischall/untappd-mcp/issues/40)) ([a8be812](https://github.com/chrischall/untappd-mcp/commit/a8be81234c5bc8ccadd5c4ea59eaa27844f7011a))
* **deps:** bump agents ([#46](https://github.com/chrischall/untappd-mcp/issues/46)) ([7d706e0](https://github.com/chrischall/untappd-mcp/commit/7d706e06b96633d7e279247fd7af1a5ec2ce68c6))

## [1.3.0](https://github.com/chrischall/untappd-mcp/compare/v1.2.0...v1.3.0) (2026-07-09)


### Features

* **mcp-connector:** polished, theme-aware connector login page ([#42](https://github.com/chrischall/untappd-mcp/issues/42)) ([96f73ad](https://github.com/chrischall/untappd-mcp/commit/96f73ade3de69ed4360279faa94357b4aae1a8bf))

## [1.2.0](https://github.com/chrischall/untappd-mcp/compare/v1.1.0...v1.2.0) (2026-07-09)


### Features

* reusable remote-connector harness + Untappd Cloudflare worker ([#38](https://github.com/chrischall/untappd-mcp/issues/38)) ([2bf0c3a](https://github.com/chrischall/untappd-mcp/commit/2bf0c3ac5b48e8d1df04cb649e7bf07d0591a4ed))


### Bug Fixes

* worker boots off-Node + production wrangler config ([#41](https://github.com/chrischall/untappd-mcp/issues/41)) ([1af0974](https://github.com/chrischall/untappd-mcp/commit/1af09740e89574e98875197e3fce8127e5b49c16))


### Refactor

* inject the client into tools (remote-connector prep) ([#36](https://github.com/chrischall/untappd-mcp/issues/36)) ([f84ed8a](https://github.com/chrischall/untappd-mcp/commit/f84ed8a3d84bc64927e118b411c21fc876bd4571))

## [1.1.0](https://github.com/chrischall/untappd-mcp/compare/v1.0.0...v1.1.0) (2026-07-08)


### Features

* compact projections for wishlist and distinct beers ([#31](https://github.com/chrischall/untappd-mcp/issues/31)) ([c5bce61](https://github.com/chrischall/untappd-mcp/commit/c5bce616e20c1b6f999c493d342c612ad6409210))
* friend-management writes (add/accept/reject/remove) ([#26](https://github.com/chrischall/untappd-mcp/issues/26)) ([26a5a6b](https://github.com/chrischall/untappd-mcp/commit/26a5a6b6b953cafc52f954626e529ebeb9961b85))
* opt-in compact projections for fat list responses ([#28](https://github.com/chrischall/untappd-mcp/issues/28)) ([00986dd](https://github.com/chrischall/untappd-mcp/commit/00986ddca9ed759e5e366f8c48b4bf5a8b3798d2))
* untappd_open_url (resolve + fetch) and reconcile the manifest tool list ([#33](https://github.com/chrischall/untappd-mcp/issues/33)) ([c560e24](https://github.com/chrischall/untappd-mcp/commit/c560e2421f9136b4cf99c825f88faae67b2476ae))
* untappd_pending_friends (incoming friend requests) ([#23](https://github.com/chrischall/untappd-mcp/issues/23)) ([37b27b6](https://github.com/chrischall/untappd-mcp/commit/37b27b688e5802ab3993149a1a4f03b2a810d087))
* URL resolver + user venues + Foursquare venue lookup ([#27](https://github.com/chrischall/untappd-mcp/issues/27)) ([d22888e](https://github.com/chrischall/untappd-mcp/commit/d22888e55848399239a1f945d2103df92e3181f5))


### Documentation

* complete user_beers compact field list in its description ([#34](https://github.com/chrischall/untappd-mcp/issues/34)) ([baab0a9](https://github.com/chrischall/untappd-mcp/commit/baab0a90ca2cc5bb564c8de5ebecf47d33083aaf))

## 1.0.0 (2026-07-08)


### Features

* add six read tools (beer/venue activity, brewery beers, trending, notifications, local) ([#11](https://github.com/chrischall/untappd-mcp/issues/11)) ([81c4dd6](https://github.com/chrischall/untappd-mcp/commit/81c4dd62d64d0b7d509987632db0b6b28b1f75e9)), closes [#3](https://github.com/chrischall/untappd-mcp/issues/3) [#4](https://github.com/chrischall/untappd-mcp/issues/4) [#5](https://github.com/chrischall/untappd-mcp/issues/5) [#6](https://github.com/chrischall/untappd-mcp/issues/6) [#7](https://github.com/chrischall/untappd-mcp/issues/7) [#8](https://github.com/chrischall/untappd-mcp/issues/8)
* initial untappd-mcp — Untappd v4 mobile API MCP server ([146dada](https://github.com/chrischall/untappd-mcp/commit/146dadaaa24a1b39b4c880f9306ec2d8ee45d1f9))
* photo check-ins and delete-checkin (completes [#10](https://github.com/chrischall/untappd-mcp/issues/10)) ([#18](https://github.com/chrischall/untappd-mcp/issues/18)) ([ead8f57](https://github.com/chrischall/untappd-mcp/commit/ead8f57bd69c93667680a76b4ff4f011fff14642))
* untappd_delete_comment write tool ([#17](https://github.com/chrischall/untappd-mcp/issues/17)) ([b2088f4](https://github.com/chrischall/untappd-mcp/commit/b2088f44595a88cd1ef587adb7032d25d7909144)), closes [#16](https://github.com/chrischall/untappd-mcp/issues/16)
* wishlist add/remove write tools ([#15](https://github.com/chrischall/untappd-mcp/issues/15)) ([b7b8b4a](https://github.com/chrischall/untappd-mcp/commit/b7b8b4afc5060bf9f74e90dd6a15e56724e80f15)), closes [#9](https://github.com/chrischall/untappd-mcp/issues/9)


### Bug Fixes

* address auto-review nits on photo check-in flow ([#20](https://github.com/chrischall/untappd-mcp/issues/20)) ([551a8ca](https://github.com/chrischall/untappd-mcp/commit/551a8ca54e4699ccaccccc5ccf02d5f3d714d425)), closes [#19](https://github.com/chrischall/untappd-mcp/issues/19)


### Documentation

* list the six new read tools in the README ([#14](https://github.com/chrischall/untappd-mcp/issues/14)) ([a369104](https://github.com/chrischall/untappd-mcp/commit/a369104c017cd956c3631ce70b79cc981a16291f)), closes [#12](https://github.com/chrischall/untappd-mcp/issues/12)
