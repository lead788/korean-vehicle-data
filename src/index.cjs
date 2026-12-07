'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	listVehicles: { path: "/rest/vehicle_catalog", method: "POST" },
	getVehicleModelInfo: { path: "/rest/vehicle_model_info", method: "POST" },
	getVehicleEmission: { path: "/rest/vehicle_emission", method: "POST" },
	searchVehicleParts: { path: "/rest/vehicle_parts", method: "POST" },
	getVehiclePart: { path: "/rest/vehicle_part", method: "POST" },
};

/** 차량목록 조회 */
function listVehicles(input, options) {
	return request(OPS.listVehicles, input, options);
}

/** 차종별 차량정보 조회 */
function getVehicleModelInfo(input, options) {
	return request(OPS.getVehicleModelInfo, input, options);
}

/** 배출가스 인증정보 조회 */
function getVehicleEmission(input, options) {
	return request(OPS.getVehicleEmission, input, options);
}

/** 차량 부품정보 조회 */
function searchVehicleParts(input, options) {
	return request(OPS.searchVehicleParts, input, options);
}

/** 차량 부품 품번 조회 */
function getVehiclePart(input, options) {
	return request(OPS.getVehiclePart, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		listVehicles: bind(listVehicles),
		getVehicleModelInfo: bind(getVehicleModelInfo),
		getVehicleEmission: bind(getVehicleEmission),
		searchVehicleParts: bind(searchVehicleParts),
		getVehiclePart: bind(getVehiclePart),
	};
}

module.exports = listVehicles;
module.exports.default = listVehicles;
Object.assign(module.exports, { listVehicles, getVehicleModelInfo, getVehicleEmission, searchVehicleParts, getVehiclePart, createClient, ApickError });
