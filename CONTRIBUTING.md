# Contributing

Use the Node.js version in `.nvmrc` and install the locked dependencies:

```sh
nvm use
npm ci
npm run lint
npm run build
npm test
```

Use `npm run watch` to rebuild while you edit. The unit tests run locally without a Maps API key.

## Examples

The browser examples use the Carina Nebula image from [webbtelescope.org](https://webbtelescope.org/contents/media/images/2022/031/01G77PKB8NKR7S8Z6HBXMYATGJ).

Set `APIKEY` and `REFERRER` in a local `.env` file for the example server. See the [Yandex Maps API key setup](https://yandex.ru/dev/maps/jsapi/doc/3.0/quickstart.html#get-api-key) for instructions.

```sh
npm run build
npm run examples:build
npm run examples
```

## CI and release

GitHub Actions runs lint, build, tests and a package inspection for pull requests and pushes to `main`.

Maintainers can run `npm run bump` from an up-to-date, clean `main` to push a patch release commit and its numeric version tag together. The release workflow checks that the tag matches `package.json` and points to a commit on `main`, then publishes through [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/). To run the workflow manually, select the version tag.
