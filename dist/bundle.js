/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/modal.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/modal.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* Test buttons styling - remove this section when integrating */
.test-buttons {
    padding: 20px;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    background: #f0f0f0;
    margin: 20px;
    border-radius: 8px;
}

.test-buttons button {
    padding: 8px 16px;
    border: 1px solid #ccc;
    border-radius: 4px;
    background: white;
    cursor: pointer;
}

.test-buttons button:hover {
    background: #f5f5f5;
}

/* Main Modal Styles */
.xfinity-modal-overlay-test {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.xfinity-modal-test {
    background: white;
    border-radius: 12px;
    max-width: 1095px;
    width: 100%;
    position: relative;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    max-height: 90vh;
    overflow-y: auto;
}

.xfinity-modal-header {
    padding: 32px 32px 24px 32px;
    text-align: center;
    position: relative;
}

.xfinity-close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    background: none;
    border: none;
    font-size: 24px;
    color: #666;
    cursor: pointer;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.2s;
}

.xfinity-close-btn:hover {
    background-color: #f5f5f5;
}

.xfinity-modal-title {
    font-size: 20px;
    font-weight: 700;
    color: #333;
    line-height: 1.3;
    margin-bottom: 0;
    max-width: 420px;
    margin-left: auto;
    margin-right: auto;
}

.xfinity-modal-body {
    padding: 2rem;
    background:#f4f3f3;
    margin: 2rem 4rem;
    border-radius: 11px;
}

.xfinity-subtitle {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin-bottom: 28px;
    line-height: 1.4;
}

.xfinity-features {
    display: flex;
}

.xfinity-feature {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    text-align: left;
}

.xfinity-feature-icon {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    background: #f8f9fa;
    border-radius: 8px;
    margin-top: 3px;
}

.xfinity-feature-icon svg {
    width: 20px;
    height: 20px;
    color: #555;
}

.xfinity-feature-content {
    flex: 1;
    min-width: 0;
}

.xfinity-feature-title {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 6px;
    line-height: 1.3;
}

.xfinity-feature-description {
    font-size: 12px;
    color: #666;
    line-height: 1.4;
    margin: 0;
}

.xfinity-modal-actions {
    padding: 0 32px 32px 32px;
    display: flex;
    flex-direction: column;
    align-items:center;
    gap: 12px;
}

.xfinity-btn-primary {
    background: #7B2CBF;
    color: white;
    border: none;
    padding: 14px 24px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    line-height: 1.4;
}

.xfinity-btn-primary:hover {
    background: #6A1B9A;
}

.xfinity-btn-secondary {
    background: none;
    color: #7B2CBF;
    border: none;
    padding: 14px 24px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    line-height: 1.4;
}

.xfinity-btn-secondary:hover {
    background: #f8f5ff;
}

.xfinity-disclaimer {
    padding: 0 32px 24px 32px;
    text-align: center;
    font-size: 11px;
    color: #888;
    line-height: 1.4;
}

/* Mobile Responsive Styles */
@media (max-width: 640px) {
    .xfinity-modal-overlay-test {
        padding: 16px;
        align-items: flex-start;
        padding-top: 40px;
    }

    .xfinity-modal-test {
        max-width: 100%;
        width: 100%;
        max-height: calc(100vh - 80px);
    }

    .xfinity-modal-header {
        padding: 24px 24px 20px 24px;
    }

    .xfinity-modal-body {
        padding: 0 24px 20px 24px;
    }

    .xfinity-modal-actions {
        padding: 0 24px 24px 24px;
    }

    .xfinity-disclaimer {
        padding: 0 24px 20px 24px;
    }

    .xfinity-modal-title {
        font-size: 18px;
        line-height: 1.3;
    }

    .xfinity-subtitle {
        font-size: 15px;
        margin-bottom: 24px;
    }

    .xfinity-features {
        gap: 20px;
        margin-bottom: 24px;
    }

    .xfinity-feature {
        gap: 14px;
    }

    .xfinity-feature-icon {
        width: 36px;
        height: 36px;
    }

    .xfinity-feature-icon svg {
        width: 18px;
        height: 18px;
    }

    .xfinity-feature-title {
        font-size: 15px;
        margin-bottom: 4px;
    }

    .xfinity-feature-description {
        font-size: 13px;
    }

    .xfinity-btn-primary,
    .xfinity-btn-secondary {
        padding: 12px 20px;
        font-size: 14px;
    }

    .xfinity-disclaimer {
        font-size: 10px;
    }
}

/* Extra small screens */
@media (max-width: 480px) {
    .xfinity-modal-overlay-test {
        padding: 12px;
        padding-top: 30px;
    }

    .xfinity-modal-test {
        max-height: calc(100vh - 60px);
    }

    .xfinity-modal-header {
        padding: 20px 20px 16px 20px;
    }

    .xfinity-modal-body {
        padding: 0 20px 16px 20px;
    }

    .xfinity-modal-actions {
        padding: 0 20px 20px 20px;
    }

    .xfinity-disclaimer {
        padding: 0 20px 16px 20px;
    }

    .xfinity-modal-title {
        font-size: 17px;
    }

    .xfinity-subtitle {
        font-size: 14px;
        margin-bottom: 20px;
    }

    .xfinity-features {
        gap: 18px;
        margin-bottom: 20px;
    }

    .xfinity-feature {
        gap: 12px;
    }

    .xfinity-feature-icon {
        width: 32px;
        height: 32px;
    }

    .xfinity-feature-icon svg {
        width: 16px;
        height: 16px;
    }

    .xfinity-feature-title {
        font-size: 14px;
    }

    .xfinity-feature-description {
        font-size: 12px;
    }
}`, "",{"version":3,"sources":["webpack://./src/modal.css"],"names":[],"mappings":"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","sourcesContent":["/* Test buttons styling - remove this section when integrating */\n.test-buttons {\n    padding: 20px;\n    display: flex;\n    gap: 10px;\n    flex-wrap: wrap;\n    background: #f0f0f0;\n    margin: 20px;\n    border-radius: 8px;\n}\n\n.test-buttons button {\n    padding: 8px 16px;\n    border: 1px solid #ccc;\n    border-radius: 4px;\n    background: white;\n    cursor: pointer;\n}\n\n.test-buttons button:hover {\n    background: #f5f5f5;\n}\n\n/* Main Modal Styles */\n.xfinity-modal-overlay-test {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background-color: rgba(0, 0, 0, 0.5);\n    display: none;\n    justify-content: center;\n    align-items: center;\n    z-index: 10000;\n    padding: 20px;\n    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;\n}\n\n.xfinity-modal-test {\n    background: white;\n    border-radius: 12px;\n    max-width: 1095px;\n    width: 100%;\n    position: relative;\n    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);\n    overflow: hidden;\n    max-height: 90vh;\n    overflow-y: auto;\n}\n\n.xfinity-modal-header {\n    padding: 32px 32px 24px 32px;\n    text-align: center;\n    position: relative;\n}\n\n.xfinity-close-btn {\n    position: absolute;\n    top: 16px;\n    right: 16px;\n    background: none;\n    border: none;\n    font-size: 24px;\n    color: #666;\n    cursor: pointer;\n    width: 32px;\n    height: 32px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 50%;\n    transition: background-color 0.2s;\n}\n\n.xfinity-close-btn:hover {\n    background-color: #f5f5f5;\n}\n\n.xfinity-modal-title {\n    font-size: 20px;\n    font-weight: 700;\n    color: #333;\n    line-height: 1.3;\n    margin-bottom: 0;\n    max-width: 420px;\n    margin-left: auto;\n    margin-right: auto;\n}\n\n.xfinity-modal-body {\n    padding: 2rem;\n    background:#f4f3f3;\n    margin: 2rem 4rem;\n    border-radius: 11px;\n}\n\n.xfinity-subtitle {\n    font-size: 18px;\n    font-weight: 700;\n    color: #333;\n    text-align: center;\n    margin-bottom: 28px;\n    line-height: 1.4;\n}\n\n.xfinity-features {\n    display: flex;\n}\n\n.xfinity-feature {\n    display: flex;\n    align-items: flex-start;\n    gap: 7px;\n    text-align: left;\n}\n\n.xfinity-feature-icon {\n    width: 20px;\n    height: 20px;\n    flex-shrink: 0;\n    display: flex;\n    justify-content: center;\n    background: #f8f9fa;\n    border-radius: 8px;\n    margin-top: 3px;\n}\n\n.xfinity-feature-icon svg {\n    width: 20px;\n    height: 20px;\n    color: #555;\n}\n\n.xfinity-feature-content {\n    flex: 1;\n    min-width: 0;\n}\n\n.xfinity-feature-title {\n    font-size: 14px;\n    font-weight: 600;\n    color: #333;\n    margin-bottom: 6px;\n    line-height: 1.3;\n}\n\n.xfinity-feature-description {\n    font-size: 12px;\n    color: #666;\n    line-height: 1.4;\n    margin: 0;\n}\n\n.xfinity-modal-actions {\n    padding: 0 32px 32px 32px;\n    display: flex;\n    flex-direction: column;\n    align-items:center;\n    gap: 12px;\n}\n\n.xfinity-btn-primary {\n    background: #7B2CBF;\n    color: white;\n    border: none;\n    padding: 14px 24px;\n    border-radius: 8px;\n    font-size: 15px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: background-color 0.2s;\n    line-height: 1.4;\n}\n\n.xfinity-btn-primary:hover {\n    background: #6A1B9A;\n}\n\n.xfinity-btn-secondary {\n    background: none;\n    color: #7B2CBF;\n    border: none;\n    padding: 14px 24px;\n    border-radius: 8px;\n    font-size: 15px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: background-color 0.2s;\n    line-height: 1.4;\n}\n\n.xfinity-btn-secondary:hover {\n    background: #f8f5ff;\n}\n\n.xfinity-disclaimer {\n    padding: 0 32px 24px 32px;\n    text-align: center;\n    font-size: 11px;\n    color: #888;\n    line-height: 1.4;\n}\n\n/* Mobile Responsive Styles */\n@media (max-width: 640px) {\n    .xfinity-modal-overlay-test {\n        padding: 16px;\n        align-items: flex-start;\n        padding-top: 40px;\n    }\n\n    .xfinity-modal-test {\n        max-width: 100%;\n        width: 100%;\n        max-height: calc(100vh - 80px);\n    }\n\n    .xfinity-modal-header {\n        padding: 24px 24px 20px 24px;\n    }\n\n    .xfinity-modal-body {\n        padding: 0 24px 20px 24px;\n    }\n\n    .xfinity-modal-actions {\n        padding: 0 24px 24px 24px;\n    }\n\n    .xfinity-disclaimer {\n        padding: 0 24px 20px 24px;\n    }\n\n    .xfinity-modal-title {\n        font-size: 18px;\n        line-height: 1.3;\n    }\n\n    .xfinity-subtitle {\n        font-size: 15px;\n        margin-bottom: 24px;\n    }\n\n    .xfinity-features {\n        gap: 20px;\n        margin-bottom: 24px;\n    }\n\n    .xfinity-feature {\n        gap: 14px;\n    }\n\n    .xfinity-feature-icon {\n        width: 36px;\n        height: 36px;\n    }\n\n    .xfinity-feature-icon svg {\n        width: 18px;\n        height: 18px;\n    }\n\n    .xfinity-feature-title {\n        font-size: 15px;\n        margin-bottom: 4px;\n    }\n\n    .xfinity-feature-description {\n        font-size: 13px;\n    }\n\n    .xfinity-btn-primary,\n    .xfinity-btn-secondary {\n        padding: 12px 20px;\n        font-size: 14px;\n    }\n\n    .xfinity-disclaimer {\n        font-size: 10px;\n    }\n}\n\n/* Extra small screens */\n@media (max-width: 480px) {\n    .xfinity-modal-overlay-test {\n        padding: 12px;\n        padding-top: 30px;\n    }\n\n    .xfinity-modal-test {\n        max-height: calc(100vh - 60px);\n    }\n\n    .xfinity-modal-header {\n        padding: 20px 20px 16px 20px;\n    }\n\n    .xfinity-modal-body {\n        padding: 0 20px 16px 20px;\n    }\n\n    .xfinity-modal-actions {\n        padding: 0 20px 20px 20px;\n    }\n\n    .xfinity-disclaimer {\n        padding: 0 20px 16px 20px;\n    }\n\n    .xfinity-modal-title {\n        font-size: 17px;\n    }\n\n    .xfinity-subtitle {\n        font-size: 14px;\n        margin-bottom: 20px;\n    }\n\n    .xfinity-features {\n        gap: 18px;\n        margin-bottom: 20px;\n    }\n\n    .xfinity-feature {\n        gap: 12px;\n    }\n\n    .xfinity-feature-icon {\n        width: 32px;\n        height: 32px;\n    }\n\n    .xfinity-feature-icon svg {\n        width: 16px;\n        height: 16px;\n    }\n\n    .xfinity-feature-title {\n        font-size: 14px;\n    }\n\n    .xfinity-feature-description {\n        font-size: 12px;\n    }\n}"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
/***/ ((module) => {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./src/modal.css":
/*!***********************!*\
  !*** ./src/modal.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./modal.css */ "./node_modules/css-loader/dist/cjs.js!./src/modal.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ })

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
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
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
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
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
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/modal.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modal_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modal.css */ "./src/modal.css");

window.Flickerlessly = window.Flickerlessly || {}, function (t) { 
    "use strict"; 
    var i = function (t, n, a, o) { 
        var i = "atNodeInserted" + t, r = [], e = ["", "-moz-", "-webkit-", "-ms-", "-o-"]; 
        e.forEach(function (t, e) { 
            r.push("@" + t + "keyframes " + i + " {from {opacity:0.99} to {opacity:1}}") 
        }), r.push(n + "{"), e.forEach(function (t, e) { 
            r.push(t + "animation-duration:0.001s;" + t + "animation-name:" + i + ";") 
        }), r.push("}"); 
        var s = document.getElementsByTagName("head")[0]; 
        if (s) { 
            var c = document.createElement("style"); 
            c.setAttribute("type", "text/css"), c.styleSheet ? c.styleSheet.cssText = r.join("\n") : c.appendChild(document.createTextNode(r.join("\n"))), s.insertBefore(c, s.firstChild) 
        } 
        var l = function (t) { 
            if (t.animationName === i && "object" == typeof t.target) { 
                var e = !0 === o || !1 === o && null === t.target.getAttribute("data-flk-success"); 
                u("('" + n + "') ready! Execute: " + e, t.target), "function" == typeof a && e ? (t.target.setAttribute("data-flk-success", i), a(t.target, u)) : u("Won't Callback", e, a) 
            } 
        };
        ["animationstart", "MSAnimationStart", "webkitAnimationStart"].forEach(function (t, e) { 
            document.addEventListener(t, l, !1) 
        }) 
    }, 
    u = function () { 
        Array.prototype.unshift.call(arguments, "FLK:"), console.info.apply(this, arguments) 
    }, 
    r = Math.floor(1e3 * Math.random() + 1); 
    t.onReady = function () { 
        for (var t = 0; t < arguments.length; t++) { 
            var e = arguments[t], n = e.selector, a = e.success || null, o = e.persist || !1; 
            i(r++, n, a, o) 
        } 
    } 
}(Flickerlessly); 

Flickerlessly.onReady(
    {
        selector: 'prism-button[data-testid="footer-button"] button[aria-label="Add to plan"], button[aria-label="Add to plan"], [data-testid="footer-button"] button, prism-button[data-testid="footer-button"] button',
        persist: true,
        success: function (el, log) {
            try {
                log('Add to Plan button detected, initializing Xfinity Modal...');
                initializeXfinityModal();
            } catch (e) {
                console.log('Xfinity Modal Error:', e);
            }
        }
    },
    {
        selector: 'button[data-testid="multi-fcc-line-toggles-sub-button"], [data-testid="multi-fcc-line-toggles-sub-button"], button[data-component-id="minus-icon"]',
        persist: true,
        success: function (el, log) {
            try {
                log('Decrease button detected, attaching listener...');
                attachDecreaseListener(el);
            } catch (e) {
                console.log('Decrease button listener error:', e);
            }
        }
    },
    // Watch for pb-unlimited minus button
    {
        selector: 'button[data-testid="pb-unlimited-sub-button"]',
        persist: true,
        success: function (el, log) {
            try {
                log('PB Unlimited minus button detected, attaching listener...');
                attachPBUnlimitedListener(el);
            } catch (e) {
                console.log('PB Unlimited listener error:', e);
            }
        }
    }
);

// Main Xfinity Modal functionality
function initializeXfinityModal() {
    console.log('XFINITY MODAL: Initializing...');
    
    // Global variables
    let modalVisible = false;
    let mobileLineQuantity = 1;
    
    // Enhanced logging function
    function logWithPrefix(message, ...args) {
        console.log(`XFINITY MODAL: ${message}`, ...args);
    }
    
    // Show modal
    function showModal() {
        logWithPrefix('SHOWING MODAL');
        const modal = document.getElementById('xfinityModalOverlayTest');
        if (modal) {
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modalVisible = true;
            document.body.style.overflow = 'hidden';
            logWithPrefix('Modal displayed successfully');
        } else {
            logWithPrefix('Modal overlay not found');
        }
    }
    
    // Close modal
    function closeModal() {
        logWithPrefix('CLOSING MODAL');
        const modal = document.getElementById('xfinityModalOverlayTest');
        if (modal) {
            modal.style.display = 'none';
            modalVisible = false;
            document.body.style.overflow = 'auto';
            logWithPrefix('Modal closed successfully');
        } else {
            logWithPrefix('Modal overlay not found for closing');
        }
    }
    
    // Add mobile line action
    function addMobileLine() {
        logWithPrefix('📱 ADD MOBILE LINE CLICKED');
        closeModal();
        
        const mobileDrawerTrigger = document.querySelector('[data-testid="MOBILE-lob-drawer-trigger"]');
        if (mobileDrawerTrigger) {
            mobileDrawerTrigger.click();
            logWithPrefix(' Mobile drawer triggered');
        } else {
            logWithPrefix('Mobile drawer trigger not found');
        }
    }
    
    // Continue internet only
    function continueInternetOnly() {
        logWithPrefix(' CONTINUE INTERNET ONLY CLICKED');
        closeModal();
    }
    
    // Check mobile line quantity
    function checkMobileLineQuantity() {
        logWithPrefix('Checking mobile line quantity...');
        
        // Multiple selectors to try
        const selectors = [
            'button[data-testid="multi-fcc-line-toggles-sub-button"] span.sr-only',
            'button[data-testid="multi-fcc-line-toggles-sub-button"] span[class*="sr-only"]',
            'button[data-testid="multi-fcc-line-toggles-sub-button"] span[aria-hidden="true"]'
        ];
        
        for (let selector of selectors) {
            const mobileLineSpan = document.querySelector(selector);
            if (mobileLineSpan) {
                const text = mobileLineSpan.textContent || mobileLineSpan.innerText;
                logWithPrefix(`Found quantity text: "${text}"`);
                
                const match = text.match(/Decrease\s+(\d+)\s+mobile line/);
                if (match) {
                    mobileLineQuantity = parseInt(match[1]);
                    logWithPrefix(`Mobile line quantity detected: ${mobileLineQuantity}`);
                    return mobileLineQuantity;
                }
            }
        }
        
        logWithPrefix(`Could not detect quantity, using current: ${mobileLineQuantity}`);
        return mobileLineQuantity;
    }
    
    // Close existing modal if open
    function closeExistingModal() {
        logWithPrefix('Checking for existing modal to close...');
        
        // Multiple selectors to try for the close button
        const closeButtonSelectors = [
            'button[data-testid="close-modal"]',
            'button[aria-label="clickable close modal"]',
            'prism-icon[name="close"] button',
            '.ReactModal__Content button[aria-label*="close"]',
            '.ReactModal__Content prism-icon[name="close"]'
        ];
        
        for (let selector of closeButtonSelectors) {
            const closeButton = document.querySelector(selector);
            if (closeButton) {
                logWithPrefix(`Found existing modal close button with selector: ${selector}`);
                closeButton.click();
                logWithPrefix('Existing modal closed');
                return true;
            }
        }
        
        // Try to find and close modal by overlay click
        const modalOverlays = [
            '.ReactModal__Overlay',
            '[data-testid="multiFccModal"]',
            '[role="dialog"]'
        ];
        
        for (let selector of modalOverlays) {
            const overlay = document.querySelector(selector);
            if (overlay && overlay.style.display !== 'none') {
                logWithPrefix(`Found existing modal overlay with selector: ${selector}`);
                // Try to find close button within the modal
                const internalCloseBtn = overlay.querySelector('button[aria-label*="close"], prism-icon[name="close"], [data-testid="close-modal"]');
                if (internalCloseBtn) {
                    internalCloseBtn.click();
                    logWithPrefix('Closed existing modal using internal close button');
                    return true;
                }
            }
        }
        
        logWithPrefix('No existing modal found to close');
        return false;
    }

    // Handle Add to Plan button click
    function handleAddToPlanClick(event) {
        logWithPrefix('ADD TO PLAN BUTTON CLICKED');
        
        const currentQuantity = checkMobileLineQuantity();
        logWithPrefix(`Current mobile line quantity: ${currentQuantity}`);
        
        if (currentQuantity === 0) {
            logWithPrefix('QUANTITY IS 0 - PREVENTING DEFAULT AND SHOWING MODAL');
            event.preventDefault();
            event.stopPropagation();
            
            // Close any existing modal first
            closeExistingModal();
            
            // Small delay to ensure existing modal is closed before showing new one
            setTimeout(() => {
                showModal();
            }, 100);
            
            return false;
        } else {
            logWithPrefix(`Quantity is ${currentQuantity} - allowing normal behavior`);
        }
        
        return true;
    }
    
    // Attach event listeners to Add to Plan button
    function attachAddToPlanListener() {
        const addToPlanSelectors = [
            'prism-button[data-testid="footer-button"] button[aria-label="Add to plan"]',
            'button[aria-label="Add to plan"]',
            '[data-testid="footer-button"] button',
            'prism-button[data-testid="footer-button"] button'
        ];
        
        let addToPlanButton = null;
        for (let selector of addToPlanSelectors) {
            addToPlanButton = document.querySelector(selector);
            if (addToPlanButton) {
                logWithPrefix(`Found Add to Plan button with selector: ${selector}`);
                break;
            }
        }
        
        if (addToPlanButton && !addToPlanButton.hasAttribute('data-xfinity-listener')) {
            addToPlanButton.addEventListener('click', handleAddToPlanClick, true);
            addToPlanButton.setAttribute('data-xfinity-listener', 'true');
            logWithPrefix('Add to Plan button listener attached');
        }
    }
    
    // Global event listeners
    function attachGlobalListeners() {
        // Click outside to close
        document.addEventListener('click', (e) => {
            const modal = document.getElementById('xfinityModalTest');
            const overlay = document.getElementById('xfinityModalOverlayTest');
            
            if (modalVisible && e.target === overlay && modal && !modal.contains(e.target)) {
                logWithPrefix('Clicked outside modal - closing');
                closeModal();
            }
        });
        
        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalVisible) {
                logWithPrefix('Escape key pressed - closing modal');
                closeModal();
            }
        });
        
        logWithPrefix('Global event listeners attached');
    }
    
    // Expose global functions
    window.showXfinityModal = showModal;
    window.closeXfinityModal = closeModal;
    window.addMobileLineXfinity = addMobileLine;
    window.continueInternetOnlyXfinity = continueInternetOnly;
    window.checkXfinityQuantity = checkMobileLineQuantity;
    
    // Initialize
    attachGlobalListeners();
    attachAddToPlanListener();
    checkMobileLineQuantity();
    
    logWithPrefix('XFINITY MODAL INITIALIZATION COMPLETE');
}

// Separate function for decrease button listener
function attachDecreaseListener(decreaseButton) {
    if (decreaseButton && !decreaseButton.hasAttribute('data-xfinity-listener')) {
        decreaseButton.addEventListener('click', function handleDecreaseClick(event) {
            console.log('XFINITY MODAL: DECREASE BUTTON CLICKED');
            
            // Check quantity after a delay to allow DOM update
            setTimeout(() => {
                const selectors = [
                    'button[data-testid="multi-fcc-line-toggles-sub-button"] span.sr-only',
                    'button[data-testid="multi-fcc-line-toggles-sub-button"] span[class*="sr-only"]',
                    'button[data-testid="multi-fcc-line-toggles-sub-button"] span[aria-hidden="true"]'
                ];
                
                for (let selector of selectors) {
                    const mobileLineSpan = document.querySelector(selector);
                    if (mobileLineSpan) {
                        const text = mobileLineSpan.textContent || mobileLineSpan.innerText;
                        const match = text.match(/Decrease\s+(\d+)\s+mobile line/);
                        if (match) {
                            const afterQuantity = parseInt(match[1]);
                            console.log(`XFINITY MODAL: Quantity after decrease: ${afterQuantity}`);
                            
                            if (afterQuantity === 0) {
                                console.log('XFINITY MODAL: 🚨 QUANTITY REACHED 0! Next Add to Plan click will show modal.');
                            }
                            break;
                        }
                    }
                }
            }, 200);
        }, true);
        
        decreaseButton.setAttribute('data-xfinity-listener', 'true');
        console.log('XFINITY MODAL: Decrease button listener attached');
    }
}

// Separate function for pb-unlimited listener
function attachPBUnlimitedListener(minusBtn) {
    if (minusBtn && !minusBtn.hasAttribute('data-modal-listener-attached')) {
        minusBtn.setAttribute('data-modal-listener-attached', 'true');

        minusBtn.addEventListener('click', function (e) {
            // Navigate to quantity span: button → parent → quantity span (next sibling)
            const parentDiv = minusBtn.parentElement;
            if (!parentDiv) return;

            const qtySpan = parentDiv.querySelector('span:not([aria-hidden])'); // Find visible quantity span

            if (!qtySpan) return;

            const qty = parseInt(qtySpan.textContent.trim(), 10);
            if (isNaN(qty)) return;

            if (qty === 1) {
                // After this click, it will become 0
                e.preventDefault();
                e.stopPropagation();

                console.log('XFINITY MODAL: Quantity will be 0 — opening modal');
                setTimeout(() => {
                    if (window.showXfinityModal) {
                        window.showXfinityModal();
                    }
                }, 100); 
            }
        }, true);
        
        console.log('XFINITY MODAL: PB Unlimited minus button listener attached');
    }
}
})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map