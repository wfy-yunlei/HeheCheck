(this["webpackJsonp"] = this["webpackJsonp"] || []).push([["app-service"],[
/* 0 */
/*!**********************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/main.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 2));\n__webpack_require__(/*! uni-pages */ 6);\n__webpack_require__(/*! @dcloudio/uni-stat/dist/uni-stat-public.es.js */ 37);\nvar _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 63));\nvar _App = _interopRequireDefault(__webpack_require__(/*! ./App */ 64));\nfunction ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }\nfunction _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }\n_vue.default.config.productionTip = false;\n_App.default.mpType = 'app';\nvar app = new _vue.default(_objectSpread({}, _App.default));\napp.$mount();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vbWFpbi5qcyJdLCJuYW1lcyI6WyJWdWUiLCJjb25maWciLCJwcm9kdWN0aW9uVGlwIiwiQXBwIiwibXBUeXBlIiwiYXBwIiwiJG1vdW50Il0sIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFBbUI7QUFBdUQ7QUFDMUU7QUFBdUI7QUFBQTtBQUV2QkEsWUFBRyxDQUFDQyxNQUFNLENBQUNDLGFBQWEsR0FBRyxLQUFLO0FBQ2hDQyxZQUFHLENBQUNDLE1BQU0sR0FBRyxLQUFLO0FBRWxCLElBQU1DLEdBQUcsR0FBRyxJQUFJTCxZQUFHLG1CQUNkRyxZQUFHLEVBQ047QUFDRkUsR0FBRyxDQUFDQyxNQUFNLEVBQUUiLCJmaWxlIjoiMC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAndW5pLXBhZ2VzJztpbXBvcnQgJ0BkY2xvdWRpby91bmktc3RhdC9kaXN0L3VuaS1zdGF0LXB1YmxpYy5lcy5qcyc7aW1wb3J0IFZ1ZSBmcm9tICd2dWUnXG5pbXBvcnQgQXBwIGZyb20gJy4vQXBwJ1xuXG5WdWUuY29uZmlnLnByb2R1Y3Rpb25UaXAgPSBmYWxzZVxuQXBwLm1wVHlwZSA9ICdhcHAnXG5cbmNvbnN0IGFwcCA9IG5ldyBWdWUoe1xuICAuLi5BcHBcbn0pXG5hcHAuJG1vdW50KCkiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///0\n");

/***/ }),
/* 1 */
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/interopRequireDefault.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    "default": obj
  };
}
module.exports = _interopRequireDefault, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 2 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/defineProperty.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ 3);
function _defineProperty(obj, key, value) {
  key = toPropertyKey(key);
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }
  return obj;
}
module.exports = _defineProperty, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 3 */
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toPropertyKey.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
var toPrimitive = __webpack_require__(/*! ./toPrimitive.js */ 5);
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
module.exports = toPropertyKey, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 4 */
/*!*******************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/typeof.js ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(o) {
  "@babel/helpers - typeof";

  return (module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports), _typeof(o);
}
module.exports = _typeof, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 5 */
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toPrimitive.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
module.exports = toPrimitive, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 6 */
/*!*************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages.json ***!
  \*************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

if (typeof Promise !== 'undefined' && !Promise.prototype.finally) {
  Promise.prototype.finally = function (callback) {
    var promise = this.constructor;
    return this.then(function (value) {
      return promise.resolve(callback()).then(function () {
        return value;
      });
    }, function (reason) {
      return promise.resolve(callback()).then(function () {
        throw reason;
      });
    });
  };
}
if (typeof uni !== 'undefined' && uni && uni.requireGlobal) {
  var global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
if (uni.restoreGlobal) {
  uni.restoreGlobal(weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
__definePage('pages/index/index', function () {
  return Vue.extend(__webpack_require__(/*! pages/index/index.vue?mpType=page */ 7).default);
});
__definePage('pages/tasks/tasks', function () {
  return Vue.extend(__webpack_require__(/*! pages/tasks/tasks.vue?mpType=page */ 22).default);
});
__definePage('pages/rewards/rewards', function () {
  return Vue.extend(__webpack_require__(/*! pages/rewards/rewards.vue?mpType=page */ 27).default);
});
__definePage('pages/profile/profile', function () {
  return Vue.extend(__webpack_require__(/*! pages/profile/profile.vue?mpType=page */ 32).default);
});

/***/ }),
/* 7 */
/*!************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/index/index.vue?mpType=page ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=2be84a3c&scoped=true&mpType=page */ 8);\n/* harmony import */ var _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&lang=js&mpType=page */ 17);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 16);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  \"2be84a3c\",\n  null,\n  false,\n  _index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/index/index.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBeUk7QUFDekk7QUFDb0U7QUFDTDs7O0FBRy9EO0FBQ3lNO0FBQ3pNLGdCQUFnQixpTkFBVTtBQUMxQixFQUFFLHNGQUFNO0FBQ1IsRUFBRSx1R0FBTTtBQUNSLEVBQUUsZ0hBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsMkdBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiNy5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzIH0gZnJvbSBcIi4vaW5kZXgudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTJiZTg0YTNjJnNjb3BlZD10cnVlJm1wVHlwZT1wYWdlXCJcbnZhciByZW5kZXJqc1xuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9pbmRleC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIlxuZXhwb3J0ICogZnJvbSBcIi4vaW5kZXgudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCJcblxuXG4vKiBub3JtYWxpemUgY29tcG9uZW50ICovXG5pbXBvcnQgbm9ybWFsaXplciBmcm9tIFwiIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXHJ1bnRpbWVcXFxcY29tcG9uZW50Tm9ybWFsaXplci5qc1wiXG52YXIgY29tcG9uZW50ID0gbm9ybWFsaXplcihcbiAgc2NyaXB0LFxuICByZW5kZXIsXG4gIHN0YXRpY1JlbmRlckZucyxcbiAgZmFsc2UsXG4gIG51bGwsXG4gIFwiMmJlODRhM2NcIixcbiAgbnVsbCxcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwicGFnZXMvaW5kZXgvaW5kZXgudnVlXCJcbmV4cG9ydCBkZWZhdWx0IGNvbXBvbmVudC5leHBvcnRzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///7\n");

/***/ }),
/* 8 */
/*!******************************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/index/index.vue?vue&type=template&id=2be84a3c&scoped=true&mpType=page ***!
  \******************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./index.vue?vue&type=template&id=2be84a3c&scoped=true&mpType=page */ 9);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 9 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/index/index.vue?vue&type=template&id=2be84a3c&scoped=true&mpType=page ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    parentGate: __webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10).default,
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "root"), attrs: { _i: 0 } },
    [
      _c(
        "view",
        {
          staticClass: _vm._$s(1, "sc", "notice-stack"),
          style: _vm._$s(1, "s", _vm.themeStyle),
          attrs: { _i: 1 },
        },
        _vm._l(
          _vm._$s(2, "f", { forItems: _vm.notices }),
          function (item, $10, $20, $30) {
            return _c(
              "view",
              {
                key: _vm._$s(2, "f", { forIndex: $20, key: item.id }),
                staticClass: _vm._$s("2-" + $30, "sc", "notice-item"),
                attrs: { _i: "2-" + $30 },
                on: {
                  click: function ($event) {
                    return _vm.removeNotice(item.id)
                  },
                },
              },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s("3-" + $30, "sc", "notice-icon"),
                    attrs: { _i: "3-" + $30 },
                  },
                  [_vm._v(_vm._$s("3-" + $30, "t0-0", _vm._s(item.icon)))]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s("4-" + $30, "sc", "notice-main"),
                    attrs: { _i: "4-" + $30 },
                  },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s("5-" + $30, "sc", "notice-title"),
                        attrs: { _i: "5-" + $30 },
                      },
                      [_vm._v(_vm._$s("5-" + $30, "t0-0", _vm._s(item.title)))]
                    ),
                    _vm._$s("6-" + $30, "i", item.desc)
                      ? _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "6-" + $30,
                              "sc",
                              "notice-desc"
                            ),
                            attrs: { _i: "6-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s("6-" + $30, "t0-0", _vm._s(item.desc))
                            ),
                          ]
                        )
                      : _vm._e(),
                  ]
                ),
                _c("view", {
                  staticClass: _vm._$s("7-" + $30, "sc", "notice-close"),
                  attrs: { _i: "7-" + $30 },
                }),
              ]
            )
          }
        ),
        0
      ),
      _c(
        "view",
        {
          staticClass: _vm._$s(8, "sc", "page"),
          style: _vm._$s(8, "s", _vm.themeStyle),
          attrs: { _i: 8 },
        },
        [
          _vm._$s(9, "i", _vm.reminderNotice)
            ? _c(
                "view",
                {
                  staticClass: _vm._$s(9, "sc", "reminder-banner"),
                  attrs: { _i: 9 },
                  on: { click: _vm.dismissReminder },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(10, "sc", "reminder-text"),
                      attrs: { _i: 10 },
                    },
                    [_vm._v(_vm._$s(10, "t0-0", _vm._s(_vm.reminderNotice)))]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(11, "sc", "reminder-close"),
                    attrs: { _i: 11 },
                  }),
                ]
              )
            : _vm._e(),
          _c(
            "view",
            { staticClass: _vm._$s(12, "sc", "hero"), attrs: { _i: 12 } },
            [
              _c("view", {
                staticClass: _vm._$s(13, "sc", "hero-title"),
                attrs: { _i: 13 },
              }),
              _c("view", {
                staticClass: _vm._$s(14, "sc", "hero-sub"),
                attrs: { _i: 14 },
              }),
              _c(
                "view",
                {
                  class: _vm._$s(15, "c", [
                    "star-panel",
                    _vm.panelCatching ? "catching" : "",
                  ]),
                  attrs: { _i: 15 },
                  on: { click: _vm.goProfile },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(16, "sc", "star-badge"),
                    attrs: { _i: 16 },
                  }),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(17, "sc", "star-text"),
                      attrs: { _i: 17 },
                    },
                    [
                      _c(
                        "view",
                        {
                          class: _vm._$s(18, "c", [
                            "star-num",
                            _vm.numberBumping ? "bumping" : "",
                          ]),
                          attrs: { _i: 18 },
                        },
                        [_vm._v(_vm._$s(18, "t0-0", _vm._s(_vm.displayStars)))]
                      ),
                      _c("view", {
                        staticClass: _vm._$s(19, "sc", "star-label"),
                        attrs: { _i: 19 },
                      }),
                    ]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(20, "sc", "star-link"),
                    attrs: { _i: 20 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(21, "sc", "progress-block"),
                  attrs: { _i: 21 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(22, "sc", "progress-head"),
                      attrs: { _i: 22 },
                    },
                    [
                      _c("text"),
                      _c("text", [
                        _vm._v(
                          _vm._$s(24, "t0-0", _vm._s(_vm.doneCount)) +
                            _vm._$s(24, "t0-1", _vm._s(_vm.tasks.length))
                        ),
                      ]),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(25, "sc", "progress-track"),
                      attrs: { _i: 25 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(26, "sc", "progress-fill"),
                        style: _vm._$s(26, "s", { width: _vm.percent + "%" }),
                        attrs: { _i: 26 },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(27, "sc", "section"), attrs: { _i: 27 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(28, "sc", "section-head"),
                  attrs: { _i: 28 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(29, "sc", "section-title"),
                    attrs: { _i: 29 },
                  }),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(30, "sc", "section-actions"),
                      attrs: { _i: 30 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(31, "sc", "section-action"),
                        attrs: { _i: 31 },
                        on: { click: _vm.openMakeup },
                      }),
                      _c("view", {
                        staticClass: _vm._$s(32, "sc", "section-action"),
                        attrs: { _i: 32 },
                        on: { click: _vm.goTasks },
                      }),
                    ]
                  ),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(33, "sc", "task-list"),
                  attrs: { _i: 33 },
                },
                _vm._l(
                  _vm._$s(34, "f", { forItems: _vm.tasks }),
                  function (item, $11, $21, $31) {
                    return _c(
                      "view",
                      {
                        key: _vm._$s(34, "f", { forIndex: $21, key: item.id }),
                        class: _vm._$s("34-" + $31, "c", [
                          "task-item",
                          "card",
                          item.doneToday ? "is-done" : "",
                        ]),
                        attrs: { _i: "34-" + $31 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "35-" + $31,
                              "sc",
                              "task-icon"
                            ),
                            attrs: { _i: "35-" + $31 },
                          },
                          [
                            _vm._v(
                              _vm._$s("35-" + $31, "t0-0", _vm._s(item.icon))
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "36-" + $31,
                              "sc",
                              "task-main"
                            ),
                            attrs: { _i: "36-" + $31 },
                          },
                          [
                            _c(
                              "view",
                              {
                                staticClass: _vm._$s(
                                  "37-" + $31,
                                  "sc",
                                  "task-name"
                                ),
                                attrs: { _i: "37-" + $31 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(
                                    "37-" + $31,
                                    "t0-0",
                                    _vm._s(item.name)
                                  )
                                ),
                              ]
                            ),
                            _c(
                              "view",
                              {
                                staticClass: _vm._$s(
                                  "38-" + $31,
                                  "sc",
                                  "task-sub"
                                ),
                                attrs: { _i: "38-" + $31 },
                              },
                              [
                                _c(
                                  "text",
                                  {
                                    staticClass: _vm._$s(
                                      "39-" + $31,
                                      "sc",
                                      "star-word"
                                    ),
                                    attrs: { _i: "39-" + $31 },
                                  },
                                  [
                                    _vm._v(
                                      _vm._$s(
                                        "39-" + $31,
                                        "t0-0",
                                        _vm._s(item.stars)
                                      )
                                    ),
                                  ]
                                ),
                              ]
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            class: _vm._$s("40-" + $31, "c", [
                              "check-btn",
                              item.doneToday ? "checked" : "",
                            ]),
                            attrs: {
                              id: _vm._$s(
                                "40-" + $31,
                                "a-id",
                                "check-" + item.id
                              ),
                              "data-id": _vm._$s(
                                "40-" + $31,
                                "a-data-id",
                                item.id
                              ),
                              _i: "40-" + $31,
                            },
                            on: { click: _vm.onCheck },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                "40-" + $31,
                                "t0-0",
                                _vm._s(item.doneToday ? "✓ 已完成" : "打卡")
                              )
                            ),
                          ]
                        ),
                      ]
                    )
                  }
                ),
                0
              ),
              _vm._$s(41, "i", _vm.tasks.length === 0)
                ? _c("view", {
                    staticClass: _vm._$s(41, "sc", "empty card"),
                    attrs: { _i: 41 },
                  })
                : _vm._e(),
            ]
          ),
          _c(
            "view",
            {
              staticClass: _vm._$s(42, "sc", "reward-entry card"),
              attrs: { _i: 42 },
              on: { click: _vm.goRewards },
            },
            [
              _c("view", {
                staticClass: _vm._$s(43, "sc", "reward-entry-icon"),
                attrs: { _i: 43 },
              }),
              _c(
                "view",
                {
                  staticClass: _vm._$s(44, "sc", "reward-entry-main"),
                  attrs: { _i: 44 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(45, "sc", "reward-entry-title"),
                    attrs: { _i: 45 },
                  }),
                  _c("view", {
                    staticClass: _vm._$s(46, "sc", "reward-entry-sub"),
                    attrs: { _i: 46 },
                  }),
                ]
              ),
              _c("view", {
                staticClass: _vm._$s(47, "sc", "reward-entry-arrow"),
                attrs: { _i: 47 },
              }),
            ]
          ),
          _c("view", {
            staticClass: _vm._$s(48, "sc", "footer-tip"),
            attrs: { _i: 48 },
          }),
        ]
      ),
      _vm._$s(49, "i", _vm.flyingStars.length || _vm.burst)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(49, "sc", "star-fly-layer"),
              attrs: { _i: 49 },
            },
            [
              _vm._$s(50, "i", _vm.burst)
                ? _c("view", {
                    staticClass: _vm._$s(50, "sc", "fly-burst"),
                    style: _vm._$s(50, "s", {
                      left: _vm.burst.x + "px",
                      top: _vm.burst.y + "px",
                    }),
                    attrs: { _i: 50 },
                  })
                : _vm._e(),
              _vm._l(
                _vm._$s(51, "f", { forItems: _vm.flyingStars }),
                function (item, $12, $22, $32) {
                  return _c(
                    "view",
                    {
                      key: _vm._$s(51, "f", { forIndex: $22, key: item.id }),
                      class: _vm._$s("51-" + $32, "c", [
                        "fly-particle",
                        "fly-" + item.kind,
                      ]),
                      style: _vm._$s("51-" + $32, "s", {
                        left: item.x + "px",
                        top: item.y + "px",
                        transform:
                          "translate(" +
                          item.dx +
                          "px, " +
                          item.dy +
                          "px) scale(" +
                          item.scale +
                          ") rotate(" +
                          item.rotate +
                          "deg)",
                        opacity: item.opacity,
                      }),
                      attrs: { _i: "51-" + $32 },
                    },
                    [_vm._v(_vm._$s("51-" + $32, "t0-0", _vm._s(item.glyph)))]
                  )
                }
              ),
            ],
            2
          )
        : _vm._e(),
      _vm._$s(52, "i", _vm.showMakeup)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(52, "sc", "mask"),
              style: _vm._$s(52, "s", _vm.themeStyle),
              attrs: { _i: 52 },
              on: { click: _vm.closeMakeup },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(53, "sc", "modal"),
                  attrs: { _i: 53 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(54, "sc", "modal-title"),
                    attrs: { _i: 54 },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(55, "sc", "modal-body"),
                      attrs: { _i: 55 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(56, "sc", "form-label"),
                        attrs: { _i: 56 },
                      }),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(57, "sc", "date-list"),
                          attrs: { _i: 57 },
                        },
                        _vm._l(
                          _vm._$s(58, "f", { forItems: _vm.makeupDates }),
                          function (item, $13, $23, $33) {
                            return _c(
                              "view",
                              {
                                key: _vm._$s(58, "f", {
                                  forIndex: $23,
                                  key: item.date,
                                }),
                                class: _vm._$s("58-" + $33, "c", [
                                  "date-item",
                                  _vm.selectedDate === item.date
                                    ? "active"
                                    : "",
                                ]),
                                attrs: {
                                  "data-date": _vm._$s(
                                    "58-" + $33,
                                    "a-data-date",
                                    item.date
                                  ),
                                  _i: "58-" + $33,
                                },
                                on: { click: _vm.pickDate },
                              },
                              [
                                _vm._v(
                                  _vm._$s(
                                    "58-" + $33,
                                    "t0-0",
                                    _vm._s(item.label)
                                  )
                                ),
                              ]
                            )
                          }
                        ),
                        0
                      ),
                      _c("view", {
                        staticClass: _vm._$s(
                          59,
                          "sc",
                          "form-label makeup-task-label"
                        ),
                        attrs: { _i: 59 },
                      }),
                      _vm._l(
                        _vm._$s(60, "f", { forItems: _vm.makeupTasks }),
                        function (item, $14, $24, $34) {
                          return _c(
                            "view",
                            {
                              key: _vm._$s(60, "f", {
                                forIndex: $24,
                                key: item.id,
                              }),
                              staticClass: _vm._$s(
                                "60-" + $34,
                                "sc",
                                "makeup-task"
                              ),
                              attrs: { _i: "60-" + $34 },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    "61-" + $34,
                                    "sc",
                                    "makeup-icon"
                                  ),
                                  attrs: { _i: "61-" + $34 },
                                },
                                [
                                  _vm._v(
                                    _vm._$s(
                                      "61-" + $34,
                                      "t0-0",
                                      _vm._s(item.icon)
                                    )
                                  ),
                                ]
                              ),
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    "62-" + $34,
                                    "sc",
                                    "makeup-main"
                                  ),
                                  attrs: { _i: "62-" + $34 },
                                },
                                [
                                  _c(
                                    "view",
                                    {
                                      staticClass: _vm._$s(
                                        "63-" + $34,
                                        "sc",
                                        "makeup-name"
                                      ),
                                      attrs: { _i: "63-" + $34 },
                                    },
                                    [
                                      _vm._v(
                                        _vm._$s(
                                          "63-" + $34,
                                          "t0-0",
                                          _vm._s(item.name)
                                        )
                                      ),
                                    ]
                                  ),
                                  _c(
                                    "view",
                                    {
                                      staticClass: _vm._$s(
                                        "64-" + $34,
                                        "sc",
                                        "makeup-sub"
                                      ),
                                      attrs: { _i: "64-" + $34 },
                                    },
                                    [
                                      _vm._v(
                                        _vm._$s(
                                          "64-" + $34,
                                          "t0-0",
                                          _vm._s(item.stars)
                                        )
                                      ),
                                    ]
                                  ),
                                ]
                              ),
                              _c(
                                "view",
                                {
                                  class: _vm._$s("65-" + $34, "c", [
                                    "makeup-btn",
                                    item.doneOnDate ? "disabled" : "",
                                  ]),
                                  attrs: {
                                    "data-id": _vm._$s(
                                      "65-" + $34,
                                      "a-data-id",
                                      item.id
                                    ),
                                    _i: "65-" + $34,
                                  },
                                  on: { click: _vm.onMakeup },
                                },
                                [
                                  _vm._v(
                                    _vm._$s(
                                      "65-" + $34,
                                      "t0-0",
                                      _vm._s(
                                        item.doneOnDate ? "已打卡" : "补卡"
                                      )
                                    )
                                  ),
                                ]
                              ),
                            ]
                          )
                        }
                      ),
                      _vm._$s(66, "i", _vm.makeupTasks.length === 0)
                        ? _c("view", {
                            staticClass: _vm._$s(66, "sc", "empty"),
                            attrs: { _i: 66 },
                          })
                        : _vm._e(),
                    ],
                    2
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(67, "sc", "modal-actions"),
                      attrs: { _i: 67 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(68, "sc", "btn btn-ghost"),
                        attrs: { _i: 68 },
                        on: { click: _vm.closeMakeup },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(69, "i", _vm.showConfirm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(69, "sc", "mask center"),
              style: _vm._$s(69, "s", _vm.themeStyle),
              attrs: { _i: 69 },
              on: { click: _vm.cancelConfirm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(70, "sc", "confirm-modal"),
                  attrs: { _i: 70 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(71, "sc", "confirm-head"),
                      attrs: { _i: 71 },
                    },
                    [
                      _vm._$s(72, "i", _vm.confirmInfo.emoji)
                        ? _c(
                            "view",
                            {
                              staticClass: _vm._$s(72, "sc", "confirm-emoji"),
                              attrs: { _i: 72 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  72,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.emoji)
                                )
                              ),
                            ]
                          )
                        : _vm._e(),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(73, "sc", "confirm-title"),
                          attrs: { _i: 73 },
                        },
                        [
                          _vm._v(
                            _vm._$s(73, "t0-0", _vm._s(_vm.confirmInfo.title))
                          ),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(74, "sc", "confirm-body"),
                      attrs: { _i: 74 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(75, "sc", "confirm-content"),
                          attrs: { _i: 75 },
                        },
                        [
                          _vm._v(
                            _vm._$s(75, "t0-0", _vm._s(_vm.confirmInfo.content))
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(76, "sc", "modal-actions"),
                          attrs: { _i: 76 },
                        },
                        [
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(77, "sc", "btn btn-ghost"),
                              attrs: { _i: 77 },
                              on: { click: _vm.cancelConfirm },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  77,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.cancelText || "取消")
                                )
                              ),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(78, "sc", "btn btn-primary"),
                              attrs: { _i: 78 },
                              on: { click: _vm.confirmAction },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  78,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.confirmText)
                                )
                              ),
                            ]
                          ),
                        ]
                      ),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _c("parent-gate", {
        ref: "gate",
        attrs: { visible: _vm.gateVisible, themeStyle: _vm.themeStyle, _i: 79 },
        on: { "update:visible": _vm.onGateVisible, changed: _vm.refresh },
      }),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 10 */
/*!*****************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/components/parent-gate/parent-gate.vue ***!
  \*****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./parent-gate.vue?vue&type=template&id=e0cb80bc&scoped=true& */ 11);\n/* harmony import */ var _parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./parent-gate.vue?vue&type=script&lang=js& */ 13);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 16);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  \"e0cb80bc\",\n  null,\n  false,\n  _parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"components/parent-gate/parent-gate.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBb0k7QUFDcEk7QUFDK0Q7QUFDTDs7O0FBRzFEO0FBQ3lNO0FBQ3pNLGdCQUFnQixpTkFBVTtBQUMxQixFQUFFLGlGQUFNO0FBQ1IsRUFBRSxrR0FBTTtBQUNSLEVBQUUsMkdBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsc0dBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMTAuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL3BhcmVudC1nYXRlLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1lMGNiODBiYyZzY29wZWQ9dHJ1ZSZcIlxudmFyIHJlbmRlcmpzXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL3BhcmVudC1nYXRlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIlxuZXhwb3J0ICogZnJvbSBcIi4vcGFyZW50LWdhdGUudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJlwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxydW50aW1lXFxcXGNvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBcImUwY2I4MGJjXCIsXG4gIG51bGwsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcImNvbXBvbmVudHMvcGFyZW50LWdhdGUvcGFyZW50LWdhdGUudnVlXCJcbmV4cG9ydCBkZWZhdWx0IGNvbXBvbmVudC5leHBvcnRzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///10\n");

/***/ }),
/* 11 */
/*!************************************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/components/parent-gate/parent-gate.vue?vue&type=template&id=e0cb80bc&scoped=true& ***!
  \************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./parent-gate.vue?vue&type=template&id=e0cb80bc&scoped=true& */ 12);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_template_id_e0cb80bc_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 12 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/components/parent-gate/parent-gate.vue?vue&type=template&id=e0cb80bc&scoped=true& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _vm._$s(0, "i", _vm.visible)
    ? _c(
        "view",
        {
          staticClass: _vm._$s(0, "sc", "mask center"),
          style: _vm._$s(0, "s", _vm.themeStyle),
          attrs: { _i: 0 },
          on: { click: _vm.cancel },
        },
        [
          _c(
            "view",
            {
              staticClass: _vm._$s(1, "sc", "gate-modal"),
              attrs: { _i: 1 },
              on: {
                click: function ($event) {
                  $event.stopPropagation()
                  return _vm.noop($event)
                },
              },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(2, "sc", "gate-head"),
                  attrs: { _i: 2 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(3, "sc", "gate-emoji"),
                      attrs: { _i: 3 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          3,
                          "t0-0",
                          _vm._s(_vm.mode === "setup" ? "🔐" : "🔒")
                        )
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(4, "sc", "gate-title"),
                      attrs: { _i: 4 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          4,
                          "t0-0",
                          _vm._s(
                            _vm.mode === "setup"
                              ? _vm.hasPin
                                ? "修改家长密码"
                                : "设置家长密码"
                              : "家长验证"
                          )
                        )
                      ),
                    ]
                  ),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(5, "sc", "gate-body"),
                  attrs: { _i: 5 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(6, "sc", "gate-desc"),
                      attrs: { _i: 6 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          6,
                          "t0-0",
                          _vm._s(
                            _vm.mode === "setup"
                              ? "设置 4 位数字密码，之后新增/修改任务奖励、补卡和重置数据需要验证"
                              : "请输入 4 位家长密码，以继续操作"
                          )
                        )
                      ),
                    ]
                  ),
                  _c("input", {
                    staticClass: _vm._$s(7, "sc", "gate-input"),
                    attrs: {
                      value: _vm._$s(7, "a-value", _vm.pin),
                      placeholder: _vm._$s(
                        7,
                        "a-placeholder",
                        _vm.mode === "setup"
                          ? "设置 4 位数字密码"
                          : "输入 4 位数字密码"
                      ),
                      _i: 7,
                    },
                    on: { input: _vm.onPinInput },
                  }),
                  _vm._$s(8, "i", _vm.mode === "setup")
                    ? [
                        _c("view", {
                          staticClass: _vm._$s(
                            9,
                            "sc",
                            "gate-desc gate-confirm-label"
                          ),
                          attrs: { _i: 9 },
                        }),
                        _c("input", {
                          staticClass: _vm._$s(10, "sc", "gate-input"),
                          attrs: {
                            value: _vm._$s(10, "a-value", _vm.pin2),
                            _i: 10,
                          },
                          on: { input: _vm.onPin2Input },
                        }),
                      ]
                    : _vm._e(),
                  _vm._$s(11, "i", _vm.error)
                    ? _c(
                        "view",
                        {
                          staticClass: _vm._$s(11, "sc", "gate-error"),
                          attrs: { _i: 11 },
                        },
                        [_vm._v(_vm._$s(11, "t0-0", _vm._s(_vm.error)))]
                      )
                    : _vm._e(),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(12, "sc", "modal-actions"),
                      attrs: { _i: 12 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(13, "sc", "btn btn-ghost"),
                        attrs: { _i: 13 },
                        on: { click: _vm.cancel },
                      }),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(14, "sc", "btn btn-primary"),
                          attrs: { _i: 14 },
                          on: { click: _vm.submit },
                        },
                        [
                          _vm._v(
                            _vm._$s(
                              14,
                              "t0-0",
                              _vm._s(
                                _vm.mode === "setup" ? "保存" : "验证并继续"
                              )
                            )
                          ),
                        ]
                      ),
                    ]
                  ),
                  _vm._$s(15, "i", _vm.mode === "verify")
                    ? _c("view", {
                        staticClass: _vm._$s(15, "sc", "gate-forgot"),
                        attrs: { _i: 15 },
                        on: { click: _vm.forgot },
                      })
                    : _vm._e(),
                ],
                2
              ),
            ]
          ),
        ]
      )
    : _vm._e()
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 13 */
/*!******************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/components/parent-gate/parent-gate.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./parent-gate.vue?vue&type=script&lang=js& */ 14);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_parent_gate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQXNyQixDQUFnQixpdEJBQUcsRUFBQyIsImZpbGUiOiIxMy5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9wYXJlbnQtZ2F0ZS52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCI7IGV4cG9ydCBkZWZhdWx0IG1vZDsgZXhwb3J0ICogZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9wYXJlbnQtZ2F0ZS52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///13\n");

/***/ }),
/* 14 */
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/components/parent-gate/parent-gate.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _store = _interopRequireDefault(__webpack_require__(/*! @/utils/store */ 15));\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  props: {\n    visible: {\n      type: Boolean,\n      default: false\n    },\n    themeStyle: {\n      type: String,\n      default: ''\n    }\n  },\n  data: function data() {\n    return {\n      mode: 'verify',\n      hasPin: false,\n      pin: '',\n      pin2: '',\n      error: '',\n      pendingAction: null\n    };\n  },\n  methods: {\n    noop: function noop() {},\n    onPinInput: function onPinInput(e) {\n      this.pin = e.detail.value;\n      this.error = '';\n    },\n    onPin2Input: function onPin2Input(e) {\n      this.pin2 = e.detail.value;\n      this.error = '';\n    },\n    request: function request(action) {\n      this.pendingAction = action || null;\n      this.hasPin = _store.default.hasParentPin();\n      this.mode = this.hasPin ? 'verify' : 'setup';\n      this.pin = '';\n      this.pin2 = '';\n      this.error = '';\n      this.$emit('update:visible', true);\n    },\n    setupPin: function setupPin() {\n      this.pendingAction = null;\n      this.hasPin = _store.default.hasParentPin();\n      this.mode = 'setup';\n      this.pin = '';\n      this.pin2 = '';\n      this.error = '';\n      this.$emit('update:visible', true);\n    },\n    cancel: function cancel() {\n      this.pendingAction = null;\n      this.$emit('update:visible', false);\n    },\n    submit: function submit() {\n      if (this.mode === 'setup') {\n        if (!/^\\d{4}$/.test(this.pin)) {\n          this.error = '请输入 4 位数字密码';\n          return;\n        }\n        if (this.pin !== this.pin2) {\n          this.error = '两次输入的密码不一致';\n          return;\n        }\n        _store.default.setParentPin(this.pin);\n        var _action = this.pendingAction;\n        this.pendingAction = null;\n        this.$emit('update:visible', false);\n        this.$emit('changed');\n        if (_action) {\n          _action();\n        } else {\n          uni.showToast({\n            title: this.hasPin ? '家长密码已更新' : '家长密码已设置',\n            icon: 'none'\n          });\n        }\n        return;\n      }\n      if (!_store.default.verifyParentPin(this.pin)) {\n        this.error = '密码不正确，请重试';\n        this.pin = '';\n        return;\n      }\n      var action = this.pendingAction;\n      this.pendingAction = null;\n      this.$emit('update:visible', false);\n      this.$emit('changed');\n      if (action) action();\n    },\n    forgot: function forgot() {\n      var self = this;\n      uni.showModal({\n        title: '忘记家长密码',\n        content: '将清空所有任务、奖励、星星和记录，并清除家长密码，确定吗？',\n        confirmText: '重置',\n        confirmColor: '#e05a5a',\n        success: function success(res) {\n          if (!res.confirm) return;\n          _store.default.resetAll({\n            clearParent: true\n          });\n          self.pendingAction = null;\n          self.$emit('update:visible', false);\n          self.$emit('changed');\n          uni.showToast({\n            title: '已重置数据并清除密码',\n            icon: 'none'\n          });\n        }\n      });\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tcG9uZW50cy9wYXJlbnQtZ2F0ZS9wYXJlbnQtZ2F0ZS52dWUiXSwibmFtZXMiOlsicHJvcHMiLCJ2aXNpYmxlIiwidHlwZSIsImRlZmF1bHQiLCJ0aGVtZVN0eWxlIiwiZGF0YSIsIm1vZGUiLCJoYXNQaW4iLCJwaW4iLCJwaW4yIiwiZXJyb3IiLCJwZW5kaW5nQWN0aW9uIiwibWV0aG9kcyIsIm5vb3AiLCJvblBpbklucHV0Iiwib25QaW4ySW5wdXQiLCJyZXF1ZXN0Iiwic2V0dXBQaW4iLCJjYW5jZWwiLCJzdWJtaXQiLCJzdG9yZSIsImFjdGlvbiIsInVuaSIsInRpdGxlIiwiaWNvbiIsImZvcmdvdCIsImNvbnRlbnQiLCJjb25maXJtVGV4dCIsImNvbmZpcm1Db2xvciIsInN1Y2Nlc3MiLCJjbGVhclBhcmVudCIsInNlbGYiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUEwQkE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2VBRUE7RUFDQUE7SUFDQUM7TUFDQUM7TUFDQUM7SUFDQTtJQUNBQztNQUNBRjtNQUNBQztJQUNBO0VBQ0E7RUFDQUU7SUFDQTtNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztJQUNBO0VBQ0E7RUFDQUM7SUFDQUM7SUFDQUM7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO1FBQ0E7VUFDQTtVQUNBO1FBQ0E7UUFDQTtVQUNBO1VBQ0E7UUFDQTtRQUNBQztRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7VUFDQUM7UUFDQTtVQUNBQztZQUFBQztZQUFBQztVQUFBO1FBQ0E7UUFDQTtNQUNBO01BRUE7UUFDQTtRQUNBO1FBQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0FIO1FBQ0FDO1FBQ0FHO1FBQ0FDO1FBQ0FDO1FBQ0FDO1VBQ0E7VUFDQVQ7WUFBQVU7VUFBQTtVQUNBQztVQUNBQTtVQUNBQTtVQUNBVDtZQUFBQztZQUFBQztVQUFBO1FBQ0E7TUFDQTtJQUNBO0VBQ0E7QUFDQTtBQUFBIiwiZmlsZSI6IjE0LmpzIiwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8dmlldyB2LWlmPVwidmlzaWJsZVwiIGNsYXNzPVwibWFzayBjZW50ZXJcIiA6c3R5bGU9XCJ0aGVtZVN0eWxlXCIgQHRhcD1cImNhbmNlbFwiPlxuICAgIDx2aWV3IGNsYXNzPVwiZ2F0ZS1tb2RhbFwiIEB0YXAuc3RvcD1cIm5vb3BcIj5cbiAgICAgIDx2aWV3IGNsYXNzPVwiZ2F0ZS1oZWFkXCI+XG4gICAgICAgIDx2aWV3IGNsYXNzPVwiZ2F0ZS1lbW9qaVwiPnt7IG1vZGUgPT09ICdzZXR1cCcgPyAn8J+UkCcgOiAn8J+UkicgfX08L3ZpZXc+XG4gICAgICAgIDx2aWV3IGNsYXNzPVwiZ2F0ZS10aXRsZVwiPnt7IG1vZGUgPT09ICdzZXR1cCcgPyAoaGFzUGluID8gJ+S/ruaUueWutumVv+WvhueggScgOiAn6K6+572u5a626ZW/5a+G56CBJykgOiAn5a626ZW/6aqM6K+BJyB9fTwvdmlldz5cbiAgICAgIDwvdmlldz5cbiAgICAgIDx2aWV3IGNsYXNzPVwiZ2F0ZS1ib2R5XCI+XG4gICAgICAgIDx2aWV3IGNsYXNzPVwiZ2F0ZS1kZXNjXCI+e3sgbW9kZSA9PT0gJ3NldHVwJyA/ICforr7nva4gNCDkvY3mlbDlrZflr4bnoIHvvIzkuYvlkI7mlrDlop4v5L+u5pS55Lu75Yqh5aWW5Yqx44CB6KGl5Y2h5ZKM6YeN572u5pWw5o2u6ZyA6KaB6aqM6K+BJyA6ICfor7fovpPlhaUgNCDkvY3lrrbplb/lr4bnoIHvvIzku6Xnu6fnu63mk43kvZwnIH19PC92aWV3PlxuICAgICAgICA8aW5wdXQgY2xhc3M9XCJnYXRlLWlucHV0XCIgdHlwZT1cIm51bWJlclwiIHBhc3N3b3JkIG1heGxlbmd0aD1cIjRcIiA6dmFsdWU9XCJwaW5cIiBAaW5wdXQ9XCJvblBpbklucHV0XCIgOnBsYWNlaG9sZGVyPVwibW9kZSA9PT0gJ3NldHVwJyA/ICforr7nva4gNCDkvY3mlbDlrZflr4bnoIEnIDogJ+i+k+WFpSA0IOS9jeaVsOWtl+WvhueggSdcIiBjdXJzb3Itc3BhY2luZz1cIjIwXCIgLz5cbiAgICAgICAgPGJsb2NrIHYtaWY9XCJtb2RlID09PSAnc2V0dXAnXCI+XG4gICAgICAgICAgPHZpZXcgY2xhc3M9XCJnYXRlLWRlc2MgZ2F0ZS1jb25maXJtLWxhYmVsXCI+5YaN5qyh6L6T5YWl56Gu6K6kPC92aWV3PlxuICAgICAgICAgIDxpbnB1dCBjbGFzcz1cImdhdGUtaW5wdXRcIiB0eXBlPVwibnVtYmVyXCIgcGFzc3dvcmQgbWF4bGVuZ3RoPVwiNFwiIDp2YWx1ZT1cInBpbjJcIiBAaW5wdXQ9XCJvblBpbjJJbnB1dFwiIHBsYWNlaG9sZGVyPVwi5YaN5qyh6L6T5YWlIDQg5L2N5pWw5a2X5a+G56CBXCIgY3Vyc29yLXNwYWNpbmc9XCIyMFwiIC8+XG4gICAgICAgIDwvYmxvY2s+XG4gICAgICAgIDx2aWV3IHYtaWY9XCJlcnJvclwiIGNsYXNzPVwiZ2F0ZS1lcnJvclwiPnt7ZXJyb3J9fTwvdmlldz5cbiAgICAgICAgPHZpZXcgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgPHZpZXcgY2xhc3M9XCJidG4gYnRuLWdob3N0XCIgQHRhcD1cImNhbmNlbFwiPuWPlua2iDwvdmlldz5cbiAgICAgICAgICA8dmlldyBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIEB0YXA9XCJzdWJtaXRcIj57eyBtb2RlID09PSAnc2V0dXAnID8gJ+S/neWtmCcgOiAn6aqM6K+B5bm257un57utJyB9fTwvdmlldz5cbiAgICAgICAgPC92aWV3PlxuICAgICAgICA8dmlldyB2LWlmPVwibW9kZSA9PT0gJ3ZlcmlmeSdcIiBjbGFzcz1cImdhdGUtZm9yZ290XCIgQHRhcD1cImZvcmdvdFwiPuW/mOiusOWvhuegge+8n+mHjee9ruWFqOmDqOaVsOaNrjwvdmlldz5cbiAgICAgIDwvdmlldz5cbiAgICA8L3ZpZXc+XG4gIDwvdmlldz5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5pbXBvcnQgc3RvcmUgZnJvbSAnQC91dGlscy9zdG9yZSdcblxuZXhwb3J0IGRlZmF1bHQge1xuICBwcm9wczoge1xuICAgIHZpc2libGU6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiBmYWxzZVxuICAgIH0sXG4gICAgdGhlbWVTdHlsZToge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJydcbiAgICB9XG4gIH0sXG4gIGRhdGEoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG1vZGU6ICd2ZXJpZnknLFxuICAgICAgaGFzUGluOiBmYWxzZSxcbiAgICAgIHBpbjogJycsXG4gICAgICBwaW4yOiAnJyxcbiAgICAgIGVycm9yOiAnJyxcbiAgICAgIHBlbmRpbmdBY3Rpb246IG51bGxcbiAgICB9XG4gIH0sXG4gIG1ldGhvZHM6IHtcbiAgICBub29wKCkge30sXG4gICAgb25QaW5JbnB1dChlKSB7XG4gICAgICB0aGlzLnBpbiA9IGUuZGV0YWlsLnZhbHVlXG4gICAgICB0aGlzLmVycm9yID0gJydcbiAgICB9LFxuICAgIG9uUGluMklucHV0KGUpIHtcbiAgICAgIHRoaXMucGluMiA9IGUuZGV0YWlsLnZhbHVlXG4gICAgICB0aGlzLmVycm9yID0gJydcbiAgICB9LFxuICAgIHJlcXVlc3QoYWN0aW9uKSB7XG4gICAgICB0aGlzLnBlbmRpbmdBY3Rpb24gPSBhY3Rpb24gfHwgbnVsbFxuICAgICAgdGhpcy5oYXNQaW4gPSBzdG9yZS5oYXNQYXJlbnRQaW4oKVxuICAgICAgdGhpcy5tb2RlID0gdGhpcy5oYXNQaW4gPyAndmVyaWZ5JyA6ICdzZXR1cCdcbiAgICAgIHRoaXMucGluID0gJydcbiAgICAgIHRoaXMucGluMiA9ICcnXG4gICAgICB0aGlzLmVycm9yID0gJydcbiAgICAgIHRoaXMuJGVtaXQoJ3VwZGF0ZTp2aXNpYmxlJywgdHJ1ZSlcbiAgICB9LFxuICAgIHNldHVwUGluKCkge1xuICAgICAgdGhpcy5wZW5kaW5nQWN0aW9uID0gbnVsbFxuICAgICAgdGhpcy5oYXNQaW4gPSBzdG9yZS5oYXNQYXJlbnRQaW4oKVxuICAgICAgdGhpcy5tb2RlID0gJ3NldHVwJ1xuICAgICAgdGhpcy5waW4gPSAnJ1xuICAgICAgdGhpcy5waW4yID0gJydcbiAgICAgIHRoaXMuZXJyb3IgPSAnJ1xuICAgICAgdGhpcy4kZW1pdCgndXBkYXRlOnZpc2libGUnLCB0cnVlKVxuICAgIH0sXG4gICAgY2FuY2VsKCkge1xuICAgICAgdGhpcy5wZW5kaW5nQWN0aW9uID0gbnVsbFxuICAgICAgdGhpcy4kZW1pdCgndXBkYXRlOnZpc2libGUnLCBmYWxzZSlcbiAgICB9LFxuICAgIHN1Ym1pdCgpIHtcbiAgICAgIGlmICh0aGlzLm1vZGUgPT09ICdzZXR1cCcpIHtcbiAgICAgICAgaWYgKCEvXlxcZHs0fSQvLnRlc3QodGhpcy5waW4pKSB7XG4gICAgICAgICAgdGhpcy5lcnJvciA9ICfor7fovpPlhaUgNCDkvY3mlbDlrZflr4bnoIEnXG4gICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMucGluICE9PSB0aGlzLnBpbjIpIHtcbiAgICAgICAgICB0aGlzLmVycm9yID0gJ+S4pOasoei+k+WFpeeahOWvhueggeS4jeS4gOiHtCdcbiAgICAgICAgICByZXR1cm5cbiAgICAgICAgfVxuICAgICAgICBzdG9yZS5zZXRQYXJlbnRQaW4odGhpcy5waW4pXG4gICAgICAgIGNvbnN0IGFjdGlvbiA9IHRoaXMucGVuZGluZ0FjdGlvblxuICAgICAgICB0aGlzLnBlbmRpbmdBY3Rpb24gPSBudWxsXG4gICAgICAgIHRoaXMuJGVtaXQoJ3VwZGF0ZTp2aXNpYmxlJywgZmFsc2UpXG4gICAgICAgIHRoaXMuJGVtaXQoJ2NoYW5nZWQnKVxuICAgICAgICBpZiAoYWN0aW9uKSB7XG4gICAgICAgICAgYWN0aW9uKClcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6IHRoaXMuaGFzUGluID8gJ+WutumVv+WvhueggeW3suabtOaWsCcgOiAn5a626ZW/5a+G56CB5bey6K6+572uJywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGlmICghc3RvcmUudmVyaWZ5UGFyZW50UGluKHRoaXMucGluKSkge1xuICAgICAgICB0aGlzLmVycm9yID0gJ+WvhueggeS4jeato+ehru+8jOivt+mHjeivlSdcbiAgICAgICAgdGhpcy5waW4gPSAnJ1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIGNvbnN0IGFjdGlvbiA9IHRoaXMucGVuZGluZ0FjdGlvblxuICAgICAgdGhpcy5wZW5kaW5nQWN0aW9uID0gbnVsbFxuICAgICAgdGhpcy4kZW1pdCgndXBkYXRlOnZpc2libGUnLCBmYWxzZSlcbiAgICAgIHRoaXMuJGVtaXQoJ2NoYW5nZWQnKVxuICAgICAgaWYgKGFjdGlvbikgYWN0aW9uKClcbiAgICB9LFxuICAgIGZvcmdvdCgpIHtcbiAgICAgIGNvbnN0IHNlbGYgPSB0aGlzXG4gICAgICB1bmkuc2hvd01vZGFsKHtcbiAgICAgICAgdGl0bGU6ICflv5jorrDlrrbplb/lr4bnoIEnLFxuICAgICAgICBjb250ZW50OiAn5bCG5riF56m65omA5pyJ5Lu75Yqh44CB5aWW5Yqx44CB5pif5pif5ZKM6K6w5b2V77yM5bm25riF6Zmk5a626ZW/5a+G56CB77yM56Gu5a6a5ZCX77yfJyxcbiAgICAgICAgY29uZmlybVRleHQ6ICfph43nva4nLFxuICAgICAgICBjb25maXJtQ29sb3I6ICcjZTA1YTVhJyxcbiAgICAgICAgc3VjY2VzcyhyZXMpIHtcbiAgICAgICAgICBpZiAoIXJlcy5jb25maXJtKSByZXR1cm5cbiAgICAgICAgICBzdG9yZS5yZXNldEFsbCh7IGNsZWFyUGFyZW50OiB0cnVlIH0pXG4gICAgICAgICAgc2VsZi5wZW5kaW5nQWN0aW9uID0gbnVsbFxuICAgICAgICAgIHNlbGYuJGVtaXQoJ3VwZGF0ZTp2aXNpYmxlJywgZmFsc2UpXG4gICAgICAgICAgc2VsZi4kZW1pdCgnY2hhbmdlZCcpXG4gICAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5bey6YeN572u5pWw5o2u5bm25riF6Zmk5a+G56CBJywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuICB9XG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nYXRlLW1vZGFsIHtcbiAgd2lkdGg6IDYwMHJweDtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm9yZGVyLXJhZGl1czogMzJycHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGJveC1zaGFkb3c6IDAgMjBycHggNjBycHggcmdiYSgwLCAwLCAwLCAwLjE2KTtcbn1cblxuLmdhdGUtaGVhZCB7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHZhcigtLWdyYWQtc3RhcnQpLCB2YXIoLS1ncmFkLWVuZCkpO1xuICBwYWRkaW5nOiAzMnJweCAzMnJweCAyOHJweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBjb2xvcjogI2ZmZjtcbn1cblxuLmdhdGUtZW1vamkge1xuICBmb250LXNpemU6IDYwcnB4O1xuICBsaW5lLWhlaWdodDogMS4yO1xufVxuXG4uZ2F0ZS10aXRsZSB7XG4gIGZvbnQtc2l6ZTogMzRycHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIG1hcmdpbi10b3A6IDhycHg7XG59XG5cbi5nYXRlLWJvZHkge1xuICBwYWRkaW5nOiAzMnJweCAzNnJweCAzNnJweDtcbn1cblxuLmdhdGUtZGVzYyB7XG4gIGZvbnQtc2l6ZTogMjVycHg7XG4gIGNvbG9yOiAjNzQ3ZDhjO1xuICBsaW5lLWhlaWdodDogMS41O1xuICBtYXJnaW4tYm90dG9tOiAyMHJweDtcbn1cblxuLmdhdGUtY29uZmlybS1sYWJlbCB7XG4gIG1hcmdpbi10b3A6IDI0cnB4O1xufVxuXG4uZ2F0ZS1pbnB1dCB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDg0cnB4O1xuICBiYWNrZ3JvdW5kOiB2YXIoLS10aW50KTtcbiAgYm9yZGVyLXJhZGl1czogMTZycHg7XG4gIHBhZGRpbmc6IDAgMjRycHg7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGZvbnQtc2l6ZTogMzJycHg7XG4gIGxldHRlci1zcGFjaW5nOiA4cnB4O1xuICBjb2xvcjogIzJmMzU0Mjtcbn1cblxuLmdhdGUtZXJyb3Ige1xuICBmb250LXNpemU6IDI0cnB4O1xuICBjb2xvcjogI2UwNWE1YTtcbiAgbWFyZ2luLXRvcDogMTZycHg7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLmdhdGUtZm9yZ290IHtcbiAgZm9udC1zaXplOiAyMnJweDtcbiAgY29sb3I6ICNhMGE0YWI7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgbWFyZ2luLXRvcDogMjRycHg7XG59XG48L3N0eWxlPlxuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///14\n");

/***/ }),
/* 15 */
/*!*****************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/utils/store.js ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

eval("var _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);\n// 赫赫打卡 - 本地数据存储与业务逻辑\n\nvar INIT_KEY = 'starcheck_init';\nvar TASK_KEY = 'starcheck_tasks';\nvar REWARD_KEY = 'starcheck_rewards';\nvar STAR_KEY = 'starcheck_stars';\nvar RECORD_KEY = 'starcheck_records';\nvar STAT_KEY = 'starcheck_stats';\nvar TASKSTAT_KEY = 'starcheck_taskstats';\nvar PROFILE_KEY = 'starcheck_profile';\nvar THEME_KEY = 'starcheck_theme';\nvar PARENT_KEY = 'starcheck_parent';\nvar REMINDER_KEY = 'starcheck_reminder';\nvar BADGE_DEFS = [{\n  id: 'streak3',\n  icon: '🌱',\n  name: '小树苗',\n  desc: '连续打卡 3 天',\n  days: 3,\n  category: '坚持'\n}, {\n  id: 'streak7',\n  icon: '⭐',\n  name: '星星新星',\n  desc: '连续打卡 7 天',\n  days: 7,\n  category: '坚持'\n}, {\n  id: 'streak21',\n  icon: '🏅',\n  name: '坚持达人',\n  desc: '连续打卡 21 天',\n  days: 21,\n  category: '坚持'\n}, {\n  id: 'streak30',\n  icon: '👑',\n  name: '打卡王者',\n  desc: '连续打卡 30 天',\n  days: 30,\n  category: '坚持'\n}, {\n  id: 'streak60',\n  icon: '💎',\n  name: '闪耀恒心',\n  desc: '连续打卡 60 天',\n  days: 60,\n  category: '坚持'\n}, {\n  id: 'streak100',\n  icon: '🚀',\n  name: '百日之星',\n  desc: '连续打卡 100 天',\n  days: 100,\n  category: '坚持'\n}, {\n  id: 'full1',\n  icon: '🎉',\n  name: '全勤初体验',\n  desc: '完成 1 次今日全勤',\n  full: 1,\n  category: '全勤'\n}, {\n  id: 'full10',\n  icon: '🏆',\n  name: '全勤小能手',\n  desc: '完成 10 次今日全勤',\n  full: 10,\n  category: '全勤'\n}, {\n  id: 'full30',\n  icon: '🎖️',\n  name: '全勤模范生',\n  desc: '完成 30 次今日全勤',\n  full: 30,\n  category: '全勤'\n}, {\n  id: 'stars50',\n  icon: '🌟',\n  name: '小小收藏家',\n  desc: '累计获得 50 颗星',\n  totalStars: 50,\n  category: '积累'\n}, {\n  id: 'stars200',\n  icon: '✨',\n  name: '星星储蓄罐',\n  desc: '累计获得 200 颗星',\n  totalStars: 200,\n  category: '积累'\n}, {\n  id: 'stars500',\n  icon: '🌈',\n  name: '星光满满',\n  desc: '累计获得 500 颗星',\n  totalStars: 500,\n  category: '积累'\n}, {\n  id: 'stars1000',\n  icon: '🏰',\n  name: '星星城堡',\n  desc: '累计获得 1000 颗星',\n  totalStars: 1000,\n  category: '积累'\n}, {\n  id: 'days7',\n  icon: '📅',\n  name: '一周相伴',\n  desc: '累计打卡 7 天',\n  checkinDays: 7,\n  category: '积累'\n}, {\n  id: 'days30',\n  icon: '🗓️',\n  name: '月度伙伴',\n  desc: '累计打卡 30 天',\n  checkinDays: 30,\n  category: '积累'\n}, {\n  id: 'days100',\n  icon: '🌍',\n  name: '百日旅程',\n  desc: '累计打卡 100 天',\n  checkinDays: 100,\n  category: '积累'\n}, {\n  id: 'redeem1',\n  icon: '🎁',\n  name: '第一次兑换',\n  desc: '兑换 1 次奖励',\n  redeem: 1,\n  category: '兑换'\n}, {\n  id: 'redeem10',\n  icon: '🛍️',\n  name: '奖励达人',\n  desc: '兑换 10 次奖励',\n  redeem: 10,\n  category: '兑换'\n}, {\n  id: 'redeem30',\n  icon: '🎊',\n  name: '兑换大师',\n  desc: '兑换 30 次奖励',\n  redeem: 30,\n  category: '兑换'\n}];\nvar BADGE_CATEGORIES = ['坚持', '全勤', '积累', '兑换'];\nvar defaultReminder = {\n  enabled: true,\n  lastNotifyDate: ''\n};\nvar BACKUP_KEYS = [TASK_KEY, REWARD_KEY, STAR_KEY, RECORD_KEY, STAT_KEY, TASKSTAT_KEY, PROFILE_KEY, THEME_KEY, PARENT_KEY, REMINDER_KEY];\nvar defaultProfile = {\n  name: '赫赫宝宝',\n  avatar: '🧒',\n  avatarImage: '',\n  signature: '坚持每一天，星星越攒越多'\n};\nvar defaultTasks = [{\n  id: 't1',\n  name: '语文作业',\n  icon: '📖',\n  stars: 2,\n  lastDone: ''\n}, {\n  id: 't2',\n  name: '数学练习',\n  icon: '➗',\n  stars: 2,\n  lastDone: ''\n}, {\n  id: 't3',\n  name: '英语单词',\n  icon: '🔤',\n  stars: 2,\n  lastDone: ''\n}, {\n  id: 't4',\n  name: '课外阅读',\n  icon: '📚',\n  stars: 1,\n  lastDone: ''\n}, {\n  id: 't5',\n  name: '整理书包',\n  icon: '🎒',\n  stars: 1,\n  lastDone: ''\n}];\nvar defaultRewards = [{\n  id: 'r1',\n  name: '看动画片 30 分钟',\n  icon: '📺',\n  cost: 10\n}, {\n  id: 'r2',\n  name: '一个冰淇淋',\n  icon: '🍦',\n  cost: 15\n}, {\n  id: 'r3',\n  name: '玩游戏 20 分钟',\n  icon: '🎮',\n  cost: 20\n}, {\n  id: 'r4',\n  name: '周末去公园',\n  icon: '🌳',\n  cost: 30\n}, {\n  id: 'r5',\n  name: '买一本新绘本',\n  icon: '📕',\n  cost: 40\n}];\nfunction pad(n) {\n  return n < 10 ? '0' + n : '' + n;\n}\nfunction dateKey(date) {\n  var d = date || new Date();\n  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());\n}\nfunction formatTime(ts) {\n  var d = new Date(ts);\n  return d.getMonth() + 1 + '月' + d.getDate() + '日 ' + pad(d.getHours()) + ':' + pad(d.getMinutes());\n}\nfunction read(key, fallback) {\n  try {\n    var v = uni.getStorageSync(key);\n    if (v === '' || v === undefined || v === null) return fallback;\n    return v;\n  } catch (e) {\n    return fallback;\n  }\n}\nfunction write(key, value) {\n  try {\n    uni.setStorageSync(key, value);\n  } catch (e) {}\n}\nfunction init() {\n  if (!read(INIT_KEY, false)) {\n    write(TASK_KEY, defaultTasks);\n    write(REWARD_KEY, defaultRewards);\n    write(STAR_KEY, 0);\n    write(RECORD_KEY, []);\n    write(STAT_KEY, {\n      dates: [],\n      totalEarned: 0,\n      redeemCount: 0,\n      fullDates: []\n    });\n    write(TASKSTAT_KEY, {});\n    write(PROFILE_KEY, defaultProfile);\n    write(REMINDER_KEY, defaultReminder);\n    write(INIT_KEY, true);\n  }\n}\nfunction getTasks() {\n  init();\n  return read(TASK_KEY, []);\n}\nfunction saveTasks(list) {\n  write(TASK_KEY, list);\n}\nfunction getRewards() {\n  init();\n  return read(REWARD_KEY, []);\n}\nfunction saveRewards(list) {\n  write(REWARD_KEY, list);\n}\nfunction getStars() {\n  init();\n  return read(STAR_KEY, 0);\n}\nfunction getRecords() {\n  init();\n  return read(RECORD_KEY, []);\n}\nfunction getStat() {\n  init();\n  return read(STAT_KEY, {\n    dates: [],\n    totalEarned: 0,\n    redeemCount: 0\n  });\n}\nfunction getProfile() {\n  init();\n  var p = read(PROFILE_KEY, null);\n  return Object.assign({}, defaultProfile, p || {});\n}\nfunction saveProfile(profile) {\n  write(PROFILE_KEY, Object.assign({}, defaultProfile, profile || {}));\n}\nfunction getDailyStats(days) {\n  var n = days || 7;\n  var map = {};\n  var today = new Date();\n  for (var i = n - 1; i >= 0; i--) {\n    var d = new Date(today);\n    d.setDate(d.getDate() - i);\n    var k = dateKey(d);\n    map[k] = {\n      date: k,\n      earned: 0,\n      spent: 0,\n      count: 0\n    };\n  }\n  getRecords().forEach(function (r) {\n    if (!r || !r.ts) return;\n    var k = dateKey(new Date(r.ts));\n    if (!map[k]) return;\n    if (r.type === 'checkin' || r.type === 'bonus') {\n      map[k].earned += r.stars;\n      if (r.type === 'checkin') map[k].count += 1;\n    } else if (r.type === 'redeem') {\n      map[k].spent += r.stars;\n    }\n  });\n  return Object.keys(map).sort().map(function (k) {\n    return map[k];\n  });\n}\nfunction addRecord(record) {\n  var now = Date.now();\n  var ts = record.ts || now;\n  var list = getRecords();\n  list.unshift(Object.assign({}, record, {\n    id: 'rec_' + now + '_' + Math.random().toString(36).slice(2, 6),\n    ts: ts,\n    timeStr: record.timeStr || formatTime(ts)\n  }));\n  write(RECORD_KEY, list.slice(0, 200));\n}\nfunction addStars(n) {\n  write(STAR_KEY, getStars() + n);\n}\nfunction isDoneToday(task) {\n  return task.lastDone === dateKey();\n}\nfunction streakFromDates(dates) {\n  var set = {};\n  dates.forEach(function (d) {\n    set[d] = true;\n  });\n  var d = new Date();\n  if (!set[dateKey(d)]) d.setDate(d.getDate() - 1);\n  var streak = 0;\n  while (set[dateKey(d)]) {\n    streak++;\n    d.setDate(d.getDate() - 1);\n  }\n  return streak;\n}\nfunction decorateTasks() {\n  var taskStat = read(TASKSTAT_KEY, {});\n  return getTasks().map(function (t) {\n    var s = taskStat[t.id] || {\n      dates: [],\n      totalEarned: 0\n    };\n    return Object.assign({}, t, {\n      doneToday: isDoneToday(t),\n      streak: streakFromDates(s.dates),\n      totalEarned: s.totalEarned\n    });\n  });\n}\nfunction decorateRewards() {\n  var stars = getStars();\n  return getRewards().map(function (r) {\n    return Object.assign({}, r, {\n      canRedeem: stars >= r.cost\n    });\n  });\n}\nfunction checkIn(id) {\n  var tasks = getTasks();\n  var target = null;\n  for (var i = 0; i < tasks.length; i++) {\n    if (tasks[i].id === id) {\n      target = tasks[i];\n      break;\n    }\n  }\n  if (!target) return {\n    ok: false,\n    msg: '任务不存在'\n  };\n  if (target.lastDone === dateKey()) return {\n    ok: false,\n    msg: '今天已经打过卡啦'\n  };\n  target.lastDone = dateKey();\n  saveTasks(tasks);\n  addStars(target.stars);\n  addRecord({\n    type: 'checkin',\n    refId: id,\n    title: '完成「' + target.name + '」',\n    stars: target.stars\n  });\n  var stat = getStat();\n  stat.totalEarned += target.stars;\n  if (stat.dates.indexOf(dateKey()) < 0) stat.dates.push(dateKey());\n  write(STAT_KEY, stat);\n  var taskStat = read(TASKSTAT_KEY, {});\n  if (!taskStat[id]) taskStat[id] = {\n    dates: [],\n    totalEarned: 0\n  };\n  taskStat[id].totalEarned += target.stars;\n  if (taskStat[id].dates.indexOf(dateKey()) < 0) taskStat[id].dates.push(dateKey());\n  write(TASKSTAT_KEY, taskStat);\n  var beforeBadges = calcBadges();\n  var fullBonus = grantFullBonusIfNeeded(dateKey());\n  var newBadges = diffNewBadges(beforeBadges);\n  return {\n    ok: true,\n    stars: target.stars,\n    fullBonus: fullBonus,\n    newBadges: newBadges\n  };\n}\nfunction redeem(id) {\n  var rewards = getRewards();\n  var target = null;\n  for (var i = 0; i < rewards.length; i++) {\n    if (rewards[i].id === id) {\n      target = rewards[i];\n      break;\n    }\n  }\n  if (!target) return {\n    ok: false,\n    msg: '奖励不存在'\n  };\n  var stars = getStars();\n  if (stars < target.cost) return {\n    ok: false,\n    msg: '星星还不够哦'\n  };\n  write(STAR_KEY, stars - target.cost);\n  addRecord({\n    type: 'redeem',\n    refId: id,\n    title: '兑换「' + target.name + '」',\n    stars: target.cost\n  });\n  var stat = getStat();\n  stat.redeemCount += 1;\n  write(STAT_KEY, stat);\n  return {\n    ok: true,\n    name: target.name,\n    cost: target.cost\n  };\n}\nfunction calcStreak() {\n  return streakFromDates(getStat().dates);\n}\n\n// 家长密码：纯本地存储，用于防止孩子误改规则或清空数据\nfunction hasParentPin() {\n  var p = read(PARENT_KEY, null);\n  return !!(p && /^\\d{4}$/.test(String(p.pin || '')));\n}\nfunction verifyParentPin(pin) {\n  var p = read(PARENT_KEY, null);\n  return !!(p && String(p.pin) === String(pin));\n}\nfunction setParentPin(pin) {\n  write(PARENT_KEY, {\n    pin: String(pin)\n  });\n}\nfunction clearParentPin() {\n  write(PARENT_KEY, '');\n}\nfunction hasCheckinOn(records, date, refId) {\n  for (var i = 0; i < records.length; i++) {\n    var r = records[i];\n    if (!r || r.type !== 'checkin' || !r.ts) continue;\n    if (refId && r.refId !== refId) continue;\n    if ((r.date || dateKey(new Date(r.ts))) === date) return true;\n  }\n  return false;\n}\nfunction canUndo(r) {\n  if (!r || !r.ts) return false;\n  if (r.type !== 'checkin' && r.type !== 'redeem') return false;\n  return (r.date || dateKey(new Date(r.ts))) === dateKey();\n}\nfunction undoRecord(id) {\n  var list = getRecords();\n  var idx = -1;\n  for (var i = 0; i < list.length; i++) {\n    if (list[i].id === id) {\n      idx = i;\n      break;\n    }\n  }\n  if (idx < 0) return {\n    ok: false,\n    msg: '记录不存在'\n  };\n  var r = list[idx];\n  if (!canUndo(r)) return {\n    ok: false,\n    msg: '只能撤销今天的记录'\n  };\n  if (!r.refId) return {\n    ok: false,\n    msg: '该记录暂不支持撤销'\n  };\n  list.splice(idx, 1);\n  write(RECORD_KEY, list);\n  var today = dateKey();\n  if (r.type === 'checkin') {\n    var tasks = getTasks();\n    for (var _i = 0; _i < tasks.length; _i++) {\n      if (tasks[_i].id === r.refId) {\n        tasks[_i].lastDone = '';\n        saveTasks(tasks);\n        break;\n      }\n    }\n    addStars(-r.stars);\n    var stat = getStat();\n    stat.totalEarned = Math.max(0, stat.totalEarned - r.stars);\n    if (!hasCheckinOn(list, today)) {\n      stat.dates = stat.dates.filter(function (d) {\n        return d !== today;\n      });\n    }\n    write(STAT_KEY, stat);\n    var taskStat = read(TASKSTAT_KEY, {});\n    if (taskStat[r.refId]) {\n      taskStat[r.refId].totalEarned = Math.max(0, taskStat[r.refId].totalEarned - r.stars);\n      if (!hasCheckinOn(list, today, r.refId)) {\n        taskStat[r.refId].dates = taskStat[r.refId].dates.filter(function (d) {\n          return d !== today;\n        });\n      }\n      write(TASKSTAT_KEY, taskStat);\n    }\n    revokeFullBonusIfNeeded(today);\n  } else if (r.type === 'redeem') {\n    addStars(r.stars);\n    var _stat = getStat();\n    _stat.redeemCount = Math.max(0, _stat.redeemCount - 1);\n    write(STAT_KEY, _stat);\n  }\n  return {\n    ok: true,\n    type: r.type\n  };\n}\nfunction recentDates(days, includeToday) {\n  var n = days || 7;\n  var end = includeToday ? 0 : 1;\n  var result = [];\n  var today = new Date();\n  for (var i = n; i >= end; i--) {\n    var d = new Date(today);\n    d.setDate(d.getDate() - i);\n    result.push(dateKey(d));\n  }\n  return result;\n}\nfunction isTaskDoneOn(taskId, date) {\n  var taskStat = read(TASKSTAT_KEY, {});\n  var s = taskStat[taskId];\n  return !!(s && s.dates && s.dates.indexOf(date) >= 0);\n}\nfunction getMakeupTasks(date) {\n  if (!date || recentDates(7, false).indexOf(date) < 0) return [];\n  return getTasks().map(function (t) {\n    return Object.assign({}, t, {\n      doneOnDate: isTaskDoneOn(t.id, date)\n    });\n  });\n}\nfunction makeupCheckIn(id, date) {\n  if (!date || recentDates(7, false).indexOf(date) < 0) {\n    return {\n      ok: false,\n      msg: '只能补最近 7 天的卡'\n    };\n  }\n  var tasks = getTasks();\n  var target = null;\n  for (var i = 0; i < tasks.length; i++) {\n    if (tasks[i].id === id) {\n      target = tasks[i];\n      break;\n    }\n  }\n  if (!target) return {\n    ok: false,\n    msg: '任务不存在'\n  };\n  if (isTaskDoneOn(id, date)) return {\n    ok: false,\n    msg: '这天已经打过卡啦'\n  };\n  var parts = date.split('-');\n  var ts = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 20, 0, 0).getTime();\n  var beforeBadges = calcBadges();\n  addStars(target.stars);\n  addRecord({\n    type: 'checkin',\n    refId: id,\n    date: date,\n    makeup: true,\n    ts: ts,\n    timeStr: formatTime(ts),\n    title: '补打卡「' + target.name + '」',\n    stars: target.stars\n  });\n  var stat = getStat();\n  stat.totalEarned += target.stars;\n  if (stat.dates.indexOf(date) < 0) stat.dates.push(date);\n  write(STAT_KEY, stat);\n  var taskStat = read(TASKSTAT_KEY, {});\n  if (!taskStat[id]) taskStat[id] = {\n    dates: [],\n    totalEarned: 0\n  };\n  taskStat[id].totalEarned += target.stars;\n  if (taskStat[id].dates.indexOf(date) < 0) taskStat[id].dates.push(date);\n  write(TASKSTAT_KEY, taskStat);\n  return {\n    ok: true,\n    stars: target.stars,\n    date: date,\n    newBadges: diffNewBadges(beforeBadges)\n  };\n}\nfunction dayDiff(a, b) {\n  var pa = a.split('-');\n  var pb = b.split('-');\n  var ta = Date.UTC(Number(pa[0]), Number(pa[1]) - 1, Number(pa[2]));\n  var tb = Date.UTC(Number(pb[0]), Number(pb[1]) - 1, Number(pb[2]));\n  return Math.round((tb - ta) / 86400000);\n}\nfunction recordDate(r) {\n  return r.date || dateKey(new Date(r.ts));\n}\nfunction tasksAllDoneOn(date) {\n  var tasks = getTasks();\n  if (!tasks.length) return false;\n  for (var i = 0; i < tasks.length; i++) {\n    if (!isTaskDoneOn(tasks[i].id, date)) return false;\n  }\n  return true;\n}\nfunction fullDatesList() {\n  var stat = getStat();\n  if (Array.isArray(stat.fullDates)) return stat.fullDates;\n  // 兼容旧版：从历史全勤奖励记录迁移\n  var dates = [];\n  getRecords().forEach(function (r) {\n    if (r && r.type === 'bonus' && r.date && dates.indexOf(r.date) < 0) dates.push(r.date);\n  });\n  return dates;\n}\nfunction grantFullBonusIfNeeded(date) {\n  if (!tasksAllDoneOn(date)) return false;\n  var stat = getStat();\n  var dates = fullDatesList();\n  if (dates.indexOf(date) >= 0) return false;\n  dates.push(date);\n  stat.fullDates = dates;\n  write(STAT_KEY, stat);\n  return true;\n}\nfunction revokeFullBonusIfNeeded(date) {\n  if (tasksAllDoneOn(date)) return;\n  var stat = getStat();\n  var dates = fullDatesList();\n  if (dates.indexOf(date) < 0) return;\n  stat.fullDates = dates.filter(function (d) {\n    return d !== date;\n  });\n  write(STAT_KEY, stat);\n}\nfunction calcBadges() {\n  var set = {};\n  getStat().dates.forEach(function (d) {\n    set[d] = true;\n  });\n  var sorted = Object.keys(set).sort();\n  var run = 0;\n  var prev = '';\n  var streakUnlock = {};\n  var _loop = function _loop(i) {\n    var d = sorted[i];\n    run = prev && dayDiff(prev, d) === 1 ? run + 1 : 1;\n    prev = d;\n    BADGE_DEFS.forEach(function (def) {\n      if (def.days && run >= def.days && streakUnlock[def.id] === undefined) {\n        streakUnlock[def.id] = d;\n      }\n    });\n  };\n  for (var i = 0; i < sorted.length; i++) {\n    _loop(i);\n  }\n  var stat = getStat();\n  var ctx = {\n    fullCount: fullDatesList().length,\n    totalEarned: stat.totalEarned || 0,\n    checkinDays: sorted.length,\n    redeemCount: stat.redeemCount || 0\n  };\n  return BADGE_DEFS.map(function (def) {\n    var unlockedAt = '';\n    if (def.days) unlockedAt = streakUnlock[def.id] || '';else if (def.full) unlockedAt = ctx.fullCount >= def.full ? '已达成' : '';else if (def.totalStars) unlockedAt = ctx.totalEarned >= def.totalStars ? '已达成' : '';else if (def.checkinDays) unlockedAt = ctx.checkinDays >= def.checkinDays ? '已达成' : '';else if (def.redeem) unlockedAt = ctx.redeemCount >= def.redeem ? '已达成' : '';\n    return Object.assign({}, def, {\n      unlocked: !!unlockedAt,\n      unlockedAt: unlockedAt || ''\n    });\n  });\n}\nfunction getBadgeCategories() {\n  return BADGE_CATEGORIES.slice();\n}\nfunction diffNewBadges(before) {\n  return calcBadges().filter(function (b) {\n    if (!b.unlocked) return false;\n    for (var i = 0; i < before.length; i++) {\n      if (before[i].id === b.id && before[i].unlocked) return false;\n    }\n    return true;\n  });\n}\nfunction getReminder() {\n  init();\n  var r = read(REMINDER_KEY, null);\n  // 旧版包含时间/星期配置，升级时统一迁移为默认开启\n  if (r && (r.time !== undefined || r.days !== undefined)) {\n    var migrated = {\n      enabled: true,\n      lastNotifyDate: r.lastNotifyDate || ''\n    };\n    write(REMINDER_KEY, migrated);\n    return migrated;\n  }\n  return {\n    enabled: r && r.enabled !== undefined ? !!r.enabled : defaultReminder.enabled,\n    lastNotifyDate: r && r.lastNotifyDate || ''\n  };\n}\nfunction saveReminder(r) {\n  write(REMINDER_KEY, Object.assign({}, defaultReminder, r || {}));\n}\nfunction getPendingTaskCount() {\n  var tasks = decorateTasks();\n  var n = 0;\n  tasks.forEach(function (t) {\n    if (!t.doneToday) n++;\n  });\n  return n;\n}\nvar B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';\n\n// 家长密码为 ASCII 数字，此处做轻量 base64 编解码，避免依赖各端 btoa/atob\nfunction base64Encode(str) {\n  var out = '';\n  for (var i = 0; i < str.length; i += 3) {\n    var c1 = str.charCodeAt(i);\n    var c2 = i + 1 < str.length ? str.charCodeAt(i + 1) : -1;\n    var c3 = i + 2 < str.length ? str.charCodeAt(i + 2) : -1;\n    out += B64_CHARS.charAt(c1 >> 2);\n    out += B64_CHARS.charAt((c1 & 3) << 4 | (c2 < 0 ? 0 : c2 >> 4));\n    out += c2 < 0 ? '=' : B64_CHARS.charAt((c2 & 15) << 2 | (c3 < 0 ? 0 : c3 >> 6));\n    out += c3 < 0 ? '=' : B64_CHARS.charAt(c3 & 63);\n  }\n  return out;\n}\nfunction base64Decode(str) {\n  var out = '';\n  for (var i = 0; i < str.length; i += 4) {\n    var e1 = B64_CHARS.indexOf(str.charAt(i));\n    var e2 = B64_CHARS.indexOf(str.charAt(i + 1));\n    var e3 = str.charAt(i + 2) === '=' ? -1 : B64_CHARS.indexOf(str.charAt(i + 2));\n    var e4 = str.charAt(i + 3) === '=' ? -1 : B64_CHARS.indexOf(str.charAt(i + 3));\n    if (e1 < 0 || e2 < 0) return '';\n    out += String.fromCharCode(e1 << 2 | e2 >> 4);\n    if (e3 >= 0) out += String.fromCharCode((e2 & 15) << 4 | e3 >> 2);\n    if (e4 >= 0) out += String.fromCharCode((e3 & 3) << 6 | e4);\n  }\n  return out;\n}\nfunction exportData() {\n  init();\n  var data = {};\n  BACKUP_KEYS.forEach(function (k) {\n    data[k] = read(k, null);\n  });\n  var parent = data[PARENT_KEY];\n  if (parent && parent.pin) {\n    data[PARENT_KEY] = {\n      encoding: 'base64',\n      pin: base64Encode(String(parent.pin))\n    };\n  }\n  return {\n    app: 'starcheck',\n    version: 1,\n    exportedAt: new Date().toISOString(),\n    data: data\n  };\n}\nfunction importData(input) {\n  var payload = input;\n  if (typeof input === 'string') {\n    try {\n      payload = JSON.parse(input);\n    } catch (e) {\n      return {\n        ok: false,\n        msg: '备份内容不是有效的 JSON'\n      };\n    }\n  }\n  if (!payload || payload.app !== 'starcheck' || !payload.data || _typeof(payload.data) !== 'object') {\n    return {\n      ok: false,\n      msg: '备份文件格式不正确'\n    };\n  }\n  var d = payload.data;\n  if (!Array.isArray(d[TASK_KEY]) || !Array.isArray(d[REWARD_KEY]) || !Array.isArray(d[RECORD_KEY]) || typeof d[STAR_KEY] !== 'number') {\n    return {\n      ok: false,\n      msg: '备份数据不完整'\n    };\n  }\n  BACKUP_KEYS.forEach(function (k) {\n    if (d[k] === undefined || d[k] === null) return;\n    if (k === PARENT_KEY && d[k].encoding === 'base64' && typeof d[k].pin === 'string') {\n      write(k, {\n        pin: base64Decode(d[k].pin)\n      });\n    } else {\n      write(k, d[k]);\n    }\n  });\n  write(INIT_KEY, true);\n  return {\n    ok: true\n  };\n}\nfunction resetAll(options) {\n  write(INIT_KEY, false);\n  init();\n  if (options && options.clearParent) clearParentPin();\n}\nmodule.exports = {\n  getTasks: getTasks,\n  saveTasks: saveTasks,\n  getRewards: getRewards,\n  saveRewards: saveRewards,\n  getStars: getStars,\n  getRecords: getRecords,\n  getStat: getStat,\n  getProfile: getProfile,\n  saveProfile: saveProfile,\n  getDailyStats: getDailyStats,\n  decorateTasks: decorateTasks,\n  decorateRewards: decorateRewards,\n  checkIn: checkIn,\n  redeem: redeem,\n  calcStreak: calcStreak,\n  hasParentPin: hasParentPin,\n  verifyParentPin: verifyParentPin,\n  setParentPin: setParentPin,\n  clearParentPin: clearParentPin,\n  canUndo: canUndo,\n  undoRecord: undoRecord,\n  recentDates: recentDates,\n  getMakeupTasks: getMakeupTasks,\n  makeupCheckIn: makeupCheckIn,\n  calcBadges: calcBadges,\n  getBadgeCategories: getBadgeCategories,\n  getReminder: getReminder,\n  saveReminder: saveReminder,\n  getPendingTaskCount: getPendingTaskCount,\n  exportData: exportData,\n  importData: importData,\n  resetAll: resetAll\n};//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vdXRpbHMvc3RvcmUuanMiXSwibmFtZXMiOlsiSU5JVF9LRVkiLCJUQVNLX0tFWSIsIlJFV0FSRF9LRVkiLCJTVEFSX0tFWSIsIlJFQ09SRF9LRVkiLCJTVEFUX0tFWSIsIlRBU0tTVEFUX0tFWSIsIlBST0ZJTEVfS0VZIiwiVEhFTUVfS0VZIiwiUEFSRU5UX0tFWSIsIlJFTUlOREVSX0tFWSIsIkJBREdFX0RFRlMiLCJpZCIsImljb24iLCJuYW1lIiwiZGVzYyIsImRheXMiLCJjYXRlZ29yeSIsImZ1bGwiLCJ0b3RhbFN0YXJzIiwiY2hlY2tpbkRheXMiLCJyZWRlZW0iLCJCQURHRV9DQVRFR09SSUVTIiwiZGVmYXVsdFJlbWluZGVyIiwiZW5hYmxlZCIsImxhc3ROb3RpZnlEYXRlIiwiQkFDS1VQX0tFWVMiLCJkZWZhdWx0UHJvZmlsZSIsImF2YXRhciIsImF2YXRhckltYWdlIiwic2lnbmF0dXJlIiwiZGVmYXVsdFRhc2tzIiwic3RhcnMiLCJsYXN0RG9uZSIsImRlZmF1bHRSZXdhcmRzIiwiY29zdCIsInBhZCIsIm4iLCJkYXRlS2V5IiwiZGF0ZSIsImQiLCJEYXRlIiwiZ2V0RnVsbFllYXIiLCJnZXRNb250aCIsImdldERhdGUiLCJmb3JtYXRUaW1lIiwidHMiLCJnZXRIb3VycyIsImdldE1pbnV0ZXMiLCJyZWFkIiwia2V5IiwiZmFsbGJhY2siLCJ2IiwidW5pIiwiZ2V0U3RvcmFnZVN5bmMiLCJ1bmRlZmluZWQiLCJlIiwid3JpdGUiLCJ2YWx1ZSIsInNldFN0b3JhZ2VTeW5jIiwiaW5pdCIsImRhdGVzIiwidG90YWxFYXJuZWQiLCJyZWRlZW1Db3VudCIsImZ1bGxEYXRlcyIsImdldFRhc2tzIiwic2F2ZVRhc2tzIiwibGlzdCIsImdldFJld2FyZHMiLCJzYXZlUmV3YXJkcyIsImdldFN0YXJzIiwiZ2V0UmVjb3JkcyIsImdldFN0YXQiLCJnZXRQcm9maWxlIiwicCIsIk9iamVjdCIsImFzc2lnbiIsInNhdmVQcm9maWxlIiwicHJvZmlsZSIsImdldERhaWx5U3RhdHMiLCJtYXAiLCJ0b2RheSIsImkiLCJzZXREYXRlIiwiayIsImVhcm5lZCIsInNwZW50IiwiY291bnQiLCJmb3JFYWNoIiwiciIsInR5cGUiLCJrZXlzIiwic29ydCIsImFkZFJlY29yZCIsInJlY29yZCIsIm5vdyIsInVuc2hpZnQiLCJNYXRoIiwicmFuZG9tIiwidG9TdHJpbmciLCJzbGljZSIsInRpbWVTdHIiLCJhZGRTdGFycyIsImlzRG9uZVRvZGF5IiwidGFzayIsInN0cmVha0Zyb21EYXRlcyIsInNldCIsInN0cmVhayIsImRlY29yYXRlVGFza3MiLCJ0YXNrU3RhdCIsInQiLCJzIiwiZG9uZVRvZGF5IiwiZGVjb3JhdGVSZXdhcmRzIiwiY2FuUmVkZWVtIiwiY2hlY2tJbiIsInRhc2tzIiwidGFyZ2V0IiwibGVuZ3RoIiwib2siLCJtc2ciLCJyZWZJZCIsInRpdGxlIiwic3RhdCIsImluZGV4T2YiLCJwdXNoIiwiYmVmb3JlQmFkZ2VzIiwiY2FsY0JhZGdlcyIsImZ1bGxCb251cyIsImdyYW50RnVsbEJvbnVzSWZOZWVkZWQiLCJuZXdCYWRnZXMiLCJkaWZmTmV3QmFkZ2VzIiwicmV3YXJkcyIsImNhbGNTdHJlYWsiLCJoYXNQYXJlbnRQaW4iLCJ0ZXN0IiwiU3RyaW5nIiwicGluIiwidmVyaWZ5UGFyZW50UGluIiwic2V0UGFyZW50UGluIiwiY2xlYXJQYXJlbnRQaW4iLCJoYXNDaGVja2luT24iLCJyZWNvcmRzIiwiY2FuVW5kbyIsInVuZG9SZWNvcmQiLCJpZHgiLCJzcGxpY2UiLCJtYXgiLCJmaWx0ZXIiLCJyZXZva2VGdWxsQm9udXNJZk5lZWRlZCIsInJlY2VudERhdGVzIiwiaW5jbHVkZVRvZGF5IiwiZW5kIiwicmVzdWx0IiwiaXNUYXNrRG9uZU9uIiwidGFza0lkIiwiZ2V0TWFrZXVwVGFza3MiLCJkb25lT25EYXRlIiwibWFrZXVwQ2hlY2tJbiIsInBhcnRzIiwic3BsaXQiLCJOdW1iZXIiLCJnZXRUaW1lIiwibWFrZXVwIiwiZGF5RGlmZiIsImEiLCJiIiwicGEiLCJwYiIsInRhIiwiVVRDIiwidGIiLCJyb3VuZCIsInJlY29yZERhdGUiLCJ0YXNrc0FsbERvbmVPbiIsImZ1bGxEYXRlc0xpc3QiLCJBcnJheSIsImlzQXJyYXkiLCJzb3J0ZWQiLCJydW4iLCJwcmV2Iiwic3RyZWFrVW5sb2NrIiwiZGVmIiwiY3R4IiwiZnVsbENvdW50IiwidW5sb2NrZWRBdCIsInVubG9ja2VkIiwiZ2V0QmFkZ2VDYXRlZ29yaWVzIiwiYmVmb3JlIiwiZ2V0UmVtaW5kZXIiLCJ0aW1lIiwibWlncmF0ZWQiLCJzYXZlUmVtaW5kZXIiLCJnZXRQZW5kaW5nVGFza0NvdW50IiwiQjY0X0NIQVJTIiwiYmFzZTY0RW5jb2RlIiwic3RyIiwib3V0IiwiYzEiLCJjaGFyQ29kZUF0IiwiYzIiLCJjMyIsImNoYXJBdCIsImJhc2U2NERlY29kZSIsImUxIiwiZTIiLCJlMyIsImU0IiwiZnJvbUNoYXJDb2RlIiwiZXhwb3J0RGF0YSIsImRhdGEiLCJwYXJlbnQiLCJlbmNvZGluZyIsImFwcCIsInZlcnNpb24iLCJleHBvcnRlZEF0IiwidG9JU09TdHJpbmciLCJpbXBvcnREYXRhIiwiaW5wdXQiLCJwYXlsb2FkIiwiSlNPTiIsInBhcnNlIiwicmVzZXRBbGwiLCJvcHRpb25zIiwiY2xlYXJQYXJlbnQiLCJtb2R1bGUiLCJleHBvcnRzIl0sIm1hcHBpbmdzIjoiO0FBQUE7O0FBRUEsSUFBTUEsUUFBUSxHQUFHLGdCQUFnQjtBQUNqQyxJQUFNQyxRQUFRLEdBQUcsaUJBQWlCO0FBQ2xDLElBQU1DLFVBQVUsR0FBRyxtQkFBbUI7QUFDdEMsSUFBTUMsUUFBUSxHQUFHLGlCQUFpQjtBQUNsQyxJQUFNQyxVQUFVLEdBQUcsbUJBQW1CO0FBQ3RDLElBQU1DLFFBQVEsR0FBRyxpQkFBaUI7QUFDbEMsSUFBTUMsWUFBWSxHQUFHLHFCQUFxQjtBQUMxQyxJQUFNQyxXQUFXLEdBQUcsbUJBQW1CO0FBQ3ZDLElBQU1DLFNBQVMsR0FBRyxpQkFBaUI7QUFDbkMsSUFBTUMsVUFBVSxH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RUFBRUEsVUFBVTtFQUN0QkMsT0FBTyxFQUFFQSxPQUFPO0VBQ2hCQyxVQUFVLEVBQUVBLFVBQVU7RUFDdEJJLFdBQVcsRUFBRUEsV0FBVztFQUN4QkUsYUFBYSxFQUFFQSxhQUFhO0VBQzVCNkIsYUFBYSxFQUFFQSxhQUFhO0VBQzVCSyxlQUFlLEVBQUVBLGVBQWU7RUFDaENFLE9BQU8sRUFBRUEsT0FBTztFQUNoQjlGLE1BQU0sRUFBRUEsTUFBTTtFQUNkZ0gsVUFBVSxFQUFFQSxVQUFVO0VBQ3RCQyxZQUFZLEVBQUVBLFlBQVk7RUFDMUJJLGVBQWUsRUFBRUEsZUFBZTtFQUNoQ0MsWUFBWSxFQUFFQSxZQUFZO0VBQzFCQyxjQUFjLEVBQUVBLGNBQWM7RUFDOUJHLE9BQU8sRUFBRUEsT0FBTztFQUNoQkMsVUFBVSxFQUFFQSxVQUFVO0VBQ3RCTSxXQUFXLEVBQUVBLFdBQVc7RUFDeEJNLGNBQWMsRUFBRUEsY0FBYztFQUM5QkUsYUFBYSxFQUFFQSxhQUFhO0VBQzVCL0IsVUFBVSxFQUFFQSxVQUFVO0VBQ3RCNEQsa0JBQWtCLEVBQUVBLGtCQUFrQjtFQUN0Q0UsV0FBVyxFQUFFQSxXQUFXO0VBQ3hCRyxZQUFZLEVBQUVBLFlBQVk7RUFDMUJDLG1CQUFtQixFQUFFQSxtQkFBbUI7RUFDeENnQixVQUFVLEVBQUVBLFVBQVU7RUFDdEJRLFVBQVUsRUFBRUEsVUFBVTtFQUN0QkssUUFBUSxFQUFFQTtBQUNaLENBQUMiLCJmaWxlIjoiMTUuanMiLCJzb3VyY2VzQ29udGVudCI6WyIvLyDotavotavmiZPljaEgLSDmnKzlnLDmlbDmja7lrZjlgqjkuI7kuJrliqHpgLvovpFcblxuY29uc3QgSU5JVF9LRVkgPSAnc3RhcmNoZWNrX2luaXQnXG5jb25zdCBUQVNLX0tFWSA9ICdzdGFyY2hlY2tfdGFza3MnXG5jb25zdCBSRVdBUkRfS0VZID0gJ3N0YXJjaGVja19yZXdhcmRzJ1xuY29uc3QgU1RBUl9LRVkgPSAnc3RhcmNoZWNrX3N0YXJzJ1xuY29uc3QgUkVDT1JEX0tFWSA9ICdzdGFyY2hlY2tfcmVjb3JkcydcbmNvbnN0IFNUQVRfS0VZID0gJ3N0YXJjaGVja19zdGF0cydcbmNvbnN0IFRBU0tTVEFUX0tFWSA9ICdzdGFyY2hlY2tfdGFza3N0YXRzJ1xuY29uc3QgUFJPRklMRV9LRVkgPSAnc3RhcmNoZWNrX3Byb2ZpbGUnXG5jb25zdCBUSEVNRV9LRVkgPSAnc3RhcmNoZWNrX3RoZW1lJ1xuY29uc3QgUEFSRU5UX0tFWSA9ICdzdGFyY2hlY2tfcGFyZW50J1xuY29uc3QgUkVNSU5ERVJfS0VZID0gJ3N0YXJjaGVja19yZW1pbmRlcidcblxuY29uc3QgQkFER0VfREVGUyA9IFtcbiAgeyBpZDogJ3N0cmVhazMnLCBpY29uOiAn8J+MsScsIG5hbWU6ICflsI/moJHoi5cnLCBkZXNjOiAn6L+e57ut5omT5Y2hIDMg5aSpJywgZGF5czogMywgY2F0ZWdvcnk6ICflnZrmjIEnIH0sXG4gIHsgaWQ6ICdzdHJlYWs3JywgaWNvbjogJ+KtkCcsIG5hbWU6ICfmmJ/mmJ/mlrDmmJ8nLCBkZXNjOiAn6L+e57ut5omT5Y2hIDcg5aSpJywgZGF5czogNywgY2F0ZWdvcnk6ICflnZrmjIEnIH0sXG4gIHsgaWQ6ICdzdHJlYWsyMScsIGljb246ICfwn4+FJywgbmFtZTogJ+WdmuaMgei+vuS6uicsIGRlc2M6ICfov57nu63miZPljaEgMjEg5aSpJywgZGF5czogMjEsIGNhdGVnb3J5OiAn5Z2a5oyBJyB9LFxuICB7IGlkOiAnc3RyZWFrMzAnLCBpY29uOiAn8J+RkScsIG5hbWU6ICfmiZPljaHnjovogIUnLCBkZXNjOiAn6L+e57ut5omT5Y2hIDMwIOWkqScsIGRheXM6IDMwLCBjYXRlZ29yeTogJ+WdmuaMgScgfSxcbiAgeyBpZDogJ3N0cmVhazYwJywgaWNvbjogJ/Cfko4nLCBuYW1lOiAn6Zeq6ICA5oGS5b+DJywgZGVzYzogJ+i/nue7reaJk+WNoSA2MCDlpKknLCBkYXlzOiA2MCwgY2F0ZWdvcnk6ICflnZrmjIEnIH0sXG4gIHsgaWQ6ICdzdHJlYWsxMDAnLCBpY29uOiAn8J+agCcsIG5hbWU6ICfnmb7ml6XkuYvmmJ8nLCBkZXNjOiAn6L+e57ut5omT5Y2hIDEwMCDlpKknLCBkYXlzOiAxMDAsIGNhdGVnb3J5OiAn5Z2a5oyBJyB9LFxuICB7IGlkOiAnZnVsbDEnLCBpY29uOiAn8J+OiScsIG5hbWU6ICflhajli6TliJ3kvZPpqownLCBkZXNjOiAn5a6M5oiQIDEg5qyh5LuK5pel5YWo5YukJywgZnVsbDogMSwgY2F0ZWdvcnk6ICflhajli6QnIH0sXG4gIHsgaWQ6ICdmdWxsMTAnLCBpY29uOiAn8J+PhicsIG5hbWU6ICflhajli6TlsI/og73miYsnLCBkZXNjOiAn5a6M5oiQIDEwIOasoeS7iuaXpeWFqOWLpCcsIGZ1bGw6IDEwLCBjYXRlZ29yeTogJ+WFqOWLpCcgfSxcbiAgeyBpZDogJ2Z1bGwzMCcsIGljb246ICfwn46W77iPJywgbmFtZTogJ+WFqOWLpOaooeiMg+eUnycsIGRlc2M6ICflrozmiJAgMzAg5qyh5LuK5pel5YWo5YukJywgZnVsbDogMzAsIGNhdGVnb3J5OiAn5YWo5YukJyB9LFxuICB7IGlkOiAnc3RhcnM1MCcsIGljb246ICfwn4yfJywgbmFtZTogJ+Wwj+Wwj+aUtuiXj+WuticsIGRlc2M6ICfntK/orqHojrflvpcgNTAg6aKX5pifJywgdG90YWxTdGFyczogNTAsIGNhdGVnb3J5OiAn56ev57SvJyB9LFxuICB7IGlkOiAnc3RhcnMyMDAnLCBpY29uOiAn4pyoJywgbmFtZTogJ+aYn+aYn+WCqOiThOe9kCcsIGRlc2M6ICfntK/orqHojrflvpcgMjAwIOmil+aYnycsIHRvdGFsU3RhcnM6IDIwMCwgY2F0ZWdvcnk6ICfnp6/ntK8nIH0sXG4gIHsgaWQ6ICdzdGFyczUwMCcsIGljb246ICfwn4yIJywgbmFtZTogJ+aYn+WFiea7oea7oScsIGRlc2M6ICfntK/orqHojrflvpcgNTAwIOmil+aYnycsIHRvdGFsU3RhcnM6IDUwMCwgY2F0ZWdvcnk6ICfnp6/ntK8nIH0sXG4gIHsgaWQ6ICdzdGFyczEwMDAnLCBpY29uOiAn8J+PsCcsIG5hbWU6ICfmmJ/mmJ/ln47loKEnLCBkZXNjOiAn57Sv6K6h6I635b6XIDEwMDAg6aKX5pifJywgdG90YWxTdGFyczogMTAwMCwgY2F0ZWdvcnk6ICfnp6/ntK8nIH0sXG4gIHsgaWQ6ICdkYXlzNycsIGljb246ICfwn5OFJywgbmFtZTogJ+S4gOWRqOebuOS8tCcsIGRlc2M6ICfntK/orqHmiZPljaEgNyDlpKknLCBjaGVja2luRGF5czogNywgY2F0ZWdvcnk6ICfnp6/ntK8nIH0sXG4gIHsgaWQ6ICdkYXlzMzAnLCBpY29uOiAn8J+Xk++4jycsIG5hbWU6ICfmnIjluqbkvJnkvLQnLCBkZXNjOiAn57Sv6K6h5omT5Y2hIDMwIOWkqScsIGNoZWNraW5EYXlzOiAzMCwgY2F0ZWdvcnk6ICfnp6/ntK8nIH0sXG4gIHsgaWQ6ICdkYXlzMTAwJywgaWNvbjogJ/CfjI0nLCBuYW1lOiAn55m+5pel5peF56iLJywgZGVzYzogJ+e0r+iuoeaJk+WNoSAxMDAg5aSpJywgY2hlY2tpbkRheXM6IDEwMCwgY2F0ZWdvcnk6ICfnp6/ntK8nIH0sXG4gIHsgaWQ6ICdyZWRlZW0xJywgaWNvbjogJ/CfjoEnLCBuYW1lOiAn56ys5LiA5qyh5YWR5o2iJywgZGVzYzogJ+WFkeaNoiAxIOasoeWlluWKsScsIHJlZGVlbTogMSwgY2F0ZWdvcnk6ICflhZHmjaInIH0sXG4gIHsgaWQ6ICdyZWRlZW0xMCcsIGljb246ICfwn5uN77iPJywgbmFtZTogJ+WlluWKsei+vuS6uicsIGRlc2M6ICflhZHmjaIgMTAg5qyh5aWW5YqxJywgcmVkZWVtOiAxMCwgY2F0ZWdvcnk6ICflhZHmjaInIH0sXG4gIHsgaWQ6ICdyZWRlZW0zMCcsIGljb246ICfwn46KJywgbmFtZTogJ+WFkeaNouWkp+W4iCcsIGRlc2M6ICflhZHmjaIgMzAg5qyh5aWW5YqxJywgcmVkZWVtOiAzMCwgY2F0ZWdvcnk6ICflhZHmjaInIH0sXG5dXG5cbmNvbnN0IEJBREdFX0NBVEVHT1JJRVMgPSBbJ+WdmuaMgScsICflhajli6QnLCAn56ev57SvJywgJ+WFkeaNoiddXG5cbmNvbnN0IGRlZmF1bHRSZW1pbmRlciA9IHtcbiAgZW5hYmxlZDogdHJ1ZSxcbiAgbGFzdE5vdGlmeURhdGU6ICcnLFxufVxuXG5jb25zdCBCQUNLVVBfS0VZUyA9IFtcbiAgVEFTS19LRVksIFJFV0FSRF9LRVksIFNUQVJfS0VZLCBSRUNPUkRfS0VZLFxuICBTVEFUX0tFWSwgVEFTS1NUQVRfS0VZLCBQUk9GSUxFX0tFWSwgVEhFTUVfS0VZLCBQQVJFTlRfS0VZLCBSRU1JTkRFUl9LRVlcbl1cblxuY29uc3QgZGVmYXVsdFByb2ZpbGUgPSB7XG4gIG5hbWU6ICfotavotavlrp3lrp0nLFxuICBhdmF0YXI6ICfwn6eSJyxcbiAgYXZhdGFySW1hZ2U6ICcnLFxuICBzaWduYXR1cmU6ICflnZrmjIHmr4/kuIDlpKnvvIzmmJ/mmJ/otormlJLotorlpJonLFxufVxuXG5jb25zdCBkZWZhdWx0VGFza3MgPSBbXG4gIHsgaWQ6ICd0MScsIG5hbWU6ICfor63mlofkvZzkuJonLCBpY29uOiAn8J+TlicsIHN0YXJzOiAyLCBsYXN0RG9uZTogJycgfSxcbiAgeyBpZDogJ3QyJywgbmFtZTogJ+aVsOWtpue7g+S5oCcsIGljb246ICfinpcnLCBzdGFyczogMiwgbGFzdERvbmU6ICcnIH0sXG4gIHsgaWQ6ICd0MycsIG5hbWU6ICfoi7Hor63ljZXor40nLCBpY29uOiAn8J+UpCcsIHN0YXJzOiAyLCBsYXN0RG9uZTogJycgfSxcbiAgeyBpZDogJ3Q0JywgbmFtZTogJ+ivvuWklumYheivuycsIGljb246ICfwn5OaJywgc3RhcnM6IDEsIGxhc3REb25lOiAnJyB9LFxuICB7IGlkOiAndDUnLCBuYW1lOiAn5pW055CG5Lmm5YyFJywgaWNvbjogJ/CfjpInLCBzdGFyczogMSwgbGFzdERvbmU6ICcnIH0sXG5dXG5cbmNvbnN0IGRlZmF1bHRSZXdhcmRzID0gW1xuICB7IGlkOiAncjEnLCBuYW1lOiAn55yL5Yqo55S754mHIDMwIOWIhumSnycsIGljb246ICfwn5O6JywgY29zdDogMTAgfSxcbiAgeyBpZDogJ3IyJywgbmFtZTogJ+S4gOS4quWGsOa3h+a3iycsIGljb246ICfwn42mJywgY29zdDogMTUgfSxcbiAgeyBpZDogJ3IzJywgbmFtZTogJ+eOqea4uOaIjyAyMCDliIbpkp8nLCBpY29uOiAn8J+OricsIGNvc3Q6IDIwIH0sXG4gIHsgaWQ6ICdyNCcsIG5hbWU6ICflkajmnKvljrvlhazlm60nLCBpY29uOiAn8J+MsycsIGNvc3Q6IDMwIH0sXG4gIHsgaWQ6ICdyNScsIG5hbWU6ICfkubDkuIDmnKzmlrDnu5jmnKwnLCBpY29uOiAn8J+TlScsIGNvc3Q6IDQwIH0sXG5dXG5cbmZ1bmN0aW9uIHBhZChuKSB7XG4gIHJldHVybiBuIDwgMTAgPyAnMCcgKyBuIDogJycgKyBuXG59XG5cbmZ1bmN0aW9uIGRhdGVLZXkoZGF0ZSkge1xuICBjb25zdCBkID0gZGF0ZSB8fCBuZXcgRGF0ZSgpXG4gIHJldHVybiBkLmdldEZ1bGxZZWFyKCkgKyAnLScgKyBwYWQoZC5nZXRNb250aCgpICsgMSkgKyAnLScgKyBwYWQoZC5nZXREYXRlKCkpXG59XG5cbmZ1bmN0aW9uIGZvcm1hdFRpbWUodHMpIHtcbiAgY29uc3QgZCA9IG5ldyBEYXRlKHRzKVxuICByZXR1cm4gKGQuZ2V0TW9udGgoKSArIDEpICsgJ+aciCcgKyBkLmdldERhdGUoKSArICfml6UgJyArIHBhZChkLmdldEhvdXJzKCkpICsgJzonICsgcGFkKGQuZ2V0TWludXRlcygpKVxufVxuXG5mdW5jdGlvbiByZWFkKGtleSwgZmFsbGJhY2spIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gdW5pLmdldFN0b3JhZ2VTeW5jKGtleSlcbiAgICBpZiAodiA9PT0gJycgfHwgdiA9PT0gdW5kZWZpbmVkIHx8IHYgPT09IG51bGwpIHJldHVybiBmYWxsYmFja1xuICAgIHJldHVybiB2XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICByZXR1cm4gZmFsbGJhY2tcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZShrZXksIHZhbHVlKSB7XG4gIHRyeSB7XG4gICAgdW5pLnNldFN0b3JhZ2VTeW5jKGtleSwgdmFsdWUpXG4gIH0gY2F0Y2ggKGUpIHt9XG59XG5cbmZ1bmN0aW9uIGluaXQoKSB7XG4gIGlmICghcmVhZChJTklUX0tFWSwgZmFsc2UpKSB7XG4gICAgd3JpdGUoVEFTS19LRVksIGRlZmF1bHRUYXNrcylcbiAgICB3cml0ZShSRVdBUkRfS0VZLCBkZWZhdWx0UmV3YXJkcylcbiAgICB3cml0ZShTVEFSX0tFWSwgMClcbiAgICB3cml0ZShSRUNPUkRfS0VZLCBbXSlcbiAgICB3cml0ZShTVEFUX0tFWSwgeyBkYXRlczogW10sIHRvdGFsRWFybmVkOiAwLCByZWRlZW1Db3VudDogMCwgZnVsbERhdGVzOiBbXSB9KVxuICAgIHdyaXRlKFRBU0tTVEFUX0tFWSwge30pXG4gICAgd3JpdGUoUFJPRklMRV9LRVksIGRlZmF1bHRQcm9maWxlKVxuICAgIHdyaXRlKFJFTUlOREVSX0tFWSwgZGVmYXVsdFJlbWluZGVyKVxuICAgIHdyaXRlKElOSVRfS0VZLCB0cnVlKVxuICB9XG59XG5cbmZ1bmN0aW9uIGdldFRhc2tzKCkge1xuICBpbml0KClcbiAgcmV0dXJuIHJlYWQoVEFTS19LRVksIFtdKVxufVxuXG5mdW5jdGlvbiBzYXZlVGFza3MobGlzdCkge1xuICB3cml0ZShUQVNLX0tFWSwgbGlzdClcbn1cblxuZnVuY3Rpb24gZ2V0UmV3YXJkcygpIHtcbiAgaW5pdCgpXG4gIHJldHVybiByZWFkKFJFV0FSRF9LRVksIFtdKVxufVxuXG5mdW5jdGlvbiBzYXZlUmV3YXJkcyhsaXN0KSB7XG4gIHdyaXRlKFJFV0FSRF9LRVksIGxpc3QpXG59XG5cbmZ1bmN0aW9uIGdldFN0YXJzKCkge1xuICBpbml0KClcbiAgcmV0dXJuIHJlYWQoU1RBUl9LRVksIDApXG59XG5cbmZ1bmN0aW9uIGdldFJlY29yZHMoKSB7XG4gIGluaXQoKVxuICByZXR1cm4gcmVhZChSRUNPUkRfS0VZLCBbXSlcbn1cblxuZnVuY3Rpb24gZ2V0U3RhdCgpIHtcbiAgaW5pdCgpXG4gIHJldHVybiByZWFkKFNUQVRfS0VZLCB7IGRhdGVzOiBbXSwgdG90YWxFYXJuZWQ6IDAsIHJlZGVlbUNvdW50OiAwIH0pXG59XG5cbmZ1bmN0aW9uIGdldFByb2ZpbGUoKSB7XG4gIGluaXQoKVxuICBjb25zdCBwID0gcmVhZChQUk9GSUxFX0tFWSwgbnVsbClcbiAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIGRlZmF1bHRQcm9maWxlLCBwIHx8IHt9KVxufVxuXG5mdW5jdGlvbiBzYXZlUHJvZmlsZShwcm9maWxlKSB7XG4gIHdyaXRlKFBST0ZJTEVfS0VZLCBPYmplY3QuYXNzaWduKHt9LCBkZWZhdWx0UHJvZmlsZSwgcHJvZmlsZSB8fCB7fSkpXG59XG5cbmZ1bmN0aW9uIGdldERhaWx5U3RhdHMoZGF5cykge1xuICBjb25zdCBuID0gZGF5cyB8fCA3XG4gIGNvbnN0IG1hcCA9IHt9XG4gIGNvbnN0IHRvZGF5ID0gbmV3IERhdGUoKVxuICBmb3IgKGxldCBpID0gbiAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgY29uc3QgZCA9IG5ldyBEYXRlKHRvZGF5KVxuICAgIGQuc2V0RGF0ZShkLmdldERhdGUoKSAtIGkpXG4gICAgY29uc3QgayA9IGRhdGVLZXkoZClcbiAgICBtYXBba10gPSB7IGRhdGU6IGssIGVhcm5lZDogMCwgc3BlbnQ6IDAsIGNvdW50OiAwIH1cbiAgfVxuICBnZXRSZWNvcmRzKCkuZm9yRWFjaChmdW5jdGlvbiAocikge1xuICAgIGlmICghciB8fCAhci50cykgcmV0dXJuXG4gICAgY29uc3QgayA9IGRhdGVLZXkobmV3IERhdGUoci50cykpXG4gICAgaWYgKCFtYXBba10pIHJldHVyblxuICAgIGlmIChyLnR5cGUgPT09ICdjaGVja2luJyB8fCByLnR5cGUgPT09ICdib251cycpIHtcbiAgICAgIG1hcFtrXS5lYXJuZWQgKz0gci5zdGFyc1xuICAgICAgaWYgKHIudHlwZSA9PT0gJ2NoZWNraW4nKSBtYXBba10uY291bnQgKz0gMVxuICAgIH0gZWxzZSBpZiAoci50eXBlID09PSAncmVkZWVtJykge1xuICAgICAgbWFwW2tdLnNwZW50ICs9IHIuc3RhcnNcbiAgICB9XG4gIH0pXG4gIHJldHVybiBPYmplY3Qua2V5cyhtYXApLnNvcnQoKS5tYXAoZnVuY3Rpb24gKGspIHtcbiAgICByZXR1cm4gbWFwW2tdXG4gIH0pXG59XG5cbmZ1bmN0aW9uIGFkZFJlY29yZChyZWNvcmQpIHtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKVxuICBjb25zdCB0cyA9IHJlY29yZC50cyB8fCBub3dcbiAgY29uc3QgbGlzdCA9IGdldFJlY29yZHMoKVxuICBsaXN0LnVuc2hpZnQoT2JqZWN0LmFzc2lnbih7fSwgcmVjb3JkLCB7XG4gICAgaWQ6ICdyZWNfJyArIG5vdyArICdfJyArIE1hdGgucmFuZG9tKCkudG9TdHJpbmcoMzYpLnNsaWNlKDIsIDYpLFxuICAgIHRzOiB0cyxcbiAgICB0aW1lU3RyOiByZWNvcmQudGltZVN0ciB8fCBmb3JtYXRUaW1lKHRzKSxcbiAgfSkpXG4gIHdyaXRlKFJFQ09SRF9LRVksIGxpc3Quc2xpY2UoMCwgMjAwKSlcbn1cblxuZnVuY3Rpb24gYWRkU3RhcnMobikge1xuICB3cml0ZShTVEFSX0tFWSwgZ2V0U3RhcnMoKSArIG4pXG59XG5cbmZ1bmN0aW9uIGlzRG9uZVRvZGF5KHRhc2spIHtcbiAgcmV0dXJuIHRhc2subGFzdERvbmUgPT09IGRhdGVLZXkoKVxufVxuXG5mdW5jdGlvbiBzdHJlYWtGcm9tRGF0ZXMoZGF0ZXMpIHtcbiAgY29uc3Qgc2V0ID0ge31cbiAgZGF0ZXMuZm9yRWFjaChmdW5jdGlvbiAoZCkge1xuICAgIHNldFtkXSA9IHRydWVcbiAgfSlcbiAgY29uc3QgZCA9IG5ldyBEYXRlKClcbiAgaWYgKCFzZXRbZGF0ZUtleShkKV0pIGQuc2V0RGF0ZShkLmdldERhdGUoKSAtIDEpXG4gIGxldCBzdHJlYWsgPSAwXG4gIHdoaWxlIChzZXRbZGF0ZUtleShkKV0pIHtcbiAgICBzdHJlYWsrK1xuICAgIGQuc2V0RGF0ZShkLmdldERhdGUoKSAtIDEpXG4gIH1cbiAgcmV0dXJuIHN0cmVha1xufVxuXG5mdW5jdGlvbiBkZWNvcmF0ZVRhc2tzKCkge1xuICBjb25zdCB0YXNrU3RhdCA9IHJlYWQoVEFTS1NUQVRfS0VZLCB7fSlcbiAgcmV0dXJuIGdldFRhc2tzKCkubWFwKGZ1bmN0aW9uICh0KSB7XG4gICAgY29uc3QgcyA9IHRhc2tTdGF0W3QuaWRdIHx8IHsgZGF0ZXM6IFtdLCB0b3RhbEVhcm5lZDogMCB9XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIHQsIHtcbiAgICAgIGRvbmVUb2RheTogaXNEb25lVG9kYXkodCksXG4gICAgICBzdHJlYWs6IHN0cmVha0Zyb21EYXRlcyhzLmRhdGVzKSxcbiAgICAgIHRvdGFsRWFybmVkOiBzLnRvdGFsRWFybmVkLFxuICAgIH0pXG4gIH0pXG59XG5cbmZ1bmN0aW9uIGRlY29yYXRlUmV3YXJkcygpIHtcbiAgY29uc3Qgc3RhcnMgPSBnZXRTdGFycygpXG4gIHJldHVybiBnZXRSZXdhcmRzKCkubWFwKGZ1bmN0aW9uIChyKSB7XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIHIsIHsgY2FuUmVkZWVtOiBzdGFycyA+PSByLmNvc3QgfSlcbiAgfSlcbn1cblxuZnVuY3Rpb24gY2hlY2tJbihpZCkge1xuICBjb25zdCB0YXNrcyA9IGdldFRhc2tzKClcbiAgbGV0IHRhcmdldCA9IG51bGxcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCB0YXNrcy5sZW5ndGg7IGkrKykge1xuICAgIGlmICh0YXNrc1tpXS5pZCA9PT0gaWQpIHtcbiAgICAgIHRhcmdldCA9IHRhc2tzW2ldXG4gICAgICBicmVha1xuICAgIH1cbiAgfVxuICBpZiAoIXRhcmdldCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtc2c6ICfku7vliqHkuI3lrZjlnKgnIH1cbiAgaWYgKHRhcmdldC5sYXN0RG9uZSA9PT0gZGF0ZUtleSgpKSByZXR1cm4geyBvazogZmFsc2UsIG1zZzogJ+S7iuWkqeW3sue7j+aJk+i/h+WNoeWVpicgfVxuXG4gIHRhcmdldC5sYXN0RG9uZSA9IGRhdGVLZXkoKVxuICBzYXZlVGFza3ModGFza3MpXG4gIGFkZFN0YXJzKHRhcmdldC5zdGFycylcbiAgYWRkUmVjb3JkKHsgdHlwZTogJ2NoZWNraW4nLCByZWZJZDogaWQsIHRpdGxlOiAn5a6M5oiQ44CMJyArIHRhcmdldC5uYW1lICsgJ+OAjScsIHN0YXJzOiB0YXJnZXQuc3RhcnMgfSlcblxuICBjb25zdCBzdGF0ID0gZ2V0U3RhdCgpXG4gIHN0YXQudG90YWxFYXJuZWQgKz0gdGFyZ2V0LnN0YXJzXG4gIGlmIChzdGF0LmRhdGVzLmluZGV4T2YoZGF0ZUtleSgpKSA8IDApIHN0YXQuZGF0ZXMucHVzaChkYXRlS2V5KCkpXG4gIHdyaXRlKFNUQVRfS0VZLCBzdGF0KVxuXG4gIGNvbnN0IHRhc2tTdGF0ID0gcmVhZChUQVNLU1RBVF9LRVksIHt9KVxuICBpZiAoIXRhc2tTdGF0W2lkXSkgdGFza1N0YXRbaWRdID0geyBkYXRlczogW10sIHRvdGFsRWFybmVkOiAwIH1cbiAgdGFza1N0YXRbaWRdLnRvdGFsRWFybmVkICs9IHRhcmdldC5zdGFyc1xuICBpZiAodGFza1N0YXRbaWRdLmRhdGVzLmluZGV4T2YoZGF0ZUtleSgpKSA8IDApIHRhc2tTdGF0W2lkXS5kYXRlcy5wdXNoKGRhdGVLZXkoKSlcbiAgd3JpdGUoVEFTS1NUQVRfS0VZLCB0YXNrU3RhdClcblxuICBjb25zdCBiZWZvcmVCYWRnZXMgPSBjYWxjQmFkZ2VzKClcbiAgY29uc3QgZnVsbEJvbnVzID0gZ3JhbnRGdWxsQm9udXNJZk5lZWRlZChkYXRlS2V5KCkpXG4gIGNvbnN0IG5ld0JhZGdlcyA9IGRpZmZOZXdCYWRnZXMoYmVmb3JlQmFkZ2VzKVxuXG4gIHJldHVybiB7IG9rOiB0cnVlLCBzdGFyczogdGFyZ2V0LnN0YXJzLCBmdWxsQm9udXM6IGZ1bGxCb251cywgbmV3QmFkZ2VzOiBuZXdCYWRnZXMgfVxufVxuXG5mdW5jdGlvbiByZWRlZW0oaWQpIHtcbiAgY29uc3QgcmV3YXJkcyA9IGdldFJld2FyZHMoKVxuICBsZXQgdGFyZ2V0ID0gbnVsbFxuICBmb3IgKGxldCBpID0gMDsgaSA8IHJld2FyZHMubGVuZ3RoOyBpKyspIHtcbiAgICBpZiAocmV3YXJkc1tpXS5pZCA9PT0gaWQpIHtcbiAgICAgIHRhcmdldCA9IHJld2FyZHNbaV1cbiAgICAgIGJyZWFrXG4gICAgfVxuICB9XG4gIGlmICghdGFyZ2V0KSByZXR1cm4geyBvazogZmFsc2UsIG1zZzogJ+WlluWKseS4jeWtmOWcqCcgfVxuXG4gIGNvbnN0IHN0YXJzID0gZ2V0U3RhcnMoKVxuICBpZiAoc3RhcnMgPCB0YXJnZXQuY29zdCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtc2c6ICfmmJ/mmJ/ov5jkuI3lpJ/lk6YnIH1cblxuICB3cml0ZShTVEFSX0tFWSwgc3RhcnMgLSB0YXJnZXQuY29zdClcbiAgYWRkUmVjb3JkKHsgdHlwZTogJ3JlZGVlbScsIHJlZklkOiBpZCwgdGl0bGU6ICflhZHmjaLjgIwnICsgdGFyZ2V0Lm5hbWUgKyAn44CNJywgc3RhcnM6IHRhcmdldC5jb3N0IH0pXG5cbiAgY29uc3Qgc3RhdCA9IGdldFN0YXQoKVxuICBzdGF0LnJlZGVlbUNvdW50ICs9IDFcbiAgd3JpdGUoU1RBVF9LRVksIHN0YXQpXG5cbiAgcmV0dXJuIHsgb2s6IHRydWUsIG5hbWU6IHRhcmdldC5uYW1lLCBjb3N0OiB0YXJnZXQuY29zdCB9XG59XG5cbmZ1bmN0aW9uIGNhbGNTdHJlYWsoKSB7XG4gIHJldHVybiBzdHJlYWtGcm9tRGF0ZXMoZ2V0U3RhdCgpLmRhdGVzKVxufVxuXG4vLyDlrrbplb/lr4bnoIHvvJrnuq/mnKzlnLDlrZjlgqjvvIznlKjkuo7pmLLmraLlranlrZDor6/mlLnop4TliJnmiJbmuIXnqbrmlbDmja5cbmZ1bmN0aW9uIGhhc1BhcmVudFBpbigpIHtcbiAgY29uc3QgcCA9IHJlYWQoUEFSRU5UX0tFWSwgbnVsbClcbiAgcmV0dXJuICEhKHAgJiYgL15cXGR7NH0kLy50ZXN0KFN0cmluZyhwLnBpbiB8fCAnJykpKVxufVxuXG5mdW5jdGlvbiB2ZXJpZnlQYXJlbnRQaW4ocGluKSB7XG4gIGNvbnN0IHAgPSByZWFkKFBBUkVOVF9LRVksIG51bGwpXG4gIHJldHVybiAhIShwICYmIFN0cmluZyhwLnBpbikgPT09IFN0cmluZyhwaW4pKVxufVxuXG5mdW5jdGlvbiBzZXRQYXJlbnRQaW4ocGluKSB7XG4gIHdyaXRlKFBBUkVOVF9LRVksIHsgcGluOiBTdHJpbmcocGluKSB9KVxufVxuXG5mdW5jdGlvbiBjbGVhclBhcmVudFBpbigpIHtcbiAgd3JpdGUoUEFSRU5UX0tFWSwgJycpXG59XG5cbmZ1bmN0aW9uIGhhc0NoZWNraW5PbihyZWNvcmRzLCBkYXRlLCByZWZJZCkge1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHJlY29yZHMubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCByID0gcmVjb3Jkc1tpXVxuICAgIGlmICghciB8fCByLnR5cGUgIT09ICdjaGVja2luJyB8fCAhci50cykgY29udGludWVcbiAgICBpZiAocmVmSWQgJiYgci5yZWZJZCAhPT0gcmVmSWQpIGNvbnRpbnVlXG4gICAgaWYgKChyLmRhdGUgfHwgZGF0ZUtleShuZXcgRGF0ZShyLnRzKSkpID09PSBkYXRlKSByZXR1cm4gdHJ1ZVxuICB9XG4gIHJldHVybiBmYWxzZVxufVxuXG5mdW5jdGlvbiBjYW5VbmRvKHIpIHtcbiAgaWYgKCFyIHx8ICFyLnRzKSByZXR1cm4gZmFsc2VcbiAgaWYgKHIudHlwZSAhPT0gJ2NoZWNraW4nICYmIHIudHlwZSAhPT0gJ3JlZGVlbScpIHJldHVybiBmYWxzZVxuICByZXR1cm4gKHIuZGF0ZSB8fCBkYXRlS2V5KG5ldyBEYXRlKHIudHMpKSkgPT09IGRhdGVLZXkoKVxufVxuXG5mdW5jdGlvbiB1bmRvUmVjb3JkKGlkKSB7XG4gIGNvbnN0IGxpc3QgPSBnZXRSZWNvcmRzKClcbiAgbGV0IGlkeCA9IC0xXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgIGlmIChsaXN0W2ldLmlkID09PSBpZCkge1xuICAgICAgaWR4ID0gaVxuICAgICAgYnJlYWtcbiAgICB9XG4gIH1cbiAgaWYgKGlkeCA8IDApIHJldHVybiB7IG9rOiBmYWxzZSwgbXNnOiAn6K6w5b2V5LiN5a2Y5ZyoJyB9XG4gIGNvbnN0IHIgPSBsaXN0W2lkeF1cbiAgaWYgKCFjYW5VbmRvKHIpKSByZXR1cm4geyBvazogZmFsc2UsIG1zZzogJ+WPquiDveaSpOmUgOS7iuWkqeeahOiusOW9lScgfVxuICBpZiAoIXIucmVmSWQpIHJldHVybiB7IG9rOiBmYWxzZSwgbXNnOiAn6K+l6K6w5b2V5pqC5LiN5pSv5oyB5pKk6ZSAJyB9XG5cbiAgbGlzdC5zcGxpY2UoaWR4LCAxKVxuICB3cml0ZShSRUNPUkRfS0VZLCBsaXN0KVxuXG4gIGNvbnN0IHRvZGF5ID0gZGF0ZUtleSgpXG4gIGlmIChyLnR5cGUgPT09ICdjaGVja2luJykge1xuICAgIGNvbnN0IHRhc2tzID0gZ2V0VGFza3MoKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGFza3MubGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh0YXNrc1tpXS5pZCA9PT0gci5yZWZJZCkge1xuICAgICAgICB0YXNrc1tpXS5sYXN0RG9uZSA9ICcnXG4gICAgICAgIHNhdmVUYXNrcyh0YXNrcylcbiAgICAgICAgYnJlYWtcbiAgICAgIH1cbiAgICB9XG4gICAgYWRkU3RhcnMoLXIuc3RhcnMpXG5cbiAgICBjb25zdCBzdGF0ID0gZ2V0U3RhdCgpXG4gICAgc3RhdC50b3RhbEVhcm5lZCA9IE1hdGgubWF4KDAsIHN0YXQudG90YWxFYXJuZWQgLSByLnN0YXJzKVxuICAgIGlmICghaGFzQ2hlY2tpbk9uKGxpc3QsIHRvZGF5KSkge1xuICAgICAgc3RhdC5kYXRlcyA9IHN0YXQuZGF0ZXMuZmlsdGVyKGZ1bmN0aW9uIChkKSB7IHJldHVybiBkICE9PSB0b2RheSB9KVxuICAgIH1cbiAgICB3cml0ZShTVEFUX0tFWSwgc3RhdClcblxuICAgIGNvbnN0IHRhc2tTdGF0ID0gcmVhZChUQVNLU1RBVF9LRVksIHt9KVxuICAgIGlmICh0YXNrU3RhdFtyLnJlZklkXSkge1xuICAgICAgdGFza1N0YXRbci5yZWZJZF0udG90YWxFYXJuZWQgPSBNYXRoLm1heCgwLCB0YXNrU3RhdFtyLnJlZklkXS50b3RhbEVhcm5lZCAtIHIuc3RhcnMpXG4gICAgICBpZiAoIWhhc0NoZWNraW5PbihsaXN0LCB0b2RheSwgci5yZWZJZCkpIHtcbiAgICAgICAgdGFza1N0YXRbci5yZWZJZF0uZGF0ZXMgPSB0YXNrU3RhdFtyLnJlZklkXS5kYXRlcy5maWx0ZXIoZnVuY3Rpb24gKGQpIHsgcmV0dXJuIGQgIT09IHRvZGF5IH0pXG4gICAgICB9XG4gICAgICB3cml0ZShUQVNLU1RBVF9LRVksIHRhc2tTdGF0KVxuICAgIH1cbiAgICByZXZva2VGdWxsQm9udXNJZk5lZWRlZCh0b2RheSlcbiAgfSBlbHNlIGlmIChyLnR5cGUgPT09ICdyZWRlZW0nKSB7XG4gICAgYWRkU3RhcnMoci5zdGFycylcbiAgICBjb25zdCBzdGF0ID0gZ2V0U3RhdCgpXG4gICAgc3RhdC5yZWRlZW1Db3VudCA9IE1hdGgubWF4KDAsIHN0YXQucmVkZWVtQ291bnQgLSAxKVxuICAgIHdyaXRlKFNUQVRfS0VZLCBzdGF0KVxuICB9XG5cbiAgcmV0dXJuIHsgb2s6IHRydWUsIHR5cGU6IHIudHlwZSB9XG59XG5cbmZ1bmN0aW9uIHJlY2VudERhdGVzKGRheXMsIGluY2x1ZGVUb2RheSkge1xuICBjb25zdCBuID0gZGF5cyB8fCA3XG4gIGNvbnN0IGVuZCA9IGluY2x1ZGVUb2RheSA/IDAgOiAxXG4gIGNvbnN0IHJlc3VsdCA9IFtdXG4gIGNvbnN0IHRvZGF5ID0gbmV3IERhdGUoKVxuICBmb3IgKGxldCBpID0gbjsgaSA+PSBlbmQ7IGktLSkge1xuICAgIGNvbnN0IGQgPSBuZXcgRGF0ZSh0b2RheSlcbiAgICBkLnNldERhdGUoZC5nZXREYXRlKCkgLSBpKVxuICAgIHJlc3VsdC5wdXNoKGRhdGVLZXkoZCkpXG4gIH1cbiAgcmV0dXJuIHJlc3VsdFxufVxuXG5mdW5jdGlvbiBpc1Rhc2tEb25lT24odGFza0lkLCBkYXRlKSB7XG4gIGNvbnN0IHRhc2tTdGF0ID0gcmVhZChUQVNLU1RBVF9LRVksIHt9KVxuICBjb25zdCBzID0gdGFza1N0YXRbdGFza0lkXVxuICByZXR1cm4gISEocyAmJiBzLmRhdGVzICYmIHMuZGF0ZXMuaW5kZXhPZihkYXRlKSA+PSAwKVxufVxuXG5mdW5jdGlvbiBnZXRNYWtldXBUYXNrcyhkYXRlKSB7XG4gIGlmICghZGF0ZSB8fCByZWNlbnREYXRlcyg3LCBmYWxzZSkuaW5kZXhPZihkYXRlKSA8IDApIHJldHVybiBbXVxuICByZXR1cm4gZ2V0VGFza3MoKS5tYXAoZnVuY3Rpb24gKHQpIHtcbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgdCwgeyBkb25lT25EYXRlOiBpc1Rhc2tEb25lT24odC5pZCwgZGF0ZSkgfSlcbiAgfSlcbn1cblxuZnVuY3Rpb24gbWFrZXVwQ2hlY2tJbihpZCwgZGF0ZSkge1xuICBpZiAoIWRhdGUgfHwgcmVjZW50RGF0ZXMoNywgZmFsc2UpLmluZGV4T2YoZGF0ZSkgPCAwKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtc2c6ICflj6rog73ooaXmnIDov5EgNyDlpKnnmoTljaEnIH1cbiAgfVxuICBjb25zdCB0YXNrcyA9IGdldFRhc2tzKClcbiAgbGV0IHRhcmdldCA9IG51bGxcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCB0YXNrcy5sZW5ndGg7IGkrKykge1xuICAgIGlmICh0YXNrc1tpXS5pZCA9PT0gaWQpIHtcbiAgICAgIHRhcmdldCA9IHRhc2tzW2ldXG4gICAgICBicmVha1xuICAgIH1cbiAgfVxuICBpZiAoIXRhcmdldCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtc2c6ICfku7vliqHkuI3lrZjlnKgnIH1cbiAgaWYgKGlzVGFza0RvbmVPbihpZCwgZGF0ZSkpIHJldHVybiB7IG9rOiBmYWxzZSwgbXNnOiAn6L+Z5aSp5bey57uP5omT6L+H5Y2h5ZWmJyB9XG5cbiAgY29uc3QgcGFydHMgPSBkYXRlLnNwbGl0KCctJylcbiAgY29uc3QgdHMgPSBuZXcgRGF0ZShOdW1iZXIocGFydHNbMF0pLCBOdW1iZXIocGFydHNbMV0pIC0gMSwgTnVtYmVyKHBhcnRzWzJdKSwgMjAsIDAsIDApLmdldFRpbWUoKVxuXG4gIGNvbnN0IGJlZm9yZUJhZGdlcyA9IGNhbGNCYWRnZXMoKVxuICBhZGRTdGFycyh0YXJnZXQuc3RhcnMpXG4gIGFkZFJlY29yZCh7XG4gICAgdHlwZTogJ2NoZWNraW4nLFxuICAgIHJlZklkOiBpZCxcbiAgICBkYXRlOiBkYXRlLFxuICAgIG1ha2V1cDogdHJ1ZSxcbiAgICB0czogdHMsXG4gICAgdGltZVN0cjogZm9ybWF0VGltZSh0cyksXG4gICAgdGl0bGU6ICfooaXmiZPljaHjgIwnICsgdGFyZ2V0Lm5hbWUgKyAn44CNJyxcbiAgICBzdGFyczogdGFyZ2V0LnN0YXJzLFxuICB9KVxuXG4gIGNvbnN0IHN0YXQgPSBnZXRTdGF0KClcbiAgc3RhdC50b3RhbEVhcm5lZCArPSB0YXJnZXQuc3RhcnNcbiAgaWYgKHN0YXQuZGF0ZXMuaW5kZXhPZihkYXRlKSA8IDApIHN0YXQuZGF0ZXMucHVzaChkYXRlKVxuICB3cml0ZShTVEFUX0tFWSwgc3RhdClcblxuICBjb25zdCB0YXNrU3RhdCA9IHJlYWQoVEFTS1NUQVRfS0VZLCB7fSlcbiAgaWYgKCF0YXNrU3RhdFtpZF0pIHRhc2tTdGF0W2lkXSA9IHsgZGF0ZXM6IFtdLCB0b3RhbEVhcm5lZDogMCB9XG4gIHRhc2tTdGF0W2lkXS50b3RhbEVhcm5lZCArPSB0YXJnZXQuc3RhcnNcbiAgaWYgKHRhc2tTdGF0W2lkXS5kYXRlcy5pbmRleE9mKGRhdGUpIDwgMCkgdGFza1N0YXRbaWRdLmRhdGVzLnB1c2goZGF0ZSlcbiAgd3JpdGUoVEFTS1NUQVRfS0VZLCB0YXNrU3RhdClcblxuICByZXR1cm4geyBvazogdHJ1ZSwgc3RhcnM6IHRhcmdldC5zdGFycywgZGF0ZTogZGF0ZSwgbmV3QmFkZ2VzOiBkaWZmTmV3QmFkZ2VzKGJlZm9yZUJhZGdlcykgfVxufVxuXG5mdW5jdGlvbiBkYXlEaWZmKGEsIGIpIHtcbiAgY29uc3QgcGEgPSBhLnNwbGl0KCctJylcbiAgY29uc3QgcGIgPSBiLnNwbGl0KCctJylcbiAgY29uc3QgdGEgPSBEYXRlLlVUQyhOdW1iZXIocGFbMF0pLCBOdW1iZXIocGFbMV0pIC0gMSwgTnVtYmVyKHBhWzJdKSlcbiAgY29uc3QgdGIgPSBEYXRlLlVUQyhOdW1iZXIocGJbMF0pLCBOdW1iZXIocGJbMV0pIC0gMSwgTnVtYmVyKHBiWzJdKSlcbiAgcmV0dXJuIE1hdGgucm91bmQoKHRiIC0gdGEpIC8gODY0MDAwMDApXG59XG5cbmZ1bmN0aW9uIHJlY29yZERhdGUocikge1xuICByZXR1cm4gci5kYXRlIHx8IGRhdGVLZXkobmV3IERhdGUoci50cykpXG59XG5cbmZ1bmN0aW9uIHRhc2tzQWxsRG9uZU9uKGRhdGUpIHtcbiAgY29uc3QgdGFza3MgPSBnZXRUYXNrcygpXG4gIGlmICghdGFza3MubGVuZ3RoKSByZXR1cm4gZmFsc2VcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCB0YXNrcy5sZW5ndGg7IGkrKykge1xuICAgIGlmICghaXNUYXNrRG9uZU9uKHRhc2tzW2ldLmlkLCBkYXRlKSkgcmV0dXJuIGZhbHNlXG4gIH1cbiAgcmV0dXJuIHRydWVcbn1cblxuZnVuY3Rpb24gZnVsbERhdGVzTGlzdCgpIHtcbiAgY29uc3Qgc3RhdCA9IGdldFN0YXQoKVxuICBpZiAoQXJyYXkuaXNBcnJheShzdGF0LmZ1bGxEYXRlcykpIHJldHVybiBzdGF0LmZ1bGxEYXRlc1xuICAvLyDlhbzlrrnml6fniYjvvJrku47ljoblj7Llhajli6TlpZblirHorrDlvZXov4Hnp7tcbiAgY29uc3QgZGF0ZXMgPSBbXVxuICBnZXRSZWNvcmRzKCkuZm9yRWFjaChmdW5jdGlvbiAocikge1xuICAgIGlmIChyICYmIHIudHlwZSA9PT0gJ2JvbnVzJyAmJiByLmRhdGUgJiYgZGF0ZXMuaW5kZXhPZihyLmRhdGUpIDwgMCkgZGF0ZXMucHVzaChyLmRhdGUpXG4gIH0pXG4gIHJldHVybiBkYXRlc1xufVxuXG5mdW5jdGlvbiBncmFudEZ1bGxCb251c0lmTmVlZGVkKGRhdGUpIHtcbiAgaWYgKCF0YXNrc0FsbERvbmVPbihkYXRlKSkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHN0YXQgPSBnZXRTdGF0KClcbiAgY29uc3QgZGF0ZXMgPSBmdWxsRGF0ZXNMaXN0KClcbiAgaWYgKGRhdGVzLmluZGV4T2YoZGF0ZSkgPj0gMCkgcmV0dXJuIGZhbHNlXG4gIGRhdGVzLnB1c2goZGF0ZSlcbiAgc3RhdC5mdWxsRGF0ZXMgPSBkYXRlc1xuICB3cml0ZShTVEFUX0tFWSwgc3RhdClcbiAgcmV0dXJuIHRydWVcbn1cblxuZnVuY3Rpb24gcmV2b2tlRnVsbEJvbnVzSWZOZWVkZWQoZGF0ZSkge1xuICBpZiAodGFza3NBbGxEb25lT24oZGF0ZSkpIHJldHVyblxuICBjb25zdCBzdGF0ID0gZ2V0U3RhdCgpXG4gIGNvbnN0IGRhdGVzID0gZnVsbERhdGVzTGlzdCgpXG4gIGlmIChkYXRlcy5pbmRleE9mKGRhdGUpIDwgMCkgcmV0dXJuXG4gIHN0YXQuZnVsbERhdGVzID0gZGF0ZXMuZmlsdGVyKGZ1bmN0aW9uIChkKSB7IHJldHVybiBkICE9PSBkYXRlIH0pXG4gIHdyaXRlKFNUQVRfS0VZLCBzdGF0KVxufVxuXG5mdW5jdGlvbiBjYWxjQmFkZ2VzKCkge1xuICBjb25zdCBzZXQgPSB7fVxuICBnZXRTdGF0KCkuZGF0ZXMuZm9yRWFjaChmdW5jdGlvbiAoZCkge1xuICAgIHNldFtkXSA9IHRydWVcbiAgfSlcbiAgY29uc3Qgc29ydGVkID0gT2JqZWN0LmtleXMoc2V0KS5zb3J0KClcbiAgbGV0IHJ1biA9IDBcbiAgbGV0IHByZXYgPSAnJ1xuICBjb25zdCBzdHJlYWtVbmxvY2sgPSB7fVxuICBmb3IgKGxldCBpID0gMDsgaSA8IHNvcnRlZC5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGQgPSBzb3J0ZWRbaV1cbiAgICBydW4gPSAocHJldiAmJiBkYXlEaWZmKHByZXYsIGQpID09PSAxKSA/IHJ1biArIDEgOiAxXG4gICAgcHJldiA9IGRcbiAgICBCQURHRV9ERUZTLmZvckVhY2goZnVuY3Rpb24gKGRlZikge1xuICAgICAgaWYgKGRlZi5kYXlzICYmIHJ1biA+PSBkZWYuZGF5cyAmJiBzdHJlYWtVbmxvY2tbZGVmLmlkXSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHN0cmVha1VubG9ja1tkZWYuaWRdID0gZFxuICAgICAgfVxuICAgIH0pXG4gIH1cbiAgY29uc3Qgc3RhdCA9IGdldFN0YXQoKVxuICBjb25zdCBjdHggPSB7XG4gICAgZnVsbENvdW50OiBmdWxsRGF0ZXNMaXN0KCkubGVuZ3RoLFxuICAgIHRvdGFsRWFybmVkOiBzdGF0LnRvdGFsRWFybmVkIHx8IDAsXG4gICAgY2hlY2tpbkRheXM6IHNvcnRlZC5sZW5ndGgsXG4gICAgcmVkZWVtQ291bnQ6IHN0YXQucmVkZWVtQ291bnQgfHwgMCxcbiAgfVxuICByZXR1cm4gQkFER0VfREVGUy5tYXAoZnVuY3Rpb24gKGRlZikge1xuICAgIGxldCB1bmxvY2tlZEF0ID0gJydcbiAgICBpZiAoZGVmLmRheXMpIHVubG9ja2VkQXQgPSBzdHJlYWtVbmxvY2tbZGVmLmlkXSB8fCAnJ1xuICAgIGVsc2UgaWYgKGRlZi5mdWxsKSB1bmxvY2tlZEF0ID0gY3R4LmZ1bGxDb3VudCA+PSBkZWYuZnVsbCA/ICflt7Lovr7miJAnIDogJydcbiAgICBlbHNlIGlmIChkZWYudG90YWxTdGFycykgdW5sb2NrZWRBdCA9IGN0eC50b3RhbEVhcm5lZCA+PSBkZWYudG90YWxTdGFycyA/ICflt7Lovr7miJAnIDogJydcbiAgICBlbHNlIGlmIChkZWYuY2hlY2tpbkRheXMpIHVubG9ja2VkQXQgPSBjdHguY2hlY2tpbkRheXMgPj0gZGVmLmNoZWNraW5EYXlzID8gJ+W3sui+vuaIkCcgOiAnJ1xuICAgIGVsc2UgaWYgKGRlZi5yZWRlZW0pIHVubG9ja2VkQXQgPSBjdHgucmVkZWVtQ291bnQgPj0gZGVmLnJlZGVlbSA/ICflt7Lovr7miJAnIDogJydcbiAgICByZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgZGVmLCB7XG4gICAgICB1bmxvY2tlZDogISF1bmxvY2tlZEF0LFxuICAgICAgdW5sb2NrZWRBdDogdW5sb2NrZWRBdCB8fCAnJyxcbiAgICB9KVxuICB9KVxufVxuXG5mdW5jdGlvbiBnZXRCYWRnZUNhdGVnb3JpZXMoKSB7XG4gIHJldHVybiBCQURHRV9DQVRFR09SSUVTLnNsaWNlKClcbn1cblxuZnVuY3Rpb24gZGlmZk5ld0JhZGdlcyhiZWZvcmUpIHtcbiAgcmV0dXJuIGNhbGNCYWRnZXMoKS5maWx0ZXIoZnVuY3Rpb24gKGIpIHtcbiAgICBpZiAoIWIudW5sb2NrZWQpIHJldHVybiBmYWxzZVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYmVmb3JlLmxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoYmVmb3JlW2ldLmlkID09PSBiLmlkICYmIGJlZm9yZVtpXS51bmxvY2tlZCkgcmV0dXJuIGZhbHNlXG4gICAgfVxuICAgIHJldHVybiB0cnVlXG4gIH0pXG59XG5cbmZ1bmN0aW9uIGdldFJlbWluZGVyKCkge1xuICBpbml0KClcbiAgY29uc3QgciA9IHJlYWQoUkVNSU5ERVJfS0VZLCBudWxsKVxuICAvLyDml6fniYjljIXlkKvml7bpl7Qv5pif5pyf6YWN572u77yM5Y2H57qn5pe257uf5LiA6L+B56e75Li66buY6K6k5byA5ZCvXG4gIGlmIChyICYmIChyLnRpbWUgIT09IHVuZGVmaW5lZCB8fCByLmRheXMgIT09IHVuZGVmaW5lZCkpIHtcbiAgICBjb25zdCBtaWdyYXRlZCA9IHsgZW5hYmxlZDogdHJ1ZSwgbGFzdE5vdGlmeURhdGU6IHIubGFzdE5vdGlmeURhdGUgfHwgJycgfVxuICAgIHdyaXRlKFJFTUlOREVSX0tFWSwgbWlncmF0ZWQpXG4gICAgcmV0dXJuIG1pZ3JhdGVkXG4gIH1cbiAgcmV0dXJuIHtcbiAgICBlbmFibGVkOiByICYmIHIuZW5hYmxlZCAhPT0gdW5kZWZpbmVkID8gISFyLmVuYWJsZWQgOiBkZWZhdWx0UmVtaW5kZXIuZW5hYmxlZCxcbiAgICBsYXN0Tm90aWZ5RGF0ZTogKHIgJiYgci5sYXN0Tm90aWZ5RGF0ZSkgfHwgJycsXG4gIH1cbn1cblxuZnVuY3Rpb24gc2F2ZVJlbWluZGVyKHIpIHtcbiAgd3JpdGUoUkVNSU5ERVJfS0VZLCBPYmplY3QuYXNzaWduKHt9LCBkZWZhdWx0UmVtaW5kZXIsIHIgfHwge30pKVxufVxuXG5mdW5jdGlvbiBnZXRQZW5kaW5nVGFza0NvdW50KCkge1xuICBjb25zdCB0YXNrcyA9IGRlY29yYXRlVGFza3MoKVxuICBsZXQgbiA9IDBcbiAgdGFza3MuZm9yRWFjaChmdW5jdGlvbiAodCkge1xuICAgIGlmICghdC5kb25lVG9kYXkpIG4rK1xuICB9KVxuICByZXR1cm4gblxufVxuXG5jb25zdCBCNjRfQ0hBUlMgPSAnQUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODkrLydcblxuLy8g5a626ZW/5a+G56CB5Li6IEFTQ0lJIOaVsOWtl++8jOatpOWkhOWBmui9u+mHjyBiYXNlNjQg57yW6Kej56CB77yM6YG/5YWN5L6d6LWW5ZCE56uvIGJ0b2EvYXRvYlxuZnVuY3Rpb24gYmFzZTY0RW5jb2RlKHN0cikge1xuICBsZXQgb3V0ID0gJydcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdHIubGVuZ3RoOyBpICs9IDMpIHtcbiAgICBjb25zdCBjMSA9IHN0ci5jaGFyQ29kZUF0KGkpXG4gICAgY29uc3QgYzIgPSBpICsgMSA8IHN0ci5sZW5ndGggPyBzdHIuY2hhckNvZGVBdChpICsgMSkgOiAtMVxuICAgIGNvbnN0IGMzID0gaSArIDIgPCBzdHIubGVuZ3RoID8gc3RyLmNoYXJDb2RlQXQoaSArIDIpIDogLTFcbiAgICBvdXQgKz0gQjY0X0NIQVJTLmNoYXJBdChjMSA+PiAyKVxuICAgIG91dCArPSBCNjRfQ0hBUlMuY2hhckF0KCgoYzEgJiAzKSA8PCA0KSB8IChjMiA8IDAgPyAwIDogYzIgPj4gNCkpXG4gICAgb3V0ICs9IGMyIDwgMCA/ICc9JyA6IEI2NF9DSEFSUy5jaGFyQXQoKChjMiAmIDE1KSA8PCAyKSB8IChjMyA8IDAgPyAwIDogYzMgPj4gNikpXG4gICAgb3V0ICs9IGMzIDwgMCA/ICc9JyA6IEI2NF9DSEFSUy5jaGFyQXQoYzMgJiA2MylcbiAgfVxuICByZXR1cm4gb3V0XG59XG5cbmZ1bmN0aW9uIGJhc2U2NERlY29kZShzdHIpIHtcbiAgbGV0IG91dCA9ICcnXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgc3RyLmxlbmd0aDsgaSArPSA0KSB7XG4gICAgY29uc3QgZTEgPSBCNjRfQ0hBUlMuaW5kZXhPZihzdHIuY2hhckF0KGkpKVxuICAgIGNvbnN0IGUyID0gQjY0X0NIQVJTLmluZGV4T2Yoc3RyLmNoYXJBdChpICsgMSkpXG4gICAgY29uc3QgZTMgPSBzdHIuY2hhckF0KGkgKyAyKSA9PT0gJz0nID8gLTEgOiBCNjRfQ0hBUlMuaW5kZXhPZihzdHIuY2hhckF0KGkgKyAyKSlcbiAgICBjb25zdCBlNCA9IHN0ci5jaGFyQXQoaSArIDMpID09PSAnPScgPyAtMSA6IEI2NF9DSEFSUy5pbmRleE9mKHN0ci5jaGFyQXQoaSArIDMpKVxuICAgIGlmIChlMSA8IDAgfHwgZTIgPCAwKSByZXR1cm4gJydcbiAgICBvdXQgKz0gU3RyaW5nLmZyb21DaGFyQ29kZSgoZTEgPDwgMikgfCAoZTIgPj4gNCkpXG4gICAgaWYgKGUzID49IDApIG91dCArPSBTdHJpbmcuZnJvbUNoYXJDb2RlKCgoZTIgJiAxNSkgPDwgNCkgfCAoZTMgPj4gMikpXG4gICAgaWYgKGU0ID49IDApIG91dCArPSBTdHJpbmcuZnJvbUNoYXJDb2RlKCgoZTMgJiAzKSA8PCA2KSB8IGU0KVxuICB9XG4gIHJldHVybiBvdXRcbn1cblxuZnVuY3Rpb24gZXhwb3J0RGF0YSgpIHtcbiAgaW5pdCgpXG4gIGNvbnN0IGRhdGEgPSB7fVxuICBCQUNLVVBfS0VZUy5mb3JFYWNoKGZ1bmN0aW9uIChrKSB7XG4gICAgZGF0YVtrXSA9IHJlYWQoaywgbnVsbClcbiAgfSlcbiAgY29uc3QgcGFyZW50ID0gZGF0YVtQQVJFTlRfS0VZXVxuICBpZiAocGFyZW50ICYmIHBhcmVudC5waW4pIHtcbiAgICBkYXRhW1BBUkVOVF9LRVldID0ge1xuICAgICAgZW5jb2Rpbmc6ICdiYXNlNjQnLFxuICAgICAgcGluOiBiYXNlNjRFbmNvZGUoU3RyaW5nKHBhcmVudC5waW4pKSxcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBhcHA6ICdzdGFyY2hlY2snLFxuICAgIHZlcnNpb246IDEsXG4gICAgZXhwb3J0ZWRBdDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxuICAgIGRhdGE6IGRhdGEsXG4gIH1cbn1cblxuZnVuY3Rpb24gaW1wb3J0RGF0YShpbnB1dCkge1xuICBsZXQgcGF5bG9hZCA9IGlucHV0XG4gIGlmICh0eXBlb2YgaW5wdXQgPT09ICdzdHJpbmcnKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBheWxvYWQgPSBKU09OLnBhcnNlKGlucHV0KVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbXNnOiAn5aSH5Lu95YaF5a655LiN5piv5pyJ5pWI55qEIEpTT04nIH1cbiAgICB9XG4gIH1cbiAgaWYgKCFwYXlsb2FkIHx8IHBheWxvYWQuYXBwICE9PSAnc3RhcmNoZWNrJyB8fCAhcGF5bG9hZC5kYXRhIHx8IHR5cGVvZiBwYXlsb2FkLmRhdGEgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtc2c6ICflpIfku73mlofku7bmoLzlvI/kuI3mraPnoa4nIH1cbiAgfVxuICBjb25zdCBkID0gcGF5bG9hZC5kYXRhXG4gIGlmICghQXJyYXkuaXNBcnJheShkW1RBU0tfS0VZXSkgfHwgIUFycmF5LmlzQXJyYXkoZFtSRVdBUkRfS0VZXSkgfHxcbiAgICAgICFBcnJheS5pc0FycmF5KGRbUkVDT1JEX0tFWV0pIHx8IHR5cGVvZiBkW1NUQVJfS0VZXSAhPT0gJ251bWJlcicpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIG1zZzogJ+Wkh+S7veaVsOaNruS4jeWujOaVtCcgfVxuICB9XG4gIEJBQ0tVUF9LRVlTLmZvckVhY2goZnVuY3Rpb24gKGspIHtcbiAgICBpZiAoZFtrXSA9PT0gdW5kZWZpbmVkIHx8IGRba10gPT09IG51bGwpIHJldHVyblxuICAgIGlmIChrID09PSBQQVJFTlRfS0VZICYmIGRba10uZW5jb2RpbmcgPT09ICdiYXNlNjQnICYmIHR5cGVvZiBkW2tdLnBpbiA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHdyaXRlKGssIHsgcGluOiBiYXNlNjREZWNvZGUoZFtrXS5waW4pIH0pXG4gICAgfSBlbHNlIHtcbiAgICAgIHdyaXRlKGssIGRba10pXG4gICAgfVxuICB9KVxuICB3cml0ZShJTklUX0tFWSwgdHJ1ZSlcbiAgcmV0dXJuIHsgb2s6IHRydWUgfVxufVxuXG5mdW5jdGlvbiByZXNldEFsbChvcHRpb25zKSB7XG4gIHdyaXRlKElOSVRfS0VZLCBmYWxzZSlcbiAgaW5pdCgpXG4gIGlmIChvcHRpb25zICYmIG9wdGlvbnMuY2xlYXJQYXJlbnQpIGNsZWFyUGFyZW50UGluKClcbn1cblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIGdldFRhc2tzOiBnZXRUYXNrcyxcbiAgc2F2ZVRhc2tzOiBzYXZlVGFza3MsXG4gIGdldFJld2FyZHM6IGdldFJld2FyZHMsXG4gIHNhdmVSZXdhcmRzOiBzYXZlUmV3YXJkcyxcbiAgZ2V0U3RhcnM6IGdldFN0YXJzLFxuICBnZXRSZWNvcmRzOiBnZXRSZWNvcmRzLFxuICBnZXRTdGF0OiBnZXRTdGF0LFxuICBnZXRQcm9maWxlOiBnZXRQcm9maWxlLFxuICBzYXZlUHJvZmlsZTogc2F2ZVByb2ZpbGUsXG4gIGdldERhaWx5U3RhdHM6IGdldERhaWx5U3RhdHMsXG4gIGRlY29yYXRlVGFza3M6IGRlY29yYXRlVGFza3MsXG4gIGRlY29yYXRlUmV3YXJkczogZGVjb3JhdGVSZXdhcmRzLFxuICBjaGVja0luOiBjaGVja0luLFxuICByZWRlZW06IHJlZGVlbSxcbiAgY2FsY1N0cmVhazogY2FsY1N0cmVhayxcbiAgaGFzUGFyZW50UGluOiBoYXNQYXJlbnRQaW4sXG4gIHZlcmlmeVBhcmVudFBpbjogdmVyaWZ5UGFyZW50UGluLFxuICBzZXRQYXJlbnRQaW46IHNldFBhcmVudFBpbixcbiAgY2xlYXJQYXJlbnRQaW46IGNsZWFyUGFyZW50UGluLFxuICBjYW5VbmRvOiBjYW5VbmRvLFxuICB1bmRvUmVjb3JkOiB1bmRvUmVjb3JkLFxuICByZWNlbnREYXRlczogcmVjZW50RGF0ZXMsXG4gIGdldE1ha2V1cFRhc2tzOiBnZXRNYWtldXBUYXNrcyxcbiAgbWFrZXVwQ2hlY2tJbjogbWFrZXVwQ2hlY2tJbixcbiAgY2FsY0JhZGdlczogY2FsY0JhZGdlcyxcbiAgZ2V0QmFkZ2VDYXRlZ29yaWVzOiBnZXRCYWRnZUNhdGVnb3JpZXMsXG4gIGdldFJlbWluZGVyOiBnZXRSZW1pbmRlcixcbiAgc2F2ZVJlbWluZGVyOiBzYXZlUmVtaW5kZXIsXG4gIGdldFBlbmRpbmdUYXNrQ291bnQ6IGdldFBlbmRpbmdUYXNrQ291bnQsXG4gIGV4cG9ydERhdGE6IGV4cG9ydERhdGEsXG4gIGltcG9ydERhdGE6IGltcG9ydERhdGEsXG4gIHJlc2V0QWxsOiByZXNldEFsbCxcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///15\n");

/***/ }),
/* 16 */
/*!**********************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js ***!
  \**********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return normalizeComponent; });
/* globals __VUE_SSR_CONTEXT__ */

// IMPORTANT: Do NOT use ES2015 features in this file (except for modules).
// This module is a runtime utility for cleaner component module output and will
// be included in the final webpack user bundle.

function normalizeComponent (
  scriptExports,
  render,
  staticRenderFns,
  functionalTemplate,
  injectStyles,
  scopeId,
  moduleIdentifier, /* server only */
  shadowMode, /* vue-cli only */
  components, // fixed by xxxxxx auto components
  renderjs // fixed by xxxxxx renderjs
) {
  // Vue.extend constructor export interop
  var options = typeof scriptExports === 'function'
    ? scriptExports.options
    : scriptExports

  // fixed by xxxxxx auto components
  if (components) {
    if (!options.components) {
      options.components = {}
    }
    var hasOwn = Object.prototype.hasOwnProperty
    for (var name in components) {
      if (hasOwn.call(components, name) && !hasOwn.call(options.components, name)) {
        options.components[name] = components[name]
      }
    }
  }
  // fixed by xxxxxx renderjs
  if (renderjs) {
    if(typeof renderjs.beforeCreate === 'function'){
			renderjs.beforeCreate = [renderjs.beforeCreate]
		}
    (renderjs.beforeCreate || (renderjs.beforeCreate = [])).unshift(function() {
      this[renderjs.__module] = this
    });
    (options.mixins || (options.mixins = [])).push(renderjs)
  }

  // render functions
  if (render) {
    options.render = render
    options.staticRenderFns = staticRenderFns
    options._compiled = true
  }

  // functional template
  if (functionalTemplate) {
    options.functional = true
  }

  // scopedId
  if (scopeId) {
    options._scopeId = 'data-v-' + scopeId
  }

  var hook
  if (moduleIdentifier) { // server build
    hook = function (context) {
      // 2.3 injection
      context =
        context || // cached call
        (this.$vnode && this.$vnode.ssrContext) || // stateful
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) // functional
      // 2.2 with runInNewContext: true
      if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
        context = __VUE_SSR_CONTEXT__
      }
      // inject component styles
      if (injectStyles) {
        injectStyles.call(this, context)
      }
      // register component module identifier for async chunk inferrence
      if (context && context._registeredComponents) {
        context._registeredComponents.add(moduleIdentifier)
      }
    }
    // used by ssr in case component is cached and beforeCreate
    // never gets called
    options._ssrRegister = hook
  } else if (injectStyles) {
    hook = shadowMode
      ? function () { injectStyles.call(this, this.$root.$options.shadowRoot) }
      : injectStyles
  }

  if (hook) {
    if (options.functional) {
      // for template-only hot-reload because in that case the render fn doesn't
      // go through the normalizer
      options._injectStyles = hook
      // register for functioal component in vue file
      var originalRender = options.render
      options.render = function renderWithStyleInjection (h, context) {
        hook.call(context)
        return originalRender(h, context)
      }
    } else {
      // inject component registration as beforeCreate hook
      var existing = options.beforeCreate
      options.beforeCreate = existing
        ? [].concat(existing, hook)
        : [hook]
    }
  }

  return {
    exports: scriptExports,
    options: options
  }
}


/***/ }),
/* 17 */
/*!************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/index/index.vue?vue&type=script&lang=js&mpType=page ***!
  \************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./index.vue?vue&type=script&lang=js&mpType=page */ 18);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQTJyQixDQUFnQixzdEJBQUcsRUFBQyIsImZpbGUiOiIxNy5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9pbmRleC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcYmFiZWwtbG9hZGVyXFxcXGxpYlxcXFxpbmRleC5qcyFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx3ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyXFxcXGluZGV4LmpzPz9yZWYtLTctMSFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx3ZWJwYWNrLXVuaS1hcHAtbG9hZGVyXFxcXHVzaW5nLWNvbXBvbmVudHMuanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcdnVlLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL2luZGV4LnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///17\n");

/***/ }),
/* 18 */
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/index/index.vue?vue&type=script&lang=js&mpType=page ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _store = _interopRequireDefault(__webpack_require__(/*! @/utils/store */ 15));\nvar _theme = _interopRequireDefault(__webpack_require__(/*! @/utils/theme */ 19));\nvar _reminder = _interopRequireDefault(__webpack_require__(/*! @/utils/reminder */ 20));\nvar _themeMixin = _interopRequireDefault(__webpack_require__(/*! @/utils/theme-mixin */ 21));\nvar _parentGate = _interopRequireDefault(__webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10));\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n\nfunction buildMakeupDates() {\n  var yKey = _store.default.recentDates(1, false)[0];\n  var week = ['日', '一', '二', '三', '四', '五', '六'];\n  return _store.default.recentDates(7, false).map(function (k) {\n    var parts = k.split('-');\n    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));\n    var label = (k === yKey ? '昨天 ' : '') + Number(parts[1]) + '/' + Number(parts[2]) + ' 周' + week[d.getDay()];\n    return {\n      date: k,\n      label: label\n    };\n  });\n}\nvar _default = {\n  components: {\n    ParentGate: _parentGate.default\n  },\n  mixins: [_themeMixin.default],\n  data: function data() {\n    return {\n      gateVisible: false,\n      stars: 0,\n      displayStars: 0,\n      numberBumping: false,\n      panelCatching: false,\n      flyingStars: [],\n      burst: null,\n      notices: [],\n      tasks: [],\n      doneCount: 0,\n      percent: 0,\n      showConfirm: false,\n      confirmInfo: {\n        title: '',\n        content: '',\n        confirmText: '确定打卡',\n        cancelText: '再想想',\n        emoji: '🌟'\n      },\n      showMakeup: false,\n      makeupDates: [],\n      selectedDate: '',\n      makeupTasks: [],\n      reminderNotice: '',\n      noticeDismissed: false\n    };\n  },\n  onShow: function onShow() {\n    this.refresh();\n  },\n  methods: {\n    refresh: function refresh(options) {\n      this.themeStyle = _theme.default.getThemeStyle();\n      _theme.default.applySystemTheme();\n      var tasks = _store.default.decorateTasks();\n      var doneCount = 0;\n      tasks.forEach(function (t) {\n        if (t.doneToday) doneCount++;\n      });\n      var newStars = _store.default.getStars();\n      var prevStars = this.stars;\n      this.stars = newStars;\n      if (!this._starInit) {\n        this.displayStars = newStars;\n        this._starInit = true;\n      } else if (!(options && options.deferStars) && prevStars !== newStars) {\n        this.animateStarsTo(newStars);\n      }\n      this.tasks = tasks;\n      this.doneCount = doneCount;\n      this.percent = tasks.length ? Math.round(doneCount / tasks.length * 100) : 0;\n      this.reminderNotice = this.noticeDismissed ? '' : _reminder.default.getHomeNotice();\n    },\n    noop: function noop() {},\n    dismissReminder: function dismissReminder() {\n      this.noticeDismissed = true;\n      this.reminderNotice = '';\n    },\n    animateStarsTo: function animateStarsTo(target) {\n      var self = this;\n      if (this._starAnimTimer) clearInterval(this._starAnimTimer);\n      var from = this.displayStars;\n      if (from === target) return;\n      var steps = 10;\n      var step = 0;\n      this._starAnimTimer = setInterval(function () {\n        step++;\n        var e = 1 - Math.pow(1 - step / steps, 3);\n        self.displayStars = Math.round(from + (target - from) * e);\n        if (step >= steps) {\n          clearInterval(self._starAnimTimer);\n          self._starAnimTimer = null;\n          self.displayStars = target;\n        }\n      }, 45);\n    },\n    triggerNumberBump: function triggerNumberBump() {\n      var self = this;\n      this.numberBumping = false;\n      setTimeout(function () {\n        self.numberBumping = true;\n        setTimeout(function () {\n          self.numberBumping = false;\n        }, 480);\n      }, 30);\n    },\n    triggerPanelCatch: function triggerPanelCatch() {\n      var self = this;\n      this.panelCatching = false;\n      setTimeout(function () {\n        self.panelCatching = true;\n        setTimeout(function () {\n          self.panelCatching = false;\n        }, 520);\n      }, 30);\n    },\n    playStarFlyIn: function playStarFlyIn(fromRect, toRect, count, done) {\n      var self = this;\n      if (!toRect) {\n        this.triggerPanelCatch();\n        this.animateStarsTo(this.stars);\n        this.triggerNumberBump();\n        done();\n        return;\n      }\n      var sx = fromRect ? fromRect.left + fromRect.width / 2 : toRect.left + 120;\n      var sy = fromRect ? fromRect.top + fromRect.height / 2 : toRect.top + 320;\n      var tx = toRect.left + toRect.width * 0.36;\n      var ty = toRect.top + toRect.height / 2;\n      var duration = 780;\n      var stamp = Date.now();\n      var stars = [];\n      this.burst = {\n        x: sx,\n        y: sy\n      };\n      setTimeout(function () {\n        self.burst = null;\n      }, 460);\n      for (var i = 0; i < count; i++) {\n        var baseDelay = i * 180;\n        var arc = (i - (count - 1) / 2) * 16;\n        stars.push({\n          id: 'm' + i + '_' + stamp,\n          x: sx,\n          y: sy,\n          dx: 0,\n          dy: 0,\n          scale: 1.15,\n          rotate: -18,\n          opacity: 0,\n          maxOpacity: 1,\n          delay: baseDelay,\n          duration: duration,\n          arc: arc,\n          sideDrift: 0,\n          kind: 'main',\n          glyph: '⭐'\n        });\n        for (var j = 1; j <= 5; j++) {\n          stars.push({\n            id: 't' + i + '_' + j + '_' + stamp,\n            x: sx,\n            y: sy,\n            dx: 0,\n            dy: 0,\n            scale: 0.82 - j * 0.11,\n            rotate: 0,\n            opacity: 0,\n            maxOpacity: Math.max(0.15, 0.85 - j * 0.14),\n            delay: baseDelay + j * 55,\n            duration: duration,\n            arc: arc,\n            sideDrift: 0,\n            kind: 'trail',\n            glyph: j <= 2 ? '⭐' : '✨'\n          });\n        }\n        for (var k = 1; k <= 2; k++) {\n          stars.push({\n            id: 'd' + i + '_' + k + '_' + stamp,\n            x: sx,\n            y: sy,\n            dx: 0,\n            dy: 0,\n            scale: k === 1 ? 0.46 : 0.34,\n            rotate: 0,\n            opacity: 0,\n            maxOpacity: k === 1 ? 0.65 : 0.45,\n            delay: baseDelay + k * 110,\n            duration: duration,\n            arc: arc,\n            sideDrift: (i % 2 === 0 ? 1 : -1) * k * 26,\n            kind: 'dust',\n            glyph: '✨'\n          });\n        }\n      }\n      this.flyingStars = stars;\n      var start = Date.now();\n      var total = Math.max.apply(null, stars.map(function (s) {\n        return s.delay;\n      })) + duration;\n      var timer = setInterval(function () {\n        var elapsed = Date.now() - start;\n        var next = stars.map(function (s) {\n          var t = Math.min(1, Math.max(0, (elapsed - s.delay) / s.duration));\n          var e = 1 - Math.pow(1 - t, 3);\n          var opacity = 0;\n          if (elapsed >= s.delay) {\n            opacity = t > 0.86 ? s.maxOpacity * (1 - t) / 0.14 : s.maxOpacity;\n          }\n          var shrink = s.kind === 'main' ? 0.18 : 0.35;\n          return Object.assign({}, s, {\n            dx: (tx - sx) * e + s.sideDrift * Math.sin(t * Math.PI),\n            dy: (ty - sy) * e - Math.sin(t * Math.PI) * (32 + Math.abs(s.arc)),\n            scale: s.scale * (1 - shrink * e),\n            rotate: s.kind === 'main' ? -18 + 36 * e : 0,\n            opacity: opacity\n          });\n        });\n        self.flyingStars = next;\n        if (elapsed >= total) {\n          clearInterval(timer);\n          self.flyingStars = [];\n          self.burst = null;\n          self.triggerPanelCatch();\n          self.animateStarsTo(self.stars);\n          self.triggerNumberBump();\n          done();\n        }\n      }, 30);\n    },\n    pushNotice: function pushNotice(notice) {\n      var id = 'n_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);\n      var list = this.notices.concat([Object.assign({\n        id: id\n      }, notice)]);\n      this.notices = list.slice(-3);\n      var self = this;\n      setTimeout(function () {\n        self.removeNotice(id);\n      }, 3200);\n    },\n    removeNotice: function removeNotice(id) {\n      this.notices = this.notices.filter(function (n) {\n        return n.id !== id;\n      });\n    },\n    pushNotifications: function pushNotifications(res) {\n      var badges = res.newBadges || [];\n      if (res.fullBonus) {\n        this.pushNotice({\n          icon: '🏆',\n          title: '今日全勤达成！',\n          desc: '所有作业都完成啦，明天继续加油～'\n        });\n      }\n      if (badges.length === 1) {\n        this.pushNotice({\n          icon: badges[0].icon,\n          title: '解锁新成就：' + badges[0].name,\n          desc: badges[0].desc\n        });\n      } else if (badges.length > 1) {\n        var names = badges.slice(0, 3).map(function (b) {\n          return b.name;\n        }).join('、');\n        this.pushNotice({\n          icon: '🎉',\n          title: '解锁 ' + badges.length + ' 枚新成就',\n          desc: names + (badges.length > 3 ? ' 等' : '')\n        });\n      }\n      if (!res.fullBonus && !badges.length) {\n        uni.showToast({\n          title: '🎉 太棒啦！+' + res.stars + ' ⭐',\n          icon: 'none',\n          duration: 1500\n        });\n      }\n    },\n    showCelebration: function showCelebration(res, taskId) {\n      var self = this;\n      var query = uni.createSelectorQuery().in(this);\n      query.select('.star-panel').boundingClientRect();\n      query.select('#check-' + taskId).boundingClientRect();\n      query.exec(function (rects) {\n        var toRect = rects && rects[0];\n        var fromRect = rects && rects[1];\n        var count = Math.min(3, Math.max(2, res.stars || 2));\n        self.playStarFlyIn(fromRect, toRect, count, function () {\n          self.pushNotifications(res);\n        });\n      });\n    },\n    openConfirm: function openConfirm(info, action) {\n      this._confirmAction = action;\n      this.confirmInfo = info;\n      this.showConfirm = true;\n    },\n    cancelConfirm: function cancelConfirm() {\n      this.showConfirm = false;\n    },\n    confirmAction: function confirmAction() {\n      this.showConfirm = false;\n      if (this._confirmAction) this._confirmAction();\n    },\n    onCheck: function onCheck(e) {\n      var _this = this;\n      var id = e.currentTarget.dataset.id;\n      var target = null;\n      for (var i = 0; i < this.tasks.length; i++) {\n        if (this.tasks[i].id === id) {\n          target = this.tasks[i];\n          break;\n        }\n      }\n      if (!target) return;\n      if (target.doneToday) {\n        uni.showToast({\n          title: '今天已打卡，如需撤销请到「我的」-星星明细',\n          icon: 'none',\n          duration: 2000\n        });\n        return;\n      }\n      var praises = [{\n        title: '小朋友，你真棒！',\n        content: '「' + target.name + '」搞定啦？点一下，' + target.stars + ' 颗小星星马上飞进你的口袋～'\n      }, {\n        title: '哇！又解锁一项本领',\n        content: '「' + target.name + '」完成就打卡，' + target.stars + ' 颗星星归你，超厉害的！'\n      }, {\n        title: '打卡小勇士上线啦 🦸',\n        content: '「' + target.name + '」做得这么棒，确定打卡收下 ' + target.stars + ' 颗星星吗？'\n      }, {\n        title: '星星等你带回家 ⭐',\n        content: '「' + target.name + '」完成啦！确定打卡，奖励你 ' + target.stars + ' 颗星星哟～'\n      }];\n      var praise = praises[Math.floor(Math.random() * praises.length)];\n      this.openConfirm({\n        title: praise.title,\n        content: praise.content,\n        confirmText: '确定打卡',\n        cancelText: '还没完成',\n        emoji: target.icon\n      }, function () {\n        var res = _store.default.checkIn(id);\n        if (res.ok) {\n          _this.refresh({\n            deferStars: true\n          });\n          _this.showCelebration(res, id);\n        } else {\n          uni.showToast({\n            title: res.msg,\n            icon: 'none'\n          });\n        }\n      });\n    },\n    onGateVisible: function onGateVisible(visible) {\n      this.gateVisible = visible;\n    },\n    openMakeup: function openMakeup() {\n      var _this2 = this;\n      this.$refs.gate.request(function () {\n        _this2.makeupDates = buildMakeupDates();\n        _this2.selectedDate = _this2.makeupDates[_this2.makeupDates.length - 1].date;\n        _this2.makeupTasks = _store.default.getMakeupTasks(_this2.selectedDate);\n        _this2.showMakeup = true;\n      });\n    },\n    closeMakeup: function closeMakeup() {\n      this.showMakeup = false;\n    },\n    pickDate: function pickDate(e) {\n      this.selectedDate = e.currentTarget.dataset.date;\n      this.makeupTasks = _store.default.getMakeupTasks(this.selectedDate);\n    },\n    onMakeup: function onMakeup(e) {\n      var _this3 = this;\n      var id = e.currentTarget.dataset.id;\n      var target = null;\n      for (var i = 0; i < this.makeupTasks.length; i++) {\n        if (this.makeupTasks[i].id === id) {\n          target = this.makeupTasks[i];\n          break;\n        }\n      }\n      if (!target || target.doneOnDate) return;\n      var dateLabel = this.selectedDate;\n      for (var _i = 0; _i < this.makeupDates.length; _i++) {\n        if (this.makeupDates[_i].date === this.selectedDate) {\n          dateLabel = this.makeupDates[_i].label;\n          break;\n        }\n      }\n      this.openConfirm({\n        title: '确认补打卡',\n        content: '确定补打「' + target.name + '」（' + dateLabel + '）吗？将获得 ' + target.stars + ' 颗星星～',\n        confirmText: '确认补卡',\n        cancelText: '取消',\n        emoji: target.icon\n      }, function () {\n        var res = _store.default.makeupCheckIn(id, _this3.selectedDate);\n        _this3.makeupTasks = _store.default.getMakeupTasks(_this3.selectedDate);\n        _this3.refresh();\n        if (res.ok) {\n          uni.showToast({\n            title: '🗓️ 补卡成功，+' + res.stars + ' ⭐',\n            icon: 'none'\n          });\n          if (res.newBadges && res.newBadges.length) {\n            _this3.pushNotifications({\n              fullBonus: false,\n              stars: res.stars,\n              newBadges: res.newBadges\n            });\n          }\n        } else {\n          uni.showToast({\n            title: res.msg,\n            icon: 'none'\n          });\n        }\n      });\n    },\n    goTasks: function goTasks() {\n      uni.switchTab({\n        url: '/pages/tasks/tasks'\n      });\n    },\n    goRewards: function goRewards() {\n      uni.switchTab({\n        url: '/pages/rewards/rewards'\n      });\n    },\n    goProfile: function goProfile() {\n      uni.switchTab({\n        url: '/pages/profile/profile'\n      });\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvaW5kZXgvaW5kZXgudnVlIl0sIm5hbWVzIjpbImJ1aWxkTWFrZXVwRGF0ZXMiLCJ5S2V5Iiwic3RvcmUiLCJyZWNlbnREYXRlcyIsIndlZWsiLCJtYXAiLCJrIiwicGFydHMiLCJzcGxpdCIsImQiLCJEYXRlIiwiTnVtYmVyIiwibGFiZWwiLCJnZXREYXkiLCJkYXRlIiwiY29tcG9uZW50cyIsIlBhcmVudEdhdGUiLCJtaXhpbnMiLCJ0aGVtZU1peGluIiwiZGF0YSIsImdhdGVWaXNpYmxlIiwic3RhcnMiLCJkaXNwbGF5U3RhcnMiLCJudW1iZXJCdW1waW5nIiwicGFuZWxDYXRjaGluZyIsImZseWluZ1N0YXJzIiwiYnVyc3QiLCJub3RpY2VzIiwidGFza3MiLCJkb25lQ291bnQiLCJwZXJjZW50Iiwic2hvd0NvbmZpcm0iLCJjb25maXJtSW5mbyIsInRpdGxlIiwiY29udGVudCIsImNvbmZpcm1UZXh0IiwiY2FuY2VsVGV4dCIsImVtb2ppIiwic2hvd01ha2V1cCIsIm1ha2V1cERhdGVzIiwic2VsZWN0ZWREYXRlIiwibWFrZXVwVGFza3MiLCJyZW1pbmRlck5vdGljZSIsIm5vdGljZURpc21pc3NlZCIsIm9uU2hvdyIsInJlZnJlc2giLCJtZXRob2RzIiwib3B0aW9ucyIsInRoZW1lU3R5bGUiLCJ0aGVtZSIsImdldFRoZW1lU3R5bGUiLCJhcHBseVN5c3RlbVRoZW1lIiwiZGVjb3JhdGVUYXNrcyIsImZvckVhY2giLCJ0IiwiZG9uZVRvZGF5IiwibmV3U3RhcnMiLCJnZXRTdGFycyIsInByZXZTdGFycyIsIl9zdGFySW5pdCIsImRlZmVyU3RhcnMiLCJhbmltYXRlU3RhcnNUbyIsImxlbmd0aCIsIk1hdGgiLCJyb3VuZCIsInJlbWluZGVyIiwiZ2V0SG9tZU5vdGljZSIsIm5vb3AiLCJkaXNtaXNzUmVtaW5kZXIiLCJ0YXJnZXQiLCJzZWxmIiwiX3N0YXJBbmltVGltZXIiLCJjbGVhckludGVydmFsIiwiZnJvbSIsInN0ZXBzIiwic3RlcCIsInNldEludGVydmFsIiwiZSIsInBvdyIsInRyaWdnZXJOdW1iZXJCdW1wIiwic2V0VGltZW91dCIsInRyaWdnZXJQYW5lbENhdGNoIiwicGxheVN0YXJGbHlJbiIsImZyb21SZWN0IiwidG9SZWN0IiwiY291bnQiLCJkb25lIiwic3giLCJsZWZ0Iiwid2lkdGgiLCJzeSIsInRvcCIsImhlaWdodCIsInR4IiwidHkiLCJkdXJhdGlvbiIsInN0YW1wIiwibm93IiwieCIsInkiLCJpIiwiYmFzZURlbGF5IiwiYXJjIiwicHVzaCIsImlkIiwiZHgiLCJkeSIsInNjYWxlIiwicm90YXRlIiwib3BhY2l0eSIsIm1heE9wYWNpdHkiLCJkZWxheSIsInNpZGVEcmlmdCIsImtpbmQiLCJnbHlwaCIsImoiLCJtYXgiLCJzdGFydCIsInRvdGFsIiwiYXBwbHkiLCJzIiwidGltZXIiLCJlbGFwc2VkIiwibmV4dCIsIm1pbiIsInNocmluayIsIk9iamVjdCIsImFzc2lnbiIsInNpbiIsIlBJIiwiYWJzIiwicHVzaE5vdGljZSIsIm5vdGljZSIsInJhbmRvbSIsInRvU3RyaW5nIiwic2xpY2UiLCJsaXN0IiwiY29uY2F0IiwicmVtb3ZlTm90aWNlIiwiZmlsdGVyIiwibiIsInB1c2hOb3RpZmljYXRpb25zIiwicmVzIiwiYmFkZ2VzIiwibmV3QmFkZ2VzIiwiZnVsbEJvbnVzIiwiaWNvbiIsImRlc2MiLCJuYW1lIiwibmFtZXMiLCJiIiwiam9pbiIsInVuaSIsInNob3dUb2FzdCIsInNob3dDZWxlYnJhdGlvbiIsInRhc2tJZCIsInF1ZXJ5IiwiY3JlYXRlU2VsZWN0b3JRdWVyeSIsImluIiwic2VsZWN0IiwiYm91bmRpbmdDbGllbnRSZWN0IiwiZXhlYyIsInJlY3RzIiwib3BlbkNvbmZpcm0iLCJpbmZvIiwiYWN0aW9uIiwiX2NvbmZpcm1BY3Rpb24iLCJjYW5jZWxDb25maXJtIiwiY29uZmlybUFjdGlvbiIsIm9uQ2hlY2siLCJjdXJyZW50VGFyZ2V0IiwiZGF0YXNldCIsInByYWlzZXMiLCJwcmFpc2UiLCJmbG9vciIsImNoZWNrSW4iLCJvayIsIm1zZyIsIm9uR2F0ZVZpc2libGUiLCJ2aXNpYmxlIiwib3Blbk1ha2V1cCIsIiRyZWZzIiwiZ2F0ZSIsInJlcXVlc3QiLCJnZXRNYWtldXBUYXNrcyIsImNsb3NlTWFrZXVwIiwicGlja0RhdGUiLCJvbk1ha2V1cCIsImRvbmVPbkRhdGUiLCJkYXRlTGFiZWwiLCJtYWtldXBDaGVja0luIiwiZ29UYXNrcyIsInN3aXRjaFRhYiIsInVybCIsImdvUmV3YXJkcyIsImdvUHJvZmlsZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQXdJQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBNUlBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FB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QUM7SUFDRDZDLE9BQU8scUJBQUc7TUFDUnZDLEdBQUcsQ0FBQ3dDLFNBQVMsQ0FBQztRQUFFQyxHQUFHLEVBQUU7TUFBcUIsQ0FBQyxDQUFDO0lBQzlDLENBQUM7SUFDREMsU0FBUyx1QkFBRztNQUNWMUMsR0FBRyxDQUFDd0MsU0FBUyxDQUFDO1FBQUVDLEdBQUcsRUFBRTtNQUF5QixDQUFDLENBQUM7SUFDbEQsQ0FBQztJQUNERSxTQUFTLHVCQUFHO01BQ1YzQyxHQUFHLENBQUN3QyxTQUFTLENBQUM7UUFBRUMsR0FBRyxFQUFFO01BQXlCLENBQUMsQ0FBQztJQUNsRDtFQUNGO0FBQ0YsQ0FBQztBQUFBIiwiZmlsZSI6IjE4LmpzIiwic291cmNlc0NvbnRlbnQiOlsiLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuXG5pbXBvcnQgc3RvcmUgZnJvbSAnQC91dGlscy9zdG9yZSdcbmltcG9ydCB0aGVtZSBmcm9tICdAL3V0aWxzL3RoZW1lJ1xuaW1wb3J0IHJlbWluZGVyIGZyb20gJ0AvdXRpbHMvcmVtaW5kZXInXG5pbXBvcnQgdGhlbWVNaXhpbiBmcm9tICdAL3V0aWxzL3RoZW1lLW1peGluJ1xuaW1wb3J0IFBhcmVudEdhdGUgZnJvbSAnQC9jb21wb25lbnRzL3BhcmVudC1nYXRlL3BhcmVudC1nYXRlLnZ1ZSdcblxuZnVuY3Rpb24gYnVpbGRNYWtldXBEYXRlcygpIHtcbiAgY29uc3QgeUtleSA9IHN0b3JlLnJlY2VudERhdGVzKDEsIGZhbHNlKVswXVxuICBjb25zdCB3ZWVrID0gWyfml6UnLCAn5LiAJywgJ+S6jCcsICfkuIknLCAn5ZubJywgJ+S6lCcsICflha0nXVxuICByZXR1cm4gc3RvcmUucmVjZW50RGF0ZXMoNywgZmFsc2UpLm1hcChmdW5jdGlvbiAoaykge1xuICAgIGNvbnN0IHBhcnRzID0gay5zcGxpdCgnLScpXG4gICAgY29uc3QgZCA9IG5ldyBEYXRlKE51bWJlcihwYXJ0c1swXSksIE51bWJlcihwYXJ0c1sxXSkgLSAxLCBOdW1iZXIocGFydHNbMl0pKVxuICAgIGNvbnN0IGxhYmVsID0gKGsgPT09IHlLZXkgPyAn5pio5aSpICcgOiAnJykgKyBOdW1iZXIocGFydHNbMV0pICsgJy8nICsgTnVtYmVyKHBhcnRzWzJdKSArICcg5ZGoJyArIHdlZWtbZC5nZXREYXkoKV1cbiAgICByZXR1cm4geyBkYXRlOiBrLCBsYWJlbDogbGFiZWwgfVxuICB9KVxufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGNvbXBvbmVudHM6IHsgUGFyZW50R2F0ZSB9LFxuICBtaXhpbnM6IFt0aGVtZU1peGluXSxcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgZ2F0ZVZpc2libGU6IGZhbHNlLFxuICAgICAgc3RhcnM6IDAsXG4gICAgICBkaXNwbGF5U3RhcnM6IDAsXG4gICAgICBudW1iZXJCdW1waW5nOiBmYWxzZSxcbiAgICAgIHBhbmVsQ2F0Y2hpbmc6IGZhbHNlLFxuICAgICAgZmx5aW5nU3RhcnM6IFtdLFxuICAgICAgYnVyc3Q6IG51bGwsXG4gICAgICBub3RpY2VzOiBbXSxcbiAgICAgIHRhc2tzOiBbXSxcbiAgICAgIGRvbmVDb3VudDogMCxcbiAgICAgIHBlcmNlbnQ6IDAsXG4gICAgICBzaG93Q29uZmlybTogZmFsc2UsXG4gICAgICBjb25maXJtSW5mbzogeyB0aXRsZTogJycsIGNvbnRlbnQ6ICcnLCBjb25maXJtVGV4dDogJ+ehruWumuaJk+WNoScsIGNhbmNlbFRleHQ6ICflho3mg7Pmg7MnLCBlbW9qaTogJ/CfjJ8nIH0sXG4gICAgICBzaG93TWFrZXVwOiBmYWxzZSxcbiAgICAgIG1ha2V1cERhdGVzOiBbXSxcbiAgICAgIHNlbGVjdGVkRGF0ZTogJycsXG4gICAgICBtYWtldXBUYXNrczogW10sXG4gICAgICByZW1pbmRlck5vdGljZTogJycsXG4gICAgICBub3RpY2VEaXNtaXNzZWQ6IGZhbHNlXG4gICAgfVxuICB9LFxuICBvblNob3coKSB7XG4gICAgdGhpcy5yZWZyZXNoKClcbiAgfSxcbiAgbWV0aG9kczoge1xuICAgIHJlZnJlc2gob3B0aW9ucykge1xuICAgICAgdGhpcy50aGVtZVN0eWxlID0gdGhlbWUuZ2V0VGhlbWVTdHlsZSgpXG4gICAgICB0aGVtZS5hcHBseVN5c3RlbVRoZW1lKClcbiAgICAgIGNvbnN0IHRhc2tzID0gc3RvcmUuZGVjb3JhdGVUYXNrcygpXG4gICAgICBsZXQgZG9uZUNvdW50ID0gMFxuICAgICAgdGFza3MuZm9yRWFjaChmdW5jdGlvbiAodCkge1xuICAgICAgICBpZiAodC5kb25lVG9kYXkpIGRvbmVDb3VudCsrXG4gICAgICB9KVxuICAgICAgY29uc3QgbmV3U3RhcnMgPSBzdG9yZS5nZXRTdGFycygpXG4gICAgICBjb25zdCBwcmV2U3RhcnMgPSB0aGlzLnN0YXJzXG4gICAgICB0aGlzLnN0YXJzID0gbmV3U3RhcnNcbiAgICAgIGlmICghdGhpcy5fc3RhckluaXQpIHtcbiAgICAgICAgdGhpcy5kaXNwbGF5U3RhcnMgPSBuZXdTdGFyc1xuICAgICAgICB0aGlzLl9zdGFySW5pdCA9IHRydWVcbiAgICAgIH0gZWxzZSBpZiAoIShvcHRpb25zICYmIG9wdGlvbnMuZGVmZXJTdGFycykgJiYgcHJldlN0YXJzICE9PSBuZXdTdGFycykge1xuICAgICAgICB0aGlzLmFuaW1hdGVTdGFyc1RvKG5ld1N0YXJzKVxuICAgICAgfVxuICAgICAgdGhpcy50YXNrcyA9IHRhc2tzXG4gICAgICB0aGlzLmRvbmVDb3VudCA9IGRvbmVDb3VudFxuICAgICAgdGhpcy5wZXJjZW50ID0gdGFza3MubGVuZ3RoID8gTWF0aC5yb3VuZCgoZG9uZUNvdW50IC8gdGFza3MubGVuZ3RoKSAqIDEwMCkgOiAwXG4gICAgICB0aGlzLnJlbWluZGVyTm90aWNlID0gdGhpcy5ub3RpY2VEaXNtaXNzZWQgPyAnJyA6IHJlbWluZGVyLmdldEhvbWVOb3RpY2UoKVxuICAgIH0sXG4gICAgbm9vcCgpIHt9LFxuICAgIGRpc21pc3NSZW1pbmRlcigpIHtcbiAgICAgIHRoaXMubm90aWNlRGlzbWlzc2VkID0gdHJ1ZVxuICAgICAgdGhpcy5yZW1pbmRlck5vdGljZSA9ICcnXG4gICAgfSxcbiAgICBhbmltYXRlU3RhcnNUbyh0YXJnZXQpIHtcbiAgICAgIGNvbnN0IHNlbGYgPSB0aGlzXG4gICAgICBpZiAodGhpcy5fc3RhckFuaW1UaW1lcikgY2xlYXJJbnRlcnZhbCh0aGlzLl9zdGFyQW5pbVRpbWVyKVxuICAgICAgY29uc3QgZnJvbSA9IHRoaXMuZGlzcGxheVN0YXJzXG4gICAgICBpZiAoZnJvbSA9PT0gdGFyZ2V0KSByZXR1cm5cbiAgICAgIGNvbnN0IHN0ZXBzID0gMTBcbiAgICAgIGxldCBzdGVwID0gMFxuICAgICAgdGhpcy5fc3RhckFuaW1UaW1lciA9IHNldEludGVydmFsKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgc3RlcCsrXG4gICAgICAgIGNvbnN0IGUgPSAxIC0gTWF0aC5wb3coMSAtIHN0ZXAgLyBzdGVwcywgMylcbiAgICAgICAgc2VsZi5kaXNwbGF5U3RhcnMgPSBNYXRoLnJvdW5kKGZyb20gKyAodGFyZ2V0IC0gZnJvbSkgKiBlKVxuICAgICAgICBpZiAoc3RlcCA+PSBzdGVwcykge1xuICAgICAgICAgIGNsZWFySW50ZXJ2YWwoc2VsZi5fc3RhckFuaW1UaW1lcilcbiAgICAgICAgICBzZWxmLl9zdGFyQW5pbVRpbWVyID0gbnVsbFxuICAgICAgICAgIHNlbGYuZGlzcGxheVN0YXJzID0gdGFyZ2V0XG4gICAgICAgIH1cbiAgICAgIH0sIDQ1KVxuICAgIH0sXG4gICAgdHJpZ2dlck51bWJlckJ1bXAoKSB7XG4gICAgICBjb25zdCBzZWxmID0gdGhpc1xuICAgICAgdGhpcy5udW1iZXJCdW1waW5nID0gZmFsc2VcbiAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICBzZWxmLm51bWJlckJ1bXBpbmcgPSB0cnVlXG4gICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHNlbGYubnVtYmVyQnVtcGluZyA9IGZhbHNlXG4gICAgICAgIH0sIDQ4MClcbiAgICAgIH0sIDMwKVxuICAgIH0sXG4gICAgdHJpZ2dlclBhbmVsQ2F0Y2goKSB7XG4gICAgICBjb25zdCBzZWxmID0gdGhpc1xuICAgICAgdGhpcy5wYW5lbENhdGNoaW5nID0gZmFsc2VcbiAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICBzZWxmLnBhbmVsQ2F0Y2hpbmcgPSB0cnVlXG4gICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHNlbGYucGFuZWxDYXRjaGluZyA9IGZhbHNlXG4gICAgICAgIH0sIDUyMClcbiAgICAgIH0sIDMwKVxuICAgIH0sXG4gICAgcGxheVN0YXJGbHlJbihmcm9tUmVjdCwgdG9SZWN0LCBjb3VudCwgZG9uZSkge1xuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIGlmICghdG9SZWN0KSB7XG4gICAgICAgIHRoaXMudHJpZ2dlclBhbmVsQ2F0Y2goKVxuICAgICAgICB0aGlzLmFuaW1hdGVTdGFyc1RvKHRoaXMuc3RhcnMpXG4gICAgICAgIHRoaXMudHJpZ2dlck51bWJlckJ1bXAoKVxuICAgICAgICBkb25lKClcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICBjb25zdCBzeCA9IGZyb21SZWN0ID8gZnJvbVJlY3QubGVmdCArIGZyb21SZWN0LndpZHRoIC8gMiA6IHRvUmVjdC5sZWZ0ICsgMTIwXG4gICAgICBjb25zdCBzeSA9IGZyb21SZWN0ID8gZnJvbVJlY3QudG9wICsgZnJvbVJlY3QuaGVpZ2h0IC8gMiA6IHRvUmVjdC50b3AgKyAzMjBcbiAgICAgIGNvbnN0IHR4ID0gdG9SZWN0LmxlZnQgKyB0b1JlY3Qud2lkdGggKiAwLjM2XG4gICAgICBjb25zdCB0eSA9IHRvUmVjdC50b3AgKyB0b1JlY3QuaGVpZ2h0IC8gMlxuICAgICAgY29uc3QgZHVyYXRpb24gPSA3ODBcbiAgICAgIGNvbnN0IHN0YW1wID0gRGF0ZS5ub3coKVxuICAgICAgY29uc3Qgc3RhcnMgPSBbXVxuXG4gICAgICB0aGlzLmJ1cnN0ID0geyB4OiBzeCwgeTogc3kgfVxuICAgICAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XG4gICAgICAgIHNlbGYuYnVyc3QgPSBudWxsXG4gICAgICB9LCA0NjApXG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgICBjb25zdCBiYXNlRGVsYXkgPSBpICogMTgwXG4gICAgICAgIGNvbnN0IGFyYyA9IChpIC0gKGNvdW50IC0gMSkgLyAyKSAqIDE2XG4gICAgICAgIHN0YXJzLnB1c2goe1xuICAgICAgICAgIGlkOiAnbScgKyBpICsgJ18nICsgc3RhbXAsXG4gICAgICAgICAgeDogc3gsIHk6IHN5LCBkeDogMCwgZHk6IDAsXG4gICAgICAgICAgc2NhbGU6IDEuMTUsIHJvdGF0ZTogLTE4LCBvcGFjaXR5OiAwLCBtYXhPcGFjaXR5OiAxLFxuICAgICAgICAgIGRlbGF5OiBiYXNlRGVsYXksIGR1cmF0aW9uOiBkdXJhdGlvbiwgYXJjOiBhcmMsIHNpZGVEcmlmdDogMCxcbiAgICAgICAgICBraW5kOiAnbWFpbicsIGdseXBoOiAn4q2QJ1xuICAgICAgICB9KVxuICAgICAgICBmb3IgKGxldCBqID0gMTsgaiA8PSA1OyBqKyspIHtcbiAgICAgICAgICBzdGFycy5wdXNoKHtcbiAgICAgICAgICAgIGlkOiAndCcgKyBpICsgJ18nICsgaiArICdfJyArIHN0YW1wLFxuICAgICAgICAgICAgeDogc3gsIHk6IHN5LCBkeDogMCwgZHk6IDAsXG4gICAgICAgICAgICBzY2FsZTogMC44MiAtIGogKiAwLjExLCByb3RhdGU6IDAsIG9wYWNpdHk6IDAsIG1heE9wYWNpdHk6IE1hdGgubWF4KDAuMTUsIDAuODUgLSBqICogMC4xNCksXG4gICAgICAgICAgICBkZWxheTogYmFzZURlbGF5ICsgaiAqIDU1LCBkdXJhdGlvbjogZHVyYXRpb24sIGFyYzogYXJjLCBzaWRlRHJpZnQ6IDAsXG4gICAgICAgICAgICBraW5kOiAndHJhaWwnLCBnbHlwaDogaiA8PSAyID8gJ+KtkCcgOiAn4pyoJ1xuICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICAgICAgZm9yIChsZXQgayA9IDE7IGsgPD0gMjsgaysrKSB7XG4gICAgICAgICAgc3RhcnMucHVzaCh7XG4gICAgICAgICAgICBpZDogJ2QnICsgaSArICdfJyArIGsgKyAnXycgKyBzdGFtcCxcbiAgICAgICAgICAgIHg6IHN4LCB5OiBzeSwgZHg6IDAsIGR5OiAwLFxuICAgICAgICAgICAgc2NhbGU6IGsgPT09IDEgPyAwLjQ2IDogMC4zNCwgcm90YXRlOiAwLCBvcGFjaXR5OiAwLCBtYXhPcGFjaXR5OiBrID09PSAxID8gMC42NSA6IDAuNDUsXG4gICAgICAgICAgICBkZWxheTogYmFzZURlbGF5ICsgayAqIDExMCwgZHVyYXRpb246IGR1cmF0aW9uLCBhcmM6IGFyYyxcbiAgICAgICAgICAgIHNpZGVEcmlmdDogKGkgJSAyID09PSAwID8gMSA6IC0xKSAqIGsgKiAyNixcbiAgICAgICAgICAgIGtpbmQ6ICdkdXN0JywgZ2x5cGg6ICfinKgnXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICB0aGlzLmZseWluZ1N0YXJzID0gc3RhcnNcbiAgICAgIGNvbnN0IHN0YXJ0ID0gRGF0ZS5ub3coKVxuICAgICAgY29uc3QgdG90YWwgPSBNYXRoLm1heC5hcHBseShudWxsLCBzdGFycy5tYXAoZnVuY3Rpb24gKHMpIHsgcmV0dXJuIHMuZGVsYXkgfSkpICsgZHVyYXRpb25cbiAgICAgIGNvbnN0IHRpbWVyID0gc2V0SW50ZXJ2YWwoZnVuY3Rpb24gKCkge1xuICAgICAgICBjb25zdCBlbGFwc2VkID0gRGF0ZS5ub3coKSAtIHN0YXJ0XG4gICAgICAgIGNvbnN0IG5leHQgPSBzdGFycy5tYXAoZnVuY3Rpb24gKHMpIHtcbiAgICAgICAgICBjb25zdCB0ID0gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgKGVsYXBzZWQgLSBzLmRlbGF5KSAvIHMuZHVyYXRpb24pKVxuICAgICAgICAgIGNvbnN0IGUgPSAxIC0gTWF0aC5wb3coMSAtIHQsIDMpXG4gICAgICAgICAgbGV0IG9wYWNpdHkgPSAwXG4gICAgICAgICAgaWYgKGVsYXBzZWQgPj0gcy5kZWxheSkge1xuICAgICAgICAgICAgb3BhY2l0eSA9IHQgPiAwLjg2ID8gcy5tYXhPcGFjaXR5ICogKDEgLSB0KSAvIDAuMTQgOiBzLm1heE9wYWNpdHlcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3Qgc2hyaW5rID0gcy5raW5kID09PSAnbWFpbicgPyAwLjE4IDogMC4zNVxuICAgICAgICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCBzLCB7XG4gICAgICAgICAgICBkeDogKHR4IC0gc3gpICogZSArIHMuc2lkZURyaWZ0ICogTWF0aC5zaW4odCAqIE1hdGguUEkpLFxuICAgICAgICAgICAgZHk6ICh0eSAtIHN5KSAqIGUgLSBNYXRoLnNpbih0ICogTWF0aC5QSSkgKiAoMzIgKyBNYXRoLmFicyhzLmFyYykpLFxuICAgICAgICAgICAgc2NhbGU6IHMuc2NhbGUgKiAoMSAtIHNocmluayAqIGUpLFxuICAgICAgICAgICAgcm90YXRlOiBzLmtpbmQgPT09ICdtYWluJyA/ICgtMTggKyAzNiAqIGUpIDogMCxcbiAgICAgICAgICAgIG9wYWNpdHk6IG9wYWNpdHlcbiAgICAgICAgICB9KVxuICAgICAgICB9KVxuICAgICAgICBzZWxmLmZseWluZ1N0YXJzID0gbmV4dFxuICAgICAgICBpZiAoZWxhcHNlZCA+PSB0b3RhbCkge1xuICAgICAgICAgIGNsZWFySW50ZXJ2YWwodGltZXIpXG4gICAgICAgICAgc2VsZi5mbHlpbmdTdGFycyA9IFtdXG4gICAgICAgICAgc2VsZi5idXJzdCA9IG51bGxcbiAgICAgICAgICBzZWxmLnRyaWdnZXJQYW5lbENhdGNoKClcbiAgICAgICAgICBzZWxmLmFuaW1hdGVTdGFyc1RvKHNlbGYuc3RhcnMpXG4gICAgICAgICAgc2VsZi50cmlnZ2VyTnVtYmVyQnVtcCgpXG4gICAgICAgICAgZG9uZSgpXG4gICAgICAgIH1cbiAgICAgIH0sIDMwKVxuICAgIH0sXG4gICAgcHVzaE5vdGljZShub3RpY2UpIHtcbiAgICAgIGNvbnN0IGlkID0gJ25fJyArIERhdGUubm93KCkgKyAnXycgKyBNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zbGljZSgyLCA2KVxuICAgICAgY29uc3QgbGlzdCA9IHRoaXMubm90aWNlcy5jb25jYXQoW09iamVjdC5hc3NpZ24oeyBpZDogaWQgfSwgbm90aWNlKV0pXG4gICAgICB0aGlzLm5vdGljZXMgPSBsaXN0LnNsaWNlKC0zKVxuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICBzZWxmLnJlbW92ZU5vdGljZShpZClcbiAgICAgIH0sIDMyMDApXG4gICAgfSxcbiAgICByZW1vdmVOb3RpY2UoaWQpIHtcbiAgICAgIHRoaXMubm90aWNlcyA9IHRoaXMubm90aWNlcy5maWx0ZXIoZnVuY3Rpb24gKG4pIHtcbiAgICAgICAgcmV0dXJuIG4uaWQgIT09IGlkXG4gICAgICB9KVxuICAgIH0sXG4gICAgcHVzaE5vdGlmaWNhdGlvbnMocmVzKSB7XG4gICAgICBjb25zdCBiYWRnZXMgPSByZXMubmV3QmFkZ2VzIHx8IFtdXG4gICAgICBpZiAocmVzLmZ1bGxCb251cykge1xuICAgICAgICB0aGlzLnB1c2hOb3RpY2UoeyBpY29uOiAn8J+PhicsIHRpdGxlOiAn5LuK5pel5YWo5Yuk6L6+5oiQ77yBJywgZGVzYzogJ+aJgOacieS9nOS4mumDveWujOaIkOWVpu+8jOaYjuWkqee7p+e7reWKoOayue+9nicgfSlcbiAgICAgIH1cbiAgICAgIGlmIChiYWRnZXMubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIHRoaXMucHVzaE5vdGljZSh7IGljb246IGJhZGdlc1swXS5pY29uLCB0aXRsZTogJ+ino+mUgeaWsOaIkOWwse+8micgKyBiYWRnZXNbMF0ubmFtZSwgZGVzYzogYmFkZ2VzWzBdLmRlc2MgfSlcbiAgICAgIH0gZWxzZSBpZiAoYmFkZ2VzLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgY29uc3QgbmFtZXMgPSBiYWRnZXMuc2xpY2UoMCwgMykubWFwKGZ1bmN0aW9uIChiKSB7XG4gICAgICAgICAgcmV0dXJuIGIubmFtZVxuICAgICAgICB9KS5qb2luKCfjgIEnKVxuICAgICAgICB0aGlzLnB1c2hOb3RpY2UoeyBpY29uOiAn8J+OiScsIHRpdGxlOiAn6Kej6ZSBICcgKyBiYWRnZXMubGVuZ3RoICsgJyDmnprmlrDmiJDlsLEnLCBkZXNjOiBuYW1lcyArIChiYWRnZXMubGVuZ3RoID4gMyA/ICcg562JJyA6ICcnKSB9KVxuICAgICAgfVxuICAgICAgaWYgKCFyZXMuZnVsbEJvbnVzICYmICFiYWRnZXMubGVuZ3RoKSB7XG4gICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ/Cfjokg5aSq5qOS5ZWm77yBKycgKyByZXMuc3RhcnMgKyAnIOKtkCcsIGljb246ICdub25lJywgZHVyYXRpb246IDE1MDAgfSlcbiAgICAgIH1cbiAgICB9LFxuICAgIHNob3dDZWxlYnJhdGlvbihyZXMsIHRhc2tJZCkge1xuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIGNvbnN0IHF1ZXJ5ID0gdW5pLmNyZWF0ZVNlbGVjdG9yUXVlcnkoKS5pbih0aGlzKVxuICAgICAgcXVlcnkuc2VsZWN0KCcuc3Rhci1wYW5lbCcpLmJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gICAgICBxdWVyeS5zZWxlY3QoJyNjaGVjay0nICsgdGFza0lkKS5ib3VuZGluZ0NsaWVudFJlY3QoKVxuICAgICAgcXVlcnkuZXhlYyhmdW5jdGlvbiAocmVjdHMpIHtcbiAgICAgICAgY29uc3QgdG9SZWN0ID0gcmVjdHMgJiYgcmVjdHNbMF1cbiAgICAgICAgY29uc3QgZnJvbVJlY3QgPSByZWN0cyAmJiByZWN0c1sxXVxuICAgICAgICBjb25zdCBjb3VudCA9IE1hdGgubWluKDMsIE1hdGgubWF4KDIsIHJlcy5zdGFycyB8fCAyKSlcbiAgICAgICAgc2VsZi5wbGF5U3RhckZseUluKGZyb21SZWN0LCB0b1JlY3QsIGNvdW50LCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgc2VsZi5wdXNoTm90aWZpY2F0aW9ucyhyZXMpXG4gICAgICAgIH0pXG4gICAgICB9KVxuICAgIH0sXG4gICAgb3BlbkNvbmZpcm0oaW5mbywgYWN0aW9uKSB7XG4gICAgICB0aGlzLl9jb25maXJtQWN0aW9uID0gYWN0aW9uXG4gICAgICB0aGlzLmNvbmZpcm1JbmZvID0gaW5mb1xuICAgICAgdGhpcy5zaG93Q29uZmlybSA9IHRydWVcbiAgICB9LFxuICAgIGNhbmNlbENvbmZpcm0oKSB7XG4gICAgICB0aGlzLnNob3dDb25maXJtID0gZmFsc2VcbiAgICB9LFxuICAgIGNvbmZpcm1BY3Rpb24oKSB7XG4gICAgICB0aGlzLnNob3dDb25maXJtID0gZmFsc2VcbiAgICAgIGlmICh0aGlzLl9jb25maXJtQWN0aW9uKSB0aGlzLl9jb25maXJtQWN0aW9uKClcbiAgICB9LFxuICAgIG9uQ2hlY2soZSkge1xuICAgICAgY29uc3QgaWQgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pZFxuICAgICAgbGV0IHRhcmdldCA9IG51bGxcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy50YXNrcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAodGhpcy50YXNrc1tpXS5pZCA9PT0gaWQpIHtcbiAgICAgICAgICB0YXJnZXQgPSB0aGlzLnRhc2tzW2ldXG4gICAgICAgICAgYnJlYWtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCF0YXJnZXQpIHJldHVyblxuICAgICAgaWYgKHRhcmdldC5kb25lVG9kYXkpIHtcbiAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5LuK5aSp5bey5omT5Y2h77yM5aaC6ZyA5pKk6ZSA6K+35Yiw44CM5oiR55qE44CNLeaYn+aYn+aYjue7hicsIGljb246ICdub25lJywgZHVyYXRpb246IDIwMDAgfSlcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHByYWlzZXMgPSBbXG4gICAgICAgIHsgdGl0bGU6ICflsI/mnIvlj4vvvIzkvaDnnJ/mo5LvvIEnLCBjb250ZW50OiAn44CMJyArIHRhcmdldC5uYW1lICsgJ+OAjeaQnuWumuWVpu+8n+eCueS4gOS4i++8jCcgKyB0YXJnZXQuc3RhcnMgKyAnIOmil+Wwj+aYn+aYn+mprOS4iumjnui/m+S9oOeahOWPo+iii++9nicgfSxcbiAgICAgICAgeyB0aXRsZTogJ+WTh++8geWPiOino+mUgeS4gOmhueacrOmihicsIGNvbnRlbnQ6ICfjgIwnICsgdGFyZ2V0Lm5hbWUgKyAn44CN5a6M5oiQ5bCx5omT5Y2h77yMJyArIHRhcmdldC5zdGFycyArICcg6aKX5pif5pif5b2S5L2g77yM6LaF5Y6J5a6z55qE77yBJyB9LFxuICAgICAgICB7IHRpdGxlOiAn5omT5Y2h5bCP5YuH5aOr5LiK57q/5ZWmIPCfprgnLCBjb250ZW50OiAn44CMJyArIHRhcmdldC5uYW1lICsgJ+OAjeWBmuW+l+i/meS5iOajku+8jOehruWumuaJk+WNoeaUtuS4iyAnICsgdGFyZ2V0LnN0YXJzICsgJyDpopfmmJ/mmJ/lkJfvvJ8nIH0sXG4gICAgICAgIHsgdGl0bGU6ICfmmJ/mmJ/nrYnkvaDluKblm57lrrYg4q2QJywgY29udGVudDogJ+OAjCcgKyB0YXJnZXQubmFtZSArICfjgI3lrozmiJDllabvvIHnoa7lrprmiZPljaHvvIzlpZblirHkvaAgJyArIHRhcmdldC5zdGFycyArICcg6aKX5pif5pif5ZOf772eJyB9XG4gICAgICBdXG4gICAgICBjb25zdCBwcmFpc2UgPSBwcmFpc2VzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHByYWlzZXMubGVuZ3RoKV1cbiAgICAgIHRoaXMub3BlbkNvbmZpcm0oe1xuICAgICAgICB0aXRsZTogcHJhaXNlLnRpdGxlLFxuICAgICAgICBjb250ZW50OiBwcmFpc2UuY29udGVudCxcbiAgICAgICAgY29uZmlybVRleHQ6ICfnoa7lrprmiZPljaEnLFxuICAgICAgICBjYW5jZWxUZXh0OiAn6L+Y5rKh5a6M5oiQJyxcbiAgICAgICAgZW1vamk6IHRhcmdldC5pY29uXG4gICAgICB9LCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJlcyA9IHN0b3JlLmNoZWNrSW4oaWQpXG4gICAgICAgIGlmIChyZXMub2spIHtcbiAgICAgICAgICB0aGlzLnJlZnJlc2goeyBkZWZlclN0YXJzOiB0cnVlIH0pXG4gICAgICAgICAgdGhpcy5zaG93Q2VsZWJyYXRpb24ocmVzLCBpZClcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6IHJlcy5tc2csIGljb246ICdub25lJyB9KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH0sXG4gICAgb25HYXRlVmlzaWJsZSh2aXNpYmxlKSB7XG4gICAgICB0aGlzLmdhdGVWaXNpYmxlID0gdmlzaWJsZVxuICAgIH0sXG4gICAgb3Blbk1ha2V1cCgpIHtcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy5tYWtldXBEYXRlcyA9IGJ1aWxkTWFrZXVwRGF0ZXMoKVxuICAgICAgICB0aGlzLnNlbGVjdGVkRGF0ZSA9IHRoaXMubWFrZXVwRGF0ZXNbdGhpcy5tYWtldXBEYXRlcy5sZW5ndGggLSAxXS5kYXRlXG4gICAgICAgIHRoaXMubWFrZXVwVGFza3MgPSBzdG9yZS5nZXRNYWtldXBUYXNrcyh0aGlzLnNlbGVjdGVkRGF0ZSlcbiAgICAgICAgdGhpcy5zaG93TWFrZXVwID0gdHJ1ZVxuICAgICAgfSlcbiAgICB9LFxuICAgIGNsb3NlTWFrZXVwKCkge1xuICAgICAgdGhpcy5zaG93TWFrZXVwID0gZmFsc2VcbiAgICB9LFxuICAgIHBpY2tEYXRlKGUpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWREYXRlID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuZGF0ZVxuICAgICAgdGhpcy5tYWtldXBUYXNrcyA9IHN0b3JlLmdldE1ha2V1cFRhc2tzKHRoaXMuc2VsZWN0ZWREYXRlKVxuICAgIH0sXG4gICAgb25NYWtldXAoZSkge1xuICAgICAgY29uc3QgaWQgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pZFxuICAgICAgbGV0IHRhcmdldCA9IG51bGxcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYWtldXBUYXNrcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAodGhpcy5tYWtldXBUYXNrc1tpXS5pZCA9PT0gaWQpIHtcbiAgICAgICAgICB0YXJnZXQgPSB0aGlzLm1ha2V1cFRhc2tzW2ldXG4gICAgICAgICAgYnJlYWtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCF0YXJnZXQgfHwgdGFyZ2V0LmRvbmVPbkRhdGUpIHJldHVyblxuXG4gICAgICBsZXQgZGF0ZUxhYmVsID0gdGhpcy5zZWxlY3RlZERhdGVcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYWtldXBEYXRlcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAodGhpcy5tYWtldXBEYXRlc1tpXS5kYXRlID09PSB0aGlzLnNlbGVjdGVkRGF0ZSkge1xuICAgICAgICAgIGRhdGVMYWJlbCA9IHRoaXMubWFrZXVwRGF0ZXNbaV0ubGFiZWxcbiAgICAgICAgICBicmVha1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHRoaXMub3BlbkNvbmZpcm0oe1xuICAgICAgICB0aXRsZTogJ+ehruiupOihpeaJk+WNoScsXG4gICAgICAgIGNvbnRlbnQ6ICfnoa7lrprooaXmiZPjgIwnICsgdGFyZ2V0Lm5hbWUgKyAn44CN77yIJyArIGRhdGVMYWJlbCArICfvvInlkJfvvJ/lsIbojrflvpcgJyArIHRhcmdldC5zdGFycyArICcg6aKX5pif5pif772eJyxcbiAgICAgICAgY29uZmlybVRleHQ6ICfnoa7orqTooaXljaEnLFxuICAgICAgICBjYW5jZWxUZXh0OiAn5Y+W5raIJyxcbiAgICAgICAgZW1vamk6IHRhcmdldC5pY29uXG4gICAgICB9LCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJlcyA9IHN0b3JlLm1ha2V1cENoZWNrSW4oaWQsIHRoaXMuc2VsZWN0ZWREYXRlKVxuICAgICAgICB0aGlzLm1ha2V1cFRhc2tzID0gc3RvcmUuZ2V0TWFrZXVwVGFza3ModGhpcy5zZWxlY3RlZERhdGUpXG4gICAgICAgIHRoaXMucmVmcmVzaCgpXG4gICAgICAgIGlmIChyZXMub2spIHtcbiAgICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICfwn5eT77iPIOihpeWNoeaIkOWKn++8jCsnICsgcmVzLnN0YXJzICsgJyDirZAnLCBpY29uOiAnbm9uZScgfSlcbiAgICAgICAgICBpZiAocmVzLm5ld0JhZGdlcyAmJiByZXMubmV3QmFkZ2VzLmxlbmd0aCkge1xuICAgICAgICAgICAgdGhpcy5wdXNoTm90aWZpY2F0aW9ucyh7IGZ1bGxCb251czogZmFsc2UsIHN0YXJzOiByZXMuc3RhcnMsIG5ld0JhZGdlczogcmVzLm5ld0JhZGdlcyB9KVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6IHJlcy5tc2csIGljb246ICdub25lJyB9KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH0sXG4gICAgZ29UYXNrcygpIHtcbiAgICAgIHVuaS5zd2l0Y2hUYWIoeyB1cmw6ICcvcGFnZXMvdGFza3MvdGFza3MnIH0pXG4gICAgfSxcbiAgICBnb1Jld2FyZHMoKSB7XG4gICAgICB1bmkuc3dpdGNoVGFiKHsgdXJsOiAnL3BhZ2VzL3Jld2FyZHMvcmV3YXJkcycgfSlcbiAgICB9LFxuICAgIGdvUHJvZmlsZSgpIHtcbiAgICAgIHVuaS5zd2l0Y2hUYWIoeyB1cmw6ICcvcGFnZXMvcHJvZmlsZS9wcm9maWxlJyB9KVxuICAgIH1cbiAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///18\n");

/***/ }),
/* 19 */
/*!*****************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/utils/theme.js ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

eval("// 赫赫打卡 - 主题配置\n\nvar THEME_KEY = 'starcheck_theme';\nvar themes = [{\n  id: 'orange',\n  name: '暖阳橙',\n  primary: '#ff9f43',\n  primaryDark: '#ff7f11',\n  gradStart: '#ffb457',\n  gradEnd: '#ff8f3c',\n  bg: '#fff8f0',\n  soft: '#fff0df',\n  tint: '#fff7ee',\n  iconBg: '#fff3e4'\n}, {\n  id: 'pink',\n  name: '樱花粉',\n  primary: '#ff7eb3',\n  primaryDark: '#f0558f',\n  gradStart: '#ffa3c8',\n  gradEnd: '#ff6fa5',\n  bg: '#fff5f9',\n  soft: '#ffe4ef',\n  tint: '#fff0f6',\n  iconBg: '#ffeaf3'\n}, {\n  id: 'blue',\n  name: '晴空蓝',\n  primary: '#4aa8ff',\n  primaryDark: '#2b86e0',\n  gradStart: '#6fc0ff',\n  gradEnd: '#3c9bf5',\n  bg: '#f2f9ff',\n  soft: '#e0f0ff',\n  tint: '#eaf5ff',\n  iconBg: '#e6f2ff'\n}, {\n  id: 'green',\n  name: '薄荷绿',\n  primary: '#3ecf9a',\n  primaryDark: '#20ab78',\n  gradStart: '#63dfb0',\n  gradEnd: '#2ec48f',\n  bg: '#f1fbf7',\n  soft: '#dff7ec',\n  tint: '#e9faf2',\n  iconBg: '#e5f8ef'\n}, {\n  id: 'purple',\n  name: '梦幻紫',\n  primary: '#a37bff',\n  primaryDark: '#8252e6',\n  gradStart: '#bd9cff',\n  gradEnd: '#9367f5',\n  bg: '#f8f5ff',\n  soft: '#eee6ff',\n  tint: '#f3edff',\n  iconBg: '#f0e9ff'\n}];\nfunction getThemes() {\n  return themes.map(function (t) {\n    return Object.assign({}, t);\n  });\n}\nfunction getTheme() {\n  var id = 'orange';\n  try {\n    var v = uni.getStorageSync(THEME_KEY);\n    if (v) id = v;\n  } catch (e) {}\n  for (var i = 0; i < themes.length; i++) {\n    if (themes[i].id === id) return Object.assign({}, themes[i]);\n  }\n  return Object.assign({}, themes[0]);\n}\nfunction getThemeStyle(t) {\n  var theme = t || getTheme();\n  return '--primary:' + theme.primary + ';--primary-dark:' + theme.primaryDark + ';--grad-start:' + theme.gradStart + ';--grad-end:' + theme.gradEnd + ';--bg:' + theme.bg + ';--soft:' + theme.soft + ';--tint:' + theme.tint + ';--icon-bg:' + theme.iconBg;\n}\nfunction saveTheme(id) {\n  var target = themes[0];\n  for (var i = 0; i < themes.length; i++) {\n    if (themes[i].id === id) {\n      target = themes[i];\n      break;\n    }\n  }\n  try {\n    uni.setStorageSync(THEME_KEY, target.id);\n  } catch (e) {}\n  return Object.assign({}, target);\n}\nfunction applySystemTheme(t) {\n  var theme = t || getTheme();\n  try {\n    uni.setNavigationBarColor({\n      backgroundColor: theme.primary,\n      frontColor: '#ffffff'\n    });\n    uni.setBackgroundColor({\n      backgroundColor: theme.bg,\n      backgroundColorTop: theme.bg,\n      backgroundColorBottom: theme.bg\n    });\n    uni.setTabBarStyle({\n      color: '#a0a4ab',\n      selectedColor: theme.primaryDark,\n      backgroundColor: '#ffffff',\n      borderStyle: 'white'\n    });\n  } catch (e) {}\n}\nfunction applyTheme(id) {\n  var theme = saveTheme(id);\n  applySystemTheme(theme);\n  // 同步通知所有已创建的页面，避免切 tab 时先渲染旧主题再闪成新主题\n  if (uni.$emit) uni.$emit('themeChanged', theme);\n  return theme;\n}\nmodule.exports = {\n  getThemes: getThemes,\n  getTheme: getTheme,\n  getThemeStyle: getThemeStyle,\n  saveTheme: saveTheme,\n  applySystemTheme: applySystemTheme,\n  applyTheme: applyTheme\n};//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vdXRpbHMvdGhlbWUuanMiXSwibmFtZXMiOlsiVEhFTUVfS0VZIiwidGhlbWVzIiwiaWQiLCJuYW1lIiwicHJpbWFyeSIsInByaW1hcnlEYXJrIiwiZ3JhZFN0YXJ0IiwiZ3JhZEVuZCIsImJnIiwic29mdCIsInRpbnQiLCJpY29uQmciLCJnZXRUaGVtZXMiLCJtYXAiLCJ0IiwiT2JqZWN0IiwiYXNzaWduIiwiZ2V0VGhlbWUiLCJ2IiwidW5pIiwiZ2V0U3RvcmFnZVN5bmMiLCJlIiwiaSIsImxlbmd0aCIsImdldFRoZW1lU3R5bGUiLCJ0aGVtZSIsInNhdmVUaGVtZSIsInRhcmdldCIsInNldFN0b3JhZ2VTeW5jIiwiYXBwbHlTeXN0ZW1UaGVtZSIsInNldE5hdmlnYXRpb25CYXJDb2xvciIsImJhY2tncm91bmRDb2xvciIsImZyb250Q29sb3IiLCJzZXRCYWNrZ3JvdW5kQ29sb3IiLCJiYWNrZ3JvdW5kQ29sb3JUb3AiLCJiYWNrZ3JvdW5kQ29sb3JCb3R0b20iLCJzZXRUYWJCYXJTdHlsZSIsImNvbG9yIiwic2VsZWN0ZWRDb2xvciIsImJvcmRlclN0eWxlIiwiYXBwbHlUaGVtZSIsIiRlbWl0IiwibW9kdWxlIiwiZXhwb3J0cyJdLCJtYXBwaW5ncyI6IkFBQUE7O0FBRUEsSUFBTUEsU0FBUyxHQUFHLGlCQUFpQjtBQUVuQyxJQUFNQyxNQUFNLEdBQUcsQ0FDYjtFQUNFQyxFQUFFLEVBQUUsUUFBUTtFQUNaQyxJQUFJLEVBQUUsS0FBSztFQUNYQyxPQUFPLEVBQUUsU0FBUztFQUNsQkMsV0FBVyxFQUFFLFNBQVM7RUFDdEJDLFNBQVMsRUFBRSxTQUFTO0VBQ3BCQyxPQUFPLEVBQUUsU0FBUztFQUNsQkMsRUFBRSxFQUFFLFNBQVM7RUFDYkMsSUFBSSxFQUFFLFNBQVM7RUFDZkMsSUFBSSxFQUFFLFNBQVM7RUFDZkMsTUFBTSxFQUFFO0FBQ1YsQ0FBQyxFQUNEO0VBQ0VULEVBQUUsRUFBRSxNQUFNO0VBQ1ZDLElBQUksRUFBRSxLQUFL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QyxLQUFLLEVBQUUsU0FBUztNQUNoQkMsYUFBYSxFQUFFYixLQUFLLENBQUNwQixXQUFXO01BQ2hDMEIsZUFBZSxFQUFFLFNBQVM7TUFDMUJRLFdBQVcsRUFBRTtJQUNmLENBQUMsQ0FBQztFQUNKLENBQUMsQ0FBQyxPQUFPbEIsQ0FBQyxFQUFFLENBQUM7QUFDZjtBQUVBLFNBQVNtQixVQUFVLENBQUN0QyxFQUFFLEVBQUU7RUFDdEIsSUFBTXVCLEtBQUssR0FBR0MsU0FBUyxDQUFDeEIsRUFBRSxDQUFDO0VBQzNCMkIsZ0JBQWdCLENBQUNKLEtBQUssQ0FBQztFQUN2QjtFQUNBLElBQUlOLEdBQUcsQ0FBQ3NCLEtBQUssRUFBRXRCLEdBQUcsQ0FBQ3NCLEtBQUssQ0FBQyxjQUFjLEVBQUVoQixLQUFLLENBQUM7RUFDL0MsT0FBT0EsS0FBSztBQUNkO0FBRUFpQixNQUFNLENBQUNDLE9BQU8sR0FBRztFQUNmL0IsU0FBUyxFQUFFQSxTQUFTO0VBQ3BCSyxRQUFRLEVBQUVBLFFBQVE7RUFDbEJPLGFBQWEsRUFBRUEsYUFBYTtFQUM1QkUsU0FBUyxFQUFFQSxTQUFTO0VBQ3BCRyxnQkFBZ0IsRUFBRUEsZ0JBQWdCO0VBQ2xDVyxVQUFVLEVBQUVBO0FBQ2QsQ0FBQyIsImZpbGUiOiIxOS5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8vIOi1q+i1q+aJk+WNoSAtIOS4u+mimOmFjee9rlxuXG5jb25zdCBUSEVNRV9LRVkgPSAnc3RhcmNoZWNrX3RoZW1lJ1xuXG5jb25zdCB0aGVtZXMgPSBbXG4gIHtcbiAgICBpZDogJ29yYW5nZScsXG4gICAgbmFtZTogJ+aalumYs+apmScsXG4gICAgcHJpbWFyeTogJyNmZjlmNDMnLFxuICAgIHByaW1hcnlEYXJrOiAnI2ZmN2YxMScsXG4gICAgZ3JhZFN0YXJ0OiAnI2ZmYjQ1NycsXG4gICAgZ3JhZEVuZDogJyNmZjhmM2MnLFxuICAgIGJnOiAnI2ZmZjhmMCcsXG4gICAgc29mdDogJyNmZmYwZGYnLFxuICAgIHRpbnQ6ICcjZmZmN2VlJyxcbiAgICBpY29uQmc6ICcjZmZmM2U0JyxcbiAgfSxcbiAge1xuICAgIGlkOiAncGluaycsXG4gICAgbmFtZTogJ+aoseiKseeyiScsXG4gICAgcHJpbWFyeTogJyNmZjdlYjMnLFxuICAgIHByaW1hcnlEYXJrOiAnI2YwNTU4ZicsXG4gICAgZ3JhZFN0YXJ0OiAnI2ZmYTNjOCcsXG4gICAgZ3JhZEVuZDogJyNmZjZmYTUnLFxuICAgIGJnOiAnI2ZmZjVmOScsXG4gICAgc29mdDogJyNmZmU0ZWYnLFxuICAgIHRpbnQ6ICcjZmZmMGY2JyxcbiAgICBpY29uQmc6ICcjZmZlYWYzJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYmx1ZScsXG4gICAgbmFtZTogJ+aZtOepuuiTnScsXG4gICAgcHJpbWFyeTogJyM0YWE4ZmYnLFxuICAgIHByaW1hcnlEYXJrOiAnIzJiODZlMCcsXG4gICAgZ3JhZFN0YXJ0OiAnIzZmYzBmZicsXG4gICAgZ3JhZEVuZDogJyMzYzliZjUnLFxuICAgIGJnOiAnI2YyZjlmZicsXG4gICAgc29mdDogJyNlMGYwZmYnLFxuICAgIHRpbnQ6ICcjZWFmNWZmJyxcbiAgICBpY29uQmc6ICcjZTZmMmZmJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JlZW4nLFxuICAgIG5hbWU6ICfoloTojbfnu78nLFxuICAgIHByaW1hcnk6ICcjM2VjZjlhJyxcbiAgICBwcmltYXJ5RGFyazogJyMyMGFiNzgnLFxuICAgIGdyYWRTdGFydDogJyM2M2RmYjAnLFxuICAgIGdyYWRFbmQ6ICcjMmVjNDhmJyxcbiAgICBiZzogJyNmMWZiZjcnLFxuICAgIHNvZnQ6ICcjZGZmN2VjJyxcbiAgICB0aW50OiAnI2U5ZmFmMicsXG4gICAgaWNvbkJnOiAnI2U1ZjhlZicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3B1cnBsZScsXG4gICAgbmFtZTogJ+aipuW5u+e0qycsXG4gICAgcHJpbWFyeTogJyNhMzdiZmYnLFxuICAgIHByaW1hcnlEYXJrOiAnIzgyNTJlNicsXG4gICAgZ3JhZFN0YXJ0OiAnI2JkOWNmZicsXG4gICAgZ3JhZEVuZDogJyM5MzY3ZjUnLFxuICAgIGJnOiAnI2Y4ZjVmZicsXG4gICAgc29mdDogJyNlZWU2ZmYnLFxuICAgIHRpbnQ6ICcjZjNlZGZmJyxcbiAgICBpY29uQmc6ICcjZjBlOWZmJyxcbiAgfSxcbl1cblxuZnVuY3Rpb24gZ2V0VGhlbWVzKCkge1xuICByZXR1cm4gdGhlbWVzLm1hcChmdW5jdGlvbiAodCkge1xuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCB0KVxuICB9KVxufVxuXG5mdW5jdGlvbiBnZXRUaGVtZSgpIHtcbiAgbGV0IGlkID0gJ29yYW5nZSdcbiAgdHJ5IHtcbiAgICBjb25zdCB2ID0gdW5pLmdldFN0b3JhZ2VTeW5jKFRIRU1FX0tFWSlcbiAgICBpZiAodikgaWQgPSB2XG4gIH0gY2F0Y2ggKGUpIHt9XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgdGhlbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgaWYgKHRoZW1lc1tpXS5pZCA9PT0gaWQpIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCB0aGVtZXNbaV0pXG4gIH1cbiAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIHRoZW1lc1swXSlcbn1cblxuZnVuY3Rpb24gZ2V0VGhlbWVTdHlsZSh0KSB7XG4gIGNvbnN0IHRoZW1lID0gdCB8fCBnZXRUaGVtZSgpXG4gIHJldHVybiAnLS1wcmltYXJ5OicgKyB0aGVtZS5wcmltYXJ5ICsgJzstLXByaW1hcnktZGFyazonICsgdGhlbWUucHJpbWFyeURhcmsgK1xuICAgICc7LS1ncmFkLXN0YXJ0OicgKyB0aGVtZS5ncmFkU3RhcnQgKyAnOy0tZ3JhZC1lbmQ6JyArIHRoZW1lLmdyYWRFbmQgK1xuICAgICc7LS1iZzonICsgdGhlbWUuYmcgKyAnOy0tc29mdDonICsgdGhlbWUuc29mdCArXG4gICAgJzstLXRpbnQ6JyArIHRoZW1lLnRpbnQgKyAnOy0taWNvbi1iZzonICsgdGhlbWUuaWNvbkJnXG59XG5cbmZ1bmN0aW9uIHNhdmVUaGVtZShpZCkge1xuICBsZXQgdGFyZ2V0ID0gdGhlbWVzWzBdXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgdGhlbWVzLmxlbmd0aDsgaSsrKSB7XG4gICAgaWYgKHRoZW1lc1tpXS5pZCA9PT0gaWQpIHtcbiAgICAgIHRhcmdldCA9IHRoZW1lc1tpXVxuICAgICAgYnJlYWtcbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICB1bmkuc2V0U3RvcmFnZVN5bmMoVEhFTUVfS0VZLCB0YXJnZXQuaWQpXG4gIH0gY2F0Y2ggKGUpIHt9XG4gIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCB0YXJnZXQpXG59XG5cbmZ1bmN0aW9uIGFwcGx5U3lzdGVtVGhlbWUodCkge1xuICBjb25zdCB0aGVtZSA9IHQgfHwgZ2V0VGhlbWUoKVxuICB0cnkge1xuICAgIHVuaS5zZXROYXZpZ2F0aW9uQmFyQ29sb3Ioe1xuICAgICAgYmFja2dyb3VuZENvbG9yOiB0aGVtZS5wcmltYXJ5LFxuICAgICAgZnJvbnRDb2xvcjogJyNmZmZmZmYnLFxuICAgIH0pXG4gICAgdW5pLnNldEJhY2tncm91bmRDb2xvcih7XG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6IHRoZW1lLmJnLFxuICAgICAgYmFja2dyb3VuZENvbG9yVG9wOiB0aGVtZS5iZyxcbiAgICAgIGJhY2tncm91bmRDb2xvckJvdHRvbTogdGhlbWUuYmcsXG4gICAgfSlcbiAgICB1bmkuc2V0VGFiQmFyU3R5bGUoe1xuICAgICAgY29sb3I6ICcjYTBhNGFiJyxcbiAgICAgIHNlbGVjdGVkQ29sb3I6IHRoZW1lLnByaW1hcnlEYXJrLFxuICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2ZmZmZmZicsXG4gICAgICBib3JkZXJTdHlsZTogJ3doaXRlJyxcbiAgICB9KVxuICB9IGNhdGNoIChlKSB7fVxufVxuXG5mdW5jdGlvbiBhcHBseVRoZW1lKGlkKSB7XG4gIGNvbnN0IHRoZW1lID0gc2F2ZVRoZW1lKGlkKVxuICBhcHBseVN5c3RlbVRoZW1lKHRoZW1lKVxuICAvLyDlkIzmraXpgJrnn6XmiYDmnInlt7LliJvlu7rnmoTpobXpnaLvvIzpgb/lhY3liIcgdGFiIOaXtuWFiOa4suafk+aXp+S4u+mimOWGjemXquaIkOaWsOS4u+mimFxuICBpZiAodW5pLiRlbWl0KSB1bmkuJGVtaXQoJ3RoZW1lQ2hhbmdlZCcsIHRoZW1lKVxuICByZXR1cm4gdGhlbWVcbn1cblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIGdldFRoZW1lczogZ2V0VGhlbWVzLFxuICBnZXRUaGVtZTogZ2V0VGhlbWUsXG4gIGdldFRoZW1lU3R5bGU6IGdldFRoZW1lU3R5bGUsXG4gIHNhdmVUaGVtZTogc2F2ZVRoZW1lLFxuICBhcHBseVN5c3RlbVRoZW1lOiBhcHBseVN5c3RlbVRoZW1lLFxuICBhcHBseVRoZW1lOiBhcHBseVRoZW1lLFxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///19\n");

/***/ }),
/* 20 */
/*!********************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/utils/reminder.js ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _store = _interopRequireDefault(__webpack_require__(/*! @/utils/store */ 15));\n// 赫赫打卡 - 本地提醒检查与通知\n\nvar DEFAULT_REMIND_TIME = '19:00';\nfunction pad(n) {\n  return n < 10 ? '0' + n : '' + n;\n}\nfunction dateKey(d) {\n  var day = d || new Date();\n  return day.getFullYear() + '-' + pad(day.getMonth() + 1) + '-' + pad(day.getDate());\n}\nfunction getHomeNotice() {\n  var r = _store.default.getReminder();\n  if (!r.enabled || r.lastNotifyDate !== dateKey()) return '';\n  var pending = _store.default.getPendingTaskCount();\n  if (pending <= 0) return '';\n  return '⏰ 今日还有 ' + pending + ' 项任务未完成，快来打卡吧～';\n}\nfunction checkAndNotify() {\n  var r = _store.default.getReminder();\n  if (!r.enabled) return;\n  var now = new Date();\n  var today = dateKey(now);\n  if (r.lastNotifyDate === today) return;\n  var hhmm = pad(now.getHours()) + ':' + pad(now.getMinutes());\n  if (hhmm < DEFAULT_REMIND_TIME) return;\n  var pending = _store.default.getPendingTaskCount();\n  if (pending <= 0) return;\n  r.lastNotifyDate = today;\n  _store.default.saveReminder(r);\n  var content = '今日还有 ' + pending + ' 项任务未完成，快来打卡吧～';\n  if (typeof plus !== 'undefined' && plus.push && plus.push.createMessage) {\n    try {\n      plus.push.createMessage(content, '', {\n        title: '赫赫打卡提醒'\n      });\n    } catch (e) {}\n  }\n}\nmodule.exports = {\n  getHomeNotice: getHomeNotice,\n  checkAndNotify: checkAndNotify\n};//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vdXRpbHMvcmVtaW5kZXIuanMiXSwibmFtZXMiOlsiREVGQVVMVF9SRU1JTkRfVElNRSIsInBhZCIsIm4iLCJkYXRlS2V5IiwiZCIsImRheSIsIkRhdGUiLCJnZXRGdWxsWWVhciIsImdldE1vbnRoIiwiZ2V0RGF0ZSIsImdldEhvbWVOb3RpY2UiLCJyIiwic3RvcmUiLCJnZXRSZW1pbmRlciIsImVuYWJsZWQiLCJsYXN0Tm90aWZ5RGF0ZSIsInBlbmRpbmciLCJnZXRQZW5kaW5nVGFza0NvdW50IiwiY2hlY2tBbmROb3RpZnkiLCJub3ciLCJ0b2RheSIsImhobW0iLCJnZXRIb3VycyIsImdldE1pbnV0ZXMiLCJzYXZlUmVtaW5kZXIiLCJjb250ZW50IiwicGx1cyIsInB1c2giLCJjcmVhdGVNZXNzYWdlIiwidGl0bGUiLCJlIiwibW9kdWxlIiwiZXhwb3J0cyJdLCJtYXBwaW5ncyI6Ijs7O0FBRUE7QUFGQTs7QUFJQSxJQUFNQSxtQkFBbUIsR0FBRyxPQUFPO0FBRW5DLFNBQVNDLEdBQUcsQ0FBQ0MsQ0FBQyxFQUFFO0VBQ2QsT0FBT0EsQ0FBQyxHQUFHLEVBQUUsR0FBRyxHQUFHLEdBQUdBLENBQUMsR0FBRyxFQUFFLEdBQUdBLENBQUM7QUFDbEM7QUFFQSxTQUFTQyxPQUFPLENBQUNDLENBQUMsRUFBRTtFQUNsQixJQUFNQyxHQUFHLEdBQUdELENBQUMsSUFBSSxJQUFJRSxJQUFJLEVBQUU7RUFDM0IsT0FBT0QsR0FBRyxDQUFDRSxXQUFXLEVBQUUsR0FBRyxHQUFHLEdBQUdOLEdBQUcsQ0FBQ0ksR0FBRyxDQUFDRyxRQUFRLEVBQUUsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFHLEdBQUdQLEdBQUcsQ0FBQ0ksR0FBRyxDQUFDSSxPQUFPLEVBQUUsQ0FBQztBQUNyRjtBQUVBLFNBQVNDLGFBQWEsR0FBRztFQUN2QixJQUFNQyxDQUFDLEdBQUdDLGNBQUssQ0FBQ0MsV0FBVyxFQUFFO0VBQzdCLElBQUksQ0FBQ0YsQ0FBQyxDQUFDRyxPQUFPLElBQUlILENBQUMsQ0FBQ0ksY0FBYyxLQUFLWixPQUFPLEVBQUUsRUFBRSxPQUFPLEVBQUU7RUFDM0QsSUFBTWEsT0FBTyxHQUFHSixjQUFLLENBQUNLLG1CQUFtQixFQUFFO0VBQzNDLElBQUlELE9BQU8sSUFBSSxDQUFDLEVBQUUsT0FBTyxFQUFFO0VBQzNCLE9BQU8sU0FBUyxHQUFHQSxPQUFPLEdBQUcsZ0JBQWdCO0FBQy9DO0FBRUEsU0FBU0UsY0FBYyxHQUFHO0VBQ3hCLElBQU1QLENBQUMsR0FBR0MsY0FBSyxDQUFDQyxXQUFXLEVBQUU7RUFDN0IsSUFBSSxDQUFDRixDQUFDLENBQUNHLE9BQU8sRUFBRTtFQUVoQixJQUFNSyxHQUFHLEdBQUcsSUFBSWIsSUFBSSxFQUFFO0VBQ3RCLElBQU1jLEtBQUssR0FBR2pCLE9BQU8sQ0FBQ2dCLEdBQUcsQ0FBQztFQUMxQixJQUFJUixDQUFDLENBQUNJLGNBQWMsS0FBS0ssS0FBSyxFQUFFO0VBQ2hDLElBQU1DLElBQUksR0FBR3BCLEdBQUcsQ0FBQ2tCLEdBQUcsQ0FBQ0csUUFBUSxFQUFFLENBQUMsR0FBRyxHQUFHLEdBQUdyQixHQUFHLENBQUNrQixHQUFHLENBQUNJLFVBQVUsRUFBRSxDQUFDO0VBQzlELElBQUlGLElBQUksR0FBR3JCLG1CQUFtQixFQUFFO0VBRWhDLElBQU1nQixPQUFPLEdBQUdKLGNBQUssQ0FBQ0ssbUJBQW1CLEVBQUU7RUFDM0MsSUFBSUQsT0FBTyxJQUFJLENBQUMsRUFBRTtFQUVsQkwsQ0FBQyxDQUFDSSxjQUFjLEdBQUdLLEtBQUs7RUFDeEJSLGNBQUssQ0FBQ1ksWUFBWSxDQUFDYixDQUFDLENBQUM7RUFFckIsSUFBTWMsT0FBTyxHQUFHLE9BQU8sR0FBR1QsT0FBTyxHQUFHLGdCQUFnQjtFQUNwRCxJQUFJLE9BQU9VLElBQUksS0FBSyxXQUFXLElBQUlBLElBQUksQ0FBQ0MsSUFBSSxJQUFJRCxJQUFJLENBQUNDLElBQUksQ0FBQ0MsYUFBYSxFQUFFO0lBQ3ZFLElBQUk7TUFDRkYsSUFBSSxDQUFDQyxJQUFJLENBQUNDLGFBQWEsQ0FBQ0gsT0FBTyxFQUFFLEVBQUUsRUFBRTtRQUFFSSxLQUFLLEVBQUU7TUFBUyxDQUFDLENBQUM7SUFDM0QsQ0FBQyxDQUFDLE9BQU9DLENBQUMsRUFBRSxDQUFDO0VBQ2Y7QUFDRjtBQUVBQyxNQUFNLENBQUNDLE9BQU8sR0FBRztFQUNmdEIsYUFBYSxFQUFFQSxhQUFhO0VBQzVCUSxjQUFjLEVBQUVBO0FBQ2xCLENBQUMiLCJmaWxlIjoiMjAuanMiLCJzb3VyY2VzQ29udGVudCI6WyIvLyDotavotavmiZPljaEgLSDmnKzlnLDmj5DphpLmo4Dmn6XkuI7pgJrnn6VcblxuaW1wb3J0IHN0b3JlIGZyb20gJ0AvdXRpbHMvc3RvcmUnXG5cbmNvbnN0IERFRkFVTFRfUkVNSU5EX1RJTUUgPSAnMTk6MDAnXG5cbmZ1bmN0aW9uIHBhZChuKSB7XG4gIHJldHVybiBuIDwgMTAgPyAnMCcgKyBuIDogJycgKyBuXG59XG5cbmZ1bmN0aW9uIGRhdGVLZXkoZCkge1xuICBjb25zdCBkYXkgPSBkIHx8IG5ldyBEYXRlKClcbiAgcmV0dXJuIGRheS5nZXRGdWxsWWVhcigpICsgJy0nICsgcGFkKGRheS5nZXRNb250aCgpICsgMSkgKyAnLScgKyBwYWQoZGF5LmdldERhdGUoKSlcbn1cblxuZnVuY3Rpb24gZ2V0SG9tZU5vdGljZSgpIHtcbiAgY29uc3QgciA9IHN0b3JlLmdldFJlbWluZGVyKClcbiAgaWYgKCFyLmVuYWJsZWQgfHwgci5sYXN0Tm90aWZ5RGF0ZSAhPT0gZGF0ZUtleSgpKSByZXR1cm4gJydcbiAgY29uc3QgcGVuZGluZyA9IHN0b3JlLmdldFBlbmRpbmdUYXNrQ291bnQoKVxuICBpZiAocGVuZGluZyA8PSAwKSByZXR1cm4gJydcbiAgcmV0dXJuICfij7Ag5LuK5pel6L+Y5pyJICcgKyBwZW5kaW5nICsgJyDpobnku7vliqHmnKrlrozmiJDvvIzlv6vmnaXmiZPljaHlkKfvvZ4nXG59XG5cbmZ1bmN0aW9uIGNoZWNrQW5kTm90aWZ5KCkge1xuICBjb25zdCByID0gc3RvcmUuZ2V0UmVtaW5kZXIoKVxuICBpZiAoIXIuZW5hYmxlZCkgcmV0dXJuXG5cbiAgY29uc3Qgbm93ID0gbmV3IERhdGUoKVxuICBjb25zdCB0b2RheSA9IGRhdGVLZXkobm93KVxuICBpZiAoci5sYXN0Tm90aWZ5RGF0ZSA9PT0gdG9kYXkpIHJldHVyblxuICBjb25zdCBoaG1tID0gcGFkKG5vdy5nZXRIb3VycygpKSArICc6JyArIHBhZChub3cuZ2V0TWludXRlcygpKVxuICBpZiAoaGhtbSA8IERFRkFVTFRfUkVNSU5EX1RJTUUpIHJldHVyblxuXG4gIGNvbnN0IHBlbmRpbmcgPSBzdG9yZS5nZXRQZW5kaW5nVGFza0NvdW50KClcbiAgaWYgKHBlbmRpbmcgPD0gMCkgcmV0dXJuXG5cbiAgci5sYXN0Tm90aWZ5RGF0ZSA9IHRvZGF5XG4gIHN0b3JlLnNhdmVSZW1pbmRlcihyKVxuXG4gIGNvbnN0IGNvbnRlbnQgPSAn5LuK5pel6L+Y5pyJICcgKyBwZW5kaW5nICsgJyDpobnku7vliqHmnKrlrozmiJDvvIzlv6vmnaXmiZPljaHlkKfvvZ4nXG4gIGlmICh0eXBlb2YgcGx1cyAhPT0gJ3VuZGVmaW5lZCcgJiYgcGx1cy5wdXNoICYmIHBsdXMucHVzaC5jcmVhdGVNZXNzYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIHBsdXMucHVzaC5jcmVhdGVNZXNzYWdlKGNvbnRlbnQsICcnLCB7IHRpdGxlOiAn6LWr6LWr5omT5Y2h5o+Q6YaSJyB9KVxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gIH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIGdldEhvbWVOb3RpY2U6IGdldEhvbWVOb3RpY2UsXG4gIGNoZWNrQW5kTm90aWZ5OiBjaGVja0FuZE5vdGlmeSxcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///20\n");

/***/ }),
/* 21 */
/*!***********************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/utils/theme-mixin.js ***!
  \***********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _theme = _interopRequireDefault(__webpack_require__(/*! @/utils/theme */ 19));\n// 赫赫打卡 - 页面主题同步 mixin\nvar _default = {\n  data: function data() {\n    return {\n      themeStyle: _theme.default.getThemeStyle()\n    };\n  },\n  onLoad: function onLoad() {\n    this._onThemeChanged = function (t) {\n      this.themeStyle = _theme.default.getThemeStyle(t);\n      _theme.default.applySystemTheme(t);\n    }.bind(this);\n    uni.$on('themeChanged', this._onThemeChanged);\n  },\n  onReady: function onReady() {\n    // 页面就绪后再同步一次系统栏，避免冷启动时设置过早失效\n    _theme.default.applySystemTheme();\n  },\n  onUnload: function onUnload() {\n    if (this._onThemeChanged) {\n      uni.$off('themeChanged', this._onThemeChanged);\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vdXRpbHMvdGhlbWUtbWl4aW4uanMiXSwibmFtZXMiOlsiZGF0YSIsInRoZW1lU3R5bGUiLCJ0aGVtZSIsImdldFRoZW1lU3R5bGUiLCJvbkxvYWQiLCJfb25UaGVtZUNoYW5nZWQiLCJ0IiwiYXBwbHlTeXN0ZW1UaGVtZSIsImJpbmQiLCJ1bmkiLCIkb24iLCJvblJlYWR5Iiwib25VbmxvYWQiLCIkb2ZmIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBRUE7QUFGQTtBQUFBLGVBSWU7RUFDYkEsSUFBSSxrQkFBRztJQUNMLE9BQU87TUFDTEMsVUFBVSxFQUFFQyxjQUFLLENBQUNDLGFBQWE7SUFDakMsQ0FBQztFQUNILENBQUM7RUFDREMsTUFBTSxvQkFBRztJQUNQLElBQUksQ0FBQ0MsZUFBZSxHQUFHLFVBQVVDLENBQUMsRUFBRTtNQUNsQyxJQUFJLENBQUNMLFVBQVUsR0FBR0MsY0FBSyxDQUFDQyxhQUFhLENBQUNHLENBQUMsQ0FBQztNQUN4Q0osY0FBSyxDQUFDSyxnQkFBZ0IsQ0FBQ0QsQ0FBQyxDQUFDO0lBQzNCLENBQUMsQ0FBQ0UsSUFBSSxDQUFDLElBQUksQ0FBQztJQUNaQyxHQUFHLENBQUNDLEdBQUcsQ0FBQyxjQUFjLEVBQUUsSUFBSSxDQUFDTCxlQUFlLENBQUM7RUFDL0MsQ0FBQztFQUNETSxPQUFPLHFCQUFHO0lBQ1I7SUFDQVQsY0FBSyxDQUFDSyxnQkFBZ0IsRUFBRTtFQUMxQixDQUFDO0VBQ0RLLFFBQVEsc0JBQUc7SUFDVCxJQUFJLElBQUksQ0FBQ1AsZUFBZSxFQUFFO01BQ3hCSSxHQUFHLENBQUNJLElBQUksQ0FBQyxjQUFjLEVBQUUsSUFBSSxDQUFDUixlQUFlLENBQUM7SUFDaEQ7RUFDRjtBQUNGLENBQUM7QUFBQSIsImZpbGUiOiIyMS5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8vIOi1q+i1q+aJk+WNoSAtIOmhtemdouS4u+mimOWQjOatpSBtaXhpblxuXG5pbXBvcnQgdGhlbWUgZnJvbSAnQC91dGlscy90aGVtZSdcblxuZXhwb3J0IGRlZmF1bHQge1xuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICB0aGVtZVN0eWxlOiB0aGVtZS5nZXRUaGVtZVN0eWxlKClcbiAgICB9XG4gIH0sXG4gIG9uTG9hZCgpIHtcbiAgICB0aGlzLl9vblRoZW1lQ2hhbmdlZCA9IGZ1bmN0aW9uICh0KSB7XG4gICAgICB0aGlzLnRoZW1lU3R5bGUgPSB0aGVtZS5nZXRUaGVtZVN0eWxlKHQpXG4gICAgICB0aGVtZS5hcHBseVN5c3RlbVRoZW1lKHQpXG4gICAgfS5iaW5kKHRoaXMpXG4gICAgdW5pLiRvbigndGhlbWVDaGFuZ2VkJywgdGhpcy5fb25UaGVtZUNoYW5nZWQpXG4gIH0sXG4gIG9uUmVhZHkoKSB7XG4gICAgLy8g6aG16Z2i5bCx57uq5ZCO5YaN5ZCM5q2l5LiA5qyh57O757uf5qCP77yM6YG/5YWN5Ya35ZCv5Yqo5pe26K6+572u6L+H5pep5aSx5pWIXG4gICAgdGhlbWUuYXBwbHlTeXN0ZW1UaGVtZSgpXG4gIH0sXG4gIG9uVW5sb2FkKCkge1xuICAgIGlmICh0aGlzLl9vblRoZW1lQ2hhbmdlZCkge1xuICAgICAgdW5pLiRvZmYoJ3RoZW1lQ2hhbmdlZCcsIHRoaXMuX29uVGhlbWVDaGFuZ2VkKVxuICAgIH1cbiAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///21\n");

/***/ }),
/* 22 */
/*!************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/tasks/tasks.vue?mpType=page ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tasks.vue?vue&type=template&id=ca9dfa98&scoped=true&mpType=page */ 23);\n/* harmony import */ var _tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tasks.vue?vue&type=script&lang=js&mpType=page */ 25);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 16);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  \"ca9dfa98\",\n  null,\n  false,\n  _tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/tasks/tasks.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBeUk7QUFDekk7QUFDb0U7QUFDTDs7O0FBRy9EO0FBQ3lNO0FBQ3pNLGdCQUFnQixpTkFBVTtBQUMxQixFQUFFLHNGQUFNO0FBQ1IsRUFBRSx1R0FBTTtBQUNSLEVBQUUsZ0hBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsMkdBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMjIuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL3Rhc2tzLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1jYTlkZmE5OCZzY29wZWQ9dHJ1ZSZtcFR5cGU9cGFnZVwiXG52YXIgcmVuZGVyanNcbmltcG9ydCBzY3JpcHQgZnJvbSBcIi4vdGFza3MudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCJcbmV4cG9ydCAqIGZyb20gXCIuL3Rhc2tzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxydW50aW1lXFxcXGNvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBcImNhOWRmYTk4XCIsXG4gIG51bGwsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcInBhZ2VzL3Rhc2tzL3Rhc2tzLnZ1ZVwiXG5leHBvcnQgZGVmYXVsdCBjb21wb25lbnQuZXhwb3J0cyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///22\n");

/***/ }),
/* 23 */
/*!******************************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/tasks/tasks.vue?vue&type=template&id=ca9dfa98&scoped=true&mpType=page ***!
  \******************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./tasks.vue?vue&type=template&id=ca9dfa98&scoped=true&mpType=page */ 24);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_template_id_ca9dfa98_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 24 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/tasks/tasks.vue?vue&type=template&id=ca9dfa98&scoped=true&mpType=page ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    parentGate: __webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10).default,
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "root"), attrs: { _i: 0 } },
    [
      _c(
        "view",
        {
          staticClass: _vm._$s(1, "sc", "page"),
          style: _vm._$s(1, "s", _vm.themeStyle),
          attrs: { _i: 1 },
        },
        [
          _c("view", {
            staticClass: _vm._$s(2, "sc", "tip-bar"),
            attrs: { _i: 2 },
          }),
          _c(
            "view",
            { staticClass: _vm._$s(3, "sc", "section-head"), attrs: { _i: 3 } },
            [
              _c("view", {
                staticClass: _vm._$s(4, "sc", "section-title"),
                attrs: { _i: 4 },
              }),
              _c("view", {
                staticClass: _vm._$s(5, "sc", "add-btn"),
                attrs: { _i: 5 },
                on: { click: _vm.showAdd },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(6, "sc", "task-list"), attrs: { _i: 6 } },
            _vm._l(
              _vm._$s(7, "f", { forItems: _vm.tasks }),
              function (item, $10, $20, $30) {
                return _c(
                  "view",
                  {
                    key: _vm._$s(7, "f", { forIndex: $20, key: item.id }),
                    staticClass: _vm._$s("7-" + $30, "sc", "task-item card"),
                    attrs: { _i: "7-" + $30 },
                  },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s("8-" + $30, "sc", "task-top"),
                        attrs: { _i: "8-" + $30 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s("9-" + $30, "sc", "task-icon"),
                            attrs: { _i: "9-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s("9-" + $30, "t0-0", _vm._s(item.icon))
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "10-" + $30,
                              "sc",
                              "task-main"
                            ),
                            attrs: { _i: "10-" + $30 },
                          },
                          [
                            _c(
                              "view",
                              {
                                staticClass: _vm._$s(
                                  "11-" + $30,
                                  "sc",
                                  "task-name"
                                ),
                                attrs: { _i: "11-" + $30 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(
                                    "11-" + $30,
                                    "t0-0",
                                    _vm._s(item.name)
                                  )
                                ),
                              ]
                            ),
                            _c(
                              "view",
                              {
                                staticClass: _vm._$s(
                                  "12-" + $30,
                                  "sc",
                                  "task-sub"
                                ),
                                attrs: { _i: "12-" + $30 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(
                                    "12-" + $30,
                                    "t0-0",
                                    _vm._s(item.stars)
                                  ) +
                                    _vm._$s(
                                      "12-" + $30,
                                      "t0-1",
                                      _vm._s(item.streak)
                                    )
                                ),
                              ]
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            class: _vm._$s("13-" + $30, "c", [
                              "done-badge",
                              item.doneToday ? "" : "pending",
                            ]),
                            attrs: { _i: "13-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                "13-" + $30,
                                "t0-0",
                                _vm._s(item.doneToday ? "今日已打卡" : "待打卡")
                              )
                            ),
                          ]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s("14-" + $30, "sc", "task-bottom"),
                        attrs: { _i: "14-" + $30 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "15-" + $30,
                              "sc",
                              "task-stat"
                            ),
                            attrs: { _i: "15-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                "15-" + $30,
                                "t0-0",
                                _vm._s(item.totalEarned)
                              )
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "16-" + $30,
                              "sc",
                              "item-actions"
                            ),
                            attrs: { _i: "16-" + $30 },
                          },
                          [
                            _c("view", {
                              staticClass: _vm._$s(
                                "17-" + $30,
                                "sc",
                                "mini-btn"
                              ),
                              attrs: {
                                "data-id": _vm._$s(
                                  "17-" + $30,
                                  "a-data-id",
                                  item.id
                                ),
                                _i: "17-" + $30,
                              },
                              on: { click: _vm.onEdit },
                            }),
                            _c("view", {
                              staticClass: _vm._$s(
                                "18-" + $30,
                                "sc",
                                "mini-btn danger"
                              ),
                              attrs: {
                                "data-id": _vm._$s(
                                  "18-" + $30,
                                  "a-data-id",
                                  item.id
                                ),
                                _i: "18-" + $30,
                              },
                              on: { click: _vm.onDelete },
                            }),
                          ]
                        ),
                      ]
                    ),
                  ]
                )
              }
            ),
            0
          ),
          _vm._$s(19, "i", _vm.tasks.length === 0)
            ? _c("view", {
                staticClass: _vm._$s(19, "sc", "empty card"),
                attrs: { _i: 19 },
              })
            : _vm._e(),
        ]
      ),
      _vm._$s(20, "i", _vm.showForm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(20, "sc", "mask"),
              style: _vm._$s(20, "s", _vm.themeStyle),
              attrs: { _i: 20 },
              on: { click: _vm.closeForm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(21, "sc", "modal"),
                  attrs: { _i: 21 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(22, "sc", "modal-title"),
                      attrs: { _i: 22 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          22,
                          "t0-0",
                          _vm._s(_vm.editingId ? "编辑任务" : "新增任务")
                        )
                      ),
                    ]
                  ),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(23, "sc", "modal-body"),
                      attrs: { _i: 23 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(24, "sc", "form-row"),
                          attrs: { _i: 24 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(25, "sc", "form-label"),
                            attrs: { _i: 25 },
                          }),
                          _c("input", {
                            staticClass: _vm._$s(26, "sc", "form-input"),
                            attrs: {
                              value: _vm._$s(26, "a-value", _vm.form.name),
                              _i: 26,
                            },
                            on: { input: _vm.onNameInput },
                          }),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(27, "sc", "form-row"),
                          attrs: { _i: 27 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(28, "sc", "form-label"),
                            attrs: { _i: 28 },
                          }),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(29, "sc", "emoji-grid"),
                              attrs: { _i: 29 },
                            },
                            _vm._l(
                              _vm._$s(30, "f", { forItems: _vm.emojiOptions }),
                              function (item, $11, $21, $31) {
                                return _c(
                                  "view",
                                  {
                                    key: _vm._$s(30, "f", {
                                      forIndex: $21,
                                      key: item,
                                    }),
                                    class: _vm._$s("30-" + $31, "c", [
                                      "emoji-item",
                                      _vm.form.icon === item ? "active" : "",
                                    ]),
                                    attrs: {
                                      "data-emoji": _vm._$s(
                                        "30-" + $31,
                                        "a-data-emoji",
                                        item
                                      ),
                                      _i: "30-" + $31,
                                    },
                                    on: { click: _vm.pickEmoji },
                                  },
                                  [
                                    _vm._v(
                                      _vm._$s("30-" + $31, "t0-0", _vm._s(item))
                                    ),
                                  ]
                                )
                              }
                            ),
                            0
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(31, "sc", "form-row"),
                          attrs: { _i: 31 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(32, "sc", "form-label"),
                            attrs: { _i: 32 },
                          }),
                          _c("input", {
                            staticClass: _vm._$s(33, "sc", "form-input"),
                            attrs: {
                              value: _vm._$s(33, "a-value", _vm.form.stars),
                              _i: 33,
                            },
                            on: { input: _vm.onStarsInput },
                          }),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(34, "sc", "modal-actions"),
                      attrs: { _i: 34 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(35, "sc", "btn btn-ghost"),
                        attrs: { _i: 35 },
                        on: { click: _vm.closeForm },
                      }),
                      _c("view", {
                        staticClass: _vm._$s(36, "sc", "btn btn-primary"),
                        attrs: { _i: 36 },
                        on: { click: _vm.save },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(37, "i", _vm.showConfirm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(37, "sc", "mask center"),
              style: _vm._$s(37, "s", _vm.themeStyle),
              attrs: { _i: 37 },
              on: { click: _vm.cancelConfirm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(38, "sc", "confirm-modal"),
                  attrs: { _i: 38 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(39, "sc", "confirm-head"),
                      attrs: { _i: 39 },
                    },
                    [
                      _vm._$s(40, "i", _vm.confirmInfo.emoji)
                        ? _c(
                            "view",
                            {
                              staticClass: _vm._$s(40, "sc", "confirm-emoji"),
                              attrs: { _i: 40 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  40,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.emoji)
                                )
                              ),
                            ]
                          )
                        : _vm._e(),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(41, "sc", "confirm-title"),
                          attrs: { _i: 41 },
                        },
                        [
                          _vm._v(
                            _vm._$s(41, "t0-0", _vm._s(_vm.confirmInfo.title))
                          ),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(42, "sc", "confirm-body"),
                      attrs: { _i: 42 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(43, "sc", "confirm-content"),
                          attrs: { _i: 43 },
                        },
                        [
                          _vm._v(
                            _vm._$s(43, "t0-0", _vm._s(_vm.confirmInfo.content))
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(44, "sc", "modal-actions"),
                          attrs: { _i: 44 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(45, "sc", "btn btn-ghost"),
                            attrs: { _i: 45 },
                            on: { click: _vm.cancelConfirm },
                          }),
                          _c(
                            "view",
                            {
                              class: _vm._$s(46, "c", [
                                "btn",
                                _vm.confirmInfo.danger
                                  ? "btn-danger"
                                  : "btn-primary",
                              ]),
                              attrs: { _i: 46 },
                              on: { click: _vm.confirmAction },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  46,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.confirmText)
                                )
                              ),
                            ]
                          ),
                        ]
                      ),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _c("parent-gate", {
        ref: "gate",
        attrs: { visible: _vm.gateVisible, themeStyle: _vm.themeStyle, _i: 47 },
        on: { "update:visible": _vm.onGateVisible, changed: _vm.refresh },
      }),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 25 */
/*!************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/tasks/tasks.vue?vue&type=script&lang=js&mpType=page ***!
  \************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./tasks.vue?vue&type=script&lang=js&mpType=page */ 26);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_tasks_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQTJyQixDQUFnQixzdEJBQUcsRUFBQyIsImZpbGUiOiIyNS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi90YXNrcy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcYmFiZWwtbG9hZGVyXFxcXGxpYlxcXFxpbmRleC5qcyFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx3ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyXFxcXGluZGV4LmpzPz9yZWYtLTctMSFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx3ZWJwYWNrLXVuaS1hcHAtbG9hZGVyXFxcXHVzaW5nLWNvbXBvbmVudHMuanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcdnVlLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL3Rhc2tzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///25\n");

/***/ }),
/* 26 */
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/tasks/tasks.vue?vue&type=script&lang=js&mpType=page ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _store = _interopRequireDefault(__webpack_require__(/*! @/utils/store */ 15));\nvar _theme = _interopRequireDefault(__webpack_require__(/*! @/utils/theme */ 19));\nvar _themeMixin = _interopRequireDefault(__webpack_require__(/*! @/utils/theme-mixin */ 21));\nvar _parentGate = _interopRequireDefault(__webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10));\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  components: {\n    ParentGate: _parentGate.default\n  },\n  mixins: [_themeMixin.default],\n  data: function data() {\n    return {\n      gateVisible: false,\n      tasks: [],\n      showForm: false,\n      editingId: '',\n      showConfirm: false,\n      confirmInfo: {\n        title: '',\n        content: '',\n        confirmText: '确定',\n        danger: false\n      },\n      form: {\n        name: '',\n        icon: '📝',\n        stars: 2\n      },\n      emojiOptions: ['📖', '➗', '🔤', '📚', '✏️', '🧮', '📝', '✍️', '📓', '📌', '🧪', '🔬', '🌍', '🗺️', '💻', '🗣️', '🎹', '🎨', '🎒', '🧹', '🛏️', '🪥', '🧼', '🧺', '🍽️', '🚿', '👕', '🧦', '👟', '🏃', '⚽', '🏀', '🏓', '🏸', '🚴', '🏊', '🤸', '🎵', '🎤', '💃', '🎭', '🐶', '🐱', '🌱', '⭐', '✅']\n    };\n  },\n  onShow: function onShow() {\n    this.refresh();\n  },\n  methods: {\n    refresh: function refresh() {\n      this.themeStyle = _theme.default.getThemeStyle();\n      _theme.default.applySystemTheme();\n      this.tasks = _store.default.decorateTasks();\n    },\n    noop: function noop() {},\n    onGateVisible: function onGateVisible(visible) {\n      this.gateVisible = visible;\n    },\n    showAdd: function showAdd() {\n      var _this = this;\n      this.$refs.gate.request(function () {\n        _this.showForm = true;\n        _this.editingId = '';\n        _this.form = {\n          name: '',\n          icon: '📝',\n          stars: 2\n        };\n      });\n    },\n    onEdit: function onEdit(e) {\n      var _this2 = this;\n      var id = e.currentTarget.dataset.id;\n      this.$refs.gate.request(function () {\n        var list = _store.default.getTasks();\n        var target = null;\n        for (var i = 0; i < list.length; i++) {\n          if (list[i].id === id) {\n            target = list[i];\n            break;\n          }\n        }\n        if (!target) return;\n        _this2.showForm = true;\n        _this2.editingId = id;\n        _this2.form = {\n          name: target.name,\n          icon: target.icon,\n          stars: target.stars\n        };\n      });\n    },\n    closeForm: function closeForm() {\n      this.showForm = false;\n    },\n    onNameInput: function onNameInput(e) {\n      this.form.name = e.detail.value;\n    },\n    onStarsInput: function onStarsInput(e) {\n      this.form.stars = e.detail.value;\n    },\n    pickEmoji: function pickEmoji(e) {\n      this.form.icon = e.currentTarget.dataset.emoji;\n    },\n    save: function save() {\n      var name = String(this.form.name || '').trim();\n      var stars = parseInt(this.form.stars, 10);\n      if (!name) {\n        uni.showToast({\n          title: '请输入任务名称',\n          icon: 'none'\n        });\n        return;\n      }\n      if (!stars || stars < 1 || stars > 99) {\n        uni.showToast({\n          title: '星星数请填 1～99',\n          icon: 'none'\n        });\n        return;\n      }\n      var list = _store.default.getTasks();\n      if (this.editingId) {\n        var found = false;\n        for (var i = 0; i < list.length; i++) {\n          if (list[i].id === this.editingId) {\n            list[i].name = name;\n            list[i].icon = this.form.icon;\n            list[i].stars = stars;\n            found = true;\n            break;\n          }\n        }\n        if (!found) return;\n      } else {\n        list.push({\n          id: 't' + Date.now(),\n          name: name,\n          icon: this.form.icon,\n          stars: stars,\n          lastDone: ''\n        });\n      }\n      _store.default.saveTasks(list);\n      this.showForm = false;\n      uni.showToast({\n        title: '已保存',\n        icon: 'success'\n      });\n      this.refresh();\n    },\n    openConfirm: function openConfirm(info, action) {\n      this._confirmAction = action;\n      this.confirmInfo = info;\n      this.showConfirm = true;\n    },\n    cancelConfirm: function cancelConfirm() {\n      this.showConfirm = false;\n    },\n    confirmAction: function confirmAction() {\n      this.showConfirm = false;\n      if (this._confirmAction) this._confirmAction();\n    },\n    onDelete: function onDelete(e) {\n      var _this3 = this;\n      var id = e.currentTarget.dataset.id;\n      this.$refs.gate.request(function () {\n        _this3.openConfirm({\n          title: '删除任务',\n          content: '确定要删除这个任务吗？',\n          confirmText: '删除',\n          danger: true\n        }, function () {\n          var list = _store.default.getTasks().filter(function (t) {\n            return t.id !== id;\n          });\n          _store.default.saveTasks(list);\n          _this3.refresh();\n          uni.showToast({\n            title: '已删除',\n            icon: 'success'\n          });\n        });\n      });\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvdGFza3MvdGFza3MudnVlIl0sIm5hbWVzIjpbImNvbXBvbmVudHMiLCJQYXJlbnRHYXRlIiwibWl4aW5zIiwidGhlbWVNaXhpbiIsImRhdGEiLCJnYXRlVmlzaWJsZSIsInRhc2tzIiwic2hvd0Zvcm0iLCJlZGl0aW5nSWQiLCJzaG93Q29uZmlybSIsImNvbmZpcm1JbmZvIiwidGl0bGUiLCJjb250ZW50IiwiY29uZmlybVRleHQiLCJkYW5nZXIiLCJmb3JtIiwibmFtZSIsImljb24iLCJzdGFycyIsImVtb2ppT3B0aW9ucyIsIm9uU2hvdyIsInJlZnJlc2giLCJtZXRob2RzIiwidGhlbWVTdHlsZSIsInRoZW1lIiwiZ2V0VGhlbWVTdHlsZSIsImFwcGx5U3lzdGVtVGhlbWUiLCJzdG9yZSIsImRlY29yYXRlVGFza3MiLCJub29wIiwib25HYXRlVmlzaWJsZSIsInZpc2libGUiLCJzaG93QWRkIiwiJHJlZnMiLCJnYXRlIiwicmVxdWVzdCIsIm9uRWRpdCIsImUiLCJpZCIsImN1cnJlbnRUYXJnZXQiLCJkYXRhc2V0IiwibGlzdCIsImdldFRhc2tzIiwidGFyZ2V0IiwiaSIsImxlbmd0aCIsImNsb3NlRm9ybSIsIm9uTmFtZUlucHV0IiwiZGV0YWlsIiwidmFsdWUiLCJvblN0YXJzSW5wdXQiLCJwaWNrRW1vamkiLCJlbW9qaSIsInNhdmUiLCJTdHJpbmciLCJ0cmltIiwicGFyc2VJbnQiLCJ1bmkiLCJzaG93VG9hc3QiLCJmb3VuZCIsInB1c2giLCJEYXRlIiwibm93IiwibGFzdERvbmUiLCJzYXZlVGFza3MiLCJvcGVuQ29uZmlybSIsImluZm8iLCJhY3Rpb24iLCJfY29uZmlybUFjdGlvbiIsImNhbmNlbENvbmZpcm0iLCJjb25maXJtQWN0aW9uIiwib25EZWxldGUiLCJmaWx0ZXIiLCJ0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBdUZBO0FBQ0E7QUFDQTtBQUNBO0FBMUZBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtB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ekIsQ0FBQztJQUNENEQsYUFBYSwyQkFBRztNQUNkLElBQUksQ0FBQzVELFdBQVcsR0FBRyxLQUFLO0lBQzFCLENBQUM7SUFDRDZELGFBQWEsMkJBQUc7TUFDZCxJQUFJLENBQUM3RCxXQUFXLEdBQUcsS0FBSztNQUN4QixJQUFJLElBQUksQ0FBQzJELGNBQWMsRUFBRSxJQUFJLENBQUNBLGNBQWMsRUFBRTtJQUNoRCxDQUFDO0lBQ0RHLFFBQVEsb0JBQUNsQyxDQUFDLEVBQUU7TUFBQTtNQUNWLElBQU1DLEVBQUUsR0FBR0QsQ0FBQyxDQUFDRSxhQUFhLENBQUNDLE9BQU8sQ0FBQ0YsRUFBRTtNQUNyQyxJQUFJLENBQUNMLEtBQUssQ0FBQ0MsSUFBSSxDQUFDQyxPQUFPLENBQUMsWUFBTTtRQUM1QixNQUFJLENBQUM4QixXQUFXLENBQUM7VUFDZnRELEtBQUssRUFBRSxNQUFNO1VBQ2JDLE9BQU8sRUFBRSxhQUFhO1VBQ3RCQyxXQUFXLEVBQUUsSUFBSTtVQUNqQkMsTUFBTSxFQUFFO1FBQ1YsQ0FBQyxFQUFFLFlBQU07VUFDUCxJQUFNMkIsSUFBSSxHQUFHZCxjQUFLLENBQUNlLFFBQVEsRUFBRSxDQUFDOEIsTUFBTSxDQUFDLFVBQVVDLENBQUMsRUFBRTtZQUNoRCxPQUFPQSxDQUFDLENBQUNuQyxFQUFFLEtBQUtBLEVBQUU7VUFDcEIsQ0FBQyxDQUFDO1VBQ0ZYLGNBQUssQ0FBQ3FDLFNBQVMsQ0FBQ3ZCLElBQUksQ0FBQztVQUNyQixNQUFJLENBQUNwQixPQUFPLEVBQUU7VUFDZG9DLEdBQUcsQ0FBQ0MsU0FBUyxDQUFDO1lBQUUvQyxLQUFLLEVBQUUsS0FBSztZQUFFTSxJQUFJLEVBQUU7VUFBVSxDQUFDLENBQUM7UUFDbEQsQ0FBQyxDQUFDO01BQ0osQ0FBQyxDQUFDO0lBQ0o7RUFDRjtBQUNGLENBQUM7QUFBQSIsImZpbGUiOiIyNi5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuXG5pbXBvcnQgc3RvcmUgZnJvbSAnQC91dGlscy9zdG9yZSdcbmltcG9ydCB0aGVtZSBmcm9tICdAL3V0aWxzL3RoZW1lJ1xuaW1wb3J0IHRoZW1lTWl4aW4gZnJvbSAnQC91dGlscy90aGVtZS1taXhpbidcbmltcG9ydCBQYXJlbnRHYXRlIGZyb20gJ0AvY29tcG9uZW50cy9wYXJlbnQtZ2F0ZS9wYXJlbnQtZ2F0ZS52dWUnXG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgY29tcG9uZW50czogeyBQYXJlbnRHYXRlIH0sXG4gIG1peGluczogW3RoZW1lTWl4aW5dLFxuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICBnYXRlVmlzaWJsZTogZmFsc2UsXG4gICAgICB0YXNrczogW10sXG4gICAgICBzaG93Rm9ybTogZmFsc2UsXG4gICAgICBlZGl0aW5nSWQ6ICcnLFxuICAgICAgc2hvd0NvbmZpcm06IGZhbHNlLFxuICAgICAgY29uZmlybUluZm86IHsgdGl0bGU6ICcnLCBjb250ZW50OiAnJywgY29uZmlybVRleHQ6ICfnoa7lrponLCBkYW5nZXI6IGZhbHNlIH0sXG4gICAgICBmb3JtOiB7IG5hbWU6ICcnLCBpY29uOiAn8J+TnScsIHN0YXJzOiAyIH0sXG4gICAgICBlbW9qaU9wdGlvbnM6IFtcbiAgICAgICAgJ/Cfk5YnLCAn4p6XJywgJ/CflKQnLCAn8J+TmicsICfinI/vuI8nLCAn8J+nricsICfwn5OdJywgJ+Kcje+4jycsICfwn5OTJywgJ/Cfk4wnLFxuICAgICAgICAn8J+nqicsICfwn5SsJywgJ/CfjI0nLCAn8J+Xuu+4jycsICfwn5K7JywgJ/Cfl6PvuI8nLCAn8J+OuScsICfwn46oJywgJ/CfjpInLCAn8J+nuScsXG4gICAgICAgICfwn5uP77iPJywgJ/CfqqUnLCAn8J+nvCcsICfwn6e6JywgJ/Cfjb3vuI8nLCAn8J+avycsICfwn5GVJywgJ/Cfp6YnLCAn8J+RnycsICfwn4+DJyxcbiAgICAgICAgJ+KavScsICfwn4+AJywgJ/Cfj5MnLCAn8J+PuCcsICfwn5q0JywgJ/Cfj4onLCAn8J+kuCcsICfwn461JywgJ/CfjqQnLCAn8J+SgycsXG4gICAgICAgICfwn46tJywgJ/CfkLYnLCAn8J+QsScsICfwn4yxJywgJ+KtkCcsICfinIUnXG4gICAgICBdXG4gICAgfVxuICB9LFxuICBvblNob3coKSB7XG4gICAgdGhpcy5yZWZyZXNoKClcbiAgfSxcbiAgbWV0aG9kczoge1xuICAgIHJlZnJlc2goKSB7XG4gICAgICB0aGlzLnRoZW1lU3R5bGUgPSB0aGVtZS5nZXRUaGVtZVN0eWxlKClcbiAgICAgIHRoZW1lLmFwcGx5U3lzdGVtVGhlbWUoKVxuICAgICAgdGhpcy50YXNrcyA9IHN0b3JlLmRlY29yYXRlVGFza3MoKVxuICAgIH0sXG4gICAgbm9vcCgpIHt9LFxuICAgIG9uR2F0ZVZpc2libGUodmlzaWJsZSkge1xuICAgICAgdGhpcy5nYXRlVmlzaWJsZSA9IHZpc2libGVcbiAgICB9LFxuICAgIHNob3dBZGQoKSB7XG4gICAgICB0aGlzLiRyZWZzLmdhdGUucmVxdWVzdCgoKSA9PiB7XG4gICAgICAgIHRoaXMuc2hvd0Zvcm0gPSB0cnVlXG4gICAgICAgIHRoaXMuZWRpdGluZ0lkID0gJydcbiAgICAgICAgdGhpcy5mb3JtID0geyBuYW1lOiAnJywgaWNvbjogJ/Cfk50nLCBzdGFyczogMiB9XG4gICAgICB9KVxuICAgIH0sXG4gICAgb25FZGl0KGUpIHtcbiAgICAgIGNvbnN0IGlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWRcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgY29uc3QgbGlzdCA9IHN0b3JlLmdldFRhc2tzKClcbiAgICAgICAgbGV0IHRhcmdldCA9IG51bGxcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWYgKGxpc3RbaV0uaWQgPT09IGlkKSB7XG4gICAgICAgICAgICB0YXJnZXQgPSBsaXN0W2ldXG4gICAgICAgICAgICBicmVha1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRhcmdldCkgcmV0dXJuXG4gICAgICAgIHRoaXMuc2hvd0Zvcm0gPSB0cnVlXG4gICAgICAgIHRoaXMuZWRpdGluZ0lkID0gaWRcbiAgICAgICAgdGhpcy5mb3JtID0geyBuYW1lOiB0YXJnZXQubmFtZSwgaWNvbjogdGFyZ2V0Lmljb24sIHN0YXJzOiB0YXJnZXQuc3RhcnMgfVxuICAgICAgfSlcbiAgICB9LFxuICAgIGNsb3NlRm9ybSgpIHtcbiAgICAgIHRoaXMuc2hvd0Zvcm0gPSBmYWxzZVxuICAgIH0sXG4gICAgb25OYW1lSW5wdXQoZSkge1xuICAgICAgdGhpcy5mb3JtLm5hbWUgPSBlLmRldGFpbC52YWx1ZVxuICAgIH0sXG4gICAgb25TdGFyc0lucHV0KGUpIHtcbiAgICAgIHRoaXMuZm9ybS5zdGFycyA9IGUuZGV0YWlsLnZhbHVlXG4gICAgfSxcbiAgICBwaWNrRW1vamkoZSkge1xuICAgICAgdGhpcy5mb3JtLmljb24gPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5lbW9qaVxuICAgIH0sXG4gICAgc2F2ZSgpIHtcbiAgICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcodGhpcy5mb3JtLm5hbWUgfHwgJycpLnRyaW0oKVxuICAgICAgY29uc3Qgc3RhcnMgPSBwYXJzZUludCh0aGlzLmZvcm0uc3RhcnMsIDEwKVxuICAgICAgaWYgKCFuYW1lKSB7XG4gICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+ivt+i+k+WFpeS7u+WKoeWQjeensCcsIGljb246ICdub25lJyB9KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIGlmICghc3RhcnMgfHwgc3RhcnMgPCAxIHx8IHN0YXJzID4gOTkpIHtcbiAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5pif5pif5pWw6K+35aGrIDHvvZ45OScsIGljb246ICdub25lJyB9KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgbGlzdCA9IHN0b3JlLmdldFRhc2tzKClcbiAgICAgIGlmICh0aGlzLmVkaXRpbmdJZCkge1xuICAgICAgICBsZXQgZm91bmQgPSBmYWxzZVxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAobGlzdFtpXS5pZCA9PT0gdGhpcy5lZGl0aW5nSWQpIHtcbiAgICAgICAgICAgIGxpc3RbaV0ubmFtZSA9IG5hbWVcbiAgICAgICAgICAgIGxpc3RbaV0uaWNvbiA9IHRoaXMuZm9ybS5pY29uXG4gICAgICAgICAgICBsaXN0W2ldLnN0YXJzID0gc3RhcnNcbiAgICAgICAgICAgIGZvdW5kID0gdHJ1ZVxuICAgICAgICAgICAgYnJlYWtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFmb3VuZCkgcmV0dXJuXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsaXN0LnB1c2goe1xuICAgICAgICAgIGlkOiAndCcgKyBEYXRlLm5vdygpLFxuICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgaWNvbjogdGhpcy5mb3JtLmljb24sXG4gICAgICAgICAgc3RhcnM6IHN0YXJzLFxuICAgICAgICAgIGxhc3REb25lOiAnJ1xuICAgICAgICB9KVxuICAgICAgfVxuXG4gICAgICBzdG9yZS5zYXZlVGFza3MobGlzdClcbiAgICAgIHRoaXMuc2hvd0Zvcm0gPSBmYWxzZVxuICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5bey5L+d5a2YJywgaWNvbjogJ3N1Y2Nlc3MnIH0pXG4gICAgICB0aGlzLnJlZnJlc2goKVxuICAgIH0sXG4gICAgb3BlbkNvbmZpcm0oaW5mbywgYWN0aW9uKSB7XG4gICAgICB0aGlzLl9jb25maXJtQWN0aW9uID0gYWN0aW9uXG4gICAgICB0aGlzLmNvbmZpcm1JbmZvID0gaW5mb1xuICAgICAgdGhpcy5zaG93Q29uZmlybSA9IHRydWVcbiAgICB9LFxuICAgIGNhbmNlbENvbmZpcm0oKSB7XG4gICAgICB0aGlzLnNob3dDb25maXJtID0gZmFsc2VcbiAgICB9LFxuICAgIGNvbmZpcm1BY3Rpb24oKSB7XG4gICAgICB0aGlzLnNob3dDb25maXJtID0gZmFsc2VcbiAgICAgIGlmICh0aGlzLl9jb25maXJtQWN0aW9uKSB0aGlzLl9jb25maXJtQWN0aW9uKClcbiAgICB9LFxuICAgIG9uRGVsZXRlKGUpIHtcbiAgICAgIGNvbnN0IGlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWRcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy5vcGVuQ29uZmlybSh7XG4gICAgICAgICAgdGl0bGU6ICfliKDpmaTku7vliqEnLFxuICAgICAgICAgIGNvbnRlbnQ6ICfnoa7lrpropoHliKDpmaTov5nkuKrku7vliqHlkJfvvJ8nLFxuICAgICAgICAgIGNvbmZpcm1UZXh0OiAn5Yig6ZmkJyxcbiAgICAgICAgICBkYW5nZXI6IHRydWVcbiAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGxpc3QgPSBzdG9yZS5nZXRUYXNrcygpLmZpbHRlcihmdW5jdGlvbiAodCkge1xuICAgICAgICAgICAgcmV0dXJuIHQuaWQgIT09IGlkXG4gICAgICAgICAgfSlcbiAgICAgICAgICBzdG9yZS5zYXZlVGFza3MobGlzdClcbiAgICAgICAgICB0aGlzLnJlZnJlc2goKVxuICAgICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+W3suWIoOmZpCcsIGljb246ICdzdWNjZXNzJyB9KVxuICAgICAgICB9KVxuICAgICAgfSlcbiAgICB9XG4gIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///26\n");

/***/ }),
/* 27 */
/*!****************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/rewards/rewards.vue?mpType=page ***!
  \****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rewards.vue?vue&type=template&id=0b1ac0a0&scoped=true&mpType=page */ 28);\n/* harmony import */ var _rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rewards.vue?vue&type=script&lang=js&mpType=page */ 30);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 16);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  \"0b1ac0a0\",\n  null,\n  false,\n  _rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/rewards/rewards.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBMkk7QUFDM0k7QUFDc0U7QUFDTDs7O0FBR2pFO0FBQ3lNO0FBQ3pNLGdCQUFnQixpTkFBVTtBQUMxQixFQUFFLHdGQUFNO0FBQ1IsRUFBRSx5R0FBTTtBQUNSLEVBQUUsa0hBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsNkdBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMjcuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL3Jld2FyZHMudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTBiMWFjMGEwJnNjb3BlZD10cnVlJm1wVHlwZT1wYWdlXCJcbnZhciByZW5kZXJqc1xuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9yZXdhcmRzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5leHBvcnQgKiBmcm9tIFwiLi9yZXdhcmRzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxydW50aW1lXFxcXGNvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBcIjBiMWFjMGEwXCIsXG4gIG51bGwsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcInBhZ2VzL3Jld2FyZHMvcmV3YXJkcy52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///27\n");

/***/ }),
/* 28 */
/*!**********************************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/rewards/rewards.vue?vue&type=template&id=0b1ac0a0&scoped=true&mpType=page ***!
  \**********************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./rewards.vue?vue&type=template&id=0b1ac0a0&scoped=true&mpType=page */ 29);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_template_id_0b1ac0a0_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 29 */
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/rewards/rewards.vue?vue&type=template&id=0b1ac0a0&scoped=true&mpType=page ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    parentGate: __webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10).default,
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "root"), attrs: { _i: 0 } },
    [
      _c(
        "view",
        {
          staticClass: _vm._$s(1, "sc", "page"),
          style: _vm._$s(1, "s", _vm.themeStyle),
          attrs: { _i: 1 },
        },
        [
          _c(
            "view",
            { staticClass: _vm._$s(2, "sc", "hero small"), attrs: { _i: 2 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(3, "sc", "star-summary"),
                  attrs: { _i: 3 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(4, "sc", "summary-icon"),
                    attrs: { _i: 4 },
                  }),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(5, "sc", "summary-text"),
                      attrs: { _i: 5 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(6, "sc", "summary-label"),
                        attrs: { _i: 6 },
                      }),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(7, "sc", "summary-num"),
                          attrs: { _i: 7 },
                        },
                        [_vm._v(_vm._$s(7, "t0-0", _vm._s(_vm.stars)))]
                      ),
                    ]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(8, "sc", "summary-hint"),
                    attrs: { _i: 8 },
                  }),
                ]
              ),
            ]
          ),
          _c(
            "view",
            {
              staticClass: _vm._$s(9, "sc", "section-head reward-head"),
              attrs: { _i: 9 },
            },
            [
              _c("view", {
                staticClass: _vm._$s(10, "sc", "section-title"),
                attrs: { _i: 10 },
              }),
              _c("view", {
                staticClass: _vm._$s(11, "sc", "add-btn"),
                attrs: { _i: 11 },
                on: { click: _vm.showAdd },
              }),
            ]
          ),
          _c(
            "view",
            {
              staticClass: _vm._$s(12, "sc", "reward-grid"),
              attrs: { _i: 12 },
            },
            _vm._l(
              _vm._$s(13, "f", { forItems: _vm.rewards }),
              function (item, $10, $20, $30) {
                return _c(
                  "view",
                  {
                    key: _vm._$s(13, "f", { forIndex: $20, key: item.id }),
                    class: _vm._$s("13-" + $30, "c", [
                      "reward-card",
                      "card",
                      _vm.manageId === item.id ? "manage-open" : "",
                    ]),
                    attrs: { _i: "13-" + $30 },
                  },
                  [
                    _c("view", {
                      staticClass: _vm._$s("14-" + $30, "sc", "reward-manage"),
                      attrs: {
                        "data-id": _vm._$s("14-" + $30, "a-data-id", item.id),
                        _i: "14-" + $30,
                      },
                      on: {
                        click: function ($event) {
                          $event.stopPropagation()
                          return _vm.openManage($event)
                        },
                      },
                    }),
                    _vm._$s("15-" + $30, "i", _vm.manageId === item.id)
                      ? _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "15-" + $30,
                              "sc",
                              "manage-popover"
                            ),
                            attrs: { _i: "15-" + $30 },
                            on: {
                              click: function ($event) {
                                $event.stopPropagation()
                                return _vm.noop($event)
                              },
                            },
                          },
                          [
                            _c("view", {
                              staticClass: _vm._$s(
                                "16-" + $30,
                                "sc",
                                "manage-item"
                              ),
                              attrs: {
                                "data-id": _vm._$s(
                                  "16-" + $30,
                                  "a-data-id",
                                  item.id
                                ),
                                _i: "16-" + $30,
                              },
                              on: { click: _vm.onManageEdit },
                            }),
                            _c("view", {
                              staticClass: _vm._$s(
                                "17-" + $30,
                                "sc",
                                "manage-item danger"
                              ),
                              attrs: {
                                "data-id": _vm._$s(
                                  "17-" + $30,
                                  "a-data-id",
                                  item.id
                                ),
                                _i: "17-" + $30,
                              },
                              on: { click: _vm.onManageDelete },
                            }),
                          ]
                        )
                      : _vm._e(),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s("18-" + $30, "sc", "reward-icon"),
                        attrs: { _i: "18-" + $30 },
                      },
                      [_vm._v(_vm._$s("18-" + $30, "t0-0", _vm._s(item.icon)))]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s("19-" + $30, "sc", "reward-name"),
                        attrs: { _i: "19-" + $30 },
                      },
                      [_vm._v(_vm._$s("19-" + $30, "t0-0", _vm._s(item.name)))]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s("20-" + $30, "sc", "reward-cost"),
                        attrs: { _i: "20-" + $30 },
                      },
                      [_vm._v(_vm._$s("20-" + $30, "t0-0", _vm._s(item.cost)))]
                    ),
                    _c(
                      "view",
                      {
                        class: _vm._$s("21-" + $30, "c", [
                          "redeem-btn",
                          item.canRedeem ? "" : "disabled",
                        ]),
                        attrs: {
                          "data-id": _vm._$s("21-" + $30, "a-data-id", item.id),
                          _i: "21-" + $30,
                        },
                        on: { click: _vm.onRedeem },
                      },
                      [
                        _vm._v(
                          _vm._$s(
                            "21-" + $30,
                            "t0-0",
                            _vm._s(item.canRedeem ? "立即兑换" : "星星不够")
                          )
                        ),
                      ]
                    ),
                  ]
                )
              }
            ),
            0
          ),
          _vm._$s(22, "i", _vm.rewards.length === 0)
            ? _c("view", {
                staticClass: _vm._$s(22, "sc", "empty card"),
                attrs: { _i: 22 },
              })
            : _vm._e(),
          _c(
            "view",
            { staticClass: _vm._$s(23, "sc", "section"), attrs: { _i: 23 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(24, "sc", "section-head"),
                  attrs: { _i: 24 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(25, "sc", "section-title"),
                    attrs: { _i: 25 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(26, "sc", "record-list card"),
                  attrs: { _i: 26 },
                },
                [
                  _vm._l(
                    _vm._$s(27, "f", { forItems: _vm.redeemRecords }),
                    function (item, $11, $21, $31) {
                      return _c(
                        "view",
                        {
                          key: _vm._$s(27, "f", {
                            forIndex: $21,
                            key: item.id,
                          }),
                          staticClass: _vm._$s(
                            "27-" + $31,
                            "sc",
                            "record-item"
                          ),
                          attrs: { _i: "27-" + $31 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(
                              "28-" + $31,
                              "sc",
                              "record-icon"
                            ),
                            attrs: { _i: "28-" + $31 },
                          }),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(
                                "29-" + $31,
                                "sc",
                                "record-main"
                              ),
                              attrs: { _i: "29-" + $31 },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    "30-" + $31,
                                    "sc",
                                    "record-title"
                                  ),
                                  attrs: { _i: "30-" + $31 },
                                },
                                [
                                  _vm._v(
                                    _vm._$s(
                                      "30-" + $31,
                                      "t0-0",
                                      _vm._s(item.title)
                                    )
                                  ),
                                ]
                              ),
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    "31-" + $31,
                                    "sc",
                                    "record-time"
                                  ),
                                  attrs: { _i: "31-" + $31 },
                                },
                                [
                                  _vm._v(
                                    _vm._$s(
                                      "31-" + $31,
                                      "t0-0",
                                      _vm._s(item.timeStr)
                                    )
                                  ),
                                ]
                              ),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(
                                "32-" + $31,
                                "sc",
                                "record-cost"
                              ),
                              attrs: { _i: "32-" + $31 },
                            },
                            [
                              _vm._v(
                                _vm._$s("32-" + $31, "t0-0", _vm._s(item.stars))
                              ),
                            ]
                          ),
                          _vm._$s("33-" + $31, "i", _vm.canUndo(item))
                            ? _c("view", {
                                staticClass: _vm._$s(
                                  "33-" + $31,
                                  "sc",
                                  "undo-btn"
                                ),
                                attrs: {
                                  "data-id": _vm._$s(
                                    "33-" + $31,
                                    "a-data-id",
                                    item.id
                                  ),
                                  _i: "33-" + $31,
                                },
                                on: { click: _vm.onUndo },
                              })
                            : _vm._e(),
                        ]
                      )
                    }
                  ),
                  _vm._$s(34, "i", _vm.redeemRecords.length === 0)
                    ? _c("view", {
                        staticClass: _vm._$s(34, "sc", "empty"),
                        attrs: { _i: 34 },
                      })
                    : _vm._e(),
                ],
                2
              ),
            ]
          ),
        ]
      ),
      _vm._$s(35, "i", _vm.manageId)
        ? _c("view", {
            staticClass: _vm._$s(35, "sc", "manage-mask"),
            attrs: { _i: 35 },
            on: { click: _vm.closeManage },
          })
        : _vm._e(),
      _vm._$s(36, "i", _vm.showForm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(36, "sc", "mask"),
              style: _vm._$s(36, "s", _vm.themeStyle),
              attrs: { _i: 36 },
              on: { click: _vm.closeForm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(37, "sc", "modal"),
                  attrs: { _i: 37 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(38, "sc", "modal-title"),
                      attrs: { _i: 38 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          38,
                          "t0-0",
                          _vm._s(_vm.editingId ? "编辑奖励" : "新增奖励")
                        )
                      ),
                    ]
                  ),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(39, "sc", "modal-body"),
                      attrs: { _i: 39 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(40, "sc", "form-row"),
                          attrs: { _i: 40 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(41, "sc", "form-label"),
                            attrs: { _i: 41 },
                          }),
                          _c("input", {
                            staticClass: _vm._$s(42, "sc", "form-input"),
                            attrs: {
                              value: _vm._$s(42, "a-value", _vm.form.name),
                              _i: 42,
                            },
                            on: { input: _vm.onNameInput },
                          }),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(43, "sc", "form-row"),
                          attrs: { _i: 43 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(44, "sc", "form-label"),
                            attrs: { _i: 44 },
                          }),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(45, "sc", "emoji-grid"),
                              attrs: { _i: 45 },
                            },
                            _vm._l(
                              _vm._$s(46, "f", { forItems: _vm.emojiOptions }),
                              function (item, $12, $22, $32) {
                                return _c(
                                  "view",
                                  {
                                    key: _vm._$s(46, "f", {
                                      forIndex: $22,
                                      key: item,
                                    }),
                                    class: _vm._$s("46-" + $32, "c", [
                                      "emoji-item",
                                      _vm.form.icon === item ? "active" : "",
                                    ]),
                                    attrs: {
                                      "data-emoji": _vm._$s(
                                        "46-" + $32,
                                        "a-data-emoji",
                                        item
                                      ),
                                      _i: "46-" + $32,
                                    },
                                    on: { click: _vm.pickEmoji },
                                  },
                                  [
                                    _vm._v(
                                      _vm._$s("46-" + $32, "t0-0", _vm._s(item))
                                    ),
                                  ]
                                )
                              }
                            ),
                            0
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(47, "sc", "form-row"),
                          attrs: { _i: 47 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(48, "sc", "form-label"),
                            attrs: { _i: 48 },
                          }),
                          _c("input", {
                            staticClass: _vm._$s(49, "sc", "form-input"),
                            attrs: {
                              value: _vm._$s(49, "a-value", _vm.form.cost),
                              _i: 49,
                            },
                            on: { input: _vm.onCostInput },
                          }),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(50, "sc", "modal-actions"),
                      attrs: { _i: 50 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(51, "sc", "btn btn-ghost"),
                        attrs: { _i: 51 },
                        on: { click: _vm.closeForm },
                      }),
                      _c("view", {
                        staticClass: _vm._$s(52, "sc", "btn btn-primary"),
                        attrs: { _i: 52 },
                        on: { click: _vm.save },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(53, "i", _vm.showConfirm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(53, "sc", "mask center"),
              style: _vm._$s(53, "s", _vm.themeStyle),
              attrs: { _i: 53 },
              on: { click: _vm.cancelConfirm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(54, "sc", "confirm-modal"),
                  attrs: { _i: 54 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(55, "sc", "confirm-head"),
                      attrs: { _i: 55 },
                    },
                    [
                      _vm._$s(56, "i", _vm.confirmInfo.emoji)
                        ? _c(
                            "view",
                            {
                              staticClass: _vm._$s(56, "sc", "confirm-emoji"),
                              attrs: { _i: 56 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  56,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.emoji)
                                )
                              ),
                            ]
                          )
                        : _vm._e(),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(57, "sc", "confirm-title"),
                          attrs: { _i: 57 },
                        },
                        [
                          _vm._v(
                            _vm._$s(57, "t0-0", _vm._s(_vm.confirmInfo.title))
                          ),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(58, "sc", "confirm-body"),
                      attrs: { _i: 58 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(59, "sc", "confirm-content"),
                          attrs: { _i: 59 },
                        },
                        [
                          _vm._v(
                            _vm._$s(59, "t0-0", _vm._s(_vm.confirmInfo.content))
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(60, "sc", "modal-actions"),
                          attrs: { _i: 60 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(61, "sc", "btn btn-ghost"),
                            attrs: { _i: 61 },
                            on: { click: _vm.cancelConfirm },
                          }),
                          _c(
                            "view",
                            {
                              class: _vm._$s(62, "c", [
                                "btn",
                                _vm.confirmInfo.danger
                                  ? "btn-danger"
                                  : "btn-primary",
                              ]),
                              attrs: { _i: 62 },
                              on: { click: _vm.confirmAction },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  62,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.confirmText)
                                )
                              ),
                            ]
                          ),
                        ]
                      ),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _c("parent-gate", {
        ref: "gate",
        attrs: { visible: _vm.gateVisible, themeStyle: _vm.themeStyle, _i: 63 },
        on: { "update:visible": _vm.onGateVisible, changed: _vm.refresh },
      }),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 30 */
/*!****************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/rewards/rewards.vue?vue&type=script&lang=js&mpType=page ***!
  \****************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./rewards.vue?vue&type=script&lang=js&mpType=page */ 31);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_rewards_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQTZyQixDQUFnQix3dEJBQUcsRUFBQyIsImZpbGUiOiIzMC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9yZXdhcmRzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiOyBleHBvcnQgZGVmYXVsdCBtb2Q7IGV4cG9ydCAqIGZyb20gXCItIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxiYWJlbC1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHdlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXJcXFxcaW5kZXguanM/P3JlZi0tNy0xIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHdlYnBhY2stdW5pLWFwcC1sb2FkZXJcXFxcdXNpbmctY29tcG9uZW50cy5qcyFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxpbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vcmV3YXJkcy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///30\n");

/***/ }),
/* 31 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/rewards/rewards.vue?vue&type=script&lang=js&mpType=page ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _store = _interopRequireDefault(__webpack_require__(/*! @/utils/store */ 15));\nvar _theme = _interopRequireDefault(__webpack_require__(/*! @/utils/theme */ 19));\nvar _themeMixin = _interopRequireDefault(__webpack_require__(/*! @/utils/theme-mixin */ 21));\nvar _parentGate = _interopRequireDefault(__webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10));\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  components: {\n    ParentGate: _parentGate.default\n  },\n  mixins: [_themeMixin.default],\n  data: function data() {\n    return {\n      gateVisible: false,\n      stars: 0,\n      rewards: [],\n      redeemRecords: [],\n      showForm: false,\n      editingId: '',\n      manageId: '',\n      showConfirm: false,\n      confirmInfo: {\n        title: '',\n        content: '',\n        confirmText: '确定',\n        danger: false\n      },\n      form: {\n        name: '',\n        icon: '🎁',\n        cost: 10\n      },\n      emojiOptions: ['🎁', '📺', '🍦', '🎮', '🌳', '📕', '🍬', '🧸', '🎨', '🏊', '🍕', '🚲', '🍔', '🍟', '🍣', '🍩', '🍪', '🧁', '🍫', '🍓', '🍉', '🥤', '🎡', '🎢', '🎠', '🎪', '⚽', '🏀', '🧩', '🎲', '🪁', '🎈', '🎀', '🎬', '🎧', '🎤', '🕹️', '✈️', '🚗', '🏕️', '🏖️', '💎', '👑', '🌟', '🏆', '📷', '🛍️']\n    };\n  },\n  onShow: function onShow() {\n    this.refresh();\n  },\n  methods: {\n    refresh: function refresh() {\n      this.themeStyle = _theme.default.getThemeStyle();\n      _theme.default.applySystemTheme();\n      var records = _store.default.getRecords().filter(function (r) {\n        return r.type === 'redeem';\n      });\n      this.stars = _store.default.getStars();\n      this.rewards = _store.default.decorateRewards();\n      this.redeemRecords = records.slice(0, 30);\n    },\n    noop: function noop() {},\n    canUndo: function canUndo(item) {\n      return _store.default.canUndo(item);\n    },\n    onGateVisible: function onGateVisible(visible) {\n      this.gateVisible = visible;\n    },\n    showAdd: function showAdd() {\n      var _this = this;\n      this.$refs.gate.request(function () {\n        _this.showForm = true;\n        _this.editingId = '';\n        _this.form = {\n          name: '',\n          icon: '🎁',\n          cost: 10\n        };\n      });\n    },\n    openManage: function openManage(e) {\n      var _this2 = this;\n      var id = e.currentTarget.dataset.id;\n      this.$refs.gate.request(function () {\n        _this2.manageId = id;\n      });\n    },\n    closeManage: function closeManage() {\n      this.manageId = '';\n    },\n    showEditForm: function showEditForm(id) {\n      var list = _store.default.getRewards();\n      var target = null;\n      for (var i = 0; i < list.length; i++) {\n        if (list[i].id === id) {\n          target = list[i];\n          break;\n        }\n      }\n      if (!target) return;\n      this.showForm = true;\n      this.editingId = id;\n      this.form = {\n        name: target.name,\n        icon: target.icon,\n        cost: target.cost\n      };\n    },\n    onManageEdit: function onManageEdit(e) {\n      var id = e.currentTarget.dataset.id;\n      this.manageId = '';\n      this.showEditForm(id);\n    },\n    onManageDelete: function onManageDelete(e) {\n      var _this3 = this;\n      var id = e.currentTarget.dataset.id;\n      this.manageId = '';\n      this.openConfirm({\n        title: '删除奖励',\n        content: '确定要删除这个奖励吗？',\n        confirmText: '删除',\n        danger: true\n      }, function () {\n        var list = _store.default.getRewards().filter(function (r) {\n          return r.id !== id;\n        });\n        _store.default.saveRewards(list);\n        _this3.refresh();\n        uni.showToast({\n          title: '已删除',\n          icon: 'success'\n        });\n      });\n    },\n    closeForm: function closeForm() {\n      this.showForm = false;\n    },\n    onNameInput: function onNameInput(e) {\n      this.form.name = e.detail.value;\n    },\n    onCostInput: function onCostInput(e) {\n      this.form.cost = e.detail.value;\n    },\n    pickEmoji: function pickEmoji(e) {\n      this.form.icon = e.currentTarget.dataset.emoji;\n    },\n    save: function save() {\n      var name = String(this.form.name || '').trim();\n      var cost = parseInt(this.form.cost, 10);\n      if (!name) {\n        uni.showToast({\n          title: '请输入奖励名称',\n          icon: 'none'\n        });\n        return;\n      }\n      if (!cost || cost < 1 || cost > 9999) {\n        uni.showToast({\n          title: '星星数请填 1～9999',\n          icon: 'none'\n        });\n        return;\n      }\n      var list = _store.default.getRewards();\n      if (this.editingId) {\n        var found = false;\n        for (var i = 0; i < list.length; i++) {\n          if (list[i].id === this.editingId) {\n            list[i].name = name;\n            list[i].icon = this.form.icon;\n            list[i].cost = cost;\n            found = true;\n            break;\n          }\n        }\n        if (!found) return;\n      } else {\n        list.push({\n          id: 'r' + Date.now(),\n          name: name,\n          icon: this.form.icon,\n          cost: cost\n        });\n      }\n      _store.default.saveRewards(list);\n      this.showForm = false;\n      uni.showToast({\n        title: '已保存',\n        icon: 'success'\n      });\n      this.refresh();\n    },\n    openConfirm: function openConfirm(info, action) {\n      this._confirmAction = action;\n      this.confirmInfo = info;\n      this.showConfirm = true;\n    },\n    cancelConfirm: function cancelConfirm() {\n      this.showConfirm = false;\n    },\n    confirmAction: function confirmAction() {\n      this.showConfirm = false;\n      if (this._confirmAction) this._confirmAction();\n    },\n    onUndo: function onUndo(e) {\n      var _this4 = this;\n      var id = e.currentTarget.dataset.id;\n      this.openConfirm({\n        title: '撤销兑换',\n        content: '撤销后将返还本次扣除的星星，确定吗？',\n        confirmText: '撤销'\n      }, function () {\n        var res = _store.default.undoRecord(id);\n        uni.showToast({\n          title: res.ok ? '已撤销，星星已返还' : res.msg,\n          icon: 'none'\n        });\n        _this4.refresh();\n      });\n    },\n    onRedeem: function onRedeem(e) {\n      var _this5 = this;\n      var id = e.currentTarget.dataset.id;\n      var target = null;\n      for (var i = 0; i < this.rewards.length; i++) {\n        if (this.rewards[i].id === id) {\n          target = this.rewards[i];\n          break;\n        }\n      }\n      if (!target) return;\n      if (!target.canRedeem) {\n        uni.showToast({\n          title: '星星还不够哦',\n          icon: 'none'\n        });\n        return;\n      }\n      this.openConfirm({\n        title: '确认兑换',\n        emoji: target.icon,\n        content: '确定要用 ' + target.cost + ' ⭐ 兑换「' + target.name + '」吗？',\n        confirmText: '兑换'\n      }, function () {\n        var result = _store.default.redeem(id);\n        if (result.ok) {\n          uni.showToast({\n            title: '🎉 兑换成功',\n            icon: 'none',\n            duration: 1800\n          });\n          _this5.refresh();\n        } else {\n          uni.showToast({\n            title: result.msg,\n            icon: 'none'\n          });\n        }\n      });\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvcmV3YXJkcy9yZXdhcmRzLnZ1ZSJdLCJuYW1lcyI6WyJjb21wb25lbnRzIiwiUGFyZW50R2F0ZSIsIm1peGlucyIsInRoZW1lTWl4aW4iLCJkYXRhIiwiZ2F0ZVZpc2libGUiLCJzdGFycyIsInJld2FyZHMiLCJyZWRlZW1SZWNvcmRzIiwic2hvd0Zvcm0iLCJlZGl0aW5nSWQiLCJtYW5hZ2VJZCIsInNob3dDb25maXJtIiwiY29uZmlybUluZm8iLCJ0aXRsZSIsImNvbnRlbnQiLCJjb25maXJtVGV4dCIsImRhbmdlciIsImZvcm0iLCJuYW1lIiwiaWNvbiIsImNvc3QiLCJlbW9qaU9wdGlvbnMiLCJvblNob3ciLCJyZWZyZXNoIiwibWV0aG9kcyIsInRoZW1lU3R5bGUiLCJ0aGVtZSIsImdldFRoZW1lU3R5bGUiLCJhcHBseVN5c3RlbVRoZW1lIiwicmVjb3JkcyIsInN0b3JlIiwiZ2V0UmVjb3JkcyIsImZpbHRlciIsInIiLCJ0eXBlIiwiZ2V0U3RhcnMiLCJkZWNvcmF0ZVJld2FyZHMiLCJzbGljZSIsIm5vb3AiLCJjYW5VbmRvIiwiaXRlbSIsIm9uR2F0ZVZpc2libGUiLCJ2aXNpYmxlIiwic2hvd0FkZCIsIiRyZWZzIiwiZ2F0ZSIsInJlcXVlc3QiLCJvcGVuTWFuYWdlIiwiZSIsImlkIiwiY3VycmVudFRhcmdldCIsImRhdGFzZXQiLCJjbG9zZU1hbmFnZSIsInNob3dFZGl0Rm9ybSIsImxpc3QiLCJnZXRSZXdhcmRzIiwidGFyZ2V0IiwiaSIsImxlbmd0aCIsIm9uTWFuYWdlRWRpdCIsIm9uTWFuYWdlRGVsZXRlIiwib3BlbkNvbmZpcm0iLCJzYXZlUmV3YXJkcyIsInVuaSIsInNob3dUb2FzdCIsImNsb3NlRm9ybSIsIm9uTmFtZUlucHV0IiwiZGV0YWlsIiwidmFsdWUiLCJvbkNvc3RJbnB1dCIsInBpY2tFbW9qaSIsImVtb2ppIiwic2F2ZSIsIlN0cmluZyIsInRyaW0iLCJwYXJzZUludCIsImZvdW5kIiwicHVzaCIsIkRhdGUiLCJub3ciLCJpbmZvIiwiYWN0aW9uIiwiX2NvbmZpcm1BY3Rpb24iLCJjYW5jZWxDb25maXJtIiwiY29uZmlybUFjdGlvbiIsIm9uVW5kbyIsInJlcyIsInVuZG9SZWNvcmQiLCJvayIsIm1zZyIsIm9uUmVkZWVtIiwiY2FuUmVkZWVtIiwicmVzdWx0IiwicmVkZWVtIiwiZHVyYXRpb24iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUE4R0E7QUFDQTtBQUNBO0FBQ0E7QUFqSEE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFBQSxlQU9lO0VBQ2JBLFVBQVUsRUFBRTtJQUFFQyxVQUFVLEVBQVZBO0VBQVcsQ0FBQztFQUMxQkMsTUFBTSxFQUFFLENBQUNDLG1CQUFVLENBQUM7RUFDcEJDLElBQUksa0JBQUc7SUFDTCxPQUFPO01BQ0xDLFdBQVcsRUFBRSxLQUFLO01BQ2xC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Q0FBQztVQUFFbkQsS0FBSyxFQUFFLFFBQVE7VUFBRU0sSUFBSSxFQUFFO1FBQU8sQ0FBQyxDQUFDO1FBQ2hEO01BQ0Y7TUFDQSxJQUFJLENBQUMwQyxXQUFXLENBQUM7UUFDZmhELEtBQUssRUFBRSxNQUFNO1FBQ2IwRCxLQUFLLEVBQUVmLE1BQU0sQ0FBQ3JDLElBQUk7UUFDbEJMLE9BQU8sRUFBRSxPQUFPLEdBQUcwQyxNQUFNLENBQUNwQyxJQUFJLEdBQUcsUUFBUSxHQUFHb0MsTUFBTSxDQUFDdEMsSUFBSSxHQUFHLEtBQUs7UUFDL0RILFdBQVcsRUFBRTtNQUNmLENBQUMsRUFBRSxZQUFNO1FBQ1AsSUFBTTZFLE1BQU0sR0FBRzlELGNBQUssQ0FBQytELE1BQU0sQ0FBQzVDLEVBQUUsQ0FBQztRQUMvQixJQUFJMkMsTUFBTSxDQUFDSixFQUFFLEVBQUU7VUFDYnpCLEdBQUcsQ0FBQ0MsU0FBUyxDQUFDO1lBQUVuRCxLQUFLLEVBQUUsU0FBUztZQUFFTSxJQUFJLEVBQUUsTUFBTTtZQUFFMkUsUUFBUSxFQUFFO1VBQUssQ0FBQyxDQUFDO1VBQ2pFLE1BQUksQ0FBQ3ZFLE9BQU8sRUFBRTtRQUNoQixDQUFDLE1BQU07VUFDTHdDLEdBQUcsQ0FBQ0MsU0FBUyxDQUFDO1lBQUVuRCxLQUFLLEVBQUUrRSxNQUFNLENBQUNILEdBQUc7WUFBRXRFLElBQUksRUFBRTtVQUFPLENBQUMsQ0FBQztRQUNwRDtNQUNGLENBQUMsQ0FBQztJQUNKO0VBQ0Y7QUFDRixDQUFDO0FBQUEiLCJmaWxlIjoiMzEuanMiLCJzb3VyY2VzQ29udGVudCI6WyIvL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuXG5pbXBvcnQgc3RvcmUgZnJvbSAnQC91dGlscy9zdG9yZSdcbmltcG9ydCB0aGVtZSBmcm9tICdAL3V0aWxzL3RoZW1lJ1xuaW1wb3J0IHRoZW1lTWl4aW4gZnJvbSAnQC91dGlscy90aGVtZS1taXhpbidcbmltcG9ydCBQYXJlbnRHYXRlIGZyb20gJ0AvY29tcG9uZW50cy9wYXJlbnQtZ2F0ZS9wYXJlbnQtZ2F0ZS52dWUnXG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgY29tcG9uZW50czogeyBQYXJlbnRHYXRlIH0sXG4gIG1peGluczogW3RoZW1lTWl4aW5dLFxuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICBnYXRlVmlzaWJsZTogZmFsc2UsXG4gICAgICBzdGFyczogMCxcbiAgICAgIHJld2FyZHM6IFtdLFxuICAgICAgcmVkZWVtUmVjb3JkczogW10sXG4gICAgICBzaG93Rm9ybTogZmFsc2UsXG4gICAgICBlZGl0aW5nSWQ6ICcnLFxuICAgICAgbWFuYWdlSWQ6ICcnLFxuICAgICAgc2hvd0NvbmZpcm06IGZhbHNlLFxuICAgICAgY29uZmlybUluZm86IHsgdGl0bGU6ICcnLCBjb250ZW50OiAnJywgY29uZmlybVRleHQ6ICfnoa7lrponLCBkYW5nZXI6IGZhbHNlIH0sXG4gICAgICBmb3JtOiB7IG5hbWU6ICcnLCBpY29uOiAn8J+OgScsIGNvc3Q6IDEwIH0sXG4gICAgICBlbW9qaU9wdGlvbnM6IFtcbiAgICAgICAgJ/CfjoEnLCAn8J+TuicsICfwn42mJywgJ/Cfjq4nLCAn8J+MsycsICfwn5OVJywgJ/CfjawnLCAn8J+nuCcsICfwn46oJywgJ/Cfj4onLFxuICAgICAgICAn8J+NlScsICfwn5qyJywgJ/CfjZQnLCAn8J+NnycsICfwn42jJywgJ/CfjaknLCAn8J+NqicsICfwn6eBJywgJ/CfjasnLCAn8J+NkycsXG4gICAgICAgICfwn42JJywgJ/CfpaQnLCAn8J+OoScsICfwn46iJywgJ/CfjqAnLCAn8J+OqicsICfimr0nLCAn8J+PgCcsICfwn6epJywgJ/CfjrInLFxuICAgICAgICAn8J+qgScsICfwn46IJywgJ/CfjoAnLCAn8J+OrCcsICfwn46nJywgJ/CfjqQnLCAn8J+Vue+4jycsICfinIjvuI8nLCAn8J+alycsICfwn4+V77iPJyxcbiAgICAgICAgJ/Cfj5bvuI8nLCAn8J+SjicsICfwn5GRJywgJ/CfjJ8nLCAn8J+PhicsICfwn5O3JywgJ/Cfm43vuI8nXG4gICAgICBdXG4gICAgfVxuICB9LFxuICBvblNob3coKSB7XG4gICAgdGhpcy5yZWZyZXNoKClcbiAgfSxcbiAgbWV0aG9kczoge1xuICAgIHJlZnJlc2goKSB7XG4gICAgICB0aGlzLnRoZW1lU3R5bGUgPSB0aGVtZS5nZXRUaGVtZVN0eWxlKClcbiAgICAgIHRoZW1lLmFwcGx5U3lzdGVtVGhlbWUoKVxuICAgICAgY29uc3QgcmVjb3JkcyA9IHN0b3JlLmdldFJlY29yZHMoKS5maWx0ZXIoZnVuY3Rpb24gKHIpIHtcbiAgICAgICAgcmV0dXJuIHIudHlwZSA9PT0gJ3JlZGVlbSdcbiAgICAgIH0pXG4gICAgICB0aGlzLnN0YXJzID0gc3RvcmUuZ2V0U3RhcnMoKVxuICAgICAgdGhpcy5yZXdhcmRzID0gc3RvcmUuZGVjb3JhdGVSZXdhcmRzKClcbiAgICAgIHRoaXMucmVkZWVtUmVjb3JkcyA9IHJlY29yZHMuc2xpY2UoMCwgMzApXG4gICAgfSxcbiAgICBub29wKCkge30sXG4gICAgY2FuVW5kbyhpdGVtKSB7XG4gICAgICByZXR1cm4gc3RvcmUuY2FuVW5kbyhpdGVtKVxuICAgIH0sXG4gICAgb25HYXRlVmlzaWJsZSh2aXNpYmxlKSB7XG4gICAgICB0aGlzLmdhdGVWaXNpYmxlID0gdmlzaWJsZVxuICAgIH0sXG4gICAgc2hvd0FkZCgpIHtcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy5zaG93Rm9ybSA9IHRydWVcbiAgICAgICAgdGhpcy5lZGl0aW5nSWQgPSAnJ1xuICAgICAgICB0aGlzLmZvcm0gPSB7IG5hbWU6ICcnLCBpY29uOiAn8J+OgScsIGNvc3Q6IDEwIH1cbiAgICAgIH0pXG4gICAgfSxcbiAgICBvcGVuTWFuYWdlKGUpIHtcbiAgICAgIGNvbnN0IGlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWRcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy5tYW5hZ2VJZCA9IGlkXG4gICAgICB9KVxuICAgIH0sXG4gICAgY2xvc2VNYW5hZ2UoKSB7XG4gICAgICB0aGlzLm1hbmFnZUlkID0gJydcbiAgICB9LFxuICAgIHNob3dFZGl0Rm9ybShpZCkge1xuICAgICAgY29uc3QgbGlzdCA9IHN0b3JlLmdldFJld2FyZHMoKVxuICAgICAgbGV0IHRhcmdldCA9IG51bGxcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAobGlzdFtpXS5pZCA9PT0gaWQpIHtcbiAgICAgICAgICB0YXJnZXQgPSBsaXN0W2ldXG4gICAgICAgICAgYnJlYWtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCF0YXJnZXQpIHJldHVyblxuICAgICAgdGhpcy5zaG93Rm9ybSA9IHRydWVcbiAgICAgIHRoaXMuZWRpdGluZ0lkID0gaWRcbiAgICAgIHRoaXMuZm9ybSA9IHsgbmFtZTogdGFyZ2V0Lm5hbWUsIGljb246IHRhcmdldC5pY29uLCBjb3N0OiB0YXJnZXQuY29zdCB9XG4gICAgfSxcbiAgICBvbk1hbmFnZUVkaXQoZSkge1xuICAgICAgY29uc3QgaWQgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pZFxuICAgICAgdGhpcy5tYW5hZ2VJZCA9ICcnXG4gICAgICB0aGlzLnNob3dFZGl0Rm9ybShpZClcbiAgICB9LFxuICAgIG9uTWFuYWdlRGVsZXRlKGUpIHtcbiAgICAgIGNvbnN0IGlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWRcbiAgICAgIHRoaXMubWFuYWdlSWQgPSAnJ1xuICAgICAgdGhpcy5vcGVuQ29uZmlybSh7XG4gICAgICAgIHRpdGxlOiAn5Yig6Zmk5aWW5YqxJyxcbiAgICAgICAgY29udGVudDogJ+ehruWumuimgeWIoOmZpOi/meS4quWlluWKseWQl++8nycsXG4gICAgICAgIGNvbmZpcm1UZXh0OiAn5Yig6ZmkJyxcbiAgICAgICAgZGFuZ2VyOiB0cnVlXG4gICAgICB9LCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGxpc3QgPSBzdG9yZS5nZXRSZXdhcmRzKCkuZmlsdGVyKGZ1bmN0aW9uIChyKSB7XG4gICAgICAgICAgcmV0dXJuIHIuaWQgIT09IGlkXG4gICAgICAgIH0pXG4gICAgICAgIHN0b3JlLnNhdmVSZXdhcmRzKGxpc3QpXG4gICAgICAgIHRoaXMucmVmcmVzaCgpXG4gICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+W3suWIoOmZpCcsIGljb246ICdzdWNjZXNzJyB9KVxuICAgICAgfSlcbiAgICB9LFxuICAgIGNsb3NlRm9ybSgpIHtcbiAgICAgIHRoaXMuc2hvd0Zvcm0gPSBmYWxzZVxuICAgIH0sXG4gICAgb25OYW1lSW5wdXQoZSkge1xuICAgICAgdGhpcy5mb3JtLm5hbWUgPSBlLmRldGFpbC52YWx1ZVxuICAgIH0sXG4gICAgb25Db3N0SW5wdXQoZSkge1xuICAgICAgdGhpcy5mb3JtLmNvc3QgPSBlLmRldGFpbC52YWx1ZVxuICAgIH0sXG4gICAgcGlja0Vtb2ppKGUpIHtcbiAgICAgIHRoaXMuZm9ybS5pY29uID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuZW1vamlcbiAgICB9LFxuICAgIHNhdmUoKSB7XG4gICAgICBjb25zdCBuYW1lID0gU3RyaW5nKHRoaXMuZm9ybS5uYW1lIHx8ICcnKS50cmltKClcbiAgICAgIGNvbnN0IGNvc3QgPSBwYXJzZUludCh0aGlzLmZvcm0uY29zdCwgMTApXG4gICAgICBpZiAoIW5hbWUpIHtcbiAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn6K+36L6T5YWl5aWW5Yqx5ZCN56ewJywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgaWYgKCFjb3N0IHx8IGNvc3QgPCAxIHx8IGNvc3QgPiA5OTk5KSB7XG4gICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+aYn+aYn+aVsOivt+WhqyAx772eOTk5OScsIGljb246ICdub25lJyB9KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgbGlzdCA9IHN0b3JlLmdldFJld2FyZHMoKVxuICAgICAgaWYgKHRoaXMuZWRpdGluZ0lkKSB7XG4gICAgICAgIGxldCBmb3VuZCA9IGZhbHNlXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIGlmIChsaXN0W2ldLmlkID09PSB0aGlzLmVkaXRpbmdJZCkge1xuICAgICAgICAgICAgbGlzdFtpXS5uYW1lID0gbmFtZVxuICAgICAgICAgICAgbGlzdFtpXS5pY29uID0gdGhpcy5mb3JtLmljb25cbiAgICAgICAgICAgIGxpc3RbaV0uY29zdCA9IGNvc3RcbiAgICAgICAgICAgIGZvdW5kID0gdHJ1ZVxuICAgICAgICAgICAgYnJlYWtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFmb3VuZCkgcmV0dXJuXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsaXN0LnB1c2goe1xuICAgICAgICAgIGlkOiAncicgKyBEYXRlLm5vdygpLFxuICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgaWNvbjogdGhpcy5mb3JtLmljb24sXG4gICAgICAgICAgY29zdDogY29zdFxuICAgICAgICB9KVxuICAgICAgfVxuXG4gICAgICBzdG9yZS5zYXZlUmV3YXJkcyhsaXN0KVxuICAgICAgdGhpcy5zaG93Rm9ybSA9IGZhbHNlXG4gICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICflt7Lkv53lrZgnLCBpY29uOiAnc3VjY2VzcycgfSlcbiAgICAgIHRoaXMucmVmcmVzaCgpXG4gICAgfSxcbiAgICBvcGVuQ29uZmlybShpbmZvLCBhY3Rpb24pIHtcbiAgICAgIHRoaXMuX2NvbmZpcm1BY3Rpb24gPSBhY3Rpb25cbiAgICAgIHRoaXMuY29uZmlybUluZm8gPSBpbmZvXG4gICAgICB0aGlzLnNob3dDb25maXJtID0gdHJ1ZVxuICAgIH0sXG4gICAgY2FuY2VsQ29uZmlybSgpIHtcbiAgICAgIHRoaXMuc2hvd0NvbmZpcm0gPSBmYWxzZVxuICAgIH0sXG4gICAgY29uZmlybUFjdGlvbigpIHtcbiAgICAgIHRoaXMuc2hvd0NvbmZpcm0gPSBmYWxzZVxuICAgICAgaWYgKHRoaXMuX2NvbmZpcm1BY3Rpb24pIHRoaXMuX2NvbmZpcm1BY3Rpb24oKVxuICAgIH0sXG4gICAgb25VbmRvKGUpIHtcbiAgICAgIGNvbnN0IGlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWRcbiAgICAgIHRoaXMub3BlbkNvbmZpcm0oe1xuICAgICAgICB0aXRsZTogJ+aSpOmUgOWFkeaNoicsXG4gICAgICAgIGNvbnRlbnQ6ICfmkqTplIDlkI7lsIbov5Tov5jmnKzmrKHmiaPpmaTnmoTmmJ/mmJ/vvIznoa7lrprlkJfvvJ8nLFxuICAgICAgICBjb25maXJtVGV4dDogJ+aSpOmUgCdcbiAgICAgIH0sICgpID0+IHtcbiAgICAgICAgY29uc3QgcmVzID0gc3RvcmUudW5kb1JlY29yZChpZClcbiAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiByZXMub2sgPyAn5bey5pKk6ZSA77yM5pif5pif5bey6L+U6L+YJyA6IHJlcy5tc2csIGljb246ICdub25lJyB9KVxuICAgICAgICB0aGlzLnJlZnJlc2goKVxuICAgICAgfSlcbiAgICB9LFxuICAgIG9uUmVkZWVtKGUpIHtcbiAgICAgIGNvbnN0IGlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWRcbiAgICAgIGxldCB0YXJnZXQgPSBudWxsXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucmV3YXJkcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAodGhpcy5yZXdhcmRzW2ldLmlkID09PSBpZCkge1xuICAgICAgICAgIHRhcmdldCA9IHRoaXMucmV3YXJkc1tpXVxuICAgICAgICAgIGJyZWFrXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICghdGFyZ2V0KSByZXR1cm5cbiAgICAgIGlmICghdGFyZ2V0LmNhblJlZGVlbSkge1xuICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICfmmJ/mmJ/ov5jkuI3lpJ/lk6YnLCBpY29uOiAnbm9uZScgfSlcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICB0aGlzLm9wZW5Db25maXJtKHtcbiAgICAgICAgdGl0bGU6ICfnoa7orqTlhZHmjaInLFxuICAgICAgICBlbW9qaTogdGFyZ2V0Lmljb24sXG4gICAgICAgIGNvbnRlbnQ6ICfnoa7lrpropoHnlKggJyArIHRhcmdldC5jb3N0ICsgJyDirZAg5YWR5o2i44CMJyArIHRhcmdldC5uYW1lICsgJ+OAjeWQl++8nycsXG4gICAgICAgIGNvbmZpcm1UZXh0OiAn5YWR5o2iJ1xuICAgICAgfSwgKCkgPT4ge1xuICAgICAgICBjb25zdCByZXN1bHQgPSBzdG9yZS5yZWRlZW0oaWQpXG4gICAgICAgIGlmIChyZXN1bHQub2spIHtcbiAgICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICfwn46JIOWFkeaNouaIkOWKnycsIGljb246ICdub25lJywgZHVyYXRpb246IDE4MDAgfSlcbiAgICAgICAgICB0aGlzLnJlZnJlc2goKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogcmVzdWx0Lm1zZywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///31\n");

/***/ }),
/* 32 */
/*!****************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/profile/profile.vue?mpType=page ***!
  \****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./profile.vue?vue&type=template&id=0600fcaa&scoped=true&mpType=page */ 33);\n/* harmony import */ var _profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./profile.vue?vue&type=script&lang=js&mpType=page */ 35);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 16);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  \"0600fcaa\",\n  null,\n  false,\n  _profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/profile/profile.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBMkk7QUFDM0k7QUFDc0U7QUFDTDs7O0FBR2pFO0FBQ3lNO0FBQ3pNLGdCQUFnQixpTkFBVTtBQUMxQixFQUFFLHdGQUFNO0FBQ1IsRUFBRSx5R0FBTTtBQUNSLEVBQUUsa0hBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsNkdBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMzIuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL3Byb2ZpbGUudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTA2MDBmY2FhJnNjb3BlZD10cnVlJm1wVHlwZT1wYWdlXCJcbnZhciByZW5kZXJqc1xuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9wcm9maWxlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5leHBvcnQgKiBmcm9tIFwiLi9wcm9maWxlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxydW50aW1lXFxcXGNvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBcIjA2MDBmY2FhXCIsXG4gIG51bGwsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcInBhZ2VzL3Byb2ZpbGUvcHJvZmlsZS52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///32\n");

/***/ }),
/* 33 */
/*!**********************************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/profile/profile.vue?vue&type=template&id=0600fcaa&scoped=true&mpType=page ***!
  \**********************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./profile.vue?vue&type=template&id=0600fcaa&scoped=true&mpType=page */ 34);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_template_id_0600fcaa_scoped_true_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 34 */
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/profile/profile.vue?vue&type=template&id=0600fcaa&scoped=true&mpType=page ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    parentGate: __webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10).default,
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "root"), attrs: { _i: 0 } },
    [
      _c(
        "view",
        {
          staticClass: _vm._$s(1, "sc", "page"),
          style: _vm._$s(1, "s", _vm.themeStyle),
          attrs: { _i: 1 },
        },
        [
          _c(
            "view",
            {
              staticClass: _vm._$s(2, "sc", "hero profile-hero"),
              attrs: { _i: 2 },
              on: { click: _vm.editProfile },
            },
            [
              _vm._$s(3, "i", _vm.profile.avatarImage)
                ? _c("image", {
                    staticClass: _vm._$s(3, "sc", "avatar-img"),
                    attrs: {
                      src: _vm._$s(3, "a-src", _vm.profile.avatarImage),
                      _i: 3,
                    },
                  })
                : _c(
                    "view",
                    {
                      staticClass: _vm._$s(4, "sc", "avatar"),
                      attrs: { _i: 4 },
                    },
                    [_vm._v(_vm._$s(4, "t0-0", _vm._s(_vm.profile.avatar)))]
                  ),
              _c(
                "view",
                { staticClass: _vm._$s(5, "sc", "nickname"), attrs: { _i: 5 } },
                [_vm._v(_vm._$s(5, "t0-0", _vm._s(_vm.profile.name)))]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(6, "sc", "hero-sub signature"),
                  attrs: { _i: 6 },
                },
                [_vm._v(_vm._$s(6, "t0-0", _vm._s(_vm.profile.signature)))]
              ),
              _c("view", {
                staticClass: _vm._$s(7, "sc", "edit-hint"),
                attrs: { _i: 7 },
              }),
            ]
          ),
          _c(
            "view",
            {
              staticClass: _vm._$s(8, "sc", "stat-grid card"),
              attrs: { _i: 8 },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(9, "sc", "stat-item"),
                  attrs: { _i: 9 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(10, "sc", "stat-num"),
                      attrs: { _i: 10 },
                    },
                    [_vm._v(_vm._$s(10, "t0-0", _vm._s(_vm.stat.totalEarned)))]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(11, "sc", "stat-label"),
                    attrs: { _i: 11 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(12, "sc", "stat-item"),
                  attrs: { _i: 12 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(13, "sc", "stat-num"),
                      attrs: { _i: 13 },
                    },
                    [_vm._v(_vm._$s(13, "t0-0", _vm._s(_vm.checkinDays)))]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(14, "sc", "stat-label"),
                    attrs: { _i: 14 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(15, "sc", "stat-item"),
                  attrs: { _i: 15 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(16, "sc", "stat-num"),
                      attrs: { _i: 16 },
                    },
                    [_vm._v(_vm._$s(16, "t0-0", _vm._s(_vm.streak)))]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(17, "sc", "stat-label"),
                    attrs: { _i: 17 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(18, "sc", "stat-item"),
                  attrs: { _i: 18 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(19, "sc", "stat-num"),
                      attrs: { _i: 19 },
                    },
                    [_vm._v(_vm._$s(19, "t0-0", _vm._s(_vm.stat.redeemCount)))]
                  ),
                  _c("view", {
                    staticClass: _vm._$s(20, "sc", "stat-label"),
                    attrs: { _i: 20 },
                  }),
                ]
              ),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(21, "sc", "section"), attrs: { _i: 21 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(22, "sc", "section-head"),
                  attrs: { _i: 22 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(23, "sc", "section-title"),
                    attrs: { _i: 23 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(24, "sc", "theme-list card"),
                  attrs: { _i: 24 },
                },
                _vm._l(
                  _vm._$s(25, "f", { forItems: _vm.themes }),
                  function (item, $10, $20, $30) {
                    return _c(
                      "view",
                      {
                        key: _vm._$s(25, "f", { forIndex: $20, key: item.id }),
                        class: _vm._$s("25-" + $30, "c", [
                          "theme-item",
                          _vm.themeId === item.id ? "active" : "",
                        ]),
                        attrs: {
                          "data-id": _vm._$s("25-" + $30, "a-data-id", item.id),
                          _i: "25-" + $30,
                        },
                        on: { click: _vm.onSelectTheme },
                      },
                      [
                        _c("view", {
                          staticClass: _vm._$s("26-" + $30, "sc", "theme-dot"),
                          style: _vm._$s("26-" + $30, "s", {
                            background: item.primary,
                          }),
                          attrs: { _i: "26-" + $30 },
                        }),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "27-" + $30,
                              "sc",
                              "theme-name"
                            ),
                            attrs: { _i: "27-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s("27-" + $30, "t0-0", _vm._s(item.name))
                            ),
                          ]
                        ),
                        _vm._$s("28-" + $30, "i", _vm.themeId === item.id)
                          ? _c("view", {
                              staticClass: _vm._$s(
                                "28-" + $30,
                                "sc",
                                "theme-check"
                              ),
                              attrs: { _i: "28-" + $30 },
                            })
                          : _vm._e(),
                      ]
                    )
                  }
                ),
                0
              ),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(29, "sc", "section"), attrs: { _i: 29 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(30, "sc", "section-head"),
                  attrs: { _i: 30 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(31, "sc", "section-title"),
                    attrs: { _i: 31 },
                  }),
                  _c("view", {
                    staticClass: _vm._$s(32, "sc", "section-action"),
                    attrs: { _i: 32 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(33, "sc", "chart-card card"),
                  attrs: { _i: 33 },
                },
                _vm._l(
                  _vm._$s(34, "f", { forItems: _vm.dailyStats }),
                  function (item, $11, $21, $31) {
                    return _c(
                      "view",
                      {
                        key: _vm._$s(34, "f", {
                          forIndex: $21,
                          key: item.date,
                        }),
                        staticClass: _vm._$s("34-" + $31, "sc", "chart-col"),
                        attrs: { _i: "34-" + $31 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "35-" + $31,
                              "sc",
                              "chart-value"
                            ),
                            attrs: { _i: "35-" + $31 },
                          },
                          [
                            _vm._v(
                              _vm._$s("35-" + $31, "t0-0", _vm._s(item.earned))
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "36-" + $31,
                              "sc",
                              "chart-bar-wrap"
                            ),
                            attrs: { _i: "36-" + $31 },
                          },
                          [
                            _c("view", {
                              staticClass: _vm._$s(
                                "37-" + $31,
                                "sc",
                                "chart-bar"
                              ),
                              style: _vm._$s("37-" + $31, "s", {
                                height: item.barHeight + "rpx",
                              }),
                              attrs: { _i: "37-" + $31 },
                            }),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "38-" + $31,
                              "sc",
                              "chart-label"
                            ),
                            attrs: { _i: "38-" + $31 },
                          },
                          [
                            _vm._v(
                              _vm._$s("38-" + $31, "t0-0", _vm._s(item.label))
                            ),
                          ]
                        ),
                      ]
                    )
                  }
                ),
                0
              ),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(39, "sc", "section"), attrs: { _i: 39 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(40, "sc", "section-head"),
                  attrs: { _i: 40 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(41, "sc", "section-title"),
                    attrs: { _i: 41 },
                  }),
                  _c("view", {
                    staticClass: _vm._$s(42, "sc", "section-action"),
                    attrs: { _i: 42 },
                    on: { click: _vm.openBadgeList },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(43, "sc", "badge-grid card"),
                  attrs: { _i: 43 },
                },
                _vm._l(
                  _vm._$s(44, "f", { forItems: _vm.badges.slice(0, 6) }),
                  function (item, $12, $22, $32) {
                    return _c(
                      "view",
                      {
                        key: _vm._$s(44, "f", { forIndex: $22, key: item.id }),
                        class: _vm._$s("44-" + $32, "c", [
                          "badge-item",
                          item.unlocked ? "" : "locked",
                        ]),
                        attrs: { _i: "44-" + $32 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "45-" + $32,
                              "sc",
                              "badge-icon"
                            ),
                            attrs: { _i: "45-" + $32 },
                          },
                          [
                            _vm._v(
                              _vm._$s("45-" + $32, "t0-0", _vm._s(item.icon))
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "46-" + $32,
                              "sc",
                              "badge-name"
                            ),
                            attrs: { _i: "46-" + $32 },
                          },
                          [
                            _vm._v(
                              _vm._$s("46-" + $32, "t0-0", _vm._s(item.name))
                            ),
                          ]
                        ),
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(
                              "47-" + $32,
                              "sc",
                              "badge-desc"
                            ),
                            attrs: { _i: "47-" + $32 },
                          },
                          [
                            _vm._v(
                              _vm._$s("47-" + $32, "t0-0", _vm._s(item.desc))
                            ),
                          ]
                        ),
                      ]
                    )
                  }
                ),
                0
              ),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(48, "sc", "section"), attrs: { _i: 48 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(49, "sc", "section-head"),
                  attrs: { _i: 49 },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(50, "sc", "section-title"),
                    attrs: { _i: 50 },
                  }),
                  _c("view", {
                    staticClass: _vm._$s(51, "sc", "section-action"),
                    attrs: { _i: 51 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(52, "sc", "record-list card"),
                  attrs: { _i: 52 },
                },
                [
                  _vm._l(
                    _vm._$s(53, "f", { forItems: _vm.records }),
                    function (item, $13, $23, $33) {
                      return _c(
                        "view",
                        {
                          key: _vm._$s(53, "f", {
                            forIndex: $23,
                            key: item.id,
                          }),
                          staticClass: _vm._$s(
                            "53-" + $33,
                            "sc",
                            "record-item"
                          ),
                          attrs: { _i: "53-" + $33 },
                        },
                        [
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(
                                "54-" + $33,
                                "sc",
                                "record-icon"
                              ),
                              attrs: { _i: "54-" + $33 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  "54-" + $33,
                                  "t0-0",
                                  _vm._s(
                                    item.type === "checkin"
                                      ? item.makeup
                                        ? "🗓️"
                                        : "⭐"
                                      : item.type === "bonus"
                                      ? "🏆"
                                      : "🎁"
                                  )
                                )
                              ),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(
                                "55-" + $33,
                                "sc",
                                "record-main"
                              ),
                              attrs: { _i: "55-" + $33 },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    "56-" + $33,
                                    "sc",
                                    "record-title"
                                  ),
                                  attrs: { _i: "56-" + $33 },
                                },
                                [
                                  _vm._v(
                                    _vm._$s(
                                      "56-" + $33,
                                      "t0-0",
                                      _vm._s(item.title)
                                    )
                                  ),
                                ]
                              ),
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    "57-" + $33,
                                    "sc",
                                    "record-time"
                                  ),
                                  attrs: { _i: "57-" + $33 },
                                },
                                [
                                  _vm._v(
                                    _vm._$s(
                                      "57-" + $33,
                                      "t0-0",
                                      _vm._s(item.timeStr)
                                    )
                                  ),
                                ]
                              ),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              class: _vm._$s("58-" + $33, "c", [
                                "record-stars",
                                item.type === "redeem" ? "minus" : "",
                              ]),
                              attrs: { _i: "58-" + $33 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  "58-" + $33,
                                  "t0-0",
                                  _vm._s(item.type === "redeem" ? "-" : "+")
                                ) +
                                  _vm._$s(
                                    "58-" + $33,
                                    "t0-1",
                                    _vm._s(item.stars)
                                  )
                              ),
                            ]
                          ),
                          _vm._$s("59-" + $33, "i", _vm.canUndo(item))
                            ? _c("view", {
                                staticClass: _vm._$s(
                                  "59-" + $33,
                                  "sc",
                                  "undo-btn"
                                ),
                                attrs: {
                                  "data-id": _vm._$s(
                                    "59-" + $33,
                                    "a-data-id",
                                    item.id
                                  ),
                                  _i: "59-" + $33,
                                },
                                on: { click: _vm.onUndo },
                              })
                            : _vm._e(),
                        ]
                      )
                    }
                  ),
                  _vm._$s(60, "i", _vm.records.length === 0)
                    ? _c("view", {
                        staticClass: _vm._$s(60, "sc", "empty"),
                        attrs: { _i: 60 },
                      })
                    : _vm._e(),
                ],
                2
              ),
            ]
          ),
          _c("view", {
            staticClass: _vm._$s(61, "sc", "parent-entry"),
            attrs: { _i: 61 },
            on: { click: _vm.openParentPanel },
          }),
          _c("view", {
            staticClass: _vm._$s(62, "sc", "footer-tip"),
            attrs: { _i: 62 },
          }),
        ]
      ),
      _vm._$s(63, "i", _vm.showProfileForm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(63, "sc", "mask"),
              style: _vm._$s(63, "s", _vm.themeStyle),
              attrs: { _i: 63 },
              on: { click: _vm.closeProfileForm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(64, "sc", "modal"),
                  attrs: { _i: 64 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(65, "sc", "modal-title"),
                    attrs: { _i: 65 },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(66, "sc", "modal-body"),
                      attrs: { _i: 66 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(67, "sc", "form-row"),
                          attrs: { _i: 67 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(68, "sc", "form-label"),
                            attrs: { _i: 68 },
                          }),
                          _c("input", {
                            staticClass: _vm._$s(69, "sc", "form-input"),
                            attrs: {
                              value: _vm._$s(
                                69,
                                "a-value",
                                _vm.profileForm.name
                              ),
                              _i: 69,
                            },
                            on: { input: _vm.onNameInput },
                          }),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(70, "sc", "form-row"),
                          attrs: { _i: 70 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(71, "sc", "form-label"),
                            attrs: { _i: 71 },
                          }),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(72, "sc", "avatar-custom"),
                              attrs: { _i: 72 },
                            },
                            [
                              _vm._$s(73, "i", _vm.profileForm.avatarImage)
                                ? _c("image", {
                                    staticClass: _vm._$s(
                                      73,
                                      "sc",
                                      "avatar-custom-img"
                                    ),
                                    attrs: {
                                      src: _vm._$s(
                                        73,
                                        "a-src",
                                        _vm.profileForm.avatarImage
                                      ),
                                      _i: 73,
                                    },
                                  })
                                : _c(
                                    "view",
                                    {
                                      staticClass: _vm._$s(
                                        74,
                                        "sc",
                                        "avatar-custom-emoji"
                                      ),
                                      attrs: { _i: 74 },
                                    },
                                    [
                                      _vm._v(
                                        _vm._$s(
                                          74,
                                          "t0-0",
                                          _vm._s(_vm.profileForm.avatar)
                                        )
                                      ),
                                    ]
                                  ),
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    75,
                                    "sc",
                                    "avatar-custom-actions"
                                  ),
                                  attrs: { _i: 75 },
                                },
                                [
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      76,
                                      "sc",
                                      "avatar-upload-btn"
                                    ),
                                    attrs: { _i: 76 },
                                    on: { click: _vm.chooseAvatarImage },
                                  }),
                                  _vm._$s(77, "i", _vm.profileForm.avatarImage)
                                    ? _c("view", {
                                        staticClass: _vm._$s(
                                          77,
                                          "sc",
                                          "avatar-clear-btn"
                                        ),
                                        attrs: { _i: 77 },
                                        on: { click: _vm.clearAvatarImage },
                                      })
                                    : _vm._e(),
                                ]
                              ),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(78, "sc", "emoji-grid"),
                              attrs: { _i: 78 },
                            },
                            _vm._l(
                              _vm._$s(79, "f", { forItems: _vm.avatarOptions }),
                              function (item, $14, $24, $34) {
                                return _c(
                                  "view",
                                  {
                                    key: _vm._$s(79, "f", {
                                      forIndex: $24,
                                      key: item,
                                    }),
                                    class: _vm._$s("79-" + $34, "c", [
                                      "emoji-item",
                                      _vm.profileForm.avatar === item &&
                                      !_vm.profileForm.avatarImage
                                        ? "active"
                                        : "",
                                    ]),
                                    attrs: {
                                      "data-emoji": _vm._$s(
                                        "79-" + $34,
                                        "a-data-emoji",
                                        item
                                      ),
                                      _i: "79-" + $34,
                                    },
                                    on: { click: _vm.pickAvatar },
                                  },
                                  [
                                    _vm._v(
                                      _vm._$s("79-" + $34, "t0-0", _vm._s(item))
                                    ),
                                  ]
                                )
                              }
                            ),
                            0
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(80, "sc", "form-row"),
                          attrs: { _i: 80 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(81, "sc", "form-label"),
                            attrs: { _i: 81 },
                          }),
                          _c("input", {
                            staticClass: _vm._$s(82, "sc", "form-input"),
                            attrs: {
                              value: _vm._$s(
                                82,
                                "a-value",
                                _vm.profileForm.signature
                              ),
                              _i: 82,
                            },
                            on: { input: _vm.onSignatureInput },
                          }),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(83, "sc", "modal-actions"),
                      attrs: { _i: 83 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(84, "sc", "btn btn-ghost"),
                        attrs: { _i: 84 },
                        on: { click: _vm.closeProfileForm },
                      }),
                      _c("view", {
                        staticClass: _vm._$s(85, "sc", "btn btn-primary"),
                        attrs: { _i: 85 },
                        on: { click: _vm.saveProfile },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(86, "i", _vm.showBadgeList)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(86, "sc", "mask"),
              style: _vm._$s(86, "s", _vm.themeStyle),
              attrs: { _i: 86 },
              on: { click: _vm.closeBadgeList },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(87, "sc", "modal"),
                  attrs: { _i: 87 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(88, "sc", "modal-title"),
                      attrs: { _i: 88 },
                    },
                    [
                      _vm._v(
                        _vm._$s(88, "t0-0", _vm._s(_vm.unlockedBadgeCount)) +
                          _vm._$s(88, "t0-1", _vm._s(_vm.badges.length))
                      ),
                    ]
                  ),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(89, "sc", "modal-body"),
                      attrs: { _i: 89 },
                    },
                    _vm._l(
                      _vm._$s(90, "f", { forItems: _vm.badgeCategories }),
                      function (cat, $15, $25, $35) {
                        return _c(
                          "view",
                          {
                            key: _vm._$s(90, "f", { forIndex: $25, key: cat }),
                            staticClass: _vm._$s(
                              "90-" + $35,
                              "sc",
                              "badge-category"
                            ),
                            attrs: { _i: "90-" + $35 },
                          },
                          [
                            _c(
                              "view",
                              {
                                staticClass: _vm._$s(
                                  "91-" + $35,
                                  "sc",
                                  "badge-category-title"
                                ),
                                attrs: { _i: "91-" + $35 },
                              },
                              [
                                _vm._v(
                                  _vm._$s("91-" + $35, "t0-0", _vm._s(cat))
                                ),
                              ]
                            ),
                            _c(
                              "view",
                              {
                                staticClass: _vm._$s(
                                  "92-" + $35,
                                  "sc",
                                  "badge-grid card"
                                ),
                                attrs: { _i: "92-" + $35 },
                              },
                              _vm._l(
                                _vm._$s(93 + "-" + $35, "f", {
                                  forItems: _vm.badgesByCategory(cat),
                                }),
                                function (item, $16, $26, $36) {
                                  return _c(
                                    "view",
                                    {
                                      key: _vm._$s(93 + "-" + $35, "f", {
                                        forIndex: $26,
                                        key: item.id,
                                      }),
                                      class: _vm._$s(
                                        "93-" + $35 + "-" + $36,
                                        "c",
                                        [
                                          "badge-item",
                                          item.unlocked ? "" : "locked",
                                        ]
                                      ),
                                      attrs: { _i: "93-" + $35 + "-" + $36 },
                                    },
                                    [
                                      _c(
                                        "view",
                                        {
                                          staticClass: _vm._$s(
                                            "94-" + $35 + "-" + $36,
                                            "sc",
                                            "badge-icon"
                                          ),
                                          attrs: {
                                            _i: "94-" + $35 + "-" + $36,
                                          },
                                        },
                                        [
                                          _vm._v(
                                            _vm._$s(
                                              "94-" + $35 + "-" + $36,
                                              "t0-0",
                                              _vm._s(item.icon)
                                            )
                                          ),
                                        ]
                                      ),
                                      _c(
                                        "view",
                                        {
                                          staticClass: _vm._$s(
                                            "95-" + $35 + "-" + $36,
                                            "sc",
                                            "badge-name"
                                          ),
                                          attrs: {
                                            _i: "95-" + $35 + "-" + $36,
                                          },
                                        },
                                        [
                                          _vm._v(
                                            _vm._$s(
                                              "95-" + $35 + "-" + $36,
                                              "t0-0",
                                              _vm._s(item.name)
                                            )
                                          ),
                                        ]
                                      ),
                                      _c(
                                        "view",
                                        {
                                          staticClass: _vm._$s(
                                            "96-" + $35 + "-" + $36,
                                            "sc",
                                            "badge-desc"
                                          ),
                                          attrs: {
                                            _i: "96-" + $35 + "-" + $36,
                                          },
                                        },
                                        [
                                          _vm._v(
                                            _vm._$s(
                                              "96-" + $35 + "-" + $36,
                                              "t0-0",
                                              _vm._s(item.desc)
                                            )
                                          ),
                                        ]
                                      ),
                                      _vm._$s(
                                        "97-" + $35 + "-" + $36,
                                        "i",
                                        item.unlocked
                                      )
                                        ? _c("view", {
                                            staticClass: _vm._$s(
                                              "97-" + $35 + "-" + $36,
                                              "sc",
                                              "badge-status"
                                            ),
                                            attrs: {
                                              _i: "97-" + $35 + "-" + $36,
                                            },
                                          })
                                        : _vm._e(),
                                    ]
                                  )
                                }
                              ),
                              0
                            ),
                          ]
                        )
                      }
                    ),
                    0
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(98, "sc", "modal-actions"),
                      attrs: { _i: 98 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(99, "sc", "btn btn-ghost"),
                        attrs: { _i: 99 },
                        on: { click: _vm.closeBadgeList },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(100, "i", _vm.showParentPanel)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(100, "sc", "mask"),
              style: _vm._$s(100, "s", _vm.themeStyle),
              attrs: { _i: 100 },
              on: { click: _vm.closeParentPanel },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(101, "sc", "modal"),
                  attrs: { _i: 101 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(102, "sc", "modal-title"),
                    attrs: { _i: 102 },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(103, "sc", "modal-body"),
                      attrs: { _i: 103 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(104, "sc", "setting-list card"),
                          attrs: { _i: 104 },
                        },
                        [
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(105, "sc", "setting-item"),
                              attrs: { _i: 105 },
                              on: {
                                click: function ($event) {
                                  return _vm.onParentAction("reminder")
                                },
                              },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    106,
                                    "sc",
                                    "setting-main"
                                  ),
                                  attrs: { _i: 106 },
                                },
                                [
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      107,
                                      "sc",
                                      "setting-title"
                                    ),
                                    attrs: { _i: 107 },
                                  }),
                                  _c(
                                    "view",
                                    {
                                      staticClass: _vm._$s(
                                        108,
                                        "sc",
                                        "setting-sub"
                                      ),
                                      attrs: { _i: 108 },
                                    },
                                    [
                                      _vm._v(
                                        _vm._$s(
                                          108,
                                          "t0-0",
                                          _vm._s(_vm.reminderSummary)
                                        )
                                      ),
                                    ]
                                  ),
                                ]
                              ),
                              _c("view", {
                                staticClass: _vm._$s(
                                  109,
                                  "sc",
                                  "setting-arrow"
                                ),
                                attrs: { _i: 109 },
                              }),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(110, "sc", "setting-item"),
                              attrs: { _i: 110 },
                              on: {
                                click: function ($event) {
                                  return _vm.onParentAction("changePin")
                                },
                              },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    111,
                                    "sc",
                                    "setting-main"
                                  ),
                                  attrs: { _i: 111 },
                                },
                                [
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      112,
                                      "sc",
                                      "setting-title"
                                    ),
                                    attrs: { _i: 112 },
                                  }),
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      113,
                                      "sc",
                                      "setting-sub"
                                    ),
                                    attrs: { _i: 113 },
                                  }),
                                ]
                              ),
                              _c("view", {
                                staticClass: _vm._$s(
                                  114,
                                  "sc",
                                  "setting-arrow"
                                ),
                                attrs: { _i: 114 },
                              }),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(115, "sc", "setting-item"),
                              attrs: { _i: 115 },
                              on: {
                                click: function ($event) {
                                  return _vm.onParentAction("export")
                                },
                              },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    116,
                                    "sc",
                                    "setting-main"
                                  ),
                                  attrs: { _i: 116 },
                                },
                                [
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      117,
                                      "sc",
                                      "setting-title"
                                    ),
                                    attrs: { _i: 117 },
                                  }),
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      118,
                                      "sc",
                                      "setting-sub"
                                    ),
                                    attrs: { _i: 118 },
                                  }),
                                ]
                              ),
                              _c("view", {
                                staticClass: _vm._$s(
                                  119,
                                  "sc",
                                  "setting-arrow"
                                ),
                                attrs: { _i: 119 },
                              }),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(120, "sc", "setting-item"),
                              attrs: { _i: 120 },
                              on: {
                                click: function ($event) {
                                  return _vm.onParentAction("import")
                                },
                              },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    121,
                                    "sc",
                                    "setting-main"
                                  ),
                                  attrs: { _i: 121 },
                                },
                                [
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      122,
                                      "sc",
                                      "setting-title"
                                    ),
                                    attrs: { _i: 122 },
                                  }),
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      123,
                                      "sc",
                                      "setting-sub"
                                    ),
                                    attrs: { _i: 123 },
                                  }),
                                ]
                              ),
                              _c("view", {
                                staticClass: _vm._$s(
                                  124,
                                  "sc",
                                  "setting-arrow"
                                ),
                                attrs: { _i: 124 },
                              }),
                            ]
                          ),
                          _c(
                            "view",
                            {
                              staticClass: _vm._$s(
                                125,
                                "sc",
                                "setting-item danger"
                              ),
                              attrs: { _i: 125 },
                              on: {
                                click: function ($event) {
                                  return _vm.onParentAction("reset")
                                },
                              },
                            },
                            [
                              _c(
                                "view",
                                {
                                  staticClass: _vm._$s(
                                    126,
                                    "sc",
                                    "setting-main"
                                  ),
                                  attrs: { _i: 126 },
                                },
                                [
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      127,
                                      "sc",
                                      "setting-title"
                                    ),
                                    attrs: { _i: 127 },
                                  }),
                                  _c("view", {
                                    staticClass: _vm._$s(
                                      128,
                                      "sc",
                                      "setting-sub"
                                    ),
                                    attrs: { _i: 128 },
                                  }),
                                ]
                              ),
                              _c("view", {
                                staticClass: _vm._$s(
                                  129,
                                  "sc",
                                  "setting-arrow"
                                ),
                                attrs: { _i: 129 },
                              }),
                            ]
                          ),
                        ]
                      ),
                      _c("view", {
                        staticClass: _vm._$s(130, "sc", "parent-panel-tip"),
                        attrs: { _i: 130 },
                      }),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(131, "sc", "modal-actions"),
                      attrs: { _i: 131 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(132, "sc", "btn btn-ghost"),
                        attrs: { _i: 132 },
                        on: { click: _vm.closeParentPanel },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(133, "i", _vm.showReminderForm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(133, "sc", "mask"),
              style: _vm._$s(133, "s", _vm.themeStyle),
              attrs: { _i: 133 },
              on: { click: _vm.closeReminderForm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(134, "sc", "modal reminder-modal"),
                  attrs: { _i: 134 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(135, "sc", "modal-title"),
                    attrs: { _i: 135 },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(136, "sc", "modal-body"),
                      attrs: { _i: 136 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(
                            137,
                            "sc",
                            "form-row reminder-switch-row"
                          ),
                          attrs: { _i: 137 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(
                              138,
                              "sc",
                              "form-label reminder-switch-label"
                            ),
                            attrs: { _i: 138 },
                          }),
                          _c("switch", {
                            attrs: {
                              checked: _vm._$s(
                                139,
                                "a-checked",
                                _vm.reminderForm.enabled
                              ),
                              color: _vm._$s(139, "a-color", _vm.primaryColor),
                              _i: 139,
                            },
                            on: { change: _vm.onReminderSwitch },
                          }),
                        ]
                      ),
                      _c("view", {
                        staticClass: _vm._$s(140, "sc", "import-warn"),
                        attrs: { _i: 140 },
                      }),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(141, "sc", "modal-actions"),
                      attrs: { _i: 141 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(142, "sc", "btn btn-ghost"),
                        attrs: { _i: 142 },
                        on: { click: _vm.closeReminderForm },
                      }),
                      _c("view", {
                        staticClass: _vm._$s(143, "sc", "btn btn-primary"),
                        attrs: { _i: 143 },
                        on: { click: _vm.saveReminderForm },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(144, "i", _vm.showImportForm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(144, "sc", "mask"),
              style: _vm._$s(144, "s", _vm.themeStyle),
              attrs: { _i: 144 },
              on: { click: _vm.closeImportForm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(145, "sc", "modal"),
                  attrs: { _i: 145 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c("view", {
                    staticClass: _vm._$s(146, "sc", "modal-title"),
                    attrs: { _i: 146 },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: _vm._$s(147, "sc", "modal-body"),
                      attrs: { _i: 147 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(148, "sc", "form-row"),
                          attrs: { _i: 148 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(149, "sc", "form-label"),
                            attrs: { _i: 149 },
                          }),
                          _c("textarea", {
                            staticClass: _vm._$s(150, "sc", "import-input"),
                            attrs: {
                              value: _vm._$s(150, "a-value", _vm.importText),
                              _i: 150,
                            },
                            on: { input: _vm.onImportInput },
                          }),
                        ]
                      ),
                      _vm._$s(151, "i", _vm.importError)
                        ? _c(
                            "view",
                            {
                              staticClass: _vm._$s(151, "sc", "import-error"),
                              attrs: { _i: 151 },
                            },
                            [
                              _vm._v(
                                _vm._$s(151, "t0-0", _vm._s(_vm.importError))
                              ),
                            ]
                          )
                        : _vm._e(),
                      _vm._$s(152, "i", _vm.canPickFile())
                        ? _c("view", {
                            staticClass: _vm._$s(152, "sc", "pick-file-btn"),
                            attrs: { _i: 152 },
                            on: { click: _vm.pickBackupFile },
                          })
                        : _vm._e(),
                      _c("view", {
                        staticClass: _vm._$s(153, "sc", "import-warn"),
                        attrs: { _i: 153 },
                      }),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(154, "sc", "modal-actions"),
                      attrs: { _i: 154 },
                    },
                    [
                      _c("view", {
                        staticClass: _vm._$s(155, "sc", "btn btn-ghost"),
                        attrs: { _i: 155 },
                        on: { click: _vm.closeImportForm },
                      }),
                      _c("view", {
                        staticClass: _vm._$s(156, "sc", "btn btn-primary"),
                        attrs: { _i: 156 },
                        on: { click: _vm.doImport },
                      }),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _vm._$s(157, "i", _vm.showConfirm)
        ? _c(
            "view",
            {
              staticClass: _vm._$s(157, "sc", "mask center"),
              style: _vm._$s(157, "s", _vm.themeStyle),
              attrs: { _i: 157 },
              on: { click: _vm.cancelConfirm },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(158, "sc", "confirm-modal"),
                  attrs: { _i: 158 },
                  on: {
                    click: function ($event) {
                      $event.stopPropagation()
                      return _vm.noop($event)
                    },
                  },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(159, "sc", "confirm-head"),
                      attrs: { _i: 159 },
                    },
                    [
                      _vm._$s(160, "i", _vm.confirmInfo.emoji)
                        ? _c(
                            "view",
                            {
                              staticClass: _vm._$s(160, "sc", "confirm-emoji"),
                              attrs: { _i: 160 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  160,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.emoji)
                                )
                              ),
                            ]
                          )
                        : _vm._e(),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(161, "sc", "confirm-title"),
                          attrs: { _i: 161 },
                        },
                        [
                          _vm._v(
                            _vm._$s(161, "t0-0", _vm._s(_vm.confirmInfo.title))
                          ),
                        ]
                      ),
                    ]
                  ),
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(162, "sc", "confirm-body"),
                      attrs: { _i: 162 },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(163, "sc", "confirm-content"),
                          attrs: { _i: 163 },
                        },
                        [
                          _vm._v(
                            _vm._$s(
                              163,
                              "t0-0",
                              _vm._s(_vm.confirmInfo.content)
                            )
                          ),
                        ]
                      ),
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s(164, "sc", "modal-actions"),
                          attrs: { _i: 164 },
                        },
                        [
                          _c("view", {
                            staticClass: _vm._$s(165, "sc", "btn btn-ghost"),
                            attrs: { _i: 165 },
                            on: { click: _vm.cancelConfirm },
                          }),
                          _c(
                            "view",
                            {
                              class: _vm._$s(166, "c", [
                                "btn",
                                _vm.confirmInfo.danger
                                  ? "btn-danger"
                                  : "btn-primary",
                              ]),
                              attrs: { _i: 166 },
                              on: { click: _vm.confirmAction },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  166,
                                  "t0-0",
                                  _vm._s(_vm.confirmInfo.confirmText)
                                )
                              ),
                            ]
                          ),
                        ]
                      ),
                    ]
                  ),
                ]
              ),
            ]
          )
        : _vm._e(),
      _c("parent-gate", {
        ref: "gate",
        attrs: {
          visible: _vm.gateVisible,
          themeStyle: _vm.themeStyle,
          _i: 167,
        },
        on: { "update:visible": _vm.onGateVisible, changed: _vm.refresh },
      }),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 35 */
/*!****************************************************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/profile/profile.vue?vue&type=script&lang=js&mpType=page ***!
  \****************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./profile.vue?vue&type=script&lang=js&mpType=page */ 36);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_profile_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQTZyQixDQUFnQix3dEJBQUcsRUFBQyIsImZpbGUiOiIzNS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9wcm9maWxlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiOyBleHBvcnQgZGVmYXVsdCBtb2Q7IGV4cG9ydCAqIGZyb20gXCItIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxiYWJlbC1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHdlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXJcXFxcaW5kZXguanM/P3JlZi0tNy0xIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHdlYnBhY2stdW5pLWFwcC1sb2FkZXJcXFxcdXNpbmctY29tcG9uZW50cy5qcyFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxpbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vcHJvZmlsZS52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///35\n");

/***/ }),
/* 36 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages/profile/profile.vue?vue&type=script&lang=js&mpType=page ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _store = _interopRequireDefault(__webpack_require__(/*! @/utils/store */ 15));\nvar _theme = _interopRequireDefault(__webpack_require__(/*! @/utils/theme */ 19));\nvar _themeMixin = _interopRequireDefault(__webpack_require__(/*! @/utils/theme-mixin */ 21));\nvar _parentGate = _interopRequireDefault(__webpack_require__(/*! @/components/parent-gate/parent-gate.vue */ 10));\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n\nfunction pad2(n) {\n  return n < 10 ? '0' + n : '' + n;\n}\nfunction dateStamp() {\n  var d = new Date();\n  return '' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());\n}\nfunction todayKey() {\n  var d = new Date();\n  var m = d.getMonth() + 1;\n  var day = d.getDate();\n  return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);\n}\nvar _default = {\n  components: {\n    ParentGate: _parentGate.default\n  },\n  mixins: [_themeMixin.default],\n  data: function data() {\n    return {\n      gateVisible: false,\n      themeId: 'orange',\n      themes: _theme.default.getThemes(),\n      stars: 0,\n      stat: {\n        totalEarned: 0,\n        redeemCount: 0\n      },\n      checkinDays: 0,\n      streak: 0,\n      records: [],\n      profile: {\n        name: '',\n        avatar: '',\n        avatarImage: '',\n        signature: ''\n      },\n      badges: [],\n      badgeCategories: _store.default.getBadgeCategories(),\n      unlockedBadgeCount: 0,\n      showBadgeList: false,\n      primaryColor: _theme.default.getTheme().primary,\n      showReminderForm: false,\n      reminderForm: {\n        enabled: true\n      },\n      reminderSummary: '已开启',\n      showProfileForm: false,\n      showParentPanel: false,\n      showImportForm: false,\n      importText: '',\n      importError: '',\n      showConfirm: false,\n      confirmInfo: {\n        title: '',\n        content: '',\n        confirmText: '确定',\n        danger: false\n      },\n      profileForm: {\n        name: '',\n        avatar: '',\n        avatarImage: '',\n        signature: ''\n      },\n      avatarOptions: ['🧒', '👦', '👧', '🦸', '🧑‍🎓', '🐻', '🐼', '🦊', '🐯', '🦁', '🐸', '🐨'],\n      dailyStats: []\n    };\n  },\n  onShow: function onShow() {\n    this.refresh();\n  },\n  methods: {\n    refresh: function refresh() {\n      this.themeStyle = _theme.default.getThemeStyle();\n      _theme.default.applySystemTheme();\n      this.themeId = _theme.default.getTheme().id;\n      var stat = _store.default.getStat();\n      this.stars = _store.default.getStars();\n      this.stat = stat;\n      this.checkinDays = stat.dates.length;\n      this.streak = _store.default.calcStreak();\n      this.records = _store.default.getRecords().slice(0, 60);\n      this.profile = _store.default.getProfile();\n      this.badges = _store.default.calcBadges();\n      var unlocked = 0;\n      this.badges.forEach(function (b) {\n        if (b.unlocked) unlocked++;\n      });\n      this.unlockedBadgeCount = unlocked;\n      this.primaryColor = _theme.default.getTheme().primary;\n      var rem = _store.default.getReminder();\n      this.reminderSummary = rem.enabled ? '已开启' : '已关闭';\n      var stats = _store.default.getDailyStats(7);\n      var max = 0;\n      stats.forEach(function (s) {\n        if (s.earned > max) max = s.earned;\n      });\n      var today = todayKey();\n      stats.forEach(function (s) {\n        s.barHeight = Math.round(s.earned / (max || 1) * 150) + 6;\n        s.label = s.date === today ? '今天' : s.date.slice(5).replace('-', '/');\n      });\n      this.dailyStats = stats;\n    },\n    onSelectTheme: function onSelectTheme(e) {\n      var id = e.currentTarget.dataset.id;\n      var t = _theme.default.applyTheme(id);\n      this.themeId = t.id;\n      this.themeStyle = _theme.default.getThemeStyle(t);\n      this.primaryColor = t.primary;\n      uni.showToast({\n        title: '已切换「' + t.name + '」',\n        icon: 'none'\n      });\n    },\n    editProfile: function editProfile() {\n      this.profileForm = {\n        name: this.profile.name,\n        avatar: this.profile.avatar,\n        avatarImage: this.profile.avatarImage || '',\n        signature: this.profile.signature\n      };\n      this.showProfileForm = true;\n    },\n    closeProfileForm: function closeProfileForm() {\n      this.showProfileForm = false;\n    },\n    noop: function noop() {},\n    onNameInput: function onNameInput(e) {\n      this.profileForm.name = e.detail.value;\n    },\n    onSignatureInput: function onSignatureInput(e) {\n      this.profileForm.signature = e.detail.value;\n    },\n    pickAvatar: function pickAvatar(e) {\n      this.profileForm.avatar = e.currentTarget.dataset.emoji;\n      this.profileForm.avatarImage = '';\n    },\n    chooseAvatarImage: function chooseAvatarImage() {\n      var self = this;\n      uni.chooseImage({\n        count: 1,\n        sizeType: ['compressed'],\n        sourceType: ['album', 'camera'],\n        success: function success(res) {\n          var src = res.tempFilePaths[0];\n          uni.compressImage({\n            src: src,\n            quality: 70,\n            success: function success(compressed) {\n              self.saveAvatarFile(compressed.tempFilePath || src);\n            },\n            fail: function fail() {\n              self.saveAvatarFile(src);\n            }\n          });\n        }\n      });\n    },\n    saveAvatarFile: function saveAvatarFile(src) {\n      var self = this;\n      var oldPath = this.profileForm.avatarImage;\n      uni.saveFile({\n        tempFilePath: src,\n        success: function success(res) {\n          self.profileForm.avatarImage = res.savedFilePath;\n          if (oldPath && oldPath !== res.savedFilePath) {\n            uni.removeSavedFile({\n              filePath: oldPath,\n              fail: function fail() {}\n            });\n          }\n        },\n        fail: function fail() {\n          uni.showToast({\n            title: '图片保存失败',\n            icon: 'none'\n          });\n        }\n      });\n    },\n    clearAvatarImage: function clearAvatarImage() {\n      this.profileForm.avatarImage = '';\n    },\n    saveProfile: function saveProfile() {\n      var name = String(this.profileForm.name || '').trim();\n      if (!name) {\n        uni.showToast({\n          title: '请输入昵称',\n          icon: 'none'\n        });\n        return;\n      }\n      _store.default.saveProfile({\n        name: name,\n        avatar: this.profileForm.avatar,\n        avatarImage: this.profileForm.avatarImage || '',\n        signature: String(this.profileForm.signature || '').trim()\n      });\n      this.showProfileForm = false;\n      this.refresh();\n      uni.showToast({\n        title: '已保存',\n        icon: 'success'\n      });\n    },\n    openConfirm: function openConfirm(info, action) {\n      this._confirmAction = action;\n      this.confirmInfo = info;\n      this.showConfirm = true;\n    },\n    cancelConfirm: function cancelConfirm() {\n      this.showConfirm = false;\n    },\n    confirmAction: function confirmAction() {\n      this.showConfirm = false;\n      if (this._confirmAction) this._confirmAction();\n    },\n    canUndo: function canUndo(item) {\n      return _store.default.canUndo(item);\n    },\n    onUndo: function onUndo(e) {\n      var _this = this;\n      var id = e.currentTarget.dataset.id;\n      this.openConfirm({\n        title: '撤销记录',\n        content: '撤销后将回退本次星星变动，确定吗？',\n        confirmText: '撤销'\n      }, function () {\n        var res = _store.default.undoRecord(id);\n        uni.showToast({\n          title: res.ok ? '已撤销' : res.msg,\n          icon: 'none'\n        });\n        _this.refresh();\n      });\n    },\n    onGateVisible: function onGateVisible(visible) {\n      this.gateVisible = visible;\n    },\n    openBadgeList: function openBadgeList() {\n      this.showBadgeList = true;\n    },\n    closeBadgeList: function closeBadgeList() {\n      this.showBadgeList = false;\n    },\n    badgesByCategory: function badgesByCategory(cat) {\n      return this.badges.filter(function (b) {\n        return b.category === cat;\n      });\n    },\n    openParentPanel: function openParentPanel() {\n      this.showParentPanel = true;\n    },\n    closeParentPanel: function closeParentPanel() {\n      this.showParentPanel = false;\n    },\n    onParentAction: function onParentAction(action) {\n      this.showParentPanel = false;\n      if (action === 'reminder') this.openReminderForm();else if (action === 'changePin') this.onChangePin();else if (action === 'export') this.onExport();else if (action === 'import') this.onImport();else if (action === 'reset') this.onReset();\n    },\n    openReminderForm: function openReminderForm() {\n      this.reminderForm = {\n        enabled: _store.default.getReminder().enabled\n      };\n      this.showReminderForm = true;\n    },\n    closeReminderForm: function closeReminderForm() {\n      this.showReminderForm = false;\n    },\n    onReminderSwitch: function onReminderSwitch(e) {\n      this.reminderForm.enabled = e.detail.value;\n    },\n    saveReminderForm: function saveReminderForm() {\n      _store.default.saveReminder({\n        enabled: this.reminderForm.enabled,\n        lastNotifyDate: ''\n      });\n      this.showReminderForm = false;\n      this.refresh();\n      uni.showToast({\n        title: this.reminderForm.enabled ? '提醒已开启' : '提醒已关闭',\n        icon: 'none'\n      });\n    },\n    onChangePin: function onChangePin() {\n      var _this2 = this;\n      this.$refs.gate.request(function () {\n        _this2.$refs.gate.setupPin();\n      });\n    },\n    onExport: function onExport() {\n      var _this3 = this;\n      this.$refs.gate.request(function () {\n        var json = JSON.stringify(_store.default.exportData());\n        _this3.exportBackup(json);\n      });\n    },\n    exportBackup: function exportBackup(json) {\n      var self = this;\n      var fs = uni.getFileSystemManager && uni.getFileSystemManager();\n      var base = uni.env && uni.env.USER_DATA_PATH;\n      if (fs && base) {\n        var filePath = base + '/starcheck-backup-' + dateStamp() + '.json';\n        fs.writeFile({\n          filePath: filePath,\n          data: json,\n          encoding: 'utf8',\n          success: function success() {\n            if (uni.shareWithSystem) {\n              uni.shareWithSystem({\n                filePath: filePath,\n                fail: function fail() {\n                  self.copyBackup(json);\n                }\n              });\n            } else {\n              self.copyBackup(json);\n            }\n          },\n          fail: function fail() {\n            self.copyBackup(json);\n          }\n        });\n      } else {\n        this.copyBackup(json);\n      }\n    },\n    copyBackup: function copyBackup(json) {\n      uni.setClipboardData({\n        data: json,\n        success: function success() {\n          uni.showToast({\n            title: '备份已复制到剪贴板，请粘贴保存',\n            icon: 'none',\n            duration: 2500\n          });\n        },\n        fail: function fail() {\n          uni.showToast({\n            title: '备份生成失败',\n            icon: 'none'\n          });\n        }\n      });\n    },\n    onImport: function onImport() {\n      var _this4 = this;\n      this.$refs.gate.request(function () {\n        _this4.importText = '';\n        _this4.importError = '';\n        _this4.showImportForm = true;\n      });\n    },\n    closeImportForm: function closeImportForm() {\n      this.showImportForm = false;\n    },\n    onImportInput: function onImportInput(e) {\n      this.importText = e.detail.value;\n      this.importError = '';\n    },\n    canPickFile: function canPickFile() {\n      return !!(uni.chooseFile && uni.getFileSystemManager);\n    },\n    pickBackupFile: function pickBackupFile() {\n      var self = this;\n      uni.chooseFile({\n        count: 1,\n        type: 'file',\n        extension: ['.json'],\n        success: function success(res) {\n          var path = res.tempFilePaths && res.tempFilePaths[0];\n          if (!path) return;\n          uni.getFileSystemManager().readFile({\n            filePath: path,\n            encoding: 'utf8',\n            success: function success(fileRes) {\n              self.importText = fileRes.data;\n              self.importError = '';\n            },\n            fail: function fail() {\n              uni.showToast({\n                title: '读取备份文件失败',\n                icon: 'none'\n              });\n            }\n          });\n        }\n      });\n    },\n    doImport: function doImport() {\n      var text = String(this.importText || '').trim();\n      if (!text) {\n        this.importError = '请先粘贴或选择备份内容';\n        return;\n      }\n      var res = _store.default.importData(text);\n      if (!res.ok) {\n        this.importError = res.msg;\n        return;\n      }\n      this.showImportForm = false;\n      this.refresh();\n      uni.showToast({\n        title: '备份已恢复',\n        icon: 'success'\n      });\n    },\n    onReset: function onReset() {\n      var _this5 = this;\n      this.$refs.gate.request(function () {\n        _this5.openConfirm({\n          title: '重置数据',\n          content: '将清空所有任务、奖励、星星和记录，恢复初始状态，确定吗？',\n          confirmText: '重置',\n          danger: true\n        }, function () {\n          _store.default.resetAll();\n          _this5.refresh();\n          uni.showToast({\n            title: '已重置',\n            icon: 'success'\n          });\n        });\n      });\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvcHJvZmlsZS9wcm9maWxlLnZ1ZSJdLCJuYW1lcyI6WyJwYWQyIiwibiIsImRhdGVTdGFtcCIsImQiLCJEYXRlIiwiZ2V0RnVsbFllYXIiLCJnZXRNb250aCIsImdldERhdGUiLCJ0b2RheUtleSIsIm0iLCJkYXkiLCJjb21wb25lbnRzIiwiUGFyZW50R2F0ZSIsIm1peGlucyIsInRoZW1lTWl4aW4iLCJkYXRhIiwiZ2F0ZVZpc2libGUiLCJ0aGVtZUlkIiwidGhlbWVzIiwidGhlbWUiLCJnZXRUaGVtZXMiLCJzdGFycyIsInN0YXQiLCJ0b3RhbEVhcm5lZCIsInJlZGVlbUNvdW50IiwiY2hlY2tpbkRheXMiLCJzdHJlYWsiLCJyZWNvcmRzIiwicHJvZmlsZSIsIm5hbWUiLCJhdmF0YXIiLCJhdmF0YXJJbWFnZSIsInNpZ25hdHVyZSIsImJhZGdlcyIsImJhZGdlQ2F0ZWdvcmllcyIsInN0b3JlIiwiZ2V0QmFkZ2VDYXRlZ29yaWVzIiwidW5sb2NrZWRCYWRnZUNvdW50Iiwic2hvd0JhZGdlTGlzdCIsInByaW1hcnlDb2xvciIsImdldFRoZW1lIiwicHJpbWFyeSIsInNob3dSZW1pbmRlckZvcm0iLCJyZW1pbmRlckZvcm0iLCJlbmFibGVkIiwicmVtaW5kZXJTdW1tYXJ5Iiwic2hvd1Byb2ZpbGVGb3JtIiwic2hvd1BhcmVudFBhbmVsIiwic2hvd0ltcG9ydEZvcm0iLCJpbXBvcnRUZXh0IiwiaW1wb3J0RXJyb3IiLCJzaG93Q29uZmlybSIsImNvbmZpcm1JbmZvIiwidGl0bGUiLCJjb250ZW50IiwiY29uZmlybVRleHQiLCJkYW5nZXIiLCJwcm9maWxlRm9ybSIsImF2YXRhck9wdGlvbnMiLCJkYWlseVN0YXRzIiwib25TaG93IiwicmVmcmVzaCIsIm1ldGhvZHMiLCJ0aGVtZVN0eWxlIiwiZ2V0VGhlbWVTdHlsZSIsImFwcGx5U3lzdGVtVGhlbWUiLCJpZCIsImdldFN0YXQiLCJnZXRTdGFycyIsImRhdGVzIiwibGVuZ3RoIiwiY2FsY1N0cmVhayIsImdldFJlY29yZHMiLCJzbGljZSIsImdldFByb2ZpbGUiLCJjYWxjQmFkZ2VzIiwidW5sb2NrZWQiLCJmb3JFYWNoIiwiYiIsInJlbSIsImdldFJlbWluZGVyIiwic3RhdHMiLCJnZXREYWlseVN0YXRzIiwibWF4IiwicyIsImVhcm5lZCIsInRvZGF5IiwiYmFySGVpZ2h0IiwiTWF0aCIsInJvdW5kIiwibGFiZWwiLCJkYXRlIiwicmVwbGFjZSIsIm9uU2VsZWN0VGhlbWUiLCJlIiwiY3VycmVudFRhcmdldCIsImRhdGFzZXQiLCJ0IiwiYXBwbHlUaGVtZSIsInVuaSIsInNob3dUb2FzdCIsImljb24iLCJlZGl0UHJvZmlsZSIsImNsb3NlUHJvZmlsZUZvcm0iLCJub29wIiwib25OYW1lSW5wdXQiLCJkZXRhaWwiLCJ2YWx1ZSIsIm9uU2lnbmF0dXJlSW5wdXQiLCJwaWNrQXZhdGFyIiwiZW1vamkiLCJjaG9vc2VBdmF0YXJJbWFnZSIsInNlbGYiLCJjaG9vc2VJbWFnZSIsImNvdW50Iiwic2l6ZVR5cGUiLCJzb3VyY2VUeXBlIiwic3VjY2VzcyIsInJlcyIsInNyYyIsInRlbXBGaWxlUGF0aHMiLCJjb21wcmVzc0ltYWdlIiwicXVhbGl0eSIsImNvbXByZXNzZWQiLCJzYXZlQXZhdGFyRmlsZSIsInRlbXBGaWxlUGF0aCIsImZhaWwiLCJvbGRQYXRoIiwic2F2ZUZpbGUiLCJzYXZlZEZpbGVQYXRoIiwicmVtb3ZlU2F2ZWRGaWxlIiwiZmlsZVBhdGgiLCJjbGVhckF2YXRhckltYWdlIiwic2F2ZVByb2ZpbGUiLCJTdHJpbmciLCJ0cmltIiwib3BlbkNvbmZpcm0iLCJpbmZvIiwiYWN0aW9uIiwiX2NvbmZpcm1BY3Rpb24iLCJjYW5jZWxDb25maXJtIiwiY29uZmlybUFjdGlvbiIsImNhblVuZG8iLCJpdGVtIiwib25VbmRvIiwidW5kb1JlY29yZCIsIm9rIiwibXNnIiwib25HYXRlVmlzaWJsZSIsInZpc2libGUiLCJvcGVuQmFkZ2VMaXN0IiwiY2xvc2VCYWRnZUxpc3QiLCJiYWRnZXNCeUNhdGVnb3J5IiwiY2F0IiwiZmlsdGVyIiwiY2F0ZWdvcnkiLCJvcGVuUGFyZW50UGFuZWwiLCJjbG9zZVBhcmVudFBhbmVsIiwib25QYXJlbnRBY3Rpb24iLCJvcGVuUmVtaW5kZXJGb3JtIiwib25DaGFuZ2VQaW4iLCJvbkV4cG9ydCIsIm9uSW1wb3J0Iiwib25SZXNldCIsImNsb3NlUmVtaW5kZXJGb3JtIiwib25SZW1pbmRlclN3aXRjaCIsInNhdmVSZW1pbmRlckZvcm0iLCJzYXZlUmVtaW5kZXIiLCJsYXN0Tm90aWZ5RGF0ZSIsIiRyZWZzIiwiZ2F0ZSIsInJlcXVlc3QiLCJzZXR1cFBpbiIsImpzb24iLCJKU09OIiwic3RyaW5naWZ5IiwiZXhwb3J0RGF0YSIsImV4cG9ydEJhY2t1cCIsImZzIiwiZ2V0RmlsZVN5c3RlbU1hbmFnZXIiLCJiYXNlIiwiZW52IiwiVVNFUl9EQVRBX1BBVEgiLCJ3cml0ZUZpbGUiLCJlbmNvZGluZyIsInNoYXJlV2l0aFN5c3RlbSIsImNvcHlCYWNrdXAiLCJzZXRDbGlwYm9hcmREYXRhIiwiZHVyYXRpb24iLCJjbG9zZUltcG9ydEZvcm0iLCJvbkltcG9ydElucHV0IiwiY2FuUGlja0ZpbGUiLCJjaG9vc2VGaWxlIiwicGlja0JhY2t1cEZpbGUiLCJ0eXBlIiwiZXh0ZW5zaW9uIiwicGF0aCIsInJlYWRGaWxlIiwiZmlsZVJlcyIsImRvSW1wb3J0IiwidGV4dCIsImltcG9ydERhdGEiLCJyZXNldEFsbCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQStRQTtBQUNBO0FBQ0E7QUFDQTtBQWxSQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNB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QUNGLENBQUM7QUFBQSIsImZpbGUiOiIzNi5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cblxuaW1wb3J0IHN0b3JlIGZyb20gJ0AvdXRpbHMvc3RvcmUnXG5pbXBvcnQgdGhlbWUgZnJvbSAnQC91dGlscy90aGVtZSdcbmltcG9ydCB0aGVtZU1peGluIGZyb20gJ0AvdXRpbHMvdGhlbWUtbWl4aW4nXG5pbXBvcnQgUGFyZW50R2F0ZSBmcm9tICdAL2NvbXBvbmVudHMvcGFyZW50LWdhdGUvcGFyZW50LWdhdGUudnVlJ1xuXG5mdW5jdGlvbiBwYWQyKG4pIHtcbiAgcmV0dXJuIG4gPCAxMCA/ICcwJyArIG4gOiAnJyArIG5cbn1cblxuZnVuY3Rpb24gZGF0ZVN0YW1wKCkge1xuICBjb25zdCBkID0gbmV3IERhdGUoKVxuICByZXR1cm4gJycgKyBkLmdldEZ1bGxZZWFyKCkgKyBwYWQyKGQuZ2V0TW9udGgoKSArIDEpICsgcGFkMihkLmdldERhdGUoKSlcbn1cblxuZnVuY3Rpb24gdG9kYXlLZXkoKSB7XG4gIGNvbnN0IGQgPSBuZXcgRGF0ZSgpXG4gIGNvbnN0IG0gPSBkLmdldE1vbnRoKCkgKyAxXG4gIGNvbnN0IGRheSA9IGQuZ2V0RGF0ZSgpXG4gIHJldHVybiBkLmdldEZ1bGxZZWFyKCkgKyAnLScgKyAobSA8IDEwID8gJzAnICsgbSA6IG0pICsgJy0nICsgKGRheSA8IDEwID8gJzAnICsgZGF5IDogZGF5KVxufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGNvbXBvbmVudHM6IHsgUGFyZW50R2F0ZSB9LFxuICBtaXhpbnM6IFt0aGVtZU1peGluXSxcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgZ2F0ZVZpc2libGU6IGZhbHNlLFxuICAgICAgdGhlbWVJZDogJ29yYW5nZScsXG4gICAgICB0aGVtZXM6IHRoZW1lLmdldFRoZW1lcygpLFxuICAgICAgc3RhcnM6IDAsXG4gICAgICBzdGF0OiB7IHRvdGFsRWFybmVkOiAwLCByZWRlZW1Db3VudDogMCB9LFxuICAgICAgY2hlY2tpbkRheXM6IDAsXG4gICAgICBzdHJlYWs6IDAsXG4gICAgICByZWNvcmRzOiBbXSxcbiAgICAgIHByb2ZpbGU6IHsgbmFtZTogJycsIGF2YXRhcjogJycsIGF2YXRhckltYWdlOiAnJywgc2lnbmF0dXJlOiAnJyB9LFxuICAgICAgYmFkZ2VzOiBbXSxcbiAgICAgIGJhZGdlQ2F0ZWdvcmllczogc3RvcmUuZ2V0QmFkZ2VDYXRlZ29yaWVzKCksXG4gICAgICB1bmxvY2tlZEJhZGdlQ291bnQ6IDAsXG4gICAgICBzaG93QmFkZ2VMaXN0OiBmYWxzZSxcbiAgICAgIHByaW1hcnlDb2xvcjogdGhlbWUuZ2V0VGhlbWUoKS5wcmltYXJ5LFxuICAgICAgc2hvd1JlbWluZGVyRm9ybTogZmFsc2UsXG4gICAgICByZW1pbmRlckZvcm06IHsgZW5hYmxlZDogdHJ1ZSB9LFxuICAgICAgcmVtaW5kZXJTdW1tYXJ5OiAn5bey5byA5ZCvJyxcbiAgICAgIHNob3dQcm9maWxlRm9ybTogZmFsc2UsXG4gICAgICBzaG93UGFyZW50UGFuZWw6IGZhbHNlLFxuICAgICAgc2hvd0ltcG9ydEZvcm06IGZhbHNlLFxuICAgICAgaW1wb3J0VGV4dDogJycsXG4gICAgICBpbXBvcnRFcnJvcjogJycsXG4gICAgICBzaG93Q29uZmlybTogZmFsc2UsXG4gICAgICBjb25maXJtSW5mbzogeyB0aXRsZTogJycsIGNvbnRlbnQ6ICcnLCBjb25maXJtVGV4dDogJ+ehruWumicsIGRhbmdlcjogZmFsc2UgfSxcbiAgICAgIHByb2ZpbGVGb3JtOiB7IG5hbWU6ICcnLCBhdmF0YXI6ICcnLCBhdmF0YXJJbWFnZTogJycsIHNpZ25hdHVyZTogJycgfSxcbiAgICAgIGF2YXRhck9wdGlvbnM6IFsn8J+nkicsICfwn5GmJywgJ/CfkacnLCAn8J+muCcsICfwn6eR4oCN8J+OkycsICfwn5C7JywgJ/CfkLwnLCAn8J+miicsICfwn5CvJywgJ/CfpoEnLCAn8J+QuCcsICfwn5CoJ10sXG4gICAgICBkYWlseVN0YXRzOiBbXVxuICAgIH1cbiAgfSxcbiAgb25TaG93KCkge1xuICAgIHRoaXMucmVmcmVzaCgpXG4gIH0sXG4gIG1ldGhvZHM6IHtcbiAgICByZWZyZXNoKCkge1xuICAgICAgdGhpcy50aGVtZVN0eWxlID0gdGhlbWUuZ2V0VGhlbWVTdHlsZSgpXG4gICAgICB0aGVtZS5hcHBseVN5c3RlbVRoZW1lKClcbiAgICAgIHRoaXMudGhlbWVJZCA9IHRoZW1lLmdldFRoZW1lKCkuaWRcbiAgICAgIGNvbnN0IHN0YXQgPSBzdG9yZS5nZXRTdGF0KClcbiAgICAgIHRoaXMuc3RhcnMgPSBzdG9yZS5nZXRTdGFycygpXG4gICAgICB0aGlzLnN0YXQgPSBzdGF0XG4gICAgICB0aGlzLmNoZWNraW5EYXlzID0gc3RhdC5kYXRlcy5sZW5ndGhcbiAgICAgIHRoaXMuc3RyZWFrID0gc3RvcmUuY2FsY1N0cmVhaygpXG4gICAgICB0aGlzLnJlY29yZHMgPSBzdG9yZS5nZXRSZWNvcmRzKCkuc2xpY2UoMCwgNjApXG4gICAgICB0aGlzLnByb2ZpbGUgPSBzdG9yZS5nZXRQcm9maWxlKClcbiAgICAgIHRoaXMuYmFkZ2VzID0gc3RvcmUuY2FsY0JhZGdlcygpXG4gICAgICBsZXQgdW5sb2NrZWQgPSAwXG4gICAgICB0aGlzLmJhZGdlcy5mb3JFYWNoKGZ1bmN0aW9uIChiKSB7XG4gICAgICAgIGlmIChiLnVubG9ja2VkKSB1bmxvY2tlZCsrXG4gICAgICB9KVxuICAgICAgdGhpcy51bmxvY2tlZEJhZGdlQ291bnQgPSB1bmxvY2tlZFxuICAgICAgdGhpcy5wcmltYXJ5Q29sb3IgPSB0aGVtZS5nZXRUaGVtZSgpLnByaW1hcnlcbiAgICAgIGNvbnN0IHJlbSA9IHN0b3JlLmdldFJlbWluZGVyKClcbiAgICAgIHRoaXMucmVtaW5kZXJTdW1tYXJ5ID0gcmVtLmVuYWJsZWQgPyAn5bey5byA5ZCvJyA6ICflt7LlhbPpl60nXG5cbiAgICAgIGNvbnN0IHN0YXRzID0gc3RvcmUuZ2V0RGFpbHlTdGF0cyg3KVxuICAgICAgbGV0IG1heCA9IDBcbiAgICAgIHN0YXRzLmZvckVhY2goZnVuY3Rpb24gKHMpIHtcbiAgICAgICAgaWYgKHMuZWFybmVkID4gbWF4KSBtYXggPSBzLmVhcm5lZFxuICAgICAgfSlcbiAgICAgIGNvbnN0IHRvZGF5ID0gdG9kYXlLZXkoKVxuICAgICAgc3RhdHMuZm9yRWFjaChmdW5jdGlvbiAocykge1xuICAgICAgICBzLmJhckhlaWdodCA9IE1hdGgucm91bmQoKHMuZWFybmVkIC8gKG1heCB8fCAxKSkgKiAxNTApICsgNlxuICAgICAgICBzLmxhYmVsID0gcy5kYXRlID09PSB0b2RheSA/ICfku4rlpKknIDogcy5kYXRlLnNsaWNlKDUpLnJlcGxhY2UoJy0nLCAnLycpXG4gICAgICB9KVxuICAgICAgdGhpcy5kYWlseVN0YXRzID0gc3RhdHNcbiAgICB9LFxuICAgIG9uU2VsZWN0VGhlbWUoZSkge1xuICAgICAgY29uc3QgaWQgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pZFxuICAgICAgY29uc3QgdCA9IHRoZW1lLmFwcGx5VGhlbWUoaWQpXG4gICAgICB0aGlzLnRoZW1lSWQgPSB0LmlkXG4gICAgICB0aGlzLnRoZW1lU3R5bGUgPSB0aGVtZS5nZXRUaGVtZVN0eWxlKHQpXG4gICAgICB0aGlzLnByaW1hcnlDb2xvciA9IHQucHJpbWFyeVxuICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5bey5YiH5o2i44CMJyArIHQubmFtZSArICfjgI0nLCBpY29uOiAnbm9uZScgfSlcbiAgICB9LFxuICAgIGVkaXRQcm9maWxlKCkge1xuICAgICAgdGhpcy5wcm9maWxlRm9ybSA9IHtcbiAgICAgICAgbmFtZTogdGhpcy5wcm9maWxlLm5hbWUsXG4gICAgICAgIGF2YXRhcjogdGhpcy5wcm9maWxlLmF2YXRhcixcbiAgICAgICAgYXZhdGFySW1hZ2U6IHRoaXMucHJvZmlsZS5hdmF0YXJJbWFnZSB8fCAnJyxcbiAgICAgICAgc2lnbmF0dXJlOiB0aGlzLnByb2ZpbGUuc2lnbmF0dXJlXG4gICAgICB9XG4gICAgICB0aGlzLnNob3dQcm9maWxlRm9ybSA9IHRydWVcbiAgICB9LFxuICAgIGNsb3NlUHJvZmlsZUZvcm0oKSB7XG4gICAgICB0aGlzLnNob3dQcm9maWxlRm9ybSA9IGZhbHNlXG4gICAgfSxcbiAgICBub29wKCkge30sXG4gICAgb25OYW1lSW5wdXQoZSkge1xuICAgICAgdGhpcy5wcm9maWxlRm9ybS5uYW1lID0gZS5kZXRhaWwudmFsdWVcbiAgICB9LFxuICAgIG9uU2lnbmF0dXJlSW5wdXQoZSkge1xuICAgICAgdGhpcy5wcm9maWxlRm9ybS5zaWduYXR1cmUgPSBlLmRldGFpbC52YWx1ZVxuICAgIH0sXG4gICAgcGlja0F2YXRhcihlKSB7XG4gICAgICB0aGlzLnByb2ZpbGVGb3JtLmF2YXRhciA9IGUuY3VycmVudFRhcmdldC5kYXRhc2V0LmVtb2ppXG4gICAgICB0aGlzLnByb2ZpbGVGb3JtLmF2YXRhckltYWdlID0gJydcbiAgICB9LFxuICAgIGNob29zZUF2YXRhckltYWdlKCkge1xuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIHVuaS5jaG9vc2VJbWFnZSh7XG4gICAgICAgIGNvdW50OiAxLFxuICAgICAgICBzaXplVHlwZTogWydjb21wcmVzc2VkJ10sXG4gICAgICAgIHNvdXJjZVR5cGU6IFsnYWxidW0nLCAnY2FtZXJhJ10sXG4gICAgICAgIHN1Y2Nlc3MocmVzKSB7XG4gICAgICAgICAgY29uc3Qgc3JjID0gcmVzLnRlbXBGaWxlUGF0aHNbMF1cbiAgICAgICAgICB1bmkuY29tcHJlc3NJbWFnZSh7XG4gICAgICAgICAgICBzcmM6IHNyYyxcbiAgICAgICAgICAgIHF1YWxpdHk6IDcwLFxuICAgICAgICAgICAgc3VjY2Vzcyhjb21wcmVzc2VkKSB7XG4gICAgICAgICAgICAgIHNlbGYuc2F2ZUF2YXRhckZpbGUoY29tcHJlc3NlZC50ZW1wRmlsZVBhdGggfHwgc3JjKVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGZhaWwoKSB7XG4gICAgICAgICAgICAgIHNlbGYuc2F2ZUF2YXRhckZpbGUoc3JjKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSxcbiAgICBzYXZlQXZhdGFyRmlsZShzcmMpIHtcbiAgICAgIGNvbnN0IHNlbGYgPSB0aGlzXG4gICAgICBjb25zdCBvbGRQYXRoID0gdGhpcy5wcm9maWxlRm9ybS5hdmF0YXJJbWFnZVxuICAgICAgdW5pLnNhdmVGaWxlKHtcbiAgICAgICAgdGVtcEZpbGVQYXRoOiBzcmMsXG4gICAgICAgIHN1Y2Nlc3MocmVzKSB7XG4gICAgICAgICAgc2VsZi5wcm9maWxlRm9ybS5hdmF0YXJJbWFnZSA9IHJlcy5zYXZlZEZpbGVQYXRoXG4gICAgICAgICAgaWYgKG9sZFBhdGggJiYgb2xkUGF0aCAhPT0gcmVzLnNhdmVkRmlsZVBhdGgpIHtcbiAgICAgICAgICAgIHVuaS5yZW1vdmVTYXZlZEZpbGUoeyBmaWxlUGF0aDogb2xkUGF0aCwgZmFpbCgpIHt9IH0pXG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBmYWlsKCkge1xuICAgICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+WbvueJh+S/neWtmOWksei0pScsIGljb246ICdub25lJyB9KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH0sXG4gICAgY2xlYXJBdmF0YXJJbWFnZSgpIHtcbiAgICAgIHRoaXMucHJvZmlsZUZvcm0uYXZhdGFySW1hZ2UgPSAnJ1xuICAgIH0sXG4gICAgc2F2ZVByb2ZpbGUoKSB7XG4gICAgICBjb25zdCBuYW1lID0gU3RyaW5nKHRoaXMucHJvZmlsZUZvcm0ubmFtZSB8fCAnJykudHJpbSgpXG4gICAgICBpZiAoIW5hbWUpIHtcbiAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn6K+36L6T5YWl5pi156ewJywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgc3RvcmUuc2F2ZVByb2ZpbGUoe1xuICAgICAgICBuYW1lOiBuYW1lLFxuICAgICAgICBhdmF0YXI6IHRoaXMucHJvZmlsZUZvcm0uYXZhdGFyLFxuICAgICAgICBhdmF0YXJJbWFnZTogdGhpcy5wcm9maWxlRm9ybS5hdmF0YXJJbWFnZSB8fCAnJyxcbiAgICAgICAgc2lnbmF0dXJlOiBTdHJpbmcodGhpcy5wcm9maWxlRm9ybS5zaWduYXR1cmUgfHwgJycpLnRyaW0oKVxuICAgICAgfSlcbiAgICAgIHRoaXMuc2hvd1Byb2ZpbGVGb3JtID0gZmFsc2VcbiAgICAgIHRoaXMucmVmcmVzaCgpXG4gICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICflt7Lkv53lrZgnLCBpY29uOiAnc3VjY2VzcycgfSlcbiAgICB9LFxuICAgIG9wZW5Db25maXJtKGluZm8sIGFjdGlvbikge1xuICAgICAgdGhpcy5fY29uZmlybUFjdGlvbiA9IGFjdGlvblxuICAgICAgdGhpcy5jb25maXJtSW5mbyA9IGluZm9cbiAgICAgIHRoaXMuc2hvd0NvbmZpcm0gPSB0cnVlXG4gICAgfSxcbiAgICBjYW5jZWxDb25maXJtKCkge1xuICAgICAgdGhpcy5zaG93Q29uZmlybSA9IGZhbHNlXG4gICAgfSxcbiAgICBjb25maXJtQWN0aW9uKCkge1xuICAgICAgdGhpcy5zaG93Q29uZmlybSA9IGZhbHNlXG4gICAgICBpZiAodGhpcy5fY29uZmlybUFjdGlvbikgdGhpcy5fY29uZmlybUFjdGlvbigpXG4gICAgfSxcbiAgICBjYW5VbmRvKGl0ZW0pIHtcbiAgICAgIHJldHVybiBzdG9yZS5jYW5VbmRvKGl0ZW0pXG4gICAgfSxcbiAgICBvblVuZG8oZSkge1xuICAgICAgY29uc3QgaWQgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pZFxuICAgICAgdGhpcy5vcGVuQ29uZmlybSh7XG4gICAgICAgIHRpdGxlOiAn5pKk6ZSA6K6w5b2VJyxcbiAgICAgICAgY29udGVudDogJ+aSpOmUgOWQjuWwhuWbnumAgOacrOasoeaYn+aYn+WPmOWKqO+8jOehruWumuWQl++8nycsXG4gICAgICAgIGNvbmZpcm1UZXh0OiAn5pKk6ZSAJ1xuICAgICAgfSwgKCkgPT4ge1xuICAgICAgICBjb25zdCByZXMgPSBzdG9yZS51bmRvUmVjb3JkKGlkKVxuICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6IHJlcy5vayA/ICflt7LmkqTplIAnIDogcmVzLm1zZywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIHRoaXMucmVmcmVzaCgpXG4gICAgICB9KVxuICAgIH0sXG4gICAgb25HYXRlVmlzaWJsZSh2aXNpYmxlKSB7XG4gICAgICB0aGlzLmdhdGVWaXNpYmxlID0gdmlzaWJsZVxuICAgIH0sXG4gICAgb3BlbkJhZGdlTGlzdCgpIHtcbiAgICAgIHRoaXMuc2hvd0JhZGdlTGlzdCA9IHRydWVcbiAgICB9LFxuICAgIGNsb3NlQmFkZ2VMaXN0KCkge1xuICAgICAgdGhpcy5zaG93QmFkZ2VMaXN0ID0gZmFsc2VcbiAgICB9LFxuICAgIGJhZGdlc0J5Q2F0ZWdvcnkoY2F0KSB7XG4gICAgICByZXR1cm4gdGhpcy5iYWRnZXMuZmlsdGVyKGZ1bmN0aW9uIChiKSB7XG4gICAgICAgIHJldHVybiBiLmNhdGVnb3J5ID09PSBjYXRcbiAgICAgIH0pXG4gICAgfSxcbiAgICBvcGVuUGFyZW50UGFuZWwoKSB7XG4gICAgICB0aGlzLnNob3dQYXJlbnRQYW5lbCA9IHRydWVcbiAgICB9LFxuICAgIGNsb3NlUGFyZW50UGFuZWwoKSB7XG4gICAgICB0aGlzLnNob3dQYXJlbnRQYW5lbCA9IGZhbHNlXG4gICAgfSxcbiAgICBvblBhcmVudEFjdGlvbihhY3Rpb24pIHtcbiAgICAgIHRoaXMuc2hvd1BhcmVudFBhbmVsID0gZmFsc2VcbiAgICAgIGlmIChhY3Rpb24gPT09ICdyZW1pbmRlcicpIHRoaXMub3BlblJlbWluZGVyRm9ybSgpXG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdjaGFuZ2VQaW4nKSB0aGlzLm9uQ2hhbmdlUGluKClcbiAgICAgIGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2V4cG9ydCcpIHRoaXMub25FeHBvcnQoKVxuICAgICAgZWxzZSBpZiAoYWN0aW9uID09PSAnaW1wb3J0JykgdGhpcy5vbkltcG9ydCgpXG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdyZXNldCcpIHRoaXMub25SZXNldCgpXG4gICAgfSxcbiAgICBvcGVuUmVtaW5kZXJGb3JtKCkge1xuICAgICAgdGhpcy5yZW1pbmRlckZvcm0gPSB7IGVuYWJsZWQ6IHN0b3JlLmdldFJlbWluZGVyKCkuZW5hYmxlZCB9XG4gICAgICB0aGlzLnNob3dSZW1pbmRlckZvcm0gPSB0cnVlXG4gICAgfSxcbiAgICBjbG9zZVJlbWluZGVyRm9ybSgpIHtcbiAgICAgIHRoaXMuc2hvd1JlbWluZGVyRm9ybSA9IGZhbHNlXG4gICAgfSxcbiAgICBvblJlbWluZGVyU3dpdGNoKGUpIHtcbiAgICAgIHRoaXMucmVtaW5kZXJGb3JtLmVuYWJsZWQgPSBlLmRldGFpbC52YWx1ZVxuICAgIH0sXG4gICAgc2F2ZVJlbWluZGVyRm9ybSgpIHtcbiAgICAgIHN0b3JlLnNhdmVSZW1pbmRlcih7XG4gICAgICAgIGVuYWJsZWQ6IHRoaXMucmVtaW5kZXJGb3JtLmVuYWJsZWQsXG4gICAgICAgIGxhc3ROb3RpZnlEYXRlOiAnJ1xuICAgICAgfSlcbiAgICAgIHRoaXMuc2hvd1JlbWluZGVyRm9ybSA9IGZhbHNlXG4gICAgICB0aGlzLnJlZnJlc2goKVxuICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiB0aGlzLnJlbWluZGVyRm9ybS5lbmFibGVkID8gJ+aPkOmGkuW3suW8gOWQrycgOiAn5o+Q6YaS5bey5YWz6ZetJywgaWNvbjogJ25vbmUnIH0pXG4gICAgfSxcbiAgICBvbkNoYW5nZVBpbigpIHtcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy4kcmVmcy5nYXRlLnNldHVwUGluKClcbiAgICAgIH0pXG4gICAgfSxcbiAgICBvbkV4cG9ydCgpIHtcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgY29uc3QganNvbiA9IEpTT04uc3RyaW5naWZ5KHN0b3JlLmV4cG9ydERhdGEoKSlcbiAgICAgICAgdGhpcy5leHBvcnRCYWNrdXAoanNvbilcbiAgICAgIH0pXG4gICAgfSxcbiAgICBleHBvcnRCYWNrdXAoanNvbikge1xuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIGNvbnN0IGZzID0gdW5pLmdldEZpbGVTeXN0ZW1NYW5hZ2VyICYmIHVuaS5nZXRGaWxlU3lzdGVtTWFuYWdlcigpXG4gICAgICBjb25zdCBiYXNlID0gdW5pLmVudiAmJiB1bmkuZW52LlVTRVJfREFUQV9QQVRIXG4gICAgICBpZiAoZnMgJiYgYmFzZSkge1xuICAgICAgICBjb25zdCBmaWxlUGF0aCA9IGJhc2UgKyAnL3N0YXJjaGVjay1iYWNrdXAtJyArIGRhdGVTdGFtcCgpICsgJy5qc29uJ1xuICAgICAgICBmcy53cml0ZUZpbGUoe1xuICAgICAgICAgIGZpbGVQYXRoOiBmaWxlUGF0aCxcbiAgICAgICAgICBkYXRhOiBqc29uLFxuICAgICAgICAgIGVuY29kaW5nOiAndXRmOCcsXG4gICAgICAgICAgc3VjY2VzcygpIHtcbiAgICAgICAgICAgIGlmICh1bmkuc2hhcmVXaXRoU3lzdGVtKSB7XG4gICAgICAgICAgICAgIHVuaS5zaGFyZVdpdGhTeXN0ZW0oe1xuICAgICAgICAgICAgICAgIGZpbGVQYXRoOiBmaWxlUGF0aCxcbiAgICAgICAgICAgICAgICBmYWlsKCkgeyBzZWxmLmNvcHlCYWNrdXAoanNvbikgfVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc2VsZi5jb3B5QmFja3VwKGpzb24pXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBmYWlsKCkgeyBzZWxmLmNvcHlCYWNrdXAoanNvbikgfVxuICAgICAgICB9KVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jb3B5QmFja3VwKGpzb24pXG4gICAgICB9XG4gICAgfSxcbiAgICBjb3B5QmFja3VwKGpzb24pIHtcbiAgICAgIHVuaS5zZXRDbGlwYm9hcmREYXRhKHtcbiAgICAgICAgZGF0YToganNvbixcbiAgICAgICAgc3VjY2VzcygpIHtcbiAgICAgICAgICB1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICflpIfku73lt7LlpI3liLbliLDliarotLTmnb/vvIzor7fnspjotLTkv53lrZgnLCBpY29uOiAnbm9uZScsIGR1cmF0aW9uOiAyNTAwIH0pXG4gICAgICAgIH0sXG4gICAgICAgIGZhaWwoKSB7XG4gICAgICAgICAgdW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5aSH5Lu955Sf5oiQ5aSx6LSlJywgaWNvbjogJ25vbmUnIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSxcbiAgICBvbkltcG9ydCgpIHtcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy5pbXBvcnRUZXh0ID0gJydcbiAgICAgICAgdGhpcy5pbXBvcnRFcnJvciA9ICcnXG4gICAgICAgIHRoaXMuc2hvd0ltcG9ydEZvcm0gPSB0cnVlXG4gICAgICB9KVxuICAgIH0sXG4gICAgY2xvc2VJbXBvcnRGb3JtKCkge1xuICAgICAgdGhpcy5zaG93SW1wb3J0Rm9ybSA9IGZhbHNlXG4gICAgfSxcbiAgICBvbkltcG9ydElucHV0KGUpIHtcbiAgICAgIHRoaXMuaW1wb3J0VGV4dCA9IGUuZGV0YWlsLnZhbHVlXG4gICAgICB0aGlzLmltcG9ydEVycm9yID0gJydcbiAgICB9LFxuICAgIGNhblBpY2tGaWxlKCkge1xuICAgICAgcmV0dXJuICEhKHVuaS5jaG9vc2VGaWxlICYmIHVuaS5nZXRGaWxlU3lzdGVtTWFuYWdlcilcbiAgICB9LFxuICAgIHBpY2tCYWNrdXBGaWxlKCkge1xuICAgICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICAgIHVuaS5jaG9vc2VGaWxlKHtcbiAgICAgICAgY291bnQ6IDEsXG4gICAgICAgIHR5cGU6ICdmaWxlJyxcbiAgICAgICAgZXh0ZW5zaW9uOiBbJy5qc29uJ10sXG4gICAgICAgIHN1Y2Nlc3MocmVzKSB7XG4gICAgICAgICAgY29uc3QgcGF0aCA9IHJlcy50ZW1wRmlsZVBhdGhzICYmIHJlcy50ZW1wRmlsZVBhdGhzWzBdXG4gICAgICAgICAgaWYgKCFwYXRoKSByZXR1cm5cbiAgICAgICAgICB1bmkuZ2V0RmlsZVN5c3RlbU1hbmFnZXIoKS5yZWFkRmlsZSh7XG4gICAgICAgICAgICBmaWxlUGF0aDogcGF0aCxcbiAgICAgICAgICAgIGVuY29kaW5nOiAndXRmOCcsXG4gICAgICAgICAgICBzdWNjZXNzKGZpbGVSZXMpIHtcbiAgICAgICAgICAgICAgc2VsZi5pbXBvcnRUZXh0ID0gZmlsZVJlcy5kYXRhXG4gICAgICAgICAgICAgIHNlbGYuaW1wb3J0RXJyb3IgPSAnJ1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGZhaWwoKSB7XG4gICAgICAgICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+ivu+WPluWkh+S7veaWh+S7tuWksei0pScsIGljb246ICdub25lJyB9KVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSxcbiAgICBkb0ltcG9ydCgpIHtcbiAgICAgIGNvbnN0IHRleHQgPSBTdHJpbmcodGhpcy5pbXBvcnRUZXh0IHx8ICcnKS50cmltKClcbiAgICAgIGlmICghdGV4dCkge1xuICAgICAgICB0aGlzLmltcG9ydEVycm9yID0gJ+ivt+WFiOeymOi0tOaIlumAieaLqeWkh+S7veWGheWuuSdcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICBjb25zdCByZXMgPSBzdG9yZS5pbXBvcnREYXRhKHRleHQpXG4gICAgICBpZiAoIXJlcy5vaykge1xuICAgICAgICB0aGlzLmltcG9ydEVycm9yID0gcmVzLm1zZ1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIHRoaXMuc2hvd0ltcG9ydEZvcm0gPSBmYWxzZVxuICAgICAgdGhpcy5yZWZyZXNoKClcbiAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+Wkh+S7veW3suaBouWkjScsIGljb246ICdzdWNjZXNzJyB9KVxuICAgIH0sXG4gICAgb25SZXNldCgpIHtcbiAgICAgIHRoaXMuJHJlZnMuZ2F0ZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgdGhpcy5vcGVuQ29uZmlybSh7XG4gICAgICAgICAgdGl0bGU6ICfph43nva7mlbDmja4nLFxuICAgICAgICAgIGNvbnRlbnQ6ICflsIbmuIXnqbrmiYDmnInku7vliqHjgIHlpZblirHjgIHmmJ/mmJ/lkozorrDlvZXvvIzmgaLlpI3liJ3lp4vnirbmgIHvvIznoa7lrprlkJfvvJ8nLFxuICAgICAgICAgIGNvbmZpcm1UZXh0OiAn6YeN572uJyxcbiAgICAgICAgICBkYW5nZXI6IHRydWVcbiAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgIHN0b3JlLnJlc2V0QWxsKClcbiAgICAgICAgICB0aGlzLnJlZnJlc2goKVxuICAgICAgICAgIHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+W3sumHjee9ricsIGljb246ICdzdWNjZXNzJyB9KVxuICAgICAgICB9KVxuICAgICAgfSlcbiAgICB9XG4gIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///36\n");

/***/ }),
/* 37 */
/*!********************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-stat/dist/uni-stat-public.es.js ***!
  \********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(global) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.__resetInstall = __resetInstall;
exports.__resetStatApp = __resetStatApp;
exports.getStatApp = getStatApp;
exports.installPublicStat = installPublicStat;
var _slicedToArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ 39));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ 45));
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ 46));
var _assertThisInitialized2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/assertThisInitialized */ 47));
var _inherits2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/inherits */ 48));
var _possibleConstructorReturn2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/possibleConstructorReturn */ 50));
var _getPrototypeOf2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/getPrototypeOf */ 51));
var _wrapNativeSuper2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/wrapNativeSuper */ 52));
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 56));
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 2));
var _toConsumableArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ 58));
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 4));
var _PLATFORM_MAP;
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = (0, _getPrototypeOf2.default)(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = (0, _getPrototypeOf2.default)(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return (0, _possibleConstructorReturn2.default)(this, result); }; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e2) { throw _e2; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e3) { didErr = true; err = _e3; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }
/**
 * 事件类型与会话创建类型常量。
 *
 * 与私有版 / 文档 `uni统计上报参数.md` 的兼容关系：
 *   - 上行参数文档明确：`lt` 仅取 `1 / 3 / 11 / 21 / 31 / 41`，**没有** `lt=0`。
 *   - 历史架构文档（03-公有版架构设计.md §3.2）曾设计 `lt=0` 作为"客户端 session 边界"事件，
 *     但与服务端入库口径不一致（会话日志 = lt=1），已**整体移除**：
 *     新会话直接发一条 lt=1，会话字段（`sid / cst / fvts / lvts / tvc`）随 lt=1 上行。
 *   - 因此 `LT` 不再包含 `Session`；删除 lt=0 不影响老接收端。
 */
/**
 * Log Type（事件类型）。统一在此声明，禁止其他模块裸写字符串。
 *
 * 注：`lt=41`（uni-app x 原生崩溃日志）暂未在公有版实现，详见 `docs/暂未实现字段说明.md`。
 */
var LT = {
  Launch: '1',
  Hide: '3',
  Page: '11',
  Event: '21',
  Error: '31',
  Push: '101'
};
/**
 * Create Session Type / Session Create Type（同义）。
 *
 * - `1` 冷启动：进程刚起，第一次创建会话。
 * - `2` 后台超时：从后台返回前台，间隔 >= `backgroundTimeoutSec`（秒）。
 * - `3` 前台无操作超时：在前台一段时间无任何 page/event 触达。
 *
 * 公有版预留 `0` 给"未触发新会话"的零值；不要用 0 覆写 storage，仅作为内部哨兵。
 */
var CST = {
  ColdLaunch: 1,
  BackgroundTimeout: 2,
  PageInactiveTimeout: 3
};
/**
 * 入口页标记。
 *
 * `iey` / `ppiey` 上行字段以 `0/1` 形式表达布尔，与私有版数字风格保持一致。
 */
var IEY = {
  No: 0,
  Yes: 1
};
/**
 * 把任意输入归一化为 `IEYValue`。
 *
 * 用于 `domain/entry` 在拼装字段时统一布尔→0/1。`true / 1 / '1'` 均视为 Yes。
 */
function toIey(input) {
  if (input === true || input === 1 || input === '1') return IEY.Yes;
  return IEY.No;
}

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */

function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}
typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * 安全工具集：序列化、try 包裹、指数退避重试。
 *
 * 修复缺陷：
 *   - #1 `_retry` 未初始化导致重试链路 NaN（公有版直接以参数显式传 `times`）。
 *   - #7 取值反向（私有版 `if (data.length > MAX_LENGTH)` 误判）。
 *   - #8 循环引用导致 `JSON.stringify` 抛错（用 WeakSet replacer 兜底）。
 */
var DEFAULT_MAX_LENGTH = 4096;
var TRUNCATED_SUFFIX = '…[truncated]';
/**
 * 序列化任意值为字符串：支持循环引用与最大长度截断。
 *
 * @param value 待序列化的值。`undefined` 返回 ''；string 直接返回（仍参与截断）。
 * @param max   字符串最大长度，默认 4096；超长会截断并附 `…[truncated]`。
 */
function safeStringify(value) {
  var max = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEFAULT_MAX_LENGTH;
  var _a;
  if (value === undefined) return '';
  var raw;
  if (typeof value === 'string') {
    raw = value;
  } else {
    var seen = new WeakSet();
    try {
      raw = (_a = JSON.stringify(value, function (_key, val) {
        if ((0, _typeof2.default)(val) === 'object' && val !== null) {
          if (seen.has(val)) return '[Circular]';
          seen.add(val);
        }
        if (typeof val === 'bigint') return val.toString();
        if (typeof val === 'function') return "[Function ".concat(val.name || 'anonymous', "]");
        return val;
      })) !== null && _a !== void 0 ? _a : '';
    } catch (e) {
      raw = "[Unserializable: ".concat(e.message, "]");
    }
  }
  if (raw.length > max) {
    return raw.slice(0, Math.max(0, max - TRUNCATED_SUFFIX.length)) + TRUNCATED_SUFFIX;
  }
  return raw;
}
/**
 * 包裹同步函数，捕获任何抛出，返回 fallback。
 *
 * 不打印 console（由调用方按需 `logger.warn`）；保持纯函数风格便于热路径使用。
 */
function tryRun(fn, fallback) {
  try {
    return fn();
  } catch (_a) {
    return fallback;
  }
}
/**
 * 指数退避重试：失败时按 `baseDelayMs * 2^(n-1)` 等待后重试，全部失败抛出最后一个错误。
 *
 * @example
 *   await withRetry(() => fetch(url), { times: 3, baseDelayMs: 200 })
 *   // 第 1 次失败 → wait 200ms；第 2 次失败 → wait 400ms；第 3 次失败 → throw
 */
function withRetry(fn, opts) {
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee() {
    var _a, total, sleep, lastErr, attempt;
    return _regenerator.default.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            total = Math.max(1, Math.floor(opts.times));
            sleep = (_a = opts.sleep) !== null && _a !== void 0 ? _a : defaultSleep;
            attempt = 1;
          case 3:
            if (!(attempt <= total)) {
              _context.next = 20;
              break;
            }
            _context.prev = 4;
            _context.next = 7;
            return fn();
          case 7:
            return _context.abrupt("return", _context.sent);
          case 10:
            _context.prev = 10;
            _context.t0 = _context["catch"](4);
            lastErr = _context.t0;
            if (!(attempt >= total)) {
              _context.next = 15;
              break;
            }
            return _context.abrupt("break", 20);
          case 15:
            _context.next = 17;
            return sleep(opts.baseDelayMs * Math.pow(2, attempt - 1));
          case 17:
            attempt++;
            _context.next = 3;
            break;
          case 20:
            throw lastErr;
          case 21:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, null, [[4, 10]]);
  }));
}
function defaultSleep(ms) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, ms);
  });
}

/**
 * 解析 uni-app 运行时根对象 `uni`。
 *
 * - H5 / App：常见为 `globalThis.uni`。
 * - 微信小程序等：多为 Vite/rollup 向**当前模块**注入的标识符 `uni`，
 *   **未必**同步挂到 `globalThis`；仅读 `globalThis.uni` 会导致
 *   `bindLifecycle` / `uni.request` / storage 等全部静默失败。
 * - 支付宝等旧版小程序：**无 `globalThis` 标识符**，须用 `getGlobalObject()` 兜底。
 * - H5 发行摇树：`pages.json.js` 会先把 `window.uni = {}` 占位；若仍按「有 object 即用」
 *   会误把空桩当真 uni。须用 `isUsableUniRuntime` 过滤后再择源。
 *
 * 第二路依赖宿主构建对 `uni` 的注入（与业务页面同一套解析规则），
 * 类型兜底见 `packages/uni-stat/src/uni-global.d.ts`。
 */
/**
 * 判断候选 `uni` 是否具备统计 SDK 可用的最小 API 集合（排除 H5 摇树空桩 `{}`）。
 *
 * 任一核心 API 存在即视为可用；与具体平台无关，微信/QQ/抖音/支付宝/百度等
 * 完整 runtime 均满足，仅「占位空对象」会被过滤。
 */
function isUsableUniRuntime(candidate) {
  if (candidate == null || (0, _typeof2.default)(candidate) !== 'object') return false;
  var u = candidate;
  return typeof u.getStorageSync === 'function' || typeof u.onCreateVueApp === 'function' || typeof u.request === 'function' || typeof u.onAppShow === 'function';
}
/**
 * 读取宿主向当前模块注入的 `uni`（小程序等）；不可用时返回 `undefined`。
 */
function getModuleUniCandidate() {
  if (typeof uni === 'undefined' || uni == null || (typeof uni === "undefined" ? "undefined" : (0, _typeof2.default)(uni)) !== 'object') {
    return undefined;
  }
  return uni;
}
/**
 * H5 兜底：在 `globalThis` / `self` 不可用时尝试读取 `window`。
 *
 * 通过 `Function` 间接访问，避免 ESLint `no-restricted-globals` 对 `window` 标识符的限制；
 * 小程序等环境执行失败时返回 `undefined`。
 */
function getWindowObject() {
  try {
    var w = Function('return typeof window !== "undefined" ? window : undefined')();
    return w != null ? w : undefined;
  } catch (_a) {
    return undefined;
  }
}
/**
 * 安全获取全局对象。
 *
 * 支付宝 / 部分旧版小程序运行时未提供 `globalThis`，直接写 `globalThis` 会
 * `ReferenceError: globalThis is not defined`，导致 install 阶段整包崩溃。
 */
function getGlobalObject() {
  if (typeof globalThis !== 'undefined' && globalThis != null) {
    return globalThis;
  }
  if (typeof global !== 'undefined' && global != null) {
    return global;
  }
  if (typeof self !== 'undefined' && self != null) {
    return self;
  }
  var win = getWindowObject();
  if (win) return win;
  return {};
}
/**
 * 用字面量 `uni.方法` 引用拼出一个可用的 `uni` facade。
 *
 * uni-app 各端构建的 API 注入器仅识别字面量成员表达式 `uni.方法`（H5 → `@dcloudio/uni-h5`，
 * 小程序 / App 同理），动态 `u.方法` 不会被注入。这里对所需 API 逐个写字面量 `uni.方法`，
 * 使其被注入后收敛为一个对象供下游适配器使用。
 *
 * 仅在 `globalThis.uni` 与模块 `uni` 均不可用时作为兜底（典型：H5 发行摇树后 `window.uni`
 * 为 `{}` 空桩）。未经注入的环境下 `uni.方法` 读到空桩 / 未声明，拼不出方法时返回 undefined。
 */
function buildInjectedUniRuntime() {
  try {
    var out = {};
    var pick = function pick(name, fn) {
      if (typeof fn === 'function') out[name] = fn;
    };
    // 必须逐个写字面量 `(uni as ...).方法`（emit 后为 `uni.方法`），不可别名 / 循环，否则不会被注入。
    pick('getStorageSync', uni.getStorageSync);
    pick('setStorageSync', uni.setStorageSync);
    pick('removeStorageSync', uni.removeStorageSync);
    pick('getSystemInfoSync', uni.getSystemInfoSync);
    pick('getDeviceInfo', uni.getDeviceInfo);
    pick('getAppBaseInfo', uni.getAppBaseInfo);
    pick('getWindowInfo', uni.getWindowInfo);
    pick('getNetworkType', uni.getNetworkType);
    pick('request', uni.request);
    pick('onAppShow', uni.onAppShow);
    pick('offAppShow', uni.offAppShow);
    pick('onAppHide', uni.onAppHide);
    pick('offAppHide', uni.offAppHide);
    pick('onAppLaunch', uni.onAppLaunch);
    pick('offAppLaunch', uni.offAppLaunch);
    pick('getLaunchOptionsSync', uni.getLaunchOptionsSync);
    pick('addInterceptor', uni.addInterceptor);
    pick('removeInterceptor', uni.removeInterceptor);
    pick('getPushClientId', uni.getPushClientId);
    pick('getAccountInfoSync', uni.getAccountInfoSync);
    pick('onCreateVueApp', uni.onCreateVueApp);
    return Object.keys(out).length > 0 ? out : undefined;
  } catch (_e) {
    // 未注入且 `uni` 未声明（单测 / 极端环境）→ ReferenceError，兜底返回 undefined。
    return undefined;
  }
}
/**
 * 探测 `uni` 解析路径（不改变 `resolveUniRuntime` 行为，仅用于 debug 诊断）。
 */
function probeUniRuntime() {
  var globalThisAvailable = typeof globalThis !== 'undefined';
  var g = getGlobalObject();
  var globalUni = g.uni;
  var globalThisHasUni = globalUni != null && (0, _typeof2.default)(globalUni) === 'object';
  var globalThisUniStub = globalThisHasUni && !isUsableUniRuntime(globalUni);
  var moduleUni = getModuleUniCandidate();
  var moduleUniDefined = moduleUni != null;
  if (isUsableUniRuntime(globalUni)) {
    return {
      resolved: true,
      source: 'globalThis',
      globalThisHasUni: true,
      globalThisUniStub: false,
      moduleUniDefined: moduleUniDefined,
      globalThisAvailable: globalThisAvailable,
      uni: globalUni
    };
  }
  if (isUsableUniRuntime(moduleUni)) {
    return {
      resolved: true,
      source: 'module',
      globalThisHasUni: globalThisHasUni,
      globalThisUniStub: globalThisUniStub,
      moduleUniDefined: true,
      globalThisAvailable: globalThisAvailable,
      uni: moduleUni
    };
  }
  // globalThis / 模块 uni 均不可用（典型 H5 发行空桩）时，用注入 facade 兜底。
  var injectedUni = buildInjectedUniRuntime();
  if (isUsableUniRuntime(injectedUni)) {
    return {
      resolved: true,
      source: 'injected',
      globalThisHasUni: globalThisHasUni,
      globalThisUniStub: globalThisUniStub,
      moduleUniDefined: moduleUniDefined,
      globalThisAvailable: globalThisAvailable,
      uni: injectedUni
    };
  }
  return {
    resolved: false,
    source: 'none',
    globalThisHasUni: globalThisHasUni,
    globalThisUniStub: globalThisUniStub,
    moduleUniDefined: moduleUniDefined,
    globalThisAvailable: globalThisAvailable,
    uni: undefined
  };
}
/**
 * 返回与业务侧一致的 `uni` 运行时根对象；均不可用时返回 `undefined`。
 */
function resolveUniRuntime() {
  var probe = probeUniRuntime();
  return probe.resolved ? probe.uni : undefined;
}

/**
 * 公有版统一日志出口。
 *
 * 修复的私有版缺陷：
 *   - #19 `!!process.env.UNI_STAT_DEBUG` 在构建时若被替换为字符串 `"false"` 仍是 truthy。
 *     公有版严格使用 `=== 'true'` 判定，并允许在运行时通过 `setDebug()` 临时打开
 *     （供调试 / 灰度小流量验证）。
 *
 * 行为约定：
 *   - `debug` 受调试开关控制；其他 level 始终输出到对应的 `console.*`。
 *   - **Android / iOS 真机**：`TAG` 与正文拼成单条字符串，避免桥接丢弃第二参起。
 *   - **其它平台**：`console.*(TAG, ...args)`，对象保持原生传递。
 *
 * 兼容性：
 *   - 历史版本插件 define 误把 `process.env.UNI_STAT_DEBUG` 替换成布尔字面量
 *     （未 `JSON.stringify`），导致 dist 运行时该值为 `true`/`false` 而非 `'true'`/`'false'`。
 *     `isDebug()` 同时接受字符串 `'true'` 与布尔字面量 `true`，避免历史构建产物完全失效。
 */
var TAG = '[uni统计 2.0]';
var runtimeDebug;
/**
 * 是否屏蔽 info / warn / error。
 * `undefined`：自动——`NODE_ENV === 'test'` 时默认屏蔽，避免 Jest 用例预期失败路径刷屏。
 */
var muteNonDebug;
/**
 * 是否将日志合并为单行（Android / iOS 真机侧）。
 */
function preferSingleLineConsole() {
  return isAndroidOrIosRuntime();
}
/**
 * 是否为 App 或小程序运行在 **Android / iOS** 上（仅此类环境对对象参数做字符串化）。
 */
function isAndroidOrIosRuntime() {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  var raw = (_a = "app-plus") !== null && _a !== void 0 ? _a : '';
  var g = getGlobalObject();
  if (raw === 'app' || raw === 'app-plus' || raw === 'app-harmony') {
    var _n = (_d = (_c = (_b = g.plus) === null || _b === void 0 ? void 0 : _b.os) === null || _c === void 0 ? void 0 : _c.name) === null || _d === void 0 ? void 0 : _d.toLowerCase();
    if (!_n) return false;
    if (_n.includes('android')) return true;
    if (_n === 'ios' || _n.includes('iphone')) return true;
    return false;
  }
  if (raw.startsWith('mp-')) {
    try {
      var p = (_h = (_g = (_f = (_e = g.uni) === null || _e === void 0 ? void 0 : _e.getSystemInfoSync) === null || _f === void 0 ? void 0 : _f.call(_e)) === null || _g === void 0 ? void 0 : _g.platform) === null || _h === void 0 ? void 0 : _h.toLowerCase();
      return p === 'android' || p === 'ios';
    } catch (_j) {
      return false;
    }
  }
  return false;
}
/**
 * 在 Android/iOS 上将「对象类」参数转为可打印字符串；其余类型原样返回。
 */
function stringifyObjectArgForNative(value) {
  if (value === null || value === undefined) return value;
  if ((0, _typeof2.default)(value) !== 'object') return value;
  if (value instanceof Error) return "".concat(value.name, ": ").concat(value.message);
  return safeStringify(value);
}
/**
 * 将单段日志参数格式化为可拼进一行文本的片段（Android/iOS 单参输出用）。
 */
function formatLogArgForNativeConsole(value) {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (typeof value === 'bigint') return String(value);
  if ((0, _typeof2.default)(value) === 'symbol') {
    try {
      return value.toString();
    } catch (_a) {
      return '?';
    }
  }
  if (typeof value === 'function') {
    var fn = value;
    return "[Function ".concat(fn.name || 'anonymous', "]");
  }
  if ((0, _typeof2.default)(value) === 'object') {
    if (value instanceof Error) return "".concat(value.name, ": ").concat(value.message);
    return safeStringify(value);
  }
  return String(value);
}
/**
 * 当前是否应屏蔽 info / warn / error（debug 仍由 `isDebug()` 单独控制）。
 */
function isNonDebugMuted() {
  if (muteNonDebug !== undefined) return muteNonDebug;
  return "development" === 'test';
}
/**
 * 测试 / CI 下临时恢复 warn 等输出（如断言 install 告警文案）。
 *
 * @param value `true` 屏蔽；`false` 允许；`undefined` 恢复为按 NODE_ENV 自动判定。
 */
function setMuteNonDebug(value) {
  muteNonDebug = value;
}
/**
 * 输出到 console：Android/iOS 真机整行单参；其余平台 `TAG` + 多参。
 */
function emitConsole(method, args) {
  if (method !== 'log' && isNonDebugMuted()) return;
  var fn = console[method];
  if (!preferSingleLineConsole()) {
    fn.call.apply(fn, [console, TAG].concat((0, _toConsumableArray2.default)(args)));
    return;
  }
  var mapped = isAndroidOrIosRuntime() ? args.map(stringifyObjectArgForNative) : args;
  if (mapped.length === 0) {
    fn.call(console, TAG);
    return;
  }
  var body = mapped.map(formatLogArgForNativeConsole).join(' ');
  fn.call(console, "".concat(TAG, " ").concat(body));
}
/**
 * 当前是否启用 debug 输出。优先级：
 *   1. `setDebug(value)` 显式设置过 → 直接返回。
 *   2. `process.env.UNI_STAT_DEBUG === 'true'` 或被构建期替换为布尔字面量 `true`
 *      （历史插件兼容路径）。
 */
function isDebug() {
  if (runtimeDebug !== undefined) return runtimeDebug;
  var v = false;
  return v === 'true' || v === true;
}
/**
 * 运行时切换 debug 开关；传 `undefined` 恢复为「按 process.env 判断」。
 */
function setDebug(value) {
  runtimeDebug = value;
}
var logger = {
  debug: function debug() {
    if (!isDebug()) return;
    // eslint-disable-next-line no-console
    for (var _len = arguments.length, args = new Array(_len), _key2 = 0; _key2 < _len; _key2++) {
      args[_key2] = arguments[_key2];
    }
    emitConsole('log', args);
  },
  info: function info() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key3 = 0; _key3 < _len2; _key3++) {
      args[_key3] = arguments[_key3];
    }
    // eslint-disable-next-line no-console
    emitConsole('info', args);
  },
  warn: function warn() {
    for (var _len3 = arguments.length, args = new Array(_len3), _key4 = 0; _key4 < _len3; _key4++) {
      args[_key4] = arguments[_key4];
    }
    // eslint-disable-next-line no-console
    emitConsole('warn', args);
  },
  error: function error() {
    for (var _len4 = arguments.length, args = new Array(_len4), _key5 = 0; _key5 < _len4; _key5++) {
      args[_key5] = arguments[_key5];
    }
    // eslint-disable-next-line no-console
    emitConsole('error', args);
  },
  setDebug: setDebug,
  isDebug: isDebug,
  setMuteNonDebug: setMuteNonDebug
};

/**
 * 公有版本地存储抽象（重写自私有版 `utils/db.js`）。
 *
 * 修复的私有版缺陷：
 *   - #14 `dbRemove` 第二段 `data = uni.getStorageSync(...)` 无 `|| {}` 兜底导致 NPE。
 *   - #18 每次 get/set/remove 都做 2~3 次 storage IO（read-modify-write），
 *         公有版改为「按 key 独立存储 + 内存缓存」，每次操作只 1 次同步 IO。
 *
 * 关键能力（供 Phase 4 缺陷 #5 修复使用）：
 *   - `safeRead`：读取失败时返回 `{ ok: false }` 而不是 `undefined`，调用方据此区分
 *     "key 不存在 / storage 异常"，避免老用户被 lvts=0 误判为新用户。
 *
 * 命名空间：所有 key 自动加前缀 `UNI_STAT_DATA:<appid>:`；`<appid>` 取
 * `process.env.UNI_APP_ID`，缺失时退化为 `default`。
 *
 * 注意：本模块依赖 `uni.{getStorageSync,setStorageSync,removeStorageSync}`，
 * 解析规则见 `infra/uniRuntime.ts`（含小程序注入路径）。
 * 测试中通过 `helpers/mockUni` 注入。
 */
/**
 * 公有版命名空间前缀，遵循公司内部统一规范 `UNI_STAT_DATA:<appid>:<key>`。
 *
 * 私有版（旧）使用 `$$STAT__DBDATA:<appid>` 作为单一聚合 key；这里**不再**使用旧前缀，
 * 仅在 Phase 4 `domain/migration` 中通过显式只读 API 读取一次老聚合数据并拆解到新前缀，
 * 保证平滑迁移；除迁移路径外，新代码全部写入 `UNI_STAT_DATA:` 命名空间。
 */
var NAMESPACE_ROOT = 'UNI_STAT_DATA';
/** 仅供迁移层读取老数据用：私有版聚合 key 的前缀。 */
var LEGACY_NAMESPACE_ROOT = '$$STAT__DBDATA';
/**
 * 内存缓存。值语义：
 *   - 命中且非 undefined → cache 中的真实值
 *   - 命中且 undefined   → 已经主动 `remove` 或确认 storage 中不存在
 *   - 未命中              → 还没读过 storage
 */
var cache = new Map();
/** 已知存在过的全部完整 key（用于 `clearNamespace`）。 */
var knownKeys = new Set();
/**
 * 拼装命名空间下的完整 key。
 */
function fullKey(key) {
  var appid = "__UNI__4D7B0D6" || false;
  return "".concat(NAMESPACE_ROOT, ":").concat(appid, ":").concat(key);
}
/**
 * 取真实 uni 对象。剥离到函数里，便于测试用 mockUni 替换后立即生效。
 */
function getUni$a() {
  var raw = resolveUniRuntime();
  var u = raw != null && (0, _typeof2.default)(raw) === 'object' ? raw : undefined;
  if (!u || typeof u.getStorageSync !== 'function') {
    throw new Error('[uni统计 2.0] uni storage API is not available');
  }
  return u;
}
/**
 * 获取一个 key 的值。
 *
 * @returns 命中返回值；未命中或 storage 异常返回 `undefined`（无法区分两种情况，
 *          需要区分时请使用 `safeRead`）。
 */
function get(key) {
  var fk = fullKey(key);
  if (cache.has(fk)) return cache.get(fk);
  try {
    var raw = getUni$a().getStorageSync(fk);
    // uni 规范：未命中返回空字符串
    if (raw === '' || raw === null || raw === undefined) {
      cache.set(fk, undefined);
      return undefined;
    }
    cache.set(fk, raw);
    knownKeys.add(fk);
    return raw;
  } catch (_a) {
    return undefined;
  }
}
/**
 * 安全读取：明确区分「未命中 / 读异常」。
 *
 * @returns
 *   - `{ ok: true, value }`：成功读取（value 可能为 undefined 表示 key 不存在）。
 *   - `{ ok: false, value: undefined }`：storage 抛错；调用方应使用上次内存值兜底，
 *     **绝不**直接退化为 0 / null（否则会复现缺陷 #5：老用户被误判为新用户）。
 */
function safeRead(key) {
  var fk = fullKey(key);
  if (cache.has(fk)) return {
    ok: true,
    value: cache.get(fk)
  };
  try {
    var raw = getUni$a().getStorageSync(fk);
    if (raw === '' || raw === null || raw === undefined) {
      cache.set(fk, undefined);
      return {
        ok: true,
        value: undefined
      };
    }
    cache.set(fk, raw);
    knownKeys.add(fk);
    return {
      ok: true,
      value: raw
    };
  } catch (_a) {
    return {
      ok: false,
      value: undefined
    };
  }
}
/**
 * 写入一个 key。`undefined` 视为删除（与私有版语义对齐）。
 *
 * 失败策略：先更新缓存，再写 storage；storage 抛错时不回滚缓存，
 * 由调用方决定是否补偿（视调用方场景而定，热路径不应阻塞）。
 */
function set(key, value) {
  var fk = fullKey(key);
  if (value === undefined) {
    remove(key);
    return;
  }
  cache.set(fk, value);
  knownKeys.add(fk);
  try {
    getUni$a().setStorageSync(fk, value);
  } catch (_a) {
    // 缓存已更新，吞掉异常；调用方如需感知请使用 try/catch 显式包裹。
  }
}
/**
 * 删除一个 key。
 */
function remove(key) {
  var fk = fullKey(key);
  cache.set(fk, undefined);
  try {
    getUni$a().removeStorageSync(fk);
  } catch (_a) {
    // 同 set：忽略 storage 异常，缓存已置空。
  }
}
/**
 * 批量读：返回 `Record<key, value>`，未命中 / 异常的 key 取值为 `undefined`。
 */
function batchGet(keys) {
  var out = {};
  var _iterator = _createForOfIteratorHelper(keys),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var k = _step.value;
      out[k] = get(k);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return out;
}
/**
 * 批量写：逐个 `set`，等价于循环调用，便于调用侧聚合。
 */
function batchSet(entries) {
  for (var _i = 0, _Object$keys = Object.keys(entries); _i < _Object$keys.length; _i++) {
    var k = _Object$keys[_i];
    set(k, entries[k]);
  }
}
/**
 * 清除当前 appid 命名空间下、自模块加载以来访问过的所有 key。
 *
 * 注意：受限于 uni storage 不一定支持 `getStorageInfoSync`，本函数只清理
 * 「本模块写入或读取过的 key」；未触达过的历史脏数据需要调用方显式处理。
 */
function clearNamespace() {
  var uni;
  try {
    uni = getUni$a();
  } catch (_a) {
    // uni 不可用：仅清缓存，无法清持久化
  }
  for (var _i2 = 0, _Array$from = Array.from(knownKeys); _i2 < _Array$from.length; _i2++) {
    var fk = _Array$from[_i2];
    try {
      uni === null || uni === void 0 ? void 0 : uni.removeStorageSync(fk);
    } catch (_b) {
      // 单 key 失败不影响其他 key 的清理
    }
    cache.set(fk, undefined);
  }
  knownKeys.clear();
}
/**
 * 仅供单测使用：清空内部缓存与 knownKeys 索引，让模块"像刚加载"一样。
 *
 * 单测必须在每个用例之间调用，否则会跨用例泄漏缓存状态。
 */
function __resetCache() {
  cache.clear();
  knownKeys.clear();
}
var storage = {
  get: get,
  set: set,
  remove: remove,
  safeRead: safeRead,
  batchGet: batchGet,
  batchSet: batchSet,
  clearNamespace: clearNamespace,
  __resetCache: __resetCache
};

/**
 * 访问字段 `fvts / lvts / tvc` 状态机。**专项修复缺陷 #5：lvts=0 老用户被误判为新用户。**
 *
 * 私有版（`utils/pageTime.js`）的副作用链：
 *   1. `get_first_visit_time` 在写 fvts 时主动 `dbRemove(LAST_VISIT_TIME_KEY)`
 *      → 第 1 次启动结束 storage 中 lvts 为空。
 *   2. `get_last_visit_time` 在读时立即 `dbSet(LAST_VISIT_TIME_KEY, get_time())`
 *      → 把 "上一次" 当成 "本次"，下次启动读出来已是当前时间。
 *   3. 写入早于上报，上报失败时无法回滚，下次启动状态错乱。
 *
 * 公有版严格契约：
 *   1. 老用户三段拆分：`loadVisitSnapshot()` 纯读、`buildVisitFields()` 仅生成本次待写、
 *      `commitVisitOnAck()` 在上报 ack 后才落 storage（仅推进 lvts，永不主动清 lvts）。
 *   2. **新用户首条 lt=1 例外（保证"一生只计一次新增"）**：本条仍上报 `lvts=0`，但
 *      `buildVisitFields` 会**立即**把基线 `fvts/lvts/tvc=now/now/1` 落库（对齐私有版
 *      `get_last_visit_time` 的"读即写"）。这样本进程后续续会话、以及下次冷启动都会读到
 *      `lvts=now`（非 0），不再被重复计为新增；首条即便上报失败也已由 retry 暂存重试，
 *      不会丢失这唯一一次新增信号。**唯有卸载应用 / 清空缓存**清掉基线后才会重新计一次。
 *   3. `loadVisitSnapshot` 区分 "key 不存在" 与 "storage 异常"：
 *      - 不存在 → `lvts=0`，按新用户路径走（Yes new user）。
 *      - 异常   → 内存有上次 snapshot 时复用之；首次启动且异常 → fallback `lvts=0`，
 *        但**记录** `degraded=true`，上层可决定是否仍上报（Phase 5 collector 用）。
 *   4. 同一进程内只允许一次 `buildVisitFields`；后续 cst=2/3 触发的新会话 lt=1
 *      调用 `buildVisitFieldsForSessionRenewal`，复用 committed / lastBuilt 推进 tvc，
 *      并保证 lvts 仍随 lt=1 上行（缺失会被服务端误判为新用户）。
 *
 * 与 `pipeline/collector.ts` 的契约见 `05-公有版重构开发计划.md` §4.1.5。
 */
var KEY_FVTS = 'visit:fvts';
var KEY_LVTS = 'visit:lvts';
var KEY_TVC = 'visit:tvc';
var EMPTY_SNAPSHOT = {
  fvts: 0,
  lvts: 0,
  tvc: 0,
  isNewUser: true,
  degraded: false
};
/** 启动后通过 `loadVisitSnapshot` 写入；后续 build/commit 均基于此推进。 */
var loaded = null;
/** `buildVisitFields` 生成；`commitVisitOnAck` 落库后清空。 */
var pending = null;
/** cst=2/3 新会话 lt=1 生成；`commitVisitOnAck` 落库后清空。 */
var pendingRenewal = null;
/** `commitVisitOnAck` 落库后写入；同进程内 cst=2/3 后续事件复用此 snapshot。 */
var committed = null;
/**
 * 本进程内最近一次 `buildVisitFields` 的产出。即使 pending 已被 commit / rollback 清空，
 * 仍保留这份，用于：
 *   - cst=2/3 复用同一份字段（参见 T5/T6）。
 *   - 拦截同进程二次 `buildVisitFields` 误调（warn 后返回此值，不再生成新值）。
 */
var lastBuilt = null;
/** 同进程内 `buildVisitFields` 只允许调用一次（缺陷 #5 修复点之一）。 */
var buildCalledInProcess = false;
/**
 * 转 number（兼容历史 storage 中 string 形式的时间戳）。
 *
 * 异常 / NaN / 负数一律视为 0；
 * 这里保守不抛错，因为读流程要保证不让"脏数据"中断采集链路。
 */
function toNum(v) {
  if (typeof v === 'number' && Number.isFinite(v) && v >= 0) return v;
  if (typeof v === 'string' && v.length > 0) {
    var _n2 = Number(v);
    if (Number.isFinite(_n2) && _n2 >= 0) return _n2;
  }
  return 0;
}
/**
 * snapshot 是否「确实是一台全新设备」：三字段全 0。
 *
 * 用于消费 `degraded`：storage 读取异常时 `lvts` 会退化为 0 而误判 `isNewUser=true`。
 * 若此时 `fvts/tvc` 仍读到非 0（说明是老用户、只是 lvts 这一项读失败），就**不能**当新增，
 * 也不能落库覆盖真实持久值；只有三字段都为 0 才是可信的全新设备。
 */
function isLikelyFreshDevice(snap) {
  return snap.fvts === 0 && snap.lvts === 0 && snap.tvc === 0;
}
/**
 * 是否为「可信的新用户」：非 degraded 直接信任 `isNewUser`；degraded 时仅当三字段全 0
 * （`isLikelyFreshDevice`）才信任，否则视为「读失败的老用户」，走老用户兜底路径。
 */
function isTrustworthyNewUser(snap) {
  if (!snap.isNewUser) return false;
  return !snap.degraded || isLikelyFreshDevice(snap);
}
/**
 * 从 storage 读取 snapshot。**纯读，无副作用**（spy `storage.set` 必须 not.toHaveBeenCalled）。
 *
 * 异常处理：
 *   - 三个 key 任意一个 `safeRead.ok=false` → degraded=true。
 *   - 后续读到值仍写 snapshot；调用方应根据 `degraded` 决策是否上报。
 */
function loadVisitSnapshot() {
  var fvtsR = storage.safeRead(KEY_FVTS);
  var lvtsR = storage.safeRead(KEY_LVTS);
  var tvcR = storage.safeRead(KEY_TVC);
  var degraded = !fvtsR.ok || !lvtsR.ok || !tvcR.ok;
  var fvts = toNum(fvtsR.value);
  var lvts = toNum(lvtsR.value);
  var tvc = toNum(tvcR.value);
  var snapshot = {
    fvts: fvts,
    lvts: lvts,
    tvc: tvc,
    isNewUser: lvts === 0,
    degraded: degraded
  };
  if (degraded) {
    var likelyFresh = fvts === 0 && lvts === 0 && tvc === 0 && snapshot.isNewUser;
    if (!likelyFresh) {
      logger.warn('[uni统计 2.0] visit snapshot degraded; some storage keys read failed');
    }
  }
  loaded = snapshot;
  return snapshot;
}
/**
 * 取已加载的 snapshot；未调用过 `loadVisitSnapshot` 时返回 EMPTY。
 *
 * 这里不主动调 `loadVisitSnapshot`，避免在错误时机产生隐式 IO；
 * collector 必须在启动时显式 load 一次。
 */
function ensureLoaded() {
  if (!loaded) loaded = EMPTY_SNAPSHOT;
  return loaded;
}
/**
 * 新用户首条 lt=1 的**乐观落库**：立即把基线 `fvts/lvts/tvc=now/now/1` 写入 storage，
 * 并把内存 `loaded`/`committed` 刷新为"非新用户"基线。
 *
 * 目的：保证一台设备一生只上报一次 `lvts=0`（=只计一次新增）。对齐私有版
 * `get_first_visit_time`/`get_last_visit_time` 的"读即写"语义。
 *
 * 与 ack-commit 的关系：
 *   - 首条 lt=1 仍按 `lvts=0` 上报（在 `buildVisitFields` 里单独构造 pending 返回）；
 *     即便该条上报失败，也已由 `pipeline/retry` 暂存重试，唯一一次新增信号不丢。
 *   - 本进程后续续会话（`buildVisitFieldsForSessionRenewal`）命中 `committed` → lvts=now（非 0）；
 *     下次冷启动 `loadVisitSnapshot` 读到 storage 里的 lvts=now → `isNewUser=false`。
 *   - 唯有卸载应用 / 清空缓存清掉基线后，才会重新计一次新增。
 */
function persistNewUserBaseline(now) {
  storage.set(KEY_FVTS, now);
  storage.set(KEY_LVTS, now);
  storage.set(KEY_TVC, 1);
  var baseline = {
    fvts: now,
    lvts: now,
    tvc: 1,
    isNewUser: false,
    degraded: false
  };
  loaded = baseline;
  committed = baseline;
}
/**
 * 生成本次启动要上报的 fvts/lvts/tvc 三元组。
 *
 * 推进规则：
 *   - 新用户（loaded.isNewUser）：本次上报 fvts=now, lvts=0（0 表示新增），tvc=1；
 *     **同时立即落库基线**（见 `persistNewUserBaseline`），确保后续不再重复计新增。
 *   - 老用户：**不写 storage**；fvts 维持 loaded.fvts；lvts 上报 loaded.lvts（"上一次"，
 *     不是 now）；tvc=loaded.tvc+1；真正落库由 `commitVisitOnAck` 在 ack 后推进。
 *
 * 注意：同一进程内只允许调用一次（参考 `domain/session` 设计）；cst=2/3 新会话应走
 * `buildVisitFieldsForSessionRenewal`。这里通过 `buildCalledInProcess` 哨兵防止误用，
 * 二次调用返回与首次相同的结果但发出 warn，便于排查上层 collector bug。
 */
function buildVisitFields(now) {
  var snap = ensureLoaded();
  if (buildCalledInProcess && lastBuilt) {
    logger.warn('[uni统计 2.0] buildVisitFields() called twice in same process; returning cached fields');
    return Object.assign({}, lastBuilt);
  }
  buildCalledInProcess = true;
  if (isTrustworthyNewUser(snap)) {
    pending = {
      fvts: now,
      lvts: 0,
      tvc: 1,
      now: now
    };
    persistNewUserBaseline(now);
  } else if (snap.isNewUser) {
    // degraded 且非全新设备：lvts 读失败被误当 0。按老用户兜底，**不**上报 lvts=0、
    // **不**落库基线（storage 不可靠），避免新增虚高与覆盖真实持久值。
    logger.warn('[uni统计 2.0] visit degraded: lvts 读取失败但检测到历史数据，按老用户处理以避免新增虚高');
    var fvts = snap.fvts > 0 ? snap.fvts : now;
    pending = {
      fvts: fvts,
      lvts: fvts,
      tvc: snap.tvc + 1,
      now: now
    };
  } else {
    pending = {
      fvts: snap.fvts,
      lvts: snap.lvts,
      tvc: snap.tvc + 1,
      now: now
    };
  }
  lastBuilt = {
    fvts: pending.fvts,
    lvts: pending.lvts,
    tvc: pending.tvc
  };
  return Object.assign({}, lastBuilt);
}
/**
 * 为 cst=2/3 新会话 lt=1 生成本次要上报的 visit 字段（**不写 storage**）。
 *
 * 与私有版 `sendReportRequest` 对齐：后台/前台超时触发的新会话仍携带 fvts/lvts/tvc，
 * 避免 lvts 缺失被服务端按新用户入库。
 *
 * 推进规则：
 *   - 已有 committed：fvts 不变，lvts 上报 committed.lvts，tvc=committed.tvc+1。
 *   - 冷启动 lt=1 尚未 ack：复用 lastBuilt，不重复递增 tvc。
 *   - 兜底读 loaded snapshot，逻辑同 buildVisitFields 的老用户路径。
 */
function buildVisitFieldsForSessionRenewal(now) {
  var fvts;
  var lvts;
  var tvc;
  if (committed) {
    fvts = committed.fvts;
    lvts = committed.lvts;
    tvc = committed.tvc + 1;
  } else if (lastBuilt) {
    fvts = lastBuilt.fvts;
    // 防御：新用户冷启首条 lt=1（lvts=0）尚未 ack 时，本进程后续续会话不能再上报 lvts=0，
    // 否则同一新设备被重复计新增。此时用"本次启动时间"(=fvts) 作为上一次访问时间。
    // 正常路径下 buildVisitFields 已落库基线并置 committed，会走上面的 committed 分支。
    lvts = lastBuilt.lvts !== 0 ? lastBuilt.lvts : lastBuilt.fvts;
    tvc = lastBuilt.tvc;
  } else {
    var snap = ensureLoaded();
    if (isTrustworthyNewUser(snap)) {
      // 续会话成为本进程首条 lt=1 且命中新用户（罕见：未走过冷启 build）：本条仍按
      // lvts=0 计一次新增，并立即落库基线，保证只计一次。
      fvts = now;
      lvts = 0;
      tvc = 1;
      persistNewUserBaseline(now);
    } else if (snap.isNewUser) {
      // degraded 且非全新设备：按老用户兜底，不上报 lvts=0、不落库基线。
      fvts = snap.fvts > 0 ? snap.fvts : now;
      lvts = fvts;
      tvc = snap.tvc + 1;
    } else {
      fvts = snap.fvts;
      lvts = snap.lvts;
      tvc = snap.tvc + 1;
    }
  }
  pendingRenewal = {
    fvts: fvts,
    lvts: lvts,
    tvc: tvc,
    now: now
  };
  return {
    fvts: fvts,
    lvts: lvts,
    tvc: tvc
  };
}
/**
 * 上报 ack 成功后落库。
 *
 * 实际写入：
 *   - 新用户：`fvts=now, lvts=now, tvc=1`（本次启动既是首装也是上一次）。
 *   - 老用户：`fvts` 不变，`lvts=now`（注意：不是 pending.lvts，是 commit 时的 now），`tvc=pending.tvc`。
 *
 * pending 为空 / commit 重复调用一律 noop（保持幂等，便于 collector 重试逻辑）。
 */
function commitVisitOnAck(now) {
  if (pending) {
    var snap = ensureLoaded();
    var _newFvts = snap.fvts === 0 ? now : snap.fvts;
    var _newLvts = now;
    var _newTvc = pending.tvc;
    storage.set(KEY_FVTS, _newFvts);
    storage.set(KEY_LVTS, _newLvts);
    storage.set(KEY_TVC, _newTvc);
    committed = {
      fvts: _newFvts,
      lvts: _newLvts,
      tvc: _newTvc,
      isNewUser: false,
      degraded: false
    };
    loaded = committed;
    pending = null;
    return;
  }
  if (!pendingRenewal) return;
  var newFvts = pendingRenewal.fvts;
  var newLvts = now;
  var newTvc = pendingRenewal.tvc;
  storage.set(KEY_FVTS, newFvts);
  storage.set(KEY_LVTS, newLvts);
  storage.set(KEY_TVC, newTvc);
  committed = {
    fvts: newFvts,
    lvts: newLvts,
    tvc: newTvc,
    isNewUser: false,
    degraded: false
  };
  loaded = committed;
  pendingRenewal = null;
}
/**
 * 上报失败回滚：清掉 pending，下次再 build 仍基于 loaded snapshot 推进。
 *
 * **不**重置 `buildCalledInProcess`：同一进程内即使首批失败，也不允许"重新"再造一份
 * fvts/lvts 上报，避免污染。失败的批次应由 `pipeline/retry` 负责持久化重试。
 */
function rollbackPendingVisit() {
  pending = null;
  pendingRenewal = null;
}

/**
 * 入口页（entry page）记忆与 `iey / ppiey` 计算。
 *
 * 设计文档：`03-公有版架构设计.md` §4 与 `04-字段字典与平台获取矩阵.md`。
 *
 * 上行出口：
 *   - **仅 `lt=11` 携带 `iey` / `ppiey`（0/1）**；`lt=1` / `lt=3` 等事件不含入口字段。
 * 字段含义（`lt=11` 在**下一页 onShow** 采集，描述**刚离开的上一页**）：
 *   - `iey`：离开页是否为本会话**首次离开的入口页**（会话内仅第一次离开入口路由为 1）。
 *   - `ppiey`：`urlref` 指向页是否仍为**有效入口**（同上，循环回到入口后再离开不算）。
 *
 * 写入时机（`markEntryPage` 仅维护「本会话入口 path」，供 `isEntry` 与 `lt=11` 使用）：
 *   - 新会话：`clearEntry()` 后立刻 `markEntryPage(route)`（launch / app_show / 首个 page_show），
 *     使首屏/恢复后当前页成为本会话登记入口。
 *   - 同一会话内仅首个 route 生效（一会话一 entry）；后续 `markEntryPage` noop。
 *
 * 模块**不持有** lastRoute；ppiey 由调用方传入"上一页"，避免和 `adapter/route` 的
 * 当前路由职责耦合。
 */
var KEY_ENTRY = 'session:entryRoute';
var cached$3;
/** 本会话是否已离开过登记入口（离开后循环回入口不再计 iey/ppiey）。 */
var entryDeparted = false;
/**
 * 标记当前页为入口页。
 *
 * 行为：
 *   - 已存在 entry 时直接 noop（保证一会话一 entry）。
 *   - route 为空字符串 / undefined 时 noop（不污染 storage）。
 */
function markEntryPage(route) {
  if (!route) return;
  var existing = getEntryRoute();
  if (existing) return;
  storage.set(KEY_ENTRY, route);
  cached$3 = route;
}
/**
 * 当前会话的入口路径；从内存优先取，未命中读 storage。
 */
function getEntryRoute() {
  if (cached$3 !== undefined) return cached$3 || undefined;
  var r = storage.safeRead(KEY_ENTRY);
  if (!r.ok) return undefined;
  if (typeof r.value === 'string' && r.value.length > 0) {
    cached$3 = r.value;
    return r.value;
  }
  // 标注已查过，避免下次再 IO
  cached$3 = '';
  return undefined;
}
/**
 * 当前路径是否为入口页。
 *
 * route 为空时返回 false；尚未 mark 时返回 false（不会把"未知"误判为入口）。
 */
function isEntry(route) {
  if (!route) return false;
  var entry = getEntryRoute();
  return entry === route;
}
/**
 * 当前路径是否仍按入口参与 `iey` / `ppiey` 计算。
 *
 * 与 `isEntry` 区别：用户首次离开登记入口后，即使再次导航回同一路由也不再视为入口。
 */
function isEntryForIey(route) {
  if (entryDeparted) return false;
  return isEntry(route);
}
/**
 * 标记本会话已离开登记入口；后续同路由访问不再产生 `iey=1` / `ppiey=1`。
 */
function markEntryDeparted() {
  entryDeparted = true;
}
/**
 * session 切换时调用：清掉 entry，等待新会话第一次 pageShow 重新登记。
 */
function clearEntry() {
  cached$3 = '';
  entryDeparted = false;
  storage.remove(KEY_ENTRY);
}

/**
 * pages.json 导航栏标题解析（ttpj 数据源）。
 *
 * 与私有版 `utils/pageInfo.js` 对齐，按 Vue 版本分两套构建期数据源：
 *   - VUE3：`uni:stat` 插件注入 `process.env.UNI_STAT_TITLE_JSON`（JSON 字符串）；
 *   - VUE2：`require('uni-pages?{"type":"style"}')` 在应用打包阶段解析 pages.json（公有版 dist
 *     拷贝进 Vue2 工程后无法依赖 define 注入，须与私有版同路径）。
 *
 * 运行时 `getPagesJsonNavigationTitle` 等价私有版 `get_page_name`。
 */
/** VUE3 懒加载缓存；`undefined` 表示尚未解析。 */
var titleMapCache;
/**
 * VUE2 构建期：由 `uni-pages` 虚拟模块解析出的 path → title 表（模块加载时即确定）。
 */

function buildVue2TitleMapFromUniPages() {
  var titleMap = {};
  try {
    // eslint-disable-next-line no-restricted-globals
    var pagesTitle = __webpack_require__(/*! uni-pages?{"type":"style"} */ 62).default;
    var pagesData = pagesTitle === null || pagesTitle === void 0 ? void 0 : pagesTitle.pages;
    if (!pagesData || (0, _typeof2.default)(pagesData) !== 'object') return titleMap;
    for (var path in pagesData) {
      var style = pagesData[path];
      var navigationBar = style.navigationBar;
      var titleText = style.navigationBarTitleText || style.defaultTitle || (navigationBar === null || navigationBar === void 0 ? void 0 : navigationBar.titleText) || '';
      if (titleText) {
        titleMap[path] = titleText;
      }
    }
  } catch (_a) {
    // uni-pages 不可用时（单测、非 uni 打包上下文）保持空表
  }
  return titleMap;
}
var vue2TitleMap = buildVue2TitleMapFromUniPages();

/**
 * VUE3：解析并缓存 `UNI_STAT_TITLE_JSON`；解析失败或缺失时得到空表，避免重复 JSON.parse。
 */

/**
 * 取当前编译目标下的标题映射表。
 */
function getTitleMap() {
  var map = {};
  map = vue2TitleMap;
  return map;
}
/**
 * 按当前页路由取 pages.json 中的导航栏标题，供 `setConfigTitle` → 上行 `ttpj`。
 *
 * @param routePath `getCurrentRoute()` 的典型返回值（一般无前导 `/`）；允许含 query。
 * @returns 未配置或查找不到时返回空串（与私有版 `get_page_name` 一致）。
 */
function getPagesJsonNavigationTitle(routePath) {
  if (!routePath || typeof routePath !== 'string') return '';
  var pathOnly = routePath.split('?')[0].trim();
  if (!pathOnly) return '';
  var map = getTitleMap();
  var result = '';
  var direct = map[pathOnly];
  result = typeof direct === 'string' && direct.length > 0 ? direct : '';
  return result;
}

/**
 * 导航栏标题内存状态。
 *
 * 私有版 `Stat._navigationBarTitle = { page, config, report }` 三段被分散维护：
 *   - `page`：拦截 `uni.setNavigationBarTitle` → `ttn`；
 *   - `config`：构建期注入的 pages.json 映射，运行时由 `getPagesJsonNavigationTitle(route)`（等价私有版 `get_page_name`）在每次 `onShow` 写入 → `ttpj`；
 *   - `report`：`uni.report('title', value)` / `StatApp.report('title')` → `ttc`。
 *
 * 公有版集中到 `domain/title.ts`，对外仅暴露 setter / getter / clearForRoute；
 * statData 拼装时通过 `getCurrentTitle()` 一次性读出，**不再**和拦截器/路由耦合。
 */
var state$2 = {
  page: '',
  config: '',
  report: ''
};
/**
 * 由拦截器在 `setNavigationBarTitle.invoke` 时调用。
 *
 * @param title 用户设置的标题；非字符串视为空串，避免污染上行 ttn。
 */
function setPageTitle(title) {
  state$2.page = typeof title === 'string' ? title : '';
}
/**
 * 由 collector / runtime 在 onPageShow 时写入 pages.json 配置标题。
 */
function setConfigTitle(title) {
  state$2.config = typeof title === 'string' ? title : '';
}
/**
 * 业务通过 `uni.report('title', value)` 写入；与私有版 `sendEvent('title')` 行为一致。
 */
function setReportTitle(title) {
  state$2.report = typeof title === 'string' ? title : '';
}
/**
 * 取当前 title 三元组的浅拷贝；statData.builder 在拼装 ttn/ttpj/ttc 时调用。
 */
function getCurrentTitle() {
  return {
    ttn: state$2.page,
    ttpj: state$2.config,
    ttc: state$2.report
  };
}
/**
 * 切换页面时清掉 page 维度的 title（config / report 由各自 setter 控制）。
 */
function clearPageTitle() {
  state$2.page = '';
}

/**
 * 时间相关基础设施。
 *
 * 设计要点：
 *   1. 单元统一：`Sec` 后缀代表秒级；`Ms` 后缀代表毫秒级。任何函数签名都禁止"参数与
 *      返回值单元不一致"，避免私有版长期存在的"秒/毫秒混用"问题。
 *   2. 全部走 `Date.now()`，不走 `new Date().getTime()`，便于 jest fake timers / mock。
 */
/**
 * 当前毫秒级时间戳。用于上报 jitter / 节流定时器等内部计算。
 */
function nowMs() {
  return Date.now();
}
/**
 * 当前秒级时间戳。用于 statData 上行字段（`t / fvts / lvts / sst` 等）。
 */
function nowSec() {
  return Math.floor(Date.now() / 1000);
}
/**
 * 将「离开页 / 后台前当前页」停留时长（秒）钳到与私有版 `get_residence_time` 一致：
 * 差值小于 1 秒时按 1 秒上报（`residenceTime &lt; 1 ? 1 : residenceTime`）。
 *
 * @param deltaSec 非负停留秒数优先；传入负数时视为 0 再钳制。
 */
function clampUrlrefStaySec(deltaSec) {
  var d = deltaSec > 0 ? deltaSec : 0;
  return d < 1 ? 1 : d;
}

/**
 * 平台标识适配。
 *
 * 私有版 `pageInfo.js#get_platform_name` 的能力等价物，但做了三点改进：
 *   1. 类型化：返回受控 `Platform` 联合，禁止把陌生平台直接透传出去。
 *   2. 拆出 `getRawPlatform()`：返回 `process.env.UNI_PLATFORM` 原值，便于 adapter 内部
 *      做"小程序基础库分支"判断，而无需重复读 env。
 *   3. `isApp / isMp / isH5 / isNvue` 一次实现，调用方不再四处 `if (platform === 'n')`。
 *
 * 上行字段约定：
 *   - `ut` = `getPlatform()`（宿主类型：wx / h5 / n …）。
 *   - `p` = 运行设备操作系统（与私有版 `report.js` 中 `sys.platform` 语义一致），由
 *     `normalizeStatOsP()` 从 `getSystemInfo` 合并结果解析，**不得**再用仅读 `plus` 的
 *     `getClientOs()` 填小程序（否则恒为 `unknown` → 空串）。
 *   - `getClientOs()`：保留为 App 端粗分字母 'a' / 'i' / 'h'（历史逻辑），与 `p` 无强绑定。
 *
 * 注意：本模块严禁缓存平台判定结果到模块级常量。`process.env.UNI_PLATFORM` 在 SSR 与
 * 单测中可能被运行时切换；缓存会让多端测试串味。
 */
/**
 * 将 uni 系统信息中的 `platform` / `osName` / `system` 归一为上行 `p`。
 *
 * 与私有版 `report.js`（`sys.platform` → `a|i|h`）数据源一致，但输出采用完整单词，
 * 并覆盖 H5 桌面端（windows / macos / linux）。小程序依赖 `getDeviceInfo` 等合并后的
 * `platform`（如 `ios` / `android`）；`devtools` 无有效机型时再退 `system` / `osName`。
 *
 * @param info 来自 `mergedSystemInfo()` 的字段子集；均可缺省。
 * @returns 小写 OS 名；无法判断时返回空串。
 */
function normalizeStatOsP(info) {
  var _a, _b, _c, _d, _e;
  var fromToken = function fromToken(raw) {
    var s = raw.toLowerCase().trim();
    if (!s) return '';
    if (s === 'devtools') return '';
    if (s === 'android') return 'android';
    if (s === 'ios' || s === 'iphone') return 'ios';
    if (s.includes('android')) return 'android';
    if (s.includes('iphone') || s === 'iphone os' || /\bios\b/.test(s)) return 'ios';
    if (s.includes('harmony') || s === 'ohos' || s === 'openharmony') return 'harmonyos';
    if (s.includes('windows') || s === 'windows_nt') return 'windows';
    if (s === 'mac' || s === 'darwin' || s.includes('mac os') || s === 'macos') return 'macos';
    if (s.includes('linux') && !s.includes('android')) return 'linux';
    return '';
  };
  var p0 = fromToken((_a = info.platform) !== null && _a !== void 0 ? _a : '');
  if (p0) return p0;
  var p1 = fromToken((_b = info.osName) !== null && _b !== void 0 ? _b : '');
  if (p1) return p1;
  var sys = ((_c = info.system) !== null && _c !== void 0 ? _c : '').toLowerCase();
  if (sys.includes('android')) return 'android';
  if (sys.includes('iphone') || /\bios\b/.test(sys)) return 'ios';
  if (sys.includes('harmony') || sys.includes('ohos')) return 'harmonyos';
  if (sys.includes('windows')) return 'windows';
  if (sys.includes('mac os') || sys.includes('darwin')) return 'macos';
  if (sys.includes('linux')) return 'linux';
  var plus = getGlobalObject().plus;
  var p2 = fromToken((_e = (_d = plus === null || plus === void 0 ? void 0 : plus.os) === null || _d === void 0 ? void 0 : _d.name) !== null && _e !== void 0 ? _e : '');
  if (p2) return p2;
  return '';
}
/**
 * 与私有版 `pageInfo.js#get_platform_name` 中 `aliArr.reverse().join('')` 等价：
 * 得到 uni-app 注入的「阿里系小程序」`UNI_PLATFORM` 原始键。
 *
 * 苹果审核会扫描源码中的敏感品牌连续词，故**禁止**在字面量中直接写出完整键名；
 * 仅通过片段拼接构造（`mp-` + `ali` + `p` + `a` + `y` 逆序拼接）。
 */
function uniPlatformMpAliRaw() {
  var parts = ['y', 'a', 'p', 'mp-ali'];
  return [].concat(parts).reverse().join('');
}
/** 私有版兼容映射：UNI_PLATFORM → 短码。 */
var PLATFORM_MAP = (_PLATFORM_MAP = {
  app: 'n',
  'app-plus': 'n',
  'app-harmony': 'n',
  'mp-harmony': 'mhm',
  h5: 'h5',
  'mp-weixin': 'wx'
}, (0, _defineProperty2.default)(_PLATFORM_MAP, uniPlatformMpAliRaw(), 'ali'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-baidu', 'bd'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-toutiao', 'tt'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-qq', 'qq'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-kuaishou', 'ks'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-lark', 'lark'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-xhs', 'xhs'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-jd', 'jd'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'quickapp-native', 'qn'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'quickapp-webview', 'qw'), _PLATFORM_MAP);
/**
 * 取 `process.env.UNI_PLATFORM` 原值，未设置返回空字符串。
 *
 * 单独抽出是为了：
 *   - 单测可以专门校验"未注入 UNI_PLATFORM"路径，不被 PLATFORM_MAP 遮蔽。
 *   - 调用方做小程序差异判断（如阿里系再细分 ali/dt）时无需再 `process.env.*`。
 */
function getRawPlatform() {
  var _a;
  return (_a = "app-plus") !== null && _a !== void 0 ? _a : '';
}
/**
 * 取标准化后的平台短码。
 *
 * 阿里系细分逻辑：
 *   - 命中 `uniPlatformMpAliRaw()` 对应宿主时，若 `globalThis.my.env.clientName === 'dingtalk'` → `dt`。
 *   - 其他阿里系（小程序、H5 中嵌入支付宝端等）继续返回 `'ali'`。
 *
 * 未识别平台返回 `'unknown'`，禁止把陌生 raw 值直接当作 Platform 透传，
 * 避免上行字段污染（私有版的 `return … || process.env.VUE_APP_PLATFORM` 是潜在风险点）。
 */
function getPlatform() {
  var _a;
  var raw = getRawPlatform();
  var mapped = PLATFORM_MAP[raw];
  if (!mapped) return 'unknown';
  if (mapped === 'ali') {
    var my = getGlobalObject().my;
    if (((_a = my === null || my === void 0 ? void 0 : my.env) === null || _a === void 0 ? void 0 : _a.clientName) === 'dingtalk') return 'dt';
    return 'ali';
  }
  return mapped;
}
/** 当前是否运行在 App / nvue / HarmonyOS App 端。 */
function isApp() {
  var raw = getRawPlatform();
  return raw === 'app' || raw === 'app-plus' || raw === 'app-harmony';
}
/** 当前是否运行在小程序端（含各平台）。 */
function isMp() {
  return getRawPlatform().startsWith('mp-');
}
/** 当前是否运行在 H5 端。 */
function isH5() {
  return getRawPlatform() === 'h5';
}
/**
 * 当前页面/上下文是否为 nvue。
 *
 * uni-app nvue 页面的 `__UNI_FEATURE_NVUE__` 编译期常量为 true；
 * 运行时无可靠 API，统一通过编译期 define 注入的 `globalThis.__NVUE__` 判断。
 * 没有注入则保守返回 false。
 */
function isNvue() {
  return Boolean(getGlobalObject().__NVUE__);
}

/**
 * 设备 ID 适配。
 *
 * 私有版痛点（参考 `pageInfo.js#getUuid` / `get_uuid` / `get_odid`）：
 *   - `get_uuid` 优先用 `sys.deviceId`，但 `sys` 是模块加载期 `uni.getSystemInfoSync()`
 *     的快照，SSR/早期阶段可能不存在 `deviceId` 字段，导致退化路径被频繁走到。
 *   - 退化路径里 `uni.setStorageSync(UUID_KEY, UUID_VALUE)` —— 这里 `UUID_VALUE` 是
 *     字面量字符串 `'__DC_UUID_VALUE'`，会让所有"写入失败"的设备共享同一个 uuid，
 *     直接污染统计漏斗（缺陷 #28）。
 *
 * 公有版职责：
 *   1. `getUuid()`（上行 `did`）：稳定 + 持久化。
 *      - **App / H5 / 微信小程序（`mp-weixin`）**：优先 `uni.getDeviceInfo().deviceId`，
 *        再退 `getSystemInfoSync().deviceId`、storage、本地 anon。
 *      - **其余宿主**：不走 `getDeviceInfo` 首取，直接 `getSystemInfoSync().deviceId` →
 *        storage → anon（与历史兜底一致）。
 *   2. 任何 storage / uni 调用全部走 `tryRun` 兜底，绝不抛出。
 *   3. 内存级缓存：避免每次构建 statData 都触发一次同步 storage IO。
 *   4. `__resetCache()` 仅供测试。
 *
 * 说明：老版 `odid`（`plus.device.uuid`）已移除，不再参与装配与导出。
 */
var STORAGE_KEY_UUID = 'device:uuid';
/**
 * uni-h5 `getDeviceInfo().deviceId` 的底层 localStorage 键（见 `packages/uni-h5/src/helpers/uuid.ts`）。
 *
 * H5 端直接复用同一个键读写 deviceId：绕开 uni 运行时，保证 `did` 与页面
 * `uni.getDeviceInfo().deviceId` 同源一致，且跨刷新稳定。
 */
var WEB_UUID_KEY = '__DC_STAT_UUID';
var cachedUuid = null;
/**
 * App、H5、微信小程序上优先用拆分 API `getDeviceInfo().deviceId`；其它平台保持原兜底顺序。
 */
function preferGetDeviceInfoDeviceIdFirst() {
  if (isApp() || isH5()) return true;
  return getRawPlatform() === 'mp-weixin';
}
/**
 * 读取 `uni.getSystemInfoSync().deviceId`；任何异常 / 缺失返回空串。
 *
 * 不复用 `adapter/system.getSystemInfo`：deviceId 在 uni-app 字段表里属于"敏感字段"，
 * 公有版默认不暴露在 `SystemInfoStatic` 中，仅在本 adapter 内部使用。
 */
function readSysDeviceId() {
  var root = resolveUniRuntime();
  var u = root != null && (0, _typeof2.default)(root) === 'object' ? root : undefined;
  if (!u || typeof u.getSystemInfoSync !== 'function') return '';
  return tryRun(function () {
    var _a;
    return (_a = u.getSystemInfoSync().deviceId) !== null && _a !== void 0 ? _a : '';
  }, '');
}
/**
 * 读取 `uni.getDeviceInfo().deviceId`（官方推荐的设备标识来源之一）。
 *
 * API 不存在或抛错时返回空串，由 `getUuid` 继续走 `getSystemInfoSync` / storage 兜底。
 */
function readGetDeviceInfoDeviceId() {
  var root = resolveUniRuntime();
  var u = root != null && (0, _typeof2.default)(root) === 'object' ? root : undefined;
  if (!u || typeof u.getDeviceInfo !== 'function') return '';
  return tryRun(function () {
    var _a;
    return (_a = u.getDeviceInfo().deviceId) !== null && _a !== void 0 ? _a : '';
  }, '');
}
/**
 * 生成兜底设备 id（did）：**纯数字串**，与常见线上形态一致（毫秒时间戳 + 6 位随机数，约 19 位）。
 *
 * 与 `infra/sid.genSid` 区别：uuid 设备级持久化；sid 每会话新生且带 `-xxxx-xxxx` 形后缀。
 */
function generateAnonUuid() {
  var ms = nowMs();
  var rnd = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return "".concat(ms).concat(rnd);
}
/**
 * 把设备 id 写回统计命名空间（`UNI_STAT_DATA:<appid>:device:uuid`），供后续启动读回锁定。
 * 写入失败静默吞掉，不影响本次返回。
 */
function persistUuid(uuid) {
  tryRun(function () {
    return storage.set(STORAGE_KEY_UUID, uuid);
  }, undefined);
}
/**
 * 取浏览器 `localStorage`（cookie 被禁用 / 无 localStorage 时返回 undefined）。
 *
 * 直接走 `getGlobalObject()`（globalThis / window），**绕开可能不可用的 `uni` 运行时**；
 * 与 `adapter/web.getWebInfo` 直读 `location` 同思路。
 */
function getWebLocalStorage() {
  return tryRun(function () {
    var g = getGlobalObject();
    if (g.navigator && g.navigator.cookieEnabled === false) return undefined;
    var ls = g.localStorage;
    if (ls && typeof ls.getItem === 'function' && typeof ls.setItem === 'function') {
      return ls;
    }
    return undefined;
  }, undefined);
}
/**
 * H5：直接从浏览器 `localStorage` 读取 uni-h5 写入的稳定 deviceId（`__DC_STAT_UUID`）。
 * 取不到返回空串。
 */
function readWebDeviceId() {
  var ls = getWebLocalStorage();
  if (!ls) return '';
  return tryRun(function () {
    var v = ls.getItem(WEB_UUID_KEY);
    return typeof v === 'string' ? v : '';
  }, '');
}
/**
 * H5：把 did 直接写入浏览器 `localStorage`（与 uni-h5 同键 `__DC_STAT_UUID`）。
 * 使下次刷新读回同一值，并与页面 `uni.getDeviceInfo().deviceId` 对齐。
 */
function writeWebDeviceId(uuid) {
  var ls = getWebLocalStorage();
  if (!ls) return;
  tryRun(function () {
    return ls.setItem(WEB_UUID_KEY, uuid);
  }, undefined);
}
/**
 * 从 uni 运行时解析设备 id。
 *
 * - App / H5 / 微信小程序：优先 `getDeviceInfo().deviceId`，再退 `getSystemInfoSync().deviceId`；
 *   H5 上 `getDeviceInfo().deviceId` 取自 uni-h5 持久化的 `__DC_STAT_UUID`，跨刷新稳定。
 * - 其余宿主：直接 `getSystemInfoSync().deviceId`。
 *
 * 取不到时返回空串，由 `getUuid` 继续走 storage / anon 兜底。
 */
function resolveDeviceIdFromUni() {
  if (preferGetDeviceInfoDeviceIdFirst()) {
    var fromDeviceInfo = readGetDeviceInfoDeviceId();
    if (fromDeviceInfo) return fromDeviceInfo;
  }
  return readSysDeviceId();
}
/**
 * 取设备 uuid（上行映射为 `did`）。
 *
 * 解析顺序：
 *   1. 内存缓存（同进程内恒定，保证同次启动 `did` 与 `sid` 前半段一致）。
 *   2. H5：直接读浏览器 `localStorage['__DC_STAT_UUID']`（uni-h5 写入的 deviceId）。
 *   3. uni 设备源（getDeviceInfo / getSystemInfoSync），取到即写回 storage 锁定。
 *   4. uni storage 已持久化的 did。
 *   5. uni storage 正常且无历史值 → 生成 anon 并落库。
 *   6. uni storage 读取异常：H5 直接写浏览器 localStorage 并缓存；其它端返回不缓存、不落库的临时 did。
 *
 * 任何环节失败都不抛错，最差返回新生成的临时 uuid，保证上行字段非空。
 */
function getUuid() {
  if (cachedUuid) return cachedUuid;
  // H5：直读浏览器 localStorage 的 deviceId，与页面 uni.getDeviceInfo().deviceId 同源。
  if (isH5()) {
    var fromWeb = readWebDeviceId();
    if (fromWeb) {
      cachedUuid = fromWeb;
      return cachedUuid;
    }
  }
  // uni 设备源；取到后写回 storage 锁定。
  var fromDevice = resolveDeviceIdFromUni();
  if (fromDevice) {
    persistUuid(fromDevice);
    if (isH5()) writeWebDeviceId(fromDevice);
    cachedUuid = fromDevice;
    return cachedUuid;
  }
  // 设备源不可用：回落到 uni storage 已持久化的 did。
  // safeRead 区分「确无历史值」与「storage 读取异常」，后者不落库以免覆盖真实值。
  var storedRead = storage.safeRead(STORAGE_KEY_UUID);
  if (storedRead.ok) {
    var stored = storedRead.value;
    if (typeof stored === 'string' && stored.length > 0) {
      if (stored.startsWith('device-anon-')) {
        var upgraded = generateAnonUuid();
        persistUuid(upgraded);
        if (isH5()) writeWebDeviceId(upgraded);
        cachedUuid = upgraded;
        return cachedUuid;
      }
      cachedUuid = stored;
      return cachedUuid;
    }
    // 无历史值 → 首次生成并落库。
    var generated = generateAnonUuid();
    persistUuid(generated);
    if (isH5()) writeWebDeviceId(generated);
    cachedUuid = generated;
    return cachedUuid;
  }
  // uni storage 读取异常。
  var ephemeral = generateAnonUuid();
  if (isH5()) {
    // H5 写浏览器 localStorage 并缓存，下次刷新读回同一值。
    writeWebDeviceId(ephemeral);
    cachedUuid = ephemeral;
    return cachedUuid;
  }
  // 其它端：临时 did，不缓存、不落库，避免覆盖磁盘上可能仍存在的真实 did。
  return ephemeral;
}

/**
 * 会话 ID 生成器。
 *
 * 形如（与典型调试示例一致）：
 *   - 有 did（uuid）：`${did}-${8位base36}-${4位base36}`，例如 `1777261806777339018-moih1mhr-40gn`
 *   - 无 did：先生成与兜底 did 同形的数字主体，再拼同样后缀（避免 `anon-` 前缀）。
 *
 * 设计要点：
 *   1. 长度可控，避免上报字段超限。
 *   2. 仅依赖 `Math.random` 与 `Date.now`，不引入 crypto。
 */
var SUFFIX_HEAD_LEN = 8;
var SUFFIX_TAIL_LEN = 4;
/**
 * 生成 base36 随机串。
 *
 * @param len 期望长度；不足时用 '0' **末尾填充**（`padEnd`）补齐，保证长度稳定。
 */
function randomPart(len) {
  var r = Math.random().toString(36).slice(2, 2 + len);
  return r.length >= len ? r : r.padEnd(len, '0');
}
/**
 * 会话实例后缀：`xxxxxxxx-xxxx`（与常见上报示例形态一致）。
 */
function sessionInstanceSuffix() {
  return "".concat(randomPart(SUFFIX_HEAD_LEN), "-").concat(randomPart(SUFFIX_TAIL_LEN));
}
/**
 * 无设备 id 时的数字主体（与 device 兜底 did 生成规则对齐，避免引入循环依赖故略重复）。
 */
function anonNumericBody() {
  var ms = nowMs();
  var rnd = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return "".concat(ms).concat(rnd);
}
/**
 * 生成会话 ID。`uuid` 为空字符串 / undefined 时退化为「数字主体 + 后缀」。
 */
function genSid(uuid) {
  if (uuid && uuid.length > 0) {
    return "".concat(uuid, "-").concat(sessionInstanceSuffix());
  }
  return "".concat(anonNumericBody(), "-").concat(sessionInstanceSuffix());
}

/**
 * 客户端会话状态机（公有版核心新增）。
 *
 * 设计文档：`03-公有版架构设计.md` §3。
 *
 * 状态：
 *   - `None`：未生成过 session（首次启动 / clearStorage 后）。
 *   - `Active`：前台有有效 session，可继续 touch 推进 lastActive。
 *   - `Background`：应用进入后台，等待返回前台时判定是否超时。
 *
 * 触发器 → cst 映射：
 *   - `cold_launch`：进程冷启动 → cst=1。
 *   - `app_show` (从后台返回)：
 *       - now - bgTs >= backgroundTimeoutSec → 新 session, cst=2（与私有版 pageTime
 *         可读性对齐：配置为 10 秒时，隐藏端与显示端秒戳相差 10 即视为超时）。
 *       - 否则复用旧 session, cst=0。
 *   - `wx_scene_changed`：scene 与上次不同 → 新 session, cst=2。
 *   - `page_show` (前台已有 session)：
 *       - now - lastActive >= pageInactiveTimeoutSec → 新 session, cst=3。
 *       - 否则 touch & 复用, cst=0。
 *
 * 关键设计：所有 storage 操作都带 try / safeRead 兜底；任何路径都不抛异常，
 * 失败 → 退化生成新 session，避免阻塞采集链路。
 */
var KEY_SID = 'session:id';
var KEY_SST = 'session:start';
var KEY_SCT = 'session:sct';
var KEY_SEQ = 'session:seq';
var KEY_LAST_ACTIVE = 'session:lastActive';
var KEY_BG_TS = 'session:bgTs';
var KEY_LAST_SCENE = 'session:lastScene';
var DEFAULT_CONFIG = {
  backgroundTimeoutSec: 300,
  pageInactiveTimeoutSec: 1800
};
var config$1 = Object.assign({}, DEFAULT_CONFIG);
var cached$2 = null;
/** 配置注入（runtime/install.ts 在启动时调一次）。 */
function configure$1(c) {
  config$1 = Object.assign({}, DEFAULT_CONFIG, c);
}
/**
 * 工具：把 storage 读取到的值转 number；非法值返回 0。
 */
function readNum(key) {
  var r = storage.safeRead(key);
  if (!r.ok) return 0;
  var v = r.value;
  if (typeof v === 'number' && Number.isFinite(v) && v >= 0) return v;
  if (typeof v === 'string' && v.length > 0) {
    var _n3 = Number(v);
    if (Number.isFinite(_n3) && _n3 >= 0) return _n3;
  }
  return 0;
}
function readStr(key) {
  var r = storage.safeRead(key);
  if (!r.ok) return '';
  return typeof r.value === 'string' ? r.value : '';
}
/**
 * 计算 `now - from` 的非负秒差，防止设备时钟回拨（NTP 校时 / 用户手动改时间）导致
 * `elapsed < 0` 使后台 / 无操作超时判定**永不触发**、会话被异常拉长。
 *
 * 与 `infra/time.elapsedSec` 同语义（负值钳零），此处因状态机入参 `now` 由调用方注入、
 * 不直接走 `nowSec()`，故就地实现保持纯函数可测。
 */
function elapsedNonNeg(now, from) {
  var diff = now - from;
  return diff > 0 ? diff : 0;
}
/**
 * 从 storage 重建 snapshot；任意字段缺失返回 null。
 */
function loadFromStorage() {
  var sid = readStr(KEY_SID);
  if (!sid) return null;
  return {
    sid: sid,
    sst: readNum(KEY_SST),
    sct: readNum(KEY_SCT) || CST.ColdLaunch,
    seq: readNum(KEY_SEQ),
    lastActive: readNum(KEY_LAST_ACTIVE),
    bgTs: readNum(KEY_BG_TS),
    lastScene: readStr(KEY_LAST_SCENE)
  };
}
function ensureCache() {
  if (cached$2 !== null) return cached$2;
  cached$2 = loadFromStorage();
  return cached$2;
}
/**
 * 创建一个新 session，写入 storage 并返回新的 snapshot。
 *
 * 内部职责：
 *   - 重置 seq=0、lastActive=now、bgTs=0。
 *
 * 注：原"上一会话 sid（pid）"机制已移除——参数文档无 pid 字段，后端无入库口径，
 *     新会话的字段仅随当次 lt=1 携带。
 */
function createNew(now, sct, scene) {
  var sid = genSid(getUuid());
  var next = {
    sid: sid,
    sst: now,
    sct: sct,
    seq: 0,
    lastActive: now,
    bgTs: 0,
    lastScene: scene
  };
  storage.set(KEY_SID, sid);
  storage.set(KEY_SST, now);
  storage.set(KEY_SCT, sct);
  storage.set(KEY_SEQ, 0);
  storage.set(KEY_LAST_ACTIVE, now);
  storage.set(KEY_BG_TS, 0);
  storage.set(KEY_LAST_SCENE, scene);
  cached$2 = next;
  return next;
}
/**
 * 主入口：根据 trigger 与上下文，确保 session 处于正确状态。
 *
 * 结果包含 isNew / cst，供 lifecycleHooks 决定本次 lt=1 是否携带 fvts/lvts/tvc。
 */
function ensureSession(t, ctx) {
  var now = ctx.now,
    _ctx$scene = ctx.scene,
    scene = _ctx$scene === void 0 ? '' : _ctx$scene;
  var snap = ensureCache();
  if (t === 'cold_launch') {
    var created = createNew(now, CST.ColdLaunch, scene);
    return {
      snapshot: created,
      isNew: true,
      cst: CST.ColdLaunch
    };
  }
  if (!snap) {
    // 没有现存 session（罕见：app_show 但 storage 被清）→ 视为冷启动
    var _created = createNew(now, CST.ColdLaunch, scene);
    return {
      snapshot: _created,
      isNew: true,
      cst: CST.ColdLaunch
    };
  }
  if (t === 'app_show') {
    var enterCandidates = [];
    if (ctx.backgroundEnteredAt && ctx.backgroundEnteredAt > 0) {
      enterCandidates.push(ctx.backgroundEnteredAt);
    }
    if (snap.bgTs > 0) {
      enterCandidates.push(snap.bgTs);
    }
    var enterTs = enterCandidates.length > 0 ? Math.min.apply(Math, enterCandidates) : 0;
    var _elapsed = enterTs > 0 ? elapsedNonNeg(now, enterTs) : elapsedNonNeg(now, snap.lastActive);
    var sceneChanged = !!scene && !!snap.lastScene && scene !== snap.lastScene;
    var fromBackground = enterTs > 0;
    if (sceneChanged || fromBackground && _elapsed >= config$1.backgroundTimeoutSec) {
      var _created2 = createNew(now, CST.BackgroundTimeout, scene);
      return {
        snapshot: _created2,
        isNew: true,
        cst: CST.BackgroundTimeout
      };
    }
    // 未超时：清 bgTs，更新 lastActive
    touch(now);
    storage.set(KEY_BG_TS, 0);
    if (cached$2) cached$2.bgTs = 0;
    return {
      snapshot: cached$2,
      isNew: false,
      cst: 0
    };
  }
  if (t === 'wx_scene_changed') {
    if (scene && scene !== snap.lastScene) {
      var _created3 = createNew(now, CST.BackgroundTimeout, scene);
      return {
        snapshot: _created3,
        isNew: true,
        cst: CST.BackgroundTimeout
      };
    }
    return {
      snapshot: snap,
      isNew: false,
      cst: 0
    };
  }
  // page_show：判定前台无操作超时
  var elapsed = elapsedNonNeg(now, snap.lastActive);
  if (elapsed >= config$1.pageInactiveTimeoutSec) {
    var _created4 = createNew(now, CST.PageInactiveTimeout, scene || snap.lastScene);
    return {
      snapshot: _created4,
      isNew: true,
      cst: CST.PageInactiveTimeout
    };
  }
  touch(now);
  return {
    snapshot: cached$2,
    isNew: false,
    cst: 0
  };
}
/**
 * 标记应用进入后台。写入 bgTs，供下次 app_show 判定超时。
 */
function markBackground(now) {
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return;
  storage.set(KEY_BG_TS, now);
  cached$2.bgTs = now;
}
/**
 * 更新 lastActive；page_show 与**用户主动行为事件**（collector 在收到 lt=21 自定义/
 * 拦截器事件时调用）触发。这样「前台无操作超时（cst=3）」与文档「无任何 page/event
 * 触达」语义一致：用户持续点按但不翻页时不会被误判为无操作而开新会话。
 */
function touch(now) {
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return;
  storage.set(KEY_LAST_ACTIVE, now);
  cached$2.lastActive = now;
}
/**
 * 取下一个 seq；先递增 storage 中的 seq，再返回新值。
 *
 * 失败兜底：若 storage 异常，仍以内存 cached.seq 自增；保证序号单调，但跨进程可能跳号。
 */
function nextSeq() {
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return 0;
  var next = cached$2.seq + 1;
  cached$2.seq = next;
  storage.set(KEY_SEQ, next);
  return next;
}
/** 取当前 snapshot；未初始化时尝试从 storage 加载，仍为空返回 null。 */
function getSnapshot() {
  return ensureCache();
}
/**
 * 同步更新 session 的 lastScene，不触发新会话。
 *
 * 用于同一次回前台多 hook 携带不同 scene 时，避免重复 lt=1 后补写正确 scene。
 */
function syncLastScene(scene) {
  if (!scene) return;
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return;
  storage.set(KEY_LAST_SCENE, scene);
  cached$2.lastScene = scene;
}

/**
 * 页面路由适配。
 *
 * 私有版痛点（参考 `pageInfo.js#get_route / get_page_route / get_page_vm`）：
 *   - `get_page_route` 失败兜底用 `uni.getStorageSync('_STAT_LAST_PAGE_ROUTE')`，
 *     但这个 key 写入位置散落在 `report.js` 多处，时序复杂、容易脏。
 *   - 百度小程序 `_self.$mp.page.is` 取页面路由，逻辑硬编码在 `get_route` 里，
 *     新平台进来必须改这一处主流程。
 *   - `get_page_vm` 直接调 `getCurrentPages()`：在 `onHide` 之后窗口栈可能为空。
 *
 * 公有版职责：
 *   1. `getCurrentRoute()`：稳定获取当前页 path，支持显式传入 pageVm 与多端兜底。
 *   2. `getCurrentRouteWithQuery()`：取带 query 的完整 fullPath。
 *   3. `parseQuery()`：解析 query string 为对象（不依赖 url-search-params，nvue 兼容）。
 *   4. 全部 try/catch，永远返回 `string` / `object`，不返回 undefined。
 *
 * 与私有版兼容：上行字段 `url`（不含 query）/ `urlref`（前页 url）等仍由
 * `domain/statData` 拼装，本层只提供原料。
 */
/**
 * 判定当前 vm 是页面还是应用（对齐私有版 `pageInfo.js#get_page_types`）。
 *
 * Vue2 下应用前后台走 mixin 的 App `onShow` / `onHide`，不能仅靠 `uni.onAppShow`。
 */
function getPageVmType(vm) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  if (!vm) return null;
  var internalMpType = (_c = (_b = (_a = vm.$) === null || _a === void 0 ? void 0 : _a.type) === null || _b === void 0 ? void 0 : _b.mpType) !== null && _c !== void 0 ? _c : (_d = vm.type) === null || _d === void 0 ? void 0 : _d.mpType;
  if (vm.mpType === 'page' || vm.$mpType === 'page' || ((_e = vm.$mp) === null || _e === void 0 ? void 0 : _e.mpType) === 'page' || ((_f = vm.$options) === null || _f === void 0 ? void 0 : _f.mpType) === 'page' || internalMpType === 'page') {
    return 'page';
  }
  if (vm.mpType === 'app' || vm.$mpType === 'app' || ((_g = vm.$mp) === null || _g === void 0 ? void 0 : _g.mpType) === 'app' || ((_h = vm.$options) === null || _h === void 0 ? void 0 : _h.mpType) === 'app' || internalMpType === 'app') {
    return 'app';
  }
  return null;
}
/**
 * 取栈顶页面实例（vm）。
 *
 * 优先 `getCurrentPages()`；若不可用或栈为空返回 `undefined`。
 */
function getTopPageVm() {
  var _a;
  var fn = getGlobalObject().getCurrentPages;
  if (typeof fn !== 'function') return undefined;
  var pages = tryRun(function () {
    return fn();
  }, []) || [];
  if (!Array.isArray(pages) || pages.length === 0) return undefined;
  var top = pages[pages.length - 1];
  return (_a = top === null || top === void 0 ? void 0 : top.$vm) !== null && _a !== void 0 ? _a : top;
}
/**
 * 取当前页面路径（不含 query）。
 *
 * 取值顺序：
 *   1. 显式 pageVm 优先（mixin 收到的 self/this）。
 *   2. 百度小程序：`vm.$mp.page.is` / `vm.$scope.is`。
 *   3. 通用：`vm.route` → `vm.$scope.route` → `vm.$mp.page.route`。
 *   4. 取栈顶 page 兜底。
 *   5. 全失败返回 ''。
 */
function getCurrentRoute(pageVm) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
  var vm = pageVm !== null && pageVm !== void 0 ? pageVm : getTopPageVm();
  if (!vm) return '';
  if (getPlatform() === 'bd') {
    var r = (_e = (_c = (_b = (_a = vm.$mp) === null || _a === void 0 ? void 0 : _a.page) === null || _b === void 0 ? void 0 : _b.is) !== null && _c !== void 0 ? _c : (_d = vm.$scope) === null || _d === void 0 ? void 0 : _d.is) !== null && _e !== void 0 ? _e : '';
    if (r) return r;
  }
  return (_l = (_h = (_f = vm.route) !== null && _f !== void 0 ? _f : (_g = vm.$scope) === null || _g === void 0 ? void 0 : _g.route) !== null && _h !== void 0 ? _h : (_k = (_j = vm.$mp) === null || _j === void 0 ? void 0 : _j.page) === null || _k === void 0 ? void 0 : _k.route) !== null && _l !== void 0 ? _l : '';
}
/**
 * 取当前页 fullPath（含 query）；无 query 返回与 `getCurrentRoute` 一致。
 *
 * 取值顺序：vm.$page.fullPath → vm.$scope.$page.fullPath → 退化 route。
 * 与私有版一致：fullPath === '/' 时退到 route，避免根路径 query 丢失。
 */
function getCurrentRouteWithQuery(pageVm) {
  var _a, _b;
  var vm = pageVm !== null && pageVm !== void 0 ? pageVm : getTopPageVm();
  if (!vm) return '';
  var page = (_a = vm.$page) !== null && _a !== void 0 ? _a : (_b = vm.$scope) === null || _b === void 0 ? void 0 : _b.$page;
  if (page) {
    if (page.fullPath && page.fullPath !== '/') return page.fullPath;
    if (page.route) return page.route;
  }
  return getCurrentRoute(vm);
}

/**
 * 应用生命周期 + 场景值适配。
 *
 * 公有版职责：
 *   1. 把 `uni.onAppShow / onAppHide / onLaunch` 这一组事件抽象成"订阅 + 解绑"形式，
 *      供 `domain/session` 与 `pipeline/collector` 复用，避免业务层直接吃 uni API。
 *   2. 兜底所有调用：uni 缺失时 unsubscribe 为 noop，订阅失败不抛。
 *   3. `getLaunchScene()`：私有版 `get_scene` 仅限 wx，公有版补全 mp-qq / mp-toutiao /
 *      mp-baidu / 阿里系小程序宿主 / mp-lark / mp-kuaishou，并允许覆写（页面自带 scene）。
 *
 * 注意：本模块不维护订阅注册表（去重逻辑由 `infra/interceptor` 与 `runtime/install`
 * 处理），保持单一职责。
 */
function getUni$9() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 启动时取场景值。优先级：
 *   1. 调用方显式传入 `override`（如页面 onLoad 收到的 options.scene）。
 *   2. `uni.getLaunchOptionsSync().scene`（多端通用）。
 *   3. 不识别的平台返回空字符串。
 *
 * 公有版扩展：所有小程序宿主（`mp-*`，含 wx/qq/tt/bd/阿里系/lark/ks/xhs/jd/harmony 等）
 * 均支持 `getLaunchOptionsSync().scene`，故统一以 `isMp()` 判定，避免逐个平台维护白名单时
 * 漏掉新增小程序端导致 scene 恒为空（H5 / App / 快应用无场景值，返回空串）。
 */
function getLaunchScene(override) {
  if (override !== undefined && override !== null && override !== '') {
    return String(override);
  }
  var u = getUni$9();
  if (typeof (u === null || u === void 0 ? void 0 : u.getLaunchOptionsSync) !== 'function') return '';
  // 仅小程序宿主有有意义的 scene；其它端即便存在 getLaunchOptionsSync 也无场景值。
  if (!isMp()) return '';
  return tryRun(function () {
    var opts = u.getLaunchOptionsSync();
    var scene = opts === null || opts === void 0 ? void 0 : opts.scene;
    return scene === undefined || scene === null ? '' : String(scene);
  }, '');
}

/**
 * uniPush ClientID 适配。
 *
 * 私有版（`core/stat.js#pushEvent`）逻辑：
 *   - 调 `uni.getPushClientId({ success(res){ cid = res.cid } })`，无 cid 直接丢弃。
 *   - 没有超时；某些机型 push 服务异常时，回调永远不来，导致这次 launch 的 push 上报丢失。
 *   - 返回值包在 success 回调里，无法 await，不便 pipeline 串接。
 *
 * 公有版职责：
 *   1. `getPushClientId({ enabled, timeoutMs })` 返回 `Promise<PushClientResult>`，
 *      永不 reject；超时 / 失败 / 关闭统一返回 `{ ok: false, cid: '' }`。
 *   2. `enabled` 默认 false（合规要求显式开启）；调用方应从 `config.uniPushClientID`
 *      透传。
 *   3. 不缓存：业务方需要会话维度复用时在 `domain/push.ts` 中缓存（待 Phase 5 接入）。
 */
function getUni$8() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 异步取 push clientId。
 *
 * 任意异常路径都 resolve（永不 reject），调用方只需根据 `ok` 字段判断是否上报。
 */
function getPushClientId() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _opts$enabled = opts.enabled,
    enabled = _opts$enabled === void 0 ? false : _opts$enabled,
    _opts$timeoutMs = opts.timeoutMs,
    timeoutMs = _opts$timeoutMs === void 0 ? 3000 : _opts$timeoutMs;
  return new Promise(function (resolve) {
    if (!enabled) {
      resolve({
        ok: false,
        cid: '',
        reason: 'disabled'
      });
      return;
    }
    var u = getUni$8();
    if (!u || typeof u.getPushClientId !== 'function') {
      resolve({
        ok: false,
        cid: '',
        reason: 'unsupported'
      });
      return;
    }
    var settled = false;
    var finish = function finish(r) {
      if (settled) return;
      settled = true;
      resolve(r);
    };
    var timer = setTimeout(function () {
      return finish({
        ok: false,
        cid: '',
        reason: 'timeout'
      });
    }, timeoutMs);
    tryRun(function () {
      return u.getPushClientId({
        success: function success(res) {
          clearTimeout(timer);
          var cid = typeof (res === null || res === void 0 ? void 0 : res.cid) === 'string' ? res.cid : '';
          if (!cid) {
            finish({
              ok: false,
              cid: '',
              reason: 'fail'
            });
            return;
          }
          finish({
            ok: true,
            cid: cid
          });
        },
        fail: function fail() {
          clearTimeout(timer);
          finish({
            ok: false,
            cid: '',
            reason: 'fail'
          });
        }
      });
    }, undefined);
  });
}

/**
 * 生命周期 → collector 调度桥。
 *
 * 把 vue mixin / `uni.onAppShow|onAppHide` / push clientId 这些"运行时事件源"
 * 翻译成 collector 的 `report({lt, ...})` 调用，统一处理：
 *   - 会话状态机（ensureSession / markBackground）。
 *   - 入口页登记（entryPage）。
 *   - lastRoute / urlref / urlref_ts 维护。
 *   - 新会话首报：仅发一条 `lt=1`（Launch），新会话字段（sid/cst/fvts/lvts/tvc）随之上行；
 *     `app_show` 新 sid 后立即 **flush(true)**；`page_show`（cst=3）新 sid 在本轮 lt=11
 *     入队后 **flush(true)**（同批内 `LT_ORDER` 保证 lt=1 先于 lt=11）。与 `app_hide` 的
 *     lt=3+flush 一并降低「锚点未送达、后续已用新 sid」的丢失风险（与参数文档对齐；
 *     不再发已废弃的 `lt=0`）。
 *   - push CID 异步抓取后再发 `lt=101`，超时 / 失败静默丢弃。
 *
 * 暴露：
 *   - `bindLifecycle(app, opts?)`：返回 mixin / onAppShow / onAppHide 句柄与
 *     unbind 函数，runtime/install.ts 据此装到 vue & uni 上。
 *   - 内部句柄（`onLaunch / onAppShow / onAppHide / onPageShow / onPageHide / onError`）
 *     单独导出便于单测精准触发。
 *
 * 注意：本模块**不直接**依赖任何 adapter（除 `getCurrentRoute*` 与 `getLaunchScene`），
 * adapter 调用全部走 `tryRun` 兜底，单端缺失不影响调度。
 */
var EMPTY_TITLE_SNAP = {
  ttn: '',
  ttpj: '',
  ttc: ''
};
/** 模块级状态。`bindLifecycle` 返回的 unbind 仅断订阅，不重置 state。 */
var state$1 = {
  lastRoute: '',
  lastRouteFull: '',
  beforeLastRoute: '',
  beforeLastRouteFull: '',
  lastRouteEnterTime: 0,
  lastPageTitleSnap: Object.assign({}, EMPTY_TITLE_SNAP),
  lastIey: false,
  prevIey: false,
  isHide: false,
  wasBackgrounded: false,
  pendingBackgroundResume: false,
  backgroundEnteredAt: 0,
  suppressNextPageLogAfterResume: false,
  backgroundResumeLt1At: 0
};
/** Vue2 H5 hide 过程中偶发 page onShow（间隔≈0s），低于此阈值不消费 pending。 */
var BACKGROUND_RESUME_DEBOUNCE_SEC = 1;
/** 同一次回前台多 hook 重复 lt=1 的去重窗口（秒）。 */
var BACKGROUND_RESUME_LT1_DEDUP_SEC = 3;
/** 小程序等：page onHide 延迟判定「真进后台」；切页会在短时内 onShow 并取消。 */
var PAGE_APP_HIDE_DEFER_MS = 120;
var pageAppHideDeferTimer;
/**
 * Vue3 小程序等已绑定 `uni.onAppShow` 时，后台恢复应仅由 `handleAppShow` 消费。
 *
 * mixin / page onShow 过早消费会在 QQ 等端与 uni 回调形成双 hook，且 scene 不一致
 * （如 2001 vs 1011）导致重复 lt=1。Vue2 / H5 仍走 mixin 提前消费以适配 Page 先于 App onShow。
 */
function shouldEarlyConsumeBackgroundResumeInMixin() {
  return !shouldBindUniAppLifecycle();
}
/**
 * 记录本进程内最近一次后台恢复 lt=1 上报时刻。
 */
function markBackgroundResumeLt1Emitted(now) {
  state$1.backgroundResumeLt1At = now;
}
/**
 * 同一次回前台是否已在去重窗口内上报过后台恢复 lt=1。
 */
function shouldSkipDuplicateBackgroundResumeLt1(now) {
  return state$1.backgroundResumeLt1At > 0 && now - state$1.backgroundResumeLt1At <= BACKGROUND_RESUME_LT1_DEDUP_SEC;
}
/**
 * 取消 page onHide 触发的延迟进后台判定（Vue2/Vue3 共用）。
 */
function cancelPageAppHideDefer() {
  if (pageAppHideDeferTimer !== undefined) {
    clearTimeout(pageAppHideDeferTimer);
    pageAppHideDeferTimer = undefined;
  }
}
/**
 * H5 进后台时部分工程只触发 page onHide（Vue2/Vue3 均可能出现），
 * 需在 visibility 已为 hidden 时补记 lt=3；普通切页不会满足 hidden。
 */
function tryAppHideFromPageOnHideWhenH5Hidden(app, opts) {
  var _a;
  if (!isH5()) return;
  if (state$1.pendingBackgroundResume) return;
  var vis = (_a = globalThis.document) === null || _a === void 0 ? void 0 : _a.visibilityState;
  if (vis === 'hidden') {
    handleAppHide(app, opts);
  }
}
/**
 * 小程序等非 H5：page onHide 后短时延迟补记 lt=3；若随后 page onShow 则取消（切页）。
 */
function tryAppHideFromPageOnHideWhenMpDefer(app, opts) {
  if (isH5()) return;
  if (state$1.pendingBackgroundResume) return;
  cancelPageAppHideDefer();
  pageAppHideDeferTimer = setTimeout(function () {
    pageAppHideDeferTimer = undefined;
    if (state$1.pendingBackgroundResume) return;
    handleAppHide(app, opts);
  }, PAGE_APP_HIDE_DEFER_MS);
}

/**
 * Vue2 部分端进后台只触发 page onHide，须在此时补 `handleAppHide`。
 *
 * 普通切页也会触发 page onHide，**不能**无条件补记（否则多报 lt=3）。
 * 对齐私有版 `pageHide`：仅当 `__licationHide` 为真时不再发页面离开；此处等价于：
 *   - H5：`document.visibilityState === 'hidden'` 才补记；
 *   - 其它端：短时延迟，若下一页 onShow 则取消（切页），否则视为进后台。
 */
function tryVue2AppHideFromPageOnHide(app, opts) {
  if (state$1.pendingBackgroundResume) return;
  if (isH5()) {
    tryAppHideFromPageOnHideWhenH5Hidden(app, opts);
    return;
  }
  tryAppHideFromPageOnHideWhenMpDefer(app, opts);
}

/**
 * 取 collector；未 install 时返回 undefined（调用方需负责 noop）。
 */
function safeCollector(app) {
  return app.getCollector();
}
/**
 * 将 onLaunch / onShow 透传的 path 归一为 `markEntryPage` 使用的 route（去 query、去前导 `/`）。
 *
 * 与 `getCurrentRoute()` 常见返回值对齐，避免入口登记与实际页面 path 不一致。
 */
function normalizePathForEntryMark(raw) {
  var _a;
  if (!raw || typeof raw !== 'string') return '';
  var noQuery = (_a = raw.split('?')[0]) !== null && _a !== void 0 ? _a : '';
  return noQuery.startsWith('/') ? noQuery.slice(1) : noQuery;
}
/**
 * 新会话首报：仅发一条 `lt=1`（Launch），新会话字段随之上行。
 *
 * 重要约束（修复 lvts=0 / lvts 缺失缺陷）：
 *   - 进程内首次 lt=1（cold_launch）调用 `buildVisitFields`；
 *   - cst=2/3 新会话 lt=1 调用 `buildVisitFieldsForSessionRenewal`，仍携带 fvts/lvts/tvc，
 *     避免 lvts 缺失被服务端误判为新用户。
 *   - 通过 `firstVisitEmittedInProcess` 哨兵区分上述两条路径。
 *   - `cst` 入参仅用于将来可能的本地侧打印 / 监控；上行字段已由 statData 从 session
 *     snapshot 中读取（出口字段名为 `cst`）。
 *   - `url` 参数：参数文档要求 `lt=1` 携带当前启动页的完整 url；冷启动 / app_show
 *     可从 launch options.path 兜底；page_show 触发的 cst=3 由调用方直接传当前页路径。
 */
function reportNewSession(c, _cst, scene, now, attachVisit) {
  var url = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : '';
  var visit;
  if (attachVisit && !firstVisitEmittedInProcess) {
    firstVisitEmittedInProcess = true;
    visit = tryRun(function () {
      return buildVisitFields(now);
    }, undefined);
  } else {
    // 续会话（attachVisit=false），或同进程内冷启 lt=1 已发过又被二次触发
    // （attachVisit=true 但 firstVisitEmittedInProcess 已 true）：都复用 renewal 字段，
    // 确保 lt=1 始终携带 fvts/lvts/tvc，杜绝"裸 lt=1 缺 lvts 被服务端按新增计入"。
    visit = tryRun(function () {
      return buildVisitFieldsForSessionRenewal(now);
    }, undefined);
  }
  var payload = {
    lt: LT.Launch,
    t: now,
    sc: scene,
    visit: visit
  };
  // url 仅当非空时携带；避免 lt=1 上行体出现 url=""（参数文档要求 url 至多 255 字符，但允许缺省）。
  if (url) payload.url = url;
  c.report(payload);
}
/** 进程内是否已发过首批访问字段（fvts/lvts/tvc）。 */
var firstVisitEmittedInProcess = false;
/**
 * 标题三元组快照代数：hide 优先写入快照并 ++；show 尾部 microtask 携带快照时的代数，
 * 若已被 hide 抢先递增则丢弃 microtask，避免「新页刚灌的 ttpj」顶替「离开页」应有的 ttn/ttc。
 */
var titleSnapGeneration = 0;
/** 在同步栈清空后再采样标题，确保晚于页面自己的 onShow / setNavigationBarTitle。 */
function scheduleDeferredTitleSnapshot() {
  var gen = titleSnapGeneration;
  var run = typeof queueMicrotask === 'function' ? queueMicrotask : function (fn) {
    void Promise.resolve().then(fn);
  };
  run(function () {
    tryRun(function () {
      if (gen !== titleSnapGeneration) return;
      state$1.lastPageTitleSnap = Object.assign({}, getCurrentTitle());
    }, undefined);
  });
}
/**
 * App.onLaunch：冷启动入口。
 *
 * 流程：
 *   1. ensureSession('cold_launch') → cst=1，必产新 session。
 *   2. 发一条 lt=1（携带 sid/cst/fvts/lvts/tvc/sc/url）。
 *   3. 异步抓 push CID，成功后发 lt=101。
 *   4. 兜底 onLaunch options 可能携带 scene / path（小程序）；path 透传成 lt=1 的 url。
 */
function handleLaunch(app) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var c = safeCollector(app);
  if (!c) return;
  var now = nowSec();
  var scene = tryRun(function () {
    return getLaunchScene(options.scene);
  }, '');
  var result = tryRun(function () {
    return ensureSession('cold_launch', {
      now: now,
      scene: scene
    });
  }, null);
  if (!result) return;
  // 冷启动同样视为新会话：清旧入口登记，再按 launch path 登记入口，最后发 lt=1（不含 iey，入口仅 lt=11）。
  tryRun(function () {
    return clearEntry();
  }, undefined);
  var url = options.path || '';
  var entryKey = normalizePathForEntryMark(url);
  if (entryKey) {
    tryRun(function () {
      return markEntryPage(entryKey);
    }, undefined);
  }
  reportNewSession(c, result.cst || CST.ColdLaunch, scene, now, true, url);
  if (opts.enablePush) {
    void getPushClientId({
      enabled: true,
      timeoutMs: opts.pushTimeoutMs
    }).then(function (r) {
      if (!r.ok || !r.cid) return;
      var c2 = safeCollector(app);
      if (!c2) return;
      c2.report({
        lt: LT.Push,
        cid: r.cid,
        t: nowSec()
      });
    }).catch(function (e) {
      return logger.warn('[uni统计 2.0] push cid fetch failed', e);
    });
  }
}
/**
 * 消费「从后台回前台」会话判定（cst=2）；返回 true 表示已处理（含防抖跳过但仍保留 pending）。
 *
 * Vue2：Page onShow 常早于 App onShow，且 hide 过程中可能误触发一次 page onShow，
 * 若在那时清空 pending/wasBackgrounded，App onShow 将看不到后台标记（用户截图现象）。
 */
function tryConsumeBackgroundResume(app) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var _from = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'unknown';
  if (!state$1.pendingBackgroundResume) {
    return false;
  }
  var bgEnterAt = state$1.backgroundEnteredAt;
  if (bgEnterAt <= 0) {
    return false;
  }
  var c = safeCollector(app);
  if (!c) {
    return false;
  }
  var now = nowSec();
  var elapsed = now - bgEnterAt;
  if (elapsed < BACKGROUND_RESUME_DEBOUNCE_SEC) {
    state$1.suppressNextPageLogAfterResume = true;
    return true;
  }
  state$1.wasBackgrounded = false;
  state$1.suppressNextPageLogAfterResume = true;
  state$1.lastRouteEnterTime = now;
  var scene = tryRun(function () {
    return getLaunchScene(options.scene);
  }, '');
  var result = tryRun(function () {
    return ensureSession('app_show', {
      now: now,
      scene: scene,
      backgroundEnteredAt: bgEnterAt
    });
  }, null);
  state$1.pendingBackgroundResume = false;
  state$1.backgroundEnteredAt = 0;
  if (!result || !result.isNew) {
    return true;
  }
  tryRun(function () {
    return clearEntry();
  }, undefined);
  var url = options.path || state$1.lastRoute || '';
  var entryKey = normalizePathForEntryMark(url);
  if (entryKey) {
    tryRun(function () {
      return markEntryPage(entryKey);
    }, undefined);
  }
  reportNewSession(c, result.cst || CST.BackgroundTimeout, scene, now, false, url);
  markBackgroundResumeLt1Emitted(now);
  void c.flush(true).catch(function (e) {
    return logger.warn('[uni统计 2.0] flush after new session (app_show) failed', e);
  });
  return true;
}
/**
 * 应用从后台进入前台。
 *
 * 流程：
 *   1. `tryConsumeBackgroundResume`（pending）→ ensureSession('app_show') / cst=2。
 *   2. isNew=true 时发一条 lt=1，并 **flush(true)**。
 *   3. 无 pending 时仅处理 scene 变化等（少见）。
 */
function handleAppShow(app) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  if (tryConsumeBackgroundResume(app, options, opts, 'handleAppShow')) return;
  var c = safeCollector(app);
  if (!c) return;
  var now = nowSec();
  var scene = tryRun(function () {
    return getLaunchScene(options.scene);
  }, '');
  if (shouldSkipDuplicateBackgroundResumeLt1(now)) {
    tryRun(function () {
      return syncLastScene(scene);
    }, undefined);
    return;
  }
  var result = tryRun(function () {
    return ensureSession('app_show', {
      now: now,
      scene: scene
    });
  }, null);
  if (!result || !result.isNew) {
    return;
  }
  tryRun(function () {
    return clearEntry();
  }, undefined);
  var url = options.path || state$1.lastRoute || '';
  var entryKey = normalizePathForEntryMark(url);
  if (entryKey) {
    tryRun(function () {
      return markEntryPage(entryKey);
    }, undefined);
  }
  reportNewSession(c, result.cst || CST.BackgroundTimeout, scene, now, false, url);
  markBackgroundResumeLt1Emitted(now);
  void c.flush(true).catch(function (e) {
    return logger.warn('[uni统计 2.0] flush after new session (app_show) failed', e);
  });
}
/**
 * 应用进入后台。
 *
 * 流程：
 *   1. markBackground(now)：写 bgTs，让下次 app_show 能算超时。
 *   2. 若存在当前页且启用页面日志：先发一条 lt=11，闭合"离开当前页"语义（含 url/urlref/urlref_ts/iey/ppiey/title）。
 *   3. 再发 lt=3：保留"应用进入后台"语义（urlref=urlref_ts 指向后台前最后可见页）。
 *   4. 进入后台后强制 flush（force=true），尽量在被 kill 前送出。
 */
function handleAppHide(app) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (state$1.pendingBackgroundResume) return;
  var c = safeCollector(app);
  if (!c) return;
  var now = nowSec();
  state$1.wasBackgrounded = true;
  state$1.pendingBackgroundResume = true;
  state$1.backgroundEnteredAt = now;
  tryRun(function () {
    return markBackground(now);
  }, undefined);
  var deltaStay = state$1.lastRouteEnterTime > 0 ? now - state$1.lastRouteEnterTime : 0;
  var stayed = clampUrlrefStaySec(deltaStay);
  if (state$1.lastRoute && opts.enablePageLog !== false) {
    var exitedUrl = state$1.lastRouteFull || state$1.lastRoute;
    var ref = state$1.beforeLastRouteFull || state$1.beforeLastRoute || '';
    var snap = state$1.lastPageTitleSnap;
    var payload = {
      lt: LT.Page,
      t: now,
      url: exitedUrl,
      urlref_ts: stayed,
      iey: state$1.lastIey,
      ppiey: state$1.prevIey,
      ttn: snap.ttn,
      ttpj: snap.ttpj,
      ttc: snap.ttc
    };
    if (ref) payload.urlref = ref;
    c.report(payload);
    if (state$1.lastIey) {
      tryRun(function () {
        return markEntryDeparted();
      }, undefined);
      state$1.lastIey = false;
    }
  }
  c.report({
    lt: LT.Hide,
    t: now,
    urlref: state$1.lastRoute,
    urlref_ts: stayed
  });
  void c.flush(true).catch(function (e) {
    return logger.warn('[uni统计 2.0] flush on hide failed', e);
  });
}
/**
 * Page.onShow：页面前台展示。
 *
 * `lt=11`（页面日志）在**进入新页**的 `onShow` 触发，但语义描述的是**刚刚离开的页面**
 *（只有离开后才能闭合停留时长、导航栏标题等）：
 *
 *   - `url`：离开页的完整路径（含 query），来自上一次 onShow 结束时登记的 `lastRouteFull`。
 *   - `urlref`：再上一层的来源页（「上上个页面」），来自 `beforeLastRouteFull`；
 *     首次从启动页外跳（只有一层来源）时不带 `urlref`。
 *   - `urlref_ts`：离开页停留秒数（`now - lastRouteEnterTime`，不足 1 秒按 1 秒，对齐私有版）。
 *   - `iey` / `ppiey`：分别对应**离开页**是否仍为有效入口、`urlref` 指向页是否仍为有效入口
 *     （会话内仅**首次离开**登记入口为 1；循环回到入口后再离开不算）。
 *   - `ttn` / `ttpj` / `ttc`：三维独立内存（API 导航栏 / pages.json / uni.report('title')），
 *     **同一事件可同时非空**。离开页快照优先在 **`onHide` 且 `clearPageTitle` 之前**落盘；
 *     无 hide 场景依赖 **microtask**（晚于业务 `onShow`）— 由 `titleSnapGeneration` 防止被下一页 show 尾部误覆盖。
 *
 * 首次应用内 onShow（无前序页面）不发 `lt=11`。`enablePageLog=false` 时跳过整段 `lt=11`。
 */
function handlePageShow(app, vm) {
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var c = safeCollector(app);
  if (!c) return;
  if (state$1.pendingBackgroundResume && shouldEarlyConsumeBackgroundResumeInMixin()) {
    tryConsumeBackgroundResume(app, {}, opts, 'handlePageShow');
  }
  var now = nowSec();
  var route = tryRun(function () {
    return getCurrentRoute(vm);
  }, '');
  var url = tryRun(function () {
    return getCurrentRouteWithQuery(vm);
  }, '') || route;
  /**
   * H5/部分端存在"App.onShow 也会打到 mixin onShow"的情况，此时 this 并非页面 vm，
   * route/fullPath 为空。该事件应由 `handleAppShow` 处理，不能当 page_show。
   */
  if (!route && !url) return;
  var result = tryRun(function () {
    return ensureSession('page_show', {
      now: now
    });
  }, null);
  if (!result) return;
  // 每页重置「自定义上报标题」维（ttc）；注入 pages.json 导航标题 → `ttpj`。
  //
  // **禁止**在此处调用 `clearPageTitle()`：uni-app 页面 `onLoad` 早于统计 mixin 的 `onShow`，
  // 业务常在 `onLoad` 里 `uni.setNavigationBarTitle`，拦截器已写入 `ttn`；若此处再清 page，
  // 会把刚设好的 ttn 抹掉。**跨页**时由 `handlePageHide` 在快照后 `clearPageTitle` 即可。
  tryRun(function () {
    return setReportTitle('');
  }, undefined);
  tryRun(function () {
    return setConfigTitle(getPagesJsonNavigationTitle(route));
  }, undefined);
  if (result.isNew) {
    // 新会话：清 entry → 先登记当前页为会话入口（与 lt=1「落地即入口」一致）→ 再发 lt=1。
    tryRun(function () {
      return clearEntry();
    }, undefined);
  }
  if (route) {
    tryRun(function () {
      return markEntryPage(route);
    }, undefined);
  }
  if (result.isNew) {
    // cst=3：复用 committed visit 字段，与私有版 sendReportRequest 对齐。
    // 注意：lt=1（新会话首报）**不受** enablePageLog 控制 —— 与私有版语义一致，
    // is_page_report 仅拦截 pageShow/pageHide，不影响 launch/appShow/appHide。
    reportNewSession(c, result.cst || CST.PageInactiveTimeout, '', now, false, url);
  }
  // 存在上一页 → 发 lt=11：描述「离开的上一页」，而非当前 vm 所在页。
  var shouldSuppressPageLog = state$1.suppressNextPageLogAfterResume;
  if (state$1.lastRoute && opts.enablePageLog !== false && !shouldSuppressPageLog) {
    var deltaStay = state$1.lastRouteEnterTime > 0 ? now - state$1.lastRouteEnterTime : 0;
    var stayed = clampUrlrefStaySec(deltaStay);
    var exitedUrl = state$1.lastRouteFull || state$1.lastRoute;
    var ref = state$1.beforeLastRouteFull || state$1.beforeLastRoute || '';
    var snap = state$1.lastPageTitleSnap;
    var payload = {
      lt: LT.Page,
      t: now,
      url: exitedUrl,
      urlref_ts: stayed,
      // 离开页是否入口页 / urlref 指向页是否入口页（进入新页前状态尚未被本轮覆盖）。
      iey: state$1.lastIey,
      ppiey: state$1.prevIey
    };
    if (ref) payload.urlref = ref;
    // 三维并列上行，不因其一存在而省略其它；空串由 builder/omit 统一处理
    payload.ttn = snap.ttn;
    payload.ttpj = snap.ttpj;
    payload.ttc = snap.ttc;
    c.report(payload);
    if (state$1.lastIey) {
      tryRun(function () {
        return markEntryDeparted();
      }, undefined);
    }
  }
  // 轮换路由链：当前页在下一轮成为「上一页」。
  state$1.beforeLastRoute = state$1.lastRoute;
  state$1.beforeLastRouteFull = state$1.lastRouteFull;
  state$1.prevIey = state$1.lastIey;
  state$1.lastIey = !!route && tryRun(function () {
    return isEntryForIey(route);
  }, false);
  state$1.lastRoute = route;
  state$1.lastRouteFull = url;
  state$1.lastRouteEnterTime = now;
  state$1.suppressNextPageLogAfterResume = false;
  // 不在此处同步快照：此时 lastRoute 已指向新页，getCurrentTitle 会是新页 ttpj+空 ttn，造成顶替。
  // 离开页快照见 handlePageHide（优先）；否则见 scheduleDeferredTitleSnapshot。
  scheduleDeferredTitleSnapshot();
  state$1.isHide = false;
  // cst=3 新会话：本 tick 内可能已入队 lt=1 与（若有上一页）lt=11；serializer 按 LT_ORDER
  // 保证同批内 lt=1 先于 lt=11。此处强制 flush，避免仍等 reportInterval 才被杀死丢锚点。
  if (result.isNew) {
    void c.flush(true).catch(function (e) {
      return logger.warn('[uni统计 2.0] flush after new session (page_show) failed', e);
    });
  }
}
/**
 * Page.onHide / Page.onUnload：页面隐藏 / 卸载。
 *
 * 私有版用 `isHide` 区分 onUnload 是隐藏还是真离开；本模块同样兼容。
 *
 * 公有版调整（与 `docs/uni统计上报参数.md` 对齐）：
 *   - `lt=11` 不在 onHide 上报；页面离开闭环由「下一次 `handlePageShow` 或 `handleAppHide`」触发。
 *   - onHide 仅做收尾：标记 isHide、清掉自定义 title，避免下次新页空标题。
 *   - lastRoute / lastRouteEnterTime / lastIey 保持不变，由 `handlePageShow` 统一切换。
 */
function handlePageHide(app, _vm) {
  var c = safeCollector(app);
  if (!c) return;
  state$1.isHide = true;
  // 离开前快照：此时仍保留「本页」ttpj/ttn/ttc；清空 page 维后仅丢 ttn，故必须先快照
  titleSnapGeneration++;
  state$1.lastPageTitleSnap = Object.assign({}, getCurrentTitle());
  tryRun(function () {
    return clearPageTitle();
  }, undefined);
}
/**
 * 已经被本模块"异步重抛"过的错误实例，用于阻断 `onError → 重抛 → onError` 死循环。
 *
 * ## 选 WeakSet 的原因
 *   - 弱引用语义：业务方在外部 catch 这些 error 后，error 仍可被 GC，不内存泄漏。
 *   - uni-app 全端原生支持（H5 / 微信/支付宝/百度/字节 等小程序 / App-iOS/Android /
 *     nvue / uvue / 鸿蒙）—— vue runtime 自身大量使用 WeakSet/WeakMap 做响应式，
 *     任何不支持 WeakSet 的环境，vue 本身就起不来。
 *
 * ## 为什么仍然加 typeof 守卫
 *   作为 SDK 必须 defensive。万一极端环境（自定义沙箱阉割、业务代码 `delete
 *   globalThis.WeakSet`、SSR mock 等）导致 `new WeakSet()` 抛错，会让整个统计模块
 *   在初始化期 `ReferenceError` 加载失败 —— 过激的失败模式。
 *
 *   降级策略：退化为 has=false / add=noop 的 stub。后果是失去防重入保护，但 SDK
 *   仍可正常工作；最坏情况（小程序端 setTimeout 重抛被 mixin 二次接住）会触发
 *   一次额外的 setTimeout（仍是异步、不会同步阻塞），第二次 setTimeout 抛出后会
 *   到达全局 onError，仍然不会无限循环 —— 影响完全可控。
 *
 * ## 仅处理 object 类型
 *   非 object 错误（极少见的 `throw 'string'` / `throw 42` 等）无法进 WeakSet；
 *   且重抛非 object 在多数端的全局 onError 不会再次触发 vue mixin 的 onError，
 *   无重入风险，无需特殊处理。
 */
var rethrownErrors = typeof WeakSet === 'function' ? new WeakSet() :
// 极端环境降级：has=false 永不命中，add=noop；本模块只用 has/add 两个方法，
// 其它方法（delete / [Symbol.toStringTag]）调用方不依赖，类型断言即可。
{
  has: function has() {
    return false;
  },
  add: function add() {
    return rethrownErrors;
  }
};
/**
 * onError：上报错误（lt=31）+ 异步重抛，让错误回归原生 "Uncaught Error" 通路。
 *
 * ## 设计目标：统计是**旁路监听**，绝不侵入业务方的报错体验
 *
 * ### 私有版（含早期公有版）的两种错误做法都不达标
 *
 * 1. **私有版 `src/index.js#onError`**：仅 `stat.error(e)`，**完全吞掉错误**。
 *    一旦 mixin 注册了 onError，uni-app/Vue 视为业务已处理 → Vue 不再 console.error
 *    → 业务方在 H5 端排错时控制台一片空白，看不到任何 stack。
 *
 * 2. **早期公有版 `console.error(e)` 兜底**：能看到 stack，但 devtools 会把
 *    `console.error` 的**调用文件**（即 SDK 路径 `uni-stat-public.es.js:行号`）
 *    显示在控制台日志右侧的"来源"列。业务方误以为统计 SDK 出现在他们的错误栈里，
 *    与"旁路监听"承诺相悖。
 *
 * ### 当前方案：`setTimeout(() => { throw e }, 0)` 异步重抛（**仅非小程序**）
 *
 * - **H5 / App 等**：错误进入浏览器 / 原生 "Uncaught Exception" 通路（同 `window.onerror`），
 *   与**完全没接入统计**时的默认行为一致，且控制台「来源」指向用户任务而非 SDK。
 *
 * - **各小程序（`mp-*`）**：**不重抛**。运行时已在首次异常路径打印 `MiniProgramError` 等；
 *   若再 `setTimeout(throw)`，会二次进入全局 `onError`，且微信往往传入**新的包装对象**，
 *   `WeakSet` 无法按引用去重 → 多条 `lt=31`、控制台刷屏。统计在此只做旁路上报。
 *
 * ### 防重入（主要针对仍走重抛的环境）
 *
 * 重抛后可能被二次回调；用 `rethrownErrors`(WeakSet) 标记已处理的 error 实例。
 *
 * ### 顺序
 *
 * 1. **先标记重入防护** —— 防止极端竞态下 setTimeout 在同步上报完成前已 fire。
 * 2. **再上报** —— 同步执行，确保 lt=31 一定入队。
 * 3. **非小程序**：**最后**异步重抛 —— `setTimeout 0` 排到下一 task；小程序端跳过此步。
 *
 * 外层 `try/catch` 仅兜底 `reportError` 自身抛错（与私有版一致）；`tryRun` 兜底
 * `setTimeout` 在极端环境（如 SSR / 被 mock 的 timer）下不可用的情况。
 */
function handleError(app, e) {
  var isObj = (0, _typeof2.default)(e) === 'object' && e !== null;
  if (isObj && rethrownErrors.has(e)) return;
  if (isObj) rethrownErrors.add(e);
  try {
    app.reportError(e);
  } catch (err) {
    logger.warn('[uni统计 2.0] handleError failed', err);
  }
  if (isMp()) {
    return;
  }
  tryRun(function () {
    setTimeout(function () {
      throw e;
    }, 0);
  }, undefined);
}
function getUni$7() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 是否由 mixin 分发 App 级 onShow/onHide（对齐私有版 `stat.show` / `stat.hide`）。
 *
 * - Vue2：始终走 mixin（`load_stat` 不注册 uni.onAppShow/Hide）。
 * - Vue3：仅 H5 / nvue 走 mixin；小程序等走 `uni.onAppShow` / `onAppHide`。
 *
 * 使用赋值而非连续 `return`：公有版 dist 经 Rollup 打包时，连续 return 会导致
 * `#ifdef VUE3` 分支被 tree-shake；应用构建再剥离 `#ifndef VUE3` 后函数体为空 → undefined。
 */
function shouldMixinDispatchAppLifecycle() {
  var result = isH5() || getPlatform() === 'n' || isNvue();
  result = true;
  return result;
}
/**
 * 是否注册 `uni.onAppShow` / `onAppHide`（对齐私有版 `index.js#load_stat` VUE3 分支）。
 *
 * 仅 Vue3 且非 H5、非 nvue（即小程序等）为 true；Vue2 必须为 false。
 */
function shouldBindUniAppLifecycle() {
  var result = !isH5() && getPlatform() !== 'n' && !isNvue();
  result = false;
  return result;
}
var uniAppHookRegistry = {
  showBound: false,
  hideBound: false,
  appShowCb: undefined,
  appHideCb: undefined
};
/**
 * 订阅应用级 `uni.onAppShow` / `onAppHide`；`uni` 或 API 未就绪时返回 false，可稍后重试。
 *
 * show/hide 分别绑定：避免 `onAppShow` 晚就绪时连 `onAppHide` 也无法注册（lt=3 缺失）。
 */
function tryBindUniAppLifecycle(app) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (!shouldBindUniAppLifecycle()) return false;
  var u = getUni$7();
  if (!u) return false;
  if (!uniAppHookRegistry.showBound && typeof u.onAppShow === 'function') {
    uniAppHookRegistry.appShowCb = function (e) {
      return handleAppShow(app, e !== null && e !== void 0 ? e : {}, opts);
    };
    tryRun(function () {
      return u.onAppShow(uniAppHookRegistry.appShowCb);
    }, undefined);
    uniAppHookRegistry.showBound = true;
  }
  if (!uniAppHookRegistry.hideBound && typeof u.onAppHide === 'function') {
    uniAppHookRegistry.appHideCb = function () {
      return handleAppHide(app, opts);
    };
    tryRun(function () {
      return u.onAppHide(uniAppHookRegistry.appHideCb);
    }, undefined);
    uniAppHookRegistry.hideBound = true;
  }
  return uniAppHookRegistry.showBound && uniAppHookRegistry.hideBound;
}
/** 解绑 `tryBindUniAppLifecycle` 注册的回调。 */
function unbindUniAppLifecycle() {
  if (!uniAppHookRegistry.showBound && !uniAppHookRegistry.hideBound) return;
  var cur = getUni$7();
  if (uniAppHookRegistry.showBound && uniAppHookRegistry.appShowCb && (cur === null || cur === void 0 ? void 0 : cur.offAppShow)) {
    tryRun(function () {
      return cur.offAppShow(uniAppHookRegistry.appShowCb);
    }, undefined);
  }
  if (uniAppHookRegistry.hideBound && uniAppHookRegistry.appHideCb && (cur === null || cur === void 0 ? void 0 : cur.offAppHide)) {
    tryRun(function () {
      return cur.offAppHide(uniAppHookRegistry.appHideCb);
    }, undefined);
  }
  uniAppHookRegistry.showBound = false;
  uniAppHookRegistry.hideBound = false;
  uniAppHookRegistry.appShowCb = undefined;
  uniAppHookRegistry.appHideCb = undefined;
}
/**
 * 装配 vue mixin；Vue3 小程序等另由 `tryBindUniAppLifecycle` 订阅 uni 应用前后台。
 *
 * 与私有版 `src/index.js` + `core/stat.js#show|hide` 对齐：
 *   - Vue2：仅 `Vue.mixin`，App/Page 均在 mixin 的 onShow/onHide 内分支。
 *   - Vue3：H5/nvue 的 App 前后台在 mixin；其它端用 uni.onAppShow/onAppHide。
 */
function bindLifecycle(app) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var bound = true;
  var mixin = {
    onLaunch: function onLaunch() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      handleLaunch(app, options, opts);
    },
    onLoad: function onLoad() {
      // 保留钩子位，用于未来扩展（query 收集等）；当前 noop。
    },
    onShow: function onShow() {
      var vmType = getPageVmType(this);
      cancelPageAppHideDefer();
      if (state$1.pendingBackgroundResume && shouldEarlyConsumeBackgroundResumeInMixin()) {
        tryConsumeBackgroundResume(app, {}, opts, 'mixin.onShow');
      }
      state$1.isHide = false;
      if (vmType === 'page') {
        handlePageShow(app, this, opts);
      }
      if (shouldMixinDispatchAppLifecycle() && vmType === 'app') {
        handleAppShow(app, {}, opts);
      }
    },
    onHide: function onHide() {
      state$1.isHide = true;
      if (getPageVmType(this) === 'page') {
        handlePageHide(app);
        tryVue2AppHideFromPageOnHide(app, opts);
      }
      if (shouldMixinDispatchAppLifecycle() && getPageVmType(this) === 'app' && !state$1.pendingBackgroundResume) {
        handleAppHide(app, opts);
      }
    },
    onUnload: function onUnload() {
      if (state$1.isHide) {
        state$1.isHide = false;
        return;
      }
      handlePageHide(app);
    },
    onError: function onError(e) {
      handleError(app, e);
    }
  };
  if (shouldBindUniAppLifecycle()) {
    tryBindUniAppLifecycle(app, opts);
  }
  return {
    mixin: mixin,
    tryBindUniAppHooks: function tryBindUniAppHooks() {
      return shouldBindUniAppLifecycle() && tryBindUniAppLifecycle(app, opts);
    },
    unbind: function unbind() {
      if (!bound) return;
      bound = false;
      unbindUniAppLifecycle();
    }
  };
}

/**
 * 公有版常量与可配置项的集中定义（版本号、URL、超时阈值等）。
 *
 * 该模块只导出**编译期常量**与**默认值**；运行时可变配置走 `runtime/StatApp` 注入。
 */
/**
 * 上行字段 `usv` 取值：**uni-app 编译器版本号**（与权威参数文档
 * `docs/uni统计上报参数.md` 中 `usv: "4.24"` 示例对齐）。
 *
 * 与私有版 `src/config.ts` 保持同源做法：直接读 `process.env.UNI_COMPILER_VERSION`，
 * 由 uni-cli 在用户应用打包阶段通过 vite `define` 替换成字面量字符串；
 * 运行时取不到时回退为空串，避免拼到 URL 时变成 `undefined`。
 *
 * 注意：这里**不再**硬编码统计实现版本。统计入口由 `src/plugin/index.ts`
 * 的统计类型（`public` / `private`）控制；
 * 与 `usv` 字段无关。
 */
var STAT_VERSION_PUBLIC = "5.39" || false;
/** 1.0 通道（HTTP）默认上报地址。 */
var STAT_URL = 'https://tongji.dcloud.io/uni/stat';
/** H5 image 兜底通道（绕过跨域）。 */
var STAT_H5_URL = 'https://tongji.dcloud.io/uni/stat.gif';
/** 默认上报间隔（秒）。queue 节流阈值。 */
var REPORT_INTERVAL_SEC = 10;
/** HTTP 协议层最大重试次数（含首次）。 */
var HTTP_MAX_RETRIES = 3;
/** Cloud 协议层最大重试次数（含首次）。 */
var CLOUD_MAX_RETRIES = 2;
/** Image 协议层最大重试次数（含首次）。 */
var IMAGE_MAX_RETRIES = 2;
/** 重试基础延迟（指数退避）。 */
var RETRY_BASE_DELAY_MS = 1000;
/**
 * 微信小程序是否用 `wx.preloadAssets` + `WebTrack.gif` GET 上报。
 *
 * - `true`（默认）：`mp-weixin` 走 preload 信标；无 API 时回退 `uni.request` GET。
 * - `false`：微信与其它宿主一样走 `uni.request` GET（query 与 H5 一致）。
 *
 * 可在 `createImageChannel({ mpWeixinPreloadReport: false })` 覆盖。
 */
var MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT = true;
/**
 * 微信 `wx.preloadAssets` 单次等待上限（ms）。
 *
 * 冷启动首包常慢于 10s（DNS/TLS/首连），而 image 通道默认 `timeoutMs=10000` 会先于
 * `success` 触发 SDK 超时；Network 里请求可能已是 200。默认放宽到 30s，`uni.request` GET 仍用 10s。
 */
var MP_WEIXIN_PRELOAD_TIMEOUT_MS = 30000;
/**
 * 微信小程序 preload 冷启动首包 flush 延迟（ms）。
 *
 * `onLaunch` 入队 lt=1 后，`queue.shouldFlush()` 会因 `lastFlushAt=0` 立即为 true；
 * 若在 App 尚未完成启动时调用 `wx.preloadAssets`，易出现 30s 无 success。延迟后再 flush，
 * 用于验证「启动时机」是否为根因（方案 C）。设为 `0` 则关闭延迟。
 */
var MP_WEIXIN_PRELOAD_FIRST_FLUSH_DELAY_MS = 2000;
/**
 * App 渠道首包 flush 延迟（ms）。
 *
 * App 自定义渠道来自原生 `plus.runtime.channel`。极少数设备/基座上，统计 install
 * 或首个 lt=1 入队时该值可能还未就绪；给首个自动 flush 一个很短的窗口，发送前
 * `collector.resolveUploadFields` 会再次读取并补齐 `ch`。设为 `0` 可关闭。
 */
var APP_CHANNEL_FIRST_FLUSH_DELAY_MS = 300;
/**
 * 单条事件序列化后允许的最大字节数。
 *
 * 阈值取舍：
 *   - GET 上报（`/WebTrack` / `/WebTrack.gif`）URL 上限约 6KB（见 `docs/image-url-too-long-修复说明.md`）；
 *     扣掉 host / ProjectId / TopicId / Source / Time 等固定 query 后，留给
 *     `Logs=encodeURIComponent(payload.requests)` 约 5.8KB 量级。
 *   - `encodeURIComponent` 对纯 ASCII 膨胀 ~1.05x，对中英混排 ~1.5–2x，对纯中文最坏 3x。
 *   - 取 **4KB 作为单条事件上限**：保证 ASCII 场景（含大段 Error stack）能放进单批；
 *     纯中文极端场景下，由 `chunkEvents` 单条独占一片 + image preflight 在 URL 编码后
 *     再做一次 6144 字节硬截断兜底。
 *   - 业务错误 stack 通常 ~1–3KB，4KB 足够；超 4KB 的单条多半是 base64 图片 / 大段 JSON
 *     这类**应该被业务自身收敛**的场景，直接丢弃并 warn 比静默卡死管道更安全。
 *
 * 超过本阈值的单条事件直接在 `queue.enqueue()` 内丢弃并 warn —— 不入桶、不持久化、
 * 不进入重试队列，避免 81KB 这种"任何 batch 切多细都过不了"的死信卡死管道。
 *
 * 参考排错文档：`docs/image-url-too-long-修复说明.md`。
 */
var SINGLE_EVENT_MAX_BYTES = 4 * 1024;
/**
 * 单批 `requests`（已 `JSON.stringify(events)`）允许的最大字节数。
 *
 * 与 GET URL 长度上限相关：`encodeURIComponent` 保守按 3x 估，
 * 本常量与 `createImageChannel.maxRequestBytes()` 取 min 后由 collector 切片。
 */
var BATCH_REQUESTS_MAX_BYTES = 4 * 1024;
/** 单批最多容纳的事件数；与字节阈值取 min 作为切片边界。 */
var BATCH_MAX_EVENTS = 30;
/**
 * 内存上报桶（主队列）允许容纳的事件总数上限。
 *
 * 设置原因：通道长期不可用时，失败批次会反复 `rollback` 回桶，且每次 `enqueue`/`rollback`
 * 都会 `persistBucket` 落盘。若无上限，内存与 storage 会随离线时长无界增长，最终可能触发
 * 小程序 storage 配额异常甚至 OOM。超过本上限时，`enqueue` 按 FIFO 丢弃**最旧**事件
 * （优先从当前最大的桶丢，尽量保住体量小但关键的 lt=1/lt=3），并 warn。
 *
 * 取值 1000：以单条均值约 0.5–1KB 估算，约占 0.5–1MB，远低于各端 storage 配额；
 * 正常在线（10s flush）场景永远触不到，仅在长时间离线积压时生效。
 */
var QUEUE_MAX_EVENTS = 1000;
/**
 * 单条 retry 队列条目允许的最大重放次数。
 *
 * 设置原因：`recoverRetry` 每次冷启串行重放历史 payload，对永久错误（例如曾经误塞入
 * 队列的超长 payload、协议早期版本的脏数据）只会反复 fail，永远卡在队列前部把后续
 * 健康 payload 也拖死。超过本阈值后由 `markAttempt` 自动 ack 删除（死信清理）。
 */
var RETRY_MAX_ATTEMPTS = 5;
var IMAGE_REPORT_DEFAULTS = {
  host: 'https://tongji-collector.dcloud.net.cn',
  /** 正式环境 */
  projectId: '964f0397-af5d-45bf-99d6-8fb3500d7849',
  topicId: '8563e231-f4cd-4ab0-8870-917e4b04e810'
  // 以下为历史测试环境（已停用，勿删便于回切排查）
  // projectId: '9fad19a2-b7f1-47f5-87ff-8621f545ab61',
  // topicId: '99b55c91-ed80-406e-b205-e9d18aca744d',
};
/**
 * uni-app appid。优先取构建期 `process.env.UNI_APP_ID`；未注入时返回 `''`，
 * 由调用方决定是否上报为 `'default'`。
 */
function getAppId$1() {
  var _a;
  return (_a = "__UNI__4D7B0D6") !== null && _a !== void 0 ? _a : '';
}

/**
 * 2.0 通道：uniCloud importObject 上报。
 *
 * 与私有版协议 1:1：
 *   `uni.__stat_uniCloud_space.importObject('uni-stat-receiver', { customUI: true }).report(payload)`
 *
 * 与私有版差异（修复点）：
 *   - 私有版 `sendRequest` 仅在 1.0 通道有 `_retry` 重试，2.0 通道**完全没有重试**，
 *     云函数偶发抖动会直接丢数据。本实现统一接入 `withRetry`（指数退避）。
 *   - 私有版直接读全局 `uni.__stat_uniCloud_space`，无法测试。本实现支持依赖注入
 *     `uniCloudSpace`（测试） / `getUniCloudSpace()`（运行时）。
 *   - `available()` 在 `space.importObject` 不可用时返回 false，调用方据此决定是否
 *     回退到 1.0 通道（由 selector 决策，本通道自身不做回退）。
 */
/**
 * 解析当前可用的 uniCloud space。
 *
 * 优先级：opts.uniCloudSpace > uni.__stat_uniCloud_space（`uni` 解析见 `infra/uniRuntime`）。
 * 都不可用返回 undefined，由 `available()` / `send()` 自行处理。
 */
/**
 * 校验云对象返回值是否表示业务失败。**只识别 uniCloud 标准失败约定，默认成功**，
 * 以避免把成功返回误判为失败而触发无谓重试：
 *   - `success === false`（显式布尔失败）
 *   - `errCode` 为非 0 的 number（uniCloud 云对象错误码约定；0 / 缺省 = 成功）
 *
 * **刻意不判断通用 `code` 字段**：部分接口用 `code: 200` 表示成功，若按「非 0 即失败」
 * 处理会把成功误判为失败、误入重试队列。未知返回形态一律视为成功（保守）。
 *
 * 命中失败约定时抛错，交由 `withRetry` / collector 走重试链路。
 */
function assertCloudResultOk(res) {
  if (!res || (0, _typeof2.default)(res) !== 'object') return;
  var r = res;
  if (r.success === false) {
    throw new Error('cloud receiver reported success=false');
  }
  if (typeof r.errCode === 'number' && r.errCode !== 0) {
    throw new Error('cloud receiver reported errCode=' + String(r.errCode));
  }
}
function resolveSpace(injected) {
  if (injected) return injected;
  var raw = resolveUniRuntime();
  var u = raw != null && (0, _typeof2.default)(raw) === 'object' ? raw : undefined;
  return u === null || u === void 0 ? void 0 : u.__stat_uniCloud_space;
}
function createCloudChannel() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _a, _b;
  var receiverName = (_a = opts.receiverName) !== null && _a !== void 0 ? _a : 'uni-stat-receiver';
  var maxRetries = (_b = opts.maxRetries) !== null && _b !== void 0 ? _b : CLOUD_MAX_RETRIES;
  function getReceiver() {
    var space = resolveSpace(opts.uniCloudSpace);
    if (!space || typeof space.importObject !== 'function') return undefined;
    try {
      return space.importObject(receiverName, {
        customUI: true
      });
    } catch (e) {
      logger.warn('[uni统计 2.0] cloud importObject threw', e);
      return undefined;
    }
  }
  function once(payload) {
    var receiver = getReceiver();
    if (!receiver || typeof receiver.report !== 'function') {
      return Promise.reject(new Error('uniCloud space unavailable'));
    }
    return Promise.resolve(receiver.report(payload)).then(function (res) {
      // 云对象未 throw 但**业务结果显式失败**时，仍按失败处理以触发重试，
      // 避免"resolve 即成功"漏掉服务端拒收。仅识别明确的失败约定，默认视为成功，
      // 防止把未知返回形态误判为失败（保守）。
      assertCloudResultOk(res);
    });
  }
  return {
    name: '2.0',
    available: function available() {
      var space = resolveSpace(opts.uniCloudSpace);
      return !!(space && typeof space.importObject === 'function');
    },
    send: function send(payload) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _context2.prev = 0;
                _context2.next = 3;
                return withRetry(function () {
                  return once(payload);
                }, {
                  times: maxRetries,
                  baseDelayMs: RETRY_BASE_DELAY_MS,
                  sleep: opts.sleep
                });
              case 3:
                _context2.next = 9;
                break;
              case 5:
                _context2.prev = 5;
                _context2.t0 = _context2["catch"](0);
                logger.warn('[uni统计 2.0] 统计上报失败（云函数已重试）', _context2.t0);
                throw _context2.t0;
              case 9:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, null, [[0, 5]]);
      }));
    }
  };
}

/**
 * 公有版调试日志：面向业务方的"采集 / 上报"过程日志封装。
 *
 * 与 `logger.debug` 的差异：
 *   - `logger.debug` 是底层 console.log + 闸门；调用点散落，文案随意。
 *   - 本模块提供**统一文案 / 统一格式**的高层包装，覆盖：
 *       1. 采集动作：每个 lt 都有中文动作名 +「采集 → 数据」标记。
 *       2. 上报生命周期：开始 / 成功 / 失败 / 冷启续传。
 *       3. 启动摘要：通道版本、上报间隔、ak 是否就位等。
 *   - 所有 helper 都内嵌 `logger.isDebug()` 判断；非 debug 模式下零开销，
 *     调用方无需再写 `if (logger.isDebug()) ...`。
 *
 * 文案风格参考私有版 `utils/pageInfo.js#log`：直接面向业务调试，**中文**为主，
 * 关键字段（lt / 通道 / 用时 / 错误原因）一目了然。
 *
 * 注意：不在此处吞错；任意 console.log 异常仍会冒泡。运行时调用方需要 `tryRun` 兜底
 * 时自行处理（一般 console.log 不会抛错，故未做包装）。
 */
/**
 * `lt` → 用户友好的中文动作名映射。
 *
 * 与私有版 `pageInfo.js#log` 的 msg_type 对齐。
 * 注：`lt=0` 已废弃（详见 `domain/eventTypes.ts` 头注释），新会话信息直接随 lt=1 上行。
 *
 * 未知 lt 走默认 "未知事件 (lt=X)"，便于排查异常上行。
 */
function getActionLabel(lt) {
  switch (lt) {
    case LT.Launch:
      return '应用启动';
    case LT.Hide:
      return '应用进入后台';
    case LT.Page:
      return '页面切换';
    case LT.Event:
      return '事件触发';
    case LT.Error:
      return '应用错误';
    case LT.Push:
      return 'PUSH 设备标识';
    default:
      return "\u672A\u77E5\u4E8B\u4EF6 (lt=".concat(String(lt !== null && lt !== void 0 ? lt : '?'), ")");
  }
}
/**
 * 计算 bucket（`Record<lt, StatData[]>`）内的事件总数。
 *
 * 仅在 debug 路径需要，单独抽出避免与 queue.size() 模块循环依赖。
 */
function bucketSize(bucket) {
  var n = 0;
  for (var _i3 = 0, _Object$keys2 = Object.keys(bucket); _i3 < _Object$keys2.length; _i3++) {
    var lt = _Object$keys2[_i3];
    var arr = bucket[lt];
    if (Array.isArray(arr)) n += arr.length;
  }
  return n;
}
/**
 * 把 bucket 摘要成 "lt=1×1, lt=11×3, lt=21×2" 形式，方便控制台扫读。
 */
function bucketSummary(bucket) {
  var parts = [];
  for (var _i4 = 0, _Object$keys3 = Object.keys(bucket); _i4 < _Object$keys3.length; _i4++) {
    var lt = _Object$keys3[_i4];
    var arr = bucket[lt];
    if (Array.isArray(arr) && arr.length > 0) {
      parts.push("lt=".concat(lt, "\xD7").concat(arr.length));
    }
  }
  return parts.join(', ') || '<空>';
}
/**
 * 单次事件采集日志。
 *
 * 文案示意：
 *   ```text
 *   [uni统计 2.0] === 统计数据采集：应用启动 (lt=1) ===
 *   [uni统计 2.0] {lt: '1', t: 1714123456, ut: 'h5', ...}
 *   [uni统计 2.0] === 采集结束 ===
 *   ```
 */
function logCollect(data) {
  if (!logger.isDebug()) return;
  var lt = data.lt;
  var label = getActionLabel(lt);
  logger.debug("=== \u7EDF\u8BA1\u6570\u636E\u91C7\u96C6\uFF1A".concat(label, " (lt=").concat(String(lt !== null && lt !== void 0 ? lt : '?'), ") ==="));
  logger.debug(data);
  logger.debug('=== 采集结束 ===');
}
/**
 * 启动 / 配置摘要。`installPublicStat` 装配完毕后调用一次，方便业务方一眼确认接入状态。
 */
function logBoot(info) {
  if (!logger.isDebug()) return;
  var timeoutParts = [];
  if (info.backgroundTimeoutSec != null) {
    timeoutParts.push("\u540E\u53F0\u8D85\u65F6(\u65B0\u4F1A\u8BDD): ".concat(info.backgroundTimeoutSec, "s"));
  }
  if (info.pageInactiveTimeoutSec != null) {
    timeoutParts.push("\u524D\u53F0\u65E0\u64CD\u4F5C\u8D85\u65F6: ".concat(info.pageInactiveTimeoutSec, "s"));
  }
  var timeoutSeg = timeoutParts.length > 0 ? " | ".concat(timeoutParts.join(' | ')) : '';
  var lines = ['=== uni统计 2.0 已启用 ===', "\u4E0A\u62A5\u95F4\u9694: ".concat(info.reportIntervalSec, "s").concat(timeoutSeg, " | \u5E94\u7528APPID: ").concat(info.ak || '<未注入>').concat(info.appName ? " | \u5E94\u7528\u540D: ".concat(info.appName) : '').concat(info.vueMode ? " | ".concat(info.vueMode) : '')];
  if (info.debugFromManifest) {
    lines.push('调试模式：已从 manifest.uniStatistics.debug 自动开启');
  }
  lines.push('=== 后续将在每次采集 / 上报时输出过程日志 ===');
  logger.debug(lines.join('\n'));
}
/**
 * 即将上报：取出 batch、选定 channel 后调用。
 *
 * 文案示意：
 *   ```text
 *   // 通道=${info.channel}
 *   [uni统计 2.0] === 准备上报： 共 4 条事件 (lt=1×1, lt=11×2, lt=21×1) [_id=p-xxxx] ===
 *   ```
 */
function logReportStart(info) {
  if (!logger.isDebug()) return;
  var total = bucketSize(info.bucket);
  var summary = bucketSummary(info.bucket);
  logger.debug("=== \u51C6\u5907\u4E0A\u62A5\uFF1A\u5171 ".concat(total, " \u6761\u4E8B\u4EF6 (").concat(summary, ") ==="));
}
/**
 * 仅输出失败的"原因 / 重试落盘"细节，不输出 `=== 上报失败 ===` headline。
 *
 * 用于 collector 在切片化发送时**每次失败 send 后立即给出可观察性**：业务方能看到
 * 是哪一批因什么失败、是否进入了重试队列；而最终的"上报失败 / 上报完成（部分失败）"
 * 总览由 `logReportSummary` 统一输出，避免一次失败被打两次 headline。
 */
function logReportFailureReason(info) {
  if (!logger.isDebug()) return;
  logger.debug("\u539F\u56E0: ".concat(describeError(info.error)));
  if (info.persistedId) {
    logger.debug("\u5DF2\u6682\u5B58\u91CD\u8BD5\u961F\u5217 [retryId=".concat(info.persistedId, "]\uFF0C\u4E0B\u6B21\u542F\u52A8\u81EA\u52A8\u7EED\u4F20"));
  } else {
    logger.debug('未能写入重试队列：本批数据已丢弃');
  }
}
/**
 * 单批次上报的最终汇总。
 *
 * 设计原则：**对外只暴露"成功 / 失败"两种结果，不暴露"切片"等内部实现细节**。
 *
 * 切片是 collector 为了适配 image 通道 URL 长度上限 / 全局 batch 字节阈值而做的
 * 内部分批发送策略；业务方关心的只是"这一批数据有没有送达、送达多少、丢失多少"。
 * 因此本汇总以**事件数**（而非片数）为统计维度，文案与单批 `logReportSuccess` /
 * `logReportFailure` 完全对齐——业务方感知不到内部走了几次 send。
 *
 * 三种状态文案：
 *   - 全成功：`=== 上报成功： N 条事件已送达, 用时 Tms ===`（与 logReportSuccess 同）
 *   - 全失败：`=== 上报失败： N 条事件未送达, 用时 Tms ===`（与 logReportFailure 同）
 *   - 部分失败：`=== 上报完成：成功 X 条，失败 Y 条，用时 Tms ===`
 *
 * 失败原因 / 重试落盘 id 等细节由 collector 在每次失败 send 后通过 logReportFailure
 * 输出，本汇总不再重复，避免噪音。
 */
function logReportSummary(info) {
  if (!logger.isDebug()) return;
  if (info.failedCount === 0) {
    logger.debug("=== \u4E0A\u62A5\u6210\u529F\uFF1A ".concat(info.okCount, " \u6761\u4E8B\u4EF6\u5DF2\u9001\u8FBE, \u7528\u65F6 ").concat(info.elapsedMs, "ms ==="));
  } else if (info.okCount === 0) {
    logger.debug("=== \u4E0A\u62A5\u5931\u8D25\uFF1A ".concat(info.failedCount, " \u6761\u4E8B\u4EF6\u672A\u9001\u8FBE, \u7528\u65F6 ").concat(info.elapsedMs, "ms ==="));
  } else {
    logger.debug("=== \u4E0A\u62A5\u5B8C\u6210\uFF1A\u6210\u529F ".concat(info.okCount, " \u6761\uFF0C\u5931\u8D25 ").concat(info.failedCount, " \u6761\uFF0C\u7528\u65F6 ").concat(info.elapsedMs, "ms ==="));
  }
}
/**
 * 无可用通道：通常是 channelVersion=2 但 uniCloud space 未关联，或 image 配置缺失。
 */
function logNoChannel(info) {
  if (!logger.isDebug()) return;
  logger.debug("=== \u4E0A\u62A5\u8DF3\u8FC7\uFF1A\u5F53\u524D\u65E0\u53EF\u7528\u901A\u9053\uFF0C\u5DF2\u56DE\u6EDA ".concat(bucketSize(info.bucket), " \u6761\u4E8B\u4EF6\u5165\u961F ==="));
}
/**
 * 冷启续传：进入 recoverRetry 时调用。
 */
function logRecoverStart(count) {
  if (!logger.isDebug()) return;
  logger.debug("=== \u51B7\u542F\u7EED\u4F20\uFF1A\u53D1\u73B0 ".concat(count, " \u6761\u5386\u53F2 payload\uFF0C\u5F00\u59CB\u9010\u6761\u91CD\u53D1 ==="));
}
/**
 * 冷启续传 - 单条结果。
 */
function logRecoverItem(info) {
  if (!logger.isDebug()) return;
  // const idTag = info.payloadId ? ` [_id=${info.payloadId}]` : ''
  if (info.ok) {
    logger.debug("\u7EED\u4F20\u6210\u529F (".concat(info.index, "/").concat(info.total, ")"));
  } else {
    logger.debug("\u7EED\u4F20\u5931\u8D25 (".concat(info.index, "/").concat(info.total, ")\uFF1A").concat(describeError(info.error)));
  }
}
/**
 * 把 unknown 错误压成可读字符串；保留 message + name，避免业务方在控制台只看到 `[object Object]`。
 */
function describeError(e) {
  if (!e) return '<无错误对象>';
  if (e instanceof Error) {
    return "".concat(e.name, ": ").concat(e.message);
  }
  if (typeof e === 'string') return e;
  return safeStringify(e) || String(e);
}

/**
 * 上行体瘦身：去掉值为空字符串 `''` 的字段。
 *
 * - **调试日志**：`collector.report` 在瘦身前把完整 `StatData` 交给 `logCollect`，空串字段仍会打印，
 *   便于对照「是真的没采集到」还是「协议口径为空」。
 * - **入队 / 发送**：经本函数后再 `queue.enqueue`，缩短 image GET URL（encode 后的 Logs），
 *   仅减少体积，不改变非空字段语义。
 *
 * 注意：
 *   - 只处理**顶层**键；`StatData` 事件对象为单层 KV。
 *   - 仅剔除 `v === ''`，保留 `0`、`false`、`null`（若上游传入）；当前 builder 不会主动写入 null。
 */
/**
 * 返回浅拷贝：值为 `''` 的键不拷贝到结果对象。
 */
function omitEmptyStringFieldsForUpload(data) {
  var out = {};
  for (var _i5 = 0, _Object$keys4 = Object.keys(data); _i5 < _Object$keys4.length; _i5++) {
    var key = _Object$keys4[_i5];
    var v = data[key];
    if (v === '') continue;
    out[key] = v;
  }
  return out;
}

/**
 * 上报体序列化（重写私有版 `utils/pageInfo.js#handle_data`）。
 *
 * 修复缺陷 #4：私有版用 `for...in` 拿到的 key 永远是字符串，写成 `i === 0` 与 `i === 3`
 * 导致两条边界分支从未命中：`lt=3`（应用进入后台）应排最后用于服务端 session 闭合——被混入中间。
 *
 * 公有版严格契约：
 *   1. 输出顺序固定：`1 → 11 → 21 → 31 → 101 → 3`（可在 `LT_ORDER` 中扩展）。
 *      `lt=0` 已废弃（参考 `domain/eventTypes.ts` 头注释），不再参与排序。
 *   2. 同一 lt 内事件按 push 顺序保留（稳定排序）。
 *   3. 纯函数：不读 storage、不调 console、不依赖 `'3'`。
 *   4. 输入桶为空 → 返回 `'[]'`，调用方应在外层判空。
 *
 * 数据形状（公有版只支持 v2 协议，元素为 JSON 对象；不再走 v1 的 `key=val&...` 字符串）：
 *   `JSON.stringify([{...stat1}, {...stat2}])`
 */
/**
 * 上报顺序权重表。值越小越靠前；未知 lt 落到最末（靠近 lt=3 之前），同时打 warn。
 *
 * 顺序设计依据：
 *   - lt=1：会话日志（含 sid/cst/fvts/lvts/tvc），最先；
 *   - lt=11/21/31/101：按事件类型轻重排开；
 *   - lt=3：应用进入后台，永远最后，用于服务端归一会话停留时长。
 */
var LT_ORDER = {
  '1': 1,
  '11': 2,
  '21': 3,
  '31': 4,
  '101': 5,
  '3': 100
};
var UNKNOWN_LT_WEIGHT = 50;
/**
 * 拉平 + 排序 + 序列化。
 *
 * @param buckets 按 lt 分组的事件桶。
 * @returns 上行 `requests` 字段的 JSON 字符串（`'[{...}]'`）。
 */
function handleData(buckets) {
  return JSON.stringify(flatten(buckets));
}
/**
 * 仅做拉平 + 排序，便于 collector 在不需要 stringify 的场景下做断言或二次处理（如分片）。
 *
 * 排序规则：
 *   - 主键：`LT_ORDER[lt] ?? UNKNOWN_LT_WEIGHT`。
 *   - 次键：原始 push 顺序（依靠 Array.prototype.sort 在 Node 11+ 已稳定）。
 *
 * 修复缺陷 #4 关键断言：`lt='3'` 必落最后；`lt='1'` 必落最前。
 */
function flatten(buckets) {
  var ltKeys = Object.keys(buckets);
  ltKeys.sort(function (a, b) {
    return weightOf(a) - weightOf(b);
  });
  var out = [];
  for (var i = 0; i < ltKeys.length; i++) {
    var lt = ltKeys[i];
    var list = buckets[lt];
    if (!list || list.length === 0) continue;
    for (var j = 0; j < list.length; j++) {
      out.push(list[j]);
    }
  }
  return out;
}
function weightOf(lt) {
  var w = LT_ORDER[lt];
  return typeof w === 'number' ? w : UNKNOWN_LT_WEIGHT;
}
/**
 * 把已 flatten 的事件数组按"事件数 + 字节数"双阈值贪婪切片。
 *
 * 用于 collector flush 阶段：把一次 flush 出来的整桶切成多个 ReportPayload，
 * 避免单批拼成 GET URL 后超过网关 / CDN / 浏览器 URL 上限（典型 8KB）。
 *
 * 行为：
 *   - **不丢任何事件**：单条事件即便已超 maxBytes 也独占一片（由 queue.enqueue 的
 *     `SINGLE_EVENT_MAX_BYTES` 兜底，正常路径走不到这里）。
 *   - **保持顺序**：贪婪累加，不打乱 flatten 排序结果，保证 lt=1 在最前 / lt=3 在最后的契约。
 *   - **空数组返回 []**：调用方据此跳过本次发送。
 */
function chunkEvents(events) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _a, _b;
  var maxEvents = (_a = opts.maxEvents) !== null && _a !== void 0 ? _a : Infinity;
  var maxBytes = (_b = opts.maxBytes) !== null && _b !== void 0 ? _b : Infinity;
  var out = [];
  if (!Array.isArray(events) || events.length === 0) return out;
  var safeMaxEvents = maxEvents > 0 ? maxEvents : Infinity;
  var safeMaxBytes = maxBytes > 0 ? maxBytes : Infinity;
  var cur = [];
  var curBytes = 2; // 头尾 '[]'
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    var _s2 = '';
    try {
      _s2 = JSON.stringify(e);
    } catch (_c) {
      // 单条不可序列化交给 collector 丢弃（serializer 不打 console，由外层日志代理）
      continue;
    }
    // 加入后会占用：当前是空片 → s.length；否则 +1（逗号分隔）
    var inc = cur.length === 0 ? _s2.length : _s2.length + 1;
    var wouldExceed = cur.length >= safeMaxEvents || cur.length > 0 && curBytes + inc > safeMaxBytes;
    if (wouldExceed) {
      out.push(cur);
      cur = [];
      curBytes = 2;
    }
    cur.push(e);
    curBytes += cur.length === 1 ? _s2.length : _s2.length + 1;
  }
  if (cur.length > 0) out.push(cur);
  return out;
}
/**
 * 切片版 handleData：返回多个 `requests` 字符串，对应多个 ReportPayload。
 *
 * `chunkEvents` 已保证排序与边界，本函数只做 stringify。
 */
function handleDataChunked(buckets) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var events = flatten(buckets);
  if (events.length === 0) return [];
  var chunks = chunkEvents(events, opts);
  var out = [];
  for (var i = 0; i < chunks.length; i++) {
    out.push(JSON.stringify(chunks[i]));
  }
  return out;
}

/**
 * Pipeline 层共享类型。
 *
 * 单独抽出避免 channel / queue / retry 之间循环 import。
 */
/**
 * 永久性通道错误：本次 payload 自身有问题（与网络无关），重试同一份 payload 永远不会过。
 *
 * 典型场景：
 *   - H5 GET URL 超过 `maxUrlLength`，重发同一份必定再次超长；
 *   - TLS host / projectId / topicId 未配置，换网络也救不了；
 *   - 浏览器内既无 `Image` 全局也没有 `uni.request`：环境本身缺失，重试无意义。
 *
 * 设计意图：
 *   - **不进 channel 内部 `withRetry`**：永久错误一抛立刻冒泡到 collector，避免协议层空转 N 次。
 *   - **不进 retry 队列**：collector 的 `report()` 捕获到 permanent 时跳过 `retry.persist`，
 *     避免下次冷启 `recoverRetry` 反复读出 → 反复失败 → 反复落盘的死循环
 *     （这是 `image url too long` 卡死队列的根因）。
 *   - **死信清理**：`recoverRetry` 重放历史 payload 时若再次拿到 permanent 错误，
 *     直接 `retry.ack(_id)` 删除，不再写回。
 *
 * 错误识别：用 `instanceof PermanentChannelError`。为兼容跨 bundle / 跨上下文（少见但
 * 防御性写法），同时设置 `permanent = true` 标志位，`isPermanentChannelError` 双重判定。
 */
var PermanentChannelError = /*#__PURE__*/function (_Error) {
  (0, _inherits2.default)(PermanentChannelError, _Error);
  var _super = _createSuper(PermanentChannelError);
  function PermanentChannelError(message) {
    var _this;
    (0, _classCallCheck2.default)(this, PermanentChannelError);
    _this = _super.call(this, message);
    /** 兼容跨 bundle 的标志位；与 `instanceof` 任一为真即视为永久错误。 */
    _this.permanent = true;
    _this.name = 'PermanentChannelError';
    // 修复 ts/babel 转译后 prototype 链丢失，导致 instanceof 失效
    Object.setPrototypeOf((0, _assertThisInitialized2.default)(_this), PermanentChannelError.prototype);
    return _this;
  }
  return (0, _createClass2.default)(PermanentChannelError);
}( /*#__PURE__*/(0, _wrapNativeSuper2.default)(Error));
/**
 * 类型守卫：判定一个 unknown 错误是否为永久性通道错误。
 *
 * 兼容三种来源：
 *   1. `instanceof PermanentChannelError`（同一 bundle）；
 *   2. `err.name === 'PermanentChannelError'`（跨 bundle 但同名）；
 *   3. `err.permanent === true`（任意错误显式标记）。
 */
function isPermanentChannelError(err) {
  if (!err || (0, _typeof2.default)(err) !== 'object') return false;
  if (err instanceof PermanentChannelError) return true;
  var e = err;
  if (e.name === 'PermanentChannelError') return true;
  if (e.permanent === true) return true;
  return false;
}

/**
 * Collector：domain 与 pipeline 的编排层。
 *
 * 职责（与 runtime/lifecycleHooks 配合）：
 *   1. `report(input)`：把外部输入（lt + 事件上下文）转成 statData 并入队；
 *      自动填充 session 快照、seq（仅本地状态使用，不再上行）。
 *   2. `flush(force?)`：从 queue 取快照 → serializer → 选 channel → 发送；
 *      成功调用 `visit.commit(now)`；失败 `queue.rollback` + `retry.persist`。
 *   3. `recoverRetry()`：冷启动时由 runtime 触发，把上次未送达的 payload 重试。
 *
 * 设计原则：
 *   - 依赖全部注入；本模块不直接 import 任何 adapter，便于测试与多端切换。
 *   - 不持有业务字段；所有 statData 字段由 `domain/statData.builder` 拼装。
 *   - 错误吞掉 + 日志：collector 层异常**不应**抛回到生命周期回调，避免污染业务页面。
 */
/**
 * 默认 payload id 生成；与 retry.ts 的 genId 风格一致但前缀不同，便于日志区分。
 */
function defaultGenPayloadId(nowMs) {
  return 'p-' + nowMs.toString(36) + '-' + Math.random().toString(36).slice(2, 6);
}
function createCollector(deps) {
  /** 是否已完成进程内首次 flush（含延迟触发的那一次）。 */
  var firstFlushDone = false;
  /** 已安排的延迟 flush 定时器，避免重复 schedule。 */
  var deferredFlushTimer = null;
  /** 取消已安排的延迟首 flush（`flush(true)` 等显式调用前使用）。 */
  function cancelDeferredFlush() {
    if (deferredFlushTimer == null) return;
    clearTimeout(deferredFlushTimer);
    deferredFlushTimer = null;
  }
  /**
   * `report` 达到阈值后的自动 flush 入口；仅此处做冷启动延迟（方案 C）。
   */
  function triggerAutoFlush() {
    var _a;
    var deferMs = Math.max(0, Math.floor((_a = deps.firstFlushDeferMs) !== null && _a !== void 0 ? _a : 0));
    if (!firstFlushDone && deferMs > 0) {
      if (deferredFlushTimer != null) return;
      deferredFlushTimer = setTimeout(function () {
        deferredFlushTimer = null;
        firstFlushDone = true;
        void flushImpl(false).catch(function (e) {
          return logger.warn('[uni统计 2.0] auto-flush failed', e);
        });
      }, deferMs);
      return;
    }
    firstFlushDone = true;
    void flushImpl(false).catch(function (e) {
      return logger.warn('[uni统计 2.0] auto-flush failed', e);
    });
  }
  /**
   * 构造 EventContext 并入队。
   *
   * 不再附加 pid（上一会话 sid）：参数文档无该字段，新会话信息由 lt=1 自身的
   * `sid / cst / fvts / lvts / tvc` 表达。
   */
  function report(input) {
    tryRun(function () {
      var t = typeof input.t === 'number' ? input.t : deps.nowSec();
      var snap = deps.session.getSnapshot();
      var sessionForCtx;
      if (snap) {
        var seq = deps.session.nextSeq();
        sessionForCtx = Object.assign({}, snap, {
          seq: seq
        });
      }
      // 用户主动行为事件（lt=21：自定义事件 / login / pay / share 拦截器）刷新
      // 前台无操作计时器，避免用户持续操作却无翻页时被误判「无操作超时」开新会话（cst=3）。
      // 仅 lt=21 视为「用户触达」；lt=1/3/11/31/101 由会话状态机自身管理。
      if (snap && input.lt === LT.Event && deps.session.touch) {
        deps.session.touch(t);
      }
      var ctx = Object.assign({}, input, {
        t: t,
        session: sessionForCtx
      });
      var data = deps.builder.build(ctx);
      // 调试日志打印完整对象（含空串）；入队发送侧去掉 '' 键以缩短 image URL
      logCollect(data);
      deps.queue.enqueue(omitEmptyStringFieldsForUpload(data));
      if (deps.queue.shouldFlush()) {
        triggerAutoFlush();
      }
    }, undefined);
  }
  /**
   * flush 前补运行时字段。
   *
   * 典型场景：App 端首个 Launch 事件入队时 `plus.runtime.channel` 暂不可读，
   * 但真正发送前已经就绪；此时应以发送前的原生运行时值覆盖本批事件的 `ch`。
   */
  function applyUploadFields(bucket) {
    var fields = deps.resolveUploadFields ? deps.resolveUploadFields() : {};
    var keys = Object.keys(fields).filter(function (key) {
      var v = fields[key];
      return v !== '' && v !== undefined && v !== null;
    });
    if (keys.length === 0) return;
    for (var _i6 = 0, _Object$keys5 = Object.keys(bucket); _i6 < _Object$keys5.length; _i6++) {
      var lt = _Object$keys5[_i6];
      var list = bucket[lt];
      if (!Array.isArray(list)) continue;
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        for (var j = 0; j < keys.length; j++) {
          var key = keys[j];
          item[key] = fields[key];
        }
      }
    }
  }
  function applyUploadFieldsToRequests(requests) {
    var fields = deps.resolveUploadFields ? deps.resolveUploadFields() : {};
    var keys = Object.keys(fields).filter(function (key) {
      var v = fields[key];
      return v !== '' && v !== undefined && v !== null;
    });
    if (keys.length === 0) return requests;
    try {
      var events = JSON.parse(requests);
      if (!Array.isArray(events)) return requests;
      for (var i = 0; i < events.length; i++) {
        var item = events[i];
        if (!item || (0, _typeof2.default)(item) !== 'object') continue;
        for (var j = 0; j < keys.length; j++) {
          var key = keys[j];
          item[key] = fields[key];
        }
      }
      return JSON.stringify(events);
    } catch (_a) {
      return requests;
    }
  }
  function applyUploadFieldsToPayload(payload) {
    var requests = applyUploadFieldsToRequests(payload.requests);
    if (requests === payload.requests) return payload;
    return Object.assign({}, payload, {
      requests: requests
    });
  }
  /**
   * 真正发送：取快照、序列化、挑通道、按双阈值切片、串行发送，根据结果 commit/persist。
   *
   * 切片策略（修复 image url too long 死循环）：
   *   - 用 `handleDataChunked(snapshot, { maxEvents, maxBytes })` 把整桶切成 N 份；
   *   - 单片失败：永久错（`PermanentChannelError`）→ 直接丢弃，不 persist、不影响其他片；
   *     非永久错 → 调用 `retry.persist`，下次冷启 `recoverRetry` 重放该片。
   *   - **任意片失败** → 不 commit visit；**全部片成功** → commit 一次。
   *     切片场景下 `lt=1` 必定落在第一片（serializer 已按 `LT_ORDER` 排序），
   *     若需要更精细的"首批成功就 commit"，下一步迭代再做。
   *   - 通道不可用：依旧整桶 rollback 回 queue（与切片前行为一致）。
   *
   * @param force 强制 flush（忽略节流阈值）。
   */
  function flushImpl() {
    return __awaiter(this, arguments, void 0, function () {
      var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        var _a, _b, _c, _d, _e, offline, snapshot, channel, globalMaxBytes, channelMaxBytes, limits, chunks, startMs, totalCount, _i7, _Object$keys6, lt, arr, hasLaunch, okEvents, failedEvents, allOk, firstChunkOk, i, requests, payload, sliceEvents, id, visitAccepted;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                if (deps.queue.shouldFlush(force)) {
                  _context3.next = 2;
                  break;
                }
                return _context3.abrupt("return");
              case 2:
                if (!deps.isNetworkOffline) {
                  _context3.next = 16;
                  break;
                }
                offline = false;
                _context3.prev = 4;
                _context3.next = 7;
                return deps.isNetworkOffline();
              case 7:
                offline = _context3.sent;
                _context3.next = 13;
                break;
              case 10:
                _context3.prev = 10;
                _context3.t0 = _context3["catch"](4);
                offline = false;
              case 13:
                if (!offline) {
                  _context3.next = 16;
                  break;
                }
                logger.warn('[uni统计 2.0] 当前无网络，延后 flush');
                return _context3.abrupt("return");
              case 16:
                snapshot = deps.queue.flush();
                if (snapshot) {
                  _context3.next = 19;
                  break;
                }
                return _context3.abrupt("return");
              case 19:
                applyUploadFields(snapshot);
                channel = deps.selectChannel();
                if (channel) {
                  _context3.next = 26;
                  break;
                }
                logger.warn('[uni统计 2.0] 无可用上报线路，本批已回滚队列');
                logNoChannel({
                  bucket: snapshot
                });
                deps.queue.rollback(snapshot);
                return _context3.abrupt("return");
              case 26:
                // 切片阈值 = min(全局配置, 通道物理上限)
                //   - 全局：BATCH_REQUESTS_MAX_BYTES（业务可调）
                //   - 通道：image GET URL 经 encodeURIComponent 膨胀，原文不能按 URL 上限直接用
                //     → 由 image 通道 maxRequestBytes() 反推（见 image.ts）
                // 这样 100 条事件在 image 通道下不会再切出"原文 4KB / encoded 7.5KB"超长片。
                globalMaxBytes = (_b = (_a = deps.batchLimits) === null || _a === void 0 ? void 0 : _a.maxBytes) !== null && _b !== void 0 ? _b : BATCH_REQUESTS_MAX_BYTES;
                channelMaxBytes = typeof channel.maxRequestBytes === 'function' ? channel.maxRequestBytes() : Number.POSITIVE_INFINITY;
                limits = {
                  maxEvents: (_d = (_c = deps.batchLimits) === null || _c === void 0 ? void 0 : _c.maxEvents) !== null && _d !== void 0 ? _d : BATCH_MAX_EVENTS,
                  maxBytes: Math.min(globalMaxBytes, channelMaxBytes)
                };
                chunks = handleDataChunked(snapshot, limits);
                if (!(chunks.length === 0)) {
                  _context3.next = 34;
                  break;
                }
                // 快照已被 flush() 从队列摘除，但切片结果为空（极端：桶内全是空数组 key，
                // 或所有事件 JSON.stringify 失败）。若直接 return 会**静默丢数**，故回滚回队列等待下次。
                logger.warn('[uni统计 2.0] flush 切片结果为空，已回滚队列', snapshot);
                deps.queue.rollback(snapshot);
                return _context3.abrupt("return");
              case 34:
                startMs = deps.nowMs();
                totalCount = 0;
                for (_i7 = 0, _Object$keys6 = Object.keys(snapshot); _i7 < _Object$keys6.length; _i7++) {
                  lt = _Object$keys6[_i7];
                  arr = snapshot[lt];
                  if (Array.isArray(arr)) totalCount += arr.length;
                }
                logReportStart({
                  channel: channel.name,
                  bucket: snapshot
                });
                // 切片是适配 image URL 长度限制 / 全局 batch 字节阈值的内部分批策略，业务方
                // 不应感知。统计维度统一为**事件数**：成功片累计 okEvents、失败片累计 failedEvents
                // + per-slice logReportFailure（保留原因）；末尾由 logReportSummary 输出统一汇总。
                // visit 字段（fvts/lvts/tvc）只随 lt=1 上行，而 serializer 已按 LT_ORDER 把 lt=1
                // 排到最前 → 必定落在第一片（chunks[0]）。因此「访问是否被服务端接收」只取决于
                // 第一片是否成功，与后续 lt=21/31 等切片成败无关。
                //   - 桶内有 lt=1：以 chunks[0] 成功与否决定 commit / rollback（部分成功也可 commit，
                //     避免后续片失败把已被接收的访问回滚，造成本地与服务端口径偏差）。
                //   - 桶内无 lt=1：visit pending 本就为空，commit/rollback 均为 noop；沿用「全部成功才 commit」
                //     的旧语义，保持既有行为与测试稳定。
                hasLaunch = Array.isArray(snapshot['1']) && snapshot['1'].length > 0;
                okEvents = 0;
                failedEvents = 0;
                allOk = true;
                firstChunkOk = true;
                i = 0;
              case 44:
                if (!(i < chunks.length)) {
                  _context3.next = 70;
                  break;
                }
                requests = chunks[i];
                payload = {
                  usv: deps.config.usv,
                  t: deps.nowSec(),
                  requests: requests,
                  _id: ((_e = deps.genPayloadId) !== null && _e !== void 0 ? _e : function () {
                    return defaultGenPayloadId(deps.nowMs());
                  })()
                };
                sliceEvents = countEvents(requests);
                _context3.prev = 48;
                _context3.next = 51;
                return channel.send(payload);
              case 51:
                okEvents += sliceEvents;
                _context3.next = 67;
                break;
              case 54:
                _context3.prev = 54;
                _context3.t1 = _context3["catch"](48);
                allOk = false;
                if (i === 0) firstChunkOk = false;
                failedEvents += sliceEvents;
                if (!isPermanentChannelError(_context3.t1)) {
                  _context3.next = 63;
                  break;
                }
                // 永久错：丢弃本片，不 persist、不污染下次冷启
                logger.warn('[uni统计 2.0] 统计上报失败（本批已丢弃，不可重试）', _context3.t1, 'sliceBytes=' + requests.length);
                logReportFailureReason({
                  error: _context3.t1,
                  persistedId: undefined
                });
                return _context3.abrupt("continue", 67);
              case 63:
                logger.warn('[uni统计 2.0] 统计上报失败（已暂存，下次启动自动重试）', _context3.t1);
                id = deps.retry.persist(payload);
                if (!id) {
                  logger.warn('[uni统计 2.0] 统计暂存重试失败（无 retryId），本批已丢弃');
                }
                logReportFailureReason({
                  error: _context3.t1,
                  persistedId: id
                });
              case 67:
                i++;
                _context3.next = 44;
                break;
              case 70:
                visitAccepted = hasLaunch ? firstChunkOk : allOk;
                if (visitAccepted) {
                  tryRun(function () {
                    return deps.visit.commitVisitOnAck(deps.nowSec());
                  }, undefined);
                } else {
                  tryRun(function () {
                    return deps.visit.rollbackPendingVisit();
                  }, undefined);
                }
                // 单批最终汇总：业务方视角只看到"成功/失败/部分失败"，不暴露切片实现。
                // 文案见 debugLog.ts#logReportSummary。
                logReportSummary({
                  channel: channel.name,
                  okCount: okEvents,
                  failedCount: failedEvents,
                  elapsedMs: deps.nowMs() - startMs
                });
              case 73:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, null, [[4, 10], [48, 54]]);
      })();
    });
  }
  /** 估算一片的事件数（容错：解析失败按 0 计）。仅供日志展示。 */
  function countEvents(requests) {
    try {
      var arr = JSON.parse(requests);
      return Array.isArray(arr) ? arr.length : 0;
    } catch (_a) {
      return 0;
    }
  }
  /**
   * 把上次进程留在 storage 中的 retry 队列依次重放。
   *
   * 串行执行，失败的条目保留在队列里（不动 _id），调用方会在下次冷启再次重放。
   */
  function recoverRetry() {
    return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee4() {
      var offline, items, channel, i, _iterator2, _step2, payload, uploadPayload;
      return _regenerator.default.wrap(function _callee4$(_context4) {
        while (1) {
          switch (_context4.prev = _context4.next) {
            case 0:
              if (!deps.isNetworkOffline) {
                _context4.next = 14;
                break;
              }
              offline = false;
              _context4.prev = 2;
              _context4.next = 5;
              return deps.isNetworkOffline();
            case 5:
              offline = _context4.sent;
              _context4.next = 11;
              break;
            case 8:
              _context4.prev = 8;
              _context4.t0 = _context4["catch"](2);
              offline = false;
            case 11:
              if (!offline) {
                _context4.next = 14;
                break;
              }
              logger.warn('[uni统计 2.0] 当前无网络，延后续传重试');
              return _context4.abrupt("return");
            case 14:
              items = deps.retry.loadAll();
              if (!(items.length === 0)) {
                _context4.next = 17;
                break;
              }
              return _context4.abrupt("return");
            case 17:
              channel = deps.selectChannel();
              if (channel) {
                _context4.next = 21;
                break;
              }
              logger.warn('[uni统计 2.0] 续传重试跳过：当前无可用上报线路');
              return _context4.abrupt("return");
            case 21:
              logRecoverStart(items.length);
              i = 0;
              _iterator2 = _createForOfIteratorHelper(items);
              _context4.prev = 24;
              _iterator2.s();
            case 26:
              if ((_step2 = _iterator2.n()).done) {
                _context4.next = 49;
                break;
              }
              payload = _step2.value;
              i++;
              uploadPayload = applyUploadFieldsToPayload(payload);
              _context4.prev = 30;
              _context4.next = 33;
              return channel.send(uploadPayload);
            case 33:
              if (payload._id) deps.retry.ack(payload._id);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: true
              });
              _context4.next = 47;
              break;
            case 37:
              _context4.prev = 37;
              _context4.t1 = _context4["catch"](30);
              if (!isPermanentChannelError(_context4.t1)) {
                _context4.next = 44;
                break;
              }
              if (payload._id) deps.retry.ack(payload._id);
              logger.warn('[uni统计 2.0] 续传重试失败（不可重试，已从队列移除）', _context4.t1, 'id=' + payload._id);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: false,
                error: _context4.t1
              });
              return _context4.abrupt("continue", 47);
            case 44:
              if (payload._id && deps.retry.markAttempt) {
                // markAttempt 内部超过 maxAttempts 会自动 ack 兜底（参见 retry.ts）
                deps.retry.markAttempt(payload._id);
              }
              logger.warn('[uni统计 2.0] 续传重试失败（保留队列，下次启动再试）', _context4.t1);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: false,
                error: _context4.t1
              });
            case 47:
              _context4.next = 26;
              break;
            case 49:
              _context4.next = 54;
              break;
            case 51:
              _context4.prev = 51;
              _context4.t2 = _context4["catch"](24);
              _iterator2.e(_context4.t2);
            case 54:
              _context4.prev = 54;
              _iterator2.f();
              return _context4.finish(54);
            case 57:
            case "end":
              return _context4.stop();
          }
        }
      }, _callee4, null, [[2, 8], [24, 51, 54, 57], [30, 37]]);
    }));
  }
  /**
   * 对外 flush：显式调用（含 `flush(true)`）立即发送，并取消尚未触发的延迟首 flush。
   */
  function flush() {
    return __awaiter(this, arguments, void 0, function () {
      var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                cancelDeferredFlush();
                firstFlushDone = true;
                return _context5.abrupt("return", flushImpl(force));
              case 3:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5);
      })();
    });
  }
  /** 取消延迟首 flush 定时器，防止 collector 被弃后仍触发幽灵 flush。 */
  function destroy() {
    cancelDeferredFlush();
    // 置为「已完成首 flush」，即便有残留闭包再次调用 triggerAutoFlush 也不会重排定时器。
    firstFlushDone = true;
  }
  return {
    report: report,
    flush: flush,
    recoverRetry: recoverRetry,
    destroy: destroy
  };
}

/**
 * 1.0 通道：HTTP POST 上报。
 *
 * 兼容私有版同协议（`uni.request(POST STAT_URL)`），并修复其历史缺陷：
 *   - #1 `_retry` 未初始化导致 NaN：本实现以 `withRetry({times})` 显式控制。
 *   - #16 H5 在 nvue/部分小程序无 `Image`：本实现以 `uni.request` 为主；TLS 公有版 image
 *     通道的 H5 路径亦优先 `uni.request` GET 以读取 HTTP 状态，避免误报成功。
 *
 * 接口契约：
 *   - `available()`：在任何 uni 平台都返回 true（HTTP 是兜底通道）。
 *   - `send(payload)`：成功 resolve；3 次重试全失败抛错（供 retry.persist 落盘）。
 *   - 不缓存任何状态；每次 `send` 是无状态的。
 */
function getUni$6() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 把 payload 拼成 query string，供 H5 image fallback 使用。
 *
 * 私有版用 `get_sgin(get_encodeURIComponent_options(data))` 还会算签名；公有版去掉签名
 * （服务端历史阶段仅 1.0 走签名，2.0 已弃用），保持 query 简单可读：
 *   `?usv=3&t=...&requests=URL_ENCODED_JSON`
 */
function toQuery(payload) {
  var out = [];
  out.push('usv=' + encodeURIComponent(String(payload.usv)));
  out.push('t=' + encodeURIComponent(String(payload.t)));
  out.push('requests=' + encodeURIComponent(payload.requests));
  return out.join('&');
}
/**
 * H5 image 通道。仅在 `Image` 全局存在时调用；否则返回 false 让外层退回 `uni.request`。
 *
 * 不等待 onload/onerror（image 兜底语义即"发出去就算"），同步 resolve。
 * 若 `new Image()` 本身抛错也吞掉，转给 fallback。
 */
function tryImageRequest(payload) {
  var h5Url = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : STAT_H5_URL;
  var ImageCtor = getGlobalObject().Image;
  if (typeof ImageCtor !== 'function') return false;
  return tryRun(function () {
    var img = new ImageCtor();
    img.src = h5Url + '?' + toQuery(payload);
    return true;
  }, false);
}
function createHttpChannel() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _a, _b, _c, _d, _e;
  var url = (_a = opts.url) !== null && _a !== void 0 ? _a : STAT_URL;
  var h5Url = (_b = opts.h5Url) !== null && _b !== void 0 ? _b : STAT_H5_URL;
  var ut = (_c = opts.ut) !== null && _c !== void 0 ? _c : '';
  var timeoutMs = (_d = opts.timeoutMs) !== null && _d !== void 0 ? _d : 10000;
  var maxRetries = (_e = opts.maxRetries) !== null && _e !== void 0 ? _e : HTTP_MAX_RETRIES;
  function once(payload) {
    if (ut === 'h5' && opts.preferImageOnH5 !== false) {
      if (tryImageRequest(payload, h5Url)) return Promise.resolve();
    }
    var u = getUni$6();
    if (!u || typeof u.request !== 'function') {
      return Promise.reject(new Error('uni.request unavailable'));
    }
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        reject(new Error('http timeout'));
      }, timeoutMs);
      u.request({
        url: url,
        method: 'POST',
        data: payload,
        timeout: timeoutMs,
        success: function success(res) {
          var _a;
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          var code = (_a = res === null || res === void 0 ? void 0 : res.statusCode) !== null && _a !== void 0 ? _a : 0;
          if (code >= 200 && code < 300) resolve();else reject(new Error('http status ' + code));
        },
        fail: function fail(e) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(e instanceof Error ? e : new Error(String(e)));
        }
      });
    });
  }
  return {
    name: '1.0',
    available: function available() {
      var u = getUni$6();
      return !!(u && typeof u.request === 'function');
    },
    send: function send(payload) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee6() {
        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _context6.prev = 0;
                _context6.next = 3;
                return withRetry(function () {
                  return once(payload);
                }, {
                  times: maxRetries,
                  baseDelayMs: RETRY_BASE_DELAY_MS,
                  sleep: opts.sleep
                });
              case 3:
                _context6.next = 9;
                break;
              case 5:
                _context6.prev = 5;
                _context6.t0 = _context6["catch"](0);
                logger.warn('[uni统计 2.0] 统计上报失败（HTTP 已重试）', _context6.t0);
                throw _context6.t0;
              case 9:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, null, [[0, 5]]);
      }));
    }
  };
}

/**
 * 公有版默认通道：火山 TLS Web 采集。
 *
 * **官方 GET**（`uni.request`，App / 小程序 / H5·微信回退）：
 *   `GET ${host}/WebTrack?ProjectId&TopicId&Logs&Source&Time&…`
 *   与文档 `curl GET 'http://${host}/WebTrack?ProjectId=…&TopicId=…&key=val'` 一致。
 *
 * **信标 GET**（H5 `fetch`/`Image`、微信 `preloadAssets`）：
 *   `GET ${host}/WebTrack.gif?…`（query 与 `/WebTrack` 相同，路径为 1×1 像素接口）。
 *   H5 优先 `fetch(keepalive)` 读真实状态码；采集端返回 `200 application/json` 且带
 *   `Access-Control-Allow-Origin: *`，故可跨域判定成败（旧 `<img>` 信标无法读状态，降级兜底）。
 *
 * **已废弃 POST**：`POST ${host}/WebTracks?ProjectId&TopicId` + JSON body。
 */
/** 官方 GET 接口路径（`uni.request`）。 */
var WEBTRACK_API_PATH = '/WebTrack';
/** 浏览器 / 微信 preload 信标路径。 */
var WEBTRACK_BEACON_PATH = '/WebTrack.gif';
/**
 * 解析运行时 `uni.request` API。
 */
function getUni$5() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/** URL 中除 `Logs` 外的固定 query 字节预算（保守值）。 */
var REPORT_URL_BASE_OVERHEAD = 256;
/** `encodeURIComponent` 字节膨胀比上界（用于 collector 切片反推）。 */
var REPORT_ENCODE_RATIO = 3.0;
/**
 * 拼装统计上报 query（ProjectId / TopicId / Logs / Source / Time）。
 *
 * @param payload 上报 payload；`requests` 为 `JSON.stringify(events)`。
 * @param opts    host / projectId / topicId / path / nowMs。
 */
function buildStatReportUrl(payload, opts) {
  var _a;
  var t = ((_a = opts.nowMs) !== null && _a !== void 0 ? _a : function () {
    return Date.now();
  })();
  var logs = encodeURIComponent(payload.requests);
  var host = opts.host.replace(/\/+$/, '');
  return host + opts.path + '?ProjectId=' + encodeURIComponent(opts.projectId) + '&TopicId=' + encodeURIComponent(opts.topicId) + '&Logs=' + logs + '&Source=webImg' + '&Time=' + t;
}
/**
 * 将 `uni.request` 返回的 `data` 压成短串，便于在 Error.message 中展示。
 *
 * @param data   success 回调中的 `res.data`
 * @param maxLen 最大字符数
 */
function summarizeHttpErrorBody(data) {
  var maxLen = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 320;
  if (data == null) return '';
  if (typeof data === 'string') {
    return data.length <= maxLen ? data : data.slice(0, maxLen) + '…';
  }
  try {
    var _s3 = JSON.stringify(data);
    return _s3.length <= maxLen ? _s3 : _s3.slice(0, maxLen) + '…';
  } catch (_a) {
    return String(data).slice(0, maxLen);
  }
}
/**
 * H5 最后兜底：`Image` 触发 `/WebTrack.gif`；`onload` / `onerror` 均 resolve，仅超时 reject。
 *
 * ## 为什么 onload/onerror 都判成功（且为何不再作为首选）
 *
 * 采集端 `/WebTrack.gif` 成功时返回 `200 application/json`（空体），**并非合法图片**，
 * 浏览器无法把响应解码为图片 → 即便上报成功也会触发 `onerror`。因此 `<img>` 信标
 * 物理上**无法区分**「成功（JSON 响应）」与「真实失败（DNS/网络/拦截/4xx/5xx）」，
 * 只能一律 resolve，否则每次成功都会被误判失败并重试。
 *
 * 这是一个有损降级：仅在**既无 `fetch` 又无 `uni.request`** 的极旧 H5 环境才会走到。
 * 正常环境优先 `fetchBeaconAwait`（读真实状态码），次选 `uni.request` GET（读 statusCode）。
 *
 * @param url 完整信标 URL
 * @param ms  超时毫秒
 */
function imageBeaconAwait(url, ms) {
  var ImageCtor = getGlobalObject().Image;
  if (typeof ImageCtor !== 'function') {
    return Promise.reject(new PermanentChannelError('当前环境无法完成统计上报'));
  }
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      reject(new Error('统计上报超时'));
    }, ms);
    var img = new ImageCtor();
    img.onload = function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    img.onerror = function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    img.src = url;
  });
}
/**
 * H5 首选：`fetch` 触发 `/WebTrack.gif`，读取真实 HTTP 状态码判定成败。
 *
 * ## 为什么用 fetch 替代 `<img>` 信标
 *
 * 采集端 `/WebTrack.gif` 成功返回 `200 application/json`（空体），且响应头带
 * `Access-Control-Allow-Origin: *`，因此 H5 可**跨域读取** `res.ok`：
 *   - 2xx → 送达成功，resolve；
 *   - 其余状态码 / 网络异常（DNS、断网、CSP/拦截、4xx/5xx）→ reject，交由
 *     `withRetry` 重试，最终失败落盘 retry，**不再被静默 ACK**。
 *
 * `keepalive: true` 保证页面卸载（如 `lt=3` hide 期）请求仍能发出，等价于
 * `<img>` 信标的「卸载存活」能力，因此可安全取代旧的 onerror=成功 兜底。
 *
 * `credentials: 'omit'`：仅需读状态码，无需携带 cookie；同时规避
 * `Allow-Origin:*` 与 `include` 凭证模式在浏览器侧的冲突。
 *
 * @param url 完整信标 URL
 * @param ms  超时毫秒
 */
function fetchBeaconAwait(url, ms) {
  var g = getGlobalObject();
  var fetchFn = g.fetch;
  if (typeof fetchFn !== 'function') {
    return Promise.reject(new Error('fetch unavailable'));
  }
  var controller = typeof g.AbortController === 'function' ? new g.AbortController() : undefined;
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      if (controller) tryRun(function () {
        return controller.abort();
      }, undefined);
      reject(new Error('统计上报超时'));
    }, ms);
    fetchFn(url, {
      method: 'GET',
      keepalive: true,
      credentials: 'omit',
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (res && res.ok) {
        resolve();
        return;
      }
      reject(new Error('统计上报 HTTP ' + (res ? res.status : 0)));
    }, function (e) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e instanceof Error ? e : new Error(String(e)));
    });
  });
}
/**
 * 读取微信 `wx.preloadAssets`（仅 mp-weixin 信标使用）。
 */
function getWxPreloadAssets() {
  var wx = getGlobalObject().wx;
  return typeof (wx === null || wx === void 0 ? void 0 : wx.preloadAssets) === 'function' ? wx.preloadAssets : undefined;
}
/**
 * 规范化 `wx.preloadAssets` 的 fail 入参。
 */
function formatWxPreloadFail(err) {
  if (err instanceof Error) return err;
  if (err != null && (0, _typeof2.default)(err) === 'object' && 'errMsg' in err) {
    var msg = err.errMsg;
    if (typeof msg === 'string' && msg.length > 0) return new Error(msg);
  }
  if (err == null) return new Error('preloadAssets fail (empty err)');
  return new Error(String(err));
}
/**
 * 微信：`wx.preloadAssets` 拉取 `/WebTrack.gif`；仅 `success` 视为送达。
 *
 * @param url     完整信标 URL
 * @param ms      超时毫秒
 * @param preload 已校验存在的 `wx.preloadAssets`
 */
function mpWeixinPreloadAssetsBeaconAwait(url, ms, preload) {
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      reject(new Error('统计上报超时(preloadAssets)'));
    }, ms);
    try {
      preload({
        data: [{
          type: 'image',
          src: url
        }],
        success: function success() {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve();
        },
        fail: function fail(err) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(formatWxPreloadFail(err));
        }
      });
    } catch (e) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e instanceof Error ? e : new Error(String(e)));
    }
  });
}
/**
 * 微信小程序是否启用 preload 信标（开关开且宿主为 mp-weixin）。
 */
function isMpWeixinPreloadEnabled(opts) {
  var _a, _b;
  var enabled = (_a = opts.mpWeixinPreloadReport) !== null && _a !== void 0 ? _a : MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT;
  if (!enabled) return false;
  var raw = (_b = opts.rawPlatform) !== null && _b !== void 0 ? _b : getRawPlatform();
  return raw === 'mp-weixin';
}
function createImageChannel() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _a, _b, _c, _d, _e, _f, _g;
  var host = (_a = opts.host) !== null && _a !== void 0 ? _a : IMAGE_REPORT_DEFAULTS.host;
  var projectId = (_b = opts.projectId) !== null && _b !== void 0 ? _b : IMAGE_REPORT_DEFAULTS.projectId;
  var topicId = (_c = opts.topicId) !== null && _c !== void 0 ? _c : IMAGE_REPORT_DEFAULTS.topicId;
  var timeoutMs = (_d = opts.timeoutMs) !== null && _d !== void 0 ? _d : 10000;
  var maxRetries = (_e = opts.maxRetries) !== null && _e !== void 0 ? _e : IMAGE_MAX_RETRIES;
  var maxUrlLength = (_f = opts.maxUrlLength) !== null && _f !== void 0 ? _f : 6 * 1024;
  var preferBeacon = opts.preferImageBeacon !== false;
  var nowMs = opts.nowMs;
  var ut = (_g = opts.ut) !== null && _g !== void 0 ? _g : '';
  var isH5 = ut === 'h5';
  var mpWeixinPreload = isMpWeixinPreloadEnabled(opts);
  function configured() {
    return !!(host && projectId && topicId);
  }
  var reportOpts = {
    host: host,
    projectId: projectId,
    topicId: topicId,
    nowMs: nowMs
  };
  /**
   * 校验配置并拼装 URL；超长抛 `PermanentChannelError`。
   *
   * @param payload 批次数据
   * @param path    `WEBTRACK_API_PATH` 或 `WEBTRACK_BEACON_PATH`
   */
  function preflightUrl(payload, path) {
    if (!configured()) {
      throw new PermanentChannelError('统计上报未配置：请设置 TLS host、projectId、topicId');
    }
    var url = buildStatReportUrl(payload, {
      host: reportOpts.host,
      projectId: reportOpts.projectId,
      topicId: reportOpts.topicId,
      nowMs: reportOpts.nowMs,
      path: path
    });
    if (url.length > maxUrlLength) {
      throw new PermanentChannelError('统计上报 URL 过长: ' + url.length + ' > ' + maxUrlLength);
    }
    return url;
  }
  /**
   * `uni.request` GET `/WebTrack`（官方普通 GET，非信标）。
   */
  function webTrackGetViaRequest(url) {
    var u = getUni$5();
    if (!u || typeof u.request !== 'function') {
      return Promise.reject(new PermanentChannelError('当前环境无法完成统计上报'));
    }
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        reject(new Error('统计上报超时'));
      }, timeoutMs);
      u.request({
        url: url,
        method: 'GET',
        timeout: timeoutMs,
        success: function success(res) {
          var _a;
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          var code = (_a = res === null || res === void 0 ? void 0 : res.statusCode) !== null && _a !== void 0 ? _a : 0;
          if (code >= 200 && code < 300) {
            resolve();
            return;
          }
          var hint = summarizeHttpErrorBody(res === null || res === void 0 ? void 0 : res.data);
          reject(new Error(hint ? "\u7EDF\u8BA1\u4E0A\u62A5 HTTP ".concat(code, ": ").concat(hint) : "\u7EDF\u8BA1\u4E0A\u62A5 HTTP ".concat(code)));
        },
        fail: function fail(e) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(e instanceof Error ? e : new Error(String(e)));
        }
      });
    });
  }
  /**
   * H5 发送方式选择（均能判定真实成败，失败进 retry）：
   *   1. 首选 `fetch` 信标 `/WebTrack.gif`：跨域读 `res.ok`，`keepalive` 保证卸载期送达；
   *   2. 次选 `uni.request` GET `/WebTrack`：读 `statusCode`；
   *   3. 末选 `Image` 信标 `/WebTrack.gif`：仅极旧环境（无 fetch、无 uni.request）兜底，
   *      无法读状态，发出即视为送达（有损）。
   *
   * `preferImageBeacon: false` 时跳过信标，强制走 `uni.request` GET（测试/特殊场景）。
   */
  function onceH5(payload) {
    var g = getGlobalObject();
    var u = getUni$5();
    var hasRequest = !!(u && typeof u.request === 'function');
    if (preferBeacon && typeof g.fetch === 'function') {
      return fetchBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), timeoutMs);
    }
    if (hasRequest) {
      return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
    }
    if (preferBeacon && typeof g.Image === 'function') {
      return imageBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), timeoutMs);
    }
    return Promise.reject(new PermanentChannelError('当前环境无法完成统计上报'));
  }
  /**
   * 微信：优先 `/WebTrack.gif` preload；否则 `uni.request` GET `/WebTrack`。
   */
  function onceMpWeixin(payload) {
    var preloadFn = getWxPreloadAssets();
    if (preloadFn) {
      return mpWeixinPreloadAssetsBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), MP_WEIXIN_PRELOAD_TIMEOUT_MS, preloadFn);
    }
    logger.warn('[uni统计 2.0] wx.preloadAssets 不可用，回退 uni.request GET /WebTrack');
    return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
  }
  /**
   * 按宿主选择发送方式。
   */
  function dispatchReport(payload) {
    if (isH5) return onceH5(payload);
    if (mpWeixinPreload) return onceMpWeixin(payload);
    return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
  }
  return {
    name: 'image',
    available: function available() {
      return configured();
    },
    maxRequestBytes: function maxRequestBytes() {
      var raw = (maxUrlLength - REPORT_URL_BASE_OVERHEAD) / REPORT_ENCODE_RATIO;
      return Math.max(512, Math.floor(raw));
    },
    send: function send(payload) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee7() {
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                _context7.prev = 0;
                _context7.next = 3;
                return withRetry(function () {
                  return dispatchReport(payload);
                }, {
                  times: maxRetries,
                  baseDelayMs: RETRY_BASE_DELAY_MS,
                  sleep: opts.sleep
                });
              case 3:
                _context7.next = 9;
                break;
              case 5:
                _context7.prev = 5;
                _context7.t0 = _context7["catch"](0);
                if (isPermanentChannelError(_context7.t0)) {
                  logger.warn('[uni统计 2.0] 统计上报失败（不可重试）', _context7.t0);
                } else {
                  logger.warn('[uni统计 2.0] 统计上报失败（已重试）', _context7.t0);
                }
                throw _context7.t0;
              case 9:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, null, [[0, 5]]);
      }));
    }
  };
}

/**
 * 上行字段集中拼装。
 *
 * 私有版痛点：`sendXxxRequest` 系列函数中各自 `Object.assign(getStatData(), ...)`，
 * 字段散落、重复、字段名硬编码、新增字段需改多处。公有版集中到本模块，按事件类型
 * 决定字段子集。
 *
 * 设计要点：
 *   - 通过依赖注入（`createStatDataBuilder(deps)`）解耦 adapter / domain，便于单测。
 *   - 字段全部经过 `s/n` 兜底转换，禁止 undefined 出现在最终上行体（统一用空串 / 0）。
 *   - 事件类型驱动：仅 lt=1 携带 fvts/lvts/tvc / sc 等启动字段；其他事件不携带。
 *   - 仅做拼装，不做副作用：不写 storage、不调 ensureSession（这些由 collector 编排）。
 *   - 严守 ES2015 baseline：禁用 `ObjectExpression > SpreadElement`，统一用 `Object.assign`。
 *
 * 与 `docs/uni统计上报参数.md` 对齐说明：
 *   - 设备 ID 使用文档字段名 `did`（内部 SessionSnapshot/Adapter 仍以 uuid 命名，仅出口处映射）。
 *   - `on`：优先 **`romName`**（厂商 ROM，如 HyperOS）及 **`romVersion`**，否则 **`osName`**。
 *   - 会话创建类型使用文档字段名 `cst`（内部 storage 仍以 sct 命名，仅出口处映射）。
 *   - 不再上行 `sst / seq / pid`（及历史 `odid`）：
 *       * sst/seq 仅本地用于会话状态机，不参与服务端入库；
 *       * pid（上一会话 sid）当前后端无入库口径。
 *     这些字段在 SessionSnapshot 里仍保留，确保会话过期判断、调试日志可继续使用。
 */
/** 字段值兜底：把 undefined / null / NaN 转为类型默认值，避免污染上行 JSON。 */
function s(v) {
  var def = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' && Number.isFinite(v)) return String(v);
  return def;
}
function n(v) {
  var def = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.length > 0) {
    var x = Number(v);
    if (Number.isFinite(x)) return x;
  }
  return def;
}
/**
 * 创建 statData 构建器。
 *
 * 调用方典型用法：
 * ```ts
 * const builder = createStatDataBuilder(deps)
 * const data = builder.build({ lt: LT.Page, t: nowSec(), route: '...' })
 * ```
 */
function createStatDataBuilder(deps) {
  /**
   * 复用频率高的"基础字段"——每条事件都带。
   *
   * 字段映射（参考 `docs/uni统计上报参数.md`）：
   *   - `did` ← 内部 `device.uuid`（出口字段重命名为文档口径）
   *   - `p` ← `platform.p` 或 `system.osP`（仅操作系统 slug：`ios` / `android` …）
   *   - `on` ← `system.on`（ROM 展示名优先，否则 `osName`）
   *   - `mpsdk` ← `system.sdkVersion`
   *   - `mpv` ← `system.mpvHostVersion`（宿主客户端版本，与私有版 `sys.version` 同源）
   *   - `domain` ← `web.domain`（H5 含协议域名，如 `https://www.example.com`，非 H5 为空串）
   *   - `pr/ww/wh/sw/sh/lang` 来自 `locale`（实时取，修复缺陷 #18）
   *   - `lat/lng` 当前 LocationResult 仅含字符串经纬度，cn/pn/ct 留空待 adapter 扩展
   *
   * 不再装配 `odid`（老 App 兼容字段已移除）。
   */
  function baseFields() {
    var _a, _b, _c;
    var config = deps.config,
      platform = deps.platform,
      system = deps.system,
      locale = deps.locale,
      device = deps.device,
      net = deps.net,
      location = deps.location,
      pkg = deps.pkg,
      legacy = deps.legacy,
      web = deps.web;
    return {
      ak: s(config.ak),
      usv: s(config.usv),
      v: s((_a = config.v) !== null && _a !== void 0 ? _a : system.appVersion),
      ch: s(config.ch),
      ut: s(platform.ut),
      p: s((_b = platform.p) !== null && _b !== void 0 ? _b : system.osP),
      on: s(system.on),
      did: s(device.uuid),
      brand: s(system.brand),
      md: s(system.md),
      sv: s(system.sv),
      mpsdk: s(system.sdkVersion),
      mpv: s(system.mpvHostVersion),
      pr: n(locale.pr, 1),
      ww: n(locale.ww),
      wh: n(locale.wh),
      sw: n(locale.sw),
      sh: n(locale.sh),
      lang: s(locale.lang),
      net: s(net.net, 'unknown'),
      lat: s(location.lat),
      lng: s(location.lng),
      mpn: s((_c = legacy === null || legacy === void 0 ? void 0 : legacy.mpn) !== null && _c !== void 0 ? _c : pkg.mpn),
      tdaid: s(pkg.tdaid),
      pkn: s(pkg.pkn),
      an: s(pkg.an),
      domain: s(web.domain)
    };
  }
  /**
   * 会话字段：所有 lt 都要带。
   *
   * 与文档对齐：仅上行 `sid` 与 `cst`；
   * 内部状态字段 `sst / seq` 不再随上行体发出，仅保留在 SessionSnapshot 中。
   */
  function sessionFields(ctx) {
    if (!ctx.session) return {};
    return {
      sid: ctx.session.sid,
      cst: ctx.session.sct
    };
  }
  /** 页面字段：lt=11/3 / 普通页面事件携带。 */
  function pageFields(ctx) {
    var out = {};
    if (ctx.url !== undefined) out.url = s(ctx.url);
    if (ctx.urlref !== undefined) out.urlref = s(ctx.urlref);
    if (ctx.urlref_ts !== undefined) out.urlref_ts = n(ctx.urlref_ts);
    if (ctx.ttn !== undefined) out.ttn = s(ctx.ttn);
    if (ctx.ttpj !== undefined) out.ttpj = s(ctx.ttpj);
    if (ctx.ttc !== undefined) out.ttc = s(ctx.ttc);
    return out;
  }
  /**
   * 入口标记：**仅 lt=11** 携带 iey + ppiey（缺省按 0）；lt=1 / lt=3 等不参与入口字段。
   */
  function entryFields(ctx) {
    if (ctx.lt === '11') {
      return {
        iey: toIey(ctx.iey !== undefined ? ctx.iey : false),
        ppiey: toIey(ctx.ppiey !== undefined ? ctx.ppiey : false)
      };
    }
    return {};
  }
  /** 访问字段：仅 lt=1（应用启动 / 新会话）且 collector 显式传入 visit 时携带。 */
  function visitFields(ctx) {
    if (ctx.lt !== '1') return {};
    if (!ctx.visit) return {};
    return {
      fvts: ctx.visit.fvts,
      lvts: ctx.visit.lvts,
      tvc: ctx.visit.tvc
    };
  }
  /** 启动场景：仅 lt=1 携带。 */
  function launchFields(ctx) {
    if (ctx.lt !== '1') return {};
    if (ctx.sc === undefined) return {};
    return {
      sc: s(ctx.sc)
    };
  }
  /**
   * 错误事件特化字段：lt=31 时把 `errMsg`（含 stack）截断后写入 `em`。
   *
   * 截断动机：长 Error stack（尤其是 jest / Node 调用栈）轻易超过 3KB，会让单条事件
   * 触发 `SINGLE_EVENT_MAX_BYTES` 被 enqueue 丢弃；这里在 builder 阶段先做一次软截断，
   * 既能保留头部关键定位信息（错误类型、消息、第一层 stack），又能保证事件可达。
   *
   * 阈值：3KB（保留 1KB buffer 给其他字段，整体仍在 SINGLE_EVENT_MAX_BYTES = 4KB 内）。
   */
  function errorFields(ctx) {
    if (ctx.lt !== '31' || !ctx.errMsg) return {};
    var ERR_MSG_MAX = 3 * 1024;
    var TRUNC_SUFFIX = '…[truncated]';
    var em = s(ctx.errMsg);
    if (em.length > ERR_MSG_MAX) {
      em = em.slice(0, ERR_MSG_MAX - TRUNC_SUFFIX.length) + TRUNC_SUFFIX;
    }
    return {
      em: em
    };
  }
  /** Push 事件特化字段。 */
  function pushFields(ctx) {
    if (ctx.lt !== '101' || !ctx.cid) return {};
    return {
      cid: s(ctx.cid)
    };
  }
  /**
   * 拼装最终上行体。
   *
   * 合并顺序（**后者覆盖前者**）：
   *   base → session → page → entry → visit → launch → error → push → custom
   * custom 放最后，业务可控扩展，但**不允许**覆盖 lt/t/sid 等关键字段（在此过滤）。
   */
  function build(ctx) {
    var safeCustom = {};
    if (ctx.custom) {
      var reserved = new Set(['lt', 't', 'sid', 'cst', 'did', 'p', 'on', 'mpv', 'domain', 'fvts', 'lvts', 'tvc', 'sc']);
      for (var _i8 = 0, _Object$keys7 = Object.keys(ctx.custom); _i8 < _Object$keys7.length; _i8++) {
        var k = _Object$keys7[_i8];
        if (!reserved.has(k)) safeCustom[k] = ctx.custom[k];
      }
    }
    var out = {
      lt: ctx.lt,
      t: n(ctx.t)
    };
    Object.assign(out, baseFields(), sessionFields(ctx), pageFields(ctx), entryFields(ctx), visitFields(ctx), launchFields(ctx), errorFields(ctx), pushFields(ctx), safeCustom);
    return out;
  }
  return {
    build: build
  };
}

/**
 * App 渠道包标识适配（对齐私有版 `utils/pageInfo.js#get_channel`）。
 *
 * HBuilderX 云打包会为每个渠道包写入 `plus.runtime.channel`（如 huawei、oppo），
 * 统计上行字段 `ch` 应优先读取该运行时值，而非 manifest 静态配置。
 *
 * 职责：
 *   - App 端（`isApp()`）尝试读取 `plus.runtime.channel`。
 *   - 若构建期平台变量缺失但运行时已存在 `plus.runtime`，也信任原生运行时作为 App 信号。
 *   - 任意 API 缺失 / 抛错 → 降级 `''`，不阻断 install。
 *   - 返回值统一为 `string`（原生偶发返回数字时转为字符串）。
 */
/**
 * 将原生渠道值规范为上行用的字符串。
 *
 * @param value `plus.runtime.channel` 原值。
 * @returns 非空字符串；无法识别时返回 `''`。
 */
function normalizeChannelValue(value) {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}
/**
 * 读取 App 渠道包标识（`plus.runtime.channel`）。
 *
 * 与私有版 `get_channel()` 对齐：仅原生 App 有意义；小程序 / H5 恒为 `''`。
 *
 * @returns 渠道字符串；未配置或读取失败时为 `''`。
 */
function getAppChannel() {
  var plus = getGlobalObject().plus;
  if (!isApp() && !(plus === null || plus === void 0 ? void 0 : plus.runtime)) return '';
  var raw = tryRun(function () {
    var _a;
    return (_a = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _a === void 0 ? void 0 : _a.channel;
  }, undefined);
  return normalizeChannelValue(raw);
}

/**
 * 系统信息适配。
 *
 * 私有版的痛点（参考缺陷清单 #14、#18）：
 *   - `utils/util.js` 顶层 `export const sys = uni.getSystemInfoSync()`：模块加载即执行
 *     `uni.getSystemInfoSync`，SSR / 单测 / nvue 早期阶段会直接抛错。
 *   - `lang / ww / wh` 等"可变"字段被一同缓存，用户切换系统语言或旋转屏幕后字段失真。
 *
 * 公有版职责：
 *   1. `getSystemInfo()` 懒加载 + 缓存（不可变字段：brand/md/sv/v/ut/on …）。
 *   2. `getLocaleAndScreen()` 实时取（lang + ww/wh + sw/sh + pr）—— 修复缺陷 #18。
 *   3. SSR/单测：任一 API 不存在或抛错时，返回安全空对象，绝不抛。
 *   4. `__resetCache()`：仅供测试，重置缓存。
 *
 * 小程序新基础库对 `getSystemInfoSync` 做了能力拆分，部分字段为空或恒为 0。
 * 因此优先通过 `uni.getDeviceInfo / getAppBaseInfo / getWindowInfo` 取对应信息，
 * 再以 `uni.getSystemInfoSync` 合并兜底（与 uni-app 运行时、uni-api 侧实践一致）。
 *
 * **小程序注意**：`uni` 常由构建注入在模块作用域，仅读 `globalThis.uni` 会取不到
 * 任何 API；必须通过 `resolveUniRuntime()` 与 `package.ts` 等 adapter 对齐。
 * 微信系再叠一层 `wx.getDeviceInfo / getAppBaseInfo / getWindowInfo`（与 `uni-api`
 * `upx2px` 一致），避免 `uni` 代理未就绪时宽高全 0。
 */
var cachedStatic = null;
/**
 * 解析 `uni` 根对象：优先 `globalThis.uni`，再回退宿主注入的模块级 `uni`。
 *
 * @see `infra/uniRuntime.ts` 说明（小程序上仅读 globalThis 会静默失败）。
 */
function getUni$4() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 微信系宿主上再取一层原生拆分 API，与 `uni` 合并结果再叠加以补全字段。
 *
 * @returns 已按 sync→device→app→window 合并过的一条快照；非微信系返回 `null`。
 */
function mergeWxHostSnapshots() {
  var raw = getRawPlatform();
  if (raw !== 'mp-weixin' && raw !== 'mp-qq') return null;
  var wxHost = getGlobalObject().wx;
  if (!wxHost) return null;
  var sync = typeof wxHost.getSystemInfoSync === 'function' ? tryRun(function () {
    return wxHost.getSystemInfoSync();
  }, null) : null;
  var device = typeof wxHost.getDeviceInfo === 'function' ? tryRun(function () {
    return wxHost.getDeviceInfo();
  }, null) : null;
  var appBase = typeof wxHost.getAppBaseInfo === 'function' ? tryRun(function () {
    return wxHost.getAppBaseInfo();
  }, null) : null;
  var windowInfo = typeof wxHost.getWindowInfo === 'function' ? tryRun(function () {
    return wxHost.getWindowInfo();
  }, null) : null;
  return mergeSystemSnapshots(sync, device, appBase, windowInfo);
}
/**
 * 从左到右浅合并多个快照：后者非 `undefined` / `null` 的键覆盖前者。
 *
 * 合并顺序为「sync → device → appBase → window」，使拆分 API 覆盖宿主裁剪后的
 * `getSystemInfoSync` 残缺字段。
 */
function mergeSystemSnapshots() {
  var out = {};
  for (var _len5 = arguments.length, parts = new Array(_len5), _key6 = 0; _key6 < _len5; _key6++) {
    parts[_key6] = arguments[_key6];
  }
  for (var _i9 = 0, _parts = parts; _i9 < _parts.length; _i9++) {
    var p = _parts[_i9];
    if (!p) continue;
    for (var _i10 = 0, _Object$keys8 = Object.keys(p); _i10 < _Object$keys8.length; _i10++) {
      var k = _Object$keys8[_i10];
      var v = p[k];
      if (v !== undefined && v !== null) out[k] = v;
    }
  }
  return out;
}
/**
 * 聚合当前运行时的系统信息：先 `getSystemInfoSync` 打底，再叠拆分 API。
 *
 * 各 API 均经 `tryRun` 包裹，任一失败不影响其余来源。
 */
function mergedSystemInfo() {
  var u = getUni$4();
  var sync = u && typeof u.getSystemInfoSync === 'function' ? tryRun(function () {
    return u.getSystemInfoSync();
  }, null) : null;
  var device = u && typeof u.getDeviceInfo === 'function' ? tryRun(function () {
    return u.getDeviceInfo();
  }, null) : null;
  var appBase = u && typeof u.getAppBaseInfo === 'function' ? tryRun(function () {
    return u.getAppBaseInfo();
  }, null) : null;
  var windowInfo = u && typeof u.getWindowInfo === 'function' ? tryRun(function () {
    return u.getWindowInfo();
  }, null) : null;
  var fromUni = mergeSystemSnapshots(sync, device, appBase, windowInfo);
  var fromWx = mergeWxHostSnapshots();
  var merged = fromWx ? mergeSystemSnapshots(fromUni, fromWx) : fromUni;
  return merged;
}
/**
 * 读取 H5 运行时 `__uniConfig.appVersion`（manifest.versionName）。
 *
 * H5 发行摇树时模块加载期 `window.uni` 可能仍是 `{}` 空桩，`resolveUniRuntime`
 * 无法调用 `getAppBaseInfo`；此时 `__uniConfig` 仍已由构建注入，可作为应用版本兜底。
 */
function resolveUniConfigAppVersion() {
  return tryRun(function () {
    var cfg = getGlobalObject().__uniConfig;
    return typeof (cfg === null || cfg === void 0 ? void 0 : cfg.appVersion) === 'string' ? cfg.appVersion : '';
  }, '');
}
/**
 * 读取构建期注入的 `UNI_APP_VERSION_NAME`（manifest.versionName）。
 *
 * 须**直接**访问 `process.env.UNI_APP_VERSION_NAME`，以便 Vite define 静态替换；
 * 经中间变量读取会导致发行包内始终为空（与 `install.ts#parseInjectedUniStatistics` 同理）。
 */
function resolveBuildTimeAppVersion() {
  var raw = "1.0.3";
  return typeof raw === 'string' ? raw : '';
}
/**
 * 解析上行用的应用版本 `appVersion`（对应 statData 字段 `v` 的主要回退来源）。
 *
 * 优先级：App 原生 `plus.runtime.version` → uni 拆分 API → H5 `__uniConfig` → 构建期 env。
 */
function resolveAppVersionForStat(plus, sys) {
  var _a;
  var fromPlus = (_a = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _a === void 0 ? void 0 : _a.version;
  if (typeof fromPlus === 'string' && fromPlus) return fromPlus;
  var fromSys = sys.appVersion;
  if (typeof fromSys === 'string' && fromSys) return fromSys;
  var fromUniConfig = resolveUniConfigAppVersion();
  if (fromUniConfig) return fromUniConfig;
  return resolveBuildTimeAppVersion();
}
/**
 * 组装上行 `on`：优先厂商定制系统名（ROM），否则退回操作系统名 `osName`。
 *
 * App 端 `uni.getDeviceInfo` 会带出 `romName`/`romVersion`（见 uni-app-plus 原生 systemInfo）；
 * 微信等小程序沙箱通常无 ROM 字段，此时与仅 `osName` 一致。
 *
 * @param sys `mergedSystemInfo()` 合并结果
 * @returns 去首尾空白后的展示串；均无则空串
 */
function buildOnForStat(sys) {
  var rom = typeof sys.romName === 'string' ? sys.romName.trim() : '';
  if (rom) {
    var romVer = typeof sys.romVersion === 'string' ? sys.romVersion.trim() : '';
    return romVer ? "".concat(rom, " ").concat(romVer).trim() : rom;
  }
  return typeof sys.osName === 'string' ? sys.osName.trim() : '';
}
/**
 * 取静态系统信息（懒加载 + 缓存）。
 *
 * 字段映射策略：
 *   - `brand / md`：优先 `deviceBrand`/`deviceModel`（拆分 API），再退化 `brand`/`model`。
 *   - `sv / v / sdkVersion`：优先 `osVersion`、`hostVersion`、`hostSDKVersion`，兼容旧字段。
 *   - `osP`：由 `platform` / `osName` / `system` 经 `normalizeStatOsP` 得到，供上行 `p`。
 *   - `mpvHostVersion`：`hostVersion ?? version`，与私有版 `sys.version` 同源。
 *   - `on`：`buildOnForStat`（优先 `romName`/`romVersion`，否则 `osName`），供上行 `on`。
 *   - `appVersion`：见 `resolveAppVersionForStat`（H5 发行空桩时回退 `__uniConfig` / 构建 env）。
 *   - 缺失统一空字符串或 0，避免上行 JSON 丢字段语义。
 */
function getSystemInfo() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
  if (cachedStatic) return cachedStatic;
  var sys = mergedSystemInfo();
  var plus = getGlobalObject().plus;
  var appVersion = resolveAppVersionForStat(plus, sys);
  cachedStatic = {
    brand: (_b = (_a = sys.deviceBrand) !== null && _a !== void 0 ? _a : sys.brand) !== null && _b !== void 0 ? _b : '',
    md: (_d = (_c = sys.deviceModel) !== null && _c !== void 0 ? _c : sys.model) !== null && _d !== void 0 ? _d : '',
    sv: (_f = (_e = sys.osVersion) !== null && _e !== void 0 ? _e : sys.system) !== null && _f !== void 0 ? _f : '',
    v: (_h = (_g = sys.hostVersion) !== null && _g !== void 0 ? _g : sys.version) !== null && _h !== void 0 ? _h : '',
    ut: (_j = sys.deviceType) !== null && _j !== void 0 ? _j : 'unknown',
    appVersion: appVersion,
    appWgtVersion: (_p = (_o = (_l = (_k = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _k === void 0 ? void 0 : _k.appWgtVersion) !== null && _l !== void 0 ? _l : (_m = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _m === void 0 ? void 0 : _m.appWgtRevision) !== null && _o !== void 0 ? _o : sys.appWgtVersion) !== null && _p !== void 0 ? _p : '',
    mpvHostVersion: ((_r = (_q = sys.hostVersion) !== null && _q !== void 0 ? _q : sys.version) !== null && _r !== void 0 ? _r : '').trim(),
    on: buildOnForStat(sys),
    sdkVersion: (_t = (_s = sys.hostSDKVersion) !== null && _s !== void 0 ? _s : sys.SDKVersion) !== null && _t !== void 0 ? _t : '',
    statusBarHeight: typeof sys.statusBarHeight === 'number' ? sys.statusBarHeight : 0,
    osP: normalizeStatOsP({
      platform: sys.platform,
      osName: sys.osName,
      system: sys.system
    })
  };
  return cachedStatic;
}
/**
 * 取实时字段（lang / 窗口尺寸 / 屏幕尺寸 / dpr）。
 *
 * 每次调用重新走拆分 API + sync 合并，不复用缓存，避免旋转屏、改语言后失真。
 */
function getLocaleAndScreen() {
  var _a, _b;
  var sys = mergedSystemInfo();
  var prRaw = typeof sys.pixelRatio === 'number' ? sys.pixelRatio : typeof sys.devicePixelRatio === 'number' ? sys.devicePixelRatio : 1;
  return {
    lang: ((_b = (_a = sys.hostLanguage) !== null && _a !== void 0 ? _a : sys.language) !== null && _b !== void 0 ? _b : '').replace(/_/g, '-'),
    ww: typeof sys.windowWidth === 'number' ? sys.windowWidth : 0,
    wh: typeof sys.windowHeight === 'number' ? sys.windowHeight : 0,
    sw: typeof sys.screenWidth === 'number' ? sys.screenWidth : 0,
    sh: typeof sys.screenHeight === 'number' ? sys.screenHeight : 0,
    pr: prRaw > 0 ? prRaw : 1
  };
}

/**
 * 包信息适配（公有版新增字段 `tdaid / pkn / an`）。
 *
 * 详细矩阵参考 `04-字段字典与平台获取矩阵.md` §3。本模块职责：
 *   - 启动时调用一次 `getPackageInfo()`，结果常驻内存；不入 storage。
 *   - 每端分支独立函数，便于单测精准 mock。
 *   - 任意端、任意 API 抛错 → 一律降级为 `''`，**绝不**抛出。
 *
 * 字段语义提示：
 *   - `mpn`：兼容字段；各端「原生包名或小程序 appid」的统一口径（与文档 `mpn` 对齐）。
 *   - `tdaid`：第三方平台 appid（如微信小程序 appid）。
 *   - `pkn`：原生包名 / bundleId（App）；小程序无独立包名时为空串，**不与** tdaid 混填。
 *   - `an`：应用展示名（App = plus.runtime.appname；小程序/H5 = `process.env.UNI_APP_NAME` 等）。
 */
var cached$1 = null;
function getUni$3() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
function getPlus() {
  return getGlobalObject().plus;
}
/**
 * 取小程序系列的 tdaid。各端 API 不同：
 *   - 微信/QQ：`uni.getAccountInfoSync().miniProgram.appId`（基础库 ≥ 1.10.0）。
 *   - 支付宝：`my.getAppIdSync()`（部分版本可用）。
 *   - 头条/飞书：`tt.getEnvInfoSync().microapp.appId`。
 *   - 百度：`swan.getEnvInfoSync().common.appKey` 兜底。
 *   - 其他端：暂时返回 ''；后续真机探测后再补。
 *
 * 任何分支抛错都返回 ''。
 */
function getMpTdaid(platform) {
  var u = getUni$3();
  switch (platform) {
    case 'wx':
    case 'qq':
      {
        if (typeof (u === null || u === void 0 ? void 0 : u.getAccountInfoSync) === 'function') {
          var id = tryRun(function () {
            var _a, _b;
            return (_b = (_a = u.getAccountInfoSync().miniProgram) === null || _a === void 0 ? void 0 : _a.appId) !== null && _b !== void 0 ? _b : '';
          }, '');
          if (id) return id;
        }
        var wxHost = getGlobalObject().wx;
        if (typeof (wxHost === null || wxHost === void 0 ? void 0 : wxHost.getAccountInfoSync) === 'function') {
          var id2 = tryRun(function () {
            var _a, _b;
            return (_b = (_a = wxHost.getAccountInfoSync().miniProgram) === null || _a === void 0 ? void 0 : _a.appId) !== null && _b !== void 0 ? _b : '';
          }, '');
          if (id2) return id2;
        }
        var envId = "__UNI__4D7B0D6";
        return typeof envId === 'string' ? envId : '';
      }
    case 'ali':
    case 'dt':
      {
        var my = getGlobalObject().my;
        if (!my) return '';
        var v1 = tryRun(function () {
          var _a, _b;
          return (_b = (_a = my.getAppIdSync) === null || _a === void 0 ? void 0 : _a.call(my)) !== null && _b !== void 0 ? _b : '';
        }, '');
        if (v1) return v1;
        return tryRun(function () {
          var _a, _b, _c;
          return (_c = (_b = (_a = my.getAccountInfoSync) === null || _a === void 0 ? void 0 : _a.call(my).miniProgram) === null || _b === void 0 ? void 0 : _b.appId) !== null && _c !== void 0 ? _c : '';
        }, '');
      }
    case 'tt':
    case 'lark':
      {
        var tt = getGlobalObject().tt;
        return tryRun(function () {
          var _a, _b, _c;
          return (_c = (_b = (_a = tt === null || tt === void 0 ? void 0 : tt.getEnvInfoSync) === null || _a === void 0 ? void 0 : _a.call(tt).microapp) === null || _b === void 0 ? void 0 : _b.appId) !== null && _c !== void 0 ? _c : '';
        }, '');
      }
    case 'bd':
      {
        var swan = getGlobalObject().swan;
        return tryRun(function () {
          var _a, _b, _c;
          return (_c = (_b = (_a = swan === null || swan === void 0 ? void 0 : swan.getEnvInfoSync) === null || _a === void 0 ? void 0 : _a.call(swan).common) === null || _b === void 0 ? void 0 : _b.appKey) !== null && _c !== void 0 ? _c : '';
        }, '');
      }
    default:
      return '';
  }
}
/**
 * App 端 packageName / bundleId。
 *
 * Android 走 `plus.android.runtimeMainActivity().getPackageName()`；
 * iOS 走 `plus.ios.bundleId`，缺失时退化 `plus.runtime.appid`；
 * HarmonyOS 暂时取 `plus.runtime.appid` 兜底（待 OS API 稳定后扩展）。
 */
function getAppPkn() {
  var _a, _b, _c;
  var plus = getPlus();
  if (!plus) return '';
  var osName = (_c = (_b = (_a = plus.os) === null || _a === void 0 ? void 0 : _a.name) === null || _b === void 0 ? void 0 : _b.toLowerCase()) !== null && _c !== void 0 ? _c : '';
  if (osName.includes('android')) {
    return tryRun(function () {
      var _a, _b, _c, _d, _e;
      return (_e = (_d = (_c = (_b = (_a = plus.android) === null || _a === void 0 ? void 0 : _a.runtimeMainActivity) === null || _b === void 0 ? void 0 : _b.call(_a)) === null || _c === void 0 ? void 0 : _c.getPackageName) === null || _d === void 0 ? void 0 : _d.call(_c)) !== null && _e !== void 0 ? _e : '';
    }, '');
  }
  if (osName === 'ios' || osName === 'iphone os') {
    var v = tryRun(function () {
      var _a, _b;
      return (_b = (_a = plus.ios) === null || _a === void 0 ? void 0 : _a.bundleId) !== null && _b !== void 0 ? _b : '';
    }, '');
    return v || tryRun(function () {
      var _a, _b;
      return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.appid) !== null && _b !== void 0 ? _b : '';
    }, '');
  }
  return tryRun(function () {
    var _a, _b;
    return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.appid) !== null && _b !== void 0 ? _b : '';
  }, '');
}
/**
 * 取 plus.runtime.appname / plus.runtime.name。
 *
 * 旧版本 plus 上字段名不一致，两个都试一次。
 */
function getAppName() {
  var plus = getPlus();
  if (!plus) return '';
  return tryRun(function () {
    var _a, _b;
    return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.appname) !== null && _b !== void 0 ? _b : '';
  }, '') || tryRun(function () {
    var _a, _b;
    return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '';
  }, '');
}
/**
 * 取编译期注入的 UNI_APP_NAME。
 *
 * `plugin/index.ts` 后续会读取 `manifest.json#name` 注入此字段；当前若未注入返回 ''。
 */
function getEnvAppName() {
  var _a;
  return (_a = "赫赫打卡") !== null && _a !== void 0 ? _a : '';
}
/**
 * 取 H5 端应用名：优先编译期注入，回退 `document.title`。
 */
function getH5AppName() {
  var env = getEnvAppName();
  if (env) return env;
  return tryRun(function () {
    var _a, _b;
    return (_b = (_a = getGlobalObject().document) === null || _a === void 0 ? void 0 : _a.title) !== null && _b !== void 0 ? _b : '';
  }, '');
}
/**
 * 启动时获取一次包信息；结果缓存于内存。
 *
 * 所有字段保证返回 `string`；缺失统一为 `''`，符合 `domain/statData.ts` 的字段处理约定。
 */
function getPackageInfo() {
  if (cached$1) return cached$1;
  var platform = getPlatform();
  var mpn = '';
  var tdaid = '';
  var pkn = '';
  var an = '';
  if (isApp()) {
    tdaid = tryRun(function () {
      var _a, _b, _c;
      return (_c = (_b = (_a = getPlus()) === null || _a === void 0 ? void 0 : _a.runtime) === null || _b === void 0 ? void 0 : _b.appid) !== null && _c !== void 0 ? _c : '';
    }, '');
    pkn = getAppPkn() || tdaid;
    an = getAppName() || getEnvAppName();
    mpn = pkn || tdaid;
  } else if (isMp()) {
    tdaid = getMpTdaid(platform);
    pkn = '';
    an = getEnvAppName();
    mpn = tdaid || ( true ? "__UNI__4D7B0D6" : undefined);
  } else if (isH5()) {
    tdaid = '';
    pkn = '';
    an = getH5AppName();
    mpn = '';
  } else {
    // unknown / 快应用等：尝试 env 注入即可
    tdaid = '';
    pkn = '';
    an = getEnvAppName();
    mpn = '';
  }
  cached$1 = {
    mpn: mpn,
    tdaid: tdaid,
    pkn: pkn,
    an: an
  };
  return cached$1;
}

/**
 * H5 / Web 平台适配。
 *
 * 职责：采集仅 Web 端有意义的上行字段原料（如含协议的页面域名 `domain`）。
 * 非 H5 或运行时无 `window.location` 时一律返回空串，不抛错。
 */
var EMPTY_WEB_INFO = {
  domain: ''
};
var cached = null;
/**
 * 从 `location` 解析上行 `domain`（`https://host` / `http://host` 形式）。
 *
 * 仅 `http:` / `https:` 协议有效；`file:` 等返回空串。
 */
function readWebDomainFromLocation(loc) {
  var protocol = typeof loc.protocol === 'string' ? loc.protocol.toLowerCase() : '';
  if (protocol !== 'http:' && protocol !== 'https:') return '';
  if (typeof loc.origin === 'string' && loc.origin.trim()) {
    return loc.origin.trim();
  }
  var host = typeof loc.host === 'string' && loc.host.trim() ? loc.host.trim() : typeof loc.hostname === 'string' ? loc.hostname.trim() : '';
  if (!host) return '';
  return "".concat(protocol, "//").concat(host);
}
/**
 * 读取 H5 页面 Web 信息。
 *
 * 非 H5、SSR 或无 `location` 时 `domain` 为空串。
 * 结果在进程内缓存（SPA 内 origin 通常不变）。
 */
function getWebInfo() {
  if (!isH5()) return EMPTY_WEB_INFO;
  if (cached !== null) return cached;
  cached = tryRun(function () {
    var win = getGlobalObject();
    var loc = win.location;
    if (!loc) return EMPTY_WEB_INFO;
    return {
      domain: readWebDomainFromLocation(loc)
    };
  }, EMPTY_WEB_INFO);
  return cached;
}
var registry = new Map();
/**
 * 本模块每个 api 最近一次装入 uni 的 fanout 引用。
 * 用于重装 / 解绑时按引用精准 `removeInterceptor(api, prevFanout)`，不波及第三方拦截器。
 */
var installedFanout = new Map();
/**
 * 注册一个拦截器。同一 api 重复注册会去重，并自动按当前注册集合重装到 uni。
 *
 * @returns 解绑函数。调用后从集合中移除本次的 handlers，并按剩余集合重新装配。
 */
function add(api, handlers) {
  var _a;
  var set = (_a = registry.get(api)) !== null && _a !== void 0 ? _a : new Set();
  set.add(handlers);
  registry.set(api, set);
  reinstall(api);
  return function () {
    var cur = registry.get(api);
    if (!cur) return;
    cur.delete(handlers);
    if (cur.size === 0) {
      registry.delete(api);
      var prev = installedFanout.get(api);
      installedFanout.delete(api);
      if (prev) {
        try {
          // 精准移除本模块的 fanout，保留第三方在同一 api 上的拦截器。
          getUni$2().removeInterceptor(api, prev);
        } catch (_a) {
          // 即使解绑失败也应保证下次重装时不带本次 handlers
        }
      }
    } else {
      reinstall(api);
    }
  };
}
/**
 * 把某个 api 的全部 handlers 合并成单个 fanout 拦截器。
 *
 * 闭包持有 `set` 引用（registry 内的同一 Set），故 fanout 会实时反映集合的增删。
 */
function buildFanout(set) {
  return {
    invoke: function invoke(args) {
      var blocked = false;
      var _iterator3 = _createForOfIteratorHelper(set),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var h = _step3.value;
          if (!h.invoke) continue;
          var r = h.invoke(args);
          if (r === false) blocked = true;
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      return blocked ? false : undefined;
    },
    success: function success(res) {
      var _a;
      var _iterator4 = _createForOfIteratorHelper(set),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var h = _step4.value;
          (_a = h.success) === null || _a === void 0 ? void 0 : _a.call(h, res);
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    },
    fail: function fail(err) {
      var _a;
      var _iterator5 = _createForOfIteratorHelper(set),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var h = _step5.value;
          (_a = h.fail) === null || _a === void 0 ? void 0 : _a.call(h, err);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    },
    complete: function complete(res) {
      var _a;
      var _iterator6 = _createForOfIteratorHelper(set),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var h = _step6.value;
          (_a = h.complete) === null || _a === void 0 ? void 0 : _a.call(h, res);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
    },
    returnValue: function returnValue(res) {
      var v = res;
      var _iterator7 = _createForOfIteratorHelper(set),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var h = _step7.value;
          if (!h.returnValue) continue;
          v = h.returnValue(v);
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      return v;
    }
  };
}
/**
 * 把 registry 中某个 api 的全部 handlers 合并成一个 fanout 拦截器，重新挂到 uni。
 *
 * 精准重装：先按引用移除本模块**上一次**装入的 fanout（若有），再装入新 fanout；
 * 全程不调用「不带第二参数」的 blanket remove，故业务方 / 其它插件在同一 api 上的
 * 拦截器不会被波及。
 */
function reinstall(api) {
  var set = registry.get(api);
  if (!set || set.size === 0) return;
  var fanout = buildFanout(set);
  try {
    var _uni = getUni$2();
    var prev = installedFanout.get(api);
    if (prev) {
      try {
        _uni.removeInterceptor(api, prev);
      } catch (_a) {
        /* ignore：旧 fanout 移除失败不阻断新 fanout 装入 */
      }
    }
    _uni.addInterceptor(api, fanout);
    installedFanout.set(api, fanout);
  } catch (_b) {
    // uni 不可用（例如 nvue 早期阶段）：保留 registry 与 installedFanout，等下次 reinstall 再试
  }
}
function getUni$2() {
  var raw = resolveUniRuntime();
  var u = raw != null && (0, _typeof2.default)(raw) === 'object' ? raw : undefined;
  if (!u) throw new Error('[uni统计 2.0] uni interceptor API is not available');
  return u;
}
/**
 * 仅供单测使用：清空 registry，让本模块「像刚加载」一样。
 */
function __reset() {
  registry.clear();
  installedFanout.clear();
}
var interceptor = {
  add: add,
  __reset: __reset
};

/**
 * 拦截 `uni.login` 调用，complete 时上报一条 `lt=21, e_n=login` 自定义事件。
 *
 * 与私有版差异：
 *   - 走 `infra/interceptor.add`，多次 register 不会覆盖回调（修复缺陷 #26）。
 *   - 通过 `reporter` 注入，便于单测断言。
 */
/**
 * 注册 login 拦截器。
 *
 * @returns 解绑函数。同一 reporter 多次 register 视为多次回调（fanout）；卸载时只摘当次。
 */
function registerLoginInterceptor(reporter) {
  return interceptor.add('login', {
    complete: function complete() {
      reporter.report({
        lt: LT.Event,
        custom: {
          e_n: 'login'
        }
      });
    }
  });
}

/**
 * 拦截 `uni.setNavigationBarTitle`，把用户设置的标题写入 `domain/title` 内存。
 *
 * **不**直接 reporter.report；title 是字段维度的状态，由 statData.builder 在拼装
 * 页面事件时一次性读出。这样保证 ttn 与 lt=11 / lt=3 事件强相关，避免私有版"标题在
 * 全局对象、上报时机散落"的问题。
 */
/**
 * 注册 setNavigationBarTitle 拦截器；不依赖 reporter。
 *
 * @returns 解绑函数。
 */
function registerNavigationBarInterceptor() {
  return interceptor.add('setNavigationBarTitle', {
    invoke: function invoke(args) {
      var a = args;
      if (a && 'title' in a) setPageTitle(a.title);
    }
  });
}

/**
 * 拦截 `uni.requestPayment`：
 *   - success → `lt=21, e_n=pay_success`
 *   - fail    → `lt=21, e_n=pay_fail`
 *
 * 与私有版差异：经由 `infra/interceptor.add` 去重；多 reporter 注册都会触发（fanout）。
 */
function registerPaymentInterceptor(reporter) {
  return interceptor.add('requestPayment', {
    success: function success() {
      reporter.report({
        lt: LT.Event,
        custom: {
          e_n: 'pay_success'
        }
      });
    },
    fail: function fail() {
      reporter.report({
        lt: LT.Event,
        custom: {
          e_n: 'pay_fail'
        }
      });
    }
  });
}

/**
 * 拦截 `uni.share` 调用，success / fail 都上报一条 `lt=21, e_n=share` 自定义事件。
 *
 * 与私有版差异（修复缺陷 #26）：
 *   - 私有版 `interceptShare(true)` 在 `onLoad` 内重复 wrap `onShareAppMessage`，
 *     连续打开同一页面会导致 share 事件被多次上报。
 *   - 公有版通过 `infra/interceptor` 单次 fanout 注册；onLoad 不再重复包装。
 */
function registerShareInterceptor(reporter) {
  var fire = function fire() {
    return reporter.report({
      lt: LT.Event,
      custom: {
        e_n: 'share'
      }
    });
  };
  return interceptor.add('share', {
    success: function success() {
      fire();
    },
    fail: function fail() {
      fire();
    }
  });
}

/**
 * 拦截器统一装配入口。
 *
 * 使用：
 *   ```ts
 *   import { installAllInterceptors } from './interceptors'
 *   const uninstall = installAllInterceptors(collector)  // collector 实现 InterceptorReporter
 *   // 卸载（hot reload / unit test）：
 *   uninstall()
 *   ```
 *
 * 重复 install 安全：每次 install 都会返回独立的 unbinder；多次 install 触发的 fanout
 * 由 `infra/interceptor` 统一去重 + 解绑。
 */
/**
 * 一次性装配全部拦截器。
 *
 * @returns 解绑函数（顺序解绑全部已注册的拦截器）。
 */
function installAllInterceptors(reporter) {
  var unbinders = [registerLoginInterceptor(reporter), registerShareInterceptor(reporter), registerPaymentInterceptor(reporter), registerNavigationBarInterceptor()];
  return function () {
    var _iterator8 = _createForOfIteratorHelper(unbinders),
      _step8;
    try {
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
        var u = _step8.value;
        try {
          u();
        } catch (_a) {
          // 单个解绑失败不影响其余
        }
      }
    } catch (err) {
      _iterator8.e(err);
    } finally {
      _iterator8.f();
    }
  };
}

/**
 * 老版本（私有版 1.0/2.0）→ 公有版数据迁移。
 *
 * 老版本通过 `utils/db.js` 把所有字段写到一个聚合 key：
 *   `$$STAT__DBDATA:<appid>` → `{ '__first__visit__time': T, '__last__visit__time': T, ... }`
 *
 * 公有版改为按字段拆 key（`UNI_STAT_DATA:<appid>:<key>`）。
 *
 * 本模块职责（只读老数据，不删）：
 *   1. **一次性**把已知字段从老聚合 key 拆解写入新命名空间。
 *   2. 保留老 key（不 remove），让私有版同库共存场景仍能正常运行。
 *   3. 通过新命名空间下的 `migration:done` 哨兵避免重复执行。
 *   4. 任何步骤异常 → 静默吞掉，不影响采集主链路。
 *
 * 不做的事：
 *   - 不在迁移中写"今天本次启动"的 fvts/lvts；那是 `domain/visit/firstVisit` 的职责。
 *   - 不抛错；调用方无需 try/catch。
 *
 * 调用时机：
 *   - 由 `runtime/install.ts` 在公有版启动早期调用一次（在 `loadVisitSnapshot` 之前），
 *     保证 firstVisit 读到的是已迁移的新前缀数据。
 */
/** 已迁移哨兵 key（写到新命名空间）。值固定为 1。 */
var KEY_DONE = 'migration:done';
/**
 * 老聚合 key 内字段 → 新拆分 key 的映射表。
 *
 * 仅迁移**对公有版有用**的字段；其它（如 `__page__residence__time`）保留老 key，
 * 由 Phase 5 的对应 domain 模块按需读取。
 */
var KEY_MAP = [['__first__visit__time', 'visit:fvts'], ['__last__visit__time', 'visit:lvts'], ['__total__visit__count', 'visit:tvc']];
/** 取 UNI_APP_ID（与 storage 内部保持一致的回退）。 */
function getAppId() {
  var id = "__UNI__4D7B0D6";
  if (typeof id === 'string' && id.length > 0) return id;
  return 'default';
}
/**
 * 从底层 uni 读取老聚合 key（不走 `infra/storage`，避免命名空间被改写）。
 *
 * 任何异常一律返回 `null`，由调用方决定 noop。
 */
function readLegacyAggregate() {
  var u = resolveUniRuntime();
  if (!u || typeof u.getStorageSync !== 'function') return null;
  var key = "".concat(LEGACY_NAMESPACE_ROOT, ":").concat(getAppId());
  var raw = tryRun(function () {
    return u.getStorageSync(key);
  }, null);
  if (raw && (0, _typeof2.default)(raw) === 'object') return raw;
  return null;
}
/** 哨兵：本进程内不重复 run。 */
var ran = false;
/**
 * 执行迁移；幂等：
 *   - 进程内已 run → 直接 return false。
 *   - 新命名空间已有 `migration:done` → 直接 return false。
 *   - 老聚合 key 不存在 / 为空 → 写 `migration:done`，return false。
 *   - 真正发生迁移 → return true。
 */
function migrateLegacyData() {
  if (ran) return false;
  ran = true;
  var doneR = storage.safeRead(KEY_DONE);
  if (doneR.ok && doneR.value) return false;
  var legacy = readLegacyAggregate();
  if (!legacy) {
    storage.set(KEY_DONE, 1);
    return false;
  }
  var migrated = 0;
  for (var i = 0; i < KEY_MAP.length; i++) {
    var _KEY_MAP$i = (0, _slicedToArray2.default)(KEY_MAP[i], 2),
      oldKey = _KEY_MAP$i[0],
      newKey = _KEY_MAP$i[1];
    if (!(oldKey in legacy)) continue;
    var value = legacy[oldKey];
    // 已经存在新值就不覆盖（避免覆盖公有版自身已写入的更新值）
    var existing = storage.safeRead(newKey);
    if (existing.ok && existing.value !== undefined) continue;
    storage.set(newKey, value);
    migrated++;
  }
  storage.set(KEY_DONE, 1);
  if (migrated > 0) {
    logger.info('[uni统计 2.0] migrated legacy keys', migrated);
  }
  return migrated > 0;
}

/**
 * 通道选择器：根据**统计版本**与**运行环境**返回最合适的 Channel。
 *
 * 选择规则（公有版默认 image）：
 *   - `version === 'image'`（默认）：优先 image；image 不可用时按 fallback 决策走 http；
 *     image 通道未注入 → 静默走 http（公有版默认场景）。
 *   - `version === '2'`：优先 cloud；cloud 不可用时按 fallback 决策走 http（私有版兼容）。
 *   - `version === '1'`：始终 http。
 *
 * 注意：
 *   - 公有版**不会**主动构造 cloud channel（StatApp 仅在 version='2' 才创建），
 *     因此默认运行路径不会再触发"cloud channel unavailable"警告。
 *   - 选择是**幂等无副作用**的：调用方每次发送前调用 `selectChannel()` 即可，
 *     channel 自身不缓存可用性。
 */
/**
 * 根据策略挑选当前应使用的 channel。
 *
 * @returns 选中的 channel；若没有可用通道返回 `undefined`。
 */
function _selectChannel(opts) {
  var _a;
  var version = (_a = opts.version) !== null && _a !== void 0 ? _a : 'image';
  var fallback = opts.fallbackToHttp !== false;
  if (version === '1') {
    if (opts.http && opts.http.available()) return opts.http;
    return undefined;
  }
  if (version === '2') {
    if (opts.cloud && opts.cloud.available()) return opts.cloud;
    if (!fallback) {
      logger.warn('[uni统计 2.0] 云函数上报不可用且已关闭 HTTP 兜底，本批已丢弃');
      return undefined;
    }
    if (opts.http && opts.http.available()) {
      logger.warn('[uni统计 2.0] 云函数上报不可用，已降级为 HTTP 上报');
      return opts.http;
    }
    logger.warn('[uni统计 2.0] 无可用上报线路');
    return undefined;
  }
  // image（默认）：image > http
  if (opts.image && opts.image.available()) return opts.image;
  if (!fallback) {
    if (opts.image) {
      // 仅在 image 已构造但失效时给出警告，便于排查；未构造视为正常的"未启用"
      logger.warn('[uni统计 2.0] 统计上报线路不可用且已关闭 HTTP 兜底，本批已丢弃');
    }
    return undefined;
  }
  if (opts.http && opts.http.available()) {
    if (opts.image) {
      // 同上，仅在 image 已构造但失效时打印降级日志
      logger.warn('[uni统计 2.0] 统计上报线路不可用，已降级为 HTTP 上报');
    }
    return opts.http;
  }
  logger.warn('[uni统计 2.0] 无可用上报线路');
  return undefined;
}

/**
 * 网络类型适配。
 *
 * 公有版要求（`03-公有版架构设计.md` §5.9）：
 *   - 返回 `Promise<NetResult>`，失败一律给默认值，**绝不**中断上报链路（修复缺陷 #10）。
 *   - 提供 `onChange` 订阅，便于会话上下文里"网络切换 → 触发一次 sessionDirty"。
 *
 * 字段映射：上行字段 `net`，与私有版字段保持一致；可选值：
 *   `wifi | 2g | 3g | 4g | 5g | ethernet | unknown | none`。
 */
var DEFAULT_RESULT = {
  net: 'unknown',
  raw: ''
};
/** 已知映射；命中外的统一归 unknown。 */
var NET_MAP = {
  wifi: 'wifi',
  '2g': '2g',
  '3g': '3g',
  '4g': '4g',
  '5g': '5g',
  ethernet: 'ethernet',
  none: 'none',
  unknown: 'unknown'
};
function getUni$1() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 把 uni 原始 networkType 字符串归一化为 `NetType`。
 *
 * 抽出独立函数，便于上层直接复用（例如 `onChange` 回调里也要做归一）。
 */
function normalizeNet(raw) {
  var _a;
  if (typeof raw !== 'string' || raw.length === 0) return 'unknown';
  return (_a = NET_MAP[raw.toLowerCase()]) !== null && _a !== void 0 ? _a : 'unknown';
}
/**
 * 异步取当前网络类型。
 *
 * 一律 resolve（永不 reject）：
 *   - uni 缺失 / 调用抛错 / fail 回调 / 超时 → resolve(`{ net: 'unknown', raw: '' }`）。
 *   - 默认 1500ms 超时；防止 H5 端 navigator.connection 卡住采集链路。
 */
function getNet() {
  var timeoutMs = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1500;
  return new Promise(function (resolve) {
    var u = getUni$1();
    if (!u || typeof u.getNetworkType !== 'function') {
      resolve(DEFAULT_RESULT);
      return;
    }
    var settled = false;
    var finish = function finish(r) {
      if (settled) return;
      settled = true;
      resolve(r);
    };
    var timer = setTimeout(function () {
      return finish(DEFAULT_RESULT);
    }, timeoutMs);
    tryRun(function () {
      return u.getNetworkType({
        success: function success(res) {
          var _a;
          clearTimeout(timer);
          var raw = (_a = res === null || res === void 0 ? void 0 : res.networkType) !== null && _a !== void 0 ? _a : '';
          finish({
            net: normalizeNet(raw),
            raw: raw
          });
        },
        fail: function fail() {
          clearTimeout(timer);
          finish(DEFAULT_RESULT);
        }
      });
    }, undefined);
  });
}
/**
 * 订阅网络变化。返回 unsubscribe 函数，方便测试与运行时解绑。
 *
 * 注意：私有版直接调 `uni.onNetworkStatusChange` 但没有解绑，导致 nvue 多次 install 时
 * 会注册多个回调（缺陷 #16）。公有版返回 unsubscribe 强制调用方持有；
 * `runtime/install.ts` 会保证 install 多次时复用单实例。
 */
function onChange(cb) {
  var u = getUni$1();
  if (!u || typeof u.onNetworkStatusChange !== 'function') {
    return function () {
      /* noop */
    };
  }
  var wrapped = function wrapped(res) {
    var _a;
    var raw = (_a = res === null || res === void 0 ? void 0 : res.networkType) !== null && _a !== void 0 ? _a : '';
    var net = (res === null || res === void 0 ? void 0 : res.isConnected) === false ? 'none' : normalizeNet(raw);
    tryRun(function () {
      return cb({
        net: net,
        raw: raw
      });
    }, undefined);
  };
  // 注册本身也兜底：个别端 onNetworkStatusChange 同步抛错不应冒泡到调用方（与解绑对称）。
  tryRun(function () {
    return u.onNetworkStatusChange(wrapped);
  }, undefined);
  return function () {
    if (typeof u.offNetworkStatusChange === 'function') {
      tryRun(function () {
        return u.offNetworkStatusChange(wrapped);
      }, undefined);
    }
  };
}

/**
 * 公有版网络门闸（仅 `src/public` 使用，不与私有版 core 共用）。
 *
 * 能力：
 *   1. `isNetworkOffline()`：基于 `uni.getNetworkType` 判断当前是否无网；
 *   2. `onNetworkOnline(cb)`：基于 `uni.onNetworkStatusChange`，在恢复有网时回调。
 *
 * 判定：`net === 'none'` 为无网；`unknown` **不**当无网（避免误挂起）。
 */
/**
 * 根据 NetResult 判断是否无网。
 */
function isOfflineNetResult(r) {
  return r.net === 'none';
}
/**
 * 先检查当前网络是否不可用。
 */
function isNetworkOffline() {
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee8() {
    var r;
    return _regenerator.default.wrap(function _callee8$(_context8) {
      while (1) {
        switch (_context8.prev = _context8.next) {
          case 0:
            _context8.next = 2;
            return getNet();
          case 2:
            r = _context8.sent;
            return _context8.abrupt("return", isOfflineNetResult(r));
          case 4:
          case "end":
            return _context8.stop();
        }
      }
    }, _callee8);
  }));
}
/**
 * 监听网络恢复为可用。返回 unsubscribe。
 *
 * @param cb 变为有网时触发（wifi/4g/...）；无网变化不触发。
 */
function onNetworkOnline(cb) {
  return onChange(function (r) {
    if (isOfflineNetResult(r)) return;
    cb();
  });
}

/**
 * 事件入队 + 批量 flush，修复私有版缺陷 #3。
 *
 * 私有版 `report.js#request` 的入队逻辑：
 *   ```
 *   uniStatData = dbGet(KEY) || {}
 *   uniStatData[lt].push(data)
 *   dbSet(KEY, uniStatData)         // <-- 写
 *   ...
 *   const stat_data = handle_data(uniStatData)
 *   dbRemove(KEY)                   // <-- 删，但不是原子的
 *   sendRequest(...)
 *   ```
 *
 * 缺陷 #3：在 `dbSet` 与 `dbRemove` 之间，若有并发的 `request()` 调用执行
 * `dbGet → push → dbSet`，最后的 `dbRemove` 会**误删**这一批新数据。
 *
 * 公有版修复策略：
 *   - 入队全部走"内存桶 + 持久化镜像"双写；持久化只为冷启续传准备。
 *   - flush() 走一次"原子 swap"：把当前桶交换给空对象，立刻清持久化镜像；
 *     在 swap 之后插入的新事件落到新桶，绝不被 flush 误删。
 *   - flush() 仅返回快照，**不直接发送**：发送由 collector 负责，便于解耦
 *     单测与运行时（collector 不需要 mock 通道）。
 *
 * 数据形态：
 *   - bucket: `Record<lt, StatData[]>`，与私有版 `uniStatData` 兼容。
 *   - 持久化 key：`UNI_STAT_DATA:<appid>:queue`。
 */
var STORAGE_KEY$1 = 'queue';
var DEFAULT_SINGLE_EVENT_MAX_BYTES = SINGLE_EVENT_MAX_BYTES;
var state = {
  bucket: {},
  lastFlushAt: 0
};
var intervalSec = REPORT_INTERVAL_SEC;
var singleEventMaxBytes = DEFAULT_SINGLE_EVENT_MAX_BYTES;
var maxEvents = QUEUE_MAX_EVENTS;
var restored = false;
/** 容量超限 warn 节流：持续离线积压时仅首次告警，回落到上限内后复位。 */
var capacityWarned = false;
/**
 * 配置上报间隔；运行时可在 runtime/StatApp 初始化时注入。
 */
function configure(opts) {
  if (typeof opts.intervalSec === 'number' && opts.intervalSec >= 0) {
    intervalSec = Math.floor(opts.intervalSec);
  }
  if (typeof opts.singleEventMaxBytes === 'number' && opts.singleEventMaxBytes > 0) {
    singleEventMaxBytes = Math.floor(opts.singleEventMaxBytes);
  }
  if (typeof opts.maxEvents === 'number' && opts.maxEvents > 0) {
    maxEvents = Math.floor(opts.maxEvents);
  }
}
/**
 * 强制把内存桶事件总数压到 `maxEvents` 以内（FIFO 丢弃最旧）。
 *
 * 丢弃策略：每轮从**当前事件数最多的桶**头部移除一条（最旧），直到总数达标。
 * 这样长期离线时疯涨的 lt=21/lt=31 会先被裁剪，体量通常很小的 lt=1（会话锚点）/
 * lt=3（后台闭合）更可能被保留。仅在超限时打一次 warn，避免刷屏。
 */
function enforceCapacity() {
  var total = size();
  if (total <= maxEvents) {
    // 回落到上限内 → 复位告警节流，下次再超限时可再次提示。
    capacityWarned = false;
    return;
  }
  var dropped = total - maxEvents;
  while (total > maxEvents) {
    var largestLt = '';
    var largestLen = 0;
    for (var _i11 = 0, _Object$keys9 = Object.keys(state.bucket); _i11 < _Object$keys9.length; _i11++) {
      var lt = _Object$keys9[_i11];
      var len = state.bucket[lt].length;
      if (len > largestLen) {
        largestLen = len;
        largestLt = lt;
      }
    }
    if (!largestLt || largestLen === 0) break;
    state.bucket[largestLt].shift();
    if (state.bucket[largestLt].length === 0) delete state.bucket[largestLt];
    total--;
  }
  // 节流：持续离线积压时每次 enqueue 都会触发裁剪，但仅首次告警，避免刷屏。
  if (!capacityWarned) {
    capacityWarned = true;
    logger.warn('[uni统计 2.0] 上报队列超过容量上限，已丢弃最旧事件', 'dropped=' + dropped, 'limit=' + maxEvents);
  }
}
/**
 * 持久化当前内存桶。失败仅打日志，不影响主流程。
 */
function persistBucket() {
  if (Object.keys(state.bucket).length === 0) {
    storage.remove(STORAGE_KEY$1);
    return;
  }
  try {
    storage.set(STORAGE_KEY$1, state.bucket);
  } catch (e) {
    logger.warn('[uni统计 2.0] queue persist failed', e);
  }
}
/**
 * 冷启时尝试从 storage 恢复上一次进程未上报的桶；只在第一次入队前执行一次。
 *
 * 若 storage 中存在合法的桶数据，与当前内存桶**合并**而不是覆盖（合并语义防止极端
 * 边界场景下丢失冷启已入队的事件）。
 */
function restoreOnce() {
  if (restored) return;
  restored = true;
  var raw = storage.safeRead(STORAGE_KEY$1);
  if (!raw.ok || !raw.value || (0, _typeof2.default)(raw.value) !== 'object') return;
  var persisted = raw.value;
  for (var _i12 = 0, _Object$keys10 = Object.keys(persisted); _i12 < _Object$keys10.length; _i12++) {
    var _state$bucket$lt;
    var lt = _Object$keys10[_i12];
    var arr = persisted[lt];
    if (!Array.isArray(arr) || arr.length === 0) continue;
    if (!state.bucket[lt]) state.bucket[lt] = [];
    (_state$bucket$lt = state.bucket[lt]).push.apply(_state$bucket$lt, (0, _toConsumableArray2.default)(arr));
  }
}
/**
 * 把一条事件入队到对应 lt 的桶。
 *
 * 不抛错；data.lt 必填，缺失/类型异常时打日志丢弃。
 *
 * 单条体积保护：序列化后超过 `singleEventMaxBytes`（默认 2KB）的事件直接丢弃 ——
 * 进了桶最终一定打不出去（无论怎么切片都会顶满 GET URL），还会污染 retry 队列。
 * 典型源头：业务方在 `key/value` 里塞了 base64 图片 / 大段 JSON / 长 stack 等。
 */
function enqueue(data) {
  var _a;
  if (!data || (0, _typeof2.default)(data) !== 'object') return;
  var lt = String((_a = data.lt) !== null && _a !== void 0 ? _a : '');
  if (!lt) {
    logger.warn('[uni统计 2.0] enqueue dropped: missing lt', data);
    return;
  }
  var serialized = '';
  try {
    serialized = JSON.stringify(data);
  } catch (e) {
    logger.warn('[uni统计 2.0] enqueue dropped: stringify failed', e);
    return;
  }
  if (serialized.length > singleEventMaxBytes) {
    logger.warn('[uni统计 2.0] enqueue dropped: single event too large', 'lt=' + lt, 'bytes=' + serialized.length, 'limit=' + singleEventMaxBytes);
    return;
  }
  restoreOnce();
  if (!state.bucket[lt]) state.bucket[lt] = [];
  state.bucket[lt].push(data);
  enforceCapacity();
  persistBucket();
}
/**
 * 是否到达 flush 阈值。
 *
 * @param force 如为 true 直接返回 true（用于 onAppHide / 错误兜底等场景）。
 */
function shouldFlush() {
  var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  if (force) return true;
  if (intervalSec <= 0) return true;
  var elapsedSec = (nowMs() - state.lastFlushAt) / 1000;
  return elapsedSec >= intervalSec;
}
/**
 * 原子取出当前桶并清空（修复缺陷 #3）。
 *
 * 调用时机：由 collector 决定（间隔触发 / app hide / 强制刷新）。
 *
 * @returns 取出的桶；若空桶返回 undefined（调用方据此跳过本次发送）。
 */
function flush() {
  restoreOnce();
  var lts = Object.keys(state.bucket);
  if (lts.length === 0) return undefined;
  var snapshot = state.bucket;
  state.bucket = {};
  state.lastFlushAt = nowMs();
  storage.remove(STORAGE_KEY$1);
  return snapshot;
}
/**
 * 发送失败回滚：把 flush 取出的快照重新合并回当前桶，等待下一次 flush。
 *
 * 注意：合并时插入到桶的"前面"，保留 FIFO 语义。
 */
function rollback(snapshot) {
  if (!snapshot) return;
  for (var _i13 = 0, _Object$keys11 = Object.keys(snapshot); _i13 < _Object$keys11.length; _i13++) {
    var lt = _Object$keys11[_i13];
    var arr = snapshot[lt];
    if (!Array.isArray(arr) || arr.length === 0) continue;
    if (!state.bucket[lt]) state.bucket[lt] = [];
    state.bucket[lt] = arr.concat(state.bucket[lt]);
  }
  enforceCapacity();
  persistBucket();
}
/**
 * 当前桶内事件总数（按 lt 加总）。
 */
function size() {
  var n = 0;
  for (var _i14 = 0, _Object$keys12 = Object.keys(state.bucket); _i14 < _Object$keys12.length; _i14++) {
    var lt = _Object$keys12[_i14];
    n += state.bucket[lt].length;
  }
  return n;
}

/**
 * 失败重试落盘队列。
 *
 * 设计动机：
 *   - 私有版仅在 1.0 通道内做了 3 次内存级重试；进程被杀（应用退出 / kill）后所有
 *     未上报数据**直接丢失**，且 2.0 通道根本没有重试。
 *   - 公有版引入"内存重试 + 失败落盘 + 下次冷启重放"双层兜底：
 *       通道层：`channel.send` 内部已用 `withRetry` 做协议层重试。
 *       本模块：协议层最终失败后调用 `persist(payload)` 写入 storage；
 *               冷启时调 `loadAll()` 取出，逐条尝试重放，成功后 `ack(_id)` 删除。
 *
 * 数据结构：
 *   `UNI_STAT_DATA:<appid>:retry:queue`：`Array<RetryItem>`，最多 `maxItems` 条；
 *   超容时按 FIFO 丢弃最旧条目。每条带创建时间戳，超过 `maxAgeMs` 的过期清理。
 *
 * 与 retry 队列只存"已序列化的 ReportPayload"——不再依赖 collector / domain，
 * 由调用方负责重组业务字段（如重试时不需要再次重算 visit/session）。
 */
var STORAGE_KEY = 'retry:queue';
var DEFAULT_MAX_ITEMS = 50;
var DEFAULT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
var DEFAULT_MAX_ATTEMPTS = RETRY_MAX_ATTEMPTS;
var config = {
  maxItems: DEFAULT_MAX_ITEMS,
  maxAgeMs: DEFAULT_MAX_AGE_MS,
  maxAttempts: DEFAULT_MAX_ATTEMPTS
};
/**
 * 读取队列。出现异常或非数组时返回空数组（不影响主流程）。
 */
function readQueue() {
  var raw = storage.safeRead(STORAGE_KEY);
  if (!raw.ok || !Array.isArray(raw.value)) return [];
  return raw.value.filter(function (it) {
    return it && typeof it.id === 'string' && it.payload && (0, _typeof2.default)(it.payload) === 'object';
  });
}
/**
 * 写回队列。空数组时直接 remove，避免存储垃圾。
 */
function writeQueue(items) {
  if (items.length === 0) {
    storage.remove(STORAGE_KEY);
    return;
  }
  storage.set(STORAGE_KEY, items);
}
/**
 * 生成 retry item id。优先复用 payload._id（来自 queue 出栈时分配的批次 id）。
 */
function genId(payload) {
  if (payload._id) return payload._id;
  return 'r-' + nowMs().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
}
/**
 * 持久化一条失败 payload。
 *
 * @param payload 协议层最终失败的 payload。
 * @returns 实际写入的 retry id；若被丢弃返回 undefined。
 */
function persist(payload) {
  if (!payload) return undefined;
  var id = genId(payload);
  var items = readQueue();
  if (items.some(function (it) {
    return it.id === id;
  })) {
    return id;
  }
  var item = {
    id: id,
    payload: Object.assign({}, payload, {
      _id: id
    }),
    createdAt: nowMs(),
    attempts: 0
  };
  items.push(item);
  while (items.length > config.maxItems) {
    var dropped = items.shift();
    logger.warn('[uni统计 2.0] retry queue overflow, drop oldest', dropped === null || dropped === void 0 ? void 0 : dropped.id);
  }
  writeQueue(items);
  return id;
}
/**
 * 取出全部待重试条目（同时清理过期项），按入队顺序返回。
 *
 * 调用方应自行决定是否串行重放；本模块**不**自动触发任何网络。
 */
function loadAll() {
  var items = readQueue();
  if (items.length === 0) return [];
  var cutoff = nowMs() - config.maxAgeMs;
  var alive = [];
  var _iterator9 = _createForOfIteratorHelper(items),
    _step9;
  try {
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
      var it = _step9.value;
      if (it.createdAt < cutoff) {
        logger.warn('[uni统计 2.0] retry item expired, drop', it.id);
        continue;
      }
      alive.push(it);
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
  if (alive.length !== items.length) writeQueue(alive);
  return alive.map(function (it) {
    return it.payload;
  });
}
/**
 * 重放成功后删除指定 id；id 不存在视为 no-op。
 */
function ack(id) {
  if (!id) return;
  var items = readQueue();
  var next = items.filter(function (it) {
    return it.id !== id;
  });
  if (next.length === items.length) return;
  writeQueue(next);
}
/**
 * 标记一次重放失败：累加 `attempts`，超过 `config.maxAttempts` 自动死信清理。
 *
 * 死信清理动机：`recoverRetry` 串行重放，永久错误（脏 payload / 历史协议数据）若不
 * 主动丢弃，会反复占据队列前部，把后续健康 payload 也拖到失败 —— 这是 image url too
 * long 看似"重试无穷大"的次因。本兜底与"过期清理（maxAgeMs）+ 容量裁剪（maxItems）"
 * 形成三道防线。
 */
function markAttempt(id) {
  if (!id) return;
  var items = readQueue();
  var nextItems = null;
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it.id !== id) continue;
    it.attempts++;
    if (it.attempts >= config.maxAttempts) {
      logger.warn('[uni统计 2.0] retry item exceeded maxAttempts, drop as dead letter', id, 'attempts=' + it.attempts);
      nextItems = items.slice(0, i).concat(items.slice(i + 1));
    } else {
      nextItems = items;
    }
    break;
  }
  if (nextItems) writeQueue(nextItems);
}

/**
 * 公有版统计运行时门面（单例）。
 *
 * 职责：
 *   1. `install(config?, overrides?)`：一次性装配 collector / channel / 拦截器；
 *      启动时 `migrateLegacyData` → `loadVisitSnapshot` → `recoverRetry`。
 *      重复 install 幂等。
 *   2. `report(type, value)`：业务侧 `uni.report(type, value)` 的承接入口。
 *   3. `reportError(e)`：错误兜底事件（lt=31）。
 *   4. `getCollector()` / `getDeps()`：测试与 lifecycleHooks 复用。
 *
 * 设计原则：
 *   - 所有 adapter 调用都包了 `tryRun`，单端缺失 API 不影响 install。
 *   - 所有依赖通过 `defaults + overrides` 构造；测试可注入替换。
 *   - install 不抛错；任何子步骤失败都吞掉并 logger.warn。
 *   - 单例：`StatApp.getInstance()` 全局唯一；`__resetStatApp()` 仅供测试。
 */
var instance = null;
var StatApp = /*#__PURE__*/function () {
  function StatApp() {
    (0, _classCallCheck2.default)(this, StatApp);
    /** install 幂等哨兵。 */
    this.installed = false;
    /** 已生效的协议版本（'1' / '2' / 'image'）。 */
    this.statVersion = 'image';
  }
  (0, _createClass2.default)(StatApp, [{
    key: "install",
    value:
    /**
     * 一次性装配。重复调用直接返回。
     *
     * @param config 业务配置；缺省值兼容私有版默认行为。
     * @param overrides 测试钩子。
     */
    function install() {
      var _this2 = this;
      var config = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var overrides = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var _a, _b, _c, _d, _e;
      if (this.installed) return;
      var cfg = this.normalizeConfig(config);
      this.config = cfg;
      this.statVersion = cfg.version;
      tryRun(function () {
        return configure$1({
          backgroundTimeoutSec: cfg.backgroundTimeoutSec,
          pageInactiveTimeoutSec: cfg.pageInactiveTimeoutSec
        });
      }, undefined);
      tryRun(function () {
        return configure({
          intervalSec: cfg.reportIntervalSec
        });
      }, undefined);
      if (!overrides.skipMigration) {
        tryRun(function () {
          return migrateLegacyData();
        }, false);
      }
      tryRun(function () {
        return loadVisitSnapshot();
      }, undefined);
      this.httpChannel = (_b = (_a = overrides.channels) === null || _a === void 0 ? void 0 : _a.http) !== null && _b !== void 0 ? _b : createHttpChannel({
        ut: getPlatform(),
        maxRetries: HTTP_MAX_RETRIES
      });
      // cloud：仅在用户明确选择 channelVersion=2 或测试 override 时构造，
      // 公有版默认路径不会创建 cloud，避免触发"cloud channel unavailable"误降级警告。
      if (overrides.channels && 'cloud' in overrides.channels) {
        this.cloudChannel = (_c = overrides.channels.cloud) !== null && _c !== void 0 ? _c : undefined;
      } else if (this.statVersion === '2') {
        this.cloudChannel = createCloudChannel({
          maxRetries: CLOUD_MAX_RETRIES
        });
      } else {
        this.cloudChannel = undefined;
      }
      // image：公有版默认通道。host/projectId/topicId 来自 config.IMAGE_REPORT_DEFAULTS，
      // 由 SDK 维护者直接在源码中调整，**不暴露**到 manifest / runtime API；
      // 测试场景仍可通过 overrides.channels.image 注入伪通道做断言。
      if (overrides.channels && 'image' in overrides.channels) {
        this.imageChannel = (_d = overrides.channels.image) !== null && _d !== void 0 ? _d : undefined;
      } else if (this.statVersion === 'image') {
        this.imageChannel = createImageChannel({
          host: IMAGE_REPORT_DEFAULTS.host,
          projectId: IMAGE_REPORT_DEFAULTS.projectId,
          topicId: IMAGE_REPORT_DEFAULTS.topicId,
          maxRetries: IMAGE_MAX_RETRIES,
          ut: getPlatform(),
          rawPlatform: getRawPlatform()
        });
      } else {
        this.imageChannel = undefined;
      }
      this.collectorDeps = this.buildCollectorDeps(cfg, (_e = overrides.collectorDepsPatch) !== null && _e !== void 0 ? _e : {});
      this.collector = createCollector(this.collectorDeps);
      if (!overrides.skipInterceptors) {
        var c = this.collector;
        this.uninstallInterceptors = tryRun(function () {
          return installAllInterceptors({
            report: function report(i) {
              return c.report(i);
            }
          });
        }, undefined);
      }
      if (!overrides.skipRecoverRetry) {
        void this.collector.recoverRetry().catch(function (e) {
          return logger.warn('[uni统计 2.0] recoverRetry failed', e);
        });
      }
      // 公有版：监听网络恢复，立即续传 + 强制 flush（与私有版 core 实现分离）
      this.uninstallNetworkWatch = tryRun(function () {
        return onNetworkOnline(function () {
          var c = _this2.collector;
          if (!c) return;
          void c.recoverRetry().catch(function (e) {
            return logger.warn('[uni统计 2.0] recoverRetry on online failed', e);
          });
          void c.flush(true).catch(function (e) {
            return logger.warn('[uni统计 2.0] flush on online failed', e);
          });
        });
      }, undefined);
      // 仅在 collector 与拦截器等就绪后再标记，避免中途抛错导致「已 install 却无 collector」。
      this.installed = true;
    }
    /**
     * 业务侧 `uni.report(type, value)` 入口。
     *
     * 兼容私有版语义：
     *   - `type === 'title'` → 写 reportTitle，不发事件；下次 lt=11 / lt=3 携带 `ttc`。
     *   - 其他 type → 自定义事件 lt=21，custom `{ e_n: type, e_v: value }`。
     */
  }, {
    key: "report",
    value: function report(type, value) {
      if (!this.installed || !this.collector) return;
      if (type === 'title') {
        setReportTitle(value);
        return;
      }
      var ev = (0, _typeof2.default)(value) === 'object' && value !== null ? tryRun(function () {
        return JSON.stringify(value);
      }, '') : value === undefined ? '' : String(value);
      this.collector.report({
        lt: LT.Event,
        custom: {
          e_n: type,
          e_v: ev
        }
      });
    }
    /** 上报 onError 捕获的错误。 */
  }, {
    key: "reportError",
    value: function reportError(err) {
      var _a;
      if (!this.installed || !this.collector) return;
      var errMsg = err instanceof Error ? "".concat(err.name, ": ").concat(err.message, "\n").concat((_a = err.stack) !== null && _a !== void 0 ? _a : '') : typeof err === 'string' ? err : tryRun(function () {
        return JSON.stringify(err);
      }, '');
      this.collector.report({
        lt: LT.Error,
        errMsg: errMsg
      });
    }
    /** 取 collector，供 lifecycleHooks 调度生命周期事件。 */
  }, {
    key: "getCollector",
    value: function getCollector() {
      return this.collector;
    }
    /** 取 deps（测试用）。 */
  }, {
    key: "getDeps",
    value: function getDeps() {
      return this.collectorDeps;
    }
    /** 是否已 install。 */
  }, {
    key: "isInstalled",
    value: function isInstalled() {
      return this.installed;
    }
    /** 当前协议版本。 */
  }, {
    key: "getStatVersion",
    value: function getStatVersion() {
      return this.statVersion;
    }
    /** 当前生效配置（含默认值合并），测试用。 */
  }, {
    key: "getConfig",
    value: function getConfig() {
      return this.config;
    }
    /**
     * 卸载（测试 / hot reload）。
     *
     * 解绑全部拦截器、清空内部句柄。**不**清外部模块（queue/visit/session）状态，
     * 那些由各自的 `__reset*` 在测试 setup 中处理。
     */
  }, {
    key: "uninstall",
    value: function uninstall() {
      var _this3 = this;
      if (this.uninstallInterceptors) {
        tryRun(function () {
          return _this3.uninstallInterceptors();
        }, undefined);
      }
      this.uninstallInterceptors = undefined;
      if (this.uninstallNetworkWatch) {
        tryRun(function () {
          return _this3.uninstallNetworkWatch();
        }, undefined);
      }
      this.uninstallNetworkWatch = undefined;
      // 先释放 collector 内部定时器（取消延迟首 flush），再丢弃引用，避免幽灵 flush。
      if (this.collector) {
        tryRun(function () {
          return _this3.collector.destroy();
        }, undefined);
      }
      this.collector = undefined;
      this.collectorDeps = undefined;
      this.httpChannel = undefined;
      this.cloudChannel = undefined;
      this.imageChannel = undefined;
      this.config = undefined;
      this.installed = false;
    }
    /**
     * 解析上行渠道字段 `ch`。
     *
     * App 渠道包标识只能以原生运行时为准：`plus.runtime.channel`。
     * `manifest.uniStatistics.ch` 是静态配置，不能区分同一项目打出的多渠道包。
     * 非 App 端没有 `plus.runtime.channel` 语义，保留手动 install 传入 `ch` 的能力。
     */
  }, {
    key: "resolveChannel",
    value: function resolveChannel(explicit) {
      if (isApp()) {
        return getAppChannel();
      }
      if (typeof explicit === 'string' && explicit.length > 0) {
        return explicit;
      }
      return '';
    }
  }, {
    key: "resolveFirstFlushDeferMs",
    value: function resolveFirstFlushDeferMs() {
      if (getRawPlatform() === 'mp-weixin' && MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT) {
        return MP_WEIXIN_PRELOAD_FIRST_FLUSH_DELAY_MS;
      }
      if (isApp() && !getAppChannel()) {
        return APP_CHANNEL_FIRST_FLUSH_DELAY_MS;
      }
      return 0;
    }
  }, {
    key: "normalizeConfig",
    value: function normalizeConfig(c) {
      var _a, _b, _c, _d;
      return {
        ak: (_a = c.ak) !== null && _a !== void 0 ? _a : getAppId$1(),
        v: c.v,
        ch: this.resolveChannel(c.ch),
        version: (_b = c.version) !== null && _b !== void 0 ? _b : 'image',
        backgroundTimeoutSec: (_c = c.backgroundTimeoutSec) !== null && _c !== void 0 ? _c : 300,
        pageInactiveTimeoutSec: (_d = c.pageInactiveTimeoutSec) !== null && _d !== void 0 ? _d : 1800,
        reportIntervalSec: typeof c.reportIntervalSec === 'number' ? c.reportIntervalSec : REPORT_INTERVAL_SEC,
        // collectItems 默认值与私有版严格对齐：push 默认关闭、页面日志默认开启
        enablePush: c.enablePush === true,
        enablePageLog: c.enablePageLog !== false
      };
    }
    /**
     * 构建 collector 依赖。所有 adapter 调用都包了 `tryRun`，避免单端缺失 API 导致
     * install 失败。
     */
  }, {
    key: "buildCollectorDeps",
    value: function buildCollectorDeps(cfg, patch) {
      var _this4 = this;
      var platformShort = getPlatform();
      var builder = createStatDataBuilder({
        config: {
          ak: cfg.ak,
          usv: STAT_VERSION_PUBLIC,
          v: cfg.v,
          get ch() {
            return isApp() ? getAppChannel() : cfg.ch;
          }
        },
        platform: {
          ut: platformShort
        },
        system: tryRun(function () {
          return getSystemInfo();
        }, {
          brand: '',
          md: '',
          sv: '',
          v: '',
          ut: 'unknown',
          appVersion: '',
          appWgtVersion: '',
          mpvHostVersion: '',
          on: '',
          sdkVersion: '',
          statusBarHeight: 0,
          osP: ''
        }),
        locale: tryRun(function () {
          return getLocaleAndScreen();
        }, {
          lang: '',
          ww: 0,
          wh: 0,
          sw: 0,
          sh: 0,
          pr: 1
        }),
        device: {
          // 惰性解析：每次 build 时再调 getUuid()，避免 install 过早（uni 运行时未就绪）冻结临时值。
          get uuid() {
            return tryRun(function () {
              return getUuid();
            }, '');
          }
        },
        net: {
          net: 'unknown',
          raw: ''
        },
        location: {
          lat: '',
          lng: '',
          ok: false
        },
        pkg: tryRun(function () {
          return getPackageInfo();
        }, {
          mpn: '',
          tdaid: '',
          pkn: '',
          an: ''
        }),
        web: tryRun(function () {
          return getWebInfo();
        }, {
          domain: ''
        })
      });
      var base = {
        builder: builder,
        queue: {
          enqueue: enqueue,
          flush: flush,
          rollback: rollback,
          shouldFlush: shouldFlush
        },
        serializer: {
          handleData: handleData
        },
        selectChannel: function selectChannel() {
          return _selectChannel({
            version: _this4.statVersion,
            http: _this4.httpChannel,
            cloud: _this4.cloudChannel,
            image: _this4.imageChannel
          });
        },
        retry: {
          persist: persist,
          loadAll: loadAll,
          ack: ack,
          markAttempt: markAttempt
        },
        visit: {
          commitVisitOnAck: commitVisitOnAck,
          rollbackPendingVisit: rollbackPendingVisit
        },
        session: {
          getSnapshot: getSnapshot,
          nextSeq: nextSeq,
          touch: touch
        },
        config: {
          usv: STAT_VERSION_PUBLIC
        },
        resolveUploadFields: function resolveUploadFields() {
          var ch = getAppChannel();
          return ch ? {
            ch: ch
          } : {};
        },
        nowMs: nowMs,
        nowSec: nowSec,
        firstFlushDeferMs: this.resolveFirstFlushDeferMs(),
        isNetworkOffline: isNetworkOffline
      };
      return Object.assign(base, patch);
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      if (!instance) instance = new StatApp();
      return instance;
    }
  }]);
  return StatApp;
}();
/**
 * 便捷 API：获取或创建当前应用 collector，供拦截器 / lifecycleHooks 使用。
 *
 * 上层若希望直接拿 lt 入参，可先 `getStatApp().install(cfg)`，再
 * `getStatApp().getCollector()?.report({ lt, ... })`。
 */
function getStatApp() {
  return StatApp.getInstance();
}
/** 仅供测试：销毁全局单例与 install 状态（不会重置 queue/visit/session）。 */
function __resetStatApp() {
  if (instance) {
    instance.uninstall();
    instance = null;
  }
}

/**
 * 公有版统计运行时安装入口。
 *
 * 与私有版 `src/index.js#load_stat` 等价：
 *   - VUE3 走 `uni.onCreateVueApp(app => app.mixin(lifecycle))`。
 *   - VUE2 走 `Vue.mixin(lifecycle)`（require('vue')）。
 *   - 同时把 `uni.report = (type, value) => StatApp.report(type, value)` 暴露给业务。
 *
 * 与私有版差异：
 *   - 模块加载即调 `installPublicStat()`，但内部用 install 哨兵保证幂等；
 *     测试可调 `__resetStatApp()` 重置。
 *   - `is_debug / NODE_ENV === 'development'` 的开关由调用方在 build 阶段做（
 *     `plugin/index.ts` 已注入），运行时不再分支。
 *
 * 暴露：
 *   - `installPublicStat(config?, opts?)`：手动触发；幂等。
 *   - `getMixin()`：返回 vue mixin 对象，供宿主自行 `app.mixin(...)`。
 */
/**
 * 从 `process.env.UNI_STATISTICS_CONFIG`（plugin 注入的 manifest.uniStatistics 序列化串）
 * 读取业务配置，把已知行为字段映射为 StatApp.install 的 partial config。
 *
 * ## 字段命名严格对齐私有版
 *
 * uni-app 私有版（`src/utils/pageInfo.js`）历史已对外暴露的 manifest 字段：
 *
 *   | manifest 字段                          | 类型     | 默认值 | 私有版语义                       |
 *   | -------------------------------------- | -------- | ------ | -------------------------------- |
 *   | `enable`                               | Boolean  | false  | 总开关，由 plugin 处理           |
 *   | `version`                              | String   | "1"    | "1" / "2" / "3"（公有版新增）    |
 *   | `debug`                                | Boolean  | false  | logger.debug 开关                |
 *   | `reportInterval`                       | Number   | 10     | 上报间隔秒数；0 = 立即上报       |
 *   | `collectItems.uniPushClientID`         | Boolean  | false  | 是否采集 push ClientID（lt=101） |
 *   | `collectItems.uniStatPageLog`          | Boolean  | true   | 是否上报页面日志（lt=11）        |
 *
 * 公有版**新增**字段（私有版不支持）：
 *
 *   | manifest 字段             | 类型    | 默认值 | 说明                                                   |
 *   | ------------------------- | ------- | ------ | ------------------------------------------------------ |
 *   | `backgroundTimeout`       | Number  | 300    | 后台返回前台超过此秒数视为新会话（cst=2）              |
 *   | `pageInactiveTimeout`     | Number  | 1800   | 前台连续无操作超过此秒数视为新会话（cst=3）            |
 *   | `channelVersion`          | String  | image  | 内部调试：`image` / `1` / `2`，业务方一般不需要设置   |
 *
 * ## 别名兼容
 *
 * 公有版早期内部测试用了带 `Sec` 后缀的命名（`reportIntervalSec / backgroundTimeoutSec /
 * pageInactiveTimeoutSec`），未对外发布但已在示例中出现过；本函数同时接受这两套写法，
 * **优先取私有版命名**（无后缀），别名仅作向后兼容。
 *
 * ## 上行身份字段不从 manifest 读取
 *
 * `ak / v / ch` 均有更可信的数据源：`ak` 取构建期应用 AppID，`v` 取运行时版本，
 * App 端 `ch` 取 `plus.runtime.channel`。这些字段不应由
 * `manifest.uniStatistics` 静态覆盖，尤其多渠道包会因此被固定到默认渠道。
 *
 * ## 内部接入参数不可自定义
 *
 * image 通道的 `host / projectId / topicId` 是 SDK 内部接入参数，由维护者直接在
 * `public/config.ts#IMAGE_REPORT_DEFAULTS` 中维护，**不**通过 manifest 暴露给业务方。
 *
 * 任意 JSON 解析 / 字段类型异常都吞掉，回到默认值；此处**不能**抛错，否则会阻塞自动 install。
 *
 * ## 必须直接写 `process.env.UNI_STATISTICS_CONFIG`
 *
 * `uni:stat` 插件通过 Vite `define` 在**构建阶段**把字面量 `process.env.UNI_STATISTICS_CONFIG`
 * 替换为 JSON 字符串。若写成 `const env = process.env; env.UNI_STATISTICS_CONFIG`，
 * 打包器无法静态替换，小程序/H5 运行时读到的一直是 `undefined`，manifest 超时等字段全部丢失。
 *
 * ## 禁止 `typeof process !== 'undefined' ? process.env.XXX : …`
 *
 * 微信小程序等运行时**往往没有全局 `process`**。替换后源码等价于
 * `typeof process !== 'undefined' ? "{\"enable\":…}" : undefined`，条件为假时会**整段丢弃**
 * 已内联的 JSON 字符串，表现为 `UNI_STATISTICS_CONFIG_len=0`、会话阈值永远默认。
 * 因此必须**直接**书写 `process.env.UNI_STATISTICS_CONFIG`（无任何 `typeof process` 包裹）。
 */
/**
 * 解析构建期注入的 `UNI_STATISTICS_CONFIG`。
 * 正常为 JSON 字符串；少数打包配置会误注入为对象字面量，此处一并兼容。
 */
function parseInjectedUniStatistics() {
  var raw = {};
  if (raw == null) return undefined;
  if ((0, _typeof2.default)(raw) === 'object' && !Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw !== 'string') return undefined;
  var trimmed = raw.trim();
  if (!trimmed || trimmed === 'undefined') return undefined;
  try {
    var obj = JSON.parse(trimmed);
    if (!obj || (0, _typeof2.default)(obj) !== 'object' || Array.isArray(obj)) return undefined;
    return obj;
  } catch (_e) {
    return undefined;
  }
}
function readManifestStatConfig() {
  try {
    var obj = parseInjectedUniStatistics();
    if (!obj) return undefined;
    var cfg = {};
    if (obj.channelVersion != null) {
      var v = String(obj.channelVersion);
      if (v === '1' || v === '2' || v === 'image') cfg.version = v;
    }
    // === 公有版扩展：backgroundTimeout / pageInactiveTimeout（私有版无此字段）===
    // 同时兼容早期内部用的带 Sec 后缀别名；优先无后缀（与官方风格一致）。
    var bg = pickPositiveNumber(obj.backgroundTimeout, obj.backgroundTimeoutSec);
    if (bg !== undefined) cfg.backgroundTimeoutSec = bg;
    var pi = pickPositiveNumber(obj.pageInactiveTimeout, obj.pageInactiveTimeoutSec);
    if (pi !== undefined) cfg.pageInactiveTimeoutSec = pi;
    // === 私有版同名字段：reportInterval（私有版默认 10）===
    // 兼容旧公有版别名 reportIntervalSec；允许 0（私有版语义"立即上报"）。
    var ri = pickNonNegativeNumber(obj.reportInterval, obj.reportIntervalSec);
    if (ri !== undefined) cfg.reportIntervalSec = ri;
    // === 私有版同名字段：collectItems.{uniPushClientID, uniStatPageLog} ===
    if (obj.collectItems && (0, _typeof2.default)(obj.collectItems) === 'object') {
      var items = obj.collectItems;
      if (typeof items.uniPushClientID === 'boolean') {
        cfg.enablePush = items.uniPushClientID;
      }
      if (typeof items.uniStatPageLog === 'boolean') {
        cfg.enablePageLog = items.uniStatPageLog;
      }
    }
    return Object.keys(cfg).length > 0 ? cfg : undefined;
  } catch (e) {
    logger.warn('[uni统计 2.0] readManifestStatConfig failed', e);
    return undefined;
  }
}
/**
 * 将 manifest / JSON 中的数值候选标准化为正数（> 0）。
 * 兼容部分工具或手工编辑 manifest 时写成**字符串数字**（如 `"60"`）的情况。
 */
function normalizePositiveNumber(value) {
  if (typeof value === 'number') {
    return value > 0 ? value : undefined;
  }
  if (typeof value === 'string') {
    var t = value.trim();
    if (t === '') return undefined;
    var _n4 = Number(t);
    if (Number.isFinite(_n4) && _n4 > 0) return _n4;
  }
  return undefined;
}
/**
 * 将候选标准化为非负数（>= 0），用于 `reportInterval`。
 */
function normalizeNonNegativeNumber(value) {
  if (typeof value === 'number') {
    return value >= 0 ? value : undefined;
  }
  if (typeof value === 'string') {
    var t = value.trim();
    if (t === '') return undefined;
    var _n5 = Number(t);
    if (Number.isFinite(_n5) && _n5 >= 0) return _n5;
  }
  return undefined;
}
/**
 * 在多个候选值中按顺序取**第一个有效的正数**（> 0），其余忽略。
 * 用于 manifest 字段的"主名 / 别名"二选一解析（如 `backgroundTimeout` / `backgroundTimeoutSec`）。
 *
 * 注意：私有版历史允许 `0` 表示"立即上报"，但仅 `reportInterval` 一项有此语义；
 * timeout 类字段 0 表示"立即超时"，不合理，本函数统一过滤为 undefined。
 */
function pickPositiveNumber() {
  for (var _len6 = arguments.length, candidates = new Array(_len6), _key7 = 0; _key7 < _len6; _key7++) {
    candidates[_key7] = arguments[_key7];
  }
  for (var _i15 = 0, _candidates = candidates; _i15 < _candidates.length; _i15++) {
    var c = _candidates[_i15];
    var _n6 = normalizePositiveNumber(c);
    if (_n6 !== undefined) return _n6;
  }
  return undefined;
}
/**
 * 同 `pickPositiveNumber`，但允许 `0`（用于 `reportInterval` 表达"立即上报"语义）。
 */
function pickNonNegativeNumber() {
  for (var _len7 = arguments.length, candidates = new Array(_len7), _key8 = 0; _key8 < _len7; _key8++) {
    candidates[_key8] = arguments[_key8];
  }
  for (var _i16 = 0, _candidates2 = candidates; _i16 < _candidates2.length; _i16++) {
    var c = _candidates2[_i16];
    var _n7 = normalizeNonNegativeNumber(c);
    if (_n7 !== undefined) return _n7;
  }
  return undefined;
}
function getUni() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/** Vue3 下晚就绪 API 重试次数（50ms 间隔，约 1s）。 */
var UNI_HOOK_RETRY_MAX = 20;
var UNI_HOOK_RETRY_MS = 50;
/** 已排队或已执行的 vue mixin 注入，避免重复。 */
var vueMixinMounted = false;
var vueMixinRetryTimer;
/** install 是否已经触发过（不论成功失败）。 */
var bootstrapped = false;
/** 已注册到全局的 unbind，便于 __reset。 */
var lastUnbind;
/** 晚就绪时重试 `uni.onAppShow` 的定时器。 */
var uniHookRetryTimer;
/**
 * 入口装配。重复调用时立即返回。
 *
 * 失败任意子步骤都吞掉日志，不抛回。
 */
function installPublicStat() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  if (bootstrapped) return;
  bootstrapped = true;
  // 优先级：opts.config（手动覆盖） > manifest.uniStatistics（plugin 注入） > 默认值。
  // 这样业务/灰度同学既能在 manifest 里改超时阈值（生产路径），
  // 也能用 installPublicStat({ config: {...} }) 在测试环境强行覆盖（接入调试）。
  // 注意：manifest 仅解析行为配置，不解析 ak/v/ch；App 渠道始终由 plus.runtime.channel 决定。
  var fromManifest = readManifestStatConfig();
  var finalConfig = Object.assign({}, fromManifest, opts.config);
  var app = getStatApp();
  tryRun(function () {
    return app.install(finalConfig, opts.overrides);
  }, undefined);
  // 启动摘要：与生命周期解耦，保证 StatApp.install 完成后立刻可打印（不依赖 uni 是否已挂载）。
  tryRun(function () {
    var _a, _b, _c;
    var cfgBoot = app.getConfig();
    var appName = "赫赫打卡" || false;
    var injected = parseInjectedUniStatistics();
    var bootBase = {
      channel: (_a = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.version) !== null && _a !== void 0 ? _a : 'image',
      reportIntervalSec: (_b = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.reportIntervalSec) !== null && _b !== void 0 ? _b : 0,
      ak: (_c = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.ak) !== null && _c !== void 0 ? _c : '',
      appName: appName,
      debugFromManifest: false === 'true' || false === true
    };
    // 仅当 manifest 显式配置了超时项时才在 debug 启动摘要中展示（默认值 300/1800 不刷屏）。
    if (injected != null) {
      if (injected.backgroundTimeout != null || injected.backgroundTimeoutSec != null) {
        bootBase.backgroundTimeoutSec = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.backgroundTimeoutSec;
      }
      if (injected.pageInactiveTimeout != null || injected.pageInactiveTimeoutSec != null) {
        bootBase.pageInactiveTimeoutSec = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.pageInactiveTimeoutSec;
      }
    }
    logBoot(Object.assign({}, bootBase, {
      vueMode: 'Vue2'
    }));
  }, undefined);
  /**
   * 装配 vue mixin 与 uni 生命周期；与 logBoot 解耦，便于在 uni 晚就绪时延后执行。
   */
  var finishLifecycleInstall = function finishLifecycleInstall() {
    var _a, _b;
    // 把 collectItems 的开关透传给 lifecycleHooks：
    //   - uniPushClientID → enablePush（决定是否抓取 push CID 上报 lt=101）
    //   - uniStatPageLog  → enablePageLog（决定是否上报 lt=11 页面切换事件）
    // 调用方通过 opts.lifecycle 显式传入的值优先级最高，未指定时用 manifest 默认。
    var cfg = app.getConfig();
    var lifecycleOpts = Object.assign({}, {
      enablePush: (_a = cfg === null || cfg === void 0 ? void 0 : cfg.enablePush) !== null && _a !== void 0 ? _a : false,
      enablePageLog: (_b = cfg === null || cfg === void 0 ? void 0 : cfg.enablePageLog) !== null && _b !== void 0 ? _b : true
    }, opts.lifecycle);
    var _bindLifecycle = bindLifecycle(app, lifecycleOpts),
      mixin = _bindLifecycle.mixin,
      unbind = _bindLifecycle.unbind;
    lastUnbind = unbind;
    // 与私有版 load_stat 一致：同步注入 mixin，不等待 uni.onAppShow（Vue2 根本不注册该项）。
    if (!opts.skipVueMixin) {
      tryRun(function () {
        return mountVueMixin(mixin);
      }, undefined);
    }
    if (!opts.skipUniReport) {
      tryRun(function () {
        return mountUniReport(app);
      }, undefined);
    }
    // 私有版：仅 Vue3 且非 H5/nvue 注册 uni 应用前后台。
    if (shouldBindUniAppLifecycle() && !tryBindUniAppLifecycle(app, lifecycleOpts)) {
      scheduleUniAppHookRetry(function () {
        return tryBindUniAppLifecycle(app, lifecycleOpts);
      });
    }
  };
  finishLifecycleInstall();
}
/**
 * 仅 Vue3 小程序等重试 `uni.onAppShow` / `onAppHide`；Vue2 不调用。
 */
function scheduleUniAppHookRetry(tryBind) {
  if (uniHookRetryTimer) {
    clearTimeout(uniHookRetryTimer);
    uniHookRetryTimer = undefined;
  }
  var attempts = 0;
  var tick = function tick() {
    if (tryBind()) return;
    if (++attempts >= UNI_HOOK_RETRY_MAX) {
      logger.warn('[uni统计 2.0] Vue3 小程序：uni.onAppShow 暂不可用，应用前后台统计可能缺失');
      return;
    }
    uniHookRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
  };
  uniHookRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
}
/**
 * 把 mixin 装到 vue 实例上。
 *
 * 与私有版 `src/index.js#load_stat` 一致，必须用条件编译区分：
 *   - VUE3：`uni.onCreateVueApp` → `app.mixin`（与私有版相同，不引 `@dcloudio/uni-shared`）。
 *   - VUE2：`require('vue').mixin`（由应用打包器静态解析，勿用 `globalThis.require`）。
 *
 * `#ifdef` 保留到 dist，由宿主 `uni:pre` 在打包阶段剔除分支（同私有版 dist）。
 */

function mountVueMixin(mixin) {
  if (vueMixinMounted) return;
  if (mountVue2GlobalMixin(mixin)) {
    vueMixinMounted = true;
  }
}

/**
 * Vue2 全局 mixin（与私有版 `index.js` 中 `require('vue').mixin` 一致）。
 *
 * @returns 是否注入成功
 */
function mountVue2GlobalMixin(mixin) {
  var _a;
  // eslint-disable-next-line no-restricted-globals
  var Vue = __webpack_require__(/*! vue */ 63);
  var target = (_a = Vue.default) !== null && _a !== void 0 ? _a : Vue;
  if (target && typeof target.mixin === 'function') {
    tryRun(function () {
      return target.mixin(mixin);
    }, undefined);
    return true;
  }
  logger.warn('[uni统计 2.0] Vue2: vue.mixin 不可用，请检查是否已安装 vue 依赖');
  return false;
}
/**
 * 把 `uni.report` 桥到 StatApp.report。
 *
 * H5 发行摇树时 `resolveUniRuntime` 会跳过 `{}` 空桩，但业务仍可能通过
 * `window.uni.report` 调用；故在可用 runtime 缺失时回退 `getGlobalObject().uni`。
 */
function mountUniReport(app) {
  var _a;
  var g = getGlobalObject();
  var u = (_a = getUni()) !== null && _a !== void 0 ? _a : g.uni;
  if (!u || (0, _typeof2.default)(u) !== 'object') return;
  u.report = function (type, value) {
    app.report(type, value);
  };
}
/** 仅供测试：重置 install 哨兵；调用方应同时调 `__resetStatApp()`。 */
function __resetInstall() {
  if (uniHookRetryTimer) {
    clearTimeout(uniHookRetryTimer);
    uniHookRetryTimer = undefined;
  }
  if (vueMixinRetryTimer) {
    clearTimeout(vueMixinRetryTimer);
    vueMixinRetryTimer = undefined;
  }
  vueMixinMounted = false;
  if (lastUnbind) tryRun(function () {
    return lastUnbind();
  }, undefined);
  lastUnbind = undefined;
  bootstrapped = false;
}

/**
 * 公有版统计入口。
 *
 * 与私有版 `src/index.js#main()` 等价：模块加载即触发安装。宿主无需手动调用，
 * 只需 `import '@dcloudio/uni-stat-public'`（或对应 dist 路径）即可。
 *
 * 也对外导出 `installPublicStat / getStatApp` 以便调试或自定义场景手动重装。
 */
// 自动安装：与私有版行为一致，加载即触发。
installPublicStat();
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../../webpack/buildin/global.js */ 38)))

/***/ }),
/* 38 */
/*!***********************************!*\
  !*** (webpack)/buildin/global.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || new Function("return this")();
} catch (e) {
	// This works if the window reference is available
	if (typeof window === "object") g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ }),
/* 39 */
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/slicedToArray.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayWithHoles = __webpack_require__(/*! ./arrayWithHoles.js */ 40);
var iterableToArrayLimit = __webpack_require__(/*! ./iterableToArrayLimit.js */ 41);
var unsupportedIterableToArray = __webpack_require__(/*! ./unsupportedIterableToArray.js */ 42);
var nonIterableRest = __webpack_require__(/*! ./nonIterableRest.js */ 44);
function _slicedToArray(arr, i) {
  return arrayWithHoles(arr) || iterableToArrayLimit(arr, i) || unsupportedIterableToArray(arr, i) || nonIterableRest();
}
module.exports = _slicedToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 40 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayWithHoles.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _arrayWithHoles(arr) {
  if (Array.isArray(arr)) return arr;
}
module.exports = _arrayWithHoles, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 41 */
/*!*********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0) {
        ;
      }
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
module.exports = _iterableToArrayLimit, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 42 */
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayLikeToArray = __webpack_require__(/*! ./arrayLikeToArray.js */ 43);
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return arrayLikeToArray(o, minLen);
}
module.exports = _unsupportedIterableToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 43 */
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayLikeToArray.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) {
    arr2[i] = arr[i];
  }
  return arr2;
}
module.exports = _arrayLikeToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 44 */
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/nonIterableRest.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
module.exports = _nonIterableRest, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 45 */
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/createClass.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ 3);
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, toPropertyKey(descriptor.key), descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  Object.defineProperty(Constructor, "prototype", {
    writable: false
  });
  return Constructor;
}
module.exports = _createClass, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 46 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/classCallCheck.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
module.exports = _classCallCheck, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 47 */
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/assertThisInitialized.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return self;
}
module.exports = _assertThisInitialized, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 48 */
/*!*********************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/inherits.js ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf.js */ 49);
function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(subClass, "prototype", {
    writable: false
  });
  if (superClass) setPrototypeOf(subClass, superClass);
}
module.exports = _inherits, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 49 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/setPrototypeOf.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _setPrototypeOf(o, p) {
  module.exports = _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  return _setPrototypeOf(o, p);
}
module.exports = _setPrototypeOf, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 50 */
/*!**************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/possibleConstructorReturn.js ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
var assertThisInitialized = __webpack_require__(/*! ./assertThisInitialized.js */ 47);
function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  } else if (call !== void 0) {
    throw new TypeError("Derived constructors may only return object or undefined");
  }
  return assertThisInitialized(self);
}
module.exports = _possibleConstructorReturn, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 51 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/getPrototypeOf.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _getPrototypeOf(o) {
  module.exports = _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
    return o.__proto__ || Object.getPrototypeOf(o);
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  return _getPrototypeOf(o);
}
module.exports = _getPrototypeOf, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 52 */
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/wrapNativeSuper.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getPrototypeOf = __webpack_require__(/*! ./getPrototypeOf.js */ 51);
var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf.js */ 49);
var isNativeFunction = __webpack_require__(/*! ./isNativeFunction.js */ 53);
var construct = __webpack_require__(/*! ./construct.js */ 54);
function _wrapNativeSuper(Class) {
  var _cache = typeof Map === "function" ? new Map() : undefined;
  module.exports = _wrapNativeSuper = function _wrapNativeSuper(Class) {
    if (Class === null || !isNativeFunction(Class)) return Class;
    if (typeof Class !== "function") {
      throw new TypeError("Super expression must either be null or a function");
    }
    if (typeof _cache !== "undefined") {
      if (_cache.has(Class)) return _cache.get(Class);
      _cache.set(Class, Wrapper);
    }
    function Wrapper() {
      return construct(Class, arguments, getPrototypeOf(this).constructor);
    }
    Wrapper.prototype = Object.create(Class.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    });
    return setPrototypeOf(Wrapper, Class);
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  return _wrapNativeSuper(Class);
}
module.exports = _wrapNativeSuper, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 53 */
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/isNativeFunction.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _isNativeFunction(fn) {
  try {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
  } catch (e) {
    return typeof fn === "function";
  }
}
module.exports = _isNativeFunction, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 54 */
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/construct.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf.js */ 49);
var isNativeReflectConstruct = __webpack_require__(/*! ./isNativeReflectConstruct.js */ 55);
function _construct(t, e, r) {
  if (isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && setPrototypeOf(p, r.prototype), p;
}
module.exports = _construct, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 55 */
/*!*************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/isNativeReflectConstruct.js ***!
  \*************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch (t) {}
  return (module.exports = _isNativeReflectConstruct = function _isNativeReflectConstruct() {
    return !!t;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports)();
}
module.exports = _isNativeReflectConstruct, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 56 */
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/regenerator/index.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);
// TODO(Babel 8): Remove this file.

var runtime = __webpack_require__(/*! ../helpers/regeneratorRuntime */ 57)();
module.exports = runtime;

// Copied from https://github.com/facebook/regenerator/blob/main/packages/runtime/runtime.js#L736=
try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  if ((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) === "object") {
    globalThis.regeneratorRuntime = runtime;
  } else {
    Function("r", "regeneratorRuntime = r")(runtime);
  }
}

/***/ }),
/* 57 */
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorRuntime.js ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
function _regeneratorRuntime() {
  "use strict";

  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
  module.exports = _regeneratorRuntime = function _regeneratorRuntime() {
    return e;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  var t,
    e = {},
    r = Object.prototype,
    n = r.hasOwnProperty,
    o = Object.defineProperty || function (t, e, r) {
      t[e] = r.value;
    },
    i = "function" == typeof Symbol ? Symbol : {},
    a = i.iterator || "@@iterator",
    c = i.asyncIterator || "@@asyncIterator",
    u = i.toStringTag || "@@toStringTag";
  function define(t, e, r) {
    return Object.defineProperty(t, e, {
      value: r,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), t[e];
  }
  try {
    define({}, "");
  } catch (t) {
    define = function define(t, e, r) {
      return t[e] = r;
    };
  }
  function wrap(t, e, r, n) {
    var i = e && e.prototype instanceof Generator ? e : Generator,
      a = Object.create(i.prototype),
      c = new Context(n || []);
    return o(a, "_invoke", {
      value: makeInvokeMethod(t, r, c)
    }), a;
  }
  function tryCatch(t, e, r) {
    try {
      return {
        type: "normal",
        arg: t.call(e, r)
      };
    } catch (t) {
      return {
        type: "throw",
        arg: t
      };
    }
  }
  e.wrap = wrap;
  var h = "suspendedStart",
    l = "suspendedYield",
    f = "executing",
    s = "completed",
    y = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  var p = {};
  define(p, a, function () {
    return this;
  });
  var d = Object.getPrototypeOf,
    v = d && d(d(values([])));
  v && v !== r && n.call(v, a) && (p = v);
  var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
  function defineIteratorMethods(t) {
    ["next", "throw", "return"].forEach(function (e) {
      define(t, e, function (t) {
        return this._invoke(e, t);
      });
    });
  }
  function AsyncIterator(t, e) {
    function invoke(r, o, i, a) {
      var c = tryCatch(t[r], t, o);
      if ("throw" !== c.type) {
        var u = c.arg,
          h = u.value;
        return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) {
          invoke("next", t, i, a);
        }, function (t) {
          invoke("throw", t, i, a);
        }) : e.resolve(h).then(function (t) {
          u.value = t, i(u);
        }, function (t) {
          return invoke("throw", t, i, a);
        });
      }
      a(c.arg);
    }
    var r;
    o(this, "_invoke", {
      value: function value(t, n) {
        function callInvokeWithMethodAndArg() {
          return new e(function (e, r) {
            invoke(t, n, e, r);
          });
        }
        return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
      }
    });
  }
  function makeInvokeMethod(e, r, n) {
    var o = h;
    return function (i, a) {
      if (o === f) throw Error("Generator is already running");
      if (o === s) {
        if ("throw" === i) throw a;
        return {
          value: t,
          done: !0
        };
      }
      for (n.method = i, n.arg = a;;) {
        var c = n.delegate;
        if (c) {
          var u = maybeInvokeDelegate(c, n);
          if (u) {
            if (u === y) continue;
            return u;
          }
        }
        if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) {
          if (o === h) throw o = s, n.arg;
          n.dispatchException(n.arg);
        } else "return" === n.method && n.abrupt("return", n.arg);
        o = f;
        var p = tryCatch(e, r, n);
        if ("normal" === p.type) {
          if (o = n.done ? s : l, p.arg === y) continue;
          return {
            value: p.arg,
            done: n.done
          };
        }
        "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
      }
    };
  }
  function maybeInvokeDelegate(e, r) {
    var n = r.method,
      o = e.iterator[n];
    if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y;
    var i = tryCatch(o, e.iterator, r.arg);
    if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
    var a = i.arg;
    return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y);
  }
  function pushTryEntry(t) {
    var e = {
      tryLoc: t[0]
    };
    1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
  }
  function resetTryEntry(t) {
    var e = t.completion || {};
    e.type = "normal", delete e.arg, t.completion = e;
  }
  function Context(t) {
    this.tryEntries = [{
      tryLoc: "root"
    }], t.forEach(pushTryEntry, this), this.reset(!0);
  }
  function values(e) {
    if (e || "" === e) {
      var r = e[a];
      if (r) return r.call(e);
      if ("function" == typeof e.next) return e;
      if (!isNaN(e.length)) {
        var o = -1,
          i = function next() {
            for (; ++o < e.length;) {
              if (n.call(e, o)) return next.value = e[o], next.done = !1, next;
            }
            return next.value = t, next.done = !0, next;
          };
        return i.next = i;
      }
    }
    throw new TypeError(_typeof(e) + " is not iterable");
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
    value: GeneratorFunctionPrototype,
    configurable: !0
  }), o(GeneratorFunctionPrototype, "constructor", {
    value: GeneratorFunction,
    configurable: !0
  }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) {
    var e = "function" == typeof t && t.constructor;
    return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
  }, e.mark = function (t) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
  }, e.awrap = function (t) {
    return {
      __await: t
    };
  }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () {
    return this;
  }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) {
    void 0 === i && (i = Promise);
    var a = new AsyncIterator(wrap(t, r, n, o), i);
    return e.isGeneratorFunction(r) ? a : a.next().then(function (t) {
      return t.done ? t.value : a.next();
    });
  }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () {
    return this;
  }), define(g, "toString", function () {
    return "[object Generator]";
  }), e.keys = function (t) {
    var e = Object(t),
      r = [];
    for (var n in e) {
      r.push(n);
    }
    return r.reverse(), function next() {
      for (; r.length;) {
        var t = r.pop();
        if (t in e) return next.value = t, next.done = !1, next;
      }
      return next.done = !0, next;
    };
  }, e.values = values, Context.prototype = {
    constructor: Context,
    reset: function reset(e) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) {
        "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t);
      }
    },
    stop: function stop() {
      this.done = !0;
      var t = this.tryEntries[0].completion;
      if ("throw" === t.type) throw t.arg;
      return this.rval;
    },
    dispatchException: function dispatchException(e) {
      if (this.done) throw e;
      var r = this;
      function handle(n, o) {
        return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
      }
      for (var o = this.tryEntries.length - 1; o >= 0; --o) {
        var i = this.tryEntries[o],
          a = i.completion;
        if ("root" === i.tryLoc) return handle("end");
        if (i.tryLoc <= this.prev) {
          var c = n.call(i, "catchLoc"),
            u = n.call(i, "finallyLoc");
          if (c && u) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          } else if (c) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
          } else {
            if (!u) throw Error("try statement without catch or finally");
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          }
        }
      }
    },
    abrupt: function abrupt(t, e) {
      for (var r = this.tryEntries.length - 1; r >= 0; --r) {
        var o = this.tryEntries[r];
        if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
          var i = o;
          break;
        }
      }
      i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
      var a = i ? i.completion : {};
      return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
    },
    complete: function complete(t, e) {
      if ("throw" === t.type) throw t.arg;
      return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
    },
    finish: function finish(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
      }
    },
    "catch": function _catch(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.tryLoc === t) {
          var n = r.completion;
          if ("throw" === n.type) {
            var o = n.arg;
            resetTryEntry(r);
          }
          return o;
        }
      }
      throw Error("illegal catch attempt");
    },
    delegateYield: function delegateYield(e, r, n) {
      return this.delegate = {
        iterator: values(e),
        resultName: r,
        nextLoc: n
      }, "next" === this.method && (this.arg = t), y;
    }
  }, e;
}
module.exports = _regeneratorRuntime, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 58 */
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toConsumableArray.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayWithoutHoles = __webpack_require__(/*! ./arrayWithoutHoles.js */ 59);
var iterableToArray = __webpack_require__(/*! ./iterableToArray.js */ 60);
var unsupportedIterableToArray = __webpack_require__(/*! ./unsupportedIterableToArray.js */ 42);
var nonIterableSpread = __webpack_require__(/*! ./nonIterableSpread.js */ 61);
function _toConsumableArray(arr) {
  return arrayWithoutHoles(arr) || iterableToArray(arr) || unsupportedIterableToArray(arr) || nonIterableSpread();
}
module.exports = _toConsumableArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 59 */
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayWithoutHoles.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayLikeToArray = __webpack_require__(/*! ./arrayLikeToArray.js */ 43);
function _arrayWithoutHoles(arr) {
  if (Array.isArray(arr)) return arrayLikeToArray(arr);
}
module.exports = _arrayWithoutHoles, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 60 */
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/iterableToArray.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _iterableToArray(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
module.exports = _iterableToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 61 */
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/nonIterableSpread.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
module.exports = _nonIterableSpread, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 62 */
/*!******************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/pages.json?{"type":"style"} ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  "pages": [{
    "path": "pages/index/index",
    "style": {
      "navigationBarTitleText": "赫赫打卡"
    }
  }, {
    "path": "pages/tasks/tasks",
    "style": {
      "navigationBarTitleText": "任务管理"
    }
  }, {
    "path": "pages/rewards/rewards",
    "style": {
      "navigationBarTitleText": "奖励商城"
    }
  }, {
    "path": "pages/profile/profile",
    "style": {
      "navigationBarTitleText": "我的"
    }
  }],
  "globalStyle": {
    "navigationBarTextStyle": "white",
    "navigationBarTitleText": "赫赫打卡",
    "navigationBarBackgroundColor": "#FF9F43",
    "backgroundColor": "#FFF8F0"
  },
  "tabBar": {
    "color": "#A0A4AB",
    "selectedColor": "#FF7F11",
    "backgroundColor": "#FFFFFF",
    "borderStyle": "white",
    "fontSize": "15px",
    "height": "56px",
    "list": [{
      "pagePath": "pages/index/index",
      "text": "首页"
    }, {
      "pagePath": "pages/tasks/tasks",
      "text": "任务"
    }, {
      "pagePath": "pages/rewards/rewards",
      "text": "奖励"
    }, {
      "pagePath": "pages/profile/profile",
      "text": "我的"
    }]
  },
  "condition": {
    "current": 0,
    "list": [{
      "name": "",
      "path": "",
      "query": ""
    }]
  }
};
exports.default = _default;

/***/ }),
/* 63 */
/*!**********************!*\
  !*** external "Vue" ***!
  \**********************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = Vue;

/***/ }),
/* 64 */
/*!**********************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/App.vue ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js& */ 65);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 16);\nvar render, staticRenderFns, recyclableRender, components\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(\n  _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[\"default\"],\n  render,\n  staticRenderFns,\n  false,\n  null,\n  null,\n  null,\n  false,\n  components,\n  renderjs\n)\n\ncomponent.options.__file = \"App.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFDQTtBQUN1RDtBQUNMOzs7QUFHbEQ7QUFDeU07QUFDek0sZ0JBQWdCLGlOQUFVO0FBQzFCLEVBQUUseUVBQU07QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNlLGdGIiwiZmlsZSI6IjY0LmpzIiwic291cmNlc0NvbnRlbnQiOlsidmFyIHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzXG52YXIgcmVuZGVyanNcbmltcG9ydCBzY3JpcHQgZnJvbSBcIi4vQXBwLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIlxuZXhwb3J0ICogZnJvbSBcIi4vQXBwLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIlxuXG5cbi8qIG5vcm1hbGl6ZSBjb21wb25lbnQgKi9cbmltcG9ydCBub3JtYWxpemVyIGZyb20gXCIhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcdnVlLWxvYWRlclxcXFxsaWJcXFxccnVudGltZVxcXFxjb21wb25lbnROb3JtYWxpemVyLmpzXCJcbnZhciBjb21wb25lbnQgPSBub3JtYWxpemVyKFxuICBzY3JpcHQsXG4gIHJlbmRlcixcbiAgc3RhdGljUmVuZGVyRm5zLFxuICBmYWxzZSxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwiQXBwLnZ1ZVwiXG5leHBvcnQgZGVmYXVsdCBjb21wb25lbnQuZXhwb3J0cyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///64\n");

/***/ }),
/* 65 */
/*!***********************************************************************************************!*\
  !*** C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/App.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./App.vue?vue&type=script&lang=js& */ 66);\n/* harmony import */ var _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_D_develop_HBuilderX_5_39_2026120809_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQThxQixDQUFnQix5c0JBQUcsRUFBQyIsImZpbGUiOiI2NS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXGJhYmVsLWxvYWRlclxcXFxsaWJcXFxcaW5kZXguanMhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlclxcXFxpbmRleC5qcz8/cmVmLS03LTEhRDpcXFxcZGV2ZWxvcFxcXFxIQnVpbGRlclguNS4zOS4yMDI2MTIwODA5XFxcXEhCdWlsZGVyWFxcXFxwbHVnaW5zXFxcXHVuaWFwcC1jbGlcXFxcbm9kZV9tb2R1bGVzXFxcXEBkY2xvdWRpb1xcXFx2dWUtY2xpLXBsdWdpbi11bmlcXFxccGFja2FnZXNcXFxcd2VicGFjay11bmktYXBwLWxvYWRlclxcXFx1c2luZy1jb21wb25lbnRzLmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHZ1ZS1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9BcHAudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJlwiOyBleHBvcnQgZGVmYXVsdCBtb2Q7IGV4cG9ydCAqIGZyb20gXCItIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxiYWJlbC1sb2FkZXJcXFxcbGliXFxcXGluZGV4LmpzIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHdlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXJcXFxcaW5kZXguanM/P3JlZi0tNy0xIUQ6XFxcXGRldmVsb3BcXFxcSEJ1aWxkZXJYLjUuMzkuMjAyNjEyMDgwOVxcXFxIQnVpbGRlclhcXFxccGx1Z2luc1xcXFx1bmlhcHAtY2xpXFxcXG5vZGVfbW9kdWxlc1xcXFxAZGNsb3VkaW9cXFxcdnVlLWNsaS1wbHVnaW4tdW5pXFxcXHBhY2thZ2VzXFxcXHdlYnBhY2stdW5pLWFwcC1sb2FkZXJcXFxcdXNpbmctY29tcG9uZW50cy5qcyFEOlxcXFxkZXZlbG9wXFxcXEhCdWlsZGVyWC41LjM5LjIwMjYxMjA4MDlcXFxcSEJ1aWxkZXJYXFxcXHBsdWdpbnNcXFxcdW5pYXBwLWNsaVxcXFxub2RlX21vZHVsZXNcXFxcQGRjbG91ZGlvXFxcXHZ1ZS1jbGktcGx1Z2luLXVuaVxcXFxwYWNrYWdlc1xcXFx2dWUtbG9hZGVyXFxcXGxpYlxcXFxpbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vQXBwLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///65\n");

/***/ }),
/* 66 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!C:/Users/11377/CodeBuddy/Tasks/20261221103751-inqve4uk/App.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _theme = _interopRequireDefault(__webpack_require__(/*! @/utils/theme */ 19));\nvar _reminder = _interopRequireDefault(__webpack_require__(/*! @/utils/reminder */ 20));\nfunction syncSystemTheme() {\n  _theme.default.applySystemTheme();\n  // 冷启动时原生导航栏/tabBar API 可能早于页面就绪，补一次延迟同步\n  setTimeout(function () {\n    _theme.default.applySystemTheme();\n  }, 200);\n}\nvar _default = {\n  onLaunch: function onLaunch() {\n    syncSystemTheme();\n    this._reminderTimer = setInterval(function () {\n      _reminder.default.checkAndNotify();\n    }, 60000);\n  },\n  onShow: function onShow() {\n    syncSystemTheme();\n    _reminder.default.checkAndNotify();\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vQXBwLnZ1ZSJdLCJuYW1lcyI6WyJzeW5jU3lzdGVtVGhlbWUiLCJ0aGVtZSIsImFwcGx5U3lzdGVtVGhlbWUiLCJzZXRUaW1lb3V0Iiwib25MYXVuY2giLCJfcmVtaW5kZXJUaW1lciIsInNldEludGVydmFsIiwicmVtaW5kZXIiLCJjaGVja0FuZE5vdGlmeSIsIm9uU2hvdyJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUNBO0FBQ0E7QUFFQSxTQUFTQSxlQUFlLEdBQUc7RUFDekJDLGNBQUssQ0FBQ0MsZ0JBQWdCLEVBQUU7RUFDeEI7RUFDQUMsVUFBVSxDQUFDLFlBQVk7SUFDckJGLGNBQUssQ0FBQ0MsZ0JBQWdCLEVBQUU7RUFDMUIsQ0FBQyxFQUFFLEdBQUcsQ0FBQztBQUNUO0FBQUMsZUFFYztFQUNiRSxRQUFRLHNCQUFHO0lBQ1RKLGVBQWUsRUFBRTtJQUNqQixJQUFJLENBQUNLLGNBQWMsR0FBR0MsV0FBVyxDQUFDLFlBQVk7TUFDNUNDLGlCQUFRLENBQUNDLGNBQWMsRUFBRTtJQUMzQixDQUFDLEVBQUUsS0FBSyxDQUFDO0VBQ1gsQ0FBQztFQUNEQyxNQUFNLG9CQUFHO0lBQ1BULGVBQWUsRUFBRTtJQUNqQk8saUJBQVEsQ0FBQ0MsY0FBYyxFQUFFO0VBQzNCO0FBQ0YsQ0FBQztBQUFBIiwiZmlsZSI6IjY2LmpzIiwic291cmNlc0NvbnRlbnQiOlsiXG5pbXBvcnQgdGhlbWUgZnJvbSAnQC91dGlscy90aGVtZSdcbmltcG9ydCByZW1pbmRlciBmcm9tICdAL3V0aWxzL3JlbWluZGVyJ1xuXG5mdW5jdGlvbiBzeW5jU3lzdGVtVGhlbWUoKSB7XG4gIHRoZW1lLmFwcGx5U3lzdGVtVGhlbWUoKVxuICAvLyDlhrflkK/liqjml7bljp/nlJ/lr7zoiKrmoI8vdGFiQmFyIEFQSSDlj6/og73ml6nkuo7pobXpnaLlsLHnu6rvvIzooaXkuIDmrKHlu7bov5/lkIzmraVcbiAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XG4gICAgdGhlbWUuYXBwbHlTeXN0ZW1UaGVtZSgpXG4gIH0sIDIwMClcbn1cblxuZXhwb3J0IGRlZmF1bHQge1xuICBvbkxhdW5jaCgpIHtcbiAgICBzeW5jU3lzdGVtVGhlbWUoKVxuICAgIHRoaXMuX3JlbWluZGVyVGltZXIgPSBzZXRJbnRlcnZhbChmdW5jdGlvbiAoKSB7XG4gICAgICByZW1pbmRlci5jaGVja0FuZE5vdGlmeSgpXG4gICAgfSwgNjAwMDApXG4gIH0sXG4gIG9uU2hvdygpIHtcbiAgICBzeW5jU3lzdGVtVGhlbWUoKVxuICAgIHJlbWluZGVyLmNoZWNrQW5kTm90aWZ5KClcbiAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///66\n");

/***/ })
],[[0,"app-config"]]]);