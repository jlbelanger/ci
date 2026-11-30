# CI

This repo contains reusable config files for code linting.

## Install

**Warning: This package is still a work-in-progress. Use at your own risk.**

Run:

```sh
npm install --save-dev eslint stylelint prettier
npm install --save-dev https://github.com/jlbelanger/ci

composer require --dev squizlabs/php_codesniffer
composer config repositories.ci vcs git@github.com:jlbelanger/ci.git
composer require jlbelanger/ci @dev
```

Add `eslint.config.js`:

```js
import { defineConfig } from 'eslint/config';
import ci from '@jlbelanger/ci/eslint';
import react from '@jlbelanger/ci/eslint-react';

export default defineConfig([
	...ci,
	...react,
]);
```

Add `phpcs.xml`:

```xml
<?xml version="1.0"?>
<ruleset name="MyRuleset">
	<rule ref="vendor/jlbelanger/ci/phpcs.xml" />
</ruleset>
```

Add `.stylelintrc.json`:

```json
{
	"extends": "@jlbelanger/ci/stylelint"
}
```

Add to `package.json`:

```json
{
	"scripts": {
		"lint:css": "npx stylelint '**/*.css'",
		"lint:js": "npx eslint .",
		"lint:php": "./vendor/bin/phpcs .",
		"lint:prettier": "npx prettier --config node_modules/@jlbelanger/ci/.prettierrc . --check"
	}
}
```

## Development

### Requirements

- [Git](https://git-scm.com/)
- [Node](https://nodejs.org/)
- PHP 8.5+
- [Composer](https://getcomposer.org/)

### Setup

```sh
# Clone the repo
git clone https://github.com/jlbelanger/ci.git
cd ci

# Install dependencies
npm install
composer install
npm link
```

Run the following in the project repo:

```sh
npm link ci
composer config repositories.ci '{"type":"path","url":"../ci","options":{"symlink":true}}' --json
composer require jlbelanger/ci @dev
```
