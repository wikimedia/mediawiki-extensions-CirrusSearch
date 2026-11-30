'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	integration: [ 'tests/integration/**' ],
	selenium: [ 'tests/selenium/**' ]
};

const testRules = {
	'max-len': 'off',
	camelcase: 'off',
	'no-underscore-dangle': 'off'
};

module.exports = defineConfig( [
	globalIgnores( [
		'tests/**/fixtures/',
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server', 'mediawiki' ) ],
		rules: {
			'no-useless-escape': 'warn'
		}
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'max-len': 'off',
			'mediawiki/class-doc': 'off'
		}
	},

	// Tests
	{
		files: rootDirs.integration,
		extends: [ wikimedia( 'selenium' ) ],
		rules: {
			...testRules,
			'no-shadow': 'warn',
			// Node 20+ has .at(), and these rules flag chai's `.at` chain.
			'es-x/no-array-prototype-at': 'off',
			'es-x/no-string-prototype-at': 'off',
			// Step patterns only match our own feature files.
			'security/detect-unsafe-regex': 'off',
			'n/no-process-exit': 'warn'
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			sourceType: 'module'
		},
		rules: testRules
	}
] );
