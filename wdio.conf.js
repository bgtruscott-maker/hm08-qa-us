exports.config = {
    runner: 'local',
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [
        // 'path/to/excluded/files'
    ],
    maxInstances: 10,
    headless: process.env.CI === 'true',
    capabilities: [
        {
        maxInstances: 5,
        browserName: 'chrome',
        acceptInsecureCerts: true,
        'goog:chromeOptions': {
    args: process.env.CI === 'true'
        ? ['headless', 'disable-gpu', 'no-sandbox']
        : ['disable-gpu']
}
    },
    /* {
        maxInstances: 5,
        browserName: 'firefox',
        acceptInsecureCerts: true,
        'moz:firefoxOptions': {
            args: ['-headless']
        }
    } */
],
    logLevel: 'error',
    bail: 0,
    baseUrl: 'https://cnt-ef08d6e0-5b4d-4e02-a167-63dd4d101f4b.containerhub.tripleten-services.com',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [
        'chromedriver', 
        'geckodriver', 
        'intercept', 
    ],
    beforeCommand: async function () {
		if (process.env.CI !== 'true') {
			await new Promise(resolve => setTimeout(resolve, 100));
		}
	},
	framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 120000
    },
}