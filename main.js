(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\harin-portfolio\ng-my-portfolio\ng-my-portfolio\src\main.ts */"zUnb");


/***/ }),

/***/ "AytR":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ "Sy1n":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "mrSG");
/* harmony import */ var _Item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Item */ "iA+T");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _add_item_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-item.service */ "yEcG");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "1kSV");
/* harmony import */ var _parallax_directive__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./parallax.directive */ "qw8i");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ "ofXK");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ "tyNb");









const _c0 = ["carousel"];
const _c1 = ["parallax"];
const _c2 = ["planet"];
function AppComponent_ng_template_36_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Memory game");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Game created with vanilla JavaScript.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_ng_template_37_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "AJAX Pokedex");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Creation of pokedex from Pokemon cartoon. Exercise of API and JS.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Razor-CRUD created in .NET C#");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Learning of database seeding, migrations and basic work of .NET C#.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_ng_template_39_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Price calculator");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Price calculator created in PHP.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_ng_template_40_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Refactoring old code into mine");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Exercise to build our own fundamentals in PHP.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_ng_template_41_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "\"Wolfpack\" list .NET C#");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Recreated to do list into basic crud list with API connection in .NET C#.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_ng_template_42_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "a", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Game runner");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Horizontal parallax animation created with JS, CSS and HTML.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function AppComponent_div_54_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "div", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "div", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r13.date);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r13.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r13.content);
} }
class AppComponent {
    // form
    constructor(addItemService) {
        this.addItemService = addItemService;
        this.title = 'MyPortfolio';
        this.photoOpen = false;
        this.IniTop = 0;
        this.parallaxRatio = 0.5;
        this.items = [{ name: null, content: null, date: null }];
        this.item = new _Item__WEBPACK_IMPORTED_MODULE_1__["Item"]('', '', new Date(''));
        this.addItemService = addItemService;
    }
    // tslint:disable-next-line:typedef
    onWindowScroll(event) {
        // tslint:disable-next-line:no-unused-expression
        this.parallax.nativeElement.style.top(this.IniTop - (window.scrollY * this.parallaxRatio)) + 'px';
        // tslint:disable-next-line:no-unused-expression
        this.planet.nativeElement.style.top(this.IniTop - (window.scrollY * this.parallaxRatio)) + 'px';
    }
    // tslint:disable-next-line:typedef
    prevSlide() {
        this.carousel.prev();
    }
    // tslint:disable-next-line:typedef
    nextSlide() {
        this.carousel.next();
    }
    // tslint:disable-next-line:typedef
    stopSlider() {
        this.carousel.pause();
    }
    onSubmit() {
        this.addItemService.addItem(this.item).subscribe(data => this.getRequest('http://localhost:9001/items').then(res => console.log(this.items)), error => console.error(error));
    }
    getRequest(url) {
        return Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"])(this, void 0, void 0, function* () {
            // custom getter
            yield fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            }).then(res => res.json()).then(data => this.items = data);
        });
    }
    // tslint:disable-next-line:use-lifecycle-interface
    ngOnInit() {
        this.getRequest('http://localhost:9001/items').then(res => console.log(this.items));
    }
}
AppComponent.ɵfac = function AppComponent_Factory(t) { return new (t || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_add_item_service__WEBPACK_IMPORTED_MODULE_3__["AddItemService"])); };
AppComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: AppComponent, selectors: [["app-root"]], viewQuery: function AppComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c1, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c2, 1);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.carousel = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.parallax = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.planet = _t.first);
    } }, hostBindings: function AppComponent_HostBindings(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("scroll", function AppComponent_scroll_HostBindingHandler($event) { return ctx.onWindowScroll($event); }, false, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresolveWindow"]);
    } }, decls: 93, vars: 15, consts: [["lang", "en"], ["charset", "utf-8"], ["name", "viewport", "content", "width=device-width, initial-scale=1"], ["rel", "stylesheet", "href", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"], ["rel", "stylesheet", "href", "https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/css/bootstrap.min.css", "integrity", "sha384-TX8t27EcRE3e/ihU7zmQxVncDAy5uIKz4rEkgIXeMed4M0jlfIDPvg6uqKI2xXr2", "crossorigin", "anonymous"], [1, "parallax"], [1, "universe"], [1, "planet"], [1, "surface"], [1, "bodyBasic"], [1, "blurred-box-1"], [1, "text-center"], [1, "profile-preview"], ["type", "button", "aria-label", "Show photo of Michaela Hari\u0148ov\u00E1", 1, "myImg", 3, "click"], [1, "profile-photo"], ["src", "assets/profile-cutout.png", "alt", "Michaela Hari\u0148ov\u00E1 and a costumed character"], [1, "surfaceTop"], ["src", "assets/sur.png", "alt", "Planet Surface", 1, "parallaxSurface"], [1, "opaque-box"], [1, "form", "text-center", "header"], [1, "container", "mt-6"], ["carousel", ""], ["ngbSlide", ""], ["appParallax", "", "id", "planet1", 1, "planet1", 3, "factor"], ["id", "planet4", 1, "planet4"], ["appParallax", "", "id", "planet2", 1, "planet2", 3, "factor"], ["appParallax", "", "id", "planet3", 1, "planet3", 3, "factor"], ["appParallax", "", "id", "planet5", 1, "planet5", 3, "factor"], [1, "form-box"], [1, "form", "translucent-box2", "text-center"], [1, "card-group", "group"], [4, "ngFor", "ngForOf"], [1, "page-footer", "font-small", "special-color-dark", "pt-4"], [1, "form", "translucent-box", "text-center"], [1, "col-md-12", "align-items-center", "footerAbs"], ["novalidate", "", 3, "ngSubmit"], ["formName", "ngForm"], [1, "row"], [1, "col-sm-3"], ["for", "date", 1, "form-label"], ["type", "date", "name", "date", "id", "date", "ngModel", "", 1, "form-control", 3, "ngModel", "ngModelChange"], ["date", "ngModel"], ["for", "placeName", 1, "form-label"], ["type", "text", "name", "placeName", "id", "placeName", "ngModel", "", 1, "form-control", 3, "ngModel", "ngModelChange"], ["placeName", "ngModel"], ["for", "plan", 1, "form-label"], ["type", "text", "name", "plan", "id", "plan", "ngModel", "", 1, "form-control", 3, "ngModel", "ngModelChange"], ["plan", "ngModel"], [1, "col-sm-3", "save"], ["type", "submit", "name", "save", 1, "btn", "btn-outline-secondary"], [1, "footer-copyright", "text-center", "footerAbs", "translucent-box3"], ["href", "https://www.linkedin.com/in/michaela-hari%C5%88ov%C3%A1-a0a7131b8/", 1, "fa"], ["alt", "Michaela Harinova| LinkedIn", "width", "35px", "src", "https://cdn.jsdelivr.net/npm/simple-icons@v3/icons/linkedin.svg"], ["target", "_blank", "href", "mailto:michaelaharin@gmail.com", 1, "fa"], ["alt", "Gmail", "width", "35px", "src", "https://cdn.jsdelivr.net/npm/simple-icons@v3/icons/gmail.svg"], ["alt", "Angular Logo", "src", "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj4KICAgIDxwYXRoIGZpbGw9IiNERDAwMzEiIGQ9Ik0xMjUgMzBMMzEuOSA2My4ybDE0LjIgMTIzLjFMMTI1IDIzMGw3OC45LTQzLjcgMTQuMi0xMjMuMXoiIC8+CiAgICA8cGF0aCBmaWxsPSIjQzMwMDJGIiBkPSJNMTI1IDMwdjIyLjItLjFWMjMwbDc4LjktNDMuNyAxNC4yLTEyMy4xTDEyNSAzMHoiIC8+CiAgICA8cGF0aCAgZmlsbD0iI0ZGRkZGRiIgZD0iTTEyNSA1Mi4xTDY2LjggMTgyLjZoMjEuN2wxMS43LTI5LjJoNDkuNGwxMS43IDI5LjJIMTgzTDEyNSA1Mi4xem0xNyA4My4zaC0zNGwxNy00MC45IDE3IDQwLjl6IiAvPgogIDwvc3ZnPg==", 1, "ang"], [1, "img-block"], ["src", "assets/memoryJS.png", "alt", "Img 1", 1, "carousel"], [1, "carousel-caption", "text"], ["href", "https://github.com/MichaelaHarinova/Memory-game", 1, "btnCar", "btn", "btn-outline-dark"], [1, "description"], ["src", "assets/ajaxPoke.png", "alt", "Img 2", 1, "carousel"], ["href", "https://github.com/MichaelaHarinova/Ajax-pokedex", 1, "btnCar", "btn", "btn-outline-dark"], [1, "img-block", "imgSize"], ["src", "assets/apiCsharp.png", "alt", "Img 3", 1, "carousel"], ["href", "https://github.com/MichaelaHarinova/razor-crud", 1, "btnCar", "btn", "btn-outline-dark"], ["src", "assets/calculatePricePHP.png", "alt", "Img 3", 1, "carousel"], ["href", "https://github.com/MichaelaHarinova/calculator", 1, "btnCar", "btn", "btn-outline-dark"], ["src", "../assets/refactoringPHP.png", "alt", "Img 3", 1, "carousel"], ["href", "https://github.com/MichaelaHarinova/build-your-own-fundamentals", 1, "btnCar", "btn", "btn-outline-dark"], ["src", "assets/dotoAPI.png", "alt", "Img 3", 1, "carousel"], ["href", "https://github.com/MichaelaHarinova/toDoAPI", 1, "btnCar", "btn", "btn-outline-dark"], ["src", "assets/parallax.png", "alt", "Img 3", 1, "carousel"], ["href", "https://github.com/MichaelaHarinova/challenge-parallax", 1, "btnCar", "btn", "btn-outline-dark"], [1, "card", "translucent-box3", "scroll"], [1, "card-header"], [1, "content"], [1, "card-body"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "html", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "head");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "meta", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "meta", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "link", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "link", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "title");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "MyPortfolio");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "body");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](11, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "h1", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18, "My name is ");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "span", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "button", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function AppComponent_Template_button_click_20_listener() { return ctx.photoOpen = !ctx.photoOpen; });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21, "Michaela Hari\u0148ov\u00E1");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "span", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](23, "img", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24, ", I'm junior web developer and programmer based in Belgium. I have diverse set of skills, ranging from HTML + CSS + JavaScrip to Angular and all the way to PHP, Symfony and C#.");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26, "This websites will show you my skills in action. So please go ahead and discover the functionality and design!");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](28, "img", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32, " My creation ");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](34, "ngb-carousel", null, 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](36, AppComponent_ng_template_36_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](37, AppComponent_ng_template_37_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](38, AppComponent_ng_template_38_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](39, AppComponent_ng_template_39_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](40, AppComponent_ng_template_40_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](41, AppComponent_ng_template_41_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](42, AppComponent_ng_template_42_Template, 8, 0, "ng-template", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](43, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](44, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](45, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](46, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](47, "div", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](48, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](50, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](51, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](52, "What do people say about my work?");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](53, "div", 30);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](54, AppComponent_div_54_Template, 10, 3, "div", 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](55, "slice");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](56, "footer", 32);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](57, "div", 33);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](58, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](59, "Add your review!");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](60, "div", 34);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](61, "form", 35, 36);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function AppComponent_Template_form_ngSubmit_61_listener() { return ctx.onSubmit(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](63, "div", 37);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](64, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](65, "label", 39);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](66, "Date");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](67, "input", 40, 41);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function AppComponent_Template_input_ngModelChange_67_listener($event) { return ctx.item.date = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](69, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](70, "label", 42);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](71, "Title/Name");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](72, "input", 43, 44);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function AppComponent_Template_input_ngModelChange_72_listener($event) { return ctx.item.name = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](74, "div", 38);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](75, "label", 45);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](76, "Message");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](77, "input", 46, 47);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function AppComponent_Template_input_ngModelChange_77_listener($event) { return ctx.item.content = $event; });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](79, "div", 48);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](80, "button", 49);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](81, "Save");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](82, "br");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](83, "div", 50);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](84, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](85, "a", 51);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](86, "img", 52);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](87, "a", 53);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](88, "img", 54);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](89, " Created with ");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](90, "img", 55);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](91, " \u00A9 2021 Copyright Michaela Harinova ");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](92, "router-outlet");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Welcome to ", ctx.title, "!");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-expanded", ctx.photoOpen);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("profile-photo-open", ctx.photoOpen);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("factor", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("factor", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("factor", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("factor", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](55, 12, ctx.items, 1));
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](13);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.item.date);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.item.name);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.item.content);
    } }, directives: [_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__["NgbCarousel"], _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_4__["NgbSlide"], _parallax_directive__WEBPACK_IMPORTED_MODULE_5__["ParallaxDirective"], _angular_common__WEBPACK_IMPORTED_MODULE_6__["NgForOf"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵangular_packages_forms_forms_ba"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["NgControlStatusGroup"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["NgForm"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["DefaultValueAccessor"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["NgControlStatus"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__["NgModel"], _angular_router__WEBPACK_IMPORTED_MODULE_8__["RouterOutlet"]], pipes: [_angular_common__WEBPACK_IMPORTED_MODULE_6__["SlicePipe"]], styles: ["body[_ngcontent-%COMP%] {\r\n  background: rgba(0, 0, 0, 0.8);\r\n  top: 0;\r\n  left: 0;\r\n  max-width: 100%;\r\n}\r\n\r\n.blurred-box-1[_ngcontent-%COMP%] {\r\n  height: auto !important;\r\n  min-height: 250px;\r\n  overflow: visible !important;\r\n  z-index: 20;\r\n}\r\n\r\n.myImg[_ngcontent-%COMP%] {\r\n  padding: 0;\r\n  border: 0;\r\n  background: transparent;\r\n  color: #f5a8ea;\r\n  font: inherit;\r\n  font-weight: bold;\r\n  cursor: pointer;\r\n}\r\n\r\n.myImg[_ngcontent-%COMP%]:focus-visible { outline: 2px solid #f5a8ea; outline-offset: 3px; }\r\n\r\n.profile-photo[_ngcontent-%COMP%] {\r\n  display: none;\r\n  position: absolute;\r\n  top: calc(100% + 8px);\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  width: min(600px, 90vw);\r\n  z-index: 30;\r\n  pointer-events: none;\r\n}\r\n\r\n.profile-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { display: block; width: 100%; max-height: 55vh; object-fit: contain; }\r\n\r\n.profile-preview[_ngcontent-%COMP%]:hover   .profile-photo[_ngcontent-%COMP%], .myImg[_ngcontent-%COMP%]:focus-visible    + .profile-photo[_ngcontent-%COMP%], .profile-photo.profile-photo-open[_ngcontent-%COMP%] { display: block; }\r\n\r\n.bodyBasic[_ngcontent-%COMP%] {\r\n  background: rgb(11 26 46);\r\n  max-width: 100%;\r\n  max-height: 100%;\r\n}\r\n\r\n\r\n\r\n.parallax[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 100%;\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  background: rgba(0, 0, 0, 0.3) no-repeat fixed center;\r\n  background-size: cover;\r\n}\r\n\r\n.universe[_ngcontent-%COMP%] {\r\n  background: url('universe.png') no-repeat;\r\n  background-size: cover;\r\n  z-index: 1;\r\n  position: absolute;\r\n  width: 100%;\r\n  height: 100%;\r\n}\r\n\r\n\r\n\r\n.surfaceTop[_ngcontent-%COMP%] {\r\n  position: sticky;\r\n  z-index: 4;\r\n}\r\n\r\n.parallaxSurface[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}\r\n\r\n\r\n\r\n.header[_ngcontent-%COMP%] {\r\n  color: #9c8696;\r\n  margin-bottom: 6rem;\r\n}\r\n\r\n\r\n\r\na[_ngcontent-%COMP%] {\r\n  color: #9007af !important;\r\n  font-weight: bold !important;\r\n}\r\n\r\na[_ngcontent-%COMP%]:hover {\r\n  color: #cb97d7 !important;\r\n}\r\n\r\n\r\n\r\n.form-box[_ngcontent-%COMP%] {\r\n  position: relative;\r\n}\r\n\r\n\r\n\r\n.translucent-box[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  background: #0000006e;\r\n  border-radius: 5px;\r\n  overflow: auto;\r\n  color: white;\r\n  padding: 20px;\r\n}\r\n\r\n.save[_ngcontent-%COMP%] {\r\n  margin-top: 25px !important;\r\n  margin-bottom: 20px !important;\r\n}\r\n\r\n\r\n\r\n.card-body[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  width: 100%;\r\n}\r\n\r\n.card-deck[_ngcontent-%COMP%] {\r\n  background: rgba(0, 0, 0, 0.8);\r\n}\r\n\r\n\r\n\r\n.content[_ngcontent-%COMP%] {\r\n  font-weight: bolder;\r\n  font-size: 15px;\r\n  color: white;\r\n}\r\n\r\n.btn[_ngcontent-%COMP%] {\r\n  margin: 10px;\r\n}\r\n\r\n.translucent-box3[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  background: #0000006e;\r\n  border-radius: 5px;\r\n  overflow: auto;\r\n  color: white;\r\n  padding: 20px;\r\n}\r\n\r\n.scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\r\n  width: 12px;\r\n}\r\n\r\n.scroll[_ngcontent-%COMP%]::-webkit-scrollbar-track {\r\n  background-color: rgba(0, 0, 0, 0.6);\r\n}\r\n\r\n.scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\r\n  background-color: rgb(217, 171, 236);\r\n  border-radius: 50px;\r\n}\r\n\r\n\r\n\r\n.footerAbs[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n}\r\n\r\n\r\n\r\n@media only screen and (max-width: 600px) {\r\n  .blurred-box-1[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    width: 90%;\r\n    height: 250px;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 10px;\r\n    margin: auto;\r\n    margin-top:20px;\r\n    font-size: small;\r\n    backdrop-filter: blur(4px);\r\n  }\r\n\r\n  .planet[_ngcontent-%COMP%] {\r\n    background: url('planet.png') no-repeat;\r\n    z-index: 2;\r\n    background-size: cover;\r\n    position: absolute;\r\n    width: 200%;\r\n    height: 145%;\r\n    left: -87%;\r\n    top: -20%;\r\n  }\r\n\r\n  .surface[_ngcontent-%COMP%] {\r\n    background: url('surface.png') no-repeat;\r\n    z-index: 3;\r\n    background-size: cover;\r\n    width: 100%;\r\n    height: 100%;\r\n    position: relative;\r\n  }\r\n\r\n  \r\n  .opaque-box[_ngcontent-%COMP%] {\r\n    background-image: linear-gradient(to bottom, #030305 90%, transparent);\r\n    z-index: 10;\r\n    position: relative;\r\n    height: 450px;\r\n  }\r\n\r\n  \r\n  .text[_ngcontent-%COMP%] {\r\n    background: rgba(0, 0, 0, 0.8);\r\n    border-radius: 10px;\r\n    font-size: small;\r\n    height: 100%;\r\n    width: 100%;\r\n    padding: 5px;\r\n    left: 0;\r\n    top: 0;\r\n\r\n  }\r\n\r\n  img.carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100%;\r\n    margin-top: 20px;\r\n    border-radius: 10px\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%] {\r\n    background-color: transparent !important;\r\n    border-style: none;\r\n    color: #9007af !important;\r\n    font-size: small;\r\n    margin-top: 100px !important;\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%]:hover {\r\n    color: #cb97d7 !important;\r\n    font-size: 10px !important;\r\n  }\r\n\r\n  \r\n  .btn[_ngcontent-%COMP%] {\r\n    background-color: rgba(0, 0, 0, 0.7) !important;\r\n    border-radius: 10px !important;\r\n    margin: 5px;\r\n  }\r\n\r\n  \r\n  .planet1[_ngcontent-%COMP%] {\r\n    background: url('planet1.png') no-repeat;\r\n    position: relative;\r\n    height: 130px;\r\n    width: 130px;\r\n    background-size: contain;\r\n    margin-left: 10%;\r\n    z-index: -1;\r\n    top: 70%;\r\n  }\r\n\r\n  .planet2[_ngcontent-%COMP%] {\r\n    background: url('planet2.png') no-repeat;\r\n    position: relative;\r\n    height: 100px;\r\n    width: 100px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -2%;\r\n    top: 120%;\r\n  }\r\n\r\n  .planet3[_ngcontent-%COMP%] {\r\n    background: url('planet3.png') no-repeat;\r\n    position: relative;\r\n    height: 200px;\r\n    width: 200px;\r\n    background-size: contain;\r\n    margin-left: 1%;\r\n    top: 150%;\r\n    z-index: -2;\r\n  }\r\n\r\n  .planet4[_ngcontent-%COMP%] {\r\n    background: url('planet4.png') no-repeat;\r\n    position: relative;\r\n    height: 50px;\r\n    width: 50px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -5%;\r\n    z-index: 4;\r\n  }\r\n\r\n\r\n  \r\n  .translucent-box2[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    width: 100%;\r\n  }\r\n\r\n\r\n  \r\n  .card[_ngcontent-%COMP%] {\r\n    height: 200px;\r\n    margin-top: 10px;\r\n    padding: 25px;\r\n    background: rgba(0, 0, 0, 0.3) !important;\r\n    color: white !important;\r\n    max-width: 100%;\r\n    width: 100%;\r\n  }\r\n\r\n  \r\n  footer[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    width: 100%;\r\n    color: white;\r\n    border-top: 2px solid #82425c;\r\n    margin-top: 20px;\r\n    background-color: #0000006e;\r\n    font-size: small;\r\n  }\r\n\r\n  img.ang[_ngcontent-%COMP%] {\r\n    width: 20px;\r\n    margin: 0;\r\n  }\r\n\r\n  \r\n  .fa[_ngcontent-%COMP%]:hover {\r\n    \r\n    box-shadow: inset 0px 1px 18px 0px #ffffff;\r\n  }\r\n\r\n  .fa[_ngcontent-%COMP%] {\r\n    padding: 10px;\r\n    border-radius: 50%;\r\n  }\r\n}\r\n\r\n\r\n\r\n@media only screen  and (min-width: 600px) {\r\n  .blurred-box-1[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    width: 50%;\r\n    height: 250px;\r\n    left: 25%;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    margin-top: 150px;\r\n    backdrop-filter: blur(4px);\r\n  }\r\n\r\n  .planet[_ngcontent-%COMP%] {\r\n    background: url('planet.png') no-repeat;\r\n    z-index: 2;\r\n    background-size: cover;\r\n    position: absolute;\r\n    width: 200%;\r\n    height: 145%;\r\n    left: -87%;\r\n    top: -20%;\r\n  }\r\n\r\n  .surface[_ngcontent-%COMP%] {\r\n    background: url('surface.png') no-repeat;\r\n    z-index: 3;\r\n    background-size: cover;\r\n    width: 100%;\r\n    height: 100%;\r\n    position: relative;\r\n  }\r\n\r\n  \r\n  .opaque-box[_ngcontent-%COMP%] {\r\n    background-image: linear-gradient(to bottom, #030305 90%, transparent);\r\n    z-index: 10;\r\n    position: relative;\r\n    height: 350px;\r\n  }\r\n\r\n  \r\n  .text[_ngcontent-%COMP%] {\r\n    background: rgba(0, 0, 0, 0.8);\r\n    border-radius: 10px;\r\n    font-size: small;\r\n    height: 100%;\r\n    width: 100%;\r\n    padding: 5px;\r\n    left: 0;\r\n    top: 0;\r\n\r\n  }\r\n\r\n  img.carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100%;\r\n    margin-top: 20px;\r\n    border-radius: 10px\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%] {\r\n    background-color: transparent !important;\r\n    border-style: none;\r\n    color: #9007af !important;\r\n    font-size: small;\r\n    margin-top: 80px !important;\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%]:hover {\r\n    color: #cb97d7 !important;\r\n    font-size: 10px !important;\r\n  }\r\n\r\n  \r\n  .btn[_ngcontent-%COMP%] {\r\n    background-color: rgba(0, 0, 0, 0.7) !important;\r\n    border-radius: 10px !important;\r\n    margin: 5px;\r\n  }\r\n\r\n  \r\n  .planet1[_ngcontent-%COMP%] {\r\n    background: url('planet1.png') no-repeat;\r\n    position: relative;\r\n    height: 130px;\r\n    width: 130px;\r\n    background-size: contain;\r\n    margin-left: 10%;\r\n    z-index: -1;\r\n    top: 70%;\r\n  }\r\n\r\n  .planet2[_ngcontent-%COMP%] {\r\n    background: url('planet2.png') no-repeat;\r\n    position: relative;\r\n    height: 100px;\r\n    width: 100px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -2%;\r\n    top: 120%;\r\n  }\r\n\r\n  .planet3[_ngcontent-%COMP%] {\r\n    background: url('planet3.png') no-repeat;\r\n    position: relative;\r\n    height: 200px;\r\n    width: 200px;\r\n    background-size: contain;\r\n    margin-left: 1%;\r\n    top: 150%;\r\n    z-index: -2;\r\n  }\r\n\r\n  .planet4[_ngcontent-%COMP%] {\r\n    background: url('planet4.png') no-repeat;\r\n    position: relative;\r\n    height: 50px;\r\n    width: 50px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -5%;\r\n    z-index: 4;\r\n  }\r\n\r\n\r\n  \r\n  .translucent-box2[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    width: 100%;\r\n  }\r\n\r\n\r\n  \r\n  .card[_ngcontent-%COMP%] {\r\n    height: 200px;\r\n    margin-top: 10px;\r\n    padding: 25px;\r\n    background: rgba(0, 0, 0, 0.3) !important;\r\n    color: white !important;\r\n    max-width: 100%;\r\n    width: 100%;\r\n  }\r\n\r\n  \r\n  footer[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    width: 100%;\r\n    color: white;\r\n    border-top: 2px solid #82425c;\r\n    margin-top: 20px;\r\n    background-color: #0000006e;\r\n    font-size: small;\r\n  }\r\n\r\n  img.ang[_ngcontent-%COMP%] {\r\n    width: 20px;\r\n    margin: 0;\r\n  }\r\n\r\n  \r\n  .fa[_ngcontent-%COMP%]:hover {\r\n    \r\n    box-shadow: inset 0px 1px 18px 0px #ffffff;\r\n  }\r\n\r\n  .fa[_ngcontent-%COMP%] {\r\n    padding: 10px;\r\n    border-radius: 50%;\r\n  }\r\n}\r\n\r\n\r\n\r\n@media only screen and (min-width: 768px) {\r\n  .blurred-box-1[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    width: 50%;\r\n    height: 250px;\r\n    left: 25%;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    margin-top: 150px;\r\n    backdrop-filter: blur(4px);\r\n  }\r\n\r\n  .planet[_ngcontent-%COMP%] {\r\n    background: url('planet.png') no-repeat;\r\n    z-index: 2;\r\n    background-size: cover;\r\n    position: absolute;\r\n    width: 200%;\r\n    height: 145%;\r\n    left: -87%;\r\n    top: -20%;\r\n  }\r\n\r\n  .surface[_ngcontent-%COMP%] {\r\n    background: url('surface.png') no-repeat;\r\n    z-index: 3;\r\n    background-size: cover;\r\n    width: 100%;\r\n    height: 100%;\r\n    position: relative;\r\n  }\r\n\r\n  \r\n  .opaque-box[_ngcontent-%COMP%] {\r\n    background-image: linear-gradient(to bottom, #030305 90%, transparent);\r\n    z-index: 10;\r\n    position: relative;\r\n    height: 350px;\r\n  }\r\n\r\n  \r\n  .text[_ngcontent-%COMP%] {\r\n    background: rgba(0, 0, 0, 0.8);\r\n    border-radius: 10px;\r\n    font-size: small;\r\n    height: 100%;\r\n    width: 100%;\r\n    padding: 5px;\r\n    left: 0;\r\n    top: 0;\r\n\r\n  }\r\n\r\n  img.carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100%;\r\n    margin-top: 20px;\r\n    border-radius: 10px\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%] {\r\n    background-color: transparent !important;\r\n    border-style: none;\r\n    color: #9007af !important;\r\n    font-size: small;\r\n    margin-top: 80px !important;\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%]:hover {\r\n    color: #cb97d7 !important;\r\n    font-size: 10px !important;\r\n  }\r\n\r\n  \r\n  .btn[_ngcontent-%COMP%] {\r\n    background-color: rgba(0, 0, 0, 0.7) !important;\r\n    border-radius: 10px !important;\r\n    margin: 5px;\r\n  }\r\n\r\n  \r\n  .planet1[_ngcontent-%COMP%] {\r\n    background: url('planet1.png') no-repeat;\r\n    position: relative;\r\n    height: 130px;\r\n    width: 130px;\r\n    background-size: contain;\r\n    margin-left: 10%;\r\n    z-index: -1;\r\n    top: 70%;\r\n  }\r\n\r\n  .planet2[_ngcontent-%COMP%] {\r\n    background: url('planet2.png') no-repeat;\r\n    position: relative;\r\n    height: 100px;\r\n    width: 100px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -2%;\r\n    top: 120%;\r\n  }\r\n\r\n  .planet3[_ngcontent-%COMP%] {\r\n    background: url('planet3.png') no-repeat;\r\n    position: relative;\r\n    height: 200px;\r\n    width: 200px;\r\n    background-size: contain;\r\n    margin-left: 1%;\r\n    top: 150%;\r\n    z-index: -2;\r\n  }\r\n\r\n  .planet4[_ngcontent-%COMP%] {\r\n    background: url('planet4.png') no-repeat;\r\n    position: relative;\r\n    height: 50px;\r\n    width: 50px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -5%;\r\n    z-index: 4;\r\n  }\r\n\r\n\r\n  \r\n  .translucent-box2[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    width: 100%;\r\n  }\r\n\r\n\r\n  \r\n  .card[_ngcontent-%COMP%] {\r\n    height: 200px;\r\n    margin-top: 10px;\r\n    padding: 25px;\r\n    background: rgba(0, 0, 0, 0.3) !important;\r\n    color: white !important;\r\n    max-width: 100%;\r\n    width: 100%;\r\n  }\r\n\r\n  \r\n  footer[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    width: 100%;\r\n    color: white;\r\n    border-top: 2px solid #82425c;\r\n    margin-top: 20px;\r\n    background-color: #0000006e;\r\n    font-size: small;\r\n  }\r\n\r\n  img.ang[_ngcontent-%COMP%] {\r\n    width: 20px;\r\n    margin: 0;\r\n  }\r\n\r\n  \r\n  .fa[_ngcontent-%COMP%]:hover {\r\n    \r\n    box-shadow: inset 0px 1px 18px 0px #ffffff;\r\n  }\r\n\r\n  .fa[_ngcontent-%COMP%] {\r\n    padding: 10px;\r\n    border-radius: 50%;\r\n  }\r\n}\r\n\r\n\r\n\r\n\r\n\r\n@media only screen and (min-width: 1200px) and  (min-width: 992px) {\r\n\r\n  \r\n  .parallax[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100%;\r\n    position: fixed;\r\n    top: 0;\r\n    left: 0;\r\n    background: rgba(0, 0, 0, 0.3) no-repeat fixed center;\r\n    background-size: cover;\r\n  }\r\n\r\n  .universe[_ngcontent-%COMP%] {\r\n    background: url('universe.png') no-repeat;\r\n    background-size: cover;\r\n    z-index: 1;\r\n    position: absolute;\r\n    width: 100%;\r\n    height: 100%;\r\n  }\r\n\r\n  .planet[_ngcontent-%COMP%] {\r\n    background: url('planet.png') no-repeat;\r\n    z-index: 2;\r\n    background-size: cover;\r\n    position: absolute;\r\n    width: 120%;\r\n    height: 120%;\r\n    left: -25%;\r\n    top: -10%;\r\n  }\r\n\r\n  .surface[_ngcontent-%COMP%] {\r\n    background: url('surface.png') no-repeat;\r\n    z-index: 3;\r\n    background-size: cover;\r\n    width: 100%;\r\n    height: 100%;\r\n    position: relative;\r\n  }\r\n\r\n  \r\n  .blurred-box-1[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    width: 50%;\r\n    height: 250px;\r\n    left: 25%;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    margin-top: 150px;\r\n    backdrop-filter: blur(4px);\r\n  }\r\n\r\n  \r\n  .surfaceTop[_ngcontent-%COMP%] {\r\n    position: sticky;\r\n    z-index: 4;\r\n  }\r\n\r\n  .parallaxSurface[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n  }\r\n\r\n  .opaque-box[_ngcontent-%COMP%] {\r\n    background-image: linear-gradient(to bottom, #030305, #040407, transparent);\r\n    z-index: 10;\r\n    position: relative;\r\n    height: 750px;\r\n  }\r\n\r\n  \r\n  .text[_ngcontent-%COMP%] {\r\n    background: rgba(0, 0, 0, 0.8);\r\n    margin-bottom: 80px;\r\n    border-radius: 10px;\r\n    z-index: 7;\r\n    font-size: large;\r\n  }\r\n\r\n  .description[_ngcontent-%COMP%] {\r\n    margin-top: 50px;\r\n  }\r\n\r\n  img.carousel[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    height: 100%;\r\n    border-radius: 10px;\r\n    z-index: 6;\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%] {\r\n    background-color: rgba(0, 0, 0, 0.7) !important;\r\n    border-radius: 10px !important;\r\n    color: #9007af !important;\r\n    margin-top: 180px !important;\r\n    font-size: 38px !important;\r\n  }\r\n\r\n  .btnCar[_ngcontent-%COMP%]:hover {\r\n    color: #cb97d7 !important;\r\n    font-size: 40px !important;\r\n  }\r\n\r\n  .btn[_ngcontent-%COMP%] {\r\n    background-color: rgba(0, 0, 0, 0.7) !important;\r\n    border-radius: 10px !important;\r\n    margin: 5px;\r\n  }\r\n\r\n  \r\n  .planet1[_ngcontent-%COMP%] {\r\n    background: url('planet1.png') no-repeat;\r\n    position: relative;\r\n    height: 120px;\r\n    width: 120px;\r\n    background-size: contain;\r\n    margin-left: 10%;\r\n    z-index: 8;\r\n    top: 30%;\r\n  }\r\n\r\n  .planet2[_ngcontent-%COMP%] {\r\n    background: url('planet2.png') no-repeat;\r\n    position: relative;\r\n    height: 150px;\r\n    width: 150px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -2%;\r\n    top: 100%;\r\n    z-index: 9;\r\n  }\r\n\r\n  .planet3[_ngcontent-%COMP%] {\r\n    background: url('planet3.png') no-repeat;\r\n    position: relative;\r\n    height: 300px;\r\n    width: 300px;\r\n    background-size: contain;\r\n    margin-left: 5%;\r\n    top: 150%;\r\n    z-index: 9;\r\n  }\r\n\r\n  .planet4[_ngcontent-%COMP%] {\r\n    background: url('planet4.png') no-repeat;\r\n    position: relative;\r\n    height: 50px;\r\n    width: 50px;\r\n    background-size: contain;\r\n    float: right;\r\n    left: -5%;\r\n    z-index: 10;\r\n  }\r\n\r\n  .planet5[_ngcontent-%COMP%] {\r\n    background: url('planet4.png') no-repeat;\r\n    position: relative;\r\n    height: 200px;\r\n    width: 200px;\r\n    background-size: contain;\r\n    left: -5%;\r\n    z-index: 11;\r\n    top: -10%;\r\n  }\r\n\r\n  \r\n  .form-box[_ngcontent-%COMP%] {\r\n    position: relative;\r\n  }\r\n\r\n  .translucent-box2[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    color: white;\r\n    padding: 20px;\r\n    width: 100%;\r\n    top: -50%;\r\n  }\r\n\r\n  \r\n  .translucent-box[_ngcontent-%COMP%] {\r\n    position: relative;\r\n    background: #0000006e;\r\n    border-radius: 5px;\r\n    overflow: auto;\r\n    color: white;\r\n    padding: 20px;\r\n  }\r\n\r\n  .save[_ngcontent-%COMP%] {\r\n    margin-top: 25px !important;\r\n    margin-bottom: 20px !important;\r\n  }\r\n\r\n  \r\n  .group[_ngcontent-%COMP%] {\r\n    margin-left: 8% !important;\r\n  }\r\n\r\n  .card[_ngcontent-%COMP%] {\r\n    height: 200px;\r\n    margin-top: 10px;\r\n    padding: 25px;\r\n    background: rgba(0, 0, 0, 0.3) !important;\r\n    color: white !important;\r\n    max-width: 80%;\r\n    width: 380px;\r\n  }\r\n\r\n\r\n  \r\n  footer[_ngcontent-%COMP%] {\r\n    position: absolute;\r\n    width: 100%;\r\n    height: 200px;\r\n    max-height: 100%;\r\n    color: white;\r\n    border-top: 2px solid #82425c;\r\n    margin-top: 20px;\r\n    background-color: #0000006e;\r\n  }\r\n\r\n  img.ang[_ngcontent-%COMP%] {\r\n    width: 40px;\r\n    margin: 0;\r\n  }\r\n\r\n  .footerAbs[_ngcontent-%COMP%] {\r\n    margin-top: 20px;\r\n  }\r\n\r\n  \r\n  .fa[_ngcontent-%COMP%]:hover {\r\n    \r\n    box-shadow: inset 0px 1px 18px 0px #ffffff;\r\n  }\r\n\r\n  .fa[_ngcontent-%COMP%] {\r\n    padding: 10px;\r\n    border-radius: 50%;\r\n  }\r\n}\n/*# sourceMappingURL=data:application/json;base64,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QUN6Qyx1QkFBdUI7SUFDdkIsY0FBYztJQUNkLFlBQVk7RUFDZDs7O0VBR0EsV0FBVztFQUNYO0lBQ0Usa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCxhQUFhO0lBQ2IsZ0JBQWdCO0lBQ2hCLFlBQVk7SUFDWiw2QkFBNkI7SUFDN0IsZ0JBQWdCO0lBQ2hCLDJCQUEyQjtFQUM3Qjs7RUFFQTtJQUNFLFdBQVc7SUFDWCxTQUFTO0VBQ1g7O0VBRUE7SUFDRSxnQkFBZ0I7RUFDbEI7O0VBRUEsaUJBQWlCO0VBQ2pCO0lBQ0Usd0NBQXdDO0lBQ3hDLDBDQUEwQztFQUM1Qzs7RUFFQTtJQUNFLGFBQWE7SUFDYixrQkFBa0I7RUFDcEI7QUFDRiIsImZpbGUiOiJhcHAuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbImJvZHkge1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC44KTtcclxuICB0b3A6IDA7XHJcbiAgbGVmdDogMDtcclxuICBtYXgtd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi5ibHVycmVkLWJveC0xIHtcclxuICBoZWlnaHQ6IGF1dG8gIWltcG9ydGFudDtcclxuICBtaW4taGVpZ2h0OiAyNTBweDtcclxuICBvdmVyZmxvdzogdmlzaWJsZSAhaW1wb3J0YW50O1xyXG4gIHotaW5kZXg6IDIwO1xyXG59XHJcblxyXG4ubXlJbWcge1xyXG4gIHBhZGRpbmc6IDA7XHJcbiAgYm9yZGVyOiAwO1xyXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xyXG4gIGNvbG9yOiAjZjVhOGVhO1xyXG4gIGZvbnQ6IGluaGVyaXQ7XHJcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG59XHJcblxyXG4ubXlJbWc6Zm9jdXMtdmlzaWJsZSB7IG91dGxpbmU6IDJweCBzb2xpZCAjZjVhOGVhOyBvdXRsaW5lLW9mZnNldDogM3B4OyB9XHJcbi5wcm9maWxlLXBob3RvIHtcclxuICBkaXNwbGF5OiBub25lO1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICB0b3A6IGNhbGMoMTAwJSArIDhweCk7XHJcbiAgbGVmdDogNTAlO1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcclxuICB3aWR0aDogbWluKDYwMHB4LCA5MHZ3KTtcclxuICB6LWluZGV4OiAzMDtcclxuICBwb2ludGVyLWV2ZW50czogbm9uZTtcclxufVxyXG4ucHJvZmlsZS1waG90byBpbWcgeyBkaXNwbGF5OiBibG9jazsgd2lkdGg6IDEwMCU7IG1heC1oZWlnaHQ6IDU1dmg7IG9iamVjdC1maXQ6IGNvbnRhaW47IH1cclxuLnByb2ZpbGUtcHJldmlldzpob3ZlciAucHJvZmlsZS1waG90byxcclxuLm15SW1nOmZvY3VzLXZpc2libGUgKyAucHJvZmlsZS1waG90byxcclxuLnByb2ZpbGUtcGhvdG8ucHJvZmlsZS1waG90by1vcGVuIHsgZGlzcGxheTogYmxvY2s7IH1cclxuXHJcbi5ib2R5QmFzaWMge1xyXG4gIGJhY2tncm91bmQ6IHJnYigxMSAyNiA0Nik7XHJcbiAgbWF4LXdpZHRoOiAxMDAlO1xyXG4gIG1heC1oZWlnaHQ6IDEwMCU7XHJcbn1cclxuXHJcbi8qIHBhcmFsbGF4IC0gYmFja2dyb3VuZCAqL1xyXG4ucGFyYWxsYXgge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIGhlaWdodDogMTAwJTtcclxuICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgdG9wOiAwO1xyXG4gIGxlZnQ6IDA7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjMpIG5vLXJlcGVhdCBmaXhlZCBjZW50ZXI7XHJcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxufVxyXG5cclxuLnVuaXZlcnNlIHtcclxuICBiYWNrZ3JvdW5kOiB1cmwoJy4uL2Fzc2V0cy91bml2ZXJzZS5wbmcnKSBuby1yZXBlYXQ7XHJcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICB6LWluZGV4OiAxO1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICB3aWR0aDogMTAwJTtcclxuICBoZWlnaHQ6IDEwMCU7XHJcbn1cclxuXHJcbi8qIG1haW4gZGl2IC0gcGFyYWxsYXggc3VyZmFjZSAqL1xyXG4uc3VyZmFjZVRvcCB7XHJcbiAgcG9zaXRpb246IHN0aWNreTtcclxuICB6LWluZGV4OiA0O1xyXG59XHJcblxyXG4ucGFyYWxsYXhTdXJmYWNlIHtcclxuICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLyogY2Fyb3VzZWwgKi9cclxuLmhlYWRlciB7XHJcbiAgY29sb3I6ICM5Yzg2OTY7XHJcbiAgbWFyZ2luLWJvdHRvbTogNnJlbTtcclxufVxyXG5cclxuLyogbGlua3MgY2Fyb3VzZWwgKi9cclxuYSB7XHJcbiAgY29sb3I6ICM5MDA3YWYgIWltcG9ydGFudDtcclxuICBmb250LXdlaWdodDogYm9sZCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG5hOmhvdmVyIHtcclxuICBjb2xvcjogI2NiOTdkNyAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4vKiBmb3JtIC0gaGVhZGVyICovXHJcbi5mb3JtLWJveCB7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG59XHJcblxyXG5cclxuLyogZm9ybSAtIGFkZCByZXZpZXcgKi9cclxuLnRyYW5zbHVjZW50LWJveCB7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbiAgb3ZlcmZsb3c6IGF1dG87XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIHBhZGRpbmc6IDIwcHg7XHJcbn1cclxuXHJcbi5zYXZlIHtcclxuICBtYXJnaW4tdG9wOiAyNXB4ICFpbXBvcnRhbnQ7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweCAhaW1wb3J0YW50O1xyXG59XHJcblxyXG4vKiBmb3JtIC0gY2FyZHMgKi9cclxuLmNhcmQtYm9keSB7XHJcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4uY2FyZC1kZWNrIHtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDAuOCk7XHJcbn1cclxuXHJcbi8qIGZvcm0gLSBjYXJkcyAqL1xyXG5cclxuLmNvbnRlbnQge1xyXG4gIGZvbnQtd2VpZ2h0OiBib2xkZXI7XHJcbiAgZm9udC1zaXplOiAxNXB4O1xyXG4gIGNvbG9yOiB3aGl0ZTtcclxufVxyXG5cclxuLmJ0biB7XHJcbiAgbWFyZ2luOiAxMHB4O1xyXG59XHJcblxyXG4udHJhbnNsdWNlbnQtYm94MyB7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbiAgb3ZlcmZsb3c6IGF1dG87XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIHBhZGRpbmc6IDIwcHg7XHJcbn1cclxuXHJcbi5zY3JvbGw6Oi13ZWJraXQtc2Nyb2xsYmFyIHtcclxuICB3aWR0aDogMTJweDtcclxufVxyXG5cclxuLnNjcm9sbDo6LXdlYmtpdC1zY3JvbGxiYXItdHJhY2sge1xyXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC42KTtcclxufVxyXG5cclxuLnNjcm9sbDo6LXdlYmtpdC1zY3JvbGxiYXItdGh1bWIge1xyXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYigyMTcsIDE3MSwgMjM2KTtcclxuICBib3JkZXItcmFkaXVzOiA1MHB4O1xyXG59XHJcblxyXG4vKiBmb290ZXIgKi9cclxuXHJcbi5mb290ZXJBYnMge1xyXG4gIG1hcmdpbi10b3A6IDIwcHg7XHJcbn1cclxuXHJcblxyXG4vKiAgICAgICAgICAgICAgICAgICAgICAgICAgIEV4dHJhIHNtYWxsIGRldmljZXMgKHBob25lcywgNjAwcHggYW5kIGRvd24pICAgICAgICAgICAgICAgICAgKi9cclxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA2MDBweCkge1xyXG4gIC5ibHVycmVkLWJveC0xIHtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICBoZWlnaHQ6IDI1MHB4O1xyXG4gICAgYmFja2dyb3VuZDogIzAwMDAwMDZlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNXB4O1xyXG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICBtYXJnaW46IGF1dG87XHJcbiAgICBtYXJnaW4tdG9wOjIwcHg7XHJcbiAgICBmb250LXNpemU6IHNtYWxsO1xyXG4gICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDRweCk7XHJcbiAgfVxyXG5cclxuICAucGxhbmV0IHtcclxuICAgIGJhY2tncm91bmQ6IHVybCgnLi4vYXNzZXRzL3BsYW5ldC5wbmcnKSBuby1yZXBlYXQ7XHJcbiAgICB6LWluZGV4OiAyO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHdpZHRoOiAyMDAlO1xyXG4gICAgaGVpZ2h0OiAxNDUlO1xyXG4gICAgbGVmdDogLTg3JTtcclxuICAgIHRvcDogLTIwJTtcclxuICB9XHJcblxyXG4gIC5zdXJmYWNlIHtcclxuICAgIGJhY2tncm91bmQ6IHVybCgnLi4vYXNzZXRzL3N1cmZhY2UucG5nJykgbm8tcmVwZWF0O1xyXG4gICAgei1pbmRleDogMztcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogMTAwJTtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICB9XHJcblxyXG4gIC8qIG1haW4gZGl2IC0gcGFyYWxsYXggc3VyZmFjZSAqL1xyXG4gIC5vcGFxdWUtYm94IHtcclxuICAgIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byBib3R0b20sICMwMzAzMDUgOTAlLCB0cmFuc3BhcmVudCk7XHJcbiAgICB6LWluZGV4OiAxMDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogNDUwcHg7XHJcbiAgfVxyXG5cclxuICAvKiBjYXJvdXNlbCAqL1xyXG4gIC50ZXh0IHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC44KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICBmb250LXNpemU6IHNtYWxsO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBwYWRkaW5nOiA1cHg7XHJcbiAgICBsZWZ0OiAwO1xyXG4gICAgdG9wOiAwO1xyXG5cclxuICB9XHJcblxyXG4gIGltZy5jYXJvdXNlbCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogMTAwJTtcclxuICAgIG1hcmdpbi10b3A6IDIwcHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4XHJcbiAgfVxyXG5cclxuICAuYnRuQ2FyIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50ICFpbXBvcnRhbnQ7XHJcbiAgICBib3JkZXItc3R5bGU6IG5vbmU7XHJcbiAgICBjb2xvcjogIzkwMDdhZiAhaW1wb3J0YW50O1xyXG4gICAgZm9udC1zaXplOiBzbWFsbDtcclxuICAgIG1hcmdpbi10b3A6IDEwMHB4ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG5cclxuICAuYnRuQ2FyOmhvdmVyIHtcclxuICAgIGNvbG9yOiAjY2I5N2Q3ICFpbXBvcnRhbnQ7XHJcbiAgICBmb250LXNpemU6IDEwcHggIWltcG9ydGFudDtcclxuICB9XHJcblxyXG4gIC8qIGxpbmtzIGNhcm91c2VsICovXHJcbiAgLmJ0biB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuNykgIWltcG9ydGFudDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHggIWltcG9ydGFudDtcclxuICAgIG1hcmdpbjogNXB4O1xyXG4gIH1cclxuXHJcbiAgLyogZmxvYXRpbmcgcGxhbmV0cyAtIHBhcmFsbGF4ICovXHJcbiAgLnBsYW5ldDEge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiLi4vYXNzZXRzL3BsYW5ldDEucG5nXCIpIG5vLXJlcGVhdDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogMTMwcHg7XHJcbiAgICB3aWR0aDogMTMwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBtYXJnaW4tbGVmdDogMTAlO1xyXG4gICAgei1pbmRleDogLTE7XHJcbiAgICB0b3A6IDcwJTtcclxuICB9XHJcblxyXG4gIC5wbGFuZXQyIHtcclxuICAgIGJhY2tncm91bmQ6IHVybChcIi4uL2Fzc2V0cy9wbGFuZXQyLnBuZ1wiKSBuby1yZXBlYXQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBoZWlnaHQ6IDEwMHB4O1xyXG4gICAgd2lkdGg6IDEwMHB4O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG4gICAgZmxvYXQ6IHJpZ2h0O1xyXG4gICAgbGVmdDogLTIlO1xyXG4gICAgdG9wOiAxMjAlO1xyXG4gIH1cclxuXHJcbiAgLnBsYW5ldDMge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiLi4vYXNzZXRzL3BsYW5ldDMucG5nXCIpIG5vLXJlcGVhdDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogMjAwcHg7XHJcbiAgICB3aWR0aDogMjAwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBtYXJnaW4tbGVmdDogMSU7XHJcbiAgICB0b3A6IDE1MCU7XHJcbiAgICB6LWluZGV4OiAtMjtcclxuICB9XHJcblxyXG4gIC5wbGFuZXQ0IHtcclxuICAgIGJhY2tncm91bmQ6IHVybChcIi4uL2Fzc2V0cy9wbGFuZXQ0LnBuZ1wiKSBuby1yZXBlYXQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBoZWlnaHQ6IDUwcHg7XHJcbiAgICB3aWR0aDogNTBweDtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY29udGFpbjtcclxuICAgIGZsb2F0OiByaWdodDtcclxuICAgIGxlZnQ6IC01JTtcclxuICAgIHotaW5kZXg6IDQ7XHJcbiAgfVxyXG5cclxuXHJcbiAgLyogZm9ybSAtIGhlYWRlciAqL1xyXG4gIC50cmFuc2x1Y2VudC1ib3gyIHtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgfVxyXG5cclxuXHJcbiAgLyogZm9ybSAtIGNhcmRzICovXHJcbiAgLmNhcmQge1xyXG4gICAgaGVpZ2h0OiAyMDBweDtcclxuICAgIG1hcmdpbi10b3A6IDEwcHg7XHJcbiAgICBwYWRkaW5nOiAyNXB4O1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjMpICFpbXBvcnRhbnQ7XHJcbiAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gIH1cclxuXHJcbiAgLyogZm9vdGVyICovXHJcbiAgZm9vdGVyIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgYm9yZGVyLXRvcDogMnB4IHNvbGlkICM4MjQyNWM7XHJcbiAgICBtYXJnaW4tdG9wOiAyMHB4O1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzAwMDAwMDZlO1xyXG4gICAgZm9udC1zaXplOiBzbWFsbDtcclxuICB9XHJcblxyXG4gIGltZy5hbmcge1xyXG4gICAgd2lkdGg6IDIwcHg7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgfVxyXG5cclxuICAvKiBzb2NpYWwgbWVkaWEgKi9cclxuICAuZmE6aG92ZXIge1xyXG4gICAgLyogYm94LXNoYWRvdzogMHB4IDFweCA4cHggMHB4ICNmZmZmZmY7Ki9cclxuICAgIGJveC1zaGFkb3c6IGluc2V0IDBweCAxcHggMThweCAwcHggI2ZmZmZmZjtcclxuICB9XHJcblxyXG4gIC5mYSB7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIH1cclxufVxyXG5cclxuLyogICAgICAgICAgICAgICAgICAgICAgU21hbGwgZGV2aWNlcyAocG9ydHJhaXQgdGFibGV0cyBhbmQgbGFyZ2UgcGhvbmVzLCA2MDBweCBhbmQgdXApICAgICAgICAgICAgICAgICAgICAgKi9cclxuQG1lZGlhIG9ubHkgc2NyZWVuICBhbmQgKG1pbi13aWR0aDogNjAwcHgpIHtcclxuICAuYmx1cnJlZC1ib3gtMSB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiAyNTBweDtcclxuICAgIGxlZnQ6IDI1JTtcclxuICAgIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgbWFyZ2luLXRvcDogMTUwcHg7XHJcbiAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoNHB4KTtcclxuICB9XHJcblxyXG4gIC5wbGFuZXQge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKCcuLi9hc3NldHMvcGxhbmV0LnBuZycpIG5vLXJlcGVhdDtcclxuICAgIHotaW5kZXg6IDI7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgd2lkdGg6IDIwMCU7XHJcbiAgICBoZWlnaHQ6IDE0NSU7XHJcbiAgICBsZWZ0OiAtODclO1xyXG4gICAgdG9wOiAtMjAlO1xyXG4gIH1cclxuXHJcbiAgLnN1cmZhY2Uge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKCcuLi9hc3NldHMvc3VyZmFjZS5wbmcnKSBuby1yZXBlYXQ7XHJcbiAgICB6LWluZGV4OiAzO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIH1cclxuXHJcbiAgLyogbWFpbiBkaXYgLSBwYXJhbGxheCBzdXJmYWNlICovXHJcbiAgLm9wYXF1ZS1ib3gge1xyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgIzAzMDMwNSA5MCUsIHRyYW5zcGFyZW50KTtcclxuICAgIHotaW5kZXg6IDEwO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiAzNTBweDtcclxuICB9XHJcblxyXG4gIC8qIGNhcm91c2VsICovXHJcbiAgLnRleHQge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjgpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgIGZvbnQtc2l6ZTogc21hbGw7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIHBhZGRpbmc6IDVweDtcclxuICAgIGxlZnQ6IDA7XHJcbiAgICB0b3A6IDA7XHJcblxyXG4gIH1cclxuXHJcbiAgaW1nLmNhcm91c2VsIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHhcclxuICB9XHJcblxyXG4gIC5idG5DYXIge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQgIWltcG9ydGFudDtcclxuICAgIGJvcmRlci1zdHlsZTogbm9uZTtcclxuICAgIGNvbG9yOiAjOTAwN2FmICFpbXBvcnRhbnQ7XHJcbiAgICBmb250LXNpemU6IHNtYWxsO1xyXG4gICAgbWFyZ2luLXRvcDogODBweCAhaW1wb3J0YW50O1xyXG4gIH1cclxuXHJcbiAgLmJ0bkNhcjpob3ZlciB7XHJcbiAgICBjb2xvcjogI2NiOTdkNyAhaW1wb3J0YW50O1xyXG4gICAgZm9udC1zaXplOiAxMHB4ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG5cclxuICAvKiBsaW5rcyBjYXJvdXNlbCAqL1xyXG4gIC5idG4ge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjcpICFpbXBvcnRhbnQ7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4ICFpbXBvcnRhbnQ7XHJcbiAgICBtYXJnaW46IDVweDtcclxuICB9XHJcblxyXG4gIC8qIGZsb2F0aW5nIHBsYW5ldHMgLSBwYXJhbGxheCAqL1xyXG4gIC5wbGFuZXQxIHtcclxuICAgIGJhY2tncm91bmQ6IHVybChcIi4uL2Fzc2V0cy9wbGFuZXQxLnBuZ1wiKSBuby1yZXBlYXQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBoZWlnaHQ6IDEzMHB4O1xyXG4gICAgd2lkdGg6IDEzMHB4O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDEwJTtcclxuICAgIHotaW5kZXg6IC0xO1xyXG4gICAgdG9wOiA3MCU7XHJcbiAgfVxyXG5cclxuICAucGxhbmV0MiB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIuLi9hc3NldHMvcGxhbmV0Mi5wbmdcIikgbm8tcmVwZWF0O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiAxMDBweDtcclxuICAgIHdpZHRoOiAxMDBweDtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY29udGFpbjtcclxuICAgIGZsb2F0OiByaWdodDtcclxuICAgIGxlZnQ6IC0yJTtcclxuICAgIHRvcDogMTIwJTtcclxuICB9XHJcblxyXG4gIC5wbGFuZXQzIHtcclxuICAgIGJhY2tncm91bmQ6IHVybChcIi4uL2Fzc2V0cy9wbGFuZXQzLnBuZ1wiKSBuby1yZXBlYXQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBoZWlnaHQ6IDIwMHB4O1xyXG4gICAgd2lkdGg6IDIwMHB4O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDElO1xyXG4gICAgdG9wOiAxNTAlO1xyXG4gICAgei1pbmRleDogLTI7XHJcbiAgfVxyXG5cclxuICAucGxhbmV0NCB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIuLi9hc3NldHMvcGxhbmV0NC5wbmdcIikgbm8tcmVwZWF0O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiA1MHB4O1xyXG4gICAgd2lkdGg6IDUwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBmbG9hdDogcmlnaHQ7XHJcbiAgICBsZWZ0OiAtNSU7XHJcbiAgICB6LWluZGV4OiA0O1xyXG4gIH1cclxuXHJcblxyXG4gIC8qIGZvcm0gLSBoZWFkZXIgKi9cclxuICAudHJhbnNsdWNlbnQtYm94MiB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBiYWNrZ3JvdW5kOiAjMDAwMDAwNmU7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gIH1cclxuXHJcblxyXG4gIC8qIGZvcm0gLSBjYXJkcyAqL1xyXG4gIC5jYXJkIHtcclxuICAgIGhlaWdodDogMjAwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAxMHB4O1xyXG4gICAgcGFkZGluZzogMjVweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC4zKSAhaW1wb3J0YW50O1xyXG4gICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgICBtYXgtd2lkdGg6IDEwMCU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICB9XHJcblxyXG4gIC8qIGZvb3RlciAqL1xyXG4gIGZvb3RlciB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci10b3A6IDJweCBzb2xpZCAjODI0MjVjO1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMwMDAwMDA2ZTtcclxuICAgIGZvbnQtc2l6ZTogc21hbGw7XHJcbiAgfVxyXG5cclxuICBpbWcuYW5nIHtcclxuICAgIHdpZHRoOiAyMHB4O1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gIH1cclxuXHJcbiAgLyogc29jaWFsIG1lZGlhICovXHJcbiAgLmZhOmhvdmVyIHtcclxuICAgIC8qIGJveC1zaGFkb3c6IDBweCAxcHggOHB4IDBweCAjZmZmZmZmOyovXHJcbiAgICBib3gtc2hhZG93OiBpbnNldCAwcHggMXB4IDE4cHggMHB4ICNmZmZmZmY7XHJcbiAgfVxyXG5cclxuICAuZmEge1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICB9XHJcbn1cclxuICAvKiAgICAgICAgICAgICAgICAgICAgICBNZWRpdW0gZGV2aWNlcyAobGFuZHNjYXBlIHRhYmxldHMsIDc2OHB4IGFuZCB1cCkgICAgICAgICAgICAgICAgICovXHJcbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY4cHgpIHtcclxuICAuYmx1cnJlZC1ib3gtMSB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiAyNTBweDtcclxuICAgIGxlZnQ6IDI1JTtcclxuICAgIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgbWFyZ2luLXRvcDogMTUwcHg7XHJcbiAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoNHB4KTtcclxuICB9XHJcblxyXG4gIC5wbGFuZXQge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKCcuLi9hc3NldHMvcGxhbmV0LnBuZycpIG5vLXJlcGVhdDtcclxuICAgIHotaW5kZXg6IDI7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgd2lkdGg6IDIwMCU7XHJcbiAgICBoZWlnaHQ6IDE0NSU7XHJcbiAgICBsZWZ0OiAtODclO1xyXG4gICAgdG9wOiAtMjAlO1xyXG4gIH1cclxuXHJcbiAgLnN1cmZhY2Uge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKCcuLi9hc3NldHMvc3VyZmFjZS5wbmcnKSBuby1yZXBlYXQ7XHJcbiAgICB6LWluZGV4OiAzO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIH1cclxuXHJcbiAgLyogbWFpbiBkaXYgLSBwYXJhbGxheCBzdXJmYWNlICovXHJcbiAgLm9wYXF1ZS1ib3gge1xyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgIzAzMDMwNSA5MCUsIHRyYW5zcGFyZW50KTtcclxuICAgIHotaW5kZXg6IDEwO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiAzNTBweDtcclxuICB9XHJcblxyXG4gIC8qIGNhcm91c2VsICovXHJcbiAgLnRleHQge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjgpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgIGZvbnQtc2l6ZTogc21hbGw7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIHBhZGRpbmc6IDVweDtcclxuICAgIGxlZnQ6IDA7XHJcbiAgICB0b3A6IDA7XHJcblxyXG4gIH1cclxuXHJcbiAgaW1nLmNhcm91c2VsIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHhcclxuICB9XHJcblxyXG4gIC5idG5DYXIge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQgIWltcG9ydGFudDtcclxuICAgIGJvcmRlci1zdHlsZTogbm9uZTtcclxuICAgIGNvbG9yOiAjOTAwN2FmICFpbXBvcnRhbnQ7XHJcbiAgICBmb250LXNpemU6IHNtYWxsO1xyXG4gICAgbWFyZ2luLXRvcDogODBweCAhaW1wb3J0YW50O1xyXG4gIH1cclxuXHJcbiAgLmJ0bkNhcjpob3ZlciB7XHJcbiAgICBjb2xvcjogI2NiOTdkNyAhaW1wb3J0YW50O1xyXG4gICAgZm9udC1zaXplOiAxMHB4ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG5cclxuICAvKiBsaW5rcyBjYXJvdXNlbCAqL1xyXG4gIC5idG4ge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjcpICFpbXBvcnRhbnQ7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4ICFpbXBvcnRhbnQ7XHJcbiAgICBtYXJnaW46IDVweDtcclxuICB9XHJcblxyXG4gIC8qIGZsb2F0aW5nIHBsYW5ldHMgLSBwYXJhbGxheCAqL1xyXG4gIC5wbGFuZXQxIHtcclxuICAgIGJhY2tncm91bmQ6IHVybChcIi4uL2Fzc2V0cy9wbGFuZXQxLnBuZ1wiKSBuby1yZXBlYXQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBoZWlnaHQ6IDEzMHB4O1xyXG4gICAgd2lkdGg6IDEzMHB4O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDEwJTtcclxuICAgIHotaW5kZXg6IC0xO1xyXG4gICAgdG9wOiA3MCU7XHJcbiAgfVxyXG5cclxuICAucGxhbmV0MiB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIuLi9hc3NldHMvcGxhbmV0Mi5wbmdcIikgbm8tcmVwZWF0O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiAxMDBweDtcclxuICAgIHdpZHRoOiAxMDBweDtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY29udGFpbjtcclxuICAgIGZsb2F0OiByaWdodDtcclxuICAgIGxlZnQ6IC0yJTtcclxuICAgIHRvcDogMTIwJTtcclxuICB9XHJcblxyXG4gIC5wbGFuZXQzIHtcclxuICAgIGJhY2tncm91bmQ6IHVybChcIi4uL2Fzc2V0cy9wbGFuZXQzLnBuZ1wiKSBuby1yZXBlYXQ7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBoZWlnaHQ6IDIwMHB4O1xyXG4gICAgd2lkdGg6IDIwMHB4O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDElO1xyXG4gICAgdG9wOiAxNTAlO1xyXG4gICAgei1pbmRleDogLTI7XHJcbiAgfVxyXG5cclxuICAucGxhbmV0NCB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIuLi9hc3NldHMvcGxhbmV0NC5wbmdcIikgbm8tcmVwZWF0O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiA1MHB4O1xyXG4gICAgd2lkdGg6IDUwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBmbG9hdDogcmlnaHQ7XHJcbiAgICBsZWZ0OiAtNSU7XHJcbiAgICB6LWluZGV4OiA0O1xyXG4gIH1cclxuXHJcblxyXG4gIC8qIGZvcm0gLSBoZWFkZXIgKi9cclxuICAudHJhbnNsdWNlbnQtYm94MiB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBiYWNrZ3JvdW5kOiAjMDAwMDAwNmU7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gIH1cclxuXHJcblxyXG4gIC8qIGZvcm0gLSBjYXJkcyAqL1xyXG4gIC5jYXJkIHtcclxuICAgIGhlaWdodDogMjAwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAxMHB4O1xyXG4gICAgcGFkZGluZzogMjVweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC4zKSAhaW1wb3J0YW50O1xyXG4gICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgICBtYXgtd2lkdGg6IDEwMCU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICB9XHJcblxyXG4gIC8qIGZvb3RlciAqL1xyXG4gIGZvb3RlciB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci10b3A6IDJweCBzb2xpZCAjODI0MjVjO1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMwMDAwMDA2ZTtcclxuICAgIGZvbnQtc2l6ZTogc21hbGw7XHJcbiAgfVxyXG5cclxuICBpbWcuYW5nIHtcclxuICAgIHdpZHRoOiAyMHB4O1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gIH1cclxuXHJcbiAgLyogc29jaWFsIG1lZGlhICovXHJcbiAgLmZhOmhvdmVyIHtcclxuICAgIC8qIGJveC1zaGFkb3c6IDBweCAxcHggOHB4IDBweCAjZmZmZmZmOyovXHJcbiAgICBib3gtc2hhZG93OiBpbnNldCAwcHggMXB4IDE4cHggMHB4ICNmZmZmZmY7XHJcbiAgfVxyXG5cclxuICAuZmEge1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICB9XHJcbn1cclxuXHJcbi8qIExhcmdlIGRldmljZXMgKGxhcHRvcHMvZGVza3RvcHMsIDk5MnB4IGFuZCB1cCkgKi9cclxuLyogICAgICAgICAgICAgICAgICAgICAgRXh0cmEgbGFyZ2UgZGV2aWNlcyAobGFyZ2UgbGFwdG9wcyBhbmQgZGVza3RvcHMsIDEyMDBweCBhbmQgdXApICAgICAgICAgICAgICAgICAgICAgKi9cclxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjAwcHgpIGFuZCAgKG1pbi13aWR0aDogOTkycHgpIHtcclxuXHJcbiAgLyogcGFyYWxsYXggLSBiYWNrZ3JvdW5kICovXHJcbiAgLnBhcmFsbGF4IHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgcG9zaXRpb246IGZpeGVkO1xyXG4gICAgdG9wOiAwO1xyXG4gICAgbGVmdDogMDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC4zKSBuby1yZXBlYXQgZml4ZWQgY2VudGVyO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICB9XHJcblxyXG4gIC51bml2ZXJzZSB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoJy4uL2Fzc2V0cy91bml2ZXJzZS5wbmcnKSBuby1yZXBlYXQ7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gICAgei1pbmRleDogMTtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gIH1cclxuXHJcbiAgLnBsYW5ldCB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoJy4uL2Fzc2V0cy9wbGFuZXQucG5nJykgbm8tcmVwZWF0O1xyXG4gICAgei1pbmRleDogMjtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB3aWR0aDogMTIwJTtcclxuICAgIGhlaWdodDogMTIwJTtcclxuICAgIGxlZnQ6IC0yNSU7XHJcbiAgICB0b3A6IC0xMCU7XHJcbiAgfVxyXG5cclxuICAuc3VyZmFjZSB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoJy4uL2Fzc2V0cy9zdXJmYWNlLnBuZycpIG5vLXJlcGVhdDtcclxuICAgIHotaW5kZXg6IDM7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgfVxyXG5cclxuICAvKiBoZWFkZXIgLSBpbnRyb2R1Y3Rpb24gKi9cclxuICAuYmx1cnJlZC1ib3gtMSB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB3aWR0aDogNTAlO1xyXG4gICAgaGVpZ2h0OiAyNTBweDtcclxuICAgIGxlZnQ6IDI1JTtcclxuICAgIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgbWFyZ2luLXRvcDogMTUwcHg7XHJcbiAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoNHB4KTtcclxuICB9XHJcblxyXG4gIC8qIG1haW4gZGl2IC0gcGFyYWxsYXggc3VyZmFjZSAqL1xyXG4gIC5zdXJmYWNlVG9wIHtcclxuICAgIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgICB6LWluZGV4OiA0O1xyXG4gIH1cclxuXHJcbiAgLnBhcmFsbGF4U3VyZmFjZSB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICB9XHJcblxyXG4gIC5vcGFxdWUtYm94IHtcclxuICAgIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byBib3R0b20sICMwMzAzMDUsICMwNDA0MDcsIHRyYW5zcGFyZW50KTtcclxuICAgIHotaW5kZXg6IDEwO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiA3NTBweDtcclxuICB9XHJcblxyXG4gIC8qIGNhcm91c2VsICovXHJcbiAgLnRleHQge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjgpO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogODBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICB6LWluZGV4OiA3O1xyXG4gICAgZm9udC1zaXplOiBsYXJnZTtcclxuICB9XHJcblxyXG4gIC5kZXNjcmlwdGlvbiB7XHJcbiAgICBtYXJnaW4tdG9wOiA1MHB4O1xyXG4gIH1cclxuXHJcbiAgaW1nLmNhcm91c2VsIHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAxMDAlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgIHotaW5kZXg6IDY7XHJcbiAgfVxyXG5cclxuICAuYnRuQ2FyIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC43KSAhaW1wb3J0YW50O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweCAhaW1wb3J0YW50O1xyXG4gICAgY29sb3I6ICM5MDA3YWYgIWltcG9ydGFudDtcclxuICAgIG1hcmdpbi10b3A6IDE4MHB4ICFpbXBvcnRhbnQ7XHJcbiAgICBmb250LXNpemU6IDM4cHggIWltcG9ydGFudDtcclxuICB9XHJcblxyXG4gIC5idG5DYXI6aG92ZXIge1xyXG4gICAgY29sb3I6ICNjYjk3ZDcgIWltcG9ydGFudDtcclxuICAgIGZvbnQtc2l6ZTogNDBweCAhaW1wb3J0YW50O1xyXG4gIH1cclxuXHJcbiAgLmJ0biB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuNykgIWltcG9ydGFudDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHggIWltcG9ydGFudDtcclxuICAgIG1hcmdpbjogNXB4O1xyXG4gIH1cclxuXHJcbiAgLyogZmxvYXRpbmcgcGxhbmV0cyAtIHBhcmFsbGF4ICovXHJcbiAgLnBsYW5ldDEge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiLi4vYXNzZXRzL3BsYW5ldDEucG5nXCIpIG5vLXJlcGVhdDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogMTIwcHg7XHJcbiAgICB3aWR0aDogMTIwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBtYXJnaW4tbGVmdDogMTAlO1xyXG4gICAgei1pbmRleDogODtcclxuICAgIHRvcDogMzAlO1xyXG4gIH1cclxuXHJcbiAgLnBsYW5ldDIge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiLi4vYXNzZXRzL3BsYW5ldDIucG5nXCIpIG5vLXJlcGVhdDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogMTUwcHg7XHJcbiAgICB3aWR0aDogMTUwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBmbG9hdDogcmlnaHQ7XHJcbiAgICBsZWZ0OiAtMiU7XHJcbiAgICB0b3A6IDEwMCU7XHJcbiAgICB6LWluZGV4OiA5O1xyXG4gIH1cclxuXHJcbiAgLnBsYW5ldDMge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiLi4vYXNzZXRzL3BsYW5ldDMucG5nXCIpIG5vLXJlcGVhdDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogMzAwcHg7XHJcbiAgICB3aWR0aDogMzAwcHg7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvbnRhaW47XHJcbiAgICBtYXJnaW4tbGVmdDogNSU7XHJcbiAgICB0b3A6IDE1MCU7XHJcbiAgICB6LWluZGV4OiA5O1xyXG4gIH1cclxuXHJcbiAgLnBsYW5ldDQge1xyXG4gICAgYmFja2dyb3VuZDogdXJsKFwiLi4vYXNzZXRzL3BsYW5ldDQucG5nXCIpIG5vLXJlcGVhdDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGhlaWdodDogNTBweDtcclxuICAgIHdpZHRoOiA1MHB4O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG4gICAgZmxvYXQ6IHJpZ2h0O1xyXG4gICAgbGVmdDogLTUlO1xyXG4gICAgei1pbmRleDogMTA7XHJcbiAgfVxyXG5cclxuICAucGxhbmV0NSB7XHJcbiAgICBiYWNrZ3JvdW5kOiB1cmwoXCIuLi9hc3NldHMvcGxhbmV0NC5wbmdcIikgbm8tcmVwZWF0O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgaGVpZ2h0OiAyMDBweDtcclxuICAgIHdpZHRoOiAyMDBweDtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY29udGFpbjtcclxuICAgIGxlZnQ6IC01JTtcclxuICAgIHotaW5kZXg6IDExO1xyXG4gICAgdG9wOiAtMTAlO1xyXG4gIH1cclxuXHJcbiAgLyogZm9ybSAtIGhlYWRlciAqL1xyXG4gIC5mb3JtLWJveCB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgfVxyXG5cclxuICAudHJhbnNsdWNlbnQtYm94MiB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBiYWNrZ3JvdW5kOiAjMDAwMDAwNmU7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgdG9wOiAtNTAlO1xyXG4gIH1cclxuXHJcbiAgLyogZm9ybSAtIGFkZCByZXZpZXcgKi9cclxuICAudHJhbnNsdWNlbnQtYm94IHtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGJhY2tncm91bmQ6ICMwMDAwMDA2ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgIG92ZXJmbG93OiBhdXRvO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICB9XHJcblxyXG4gIC5zYXZlIHtcclxuICAgIG1hcmdpbi10b3A6IDI1cHggIWltcG9ydGFudDtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHggIWltcG9ydGFudDtcclxuICB9XHJcblxyXG4gIC8qIGZvcm0gLSBjYXJkcyAqL1xyXG4gIC5ncm91cCB7XHJcbiAgICBtYXJnaW4tbGVmdDogOCUgIWltcG9ydGFudDtcclxuICB9XHJcblxyXG4gIC5jYXJkIHtcclxuICAgIGhlaWdodDogMjAwcHg7XHJcbiAgICBtYXJnaW4tdG9wOiAxMHB4O1xyXG4gICAgcGFkZGluZzogMjVweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC4zKSAhaW1wb3J0YW50O1xyXG4gICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgICBtYXgtd2lkdGg6IDgwJTtcclxuICAgIHdpZHRoOiAzODBweDtcclxuICB9XHJcblxyXG5cclxuICAvKiBmb290ZXIgKi9cclxuICBmb290ZXIge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDIwMHB4O1xyXG4gICAgbWF4LWhlaWdodDogMTAwJTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci10b3A6IDJweCBzb2xpZCAjODI0MjVjO1xyXG4gICAgbWFyZ2luLXRvcDogMjBweDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMwMDAwMDA2ZTtcclxuICB9XHJcblxyXG4gIGltZy5hbmcge1xyXG4gICAgd2lkdGg6IDQwcHg7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgfVxyXG5cclxuICAuZm9vdGVyQWJzIHtcclxuICAgIG1hcmdpbi10b3A6IDIwcHg7XHJcbiAgfVxyXG5cclxuICAvKiBzb2NpYWwgbWVkaWEgKi9cclxuICAuZmE6aG92ZXIge1xyXG4gICAgLyogYm94LXNoYWRvdzogMHB4IDFweCA4cHggMHB4ICNmZmZmZmY7Ki9cclxuICAgIGJveC1zaGFkb3c6IGluc2V0IDBweCAxcHggMThweCAwcHggI2ZmZmZmZjtcclxuICB9XHJcblxyXG4gIC5mYSB7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIH1cclxufVxyXG5cclxuXHJcblxyXG4iXX0= */"] });


/***/ }),

/***/ "ZAI4":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app-routing.module */ "vY5A");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app.component */ "Sy1n");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "3Pt+");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ "tk/3");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "1kSV");
/* harmony import */ var _parallax_directive__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./parallax.directive */ "qw8i");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ "fXoL");








class AppModule {
}
AppModule.ɵfac = function AppModule_Factory(t) { return new (t || AppModule)(); };
AppModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({ type: AppModule, bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_2__["AppComponent"]] });
AppModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjector"]({ providers: [], imports: [[
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
            _app_routing_module__WEBPACK_IMPORTED_MODULE_1__["AppRoutingModule"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormsModule"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClientModule"],
            _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbModule"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](AppModule, { declarations: [_app_component__WEBPACK_IMPORTED_MODULE_2__["AppComponent"],
        _parallax_directive__WEBPACK_IMPORTED_MODULE_6__["ParallaxDirective"]], imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["BrowserModule"],
        _app_routing_module__WEBPACK_IMPORTED_MODULE_1__["AppRoutingModule"],
        _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormsModule"],
        _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClientModule"],
        _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbModule"]] }); })();


/***/ }),

/***/ "iA+T":
/*!*************************!*\
  !*** ./src/app/Item.ts ***!
  \*************************/
/*! exports provided: Item */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Item", function() { return Item; });
class Item {
    constructor(name, content, date) {
        this.name = name;
        this.content = content;
        this.date = date;
        this.name = name;
        this.content = content;
        this.date = new Date();
    }
}


/***/ }),

/***/ "qw8i":
/*!***************************************!*\
  !*** ./src/app/parallax.directive.ts ***!
  \***************************************/
/*! exports provided: ParallaxDirective */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ParallaxDirective", function() { return ParallaxDirective; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/*import {Directive, Input, ElementRef, HostListener} from '@angular/core';*/


const input = Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Input"])('ratio');
class ParallaxDirective {
    constructor(planet1, planet2) {
        this.planet1 = planet1;
        this.planet2 = planet2;
    }
    set parallaxFactor(val) {
        this.factor = val ? val : -1;
    }
    // tslint:disable-next-line:typedef
    onWindowScroll() {
        this.planet2.setProperty(this.planet1.nativeElement, 'style', `transform: translateY(-${this.getTranslation()}px)`);
    }
    // tslint:disable-next-line:typedef
    getTranslation() {
        return window.scrollY * this.factor / 10;
    }
}
ParallaxDirective.ɵfac = function ParallaxDirective_Factory(t) { return new (t || ParallaxDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ElementRef"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["Renderer2"])); };
ParallaxDirective.ɵdir = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({ type: ParallaxDirective, selectors: [["", "appParallax", ""]], hostBindings: function ParallaxDirective_HostBindings(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("scroll", function ParallaxDirective_scroll_HostBindingHandler() { return ctx.onWindowScroll(); }, false, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresolveWindow"]);
    } }, inputs: { parallaxFactor: ["factor", "parallaxFactor"] } });


/***/ }),

/***/ "vY5A":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ "tyNb");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");



const routes = [];
class AppRoutingModule {
}
AppRoutingModule.ɵfac = function AppRoutingModule_Factory(t) { return new (t || AppRoutingModule)(); };
AppRoutingModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: AppRoutingModule });
AppRoutingModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"].forRoot(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](AppRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"]], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"]] }); })();


/***/ }),

/***/ "yEcG":
/*!*************************************!*\
  !*** ./src/app/add-item.service.ts ***!
  \*************************************/
/*! exports provided: AddItemService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddItemService", function() { return AddItemService; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ "tk/3");


class AddItemService {
    constructor(http) {
        this.http = http;
        this.url = 'http://localhost:9001/addItem';
    }
    addItem(item) {
        return this.http.post(this.url, item);
    }
}
AddItemService.ɵfac = function AddItemService_Factory(t) { return new (t || AddItemService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__["HttpClient"])); };
AddItemService.ɵprov = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({ token: AddItemService, factory: AddItemService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ "zUnb":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ "jhN1");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "fXoL");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "ZAI4");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./environments/environment */ "AytR");




if (_environments_environment__WEBPACK_IMPORTED_MODULE_3__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["enableProdMode"])();
}
_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__["platformBrowser"]().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
    .catch(err => console.error(err));


/***/ }),

/***/ "zn8P":
/*!******************************************************!*\
  !*** ./$$_lazy_route_resource lazy namespace object ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = "zn8P";

/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main.js.map