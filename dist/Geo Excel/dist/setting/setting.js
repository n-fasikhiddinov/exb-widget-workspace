System.register(["jimu-core","jimu-ui/advanced/data-source-selector","jimu-ui/basic/color-picker"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_core__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/Geo Excel/src/config.ts"
/*!*********************************************************!*\
  !*** ./your-extensions/widgets/Geo Excel/src/config.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   buildRegionWhere: () => (/* binding */ buildRegionWhere),
/* harmony export */   cityNames: () => (/* binding */ cityNames),
/* harmony export */   defaultConfig: () => (/* binding */ defaultConfig),
/* harmony export */   downloadFile: () => (/* binding */ downloadFile),
/* harmony export */   getRegionIndex: () => (/* binding */ getRegionIndex),
/* harmony export */   normalizeRegionKey: () => (/* binding */ normalizeRegionKey),
/* harmony export */   normalizeRegionName: () => (/* binding */ normalizeRegionName),
/* harmony export */   otherValue: () => (/* binding */ otherValue),
/* harmony export */   regionAliases: () => (/* binding */ regionAliases),
/* harmony export */   regionCodes: () => (/* binding */ regionCodes),
/* harmony export */   regionLatinNames: () => (/* binding */ regionLatinNames),
/* harmony export */   uName: () => (/* binding */ uName),
/* harmony export */   uType: () => (/* binding */ uType)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");

const defaultConfig = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)({
    selectedColor: "rgba( 142, 253, 142, 255 )"
});
// Строки таблицы ( регионы )
const uName = [
    "Жами",
    "Андижон вилояти",
    "Бухоро вилояти",
    "Жиззах вилояти",
    "Навоий вилояти",
    "Наманган вилояти",
    "Самарқанд вилояти",
    "Сирдарё вилояти",
    "Сурхондарё вилояти",
    "Тошкент вилояти",
    "Тошкент шаҳар",
    "Фарғона вилояти",
    "Хоразм вилояти",
    "Қашқадарё вилояти",
    "Қорақалпоғистон Республикаси"
];
// Столбцы таблицы ( типы )
const uType = [
    "Космик мониторинг орқали аниқланган жами қонун бузилишларининг сони",
    "Инспекция томонидан ўрганилган қонун бузилиш ҳолатларининг умумий сони",
    "Қонун бузулиш ҳолати ўз тасдиғини топди",
    "Қонун бузулиш ҳолати ўз тасдиғини топмади",
    "Номаълум шахслар томонидан қазиб олинган",
    "Инспекция томонидан ҳали  ўрганиш ишлари олиб борилмаган"
];
// Индексы типов uType, которые суммируются в "Инспекция томонидан ўрганилган ... умумий сони"
const otherValue = [2, 3, 4];
const regionLatinNames = {
    "Андижон вилояти": "Andijon viloyati",
    "Бухоро вилояти": "Buxoro viloyati",
    "Жиззах вилояти": "Jizzax viloyati",
    "Навоий вилояти": "Navoiy viloyati",
    "Наманган вилояти": "Namangan viloyati",
    "Самарқанд вилояти": "Samarqand viloyati",
    "Сирдарё вилояти": "Sirdaryo viloyati",
    "Сурхондарё вилояти": "Surxondaryo viloyati",
    "Тошкент вилояти": "Toshkent viloyati",
    "Тошкент шаҳар": "Toshkent shahar",
    "Фарғона вилояти": "Farg'ona viloyati",
    "Хоразм вилояти": "Xorazm viloyati",
    "Қашқадарё вилояти": "Qashqadaryo viloyati",
    "Қорақалпоғистон Республикаси": "Qoraqalpog'iston Respublikasi"
};
const normalizeRegionKey = (value) => {
    return String(value !== null && value !== void 0 ? value : '')
        .trim()
        .toLowerCase()
        .replace(/ў/g, 'у')
        .replace(/ғ/g, 'г')
        .replace(/қ/g, 'к')
        .replace(/ҳ/g, 'х')
        .replace(/[`’‘ʻʼ′´]/g, "'")
        .replace(/\s+/g, ' ');
};
const regionAliases = {
    [normalizeRegionKey("Андижон")]: "Андижон вилояти",
    [normalizeRegionKey("Андижон вилояти")]: "Андижон вилояти",
    [normalizeRegionKey("Andijon")]: "Андижон вилояти",
    [normalizeRegionKey("Andijon viloyati")]: "Андижон вилояти",
    [normalizeRegionKey("Бухоро")]: "Бухоро вилояти",
    [normalizeRegionKey("Бухоро вилояти")]: "Бухоро вилояти",
    [normalizeRegionKey("Buxoro")]: "Бухоро вилояти",
    [normalizeRegionKey("Buxoro viloyati")]: "Бухоро вилояти",
    [normalizeRegionKey("Жиззах")]: "Жиззах вилояти",
    [normalizeRegionKey("Жиззах вилояти")]: "Жиззах вилояти",
    [normalizeRegionKey("Jizzax")]: "Жиззах вилояти",
    [normalizeRegionKey("Jizzax viloyati")]: "Жиззах вилояти",
    [normalizeRegionKey("Навоий")]: "Навоий вилояти",
    [normalizeRegionKey("Навоий вилояти")]: "Навоий вилояти",
    [normalizeRegionKey("Navoiy")]: "Навоий вилояти",
    [normalizeRegionKey("Navoiy viloyati")]: "Навоий вилояти",
    [normalizeRegionKey("Наманган")]: "Наманган вилояти",
    [normalizeRegionKey("Наманган вилояти")]: "Наманган вилояти",
    [normalizeRegionKey("Namangan")]: "Наманган вилояти",
    [normalizeRegionKey("Namangan viloyati")]: "Наманган вилояти",
    [normalizeRegionKey("Самарқанд")]: "Самарқанд вилояти",
    [normalizeRegionKey("Самарқанд вилояти")]: "Самарқанд вилояти",
    [normalizeRegionKey("Самарканд")]: "Самарқанд вилояти",
    [normalizeRegionKey("Samarqand")]: "Самарқанд вилояти",
    [normalizeRegionKey("Samarqand viloyati")]: "Самарқанд вилояти",
    [normalizeRegionKey("Сирдарё")]: "Сирдарё вилояти",
    [normalizeRegionKey("Сирдарё вилояти")]: "Сирдарё вилояти",
    [normalizeRegionKey("Sirdaryo")]: "Сирдарё вилояти",
    [normalizeRegionKey("Sirdaryo viloyati")]: "Сирдарё вилояти",
    [normalizeRegionKey("Сурхондарё")]: "Сурхондарё вилояти",
    [normalizeRegionKey("Сурхондарё вилояти")]: "Сурхондарё вилояти",
    [normalizeRegionKey("Surxondaryo")]: "Сурхондарё вилояти",
    [normalizeRegionKey("Surxondaryo viloyati")]: "Сурхондарё вилояти",
    [normalizeRegionKey("Тошкент вилояти")]: "Тошкент вилояти",
    [normalizeRegionKey("Тошкент")]: "Тошкент вилояти",
    [normalizeRegionKey("Toshkent viloyati")]: "Тошкент вилояти",
    [normalizeRegionKey("Toshkent")]: "Тошкент вилояти",
    [normalizeRegionKey("Тошкент шаҳар")]: "Тошкент шаҳар",
    [normalizeRegionKey("Тошкент шахар")]: "Тошкент шаҳар",
    [normalizeRegionKey("Toshkent shahar")]: "Тошкент шаҳар",
    [normalizeRegionKey("Фарғона")]: "Фарғона вилояти",
    [normalizeRegionKey("Фаргона")]: "Фарғона вилояти",
    [normalizeRegionKey("Фарғона вилояти")]: "Фарғона вилояти",
    [normalizeRegionKey("Фаргона вилояти")]: "Фарғона вилояти",
    [normalizeRegionKey("Farg'ona")]: "Фарғона вилояти",
    [normalizeRegionKey("Farg`ona")]: "Фарғона вилояти",
    [normalizeRegionKey("Farg‘ona")]: "Фарғона вилояти",
    [normalizeRegionKey("Farg'ona viloyati")]: "Фарғона вилояти",
    [normalizeRegionKey("Farg`ona viloyati")]: "Фарғона вилояти",
    [normalizeRegionKey("Farg‘ona viloyati")]: "Фарғона вилояти",
    [normalizeRegionKey("Хоразм")]: "Хоразм вилояти",
    [normalizeRegionKey("Хоразм вилояти")]: "Хоразм вилояти",
    [normalizeRegionKey("Xorazm")]: "Хоразм вилояти",
    [normalizeRegionKey("Xorazm viloyati")]: "Хоразм вилояти",
    [normalizeRegionKey("Қашқадарё")]: "Қашқадарё вилояти",
    [normalizeRegionKey("Кашкадарё")]: "Қашқадарё вилояти",
    [normalizeRegionKey("Қашқадарё вилояти")]: "Қашқадарё вилояти",
    [normalizeRegionKey("Кашкадарё вилояти")]: "Қашқадарё вилояти",
    [normalizeRegionKey("Qashqadaryo")]: "Қашқадарё вилояти",
    [normalizeRegionKey("Qashqadaryo viloyati")]: "Қашқадарё вилояти",
    [normalizeRegionKey("Қорақалпоғистон")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Қорақалпогистон")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Қорақалпоғистон Республикаси")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Қорақалпогистон Республикаси")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Qoraqalpog'iston")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Qoraqalpogiston")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Qoraqalpog'iston Respublikasi")]: "Қорақалпоғистон Республикаси",
    [normalizeRegionKey("Qoraqalpogiston Respublikasi")]: "Қорақалпоғистон Республикаси"
};
// Коды регионов ( СОАТО ), на случай если в поле region лежит код, а не название
const regionCodes = {
    "1703": "Андижон вилояти",
    "1706": "Бухоро вилояти",
    "1708": "Жиззах вилояти",
    "1710": "Қашқадарё вилояти",
    "1712": "Навоий вилояти",
    "1714": "Наманган вилояти",
    "1718": "Самарқанд вилояти",
    "1722": "Сурхондарё вилояти",
    "1724": "Сирдарё вилояти",
    "1726": "Тошкент шаҳар",
    "1727": "Тошкент вилояти",
    "1730": "Фарғона вилояти",
    "1733": "Хоразм вилояти",
    "1734": "Қорақалпоғистон Республикаси",
    "1735": "Қорақалпоғистон Республикаси"
};
// Характерные части названий ( после normalizeRegionKey, без апострофов ) для написаний, которых нет в regionAliases
const regionStems = [
    [["калп", "qalp", "kalp"], "Қорақалпоғистон Республикаси"],
    [["тошкент ш", "ташкент ш", "toshkent sh", "tashkent sh"], "Тошкент шаҳар"],
    [["тошкент", "ташкент", "toshkent", "tashkent"], "Тошкент вилояти"],
    [["андижо", "андижа", "andijo", "andija"], "Андижон вилояти"],
    [["бухор", "buxor", "bukhar"], "Бухоро вилояти"],
    [["жиззах", "джизак", "jizzax", "jizzakh"], "Жиззах вилояти"],
    [["навои", "navoi"], "Навоий вилояти"],
    [["наманган", "namangan"], "Наманган вилояти"],
    [["самарканд", "samarqand", "samarkand"], "Самарқанд вилояти"],
    [["сирдар", "сырдар", "sirdar", "syrdar"], "Сирдарё вилояти"],
    [["сурхон", "сурхан", "surxon", "surkhan"], "Сурхондарё вилояти"],
    [["фаргон", "ферган", "fargon", "fergan"], "Фарғона вилояти"],
    [["хоразм", "хорезм", "xorazm", "khorezm"], "Хоразм вилояти"],
    [["кашкадар", "qashqadar", "kashkadar"], "Қашқадарё вилояти"]
];
// Любое написание региона -> название из uName
const normalizeRegionName = (value) => {
    const key = normalizeRegionKey(value);
    if (regionAliases[key])
        return regionAliases[key];
    const code = key.replace(/.0+$/, '').replace(/^0+/, '');
    if (regionCodes[code])
        return regionCodes[code];
    const plainKey = key.replace(/'/g, '');
    for (const [stems, regionName] of regionStems) {
        if (stems.some((stem) => plainKey.includes(stem)))
            return regionName;
    }
    return String(value !== null && value !== void 0 ? value : '').trim();
};
const getRegionIndex = (value) => {
    const regionName = normalizeRegionName(value);
    return uName.indexOf(regionName);
};
// SQL-условие по региону с учётом всех вариантов написания
const buildRegionWhere = (fieldName, value) => {
    const regionName = normalizeRegionName(value);
    const latinName = regionLatinNames[regionName];
    const variants = Array.from(new Set([
        regionName,
        regionName
            .replace(/ғ/g, 'г')
            .replace(/қ/g, 'к')
            .replace(/ў/g, 'у')
            .replace(/ҳ/g, 'х'),
        regionName.replace(" вилояти", ""),
        regionName.replace(" Республикаси", ""),
        latinName,
        latinName === null || latinName === void 0 ? void 0 : latinName.replace(" viloyati", ""),
        latinName === null || latinName === void 0 ? void 0 : latinName.replace(" Respublikasi", ""),
        latinName === null || latinName === void 0 ? void 0 : latinName.replace(/'/g, "`"),
        latinName === null || latinName === void 0 ? void 0 : latinName.replace(/'/g, "‘"),
        latinName === null || latinName === void 0 ? void 0 : latinName.replace(/'/g, "’"),
        latinName === null || latinName === void 0 ? void 0 : latinName.replace(/'/g, "ʻ"),
        String(value !== null && value !== void 0 ? value : '').trim()
    ].filter(Boolean)));
    return variants
        .map((variant) => `${fieldName} LIKE '${String(variant).replace(/'/g, "''")}%'`)
        .join(" OR ");
};
// Доступ по группам портала
const cityNames = {
    "ALL": { Kiril: "ALL", group: ["Rahbariyat", "SGM", "Geology", "Schetnaya palata", "Another"] },
    "Toshkent viloyati": { Kiril: "Тошкент вилояти", group: ["Toshkent viloyati"] },
    "Xorazm": { Kiril: "Хоразм", group: ["Xorazm"] },
    "Sirdaryo": { Kiril: "Сирдарё", group: ["Sirdaryo"] },
    "Qoraqalpogiston": { Kiril: "Қорақалпоғистон", group: ["Qoraqalpogiston"] },
    "Buxoro": { Kiril: "Бухоро", group: ["Buxoro"] },
    "Namangan": { Kiril: "Наманган", group: ["Namangan"] },
    "Surxondaryo": { Kiril: "Сурхондарё", group: ["Surxondaryo"] },
    "Qashqadaryo": { Kiril: "Қашқадарё", group: ["Qashqadaryo"] },
    "Andijon": { Kiril: "Андижон", group: ["Andijon"] },
    "Jizzax": { Kiril: "Жиззах", group: ["Jizzax"] },
    "Navoiy": { Kiril: "Навоий", group: ["Navoiy"] },
    "Farg`ona": { Kiril: "Фарғона", group: ["Farg'ona"] },
    "Samarqand": { Kiril: "Самарқанд", group: ["Samarqand"] },
    "Toshkent shahar": { Kiril: "Тошкент шаҳар", group: ["Toshkent shahar"] }
};
const downloadFile = (blob, fileName) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 60000);
};


/***/ },

/***/ "jimu-core"
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ },

/***/ "jimu-ui/advanced/data-source-selector"
/*!********************************************************!*\
  !*** external "jimu-ui/advanced/data-source-selector" ***!
  \********************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__;

/***/ },

/***/ "jimu-ui/basic/color-picker"
/*!*********************************************!*\
  !*** external "jimu-ui/basic/color-picker" ***!
  \*********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*******************************************************************!*\
  !*** ./your-extensions/widgets/Geo Excel/src/setting/setting.tsx ***!
  \*******************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ Setting)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-ui/advanced/data-source-selector */ "jimu-ui/advanced/data-source-selector");
/* harmony import */ var jimu_ui_basic_color_picker__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/basic/color-picker */ "jimu-ui/basic/color-picker");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../config */ "./your-extensions/widgets/Geo Excel/src/config.ts");
/** @jsx jsx */




function Setting(props) {
    const config = props.config || _config__WEBPACK_IMPORTED_MODULE_3__.defaultConfig;
    const onDataSourceChange = (useDataSources) => {
        props.onSettingChange({
            id: props.id,
            useDataSources: useDataSources
        });
    };
    const onColorChange = (color) => {
        props.onSettingChange({
            id: props.id,
            config: config.set('selectedColor', color)
        });
    };
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { padding: '15px' } },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("h4", { style: { textAlign: 'center', color: '#fff' } }, "Select Geologiya feature layer"),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_1__.DataSourceSelector, { mustUseDataSource: true, types: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceTypes.FeatureLayer]), useDataSources: props.useDataSources, onChange: onDataSourceChange, widgetId: props.id }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'flex-start', margin: '10px', gap: '10px' } },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("h6", { style: { color: '#fff', margin: 0, fontWeight: 500 } }, "\u0426\u0432\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E"),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_basic_color_picker__WEBPACK_IMPORTED_MODULE_2__.ColorPicker, { color: config.selectedColor || 'rgba( 142, 253, 142, 255 )', onChange: onColorChange, width: 30, placement: 'left' }))));
}
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9HZW8gRXhjZWwvZGlzdC9zZXR0aW5nL3NldHRpbmcuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQTJEO0FBa0JwRCxNQUFNLGFBQWEsR0FBYSxvREFBUyxDQUFDO0lBQ2hELGFBQWEsRUFBRSw0QkFBNEI7Q0FDM0MsQ0FBQztBQUVGLDZCQUE2QjtBQUN0QixNQUFNLEtBQUssR0FBRztJQUNwQixNQUFNO0lBQ04saUJBQWlCO0lBQ2pCLGdCQUFnQjtJQUNoQixnQkFBZ0I7SUFDaEIsZ0JBQWdCO0lBQ2hCLGtCQUFrQjtJQUNsQixtQkFBbUI7SUFDbkIsaUJBQWlCO0lBQ2pCLG9CQUFvQjtJQUNwQixpQkFBaUI7SUFDakIsZUFBZTtJQUNmLGlCQUFpQjtJQUNqQixnQkFBZ0I7SUFDaEIsbUJBQW1CO0lBQ25CLDhCQUE4QjtDQUM5QjtBQUVELDJCQUEyQjtBQUNwQixNQUFNLEtBQUssR0FBRztJQUNwQixxRUFBcUU7SUFDckUsd0VBQXdFO0lBQ3hFLHlDQUF5QztJQUN6QywyQ0FBMkM7SUFDM0MsMENBQTBDO0lBQzFDLDBEQUEwRDtDQUMxRDtBQUVELDhGQUE4RjtBQUN2RixNQUFNLFVBQVUsR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO0FBRTVCLE1BQU0sZ0JBQWdCLEdBQThCO0lBQzFELGlCQUFpQixFQUFFLGtCQUFrQjtJQUNyQyxnQkFBZ0IsRUFBRSxpQkFBaUI7SUFDbkMsZ0JBQWdCLEVBQUUsaUJBQWlCO0lBQ25DLGdCQUFnQixFQUFFLGlCQUFpQjtJQUNuQyxrQkFBa0IsRUFBRSxtQkFBbUI7SUFDdkMsbUJBQW1CLEVBQUUsb0JBQW9CO0lBQ3pDLGlCQUFpQixFQUFFLG1CQUFtQjtJQUN0QyxvQkFBb0IsRUFBRSxzQkFBc0I7SUFDNUMsaUJBQWlCLEVBQUUsbUJBQW1CO0lBQ3RDLGVBQWUsRUFBRSxpQkFBaUI7SUFDbEMsaUJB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akIsS0FBSyxFQUFFLG9EQUFTLENBQUMsQ0FBQyxzREFBZSxDQUFDLFlBQVksQ0FBQyxDQUFDLEVBQ2hELGNBQWMsRUFBRSxLQUFLLENBQUMsY0FBYyxFQUNwQyxRQUFRLEVBQUUsa0JBQWtCLEVBQzVCLFFBQVEsRUFBRSxLQUFLLENBQUMsRUFBRSxHQUNqQjtRQUNGLHdEQUFLLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxjQUFjLEVBQUUsWUFBWSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sRUFBRTtZQUMvRyx1REFBSSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxDQUFDLEVBQUUsVUFBVSxFQUFFLEdBQUcsRUFBRSw0RkFBc0I7WUFDOUUsK0NBQUMsbUVBQVcsSUFDWCxLQUFLLEVBQUUsTUFBTSxDQUFDLGFBQWEsSUFBSSw0QkFBNEIsRUFDM0QsUUFBUSxFQUFFLGFBQWEsRUFDdkIsS0FBSyxFQUFFLEVBQUUsRUFDVCxTQUFTLEVBQUMsTUFBTSxHQUNmLENBQ0csQ0FDRCxDQUNOO0FBQ0YsQ0FBQztBQUVPLFNBQVMsMkJBQTJCLENBQUMsR0FBRyxJQUFJLHFCQUF1QixHQUFHLEdBQUcsRUFBQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL0dlbyBFeGNlbC9zcmMvY29uZmlnLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpL2FkdmFuY2VkL2RhdGEtc291cmNlLXNlbGVjdG9yXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpL2Jhc2ljL2NvbG9yLXBpY2tlclwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvR2VvIEV4Y2VsL3NyYy9zZXR0aW5nL3NldHRpbmcudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEltbXV0YWJsZSwgdHlwZSBJbW11dGFibGVPYmplY3QgfSBmcm9tICdqaW11LWNvcmUnXG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29uZmlnIHtcblx0c2VsZWN0ZWRDb2xvcjogc3RyaW5nXG59XG5cbmV4cG9ydCB0eXBlIElNQ29uZmlnID0gSW1tdXRhYmxlT2JqZWN0PENvbmZpZz5cblxuZXhwb3J0IGludGVyZmFjZSBTdGF0Q2VsbCB7XG5cdGNvdW50OiBudW1iZXJcblx0c3VtOiBudW1iZXJcbn1cblxuLy8gcmVjb3Jkc1sg0LPQvtC0IF1bINC80L7QvdC40YLQvtGA0LjQvdCzIF1bINGA0LXQs9C40L7QvSAoIHVOYW1lICkgXVsg0YLQuNC/ICggdVR5cGUgKSBdXG5leHBvcnQgaW50ZXJmYWNlIEV4cG9ydFJlY29yZHMge1xuXHRbeWVhcjogc3RyaW5nXTogU3RhdENlbGxbXVtdW11cbn1cblxuZXhwb3J0IGNvbnN0IGRlZmF1bHRDb25maWc6IElNQ29uZmlnID0gSW1tdXRhYmxlKHtcblx0c2VsZWN0ZWRDb2xvcjogXCJyZ2JhKCAxNDIsIDI1MywgMTQyLCAyNTUgKVwiXG59KVxuXG4vLyDQodGC0YDQvtC60Lgg0YLQsNCx0LvQuNGG0YsgKCDRgNC10LPQuNC+0L3RiyApXG5leHBvcnQgY29uc3QgdU5hbWUgPSBbXG5cdFwi0JbQsNC80LhcIixcblx0XCLQkNC90LTQuNC20L7QvSDQstC40LvQvtGP0YLQuFwiLFxuXHRcItCR0YPRhdC+0YDQviDQstC40LvQvtGP0YLQuFwiLFxuXHRcItCW0LjQt9C30LDRhSDQstC40LvQvtGP0YLQuFwiLFxuXHRcItCd0LDQstC+0LjQuSDQstC40LvQvtGP0YLQuFwiLFxuXHRcItCd0LDQvNCw0L3Qs9Cw0L0g0LLQuNC70L7Rj9GC0LhcIixcblx0XCLQodCw0LzQsNGA0pvQsNC90LQg0LLQuNC70L7Rj9GC0LhcIixcblx0XCLQodC40YDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiLFxuXHRcItCh0YPRgNGF0L7QvdC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFwi0KLQvtGI0LrQtdC90YIg0LLQuNC70L7Rj9GC0LhcIixcblx0XCLQotC+0YjQutC10L3RgiDRiNCw0rPQsNGAXCIsXG5cdFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIixcblx0XCLQpdC+0YDQsNC30Lwg0LLQuNC70L7Rj9GC0LhcIixcblx0XCLSmtCw0YjSm9Cw0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0XCLSmtC+0YDQsNKb0LDQu9C/0L7Sk9C40YHRgtC+0L0g0KDQtdGB0L/Rg9Cx0LvQuNC60LDRgdC4XCJcbl1cblxuLy8g0KHRgtC+0LvQsdGG0Ysg0YLQsNCx0LvQuNGG0YsgKCDRgtC40L/RiyApXG5leHBvcnQgY29uc3QgdVR5cGUgPSBbXG5cdFwi0JrQvtGB0LzQuNC6INC80L7QvdC40YLQvtGA0LjQvdCzINC+0YDSm9Cw0LvQuCDQsNC90LjSm9C70LDQvdCz0LDQvSDQttCw0LzQuCDSm9C+0L3Rg9C9INCx0YPQt9C40LvQuNGI0LvQsNGA0LjQvdC40L3QsyDRgdC+0L3QuFwiLFxuXHRcItCY0L3RgdC/0LXQutGG0LjRjyDRgtC+0LzQvtC90LjQtNCw0L0g0Z7RgNCz0LDQvdC40LvQs9Cw0L0g0pvQvtC90YPQvSDQsdGD0LfQuNC70LjRiCDSs9C+0LvQsNGC0LvQsNGA0LjQvdC40L3QsyDRg9C80YPQvNC40Lkg0YHQvtC90LhcIixcblx0XCLSmtC+0L3Rg9C9INCx0YPQt9GD0LvQuNGIINKz0L7Qu9Cw0YLQuCDRntC3INGC0LDRgdC00LjSk9C40L3QuCDRgtC+0L/QtNC4XCIsXG5cdFwi0prQvtC90YPQvSDQsdGD0LfRg9C70LjRiCDSs9C+0LvQsNGC0Lgg0Z7QtyDRgtCw0YHQtNC40pPQuNC90Lgg0YLQvtC/0LzQsNC00LhcIixcblx0XCLQndC+0LzQsNGK0LvRg9C8INGI0LDRhdGB0LvQsNGAINGC0L7QvNC+0L3QuNC00LDQvSDSm9Cw0LfQuNCxINC+0LvQuNC90LPQsNC9XCIsXG5cdFwi0JjQvdGB0L/QtdC60YbQuNGPINGC0L7QvNC+0L3QuNC00LDQvSDSs9Cw0LvQuCAg0Z7RgNCz0LDQvdC40Ygg0LjRiNC70LDRgNC4INC+0LvQuNCxINCx0L7RgNC40LvQvNCw0LPQsNC9XCJcbl1cblxuLy8g0JjQvdC00LXQutGB0Ysg0YLQuNC/0L7QsiB1VHlwZSwg0LrQvtGC0L7RgNGL0LUg0YHRg9C80LzQuNGA0YPRjtGC0YHRjyDQsiBcItCY0L3RgdC/0LXQutGG0LjRjyDRgtC+0LzQvtC90LjQtNCw0L0g0Z7RgNCz0LDQvdC40LvQs9Cw0L0gLi4uINGD0LzRg9C80LjQuSDRgdC+0L3QuFwiXG5leHBvcnQgY29uc3Qgb3RoZXJWYWx1ZSA9IFsyLCAzLCA0XVxuXG5leHBvcnQgY29uc3QgcmVnaW9uTGF0aW5OYW1lczogeyBba2V5OiBzdHJpbmddOiBzdHJpbmcgfSA9IHtcblx0XCLQkNC90LTQuNC20L7QvSDQstC40LvQvtGP0YLQuFwiOiBcIkFuZGlqb24gdmlsb3lhdGlcIixcblx0XCLQkdGD0YXQvtGA0L4g0LLQuNC70L7Rj9GC0LhcIjogXCJCdXhvcm8gdmlsb3lhdGlcIixcblx0XCLQltC40LfQt9Cw0YUg0LLQuNC70L7Rj9GC0LhcIjogXCJKaXp6YXggdmlsb3lhdGlcIixcblx0XCLQndCw0LLQvtC40Lkg0LLQuNC70L7Rj9GC0LhcIjogXCJOYXZvaXkgdmlsb3lhdGlcIixcblx0XCLQndCw0LzQsNC90LPQsNC9INCy0LjQu9C+0Y/RgtC4XCI6IFwiTmFtYW5nYW4gdmlsb3lhdGlcIixcblx0XCLQodCw0LzQsNGA0pvQsNC90LQg0LLQuNC70L7Rj9GC0LhcIjogXCJTYW1hcnFhbmQgdmlsb3lhdGlcIixcblx0XCLQodC40YDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiOiBcIlNpcmRhcnlvIHZpbG95YXRpXCIsXG5cdFwi0KHRg9GA0YXQvtC90LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIjogXCJTdXJ4b25kYXJ5byB2aWxveWF0aVwiLFxuXHRcItCi0L7RiNC60LXQvdGCINCy0LjQu9C+0Y/RgtC4XCI6IFwiVG9zaGtlbnQgdmlsb3lhdGlcIixcblx0XCLQotC+0YjQutC10L3RgiDRiNCw0rPQsNGAXCI6IFwiVG9zaGtlbnQgc2hhaGFyXCIsXG5cdFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIjogXCJGYXJnJ29uYSB2aWxveWF0aVwiLFxuXHRcItCl0L7RgNCw0LfQvCDQstC40LvQvtGP0YLQuFwiOiBcIlhvcmF6bSB2aWxveWF0aVwiLFxuXHRcItKa0LDRiNKb0LDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiOiBcIlFhc2hxYWRhcnlvIHZpbG95YXRpXCIsXG5cdFwi0prQvtGA0LDSm9Cw0LvQv9C+0pPQuNGB0YLQvtC9INCg0LXRgdC/0YPQsdC70LjQutCw0YHQuFwiOiBcIlFvcmFxYWxwb2cnaXN0b24gUmVzcHVibGlrYXNpXCJcbn1cblxuZXhwb3J0IGNvbnN0IG5vcm1hbGl6ZVJlZ2lvbktleSA9ICh2YWx1ZTogYW55KTogc3RyaW5nID0+IHtcblx0cmV0dXJuIFN0cmluZyh2YWx1ZSA/PyAnJylcblx0XHQudHJpbSgpXG5cdFx0LnRvTG93ZXJDYXNlKClcblx0XHQucmVwbGFjZSgv0Z4vZywgJ9GDJylcblx0XHQucmVwbGFjZSgv0pMvZywgJ9CzJylcblx0XHQucmVwbGFjZSgv0psvZywgJ9C6Jylcblx0XHQucmVwbGFjZSgv0rMvZywgJ9GFJylcblx0XHQucmVwbGFjZSgvW2DigJnigJjKu8q84oCywrRdL2csIFwiJ1wiKVxuXHRcdC5yZXBsYWNlKC9cXHMrL2csICcgJylcbn1cblxuZXhwb3J0IGNvbnN0IHJlZ2lvbkFsaWFzZXM6IHsgW2tleTogc3RyaW5nXTogc3RyaW5nIH0gPSB7XG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQkNC90LTQuNC20L7QvVwiKV06IFwi0JDQvdC00LjQttC+0L0g0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCQ0L3QtNC40LbQvtC9INCy0LjQu9C+0Y/RgtC4XCIpXTogXCLQkNC90LTQuNC20L7QvSDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiQW5kaWpvblwiKV06IFwi0JDQvdC00LjQttC+0L0g0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIkFuZGlqb24gdmlsb3lhdGlcIildOiBcItCQ0L3QtNC40LbQvtC9INCy0LjQu9C+0Y/RgtC4XCIsXG5cblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCR0YPRhdC+0YDQvlwiKV06IFwi0JHRg9GF0L7RgNC+INCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQkdGD0YXQvtGA0L4g0LLQuNC70L7Rj9GC0LhcIildOiBcItCR0YPRhdC+0YDQviDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiQnV4b3JvXCIpXTogXCLQkdGD0YXQvtGA0L4g0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIkJ1eG9ybyB2aWxveWF0aVwiKV06IFwi0JHRg9GF0L7RgNC+INCy0LjQu9C+0Y/RgtC4XCIsXG5cblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCW0LjQt9C30LDRhVwiKV06IFwi0JbQuNC30LfQsNGFINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQltC40LfQt9Cw0YUg0LLQuNC70L7Rj9GC0LhcIildOiBcItCW0LjQt9C30LDRhSDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiSml6emF4XCIpXTogXCLQltC40LfQt9Cw0YUg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIkppenpheCB2aWxveWF0aVwiKV06IFwi0JbQuNC30LfQsNGFINCy0LjQu9C+0Y/RgtC4XCIsXG5cblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCd0LDQstC+0LjQuVwiKV06IFwi0J3QsNCy0L7QuNC5INCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQndCw0LLQvtC40Lkg0LLQuNC70L7Rj9GC0LhcIildOiBcItCd0LDQstC+0LjQuSDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiTmF2b2l5XCIpXTogXCLQndCw0LLQvtC40Lkg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIk5hdm9peSB2aWxveWF0aVwiKV06IFwi0J3QsNCy0L7QuNC5INCy0LjQu9C+0Y/RgtC4XCIsXG5cblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCd0LDQvNCw0L3Qs9Cw0L1cIildOiBcItCd0LDQvNCw0L3Qs9Cw0L0g0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCd0LDQvNCw0L3Qs9Cw0L0g0LLQuNC70L7Rj9GC0LhcIildOiBcItCd0LDQvNCw0L3Qs9Cw0L0g0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIk5hbWFuZ2FuXCIpXTogXCLQndCw0LzQsNC90LPQsNC9INCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJOYW1hbmdhbiB2aWxveWF0aVwiKV06IFwi0J3QsNC80LDQvdCz0LDQvSDQstC40LvQvtGP0YLQuFwiLFxuXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQodCw0LzQsNGA0pvQsNC90LRcIildOiBcItCh0LDQvNCw0YDSm9Cw0L3QtCDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KHQsNC80LDRgNKb0LDQvdC0INCy0LjQu9C+0Y/RgtC4XCIpXTogXCLQodCw0LzQsNGA0pvQsNC90LQg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCh0LDQvNCw0YDQutCw0L3QtFwiKV06IFwi0KHQsNC80LDRgNKb0LDQvdC0INCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJTYW1hcnFhbmRcIildOiBcItCh0LDQvNCw0YDSm9Cw0L3QtCDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiU2FtYXJxYW5kIHZpbG95YXRpXCIpXTogXCLQodCw0LzQsNGA0pvQsNC90LQg0LLQuNC70L7Rj9GC0LhcIixcblxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KHQuNGA0LTQsNGA0ZFcIildOiBcItCh0LjRgNC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQodC40YDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiKV06IFwi0KHQuNGA0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlNpcmRhcnlvXCIpXTogXCLQodC40YDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiU2lyZGFyeW8gdmlsb3lhdGlcIildOiBcItCh0LjRgNC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCIsXG5cblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCh0YPRgNGF0L7QvdC00LDRgNGRXCIpXTogXCLQodGD0YDRhdC+0L3QtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KHRg9GA0YXQvtC90LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIildOiBcItCh0YPRgNGF0L7QvdC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJTdXJ4b25kYXJ5b1wiKV06IFwi0KHRg9GA0YXQvtC90LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlN1cnhvbmRhcnlvIHZpbG95YXRpXCIpXTogXCLQodGD0YDRhdC+0L3QtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiLFxuXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQotC+0YjQutC10L3RgiDQstC40LvQvtGP0YLQuFwiKV06IFwi0KLQvtGI0LrQtdC90YIg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCi0L7RiNC60LXQvdGCXCIpXTogXCLQotC+0YjQutC10L3RgiDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiVG9zaGtlbnQgdmlsb3lhdGlcIildOiBcItCi0L7RiNC60LXQvdGCINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJUb3Noa2VudFwiKV06IFwi0KLQvtGI0LrQtdC90YIg0LLQuNC70L7Rj9GC0LhcIixcblxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KLQvtGI0LrQtdC90YIg0YjQsNKz0LDRgFwiKV06IFwi0KLQvtGI0LrQtdC90YIg0YjQsNKz0LDRgFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KLQvtGI0LrQtdC90YIg0YjQsNGF0LDRgFwiKV06IFwi0KLQvtGI0LrQtdC90YIg0YjQsNKz0LDRgFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiVG9zaGtlbnQgc2hhaGFyXCIpXTogXCLQotC+0YjQutC10L3RgiDRiNCw0rPQsNGAXCIsXG5cblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCk0LDRgNKT0L7QvdCwXCIpXTogXCLQpNCw0YDSk9C+0L3QsCDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KTQsNGA0LPQvtC90LBcIildOiBcItCk0LDRgNKT0L7QvdCwINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLQpNCw0YDSk9C+0L3QsCDQstC40LvQvtGP0YLQuFwiKV06IFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCk0LDRgNCz0L7QvdCwINCy0LjQu9C+0Y/RgtC4XCIpXTogXCLQpNCw0YDSk9C+0L3QsCDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiRmFyZydvbmFcIildOiBcItCk0LDRgNKT0L7QvdCwINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJGYXJnYG9uYVwiKV06IFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIkZhcmfigJhvbmFcIildOiBcItCk0LDRgNKT0L7QvdCwINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJGYXJnJ29uYSB2aWxveWF0aVwiKV06IFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIkZhcmdgb25hIHZpbG95YXRpXCIpXTogXCLQpNCw0YDSk9C+0L3QsCDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiRmFyZ+KAmG9uYSB2aWxveWF0aVwiKV06IFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIixcblxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0KXQvtGA0LDQt9C8XCIpXTogXCLQpdC+0YDQsNC30Lwg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCl0L7RgNCw0LfQvCDQstC40LvQvtGP0YLQuFwiKV06IFwi0KXQvtGA0LDQt9C8INCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCJYb3Jhem1cIildOiBcItCl0L7RgNCw0LfQvCDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiWG9yYXptIHZpbG95YXRpXCIpXTogXCLQpdC+0YDQsNC30Lwg0LLQuNC70L7Rj9GC0LhcIixcblxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0prQsNGI0pvQsNC00LDRgNGRXCIpXTogXCLSmtCw0YjSm9Cw0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItCa0LDRiNC60LDQtNCw0YDRkVwiKV06IFwi0prQsNGI0pvQsNC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLSmtCw0YjSm9Cw0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIildOiBcItKa0LDRiNKb0LDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0JrQsNGI0LrQsNC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCIpXTogXCLSmtCw0YjSm9Cw0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlFhc2hxYWRhcnlvXCIpXTogXCLSmtCw0YjSm9Cw0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlFhc2hxYWRhcnlvIHZpbG95YXRpXCIpXTogXCLSmtCw0YjSm9Cw0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwi0prQvtGA0LDSm9Cw0LvQv9C+0pPQuNGB0YLQvtC9XCIpXTogXCLSmtC+0YDQsNKb0LDQu9C/0L7Sk9C40YHRgtC+0L0g0KDQtdGB0L/Rg9Cx0LvQuNC60LDRgdC4XCIsXG5cdFtub3JtYWxpemVSZWdpb25LZXkoXCLSmtC+0YDQsNKb0LDQu9C/0L7Qs9C40YHRgtC+0L1cIildOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIildOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcItKa0L7RgNCw0pvQsNC70L/QvtCz0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIildOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlFvcmFxYWxwb2cnaXN0b25cIildOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlFvcmFxYWxwb2dpc3RvblwiKV06IFwi0prQvtGA0LDSm9Cw0LvQv9C+0pPQuNGB0YLQvtC9INCg0LXRgdC/0YPQsdC70LjQutCw0YHQuFwiLFxuXHRbbm9ybWFsaXplUmVnaW9uS2V5KFwiUW9yYXFhbHBvZydpc3RvbiBSZXNwdWJsaWthc2lcIildOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIixcblx0W25vcm1hbGl6ZVJlZ2lvbktleShcIlFvcmFxYWxwb2dpc3RvbiBSZXNwdWJsaWthc2lcIildOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvSDQoNC10YHQv9GD0LHQu9C40LrQsNGB0LhcIlxufVxuXG4vLyDQmtC+0LTRiyDRgNC10LPQuNC+0L3QvtCyICgg0KHQntCQ0KLQniApLCDQvdCwINGB0LvRg9GH0LDQuSDQtdGB0LvQuCDQsiDQv9C+0LvQtSByZWdpb24g0LvQtdC20LjRgiDQutC+0LQsINCwINC90LUg0L3QsNC30LLQsNC90LjQtVxuZXhwb3J0IGNvbnN0IHJlZ2lvbkNvZGVzOiB7IFtrZXk6IHN0cmluZ106IHN0cmluZyB9ID0ge1xuXHRcIjE3MDNcIjogXCLQkNC90LTQuNC20L7QvSDQstC40LvQvtGP0YLQuFwiLFxuXHRcIjE3MDZcIjogXCLQkdGD0YXQvtGA0L4g0LLQuNC70L7Rj9GC0LhcIixcblx0XCIxNzA4XCI6IFwi0JbQuNC30LfQsNGFINCy0LjQu9C+0Y/RgtC4XCIsXG5cdFwiMTcxMFwiOiBcItKa0LDRiNKb0LDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiLFxuXHRcIjE3MTJcIjogXCLQndCw0LLQvtC40Lkg0LLQuNC70L7Rj9GC0LhcIixcblx0XCIxNzE0XCI6IFwi0J3QsNC80LDQvdCz0LDQvSDQstC40LvQvtGP0YLQuFwiLFxuXHRcIjE3MThcIjogXCLQodCw0LzQsNGA0pvQsNC90LQg0LLQuNC70L7Rj9GC0LhcIixcblx0XCIxNzIyXCI6IFwi0KHRg9GA0YXQvtC90LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0XCIxNzI0XCI6IFwi0KHQuNGA0LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIixcblx0XCIxNzI2XCI6IFwi0KLQvtGI0LrQtdC90YIg0YjQsNKz0LDRgFwiLFxuXHRcIjE3MjdcIjogXCLQotC+0YjQutC10L3RgiDQstC40LvQvtGP0YLQuFwiLFxuXHRcIjE3MzBcIjogXCLQpNCw0YDSk9C+0L3QsCDQstC40LvQvtGP0YLQuFwiLFxuXHRcIjE3MzNcIjogXCLQpdC+0YDQsNC30Lwg0LLQuNC70L7Rj9GC0LhcIixcblx0XCIxNzM0XCI6IFwi0prQvtGA0LDSm9Cw0LvQv9C+0pPQuNGB0YLQvtC9INCg0LXRgdC/0YPQsdC70LjQutCw0YHQuFwiLFxuXHRcIjE3MzVcIjogXCLSmtC+0YDQsNKb0LDQu9C/0L7Sk9C40YHRgtC+0L0g0KDQtdGB0L/Rg9Cx0LvQuNC60LDRgdC4XCJcbn1cblxuLy8g0KXQsNGA0LDQutGC0LXRgNC90YvQtSDRh9Cw0YHRgtC4INC90LDQt9Cy0LDQvdC40LkgKCDQv9C+0YHQu9C1IG5vcm1hbGl6ZVJlZ2lvbktleSwg0LHQtdC3INCw0L/QvtGB0YLRgNC+0YTQvtCyICkg0LTQu9GPINC90LDQv9C40YHQsNC90LjQuSwg0LrQvtGC0L7RgNGL0YUg0L3QtdGCINCyIHJlZ2lvbkFsaWFzZXNcbmNvbnN0IHJlZ2lvblN0ZW1zOiBBcnJheTxbc3RyaW5nW10sIHN0cmluZ10+ID0gW1xuXHRbW1wi0LrQsNC70L9cIiwgXCJxYWxwXCIsIFwia2FscFwiXSwgXCLSmtC+0YDQsNKb0LDQu9C/0L7Sk9C40YHRgtC+0L0g0KDQtdGB0L/Rg9Cx0LvQuNC60LDRgdC4XCJdLFxuXHRbW1wi0YLQvtGI0LrQtdC90YIg0YhcIiwgXCLRgtCw0YjQutC10L3RgiDRiFwiLCBcInRvc2hrZW50IHNoXCIsIFwidGFzaGtlbnQgc2hcIl0sIFwi0KLQvtGI0LrQtdC90YIg0YjQsNKz0LDRgFwiXSxcblx0W1tcItGC0L7RiNC60LXQvdGCXCIsIFwi0YLQsNGI0LrQtdC90YJcIiwgXCJ0b3Noa2VudFwiLCBcInRhc2hrZW50XCJdLCBcItCi0L7RiNC60LXQvdGCINCy0LjQu9C+0Y/RgtC4XCJdLFxuXHRbW1wi0LDQvdC00LjQttC+XCIsIFwi0LDQvdC00LjQttCwXCIsIFwiYW5kaWpvXCIsIFwiYW5kaWphXCJdLCBcItCQ0L3QtNC40LbQvtC9INCy0LjQu9C+0Y/RgtC4XCJdLFxuXHRbW1wi0LHRg9GF0L7RgFwiLCBcImJ1eG9yXCIsIFwiYnVraGFyXCJdLCBcItCR0YPRhdC+0YDQviDQstC40LvQvtGP0YLQuFwiXSxcblx0W1tcItC20LjQt9C30LDRhVwiLCBcItC00LbQuNC30LDQulwiLCBcImppenpheFwiLCBcImppenpha2hcIl0sIFwi0JbQuNC30LfQsNGFINCy0LjQu9C+0Y/RgtC4XCJdLFxuXHRbW1wi0L3QsNCy0L7QuFwiLCBcIm5hdm9pXCJdLCBcItCd0LDQstC+0LjQuSDQstC40LvQvtGP0YLQuFwiXSxcblx0W1tcItC90LDQvNCw0L3Qs9Cw0L1cIiwgXCJuYW1hbmdhblwiXSwgXCLQndCw0LzQsNC90LPQsNC9INCy0LjQu9C+0Y/RgtC4XCJdLFxuXHRbW1wi0YHQsNC80LDRgNC60LDQvdC0XCIsIFwic2FtYXJxYW5kXCIsIFwic2FtYXJrYW5kXCJdLCBcItCh0LDQvNCw0YDSm9Cw0L3QtCDQstC40LvQvtGP0YLQuFwiXSxcblx0W1tcItGB0LjRgNC00LDRgFwiLCBcItGB0YvRgNC00LDRgFwiLCBcInNpcmRhclwiLCBcInN5cmRhclwiXSwgXCLQodC40YDQtNCw0YDRkSDQstC40LvQvtGP0YLQuFwiXSxcblx0W1tcItGB0YPRgNGF0L7QvVwiLCBcItGB0YPRgNGF0LDQvVwiLCBcInN1cnhvblwiLCBcInN1cmtoYW5cIl0sIFwi0KHRg9GA0YXQvtC90LTQsNGA0ZEg0LLQuNC70L7Rj9GC0LhcIl0sXG5cdFtbXCLRhNCw0YDQs9C+0L1cIiwgXCLRhNC10YDQs9Cw0L1cIiwgXCJmYXJnb25cIiwgXCJmZXJnYW5cIl0sIFwi0KTQsNGA0pPQvtC90LAg0LLQuNC70L7Rj9GC0LhcIl0sXG5cdFtbXCLRhdC+0YDQsNC30LxcIiwgXCLRhdC+0YDQtdC30LxcIiwgXCJ4b3Jhem1cIiwgXCJraG9yZXptXCJdLCBcItCl0L7RgNCw0LfQvCDQstC40LvQvtGP0YLQuFwiXSxcblx0W1tcItC60LDRiNC60LDQtNCw0YBcIiwgXCJxYXNocWFkYXJcIiwgXCJrYXNoa2FkYXJcIl0sIFwi0prQsNGI0pvQsNC00LDRgNGRINCy0LjQu9C+0Y/RgtC4XCJdXG5dXG5cbi8vINCb0Y7QsdC+0LUg0L3QsNC/0LjRgdCw0L3QuNC1INGA0LXQs9C40L7QvdCwIC0+INC90LDQt9Cy0LDQvdC40LUg0LjQtyB1TmFtZVxuZXhwb3J0IGNvbnN0IG5vcm1hbGl6ZVJlZ2lvbk5hbWUgPSAodmFsdWU6IGFueSk6IHN0cmluZyA9PiB7XG5cdGNvbnN0IGtleSA9IG5vcm1hbGl6ZVJlZ2lvbktleSh2YWx1ZSlcblx0aWYgKHJlZ2lvbkFsaWFzZXNba2V5XSkgcmV0dXJuIHJlZ2lvbkFsaWFzZXNba2V5XVxuXG5cdGNvbnN0IGNvZGUgPSBrZXkucmVwbGFjZSgvLjArJC8sICcnKS5yZXBsYWNlKC9eMCsvLCAnJylcblx0aWYgKHJlZ2lvbkNvZGVzW2NvZGVdKSByZXR1cm4gcmVnaW9uQ29kZXNbY29kZV1cblxuXHRjb25zdCBwbGFpbktleSA9IGtleS5yZXBsYWNlKC8nL2csICcnKVxuXHRmb3IgKGNvbnN0IFtzdGVtcywgcmVnaW9uTmFtZV0gb2YgcmVnaW9uU3RlbXMpIHtcblx0XHRpZiAoc3RlbXMuc29tZSgoc3RlbSkgPT4gcGxhaW5LZXkuaW5jbHVkZXMoc3RlbSkpKSByZXR1cm4gcmVnaW9uTmFtZVxuXHR9XG5cblx0cmV0dXJuIFN0cmluZyh2YWx1ZSA/PyAnJykudHJpbSgpXG59XG5cbmV4cG9ydCBjb25zdCBnZXRSZWdpb25JbmRleCA9ICh2YWx1ZTogYW55KTogbnVtYmVyID0+IHtcblx0Y29uc3QgcmVnaW9uTmFtZSA9IG5vcm1hbGl6ZVJlZ2lvbk5hbWUodmFsdWUpXG5cdHJldHVybiB1TmFtZS5pbmRleE9mKHJlZ2lvbk5hbWUpXG59XG5cbi8vIFNRTC3Rg9GB0LvQvtCy0LjQtSDQv9C+INGA0LXQs9C40L7QvdGDINGBINGD0YfRkdGC0L7QvCDQstGB0LXRhSDQstCw0YDQuNCw0L3RgtC+0LIg0L3QsNC/0LjRgdCw0L3QuNGPXG5leHBvcnQgY29uc3QgYnVpbGRSZWdpb25XaGVyZSA9IChmaWVsZE5hbWU6IHN0cmluZywgdmFsdWU6IGFueSk6IHN0cmluZyA9PiB7XG5cdGNvbnN0IHJlZ2lvbk5hbWUgPSBub3JtYWxpemVSZWdpb25OYW1lKHZhbHVlKVxuXHRjb25zdCBsYXRpbk5hbWUgPSByZWdpb25MYXRpbk5hbWVzW3JlZ2lvbk5hbWVdXG5cblx0Y29uc3QgdmFyaWFudHMgPSBBcnJheS5mcm9tKG5ldyBTZXQoW1xuXHRcdHJlZ2lvbk5hbWUsXG5cdFx0cmVnaW9uTmFtZVxuXHRcdFx0LnJlcGxhY2UoL9KTL2csICfQsycpXG5cdFx0XHQucmVwbGFjZSgv0psvZywgJ9C6Jylcblx0XHRcdC5yZXBsYWNlKC/Rni9nLCAn0YMnKVxuXHRcdFx0LnJlcGxhY2UoL9KzL2csICfRhScpLFxuXHRcdHJlZ2lvbk5hbWUucmVwbGFjZShcIiDQstC40LvQvtGP0YLQuFwiLCBcIlwiKSxcblx0XHRyZWdpb25OYW1lLnJlcGxhY2UoXCIg0KDQtdGB0L/Rg9Cx0LvQuNC60LDRgdC4XCIsIFwiXCIpLFxuXHRcdGxhdGluTmFtZSxcblx0XHRsYXRpbk5hbWU/LnJlcGxhY2UoXCIgdmlsb3lhdGlcIiwgXCJcIiksXG5cdFx0bGF0aW5OYW1lPy5yZXBsYWNlKFwiIFJlc3B1Ymxpa2FzaVwiLCBcIlwiKSxcblx0XHRsYXRpbk5hbWU/LnJlcGxhY2UoLycvZywgXCJgXCIpLFxuXHRcdGxhdGluTmFtZT8ucmVwbGFjZSgvJy9nLCBcIuKAmFwiKSxcblx0XHRsYXRpbk5hbWU/LnJlcGxhY2UoLycvZywgXCLigJlcIiksXG5cdFx0bGF0aW5OYW1lPy5yZXBsYWNlKC8nL2csIFwiyrtcIiksXG5cdFx0U3RyaW5nKHZhbHVlID8/ICcnKS50cmltKClcblx0XS5maWx0ZXIoQm9vbGVhbikpKVxuXG5cdHJldHVybiB2YXJpYW50c1xuXHRcdC5tYXAoKHZhcmlhbnQpID0+IGAke2ZpZWxkTmFtZX0gTElLRSAnJHtTdHJpbmcodmFyaWFudCkucmVwbGFjZSgvJy9nLCBcIicnXCIpfSUnYClcblx0XHQuam9pbihcIiBPUiBcIilcbn1cblxuLy8g0JTQvtGB0YLRg9C/INC/0L4g0LPRgNGD0L/Qv9Cw0Lwg0L/QvtGA0YLQsNC70LBcbmV4cG9ydCBjb25zdCBjaXR5TmFtZXM6IHsgW2tleTogc3RyaW5nXTogeyBLaXJpbDogc3RyaW5nLCBncm91cDogc3RyaW5nW10gfSB9ID0ge1xuXHRcIkFMTFwiOiB7IEtpcmlsOiBcIkFMTFwiLCBncm91cDogW1wiUmFoYmFyaXlhdFwiLCBcIlNHTVwiLCBcIkdlb2xvZ3lcIiwgXCJTY2hldG5heWEgcGFsYXRhXCIsIFwiQW5vdGhlclwiXSB9LFxuXHRcIlRvc2hrZW50IHZpbG95YXRpXCI6IHsgS2lyaWw6IFwi0KLQvtGI0LrQtdC90YIg0LLQuNC70L7Rj9GC0LhcIiwgZ3JvdXA6IFtcIlRvc2hrZW50IHZpbG95YXRpXCJdIH0sXG5cdFwiWG9yYXptXCI6IHsgS2lyaWw6IFwi0KXQvtGA0LDQt9C8XCIsIGdyb3VwOiBbXCJYb3Jhem1cIl0gfSxcblx0XCJTaXJkYXJ5b1wiOiB7IEtpcmlsOiBcItCh0LjRgNC00LDRgNGRXCIsIGdyb3VwOiBbXCJTaXJkYXJ5b1wiXSB9LFxuXHRcIlFvcmFxYWxwb2dpc3RvblwiOiB7IEtpcmlsOiBcItKa0L7RgNCw0pvQsNC70L/QvtKT0LjRgdGC0L7QvVwiLCBncm91cDogW1wiUW9yYXFhbHBvZ2lzdG9uXCJdIH0sXG5cdFwiQnV4b3JvXCI6IHsgS2lyaWw6IFwi0JHRg9GF0L7RgNC+XCIsIGdyb3VwOiBbXCJCdXhvcm9cIl0gfSxcblx0XCJOYW1hbmdhblwiOiB7IEtpcmlsOiBcItCd0LDQvNCw0L3Qs9Cw0L1cIiwgZ3JvdXA6IFtcIk5hbWFuZ2FuXCJdIH0sXG5cdFwiU3VyeG9uZGFyeW9cIjogeyBLaXJpbDogXCLQodGD0YDRhdC+0L3QtNCw0YDRkVwiLCBncm91cDogW1wiU3VyeG9uZGFyeW9cIl0gfSxcblx0XCJRYXNocWFkYXJ5b1wiOiB7IEtpcmlsOiBcItKa0LDRiNKb0LDQtNCw0YDRkVwiLCBncm91cDogW1wiUWFzaHFhZGFyeW9cIl0gfSxcblx0XCJBbmRpam9uXCI6IHsgS2lyaWw6IFwi0JDQvdC00LjQttC+0L1cIiwgZ3JvdXA6IFtcIkFuZGlqb25cIl0gfSxcblx0XCJKaXp6YXhcIjogeyBLaXJpbDogXCLQltC40LfQt9Cw0YVcIiwgZ3JvdXA6IFtcIkppenpheFwiXSB9LFxuXHRcIk5hdm9peVwiOiB7IEtpcmlsOiBcItCd0LDQstC+0LjQuVwiLCBncm91cDogW1wiTmF2b2l5XCJdIH0sXG5cdFwiRmFyZ2BvbmFcIjogeyBLaXJpbDogXCLQpNCw0YDSk9C+0L3QsFwiLCBncm91cDogW1wiRmFyZydvbmFcIl0gfSxcblx0XCJTYW1hcnFhbmRcIjogeyBLaXJpbDogXCLQodCw0LzQsNGA0pvQsNC90LRcIiwgZ3JvdXA6IFtcIlNhbWFycWFuZFwiXSB9LFxuXHRcIlRvc2hrZW50IHNoYWhhclwiOiB7IEtpcmlsOiBcItCi0L7RiNC60LXQvdGCINGI0LDSs9Cw0YBcIiwgZ3JvdXA6IFtcIlRvc2hrZW50IHNoYWhhclwiXSB9XG59XG5cbmV4cG9ydCBjb25zdCBkb3dubG9hZEZpbGUgPSAoYmxvYjogQmxvYiwgZmlsZU5hbWU6IHN0cmluZykgPT4ge1xuXHRjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpXG5cdGNvbnN0IGxpbmsgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJylcblxuXHRsaW5rLmhyZWYgPSB1cmxcblx0bGluay5kb3dubG9hZCA9IGZpbGVOYW1lXG5cdGxpbmsuc3R5bGUuZGlzcGxheSA9ICdub25lJ1xuXHRkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGxpbmspXG5cdGxpbmsuY2xpY2soKVxuXHRkb2N1bWVudC5ib2R5LnJlbW92ZUNoaWxkKGxpbmspXG5cblx0c2V0VGltZW91dCgoKSA9PiB7XG5cdFx0VVJMLnJldm9rZU9iamVjdFVSTCh1cmwpXG5cdH0sIDYwMDAwKVxufVxuIiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX2FkdmFuY2VkX2RhdGFfc291cmNlX3NlbGVjdG9yX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfYmFzaWNfY29sb3JfcGlja2VyX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKiogQGpzeCBqc3ggKi9cbmltcG9ydCB7IGpzeCwgSW1tdXRhYmxlLCBEYXRhU291cmNlVHlwZXMsIHR5cGUgVXNlRGF0YVNvdXJjZSB9IGZyb20gJ2ppbXUtY29yZSdcbmltcG9ydCB7IHR5cGUgQWxsV2lkZ2V0U2V0dGluZ1Byb3BzIH0gZnJvbSAnamltdS1mb3ItYnVpbGRlcidcbmltcG9ydCB7IERhdGFTb3VyY2VTZWxlY3RvciB9IGZyb20gJ2ppbXUtdWkvYWR2YW5jZWQvZGF0YS1zb3VyY2Utc2VsZWN0b3InXG5pbXBvcnQgeyBDb2xvclBpY2tlciB9IGZyb20gJ2ppbXUtdWkvYmFzaWMvY29sb3ItcGlja2VyJ1xuaW1wb3J0IHsgdHlwZSBJTUNvbmZpZywgZGVmYXVsdENvbmZpZyB9IGZyb20gJy4uL2NvbmZpZydcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gU2V0dGluZyhwcm9wczogQWxsV2lkZ2V0U2V0dGluZ1Byb3BzPElNQ29uZmlnPikge1xuXHRjb25zdCBjb25maWcgPSBwcm9wcy5jb25maWcgfHwgZGVmYXVsdENvbmZpZ1xuXG5cdGNvbnN0IG9uRGF0YVNvdXJjZUNoYW5nZSA9ICh1c2VEYXRhU291cmNlczogVXNlRGF0YVNvdXJjZVtdKSA9PiB7XG5cdFx0cHJvcHMub25TZXR0aW5nQ2hhbmdlKHtcblx0XHRcdGlkOiBwcm9wcy5pZCxcblx0XHRcdHVzZURhdGFTb3VyY2VzOiB1c2VEYXRhU291cmNlc1xuXHRcdH0pXG5cdH1cblxuXHRjb25zdCBvbkNvbG9yQ2hhbmdlID0gKGNvbG9yOiBzdHJpbmcpID0+IHtcblx0XHRwcm9wcy5vblNldHRpbmdDaGFuZ2Uoe1xuXHRcdFx0aWQ6IHByb3BzLmlkLFxuXHRcdFx0Y29uZmlnOiBjb25maWcuc2V0KCdzZWxlY3RlZENvbG9yJywgY29sb3IpXG5cdFx0fSlcblx0fVxuXG5cdHJldHVybiAoXG5cdFx0PGRpdiBzdHlsZT17eyBwYWRkaW5nOiAnMTVweCcgfX0+XG5cdFx0XHQ8aDQgc3R5bGU9e3sgdGV4dEFsaWduOiAnY2VudGVyJywgY29sb3I6ICcjZmZmJyB9fT5TZWxlY3QgR2VvbG9naXlhIGZlYXR1cmUgbGF5ZXI8L2g0PlxuXHRcdFx0PERhdGFTb3VyY2VTZWxlY3RvclxuXHRcdFx0XHRtdXN0VXNlRGF0YVNvdXJjZVxuXHRcdFx0XHR0eXBlcz17SW1tdXRhYmxlKFtEYXRhU291cmNlVHlwZXMuRmVhdHVyZUxheWVyXSl9XG5cdFx0XHRcdHVzZURhdGFTb3VyY2VzPXtwcm9wcy51c2VEYXRhU291cmNlc31cblx0XHRcdFx0b25DaGFuZ2U9e29uRGF0YVNvdXJjZUNoYW5nZX1cblx0XHRcdFx0d2lkZ2V0SWQ9e3Byb3BzLmlkfVxuXHRcdFx0Lz5cblx0XHRcdDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywganVzdGlmeUNvbnRlbnQ6ICdmbGV4LXN0YXJ0JywgbWFyZ2luOiAnMTBweCcsIGdhcDogJzEwcHgnIH19PlxuXHRcdFx0XHQ8aDYgc3R5bGU9e3sgY29sb3I6ICcjZmZmJywgbWFyZ2luOiAwLCBmb250V2VpZ2h0OiA1MDAgfX0+0KbQstC10YIg0LLRi9Cx0YDQsNC90L3QvtCz0L48L2g2PlxuXHRcdFx0XHQ8Q29sb3JQaWNrZXJcblx0XHRcdFx0XHRjb2xvcj17Y29uZmlnLnNlbGVjdGVkQ29sb3IgfHwgJ3JnYmEoIDE0MiwgMjUzLCAxNDIsIDI1NSApJ31cblx0XHRcdFx0XHRvbkNoYW5nZT17b25Db2xvckNoYW5nZX1cblx0XHRcdFx0XHR3aWR0aD17MzB9XG5cdFx0XHRcdFx0cGxhY2VtZW50PSdsZWZ0J1xuXHRcdFx0XHQvPlxuXHRcdFx0PC9kaXY+XG5cdFx0PC9kaXY+XG5cdClcbn1cblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=