import {
	registerModule
} from './core'
const requireModules = require.context("./modules/", true, /\.js/);

const api = {}

requireModules.keys().forEach((fileName) => {
	const apiMap = requireModules(fileName);
	const apiName = fileName.replace(/\.\/(.*)\.js/, "$1");
	api[`$${apiName}`] = registerModule((apiMap.default || apiMap), apiName)
});

export default api