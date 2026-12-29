var o=Object.create,h=Object.defineProperty,_=Object.getOwnPropertyDescriptor,le=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of le(t))!a.call(e,i)&&i!==n&&(r=_(t,i),h(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var O=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function A(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,A(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+k(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(O,`$&/`)+`/`),A(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=function(e,t){return E(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(O,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+k(a,u),c+=A(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+k(a,u++),c+=A(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return A(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function j(e,t,n){if(e==null)return e;var r=[],i=0;return A(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var M=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function te(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,M)}catch(e){M(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function ne(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else te(ne.bind(null,e))}var re={map:j,forEach:function(e,t,n){j(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return j(e,function(){t++}),t},toArray:function(e){return j(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=re,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=ne,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=te,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),l=e(((e,t)=>{t.exports=c()})),u=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),d=e(((e,t)=>{t.exports=u()})),f=e((e=>{var t=l();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),p=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=f()})),m=e((e=>{var t=d(),n=l(),r=p();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function x(e,t,n){return e===n||e===t&&(y=e,!0)}function S(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,E=Symbol.for(`react.element`),D=Symbol.for(`react.transitional.element`),O=Symbol.for(`react.portal`),k=Symbol.for(`react.fragment`),A=Symbol.for(`react.strict_mode`),j=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),M=Symbol.for(`react.context`),te=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),ie=Symbol.for(`react.memo`),ae=Symbol.for(`react.lazy`),oe=Symbol.for(`react.activity`),se=Symbol.for(`react.legacy_hidden`),ce=Symbol.for(`react.memo_cache_sentinel`),le=Symbol.for(`react.view_transition`),ue=Symbol.for(`react.recoverable`),de=Symbol.iterator;function fe(e){return typeof e!=`object`||!e?null:typeof(e=de&&e[de]||e[`@@iterator`])==`function`?e:null}var pe=Symbol.for(`react.client.reference`);function me(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===pe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case k:return`Fragment`;case j:return`Profiler`;case A:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`;case oe:return`Activity`;case le:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case O:return`Portal`;case M:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case te:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ie:return(t=e.displayName||null)===null?me(e.type)||`Memo`:t;case ae:t=e._payload,e=e._init;try{return me(e(t))}catch{}}return null}var he=Array.isArray,N=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},_e=[],ve=-1;function ye(e){return{current:e}}function be(e){0>ve||(e.current=_e[ve],_e[ve]=null,ve--)}function F(e,t){ve++,_e[ve]=e.current,e.current=t}var I=ye(null),xe=ye(null),L=ye(null),Se=ye(null);function Ce(e,t){switch(F(L,t),F(xe,e),F(I,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?_6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=_6(t),e=v6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}be(I),F(I,e)}function R(){be(I),be(xe),be(L)}function we(e){var t=e.memoizedState;t!==null&&(wx._currentValue=t.memoizedState,F(Se,e)),t=I.current;var n=v6(t,e.type);t!==n&&(F(xe,e),F(I,n))}function Te(e){xe.current===e&&(be(I),be(xe)),Se.current===e&&(be(Se),wx._currentValue=ge)}var Ee,et;function tt(e){if(Ee===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ee=t&&t[1]||``,et=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ee+e+et}var nt=!1;function rt(e,t){if(!e||nt)return``;nt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{nt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?tt(n):``}function it(e,t){switch(e.tag){case 26:case 27:case 5:return tt(e.type);case 16:return tt(`Lazy`);case 13:return e.child!==t&&t!==null?tt(`Suspense Fallback`):tt(`Suspense`);case 19:return tt(`SuspenseList`);case 0:case 15:return rt(e.type,!1);case 11:return rt(e.type.render,!1);case 1:return rt(e.type,!0);case 31:return tt(`Activity`);case 30:return tt(`ViewTransition`);default:return``}}function at(e){try{var t=``,n=null;do t+=it(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ot=Object.prototype.hasOwnProperty,st=t.unstable_scheduleCallback,ct=t.unstable_cancelCallback,lt=t.unstable_shouldYield,ut=t.unstable_requestPaint,dt=t.unstable_now,ft=t.unstable_getCurrentPriorityLevel,pt=t.unstable_ImmediatePriority,mt=t.unstable_UserBlockingPriority,ht=t.unstable_NormalPriority,gt=t.unstable_LowPriority,_t=t.unstable_IdlePriority,vt=t.log,yt=t.unstable_setDisableYieldValue,bt=null,xt=null;function St(e){if(typeof vt==`function`&&yt(e),xt&&typeof xt.setStrictMode==`function`)try{xt.setStrictMode(bt,e)}catch{}}var Ct=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(wt(e)/Tt|0)|0},wt=Math.log,Tt=Math.LN2,Et=256,en=262144,tn=4194304;function nn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function rn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=nn(n)):i=nn(o):i=nn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=nn(n)):i=nn(o):i=nn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function an(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function on(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ct(n),i=1<<r;t|=e[r],n&=~i}return t}function sn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function cn(){var e=tn;return!((tn<<=1)&62914560)&&(tn=4194304),e}function z(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ln(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function un(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function dn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function fn(e,t){var n=t&-t;return((n=n&42?1:pn(n))&(e.suspendedLanes|t))===0?n:0}function pn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function mn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function hn(){var e=P.p;return e===0?(e=window.event)===void 0?32:d5(e.type):e}function gn(e,t){var n=P.p;try{return P.p=e,t()}finally{P.p=n}}var _n=Math.random().toString(36).slice(2),vn=`__reactFiber$`+_n,yn=`__reactProps$`+_n,bn=`__reactContainer$`+_n,xn=`__reactEvents$`+_n,Sn=`__reactListeners$`+_n,Cn=`__reactHandles$`+_n,wn=`__reactResources$`+_n,Tn=`__reactMarker$`+_n,En=`__reactLoad$`+_n;function er(e){delete e[vn],delete e[yn],delete e[Sn],delete e[Cn]}function tr(e){var t;if(t=e[vn])return t;for(var n=e.parentNode;n;){if(t=n[bn]||n[vn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=h8(e);e!==null;){if(n=e[vn])return n;e=h8(e)}return t}e=n,n=e.parentNode}return null}function nr(e){if(e=e[vn]||e[bn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function rr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function ir(e){var t=e[wn];return t||=e[wn]={hoistableStyles:new Map,hoistableScripts:new Map}}function ar(e){e[Tn]=!0}function or(e){e[En]=void 0}var sr=new Set,B={};function cr(e,t){lr(e,t),lr(e+`Capture`,t)}function lr(e,t){for(B[e]=t,e=0;e<t.length;e++)sr.add(t[e])}var ur=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),dr={},fr={},V=!1;function pr(){var e=V;return V=!1,e}function mr(e,t,n){if(ot.call(fr,t)||!ot.call(dr,t)&&(ur.test(t)?fr[t]=!0:(dr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function hr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function gr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function _r(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function vr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function yr(e){if(!e._valueTracker){var t=vr(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function br(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=vr(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var xr=/[\n"\\]/g;function Sr(e){return e.replace(xr,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Cr(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+_r(t)):e.value!==``+_r(t)&&(e.value=``+_r(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Tr(e,_r(n)):o===`number`&&e.value==t?Tr(e,_r(e.value)):Tr(e,_r(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+_r(s):e.removeAttribute(`name`)}function wr(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){yr(e);return}n=n==null?``:``+_r(n),t=t==null?n:``+_r(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),yr(e)}function Tr(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function Er(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+_r(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ei(e,t,n){t!=null&&((t=``+_r(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+_r(n)}function ti(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(he(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=_r(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),yr(e)}function ni(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ri=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function ii(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||ri.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function ai(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,V=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(ii(e,a,r),V=!0)}else for(var o in t)t.hasOwnProperty(o)&&ii(e,o,t[o])}function oi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var si=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),ci=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function li(e){return ci.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ui(){}var di=null;function fi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pi=null,mi=null;function hi(e){var t=nr(e);if(t&&(e=t.stateNode)){var n=e[yn]||null;switch(e=t.stateNode,t.type){case`input`:if(Cr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Sr(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[yn]||null;if(!a)throw Error(i(90));Cr(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&br(r)}break;case`textarea`:ei(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&Er(e,!!n.multiple,t,!1)}}}var gi=!1;function _i(e,t,n){if(gi)return e(t,n);gi=!0;try{return e(t)}finally{if(gi=!1,(pi!==null||mi!==null)&&(e4(),pi&&(t=pi,e=mi,mi=pi=null,hi(t),e)))for(t=0;t<e.length;t++)hi(e[t])}}function vi(e,t){var n=e.stateNode;if(n===null)return null;var r=n[yn]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var yi=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,bi=!1;if(yi)try{var xi={};Object.defineProperty(xi,"passive",{get:function(){bi=!0}}),window.addEventListener(`test`,xi,xi),window.removeEventListener(`test`,xi,xi)}catch{bi=!1}var Si=null,Ci=null,wi=null;function Ti(){if(wi)return wi;var e,t=Ci,n=t.length,r,i=`value`in Si?Si.value:Si.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return wi=i.slice(e,1<r?1-r:void 0)}function Ei(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ea(){return!0}function ta(){return!1}function na(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ea:ta,this.isPropagationStopped=ta,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ea)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ea)},persist:function(){},isPersistent:ea}),t}var ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ia=na(ra),aa=T({},ra,{view:0,detail:0}),oa=na(aa),sa,ca,la,ua=T({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==la&&(la&&e.type===`mousemove`?(sa=e.screenX-la.screenX,ca=e.screenY-la.screenY):ca=sa=0,la=e),sa)},movementY:function(e){return`movementY`in e?e.movementY:ca}}),da=na(ua),fa=na(T({},ua,{dataTransfer:0})),pa=na(T({},aa,{relatedTarget:0})),ma=na(T({},ra,{animationName:0,elapsedTime:0,pseudoElement:0})),ha=na(T({},ra,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ga=na(T({},ra,{data:0})),_a={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},va={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ya={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ba(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ya[e])?!!t[e]:!1}function xa(){return ba}var Sa=na(T({},aa,{key:function(e){if(e.key){var t=_a[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Ei(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?va[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xa,charCode:function(e){return e.type===`keypress`?Ei(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Ei(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Ca=na(T({},ua,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),wa=na(T({},ra,{submitter:0})),Ta=na(T({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xa})),Ea=na(T({},ra,{propertyName:0,elapsedTime:0,pseudoElement:0})),eo=na(T({},ua,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),to=na(T({},ra,{newState:0,oldState:0,source:0})),no=[9,13,27,32],ro=yi&&`CompositionEvent`in window,io=null;yi&&`documentMode`in document&&(io=document.documentMode);var ao=yi&&`TextEvent`in window&&!io,oo=yi&&(!ro||io&&8<io&&11>=io),so=` `,co=!1;function lo(e,t){switch(e){case`keyup`:return no.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function uo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var fo=!1,po={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!po[e.type]:t===`textarea`}function ho(e,t,n,r){pi?mi?mi.push(r):mi=[r]:pi=r,t=n6(t,`onChange`),0<t.length&&(n=new ia(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var go=null,_o=null;function vo(e){S3(e,0)}function yo(e){if(br(rr(e)))return e}function bo(e,t){if(e===`change`)return t}var xo=!1;if(yi){var So;if(yi){var Co=`oninput`in document;if(!Co){var wo=document.createElement(`div`);wo.setAttribute(`oninput`,`return;`),Co=typeof wo.oninput==`function`}So=Co}else So=!1;xo=So&&(!document.documentMode||9<document.documentMode)}function To(){go&&(go.detachEvent(`onpropertychange`,Eo),_o=go=null)}function Eo(e){if(e.propertyName===`value`&&yo(_o)){var t=[];ho(t,_o,e,fi(e)),_i(vo,t)}}function es(e,t,n){e===`focusin`?(To(),go=t,_o=n,go.attachEvent(`onpropertychange`,Eo)):e===`focusout`&&To()}function ts(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yo(_o)}function ns(e,t){if(e===`click`)return yo(t)}function rs(e,t){if(e===`input`||e===`change`)return yo(t)}var is=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function as(e,t){if(is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ot.call(t,i)||!is(e[i],t[i]))return!1}return!0}function os(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ss(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cs(e,t){var n=ss(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ss(n)}}function ls(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ls(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function us(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=os(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=os(e.document)}return t}function ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var fs=yi&&`documentMode`in document&&11>=document.documentMode,ps=null,ms=null,hs=null,gs=!1;function _s(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;gs||ps==null||ps!==os(r)||(r=ps,`selectionStart`in r&&ds(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),hs&&as(hs,r)||(hs=r,r=n6(ms,`onSelect`),0<r.length&&(t=new ia(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ps)))}function vs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ys={animationend:vs(`Animation`,`AnimationEnd`),animationiteration:vs(`Animation`,`AnimationIteration`),animationstart:vs(`Animation`,`AnimationStart`),transitionrun:vs(`Transition`,`TransitionRun`),transitionstart:vs(`Transition`,`TransitionStart`),transitioncancel:vs(`Transition`,`TransitionCancel`),transitionend:vs(`Transition`,`TransitionEnd`)},bs={},xs={};yi&&(xs=document.createElement(`div`).style,`AnimationEvent`in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),`TransitionEvent`in window||delete ys.transitionend.transition);function Ss(e){if(bs[e])return bs[e];if(!ys[e])return e;var t=ys[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xs)return bs[e]=t[n];return e}var Cs=Ss(`animationend`),ws=Ss(`animationiteration`),Ts=Ss(`animationstart`),Es=Ss(`transitionrun`),ec=Ss(`transitionstart`),tc=Ss(`transitioncancel`),nc=Ss(`transitionend`),rc=new Map,ic=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ic.push(`scrollEnd`);function ac(e,t){rc.set(e,t),cr(t,[e])}var oc=0;function sc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=c2.identifierPrefix;var n=oc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function cc(e){if(e==null||typeof e==`string`)return e;var t=null,n=g2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function lc(e,t){return e=cc(e),(t=cc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var uc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},dc=[],fc=0,pc=0;function mc(){for(var e=fc,t=pc=fc=0;t<e;){var n=dc[t];dc[t++]=null;var r=dc[t];dc[t++]=null;var i=dc[t];dc[t++]=null;var a=dc[t];if(dc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&vc(n,i,a)}}function hc(e,t,n,r){dc[fc++]=e,dc[fc++]=t,dc[fc++]=n,dc[fc++]=r,pc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function gc(e,t,n,r){return hc(e,t,n,r),yc(e)}function _c(e,t){return hc(e,null,null,t),yc(e)}function vc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ct(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function yc(e){if(50<_2)throw _2=0,v2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bc={};function xc(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sc(e,t,n,r){return new xc(e,t,n,r)}function Cc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function wc(e,t){var n=e.alternate;return n===null?(n=Sc(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Tc(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ec(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)Cc(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,I.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case oe:return e=Sc(31,n,t,a),e.elementType=oe,e.lanes=o,e;case k:return el(n.children,a,o,t);case A:s=8,a|=24;break;case j:return e=Sc(12,n,t,a|2),e.elementType=j,e.lanes=o,e;case ne:return e=Sc(13,n,t,a),e.elementType=ne,e.lanes=o,e;case re:return e=Sc(19,n,t,a),e.elementType=re,e.lanes=o,e;case se:case le:return e=a|32,e=Sc(30,n,t,e),e.elementType=le,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case M:s=10;break e;case ee:s=9;break e;case te:s=11;break e;case ie:s=14;break e;case ae:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Sc(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function el(e,t,n,r){return e=Sc(7,e,r,t),e.lanes=n,e}function tl(e,t,n){return e=Sc(6,e,null,t),e.lanes=n,e}function nl(e){var t=Sc(18,null,null,0);return t.stateNode=e,t}function rl(e,t,n){return t=Sc(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var il=new WeakMap;function al(e,t){if(typeof e==`object`&&e){var n=il.get(e);return n===void 0?(t={value:e,source:t,stack:at(t)},il.set(e,t),t):n}return{value:e,source:t,stack:at(t)}}var ol=[],sl=0,cl=null,ll=0,ul=[],dl=0,fl=null,pl=1,ml=``;function hl(e,t){ol[sl++]=ll,ol[sl++]=cl,cl=e,ll=t}function gl(e,t,n){ul[dl++]=pl,ul[dl++]=ml,ul[dl++]=fl,fl=e;var r=pl;e=ml;var i=32-Ct(r)-1;r&=~(1<<i),n+=1;var a=32-Ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,pl=1<<32-Ct(t)+i|n<<i|r,ml=a+e}else pl=1<<a|n<<i|r,ml=e}function _l(e){e.return!==null&&(hl(e,1),gl(e,1,0))}function vl(e){for(;e===cl;)cl=ol[--sl],ol[sl]=null,ll=ol[--sl],ol[sl]=null;for(;e===fl;)fl=ul[--dl],ul[dl]=null,ml=ul[--dl],ul[dl]=null,pl=ul[--dl],ul[dl]=null}function yl(e,t){ul[dl++]=pl,ul[dl++]=ml,ul[dl++]=fl,pl=t.id,ml=t.overflow,fl=e}var bl=null,xl=null,H=!1,Sl=null,Cl=!1,wl=Error(i(519));function Tl(e){throw iu(al(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),wl}function El(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[vn]=e,t[yn]=r,n){case`dialog`:Z(`cancel`,t),Z(`close`,t);break;case`iframe`:case`object`:case`embed`:Z(`load`,t);break;case`video`:case`audio`:for(n=0;n<b3.length;n++)Z(b3[n],t);break;case`source`:Z(`error`,t);break;case`img`:case`image`:case`link`:Z(`error`,t),Z(`load`,t);break;case`details`:Z(`toggle`,t);break;case`input`:Z(`invalid`,t),wr(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Z(`invalid`,t);break;case`textarea`:Z(`invalid`,t),ti(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Z(`beforetoggle`,t),Z(`toggle`,t)),r.onScroll!=null&&Z(`scroll`,t),r.onScrollEnd!=null&&Z(`scrollend`,t),r.onClick!=null&&(t.onclick=ui),t=!0):t=!1,t||Tl(e,!0)}function eu(e){for(bl=e.return;bl;)switch(bl.tag){case 5:case 31:case 13:Cl=!1;return;case 27:case 3:Cl=!0;return;default:bl=bl.return}}function tu(e){if(e!==bl)return!1;if(!H)return eu(e),H=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||b6(e.type,e.memoizedProps)),n=!n),n&&xl&&Tl(e),eu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));xl=m8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));xl=m8(e)}else t===27?(t=xl,tb(e.type)?(e=p8,p8=null,xl=e):xl=t):xl=bl?f8(e.stateNode.nextSibling):null;return!0}function nu(){xl=bl=null,H=!1}function ru(){var e=Sl;return e!==null&&(e2===null?e2=e:e2.push.apply(e2,e),Sl=null),e}function iu(e){Sl===null?Sl=[e]:Sl.push(e)}var au=ye(null),ou=null,su=null;function cu(e,t,n){F(au,t._currentValue),t._currentValue=n}function lu(e){e._currentValue=au.current,be(au)}function uu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function du(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),uu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),uu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),uu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function fu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;is(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Se.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[wx]:e.push(wx))}a=a.return}return e!==null&&du(t,e,n,r),t.flags|=262144,e!==null}function pu(e){for(e=e.firstContext;e!==null;){if(!is(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function mu(e){ou=e,su=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function hu(e){return _u(ou,e)}function gu(e,t){return ou===null&&mu(e),_u(e,t)}function _u(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},su===null){if(e===null)throw Error(i(308));su=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else su=su.next=t;return n}var vu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},yu=t.unstable_scheduleCallback,bu=t.unstable_NormalPriority,xu={$$typeof:M,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Su(){return{controller:new vu,data:new Map,refCount:0}}function Cu(e){e.refCount--,e.refCount===0&&yu(bu,function(){e.controller.abort()})}function wu(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Tu=null,Eu=null,ed=0,td=0,nd=null;function rd(){if(--ed===0&&(Tu=null,Eu!==null)){nd!==null&&(nd.status=`fulfilled`);var e=Eu;Eu=null,td=0,nd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function id(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ad=N.S;N.S=function(e,t){if(r2=dt(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(Eu===null){var n=Eu=[];ed=0,td=g3(),nd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ed++,t.then(rd,rd),t}(e,t),Tu!==null)for(var n=r3;n!==null;)wu(n,Tu),n=n.next;if((n=e.types)!==null){for(var r=r3;r!==null;)wu(r,n),r=r.next;if(td!==0){(r=Tu)===null&&(r=Tu=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}ad!==null&&ad(e,t)};var od=ye(null);function sd(){var e=od.current;return e===null?my.pooledCache:e}function cd(e,t){t===null?F(od,od.current):F(od,t.pool)}function ld(){var e=sd();return e===null?null:{parent:xu._currentValue,pool:e}}var ud=Error(i(460)),dd=Error(i(474)),fd=Error(i(542)),pd={then:function(){}};function md(e){return(e=e.status)===`fulfilled`||e===`rejected`}function hd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ui,ui),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,yd(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(ui,ui);else{if((e=my)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,yd(e),e}throw _d=t,ud}}function gd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(_d=e,ud):e}}var _d=null;function vd(){if(_d===null)throw Error(i(459));var e=_d;return _d=null,e}function yd(e){if(e===ud||e===fd)throw Error(i(483))}var bd=null,xd=0;function Sd(e){var t=xd;return xd+=1,bd===null&&(bd=[]),hd(bd,e,t)}function Cd(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function wd(e,t){throw t.$$typeof===E?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Td(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=wc(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?tl(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){var i=n.type;return i===k?(e=d(e,t,n.props.children,r,n.key),Cd(e,n),e):(t=t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ae&&gd(i)===t.type)?a(t,n.props):Ec(n.type,n.key,n.props,null,e.mode,r),Cd(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?rl(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?el(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=tl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case D:return n=Ec(t.type,t.key,t.props,null,e.mode,n),Cd(n,t),n.return=e,n;case O:return t=rl(t,e.mode,n),t.return=e,t;case ae:return t=gd(t),f(e,t,n)}if(he(t)||fe(t))return t=el(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Sd(t),n);if(t.$$typeof===M)return f(e,gu(e,t),n);wd(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case D:return n.key===i?l(e,t,n,r):null;case O:return n.key===i?u(e,t,n,r):null;case ae:return n=gd(n),p(e,t,n,r)}if(he(n)||fe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Sd(n),r);if(n.$$typeof===M)return p(e,t,gu(e,n),r);wd(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case D:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case O:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ae:return r=gd(r),m(e,t,n,r,i)}if(he(r)||fe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Sd(r),i);if(r.$$typeof===M)return m(e,t,n,gu(t,r),i);wd(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===k&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case D:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===k){if(l.tag===7){n(c,l.sibling),d=a(l,u.props.children),Cd(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===ae&&gd(g)===l.type){n(c,l.sibling),d=a(l,u.props),Cd(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===k?el(u.props.children,c.mode,d,u.key):Ec(u.type,u.key,u.props,null,c.mode,d),Cd(d,u),d.return=c,c=d}return s(c);case O:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=a(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=rl(u,c.mode,d),d.return=c,c=d}return s(c);case ae:return u=gd(u),h(c,l,u,d)}if(he(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),H&&hl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return H&&hl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),H&&hl(i,h),l}(c,l,u,d);if(fe(u)){if(typeof(g=fe(u))!=`function`)throw Error(i(150));return u=g.call(u),function(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),H&&hl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return H&&hl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),H&&hl(a,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,Sd(u),d);if(u.$$typeof===M)return h(c,l,gu(c,u),d);wd(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=a(l,u)):(n(c,l),d=tl(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{xd=0;var i=h(e,t,n,r);return bd=null,i}catch(t){if(t===ud||t===fd)throw t;var a=Sc(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ed=Td(!0),ef=Td(!1),tf=!1;function nf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function af(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function of(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=yc(e),vc(e,null,n),t}return hc(e,r,t,n),yc(e)}function sf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dn(e,n)}}function cf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var lf=!1;function uf(){if(lf){var e=nd;if(e!==null)throw e}}function df(e,t,n,r){lf=!1;var i=e.updateQueue;tf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===td&&(lf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=T({},d,f);break e;case 2:tf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Sy|=o,e.lanes=o,e.memoizedState=d}}function ff(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function pf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ff(n[e],t)}var mf=ye(null),hf=ye(0);function gf(e,t){e=by,F(hf,e),F(mf,t),by=e|t.baseLanes}function _f(){F(hf,by),F(mf,mf.current)}function vf(){by=hf.current,be(mf),be(hf)}var yf=ye(null),bf=null;function xf(e){var t=e.alternate;F(Ef,Ef.current&1),F(yf,e),bf===null&&(t===null||mf.current!==null||t.memoizedState!==null)&&(bf=e)}function Sf(e){F(Ef,Ef.current),F(yf,e),bf===null&&(bf=e)}function Cf(e){e.tag===22?(F(Ef,Ef.current),F(yf,e),bf===null&&(bf=e)):wf()}function wf(){F(Ef,Ef.current),F(yf,yf.current)}function Tf(e){be(yf),bf===e&&(bf=null),be(Ef)}var Ef=ye(0);function ep(e,t){F(yf,yf.current),F(Ef,t)}function tp(e){be(Ef),be(yf),bf===e&&(bf=null)}function np(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||l8(n)||u8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var rp=0,U=null,ip=null,ap=null,op=!1,sp=!1,cp=!1,lp=0,up=0,dp=null,fp=0;function pp(){throw Error(i(321))}function mp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!is(e[n],t[n]))return!1;return!0}function hp(e,t,n,r,i,a){return rp=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?ig:ag,cp=!1,a=n(r,i),cp=!1,sp&&(a=_p(t,n,r,i)),gp(e),a}function gp(e){N.H=rg;var t=ip!==null&&ip.next!==null;if(rp=0,ap=ip=U=null,op=!1,up=0,dp=null,t)throw Error(i(300));e===null||Sg||(e=e.dependencies)!==null&&pu(e)&&(Sg=!0)}function _p(e,t,n,r){U=e;var a=0;do{if(sp&&(dp=null),up=0,sp=!1,25<=a)throw Error(i(301));if(a+=1,ap=ip=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}N.H=og,o=t(n,r)}while(sp);return o}function vp(){var e=N.H,t=e.useState()[0];return t=typeof t.then==`function`?Tp(t):t,e=e.useState()[0],(ip===null?null:ip.memoizedState)!==e&&(U.flags|=1024),t}function yp(){var e=lp!==0;return lp=0,e}function bp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function xp(e){if(op){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}op=!1}rp=0,ap=ip=U=null,sp=!1,up=lp=0,dp=null}function Sp(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ap===null?U.memoizedState=ap=e:ap=ap.next=e,ap}function Cp(){if(ip===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=ip.next;var t=ap===null?U.memoizedState:ap.next;if(t!==null)ap=t,ip=e;else{if(e===null)throw U.alternate===null?Error(i(467)):Error(i(310));ip=e,e={memoizedState:ip.memoizedState,baseState:ip.baseState,baseQueue:ip.baseQueue,queue:ip.queue,next:null},ap===null?U.memoizedState=ap=e:ap=ap.next=e}return ap}function wp(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tp(e){var t=up;return up+=1,dp===null&&(dp=[]),e=hd(dp,e,t),t=U,(ap===null?t.memoizedState:ap.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?ig:ag),e}function Ep(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Tp(e);if(e.$$typeof===ue)return;if(e.$$typeof===M)return hu(e)}throw Error(i(438,String(e)))}function em(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=wp(),U.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ce;return t.index++,n}function tm(e,t){return typeof t==`function`?t(e):t}function nm(e){return rm(Cp(),ip,e)}function rm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(rp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===td&&(d=!0);else if((rp&p)===p){u=u.next,p===td&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,U.lanes|=p,Sy|=p;f=u.action,cp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,U.lanes|=f,Sy|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!is(o,e.memoizedState)&&(Sg=!0,d&&(n=nd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function im(e){var t=Cp(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);is(o,t.memoizedState)||(Sg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function am(e,t,n){var r=U,a=Cp(),o=H;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!is((ip||a).memoizedState,n);if(s&&(a.memoizedState=n,Sg=!0),a=a.queue,rh(cm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||ap!==null&&!!(ap.memoizedState.tag&1),Tm(e?9:8,{destroy:void 0},sm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,my===null)throw Error(i(349));o||rp&127||om(r,t,n)}return n}function om(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=U.updateQueue)===null?(t=wp(),U.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function sm(e,t,n,r){t.value=n,t.getSnapshot=r,lm(t)&&um(e)}function cm(e,t,n){return n(function(){lm(t)&&um(e)})}function lm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!is(e,n)}catch{return!0}}function um(e){var t=_c(e,2);t!==null&&S2(t,e,2)}function dm(e){var t=Sp();if(typeof e==`function`){var n=e;if(e=n(),cp){St(!0);try{n()}finally{St(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:e},t}function fm(e,t,n,r){return e.baseState=n,rm(e,ip,typeof r==`function`?r:tm)}function pm(e,t,n,r,a){if(eg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};N.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,mm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function mm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=N.T,o={};o.types=a===null?null:a.types,N.T=o;try{var s=n(i,r),c=N.S;c!==null&&c(o,s),hm(e,t,s)}catch(n){_m(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),N.T=a}}else try{a=n(i,r),hm(e,t,a)}catch(n){_m(e,t,n)}}function hm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){gm(e,t,n)},function(n){return _m(e,t,n)}):gm(e,t,n)}function gm(e,t,n){t.status=`fulfilled`,t.value=n,vm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,mm(e,n)))}function _m(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,vm(t),t=t.next;while(t!==r)}e.action=null}function vm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ym(e,t){return t}function bm(e,t){if(H){var n=my.formState;if(n!==null){e:{var r=U;if(H){if(xl){t:{for(var i=xl,a=Cl;i.nodeType!==8;)if(!a||(i=f8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){xl=f8(i.nextSibling),r=i.data===`F!`;break e}}Tl(r)}r=!1}r&&(t=n[0])}}return n=Sp(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ym,lastRenderedState:t},n.queue=r,n=wh.bind(null,U,r),r.dispatch=n,r=dm(!1),a=Eh.bind(null,U,!1,r.queue),r=Sp(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=pm.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function xm(e){return Sm(Cp(),ip,e)}function Sm(e,t,n){if(t=rm(e,t,ym)[0],e=nm(tm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Tp(t)}catch(e){throw e===ud?fd:e}else r=t;t=Cp();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,Tm(9,{destroy:void 0},Cm.bind(null,i,n),null)),[r,a,e]}function Cm(e,t){e.action=t}function wm(e){var t=Cp(),n=ip;if(n!==null)return Sm(t,n,e);Cp(),t=t.memoizedState,n=Cp();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Tm(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=U.updateQueue)===null&&(t=wp(),U.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Em(){return Cp().memoizedState}function eh(e,t,n,r){var i=Sp();U.flags|=e,i.memoizedState=Tm(1|t,{destroy:void 0},n,r===void 0?null:r)}function th(e,t,n,r){var i=Cp();r=r===void 0?null:r;var a=i.memoizedState.inst;ip!==null&&r!==null&&mp(r,ip.memoizedState.deps)?i.memoizedState=Tm(t,a,n,r):(U.flags|=e,i.memoizedState=Tm(1|t,a,n,r))}function nh(e,t){eh(8390656,8,e,t)}function rh(e,t){th(2048,8,e,t)}function ih(e){var t=Cp().memoizedState;return function(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=wp(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ah(e,t){return th(4,2,e,t)}function oh(e,t){return th(4,4,e,t)}function sh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ch(e,t,n){n=n==null?null:n.concat([e]),th(4,4,sh.bind(null,t,e),n)}function lh(){}function uh(e,t){var n=Cp();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&mp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function dh(e,t){var n=Cp();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&mp(t,r[1]))return r[0];if(r=e(),cp){St(!0);try{e()}finally{St(!1)}}return n.memoizedState=[r,t],r}function fh(e,t,n){return n===void 0||rp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=b2(),U.lanes|=e,Sy|=e,n)}function ph(e,t,n,r){return is(n,t)?n:mf.current===null?!(rp&106)||rp&0x40000000&&!(q&261930)?(Sg=!0,e.memoizedState=n):(e=b2(),U.lanes|=e,Sy|=e,t):(e=fh(e,n,r),is(e,t)||(Sg=!0),e)}function mh(e,t,n,r,i){var a=P.p;P.p=a!==0&&8>a?a:8;var o=N.T,s={};s.types=o===null?null:o.types,N.T=s,Eh(e,!1,t,n);try{var c=i(),l=N.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Th(e,t,id(c,r),y2(e)):Th(e,t,r,y2(e))}catch(n){Th(e,t,{then:function(){},status:`rejected`,reason:n},y2())}finally{P.p=a,o!==null&&s.types!==null&&(o.types=s.types),N.T=o}}function hh(){}function gh(e,t,n,r){if(e.tag!==5)throw Error(i(476));mh(e,_h(e).queue,t,ge,n===null?hh:function(){return vh(e),n(r)})}function _h(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:ge},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function vh(e){var t=_h(e);t.next===null&&(t=e.alternate.memoizedState),Th(e,t.next.queue,{},y2())}function yh(){return hu(wx)}function bh(){return Cp().memoizedState}function xh(){return Cp().memoizedState}function Sh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=y2();e=af(n);var r=of(t,e,n);r!==null&&(S2(r,t,n),sf(r,t,n)),t={cache:Su()},e.payload=t;return}t=t.return}}function Ch(e,t,n){var r=y2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},eg(e)?tg(t,n):(n=gc(e,t,n,r))!==null&&(S2(n,e,r),ng(n,t,r))}function wh(e,t,n){Th(e,t,n,y2())}function Th(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(eg(e))tg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,is(s,o))return hc(e,t,i,0),my===null&&mc(),!1}catch{}if((n=gc(e,t,i,r))!==null)return S2(n,e,r),ng(n,t,r),!0}return!1}function Eh(e,t,n,r){if(r={lane:2,revertLane:g3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},eg(e)){if(t)throw Error(i(479))}else(t=gc(e,n,r,2))!==null&&S2(t,e,2)}function eg(e){var t=e.alternate;return e===U||t!==null&&t===U}function tg(e,t){sp=op=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ng(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,dn(e,n)}}var rg={readContext:hu,use:Ep,useCallback:pp,useContext:pp,useEffect:pp,useImperativeHandle:pp,useLayoutEffect:pp,useInsertionEffect:pp,useMemo:pp,useReducer:pp,useRef:pp,useState:pp,useDebugValue:pp,useDeferredValue:pp,useTransition:pp,useSyncExternalStore:pp,useId:pp,useHostTransitionStatus:pp,useFormState:pp,useActionState:pp,useOptimistic:pp,useMemoCache:pp,useCacheRefresh:pp,useEffectEvent:pp},ig={readContext:hu,use:Ep,useCallback:function(e,t){return Sp().memoizedState=[e,t===void 0?null:t],e},useContext:hu,useEffect:nh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),eh(4194308,4,sh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return eh(4194308,4,e,t)},useInsertionEffect:function(e,t){eh(4,2,e,t)},useMemo:function(e,t){var n=Sp();t=t===void 0?null:t;var r=e();if(cp){St(!0);try{e()}finally{St(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Sp();if(n!==void 0){var i=n(t);if(cp){St(!0);try{n(t)}finally{St(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ch.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=Sp();return e={current:e},t.memoizedState=e},useState:function(e){e=dm(e);var t=e.queue,n=wh.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:lh,useDeferredValue:function(e,t){return fh(Sp(),e,t)},useTransition:function(){var e=dm(!1);return e=mh.bind(null,U,e.queue,!0,!1),Sp().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,a=Sp();if(H){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),my===null)throw Error(i(349));q&127||om(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,nh(cm.bind(null,r,o,e),[e]),r.flags|=2048,Tm(9,{destroy:void 0},sm.bind(null,r,o,n,t),null),n},useId:function(){var e=Sp(),t=my.identifierPrefix;if(H){var n=ml,r=pl;n=(r&~(1<<32-Ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=lp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=fp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:yh,useFormState:bm,useActionState:bm,useOptimistic:function(e){var t=Sp();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Eh.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:em,useCacheRefresh:function(){return Sp().memoizedState=Sh.bind(null,U)},useEffectEvent:function(e){var t=Sp(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},ag={readContext:hu,use:Ep,useCallback:uh,useContext:hu,useEffect:rh,useImperativeHandle:ch,useInsertionEffect:ah,useLayoutEffect:oh,useMemo:dh,useReducer:nm,useRef:Em,useState:function(){return nm(tm)},useDebugValue:lh,useDeferredValue:function(e,t){return ph(Cp(),ip.memoizedState,e,t)},useTransition:function(){var e=nm(tm)[0],t=Cp().memoizedState;return[typeof e==`boolean`?e:Tp(e),t]},useSyncExternalStore:am,useId:bh,useHostTransitionStatus:yh,useFormState:xm,useActionState:xm,useOptimistic:function(e,t){return fm(Cp(),ip,e,t)},useMemoCache:em,useCacheRefresh:xh,useEffectEvent:ih},og={readContext:hu,use:Ep,useCallback:uh,useContext:hu,useEffect:rh,useImperativeHandle:ch,useInsertionEffect:ah,useLayoutEffect:oh,useMemo:dh,useReducer:im,useRef:Em,useState:function(){return im(tm)},useDebugValue:lh,useDeferredValue:function(e,t){var n=Cp();return ip===null?fh(n,e,t):ph(n,ip.memoizedState,e,t)},useTransition:function(){var e=im(tm)[0],t=Cp().memoizedState;return[typeof e==`boolean`?e:Tp(e),t]},useSyncExternalStore:am,useId:bh,useHostTransitionStatus:yh,useFormState:wm,useActionState:wm,useOptimistic:function(e,t){var n=Cp();return ip===null?(n.baseState=e,[e,n.queue.dispatch]):fm(n,ip,e,t)},useMemoCache:em,useCacheRefresh:xh,useEffectEvent:ih};function sg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var cg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=y2(),i=af(r);i.payload=t,n!=null&&(i.callback=n),(t=of(e,i,r))!==null&&(S2(t,e,r),sf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=y2(),i=af(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=of(e,i,r))!==null&&(S2(t,e,r),sf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=y2(),r=af(n);r.tag=2,t!=null&&(r.callback=t),(t=of(e,r,n))!==null&&(S2(t,e,n),sf(t,e,n))}};function lg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!as(n,r)||!as(i,a):!0}function ug(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&cg.enqueueReplaceState(t,t.state,null)}function dg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function fg(e){uc(e)}function pg(e){console.error(e)}function mg(e){uc(e)}function hg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function gg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function _g(e,t,n){return n=af(n),n.tag=3,n.payload={element:null},n.callback=function(){hg(e,t)},n}function vg(e){return e=af(e),e.tag=3,e}function yg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){gg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){gg(t,n,r),typeof i!=`function`&&(o2===null?o2=new Set([this]):o2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function bg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&fu(t,n,a,!0),(n=yf.current)!==null){switch(n.tag){case 31:case 13:case 19:return bf===null?s4():n.alternate===null&&xy===0&&(xy=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===pd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),T4(e,r,a)),!1;case 22:return n.flags|=65536,r===pd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),T4(e,r,a)),!1}throw Error(i(435,n.tag))}return T4(e,r,a),s4(),!1}if(H)return(t=yf.current)===null?(r!==wl&&(t=Error(i(423),{cause:r}),iu(al(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=al(r,n),a=_g(e.stateNode,r,a),cf(e,a),xy!==4&&(xy=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==wl&&(e=Error(i(422),{cause:r}),iu(al(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=al(o,n),Ey===null?Ey=[o]:Ey.push(o),xy!==4&&(xy=2),t===null)return!0;r=al(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=_g(n.stateNode,r,e),cf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(o2===null||!o2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=vg(a),yg(a,e,n,r),cf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var xg=Error(i(461)),Sg=!1;function Cg(e,t,n,r){t.child=e===null?ef(t,null,n,r):Ed(t,e.child,n,r)}function wg(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return mu(t),r=hp(e,t,n,o,a,i),s=yp(),e!==null&&!Sg?(bp(e,t,i),w_(e,t,i)):(H&&s&&_l(t),t.flags|=1,Cg(e,t,r,i),t.child)}function Tg(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Cc(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Eg(e,t,a,r,i)):(e=Ec(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!T_(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?as:n,n(o,r)&&e.ref===t.ref)return w_(e,t,i)}return t.flags|=1,e=wc(a,r),e.ref=t.ref,e.return=t,t.child=e}function Eg(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(as(a,r)&&e.ref===t.ref){if(Sg=!1,t.pendingProps=r=a,T_(e,i))e.flags&131072&&(Sg=!0);else return t.lanes=e.lanes,w_(e,t,i)}}return s_(e,t,n,r,i)}function e_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return n_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&cd(t,a===null?null:a.cachePool),a===null?_f():gf(t,a),Cf(t);else return r=t.lanes=536870912,n_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&cd(t,null),_f(),wf()):(cd(t,a.cachePool),gf(t,a),wf(),t.memoizedState=null);return Cg(e,t,i,n),t.child}function t_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function n_(e,t,n,r,i){var a=sd();return a=a===null?null:{parent:xu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&cd(t,null),_f(),Cf(t),e!==null&&fu(e,t,r,!0),t.childLanes=i,null}function r_(e,t){return t=g_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function i_(e,t,n){return Ed(t,e.child,null,n),e=r_(t,t.pendingProps),e.flags|=2,Tf(t),t.memoizedState=null,e}function a_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(H){if(r.mode===`hidden`)return e=r_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},t_(null,e);if(Sf(t),(e=xl)?(e=c8(e,Cl),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:fl===null?null:{id:pl,overflow:ml},retryLane:536870912,hydrationErrors:null},n=nl(e),n.return=t,t.child=n,bl=t,xl=null)):e=null,e===null)throw Tl(t);return t.lanes=536870912,null}return r_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Sf(t),a){if(t.flags&256)t.flags&=-257,t=i_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Sg||fu(e,t,n,!1),a=(n&e.childLanes)!==0,Sg||a){if(mf.current===null){if((r=my)!==null&&(s=fn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,_c(e,s),S2(r,e,s),xg;s4()}t=i_(e,t,n)}else e=o.treeContext,xl=f8(s.nextSibling),bl=t,H=!0,Sl=null,Cl=!1,e!==null&&yl(t,e),t=r_(t,r),t.flags|=0x8001000;return t}return e=wc(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function o_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function s_(e,t,n,r,i){return mu(t),n=hp(e,t,n,r,void 0,i),r=yp(),e!==null&&!Sg?(bp(e,t,i),w_(e,t,i)):(H&&r&&_l(t),t.flags|=1,Cg(e,t,n,i),t.child)}function c_(e,t,n,r,i,a){return mu(t),t.updateQueue=null,n=_p(t,r,n,i),gp(e),r=yp(),e!==null&&!Sg?(bp(e,t,a),w_(e,t,a)):(H&&r&&_l(t),t.flags|=1,Cg(e,t,n,a),t.child)}function l_(e,t,n,r,i){if(mu(t),t.stateNode===null){var a=bc,o=n.contextType;typeof o==`object`&&o&&(a=hu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=cg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},nf(t),o=n.contextType,a.context=typeof o==`object`&&o?hu(o):bc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(sg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&cg.enqueueReplaceState(a,a.state,null),df(t,r,a,i),uf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=dg(n,s);a.props=c;var l=a.context,u=n.contextType;o=bc,typeof u==`object`&&u&&(o=hu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&ug(t,a,r,o),tf=!1;var f=t.memoizedState;a.state=f,df(t,r,a,i),uf(),l=t.memoizedState,s||f!==l||tf?(typeof d==`function`&&(sg(t,n,d,r),l=t.memoizedState),(c=tf||lg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,rf(e,t),o=t.memoizedProps,u=dg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=bc,typeof l==`object`&&l&&(c=hu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&ug(t,a,r,c),tf=!1,f=t.memoizedState,a.state=f,df(t,r,a,i),uf();var p=t.memoizedState;o!==d||f!==p||tf||e!==null&&e.dependencies!==null&&pu(e.dependencies)?(typeof s==`function`&&(sg(t,n,s,r),p=t.memoizedState),(u=tf||lg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&pu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,o_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ed(t,e.child,null,i),t.child=Ed(t,null,n,i)):Cg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=w_(e,t,i),e}function u_(e,t,n,r){return nu(),t.flags|=256,Cg(e,t,n,r),t.child}var d_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function f_(e){return{baseLanes:e,cachePool:ld()}}function p_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=J),e}function m_(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(Ef.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(H){if(a?xf(t):wf(),(e=xl)?(e=c8(e,Cl),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:fl===null?null:{id:pl,overflow:ml},retryLane:536870912,hydrationErrors:null},n=nl(e),n.return=t,t.child=n,bl=t,xl=null)):e=null,e===null)throw Tl(t);return t.lanes=u8(e)?32:536870912,null}return o=r.children,r=r.fallback,a?(wf(),a=t.mode,o=g_({mode:`hidden`,children:o},a),r=el(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=f_(n),r.childLanes=p_(e,s,n),t.memoizedState=d_,t_(null,r)):(xf(t),h_(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(xf(t),t.flags&=-257,__(e,t,c)):t.memoizedState===null?(wf(),o=a.fallback,s=t.mode,a=g_({mode:`visible`,children:a.children},s),o=el(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,Ed(t,e.child,null,c),a=t.child,a.memoizedState=f_(c),a.childLanes=p_(e,r,c),t.memoizedState=d_,t_(null,a)):(wf(),t.child=e.child,t.flags|=128,null);if(xf(t),u8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,iu({value:a,source:null,stack:null})),__(e,t,c)}if(Sg||fu(e,t,c,!1),r=(c&e.childLanes)!==0,Sg||r){if(mf.current!==null)return __(e,t,c);if((r=my)!==null&&(a=fn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,_c(e,a),S2(r,e,a),xg;return l8(o)||s4(),__(e,t,c)}return l8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,xl=f8(o.nextSibling),bl=t,H=!0,Sl=null,Cl=!1,e!==null&&yl(t,e),t=h_(t,a.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return a?(wf(),a=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=wc(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(a=el(a,o,n,null),a.flags|=2):a=wc(l,a),a.return=t,r.return=t,r.sibling=a,t.child=r,t_(null,r),r=t.child,(a=e.child.memoizedState)===null?a=f_(n):((o=a.cachePool)===null?o=ld():(c=xu._currentValue,o=o.parent===c?o:{parent:c,pool:c}),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=p_(e,s,n),t.memoizedState=d_,t_(e.child,r)):(xf(t),n=e.child,e=n.sibling,n=wc(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function h_(e,t){return t=g_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function g_(e,t){return e=Sc(22,e,null,t),e.lanes=0,e}function __(e,t,n){return Ed(t,e.child,null,n),e=h_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function v_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),uu(e.return,t,n)}function y_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&np(n)===null&&(t=e),e=e.sibling}return t}function b_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function x_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function S_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ef.current;if(t.flags&128)return ep(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ep(t,o),i===`backwards`&&e!==null?(x_(e),Cg(e,t,r,n),x_(e)):Cg(e,t,r,n),r=H?ll:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&v_(e,n,t);else if(e.tag===19)v_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=y_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,x_(t)),b_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&np(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}b_(t,!0,n,null,a,r);break;case`together`:b_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=y_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),b_(t,!1,i,n,a,r)}return t.child}function C_(e,t,n){var r=t.pendingProps;return cu(t,t.type,r.value),Cg(e,t,r.children,n),t.child}function w_(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Sy|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(fu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=wc(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wc(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function T_(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&pu(e))}function E_(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Sg=!0;else{if(!T_(e,n)&&!(t.flags&128))return Sg=!1,function(e,t,n){switch(t.tag){case 3:Ce(t,t.stateNode.containerInfo),cu(t,xu,e.memoizedState.cache),nu();break;case 27:case 5:we(t);break;case 4:Ce(t,t.stateNode.containerInfo);break;case 10:cu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Sf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return xf(t),t.flags|=128,null;r=fu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?m_(e,t,n):(xf(t),(e=w_(e,t,n))===null?null:e.sibling)}xf(t);break;case 19:if(t.flags&128)return S_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(fu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return S_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ep(t,Ef.current),r)break;return null;case 22:return t.lanes=0,e_(e,t,n,t.pendingProps);case 24:cu(t,xu,e.memoizedState.cache)}return w_(e,t,n)}(e,t,n);Sg=!!(e.flags&131072)}}else Sg=!1,H&&t.flags&1048576&&gl(t,ll,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=gd(t.elementType),t.type=e,typeof e==`function`)Cc(e)?(r=dg(e,r),t.tag=1,t=l_(null,t,e,r,n)):(t.tag=0,t=s_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===te){t.tag=11,t=wg(null,t,e,r,n);break e}if(a===ie){t.tag=14,t=Tg(null,t,e,r,n);break e}if(a===M){t.tag=10,t.type=e,t=C_(null,t,n);break e}}throw t=me(e)||e,Error(i(306,t,``))}}return t;case 0:return s_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=dg(r,t.pendingProps),l_(e,t,r,a,n);case 3:e:{if(Ce(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,rf(e,t),df(t,r,null,n);var s=t.memoizedState;if(r=s.cache,cu(t,xu,r),r!==o.cache&&du(t,[xu],n,!0),uf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=u_(e,t,r,n);break e}if(r!==a){a=al(Error(i(424)),t),iu(a),t=u_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,xl=f8(e.firstChild),bl=t,H=!0,Sl=null,Cl=!0,n=ef(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(nu(),r===a){t=w_(e,t,n);break e}Cg(e,t,r,n)}t=t.child}return t;case 26:return o_(e,t),e===null?(n=T8(t.type,null,t.pendingProps,null))?t.memoizedState=n:H||(t.stateNode=y6(t.type,t.pendingProps,L.current,t)):t.memoizedState=T8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return we(t),e===null&&H&&(r=t.stateNode=g8(t.type,t.pendingProps,L.current),bl=t,Cl=!0,a=xl,tb(t.type)?(p8=a,xl=f8(r.firstChild)):xl=a),Cg(e,t,t.pendingProps.children,n),o_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&H&&((a=r=xl)&&((r=o8(r,t.type,t.pendingProps,Cl))===null?a=!1:(t.stateNode=r,bl=t,xl=f8(r.firstChild),Cl=!1,a=!0)),a||Tl(t)),we(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,b6(a,o)?r=null:s!==null&&b6(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=hp(e,t,vp,null,null,n),wx._currentValue=a),o_(e,t),Cg(e,t,r,n),t.child;case 6:return e===null&&H&&((e=n=xl)&&((n=s8(n,t.pendingProps,Cl))===null?e=!1:(t.stateNode=n,bl=t,xl=null,e=!0)),e||Tl(t)),null;case 13:return m_(e,t,n);case 4:return Ce(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ed(t,null,r,n):Cg(e,t,r,n),t.child;case 11:return wg(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,o_(e,t),Cg(e,t,r,n),t.child;case 8:case 12:return Cg(e,t,t.pendingProps.children,n),t.child;case 10:return C_(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,mu(t),a=hu(a),r=r(a),t.flags|=1,Cg(e,t,r,n),t.child;case 14:return Tg(e,t,t.type,t.pendingProps,n);case 15:return Eg(e,t,t.type,t.pendingProps,n);case 19:return S_(e,t,n);case 31:return a_(e,t,n);case 22:return e_(e,t,n,t.pendingProps);case 24:return mu(t),r=hu(xu),e===null?((a=sd())===null&&(a=my,o=Su(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},nf(t),cu(t,xu,a)):((e.lanes&n)!==0&&(rf(e,t),df(t,null,null,n),uf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,cu(t,xu,r),r!==a.cache&&du(t,[xu],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),cu(t,xu,r))),Cg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:H&&_l(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:o_(e,t),Cg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function e1(e){e.flags|=4}function t1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?fx(t,r):fx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(i4())e.flags|=8192;else throw _d=pd,dd}}else e.flags&=-16777217}function n1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!px(t)){if(i4())e.flags|=8192;else throw _d=pd,dd}}function r1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:cn(),e.lanes|=t,Ty|=t)}function i1(e,t){if(!H)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function a1(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function o1(e,t,n){var r=t.pendingProps;switch(vl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return a1(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),lu(xu),R(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(tu(t)?e1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ru())),a1(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(e1(t),o===null?(a1(t),t1(t,a,null,r,n)):(a1(t),n1(t,o))):o?o===e.memoizedState?(a1(t),t.flags&=-16777217):(e1(t),a1(t),n1(t,o)):((e=e.memoizedProps)!==r&&e1(t),a1(t),t1(t,a,e,r,n)),null;case 27:if(Te(t),n=L.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&e1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return a1(t),t.subtreeFlags&=-33554433,null}e=I.current,tu(t)?El(t,e):(e=g8(a,r,n),t.stateNode=e,e1(t))}return a1(t),t.subtreeFlags&=-33554433,null;case 5:if(Te(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&e1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return a1(t),t.subtreeFlags&=-33554433,null}if(o=I.current,tu(t))El(t,o);else{var s=g6(L.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[vn]=t,o[yn]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,u6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&e1(t)}}return a1(t),t.subtreeFlags&=-33554433,t1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&e1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=L.current,tu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=bl)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[vn]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||Tl(t,!0)}else e=g6(e).createTextNode(r),e[vn]=t,t.stateNode=e}return a1(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=tu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[vn]=t}else nu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;a1(t),e=!1}else n=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Tf(t),t):(Tf(t),null);if(t.flags&128)throw Error(i(558))}return a1(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=tu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[vn]=t}else nu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;a1(t),a=!1}else a=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Tf(t),t):(Tf(t),null)}return Tf(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),r1(t,t.updateQueue),a1(t),null);case 4:return R(),e===null&&T3(t.stateNode.containerInfo),t.flags|=67108864,a1(t),null;case 10:return lu(t.type),a1(t),null;case 19:if(tp(t),(r=t.memoizedState)===null)return a1(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)i1(r,!1);else{if(xy!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=np(e))!==null){for(t.flags|=128,i1(r,!1),e=o.updateQueue,t.updateQueue=e,r1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Tc(n,e),n=n.sibling;return ep(t,Ef.current&1|2),H&&hl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&dt()>i2&&(t.flags|=128,a=!0,i1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=np(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,r1(t,e),i1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!H)return a1(t),null}else 2*dt()-r.renderingStartTime>i2&&n!==536870912&&(t.flags|=128,a=!0,i1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=dt(),e.sibling=null,o=Ef.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||H?ep(t,o):(n=o,F(yf,t),F(Ef,n),bf===null&&(bf=t)),H&&hl(t,r.treeForkCount),e}return a1(t),null;case 22:case 23:return Tf(t),vf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(a1(t),t.subtreeFlags&6&&(t.flags|=8192)):a1(t),(n=t.updateQueue)!==null&&r1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&be(od),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),lu(xu),a1(t),null;case 25:return null;case 30:return t.flags|=33554432,a1(t),null}throw Error(i(156,t.tag))}function s1(e,t){switch(vl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return lu(xu),R(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Te(t),null;case 31:if(t.memoizedState!==null){if(Tf(t),t.alternate===null)throw Error(i(340));nu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(Tf(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));nu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return tp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return R(),null;case 10:return lu(t.type),null;case 22:case 23:return Tf(t),vf(),e!==null&&be(od),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return lu(xu),null;default:return null}}function c1(e,t){switch(vl(t),t.tag){case 3:lu(xu),R();break;case 26:case 27:case 5:Te(t);break;case 4:R();break;case 31:t.memoizedState!==null&&Tf(t);break;case 13:Tf(t);break;case 19:tp(t);break;case 10:lu(t.type);break;case 22:case 23:Tf(t),vf(),e!==null&&be(od);break;case 24:lu(xu)}}function l1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){X(t,t.return,e)}}function u1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){X(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){X(t,t.return,e)}}function d1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{pf(t,n)}catch(t){X(e,e.return,t)}}}function f1(e,t,n){n.props=dg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){X(e,t,n)}}function p1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=sc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=fb(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new pb(e);f(e.child,!1,t8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){X(e,t,n)}}function m1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){X(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){X(e,t,n)}else n.current=null}}function h1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)r8(e.stateNode,t[n])}function g1(e){for(var t=e.return;t!==null&&(y1(t)&&r8(e.stateNode,t.stateNode),!v1(t));)t=t.return}function _1(e){for(var t=e.return;t!==null&&(y1(t)&&i8(e.stateNode,t.stateNode),!v1(t));)t=t.return}function v1(e){return e.tag===5||e.tag===3||e.tag===27}function y1(e){return e&&e.tag===7&&e.stateNode!==null}function b1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){X(e,e.return,t)}}function x1(e,t,n){try{var r=e.stateNode;f6(r,e.type,n,t),r[yn]=t}catch(t){X(e,e.return,t)}}function S1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&tb(e.type)||e.tag===4}function C1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||S1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&tb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function w1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ui)),h1(e,r),V=!0;else if(i!==4&&(i===27&&(h1(e,r),r=null,tb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(w1(e,t,n,r),e=e.sibling;e!==null;)w1(e,t,n,r),e=e.sibling}function T1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),h1(e,r),V=!0;else if(i!==4&&(i===27&&(h1(e,r),r=null,tb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(T1(e,t,n,r),e=e.sibling;e!==null;)T1(e,t,n,r),e=e.sibling}function E1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);u6(t,r,n),t[vn]=e,t[yn]=n}catch(t){X(e,e.return,t)}}var e0=!1,t0=null;function n0(e){(e.tag===30||e.subtreeFlags&33554432)&&(e0=!0)}var r0=null;function i0(){var e=r0;return r0=null,e}var a0=0;function o0(e,t,n,r,i){return a0=0,s0(e.child,t,n,r,i)}function s0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=sb(o);r.push(s),s.view&&(a=!0)}else a||sb(o).view&&(a=!0);e0=!0,ib(o,a0===0?t:t+`_`+a0,n),a0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||s0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function c0(e,t){for(;e!==null;)e.tag===5?ab(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||c0(e.child,t),e=e.sibling}function l0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(l0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=lc(t.default,t.share))!==`none`&&(o0(e,n,t,null,!1)||c0(e.child,!1))}e=e.sibling}}function u0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=sc(r,n),a=lc(r.default,n.paired?r.share:r.enter);a===`none`?l0(e):o0(e,i,a,null,!1)?(l0(e),n.paired||t||x2(e,r.onEnter)):c0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)u0(e,t),e=e.sibling;else l0(e)}function d0(e){if(t0!==null&&t0.size!==0){var t=t0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=lc(n.default,n.share);if(a!==`none`&&(o0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,x2(e,n.onShare)):c0(e.child,!1)),t.delete(r),t.size===0)break}}}d0(e)}e=e.sibling}}}function f0(e){if(e.tag===30){var t=e.memoizedProps,n=sc(t,e.stateNode),r=t0===null?void 0:t0.get(n),i=lc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(o0(e,n,i,null,!1)?r===void 0?x2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,t0.delete(n),x2(e,t.onShare)):c0(e.child,!1)),t0!==null&&d0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)f0(e),e=e.sibling;else t0!==null&&d0(e)}function p0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=sc(t,e.stateNode);t=lc(t.default,t.update),e.flags&=-5,t!==`none`&&o0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&p0(e);e=e.sibling}}function m0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,c0(e.child,!1))}m0(e)}e=e.sibling}}function h0(e){if(e.tag===30)e.stateNode.paired=null,c0(e.child,!1),m0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)h0(e),e=e.sibling;else m0(e)}function g0(e){for(e=e.child;e!==null;)e.tag===30?c0(e.child,!1):e.subtreeFlags&33554432&&g0(e),e=e.sibling}function _0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&a0<a.length){var l=a[a0],u=sb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&ib(c,a0===0?n:n+`_`+a0,i),s&&e.flags&4||(r0===null&&(r0=[]),r0.push(c,a0===0?r:r+`_`+a0,t.memoizedProps)),a0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:_0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function v0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=sc(n,r),a=lc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(cb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;a0=0,i=_0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||x2(e,n.onUpdate))}else e.subtreeFlags&33554432&&v0(e,t);e=e.sibling}}var y0=!1,W=!1,b0=!1,x0=!1,S0=typeof WeakSet==`function`?WeakSet:Set,C0=null,w0=!1,T0=!1,E0=!1,ev=!1;function tv(e,t,n){if(e=e.containerInfo,m6=i5,e=us(e),ds(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(h6={focusedElem:e,selectionRange:r},i5=!1,n=(n&335544064)===n,C0=t,t=n?9270:1024;C0!==null;){if(e=C0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&f0(r[a]);if(e.alternate===null&&e.flags&2)n&&n0(e),nv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&f0(r),nv(n);continue}if(r!==null&&r.memoizedState!==null){n&&n0(e),nv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,C0=r):(n&&p0(e),nv(n))}}t0=null}function nv(e){for(;C0!==null;){var t=C0,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=dg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){X(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)a8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:a8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=sc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=lc(a.default,a.update))!==`none`&&o0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,C0=r;break}C0=t.return}}function rv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Sv(e,n),r&4&&l1(5,n);break;case 1:if(Sv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){X(n,n.return,e)}else{var i=dg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){X(n,n.return,e)}}}r&64&&d1(n),r&512&&p1(n,n.return);break;case 3:if(Sv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{pf(e,t)}catch(e){X(n,n.return,e)}}break;case 27:t===null&&r&4&&E1(n);case 26:case 5:Sv(e,n),t===null&&r&4&&b1(n),r&512&&p1(n,n.return);break;case 12:Sv(e,n);break;case 31:Sv(e,n),r&4&&fv(e,n);break;case 13:Sv(e,n),r&4&&pv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=t3.bind(null,n),d8(e,n));break;case 22:if(!(r=n.memoizedState!==null||y0)){var a=t!==null&&t.memoizedState!==null||W;t=y0,i=W,y0=r,(W=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),wv(e,n,r)):Sv(e,n),y0=t,W=i}break;case 30:Sv(e,n),r&512&&p1(n,n.return);break;case 7:r&512&&p1(n,n.return);default:Sv(e,n)}}function iv(e,t){for(e=e.child;e!==null;)av(e,t),e=e.sibling}function av(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){X(e,e.return,t)}ov(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,V=!0}catch(t){X(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?rb(s,!0):rb(e.stateNode,!1)}catch(t){X(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&iv(e,t);break;default:iv(e,t)}}function ov(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:av(n,r);break e;case 22:n.memoizedState===null&&ov(n,r);break e;default:ov(n,r)}}e=e.sibling}}function sv(e){var t=e.alternate;t!==null&&(e.alternate=null,sv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&er(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cv=null,lv=!1;function uv(e,t,n){for(n=n.child;n!==null;)dv(e,t,n),n=n.sibling}function dv(e,t,n){if(xt&&typeof xt.onCommitFiberUnmount==`function`)try{xt.onCommitFiberUnmount(bt,n)}catch{}switch(n.tag){case 26:W||m1(n,t),uv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!W&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:W||m1(n,t),_1(n);var r=cv,i=lv;tb(n.type)&&(cv=n.stateNode,lv=!1),uv(e,t,n),_8(n.stateNode,n.type,n.memoizedProps),cv=r,lv=i;break;case 5:W||m1(n,t),_1(n);case 6:if(n.tag===6&&_1(n),r=cv,i=lv,cv=null,uv(e,t,n),cv=r,lv=i,cv!==null){if(lv)try{(cv.nodeType===9?cv.body:cv.nodeName===`HTML`?cv.ownerDocument.body:cv).removeChild(n.stateNode),V=!0}catch(e){X(n,t,e)}else try{cv.removeChild(n.stateNode),V=!0}catch(e){X(n,t,e)}}break;case 18:cv!==null&&(lv?(e=cv,nb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),n7(e)):nb(cv,n.stateNode));break;case 4:r=cv,i=lv,cv=n.stateNode.containerInfo,lv=!0,uv(e,t,n),cv=r,lv=i;break;case 0:case 11:case 14:case 15:u1(2,n,t),W||u1(4,n,t),uv(e,t,n);break;case 1:W||(m1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&f1(n,t,r)),uv(e,t,n);break;case 21:uv(e,t,n);break;case 22:W=(r=W)||n.memoizedState!==null,uv(e,t,n),W=r;break;case 30:m1(n,t),uv(e,t,n);break;case 7:W||m1(n,t),uv(e,t,n);break;default:uv(e,t,n)}}function fv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{n7(e)}catch(e){X(t,t.return,e)}}}function pv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{n7(e)}catch(e){X(t,t.return,e)}}function mv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new S0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new S0),t;default:throw Error(i(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=n3.bind(null,e,t);t.then(r,r)}})}function hv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(tb(l.type)){cv=l.stateNode,lv=!1;break e}break;case 5:cv=l.stateNode,lv=!1;break e;case 3:case 4:cv=l.stateNode.containerInfo,lv=!0;break e}l=l.return}if(cv===null)throw Error(i(160));dv(s,c,o),cv=null,lv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_v(t,e,n),t=t.sibling}var gv=null;function _v(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}hv(t,e,n),vv(e),a&4&&(u1(3,e,e.return),l1(3,e),u1(5,e,e.return));break;case 1:hv(t,e,n),vv(e),a&512&&(W||r===null||m1(r,r.return)),a&64&&y0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=gv,hv(t,e,n),vv(e),a&512&&(W||r===null||m1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(y0)e.stateNode=y6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[Tn]||r[vn]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),u6(r,t,n),r[vn]=e,ar(r),t=r;break e;case`link`:if(o=ux(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),u6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=ux(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),u6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[vn]=e,ar(r),t=r}e.stateNode=t}}else y0||dx(o,e.type,e.stateNode)}else e.stateNode=ax(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&x1(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||W||t.parentNode.removeChild(t):a.count--,n===null?y0||dx(o,e.type,e.stateNode):ax(o,n,e.memoizedProps))}break;case 27:hv(t,e,n),vv(e),a&512&&(W||r===null||m1(r,r.return)),r!==null&&a&4&&x1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=b0,b0=!1,hv(t,e,n),b0=o,vv(e),a&512&&(W||r===null||m1(r,r.return)),e.flags&32){t=e.stateNode;try{ni(t,``),V=!0}catch(t){X(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,x1(e,t,r===null?t:r.memoizedProps)),a&1024&&(x0=!0);break;case 6:if(hv(t,e,n),vv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,V=!0}catch(t){X(e,e.return,t)}}break;case 3:if(V=!1,lx=null,o=gv,gv=x8(t.containerInfo),hv(t,e,n),gv=o,vv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{n7(t.containerInfo)}catch(t){X(e,e.return,t)}x0&&(x0=!1,yv(e)),V=!1;break;case 4:a=b0,b0=y0,r=pr(),o=gv,gv=x8(e.stateNode.containerInfo),hv(t,e,n),vv(e),gv=o,V&&T0&&(E0=!0),V=r,b0=a;break;case 12:hv(t,e,n),vv(e);break;case 31:hv(t,e,n),vv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 13:hv(t,e,n),vv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(n2=dt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=y0,l=W,u=b0;y0=c||o,b0=u||o,W=l||s,hv(t,e,n),W=l,b0=u,y0=c,vv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||y0||W||(t=s||W,n=y0,r=W,y0=o||y0,W=t,Cv(e,2),y0=n,W=r),!o&&b0||iv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,mv(e,n));break;case 19:hv(t,e,n),vv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 30:a&512&&(W||r===null||m1(r,r.return)),a=pr(),o=T0,s=(n&335544064)===n,c=e.memoizedProps,T0=s&&lc(c.default,c.update)!==`none`,hv(t,e,n),vv(e),s&&r!==null&&V&&(e.flags|=4),T0=o,V=a;break;case 21:break;case 7:a&512&&(W||r===null||m1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:hv(t,e,n),vv(e)}}function vv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(S1(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(y1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(v1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;T1(e,C1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ni(l,``),n.flags&=-33),T1(e,C1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;w1(e,C1(e),u,s);break;default:throw Error(i(161))}}catch(t){X(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,i5=!0,t.reset(),i5=!1),e=e.sibling}}function bv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xv(t,e),t=t.sibling;else v0(t,!1)}function xv(e,t){var n=e.alternate;if(n===null)u0(e,!1);else switch(e.tag){case 3:if(ev=w0=!1,i0(),bv(t,e),!w0&&!E0){if((e=r0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ab(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),ev=!0}r0=null;break;case 5:bv(t,e);break;case 4:r=w0,w0=!1,bv(t,e),w0&&(E0=!0),w0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?bv(t,e):u0(e,!1));break;case 30:r=w0,i=i0(),w0=!1,bv(t,e),w0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=sc(a,o),o=sc(n.memoizedProps,o);var s=lc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,a0=0,t=_0(e,n,t,o,s,a,!0),a0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(x2(e,e.memoizedProps.onUpdate),r0=i):i!==null&&(i.push.apply(i,r0),r0=i),w0=e.flags&32?!0:r;break;default:bv(t,e)}}function Sv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)rv(e,t.alternate,t),t=t.sibling}function Cv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:u1(4,n,n.return),Cv(n,r);break;case 1:m1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&f1(n,n.return,i),Cv(n,r);break;case 27:r&2&&_8(n.stateNode,n.type,n.memoizedProps);case 5:m1(n,n.return),n.tag!==5&&n.tag!==27||_1(n),Cv(n,r);break;case 6:_1(n);break;case 26:m1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||W||i.parentNode.removeChild(i),Cv(n,r);break;case 22:n.memoizedState===null&&Cv(n,r);break;case 30:m1(n,n.return),Cv(n,r);break;case 7:m1(n,n.return);default:Cv(n,r)}e=e.sibling}}function wv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:wv(i,a,n),l1(4,a);break;case 1:if(wv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){X(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ff(l[i],c)}catch(e){X(r,r.return,e)}}s&&o&64&&d1(a),p1(a,a.return);break;case 27:n&2&&E1(a);case 5:a.tag!==5&&a.tag!==27||g1(a),wv(i,a,n),s&&r===null&&o&4&&b1(a),p1(a,a.return);break;case 6:g1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||y0||dx(x8(c.ownerDocument),a.type,c),wv(i,a,n),s&&r===null&&o&4&&b1(a),p1(a,a.return);break;case 12:wv(i,a,n);break;case 31:wv(i,a,n),s&&o&4&&fv(i,a);break;case 13:wv(i,a,n),s&&o&4&&pv(i,a);break;case 22:a.memoizedState===null&&wv(i,a,n),p1(a,a.return);break;case 30:wv(i,a,n),p1(a,a.return);break;case 7:p1(a,a.return);default:wv(i,a,n)}t=t.sibling}}function Tv(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Cu(n))}function Ev(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&Cu(e))}function ey(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ty(e,t,n,r),t=t.sibling;else i&&g0(t)}function ty(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&h0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ey(e,t,n,r),a&2048&&l1(9,t);break;case 1:ey(e,t,n,r);break;case 3:ey(e,t,n,r),i&&ev&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&Cu(a)));break;case 12:if(a&2048){ey(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){X(t,t.return,e)}}else ey(e,t,n,r);break;case 31:case 13:ey(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&h0(t),o._visibility&2?ey(e,t,n,r):(o._visibility|=2,ny(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&h0(s),o._visibility&2?ey(e,t,n,r):ry(e,t)),a&2048&&Tv(s,t);break;case 24:ey(e,t,n,r),a&2048&&Ev(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(c0(a.child,!0),c0(t.child,!0)),ey(e,t,n,r);break;default:ey(e,t,n,r)}}function ny(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ny(a,o,s,c,i),l1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ny(a,o,s,c,i)):u._visibility&2?ny(a,o,s,c,i):ry(a,o),i&&l&2048&&Tv(o.alternate,o);break;case 24:ny(a,o,s,c,i),i&&l&2048&&Ev(o.alternate,o);break;default:ny(a,o,s,c,i)}t=t.sibling}}function ry(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:ry(n,r),i&2048&&Tv(r.alternate,r);break;case 24:ry(n,r),i&2048&&Ev(r.alternate,r);break;default:ry(n,r)}t=t.sibling}}var iy=8192;function ay(e,t,n){if(e.subtreeFlags&iy)for(e=e.child;e!==null;)oy(e,t,n),e=e.sibling}function oy(e,t,n){switch(e.tag){case 26:ay(e,t,n),e.flags&iy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&hx(n,e)):gx(n,gv,e.memoizedState,e.memoizedProps));break;case 5:ay(e,t,n),e.flags&iy&&(e=e.stateNode,(t&335544128)===t&&hx(n,e));break;case 3:case 4:var r=gv;gv=x8(e.stateNode.containerInfo),ay(e,t,n),gv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=iy,iy=16777216,ay(e,t,n),iy=r):ay(e,t,n));break;case 30:if((e.flags&iy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,t0===null&&(t0=new Map),t0.set(r,i)}ay(e,t,n);break;default:ay(e,t,n)}}function sy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function cy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];C0=r,dy(r,e)}sy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ly(e),e=e.sibling}function ly(e){switch(e.tag){case 0:case 11:case 15:cy(e),e.flags&2048&&u1(9,e,e.return);break;case 3:case 12:cy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,uy(e)):cy(e);break;default:cy(e)}}function uy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];C0=r,dy(r,e)}sy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:u1(8,t,t.return),uy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,uy(t));break;default:uy(t)}e=e.sibling}}function dy(e,t){for(;C0!==null;){var n=C0;switch(n.tag){case 0:case 11:case 15:u1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Cu(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,C0=r;else for(n=e;C0!==null;){r=C0;var i=r.sibling,a=r.return;if(sv(r),r===n){C0=null;break}if(i!==null){i.return=a,C0=i;break}C0=a}}}var fy={getCacheForType:function(e){var t=hu(xu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return hu(xu).controller.signal}},py=typeof WeakMap==`function`?WeakMap:Map,G=0,my=null,K=null,q=0,hy=0,gy=null,_y=!1,vy=!1,yy=!1,by=0,xy=0,Sy=0,Cy=0,wy=0,J=0,Ty=0,Ey=null,e2=null,t2=!1,n2=0,r2=0,i2=1/0,a2=null,o2=null,s2=0,c2=null,l2=null,u2=0,d2=0,f2=null,p2=null,m2=null,h2=null,g2=null,_2=0,v2=null;function y2(){return G&2&&q!==0?q&-q:N.T===null?hn():g3()}function b2(){if(J===0){if(!(q&536870912)||H){var e=en;!((en<<=1)&3932160)&&(en=262144),J=e}else J=536870912}return(e=yf.current)!==null&&(e.flags|=32),J}function x2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=fb(sc(e.memoizedProps,n))),h2===null&&(h2=[]),h2.push(t.bind(null,r))}}function S2(e,t,n){(e===my&&(hy===2||hy===9)||e.cancelPendingCommit!==null)&&(n4(e,0),E2(e,q,J,!1)),ln(e,n),G&2&&e===my||(e===my&&(!(G&2)&&(Cy|=n),xy===4&&E2(e,q,J,!1)),l3(e))}function C2(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||an(e,t),a=r?function(e,t){var n=G;G|=2;var r=a4(),a=o4();my!==e||q!==t?(a2=null,i2=dt()+500,n4(e,t)):vy=an(e,t);e:do try{if(hy!==0&&K!==null){t=K;var o=gy;t:switch(hy){case 1:hy=0,gy=null,p4(e,t,o,1);break;case 2:case 9:if(md(o)){hy=0,gy=null,f4(t);break}t=function(){hy!==2&&hy!==9||my!==e||(hy=7),l3(e)},o.then(t,t);break e;case 3:hy=7;break e;case 4:hy=5;break e;case 7:md(o)?(hy=0,gy=null,f4(t)):(hy=0,gy=null,p4(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?px(s):c.stateNode.complete){hy=0,gy=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,m4(u))}break t}}hy=0,gy=null,p4(e,t,o,5);break;case 6:hy=0,gy=null,p4(e,t,o,6);break;case 8:t4(),xy=6;break e;default:throw Error(i(462))}}u4();break}catch(t){r4(e,t)}while(1);return su=ou=null,N.H=r,N.A=a,G=n,K===null?(my=null,q=0,mc(),xy):0}(e,t):c4(e,t,!0),o=r;do{if(a===0){vy&&!r&&E2(e,t,0,!1);break}if(n=e.current.alternate,o&&!T2(n))a=c4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=Ey;var l=c.current.memoizedState.isDehydrated;if(l&&(n4(c,s).flags|=256),(s=c4(c,s,!1))!==2&&s!==6){if(yy&&!l){c.errorRecoveryDisabledLanes|=o,Cy|=o,a=4;break e}o=e2,e2=a,o!==null&&(e2===null?e2=o:e2.push.apply(e2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){n4(e,0),E2(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:E2(r,t,J,!_y);break e;case 2:e2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=n2+300-dt(),10<a)){if(E2(r,t,J,!_y),rn(r,0,!0)!==0)break e;u2=t,r.timeoutHandle=S6(w2.bind(null,r,n,e2,a2,t2,t,J,Cy,Ty,_y,o,`Throttled`,-0,0),a);break e}w2(r,n,e2,a2,t2,t,J,Cy,Ty,_y,o,null,-0,0)}break}}while(1);l3(e)}function w2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ui},t0=null,oy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=yx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?n2-dt():(a&4194048)===a?r2-dt():0,(m=function(e,t){return e.stylesheets&&e.count===0&&Sx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Sx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&_x===0&&(_x=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&p6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&p6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Sx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>_x?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(u2=a,e.cancelPendingCommit=m(g4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),E2(e,a,o,!l)):g4(e,t,a,n,r,i,o,s,c,l,u,d)}function T2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!is(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function E2(e,t,n,r){t=on(e,t),t&=~wy,t&=~Cy,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&un(e,n,t)}function e4(){return G&6?!0:(u3(0,!1),!1)}function t4(){if(K!==null){if(hy===0)var e=K.return;else e=K,su=ou=null,xp(e),bd=null,xd=0,e=K;for(;e!==null;)c1(e.alternate,e),e=e.return;K=null}}function n4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,C6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),u2=0,t4(),my=e,K=n=wc(e.current,null),q=t,hy=0,gy=null,_y=!1,vy=an(e,t),yy=!1,Ty=J=wy=Cy=Sy=xy=0,e2=Ey=null,t2=!1,by=on(e,t),mc(),n}function r4(e,t){U=null,N.H=rg,t===ud||t===fd?(t=vd(),hy=3):t===dd?(t=vd(),hy=4):hy=t===xg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,gy=t,K===null&&(xy=1,hg(e,al(t,e.current)))}function i4(){var e=yf.current;return e===null?!0:(q&4194048)===q?bf===null:(q&62914560)===q||q&536870912?e===bf:!1}function a4(){var e=N.H;return N.H=rg,e===null?rg:e}function o4(){var e=N.A;return N.A=fy,e}function s4(){xy=4,_y||(q&4194048)!==q&&yf.current!==null||(vy=!0),!(Sy&0x7ffffff)&&!(Cy&0x7ffffff)||my===null||E2(my,q,J,!1)}function c4(e,t,n){var r=G;G|=2;var i=a4(),a=o4();(my!==e||q!==t)&&(a2=null,n4(e,t)),t=!1;var o=xy;e:do try{if(hy!==0&&K!==null){var s=K,c=gy;switch(hy){case 8:t4(),o=6;break e;case 3:case 2:case 9:case 6:yf.current===null&&(t=!0);var l=hy;if(hy=0,gy=null,p4(e,s,c,l),n&&vy){o=0;break e}break;default:l=hy,hy=0,gy=null,p4(e,s,c,l)}}l4(),o=xy;break}catch(t){r4(e,t)}while(1);return t&&e.shellSuspendCounter++,su=ou=null,G=r,N.H=i,N.A=a,K===null&&(my=null,q=0,mc()),o}function l4(){for(;K!==null;)d4(K)}function u4(){for(;K!==null&&!lt();)d4(K)}function d4(e){var t=E_(e.alternate,e,by);e.memoizedProps=e.pendingProps,t===null?m4(e):K=t}function f4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=c_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=c_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:xp(t);var r=t;r===bl&&(H?(eu(r),r.tag===5&&r.stateNode!=null&&(xl=r.stateNode)):(eu(r),H=!0));default:c1(n,t),t=K=Tc(t,by),t=E_(n,t,by)}e.memoizedProps=e.pendingProps,t===null?m4(e):K=t}function p4(e,t,n,r){su=ou=null,xp(t),bd=null,xd=0;var i=t.return;try{if(bg(e,i,t,n,q)){xy=1,hg(e,al(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;xy=1,hg(e,al(n,e.current)),K=null;return}t.flags&32768?(H||r===1?e=!0:vy||q&536870912?e=!1:(_y=e=!0,(r===2||r===9||r===3||r===6)&&(r=yf.current)!==null&&r.tag===13&&(r.flags|=16384)),h4(t,e)):m4(t)}function m4(e){var t=e;do{if(t.flags&32768){h4(t,_y);return}e=t.return;var n=o1(t.alternate,t,by);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);xy===0&&(xy=5)}function h4(e,t){do{var n=s1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);xy=6,K=null}function g4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do C4();while(s2!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===my&&(K=my=null,q=0),l2=t,c2=e,u2=n,f2=a,p2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(d2=s,s|=pc,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&un(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),h2=null,(n&335544064)===n?(g2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(g2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return st(e,t)}(ht,function(){return w4(),null})):(e.callbackNode=null,e.callbackPriority=0),e0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=N.T,N.T=null,i=P.p,P.p=2,a=G,G|=4;try{tv(e,t,n)}finally{G=a,P.p=i,N.T=r}}s2=1,e0?m2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(lb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=mx(f))>_x){s.length=o;break}f=new Promise(ub.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,g2,y4,b4,v4,x4,w4,_4,null,null):(y4(),b4(),x4())}(e,t,n,s,c,l,f)}}function _4(e){s2!==0&&(0,c2.onRecoverableError)(e,{componentStack:null})}function v4(){s2===3&&(s2=0,xv(l2,c2),s2=4)}function y4(){if(s2===1){s2=0;var e=c2,t=l2,n=u2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=N.T,N.T=null;var i=P.p;P.p=2;var a=G;G|=4;try{T0=E0=!1,_v(t,e,n),n=h6;var o=us(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ls(s.ownerDocument.documentElement,s)){if(c!==null&&ds(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=cs(s,h),v=cs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}i5=!!m6,h6=m6=null}finally{G=a,P.p=i,N.T=r}}e.current=t,s2=2}}function b4(){if(s2===2){s2=0;var e=c2,t=l2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=N.T,N.T=null;var r=P.p;P.p=2;var i=G;G|=4;try{rv(e,t.alternate,t)}finally{G=i,P.p=r,N.T=n}}s2=3}}function x4(){if(s2===4||s2===3){s2=0;var e=m2;m2=null,ut();var t=c2,n=l2,r=u2,i=p2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?s2=5:(s2=0,l2=c2=null,S4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(o2=null),mn(r),n=n.stateNode,xt&&typeof xt.onCommitFiberRoot==`function`)try{xt.onCommitFiberRoot(bt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=N.T,a=P.p,P.p=2,N.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{N.T=n,P.p=a}}if(i=h2,o=g2,g2=null,i!==null&&(h2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);u2&3&&C4(),l3(t),a=t.pendingLanes,r&261930&&a&42?t===v2?_2++:(_2=0,v2=t):(_2=0,v2=null),u3(0,!1)}}function S4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,Cu(t))}function C4(){return m2!==null&&(m2.skipTransition(),m2=null),y4(),b4(),x4(),w4()}function w4(){if(s2!==5)return!1;var e=c2,t=d2;d2=0;var n=mn(u2),r=N.T,a=P.p;try{P.p=32>n?32:n,N.T=null,n=f2,f2=null;var o=c2,s=u2;if(s2=0,l2=c2=null,u2=0,G&6)throw Error(i(331));var c=G;if(G|=4,ly(o.current),ty(o,o.current,s,n),G=c,u3(0,!1),xt&&typeof xt.onPostCommitFiberRoot==`function`)try{xt.onPostCommitFiberRoot(bt,o)}catch{}return!0}finally{P.p=a,N.T=r,S4(e,t)}}function Y(e,t,n){t=al(n,t),t=_g(e.stateNode,t,2),(e=of(e,t,2))!==null&&(ln(e,2),l3(e))}function X(e,t,n){if(e.tag===3)Y(e,e,n);else for(;t!==null;){if(t.tag===3){Y(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(o2===null||!o2.has(r))){e=al(n,e),n=vg(2),(r=of(t,n,2))!==null&&(yg(n,r,t,e),ln(r,2),l3(r));break}}t=t.return}}function T4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new py;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(yy=!0,i.add(n),e=E4.bind(null,e,t,n),t.then(e,e))}function E4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,my===e&&(q&n)===n&&(xy===4||xy===3&&(q&62914560)===q&&300>dt()-n2?G&2?wy|=n:n4(e,0):wy|=n,Ty===q&&(Ty=0)),l3(e)}function e3(e,t){t===0&&(t=cn()),(e=_c(e,t))!==null&&(ln(e,t),l3(e))}function t3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),e3(e,n)}function n3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),e3(e,n)}var r3=null,i3=null,a3=!1,o3=!1,s3=!1,c3=0;function l3(e){e!==i3&&e.next===null&&(i3===null?r3=i3=e:i3=i3.next=e),o3=!0,a3||(a3=!0,E6(function(){G&6?st(pt,d3):f3()}))}function u3(e,t){if(!s3&&o3){s3=!0;do for(var n=!1,r=r3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ct(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,h3(r,a))}else a=q,!((a=rn(r,r===my?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||an(r,a)||(n=!0,h3(r,a))}r=r.next}while(n);s3=!1}}function d3(){f3()}function f3(){o3=a3=!1;var e=0;c3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==x6&&(x6=e,!0):(x6=null,!1)}()&&(e=c3);for(var t=dt(),n=null,r=r3;r!==null;){var i=r.next,a=p3(r,t);a===0?(r.next=null,n===null?r3=i:n.next=i,i===null&&(i3=n)):(n=r,(e!==0||a&3)&&(o3=!0)),r=i}s2!==0&&s2!==5||u3(e,!1),c3!==0&&(c3=0)}function p3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=sn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=my,n=q,n=rn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(hy===2||hy===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ct(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||an(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&ct(r),mn(n)){case 2:case 8:n=mt;break;case 32:n=ht;break;case 268435456:n=_t;break;default:n=ht}return r=m3.bind(null,e),n=st(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ct(r),e.callbackPriority=2,e.callbackNode=null,2}function m3(e,t){if(s2!==0&&s2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(C4()&&e.callbackNode!==n)return null;var r=q;return(r=rn(e,e===my?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(C2(e,r,t),p3(e,dt()),e.callbackNode!=null&&e.callbackNode===n?m3.bind(null,e):null)}function h3(e,t){if(C4())return null;C2(e,t,!0)}function g3(){if(c3===0){var e=td;e===0&&(e=Et,!((Et<<=1)&261888)&&(Et=256)),c3=e}return c3}function _3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:li(e)}for(var v3=0;v3<ic.length;v3++){var y3=ic[v3];ac(y3.toLowerCase(),`on`+(y3[0].toUpperCase()+y3.slice(1)))}ac(Cs,`onAnimationEnd`),ac(ws,`onAnimationIteration`),ac(Ts,`onAnimationStart`),ac(`dblclick`,`onDoubleClick`),ac(`focusin`,`onFocus`),ac(`focusout`,`onBlur`),ac(Es,`onTransitionRun`),ac(ec,`onTransitionStart`),ac(tc,`onTransitionCancel`),ac(nc,`onTransitionEnd`),lr(`onMouseEnter`,[`mouseout`,`mouseover`]),lr(`onMouseLeave`,[`mouseout`,`mouseover`]),lr(`onPointerEnter`,[`pointerout`,`pointerover`]),lr(`onPointerLeave`,[`pointerout`,`pointerover`]),cr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),cr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),cr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),cr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),cr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),cr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var b3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),x3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(b3));function S3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uc(e)}i.currentTarget=null,a=c}}}}function Z(e,t){var n=t[xn];n===void 0&&(n=t[xn]=new Set);var r=e+`__bubble`;n.has(r)||(E3(t,e,2,!1),n.add(r))}function C3(e,t,n){var r=0;t&&(r|=4),E3(n,e,r,t)}var w3=`_reactListening`+Math.random().toString(36).slice(2);function T3(e){if(!e[w3]){e[w3]=!0,sr.forEach(function(t){t!==`selectionchange`&&(x3.has(t)||C3(t,!1,e),C3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[w3]||(t[w3]=!0,C3(`selectionchange`,!1,t))}}function E3(e,t,n,r){switch(d5(t)){case 2:var i=a5;break;case 8:i=o5;break;default:i=s5}n=i.bind(null,t,n,e),i=void 0,!bi||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function e6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=tr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}_i(function(){var r=o,i=fi(n),s=[];e:{var c=rc.get(e);if(c!==void 0){var l=ia,u=e;switch(e){case`keypress`:if(Ei(n)===0)break e;case`keydown`:case`keyup`:l=Sa;break;case`focusin`:u=`focus`,l=pa;break;case`focusout`:u=`blur`,l=pa;break;case`beforeblur`:case`afterblur`:l=pa;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=da;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=fa;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Ta;break;case Cs:case ws:case Ts:l=ma;break;case nc:l=Ea;break;case`scroll`:case`scrollend`:l=oa;break;case`wheel`:l=eo;break;case`copy`:case`cut`:case`paste`:l=ha;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Ca;break;case`submit`:l=wa;break;case`toggle`:case`beforetoggle`:l=to}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=vi(m,p))!=null&&d.push(t6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==di&&(u=n.relatedTarget||n.fromElement)&&(tr(u)||u[bn]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?tr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=da,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Ca,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:rr(c),h=l==null?u:rr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,tr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?w(c,l,r6):null,c!==null&&i6(s,u,c,d,!1),l!==null&&f!==null&&i6(s,f,l,d,!0)))}e:{if(c=r?rr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=bo;else if(mo(c)){if(xo)_=rs;else{_=ts;var v=es}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&oi(r.elementType)&&(_=bo):_=ns;if(_&&=_(e,r)){ho(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?rr(r):window,e){case`focusin`:(mo(v)||v.contentEditable===`true`)&&(ps=v,ms=r,hs=null);break;case`focusout`:hs=ms=ps=null;break;case`mousedown`:gs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:gs=!1,_s(s,n,i);break;case`selectionchange`:if(fs)break;case`keydown`:case`keyup`:_s(s,n,i)}var y;if(ro)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else fo?lo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(oo&&n.locale!==`ko`&&(fo||b!==`onCompositionStart`?b===`onCompositionEnd`&&fo&&(y=Ti()):(Si=i,Ci=`value`in Si?Si.value:Si.textContent,fo=!0)),v=n6(r,b),0<v.length&&(b=new ga(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=uo(n))!==null)&&(b.data=y))),(y=ao?function(e,t){switch(e){case`compositionend`:return uo(t);case`keypress`:return t.which===32?(co=!0,so):null;case`textInput`:return(e=t.data)===so&&co?null:e;default:return null}}(e,n):function(e,t){if(fo)return e===`compositionend`||!ro&&lo(e,t)?(e=Ti(),wi=Ci=Si=null,fo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return oo&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=n6(r,`onBeforeInput`),0<b.length&&(v=new ga(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=_3((i[yn]||null).action),o=r.submitter;o&&(t=(t=o[yn]||null)?_3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ia(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(c3!==0){var e=new FormData(i,o);gh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),gh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(s,e,r,n,i)}S3(s,t)})}function t6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function n6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=vi(e,n))!=null&&r.unshift(t6(e,i,a)),(i=vi(e,t))!=null&&r.push(t6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function r6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function i6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=vi(n,a))!=null&&o.unshift(t6(n,l,c)):i||(l=vi(n,a))!=null&&o.push(t6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var a6=/\r\n?/g,o6=/\u0000|\uFFFD/g;function Q(e){return(typeof e==`string`?e:``+e).replace(a6,`
`).replace(o6,``)}function s6(e,t){return t=Q(t),Q(e)===t}function c6(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ni(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ni(e,``+r);else return;break;case`className`:hr(e,`class`,r);break;case`tabIndex`:hr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:hr(e,n,r);break;case`style`:ai(e,r,o);return;case`data`:if(t!==`object`){hr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=li(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&c6(e,t,`name`,a.name,a,null),c6(e,t,`formEncType`,a.formEncType,a,null),c6(e,t,`formMethod`,a.formMethod,a,null),c6(e,t,`formTarget`,a.formTarget,a,null)):(c6(e,t,`encType`,a.encType,a,null),c6(e,t,`method`,a.method,a,null),c6(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=li(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ui);return;case`onScroll`:r!=null&&Z(`scroll`,e);return;case`onScrollEnd`:r!=null&&Z(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=li(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Z(`beforetoggle`,e),Z(`toggle`,e),mr(e,`popover`,r);break;case`xlinkActuate`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:gr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:gr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:gr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:mr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=si.get(n)||n,mr(e,n,r);else return}V=!0}function l6(e,t,n,r,a,o){switch(n){case`style`:ai(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ni(e,r);else if(typeof r==`number`||typeof r==`bigint`)ni(e,``+r);else return;break;case`onScroll`:r!=null&&Z(`scroll`,e);return;case`onScrollEnd`:r!=null&&Z(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ui);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!B.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[yn]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}V=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):mr(e,n,r)}return}V=!0}function u6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Z(`error`,e),Z(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:c6(e,t,o,s,n,null)}}a&&c6(e,t,`srcSet`,n.srcSet,n,null),r&&c6(e,t,`src`,n.src,n,null);return;case`input`:Z(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:c6(e,t,r,d,n,null)}}wr(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Z(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:c6(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Er(e,!!r,n,!0):Er(e,!!r,t,!1);return;case`textarea`:for(s in Z(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:c6(e,t,s,c,n,null)}ti(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:c6(e,t,l,r,n,null));return;case`dialog`:Z(`beforetoggle`,e),Z(`toggle`,e),Z(`cancel`,e),Z(`close`,e);break;case`iframe`:case`object`:Z(`load`,e);break;case`video`:case`audio`:for(r=0;r<b3.length;r++)Z(b3[r],e);break;case`image`:Z(`error`,e),Z(`load`,e);break;case`details`:Z(`toggle`,e);break;case`embed`:case`source`:case`link`:Z(`error`,e),Z(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:c6(e,t,u,r,n,null)}return;default:if(oi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&l6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&c6(e,t,c,r,n,null)}var d6={};function f6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||c6(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(V=!0),o=m;break;case`name`:m!==f&&(V=!0),a=m;break;case`checked`:m!==f&&(V=!0),u=m;break;case`defaultChecked`:m!==f&&(V=!0),d=m;break;case`value`:m!==f&&(V=!0),s=m;break;case`defaultValue`:m!==f&&(V=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&c6(e,t,p,m,r,f)}}Cr(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||c6(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(V=!0),p=o;break;case`defaultValue`:o!==l&&(V=!0),c=o;break;case`multiple`:o!==l&&(V=!0),s=o;default:o!==l&&c6(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Er(e,!!n,n?[]:``,!1):Er(e,!!n,t,!0)):Er(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:c6(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(V=!0),p=a;break;case`defaultValue`:a!==o&&(V=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&c6(e,t,s,a,r,o)}ei(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:c6(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(V=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):c6(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&c6(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:c6(e,t,u,p,r,m)}return;default:if(oi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&l6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||l6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&c6(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||c6(e,t,f,p,r,m)}function p6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var m6=null,h6=null;function g6(e){return e.nodeType===9?e:e.ownerDocument}function _6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function v6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function y6(e,t,n,r){return n=g6(n).createElement(e),n[vn]=r,n[yn]=t,u6(n,e,t),ar(n),n}function b6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var x6=null,S6=typeof setTimeout==`function`?setTimeout:void 0,C6=typeof clearTimeout==`function`?clearTimeout:void 0,w6=typeof Promise==`function`?Promise:void 0,T6=typeof requestAnimationFrame==`function`?requestAnimationFrame:S6,E6=typeof queueMicrotask==`function`?queueMicrotask:w6===void 0?S6:function(e){return w6.resolve(null).then(e).catch(eb)};function eb(e){setTimeout(function(){throw e})}function tb(e){return e===`head`}function nb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),n7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)v8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,v8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Tn]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&v8(e.ownerDocument.body)}n=i}while(n);n7(t)}function rb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ib(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ab(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ob(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function sb(e){return ob(e.getBoundingClientRect(),getComputedStyle(e),e)}function cb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ob(t,n,e)}function lb(e){return e.documentElement.clientHeight}function ub(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function db(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function fb(e){return{name:e,group:new db(`group`,e),imagePair:new db(`image-pair`,e),old:new db(`old`,e),new:new db(`new`,e)}}function pb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function mb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function hb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function gb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function _b(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function vb(e,t,n,r){if(e.length===0)return-1;r=_b(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&_b(a.optionsOrUseCapture)===r)return i}return-1}function yb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function bb(e,t){return t.push(e),!1}function xb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function Sb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}db.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},db.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},db.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},pb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(vb(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=gb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,mb,e,s,r)}this._eventListeners=a}},pb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=vb(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=gb(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,hb,e,n,i),r.splice(t,1),a!==null&&a()}},pb.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,gb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,gb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},pb.prototype.focus=function(e){f(this._fragmentFiber.child,!0,yb,e,void 0,void 0)},pb.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,bb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!yb(t[n],e);n--);},pb.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),(e=g6(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,xb,e,void 0,void 0))},pb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,Sb,e,void 0,void 0)},pb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,Cb,e,void 0,void 0);for(var n=t=0;n<wb.length;n++){var r=wb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):wb[t++]=r}wb.length=t}};function Cb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var wb=[],Tb=!1;function Eb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function e8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pb.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,Eb,e,void 0,void 0),e},pb.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},pb.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,bb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=tr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=w(n,a,C))===null?t=!1:(f(t,!0,x,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=w(r,a,C))===null?t=!1:(f(t,!0,S,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},pb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];f(this._fragmentFiber.child,!1,bb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),e8(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),e8(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function t8(e,t){return e=v(e),n8(e,t),!1}function n8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,gb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<wb.length;i++){var a=wb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(wb[r++]=a)}wb.length=r,n.observe(e)}),n8(e,t))}function i8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,gb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){wb.push({fragmentInstance:e,observer:t,instance:n}),Tb||(Tb=!0,function(e){T6(function(){T6(function(t){return e(t)})})}(function(){Tb=!1;var e=wb;wb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function a8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:a8(n),er(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function o8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Tn])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=f8(e.nextSibling))===null)break}return null}function s8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=f8(e.nextSibling))===null)return null;return e}function c8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=f8(e.nextSibling))===null)return null;return e}function l8(e){return e.data===`$?`||e.data===`$~`}function u8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function d8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function f8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var p8=null;function m8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return f8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function h8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function g8(e,t,n){switch(t=g6(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function _8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&c6(e,t,r,null,d6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ui&&(e.onclick=null),er(e)}function v8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);er(e)}var y8=new Map,b8=new Set;function x8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var S8=P.d;P.d={f:function(){var e=S8.f(),t=e4();return e||t},r:function(e){var t=nr(e);t!==null&&t.tag===5&&t.type===`form`?vh(t):S8.r(e)},D:function(e){S8.D(e),w8(`dns-prefetch`,e,null)},C:function(e,t){S8.C(e,t),w8(`preconnect`,e,t)},L:function(e,t,n){S8.L(e,t,n);var r=C8;if(r&&e&&t){var i=`link[rel="preload"][as="`+Sr(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Sr(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Sr(n.imageSizes)+`"]`)):i+=`[href="`+Sr(e)+`"]`;var a=i;switch(t){case`style`:a=E8(e);break;case`script`:a=rx(e)}if(!(y8.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),y8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(ex(a))||t===`script`&&r.querySelector(ix(a))))){var o=r.createElement(`link`);u6(o,`link`,e),t===`style`&&(o[En]=!0,o.onload=o.onerror=function(){or(o)}),ar(o),r.head.appendChild(o)}}},m:function(e,t){S8.m(e,t);var n=C8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Sr(r)+`"][href="`+Sr(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=rx(e)}if(!y8.has(a)&&(e=T({rel:`modulepreload`,href:e},t),y8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(ix(a)))return}r=n.createElement(`link`),u6(r,`link`,e),ar(r),n.head.appendChild(r)}}},X:function(e,t){S8.X(e,t);var n=C8;if(n&&e){var r=ir(n).hoistableScripts,i=rx(e),a=r.get(i);a||((a=n.querySelector(ix(i)))||(e=T({src:e,async:!0},t),(t=y8.get(i))&&cx(e,t),a=n.createElement(`script`),ar(a),u6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){S8.S(e,t,n);var r=C8;if(r&&e){var i=ir(r).hoistableStyles,a=E8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(ex(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=y8.get(a))&&sx(e,n);var c=o=r.createElement(`link`);ar(c),u6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ox(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){S8.M(e,t);var n=C8;if(n&&e){var r=ir(n).hoistableScripts,i=rx(e),a=r.get(i);a||((a=n.querySelector(ix(i)))||(e=T({src:e,async:!0,type:`module`},t),(t=y8.get(i))&&cx(e,t),a=n.createElement(`script`),ar(a),u6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var C8=typeof document>`u`?null:document;function w8(e,t,n){var r=C8;if(r&&typeof t==`string`&&t){var i=Sr(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),b8.has(i)||(b8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),u6(t,`link`,e),ar(t),r.head.appendChild(t)))}}function T8(e,t,n,r){var a=(a=L.current)?x8(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=E8(n.href),t=ir(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=E8(n.href);var o=ir(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(ex(e)))?o._p||(s.instance=o,s.state.loading=5):((o=y8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},y8.set(e,o)),nx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=rx(n),t=ir(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function E8(e){return`href="`+Sr(e)+`"`}function ex(e){return`link[rel="stylesheet"][`+e+`]`}function tx(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function nx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[En]){r.loading=1;return}}else t=e.createElement(`link`),t[En]=!0,t.onload=t.onerror=or.bind(null,t),u6(t,`link`,n),ar(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function rx(e){return`[src="`+Sr(e)+`"]`}function ix(e){return`script[async]`+e}function ax(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Sr(n.href)+`"]`);if(r)return t.instance=r,ar(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),ar(r),u6(r,`style`,a),ox(r,n.precedence,e),t.instance=r;case`stylesheet`:a=E8(n.href);var o=e.querySelector(ex(a));if(o)return t.state.loading|=4,t.instance=o,ar(o),o;r=tx(n),(a=y8.get(a))&&sx(r,a),o=(e.ownerDocument||e).createElement(`link`),ar(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),u6(o,`link`,r),t.state.loading|=4,ox(o,n.precedence,e),t.instance=o;case`script`:return o=rx(n.src),(a=e.querySelector(ix(o)))?(t.instance=a,ar(a),a):(r=n,(a=y8.get(o))&&(r=T({},n),cx(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),ar(a),u6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ox(r,n.precedence,e));return t.instance}function ox(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function cx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var lx=null;function ux(e,t,n){if(lx===null){var r=new Map,i=lx=new Map;i.set(n,r)}else i=lx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Tn]||a[vn]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function dx(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function fx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function px(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function mx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function hx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=mx(t),e.suspenseyImages.push(t)),e=bx.bind(e),t.decode().then(e,e))}function gx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=E8(r.href),a=t.querySelector(ex(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=yx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,ar(a);return}a=t.ownerDocument||t,r=tx(r),(i=y8.get(i))&&sx(r,i),a=a.createElement(`link`),ar(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),u6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=yx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var _x=0;function vx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Sx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function yx(){this.count--,vx(this)}function bx(){this.imgCount--,vx(this)}var xx=null;function Sx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xx=new Map,t.forEach(Cx,e),xx=null,yx.call(e))}function Cx(e,t){if(!(t.state.loading&4)){var n=xx.get(e);if(n)var r=n.get(null);else{n=new Map,xx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=yx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var wx={$$typeof:M,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function Tx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=z(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=z(0),this.hiddenUpdates=z(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ex(e,t,n,r,i,a){i=function(e){return e?e=bc:bc}(i),r.context===null?r.context=i:r.pendingContext=i,r=af(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=of(e,r,t))!==null&&(S2(n,e,t),sf(n,e,t))}function e5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function t5(e,t){e5(e,t),(e=e.alternate)&&e5(e,t)}function n5(e){if(e.tag===13||e.tag===31){var t=_c(e,67108864);t!==null&&S2(t,e,67108864),t5(e,67108864)}}function r5(e){if(e.tag===13||e.tag===31){var t=y2();t=pn(t);var n=_c(e,t);n!==null&&S2(n,e,t),t5(e,t)}}var i5=!0;function a5(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=2,s5(e,t,n,r)}finally{P.p=a,N.T=i}}function o5(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=8,s5(e,t,n,r)}finally{P.p=a,N.T=i}}function s5(e,t,n,r){if(i5){var i=c5(r);if(i===null)e6(e,t,r,l5,n),b5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return p5=x5(p5,e,t,n,r,i),!0;case`dragenter`:return m5=x5(m5,e,t,n,r,i),!0;case`mouseover`:return h5=x5(h5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return g5.set(a,x5(g5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,_5.set(a,x5(_5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(b5(e,r),t&4&&-1<y5.indexOf(e)){for(;i!==null;){var a=nr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=nn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ct(o);s.entanglements[1]|=c,o&=~c}l3(a),!(G&6)&&(i2=dt()+500,u3(0,!1))}}break;case 31:case 13:(s=_c(a,2))!==null&&S2(s,a,2),e4(),t5(a,2)}if((a=c5(r))===null&&e6(e,t,r,l5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else e6(e,t,r,null,n)}}function c5(e){return e=fi(e),u5(e)}var l5=null;function u5(e){if(l5=null,(e=tr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return l5=e,null}function d5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(ft()){case pt:return 2;case mt:return 8;case ht:case gt:return 32;case _t:return 268435456;default:return 32}default:return 32}}var f5=!1,p5=null,m5=null,h5=null,g5=new Map,_5=new Map,v5=[],y5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function b5(e,t){switch(e){case`focusin`:case`focusout`:p5=null;break;case`dragenter`:case`dragleave`:m5=null;break;case`mouseover`:case`mouseout`:h5=null;break;case`pointerover`:case`pointerout`:g5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:_5.delete(t.pointerId)}}function x5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=nr(t))!==null&&n5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function S5(e){var t=tr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,gn(e.priority,function(){r5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,gn(e.priority,function(){r5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function C5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=c5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);di=r,n.target.dispatchEvent(r),di=null}else return(t=nr(n))!==null&&n5(t),e.blockedOn=n,!1;t.shift()}return!0}function w5(e,t,n){C5(e)&&n.delete(t)}function T5(){f5=!1,p5!==null&&C5(p5)&&(p5=null),m5!==null&&C5(m5)&&(m5=null),h5!==null&&C5(h5)&&(h5=null),g5.forEach(w5),_5.forEach(w5)}function E5(e,n){e.blockedOn===n&&(e.blockedOn=null,f5||(f5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,T5)))}var e7=null;function t7(e){e7!==e&&(e7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){e7===e&&(e7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(u5(r||n)===null)continue;break}var a=nr(n);a!==null&&(e.splice(t,3),t-=3,gh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function n7(e){function t(t){return E5(t,e)}p5!==null&&E5(p5,e),m5!==null&&E5(m5,e),h5!==null&&E5(h5,e),g5.forEach(t),_5.forEach(t);for(var n=0;n<v5.length;n++){var r=v5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<v5.length&&(n=v5[0]).blockedOn===null;)S5(n),n.blockedOn===null&&v5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[yn]||null;if(typeof a==`function`)o||t7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[yn]||null)s=o.formAction;else if(u5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),t7(n)}}}function r7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function i7(e){this._internalRoot=e}function a7(e){this._internalRoot=e}a7.prototype.render=i7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Ex(t.current,y2(),e,t,null,null)},a7.prototype.unmount=i7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ex(e.current,2,null,e,null,null),e4(),t[bn]=null}},a7.prototype.unstable_scheduleHydration=function(e){if(e){var t=hn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<v5.length&&t!==0&&t<v5[n].priority;n++);v5.splice(n,0,e),n===0&&S5(e)}};var o7=n.version;if(o7!==`19.3.1`)throw Error(i(527,o7,`19.3.1`));P.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var s7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:N,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var c7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!c7.isDisabled&&c7.supportsFiber)try{bt=c7.inject(s7),xt=c7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=fg,o=pg,s=mg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new Tx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Sc(3,null,null,t),e.current=a,a.stateNode=e,t=Su(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},nf(a),e}(e,1,!1,null,null,n,r,null,a,o,s,r7),e[bn]=t.current,T3(e),new i7(t)}})),t=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),n=e(((e,t)=>{t.exports=g()})),v=((e,t,n)=>(n=e==null?{}:o(i(e)),s(h(n,`default`,{value:e,enumerable:!0}),e)))(l(),1),y=v.createContext({});function b(e){let t=v.useRef(null);return t.current===null&&(t.current=e()),t.current}var x=typeof window<`u`?v.useLayoutEffect:v.useEffect,S=v.createContext(null),C=class{constructor(e){this.stop=()=>{for(let e of this.animations)e.stop()};let t=new Set;for(let n of e)n&&t.add(n.grouped||n);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll(`speed`)}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll(`state`)}get startTime(){return this.getAll(`startTime`)}get duration(){return w(this.animations,`duration`)}get iterationDuration(){return w(this.animations,`iterationDuration`)}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function w(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r][t];i!==null&&i>n&&(n=i)}return n}var T=class extends C{then(e,t){return this.finished.finally(e).then(()=>{})}};function E(e,t){e.indexOf(t)===-1&&e.push(t)}function D(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var O=(e,t,n)=>n>t?t:n<e?e:n,k={},A=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e),j=e=>typeof e==`object`&&!!e,ee=e=>/^0[^.\s]+$/u.test(e),M=e=>e,te=(...e)=>e.reduce((e,t)=>n=>t(e(n))),ne=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},re=class{constructor(){this.subscriptions=[]}add(e){return E(this.subscriptions,e),()=>this.remove(e)}remove(e){D(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},ie=e=>e*1e3,ae=e=>e/1e3,oe=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e},se=(e,t,n)=>e*(3*(1-e)*((1-e)*t+e*n)+e*e);function ce(e,t,n,r){return e===t&&n===r?M:i=>{let a=0,o=1,s=i;for(let t=0;;t++){s>=a&&s<=o||(s=(a+o)/2);let r=se(s,e,n)-i;if(r*r<1e-28||t===40)break;r>0?o=s:a=s,s-=r*1e-7/(se(s+1e-7,e,n)-i-r)}return se(s,t,r)}}var r=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,ue=e=>t=>1-e(1-t),de=ce(.33,1.53,.69,.99),fe=ue(de),pe=r(fe),me=e=>e>=1?1:(e*=2)<1?.5*fe(e):.5*(2-2**(-10*(e-1))),he=e=>1-Math.sin(Math.acos(e)),N=ue(he),P=r(he),ge=ce(.42,0,1,1),_e=ce(0,0,.58,1),ve=ce(.42,0,.58,1),ye=e=>Array.isArray(e)&&typeof e[0]!=`number`;function be(e,t){return ye(e)?e[oe(0,e.length,t)]:e}var F=e=>Array.isArray(e)&&typeof e[0]==`number`,I={linear:M,easeIn:ge,easeInOut:ve,easeOut:_e,circIn:he,circInOut:P,circOut:N,backIn:fe,backInOut:pe,backOut:de,anticipate:me},xe=e=>{if(F(e)){let[t,n,r,i]=e;return ce(t,n,r,i)}return(e=>typeof e==`string`)(e)?I[e]:e},L={delta:0,timestamp:0,isProcessing:!1},Se;function Ce(){Se=void 0}var R={now:()=>(Se===void 0&&R.set(L.isProcessing||k.useManualTiming?L.timestamp:performance.now()),Se),set:e=>{Se=e,queueMicrotask(Ce)}},we=e=>e.startsWith(`--`);function Te(e,t,n){we(t)?e.style.setProperty(t,n):e.style[t]=n}var Ee=(e,t,n)=>e.animate(t,n);function et(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a,o,s=0;for(let t=0;t<e.length;t++){let n=e[t];n!==null&&(s++||(a=n),o=n)}let c=i<0||t&&n!==`loop`&&t%2==1?0:s-1;return!c||r===void 0?c?o:a:r}var tt=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},nt=2e4;function rt(e,t=50,n=nt,r){let i=0,a=e.next(i);for(r?.push(a.value);!a.done&&i<n;)i+=t,a=e.next(i),r?.push(a.value);return i>=n?1/0:i}function it(e,t=100,n){let{keyframes:r,velocity:i}=e,a=r&&r[r.length-1]-r[0],o=n({...e,velocity:i&&a?i*t/a:i,keyframes:[0,t]}),s=Math.min(rt(o),nt);return{type:`keyframes`,ease:e=>o.next(s*e).value/t,duration:ae(s)}}var at=100,ot=10,st=1,ct=800,lt=.3,ut=.3,dt=.01,ft=2,pt=.005,mt=.5,ht=.01,gt=10,_t=.05,vt=e=>e<0?1/Math.max(1+e,_t):Math.max(1-e,_t);function yt(e,t){if(!(e>1))return 1;let n=Math.sqrt(e*e-1),r=e-n,i=e+n,a=2*n*Math.exp(-t)*(1+t);return St(e=>i*Math.exp(-r*e)-r*Math.exp(-i*e)-a,e=>Math.exp(-i*e)-Math.exp(-r*e),t)/t}function bt(e,t){return e*Math.sqrt(1-t*t)}var xt=12;function St(e,t,n){let r=n;for(let n=1;n<xt;n++)r-=e(r)/t(r);return r}var Ct=.001;function wt({duration:e=ct,bounce:t=lt}){let n,r,i=vt(t);e=O(ht,gt,ae(e)),i<1?(n=t=>{let n=t*i,r=n*e,a=bt(t,i),o=Math.exp(-r);return Ct-n/a*o},r=t=>{let r=t*i*e,a=i*i*t*t*e,o=Math.exp(-r),s=bt(t*t,i);return(-n(t)+Ct>0?-1:1)*-a*o/s}):(n=t=>-.001+Math.exp(-t*e)*(t*e+1),r=t=>Math.exp(-t*e)*(-t*(e*e)));let a=5/e,o=St(n,r,a),s=o*yt(i,o*e),c=s*s;return{stiffness:c,damping:i*2*Math.sqrt(c),duration:ie(e)}}var Tt=(e,t)=>(t?e>=0:e>0)&&e<1/0;function Et(e,t){if(Tt(e,t))return e}function en(e){let t=Et(e.stiffness),n=Et(e.damping,!0),r=Et(e.mass),i={...e,stiffness:t??at,damping:n??ot,mass:r??st,isResolvedFromDuration:!1,isTimeDefined:(t??n??r)===void 0&&(e.duration!==void 0||e.bounce!==void 0)};if(i.isTimeDefined){if(e.visualDuration){let t=vt(e.bounce||0),n=2*Math.PI/(e.visualDuration*1.2)*yt(t,2*Math.PI/1.2);i.stiffness=n*n,i.damping=2*t*Math.sqrt(i.stiffness)}else Object.assign(i,wt(i)),i.isResolvedFromDuration=!0;Tt(i.stiffness)&&Tt(i.damping,!0)||(i.stiffness=at,i.damping=ot)}return i}function tn(e=ut,t=lt){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},r=n.keyframes[0],i=n.keyframes[n.keyframes.length-1],a={done:!1,value:r},{stiffness:o,damping:s,mass:c,duration:l,isResolvedFromDuration:u,isTimeDefined:d}=en(n),f=e=>u?0:-ae(e),p=s/(2*Math.sqrt(o*c)),m=ae(Math.sqrt(o/c)),h=p*m,g={target:i,delta:i-r,velocity:f(n.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let e=Math.abs(g.delta)<5;g.restSpeed=n.restSpeed||(e?dt:ft),g.restDelta=n.restDelta||(e?pt:mt)};_();let v,y,b;if(p<1){let e=bt(m,p),t={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};b=()=>{t.A=(g.velocity+h*g.delta)/e,t.sinC=h*t.A+g.delta*e,t.cosC=h*g.delta-t.A*e};let n=n=>{n!==t.t&&(t.t=n,t.env=Math.exp(-h*n),t.sin=Math.sin(e*n),t.cos=Math.cos(e*n))};v=e=>(n(e),g.target-t.env*(t.A*t.sin+g.delta*t.cos)),y=e=>(n(e),t.env*(t.sinC*t.sin+t.cosC*t.cos))}else if(p===1){let e={C:0};b=()=>{e.C=g.velocity+m*g.delta},v=t=>g.target-Math.exp(-m*t)*(g.delta+e.C*t),y=t=>Math.exp(-m*t)*(m*e.C*t-g.velocity)}else{let e=m*Math.sqrt(p*p-1),t=h-e,n=h+e,r=e<1||d?1/0:300/e,i=(e,t)=>Math.exp(t>r?(h-e)*r-h*t:-e*t),a={S:0,F:0};b=()=>{let t=(g.velocity+h*g.delta)/e;a.S=(g.delta+t)/2,a.F=(g.delta-t)/2},v=e=>g.target-a.S*i(t,e)-a.F*i(n,e),y=e=>t*a.S*i(t,e)+n*a.F*i(n,e)}b();let x=u&&l||null,S={calculatedDuration:x,retarget:(e,t)=>{g.target=e[e.length-1],g.delta=g.target-e[0],g.velocity=f(t),n.restSpeed&&n.restDelta||_(),S.calculatedDuration=x,a.done=!1,b()},velocity:e=>ie(y(e)),next:e=>{let t=v(e);if(u)a.done=e>=l;else{let n=ie(y(e));a.done=Math.abs(n)<=g.restSpeed&&Math.abs(g.target-t)<=g.restDelta}return a.value=a.done?g.target:t,a},toString:()=>{let e=Math.min(rt(S),nt),t=tt(t=>S.next(e*t).value,e,30);return e+`ms `+t}};return S}var nn=Object.assign(tn,{applyToOptions:e=>{let t=it(e,100,tn);return e.ease=t.ease,e.duration=ie(t.duration),e.type=`keyframes`,e}});function rn({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=n*t,m=d+p,h=o?o(m):m;h!==m&&(p=h-d);let g=e=>-p*Math.exp(-e/r),_=e=>{let t=g(e);f.done=Math.abs(t)<=l,f.value=f.done?h:e?h+t:d},v,y,b=e=>{(e=>e<s||e>c)(f.value)&&(v=e,y=nn({keyframes:[f.value,(e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c)(f.value)],velocity:-g(e)/r*1e3,damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return b(0),{calculatedDuration:null,next:e=>{let t=!1;return!y&&v===void 0&&(t=!0,_(e),b(e)),v!==void 0&&e>=v?y.next(e-v):(!t&&_(e),f)}}}var an=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function on(e){let t=new Set,n=new Set,r=!1,i=!1,a,o=new Set,s;function c(t){o.has(t)&&(n.add(t),e());try{(a=t)(s)}catch(e){queueMicrotask(()=>{throw e})}}let l={schedule:(e,i=!1,s=!1)=>{let c=s&&r,l=c?t:n;return i&&o.add(e),c&&e!==a&&l.delete(e),l.add(e),e},cancel:e=>{n.delete(e),o.delete(e)},process:e=>{if(s=e,r){i=!0;return}r=!0;let o=t;t=n,n=o,t.forEach(c),t.clear(),a=void 0,r=!1,i&&(i=!1,l.process(e))}};return l}function sn(e,t,n={delta:0,timestamp:0,isProcessing:!1}){let r=!1,i=!0,a=()=>r=!0,o={},s={};for(let e of an){let t=o[e]=on(a);s[e]=(e,n=!1,i=!1)=>(r||_(),t.schedule(e,n,i))}let{setup:c,read:l,resolveKeyframes:u,preUpdate:d,update:f,preRender:p,render:m,postRender:h}=o,g=()=>{let a=k.useManualTiming,o=a?n.timestamp:performance.now();r=!1,a||(n.delta=i?1e3/60:Math.max(Math.min(o-n.timestamp,40),1)),n.timestamp=o,n.isProcessing=!0,c.process(n),l.process(n),u.process(n),d.process(n),f.process(n),p.process(n),m.process(n),h.process(n),n.isProcessing=!1,r&&t&&(i=!1,e(g))},_=()=>{r=!0,i=!0,n.isProcessing||e(g)};return{schedule:s,cancel:e=>{for(let t=0;t<an.length;t++)o[an[t]].cancel(e)},state:n,steps:o}}var cn=sn(typeof requestAnimationFrame<`u`?requestAnimationFrame:M,!0,L),z=cn.schedule,ln=cn.cancel,un=cn.steps,dn=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>z.update(t,e),stop:()=>ln(t),now:()=>L.isProcessing?L.timestamp:R.now()}},fn=e=>Math.round(e*1e5)/1e5,pn=e=>t=>typeof t==`string`&&t.startsWith(e),mn=pn(`--`),hn=pn(`var(--`),gn=e=>hn(e)?_n.test(e.split(`/*`)[0].trim()):!1,_n=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function vn(e){return typeof e==`string`&&e.split(`/*`)[0].includes(`var(--`)}var yn=e=>typeof e==`number`,bn={test:yn,parse:parseFloat,transform:e=>e},xn={test:yn,parse:parseFloat,transform:e=>O(0,1,e)},Sn={test:yn,parse:parseFloat,transform:e=>e,default:1},Cn=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu,wn=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu,Tn=(e,t)=>n=>!!(typeof n==`string`&&wn.test(n)&&n.startsWith(e)||t&&n!=null&&Object.prototype.hasOwnProperty.call(n,t)),En=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(Cn);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},er={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>Math.round(O(0,255,e))},tr=({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+er.transform(e)+`, `+er.transform(t)+`, `+er.transform(n)+`, `+fn(xn.transform(r))+`)`,nr={test:Tn(`rgb`,`red`),parse:En(`red`,`green`,`blue`),transform:tr},rr=(e,t,n)=>{let r=e.substring(1+t*n,1+(t+1)*n);return n>1?r:r+r},ir={test:Tn(`#`),parse:function(e){let t=e.length>5?2:1,n=rr(e,3,t);return{red:parseInt(rr(e,0,t),16),green:parseInt(rr(e,1,t),16),blue:parseInt(rr(e,2,t),16),alpha:n?parseInt(n,16)/255:1}},transform:tr},ar=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),or=ar(`deg`),sr=ar(`%`),B=ar(`px`),cr=ar(`vh`),lr=ar(`vw`),ur={...sr,parse:e=>sr.parse(e)/100,transform:e=>sr.transform(e*100)},dr={test:Tn(`hsl`,`hue`),parse:En(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+sr.transform(fn(t))+`, `+sr.transform(fn(n))+`, `+fn(xn.transform(r))+`)`},fr={test:e=>nr.test(e)||ir.test(e)||dr.test(e),parse:e=>nr.test(e)?nr.parse(e):dr.test(e)?dr.parse(e):ir.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?nr.transform(e):dr.transform(e),getAnimatableNone:e=>{let t=fr.parse(e);return t.alpha=0,fr.transform(t)}},V=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,pr=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i,mr=`number`,hr=`color`,gr=`var`,_r=`var(`,vr="${}",yr=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function br(e){let t=e.toString();return V.test(t)||pr.test(t)}function xr(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(yr,e=>(fr.test(e)?(r.color.push(a),i.push(hr),n.push(fr.parse(e))):e.startsWith(_r)?(r.var.push(a),i.push(gr),n.push(e)):(r.number.push(a),i.push(mr),n.push(parseFloat(e))),++a,vr)).split(vr),indexes:r,types:i}}function Sr({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];i+=e===mr?fn(r[a]):e===hr?fr.transform(r[a]):r[a]}return i}}var Cr=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:fr.test(e)?fr.getAnimatableNone(e):e,wr={test:function(e){return isNaN(e)&&typeof e==`string`&&br(e)},parse:function(e){return xr(e).values},createTransformer:function(e){return Sr(xr(e))},getAnimatableNone:function(e){let t=xr(e);return Sr(t)(t.values.map((e,n)=>Cr(e,t.split[n])))}};function Tr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Er({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=Tr(s,r,e+1/3),a=Tr(s,r,e),o=Tr(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function ei(e,t){return n=>n>0?t:e}var ti=(e,t,n)=>e+(t-e)*n,ni=(e,t)=>n=>ti(e,t,n),ri=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},ii=[ir,nr,dr],ai=e=>ii.find(t=>t.test(e));function oi(e){let t=ai(e);if(!t)return!1;let n=t.parse(e);return t===dr&&(n=Er(n)),n}var si=(e,t)=>{let n=oi(e),r=oi(t);if(!n||!r)return ei(e,t);let i={...n};return e=>(i.red=ri(n.red,r.red,e),i.green=ri(n.green,r.green,e),i.blue=ri(n.blue,r.blue,e),i.alpha=ti(n.alpha,r.alpha,e),nr.transform(i))},ci=new Set([`none`,`hidden`]);function li(e){return typeof e==`number`?ni:typeof e==`string`?gn(e)?ei:fr.test(e)?si:fi:Array.isArray(e)?ui:typeof e==`object`?fr.test(e)?si:di:ei}function ui(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>li(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function di(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=li(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}var fi=(e,t)=>{let n=xr(e),r=xr(t);return n.indexes.var.length===r.indexes.var.length&&n.indexes.color.length===r.indexes.color.length&&n.indexes.number.length>=r.indexes.number.length?ci.has(e)&&!r.values.length||ci.has(t)&&!n.values.length?function(e,t){return ci.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}(e,t):te(ui(function(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}(n,r),r.values),Sr(r)):ei(e,t)},pi=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function mi(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return ti(e,t,n);if(typeof e==`string`&&typeof t==`string`){let n=function(e,t){let n=pi.exec(e);if(!n)return;let r=pi.exec(t);if(!r||n[2]!==r[2])return;let i=n[2],a=parseFloat(n[1]),o=parseFloat(r[1]);return e=>fn(ti(a,o,e))+i}(e,t);if(n)return n}return li(e)(e,t)}function hi(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=function(e,t,n){let r=[],i=k.mix||mi,a=e.length-1;for(let o=0;o<a;o++){let a=n?.(e[o],e[o+1])||i(e[o],e[o+1]);t&&(a=te(Array.isArray(t)?t[o]||M:t,a)),r.push(a)}return r}(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=ne(e[r],e[r+1],n);return s[r](i)};return n?t=>l(O(e[0],e[a-1],t)):l}function gi(e){let t=[0],n=e.length-1;for(let e=1;e<=n;e++)t.push(e/n);return t}function _i(e){return vi(e,mi,hi)}function vi({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`,mixer:i},a,o){let s=typeof t[0]==`number`?void 0:i,c=ye(r)?r.map(xe):xe(r)||ve,l={done:!1,value:t[0]},u=o?-1:0;if(o&&!s){for(let e=1;e<t.length;e++)if(t[e]!==t[e-1]){if(u>=0){u=-2;break}u=e-1}}let d=n&&n.length===t.length?n:gi(t);if(u>=0||!o){let n=d[u]*e,r=d[u+1]*e,i=t[u],o=t[u+1],s=Array.isArray(c)?c[u]:c,f=(k.mix||a)(i,o),p=t.length-2;return{calculatedDuration:e,next:t=>(l.value=u&&t<n?f(0):u<p&&(t>=r||!e)?typeof o==`number`?o:f(1):f(s(t>=r||!e?1:t<=n?0:(t-n)/(r-n))),l.done=t>=e,l)}}let f=o(function(e,t){return e.map(e=>e*t)}(d,e),t,{ease:Array.isArray(c)?c:function(e,t){return e.map(()=>t||ve).splice(0,e.length-1)}(t,c),mixer:s});return{calculatedDuration:e,next:t=>(l.value=f(t),l.done=t>=e,l)}}var yi={decay:rn,inertia:rn,spring:nn};function bi(e,t){let{type:n}=e;typeof n==`string`&&(e.type=n===`tween`||n===`keyframes`?t:yi[n])}function xi(e,t){let{options:n}=e;bi(n,_i);let{type:r,repeat:i=0,repeatDelay:a=0,repeatType:o,velocity:s=0}=n,{keyframes:c}=n,l=r||_i;if(t&&l===_i&&o!==`mirror`){Si(e,n.duration??300,i,a),e.generator=void 0,e.mixKeyframes=void 0;return}if(e.mixKeyframes=void 0,l!==_i&&typeof c[0]!=`number`){let t=n.mixer?.(c[0],c[1])||mi(c[0],c[1]);e.mixKeyframes=e=>t(e/100),c=[0,100]}let u=l(c===n.keyframes?n:{...n,keyframes:c});o===`mirror`&&(e.mirroredGenerator=l({...n,keyframes:[...c].reverse(),velocity:-s})),u.calculatedDuration===null&&(u.calculatedDuration=rt(u)),Si(e,u.calculatedDuration,i,a),e.generator=u}function Si(e,t,n,r){e.calculatedDuration=t,e.resolvedDuration=t+r,e.totalDuration=e.resolvedDuration*(n+1)-r}function Ci(e,t,n){let{generator:r,totalDuration:i,mixKeyframes:a,mirroredGenerator:o,resolvedDuration:s}=e,{keyframes:c,repeat:l,repeatType:u,repeatDelay:d}=e.options;if(n){let t=e.delayState||={done:!1,value:void 0};return t.value=c[0],t}let f=t,p=r;if(l){let e=Math.min(t,i)/s,n=Math.floor(e),r=e%1;!r&&e>=1&&(r=1),r===1&&n--,(n=Math.min(n,l+1))%2&&(u===`reverse`?(r=1-r,d&&(r-=d/s)):u===`mirror`&&(p=o)),f=O(0,1,r)*s}let m=p.next(f);return a&&(m.value=a(m.value)),m}var wi=40,Ti=(e,t)=>t-e>wi&&!k.useManualTiming?t:e;function Ei(e,t){return{kind:e,animation:t,timestamp:R.now(),frameTimestamp:L.timestamp,frameIsProcessing:L.isProcessing}}var ea=class{constructor(){this.isResolved=!1}get finished(){return this._finished||=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e})}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}},ta=new WeakMap,na={},ra=new Set,ia=0,aa=(e,t)=>{t?ra.add(e):ra.delete(e),ia=ra.size},oa=new Map,sa=new Map,ca=e=>e.size>=6,la=()=>ca(sa)||ca(oa),ua=new Set,da=1e3/60,fa=da,pa=0,ma=0,ha=0,ga=0,_a=0,va=0,ya=0,ba,xa=()=>ga=performance.now(),Sa=4,Ca=()=>{let e=performance.now();if(!ha||e-ga>500)return ya=0;va+=Math.max(e-ya-Sa-1,0),ya=e,setTimeout(Ca,Sa)},wa={computer:2e3,touch:100,max:500},Ta,Ea=()=>typeof matchMedia<`u`&&(Ta||=matchMedia(`(pointer:coarse)`)).matches,eo=e=>Math.max(sa.size,oa.size)>e,to=()=>eo(Ea()?wa.touch:wa.computer),no=e=>fa>da*e&&pa>(eo(wa.max)&&Ea()?eo(wa.max*2)?1/0:da:Math.max(da,ma)/4),ro=!1,io=0,ao=0,oo=30,so=e=>e.schedule(!0),co=e=>{ro=e,io=12,ao=0,e?(ua.forEach(so),ua.clear()):ra.forEach(fo)},lo=()=>{let{timestamp:e}=L;if(ha&&e-ha<500&&(fa+=(Math.min(e-ha,100)-fa)*.1,pa+=(Math.max(va-_a,0)-pa)*.1,ma+=(_a-ma)*.1,da=Math.max(4,Math.min(da,fa))),ha=e,va=0,_a=(ga=performance.now())-e,!ba&&typeof MessageChannel<`u`&&typeof requestAnimationFrame<`u`){let e=new MessageChannel;ba=e.port2,e.port1.onmessage=()=>{_a+=performance.now()-ga,requestAnimationFrame(xa)}}ya||(ya=ga,setTimeout(Ca,Sa)),ba?.postMessage(0),io&&--io||(ro?no(1.1)?ao=0:++ao>=oo&&(oo*=2,co(!1)):no(1.25)?co(!0):ra.forEach(fo))},uo=e=>!!(na.mark=ho)&&la()&&!ro&&to()&&!!ua.add(e),fo=e=>e.isScrolling||uo(e)&&e.demote(!0),po=e=>ua.delete(e),mo=()=>{oa=sa,sa=new Map,oa.forEach((e,t)=>e?.animation?.state===`running`&&sa.set(t,e)),la()&&to()?lo():(co(!0),ro=!1,io=ha=pa=ma=0,fa=da=1e3/60,oo=30),oa.size?z.postRender(mo):ha=0},ho=(e,t)=>{sa.has(e)?t&&sa.set(e,t):(sa.size||z.postRender(mo),sa.set(e,t))},go=class extends ea{constructor(e,t,n,r,i){super(),this.parent=e,this.options=t,this.value=n,this.plan=r,this.onDone=i,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>function(e){e.isStopped||(e.parent.state===`idle`||e.options.onStop?.(),e.isStopped=!0,e.resolver?.cancel(),ps(e),function(e,t){_s(e,t),t.group?.release(t),t.isReady||e.numPending--,t.isDone&&(t.isDone=!1,e.numDone--),e.isInterrupted=!0,e.numOut++,e.numOut===e.tracks.length&&gs(e)}(e.parent,e))}(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,this.isStopped||(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),xi(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state===`running`&&_o(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??os(this.parent,this,function(e,t){return e.holdTime??Math.round((t-e.startTime)*e.playbackSpeed*1e4)/1e4}(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||xi(this);let{options:r,totalDuration:i}=this;return e-=r.delay||0,!n&&e>=i&&r.type!==rn?et(r.keyframes,r,t?void 0:r.finalKeyframe):Ci(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(cs(e,this),this.generator||xi(this),e.state===`running`&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=es(this,...t);n.playbackRate=e.playbackSpeed,ts(e,n)}catch{}}sync(){is(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(R.now()):void 0}get state(){return this.isDone?`finished`:this.isStopped?`idle`:this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===rn?this.sampleAt(R.now()):yo(this)),vo(this))}};function _o(e){ns(e.parent,R.now());let t=e.group=e.composition.join(e);t.isJS||t.schedule(!1)}function vo(e){let{parent:t,group:n}=e;e.isDone||t.numDone++,e.isDone=!0,e.notifyFinished(),e.onDone(),e.pooled&&po(e),e.plan.transition.onComplete?.(),n&&!n.isFinishing&&n.release(e),(e.native||n)&&ls(t)}function yo(e){let{options:t}=e;return et(t.keyframes,t,t.finalKeyframe,e.parent.playbackSpeed)}var bo={},xo=class extends ea{constructor(e){super(),this.state=`idle`,this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,r){let i=new go(this,e,t,n,r);return this.tracks.push(i),this.numPending++,i}onTrackReady(e,t=e){(function(e,t,n){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...Ei(`animation-start`,e),options:t})}catch{}})(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:r,options:i}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let a=r+(i.delay||0);a>this.totalDuration&&(this.totalDuration=a)}start(){us(this),this.options.autoplay===!1?ds(this):fs(this,!1,!0),rs(this,e=>ts(this,e))}pool(e,t,n){if(e.name===`transform`&&!n[0].pseudoElement&&(e.pooled=[t,n],uo(e)))return e.init();e.resolver=void 0;let r=To(e,n),i;r&&Co?.[0]===this&&Co[1]===t&&Co[2]===r?(Co[4][e.name]=e.options.keyframes,i=Co[3],Eo.set(i,(Eo.get(i)||1)+1),i.effect.setKeyframes(Co[4]),bs(e.native=i,e)):(i=es(e,t,n),r&&i.effect.setKeyframes&&(Co||queueMicrotask(()=>Co=void 0),Co=[this,t,r,i,wo]));let{duration:a,iterations:o}=n[0];e.calculatedDuration=e.resolvedDuration=a,e.totalDuration=a*o,e.isReady=!0,this.onTrackReady(e),ts(this,i)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;ns(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:r,tracks:i}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let a=this.currentTime,o=t>=0,s=n===null,c=this.state===`finished`&&s,l=this.state===`running`&&s,u=ss(this),d=this.numPending,f=0,p=!1;for(let e=0;e<i.length;e++){let t=i[e];if(t.isDone||t.isStopped||!t.isReady)continue;let{options:n}=t,r=n.delay||0,s=t.totalDuration,m=os(this,t,a,u)-(o?r:-r),h=o?m<0:m>s,g=c?s:Math.max(m,0);if(p||(p=!0,this.currentTime=g),t.native||!c&&!this.isCancelling&&t.isAccelerated()){d++,f++;continue}if(h&&!c&&t.value.get?.()===n.keyframes[0]&&!t.plan.transition.onUpdate&&!t.value.passiveEffect){d++;continue}t.generator||xi(t);let _=Ci(t,g,h),{value:v}=_,y=!h&&(o?t.calculatedDuration<1/0?g>=s:_.done:g<=0),b=c||l&&y;b&&n.type!==rn&&(v=yo(t)),t.update(v),b?vo(t):d++}this.numOut&&=(this.tracks=i.filter(e=>!e.isStopped),0),this.isOffloaded=d>0&&d===f,!d&&(l||c)&&this.finish()}finish(){gs(this,`finished`),ls(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||_s(this,e);this.isStopped=!0,ms(this),this.state!==`idle`&&(gs(this),So(this,`onStop`)),hs(this)}};function So(e,t){for(let n of e.tracks)n.isStopped||n.options[t]?.()}var Co,wo,To=({name:e,plan:t,options:{delay:n,times:r,keyframes:i}},[a,o])=>e!==`transform`&&e!==`opacity`||a.pseudoElement||o||r?``:[a.duration,a.easing,a.iterations,a.direction,n,i.length,t.base.allowFlatten]+``,Eo=new WeakMap;function es(e,t,[n,r]){let{name:i,keyframes:a,times:o,delay:s}=e.options,c=wo={[i]:a};o&&(c.offset=o),r&&(c.easing=r);let l=Ee(t,c,{...n,delay:s});return bs(e.native=l,e),l}function ts(e,t){if(e.isCancelled)return t.cancel();e.startTime!==null&&(e.state===`paused`?(t.pause(),t.currentTime=e.holdTime??0):(t.startTime=ns(e,R.now()),e.holdTime===null||(t.currentTime=e.holdTime)))}function ns(e,t){return e.startTime===e.pendingStartTime&&(e.startTime=Ti(e.startTime,t)),e.pendingStartTime=void 0,e.startTime}function rs(e,t,n){for(let r of e.tracks){let{native:e}=r;e&&!r.isStopped&&(n||!r.isScrolling)&&t(e,r)}}function is(e,t){let n=R.now(),{state:r,playbackSpeed:i}=e.parent,a=t(n);return e.value.setWithVelocity(r===`running`&&i?t(n-10):a,a,10),a}var as=(e,t)=>e.sampleTime(e.at(t),!1,!0);function os(e,{calculatedDuration:t,options:n},r,i=ss(e)){return i?r*(t+(n.delay||0))/i:r}function ss(e){return e.unfollow&&ie(e.iterationDuration)}function cs(e,t){let n=t.native,r=t.options.pseudoElement;t.native=void 0,bs(n,t,!1),Co?.[3]===n&&(Co=void 0);let i=(Eo.get(n)||1)-1,a=i>0;if(a&&Eo.set(n,i),a&&n.effect.setKeyframes(n.effect.getKeyframes().map(({[t.name]:e,...n})=>n)),!t.isDone&&e.startTime!==null){let e=is(t,e=>as(t,e));r||ys(t,e)}r||a||n.cancel()}function ls(e){e.numDone<e.tracks.length-e.numOut||(e.startTime!==null&&(e.currentTime=e.playbackSpeed<0?0:e.totalDuration,gs(e,`finished`)),e.isInterrupted||e.notifyFinished())}function us(e){let{driver:t=dn,startTime:n}=e.options;e.driver||=t(t=>{e.tick(t),e.isOffloaded&&e.driver?.stop()}),So(e,`onPlay`);let r=e.driver.now();e.state===`finished`?(e.updateFinished(),e.startTime=r+(e.playbackSpeed<0?e.calculatedDuration:0)):e.holdTime===null?e.startTime||=n??(e.pendingStartTime=r):e.startTime=r-e.holdTime/(e.playbackSpeed||1),e.holdTime=null,e.state=`running`,e.driver.start()}function ds(e){e.state=`paused`,e.updateTime(R.now()),e.holdTime=e.currentTime}function fs(e,t,n){for(let r of e.tracks){let{group:e}=r;!r.composition||!r.isReady||r.isStopped||r.isDone||r.scrollTimeline||(n?_o(r):e&&!e.isJS&&e.schedule(!1,t))}}function ps(e){let{value:t}=e;t.animation===e&&(t.animation=void 0)}function ms(e){e.tracks.forEach(ps)}function hs(e){for(let t of e.tracks)t.group?.release(t)}function gs(e,t=`idle`){e.state=t,e.driver?.stop(),e.driver=void 0,e.startTime=e.holdTime=null}function _s(e,t){if(t.pooled&&po(t),t.native)cs(e,t);else if(t.isAccelerated())t.sync();else{let n=R.now();t.isReady&&!t.isDone&&e.startTime!==null&&t.value.updatedAt!==n&&(t.value.updatedAt=n,t.update(as(t,n)))}}function vs(){let e=this.tracks;if(bs(this),!e[0].options.pseudoElement){for(let t of e){let e=yo(t);t.update(e),ys(t,e)}this.cancel()}e.forEach(e=>e.isStopped||vo(e))}var ys=(e,t)=>{let n=e.value.owner.current;n&&Te(n,e.name,t)};function bs(e,t,n=!0){let r=e.tracks||[];for(let e of t?[t]:r)e.pooled&&aa(e,!!t&&n);r=t?r.filter(e=>e!==t).concat(n?t:[]):[],e.tracks=r.length?r:void 0,e.onfinish=r.length?vs:null}var xs={};function Ss(e,t){let n=function(e){let t;return()=>(t===void 0&&(t=e()),t)}(e);return()=>xs[t]??n()}var Cs=Ss(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),ws=e=>e*180/Math.PI,Ts=e=>ec(ws(Math.atan2(e[1],e[0]))),Es={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:Ts,rotateZ:Ts,skewX:e=>ws(Math.atan(e[1])),skewY:e=>ws(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},ec=e=>((e%=360)<0&&(e+=360),e),tc=e=>Math.hypot(e[0],e[1]),nc=e=>Math.hypot(e[4],e[5]),rc={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:tc,scaleY:nc,scaleZ:e=>Math.hypot(e[8],e[9],e[10]),scale:e=>(tc(e)+nc(e))/2,rotateX:e=>ec(ws(Math.atan2(e[6],e[5]))),rotateY:e=>ec(ws(Math.atan2(-e[2],e[0]))),rotateZ:Ts,rotate:Ts,skewX:e=>ws(Math.atan(e[4])),skewY:e=>ws(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function ic(e){return+!!e.includes(`scale`)}function ac(e,t){if(!e||e===`none`)return ic(t);let n=e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!n)return ic(t);let r=(n[1]?rc:Es)[t],i=n[2].split(`,`).map(e=>parseFloat(e));return typeof r==`function`?r(i):i[r]}var oc=!1,sc,cc,lc=(e,t)=>(oc&&e===sc||(sc=e,cc=getComputedStyle(e).transform||`none`),ac(cc,t)),uc=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function dc(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(Cn)||[];if(!r)return e;let i=n.replace(r,``),a=+!!uc.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var fc=/\b([a-z-]*)\(.*?\)/gu,pc=Object.assign({},wr,{getAnimatableNone:e=>{let t=e.match(fc);return t?t.map(dc).join(` `):e}}),mc=Object.assign({},wr,{getAnimatableNone:e=>{let t=wr.parse(e);return wr.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}}),hc,gc,_c;function vc(e,t){return e===hc&&t===gc||(_c=(e===`filter`||e===`WebkitFilter`?pc:e===`mask`||e===`WebkitMask`?mc:wr).getAnimatableNone(t),hc=e,gc=t),_c}function yc(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var bc=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`scaleZ`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],xc=new Set([...bc,`pathRotation`]),Sc=e=>e===bn||e===B,Cc=new Set([`x`,`y`,`z`]),wc=bc.filter(e=>!Cc.has(e)),Tc=new Set([`bottom`,`right`]);function Ec(e,t,n,r,i,a){let o=parseFloat(e);if(!isNaN(o))return o;let{min:s,max:c}=t()[n],l=c-s;return a===`border-box`?l:l-parseFloat(r)-parseFloat(i)}var el=({transform:e})=>ac(e,`x`),tl=({transform:e})=>ac(e,`y`),nl={width:({width:e,paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r},i)=>Ec(e,i,`x`,t,n,r),height:({height:e,paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r},i)=>Ec(e,i,`y`,t,n,r),top:({top:e})=>parseFloat(e),left:({left:e})=>parseFloat(e),bottom:({top:e},t)=>{let{y:n}=t();return parseFloat(e)+(n.max-n.min)},right:({left:e},t)=>{let{x:n}=t();return parseFloat(e)+(n.max-n.min)},x:el,y:tl,translateX:el,translateY:tl},rl=new Set,il=!1,al=!1,ol=!1;function sl(){if(al){let e=[],t=new Set,n=new Set;rl.forEach(r=>{r.needsMeasurement&&(e.push(r),t.add(r.element),Tc.has(r.name)&&n.add(r.element))});let r=new Map;n.forEach(e=>{let t=function(e){let t=[];return wc.forEach(n=>{let r=e.getValue(n);if(r!==void 0){let e=r.get(),i=ic(n);if(e===i)return;t.push([n,e]),r.set(i)}}),t}(e);t.length&&(r.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=r.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}il=al=!1,rl.forEach(e=>e.complete(ol)),rl.clear()}function cl(){(function(e){oc=!0;try{e()}finally{oc=!1,sc=cc=void 0}})(()=>rl.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(al=!0)}))}function ll(){ol=!0,cl(),sl(),ol=!1}var ul=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(rl.add(this),il||(il=!0,z.read(cl),z.resolveKeyframes(sl))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=function(e,t,n){if(typeof e==`string`){if(A(e)||ee(e))return parseFloat(e);if(!wr.test(e)&&wr.test(n))return vc(t,n)}return e??void 0}(n.readValue(t,a),t,a);r!==void 0&&(e[0]=r)}if(e[0]===void 0&&(e[0]=a),r&&i===void 0){let i=e[0];e.some(e=>e!==null&&e!==i)?function(e,t,n,r){e.setCurrent(t),r&&n?.latestValues&&(n.latestValues[r]=t)}(r,i,n,t):r.set(i)}}yc(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),rl.delete(this)}cancel(){this.state===`scheduled`&&(rl.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}};function dl(e,t){e.numPending&&ll();let n=t.timeline&&Cs(),r=!1;for(let i of e.tracks){let{options:e}=i;if(i.isStopped)continue;n&&i.schedule();let{native:a}=i;i.plan.base.allowFlatten&&(a?a.effect?.updateTiming({easing:`linear`}):(e.type=`keyframes`,e.ease=`linear`,e.duration=i.plan.base.duration,i.isReady&&xi(i))),a&&n&&(bs(a),i.isScrolling=!0,a.timeline=t.timeline,t.onAttach?.(a)),i.composition&&(n&&i.canAccelerate?i.scrollTimeline=t:i.observe(),i.group?.schedule(!0)),!i.isScrolling&&!i.scrollTimeline&&(r=!0)}return r&&e.follow(t),()=>e.unfollow?.()}var fl=()=>{bo.attach=dl},pl=(e,t)=>t&&typeof e==`number`?t.transform(e):e,ml={test:e=>typeof e==`number`,parse:parseFloat,transform:Math.round},hl={rotate:or,pathRotation:or,rotateX:or,rotateY:or,rotateZ:or,scale:Sn,scaleX:Sn,scaleY:Sn,scaleZ:Sn,skew:or,skewX:or,skewY:or,distance:B,translateX:B,translateY:B,translateZ:B,x:B,y:B,z:B,perspective:B,transformPerspective:B,opacity:xn,originX:ur,originY:ur,originZ:B},gl=Object.assign({borderWidth:B,borderTopWidth:B,borderRightWidth:B,borderBottomWidth:B,borderLeftWidth:B,borderRadius:B,borderTopLeftRadius:B,borderTopRightRadius:B,borderBottomRightRadius:B,borderBottomLeftRadius:B,width:B,maxWidth:B,height:B,maxHeight:B,top:B,right:B,bottom:B,left:B,inset:B,insetBlock:B,insetBlockStart:B,insetBlockEnd:B,insetInline:B,insetInlineStart:B,insetInlineEnd:B,padding:B,paddingTop:B,paddingRight:B,paddingBottom:B,paddingLeft:B,paddingBlock:B,paddingBlockStart:B,paddingBlockEnd:B,paddingInline:B,paddingInlineStart:B,paddingInlineEnd:B,margin:B,marginTop:B,marginRight:B,marginBottom:B,marginLeft:B,marginBlock:B,marginBlockStart:B,marginBlockEnd:B,marginInline:B,marginInlineStart:B,marginInlineEnd:B,fontSize:B,backgroundPositionX:B,backgroundPositionY:B},hl,{zIndex:ml,fillOpacity:xn,strokeOpacity:xn,numOctaves:ml}),_l={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},vl={},yl=(e,t,n=pl(t,hl[e]))=>(vl[e]||(vl[e]=(_l[e]||e)+`(`))+n+`)`,bl=(e,t)=>(typeof t==`number`?t:parseFloat(t))===+!!e.startsWith(`scale`);function xl(e,t,n,r=bc){let i=``;for(let a=0;a<r.length;a++){let o=r[a],s=e[o];if(s===void 0)continue;let c=n&&(t[o]=pl(s,gl[o]));bl(o,s)||(i+=(i&&` `)+yl(o,s,c||void 0))}let a=e.pathRotation;return a&&(i+=(i&&` `)+yl(`rotate`,a)),n?n(t,i):i||`none`}var H=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,Sl={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:H([0,.65,.55,1]),circOut:H([.55,0,1,.45]),backIn:H([.31,.01,.66,-.59]),backOut:H([.33,1.53,.69,.99])},Cl=new Set([`opacity`,`clipPath`,`filter`,`transform`]),wl=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,Tl=e=>e.some(e=>typeof e==`string`&&wl.test(e)),El=({mixer:e,keyframes:t})=>e&&typeof t[0]!=`number`&&t.some((n,r)=>r&&e(t[r-1],n)),eu=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),tu=()=>!k.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,`animate`);function nu(e,t){let{onUpdate:n,transformTemplate:r}=e.motionValue.owner.getProps();return!n&&!e.hasOnUpdate&&(!t||!r)&&e.type!==`inertia`&&!El(e)}var ru=Ss(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),iu={},au=new Map,ou=(e,t,n)=>{e=Math.ceil(e);let r=au.get(e);if(!r){let n=r=new Set;au.set(e,r),setTimeout(()=>{au.delete(e),n.forEach(e=>e())},e-t)}return r.add(n),()=>r.delete(n)},su=new WeakMap,cu=(e,t)=>{let n=su.get(e);return n?.[0]!==t&&su.set(e,n=[t,tt(e,t+1,1)]),n[1]},lu=(e,t)=>{if(F(e))return H(e);let n=typeof e==`string`&&Sl[e];return n&&n[0]!==`c`?n:cu(xe(e),t)},uu=(e,t)=>e-t,du=e=>e.motionValue.owner,fu=e=>ta.get(e),pu=({state:e})=>e===`idle`||e===`finished`,mu=e=>!e.scrollTimeline&&(e.parent.holdTime!==null||!e.speed),hu=e=>e.startTime+((e.options.delay||0)+e.totalDuration)/e.speed,gu=(e,t)=>{let n=e.getValue(t);return n?n.get():e.latestValues?.[t]},_u=e=>{let t=``;for(let n in e)t+=yl(n,e[n])+` `;return t||`none`},vu={canAccelerate:function(e){let t=du(e);return(gu(t,`transform`)||`none`)===`none`&&!gu(t,`pathRotation`)&&!t.projection?.isProjecting()&&nu(e,!0)},join:function(e){let t=du(e.options),n=fu(t.current)||function(e){let t=e.current,n=new Set,r={},i=[],a=[],o=new Set,s=new Map,c,l=()=>oe(!0),u=e=>{clearTimeout(c),e===void 0||(c=setTimeout(l,e))},d,f,p,m=0,h=0,g=!1,_=!1,v,y=!1,b=!1,x=!1,S=!1,C=!1,w=-1/0,T=e=>{for(let t of n)if(t.name===e)return!0},E=()=>{let n={},r;for(let t of bc){let i=gu(e,t);i!==void 0&&(r=n[t]=i)}o.forEach(n=>{let r=gu(e,n);r!==void 0&&Te(t,n,r)}),r!==void 0&&Te(t,`transform`,xl(n,{}))},D=(e=!0)=>{e&&E(),clearTimeout(c),v?.(),d=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=p=void 0,ce.isScrolling=!1,aa(ce,!1))},O=t=>{let s={};r={},a=[];for(let e of n){let{name:n}=e;s[n]=e,xc.has(n)||(a.push(n),o.add(n),mu(e)&&(r[n]=e.sampleAt(t)))}return i=bc.filter(n=>{let i=s[n];if(i&&!mu(i))return!0;let a=r[n]=i?i.sampleAt(t):gu(e,n);return a!==void 0&&!bl(n,a)}),s},k=()=>{let e=i.length?{transform:[]}:{};for(let t of a)e[t]=[];return e},A=(e,n)=>{let r=((e,t,n)=>new Animation(new KeyframeEffect(e,t,n)))(t,e,n);return r.oncancel=()=>f===r&&se(),f||aa(ce,!0),f=r},j=(e,t)=>{let n={},o,s=!1,c=[],l=i.concat(a),u={};for(let r of l){let i=e[r];if(!i||mu(i))continue;let a=bu(i,t);if(!a)return;n[r]=a;let{curve:o}=i.options;o&&!(u[o]?.[1]>=a[1])&&(u[o]=a)}for(let t in n){let r=n[t],i=u[e[t].options.curve];if(i&&(r[1]=i[1],r[7]=i[7]),o){if(r[2]!==o[2]||r[3]!==o[3]||r[4]!==o[4])return;s||=Math.abs(r[0]-o[0])>1||Math.abs(r[1]-o[1])>1}o||=r}if(!o)return null;let{0:d,1:f,2:p,3:m,4:h}=o,g=Object.values(n);if(s){if(p!==1||!(h>0))return;d=Math.min(...g.map(e=>e[0])),f=Math.max(...g.map(([e,t])=>(e-d)*h+t));let e=d;for(let[t,n]of[...g].sort((e,t)=>e[0]-t[0])){if(t>e+1)return;e=Math.max(e,t+n/h)}for(let e of g){let t=(e[0]-d)*h;e[5]=e[5].map(n=>(t+n*e[1])/f)}}for(let e of g)for(let t of e[5])c.includes(t)||c.push(t);if(c.sort(uu),g.every(e=>e[5].length===c.length)){let e=[],t=k(),i=!0;for(let a=0;a<c.length;a++){let o={},s;for(let e of l){let c=n[e],l=c?c[6][a]:r[e];c&&l!==c[6][a+1]&&(s&&s!==c[7][a]&&(i=!1),s=c[7][a]),t[e]?t[e].push(l):o[e]=l}t.transform?.push(_u(o)),a<c.length-1&&e.push(s||`linear`)}if(i)return[d,f,p,m,h,c,t,e]}let _=p===1&&!t,v=e=>d+e*f/h,b=(e,t)=>{let n=e.length-1,r=e.indexOf(t);return r>=0||t>e[n]?r>=0?r:n:e.findIndex(e=>e>t)-1},x=(e,t)=>t>=0&&t<e.length-1&&e[t]!==e[t+1],S=c.slice(1).map((e,r)=>{let i=`linear`,a,o=!0;for(let s in n){let{5:l,6:u,7:d}=n[s],f=b(l,c[r]);if(!x(u,f))continue;let p=d[f];((l[f]!==c[r]||l[f+1]!==e)&&(t||p!==`linear`)||a&&a!==p)&&(o=!1),i=a=p}if(o)return i}),C=0;if(S.forEach((e,t)=>e===void 0&&(C+=c[t+1]-c[t])),C&&!_)return;let w=Math.max(32*h/f,2*C/50),T=[],E=[],D=k(),O=(t,i,a)=>{let o={};for(let s of l){let l=r[s];if(n[s]){let{5:r,6:o}=n[s],u=b(r,c[i]);if(l=o[Math.max(u,0)],x(o,u)&&(a||r[u]!==t)){let n=l;if(typeof(l=e[s].sampleAt(v(t)))!=typeof n)return!0}}D[s]?D[s].push(l):o[s]=l}D.transform?.push(_u(o)),T.push(t)};for(let e=0;e<c.length;e++){if(O(c[e],e))return;if(e<S.length){let t=S[e];if(t===void 0){for(let t=c[e]+w;t<c[e+1]-w/2;t+=w)if(E.push(`linear`),O(t,e,!0))return}E.push(t||`linear`)}}return y=s,[d,f,p,m,h,T,D,E]},ee=(e,t)=>{let n=[t,i+``,a+``],o;for(let t of i.concat(a)){let i=e[t];if(i&&!mu(i)){let{delay:e,velocity:t,times:r,keyframes:a}=i.options;n.push(i.plan,i.startTime,i.speed,e,t,r+``,a.length,...a)}else n.push(r[t])}if(xu&&Su(xu[0],n))[,o,y]=xu;else{if(!(o=j(e)))return o;xu||z.postRender(()=>xu=void 0),xu=[n,o,y]}let s=[...o];return s[6]={...o[6]},s},M=(e,t)=>{let o=1/0,s=[],c=[];for(let e of n){if(e.speed<0)return;mu(e)||(c.push(e),o=Math.min(o,hu(e)))}if(!(o<1/0))return;let l=o-t,u=Math.max(16,l/50);for(let e=t;e<o;e+=u)s.push(e);s.push(o);for(let e of c){let{startTime:n,speed:r,resolvedDuration:i,options:a}=e,{delay:c,repeat:l,repeatType:u}=a;if(!l||u!==`loop`)continue;let d=n+c/r,f=i/r;for(let e=d+f*Math.ceil((t-d)/f);e<o;e+=f)e>t&&s.push(e,e+.01)}s.sort(uu);let d=(t,n)=>{let i=e[t];return i&&!mu(i)?i.sampleAt(n):r[t]},f=k();for(let e of s){let t={};for(let n of i)t[n]=d(n,e);f.transform?.push(_u(t));for(let t of a)f[t].push(d(t,e))}return[t,l,1,`normal`,1,s.map(e=>(e-t)/l),f]},te=e=>{x=!1,s.clear();for(let t of n)s.set(t,[t.at(e),t.speed,mu(t)]);let t=O(e);y=!1;let r=ee(t,e);if(r===void 0&&(r=M(t,e)),D(!1),r===null)return E(),!0;if(!r)return;let[i,a,o,c,f,p,g,_]=r,v=0;if(o===1&&f>0){let t=Object.values(g),r=e=>t.map(t=>t[e])+``,o=0,s=p.length-1;for(;o<s&&r(o+1)===r(o);)o++;for(;s>o&&r(s-1)===r(s);)s--;if(o<s){let t=p[o],r=p[s]-t;i+=t*a/f,v=(1-p[s])*a,a*=r,p=p.slice(o,s+1).map(e=>(e-t)/r);for(let e in g)g[e]=g[e].slice(o,s+1);_&&=_.slice(o,s);let c=Math.floor((i-wu)/wu)*wu-e;if(c>0)return n.forEach(e=>e.sync()),u(d=c),!0}}let b=null,S=!1;for(let e in g){let t=g[e];t.some(e=>e!==t[0])?(b||={})[e]=t:S=!0}S&&E(),b&&p.length>2&&(b.offset=p,_?.some(e=>e!==`linear`)&&(b.easing=_)),m=i-e,h=a*o+v;let C=A(b,{duration:a,iterations:o,direction:c,endDelay:v,easing:p.length>2?`linear`:_?.[0]||`linear`,fill:`both`});return f!==1&&(C.playbackRate=f),C.startTime=R.now()+m,o<1/0&&(C.onfinish=l),!0},ne=e=>{s.clear();let t=j(O(R.now()),!0);if(D(!1),!t)return t===null?E():se(!0);let n=t[6];n.offset=t[5],n.easing=t[7];let r=A(n,{duration:1e3,fill:`both`});r.timeline=e.timeline,e.onAttach?e.onAttach(r):r.play(),p=r,ce.isScrolling=!0,po(ce)},re=()=>!n.size&&(S=!0,po(ce),fu(t)===ce&&ta.delete(t),ce.isJS||D(),!0),ie=()=>{let t=R.now();if(ce.isJS||(ce.isFinishing=!0,n.forEach(n=>{if(n.state!==`running`||n.scrollTimeline)return;let{speed:i}=n;(i>0?hu(n)<=t+1:i<0&&n.at(t)<=1)&&(n.complete(),r[n.name]=gu(e,n.name),s.has(n)||(g=!0))}),ce.isFinishing=!1),_=!1,S||(n.forEach(e=>pu(e)&&n.delete(e)),re()))return;let i=!1;for(let e of n){let{scrollTimeline:t}=e;if(!e.canAccelerate||i!==!1&&t!==i)return se(!0);i=t}if(!i&&uo(ce))return se(!0);ce.isJS&&(ce.isJS=!1,g=!0);let a=g,o=C,c=b&&f;if(g=C=b=!1,i)return ne(i);if(x||=!!c,!c&&(a||x||!iu.retime?.(n,s,f,d,m,h,u,t,o))){if(o){if(t-w<100)return se();w=t}if(!te(t))return se(!0)}else if(d!==void 0&&!o)return;ae(t),n.forEach(e=>mu(e)&&e.sync())},ae=e=>{if(v?.(),!f||!y)return;let t=1/0,r=0;for(let i of n){if(mu(i)||i.speed<=0)continue;let n=hu(i);n>e+1&&(t=Math.min(t,n)),r=Math.max(r,n)}t<r-1&&(v=ou(t,e,()=>{let e=_;oe(!1),b=!e}))},oe=(e,t)=>{S||(b=!1,g||=e,C||=!!t,_||(_=!0,L.isProcessing?z.render(ie,!1,!0):Tu(ie)))},se=e=>{if(!(ce.isJS||S))return n.forEach(t=>{t.isAccelerated()&&t.sync(),e||(t.canAccelerate=!1)}),ce.isJS=!0,s.clear(),D(),n.forEach(e=>pu(e)||e.parent.js?.start()),n.forEach(e=>e.scrollTimeline&&e.observe()),!0},ce={tracks:n,isJS:!1,isFinishing:!1,schedule:oe,demote:se,scrollTime(e){let t=!ce.isJS&&p?.effect?.getComputedTiming().progress;return typeof t==`number`?t*e.iterationDuration*1e3:void 0},release(e){pu(e)&&n.delete(e),re()||oe(!0)},check(){if(!ce.isJS){for(let t in r)if(gu(e,t)!==r[t]&&!T(t))return oe(!0,!0)}}};return ta.set(t,ce),ce}(t);return n.tracks.add(e),n}},yu=(e,t,n)=>(e!==`pathRotation`&&xc.has(e)||n&&e!==`transform`&&Cl.has(e))&&t.owner?.current instanceof HTMLElement&&tu()&&ru()?vu:void 0;function bu(e,t){let{startTime:n,calculatedDuration:r,resolvedDuration:i,totalDuration:a,options:o}=e,{speed:s}=e,{keyframes:c,repeat:l,repeatType:u,repeatDelay:d,type:f,delay:p}=o,m=O(2,50,Math.ceil(r/10)),{ease:h,times:g}=o,_=g||gi(c),v;if(!(i<1/0)||!s||u===`mirror`||t&&l||_.length!==c.length||_[0]||_[_.length-1]!==1||_.some((e,t)=>t&&e<=_[t-1]))return;if(f===_i)h??=`easeInOut`,v=_.slice(1).map((e,t)=>lu(ye(h)?h[t]||`linear`:h,m));else{let t=parseFloat(c[0]),n=parseFloat(c[1])-t;if(!(Math.abs(n)>0))return;_=[0,1],v=[tt(i=>(parseFloat(e.sampleTime(p+i*r,!0))-t)/n,m+1,1)]}let y=c,b=n+p/s,x=l?i:a,S=l+1,C=u===`reverse`,w=()=>{_.unshift(0),y=[y[0],...y],v.unshift(`linear`)};if(t){if(p){let e=a/(p+a);_=_.map(t=>1-e+t*e),w()}b=x=0,S=s=1}else if(l&&d){let e=r/i,t=C?(1-e)/2:0;_=[..._.map(n=>t+n*e),1],y=[...y,y[y.length-1]],v.push(`linear`),C&&(w(),b-=t*i/s),S-=1-e-t}return[b,x,S,l&&C?`alternate`:`normal`,s,_,y,v]}var xu,Su=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),Cu,wu=100,Tu=e=>{Cu||queueMicrotask(()=>{let e=Cu;Cu=void 0,e.forEach(e=>e())}),(Cu||=[]).push(e)},Eu=(e,t,n,r,i,a,o,s,c)=>{let l,u=0,d;for(let r of e){d=r;let e=t.get(r);if(!e)return!1;let[i,a,o]=e,c=r.at(s),f=mu(r);if(o){if(f&&(c===i||!n))continue;return!1}let p=(c-i)/a,m=f?0:r.speed/a;if(l===void 0)l=p,u=m;else if(Math.abs(p-l)>1||m!==u)return!1}if(r!==void 0){if(l===void 0||c&&u)return!1;if(o(),u<0)o(d.at(s)/-d.speed+16);else if(u){let e=(r-l)/u;if(e<1)return!1;o(e)}return!0}if(l===void 0||!n)return!0;let f=l-i;return f<0&&(c||i<=0)||f>=a?!1:(u?n.updatePlaybackRate&&n.playState===`running`&&Math.abs(Number(n.currentTime)-f)<20?n.playbackRate!==u&&n.updatePlaybackRate(u):(n.playbackRate!==u&&(n.playbackRate=u),n.startTime=s-f/u):(n.startTime=null,n.currentTime=f),!0)};function ed(e){for(let t of e.tracks)t.isDone&&(t.isDone=!1,e.numDone--,t.updateFinished())}function td(e,t,n){ed(e),e.state===`finished`&&e.updateFinished(),e.currentTime=t;let{driver:r,playbackSpeed:i}=e;r?(e.startTime===null||e.holdTime!==null||!i?e.holdTime=t:e.startTime=r.now()-t/i,r.start(!1)):(e.startTime=0,e.state=`paused`,e.holdTime=t,e.tick(t)),rs(e,(n,r)=>{bs(n,r),n.currentTime=t,e.holdTime===null&&n.play()}),n&&fs(e,!0)}var nd={get duration(){return this.numPending&&ll(),ae(this.calculatedDuration)},get iterationDuration(){this.numPending&&ll();let e=0;for(let{calculatedDuration:t,options:n}of this.tracks)e=Math.max(e,t+(n.delay||0));return ae(e)},play(){this.isStopped||(this.state===`finished`&&ed(this),this.isCancelled=!1,us(this),rs(this,(e,t)=>{bs(e,t),e.play()}),fs(this,!1,!0))},pause(){ds(this),rs(this,e=>ts(this,e)),fs(this)},complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null,this.js?.start(),rs(this,e=>e.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),gs(this),So(this,`onCancel`),ms(this),this.isCancelling=!1,rs(this,e=>{bs(e),e.cancel()},!0),hs(this)},get time(){return this.isOffloaded&&this.tick(R.now()),ae(this.currentTime)},set time(e){td(this,ie(e),!0)},get speed(){return this.playbackSpeed},set speed(e){let t=this.playbackSpeed!==e&&this.driver;t&&this.updateTime(R.now()),this.playbackSpeed=e,t&&td(this,this.currentTime),rs(this,t=>t.playbackRate=e),fs(this)},attachTimeline(e){return bo.attach(this,e)},follow(e){this.unfollow||=(this.driver?.stop(),e.observe(this))}},rd={observe(){let e=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,e&&this.parent.follow(e)},get duration(){return this.isReady||ll(),ae(this.calculatedDuration)},get iterationDuration(){return this.duration+ae(this.options.delay||0)},get time(){return this.parent.time},set time(e){this.parent.time=e},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(e){return this.parent.attachTimeline(e)}},id=(e,t)=>{let n=Object.getOwnPropertyDescriptors(t);for(let e in n)n[e].enumerable=!1;Object.defineProperties(e,n)},ad,od=()=>{ad||(ad=!0,id(xo.prototype,nd),id(go.prototype,rd),iu.retime=Eu)};function sd(e,t){if(e)return typeof e==`function`?ru()?tt(e,t):`ease-out`:F(e)?H(e):Array.isArray(e)?e.map(e=>sd(e,t)||Sl.easeOut):Sl[e]}function cd(e){return typeof e==`function`&&`applyToOptions`in e}var ld=e=>Array.from(e).sort((e,t)=>e.sortNodePosition(t));function ud(e,t,n,r=0,i=1,a){let o=typeof n==`function`;if(!o&&!r)return 0;let s=(a||ld(e)).indexOf(t),c=e.size;return o?n(s,c):i===1?s*r:(c-1-s)*r}var dd=30,fd=e=>!isNaN(parseFloat(e)),pd={current:void 0},md=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=R.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=fd(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){var n;return e===`change`?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||={})[e]||(n[e]=new re)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let n=(t=this.events||={}).change||(t.change=new re);this.changeSubscriber&&=(n.add(this.changeSubscriber),void 0),n.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){z.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||=e=>this.updateAndNotify(e)):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=R.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||=new Set).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=R.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=fd(e)),e!==n&&(this.dirty(),this.dependents))for(let e of this.dependents)e.dirty()}get(){pd.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=R.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>dd)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,dd),{current:n,prevFrameValue:r}=this;return((e,t)=>t?1e3/t*e:0)(typeof n==`number`&&typeof r==`number`?n-r:parseFloat(n)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,r;r=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),n||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function hd(e,t){return new md(e,t)}var gd=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(wr.test(e)||e===`0`)&&!e.startsWith(`url(`)),_d={type:`spring`,stiffness:500,damping:25,restSpeed:10},vd={type:`keyframes`,duration:.8},yd={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},bd=(e,{keyframes:t})=>t.length>2?vd:xc.has(e)?e.startsWith(`scale`)?(e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}))(t[1]):_d:yd;function xd(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function Sd(e,t){let n=e?.[t]??e?.default??e;return n===e?n:xd(n,e)}var Cd=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`,`out`,`mixer`]);function wd(e){e.duration=0,e.type=`keyframes`}var Td=(e,t)=>e===t||Array.isArray(e)&&Array.isArray(t)&&e.length===t.length&&e.every((e,n)=>e===t[n]);function Ed(e,t){let{type:n,repeat:r=0,repeatType:i,pseudoElement:a}=e,{duration:o=300}=e;if(cd(n))ru()&&({duration:o,ease:t}=n.applyToOptions({...e}));else if(n!==_i)return!1;let s=sd(t===`anticipate`||t===`backInOut`||t===`circInOut`?xe(t):t,o),c=Array.isArray(s);return[{duration:o,easing:c?`linear`:s,fill:`both`,iterations:r+1,direction:i===`reverse`?`alternate`:`normal`,pseudoElement:a},c?s:void 0]}function ef(e,t,n,r,i){let{options:a}=e,o=(r,o)=>{let{name:s,type:c,velocity:l,delay:u}=a,d=function(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=gd(i,t),s=gd(a,t);return!o||!s?!1:function(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}(e)||(n===`spring`||cd(n))&&r}(r,s,c,l);if(d||((k.instantAnimations||!u)&&e.update(et(r,a,o)),r[0]=r[r.length-1],wd(a),a.repeat=0),a.finalKeyframe=o,a.keyframes=r,i&&d&&function(e,t){let{keyframes:n}=e,r=Math.abs(parseFloat(n[1])-parseFloat(n[0]))||100,i=[e.stiffness,e.damping,e.mass,e.duration,e.bounce,e.visualDuration,e.restDelta,e.restSpeed]+``,a=i+r;if(!t[a]){let n=it(e,r,nn);t[a]={ease:n.ease,duration:ie(n.duration),type:_i,curve:i}}Object.assign(e,t[a])}(a,i),d&&!e.composition&&function(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,keyframes:o}=e,s=!!(n&&Cl.has(n));if(!s&&!(n&&eu.has(n)))return!1;let c=t?.owner?.current;return!(c instanceof HTMLElement)&&!(c instanceof SVGElement)?!1:tu()&&(s||Tl(o))&&!r&&i!==`mirror`&&a!==0&&nu(e,n===`transform`)}(a)){bi(a,_i);let{plan:r}=e,i=a.type===_i?r.waapi??=Ed(a,r.base.ease):Ed(a,r.base.ease);if(e.isStopped||t.isStopped)return;if(i)try{return t.pool(e,n.owner.current,i)}catch{}}e.init()},s=r&&(r.KeyframeResolver||ul);if(s){let t=new s(a.keyframes,o,a.name,n,r);e.resolver=t,t.scheduleResolve()}else o(function(e,t){let n=[...e];if(n[0]===null){let e=t.get();n[0]=e??n[n.length-1],e===void 0&&t.set(n[0])}return yc(n),n}(a.keyframes,n))}var tf=(e,t,n,r,i={},a,o,s,c)=>l=>{let u=e||{},d=Sd(i,t)||{},f=Array.isArray(r)?r:[null,r],p=function(e,t,n,r,i){let a=e.plans||={},o=a[t];return o&&function(e,t){if(e===t)return!0;let n=0;for(let r in e){if(r!==`delay`&&r!==`times`&&!Td(e[r],t[r]))return!1;n++}for(let e in t)n--;return n===0}(o.transition,n)&&o.isLong===r.length>2&&(o.target===r[1]||o.target!==0&&r[1]!==0)&&o.base.element?.shouldSkipAnimations===i?.shouldSkipAnimations||(o=a[t]=function(e,t,n,r){let i={ease:`easeOut`,...t,name:e,element:r,hasOnUpdate:!!t.onUpdate};i.onUpdate=i.onComplete=i.velocity=void 0,function(e){for(let t in e)if(!Cd.has(t))return!0;return!1}(t)||Object.assign(i,bd(e,{keyframes:n})),i.duration&&=ie(i.duration),i.repeatDelay&&=ie(i.repeatDelay);let a=i.type===!1||i.duration===0&&!i.repeatDelay,o=!!(k.instantAnimations||k.skipAnimations||r?.shouldSkipAnimations||t.skipAnimations);return(a||o)&&wd(i),i.allowFlatten=!t.type&&!t.ease,function(e){e.autoplay??=!0,e.delay??=0,e.type??=`keyframes`,e.repeat??=0,e.repeatDelay??=0,e.repeatType??=`loop`}(i),{transition:t,base:i,isInstant:a,isSkipped:o,isLong:n.length>2,target:n[1]}}(t,n,r,i)),o}(u,t,d,f,o),{base:m}=p,h=p.isSkipped?0:-((i.elapsed||0)-ie(d.delay||i.delay||0));if(m.from!==void 0&&(f[0]=m.from),(p.isSkipped||p.isInstant&&!h)&&!c&&n.get()!==void 0){let e=et(f,d);if(e!==void 0){z.update(()=>{n.set(e),d.onUpdate?.(e),l(),d.onComplete?.()});return}}let g=`velocity`in d?d.velocity:n.getVelocity(),_=a?.(t,n,s),v=u.animation||=new xo(m.driver),y=v.options;m.autoplay===!1&&(y.autoplay=!1),y.startTime??=m.startTime;let b=c||m.isSync?void 0:o,x={...m,element:b,ease:_?m.ease:function(e){if(!(`ease`in e)){let{ease:t}=e.base;e.ease=ye(t)?t:xe(t)}return e.ease}(p),keyframes:f,times:d.times,delay:h,velocity:g,motionValue:n},{type:S}=x,C=_&&(S===`spring`||S===nn)&&!g&&(u.springs||={}),w=v.add(x,n,p,l);return w.composition=_,ef(w,v,n,b,C),e||v.start(),w},nf=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function rf(e,t,n=1){let[r,i]=function(e){let t=nf.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return A(e)?parseFloat(e):e}return gn(i)?rf(i,t,n+1):i}var af=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...bc]);function of(e,t,n,r){let i=t=>typeof t==`function`?t(n===void 0?e.custom:n,...function(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}(r)):t;return typeof(t=i(t))==`string`&&(t=e.variants&&e.variants[t]),i(t)}function sf(e,t,n){return of(e.getProps(),t,n,e)}var cf=(e,t)=>t===`exit`?e.presenceContext?.custom:void 0,lf=e=>Array.isArray(e);function uf(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,hd(n))}function df(e){return lf(e)?e[e.length-1]||0:e}function ff(e,t){let{transitionEnd:n={},transition:r={},...i}=sf(e,t)||{};i={...i,...n};for(let t in i)uf(e,t,df(i[t]))}var pf=e=>!!(e&&e.getVelocity);function mf(e,t){let n=e.getValue(`willChange`);if(pf(n)&&n.add)return n.add(t);if(!n&&k.WillChange){let n=new k.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}var hf=`data-framer-appear-id`;function gf(e){return e.props[hf]}var _f=typeof window<`u`;function vf({protectedKeys:e,needsAnimating:t},n){let r=n in e&&!t[n];return t[n]=!1,r}function yf(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?xd(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f={},p={},m=i&&e.animationState?.getState()[i],h=a?.path;h&&(h.animateValues?h.animateValues(t=>e.getValue(t,e.latestValues[t]??0),s,a,n,d):h.animateVisualElement?.(e,s,a,n,d));for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||m&&vf(m,t))continue;let o={delay:n,...Sd(m?.out[t]||a,t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){z.update(()=>r.set(i));continue}let h=!1;if(_f&&window.MotionHandoffAnimation){let n=gf(e);if(n){let e=window.MotionHandoffAnimation(n,t,z);e!==null&&(o.startTime=e,h=!0)}}mf(e,t);let g=l??e.shouldReduceMotion;r.run(tf(h?p:f,t,r,i,g&&af.has(t)?{type:!1}:o,yu,e,!1,h));let _=r.animation;_&&d.push(_)}if(f.animation?.start(),p.animation?.start(),o){let t=()=>z.update(()=>ff(e,o));d.length?Promise.all(d).then(t):t()}return d}function bf(e,t,n={}){let r=sf(e,t,cf(e,n.type)),i=n.transitionOverride||(r?.transition??(e.getDefaultTransition()||{})),a=()=>Promise.all(r?yf(e,r,n):[]),o=(r=0)=>{let{variantChildren:a}=e,{delayChildren:o=0,staggerChildren:s,staggerDirection:c}=i,l=[],u=a&&(typeof o==`function`||s)&&ld(a);return a?.forEach(e=>{e.notify(`AnimationStart`,t),l.push(bf(e,t,{...n,delay:r+(typeof o==`function`?0:o)+ud(a,e,o,s,c,u||void 0)}).then(()=>e.notify(`AnimationComplete`,t)))}),Promise.all(l)},{when:s}=i;return s?s===`beforeChildren`?a().then(()=>o()):o().then(a):Promise.all([a(),o(n.delay)])}function xf(e,t,n={}){return e.notify(`AnimationStart`,t),(Array.isArray(t)?Promise.all(t.map(t=>bf(e,t,n))):typeof t==`string`?bf(e,t,n):Promise.all(yf(e,sf(e,t,n.custom),n))).then(()=>{e.notify(`AnimationComplete`,t)})}var Sf=[bn,B,sr,or,lr,cr,{test:e=>e===`auto`,parse:e=>e}],Cf=e=>Sf.find((e=>t=>t.test(e))(e));function wf(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||ee(e)}var Tf=new Set([`auto`,`none`,`0`]),Ef=class extends ul{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,r=e[0]??n?.get();if(!t?.current||r===void 0)return!1;for(let t=0;t<e.length;t++)if(vn(t?e[t]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),gn(r))){let i=rf(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!af.has(n)||e.length!==2)return;let[r,i]=e;if(typeof r==`number`&&typeof i==`number`)return;let a=Cf(r),o=Cf(i);if(vn(r)!==vn(i)&&nl[n])this.needsMeasurement=!0;else if(a!==o){if(Sc(a)&&Sc(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else nl[n]&&(this.needsMeasurement=!0)}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||wf(e[t]))&&n.push(t);n.length&&function(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!Tf.has(t)&&br(t)&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]!==i&&(e[r]=vc(n,i))}(e,n,t)}measure(){let{element:e,name:t}=this;return nl[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,r=t[n];t[n]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}};function ep(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=ne(0,t,r);e.push(ti(n,1,i))}}var tp=[];function np(e){D(tp,e)}function rp(e){return tp.find(t=>t.test(e))}function U(e,t,n={},r,i){od();let a=[],{velocity:o,path:s}=n,c=i||{},l=n.reduceMotion??r?.shouldReduceMotion;s?.animateValues&&r&&(t={...t},s.animateValues(e,t,n,0,a));let u=!1,d=r?.current instanceof HTMLElement;if(d)for(let e in t)u||=xc.has(e);for(let i in t){if(i===`transition`||i===`transitionEnd`)continue;let s=t[i];if(s===void 0)continue;let f=e(i),p=f.get();p!==void 0&&!f.isAnimating()&&!Array.isArray(s)&&s===p&&!o?z.update(()=>f.set(s)):(f.run(tf(c,i,f,s,l&&af.has(i)?{type:!1}:n,yu,r,u)),f.animation&&a.push(f.animation),d&&!(xc.has(i)||Cl.has(i)||i.startsWith(`origin`)||i.startsWith(`transition`))&&ho(r.current,f))}i||c.animation?.start();let{transitionEnd:f}=t;if(f){let t=()=>z.update(()=>{for(let t in f)e(t).set(f[t])});a.length?Promise.all(a).then(t):t()}return a}var ip=(e,t,n,r,i,a)=>function(e,t,n,r,i){return U(n=>{let r=e.getValue(n);if(!r){let i=t[n],a=function(e){let t=Array.isArray(e)?e[0]:void 0;return t===null?void 0:t}(i)??e.readValue(n,i);r=e.getValue(n,a)}return r},t,n,r,i)}(e.node(t),n,r,i,a),ap=new WeakMap;function op(e){return j(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}function sp(e){return j(e)&&`ownerSVGElement`in e}var cp={};function lp(e){return cp.current?.add(e),e}var up=e=>cp.current?cp.current.bind(e):e;function dp(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=t?t.current:cp.current?.root||document,i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}var fp=()=>({translate:0,scale:1,origin:0,originPoint:0}),pp=()=>({x:fp(),y:fp()}),mp=()=>({min:0,max:0}),hp=()=>({x:mp(),y:mp()}),gp={},_p=new Map,vp=class{constructor(e=z.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=function(e){let t=_p.get(e);if(!t){let n={nodes:[],flush:()=>{let{nodes:t}=n;n.nodes=[];for(let e=0;e<t.length;e++)t[e].flush();n.nodes.length&&e(n.flush)}};_p.set(e,t=n)}return t}(e)}set(e,t,n){this.unbind(e);let{latestValues:r,isSync:i,onChange:a}=this,o={render:n,value:t,onChange:void 0};if(this.bindings[e]=o,t){this.values.set(e,t);let s=t.get();s!==void 0&&(r[e]=s,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(o.onChange=t=>{i&&L.isProcessing?n?.(t):(r[e]=t,a?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===o&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n){if(n.shared)this.schedule(n);else{let{pending:e}=this;for(let t=0;t<this.numPending;t++)e[t]===n&&(e[t]=e[--this.numPending])}}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=hd(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let r=0;r<n;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let r in t){let i=t[r]?.render;i&&n[r]!==void 0&&(!e||e(r))&&this.queue(i)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return hp()}getProps(){return gp}};function yp(e,{step:t,sync:n,nodes:r,...i}={}){let a=new WeakMap,o=t=>{let n=r?.get(t);return n?.bind===e?n:a.get(t)},s=s=>{let c=o(s);return c||(c=new vp(t,n),c.current=s,c.bind=e,c.read=i.read,(r&&!r.has(s)?r:a).set(s,c)),c};return Object.assign((t,n)=>{let r=s(t),i=[];for(let a in n)i.push(e(t,r,a,n[a]));return()=>{for(let e of i)e()}},i,{get:(e,t)=>o(e)?.getValue(t),flush:e=>o(e)?.flush(),state:o,node:s})}var bp=(e,t,n)=>{let r=e.shared||={};return r[t]||(r[t]=Object.assign(n(),{shared:!0}))},xp=/^(c[xy]|r[xy]?)$/,Sp=(e,t)=>pl(e.latestValues[t],gl[t]||(xp.test(t)?B:void 0)),Cp={},wp=(e,t,n)=>{let r=bp(t,`transform`,()=>{let n=[],r=e=>t.values?.get(e)?.isAnimating(),i=t.scheduleRender?void 0:n,{style:a}=e,o=e.ownerSVGElement!==void 0&&e.tagName!==`svg`,s=()=>{ta.get(e)?.check();let{latestValues:c}=t;if(c.transform)return;let{transformTemplate:l}=t.getProps(),u=xl(c,l?{}:Cp,l,i),d=u===`none`&&a.transform&&a.transform!==`none`&&n.some(r);a.transform=d?`translateX(0px)`:u,d&&t.schedule?.(s),o&&(a.transformOrigin||=`50% 50%`,a.transformBox||=c.transformBox||t.getProps().style?.transformBox||`fill-box`)};return Object.assign(s,{keys:n})}),{keys:i}=r,a=n?bc.indexOf(n):-1;if(a>=0&&!i.includes(n)){let e=i.length;for(;e&&bc.indexOf(i[e-1])>a;)e--;i.splice(e,0,n)}return r},Tp=(e,t,n)=>xc.has(n)?wp(e,t,n):n.startsWith(`origin`)?bp(t,`origin`,()=>()=>{e.style.transformOrigin=`${Sp(t,`originX`)??`50%`} ${Sp(t,`originY`)??`50%`} ${Sp(t,`originZ`)??0}`}):Ep(e,t,n),Ep=(e,t,n)=>{let r=Cl.has(n);return()=>{if(!r){let r=t.values?.get(n);r?.isAnimating()&&na.mark?.(e,r)}Te(e,n,Sp(t,n))}},em=(e,t,n,r)=>t.set(n,r,Tp(e,t,n)),tm=e=>op(e)||sp(e),nm=(e,t)=>{if(xc.has(t))return lc(e,t);let n=getComputedStyle(e),r=we(t)?n.getPropertyValue(t):n[t];return typeof r==`string`&&r.trim()||0},rm=yp(em,{nodes:ap});function im(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var am=[`transform`,`opacity`,`clipPath`,`filter`,`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`],om=(e,{latestValues:t},n,r=n)=>{let i=function(e,t){if(!(t in e))return!1;let n=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),t)||Object.getOwnPropertyDescriptor(e,t);return n&&typeof n.set==`function`}(e,r);!i&&(r.startsWith(`data`)||r.startsWith(`aria`))&&(r=im(r));let a=gl[n]||gl[r];return i?()=>{e[r]=pl(t[n],gl[n])}:()=>{let i=pl(t[n],a);i==null?e.removeAttribute(r):e.setAttribute(r,String(i))}},sm=(e,t,n)=>{let{latestValues:r}=t;return n.startsWith(`path`)&&!xc.has(n)?n===`pathOffset`?()=>{e.setAttribute(`pathLength`,`1`),e.setAttribute(`stroke-dashoffset`,`${-r.pathOffset}`)}:bp(t,`dash`,()=>()=>{let{pathLength:t=1,pathSpacing:n}=r;e.setAttribute(`pathLength`,`1`),e.setAttribute(`stroke-dasharray`,`${t} ${n??1-Number(t)}`)}):n.startsWith(`attr`)?om(e,t,n,dm(n)):n===`d`?()=>{let t=r.d?.replace(/path\(|["')]/g,``);t===void 0?e.removeAttribute(n):e.setAttribute(n,t)}:(xc.has(n)||n.startsWith(`origin`)||we(n)||n in e.style&&(n!==`offset`||e.tagName!==`stop`)?Tp:om)(e,t,n)},cm=(e,t,n,r)=>t.set(n,r,sm(e,t,n)),lm=(e,t)=>xc.has(t)?gl[t]?.default||0:we(t)||am.includes(t)?nm(e,t)||e.getAttribute(im(t))||0:(t=dm(t),e.getAttribute(im(t))??e.getAttribute(t)??void 0),um=yp(cm,{nodes:ap});function dm(e){return e.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function fm({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function pm({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function mm(e,t){return fm(function(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}(e.getBoundingClientRect(),t))}var hm=(Object.assign(rm,{test:tm,read:nm}),Object.assign(um,{test:sp,read:lm}),[rm,um]);function gm(){return mm(this.current)}function _m(e){let t=hm[+!!sp(e)],n=ap.get(e)||t.node(e);return n.KeyframeResolver||(n.KeyframeResolver=Ef,n.measureViewportBox=gm,n.read||=t.read),n}function vm(e,t,n,r=_m(e),i){return cp.current?.track(e),U(e=>r.getValue(e,null),t,n,r,i)}var ym=yp((e,t,n,r)=>t.set(n,r,(t=r.get())=>{e[n]=t}),{test:e=>j(e),read:(e,t)=>{let n=e[t];return typeof n==`string`||typeof n==`number`?n:void 0},sync:!0}),bm=sn(queueMicrotask,!1).schedule,xm={};function Sm(e){return pf(e)?e.get():e}var Cm=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`],wm=e=>typeof e==`number`?e:parseFloat(e);function Tm(e){return e===void 0||e===1}function Em({scale:e,scaleX:t,scaleY:n}){return!Tm(e)||!Tm(t)||!Tm(n)}var eh=[`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skewX`,`skewY`];function th(e){return Em(e)||rh(e)||nh(e)}function nh(e){return e.z||e.rotate||e.rotateX||e.rotateY||e.rotateZ||e.skewX||e.skewY}function rh(e){return ih(e.x)||ih(e.y)}function ih(e){return e&&e!==`0%`}var ah=e=>typeof e==`number`||B.test(e);function oh(e,t){return e[t]===void 0?e.borderRadius:e[t]}var sh=lh(0,.5,N),ch=lh(.5,.95,M);function lh(e,t,n){return r=>r<e?0:r>t?1:n(ne(e,t,r))}var uh=(e,t,{x:n,y:r})=>{let i=e*e+t*t;return i<1?0:-1e3*(n*e+r*t)/i},dh=(e,t=300)=>{let n=O(.25,2,t/300),{stiffness:r,damping:i}=en({...e,duration:e.duration&&ie(e.duration)});return{...e,stiffness:r,damping:i*Math.sqrt(n),mass:n}};function fh(e,t){e.min=t.min,e.max=t.max}function ph(e,t){fh(e.x,t.x),fh(e.y,t.y)}function mh(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function hh(e,t,n){return n+t*(e-n)}function gh(e,t,n,r,i){return i!==void 0&&(e=hh(e,i,r)),hh(e,n,r)+t}function _h(e,t=0,n=1,r,i){e.min=gh(e.min,t,n,r,i),e.max=gh(e.max,t,n,r,i)}function vh(e,{x:t,y:n}){_h(e.x,t.translate,t.scale,t.originPoint),_h(e.y,n.translate,n.scale,n.originPoint)}var yh=.999999999999,bh=1.0000000000001;function xh(e,t,n,r=!1){let i=n.length,a,o;if(i){t.x=t.y=1;for(let s=0;s<i;s++)a=n[s],o=a.projectionDelta,a.options.visualElement?.props.style?.display!==`contents`&&(r===!0&&a.options.layoutScroll&&a.scroll&&a!==a.root&&(Sh(e.x,-a.scroll.offset.x),Sh(e.y,-a.scroll.offset.y)),o&&(t.x*=o.x.scale,t.y*=o.y.scale,vh(e,o)),r&&(r.path?.[s]||r)!==a&&th(a.latestValues)&&Th(e,a.latestValues,a.layout?.layoutBox));t.x<bh&&t.x>yh&&(t.x=1),t.y<bh&&t.y>yh&&(t.y=1)}}function Sh(e,t){e.min+=t,e.max+=t}function Ch(e,t,n,r,i=.5){_h(e,t,n,ti(e.min,e.max,i),r)}function wh(e,t){return typeof e==`string`?parseFloat(e)/100*(t.max-t.min):e}function Th(e,t,n){let r=n??e;Ch(e.x,wh(t.x,r.x),t.scaleX,t.scale,t.originX),Ch(e.y,wh(t.y,r.y),t.scaleY,t.scale,t.originY)}function Eh(e){return e.max-e.min}function eg(e,t,n,r=.5){e.origin=r,e.originPoint=ti(t.min,t.max,e.origin),e.scale=Eh(n)/Eh(t),e.translate=ti(n.min,n.max,e.origin)-e.originPoint,(e.scale>=.9999&&e.scale<=1.0001||isNaN(e.scale))&&(e.scale=1),(e.translate>=-.01&&e.translate<=.01||isNaN(e.translate))&&(e.translate=0)}function tg(e,t,n,r){eg(e.x,t.x,n.x,r?.originX),eg(e.y,t.y,n.y,r?.originY)}function ng(e,t,n,r=0){e.min=(r?ti(n.min,n.max,r):n.min)+t.min,e.max=e.min+Eh(t)}function rg(e,t,n,r=0){let i=r?ti(n.min,n.max,r):n.min;e.min=t.min-i,e.max=e.min+Eh(t)}function ig(e,t,n,r){rg(e.x,t.x,n.x,r?.x),rg(e.y,t.y,n.y,r?.y)}function ag(e,t,n,r,i){return e-=t,e=hh(e,1/n,r),i!==void 0&&(e=hh(e,1/i,r)),e}function og(e,t=0,n=1,r=.5,i,a=e,o=e){if(sr.test(t)&&(t=parseFloat(t),t=ti(o.min,o.max,t/100)-o.min),typeof t!=`number`)return;let s=ti(a.min,a.max,r);e===a&&(s-=t),e.min=ag(e.min,t,n,s,i),e.max=ag(e.max,t,n,s,i)}function sg(e,t,[n,r,i],a,o){og(e,t[n],t[r],t[i],t.scale,a,o)}var cg=[`x`,`scaleX`,`originX`],lg=[`y`,`scaleY`,`originY`];function ug(e,t,n,r){sg(e.x,t,cg,n?.x,r?.x),sg(e.y,t,lg,n?.y,r?.y)}var dg=e=>typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),fg;function pg(e,t){e.min=t(e.min),e.max=t(e.max)}function mg(e){return e.translate===0&&e.scale===1}function hg(e){return mg(e.x)&&mg(e.y)}function gg(e,t){return e.min===t.min&&e.max===t.max}function _g(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function vg(e,t){return _g(e.x,t.x)&&_g(e.y,t.y)}function yg(e){return Eh(e.x)/Eh(e.y)}function bg(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}var xg=class{constructor(){this.members=[]}add(e){E(this.members,e);for(let t=this.members.length-1;t>=0;t--){let n=this.members[t];if(n===e||n===this.lead||n===this.prevLead)continue;let r=n.instance;r&&r.isConnected!==!1||n.snapshot||(D(this.members,n),n.unmount())}e.scheduleRender()}remove(e){if(D(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){for(let t=this.members.indexOf(e)-1;t>=0;t--){let e=this.members[t];if(e.isPresent!==!1&&e.instance?.isConnected!==!1)return this.promote(e),!0}return!1}promote(e,t){let n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.updateSnapshot(),e.scheduleRender();let{layoutDependency:r}=n.options,{layoutDependency:i}=e.options;(r===void 0||r!==i)&&(e.resumeFrom=n,t&&(n.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}};function Sg(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var Cg={correct:(e,t)=>{if(!t.target)return e;if(typeof e==`string`){if(B.test(e))e=parseFloat(e);else return e}return`${Sg(e,t.target.x)}% ${Sg(e,t.target.y)}%`}},wg,Tg,Eg,e_={borderRadius:Object.assign({},Cg,{applyTo:Cm.slice()}),borderTopLeftRadius:Cg,borderTopRightRadius:Cg,borderBottomLeftRadius:Cg,borderBottomRightRadius:Cg,boxShadow:{correct:(e,{treeScale:t,projectionDelta:n})=>{if(e!==wg){let t=xr(e);wg=e,Tg=t.values,Eg=Sr(t)}if(Tg.length>5)return e;let r=Tg.slice(),i=Eg,a=typeof r[0]==`number`?0:1,o=n.x.scale*t.x,s=n.y.scale*t.y;r[0+a]/=o,r[1+a]/=s;let c=ti(o,s,.5);return typeof r[2+a]==`number`&&(r[2+a]/=c),typeof r[3+a]==`number`&&(r[3+a]/=c),i(r)}}};function t_(e){return[e(`x`),e(`y`)]}var n_=(e,t)=>e.depth-t.depth,r_=class{constructor(){this.children=new Set}add(e){this.children.add(e),this.sorted=void 0}remove(e){this.children.delete(e)&&(this.sorted=void 0)}forEach(e){let{children:t}=this,n=this.sorted||=[...t].sort(n_);for(let r=0;r<n.length;r++){let i=n[r];(n===this.sorted||t.has(i))&&e(i)}}},i_={hasAnimatedSinceResize:!0,hasEverUpdated:!1},a_=()=>window.matchMedia?.(`(pointer: coarse)`).matches?100:300,o_=0,s_=[],c_=e=>{let{projectionDelta:t,treeScale:n}=e;if(t.x.scale*n.x!==1||t.y.scale*n.y!==1){let t=e.animationValues||e.latestValues;for(let e in xm)if(t[e]!==void 0)return!0}},l_=e=>c_(e)||(e=>ca(sa)&&sa.has(e)||ca(oa)&&oa.has(e))(e.instance),u_=e=>{let{projectionDelta:t,treeScale:n}=e;(e.relativeTarget||e.targetDelta)&&e.layout&&t?e.hasLayer?l_(e)?e.hasLayer=!1:o_++:e.hasLayer!==void 0||hg(t)&&n.x===1&&n.y===1||(l_(e)?e.hasLayer=!1:s_.push(e)):e.hasLayer=void 0},d_=e=>!!(e.scroll?.wasRoot||e.options.layoutScroll||th(e.latestValues)),f_=(e,t,n,r)=>Math.max(e.max,t.max)>n-r&&Math.min(e.min,t.min)<n+r*2,p_=(e,t,n,r,i)=>!e.target||d_(e)||e.path.some((e,t)=>!!t&&d_(e))||f_(e.target.x,e.layout.layoutBox.x,t,r)&&f_(e.target.y,e.layout.layoutBox.y,n,i),m_=0,h_=e=>e.instance&&ta.get(e.instance)?.demote()&&e.resetSkewAndRotation();function g_(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let n=gf(t);if(window.MotionHasOptimisedAnimation(n,`transform`)){let{layout:t,layoutId:r}=e.options;window.MotionCancelOptimisedAnimation(n,`transform`,z,!(t||r))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&g_(r)}function __(e){if(e)return e.options.allowProjection!==!1&&!e.projection?.isMeasureOnly?e.projection:__(e.parent)}function v_({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i}){return Object.assign(xm,{...e_,...xm}),class{static create(e,t,n){var r;let i=e.projection;if(i&&!i.isMeasureOnly)return;let{layoutId:a,layout:o,drag:s,dragConstraints:c,layoutScroll:l,layoutRoot:u,layoutAnchor:d,layoutCrossfade:f}=t,p=e.projection=new this(e.latestValues,t[`data-framer-portal-id`]?void 0:__(e.parent));p.setOptions({layoutId:a,layout:o,alwaysMeasureLayout:!!s||c&&(r=c)&&typeof r==`object`&&Object.prototype.hasOwnProperty.call(r,`current`),visualElement:e,animationType:typeof o==`string`?o:`both`,initialPromotionConfig:n,crossfade:f,layoutScroll:l,layoutRoot:u,layoutAnchor:d}),i?.isMeasureOnly&&i.upgrade?.([p]),e.current&&!p.instance&&p.mount(e.current);let m=p.getStack()?.lead;m&&!p.root.isUpdateBlocked()&&(m.willUpdate(),m.scheduleCheckAfterUnmount())}constructor(e={},n=t?.()){this.id=m_++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{if(this.projectionUpdateScheduled=!1,this.nodes.forEach(S_),this.nodes.forEach(s1),this.nodes.forEach(c1),this.nodes.forEach(C_),o_=ia,this.nodes.forEach(u_),s_.length){let{x:e,y:t}=this.scroll?.offset||{x:0,y:0},{innerWidth:n,innerHeight:r}=window,i=s_.filter(i=>i.hasLayer=p_(i,e,t,n,r));o_+i.length>a_()&&i.forEach(e=>e.hasLayer=!1),s_.length=0}},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.written={},this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.stacksChanged=0,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new r_)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new re),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){this.eventHandlers.get(e)?.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t){if(this.instance)return;this.isSVG=sp(t)&&!(sp(t)&&t.tagName===`svg`),this.instance=t,this.written={};let{layoutId:n,layout:r,visualElement:i}=this.options;if(i&&!i.current&&i.mount(t),this.inTree?this.root.nodes.add(this):y_(this),this.parent?.children.add(this),this.root.hasTreeAnimated&&(r||n)&&(this.isLayoutDirty=!0),e){let n,r=0,i=()=>this.root.updateBlockedByResize=!1;z.read(()=>{r=window.innerWidth}),e(t,()=>{let e=window.innerWidth;e!==r&&(r=e,this.root.updateBlockedByResize=!0,n?.(),n=function(e,t){let n=R.now();e=up(e);let r=({timestamp:i})=>{let a=i-n;a>=t&&(ln(r),e(a-t))};return z.setup(r,!0),lp(()=>ln(r))}(i,250),i_.hasAnimatedSinceResize&&(i_.hasAnimatedSinceResize=!1,this.nodes.forEach(o1)))})}n&&this.root.registerSharedNode(n,this),this.addLayoutListener()}addLayoutListener(){let{layoutId:e,layout:t,visualElement:n,animate:r}=this.options;this.instance&&!this.hasLayoutListener&&r!==!1&&n&&(e||t)&&(this.hasLayoutListener=!0,this.addEventListener(`didUpdate`,({delta:e,hasLayoutChanged:t,hasRelativeLayoutChanged:r,layout:i})=>{if(this.isAnimationBlocked){this.target=void 0,this.relativeTarget=void 0;return}let a=this.options.transition||n.getDefaultTransition()||_1,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=n.getProps(),c=!this.targetLayout||!vg(this.targetLayout,i),l=!t&&r;if(this.options.layoutRoot||this.resumeFrom||l||t&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let t={...Sd(a,`layout`),onPlay:o,onComplete:s};(n.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t),this.setAnimationOrigin(e,l,t.path)}else t||o1(this),this.isLead()&&this.options.onExitComplete?.();this.targetLayout=i}))}unmount(){this.options.layoutId&&this.willUpdate(!0,!0),this.root.nodes.remove(this),this.getStack()?.remove(this),this.parent?.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),this.hasLayoutListener=!1,ln(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}startUpdate(e){this.isUpdateBlocked()||(this.isUpdating=!0,this.pageBoxes=new Map,this.nodes?.forEach(l1),this.animationId++,e||this.nodes?.forEach(n1))}getTransformTemplate(){let{visualElement:e}=this.options;return e?.getProps().transformTemplate}willUpdate(e=!0,t){if(this.root.hasTreeAnimated=!0,y_(this,!0),this.root.isUpdateBlocked()){this.options.onExitComplete?.();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&g_(this),!this.root.isUpdating&&this.root.startUpdate(t),t&&(this.root.pageBoxes=void 0),this.isLayoutDirty)return;h_(this),this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t1(t),t.options.layoutRoot&&t.willUpdate(!1),t.isAnimationBlocked&&(t.dragSnapshot||=t.measure(),this.dragAncestor=t)}let{layoutId:n,layout:r}=this.options;if(n===void 0&&!r)return;let i=this.getTransformTemplate();this.prevTransformTemplateValue=i?i(this.latestValues,``):void 0,this.updateSnapshot(),e&&this.notifyListeners(`willUpdate`)}update(){if(this.updateScheduled=!1,this.pageBoxes=void 0,this.isUpdateBlocked()){let e=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),e&&this.nodes.forEach(E_),this.nodes.forEach(T_)}else this.animationId<=this.animationCommitId?this.nodes.forEach(e1):(this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(r1),this.nodes.forEach(i1),this.nodes.forEach(a1),this.pageBoxes=new Map,this.nodes.forEach(b_),this.pageBoxes=void 0,this.nodes.forEach(x_)):this.nodes.forEach(e1),this.clearAllSnapshots(),function(){let e=R.now();L.delta=O(0,1e3/60,e-L.timestamp),L.timestamp=e,L.isProcessing=!0,un.update.process(L),un.preRender.process(L),un.render.process(L),L.isProcessing=!1}())}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,bm.read(this.scheduleUpdate))}clearAllSnapshots(){this.pageBoxes=void 0,this.nodes.forEach(w_),this.sharedNodes.forEach((e,t)=>e.members.length?e.removeLeadSnapshot():this.sharedNodes.delete(t)&&this.stacksChanged++)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,z.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){z.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){if(this.snapshot||!this.instance)return;let e=this.measure(),{x:t,y:n}=e.measuredBox;if(this.snapshot=Eh(t)||Eh(n)?e:void 0,this.snapshot){let{visualElement:e}=this.options,t=this.currentAnimation?.state===`running`,n=t&&this.animationEdges;t&&this.relativeTarget&&(this.snapshot.relativeVelocity=this.relativeVelocity?.slice()||[]);let r=this.motionValue,i=n&&(r.current-r.prevFrameValue)/(r.updatedAt-r.prevUpdatedAt)||0,a=[0,1,2,3,4,5].map(t=>(t<4?n&&(this.edgeValues?this.edgeVelocity(t):-n[t]*i):e?.getValue(t<5?`x`:`y`)?.getVelocity())||0);a.some(Boolean)&&(this.snapshot.velocity=a)}}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutCorrected||=hp(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners(`measure`,this.layout.layoutBox);let{visualElement:t}=this.options;t?.notify(`LayoutMeasure`,this.layout.layoutBox,e?.layoutBox)}updateScroll(e=`measure`){let{scroll:t,instance:i}=this,{animationId:a}=this.root;if(this.options.layoutScroll&&i&&!(t&&t.animationId===a&&t.phase===e)){let o=r(i);this.scroll={animationId:a,phase:e,isRoot:o,offset:n(i),wasRoot:t?t.isRoot:o}}}resetTransform(){if(!i)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout;e&&h_(this);let t=this.projectionDelta&&!hg(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,``):void 0,a=r!==this.prevTransformTemplateValue;e&&this.instance&&(t||th(this.latestValues)||a)&&(i(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){let t=this.measurePageBox(),n=this.removeElementScroll(t);return e&&(n=this.removeTransform(n)),function(e){fg??=dg(`applewebkit/`)&&!dg(`chrome/`)?Math.round:M,pg(e.x,fg),pg(e.y,fg)}(n),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:e}=this.options;if(!e)return hp();let t=e.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(b1))){let{scroll:e}=this.root;e&&(Sh(t.x,e.offset.x),Sh(t.y,e.offset.y))}return t}removeElementScroll(e){let t=hp();if(ph(t,e),this.scroll?.wasRoot)return t;for(let n=0;n<this.path.length;n++){let r=this.path[n],{scroll:i,options:a}=r;r!==this.root&&i&&a.layoutScroll&&(i.wasRoot&&ph(t,e),Sh(t.x,i.offset.x),Sh(t.y,i.offset.y))}return t}applyTransform(e,t=!1,n,r,i=0){let a=n||hp();ph(a,e);for(let e=i;e<this.path.length;e++){let n=this.path[e];!t&&n.options.layoutScroll&&n.scroll&&n!==n.root&&(Sh(a.x,-n.scroll.offset.x),Sh(a.y,-n.scroll.offset.y)),th(n.latestValues)&&Th(a,n.latestValues,n.layout?.layoutBox)}return!r&&th(this.latestValues)&&Th(a,this.latestValues,this.layout?.layoutBox),a}removeTransform(e){let t=hp();ph(t,e);for(let e=0;e<this.path.length;e++){let n=this.path[e],r;if(th(n.latestValues)){if(n.instance){Em(n.latestValues)&&n.updateSnapshot();let{pageBoxes:e}=this.root;(r=e?.get(n))||(r=hp(),ph(r,n.measurePageBox()),e?.set(n,r))}ug(t,n.latestValues,n.snapshot?.layoutBox,r)}}return th(this.latestValues)&&ug(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e},this.addLayoutListener(),y_(this)}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){let{relativeParent:e}=this;e&&e.resolvedRelativeTargetAt!==L.timestamp&&e.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){let t=this.getLead();this.isProjectionDirty||=t.isProjectionDirty,this.isTransformDirty||=t.isTransformDirty,this.isSharedProjectionDirty||=t.isSharedProjectionDirty;let n=!!this.resumingFrom||this!==t;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:r,layoutId:i}=this.options;if(!this.layout||!(r||i))return;this.resolvedRelativeTargetAt=L.timestamp;let a=this.getClosestProjectingParent();!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&a?.layout?this.createRelativeTarget(a,this.layout.layoutBox,a.layout.layoutBox):this.removeRelativeTarget()),(this.relativeTarget||this.targetDelta)&&(this.target||(this.target=hp(),this.targetWithTransforms=hp()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent?.target?(this.forceRelativeParentToResolveTarget(),function(e,t,n,r){ng(e.x,t.x,n.x,r?.x),ng(e.y,t.y,n.y,r?.y)}(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target,!0):ph(this.target,this.layout.layoutBox),vh(this.target,this.targetDelta)):ph(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&a&&(!a.resumingFrom==!this.resumingFrom||a.options.layoutRoot&&!a.resumingFrom)&&!a.options.layoutScroll&&a.target&&this.animationProgress!==1?this.createRelativeTarget(a,this.target,a.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Em(this.parent.latestValues)||rh(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(e,t,n){this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget=hp(),this.relativeTargetOrigin=hp(),ig(this.relativeTargetOrigin,t,n,this.options.layoutAnchor||void 0),ph(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}prepareFlush(e){e.isProjectionPending&&(e.isProjectionPending=!1,e.isAllPending||e.queueAll(p1)),(e.numPending||e.isAllPending)&&(this.written={})}calcProjection(){let e=this.getLead(),t=!!this.resumingFrom||this!==e;if(!(this.isProjectionDirty||this.parent?.isProjectionDirty||t&&(this.isSharedProjectionDirty||this.isTransformDirty)||this.resolvedRelativeTargetAt===L.timestamp))return;let{layout:n,layoutId:r}=this.options;if(this.isTreeAnimating=!!(this.parent?.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(n||r))return;ph(this.layoutCorrected,this.layout.layoutBox);let i=this.treeScale.x,a=this.treeScale.y;xh(this.layoutCorrected,this.treeScale,this.path,t&&(e.relativeTarget&&!e.relativeParent.resumingFrom?e.relativeParent:!0)),e.layout&&!e.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(e.target=e.layout.layoutBox,e.targetWithTransforms=hp());let{target:o}=e;o?(!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(mh(this.prevProjectionDelta.x,this.projectionDelta.x),mh(this.prevProjectionDelta.y,this.projectionDelta.y)),tg(this.projectionDelta,this.layoutCorrected,o,this.latestValues),this.treeScale.x===i&&this.treeScale.y===a&&bg(this.projectionDelta.x,this.prevProjectionDelta.x)&&bg(this.projectionDelta.y,this.prevProjectionDelta.y)||(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners(`projectionUpdate`,o))):this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender())}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){let t=this.options.visualElement;t?.current&&(t.isProjectionPending=!0,t.requestFlush()),e&&this.getStack()?.scheduleRender(),this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=pp(),this.projectionDelta=pp(),this.projectionDeltaWithTransform=pp()}setAnimationOrigin(e,t=!1,n){let r=this.snapshot,i=r?r.latestValues:{},a={...this.latestValues},o=pp();this.relativeParent?.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let s=hp(),c=r?.source!==this.layout?.source,l=this.getStack(),u=!l||l.members.length<=1,d=c&&!u&&this.options.crossfade!==!1&&!this.path.some(g1);this.animationProgress=0;let f,p=n?.interpolateProjection(e),m=this.layout?.layoutBox,h=m&&[m.x.min,m.x.max,m.y.min,m.y.max].map((t,n)=>{let{translate:r,scale:i,originPoint:a}=e[n<2?`x`:`y`];return(t-a)*(i-1)+r});h?.every(isFinite)||(h=void 0),this.animationEdges=h,this.edgeValues=this.startVelocity=this.impulse=this.relativeVelocity=this.relativeStart=void 0;let g=r?.velocity,_=r?.relativeVelocity||g;if(_?.slice(0,4).some(Boolean)&&this.getClosestProjectingParent()&&(this.relativeStart=_),g&&h){let t=g.slice(0,4).map((e,t)=>e+(c?g[4+(t>>1)]:0));t.some(Boolean)&&(this.startVelocity=p?uh(e.x.translate,e.y.translate,{x:(t[0]+t[1])/2,y:(t[2]+t[3])/2}):t)}this.mixTargetDelta=t=>{let n=t/1e3,r=p?.(n),l=this.edgeValues;for(let t=0;t<2;t++){let r=t?`y`:`x`;l?u1(o[r],e[r],this.layout.layoutBox[r],l[t*2],l[t*2+1]):d1(o[r],e[r],n)}if(r&&(o.x.translate=r.x,o.y.translate=r.y),this.setTargetDelta(o),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent?.layout){ig(s,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0);let e=this.relativeTargetOrigin,t=s;if(function(e,t,n,r){f1(e.x,t.x,n.x,r),f1(e.y,t.y,n.y,r)}(this.relativeTarget,e,t,n),this.isSpringLayout){let e=this.relativeTarget,t=this.impulse||0,n=this.relativeStart,r=R.now(),i=(r-this.relativeTime)/1e3;this.relativeTime=r;let a=this.relativeVelocity||=[0,0,0,0];for(let r=0;r<4;r++){let o=r<2?`x`:`y`,s=r&1?`max`:`min`;n&&(e[o][s]+=n[r]*t),f&&i>0&&(a[r]=(e[o][s]-f[o][s])/i)}}f&&function(e,t){return gg(e.x,t.x)&&gg(e.y,t.y)}(this.relativeTarget,f)&&(this.isProjectionDirty=!1),f||=hp(),ph(f,this.relativeTarget)}c&&(this.animationValues=a,function(e,t,n,r,i,a){i?(e.opacity=ti(0,n.opacity??1,sh(r)),e.opacityExit=ti(t.opacity??1,0,ch(r))):a&&(e.opacity=ti(t.opacity??1,n.opacity??1,r));for(let i=0;i<Cm.length;i++){let a=Cm[i],o=oh(t,a),s=oh(n,a);(o!==void 0||s!==void 0)&&(o||=0,s||=0,o===0||s===0||ah(o)===ah(s)?(e[a]=Math.max(ti(wm(o),wm(s),r),0),(sr.test(s)||sr.test(o))&&(e[a]+=`%`)):e[a]=s)}for(let i=0;i<eh.length;i++){let a=eh[i];(t[a]||n[a])&&(e[a]=ti(t[a]||0,n[a]||0,r))}}(a,i,this.latestValues,n,d,u)),r?.rotate!==void 0&&(this.animationValues||=a,this.animationValues.pathRotation=r.rotate),this.animationValues&&this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners(`animationStart`);let t=this.isSpringLayout=e.type===`spring`,{transition:n}=this.options;this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.resumingFrom&&(this.resumingFrom.edgeValues=void 0),this.pendingAnimation&&ln(this.pendingAnimation),this.pendingAnimation=z.update(()=>{i_.hasAnimatedSinceResize=!0,this.motionValue||=hd(0),this.motionValue.jump(0,!1);let r=this.startVelocity;this.startVelocity=void 0;let i=e,a=0;if(t){if(e.mass===`auto`){let t=this.layout?.layoutBox;i=dh(e,t&&Math.sqrt(Eh(t.x)*Eh(t.y)))}let t=this.relativeStart;if((r||t)&&!e.repeat){if(typeof r==`number`)a=r;else{let e=r&&this.animationEdges;i={...i,type:n=>{let i=[n.velocity,...r||[]].map((t,r)=>nn({...n,keyframes:r?[e[r-1],0]:n.keyframes,velocity:t})),a=i.length;t&&i.push(nn({...n,keyframes:[0,0],velocity:1e3,restDelta:.5,restSpeed:5}));let o=0,s=[],c={calculatedDuration:null,next:t=>{o=t;let n=i[0].next(t),r=n.done;for(let e=1;e<i.length;e++){let{value:n,done:o}=i[e].next(t);e<a?s[e-1]=n:this.impulse=n/1e3,r&&=o}return e&&(this.edgeValues=s),n.done=r,n}};return c.calculatedDuration=rt(c),c.next(0),this.edgeVelocity=e=>i[e+1].velocity(o),c}}}}}this.motionValue.run(tf(function(e){m1||(m1=new Map,z.update(h1,!1,!0));let t=m1.get(e);return t||m1.set(e,t={}),t}(n),``,this.motionValue,[0,1e3],{...i,velocity:a,isSync:!0,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}})),this.currentAnimation=this.motionValue.animation,function(e,t){let n=globalThis.__MOTION_INSPECT__;if(n)try{n({...Ei(`layout-animation-start`,e),node:t})}catch{}}(this.currentAnimation,this),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0),this.getStack()?.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=this.edgeValues=this.edgeVelocity=this.impulse=void 0,this.notifyListeners(`animationComplete`)}finishAnimation(){this.currentAnimation&&(this.edgeValues=this.impulse=void 0,this.mixTargetDelta?.(1e3),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,layout:n,latestValues:r}=e,{target:i}=e;if(t&&i&&n){if(this!==e&&this.layout&&y1(this.options.animationType,this.layout.layoutBox,n.layoutBox)){let{layoutBox:e}=this.layout,t=i;i=this.target||hp(),v1(i.x,t.x,e.x),v1(i.y,t.y,e.y)}ph(t,i),Th(t,r),tg(this.projectionDeltaWithTransform,this.layoutCorrected,t,r)}}registerSharedNode(e,t){this.sharedNodes.has(e)||(this.sharedNodes.set(e,new xg),this.stacksChanged++),this.sharedNodes.get(e).add(t);let n=t.options.initialPromotionConfig;t.promote({transition:n?.transition,preserveFollowOpacity:n?.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return!e||e.lead===this}getLead(){return this.getStack()?.lead||this}getPrevLead(){return this.getStack()?.prevLead}getStack(){let{layoutId:e}=this.options;if(!e)return;let{root:t}=this,n=t.stacksChanged+`:`+e;return this.stackFor!==n&&(this.stack=t.sharedNodes.get(e),this.stackFor=n),this.stack}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){this.getStack()?.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){return this.getStack()?.relegate(this)||!1}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let{latestValues:t}=e;if(!nh(t))return;let n={};[`z`,`skew`,`skewZ`,...eh].forEach(r=>{t[r]&&(n[r]=t[r],e.setStaticValue(r,0),this.animationValues&&(this.animationValues[r]=0))}),e.render();for(let t in n)e.setStaticValue(t,n[t]),this.animationValues&&(this.animationValues[t]=n[t]);e.scheduleRender()}applyProjectionStyles(e,t){if(!this.instance||this.isSVG)return;let{written:n}=this,r=(t,r)=>{n[t]!==r&&(e[t]=n[t]=r)},i=this.getLead(),a=e=>{(e||this.wroteLayer)&&!t?.willChange&&!this.latestValues.willChange&&(this.wroteLayer=e,r(`willChange`,e?`transform`:``))};if(!this.isVisible&&i!==this){r(`visibility`,`hidden`),a();return}let o=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,r(`visibility`,``),r(`opacity`,``),r(`pointerEvents`,Sm(t?.pointerEvents)||``),e.transform=o?o(this.latestValues,``):`none`,a();return}if(!this.projectionDelta||!this.layout||!i.target){(this.options.layoutId||this.needsShow)&&(this.needsShow=!1,r(`visibility`,``),r(`opacity`,this.latestValues.opacity===void 0?1:this.latestValues.opacity),r(`pointerEvents`,Sm(t?.pointerEvents)||``)),this.hasProjected&&!th(this.latestValues)&&(e.transform=o?o({},``):`none`,this.hasProjected=!1),a();return}r(`visibility`,``);let s=i.animationValues||i.latestValues,c=function(e,t,n){let r=``,i=e.x.translate/t.x,a=e.y.translate/t.y,o=n?.z||0;o?r=`translate3d(${i}px, ${a}px, ${o}px) `:(i||a)&&(r=`translate(${i}px, ${a}px) `);let s=``;if(n){let{transformPerspective:e}=n;e&&(r=`perspective(${e}px) ${r}`);for(let e=0;e<eh.length;e++){let t=eh[e],r=n[t];r&&(s+=`${t}(${r}deg) `),!e&&n.pathRotation&&(s+=`rotate(${n.pathRotation}deg) `)}}if(s){(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),r+=s;let n=e.x.scale*t.x,i=e.y.scale*t.y;(n!==1||i!==1)&&(r+=`scale(${n}, ${i})`)}else e.x.scale!==1||e.y.scale!==1?r+=`scale(${e.x.scale}, ${e.y.scale})`:r||t.x===1&&t.y===1||(r=`scale(1, 1)`);return r||`none`}(i!==this||Em(this.latestValues)||rh(this.latestValues)?(this.applyTransformsToTarget(),this.projectionDeltaWithTransform):this.projectionDelta,this.treeScale,s);a(c!==`none`&&this.hasLayer),o&&(c=o(s,c)),e.transform=c;let{x:l,y:u}=this.projectionDelta;r(`transformOrigin`,`${l.origin*100}% ${u.origin*100}% 0`),r(`opacity`,i.animationValues?i===this?s.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:s.opacityExit:i===this?s.opacity===void 0?``:s.opacity:s.opacityExit===void 0?0:s.opacityExit);for(let t in xm){if(s[t]===void 0)continue;let{correct:n,applyTo:r,isCSSVariable:a}=xm[t],o=c===`none`?s[t]:n(s[t],i);if(r){let t=r.length;for(let n=0;n<t;n++)e[r[n]]=o}else a?e.setProperty(t,o):e[t]=o}this.options.layoutId&&r(`pointerEvents`,i===this?Sm(t?.pointerEvents)||``:`none`)}clearSnapshot(){this.resumeFrom=this.snapshot=this.dragSnapshot=this.dragAncestor=void 0}resetTree(){this.root.nodes.forEach(e=>e.currentAnimation?.stop()),this.root.nodes.forEach(T_),this.root.sharedNodes.clear(),this.root.stacksChanged++}}}function y_(e,t){let{options:n}=e;!e.inTree&&(t||n.layout||n.layoutId||n.alwaysMeasureLayout||!e.parent||n.visualElement?.getProps().onBeforeLayoutMeasure)&&(e.inTree=!0,e.parent&&y_(e.parent,!0),e.instance&&(e.root.nodes.add(e),t&&e.root.isUpdating&&e.resetSkewAndRotation()))}function b_(e){e.updateLayout(),function(e){let{snapshot:t,dragAncestor:n}=e,r=n?.isAnimationBlocked&&n.layout;if(!t||!r||e.resumeFrom||e.isAnimationBlocked)return;let i=n.dragSnapshot;t_(e=>Sh(t.layoutBox[e],r.layoutBox[e].min-i.layoutBox[e].min))}(e)}function x_(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners(`didUpdate`)){let{layoutBox:n,measuredBox:r}=e.layout,{animationType:i}=e.options,a=t.source!==e.layout.source,o=(r,a)=>{if(i===`size`)t_(e=>{let t=Eh(r[e]);r[e].min=a[e].min,r[e].max=r[e].min+t});else if(i===`x`||i===`y`){let e=i===`x`?`y`:`x`;fh(r[e],a[e])}else y1(i,t.layoutBox,n)&&t_(t=>{let n=Eh(a[t]);r[t].max=r[t].min+n,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[t].max=e.relativeTarget[t].min+n)})},s=a?t.measuredBox:t.layoutBox;o(s,n);let c=pp();tg(c,n,t.layoutBox);let l=pp();tg(l,a?e.applyTransform(r,!0):n,s);let u=!hg(c),d=!1,f=e.getClosestProjectingParent();if((!a||f?.options.layoutRoot&&e.resumeFrom?.path.includes(f))&&f&&!f.resumeFrom){let{snapshot:r,layout:i}=f;if(r&&i){let s=e.options.layoutAnchor||void 0,c=hp();ig(c,a?e.resumeFrom.applyTransform(t.layoutBox,!0,void 0,!0,f.depth+1):t.layoutBox,r.layoutBox,s);let l=hp();ig(l,n,i.layoutBox,s),a&&o(c,l),vg(c,l)||(d=!0),f.options.layoutRoot&&(e.relativeTarget=l,e.relativeTargetOrigin=c,e.relativeParent=f)}}e.notifyListeners(`didUpdate`,{layout:n,snapshot:t,delta:l,layoutDelta:c,hasLayoutChanged:u,hasRelativeLayoutChanged:d})}else e.isLead()&&e.options.onExitComplete?.();e.options.transition=void 0}function S_(e){e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty),e.isTransformDirty||=e.parent.isTransformDirty)}function C_(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function w_(e){e.clearSnapshot()}function T_(e){e.clearMeasurements()}function E_(e){e.isLayoutDirty=!0,e.updateLayout()}function e1(e){e.isLayoutDirty=!1}function t1(e){e.shouldResetTransform=!0,h_(e),(typeof e.latestValues.x==`string`||typeof e.latestValues.y==`string`)&&(e.isLayoutDirty=!0),e.updateScroll(`snapshot`)}function n1(e){e.isAnimationBlocked&&e.layout&&(e.path.forEach(t1),h_(e),e.dragSnapshot=e.measure())}function r1(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.dragSnapshot||e.layout,e.isLayoutDirty=!0)}function i1(e){e.relativeTarget&&e.relativeParent?.isLayoutDirty&&(e.currentAnimation?e.isLayoutDirty=!0:(e.targetDelta=void 0,e.removeRelativeTarget()))}function a1(e){let{visualElement:t}=e.options;t?.getProps().onBeforeLayoutMeasure&&t.notify(`BeforeLayoutMeasure`),e.resetTransform()}function o1(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function s1(e){e.resolveTargetDelta()}function c1(e){e.calcProjection()}function l1(e){e.resetSkewAndRotation()}function u1(e,t,n,r,i){let a=n.max-n.min,o=a?Math.max(0,(a+i-r)/a):1,s=e.originPoint=t.originPoint;e.origin=t.origin,e.scale=o,e.translate=n.min+r-(s+(n.min-s)*o)}function d1(e,t,n){e.translate=ti(t.translate,0,n),e.scale=ti(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function f1(e,t,n,r){e.min=ti(t.min,n.min,r),e.max=ti(t.max,n.max,r)}var p1=e=>xc.has(e)||!!xm[e]||/^(transform|origin|opacity|visibility|pointerEvents)/.test(e),m1;function h1(){let e=m1;m1=void 0,e.forEach(e=>e.animation?.start())}function g1(e){return e.animationValues?.opacityExit!==void 0}var _1={duration:.45,ease:[.4,0,.1,1]};function v1(e,t,n){e.max=Eh(n)+(e.min=t.min)}function y1(e,t,n){return e===`position`||e===`preserve-aspect`&&!function(e,t,n){return Math.abs(e-t)<=n}(yg(t),yg(n),.2)}function b1(e){return e!==e.root&&e.scroll?.wasRoot}function x1(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}var S1=v_({attachResizeListener:(e,t)=>x1(e,`resize`,t),measureScroll:()=>{let e={x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0},{body:t}=document,n=t&&getComputedStyle(t);if(n?.position===`fixed`){let{left:r,top:i}=t.getBoundingClientRect();e.x||=Math.max(0,parseFloat(n.marginLeft)-r),e.y||=Math.max(0,parseFloat(n.marginTop)-i)}return e},checkIsScrollRoot:()=>!0}),C1={current:void 0},w1=v_({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!C1.current){let e=new S1({});e.mount(window),e.setOptions({layoutScroll:!0}),C1.current=e}return C1.current},resetTransform:(e,t)=>{e.style.transform=t===void 0?`none`:t},checkIsScrollRoot:e=>window.getComputedStyle(e).position===`fixed`}),T1={current:null},E1={current:!1},e0=typeof window<`u`;function t0(){if(E1.current=!0,e0){if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>T1.current=e.matches;e.addEventListener(`change`,t),t()}else T1.current=!1}}var n0=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1;function r0(e){return{point:{x:e.pageX,y:e.pageY}}}var i0=e=>t=>n0(t)&&e(t,r0(t));function a0(e,t,n,r){return x1(e,t,i0(n),r)}var o0=new Set([`auto`,`scroll`]),s0=class{constructor(e,t,{transformPagePoint:n,contextWindow:r,dragSnapToOrigin:i=!1,distanceThreshold:a=3,element:o,immediate:s}={}){if(this.handlers={},this.scrollPositions=new Map,this.isOtherPointer=({pointerId:e})=>this.pointerId!=null&&e!=null&&e!==this.pointerId,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.hasPendingMove=!1,this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=l0(this.lastRawMoveEventInfo,this.transformPagePoint));let e=d0(this.lastMoveEventInfo,this.history),t=!!this.startEvent,{point:n,offset:r}=e;if(!t&&!(Math.sqrt(r.x**2+r.y**2)>=this.distanceThreshold))return;this.history.push({...n,timestamp:R.now()});let{onStart:i,onMove:a}=this.handlers;t||(i?.(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),a?.(this.lastMoveEvent,e)},this.handlePointerMove=(e,t,n)=>{this.isOtherPointer(e)||(n&&e.preventDefault(),this.handleScroll(window),this.lastMoveEvent=e,this.lastRawMoveEventInfo=t,this.lastMoveEventInfo=l0(t,this.transformPagePoint),this.hasPendingMove=!0,z.update(this.updatePoint,!0))},this.handlePointerUp=(e,t)=>{if(this.isOtherPointer(e))return;this.hasPendingMove&&this.updatePoint(),this.end();let{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&i?.(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=d0(e.type===`pointercancel`?this.lastMoveEventInfo:l0(t,this.transformPagePoint),this.history);this.startEvent&&n?.(e,a),r?.(e,a)},!n0(e))return;this.pointerId=e.pointerId,this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.distanceThreshold=s?0:a;let c=r||window,l=r0(e),u=l0(l,this.transformPagePoint),{point:d}=u;this.history=[{...d,timestamp:R.now()}];let{onSessionStart:f}=t;if(f&&f(e,d0(u,this.history)),o){let e=o.parentElement;for(;e;){let t=getComputedStyle(e);(o0.has(t.overflowX)||o0.has(t.overflowY))&&this.scrollPositions.set(e,c0(e)),e=e.parentElement}this.scrollPositions.set(window,c0(window)),this.removeScrollListeners=te(x1(window,`scroll`,e=>this.handleScroll(e.target),{capture:!0}),x1(window,`scroll`,()=>this.handleScroll(window),{}))}let p=e.pointerType===`mouse`&&this.scrollPositions.size>1,m={passive:!p,capture:!0};this.removeListeners=te(a0(c,`pointermove`,(e,t)=>this.handlePointerMove(e,t,p),m),a0(c,`pointerup`,this.handlePointerUp,m),a0(c,`pointercancel`,this.handlePointerUp,m)),s&&(this.handlePointerMove(e,l),this.updatePoint())}handleScroll(e){let t=this.scrollPositions.get(e);if(!t)return;let n=e===window,r=c0(e),i={x:r.x-t.x,y:r.y-t.y};(i.x!==0||i.y!==0)&&(n?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(e,r),z.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners?.(),this.removeScrollListeners?.(),this.scrollPositions.clear(),ln(this.updatePoint)}},c0=e=>e===window?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop};function l0(e,t){return t?{point:t(e.point)}:e}function u0(e,t){return{x:e.x-t.x,y:e.y-t.y}}function d0({point:e},t){return{point:e,delta:u0(e,f0(t)),offset:u0(e,t[0]),velocity:function(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r,i=f0(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>ie(t)));)n--;r===e[0]&&e.length>2&&i.timestamp-r.timestamp>ie(t)*2&&(r=e[1]);let a=ae(i.timestamp-r.timestamp);if(a===0)return{x:0,y:0};let o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}(t,.1)}}function f0(e){return e[e.length-1]}var p0=new Set([`INPUT`,`SELECT`,`TEXTAREA`]),m0=new WeakMap,h0={x:!1,y:!1};function g0(){return h0.x||h0.y}function _0(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?ti(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?ti(n,e,r.max):Math.min(e,n)),e}function v0(e,t){let n={};return e!==void 0&&(n.min=e),t!==void 0&&(n.max=t),n}function y0(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}var W=.35;function b0(e=W){return e===!1?e=0:e===!0&&(e=W),{x:x0(e,`left`,`right`),y:x0(e,`top`,`bottom`)}}function x0(e,t,n){return{min:S0(e,t),max:S0(e,n)}}function S0(e,t){return typeof e==`number`?e:e[t]||0}function C0(e){let t=``;for(let n of e.path){n.scroll=void 0,n.updateScroll();let{scroll:r}=n;n!==e.root&&r&&(t+=r.offset.x+`,`+r.offset.y+`,`)}return t}var w0=class{constructor(e,t,n=()=>e.getProps()){this.releaseAxis=t,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.elastic=hp(),this.press=e=>{let t=this.visualElement.current,{drag:n,dragListener:r=!0}=this.getProps(),i=e.target,a=i!==t&&(p0.has(i.tagName)||i.isContentEditable===!0);n&&r&&!a&&this.start(e)},this.visualElement=e,this.readProps=n}start(e,t={}){if(this.visualElement.presenceContext?.isPresent===!1)return;let n=e=>{t.snapToCursor&&this.snapToCursor(e),this.stopAnimation()},r=(e,t)=>{let{drag:n,dragConstraints:r,dragPropagation:i,onDragStart:a}=this.getProps();if(n&&!i&&(this.openDragLock?.(),this.openDragLock=function(e){return e===`x`||e===`y`?h0[e]?null:(h0[e]=!0,()=>{h0[e]=!1}):h0.x||h0.y?null:(h0.x=h0.y=!0,()=>{h0.x=h0.y=!1})}(n),!this.openDragLock))return;this.latestPointerEvent=e,this.latestPanInfo=t,this.isDragging=!0,this.currentDirection=null;let{projection:o}=this.visualElement;o?.isMeasureOnly&&(C0(o),o.updateLayout()),this.resolveConstraints(),o&&(o.isAnimationBlocked=!0,o.target=void 0),t_(e=>{let t=this.getAxisMotionValue(e).get()||0;if(gn(t)&&(t=rf(t,this.visualElement.current)||0),B.test(t))t=parseFloat(t);else if(sr.test(t)){let n=o?.layout?.layoutBox[e];n&&(t=Eh(n)*(parseFloat(t)/100))}this.originPoint[e]=t}),this.point=typeof r==`function`&&r(this),a&&z.update(()=>a(e,t),!1,!0),mf(this.visualElement,`transform`),this.visualElement.animationState?.setActive(`whileDrag`,!0)},i=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t;let{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openDragLock)return;let{offset:o}=t;if(r&&this.currentDirection===null){if(this.currentDirection=tv(o),this.currentDirection===null)return;i&&i(this.currentDirection)}this.updateAxis(`x`,o),this.updateAxis(`y`,o),this.point&&this.point.move(),this.visualElement.render(),a&&z.update(()=>a(e,t),!1,!0)},a=(e,t)=>{this.stop(e,t),this.latestPointerEvent=this.latestPanInfo=null},o=()=>{let{dragSnapToOrigin:e}=this.getProps();(e||this.constraints||this.point)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:s}=this.getProps();this.panSession&&this.stop(),this.panSession=new s0(e,{onSessionStart:n,onStart:r,onMove:i,onSessionEnd:a,resumeAnimation:o},{...t,transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:s,contextWindow:this.visualElement.current?.ownerDocument.defaultView,element:this.visualElement.current})}stop(e,t,n){let r=e||this.latestPointerEvent,i=t||this.latestPanInfo,a=this.isDragging;if(this.cancel(),!a||!i||!r)return;let{velocity:o}=i;this.startAnimation(o,n);let{onDragEnd:s}=this.getProps();s&&z.postRender(()=>s(r,i))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession(),!this.getProps().dragPropagation&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t?.setActive(`whileDrag`,!1)}endPanSession(){this.panSession?.end(),this.panSession=void 0}updateAxis(e,t){let{drag:n}=this.readProps();if(!t||!ev(e,n,this.currentDirection))return;let r=this.getAxisMotionValue(e),i=this.originPoint[e]+t[e],a=this.constraints&&this.constraints[e];a&&(i=_0(i,a,this.elastic[e])),this.point?this.point[e]=i:r.set(i)}resolveConstraints(){let{dragConstraints:e,dragElastic:t}=this.getProps();if(T0(e))this.constraints&&this.scroll===C0(this.visualElement.projection)||(this.constraints=this.resolveRefConstraints());else if(e&&typeof e==`object`){let{top:t,left:n,bottom:r,right:i}=e;this.constraints={x:v0(n,i),y:v0(t,r)}}else this.constraints=!1;this.elastic=b0(t)}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!T0(e))return!1;let n=E0(e),{projection:r}=this.visualElement;if(!r||!r.layout)return!1;this.scroll=C0(r);let i=function(e,t,n){let r=mm(e,n),{scroll:i}=t;return i&&(Sh(r.x,i.offset.x),Sh(r.y,i.offset.y)),r}(n,r.root,this.visualElement.getTransformPagePoint()),a=function(e,t){return{x:y0(e.x,t.x),y:y0(e.y,t.y)}}(r.layout.layoutBox,r.removeElementScroll(i));if(t){let e=t(pm(a));e&&(a=fm(e))}return a}startAnimation(e,t){let{drag:n,dragMomentum:r,dragElastic:i,dragTransition:a,dragSnapToOrigin:o,onDragTransitionEnd:s}=this.getProps(),c={bounceStiffness:i?200:1e6,bounceDamping:i?40:1e7,timeConstant:750,restDelta:1,restSpeed:10,...a},l=i=>r&&!(this.point&&o)&&ev(i,t||n,this.currentDirection)?e[i]:0;if(this.point&&!o)return this.point.release({x:l(`x`),y:l(`y`)},c).then(s);let u=this.constraints||{},d=t_(e=>{if(!ev(e,t||n,this.currentDirection))return;let r=u[e]||{};(o===!0||o===e)&&(r={min:0,max:0});let i={type:`inertia`,velocity:l(e),...c,...r},a=this.getAxisMotionValue(e);return mf(this.visualElement,e),this.releaseAxis(e,a,i,this.visualElement)});return Promise.all(d).then(s)}stopAnimation(){t_(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`;return this.readProps()[t]||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor({clientX:e,clientY:t}){let{drag:n}=this.getProps(),r={x:e,y:t},i=this.visualElement.getTransformPagePoint()?.(r)||r,a=this.visualElement.measureViewportBox();t_(e=>{if(!ev(e,n,this.currentDirection))return;let t=this.getAxisMotionValue(e),{min:r,max:o}=a[e];t.set((t.get()||0)+i[e]-ti(r,o,.5))})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!T0(t)||!n||!this.constraints)return;this.stopAnimation();let r=this.constraints,i={x:0,y:0};t_(e=>{let t=this.getAxisMotionValue(e).get();i[e]=function(e,t){let n=.5,r=Eh(e),i=Eh(t);return i>r?n=ne(t.min,t.max-r,e.min):r>i&&(n=ne(e.min,e.max-i,t.min)),O(0,1,n)}({min:t,max:t},r[e])});let{transformTemplate:a}=this.visualElement.getProps();this.visualElement.current.style.transform=a?a({},``):`none`,n.root?.updateScroll(),n.updateLayout(),this.constraints=!1,this.resolveConstraints(),t_(t=>{let n=this.getAxisMotionValue(t);if(!ev(t,e,null)||!n.get())return;let{min:r,max:a}=this.constraints[t];n.set(ti(r,a,i[t]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;m0.set(this.visualElement,this);let e=this.visualElement.current,t=a0(e,`pointerdown`,this.press),n,r=()=>{let{dragConstraints:t}=this.getProps(),r=T0(t)&&E0(t);r&&(this.constraints=this.resolveRefConstraints(),n||=function(e,t,n){if(typeof ResizeObserver>`u`)return M;let r=new Set([e,t]),i=new ResizeObserver(e=>e.forEach(({target:e})=>r.delete(e)||n()));return r.forEach(e=>i.observe(e)),lp(()=>i.disconnect())}(e,r,()=>this.scalePositionWithinConstraints()))},{projection:i}=this.visualElement,a=i.addEventListener(`measure`,r);i.layout||(i.root?.updateScroll(),i.updateLayout()),z.read(r);let o=x1(window,`resize`,()=>this.scalePositionWithinConstraints()),s=i.addEventListener(`didUpdate`,(({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(t_(t=>{if(!ev(t,this.getProps().drag,this.currentDirection))return;let n=this.getAxisMotionValue(t);this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate)}),this.visualElement.render())}));return()=>{o(),t(),a(),s(),n?.()}}getProps(){let e=this.readProps(),{dragElastic:t=W,dragMomentum:n=!0}=e;return{...e,dragElastic:t,dragMomentum:n}}};function T0(e){return!!e&&typeof e==`object`&&(`current`in e||`nodeType`in e)}var E0=e=>`current`in e?e.current:e;function ev(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}var tv=(e,t=10)=>Math.abs(e.y)>t?`y`:Math.abs(e.x)>t?`x`:null,nv=(e,t,n,r)=>t.start(tf(void 0,e,t,0,n,yu,r,!1,!1)),rv=class extends w0{constructor(e,t){super(e,nv,t)}};function iv(e,t){let n=dp(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},lp(()=>r.abort())]}function av(e,t,n={}){t=up(t);let[r,i,a]=iv(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{e.pointerType!==`touch`&&(n?r=!0:s(e))};e.addEventListener(`pointerenter`,n=>{if(n.pointerType===`touch`||g0())return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}var ov=(e,t)=>t?e===t||ov(e,t.parentElement):!1,sv=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]),cv=new WeakSet;function lv(e){return t=>{t.key===`Enter`&&e(t)}}function uv(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var dv=(e,t)=>{let n=!1,r=lv(()=>{n||cv.has(e)||(n=!0,uv(e,`down`))}),i=lv(()=>{n&&(n=!1,uv(e,`up`))});e.addEventListener(`keydown`,r,t),e.addEventListener(`keyup`,i,t),e.addEventListener(`blur`,()=>{e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i),n&&uv(e,`cancel`)},{...t,once:!0})},fv=new WeakSet,pv=100,mv=8,hv=(e,t,n)=>Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)>n,gv=e=>e.preventDefault();function _v(e,t,n={}){t=up(t);let[r,i,a]=iv(e,n),o=new WeakMap,s=e=>{let r=e.currentTarget;if(!function(e){return n0(e)&&!g0()}(e)||fv.has(e))return;n.stopPropagation&&fv.add(e);let{count:a=1,countTimeout:s=.3,hold:c=0,repeat:l}=n,u=R.now(),d=ie(c),f=ie(s),p=o.get(r);p?.expire(hv(p.event,e,pv))?p=void 0:p&&(ln(p.expire),o.delete(r));let m=p?p.count+1:1,h=m>=a,g=h&&(c||l),_=!c,v=0,y;if(cv.add(r),p)y=p.handlers;else{let n=t(r,e);y=typeof n==`function`?{onComplete:n}:n||{}}h&&_&&y.onActive?.();let b=ie(l),x=d||b,S=u+x,C=!0,w=()=>{if(i.signal.aborted)return ln(w);let e=Math.min(1-(S-R.now())/x,1);C&&e<1&&(e=0),C=!1,y.onHold?.(e),e<1||(_?y.onRepeat?.(++v):(_=!0,y.onActive?.()),l?(C=!0,S+=x=b):ln(w))},T={...i,capture:!0},E=(t,n)=>{if(n0(t)){if(window.removeEventListener(`pointerup`,D,T),window.removeEventListener(`pointercancel`,O,T),window.removeEventListener(`pointermove`,k,T),r.removeEventListener(`contextmenu`,gv),ln(w),cv.delete(r),g0()&&(n=!1),n&&!h){let n=R.now(),a=e=>{let s=i.signal.aborted;if(s||e===!0||R.now()-n>f)return ln(a),o.delete(r),s||y.onComplete?.(t,{success:!1}),!0};o.set(r,{count:m,event:e,handlers:y,expire:a}),z.update(a,!0)}else y.onComplete?.(t,{success:n&&_})}},D=e=>{E(e,r===window||r===document||n.useGlobalTarget||ov(r,e.target))},O=e=>{E(e,!1)},k=t=>{n0(t)&&((l||!_)&&hv(e,t,mv)||a>1&&g0())&&O(t)};window.addEventListener(`pointerup`,D,T),window.addEventListener(`pointercancel`,O,T),(g||a>1)&&window.addEventListener(`pointermove`,k,T),g&&(z.update(w,!0),r.addEventListener(`contextmenu`,gv,{...i,passive:!1}))};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,s,i),op(e)&&(e.addEventListener(`focus`,()=>dv(e,i),i),!(sv.has(e.tagName)||e.isContentEditable===!0)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}var vv={};function yv(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function bv(e){return typeof e==`string`||Array.isArray(e)}var xv=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`whilePinch`,`exit`],Sv=[`initial`].concat(xv);function Cv(e){if(yv(e.animate))return!0;for(let t=0;t<Sv.length;t++)if(bv(e[Sv[t]]))return!0;return!1}function wv(e){return!!(Cv(e)||e.variants)}var Tv=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],Ev=class extends vp{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){super(),this.children=new Set,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.features={},this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.scheduleRender=()=>{this.current&&(this.requestFlush(),this.isAllPending=!0)},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.renderNow=()=>this.render();let{latestValues:c,motionValues:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=Cv(t),this.isVariantNode=wv(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let u=this.scrapeMotionValuesFromProps(t,{},this);for(let e in u){let t=u[e];e!==`willChange`&&c[e]!==void 0&&pf(t)&&(l&&t.get()!==l[e]?c[e]=t.get():t.set(c[e]))}}mount(e){let t=this.presenceContext;if(this.hasBeenMounted&&t?.isPresent!==!1&&!t?.keepValuesOnRemount)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];if(this.current=e,ap.set(e,this),this.projection?.instance||this.projection?.mount(e),this.isVariantNode&&!this.isControllingVariants){let e=this;do e=e.props.inherit!==!1&&e.parent;while(e&&!e.isVariantNode);if(e){let{variantChildren:t}=e;t.add(this),this.removeFromVariantTree=()=>t.delete(this)}}this.values.forEach((e,t)=>this.bindValue(t,e)),this.hasBeenMounted&&this.scheduleRender();let{reducedMotionConfig:n}=this;this.shouldReduceMotion=n!==`never`&&(n===`always`||(E1.current||t0(),T1.current)),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection?.unmount(),ln(this.notifyUpdate);for(let e in this.bindings){let t=this.bindings[e];t&&this.stop(t)}this.bindings={},this.shared=void 0,this.numPending=0,this.isAllPending=!1,this.removeFromVariantTree?.(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),(this.enteringChildren||=new Set).add(e)}removeChild(e){this.children.delete(e),this.enteringChildren?.delete(e)}bindValue(e,t){let n=t?.accelerate;if(n?.bind&&Cl.has(e)&&this.current instanceof HTMLElement){this.unbind(e),this.values.set(e,t);let r=t.get();r!==void 0&&(this.latestValues[e]=r),this.bindings[e]={stop:n.bind(this.current,e,n)}}else if(this.isSilent=!0,super.bindValue(e,t),this.isSilent=!1,t&&typeof window<`u`&&window.MotionCheckAppearSync){let n=this.bindings[e];if(n){let{stop:r}=n,i=window.MotionCheckAppearSync(this,e,t);n.stop=()=>{r?.(),i?.()}}}}hasValue(e){return this.values.has(e)}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}queueAll(e){if(!e)for(let e in this.latestValues)this.bindings[e]||this.bindValue(e);super.queueAll(e)}onChange(e){this.props.onUpdate&&z.preRender(this.notifyUpdate),this.projection&&xc.has(e)&&(this.projection.isTransformDirty=!0)}sortNodePosition(e){return!this.current||!e.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in vv){let t=vv[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):hp()}update(e,t){let{transformTemplate:n,onUpdate:r}=this.props;(e.transformTemplate||n)&&this.current&&(this.requestFlush(),this.queueAll()),(e.transformTemplate&&!n||e.onUpdate&&!r)&&ta.get(this.current)?.demote(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<Tv.length;t++){let n=Tv[t],r=e[`on`+n];this.propEventSubscriptions[n]?.(),this.propEventSubscriptions[n]=r?this.on(n,r):void 0}this.prevMotionValues=function(e,t,n){for(let r in t){let i=t[r],a=n[r];if(pf(i))e.addValue(r,i);else if(pf(a))e.addValue(r,hd(i,{owner:e}));else if(a!==i){if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,hd(t===void 0?i:t,{owner:e}))}}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue?.()}getProps(){return this.props}getVariant(e){return this.props.variants?.[e]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getValue(e,t){return this.props.values?.[e]||super.getValue(e,t)}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(A(n)||ee(n))?n=parseFloat(n):typeof n!=`number`&&!wr.test(n)&&wr.test(t)&&(n=vc(e,t)),this.setBaseTarget(e,pf(n)?n.get():n)),pf(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}on(e,t){return(this.events[e]||(this.events[e]=new re)).add(t)}notify(e,...t){this.events[e]?.notify(...t)}scheduleRenderMicrotask(){bm.render(this.renderNow)}},ey=class extends Ev{constructor(e,t){super(e,t),this.KeyframeResolver=Ef}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}queueAll(e){super.queueAll(e),this.props.transformTemplate&&this.queue(wp(this.current,this))}flush(){this.projection?.prepareFlush(this),super.flush(),this.current&&this.projection?.applyProjectionStyles(this.current.style,this.props.style)}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;pf(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}},ty=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function ny(e,{layout:t,layoutId:n}){return xc.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!xm[e]||e===`opacity`)}function ry(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(pf(r[t])||i&&pf(i[t])||ny(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}var iy=class extends ey{constructor(e,t){super(e,t),this.type=`html`,this.bind=em}mount(e){super.mount(e)}readValueFromInstance(e,t){if(xc.has(t))return this.projection?.isProjecting?ic(t):lc(e,t);{let n=function(e){return window.getComputedStyle(e)}(e),r=(mn(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return mm(e,t)}scrapeMotionValuesFromProps(e,t,n){return ry(e,t,n)}};function ay(e,t,n){let r=ry(e,t,n);for(let n in e)if(n!==`children`&&(pf(e[n])||pf(t[n]))){let t=bc.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var oy=class extends ey{constructor(e,t){super(e,t),this.type=`svg`,this.measureInstanceViewportBox=hp,this.bind=cm}getBaseTargetFromProps(e,t){return xc.has(t)?super.getBaseTargetFromProps(e,t)??ic(t):e[t]}getDefaultValue(e){return xc.has(e)?this.latestValues[e]??ic(e):void 0}readValueFromInstance(e,t){return lm(e,t)}scrapeMotionValuesFromProps(e,t,n){return ay(e,t,n)}};function sy(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var cy=[...xv].reverse(),ly={},uy=e=>e?.out===!0?e:e?.out;function dy(){let e={};for(let t of xv)e[t]={isActive:t===`animate`,protectedKeys:ly,needsAnimating:{},prevResolvedValues:ly,out:{}};return e}function fy(e,t,n){od();let r=pf(e)?e:hd(e);return r.run(tf(void 0,``,r,t,n)),r.animation}var py={setProperty(e,t){this[e]=t}};function G(e,t,n,r){let i={},a={style:Object.create(py),attrs:i,tagName:r,ownerSVGElement:r&&null,setAttribute:(e,t)=>i[e.replace(/^stroke-d/,`strokeD`)]=t,removeAttribute:e=>delete i[e]},o={latestValues:t,getProps:()=>n};for(let n in t){let t=e(a,o,n);t.shared||t()}n.transformTemplate&&wp(a,o);for(let e in o.shared)o.shared[e]();return a}var my=(e,t,n)=>(e.tagName===`svg`?n!==`viewBox`:am.includes(n))?Tp(e,t,n):sm(e,t,n),K=!1;function q(e){return!!this[e]}function hy(){if(K)return vv;let e={animation:[`variants`,...xv],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},t={};for(let n in e){let r=e[n];t[n]={isEnabled:e=>r.some(q,e)}}return function(e){vv=e}(t),K=!0,t}function gy(e){let t=hy();for(let n in e)t[n]={...t[n],...e[n]}}var _y=0,vy=class extends ty{constructor(){super(...arguments),this.id=_y++}update(){let{presenceContext:e,animationState:t}=this.node;if(!e||!t)return;this.stop||=e.register?.(this.id,this.node);let{isPresent:n,onExitComplete:r}=e;if(n===!this.exit)return;if(n){if(this.exit===!0){let{initial:e}=this.node.getProps();if(e&&!Array.isArray(e)){let{transition:t,transitionEnd:n,...r}=sf(this.node,e)||{};for(let e in r)this.node.getValue(e)?.jump(r[e])}this.node.blockInitialAnimation=!1,t.reset(),t.animateChanges()}else t.setActive(`exit`,!1);this.exit=void 0;return}let i=this.exit=t.setActive(`exit`,!0);r&&i.then(()=>{this.exit===i&&(this.exit=!0,r(this.id))})}mount(){this.update()}unmount(){this.stop?.(),this.stop=void 0}},yy=!1,by=()=>{yy||(yy=!0,gy({exit:{Feature:vy}}))},xy=v.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function Sy(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function Cy(...e){return t=>{let n=!1,r=e.map(e=>{let r=Sy(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():Sy(e[t],null)}}}}function wy(...e){return v.useCallback(Cy(...e),e)}var J=n(),Ty=e=>{let{width:t,height:n}=e?.getBoundingClientRect()||{};return[t/e?.offsetWidth||1,n/e?.offsetHeight||1]},Ey=e=>{let{left:t,top:n}=e.getBoundingClientRect(),r=e;for(;r=r.parentElement||r.parentNode?.host;){let{scrollLeft:e,scrollTop:i}=r;if(e||i){let[a,o]=Ty(r);t+=e*a,n+=i*o}if(getComputedStyle(r).position===`fixed`)break}let[i,a]=Ty(e.offsetParent);return[t/i,n/a]},e2=class extends v.Component{getSnapshotBeforeUpdate(e){let t=this.props.getElement();if(op(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=op(e)&&e.offsetWidth||0,r=op(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction,a.point=Ey(t)}return null}componentDidUpdate(){}render(){return this.props.children}};function t2({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a,popNode:o}){let s=v.useId(),c=v.useRef(null),l=v.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:u}=v.useContext(xy),d=wy(c,a===!1?void 0:e.props?.ref??e?.ref),f=()=>c.current||o?.current?.current,p=e=>{let{width:t,height:i,top:a,left:o,right:c,bottom:u,direction:d}=l.current,f=d===`rtl`,p=n===`left`?f?`right:${c}`:`left:${o}`:f?`left:${o}`:`right:${c}`,m=r===`bottom`?`bottom:${u}`:`top:${a}`;e?.insertRule(`[data-motion-pop-id="${s}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`)};return v.useInsertionEffect(()=>{let{width:e,height:n}=l.current,r=f();if(t||!r)return;let o=r.hasAttribute(`inert`),c=()=>{o||r.removeAttribute(`inert`)};if(r.setAttribute(`inert`,``),a===!1||!e||!n)return c;r.dataset.motionPopId=s;let d=r.ownerDocument,m=d.createElement(`style`);u&&(m.nonce=u);let h=i??d.head;h.appendChild(m),p(m.sheet);let g=0,_=0;return bm.setup(()=>{let[e,t]=Ey(r);g=l.current.point[0]-e,_=l.current.point[1]-t}),bm.read(()=>{let{sheet:e}=m;if(!e||!g&&!_)return;let t=l.current;t.left+=g,t.right-=g,t.top+=_,t.bottom-=_,e.deleteRule(0),p(e)}),()=>{c(),r.removeAttribute(`data-motion-pop-id`),h.contains(m)&&h.removeChild(m)}},[t]),J.jsx(e2,{isPresent:t,getElement:f,sizeRef:l,pop:a,children:a===!1?e:v.cloneElement(e,{ref:d})})}var n2=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:o,anchorX:s,anchorY:c,root:l})=>{by();let u=b(r2),d=v.useId(),f=v.useRef(),p=v.useRef(n),m=v.useRef(r);x(()=>{p.current=n,m.current=r});let h=!0,g=v.useMemo(()=>(h=!1,{id:d,initial:t,isPresent:n,custom:i,onExitComplete:e=>{u.set(e,!0);for(let e of u.values())if(!e)return;r&&r()},register:(e,t)=>(u.set(e,!1),t&&t.parent?.presenceContext?.id!==d&&(f.current=t),()=>{u.delete(e),!p.current&&!u.size&&m.current?.()})}),[n,u,r]);return a&&h&&(g={...g}),v.useMemo(()=>{u.forEach((e,t)=>u.set(t,!1))},[n]),v.useEffect(()=>{!n&&!u.size&&r&&r()},[n]),e=J.jsx(t2,{pop:o===`popLayout`,isPresent:n,anchorX:s,anchorY:c,root:l,popNode:f,children:e}),J.jsx(S.Provider,{value:g,children:e})};function r2(){return new Map}function i2(e=!0){let t=v.useContext(S);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=v.useId();v.useEffect(()=>{if(e)return i(a)},[e]);let o=v.useCallback(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var a2=e=>e.key||``;function o2(e){let t=[];return v.Children.forEach(e,e=>{v.isValidElement(e)&&t.push(e)}),t}var s2=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:s=`left`,anchorY:c=`top`,root:l})=>{let[u,d]=i2(o),f=v.useMemo(()=>o2(e),[e]),p=o&&!u?[]:f.map(a2),m=v.useRef(!0),h=b(()=>new Map),g=v.useRef(new Set),[_,S]=v.useState(f),[C,w]=v.useState(f);x(()=>{o&&!u&&!C.length&&d?.()},[u,o,C.length,d]);let T=v.useRef();v.useEffect(()=>()=>{let e=T.current;T.current=void 0,e?.()},[C]),x(()=>{m.current=!1;for(let e=0;e<C.length;e++){let t=a2(C[e]);p.includes(t)?(h.delete(t),g.current.delete(t)):h.get(t)!==!0&&h.set(t,!1)}},[C,p.length,p.join(`-`)]);let E=[];if(f!==_){let e=[...f],t=0;for(let n of C){let r=p.indexOf(a2(n));r===-1?(e.splice(t++,0,n),E.push(n)):t=r+E.length+1}return E.every(e=>h.get(a2(e)))?e=f:a===`wait`&&(e=E),w(o2(e)),S(f),null}let{forceRender:D}=v.useContext(y);return J.jsx(J.Fragment,{children:C.map(e=>{let _=a2(e),v=o&&!u?!1:f===C||p.includes(_);return J.jsx(n2,{isPresent:v,initial:!m.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:l,onExitComplete:v?void 0:()=>{if(g.current.has(_))return;if(h.has(_))g.current.add(_),h.set(_,!0);else return;let e=!0;h.forEach(t=>{t||(e=!1)}),e&&(D?.(),S([]),o&&d?.(),T.current=r)},anchorX:s,anchorY:c,children:e},_)})})},c2=v.createContext({strict:!1});function l2({children:e,...t}){let n=v.useContext(xy);t={...n,...t},t.transition=xd(t.transition,n.transition),t.isStatic=b(()=>t.isStatic);let r=v.useMemo(()=>t,[JSON.stringify(t.transition),t.transformPagePoint,t.reducedMotion,t.skipAnimations,t.isValidProp]);return J.jsx(xy.Provider,{value:r,children:e})}var u2=v.createContext({});function d2(e){return Array.isArray(e)?e.join(` `):e}function f2(e,t,n){for(let r in t)!pf(t[r])&&!ny(r,n)&&(e[r]=t[r])}var p2=new Set(`animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.tap.propagate.ignoreStrict.viewport.pinch`.split(`.`));function m2(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||p2.has(e)}function h2(e,t){return e.startsWith(`on`)?!m2(e):t?.(e)??!m2(e)}var g2=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function _2(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(g2.indexOf(e)>-1||/[A-Z]/u.test(e))}function v2(e,t,n,{latestValues:r},i,a=!1,o,s){let c=(o??_2(e)?function(e,t,n,r){let i=v.useMemo(()=>{let{attrs:n,style:i}=G(my,t,e,r);return{...n,style:{...i}}},[t]);if(e.style){let t={};return f2(t,e.style,e),{...i,style:{...t,...i.style}}}return i}:function(e,t){let n={},r=function(e,t){let n=e.style||{},r={};return f2(r,n,e),Object.assign(r,function(e,t){return v.useMemo(()=>({...G(Tp,t,e).style}),[t])}(e,t)),r}(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n})(t,r,i,e),l=function(e,t,n,r){let i={};for(let a in e)a===`values`&&typeof e.values==`object`||pf(e[a])||(a===`fx`?e.fx&&(i.fx=``):(h2(a,r)||n===!0&&m2(a)||!t&&!m2(a)||e.draggable&&a.startsWith(`onDrag`))&&(i[a]=e[a]));return i}(t,typeof e==`string`,a,s),{children:u}=t,d=v.useMemo(()=>pf(u)?u.get():u,[u]);return v.createElement(e,e===v.Fragment?{children:d}:{...l,...c,ref:n,children:d})}function y2({scrapeMotionValuesFromProps:e},t,n,r){let i={};return{latestValues:function(e,t,n,r,i){let a={},o=r(e,{});for(let e in o)a[e]=i[e]=Sm(o[e]);let{initial:s,animate:c}=e,l=Cv(e),u=wv(e);t&&u&&!l&&e.inherit!==!1&&(s===void 0&&(s=t.initial),c===void 0&&(c=t.animate));let d=n?n.initial===!1:!1;d||=s===!1;let f=d?c:s;if(f&&typeof f!=`boolean`&&!yv(f)){let t=Array.isArray(f)?f:[f];for(let n=0;n<t.length;n++){let r=of(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=d?t.length-1:0;t=t[e]}t!==null&&(a[e]=e===`opacity`&&t===0&&!d&&!o.opacity?.001:t)}for(let t in e)a[t]=e[t]}}}return a}(t,n,r,e,i),motionValues:i}}var b2=e=>(t,n)=>{let r=v.useContext(u2),i=v.useContext(S),a=()=>y2(e,t,r,i);return n?a():b(a)},x2=b2({scrapeMotionValuesFromProps:ry}),S2=b2({scrapeMotionValuesFromProps:ay});function C2(e,t,n=(e,t)=>e===t){if(e===t)return!0;let r=e?.constructor;if(!t||r!==t.constructor||r!==Object&&r!==Array)return!1;let i=0;for(let r in t)if(i++,!n(e[r],t[r]))return!1;for(let t in e)i--;return!i}var w2=Symbol.for(`motionComponentSymbol`),T2=v.createContext({});function E2(e,{forwardMotionProps:t=!1,type:n}={},r,i,a){r&&gy(r);let o=n?n===`svg`:_2(e),s=o?S2:x2;function c(n,r){let c,l=t4(n);b(()=>!!C1.current?.sharedNodes.get(l)?.lead&&n.initial)&&(n={...n,initial:!1});let u={...v.useContext(xy),...n,layoutId:l},{isStatic:d,isValidProp:f}=u,p=function(e){let{initial:t,animate:n}=function(e,t){if(Cv(e)){let{initial:t,animate:n}=e;return{initial:t===!1||bv(t)?t:void 0,animate:bv(n)?n:void 0}}return e.inherit===!1?{}:t}(e,v.useContext(u2));return v.useMemo(()=>({initial:t,animate:n}),[d2(t),d2(n)])}(n),m=s(n,d);if(d&&function(e){let[,t]=v.useReducer(e=>e+1,0);v.useEffect(()=>{let n=[],r=()=>queueMicrotask(t),i=(e={})=>{for(let t in e){let i=e[t];pf(i)&&n.push(i.on(`change`,r))}};return i(e),i(e.style),()=>n.forEach(e=>e())})}(n),!d&&typeof window<`u`){let t=a?.(u,p),n=v.useRef(void 0),r=function(e){let{drag:t,layout:n}=hy();return{...t,...n,isEnabled:t?.isEnabled(e)||n?.isEnabled(e)}}(u);p.visualElement=function(e,t,n,r,i,a){let{visualElement:o,project:s}=v.useContext(u2),c=v.useContext(c2),l=v.useContext(S),u=v.useContext(xy),d=u.reducedMotion,f=u.skipAnimations,p=v.useRef(null),m=v.useRef(!1);r||=c.renderer,!p.current&&r&&(p.current=r(e,{visualState:t,parent:o,props:n,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:d,skipAnimations:f,isSVG:a}),m.current&&p.current&&(p.current.manuallyAnimateOnMount=!0));let h=p.current,g=v.useContext(T2);h&&i&&(h.type===`html`||h.type===`svg`)&&(s?.(),i.create(h,n,g)),v.useInsertionEffect(()=>{h&&h.props!==n&&h.update(n,l)});let _=n[hf],y=v.useRef(!!_&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));return x(()=>{m.current&&h&&(h.animationState?.animateChanges(),h.enteringChildren=void 0)},[]),x(()=>{m.current=!0,h&&(window.MotionIsMounted=!0,h.updateFeatures(),h.scheduleRenderMicrotask(),y.current&&h.animationState?.animateChanges())}),v.useEffect(()=>{h&&(y.current||h.animationState?.animateChanges(),y.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(_)}),!1),h.enteringChildren=void 0)}),h}(e,m,u,i,r.ProjectionNode,o),(r.isEnabled||p.visualElement?.projection?.options.layoutId)&&(c=n.current||=t||r.MeasureLayout)}return J.jsxs(u2.Provider,{value:p,children:[c&&p.visualElement?J.jsx(c,{visualElement:p.visualElement,...u}):null,v2(e,n,function(e,t,n){let r=v.useRef(n);v.useInsertionEffect(()=>{r.current=n});let i=v.useRef(null);return v.useCallback(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`){if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n)}else a&&(a.current=n)},[t])}(m,p.visualElement,r),m,d,t,o,f)]})}c.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let l=v.forwardRef(c),u=typeof e==`string`?v.memo(l,e4):l;return u[w2]=e,u}var e4=(e,t)=>!t.layout&&t.layoutId===void 0&&!t.drag&&C2(e,t,C2);function t4({layoutId:e}){let t=v.useContext(y).id;return t&&e!==void 0?t+`-`+e:e}var n4=(e,t)=>t.isSVG??_2(e)?new oy(t):new iy(t,{allowProjection:e!==v.Fragment}),r4={animation:{Feature:class extends ty{constructor(e){super(e),e.animationState||=function(e){let t=t=>Promise.all(t.map(({animation:t,options:n})=>xf(e,t,n))),n=dy(),r=!0,i=!1;function a(a){let{props:o,parent:s,manuallyAnimateOnMount:c}=e,{initial:l}=o,u=r||i,d=[],f=(t=l)=>typeof t!=`boolean`&&sf(e,Array.isArray(t)?t[0]:t,e.presenceContext?.custom)||void 0,p,m={},h=1/0,g=e;do g=g.props.inherit!==!1&&g.parent;while(g&&!g.isControllingVariants);let _=u&&uy(f(l??(g&&g.props.initial))?.transition);if(cy.forEach((t,r)=>{let i=n[t],l=o[t],f=g&&g.props[t],v=l===void 0?bv(f)||f===!1?f:void 0:l,y=bv(v),b=t===a?i.isActive:null,x=y&&l===void 0&&!(u&&c);if(i.protectedKeys=m,!i.isActive&&b===null||!v&&!i.prevProp||yv(v)||typeof v==`boolean`)return;if(b===!1&&(h=r),t===`exit`&&i.isActive&&b!==!0){m={...m,...i.prevResolvedValues};return}let S=function(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!sy(t,e):!1}(i.prevProp,v),C=S||y&&(b&&!x||r>h),w=!1,T=Array.isArray(v)?v:[v],E={},D;if(b!==!1)for(let n of T){let{transition:r,transitionEnd:i,...a}=sf(e,n,cf(e,t))||{};Object.assign(E,a,i),D=uy(r)||D}let{prevResolvedValues:O}=i;i.protectedKeys={...m};for(let t in{...O,...E}){if(t in m)continue;let n=E[t],r=O[t],a=Array.isArray(n)&&Array.isArray(r)?!sy(n,r)||S:n!==r,o;if(a&&n==null)(p||=new Map).has(t)||p.set(t,i.prevOut);else if(a||n!==void 0&&p?.has(t)){C=!0,o=p?.get(t)||_,p?.delete(t)&&(w=!0),i.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)}else i.protectedKeys[t]=!0;i.out[t]=o}if(i.prevProp=v,i.prevResolvedValues=E,i.prevOut=D,i.isActive&&(m={...m,...E}),C&&(!(x&&S)||w))for(let n of T){let r={type:t};if(typeof n==`string`&&u&&c&&s?.enteringChildren){let t=sf(s,n)?.transition?.delayChildren;r.delay=ud(s.enteringChildren,e,t)}d.push({animation:n,options:r})}}),p?.size){let t={},n=f(),r=n?.transition;p.forEach((i,a)=>{i&&(r={...r||e.getDefaultTransition(),[a]:i});let s=e.getValue(a);s&&(s.liveStyle=!0);let c=n&&!Array.isArray(l)?n[a]:void 0,u=e.getBaseTargetFromProps(o,a);t[a]=(c===void 0?u!==void 0&&!pf(u)?u:e.initialValues[a]===void 0?e.baseTarget[a]:void 0:c)??null}),r&&(t.transition=r),d.push({animation:t})}let v=u&&e.blockInitialAnimation||r&&!c&&(o.initial===!1||o.initial===o.animate);return r=i=!1,!v&&d.length?t(d):Promise.resolve()}return{animateVisualElement:xf,setTarget:ff,animateChanges:a,setActive:function(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=a(t);for(let e in n)n[e].protectedKeys=ly;return i},setAnimateFunction:n=>{t=n(e)},getState:()=>n,reset:()=>{n=dy(),i=!0}}}(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();yv(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){this.node.getProps().animate!==this.node.prevProps?.animate&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}},exit:{Feature:vy}},i4=class extends ty{constructor(e){super(e),this.removeGroupControls=M,this.removeListeners=M,this.controls=new rv(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||M;let{current:t}=this.node}update(){let{dragControls:e,drag:t}=this.node.getProps(),{dragControls:n,drag:r}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls))),r&&!t&&this.controls.stop(void 0,void 0,r)}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}},a4=e=>(t,n)=>{e&&z.update(()=>e(t,n),!1,!0)},o4={pan:{Feature:class extends ty{onPointerDown(e){this.session=new s0(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:this.node.current?.ownerDocument.defaultView})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:a4(e),onStart:a4(t),onMove:a4(n),onEnd:(e,t)=>{delete this.session,r&&z.postRender(()=>r(e,t))}}}mount(){this.removePointerDownListener=a0(this.node.current,`pointerdown`,e=>this.onPointerDown(e))}update(){this.session?.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session?.end()}}},drag:{Feature:i4}};function s4(e,t,n,r,i){let{props:a}=e,o=`while`+n;!i&&e.animationState&&a[o]&&e.animationState.setActive(o,r===`Start`);let s=a[`on`+n+r];s&&z.postRender(()=>s(t,r0(t)))}var c4=class extends ty{mount(){let{current:e}=this.node;e&&(this.unmount=av(e,(e,t)=>(s4(this.node,t,`Hover`,`Start`),e=>s4(this.node,e,`Hover`,`End`))))}unmount(){}},l4=class extends ty{onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}e&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=te(x1(this.node.current,`focus`,()=>this.onFocus()),x1(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function u4(e,t,n,r){e.current instanceof HTMLButtonElement&&e.current.disabled||s4(e,t,`Tap`,n,r)}var d4=class extends ty{constructor(){super(...arguments),this.options={}}mount(){let{current:e}=this.node;e&&(this.update(),this.unmount=_v(e,(e,t)=>(u4(this.node,t,`Start`),{onComplete:(e,{success:t})=>u4(this.node,e,t?``:`Cancel`),onRepeat:()=>u4(this.node,t,``,!0)}),this.options))}update(){let{options:e,node:t}=this,{globalTapTarget:n,propagate:r,tap:i}=t.props;for(let t in e)delete e[t];Object.assign(e,i,{useGlobalTarget:n,stopPropagation:r?.tap===!1})}unmount(){}},f4=new WeakMap;function p4({root:e,...t}){let n=e||document,r=f4.get(n);r||f4.set(n,r={});let i=JSON.stringify(t);if(!r[i]){let n=new WeakMap;r[i]={handlers:n,observer:new IntersectionObserver(e=>{for(let t=0;t<e.length;t++){let r=e[t],i=n.get(r.target);typeof i==`function`?i(r):i?.forEach(e=>e(r))}},{root:e,...t})}}return r[i]}function m4({observer:e,handlers:t},n,r){let i=t.get(n);i?(e.unobserve(n),typeof i==`function`?t.set(n,new Set([i,r])):i.add(r)):t.set(n,r),e.observe(n)}function h4({observer:e,handlers:t},n,r){let i=t.get(n);if(i){if(typeof i==`function`){if(i!==r)return}else if(!i.delete(r)||i.size)return;t.delete(n),e.unobserve(n)}}function g4(e,t,n){let r=p4(t);return m4(r,e,n),()=>h4(r,e,n)}var _4={some:0,all:1};function v4({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var y4={inView:{Feature:class extends ty{startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e;if(i&&this.hasEnteredView)return;let a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:_4[r]},o=e=>{let{isIntersecting:t}=e;if(!this.isInView==!t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0,i&&this.stopObserver?.()),this.node.animationState?.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps();(t?n:r)?.(e)};this.stopObserver=g4(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(v4(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}}},tap:{Feature:d4},focus:{Feature:l4},hover:{Feature:c4}},b4=!1,x4=({layout:e,layoutDependency:t,layoutAnchor:n})=>({layout:e,layoutDependency:t,layoutAnchor:n,animationType:typeof e==`string`?e:`both`}),S4=(e,t)=>{let{snapshot:n}=e,r=e.getStack();r?.remove(e);let i=r?.lead;if(r?.prevLead===e&&i.resumeFrom===e&&(i.resumeFrom=i.currentAnimation=e.resumingFrom=void 0),e.options.layoutId=t,!t)e.needsShow=!0;else return e.root.registerSharedNode(t,e),()=>{let{resumeFrom:t}=e;t?.isPresent!==!1&&e.getStack().members.includes(t)&&(t.hide(),e.resumeFrom=void 0,e.snapshot=n)}},C4=({projection:e})=>e?.isMeasureOnly?void 0:e,w4=class extends v.Component{componentDidMount(){this.attach()}attach(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,i=C4(e);i_.hasEverUpdated=!0,i&&i!==this.node&&(this.node=i,t.group?.add(i),r&&n?.register?.(i),b4&&i.root.didUpdate(),i.options.layoutId!==r&&S4(i,r)?.(),i.addEventListener(`animationComplete`,()=>this.safeToRemove()),i.setOptions({...x4(this.props),onExitComplete:()=>this.safeToRemove()}))}getSnapshotBeforeUpdate(e){let{layoutDependency:t,layoutId:n,drag:r,isPresent:i}=this.props;this.attach();let a=this.node;return a&&(a.isPresent=i,this.takeOver=e.layoutId===n?void 0:(a.willUpdate(),S4(a,n)),a.setOptions(x4(this.props)),b4=!0,r||e.layoutDependency!==t||t===void 0||e.isPresent!==i?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||z.postRender(()=>{a.getStack()?.members.length||this.safeToRemove()}))),null}componentDidUpdate(){let e=this.node;e&&(this.takeOver?.(),e.root.didUpdate(),bm.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{layoutGroup:e,switchLayoutGroup:t}=this.props,n=this.node;b4=!0,n&&(n.scheduleCheckAfterUnmount(),e.group?.remove(n),t?.deregister?.(n),this.node=void 0)}safeToRemove(){this.props.safeToRemove?.()}render(){return null}},Y=function(e,t,n){if(typeof Proxy>`u`)return E2;let r=new Map,i=(r,i)=>E2(r,i,e,t,n);return new Proxy(i,{get:(e,t)=>t===`create`?i:(r.has(t)||r.set(t,i(t)),r.get(t))})}(Object.assign({},r4,y4,o4,{layout:{ProjectionNode:w1,MeasureLayout:function(e){let[t,n]=i2(),r=v.useContext(y);return J.jsx(w4,{...e,layoutGroup:r,switchLayoutGroup:v.useContext(T2),isPresent:t,safeToRemove:n})},Lifecycle:w4}}),n4);function X(e){return typeof e==`object`&&!Array.isArray(e)}function T4(e,t,n,r){return e==null?[]:typeof e==`string`&&X(t)?dp(e,n,r):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>e!=null):[e]}function E4(e,t,n){return e*(t+1)+n*t}function e3(e,t){if(t.has(e))return t.get(e);let[,n,r]=e.match(/^(.+?)([+-][\d.]+)$/)||[];return t.has(n)?Math.max(0,t.get(n)+parseFloat(r)):void 0}function t3(e,t,n,r,i,a){let o=n3.get(e);if(o===void 0){o=-1/0;for(let{at:t}of e)t>o&&(o=t)}o>i&&function(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(D(e,i),r--)}}(e,i,a);for(let s=0;s<t.length;s++){let c=ti(i,a,r[s]);c>o&&(o=c),e.push({value:t[s],at:c,easing:be(n,s)})}n3.set(e,o)}var n3=new WeakMap;function r3(e,t,n=0){let r=t+1+t*n;for(let t=0;t<e.length;t++)e[t]=e[t]/r}function i3(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var a3=`easeInOut`,o3=20;function s3(e,{defaultTransition:t={},...n}={},r,i,a){let o=t.duration||.3,s=new Map,c=new Map,l={},u=new Map,d=0,f=0,p=0,m=(e,n)=>{let a=n,s=e=>typeof e==`number`?n+e:function(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:t.startsWith(`<`)?Math.max(0,n+parseFloat(t.slice(1))):e3(t,r)??e}(f,e,d,u);for(let n=0;n<e.length;n++){let h=e[n];if(typeof h==`string`){u.set(h,f);continue}if(!Array.isArray(h)){let e=h.at===void 0?f:s(h.at);`sequence`in h?(d=f=e,f=m(h.sequence,e),d=e,a=Math.max(a,f)):u.set(h.name,e);continue}let[g,_,v={}]=h;v.at!==void 0&&(f=s(v.at));let y=0,b=(e,n,r,a=0,s=0)=>{let c=u3(e),{delay:l=0,times:u=gi(c),type:d=t.type||`keyframes`,repeat:m,repeatType:h,repeatDelay:g=0,..._}=n,{ease:v=t.ease||`easeOut`,duration:b}=n;r.mixer||=n.mixer;let x=typeof l==`function`?l(a,s):l,S=c.length,C=cd(d)?d:i?.[d||`keyframes`];if(S<=2&&C){let e=100;if(S===2&&p3(c)){let t=c[1]-c[0];e=Math.abs(t)}let n={...t,..._};b!==void 0&&(n.duration=ie(b));let r=it(n,e,C);v=r.ease,b=r.duration}b??=o;let w=f+x;u.length===1&&u[0]===0&&(u[1]=1);let T=u.length-c.length;if(T>0&&ep(u,T),c.length===1&&c.unshift(null),m&&m<o3){let e=b>0?g/b:0;b=E4(b,m,g);let t=[...c],n=[...u];v=Array.isArray(v)?[...v]:[v];let r=[...v],i=h===`reverse`||h===`mirror`,a=t,o=r;i&&(a=[...t].reverse(),h===`reverse`&&(o=[...r].reverse().map(e=>typeof e==`function`?ue(e):e)));for(let s=0;s<m;s++){let l=i&&s%2==0,d=l?a:t,f=l?o:r,p=(s+1)*(1+e);e>0&&(c.push(c[c.length-1]),u.push(p),v.push(`linear`)),c.push(...d);for(let e=0;e<d.length;e++)u.push(n[e]+p),v.push(e===0?`linear`:be(f,e-1))}r3(u,m,e)}let E=w+b;t3(r,c,v,u,w,E),y=Math.max(x+b,y),p=Math.max(E,p)};if(pf(g)){let e=c3(g,c);b(_,v,l3(`default`,e))}else{let e=T4(g,_,r,l),t=e.length;for(let n=0;n<t;n++){_=_,v=v;let r=c3(e[n],c);for(let e in _)b(_[e],d3(v,e),l3(e,r),n,t)}}d=f,f+=y,a=Math.max(a,f)}return a};m(e,0),a&&(a.duration=p,a.labels=u);let{type:h,...g}=t;return c.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(i3);let o=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];o.push(n),c.push(ne(0,p,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),o.unshift(o[0]),l.unshift(a3)),c[c.length-1]!==1&&(c.push(1),o.push(null)),s.has(r)||s.set(r,{keyframes:{},transition:{}});let u=s.get(r);u.keyframes[i]=o,u.transition[i]={...g,duration:p,ease:l,times:c,mixer:a.mixer||t.mixer,...n}}}),s}function c3(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function l3(e,t){return t[e]||(t[e]=[]),t[e]}function u3(e){return Array.isArray(e)?e:[e]}function d3(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}var f3=e=>typeof e==`number`,p3=e=>e.every(f3);function m3(e,t,n,r,i){let a=[];if(pf(e)||typeof e==`number`||typeof e==`string`&&!X(t))a.push(fy(e,X(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return a;let o=T4(e,t,r),s=o.length,c=i||{};for(let e=0;e<s;e++){let r=o[e],i=typeof n?.delay==`function`?{...n,delay:n.delay(e,s)}:n;r instanceof Element?a.push(...vm(r,t,i,void 0,c)):a.push(...ip(rp(r)??ym,r,t,i,void 0,c))}i||c.animation?.start()}return a}function h3(e,t,n,r){let i=[],a=s3(e.map(e=>{if(Array.isArray(e)&&typeof e[0]==`function`){let t=e[0],n=hd(0);return n.on(`change`,t),e.length===1?[n,[0,1]]:e.length===2?[n,[0,1],e[1]]:[n,e[1],e[2]]}return e}),t,n,{spring:nn},r),o=t?.reduceMotion??t?.defaultTransition?.reduceMotion,s={};return a.forEach(({keyframes:e,transition:t},n)=>{i.push(...m3(n,e,{...t,reduceMotion:o},void 0,s))}),s.animation?.start(),i}var g3=0;function _3({repeat:e=0,repeatDelay:t=0,repeatType:n=`loop`,delay:r=0},i,a,o){let s=i+t,c=o===void 0;if(c){let t=Math.max(0,a-r);o=s&&t>0?Math.min(e,Math.ceil(t/s-1e-9)-1):0,a=Math.min(t-o*s,i)}return n!==`loop`&&o%2&&(a=i-a),[o,c?a:r+o*s+a]}var v3=(e,t)=>t===void 0?e:{name:e,at:t};function y3(e){e.pause(),e.time=0,e.stop()}var b3=class e{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=cp.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},od(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(e=>this.add(e)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new T(n),this.watch()):(this.invalidate(),this.flush())}add(t,n){return t instanceof e&&t.adopt(this),this.push({item:t,at:n})}call(e,t){return this.push({item:e,at:t,marker:{name:`_m`+g3++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:`_m`+g3++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(t){return t instanceof e&&(t.parent=void 0),this.entries=this.entries.filter(e=>e.item!==t),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,r=this.time,[i]=_3(this.options,n,r),a=_3(this.options,n,t,i)[1],o=Math.abs(this.speed);return this.speed=a<r?-o:o,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??`idle`}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return fl(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&=(y3(this.group),void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,y3(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:i,onUpdate:a,onRepeat:o,onReverseComplete:s,autoplay:c,scope:l,...u}=this.options,d={};l?.reduceMotion!==void 0&&(d.reduceMotion=l.reduceMotion),l?.skipAnimations!==void 0&&(d.skipAnimations=l.skipAnimations),Object.assign(d,u);let f=new Map,p={},m=cp.current,h;cp.current=this.motionScope;try{h=h3(this.toSequence(f),{defaultTransition:r,...d},l,p)}finally{cp.current=m}let g=p.labels,_=d.duration??p.duration,v=p.duration?_/p.duration:1;if(g.forEach((e,t)=>g.set(t,e*v)),this.markers=[],f.forEach((e,t)=>{e.time=g.get(t),g.delete(t),_=Math.max(_,e.time),this.markers.push(e)}),this.markers.sort((e,t)=>e.time-t.time),this.labels=g,this.totalDuration=_,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||a||o){let e=this.clock=hd(0);e.on(`change`,t=>e===this.clock&&this.onClock(t)),h.unshift(this.clockAnimation=fy(e,[0,_],{...d,duration:_,ease:`linear`}))}let y=this.group=new T(h),{delay:b=0,repeat:x=0,repeatDelay:S=0}=this.options,[C,w]=_3(this.options,e,n);n>b&&(n=_3(this.options,_,Math.min(w,_),C)[1]),this.isDone&&n<b+(x+1)*(_+S)-S&&this.newFinished(),this.scrollTimeline?this.detachScroll=y.attachTimeline(this.scrollTimeline):(y.speed=this.playbackSpeed,this.isPaused&&y.pause(),n&&(y.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(t){return this.entries.map(({item:n,at:r,marker:i})=>i?(t.set(i.name,i),v3(i.name,r)):n instanceof e?{sequence:n.toSequence(t),at:r}:typeof n==`string`?v3(n,r):r===void 0?n:Array.isArray(n)?function(e,t){let n=[...e],r=typeof n[0]==`function`?Math.max(1,n.length-1):2;return n[r]={...n[r],at:t},n}(n,r):{...n,at:r})}resolve(e){return this.flush(),typeof e==`number`?e:e3(e,this.labels)??this.time}currentRepeat(){return _3(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:r,repeatType:i=`loop`}=this.options;n?.(e);let a=this.currentRepeat(),o=a>this.repeatIndex?1:-1;for(;a!==this.repeatIndex;){let e=this.speed>0==(i===`loop`||!(this.repeatIndex%2)),n=e?this.totalDuration:0;if(this.cross(t,n))return;this.repeatIndex+=o,r?.(),t=i===`loop`?e?-1:1/0:n}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,r=r=>n?r>e&&r<=t:r<e&&r>=t;this.stopAt!==void 0&&r(this.stopAt)&&(t=this.stopAt);let i=n?this.markers:[...this.markers].reverse();for(let e of i)if(r(e.time)&&(e.callback?.(n?1:-1),e.pause))return this.pauseAt(e.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=_3(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,r=this.speed<0&&n||t,i=this.resolveFinished;r?.(),i()})}newFinished(){this.isDone=!1,this.finished=new Promise(e=>{this.resolveFinished=e});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&D(e.animations,this)})}},x3=Object.assign(function(e={}){let{scope:t,reduceMotion:n,skipAnimations:r}=e;return function(e,i,a){let o=cp.current?.transition,s={},c;if(n!==void 0&&(s.reduceMotion=n),r!==void 0&&(s.skipAnimations=r),Array.isArray(e)&&e.some(e=>Array.isArray(e)||e?.sequence)){let r={...s,...i,scope:t};o&&(r.defaultTransition={...o,...r.defaultTransition}),r.reduceMotion=i?.reduceMotion??r.defaultTransition?.reduceMotion??n,c=new b3(e,r)}else{let{onComplete:n,...r}=a||{},l={...s,...o,...r},{onUpdate:u}=r;c=new b3([typeof e==`number`||typeof e==`string`&&(typeof i==`string`||Array.isArray(i))?[u||(()=>{}),Array.isArray(i)?i:[e,i],{...l,onUpdate:void 0}]:[e,i,l]],{...s,onComplete:n,scope:t},m3(e,i,l,t))}return c}}(),{addEffect:function(e){np(e),tp.unshift(e)},removeEffect:np});function S3(e,{root:t,margin:n,amount:r,once:i=!1,initial:a=!1}={}){let[o,s]=v.useState(a),[c,l]=v.useState({});return v.useEffect(()=>{let a=c.current=e.current;if(!a||i&&o)return;let l=!1,u=g4(a,{root:t&&t.current||void 0,rootMargin:n,threshold:typeof r==`number`?r:+(r===`all`)},e=>{e.isIntersecting!==l&&(l=e.isIntersecting,s(l),i&&l&&u())});return u},[t,e,n,i,r,c]),v.useEffect(()=>{e.current!==c.current&&(i||s(!1),l({}))}),o}var Z=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function C3(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:Z(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var w3=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},T3=e=>{let t=w3(e);return t.charAt(0).toUpperCase()+t.slice(1)},E3=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},e6={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function t6(e){return e!=null}function n6(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??e6.width,a=e.size??e.height??e6.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?E3(...c):E3(`lucide`,...s,...c),u=t.strokeWidth??e6[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??e6.width)/Number(t.size??t.width??e6.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(e6).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&t6(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&t6(t.width)&&{[r(`width`)]:t.width},...`height`in t&&t6(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function r6(e,t={}){return n6(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var i6=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},a6=v.createContext({}),o6=v.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:y=``}=v.useContext(a6)??{},b=i6(d),[x,S,C=[]]=r6(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:E3(y,s),hasA11yProp:b,attributes:d});return v.createElement(x,{ref:f,...S},[...C.map(([e,t])=>v.createElement(e,t)),...Array.isArray(c)?c:[c]])});function Q(e,t=[],n=[]){let r=typeof e==`string`?C3(e,t,n):e,i=v.forwardRef(({className:e,...t},n)=>v.createElement(o6,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=T3(r.name)),i}var s6={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};s6.node;var c6=Q(s6),l6={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};l6.node;var u6=Q(l6),d6={name:`book-bookmark`,size:24,node:[[`path`,{d:`M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2`,key:`n4y89t`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}]],aliases:[`book-marked`]};d6.node;var f6=Q(d6),p6={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};p6.node;var m6=Q(p6),h6={name:`bookmark`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]};h6.node;var g6=Q(h6),_6={name:`calendar-check-2`,size:24,node:[[`path`,{d:`M19 3H5`,key:`1236rx`}],[`path`,{d:`M21 13V5`,key:`1iowmf`}],[`path`,{d:`M21 5a2 2 0 0 0-2-2`,key:`1av13w`}],[`path`,{d:`M3 19a2 2 0 0 0 2 2`,key:`1u0d2l`}],[`path`,{d:`M3 5v14`,key:`1nt18q`}],[`path`,{d:`M5 3a2 2 0 0 0-2 2`,key:`y57alp`}],[`path`,{d:`m16 19 2 2 4-4`,key:`1b14m6`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M5 21h7.5`,key:`p77tc5`}],[`path`,{d:`M8 2v3`,key:`1ioesn`}]]};_6.node;var v6=Q(_6),y6={name:`check-check`,size:24,node:[[`path`,{d:`M18 6 7 17l-5-5`,key:`116fxf`}],[`path`,{d:`m22 10-7.5 7.5L13 16`,key:`ke71qq`}]]};y6.node;var b6=Q(y6),x6={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};x6.node;var S6=Q(x6),C6={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};C6.node;var w6=Q(C6),T6={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};T6.node;var E6=Q(T6),eb={name:`chevrons-down-up`,size:24,node:[[`path`,{d:`m7 20 5-5 5 5`,key:`13a0gw`}],[`path`,{d:`m7 4 5 5 5-5`,key:`1kwcof`}]]};eb.node;var tb=Q(eb),nb={name:`chevrons-up-down`,size:24,node:[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]};nb.node;var rb=Q(nb),ib={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};ib.node;var ab=Q(ib),ob={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};ob.node;var sb=Q(ob),cb={name:`circle`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]};cb.node;var lb=Q(cb),ub={name:`clock-3`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6h4`,key:`135r8i`}]]};ub.node;var db=Q(ub),fb={name:`code-xml`,size:24,node:[[`path`,{d:`m18 16 4-4-4-4`,key:`1inbqp`}],[`path`,{d:`m6 8-4 4 4 4`,key:`15zrgr`}],[`path`,{d:`m14.5 4-5 16`,key:`e7oirm`}]],aliases:[`code-2`]};fb.node;var pb=Q(fb),mb={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};mb.node;var hb=Q(mb),gb={name:`database`,size:24,node:[[`ellipse`,{cx:`12`,cy:`5`,rx:`9`,ry:`3`,key:`msslwz`}],[`path`,{d:`M3 5v14a9 3 0 0 0 18 0V5`,key:`aqi0yr`}],[`path`,{d:`M3 12a9 3 0 0 0 18 0`,key:`115u2b`}]]};gb.node;var _b=Q(gb),vb={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};vb.node;var yb=Q(vb),bb={name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]};bb.node;var xb=Q(bb),Sb={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};Sb.node;var Cb=Q(Sb),wb={name:`flame`,size:24,node:[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,key:`1slcih`}]]};wb.node;var Tb=Q(wb),Eb={name:`folder-open`,size:24,node:[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,key:`usdka0`}]]};Eb.node;var e8=Q(Eb),t8={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};t8.node;var n8=Q(t8),r8={name:`link-horizontal`,size:24,node:[[`path`,{d:`M9 17H7A5 5 0 0 1 7 7h2`,key:`8i5ue5`}],[`path`,{d:`M15 7h2a5 5 0 1 1 0 10h-2`,key:`1b9ql8`}],[`line`,{x1:`8`,x2:`16`,y1:`12`,y2:`12`,key:`1jonct`}]],aliases:[`link-2`]};r8.node;var i8=Q(r8),a8={name:`message-circle`,size:24,node:[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]};a8.node;var o8=Q(a8),s8={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]};s8.node;var c8=Q(s8),l8={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};l8.node;var u8=Q(l8),d8={name:`notebook-pen`,size:24,node:[[`path`,{d:`M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`,key:`re6nr2`}],[`path`,{d:`M2 6h4`,key:`aawbzj`}],[`path`,{d:`M2 10h4`,key:`l0bgd4`}],[`path`,{d:`M2 14h4`,key:`1gsvsf`}],[`path`,{d:`M2 18h4`,key:`1bu2t1`}],[`path`,{d:`M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`,key:`pqwjuv`}]]};d8.node;var f8=Q(d8),p8={name:`party-popper`,size:24,node:[[`path`,{d:`M10 2.015a3 3 0 0 1 .836 3.216`,key:`s43g51`}],[`path`,{d:`M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2`,key:`15ylgo`}],[`path`,{d:`M15 2h.01`,key:`1cjtqr`}],[`path`,{d:`M21 16h.01`,key:`dumedw`}],[`path`,{d:`M22 11.764a3 3 0 0 0-4.246.247`,key:`zqsngl`}],[`path`,{d:`M22 7h.01`,key:`itd3qf`}],[`path`,{d:`M3.828 15.828 8.13 20.13`,key:`hjnat6`}],[`path`,{d:`m5.46 11.462 7.001 7`,key:`1nf3g4`}],[`path`,{d:`M6 3h.01`,key:`126srn`}],[`path`,{d:`M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z`,key:`1y0181`}]]};p8.node;var m8=Q(p8),h8={name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]};h8.node;var g8=Q(h8),_8={name:`pin-off`,size:24,node:[[`path`,{d:`M12 17v5`,key:`bb1du9`}],[`path`,{d:`M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89`,key:`znwnzq`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11`,key:`c9qhm2`}]]};_8.node;var v8=Q(_8),y8={name:`pin`,size:24,node:[[`path`,{d:`M12 17v5`,key:`bb1du9`}],[`path`,{d:`M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z`,key:`1nkz8b`}]]};y8.node;var b8=Q(y8),x8={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]};x8.node;var S8=Q(x8),C8={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};C8.node;var w8=Q(C8),T8={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};T8.node;var E8=Q(T8),ex={name:`search-x`,size:24,node:[[`path`,{d:`m13.5 8.5-5 5`,key:`1cs55j`}],[`path`,{d:`m8.5 8.5 5 5`,key:`a8mexj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`path`,{d:`m21 21-4.3-4.3`,key:`1qie3q`}]]};ex.node;var tx=Q(ex),nx={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};nx.node;var rx=Q(nx),ix={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,key:`1ijqcx`}]]};ix.node;var ax=Q(ix),ox={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};ox.node;var sx=Q(ox),cx={name:`timer`,size:24,node:[[`line`,{x1:`10`,x2:`14`,y1:`2`,y2:`2`,key:`14vaq8`}],[`line`,{x1:`12`,x2:`15`,y1:`14`,y2:`11`,key:`17fdiu`}],[`circle`,{cx:`12`,cy:`14`,r:`8`,key:`1e1u0o`}]]};cx.node;var lx=Q(cx),ux={name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]};ux.node;var dx=Q(ux),fx={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]};fx.node;var px=Q(fx),mx={name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]};mx.node;var hx=Q(mx),gx={name:`volume-2`,size:24,node:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]};gx.node;var _x=Q(gx),vx={name:`volume-x`,size:24,node:[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`,key:`1p7khw`}],[`path`,{d:`m16.5 14.5 5-5`,key:`cul3yw`}],[`path`,{d:`m16.5 9.5 5 5`,key:`1akey5`}]]};vx.node;var yx=Q(vx),bx={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};bx.node;var xx=Q(bx),Sx=t();
var wx=[.16,1,.3,1],Tx=[.4,0,1,1],Ex={snappy:{type:`spring`,stiffness:520,damping:34,mass:.65},smooth:{type:`spring`,stiffness:360,damping:32,mass:.8},tactile:{type:`spring`,stiffness:460,damping:18,mass:.7},gentle:{type:`spring`,stiffness:180,damping:26,mass:1}};function e5(e,t=.024,n=.24){return Math.min(e*t,n)}
function r5({value:e,decimals:t=0,suffix:n=``,className:r=``}){let i=v.useRef(null),a=v.useRef(e),o=S3(i,{once:!0}),s=function(){!E1.current&&t0();let[e]=v.useState(T1.current);return e}();return v.useEffect(()=>{let r=i.current;if(!r)return;let c=e=>`${e.toFixed(t)}${n}`;if(s||!o){r.textContent=c(e),a.current=e;return}let l=a.current;a.current=e;let u=x3(l,e,{duration:Math.abs(e-l)>15?.6:.32,ease:wx,onUpdate(e){i.current&&(i.current.textContent=c(e))}});return()=>u.stop()},[e,t,n,o,s]),J.jsxs(`span`,{ref:i,className:`tabular-nums ${r}`,children:[e.toFixed(t),n]})}
var i5={course_title:`Тестирование`,course_description:`Ручное тестирование, Python и автоматизация в одной программе.`,course_url:`https://clubs.ijunior.ru/courses/124`,overall_progress:{text:`Пройдено 114 из 367`,completed:114,total:367},access_info:{status:`Доступ открыт`,plan:`Автоматизированное тестирование VIP`,valid_from:`24.08.2026`,valid_until:`24.08.2027`},totals:{modules_count:57,steps_count:367,by_normalized_status:{выполнено:114,"в процессе":0,"не начато":253},by_raw_status:{"✓":114,"↳":158,"○":95},by_type:{Материал:129,Тест:53,Задание:185}},modules:[{order:1,id:`module-434`,number:`МОДУЛЬ 01`,track:`Введение в мир IT`,title:`Введение`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-434`,progress:`5 / 5`,status:`выполнено`,steps:[{order:1,title:`Что такое IT и как работает бизнес`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1131`},{order:2,title:`Современные бизнес модели`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1132`},{order:3,title:`Определите модель бизнеса`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1133`},{order:4,title:`Стартапы и венчур`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1134`},{order:5,title:`IT Профессии`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1135`}]},{order:2,id:`module-435`,number:`МОДУЛЬ 02`,track:`Введение в мир IT`,title:`Notion/Yonote`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-435`,progress:`7 / 7`,status:`выполнено`,steps:[{order:1,title:`Введение и простая страница`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1137`},{order:2,title:`Как поделится`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1138`},{order:3,title:`Ваша цель`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1139`},{order:4,title:`Дневник собеседований`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1140`},{order:5,title:`Карта развития`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1141`},{order:6,title:`Результат`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1142`},{order:7,title:`Прочитанные книги`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1143`}]},{order:3,id:`module-436`,number:`МОДУЛЬ 03`,track:`Введение в мир IT`,title:`Miro/Yonote`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-436`,progress:`5 / 5`,status:`выполнено`,steps:[{order:1,title:`Введение`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1145`},{order:2,title:`Брейнштормы`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1146`},{order:3,title:`Ретроспектива`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1147`},{order:4,title:`Пространство с нуля`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1148`},{order:5,title:`Проведите Брейншторм`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1149`}]},{order:4,id:`module-437`,number:`МОДУЛЬ 04`,track:`Введение в мир IT`,title:`Проекты и Продукты`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-437`,progress:`7 / 7`,status:`выполнено`,steps:[{order:1,title:`Как я полюбил изменения`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1151`},{order:2,title:`Почему мир такой?`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1152`},{order:3,title:`Пример влияния факторов`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1153`},{order:4,title:`Определите повлиявшие факторы`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1154`},{order:5,title:`Проект`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1155`},{order:6,title:`Продукт`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1156`},{order:7,title:`Проект или Продукт?`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1157`}]},{order:5,id:`module-438`,number:`МОДУЛЬ 05`,track:`Введение в мир IT`,title:`Нейросети`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-438`,progress:`4 / 4`,status:`выполнено`,steps:[{order:1,title:`Что такое нейросети?`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1159`},{order:2,title:`АстроAI - Утерянное пространство`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1160`},{order:3,title:`АстроAI - Контент`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1161`},{order:4,title:`АстроAI - Управление задачами`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1162`}]},{order:6,id:`module-440`,number:`МОДУЛЬ 06`,track:`Computer Science`,title:`Введение`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-440`,progress:`9 / 9`,status:`выполнено`,steps:[{order:1,title:`Введение`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1165`},{order:2,title:`Алгоритмы`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1166`},{order:3,title:`Сложные алгоритмы`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1167`},{order:4,title:`Визуальное описание алгоритма`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1168`},{order:5,title:`Умножение двух чисел`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1169`},{order:6,title:`Визуализация условий`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1170`},{order:7,title:`Простое условие`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1171`},{order:8,title:`Организация циклов`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1172`},{order:9,title:`Автопилот`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1173`}]},{order:7,id:`module-441`,number:`МОДУЛЬ 07`,track:`Computer Science`,title:`Кодировка`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-441`,progress:`3 / 3`,status:`выполнено`,steps:[{order:1,title:`Двоичная система`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1174`},{order:2,title:`Кодировка текста`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1175`},{order:3,title:`Кодировка картинок`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1176`}]},{order:8,id:`module-442`,number:`МОДУЛЬ 08`,track:`Computer Science`,title:`Как работает интернет`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-442`,progress:`3 / 3`,status:`выполнено`,steps:[{order:1,title:`Модель OSI`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1177`},{order:2,title:`HTTP`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1178`},{order:3,title:`SMTP`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1179`}]},{order:9,id:`module-444`,number:`МОДУЛЬ 09`,track:`Ручное тестирование`,title:`Информационная безопасность в тестировании программного обеспечения`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-444`,progress:`1 / 1`,status:`выполнено`,steps:[{order:1,title:`Информационная безопасность в тестировании программного обеспечения`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1181`}]},{order:10,id:`module-445`,number:`МОДУЛЬ 10`,track:`Ручное тестирование`,title:`Введение в тестирование`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-445`,progress:`2 / 2`,status:`выполнено`,steps:[{order:1,title:`Введение в тестирование`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1182`},{order:2,title:`Тест "Введение в тестирование"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1185`}]},{order:11,id:`module-446`,number:`МОДУЛЬ 11`,track:`Ручное тестирование`,title:`Теория тестирования`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-446`,progress:`19 / 19`,status:`выполнено`,steps:[{order:1,title:`Жизненный цикл разработки ПО (SDLС). Agile-методология в разработке ПО`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1186`},{order:2,title:`Тест "Жизненный цикл разработки ПО + Agile-методология"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1187`},{order:3,title:`Методы и виды тестирования`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1188`},{order:4,title:`Тест "Методы и виды тестирования"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1189`},{order:5,title:`Баг-репорты`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1190`},{order:6,title:`Типичные ошибки при заполнении Баг-репорта`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1191`},{order:7,title:`ДЗ: Баг-репорты`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1192`},{order:8,title:`Введение в YouTrack`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1193`},{order:9,title:`ДЗ: Ведение документации в таскТрекере (Week)`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1194`},{order:10,title:`Требования. Работа с требованиями`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1196`},{order:11,title:`ДЗ: Работа с требованиями`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1197`},{order:12,title:`ДЗ: Правки в требованиях`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1198`},{order:13,title:`Тестовая документация`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1200`},{order:14,title:`Типичные ошибки и рекомендации при составлении тестовой документации`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1201`},{order:15,title:`Виды тестирования, техники тест-дизайна`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1202`},{order:16,title:`ДЗ: Тестовая модель`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1203`},{order:17,title:`ДЗ: Тестовая документация (тест-план)`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1204`},{order:18,title:`ДЗ: Техники тест дизайна №2`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1206`},{order:19,title:`ДЗ: Анализ требований`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1207`}]},{order:12,id:`module-447`,number:`МОДУЛЬ 12`,track:`Ручное тестирование`,title:`Тестирование Web и Mobile приложений`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-447`,progress:`22 / 23`,status:`в процессе`,steps:[{order:1,title:`Клиент-серверная архитектура`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1208`},{order:2,title:`Тест "Клиент-серверная архитектура"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1209`},{order:3,title:`Виды веб-приложений`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1210`},{order:4,title:`Тест "Виды веб-приложений"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1211`},{order:5,title:`Сетевые протоколы, HTTP/HTTPS, URL`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1212`},{order:6,title:`Тест "Сетевые протоколы, HTTP/HTTPS, URL"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1213`},{order:7,title:`ДЗ: Сетевые протоколы, HTTP/HTTPS, URL`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1214`},{order:8,title:`Основы HTML, CSS, JavaScript для тестировщика`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1215`},{order:9,title:`Тест "Основы HTML, JavaScript для тестировщика"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1216`},{order:10,title:`ДЗ: Основы HTML, JavaScript для тестировщика`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1217`},{order:11,title:`DevTools`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1218`},{order:12,title:`ДЗ: DevTools начальный`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1219`},{order:13,title:`Тестирование макетов, работа с Figma`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1220`},{order:14,title:`ДЗ: Тестирование макетов`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1221`},{order:15,title:`Анализ HTTP-трафика с помощью DevTools`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1222`},{order:16,title:`ДЗ: Devtools для анализа запросов и ответов`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1223`},{order:17,title:`Тест "DevTools"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1224`},{order:18,title:`Виды мобильных приложений, Особенности тестирования`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1226`},{order:19,title:`Тест "Виды мобильных приложений, особенности тестирования"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1227`},{order:20,title:`Типы устройств и операционных систем`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1228`},{order:21,title:`ДЗ: Типы устройств и операционных систем, симуляторы и эмуляторы`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1229`},{order:22,title:`ДЗ: Лайт эмулятор`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1231`},{order:23,title:`ДЗ: Тестирование веб и мобильных приложений (Задача Figma)`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1234`}]},{order:13,id:`module-448`,number:`МОДУЛЬ 13`,track:`Ручное тестирование`,title:`Тестирование Бэкенда`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-448`,progress:`12 / 18`,status:`в процессе`,steps:[{order:1,title:`Что такое API`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1235`},{order:2,title:`Тест "Что такое API и для чего это нужно"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1236`},{order:3,title:`Тест: Баги в API`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1238`},{order:4,title:`API Документация, Swagger`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1239`},{order:5,title:`ДЗ: Swagger при тестировании в API`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1240`},{order:6,title:`Введение в Postman`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1241`},{order:7,title:`Разбор основных методов API, Тестирование API в Postman`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1242`},{order:8,title:`ДЗ: Введение в Postman`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1243`},{order:9,title:`ДЗ: Окружение в Postman`,type:`Задание`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1244`},{order:10,title:`ДЗ: Postman: запуск параметризированных тестов и отчет о тестировании`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1246`},{order:11,title:`ДЗ: Запросы тестирования API`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1247`},{order:12,title:`Тест "Логирование"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1249`},{order:13,title:`Базы данных и их роль в тестировании`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1250`},{order:14,title:`ДЗ: Базы данных и их роль в тестировании`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1251`},{order:15,title:`ДЗ: Базы данных и их роль в тестировании (Вопрос)`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1252`},{order:16,title:`JOIN, подзапросы в SQL`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1253`},{order:17,title:`ДЗ: SQL: базовые CRUD-запросы к БД`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1254`},{order:18,title:`ДЗ: SQL: подзапросы, distinct, limit by`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1255`}]},{order:14,id:`module-449`,number:`МОДУЛЬ 14`,track:`Ручное тестирование`,title:`Git`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-449`,progress:`7 / 8`,status:`в процессе`,steps:[{order:1,title:`Тест "Введение в Bash на Linux"`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1257`},{order:2,title:`ДЗ: Git для тестировщика`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1259`},{order:3,title:`Тест: Git для тестировщиков`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1260`},{order:4,title:`Коммиты`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1261`},{order:5,title:`Практика на локальном репозитории`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1262`},{order:6,title:`Просмотр изменений`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1263`},{order:7,title:`Просмотр истории изменений`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1264`},{order:8,title:`Практика работы с удалёными репозиториями на примере GitHub`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1265`}]},{order:15,id:`module-450`,number:`МОДУЛЬ 15`,track:`Ручное тестирование`,title:`Тестовые собеседования учеников`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-450`,progress:`1 / 1`,status:`выполнено`,steps:[{order:1,title:`Тестовые собеседования учеников`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1267`}]},{order:16,id:`module-451`,number:`МОДУЛЬ 16`,track:`Ручное тестирование`,title:`Итоговое практическое задание`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-451`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`ДЗ: Итоговое практическое задание — API тестирование`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1268`}]},{order:17,id:`module-497`,number:`МОДУЛЬ 17`,track:`Ручное тестирование VIP`,title:`Тестирование`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-497`,progress:`0 / 2`,status:`не начато`,steps:[{order:1,title:`ДЗ: Тестирование игры`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1591`},{order:2,title:`ДЗ: Тестирование сайта — Web UI тестирование и тест-дизайн`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1593`}]},{order:18,id:`module-453`,number:`МОДУЛЬ 18`,track:`Основы Python`,title:`Введение в программирование. Python и применение`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-453`,progress:`2 / 2`,status:`выполнено`,steps:[{order:1,title:`Лекция: Введение в программирование`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1270`},{order:2,title:`Тест: Введение в программирование`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1271`}]},{order:19,id:`module-454`,number:`МОДУЛЬ 19`,track:`Основы Python`,title:`Среда разработки: установка PyCharm`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-454`,progress:`1 / 2`,status:`в процессе`,steps:[{order:1,title:`Тест: Среда разработки: установка PyCharm`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1273`},{order:2,title:`ДЗ: Создание проекта в Pycharm`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1274`}]},{order:20,id:`module-457`,number:`МОДУЛЬ 20`,track:`Основы Python`,title:`Типы данных`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-457`,progress:`2 / 5`,status:`в процессе`,steps:[{order:1,title:`Лекция: Типы данных`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1277`},{order:2,title:`Тест: Типы данных`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1278`},{order:3,title:`ДЗ: Определение и работа с типами данных`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1279`},{order:4,title:`ДЗ: Строгая и динамическая типизация`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1280`},{order:5,title:`ДЗ: Работа с изменяемыми типами данных`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1281`}]},{order:21,id:`module-458`,number:`МОДУЛЬ 21`,track:`Основы Python`,title:`Переменные в Python`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-458`,progress:`2 / 3`,status:`в процессе`,steps:[{order:1,title:`Лекция: Переменные в Python`,type:`Материал`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1282`},{order:2,title:`Тест: Переменные в Python`,type:`Тест`,raw_status:`✓`,normalized_status:`выполнено`,href:`https://clubs.ijunior.ru/courses/124/steps/1283`},{order:3,title:`ДЗ: Создание и использование переменных`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1284`}]},{order:22,id:`module-459`,number:`МОДУЛЬ 22`,track:`Основы Python`,title:`Простейшие операции`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-459`,progress:`0 / 6`,status:`не начато`,steps:[{order:1,title:`ДЗ: Выполнение простейших операций`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1286`},{order:2,title:`Тест: Обработка исключений: Конструкция Try&Except`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1288`},{order:3,title:`ДЗ: Обработка исключений`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1289`},{order:4,title:`ДЗ: Создание простого калькулятора`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1290`},{order:5,title:`ДЗ: Использование экранирующих последовательностей в Python`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1292`},{order:6,title:`Тест: Арифметические операции`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1293`}]},{order:23,id:`module-460`,number:`МОДУЛЬ 23`,track:`Основы Python`,title:`Строки в Python и методы работы с ними`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-460`,progress:`0 / 6`,status:`не начато`,steps:[{order:1,title:`Тест: Строки в Python и методы работы с ними`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1295`},{order:2,title:`ДЗ: Работа со строками 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1296`},{order:3,title:`ДЗ: Работа со строками 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1297`},{order:4,title:`ДЗ: Работа со строками 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1298`},{order:5,title:`ДЗ: Работа со строками 4`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1299`},{order:6,title:`ДЗ: Работа со строками 5`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1300`}]},{order:24,id:`module-461`,number:`МОДУЛЬ 24`,track:`Основы Python`,title:`Функции`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-461`,progress:`0 / 4`,status:`не начато`,steps:[{order:1,title:`Тест: Функции в Python`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1302`},{order:2,title:`ДЗ: Объявление и вызов функций`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1303`},{order:3,title:`ДЗ: Функции с аргументами и возвращаемыми значениями`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1304`},{order:4,title:`ДЗ: Встроенные функции`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1305`}]},{order:25,id:`module-462`,number:`МОДУЛЬ 25`,track:`Основы Python`,title:`Функции на практике`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-462`,progress:`0 / 2`,status:`не начато`,steps:[{order:1,title:`Тест: Функции на практике. Ключевые слова`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1307`},{order:2,title:`ДЗ: Ключевые слова`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1308`}]},{order:26,id:`module-463`,number:`МОДУЛЬ 26`,track:`Основы Python`,title:`Логические выражения и условия`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-463`,progress:`0 / 3`,status:`не начато`,steps:[{order:1,title:`Тест: Логические выражения и условия`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1310`},{order:2,title:`ДЗ: Логические выражения и условия`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1311`},{order:3,title:`ДЗ: Переводчик чисел в текст`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1312`}]},{order:27,id:`module-464`,number:`МОДУЛЬ 27`,track:`Основы Python`,title:`Циклы`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-464`,progress:`0 / 5`,status:`не начато`,steps:[{order:1,title:`Тест: Циклы`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1314`},{order:2,title:`ДЗ: Счетчик обратного отсчета`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1315`},{order:3,title:`ДЗ: Проверка пароля`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1316`},{order:4,title:`ДЗ: Анализ текста`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1317`},{order:5,title:`ДЗ: Применение условий`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1318`}]},{order:28,id:`module-465`,number:`МОДУЛЬ 28`,track:`Основы Python`,title:`Списки`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-465`,progress:`0 / 3`,status:`не начато`,steps:[{order:1,title:`Тест: Списки`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1320`},{order:2,title:`ДЗ: Замена элементов списка`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1321`},{order:3,title:`ДЗ: Сложение элементов списков`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1322`}]},{order:29,id:`module-466`,number:`МОДУЛЬ 29`,track:`Основы Python`,title:`None, словари`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-466`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест: None, cловари`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1324`}]},{order:30,id:`module-467`,number:`МОДУЛЬ 30`,track:`Основы Python`,title:`Большое практическое задание`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-467`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`ДЗ: Практическое задание`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1325`}]},{order:31,id:`module-468`,number:`МОДУЛЬ 31`,track:`Основы Python`,title:`Кортежи, множества`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-468`,progress:`0 / 8`,status:`не начато`,steps:[{order:1,title:`Тест: Кортежи, множества`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1327`},{order:2,title:`ДЗ: Количество уникальных элементов`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1328`},{order:3,title:`ДЗ: Создание словаря библиотеки`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1329`},{order:4,title:`ДЗ: Добавление книги`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1330`},{order:5,title:`ДЗ: Удаление книги`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1331`},{order:6,title:`ДЗ: Выдача и возврат книги`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1332`},{order:7,title:`ДЗ: Поиск книги`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1333`},{order:8,title:`ДЗ: Проверка наличия книги`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1334`}]},{order:32,id:`module-469`,number:`МОДУЛЬ 32`,track:`Основы Python`,title:`Работа с модулями`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-469`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест: Работа с модулями`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1336`}]},{order:33,id:`module-470`,number:`МОДУЛЬ 33`,track:`Основы Python`,title:`Декораторы в Python`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-470`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест: Декораторы в Python`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1338`}]},{order:34,id:`module-471`,number:`МОДУЛЬ 34`,track:`Основы Python`,title:`ООП`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-471`,progress:`0 / 8`,status:`не начато`,steps:[{order:1,title:`Лекция: Введение в ООП`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1339`},{order:2,title:`Тест: Введение в ООП`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1340`},{order:3,title:`ДЗ: Работа с классами и методами классов`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1341`},{order:4,title:`Тест: Инкапсуляция, Полиморфизм, Наследование`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1343`},{order:5,title:`ДЗ: Наследование, Полиморфизм, Инкапсуляция`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1344`},{order:6,title:`ДЗ: Наследование, Полиморфизм, Инкапсуляция 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1345`},{order:7,title:`Тест: Импортирование классов`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1347`},{order:8,title:`Упражнение для самостоятельной проверки`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1348`}]},{order:35,id:`module-472`,number:`МОДУЛЬ 35`,track:`Основы Python`,title:`Работа с файлами`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-472`,progress:`0 / 2`,status:`не начато`,steps:[{order:1,title:`Тест: Работа с файлами`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1350`},{order:2,title:`ДЗ: Работа с файлами`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1351`}]},{order:36,id:`module-473`,number:`МОДУЛЬ 36`,track:`Основы Python`,title:`Работа с JSON в Python`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-473`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест: Работа с JSON в Python`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1353`}]},{order:37,id:`module-474`,number:`МОДУЛЬ 37`,track:`Основы Python`,title:`Итоговое практическое задание`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-474`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`ДЗ: Создание менеджера задач с сохранением данных в JSON`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1354`}]},{order:38,id:`module-476`,number:`МОДУЛЬ 38`,track:`Автоматизированное тестирование`,title:`Модель OSI и TCP\\IP`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-476`,progress:`0 / 3`,status:`не начато`,steps:[{order:1,title:`Тест: Физический и Канальный уровень`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1359`},{order:2,title:`Тест: Сетевой и Транспортный уровень`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1362`},{order:3,title:`Тест: Прикладной уровень`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1364`}]},{order:39,id:`module-477`,number:`МОДУЛЬ 39`,track:`Автоматизированное тестирование`,title:`Протоколы HTTP\\HTTPS`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-477`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест: Модель OSI и Сетевые протоколы`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1367`}]},{order:40,id:`module-478`,number:`МОДУЛЬ 40`,track:`Автоматизированное тестирование`,title:`Клиент-серверная архитектура: от фундамента до микросервисов`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-478`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест:  Клиент-серверная архитектура: от фундамента до микросервисов`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1374`}]},{order:41,id:`module-479`,number:`МОДУЛЬ 41`,track:`Автоматизированное тестирование`,title:`Вводный: Что такое Автоматизация тестирования GUI и Selenium`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-479`,progress:`0 / 2`,status:`не начато`,steps:[{order:1,title:`Лекция: Вводный: Что такое Автоматизация тестирования GUI и Selenium`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1375`},{order:2,title:`Тест: Основы автоматизации API`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1377`}]},{order:42,id:`module-480`,number:`МОДУЛЬ 42`,track:`Автоматизированное тестирование`,title:`Среда разработки: Установка плагина Git в PyCharm`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-480`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Лекция: Среда разработки: Установка плагина Git в PyCharm`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1378`}]},{order:43,id:`module-481`,number:`МОДУЛЬ 43`,track:`Автоматизированное тестирование`,title:`Базовый курс Selenium 1`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-481`,progress:`0 / 28`,status:`не начато`,steps:[{order:1,title:`Лекция: Импорт Selenium`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1379`},{order:2,title:`ДЗ: Импорт Selenium`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1380`},{order:3,title:`Лекция: Открытие браузера с помощью Selenium`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1381`},{order:4,title:`ДЗ: Открытие браузера с помощью Selenium`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1382`},{order:5,title:`Лекция: Заполнение полей с помощью метода send_keys`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1383`},{order:6,title:`ДЗ: Заполнение полей с помощью метода send_keys`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1384`},{order:7,title:`Лекция: Поиск локаторов. Что такое XPATH`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1385`},{order:8,title:`ДЗ: Поиск локаторов. Что такое XPATH`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1386`},{order:9,title:`Лекция: Авторизация на сайте`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1387`},{order:10,title:`ДЗ: Авторизация на сайте`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1388`},{order:11,title:`Лекция: Построение первых тестов`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1389`},{order:12,title:`ДЗ: Построение первых тестов`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1390`},{order:13,title:`Лекция: Открытие браузера в headless режиме`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1391`},{order:14,title:`ДЗ: Открытие браузера в headless режиме`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1392`},{order:15,title:`Лекция: Негативное тестирование`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1393`},{order:16,title:`ДЗ: Негативное тестирование`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1394`},{order:17,title:`Лекция: Обновление страницы`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1395`},{order:18,title:`ДЗ: Обновление страницы`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1396`},{order:19,title:`Лекция: Имитация нажатия клавиш на клавиатуре с помощью Selenium`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1397`},{order:20,title:`ДЗ: Имитация нажатия клавиш на клавиатуре с помощью Selenium`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1398`},{order:21,title:`Лекция: Создание скриншотов страницы`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1399`},{order:22,title:`ДЗ: Создание скриншотов страницы`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1400`},{order:23,title:`Лекция: Скроллинг экрана и наведение по локатору`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1401`},{order:24,title:`ДЗ: Скроллинг экрана и наведение по локатору`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1402`},{order:25,title:`Лекция: Очистка содержимого полей`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1403`},{order:26,title:`ДЗ: Очистка содержимого полей`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1404`},{order:27,title:`Лекция: Взаимодействие со скрытыми элементами`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1405`},{order:28,title:`ДЗ: Взаимодействие со скрытыми элементами`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1406`}]},{order:44,id:`module-482`,number:`МОДУЛЬ 44`,track:`Автоматизированное тестирование`,title:`Базовый курс Selenium 2`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-482`,progress:`0 / 35`,status:`не начато`,steps:[{order:1,title:`Лекция: Smoke testing`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1407`},{order:2,title:`ДЗ: Smoke testing`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1408`},{order:3,title:`Лекция: Перемещение в истории браузера (вперед-назад)`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1409`},{order:4,title:`ДЗ: Перемещение в истории браузера (вперед-назад)`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1410`},{order:5,title:`Лекция: Взаимодействие с Check box`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1411`},{order:6,title:`ДЗ: Взаимодействие с Check box`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1413`},{order:7,title:`Лекция: Взаимодействие с Radio Button`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1414`},{order:8,title:`ДЗ: Взаимодействие с Radio Button`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1415`},{order:9,title:`Лекция: Двойной клик и клик правой клавишей мыши`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1416`},{order:10,title:`ДЗ: Двойной клик и клик правой клавишей мыши`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1417`},{order:11,title:`Лекция: Взаимодействие с календарем`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1418`},{order:12,title:`ДЗ: Взаимодействие с календарем`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1419`},{order:13,title:`Лекция: Взаимодействие с toggle`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1420`},{order:14,title:`ДЗ: Взаимодействие с toggle`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1421`},{order:15,title:`Лекция: Взаимодействие с Drop Down`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1422`},{order:16,title:`ДЗ: Взаимодействие с Drop Down`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1423`},{order:17,title:`Лекция: Взаимодействие с формами отправки сообщений и вычислений`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1424`},{order:18,title:`ДЗ: Взаимодействие с формами отправки сообщений и вычислений`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1425`},{order:19,title:`Лекция: Взаимодействие с iFrame и формой редактирования текста`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1426`},{order:20,title:`ДЗ: Взаимодействие с iFrame и формой редактирования текста`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1427`},{order:21,title:`Лекция: Генерирования случайных данных с библиотекой Faker`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1428`},{order:22,title:`ДЗ: Генерирования случайных данных с библиотекой Faker`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1429`},{order:23,title:`Лекция: Взаимодействие с окнами и вкладками браузера`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1430`},{order:24,title:`ДЗ: Взаимодействие с окнами и вкладками браузера`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1431`},{order:25,title:`Лекция: Взаимодействие с предупреждениями и всплывающими уведомлениями`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1432`},{order:26,title:`ДЗ: Взаимодействие с предупреждениями и всплывающими уведомлениями`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1433`},{order:27,title:`Лекция: Загрузка файла в браузере`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1434`},{order:28,title:`ДЗ: Загрузка файла в браузере`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1435`},{order:29,title:`Лекция: Скачивание файла в браузере`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1436`},{order:30,title:`ДЗ: Скачивание файла в браузере`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1437`},{order:31,title:`Лекция: Отработка исключений`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1438`},{order:32,title:`ДЗ: Отработка исключений`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1439`},{order:33,title:`Лекция: Явное и Неявное ожидание`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1440`},{order:34,title:`ДЗ: Явное и Неявное ожидание`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1441`},{order:35,title:`Тест: Базовый курс Selenium`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1442`}]},{order:45,id:`module-483`,number:`МОДУЛЬ 45`,track:`Автоматизированное тестирование`,title:`Объектно-ориентированное программирование + Selenium`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-483`,progress:`0 / 8`,status:`не начато`,steps:[{order:1,title:`Лекция: Создание класса и метода`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1443`},{order:2,title:`ДЗ: Создание класса и метода`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1444`},{order:3,title:`Лекция: Smoke testing + ООП`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1445`},{order:4,title:`ДЗ: Smoke testing + ООП`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1446`},{order:5,title:`Лекция: Создание модуля Авторизации`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1447`},{order:6,title:`ДЗ: Создание модуля Авторизации`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1448`},{order:7,title:`Лекция: Теоретическое занятие по принципам ООП и POM`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1449`},{order:8,title:`Тест: Объектно-ориентированное программирование + Selenium`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1450`}]},{order:46,id:`module-484`,number:`МОДУЛЬ 46`,track:`Автоматизированное тестирование`,title:`Основы автоматизации API`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-484`,progress:`0 / 14`,status:`не начато`,steps:[{order:1,title:`Лекция: Отправка запроса с методом Get, без использования ООП`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1451`},{order:2,title:`ДЗ: Отправка запроса с методом Get, без использования ООП`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1452`},{order:3,title:`Лекция: Отправка запроса с методом Get, с использованием ООП`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1453`},{order:4,title:`ДЗ: Отправка запроса с методом Get, с использованием ООП`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1454`},{order:5,title:`Лекция: Отправка нескольких запросов метода Get`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1455`},{order:6,title:`ДЗ: Отправка нескольких запросов методом Get 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1456`},{order:7,title:`ДЗ: Отправка нескольких запросов методом Get 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1457`},{order:8,title:`Лекция: Отправка запроса метода Post`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1458`},{order:9,title:`ДЗ: Отправка запроса методом Post`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1459`},{order:10,title:`Лекция: Отправка запроса метода Put`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1460`},{order:11,title:`ДЗ: Отправка запроса методом  Put`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1461`},{order:12,title:`Лекция: Отправка запроса метода Delete`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1462`},{order:13,title:`ДЗ: Отправка запроса методом Delete`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1463`},{order:14,title:`Тест: Основы автоматизации API`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1464`}]},{order:47,id:`module-485`,number:`МОДУЛЬ 47`,track:`Автоматизированное тестирование`,title:`Работа с фреймворком PyTest`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-485`,progress:`0 / 11`,status:`не начато`,steps:[{order:1,title:`Лекция: Создание проекта и импортирование библиотеки Pytest`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1465`},{order:2,title:`ДЗ: Создание проекта и импортирование библиотеки Pytest`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1466`},{order:3,title:`Лекция: Знакомство с ключами для запуска тестов и анализ результатов`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1467`},{order:4,title:`Задание для самостоятельного изучения`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1468`},{order:5,title:`Лекция: Условный оператор yield`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1469`},{order:6,title:`ДЗ: Условный оператор Yield`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1470`},{order:7,title:`Лекция: Знакомство с параметром scope в PyTest`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1471`},{order:8,title:`ДЗ: Знакомство с параметром scope в PyTest`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1472`},{order:9,title:`Лекция: Задача очередности запуска методов с помощью фреймворка PyTest`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1473`},{order:10,title:`ДЗ: Задача очередности запуска методов с помощью PyTest`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1474`},{order:11,title:`Тест: Работа с фреймворком PyTest`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1475`}]},{order:48,id:`module-486`,number:`МОДУЛЬ 48`,track:`Автоматизированное тестирование`,title:`Построение проекта по Автоматизации`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-486`,progress:`0 / 16`,status:`не начато`,steps:[{order:1,title:`Лекция: Построение структуры проекта. Создание кастомных методов.`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1476`},{order:2,title:`ДЗ: Построение структуры проекта. Создание кастомных методов.`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1477`},{order:3,title:`Лекция: Метод Post.`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1478`},{order:4,title:`ДЗ: Метод Post.`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1479`},{order:5,title:`Лекция: Метод Get.`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1480`},{order:6,title:`ДЗ: Метод Get.`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1481`},{order:7,title:`Лекция: Метод Put.`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1482`},{order:8,title:`ДЗ: Метод Put.`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1483`},{order:9,title:`Лекция: Метод Delete.`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1484`},{order:10,title:`ДЗ: Метод Delete.`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1485`},{order:11,title:`Лекция: Метод для проверки статус кода.`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1486`},{order:12,title:`ДЗ: Метод для проверки статус кода.`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1487`},{order:13,title:`Лекция: Метод для проверки наличия обязательных полей`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1488`},{order:14,title:`ДЗ: Метод для проверки наличия обязательных полей`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1489`},{order:15,title:`Лекция: Метод для проверки содержимого полей`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1490`},{order:16,title:`ДЗ: Метод для проверки содержимого полей`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1491`}]},{order:49,id:`module-487`,number:`МОДУЛЬ 49`,track:`Автоматизированное тестирование`,title:`Логирование и построение отчетов Allure`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-487`,progress:`0 / 4`,status:`не начато`,steps:[{order:1,title:`Лекция: Добавления Логирования`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1492`},{order:2,title:`ДЗ: Добавления Логирования`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1493`},{order:3,title:`Лекция: Добавления отчетов Allure`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1494`},{order:4,title:`ДЗ: Добавления отчетов Allure`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1495`}]},{order:50,id:`module-488`,number:`МОДУЛЬ 50`,track:`Автоматизированное тестирование`,title:`Итоговое практическое задание`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-488`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`ДЗ: Итоговое практическое задание`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1496`}]},{order:51,id:`module-489`,number:`МОДУЛЬ 51`,track:`Автоматизированное тестирование`,title:`Linux - Введение`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-489`,progress:`0 / 2`,status:`не начато`,steps:[{order:1,title:`Материал: Краткая история Linux`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1497`},{order:2,title:`Тест "История и основы Linux"`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1500`}]},{order:52,id:`module-490`,number:`МОДУЛЬ 52`,track:`Автоматизированное тестирование`,title:`Linux - Командная строка`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-490`,progress:`0 / 4`,status:`не начато`,steps:[{order:1,title:`ДЗ: Определите базовую информацию о системе и пользователе`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1507`},{order:2,title:`ДЗ: Исследуйте команды через встроенную документацию`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1508`},{order:3,title:`ДЗ: Эффективное использование истории терминала`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1509`},{order:4,title:`Тест "Командная строка Linux"`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1510`}]},{order:53,id:`module-491`,number:`МОДУЛЬ 53`,track:`Автоматизированное тестирование`,title:`Linux - Работа с файлами и каталогами`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-491`,progress:`0 / 19`,status:`не начато`,steps:[{order:1,title:`ДЗ: Навигация и работа с каталогами 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1512`},{order:2,title:`ДЗ: Навигация и работа с каталогами 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1513`},{order:3,title:`ДЗ: Навигация и работа с каталогами 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1514`},{order:4,title:`ДЗ: Навигация и работа с каталогами 4`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1515`},{order:5,title:`ДЗ: Навигация и работа с каталогами 5`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1516`},{order:6,title:`ДЗ: Работа с файлами`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1518`},{order:7,title:`ДЗ: Поиск файлов и папок в Linux 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1520`},{order:8,title:`ДЗ: Поиск файлов и папок в Linux 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1521`},{order:9,title:`ДЗ: Поиск файлов и папок в Linux 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1522`},{order:10,title:`ДЗ: Чтение текстовых файлов 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1524`},{order:11,title:`ДЗ: Чтение текстовых файлов 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1525`},{order:12,title:`ДЗ: Чтение текстовых файлов 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1526`},{order:13,title:`ДЗ: Трансформация, сортировка и извлечение данных 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1528`},{order:14,title:`ДЗ: Трансформация, сортировка и извлечение данных 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1529`},{order:15,title:`ДЗ: Трансформация, сортировка и извлечение данных 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1530`},{order:16,title:`ДЗ: Знакомство с grep`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1532`},{order:17,title:`ДЗ: Регулярные выражения и опции`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1533`},{order:18,title:`ДЗ: Анализ веб-логов`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1534`},{order:19,title:`ДЗ: Анализ кода на "плохие практики"`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1535`}]},{order:54,id:`module-492`,number:`МОДУЛЬ 54`,track:`Автоматизированное тестирование`,title:`Linux Bash - скрипты`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-492`,progress:`0 / 20`,status:`не начато`,steps:[{order:1,title:`Тест "Разрешения"`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1537`},{order:2,title:`ДЗ: Знакомство с переменными`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1541`},{order:3,title:`ДЗ: Работа с вводом и переменными`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1543`},{order:4,title:`ДЗ: Работа с вводом и переменными 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1544`},{order:5,title:`ДЗ: Управление переменными`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1546`},{order:6,title:`ДЗ: Работа с результатами команд 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1547`},{order:7,title:`ДЗ: Работа с результатами команд 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1548`},{order:8,title:`ДЗ: Работа с результатами команд 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1549`},{order:9,title:`ДЗ: Pattern Matching 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1551`},{order:10,title:`ДЗ: Pattern Matching 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1552`},{order:11,title:`ДЗ: Pattern Matching 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1553`},{order:12,title:`ДЗ: Условия`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1558`},{order:13,title:`ДЗ: Test, read, echo`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1559`},{order:14,title:`ДЗ: Сравнение`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1560`},{order:15,title:`ДЗ: Условия 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1561`},{order:16,title:`ДЗ: Квиз`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1562`},{order:17,title:`ДЗ: Циклы`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1564`},{order:18,title:`ДЗ: Циклы 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1565`},{order:19,title:`ДЗ: Циклы 3`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1566`},{order:20,title:`Тест "Bash-скрипты и циклы"`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1567`}]},{order:55,id:`module-493`,number:`МОДУЛЬ 55`,track:`Автоматизированное тестирование`,title:`Linux - SSH`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-493`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тест "Введение в SSH"`,type:`Тест`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1570`}]},{order:56,id:`module-494`,number:`МОДУЛЬ 56`,track:`Автоматизированное тестирование`,title:`CI/CD`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-494`,progress:`0 / 12`,status:`не начато`,steps:[{order:1,title:`ДЗ: Создание проекта с Poetry`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1573`},{order:2,title:`ДЗ: Запуск скриптов`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1574`},{order:3,title:`ДЗ: Установка Ruff и настройка`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1576`},{order:4,title:`ДЗ: Подготовка репозитория`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1577`},{order:5,title:`ДЗ: Исправление ошибок`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1578`},{order:6,title:`ДЗ: Изменение стиля`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1579`},{order:7,title:`ДЗ: Установка mypy и bandit`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1581`},{order:8,title:`ДЗ: Установка pre-commit`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1583`},{order:9,title:`ДЗ: Настройка хуков`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1584`},{order:10,title:`ДЗ: Первый pipeline`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1586`},{order:11,title:`ДЗ: Настройка Github Actions 1`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1587`},{order:12,title:`ДЗ: Настройка Github Actions 2`,type:`Задание`,raw_status:`↳`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1588`}]},{order:57,id:`module-495`,number:`МОДУЛЬ 57`,track:`Автоматизированное тестирование`,title:`Тестовые собеседования учеников`,description:null,url:`https://clubs.ijunior.ru/courses/124#module-495`,progress:`0 / 1`,status:`не начато`,steps:[{order:1,title:`Тестовые собеседования учеников`,type:`Материал`,raw_status:`○`,normalized_status:`не начато`,href:`https://clubs.ijunior.ru/courses/124/steps/1589`}]}],other_sections:{knowledge_base:{url:`https://clubs.ijunior.ru/courses/124?view=knowledge`,categories_count:16,items_count:139,categories:[{title:`CI/CD`,count:6},{title:`HTTP/HTTPS`,count:8},{title:`Linux`,count:29},{title:`Python 🤖`,count:18},{title:`Python 🤖 / ООП`,count:3},{title:`Python 🤖 / Простейшие операции`,count:2},{title:`YoNote`,count:11},{title:`Добро пожаловать на курс “Профессия Тестировщик” !`,count:4},{title:`Клиент-серверная архитектура: от фундамента до микросервисов`,count:1},{title:`Справочные материалы`,count:19},{title:`Тестирование 👾`,count:5},{title:`Тестирование 👾 / Глава 1. Введение в тестирование`,count:1},{title:`Тестирование 👾 / Глава 2: Теория тестирования`,count:5},{title:`Тестирование 👾 / Глава 3. Тестирование web и mobile`,count:16},{title:`Тестирование 👾 / Глава 4: Тестирование бэкенда`,count:9},{title:`Тестирование 👾 / Глава 5. Git`,count:2}]},chats:{url:`https://clubs.ijunior.ru/courses/124?view=chats`,mentor_chat_url:`https://clubs.ijunior.ru/courses/124/mentor`,group_chats_note:`Групповые чаты в этом курсе пока не подключены.`},access_and_plan:{url:`https://clubs.ijunior.ru/courses/124?view=access`,club_access_available:`Оффер Коллекторы (Менторинг · 90 дн.) — ещё не активирован`}}},a5={Материал:30,Тест:15,Задание:60},o5={"Введение в мир IT":`Введение в IT`,"Computer Science":`CS база`,"Ручное тестирование":`Ручное QA`,"Ручное тестирование VIP":`Ручное VIP`,"Основы Python":`Python`,"Автоматизированное тестирование":`Автотесты`};function s5(e,t,n){let r=e.match(/\/steps\/(\d+)/);return r?r[1]:`m${t}-s${n}`}var c5=[],l5=[],u5={},d5=0;for(let e of i5.modules){let t=e.steps.map(t=>{let n=s5(t.href,e.order,t.order),r={...t,id:n,moduleId:e.id,moduleOrder:e.order,moduleNumber:e.number,moduleTitle:e.title,track:e.track,globalIndex:d5++};return l5.push(r),u5[n]=r,r});c5.push({order:e.order,id:e.id,number:e.number,track:e.track,title:e.title,description:e.description,url:e.url,progress:e.progress,status:e.status,steps:t})}var f5=new Map;for(let e of c5){let t=f5.get(e.track);t?(t.moduleCount+=1,t.stepCount+=e.steps.length):f5.set(e.track,{name:e.track,shortName:o5[e.track]??e.track,moduleCount:1,stepCount:e.steps.length})}var p5=Array.from(f5.values()),m5=l5.length;c5.length;function h5(e,t,n,r){let i=Math.abs(Math.floor(e)),a=i%10,o=i%100;return a===1&&o!==11?t:a>=2&&a<=4&&(o<12||o>14)?n:r}
function n7(e,t){this.v=e,this.k=t}function r7(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function i7(e,t){return function(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&(o=n.return)!=null&&(o=o.call(n),Object(o)!==o))return}finally{if(l)throw i}}return s}}(e,t)||function(e,t){if(e){if(typeof e==`string`)return r7(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?r7(e,t):void 0}}(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function a7(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof n7;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}a7.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},a7.prototype.next=function(e){return this._invoke(`next`,e)},a7.prototype.throw=function(e){return this._invoke(`throw`,e)},a7.prototype.return=function(e){return this._invoke(`return`,e)};var o7=Object.entries,s7=Object.keys,c7=Object.setPrototypeOf,l7=Object.getPrototypeOf,u7=Object.getOwnPropertyDescriptor,d7=Object.freeze,f7=Object.seal,p7=Object.create,m7=Reflect.apply,h7=Reflect.construct,g7=v9(Array.prototype.forEach),_7=v9(Array.prototype.lastIndexOf),v7=v9(Array.prototype.pop),y7=v9(Array.prototype.push),b7=v9(Array.prototype.slice),x7=v9(Array.prototype.splice),S7=Array.isArray,C7=y9(Set),w7=v9(Set.prototype.add),T7=v9(Set.prototype.has),E7=v9(Set.prototype.delete),e9=y9(Map),t9=v9(Map.prototype.get),n9=v9(Map.prototype.set),r9=v9(String.prototype.toLowerCase),i9=v9(String.prototype.toString),a9=v9(String.prototype.match),o9=v9(String.prototype.replace),s9=v9(String.prototype.indexOf),c9=v9(String.prototype.trim),l9=v9(Number.prototype.toString),u9=v9(Boolean.prototype.toString),d9=typeof BigInt>`u`?null:v9(BigInt.prototype.toString),f9=typeof Symbol>`u`?null:v9(Symbol.prototype.toString),p9=v9(Object.prototype.hasOwnProperty),m9=v9(Object.prototype.toString),h9=RegExp.prototype.test,g9=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),m7(h9,e,[t])},_9=y9(TypeError);function v9(e){return function(t){return m7(e,t,[...arguments].slice(1))}}function y9(e){return function(){return h7(e,[...arguments])}}function $(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:r9;if(c7(e,null),!S7(t))return e;let r=t.length;for(;r--;){let i=t[r];e[typeof i==`string`?n(i):i]=!0}return e}function b9(e){let t=[];for(let n=0;n<e.length;n++)t[n]=p9(e,n)?e[n]:null;return t}function x9(e){let t=p7(null);for(let r of o7(e)){var n=i7(r,2);let e=n[0],i=n[1];t[e]=S7(i)?b9(i):i&&typeof i==`object`&&i.constructor===Object?x9(i):i}return t}function S9(e){let t=p7(null),n=s7(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function C9(e,t){for(;e!==null;){let n=u7(e,t);if(n){if(n.get)return v9(n.get);if(typeof n.value==`function`)return v9(n.value)}e=l7(e)}return function(){return null}}var w9=d7(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),T9=d7(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),E9=d7([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),eS=d7([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),tS=d7(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),nS=d7([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`none`]),rS=d7([`#text`]),iS=d7(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),aS=d7(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),oS=d7(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),sS=d7([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),cS=f7(/{{[\w\W]*|^[\w\W]*}}/g),lS=f7(/<%[\w\W]*|^[\w\W]*%>/g),uS=f7(/\${[\w\W]*/g),dS=f7(/{{|}}|\${|<%|%>/),fS=f7(/[{}%$<]+$/g),pS=f7(/[^\t\n\f\r ]/),mS=f7(/\u0000/g),hS=f7(/^data-[\-\w.\u00B7-\uFFFF]+$/),gS=f7(/^aria-[\-\w]+$/),_S=f7(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),vS=f7(/^(?:\w+script|data):/i),yS=f7(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),bS=f7(/^html$/i),xS=f7(/^[a-z][.\w]*(-[.\w]+)+$/i),SS=f7(/<[/\w!]/g),CS=f7(/<[/\w]/g),wS=f7(/<[/\w]|^-?>|--!?>|<!-$/g),TS=f7(/<\/no(script|embed|frames)/i),ES=f7(/\/>/i),eC=f7(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),tC=f7(/^[\r\n\t ]+/),nC=d7($({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),rC=d7($({},[`textarea`,`title`])),iC=d7($({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),aC=function(){return typeof window>`u`?null:window},oC=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},sC=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},cC=function(e,t,n,r){return p9(e,t)&&S7(e[t])?$(r.base?S9(r.base):{},e[t],r.transform):n},lC=function(e,t,n){let r=p9(e,t)?e[t]:void 0;return r&&typeof r==`object`?x9(r):n};function uC(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:aC(),t=e=>uC(e);if(t.version=`3.5.2`,t.removed=[],!e||!e.document||e.document.nodeType!==9||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=e.HTMLTemplateElement,a=e.Node,o=e.Element,s=e.NodeFilter,c=e.DOMParser,l=e.MutationObserver,u=e.trustedTypes,d=o.prototype,f=C9(d,`removeChild`),p=C9(d,`removeAttributeNode`),m=C9(d,`nextSibling`),h=C9(d,`closest`),g=C9(d,`childNodes`),_=C9(d,`parentNode`),v=C9(d,`shadowRoot`),y=C9(d,`attributes`),b=a&&a.prototype?C9(a.prototype,`nodeType`):null,x=a&&a.prototype?C9(a.prototype,`nodeName`):null,S=a&&a.prototype?C9(a.prototype,`ownerDocument`):null,C=function(e){return b?b(e):e.nodeType},w=function(e){return x?x(e):e.nodeName},T=r.currentScript,E=T&&x&&r9(x(T))===`script`?T:null,D=function(e,t){for(;e!==null;){let n=u7(e,t);if(n)return n.get?v9(n.get):null;e=l7(e)}return null}(d,`namespaceURI`),O=function(e){return D?D(e):e.namespaceURI},k=function(e){return C(e)===1?y(e):null};if(typeof i==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let A,j=``,ee,M=!1,te=0,ne=function(){if(te>0)throw _9(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},re=function(e,t){ne(),te++;try{return A[e](t)}finally{te--}},ie=function(e){return re(`createHTML`,e)},ae=function(e){return re(`createScriptURL`,e)},oe=function(e){return A&&pt?ie(e):e},se=function(){return M||=(ee=oC(u,E),!0),ee},ce=n,le=ce.implementation,ue=ce.createNodeIterator,de=ce.createDocumentFragment,fe=ce.getElementsByTagName,pe=r.importNode,me=sC();t.isSupported=!!le&&typeof le.createDocument==`function`;let he=cS,N=lS,P=uS,ge=hS,_e=gS,ve=vS,ye=yS,be=xS,F=_S,I=null,xe=$({},[...w9,...T9,...E9,...tS,...rS]),L=null,Se=$({},[...iS,...aS,...oS,...sS]),Ce=null,R=null,we=null,Te=null,Ee=null,et=!0,tt=!0,nt=!1,rt=!0,it=!1,at=!0,ot=!1,st=!1,ct=null,lt=null,ut=!1,dt=!1,ft=!1,pt=!1,mt=!0,ht=!1,gt=`user-content-`,_t=!0,vt=!1,yt=null,bt=!1,xt=null,St=$({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),Ct=null,wt=$({},[`audio`,`video`,`img`,`source`,`image`,`track`]),Tt=null,Et=$({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),en=`http://www.w3.org/1998/Math/MathML`,tn=`http://www.w3.org/2000/svg`,nn=`http://www.w3.org/1999/xhtml`,rn=nn,an=null,on=$({},[en,tn,nn],i9),sn=d7($({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),cn=null,z=d7($({},[`annotation-xml`])),ln=null,un=d7(p7(null)),dn=$({},[`title`,`style`,`font`,`a`,`script`]),fn=null,pn=[`application/xhtml+xml`,`text/html`],mn=null,hn=null,gn=null,_n=n.createElement(`form`),vn=function(e){return e instanceof RegExp||e instanceof Function},yn=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=x9(e),fn=pn.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,mn=fn===`application/xhtml+xml`?i9:r9,I=cC(e,`ALLOWED_TAGS`,xe,{transform:mn}),L=cC(e,`ALLOWED_ATTR`,Se,{transform:mn}),an=cC(e,`ALLOWED_NAMESPACES`,on,{transform:i9}),Tt=cC(e,`ADD_URI_SAFE_ATTR`,Et,{transform:mn,base:Et}),Ct=cC(e,`ADD_DATA_URI_TAGS`,wt,{transform:mn,base:wt}),xt=cC(e,`FORBID_CONTENTS`,St,{transform:mn}),R=cC(e,`FORBID_TAGS`,p7(null),{transform:mn}),we=cC(e,`FORBID_ATTR`,p7(null),{transform:mn}),bt=p9(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?x9(e.USE_PROFILES):e.USE_PROFILES:!1,et=e.ALLOW_ARIA_ATTR!==!1,tt=e.ALLOW_DATA_ATTR!==!1,nt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,rt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,it=e.SAFE_FOR_TEMPLATES||!1,at=e.SAFE_FOR_XML!==!1,ot=e.WHOLE_DOCUMENT||!1,dt=e.RETURN_DOM||!1,ft=e.RETURN_DOM_FRAGMENT||!1,pt=e.RETURN_TRUSTED_TYPE||!1,ut=e.FORCE_BODY||!1,mt=e.SANITIZE_DOM!==!1,ht=e.SANITIZE_NAMED_PROPS||!1,_t=e.KEEP_CONTENT!==!1,vt=e.IN_PLACE||!1,F=function(e){if(!e)return!1;try{return g9(e,``),!0}catch{return!1}}(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:_S,rn=typeof e.NAMESPACE==`string`?e.NAMESPACE:nn,cn=lC(e,`MATHML_TEXT_INTEGRATION_POINTS`,sn),ln=lC(e,`HTML_INTEGRATION_POINTS`,z);let t=lC(e,`CUSTOM_ELEMENT_HANDLING`,un);if(Ce=p7(null),p9(t,`tagNameCheck`)&&vn(t.tagNameCheck)&&(Ce.tagNameCheck=t.tagNameCheck),p9(t,`attributeNameCheck`)&&vn(t.attributeNameCheck)&&(Ce.attributeNameCheck=t.attributeNameCheck),p9(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(Ce.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),f7(Ce),it&&(tt=!1),ft&&(dt=!0),bt&&((p9(e,`ALLOWED_TAGS`)||p9(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),I=$({},rS),L=p7(null),bt.html===!0&&($(I,w9),$(L,iS)),bt.svg===!0&&($(I,T9),$(L,aS),$(L,sS)),bt.svgFilters===!0&&($(I,E9),$(L,aS),$(L,sS)),bt.mathMl===!0&&($(I,tS),$(L,oS),$(L,sS))),Te=null,Ee=null,p9(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?Te=e.ADD_TAGS:S7(e.ADD_TAGS)&&(I===xe&&(I=S9(I)),$(I,e.ADD_TAGS,mn))),p9(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?Ee=e.ADD_ATTR:S7(e.ADD_ATTR)&&(L===Se&&(L=S9(L)),$(L,e.ADD_ATTR,mn))),p9(e,`ADD_FORBID_CONTENTS`)&&S7(e.ADD_FORBID_CONTENTS)&&(xt===St&&(xt=S9(xt)),$(xt,e.ADD_FORBID_CONTENTS,mn)),_t&&(I[`#text`]=!0),ot&&$(I,[`html`,`head`,`body`]),I.table&&(I.tbody=!0,delete R.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw _9(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw _9(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=A;A=e.TRUSTED_TYPES_POLICY;try{j=ie(``)}catch(e){throw A=t,e}}else e.TRUSTED_TYPES_POLICY===null?(A=void 0,j=``):(A===void 0&&(A=se()),A&&typeof j==`string`&&(j=ie(``)));hn=d7(e)},bn=$({},[...T9,...E9,...eS]),xn=$({},[...tS,...nS]),Sn=function(e,t,n){return t===nn?e===`svg`:t===en?e===`svg`&&(n===`annotation-xml`||cn[n]):!!bn[e]},Cn=function(e,t,n){return t===nn?e===`math`:t===tn?e===`math`&&ln[n]:!!xn[e]},wn=function(e,t,n){return t===tn&&!ln[n]||t===en&&!cn[n]?!1:!xn[e]&&(dn[e]||!bn[e])},Tn=function(e){let t=O(e),n=r9(w(e)),r=_(e),i=rn,a=`template`;return r&&C(r)===1&&(i=O(r),a=r9(w(r))),an[t]?t===tn?Sn(n,i,a):t===en?Cn(n,i,a):t===nn?wn(n,i,a):fn===`application/xhtml+xml`:!1},En=function(e){y7(t.removed,{element:e}),rr.unmarkVisited(e);let n=e?_(e):null;if(!n)throw _9(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`);f(n,e)},er=function(e,t,n){try{p(e,t)}catch{try{e.removeAttribute(n)}catch{}}},tr=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(y7(t.removed,{attribute:r||null,from:n}),r)er(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(dt||ft)try{En(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},nr=function(e,t){return at?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},rr=function(e){let t=e.getAttributes,n=e.getChildNodes,r=e.getParentNode,i=e.getShadowRoot,a=e.removeChild,o=e.MutationObserver,s=e.readNodeType,c=e.readNodeName,l=e.isDocumentFragment,u=e.stripAttributeNode,d=e.isPatchLinkageAttribute,f=e.transformCase,p=e.isAllowedAttribute,m=e.isSafeForXml,h=e.getRemoved,g=e.createNodeIterator,_=e.sanitizeNode,v=e.runShadowNodeHooks,y=null,b=null,x=function(){return{visitedNodes:y,returnCounts:b}},S=function(){y=C7(),b=e9()},C=function(e){y=e.visitedNodes,b=e.returnCounts},w=function(e,t){let r=arguments.length>2&&arguments[2]!==void 0&&arguments[2],a=[e];for(;a.length>0;){let e=a.pop();if(t(e)===!1)continue;if(r&&s(e)===1){let t=i(e);l(t)&&a.push(t)}let o=n(e);if(o)for(let e=o.length-1;e>=0;--e)a.push(o[e])}},T=function(e,n){let r=t(e);if(r)for(let t=r.length-1;t>=0;--t){let i=r[t],a=i&&i.name;typeof a==`string`&&!(n&&p(a))&&u(e,i,a)}},E=function(e){w(e,e=>{s(e)===1&&T(e,!0)})},D=function(e){E(e);let t=n(e);t&&g7(b7(t),t=>{try{a(e,t)}catch{}}),s(e)===1&&T(e,!1)},O=function(e){let t=[];return w(e,e=>{t.push(e)},!0),t},k=function(e){let t=null;return o&&g7(e,e=>{s(e)===1&&f(c(e))===`selectedcontent`&&(t||=new o(()=>void 0)).observe(e,{childList:!0})}),t},A=function(e){g7(e.takeRecords(),e=>{g7(e.addedNodes,E),g7(e.removedNodes,E)}),e.disconnect()},j=function(e,t){let n=C7();g7(O(e),e=>{s(e)===1&&w7(n,e)}),g7(t,e=>{s(e)===1&&!T7(n,e)&&T(e,!0)})},ee=function(e,t){let n=!1;return g7(h(),t=>{t.element&&(n||=t.element===e,E(t.element))}),j(e,t),n},M=function(e,t){D(e),ee(e,t)},te=`the tree kept changing during in-place sanitization; refusing to return it`,ne=function(e){if(!y)return;w7(y,e);let t=t9(b,e);if(t!==void 0){if(t>=8)throw _9(te);n9(b,e,t+1)}},re=function(e){y&&(E7(y,e),t9(b,e)===void 0&&n9(b,e,0))},ie=function(e,t,n,r){let i=g(e),a;for(;a=i.nextNode();)T7(r,a)&&!T7(y,a)&&(t&&v(a),_(a,n))};return{saveTracking:x,startTracking:S,restoreTracking:C,markVisited:ne,unmarkVisited:re,neutralizeSubtree:E,neutralizePatchLinkage:function(e){m()&&w(e,t=>{let n=s(t);if(n===7||n===8&&g9(CS,t.data)){let n=t===e?null:r(t);return n&&(y7(h(),{element:t}),a(n,t)),!1}if(n===1){let e=f(c(t));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&d(`for`,e)&&t.removeAttribute(`for`)}catch{}}return!0})},collectLiveNodes:O,observeMirrorTargets:k,neutralizeMirrorCopies:A,sanitizeUnvisitedNodes:function(e,t){let n=y,r=null,i=()=>(r||(r=C7(),g7(t,e=>{w7(r,e)})),r);for(let t=0;;t++){let r=O(e),a=[e],o=!1;if(g7(r,e=>{s(e)===11?y7(a,e):!o&&!T7(n,e)&&(o=T7(i(),e))}),!o)return;if(t>=8)throw _9(te);g7(a,(t,n)=>{ie(t,n>0,e,i())})}},neutralizeDiscarded:ee,failClosed:M}}({getAttributes:y,getChildNodes:g,getParentNode:_,getShadowRoot:v,removeChild:f,MutationObserver:l,readNodeType:C,readNodeName:w,isDocumentFragment:e=>mr(e),stripAttributeNode:er,isPatchLinkageAttribute:nr,transformCase:e=>mn(e),isAllowedAttribute:e=>!!L[mn(e)],isSafeForXml:()=>at,getRemoved:()=>t.removed,createNodeIterator:e=>or(e),sanitizeNode(e,t){ii(e,t)},runShadowNodeHooks(e){gr(me.uponSanitizeShadowNode,e,null)}}),ir=function(e){let t=g(e)[0];t&&r9(w(t))===`remove`&&En(t)},ar=function(e){let t=null,r=null;if(ut)e=`<remove></remove>`+e;else{let t=a9(e,tC);r=t&&t[0]}fn===`application/xhtml+xml`&&rn===nn&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=A?ie(e):e;if(rn===nn)try{t=new c().parseFromString(i,fn)}catch{}if(!t||!t.documentElement){t=le.createDocument(rn,`template`,null);try{t.documentElement.innerHTML=i}catch{}}let a=t.body||t.documentElement;return ut&&ir(a),e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),rn===nn?fe.call(t,ot?`html`:`body`)[0]:ot?t.documentElement:a},or=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=S?S(e):e.ownerDocument;return ue.call(n||e,e,(t?0:s.SHOW_ELEMENT)|s.SHOW_COMMENT|s.SHOW_TEXT|s.SHOW_PROCESSING_INSTRUCTION|s.SHOW_CDATA_SECTION,null)},sr=function(e){return e=o9(e,he,` `),e=o9(e,N,` `),e=o9(e,P,` `)},B=function(e){fr(e);let t=e.querySelectorAll?.call(e,`template`);t&&g7(t,e=>{mr(e.content)&&B(e.content)})},cr=$({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),lr=function(e){if(fn===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&g7(t,t=>{g7(b7(g(t)),n=>{let r=C(n);if(!(r===3?g9(pS,n.data):r===1&&!cr[r9(w(n))]))return;let i=t;for(;i&&r9(w(i))!==`table`;)i=i===e?null:_(i);let a=i&&i!==e?_(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},ur=function(e){if(fn===`application/xhtml+xml`)return!1;let t=e.querySelectorAll?.call(e,`caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr`);if(!t||t.length===0)return!1;let n=!1;return g7(t,e=>{if(n)return;let t=_(e),r=t&&C(t)===1?h(t,`table,caption,td,th`):null;r&&r9(w(r))!==`table`&&(n=!0)}),n},dr=function(e,t){return s9(e,`{`)!==-1&&s9(t,`{`)!==-1||s9(e,`}`)!==-1&&s9(t,`}`)!==-1||s9(e,`$`)!==-1&&s9(t,`{`)!==-1||s9(e,`<`)!==-1&&s9(t,`%`)!==-1||s9(e,`%`)!==-1&&s9(t,`>`)!==-1},fr=function(e){lr(e),e.normalize();let t=or(e,!0),n=null,r=[],i=``,a=``,o=t.nextNode();for(;o;){let e=o.data;if(g9(mS,e)&&(e=o9(e,mS,``),o.data=e),g9(dS,e)&&(e=sr(e),o.data=e),e&&C(o)===3){let t=e[0],s=e.slice(-1);if(s9(`{}%$<`,s)!==-1&&(i+=s,y7(r,o)),s9(`{}%>`,t)!==-1&&(a+=t),n){let t=n.data;g9(dS,t[t.length-1]+e[0])&&(n.data=sr(t+e[0]))}n=o}o=t.nextNode()}dr(i,a)&&ur(e)&&g7(r,e=>{e.data=o9(e.data,fS,``)})},V=function(e){let t=x?x(e):null;return typeof t!=`string`||mn(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==y(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==b(e)||e.childNodes!==g(e)},pr=function(e){if(!b||typeof e!=`object`||!e)return null;try{let t=b(e);return typeof t==`number`?t:null}catch{return null}},mr=function(e){return pr(e)===11},hr=function(e){return pr(e)!==null};function gr(e,n,r){e.length!==0&&g7(e,e=>{e.call(t,n,r,hn)})}let _r=function(e,t){let n=!!iC[t],r=!!nC[t];return!n&&!r&&!rC[t]||O(e)!==nn?!1:n?e.hasChildNodes():hr(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&g9(SS,e.textContent)},vr=function(e,t,n,r){return!!(at&&n===1&&(t!==`body`||_(e)!==r)&&e.hasChildNodes()&&!hr(e.firstElementChild)&&g9(SS,e.textContent)&&g9(SS,e.innerHTML)||at&&n===1&&_r(e,t)||n===7||at&&n===8&&g9(wS,e.data))},yr=function(e,t){return e instanceof RegExp?g9(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},br=function(e,t,n){if(!R[t]&&Er(t)&&yr(Ce.tagNameCheck,t))return!1;if(_t&&!xt[t]&&!xt[r9(t)]){let t=_(e),r=g(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],m(e))}}return En(e),!0},xr=function(e,t,n,r){return e.length===0?t:t===n||t===r?S9(t):t},Sr=function(e,t){return e===t||_(e)!==null?!1:(vt&&rr.neutralizeSubtree(e),rr.unmarkVisited(e),!0)},Cr=function(e,n){if(rr.markVisited(e),gr(me.beforeSanitizeElements,e,null),Sr(e,n))return!0;if(V(e))return En(e),!0;let r=mn(w(e)),i=C(e);if(I=xr(me.uponSanitizeElement,I,xe,ct),gr(me.uponSanitizeElement,e,{tagName:r,allowedTags:I}),Sr(e,n))return!0;if(vr(e,r,i,n))return En(e),!0;if((R[r]||!I[r]&&!(Te&&Te(r)))&&br(e,r,n))return!0;if(i===1&&!Tn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&g9(TS,e.innerHTML))return En(e),!0;if(it&&i===3){let n=e.textContent,r=sr(n);n!==r&&(y7(t.removed,{element:e.cloneNode()}),e.textContent=r)}return gr(me.afterSanitizeElements,e,null),Sr(e,n)},wr=function(e,t,r){if(we[t]||nr(t,e)||mt&&(t===`id`||t===`name`)&&(r in n||r in _n))return!1;if(tt&&g9(ge,t)||et&&g9(_e,t))return!0;if(!(L[t]||Ee&&Ee(t,e)))return Er(e)&&yr(Ce.tagNameCheck,e)&&yr(Ce.attributeNameCheck,t,e)||t===`is`&&Ce.allowCustomizedBuiltInElements&&yr(Ce.tagNameCheck,r);if(Tt[t])return!0;let i=o9(r,ye,``);return g9(F,i)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&s9(r,`data:`)===0&&Ct[e]||nt&&!g9(ve,i)?!0:!r},Tr=$({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),Er=function(e){return!Tr[r9(e)]&&g9(be,e)},ei=function(e,t,n,r){if(A&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return ie(r);case`TrustedScriptURL`:return ae(r)}return r},ti=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!V(e)||(En(e),!1)}catch{return tr(t,e),!1}},ni=function(e,t){return at&&g9(eC,t)?!0:r9(e)===`attributename`&&s9(t,`href`)!==-1},ri=function(e,n){if(gr(me.beforeSanitizeAttributes,e,null),Sr(e,n))return;let r=k(e);if(!r||V(e))return;L=xr(me.uponSanitizeAttribute,L,Se,lt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:L,forceKeepAttr:void 0},a=r.length,o=mn(w(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=mn(s),d=s===`value`?l:c9(l),f=!1;i.attrName=u,i.attrValue=d,i.keepAttr=!0,i.forceKeepAttr=void 0,gr(me.uponSanitizeAttribute,e,i),d=i.attrValue,ht&&(u===`id`||u===`name`)&&s9(d,gt)!==0&&(tr(s,e,n),d=gt+d,f=!0),ni(s,d)?tr(s,e,n):i.forceKeepAttr||(i.keepAttr?!rt&&g9(ES,d)?tr(s,e,n):(it&&(d=sr(d)),wr(o,u,d)?(d=ei(o,u,c,d))!==l&&ti(e,s,c,d)&&f&&v7(t.removed):tr(s,e,n)):tr(s,e,n))}gr(me.afterSanitizeAttributes,e,null),Sr(e,n)},ii=function(e,t){Cr(e,t),ri(e,t),mr(e.content)&&si(e.content)},ai=function(e){if(!I.selectedcontent&&!Te)return;let t=e.querySelectorAll?.call(e,`selectedcontent`);t&&t.length!==0&&g7(b7(t),e=>{let t=or(e),n=t.nextNode();for(;n=t.nextNode();)ii(n,e)})},oi=function(e){return yt!==null&&T7(yt,e)},si=function(e){yt&&w7(yt,e);let t=null,n=or(e);for(gr(me.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(gr(me.uponSanitizeShadowNode,t,null),ii(t,e),C(t)===1){let e=v(t);mr(e)&&!oi(e)&&(ci(e),si(e))}ai(e),it&&fr(e),gr(me.afterSanitizeShadowDOM,e,null)},ci=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){oi(e.shadow)||si(e.shadow);continue}let n=e.node,r=C(n)===1,i=g(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=x?x(n):null;if(typeof e==`string`&&mn(e)===`template`){let e=n.content;mr(e)&&t.push({node:e,shadow:null})}}if(r){let e=v(n);mr(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},li=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(typeof(e||=``)!=`string`&&!hr(e)&&typeof(e=function(e){switch(typeof e){case`string`:return e;case`number`:return l9(e);case`boolean`:return u9(e);case`bigint`:return d9?d9(e):`0`;case`symbol`:return f9?f9(e):`Symbol()`;case`undefined`:return m9(e);case`function`:case`object`:{if(e===null)return m9(e);let t=C9(e,`toString`);if(typeof t==`function`){let n=t(e);return typeof n==`string`?n:m9(n)}return m9(e)}default:return m9(e)}}(e))!=`string`)throw _9(`dirty is not a string, aborting`);if(!t.isSupported)return e;st?(I=ct,L=lt):yn(n),gn=hn,t.removed=[];let c=vt&&typeof e!=`string`&&hr(e),l=[],u=rr.saveTracking();if(yt=hr(e)?C7():null,c){rr.neutralizePatchLinkage(e),l=rr.collectLiveNodes(e);let t=w(e);if(typeof t==`string`){let n=mn(t);if(!I[n]||R[n])throw rr.failClosed(e,l),_9(`root node is forbidden and cannot be sanitized in-place`)}if(V(e))throw rr.failClosed(e,l),_9(`root node is clobbered and cannot be sanitized in-place`);rr.startTracking()}else if(hr(e)){i=ar(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===1&&O(a)===nn;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),ci(i)}else{if(!dt&&!it&&!ot&&e.indexOf(`<`)===-1)return oe(e);if(!(i=ar(e)))return dt?null:pt?j:``}let d=c?e:i,f=null;try{c&&(f=rr.observeMirrorTargets(l),ci(e));let t=or(d);for(;o=t.nextNode();)ii(o,d);c?rr.sanitizeUnvisitedNodes(e,l):ai(i)}catch(t){throw c&&rr.failClosed(e,l),t}finally{f&&rr.neutralizeMirrorCopies(f),rr.restoreTracking(u)}if(c){if(rr.neutralizeDiscarded(e,l))throw _9(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return it&&B(e),e}if(dt){if(it&&B(i),ft)for(s=de.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(L.shadowroot||L.shadowrootmode)&&(s=pe.call(r,s,!0)),s}it&&fr(i);let p=ot?i.outerHTML:i.innerHTML;return ot&&I[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&g9(bS,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),oe(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=gn,i=I,a=L,o=t.removed,s=yt;gn=null;try{return li(e,n)}finally{gn=r,yt=s,r&&(st||yn(r),I=i,L=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};yn(e),st=!0,ct=I,lt=L},t.clearConfig=function(){hn=null,st=!1,ct=null,lt=null,A=ee,j=``},t.isValidAttribute=function(e,t,n){hn||yn({});let r=mn(e),i=mn(t);return typeof n==`string`&&(ni(t,n)||!rt&&g9(ES,n))?!1:wr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&p9(me,e)&&y7(me[e],t)},t.removeHook=function(e,t){if(p9(me,e)){if(t!==void 0){let n=_7(me[e],t);return n===-1?void 0:x7(me[e],n,1)[0]}return v7(me[e])}},t.removeHooks=function(e){p9(me,e)&&(me[e]=[])},t.removeAllHooks=function(){me=sC()},t}var dC=uC(),fC=`modulepreload`,pC={},mC={},hC=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},gC=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return hC(pC,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?mC[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:fC,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete mC[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(mC[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_C=(e,t,n)=>gC(e,t,n).then(e=>e?.());
var aw={};(function e(t,n,r,i){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),o=typeof Path2D==`function`&&typeof DOMMatrix==`function`;function s(){}function c(e){var r=n.exports.Promise,i=r===void 0?t.Promise:r;return typeof i==`function`?new i(e):(e(s,s),null)}var l=(function(e,t){return{transform:function(n){if(e)return n;if(t.has(n))return t.get(n);var r=new OffscreenCanvas(n.width,n.height);return r.getContext(`2d`).drawImage(n,0,0),t.set(n,r),r},clear:function(){t.clear()}}})((function(){if(!t.OffscreenCanvas)return!1;try{var e=new OffscreenCanvas(1,1),n=e.getContext(`2d`);n.fillRect(0,0,1,1);var r=e.transferToImageBitmap();n.createPattern(r,`no-repeat`)}catch{return!1}return!0})(),new Map),u=function(){var e,t,n={},r=0;return typeof requestAnimationFrame==`function`&&typeof cancelAnimationFrame==`function`?(e=function(e){var t=Math.random();return n[t]=requestAnimationFrame(function i(a){r===a||r+16-1<a?(r=a,delete n[t],e()):n[t]=requestAnimationFrame(i)}),t},t=function(e){n[e]&&cancelAnimationFrame(n[e])}):(e=function(e){return setTimeout(e,16)},t=function(e){return clearTimeout(e)}),{frame:e,cancel:t}}(),d=(function(){var t,n,i={};return function(){if(t)return t;if(!r&&a){var o=[`var CONFETTI, SIZE = {}, module = {};`,`(`+e.toString()+`)(this, module, true, SIZE);`,`onmessage = function(msg) {`,`  if (msg.data.options) {`,`    CONFETTI(msg.data.options).then(function () {`,`      if (msg.data.callback) {`,`        postMessage({ callback: msg.data.callback });`,`      }`,`    });`,`  } else if (msg.data.reset) {`,`    CONFETTI && CONFETTI.reset();`,`  } else if (msg.data.resize) {`,`    SIZE.width = msg.data.resize.width;`,`    SIZE.height = msg.data.resize.height;`,`  } else if (msg.data.canvas) {`,`    SIZE.width = msg.data.canvas.width;`,`    SIZE.height = msg.data.canvas.height;`,`    CONFETTI = module.exports.create(msg.data.canvas);`,`  }`,`}`].join(`
`);try{t=new Worker(URL.createObjectURL(new Blob([o])))}catch(e){return typeof console<`u`&&typeof console.warn==`function`&&console.warn(`🎊 Could not load worker`,e),null}(function(e){function t(t,n){e.postMessage({options:t||{},callback:n})}e.init=function(t){var n=t.transferControlToOffscreen();e.postMessage({canvas:n},[n])},e.fire=function(r,a,o){if(n)return t(r,null),n;var s=Math.random().toString(36).slice(2);return n=c(function(a){function c(t){t.data.callback===s&&(delete i[s],e.removeEventListener(`message`,c),n=null,l.clear(),o(),a())}e.addEventListener(`message`,c),t(r,s),i[s]=c.bind(null,{data:{callback:s}})})},e.reset=function(){for(var t in e.postMessage({reset:!0}),i)i[t](),delete i[t]}})(t)}return t}})(),f={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:[`square`,`circle`],zIndex:100,colors:[`#26ccff`,`#a25afd`,`#ff5e7e`,`#88ff5a`,`#fcff42`,`#ffa62d`,`#ff36ff`],disableForReducedMotion:!1,scalar:1};function p(e,t,n){return function(e,t){return t?t(e):e}(e&&e[t]!=null?e[t]:f[t],n)}function m(e){return e<0?0:Math.floor(e)}function h(e,t){return Math.floor(Math.random()*(t-e))+e}function g(e){return parseInt(e,16)}function _(e){return e.map(v)}function v(e){var t=String(e).replace(/[^0-9a-f]/gi,``);return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:g(t.substring(0,2)),g:g(t.substring(2,4)),b:g(t.substring(4,6))}}function y(e){var t=p(e,`origin`,Object);return t.x=p(t,`x`,Number),t.y=p(t,`y`,Number),t}function b(e){e.width=document.documentElement.clientWidth,e.height=document.documentElement.clientHeight}function x(e){var t=e.getBoundingClientRect();e.width=t.width,e.height=t.height}function S(e){var t=e.angle*(Math.PI/180),n=e.spread*(Math.PI/180);return{x:e.x,y:e.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:e.startVelocity*.5+Math.random()*e.startVelocity,angle2D:-t+(.5*n-Math.random()*n),tiltAngle:(Math.random()*.5+.25)*Math.PI,color:e.color,shape:e.shape,tick:0,totalTicks:e.ticks,decay:e.decay,drift:e.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:e.gravity*3,ovalScalar:.6,scalar:e.scalar,flat:e.flat}}function C(e,n){var s=!e,f=!!p(n||{},`resize`),g=!1,v=p(n,`disableForReducedMotion`,Boolean),C=a&&p(n||{},`useWorker`)?d():null,w=s?b:x,T=e&&C?!!e.__confetti_initialized:!1,E=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion)`).matches,D;function O(n){var a=v||p(n,`disableForReducedMotion`,Boolean),d=p(n,`zIndex`,Number);if(a&&E)return c(function(e){e()});s&&D?e=D.canvas:s&&!e&&(e=function(e){var t=document.createElement(`canvas`);return t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`,t.style.pointerEvents=`none`,t.style.zIndex=e,t}(d),document.body.appendChild(e)),f&&!T&&w(e);var b={width:e.width,height:e.height};function x(){if(C){var t={getBoundingClientRect:function(){if(!s)return e.getBoundingClientRect()}};w(t),C.postMessage({resize:{width:t.width,height:t.height}})}else b.width=b.height=null}function O(){D=null,f&&(g=!1,t.removeEventListener(`resize`,x)),s&&e&&(document.body.contains(e)&&document.body.removeChild(e),e=null,T=!1)}return C&&!T&&C.init(e),T=!0,C&&(e.__confetti_initialized=!0),f&&!g&&(g=!0,t.addEventListener(`resize`,x,!1)),C?C.fire(n,b,O):function(t,n,a){for(var s=p(t,`particleCount`,m),d=p(t,`angle`,Number),f=p(t,`spread`,Number),g=p(t,`startVelocity`,Number),v=p(t,`decay`,Number),b=p(t,`gravity`,Number),x=p(t,`drift`,Number),C=p(t,`colors`,_),T=p(t,`ticks`,Number),E=p(t,`shapes`),O=p(t,`scalar`),k=!!p(t,`flat`),A=y(t),j=s,ee=[],M=e.width*A.x,te=e.height*A.y;j--;)ee.push(S({x:M,y:te,angle:d,spread:f,startVelocity:g,color:C[j%C.length],shape:E[h(0,E.length)],ticks:T,decay:v,gravity:b,drift:x,scalar:O,flat:k}));return D?D.addFettis(ee):(D=function(e,t,n,a,s){var d=t.slice(),f=e.getContext(`2d`),p,m,h=c(function(t){function c(){p=m=null,f.clearRect(0,0,a.width,a.height),l.clear(),s(),t()}function h(){r&&(a.width!==i.width||a.height!==i.height)&&(a.width=e.width=i.width,a.height=e.height=i.height),!a.width&&!a.height&&(n(e),a.width=e.width,a.height=e.height),f.clearRect(0,0,a.width,a.height),(d=d.filter(function(e){return function(e,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var n=t.tick++/t.totalTicks,r=t.x+t.random*t.tiltCos,i=t.y+t.random*t.tiltSin,a=t.wobbleX+t.random*t.tiltCos,s=t.wobbleY+t.random*t.tiltSin;if(e.fillStyle=`rgba(`+t.color.r+`, `+t.color.g+`, `+t.color.b+`, `+(1-n)+`)`,e.beginPath(),o&&t.shape.type===`path`&&typeof t.shape.path==`string`&&Array.isArray(t.shape.matrix))e.fill(function(e,t,n,r,i,a,o){var s=new Path2D(e),c=new Path2D;c.addPath(s,new DOMMatrix(t));var l=new Path2D;return l.addPath(c,new DOMMatrix([Math.cos(o)*i,Math.sin(o)*i,-Math.sin(o)*a,Math.cos(o)*a,n,r])),l}(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(a-r)*.1,Math.abs(s-i)*.1,Math.PI/10*t.wobble));else if(t.shape.type===`bitmap`){var c=Math.PI/10*t.wobble,u=Math.abs(a-r)*.1,d=Math.abs(s-i)*.1,f=t.shape.bitmap.width*t.scalar,p=t.shape.bitmap.height*t.scalar,m=new DOMMatrix([Math.cos(c)*u,Math.sin(c)*u,-Math.sin(c)*d,Math.cos(c)*d,t.x,t.y]);m.multiplySelf(new DOMMatrix(t.shape.matrix));var h=e.createPattern(l.transform(t.shape.bitmap),`no-repeat`);h.setTransform(m),e.globalAlpha=1-n,e.fillStyle=h,e.fillRect(t.x-f/2,t.y-p/2,f,p),e.globalAlpha=1}else if(t.shape===`circle`)e.ellipse?e.ellipse(t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):function(e,t,n,r,i,a,o,s,c){e.save(),e.translate(t,n),e.rotate(a),e.scale(r,i),e.arc(0,0,1,o,s,c),e.restore()}(e,t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape===`star`)for(var g=Math.PI/2*3,_=4*t.scalar,v=8*t.scalar,y=t.x,b=t.y,x=5,S=Math.PI/x;x--;)y=t.x+Math.cos(g)*v,b=t.y+Math.sin(g)*v,e.lineTo(y,b),g+=S,y=t.x+Math.cos(g)*_,b=t.y+Math.sin(g)*_,e.lineTo(y,b),g+=S;else e.moveTo(Math.floor(t.x),Math.floor(t.y)),e.lineTo(Math.floor(t.wobbleX),Math.floor(i)),e.lineTo(Math.floor(a),Math.floor(s)),e.lineTo(Math.floor(r),Math.floor(t.wobbleY));return e.closePath(),e.fill(),t.tick<t.totalTicks}(f,e)})).length?p=u.frame(h):c()}p=u.frame(h),m=c});return{addFettis:function(e){return d=d.concat(e),h},canvas:e,promise:h,reset:function(){p&&u.cancel(p),m&&m()}}}(e,ee,w,n,a)).promise}(n,b,O)}return O.reset=function(){C&&C.reset(),D&&D.reset()},O}var w;function T(){return w||=C(null,{useWorker:!0,resize:!0})}n.exports=function(){return T().apply(this,arguments)},n.exports.reset=function(){T().reset()},n.exports.create=C,n.exports.shapeFromPath=function(e){if(!o)throw Error(`path confetti are not supported in this browser`);var t,n;typeof e==`string`?t=e:(t=e.path,n=e.matrix);var r=new Path2D(t),i=document.createElement(`canvas`).getContext(`2d`);if(!n){for(var a=1e3,s=a,c=a,l=0,u=0,d,f,p=0;p<a;p+=2)for(var m=0;m<a;m+=2)i.isPointInPath(r,p,m,`nonzero`)&&(s=Math.min(s,p),c=Math.min(c,m),l=Math.max(l,p),u=Math.max(u,m));d=l-s,f=u-c;var h=10,g=Math.min(h/d,h/f);n=[g,0,0,g,-Math.round(d/2+s)*g,-Math.round(f/2+c)*g]}return{type:`path`,path:t,matrix:n}},n.exports.shapeFromText=function(e){var t,n=1,r=`#000000`,i=`"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif`;typeof e==`string`?t=e:(t=e.text,n=`scalar`in e?e.scalar:n,i=`fontFamily`in e?e.fontFamily:i,r=`color`in e?e.color:r);var a=10*n,o=``+a+`px `+i,s=new OffscreenCanvas(a,a),c=s.getContext(`2d`);c.font=o;var l=c.measureText(t),u=Math.ceil(l.actualBoundingBoxRight+l.actualBoundingBoxLeft),d=Math.ceil(l.actualBoundingBoxAscent+l.actualBoundingBoxDescent),f=l.actualBoundingBoxLeft+2,p=l.actualBoundingBoxAscent+2;u+=4,d+=4,s=new OffscreenCanvas(u,d),c=s.getContext(`2d`),c.font=o,c.fillStyle=r,c.fillText(t,f,p);var m=1/n;return{type:`bitmap`,bitmap:s.transferToImageBitmap(),matrix:[m,0,0,m,-u*m/2,-d*m/2]}}})((function(){return typeof window<`u`?window:typeof self<`u`?self:this||{}})(),aw,!1);var ow=aw.exports;

/* === QA TRACKER CUSTOM MODULE v9 (Clean Decluttered Aurora Edition + Collapsible Map + Firebase RTDB) === */
const QA_FB_CONFIG = {
  apiKey: "AIzaSyCenz5obKT-KDP8QOCtB8DnpqMsdqBLLi4",
  authDomain: "qa-track-951b7.firebaseapp.com",
  databaseURL: "https://qa-track-951b7-default-rtdb.firebaseio.com",
  projectId: "qa-track-951b7",
  storageBucket: "qa-track-951b7.firebasestorage.app",
  messagingSenderId: "571744833489",
  appId: "1:571744833489:web:add4d8644a0542784d9af0",
  measurementId: "G-F0TQ51BN0D"
};

const QA_STORAGE_KEY = "qa-tracker-state-v1";
const QA_AUTH_KEY = "qa-tracker-auth-v1";
const QA_BASELINE_TS = "2026-01-01T00:00:00.000Z";
const QA_LEGACY_BASELINE_TS = "2026-12-27T00:00:00.000Z";
const QA_CLIENT_ID = "cli-" + Math.random().toString(36).slice(2, 10) + "-" + Date.now().toString(36);
const QA_DEFAULT_FORECAST = {
  mode: "lessons",
  lessonsRate: 5,
  lessonsPeriod: "week",
  hoursRate: 1,
  hoursPeriod: "day",
  avgMinutesPerLesson: 45,
  useTypeWeights: true
};

const IcSettings = Q("settings", [
  ["path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z", key: "s1" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "s2" }]
]);
const IcLock = Q("lock", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "l1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "l2" }]
]);
const IcLogOut = Q("log-out", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "o1" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "o2" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "o3" }]
]);
const IcCloud = Q("cloud", [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "c1" }]
]);
const IcEye = Q("eye", [
  ["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0", key: "e1" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "e2" }]
]);
const IcEyeOff = Q("eye-off", [
  ["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49", key: "eo1" }],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "eo2" }],
  ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143", key: "eo3" }],
  ["path", { d: "m2 2 20 20", key: "eo4" }]
]);
const IcKey = Q("key-round", [
  ["path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z", key: "k1" }],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "k2" }]
]);
const IcList = Q("list", [
  ["path", { d: "M3 12h.01", key: "ls1" }],
  ["path", { d: "M3 18h.01", key: "ls2" }],
  ["path", { d: "M3 6h.01", key: "ls3" }],
  ["path", { d: "M8 12h13", key: "ls4" }],
  ["path", { d: "M8 18h13", key: "ls5" }],
  ["path", { d: "M8 6h13", key: "ls6" }]
]);
const IcArrowUp = Q("arrow-up", [
  ["path", { d: "m5 12 7-7 7 7", key: "au1" }],
  ["path", { d: "M12 19V5", key: "au2" }]
]);
const IcSparkles = Q("sparkles", [
  ["path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z", key: "sp1" }],
  ["path", { d: "M20 3v4", key: "sp2" }],
  ["path", { d: "M22 5h-4", key: "sp3" }]
]);
const IcZap = Q("zap", [
  ["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z", key: "zp1" }]
]);
const IcNote = Q("sticky-note", [
  ["path", { d: "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z", key: "nt1" }],
  ["path", { d: "M15 3v4a2 2 0 0 0 2 2h4", key: "nt2" }]
]);
const IcDownload = Q("download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "dl1" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "dl2" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "dl3" }]
]);
const IcUpload = Q("upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ul1" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "ul2" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "ul3" }]
]);
const IcLocate = Q("locate-fixed", [
  ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "lc1" }],
  ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "lc2" }],
  ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "lc3" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "lc4" }],
  ["circle", { cx: "12", cy: "12", r: "7", key: "lc5" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "lc6" }]
]);


function qaHashPass(str) {
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return "h1_" + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

let qaFbPromise = null;
function qaGetFirebase() {
  if (!qaFbPromise) {
    qaFbPromise = Promise.all([
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js")
    ]).then(([appMod, dbMod]) => {
      const app = appMod.initializeApp(QA_FB_CONFIG);
      const db = dbMod.getDatabase(app);
      return {
        db,
        ref: dbMod.ref,
        get: dbMod.get,
        set: dbMod.set,
        onValue: dbMod.onValue
      };
    }).catch((err) => {
      qaFbPromise = null;
      throw err;
    });
  }
  return qaFbPromise;
}

function qaExtractPassword(val) {
  if (val === null || val === undefined) return null;
  if (typeof val === "string") return val.length > 0 ? val : null;
  if (typeof val === "number") return String(val);
  if (typeof val === "object" && val.password !== undefined && val.password !== null) {
    const s = String(val.password);
    return s.length > 0 ? s : null;
  }
  return null;
}

function qaDateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function qaShiftDate(key, delta) {
  const [yr, mo, dy] = key.split("-").map(Number);
  const dt = new Date(yr, mo - 1, dy);
  dt.setDate(dt.getDate() + delta);
  return qaDateKey(dt);
}

function qaIsActiveDay(state, key) {
  const entry = state.activityDates[key];
  return !!(entry && (entry.lessons > 0 || entry.reviews > 0));
}

function qaCalcStreak(state) {
  const today = qaDateKey();
  const yesterday = qaShiftDate(today, -1);
  let cur = qaIsActiveDay(state, today) ? today : qaIsActiveDay(state, yesterday) ? yesterday : null;
  if (!cur) return 0;
  let count = 0;
  while (qaIsActiveDay(state, cur)) {
    count += 1;
    cur = qaShiftDate(cur, -1);
    if (count > 3650) break;
  }
  return count;
}

function qaCalcBestStreak(activityDates) {
  const activeKeys = Object.entries(activityDates || {})
    .filter(([k, val]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && val && (val.lessons > 0 || val.reviews > 0))
    .map(([k]) => k)
    .sort();
  let best = 0;
  let cur = 0;
  let prev = null;
  for (const k of activeKeys) {
    if (prev && qaShiftDate(prev, 1) === k) cur += 1;
    else cur = 1;
    if (cur > best) best = cur;
    prev = k;
  }
  return best;
}

function qaIsObj(x) {
  return typeof x === "object" && !!x && !Array.isArray(x);
}

function qaClamp(val, min, max, fallback) {
  const n = typeof val === "number" ? val : Number(val);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

function qaDefaultState() {
  const completedIds = {};
  for (const step of l5) {
    if (step.normalized_status === "выполнено") {
      completedIds[step.id] = QA_BASELINE_TS;
    }
  }
  return {
    version: 2,
    completedIds,
    reviewIds: {},
    notes: {},
    kbFavorites: {},
    kbFontSize: "md",
    forecast: { ...QA_DEFAULT_FORECAST },
    activityDates: {},
    bestStreak: 0,
    theme: "system",
    accent: "indigo",
    soundEnabled: true,
    fxEnabled: true,
    updatedAt: new Date().toISOString()
  };
}

function qaNormalizeState(base, raw) {
  if (!qaIsObj(raw)) return base;
  const completedIds = {};
  if (qaIsObj(raw.completedIds)) {
    for (const [k, val] of Object.entries(raw.completedIds)) {
      if (typeof val === "string") completedIds[k] = val;
      else if (val === true) completedIds[k] = new Date().toISOString();
    }
  } else {
    Object.assign(completedIds, base.completedIds);
  }
  const reviewIds = {};
  if (qaIsObj(raw.reviewIds)) {
    for (const [k, val] of Object.entries(raw.reviewIds)) {
      if (completedIds[k]) continue; // completed takes precedence
      if (typeof val === "string") reviewIds[k] = val;
      else if (val === true) reviewIds[k] = new Date().toISOString();
    }
  }
  const notes = {};
  if (qaIsObj(raw.notes)) {
    for (const [k, val] of Object.entries(raw.notes)) {
      if (typeof val === "string") {
        const trimmed = val.trim().slice(0, 2000);
        if (trimmed) notes[k] = trimmed;
      }
    }
  }
  const kbFavorites = {};
  if (qaIsObj(raw.kbFavorites)) {
    for (const [k, val] of Object.entries(raw.kbFavorites)) {
      if (val === true) kbFavorites[k] = true;
    }
  }
  const activityDates = {};
  if (qaIsObj(raw.activityDates)) {
    for (const [k, val] of Object.entries(raw.activityDates)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && qaIsObj(val)) {
        const lessons = qaClamp(val.lessons, 0, 500, 0);
        const reviews = qaClamp(val.reviews, 0, 500, 0);
        if (lessons > 0 || reviews > 0) activityDates[k] = { lessons, reviews };
      }
    }
  }
  const fc = qaIsObj(raw.forecast) ? raw.forecast : {};
  const theme = raw.theme === "light" || raw.theme === "dark" || raw.theme === "system" ? raw.theme : "system";
  const accent = raw.accent === "indigo" || raw.accent === "emerald" || raw.accent === "sky" || raw.accent === "rose" ? raw.accent : "indigo";
  const kbFontSize = raw.kbFontSize === "sm" || raw.kbFontSize === "md" || raw.kbFontSize === "lg" ? raw.kbFontSize : "md";
  return {
    version: 2,
    completedIds,
    reviewIds,
    notes,
    kbFavorites,
    kbFontSize,
    forecast: {
      mode: fc.mode === "time" ? "time" : "lessons",
      lessonsRate: qaClamp(fc.lessonsRate, 0.5, 100, QA_DEFAULT_FORECAST.lessonsRate),
      lessonsPeriod: fc.lessonsPeriod === "day" ? "day" : "week",
      hoursRate: qaClamp(fc.hoursRate, 0.25, 80, QA_DEFAULT_FORECAST.hoursRate),
      hoursPeriod: fc.hoursPeriod === "week" ? "week" : "day",
      avgMinutesPerLesson: qaClamp(fc.avgMinutesPerLesson, 5, 240, QA_DEFAULT_FORECAST.avgMinutesPerLesson),
      useTypeWeights: typeof fc.useTypeWeights === "boolean" ? fc.useTypeWeights : QA_DEFAULT_FORECAST.useTypeWeights
    },
    activityDates,
    bestStreak: qaClamp(raw.bestStreak, 0, 3650, 0),
    theme,
    accent,
    soundEnabled: typeof raw.soundEnabled === "boolean" ? raw.soundEnabled : true,
    fxEnabled: typeof raw.fxEnabled === "boolean" ? raw.fxEnabled : true,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString()
  };
}

function qaLoadLocalState() {
  try {
    const raw = localStorage.getItem(QA_STORAGE_KEY);
    if (!raw) return qaDefaultState();
    return qaNormalizeState(qaDefaultState(), JSON.parse(raw));
  } catch {
    return qaDefaultState();
  }
}

function qaSaveLocalState(state) {
  try {
    localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function qaGetTodayIds(idMap) {
  const today = qaDateKey();
  const ids = [];
  for (const [id, ts] of Object.entries(idMap || {})) {
    if (typeof ts !== "string") continue;
    if (ts === QA_BASELINE_TS || ts === QA_LEGACY_BASELINE_TS) continue;
    const d = new Date(ts);
    if (!Number.isNaN(d.getTime()) && qaDateKey(d) === today) {
      ids.push(id);
    }
  }
  return ids;
}

function qaCalcForecast(remainingSteps, forecast, validUntilStr) {
  const count = remainingSteps.length;
  const totalMinutes = forecast.useTypeWeights
    ? remainingSteps.reduce((acc, s) => acc + (a5[s.type] ?? forecast.avgMinutesPerLesson), 0)
    : count * forecast.avgMinutesPerLesson;
  const remainingHours = Math.round((totalMinutes / 60) * 10) / 10;
  let accessEndDate = null;
  const m = validUntilStr && validUntilStr.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (m) accessEndDate = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));

  if (count === 0) {
    return {
      remainingCount: 0,
      remainingMinutes: 0,
      remainingHours: 0,
      daysNeeded: 0,
      weeksNeeded: 0,
      completionDate: new Date(),
      formattedDate: "Курс полностью пройден",
      accessEndDate,
      daysVsAccess: null,
      requiredLessonsPerWeekForAccess: null,
      isComplete: true
    };
  }
  let daysNeeded = 0;
  if (forecast.mode === "lessons") {
    const perDay = forecast.lessonsPeriod === "day" ? forecast.lessonsRate : forecast.lessonsRate / 7;
    daysNeeded = Math.ceil(count / Math.max(perDay, 1 / 365));
  } else {
    const hoursPerDay = forecast.hoursPeriod === "day" ? forecast.hoursRate : forecast.hoursRate / 7;
    daysNeeded = Math.ceil(totalMinutes / Math.max(hoursPerDay * 60, 1));
  }
  const weeksNeeded = Math.round((daysNeeded / 7) * 10) / 10;
  const finish = new Date();
  finish.setHours(0, 0, 0, 0);
  finish.setDate(finish.getDate() + daysNeeded);
  const formattedDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(finish);
  let daysVsAccess = null;
  let requiredLessonsPerWeekForAccess = null;
  if (accessEndDate) {
    const now0 = new Date();
    now0.setHours(0, 0, 0, 0);
    daysVsAccess = Math.round((accessEndDate.getTime() - finish.getTime()) / 86400000);
    const daysLeft = Math.max(1, Math.round((accessEndDate.getTime() - now0.getTime()) / 86400000));
    requiredLessonsPerWeekForAccess = Math.ceil((count / daysLeft) * 7);
  }
  return {
    remainingCount: count,
    remainingMinutes: totalMinutes,
    remainingHours,
    daysNeeded,
    weeksNeeded,
    completionDate: finish,
    formattedDate,
    accessEndDate,
    daysVsAccess,
    requiredLessonsPerWeekForAccess,
    isComplete: false
  };
}

function qaReducedMotion() {
  return typeof window === "undefined" || !window.matchMedia ? false : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function qaHaptic(pattern = 10, enabled = true) {
  if (!enabled || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  try { navigator.vibrate(pattern); } catch {}
}

function QaScrollRail({ enabled = true }) {
  const [ratio, setRatio] = v.useState(0);
  v.useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setRatio(max > 20 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);
  if (!enabled) return null;
  return J.jsx("div", {
    className: "qa-scroll-rail",
    "aria-hidden": "true",
    children: J.jsx("div", {
      className: "qa-scroll-rail-fill",
      style: { transform: `scaleX(${ratio})` }
    })
  });
}

function QaTapRippleLayer({ enabled = true }) {
  const [rings, setRings] = v.useState([]);
  v.useEffect(() => {
    if (!enabled || qaReducedMotion()) return;
    const onDown = (ev) => {
      const target = ev.target?.closest?.("button, a, label, [role='button']");
      if (!target) return;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setRings((prev) => [...prev.slice(-4), { id, x: ev.clientX, y: ev.clientY }]);
      window.setTimeout(() => {
        setRings((prev) => prev.filter((r) => r.id !== id));
      }, 560);
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, [enabled]);
  if (!enabled || rings.length === 0) return null;
  return J.jsx("div", {
    className: "qa-tap-layer",
    "aria-hidden": "true",
    children: rings.map((r) =>
      J.jsx("span", {
        className: "qa-tap-ring",
        style: { left: `${r.x}px`, top: `${r.y}px` }
      }, r.id)
    )
  });
}

function qaInitialExpanded() {
  return new Set();
}


/* === MODERN AURORA UI TOOLKIT (Soft Chime SFX + Aurora Mesh + Circular Ring + Spotlight + Floating Pills) === */
let qaAudioCtx = null;
function qaPlaySfx(kind, enabled) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!qaAudioCtx) qaAudioCtx = new AudioCtx();
    if (qaAudioCtx.state === "suspended") qaAudioCtx.resume().catch(() => {});
    const ctx = qaAudioCtx;
    const now = ctx.currentTime;

    const chime = (freq, startOffset, dur, vol = 0.05, type = "sine") => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.03);
    };

    if (kind === "done") {
      chime(587.33, 0, 0.16, 0.045, "sine");
      chime(880.0, 0.07, 0.24, 0.048, "sine");
    } else if (kind === "review") {
      chime(493.88, 0, 0.14, 0.04, "sine");
      chime(659.25, 0.08, 0.22, 0.04, "triangle");
    } else if (kind === "levelup") {
      chime(523.25, 0, 0.18, 0.045, "sine");
      chime(659.25, 0.09, 0.18, 0.045, "sine");
      chime(783.99, 0.18, 0.22, 0.048, "sine");
      chime(1046.5, 0.28, 0.38, 0.052, "sine");
    } else if (kind === "undo") {
      chime(440, 0, 0.1, 0.032, "sine");
      chime(349.23, 0.06, 0.14, 0.028, "sine");
    } else if (kind === "click") {
      chime(680, 0, 0.045, 0.018, "sine");
    }
  } catch {}
}

function qaCalcRpgStats(completedCount, totalCount) {
  const stepsPerLevel = 18;
  const level = Math.floor(completedCount / stepsPerLevel) + 1;
  const currentXp = completedCount % stepsPerLevel;
  const maxXp = stepsPerLevel;
  const xpRatio = completedCount >= totalCount ? 1 : currentXp / maxXp;
  const ranks = [
    { min: 0,   name: "QA Новичок" },
    { min: 40,  name: "Стажёр QA" },
    { min: 90,  name: "Junior QA" },
    { min: 145, name: "Manual QA" },
    { min: 205, name: "QA Инженер" },
    { min: 265, name: "Python QA" },
    { min: 320, name: "Auto QA Pro" },
    { min: 367, name: "Senior QA Lead" }
  ];
  let rank = ranks[0].name;
  for (const r of ranks) {
    if (completedCount >= r.min) rank = r.name;
  }
  return {
    level,
    rank,
    currentXp,
    maxXp,
    xpRatio,
    toNext: completedCount >= totalCount ? 0 : maxXp - currentXp
  };
}

function QaAuroraBg({ enabled = true, variant = "hero" }) {
  if (!enabled) return null;
  const isAuth = variant === "auth";
  return J.jsxs("div", {
    className: `qa-aurora pointer-events-none ${isAuth ? "qa-aurora-auth" : ""}`,
    "aria-hidden": "true",
    children: [
      J.jsx("span", { className: "qa-orb qa-orb-1" }),
      J.jsx("span", { className: "qa-orb qa-orb-2" }),
      J.jsx("span", { className: "qa-orb qa-orb-3" })
    ]
  });
}

function QaCircularGauge({ doneRatio, reviewRatio, size = 66 }) {
  const stroke = 5.5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clampedDone = Math.min(1, Math.max(0, doneRatio));
  const clampedRev = Math.min(1 - clampedDone, Math.max(0, reviewRatio));
  const doneLen = circ * clampedDone;
  const revLen = circ * clampedRev;
  return J.jsxs("svg", {
    width: String(size),
    height: String(size),
    viewBox: `0 0 ${size} ${size}`,
    className: "qa-ring-svg shrink-0",
    "aria-hidden": "true",
    children: [
      J.jsx("circle", {
        cx: size / 2,
        cy: size / 2,
        r,
        fill: "none",
        stroke: "var(--ring-track)",
        strokeWidth: stroke
      }),
      revLen > 0.5 && J.jsx("circle", {
        cx: size / 2,
        cy: size / 2,
        r,
        fill: "none",
        stroke: "var(--review-bright)",
        strokeWidth: stroke,
        strokeLinecap: "round",
        strokeDasharray: `${revLen} ${circ}`,
        strokeDashoffset: -doneLen,
        transform: `rotate(-90 ${size / 2} ${size / 2})`,
        style: { transition: "stroke-dasharray 0.6s cubic-bezier(0.16, 1, 0.3, 1), stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }
      }),
      doneLen > 0.5 && J.jsx("circle", {
        cx: size / 2,
        cy: size / 2,
        r,
        fill: "none",
        stroke: "var(--pass-bright)",
        strokeWidth: stroke,
        strokeLinecap: "round",
        strokeDasharray: `${doneLen} ${circ}`,
        transform: `rotate(-90 ${size / 2} ${size / 2})`,
        style: { transition: "stroke-dasharray 0.65s cubic-bezier(0.16, 1, 0.3, 1)" }
      })
    ]
  });
}

function qaUseSpotlight(enabled = true) {
  const onPointerMove = v.useCallback((ev) => {
    if (!enabled || ev.pointerType === "touch") return;
    const el = ev.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${Math.round(ev.clientX - rect.left)}px`);
    el.style.setProperty("--my", `${Math.round(ev.clientY - rect.top)}px`);
  }, [enabled]);
  return enabled ? { onPointerMove } : {};
}

function QaBrandLogo({ size = 18 }) {
  return J.jsx("svg", {
    width: String(size),
    height: String(size),
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    children: J.jsx("path", {
      d: "M4.5 12.5L9.5 17.5L19.5 6.5",
      stroke: "currentColor",
      strokeWidth: "2.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}

function QaFeedbackChips({ popups }) {
  return J.jsx("div", {
    className: "qa-xp-layer pointer-events-none",
    "aria-hidden": "true",
    children: J.jsx(s2, {
      children: popups.map((p) => {
        const toneCls = p.tone === "review" ? "qa-xp-review" : p.tone === "celebrate" ? "qa-xp-celebrate" : "qa-xp-pass";
        return J.jsx(Y.div, {
          initial: { opacity: 0, y: 16, scale: 0.88 },
          animate: { opacity: [0, 1, 1, 0], y: -44, scale: [0.88, 1.03, 1, 0.98] },
          exit: { opacity: 0 },
          transition: { duration: 1.25, ease: wx },
          className: `qa-xp-chip ${toneCls}`,
          style: { left: `${p.x}%` },
          children: p.text
        }, p.id);
      })
    })
  });
}

function QaScrollTopBtn({ onClickSfx }) {
  const [show, setShow] = v.useState(false);
  v.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return J.jsx(s2, {
    children: show && J.jsx(Y.button, {
      type: "button",
      initial: { opacity: 0, y: 14, scale: 0.88 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: 10, scale: 0.88 },
      whileHover: { y: -2 },
      whileTap: { scale: 0.92 },
      transition: Ex.snappy,
      onClick: () => { onClickSfx?.(); window.scrollTo({ top: 0, behavior: "smooth" }); },
      "aria-label": "Наверх",
      title: "Наверх",
      className: "qa-scroll-top fixed bottom-4 right-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md sm:bottom-5 sm:right-5",
      style: {
        backgroundColor: "color-mix(in oklab, var(--bg-sheet) 90%, transparent)",
        borderColor: "var(--border)",
        color: "var(--text)"
      },
      children: J.jsx(IcArrowUp, { className: "h-4 w-4", "aria-hidden": "true" })
    })
  });
}

/* === CONFIRM DIALOG === */
function QaConfirmDialog({ open, tone, title, description, confirmLabel, onClose, onConfirm }) {
  const ref = v.useRef(null);
  v.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  v.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleClose = () => {
      const val = el.returnValue;
      el.returnValue = "";
      if (val === "confirm") onConfirm();
      onClose();
    };
    el.addEventListener("close", handleClose);
    let downOutside = false;
    const isOutside = (ev) => {
      const rect = el.getBoundingClientRect();
      return ev.clientX < rect.left || ev.clientX > rect.right || ev.clientY < rect.top || ev.clientY > rect.bottom;
    };
    const onDown = (ev) => { downOutside = isOutside(ev); };
    const onUp = (ev) => { if (downOutside && isOutside(ev)) el.close("cancel"); };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("close", handleClose);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
    };
  }, [onClose, onConfirm]);
  const isWarning = tone === "warning";
  return J.jsx("dialog", {
    ref,
    closedby: "any",
    "aria-labelledby": "qa-confirm-title",
    className: "app-dialog !w-[min(440px,calc(100vw-24px))]",
    children: J.jsxs("div", {
      className: "p-6",
      children: [
        J.jsx("div", {
          className: "flex h-11 w-11 items-center justify-center rounded-[12px]",
          style: {
            backgroundColor: isWarning ? "var(--review-soft)" : "var(--danger-soft)",
            color: isWarning ? "var(--review)" : "var(--danger)"
          },
          children: J.jsx(px, { className: "h-5 w-5", "aria-hidden": "true" })
        }),
        J.jsx("h1", {
          id: "qa-confirm-title",
          className: "mt-4 text-lg font-extrabold tracking-tight",
          children: title
        }),
        J.jsx("p", {
          className: "mt-2 text-sm leading-relaxed",
          style: { color: "var(--text-secondary)" },
          children: description
        }),
        J.jsxs("form", {
          method: "dialog",
          className: "mt-6 flex items-center justify-end gap-2",
          children: [
            J.jsx("button", {
              value: "cancel",
              autoFocus: true,
              className: "h-10 cursor-pointer rounded-[10px] border px-4 text-xs font-semibold hover:bg-black/[0.03] dark:hover:bg-white/[0.05]",
              style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border-strong)" },
              children: "Отмена"
            }),
            J.jsx("button", {
              value: "confirm",
              className: "h-10 cursor-pointer rounded-[10px] px-4 text-xs font-semibold text-white hover:opacity-90",
              style: { backgroundColor: isWarning ? "#b45309" : "#dc2626" },
              children: confirmLabel
            })
          ]
        })
      ]
    })
  });
}

/* === AUTH GATE SCREEN === */
function QaAuthScreen({ mode, errorText, busy, onLogin, onSetupPassword, onRetry }) {
  const [pass, setPass] = v.useState("");
  const [confirmPass, setConfirmPass] = v.useState("");
  const [showPass, setShowPass] = v.useState(false);
  const [localError, setLocalError] = v.useState("");

  const handleSubmit = (ev) => {
    ev.preventDefault();
    setLocalError("");
    const trimmed = pass.trim();
    if (mode === "setup") {
      if (trimmed.length < 4) {
        setLocalError("Придумайте пароль не короче 4 символов.");
        return;
      }
      if (trimmed !== confirmPass.trim()) {
        setLocalError("Пароли не совпадают.");
        return;
      }
      onSetupPassword(trimmed);
    } else if (mode === "login") {
      if (!trimmed) {
        setLocalError("Введите пароль.");
        return;
      }
      onLogin(trimmed);
    }
  };

  const errMsg = localError || errorText;

  return J.jsxs("div", {
    className: "qa-auth-wrap hero-blueprint-surface relative overflow-hidden",
    children: [
      J.jsx(QaAuroraBg, { enabled: true, variant: "auth" }),
      J.jsxs(Y.div, {
        initial: { opacity: 0, y: 16, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.3, ease: wx },
        className: "sheet qa-auth-card qa-border-beam qa-spotlight rounded-[18px]",
      children: [
        J.jsxs("div", {
          className: "flex items-center gap-3",
          children: [
            J.jsx("span", {
              className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]",
              style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
              children: J.jsx(IcLock, { className: "h-5 w-5", "aria-hidden": "true" })
            }),
            J.jsxs("div", {
              children: [
                J.jsx("div", { className: "text-[16px] font-extrabold tracking-tight", children: "QA Трекер" }),
                J.jsx("div", { className: "text-xs", style: { color: "var(--text-muted)" }, children: "Синхронизация с Firebase" })
              ]
            })
          ]
        }),

        mode === "loading" && J.jsxs("div", {
          role: "status",
          "aria-live": "polite",
          className: "py-10 text-center",
          children: [
            J.jsx("div", {
              className: "mx-auto h-8 w-8 animate-spin rounded-full border-2 border-t-transparent",
              style: { borderColor: "var(--border)", borderTopColor: "var(--accent)" }
            }),
            J.jsx("p", {
              className: "mt-3 text-sm font-medium",
              style: { color: "var(--text-secondary)" },
              children: "Подключаемся к базе данных…"
            })
          ]
        }),

        mode === "error" && J.jsxs("div", {
          className: "mt-5 space-y-4",
          children: [
            J.jsxs("div", {
              className: "rounded-[12px] border p-3.5 text-xs leading-relaxed",
              style: { backgroundColor: "var(--danger-soft)", borderColor: "transparent", color: "var(--danger)" },
              children: [
                J.jsx("div", { className: "font-bold", children: "Не удалось подключиться к Firebase Realtime Database" }),
                J.jsx("div", { className: "mt-1", children: errMsg || "Проверьте интернет-соединение и правила доступа в Firebase Console." })
              ]
            }),
            J.jsxs("div", {
              className: "rounded-[12px] border p-3.5 text-[11.5px] leading-relaxed",
              style: { backgroundColor: "var(--bg-subtle)", borderColor: "var(--border)", color: "var(--text-secondary)" },
              children: [
                J.jsx("div", { className: "font-semibold", style: { color: "var(--text)" }, children: "Нужные правила в Realtime Database → Rules:" }),
                J.jsx("pre", {
                  className: "mt-2 overflow-x-auto rounded-[8px] p-2.5 font-mono text-[11px]",
                  style: { backgroundColor: "var(--code-bg)", color: "var(--code-text)" },
                  children: '{\n  "rules": {\n    "qa_tracker": {\n      ".read": true,\n      ".write": true\n    }\n  }\n}'
                })
              ]
            }),
            J.jsx("button", {
              type: "button",
              onClick: onRetry,
              className: "h-10 w-full cursor-pointer rounded-[10px] text-sm font-semibold transition-opacity hover:opacity-90",
              style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
              children: "Повторить подключение"
            })
          ]
        }),

        (mode === "login" || mode === "setup") && J.jsxs("form", {
          onSubmit: handleSubmit,
          className: "mt-6 space-y-5",
          children: [
            J.jsxs("div", {
              children: [
                J.jsx("h1", {
                  className: "text-xl font-extrabold tracking-tight",
                  children: mode === "setup" ? "Создайте пароль для входа" : "Вход в учётную запись"
                }),
                J.jsx("p", {
                  className: "mt-1.5 text-xs leading-relaxed",
                  style: { color: "var(--text-secondary)" },
                  children: mode === "setup"
                    ? "В базе Firebase пока не задан пароль. Задайте его сейчас — он сохранится в облаке и откроет доступ с любого устройства."
                    : "Введите пароль учётной записи, чтобы синхронизировать прогресс курса с Firebase."
                })
              ]
            }),
            J.jsxs("div", {
              className: "space-y-4",
              children: [
                J.jsxs("div", {
                  children: [
                    J.jsx("label", {
                      htmlFor: "qa-auth-pass",
                      className: "mb-2 block text-xs font-semibold",
                      style: { color: "var(--text-secondary)" },
                      children: mode === "setup" ? "Новый пароль" : "Пароль"
                    }),
                    J.jsxs("div", {
                      className: "relative",
                      children: [
                        J.jsx("input", {
                          id: "qa-auth-pass",
                          type: showPass ? "text" : "password",
                          autoComplete: mode === "setup" ? "new-password" : "current-password",
                          autoFocus: true,
                          value: pass,
                          "aria-invalid": !!errMsg,
                          "aria-describedby": errMsg ? "qa-auth-error" : undefined,
                          onChange: (e) => { setPass(e.target.value); if (localError) setLocalError(""); },
                          placeholder: mode === "setup" ? "Минимум 4 символа" : "Введите пароль…",
                          className: "qa-input qa-input-with-eye h-11 w-full rounded-[10px] border text-sm"
                        }),
                        J.jsx("button", {
                          type: "button",
                          onClick: () => setShowPass((v0) => !v0),
                          "aria-label": showPass ? "Скрыть пароль" : "Показать пароль",
                          className: "absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[8px] hover:bg-black/5 dark:hover:bg-white/5",
                          style: { color: "var(--text-muted)" },
                          children: J.jsx(showPass ? IcEyeOff : IcEye, { className: "h-4 w-4", "aria-hidden": "true" })
                        })
                      ]
                    })
                  ]
                }),
                mode === "setup" && J.jsxs("div", {
                  children: [
                    J.jsx("label", {
                      htmlFor: "qa-auth-pass2",
                      className: "mb-2 block text-xs font-semibold",
                      style: { color: "var(--text-secondary)" },
                      children: "Повторите пароль"
                    }),
                    J.jsx("input", {
                      id: "qa-auth-pass2",
                      type: showPass ? "text" : "password",
                      autoComplete: "new-password",
                      value: confirmPass,
                      onChange: (e) => { setConfirmPass(e.target.value); if (localError) setLocalError(""); },
                      placeholder: "Повторите пароль…",
                      className: "qa-input h-11 w-full rounded-[10px] border text-sm"
                    })
                  ]
                })
              ]
            }),
            errMsg && J.jsx("div", {
              id: "qa-auth-error",
              role: "alert",
              className: "rounded-[10px] px-3.5 py-2.5 text-xs font-semibold",
              style: { backgroundColor: "var(--danger-soft)", color: "var(--danger)" },
              children: errMsg
            }),
            J.jsx(Y.button, {
              whileTap: { scale: 0.98 },
              transition: Ex.snappy,
              type: "submit",
              disabled: busy,
              className: "h-11 w-full cursor-pointer rounded-[10px] text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40",
              style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
              children: busy
                ? "Проверяем…"
                : mode === "setup" ? "Сохранить пароль и войти" : "Войти"
            })
          ]
        })
      ]
    })]
  });
}

/* === HERO PROGRESS CARD (v9 Decluttered Hierarchy + Collapsible Details & 57-Module Map) === */
const QA_DETAILS_KEY = "qa-tracker-hero-details-v1";

function QaHero({ state, completedCount, reviewCount, totalCount, remainingSteps, nextStep, typeStats, streak, activeToday, onJumpToModule, onCompleteNextStep, onReviewNextStep, onFilterReview, onOpenSettings }) {
  const fx = state.fxEnabled !== false;
  const spotProps = qaUseSpotlight(fx);
  const rpg = qaCalcRpgStats(completedCount, totalCount);
  const [hoveredModId, setHoveredModId] = v.useState(null);
  const [detailsOpen, setDetailsOpen] = v.useState(() => {
    try { return localStorage.getItem(QA_DETAILS_KEY) === "1"; } catch { return false; }
  });

  const toggleDetails = () => {
    setDetailsOpen((prev) => {
      const next = !prev;
      try { localStorage.setItem(QA_DETAILS_KEY, next ? "1" : "0"); } catch {}
      return next;
    });
  };

  const ratio = totalCount > 0 ? completedCount / totalCount : 0;
  const reviewRatio = totalCount > 0 ? reviewCount / totalCount : 0;
  const totalActiveRatio = Math.min(1, ratio + reviewRatio);
  const pct = Math.round(ratio * 1000) / 10;
  const reviewPct = totalCount > 0 ? Math.round(reviewRatio * 1000) / 10 : 0;
  const untouchedCount = remainingSteps.length;
  const forecastInfo = qaCalcForecast(remainingSteps, state.forecast, i5.access_info.valid_until);

  const weekDays = v.useMemo(() => {
    const today = qaDateKey();
    const names = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
    const arr = [];
    for (let i = -6; i <= 0; i++) {
      const key = qaShiftDate(today, i);
      const [yr, mo, dy] = key.split("-").map(Number);
      const dt = new Date(yr, mo - 1, dy);
      const act = state.activityDates[key] ?? { lessons: 0, reviews: 0 };
      const lessons = act.lessons || 0;
      const reviews = act.reviews || 0;
      arr.push({
        key,
        weekday: names[dt.getDay()],
        lessons,
        reviews,
        active: lessons > 0 || reviews > 0,
        isToday: i === 0
      });
    }
    return arr;
  }, [state.activityDates]);

  const hoveredMod = hoveredModId ? c5.find((m) => m.id === hoveredModId) ?? null : null;
  const hoveredDone = hoveredMod ? hoveredMod.steps.filter((s) => !!state.completedIds[s.id]).length : 0;
  const hoveredRev = hoveredMod ? hoveredMod.steps.filter((s) => !!state.reviewIds[s.id]).length : 0;
  const closedModules = c5.filter((m) => m.steps.every((s) => !!state.completedIds[s.id])).length;
  const paceLabel = state.forecast.mode === "lessons"
    ? `${state.forecast.lessonsRate} ур./${state.forecast.lessonsPeriod === "day" ? "дн" : "нед"}`
    : `${state.forecast.hoursRate} ч/${state.forecast.hoursPeriod === "day" ? "дн" : "нед"}`;

  return J.jsxs("section", {
    ...spotProps,
    "aria-label": "Сводка прогресса и прогноз",
    className: `sheet overflow-hidden rounded-[18px] ${fx ? "qa-border-beam qa-spotlight" : ""}`,
    children: [
      /* 1. Main Clean Header */
      J.jsxs("div", {
        className: "hero-blueprint-surface relative overflow-hidden px-5 pt-5 pb-5 sm:px-7 sm:pt-6",
        children: [
          J.jsx(QaAuroraBg, { enabled: fx, variant: "hero" }),

          /* Top row: Title + Summary on left, Ring + % on right */
          J.jsxs("div", {
            className: "flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between",
            children: [
              J.jsxs("div", {
                className: "min-w-0",
                children: [
                  J.jsxs("div", {
                    className: "flex items-center gap-2 text-[12px] font-semibold",
                    style: { color: "var(--accent)" },
                    children: [
                      J.jsx(IcZap, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      J.jsxs("span", { children: ["Ур. ", rpg.level, " · ", rpg.rank] })
                    ]
                  }),
                  J.jsxs("h1", {
                    className: "mt-1.5 text-2xl font-extrabold tracking-tight sm:text-[28px] sm:leading-[1.15]",
                    children: ["Тестирование: ", completedCount, " из ", totalCount]
                  }),
                  J.jsxs("p", {
                    className: "mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]",
                    style: { color: "var(--text-secondary)" },
                    children: [
                      J.jsxs("span", {
                        children: [
                          "Модули: ",
                          J.jsx("strong", { className: "font-mono tabular-nums", style: { color: "var(--text)" }, children: closedModules }),
                          "/",
                          c5.length
                        ]
                      }),
                      reviewCount > 0 && J.jsxs(J.Fragment, {
                        children: [
                          J.jsx("span", { style: { color: "var(--text-muted)" }, "aria-hidden": "true", children: "·" }),
                          J.jsxs("button", {
                            type: "button",
                            onClick: onFilterReview,
                            className: "inline-flex cursor-pointer items-center gap-1 font-semibold hover:underline",
                            style: { color: "var(--review)" },
                            children: [
                              J.jsx(db, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                              J.jsxs("span", { children: [reviewCount, " на проверке"] })
                            ]
                          })
                        ]
                      }),
                      J.jsx("span", { style: { color: "var(--text-muted)" }, "aria-hidden": "true", children: "·" }),
                      J.jsx("span", {
                        children: untouchedCount === 0
                          ? reviewCount > 0 ? "все шаги отправлены" : "курс пройден"
                          : `осталось ${untouchedCount}`
                      })
                    ]
                  })
                ]
              }),

              J.jsxs("div", {
                className: "flex shrink-0 items-center gap-3.5",
                children: [
                  J.jsx("div", {
                    className: "qa-ring-wrap",
                    children: J.jsx(QaCircularGauge, { doneRatio: ratio, reviewRatio, size: 58 })
                  }),
                  J.jsxs("div", {
                    className: "flex flex-col items-start",
                    children: [
                      J.jsx("span", {
                        className: "qa-hero-pct font-mono text-3xl font-bold tracking-tighter tabular-nums sm:text-4xl",
                        style: { color: "var(--pass)" },
                        children: J.jsx(r5, { value: pct, decimals: pct % 1 === 0 ? 0 : 1, suffix: "%" })
                      }),
                      J.jsx("span", {
                        className: "text-[11.5px] font-medium",
                        style: { color: reviewCount > 0 ? "var(--review)" : "var(--text-muted)" },
                        children: reviewCount > 0 ? `+${reviewPct}% на проверке` : "готовности"
                      })
                    ]
                  })
                ]
              })
            ]
          }),

          /* Calm, dedicated Next Step strip */
          nextStep && J.jsxs("div", {
            className: "qa-next-strip mt-5 flex flex-col gap-2.5 rounded-[12px] border px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between",
            style: { backgroundColor: "color-mix(in oklab, var(--bg-subtle) 85%, transparent)", borderColor: "var(--border)" },
            children: [
              J.jsxs("a", {
                href: nextStep.href,
                target: "_blank",
                rel: "noopener noreferrer",
                title: `Открыть на iJunior: ${nextStep.title}`,
                className: "group flex min-w-0 flex-1 items-center gap-2 text-left",
                children: [
                  J.jsx("span", {
                    className: "qa-next-pill shrink-0 rounded-[6px] px-2 py-0.5 text-[11px] font-semibold",
                    style: { backgroundColor: "var(--accent-soft)", color: "var(--accent)" },
                    children: "Дальше"
                  }),
                  J.jsx("span", {
                    className: "min-w-0 truncate text-[13.5px] font-semibold group-hover:underline",
                    style: { color: "var(--text)" },
                    children: nextStep.title
                  }),
                  J.jsx(xb, { className: "h-3.5 w-3.5 shrink-0", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                ]
              }),
              J.jsxs("div", {
                className: "flex shrink-0 items-center gap-2",
                children: [
                  J.jsxs("button", {
                    type: "button",
                    onClick: () => onJumpToModule(nextStep.moduleId),
                    title: "Перейти к модулю этого урока",
                    "aria-label": "Перейти к модулю этого урока",
                    className: "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                    style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                    children: J.jsx(IcLocate, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                  }),
                  J.jsxs(Y.button, {
                    whileTap: { scale: 0.96 },
                    transition: Ex.snappy,
                    type: "button",
                    onClick: () => onCompleteNextStep(nextStep),
                    className: "inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 text-xs font-semibold shadow-sm transition-opacity hover:opacity-90 sm:flex-none",
                    style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
                    children: [
                      J.jsx(ab, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                      J.jsx("span", { children: "Отметить" })
                    ]
                  }),
                  J.jsxs(Y.button, {
                    whileTap: { scale: 0.96 },
                    transition: Ex.snappy,
                    type: "button",
                    onClick: () => onReviewNextStep(nextStep),
                    title: "Отправить текущий шаг на проверку",
                    className: "inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] border px-3 text-xs font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04] sm:flex-none",
                    style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--review)" },
                    children: [
                      J.jsx(db, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                      J.jsx("span", { children: "На проверку" })
                    ]
                  })
                ]
              })
            ]
          }),

          /* Slim overall progress bar + 1-click collapsible toggle for detailed stats & 57-module map */
          J.jsxs("div", {
            className: "mt-4 flex items-center gap-3",
            children: [
              J.jsxs("div", {
                className: "qa-progress-track relative h-[5px] flex-1 overflow-hidden rounded-full",
                role: "progressbar",
                "aria-valuenow": Math.round(pct),
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-label": "Общий прогресс курса",
                children: [
                  reviewCount > 0 && J.jsx(Y.div, {
                    className: "absolute inset-0 origin-left rounded-full",
                    style: { backgroundColor: "var(--review-bright)" },
                    initial: false,
                    animate: { scaleX: totalActiveRatio },
                    transition: { duration: 0.45, ease: wx }
                  }),
                  J.jsx(Y.div, {
                    className: `relative h-full origin-left rounded-full ${fx && ratio > 0 ? "qa-bar-shimmer" : ""}`,
                    style: { backgroundColor: "var(--pass-bright)" },
                    initial: false,
                    animate: { scaleX: ratio },
                    transition: { duration: 0.45, ease: wx }
                  })
                ]
              }),
              J.jsxs("button", {
                type: "button",
                onClick: toggleDetails,
                "aria-expanded": detailsOpen,
                className: "inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[7px] px-2 py-1 text-[11.5px] font-semibold transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]",
                style: { color: "var(--text-secondary)" },
                children: [
                  J.jsx("span", { children: detailsOpen ? "Скрыть карту" : "Карта и статистика" }),
                  J.jsx(w6, { className: `h-3.5 w-3.5 transition-transform duration-200 ${detailsOpen ? "rotate-180" : ""}`, "aria-hidden": "true" })
                ]
              })
            ]
          }),

          /* Collapsible Detailed Stats + 57-Module Coverage Map */
          J.jsx(s2, {
            initial: false,
            children: detailsOpen && J.jsx(Y.div, {
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1, transition: { height: { duration: 0.28, ease: wx }, opacity: { duration: 0.2, delay: 0.04 } } },
              exit: { height: 0, opacity: 0, transition: { height: { duration: 0.2, ease: Tx }, opacity: { duration: 0.14 } } },
              className: "overflow-hidden",
              children: J.jsxs("div", {
                className: "mt-4 space-y-4 border-t pt-4",
                style: { borderColor: "var(--border-subtle)" },
                children: [
                  J.jsxs("div", {
                    className: "flex flex-wrap items-center justify-between gap-3 text-[12px]",
                    children: [
                      J.jsx("div", {
                        className: "flex flex-wrap items-center gap-4 font-medium",
                        children: [
                          { type: "Материал", label: "Материалы", icon: m6, color: "var(--material)" },
                          { type: "Тест", label: "Тесты", icon: sb, color: "var(--quiz)" },
                          { type: "Задание", label: "Задания", icon: pb, color: "var(--review)" }
                        ].map(({ type, label, icon: Icon, color }) =>
                          J.jsxs("div", {
                            className: "inline-flex items-center gap-1.5",
                            style: { color: "var(--text-secondary)" },
                            children: [
                              J.jsx(Icon, { className: "h-3.5 w-3.5", style: { color }, "aria-hidden": "true" }),
                              J.jsx("span", { children: label }),
                              J.jsxs("span", {
                                className: "font-mono font-semibold tabular-nums",
                                style: { color: "var(--text)" },
                                children: [typeStats[type].done, "/", typeStats[type].total]
                              }),
                              typeStats[type].review > 0 && J.jsxs("span", {
                                className: "font-mono text-[11px] font-semibold tabular-nums",
                                title: `На проверке: ${typeStats[type].review}`,
                                style: { color: "var(--review)" },
                                children: ["(+", typeStats[type].review, ")"]
                              })
                            ]
                          }, type)
                        )
                      }),
                      rpg.toNext > 0 && J.jsxs("div", {
                        className: "inline-flex items-center gap-2 text-[11.5px]",
                        style: { color: "var(--text-muted)" },
                        children: [
                          J.jsxs("span", { children: ["До ур. ", rpg.level + 1, ":"] }),
                          J.jsx("div", {
                            className: "qa-progress-track relative h-[5px] w-24 overflow-hidden rounded-full sm:w-28",
                            role: "progressbar",
                            "aria-valuenow": Math.round(rpg.xpRatio * 100),
                            "aria-valuemin": 0,
                            "aria-valuemax": 100,
                            "aria-label": `Опыт до уровня ${rpg.level + 1}`,
                            children: J.jsx(Y.div, {
                              className: "h-full origin-left rounded-full",
                              style: { backgroundColor: "var(--accent)" },
                              initial: false,
                              animate: { scaleX: rpg.xpRatio },
                              transition: { duration: 0.4, ease: wx }
                            })
                          }),
                          J.jsxs("span", { className: "font-mono tabular-nums", children: [rpg.currentXp, "/", rpg.maxXp] })
                        ]
                      })
                    ]
                  }),

                  J.jsxs("div", {
                    children: [
                      J.jsxs("div", {
                        className: "mb-2 flex min-h-[20px] flex-wrap items-center justify-between gap-2 text-[11.5px]",
                        children: [
                          J.jsx("span", {
                            style: { color: "var(--text-muted)" },
                            children: hoveredMod
                              ? J.jsxs("span", {
                                  children: [
                                    J.jsxs("strong", { style: { color: "var(--text)" }, children: ["Модуль ", hoveredMod.order, ": ", hoveredMod.title] }),
                                    " — ",
                                    hoveredDone,
                                    "/",
                                    hoveredMod.steps.length,
                                    hoveredRev > 0 ? ` (+${hoveredRev} провер.)` : ""
                                  ]
                                })
                              : J.jsx("span", { children: "Карта 57 модулей — клик откроет модуль" })
                          }),
                          J.jsxs("div", {
                            className: "hidden items-center gap-3 text-[11px] sm:flex",
                            style: { color: "var(--text-muted)" },
                            children: [
                              J.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [J.jsx("span", { className: "h-2 w-2 rounded-[3px]", style: { backgroundColor: "var(--pass-bright)" } }), "Пройден"] }),
                              J.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [J.jsx("span", { className: "h-2 w-2 rounded-[3px]", style: { backgroundColor: "var(--review-bright)" } }), "На проверке"] }),
                              J.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [J.jsx("span", { className: "h-2 w-2 rounded-[3px]", style: { backgroundColor: "var(--accent)" } }), "В работе"] }),
                              J.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [J.jsx("span", { className: "h-2 w-2 rounded-[3px]", style: { backgroundColor: "var(--ring-track)" } }), "Не начат"] })
                            ]
                          })
                        ]
                      }),
                      J.jsx("div", {
                        className: "grid gap-[3px]",
                        style: { gridTemplateColumns: "repeat(auto-fill, minmax(11px, 1fr))" },
                        role: "group",
                        "aria-label": "Матрица прогресса по 57 модулям",
                        children: c5.map((mod) => {
                          const total = mod.steps.length;
                          const done = mod.steps.filter((s) => !!state.completedIds[s.id]).length;
                          const rev = mod.steps.filter((s) => !!state.reviewIds[s.id]).length;
                          const isDone = done === total && total > 0;
                          const donePct = total > 0 ? Math.min(100, (done / total) * 100) : 0;
                          const totalActivePct = total > 0 ? Math.min(100, ((done + rev) / total) * 100) : 0;
                          return J.jsxs(Y.button, {
                            type: "button",
                            whileHover: { scale: 1.32, y: -3 },
                            whileTap: { scale: 0.92 },
                            transition: Ex.snappy,
                            onMouseEnter: () => setHoveredModId(mod.id),
                            onMouseLeave: () => setHoveredModId(null),
                            onFocus: () => setHoveredModId(mod.id),
                            onBlur: () => setHoveredModId(null),
                            onClick: () => onJumpToModule(mod.id),
                            "aria-label": `Модуль ${mod.order} ${mod.title}: ${done} из ${total} выполнено${rev > 0 ? `, ${rev} на проверке` : ""}`,
                            className: "qa-matrix-cell relative h-5 cursor-pointer overflow-hidden rounded-[4px]",
                            style: { backgroundColor: "var(--ring-track)" },
                            children: isDone
                              ? J.jsx("span", { className: "absolute inset-0", style: { backgroundColor: "var(--pass-bright)" } })
                              : J.jsxs(J.Fragment, {
                                  children: [
                                    rev > 0 && J.jsx("span", {
                                      className: "absolute inset-x-0 bottom-0",
                                      style: { height: `${Math.max(24, totalActivePct)}%`, backgroundColor: "var(--review-bright)" }
                                    }),
                                    done > 0 && J.jsx("span", {
                                      className: "absolute inset-x-0 bottom-0",
                                      style: { height: `${Math.max(20, donePct)}%`, backgroundColor: "var(--accent)" }
                                    })
                                  ]
                                })
                          }, mod.id);
                        })
                      })
                    ]
                  })
                ]
              })
            }, "hero-details")
          })
        ]
      }),

      /* 2. Clean 2-column Bottom Ribbon: Forecast + Streak */
      J.jsxs("div", {
        className: "qa-ribbon-2col border-t",
        style: { borderColor: "var(--border)" },
        children: [
          J.jsx("div", {
            className: "qa-ribbon-forecast px-5 py-3.5 sm:px-7",
            children: J.jsxs("div", {
              className: "flex items-center justify-between gap-3",
              children: [
                J.jsxs("div", {
                  className: "min-w-0",
                  children: [
                    J.jsxs("div", {
                      className: "flex items-center gap-1.5 text-[11.5px] font-medium",
                      style: { color: "var(--text-muted)" },
                      children: [
                        J.jsx(v6, { className: "h-3.5 w-3.5", style: { color: "var(--accent)" }, "aria-hidden": "true" }),
                        J.jsx("span", { children: "Прогноз финиша" })
                      ]
                    }),
                    J.jsxs("div", {
                      className: "mt-0.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5",
                      children: [
                        J.jsx("span", {
                          className: "text-[16px] font-bold tracking-tight",
                          children: forecastInfo.isComplete && reviewCount > 0 ? "Ожидает проверки" : forecastInfo.formattedDate
                        }),
                        !forecastInfo.isComplete && J.jsxs("span", {
                          className: "text-[12px]",
                          style: { color: "var(--text-secondary)" },
                          children: ["через ", forecastInfo.daysNeeded, " дн. (", forecastInfo.remainingHours, " ч)"]
                        }),
                        !forecastInfo.isComplete && forecastInfo.daysVsAccess !== null && J.jsx("span", {
                          className: "text-[11.5px] font-semibold",
                          style: { color: forecastInfo.daysVsAccess >= 0 ? "var(--pass)" : "var(--review)" },
                          children: forecastInfo.daysVsAccess >= 0
                            ? `запас ${forecastInfo.daysVsAccess} дн.`
                            : `нужно ~${forecastInfo.requiredLessonsPerWeekForAccess} ур./нед`
                        })
                      ]
                    })
                  ]
                }),
                J.jsxs("button", {
                  type: "button",
                  onClick: onOpenSettings,
                  title: "Изменить параметры прогноза в настройках",
                  className: "flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[8px] border px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                  style: { borderColor: "var(--border)", color: "var(--text-secondary)" },
                  children: [
                    J.jsx("span", { children: paceLabel }),
                    J.jsx(IcSettings, { className: "h-3 w-3", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                  ]
                })
              ]
            })
          }),
          J.jsxs("div", {
            className: "qa-ribbon-streak flex items-center justify-between gap-3 px-5 py-3.5 sm:px-6",
            children: [
              J.jsxs("div", {
                children: [
                  J.jsxs("div", {
                    className: "flex items-center gap-1.5 text-[11.5px] font-medium",
                    style: { color: "var(--text-muted)" },
                    children: [
                      J.jsx(Tb, { className: `h-3.5 w-3.5 ${activeToday ? "fill-current qa-flame-anim" : ""}`, style: { color: activeToday ? "var(--review)" : "var(--text-muted)" }, "aria-hidden": "true" }),
                      J.jsx("span", { children: "Серия дней" })
                    ]
                  }),
                  J.jsxs("div", {
                    className: "mt-0.5 flex items-baseline gap-2",
                    children: [
                      J.jsx("span", { className: "font-mono text-xl font-bold leading-none tabular-nums", children: J.jsx(r5, { value: streak }) }),
                      J.jsxs("span", { className: "font-mono text-[11px] tabular-nums", style: { color: "var(--text-muted)" }, children: ["рекорд ", Math.max(state.bestStreak, streak)] })
                    ]
                  })
                ]
              }),
              J.jsx("div", {
                className: "flex items-center gap-1",
                children: weekDays.map((d) =>
                  J.jsx("div", {
                    title: `${d.key}: выполнено ${d.lessons}, на проверке ${d.reviews}`,
                    className: "flex h-7 w-6 flex-col items-center justify-center rounded-[6px] border text-[9px] font-semibold",
                    style: {
                      backgroundColor: d.lessons > 0 ? "var(--pass)" : d.reviews > 0 ? "var(--review)" : "var(--bg-subtle)",
                      borderColor: d.isToday ? "var(--text)" : d.active ? "transparent" : "var(--border-subtle)",
                      color: d.active ? "var(--accent-contrast)" : "var(--text-muted)"
                    },
                    children: d.weekday[0]
                  }, d.key)
                )
              })
            ]
          })
        ]
      })
    ]
  });
}

/* === KNOWLEDGE BASE === */
const QA_KB_DEFAULT_COUNT = i5.other_sections?.knowledge_base?.items_count ?? 139;
let qaKbCache = null;

function qaEscHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function QaKnowledgeBase({ favorites, fontSize, onChangeFontSize, onToggleFavorite, onLoadedCount }) {
  const [data, setData] = v.useState(null);
  const [loading, setLoading] = v.useState(true);
  const [query, setQuery] = v.useState("");
  const [category, setCategory] = v.useState("all");
  const [onlyFavs, setOnlyFavs] = v.useState(false);
  const [selectedId, setSelectedId] = v.useState(null);
  const [mobileReader, setMobileReader] = v.useState(false);
  const [tocOpen, setTocOpen] = v.useState(false);
  const [copiedIdx, setCopiedIdx] = v.useState(null);
  const [readProgress, setReadProgress] = v.useState(0);
  const readerRef = v.useRef(null);
  const proseRef = v.useRef(null);

  v.useEffect(() => {
    let alive = true;
    (qaKbCache ||= _C(() => import("./knowledge-base-fQpcuVav.js").then((mod) => () => {
      const raw = mod.default ?? mod;
      const cats = raw.categories ?? [];
      const arts = [];
      for (const c of cats) {
        for (const art of c.articles) arts.push(art);
      }
      return { raw, categories: cats, articles: arts };
    }), [])).then((res) => {
      if (!alive) return;
      setData(res);
      if (res.articles.length > 0) setSelectedId((prev) => prev ?? String(res.articles[0].id));
      onLoadedCount?.(res.articles.length);
      setLoading(false);
    }).catch(() => {
      if (alive) setLoading(false);
    });
    return () => { alive = false; };
  }, [onLoadedCount]);

  const articles = data?.articles ?? [];
  const categories = data?.categories ?? [];
  const favCount = v.useMemo(() => articles.filter((a) => !!favorites[String(a.id)]).length, [articles, favorites]);

  const filtered = v.useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      if (onlyFavs && !favorites[String(art.id)]) return false;
      if (category !== "all" && art.category !== category) return false;
      if (!q) return true;
      return art.title.toLowerCase().includes(q) || art.category.toLowerCase().includes(q) || art.body_text.toLowerCase().includes(q);
    });
  }, [articles, query, category, onlyFavs, favorites]);

  const current = v.useMemo(() => {
    if (filtered.length === 0) return null;
    if (selectedId) {
      const hit = filtered.find((a) => String(a.id) === selectedId);
      if (hit) return hit;
    }
    return filtered[0];
  }, [filtered, selectedId]);

  const currentIdx = current ? filtered.findIndex((a) => String(a.id) === String(current.id)) : -1;

  v.useEffect(() => {
    if (readerRef.current) readerRef.current.scrollTo({ top: 0, behavior: "auto" });
    if (mobileReader && window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: "auto" });
    setCopiedIdx(null);
    setTocOpen(false);
    setReadProgress(0);
    const el = proseRef.current;
    if (!el) return;
    const imgs = Array.from(el.querySelectorAll("img"));
    const hideBrokenImg = (img) => {
      img.style.display = "none";
      const p = img.parentElement;
      if (p && (p.tagName === "P" || p.tagName === "FIGURE") && p.textContent?.trim() === "") {
        p.style.display = "none";
      }
    };
    const onErr = (ev) => { hideBrokenImg(ev.currentTarget); };
    imgs.forEach((img) => {
      if (img.complete && img.naturalWidth === 0) hideBrokenImg(img);
      else img.addEventListener("error", onErr);
    });
    return () => { imgs.forEach((img) => img.removeEventListener("error", onErr)); };
  }, [current?.id, query, mobileReader]);

  v.useEffect(() => {
    const pane = readerRef.current;
    const calc = () => {
      if (window.innerWidth >= 1024 && pane) {
        const max = pane.scrollHeight - pane.clientHeight;
        setReadProgress(max > 10 ? Math.min(1, Math.max(0, pane.scrollTop / max)) : 0);
      } else if (mobileReader) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setReadProgress(max > 10 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      }
    };
    calc();
    pane?.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("scroll", calc, { passive: true });
    return () => {
      pane?.removeEventListener("scroll", calc);
      window.removeEventListener("scroll", calc);
    };
  }, [current?.id, mobileReader]);

  const sanitizedHtml = v.useMemo(() => {
    if (!current?.body_html) return "";
    const clean = dC.sanitize(current.body_html, {
      ADD_ATTR: ["target", "rel"],
      FORBID_TAGS: ["script", "style", "iframe", "object", "embed"]
    });
    if (typeof DOMParser === "undefined") return clean;
    const doc = new DOMParser().parseFromString(clean, "text/html");
    doc.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href") ?? "";
      if (/^https?:\/\//i.test(href)) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      } else if (!href.startsWith("#")) {
        a.removeAttribute("href");
      }
    });
    doc.querySelectorAll("h2, h3").forEach((h, idx) => {
      if (!h.id) h.id = `kb-sec-${idx}`;
    });
    doc.querySelectorAll("pre").forEach((pre) => {
      if (pre.parentElement?.classList.contains("kb-pre-wrap")) return;
      const wrap = doc.createElement("div");
      wrap.className = "kb-pre-wrap";
      pre.parentNode?.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      const btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "kb-copy-btn";
      btn.setAttribute("data-kb-copy", "1");
      btn.setAttribute("aria-label", "Скопировать блок кода");
      btn.textContent = "Копировать";
      wrap.appendChild(btn);
    });
    const q = query.trim();
    if (q.length >= 2) {
      const esc = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${esc})`, "gi");
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      const hits = [];
      let node = walker.nextNode();
      while (node) {
        const tag = node.parentElement?.tagName;
        if (tag !== "CODE" && tag !== "PRE" && tag !== "MARK") {
          if (re.test(node.nodeValue ?? "")) hits.push(node);
          re.lastIndex = 0;
        }
        node = walker.nextNode();
      }
      const escHtmlQ = qaEscHtml(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      hits.forEach((n) => {
        const span = doc.createElement("span");
        span.innerHTML = qaEscHtml(n.nodeValue ?? "").replace(new RegExp(`(${escHtmlQ})`, "gi"), "<mark>$1</mark>");
        n.replaceWith(...Array.from(span.childNodes));
      });
    }
    return doc.body.innerHTML;
  }, [current, query]);

  const toc = v.useMemo(() => {
    if (!sanitizedHtml || typeof DOMParser === "undefined") return [];
    const doc = new DOMParser().parseFromString(sanitizedHtml, "text/html");
    const items = [];
    doc.querySelectorAll("h2, h3").forEach((h) => {
      const txt = h.textContent?.trim();
      if (txt && h.id) items.push({ id: h.id, text: txt, level: h.tagName === "H2" ? 2 : 3 });
    });
    return items;
  }, [sanitizedHtml]);

  v.useEffect(() => {
    const onKbKey = (ev) => {
      if (!ev.altKey || ev.ctrlKey || ev.metaKey) return;
      const tag = ev.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "ArrowLeft" && currentIdx > 0) {
        ev.preventDefault();
        setSelectedId(String(filtered[currentIdx - 1].id));
      } else if (ev.key === "ArrowRight" && currentIdx >= 0 && currentIdx < filtered.length - 1) {
        ev.preventDefault();
        setSelectedId(String(filtered[currentIdx + 1].id));
      }
    };
    window.addEventListener("keydown", onKbKey);
    return () => window.removeEventListener("keydown", onKbKey);
  }, [currentIdx, filtered]);

  const codeBlocks = v.useMemo(() => {
    if (!current?.body_html || typeof DOMParser === "undefined") return [];
    const doc = new DOMParser().parseFromString(current.body_html, "text/html");
    return Array.from(doc.querySelectorAll("pre")).map((p) => p.textContent ?? "").filter((t) => t.trim().length > 0);
  }, [current]);

  const copyCode = (txt, idx) => {
    navigator.clipboard?.writeText(txt).catch(() => {});
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx((c) => (c === idx ? null : c)), 1600);
  };

  const stepFont = (dir) => {
    const order = ["sm", "md", "lg"];
    const idx = order.indexOf(fontSize);
    const next = order[Math.min(order.length - 1, Math.max(0, idx + dir))];
    if (next && next !== fontSize) onChangeFontSize(next);
  };

  if (loading) {
    return J.jsxs("section", {
      className: "sheet rounded-[18px] px-6 py-16 text-center",
      children: [
        J.jsx("div", {
          className: "mx-auto h-8 w-8 animate-spin rounded-full border-2 border-t-transparent",
          style: { borderColor: "var(--border)", borderTopColor: "var(--accent)" }
        }),
        J.jsx("p", { className: "mt-3 text-sm font-medium", style: { color: "var(--text-secondary)" }, children: "Загружаем справочник…" })
      ]
    });
  }

  if (articles.length === 0) {
    return J.jsxs("section", {
      className: "sheet rounded-[18px] px-6 py-16 text-center",
      children: [
        J.jsx(f6, { className: "mx-auto h-10 w-10", style: { color: "var(--text-muted)" }, "aria-hidden": "true" }),
        J.jsx("h1", { className: "mt-3 text-lg font-bold", children: "База знаний не найдена" })
      ]
    });
  }

  const isFav = current ? !!favorites[String(current.id)] : false;
  const readMin = current ? Math.max(1, Math.round(current.body_text.trim().split(/\s+/).filter(Boolean).length / 190)) : 1;
  const fontSizeClass = fontSize === "sm" ? "qa-kb-size-sm" : fontSize === "lg" ? "qa-kb-size-lg" : "qa-kb-size-md";

  return J.jsxs("section", {
    "aria-label": "База знаний курса",
    className: "space-y-4",
    children: [
      J.jsxs("div", {
        className: `space-y-3 ${mobileReader ? "hidden lg:block" : "block"}`,
        children: [
          J.jsxs("div", {
            className: "flex flex-wrap items-baseline justify-between gap-2",
            children: [
              J.jsx("h1", { className: "text-2xl font-extrabold tracking-tight sm:text-[28px]", children: "База знаний" }),
              J.jsxs("span", {
                className: "text-xs font-medium",
                style: { color: "var(--text-muted)" },
                children: [categories.length, " ", h5(categories.length, "раздел", "раздела", "разделов"), " · ", articles.length, " ", h5(articles.length, "статья", "статьи", "статей")]
              })
            ]
          }),
          J.jsxs("div", {
            className: "qa-kb-toolbar",
            children: [
              J.jsxs("div", {
                className: "relative flex-1",
                children: [
                  J.jsx(rx, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" }),
                  J.jsx("input", {
                    type: "search",
                    value: query,
                    onChange: (e) => { setQuery(e.target.value); setMobileReader(false); },
                    placeholder: "Поиск по статьям…",
                    "aria-label": "Поиск по базе знаний",
                    className: "qa-input h-[38px] w-full rounded-[10px] border pl-9 pr-9 text-sm",
                    style: { backgroundColor: "var(--bg-sheet)" }
                  }),
                  query && J.jsx("button", {
                    type: "button",
                    onClick: () => setQuery(""),
                    "aria-label": "Очистить поиск",
                    className: "absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10",
                    style: { color: "var(--text-muted)" },
                    children: J.jsx(xx, { className: "h-3.5 w-3.5" })
                  })
                ]
              }),
              J.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  J.jsxs("div", {
                    className: "relative flex-1 sm:w-56 sm:flex-none",
                    children: [
                      J.jsxs("select", {
                        value: category,
                        onChange: (e) => { setCategory(e.target.value); setMobileReader(false); },
                        "aria-label": "Выбрать категорию базы знаний",
                        className: "app-select qa-select w-full cursor-pointer rounded-[10px] border text-xs font-semibold sm:text-[13px]",
                        style: { backgroundColor: "var(--bg-sheet)" },
                        children: [
                          J.jsxs("option", { value: "all", children: ["Все темы (", articles.length, ")"] }),
                          categories.map((c) => J.jsxs("option", { value: c.title, children: [c.title, " (", c.count, ")"] }, c.title))
                        ]
                      }),
                      J.jsx(w6, { className: "pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                    ]
                  }),
                  J.jsxs("button", {
                    type: "button",
                    onClick: () => { setOnlyFavs((v0) => !v0); setMobileReader(false); },
                    "aria-pressed": onlyFavs,
                    "aria-label": onlyFavs ? `Избранное (${favCount}): включено` : `Избранное (${favCount})`,
                    className: "inline-flex h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] border px-3 text-xs font-semibold transition-colors",
                    style: {
                      backgroundColor: onlyFavs ? "var(--review-soft)" : "var(--bg-sheet)",
                      borderColor: onlyFavs ? "var(--review-border)" : "var(--border)",
                      color: onlyFavs ? "var(--review)" : "var(--text-secondary)"
                    },
                    children: [
                      J.jsx(ax, { className: `h-3.5 w-3.5 ${onlyFavs || favCount > 0 ? "fill-current" : ""}`, "aria-hidden": "true" }),
                      J.jsx("span", { className: "hidden sm:inline", children: "Избранное" }),
                      J.jsx("span", { className: "font-mono text-[11px] tabular-nums", children: favCount })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),

      J.jsxs("div", {
        className: "sheet grid grid-cols-1 overflow-hidden rounded-[18px] lg:min-h-[600px] lg:grid-cols-12",
        children: [
          J.jsxs("aside", {
            "aria-label": "Список статей",
            className: `flex flex-col border-b lg:col-span-4 lg:max-h-[78vh] lg:border-r lg:border-b-0 ${mobileReader ? "hidden lg:flex" : "flex"}`,
            style: { borderColor: "var(--border)", backgroundColor: "color-mix(in oklab, var(--bg-rail) 55%, var(--bg-sheet))" },
            children: [
              J.jsxs("div", {
                className: "flex items-center justify-between border-b px-4 py-3 text-[12px] font-semibold",
                style: { borderColor: "var(--border)", color: "var(--text-muted)" },
                children: [
                  J.jsxs("span", {
                    className: "inline-flex items-center gap-1.5 truncate",
                    children: [
                      J.jsx(e8, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      J.jsx("span", { className: "truncate", children: onlyFavs ? "Избранные статьи" : category === "all" ? "Все статьи" : category })
                    ]
                  }),
                  J.jsx("span", { className: "font-mono tabular-nums", children: filtered.length })
                ]
              }),
              J.jsx("div", {
                className: "flex-1 p-2 lg:overflow-y-auto",
                children: filtered.length === 0
                  ? J.jsxs("div", {
                      className: "px-4 py-12 text-center",
                      children: [
                        J.jsx(Cb, { className: "mx-auto h-8 w-8", style: { color: "var(--text-muted)" }, "aria-hidden": "true" }),
                        J.jsx("p", { className: "mt-2 text-sm font-semibold", children: "Статьи не найдены" }),
                        J.jsx("p", {
                          className: "mt-1 text-xs",
                          style: { color: "var(--text-muted)" },
                          children: onlyFavs ? "Отметьте нужную статью звёздочкой, чтобы сохранить её в избранное." : "Попробуйте изменить поиск или выбрать «Все темы»."
                        }),
                        (query.trim() !== "" || category !== "all" || onlyFavs) && J.jsx("button", {
                          type: "button",
                          onClick: () => { setQuery(""); setCategory("all"); setOnlyFavs(false); },
                          className: "mt-3 cursor-pointer rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                          style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--accent)" },
                          children: "Показать все статьи"
                        })
                      ]
                    })
                  : J.jsx("ul", {
                      className: "space-y-1",
                      children: filtered.map((art) => {
                        const idStr = String(art.id);
                        const active = current && String(current.id) === idStr;
                        const fav = !!favorites[idStr];
                        let snippet = null;
                        if (query.trim()) {
                          const qLow = query.trim().toLowerCase();
                          const pos = art.body_text.toLowerCase().indexOf(qLow);
                          if (pos >= 0) {
                            const start = Math.max(0, pos - 40);
                            const end = Math.min(art.body_text.length, pos + qLow.length + 70);
                            snippet = `${start > 0 ? "…" : ""}${art.body_text.slice(start, end).replace(/\s+/g, " ").trim()}${end < art.body_text.length ? "…" : ""}`;
                          }
                        }
                        return J.jsx("li", {
                          children: J.jsx("button", {
                            type: "button",
                            onClick: () => { setSelectedId(idStr); setMobileReader(true); },
                            className: "relative flex w-full cursor-pointer items-start gap-2.5 rounded-[10px] px-3 py-2.5 text-left transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                            style: {
                              backgroundColor: active ? "var(--bg-sheet)" : undefined,
                              boxShadow: active ? "0 1px 2px rgba(15, 23, 42, 0.06)" : undefined,
                              border: active ? "1px solid var(--border)" : "1px solid transparent"
                            },
                            children: J.jsxs("div", {
                              className: "min-w-0 flex-1",
                              children: [
                                J.jsxs("div", {
                                  className: "flex items-center justify-between gap-2",
                                  children: [
                                    J.jsx("span", {
                                      className: "truncate text-[11px] font-medium",
                                      style: { color: active ? "var(--accent)" : "var(--text-muted)" },
                                      children: art.category
                                    }),
                                    fav && J.jsx(ax, { className: "h-3 w-3 shrink-0 fill-current", style: { color: "var(--review)" }, "aria-label": "В избранном" })
                                  ]
                                }),
                                J.jsx("div", {
                                  className: "mt-0.5 text-[13.5px] font-semibold leading-snug",
                                  style: { color: active ? "var(--text)" : "var(--text-secondary)" },
                                  children: art.title
                                }),
                                snippet && J.jsx("div", {
                                  className: "mt-1 line-clamp-2 text-[11px] leading-snug",
                                  style: { color: "var(--text-muted)" },
                                  children: snippet
                                })
                              ]
                            })
                          })
                        }, idStr);
                      })
                    })
              })
            ]
          }),

          J.jsx("div", {
            ref: readerRef,
            className: `flex flex-col lg:col-span-8 lg:max-h-[78vh] lg:overflow-y-auto ${!mobileReader && filtered.length > 0 ? "hidden lg:flex" : "flex"}`,
            children: J.jsx(s2, {
              mode: "wait",
              children: current
              ? J.jsxs(Y.article, {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -8 },
                  transition: { duration: 0.22, ease: wx },
                  className: "flex flex-1 flex-col",
                  children: [
                    J.jsxs("div", {
                      className: "qa-kb-reader-bar relative z-10 flex items-center justify-between gap-2 border-b px-4 py-2.5 backdrop-blur-md sm:px-7",
                      style: { borderColor: "var(--border)", backgroundColor: "color-mix(in oklab, var(--bg-sheet) 94%, transparent)" },
                      children: [
                        J.jsx("div", {
                          className: "qa-kb-read-bar pointer-events-none",
                          "aria-hidden": "true",
                          style: { transform: `scaleX(${readProgress})` }
                        }),
                        J.jsxs("div", {
                          className: "flex min-w-0 items-center gap-2",
                          children: [
                            J.jsxs("button", {
                              type: "button",
                              onClick: () => setMobileReader(false),
                              className: "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[8px] border px-2.5 text-xs font-semibold lg:hidden",
                              style: { borderColor: "var(--border)", backgroundColor: "var(--bg-sheet)" },
                              children: [
                                J.jsx(c6, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                                J.jsx("span", { children: "Список" })
                              ]
                            }),
                            J.jsx("span", {
                              className: "truncate rounded-[6px] px-2 py-0.5 text-[11px] font-semibold",
                              style: { backgroundColor: "var(--accent-soft)", color: "var(--accent)" },
                              children: current.category
                            }),
                            J.jsxs("span", {
                              className: "hidden items-center gap-1 whitespace-nowrap text-[11.5px] sm:inline-flex",
                              style: { color: "var(--text-muted)" },
                              children: [J.jsx(db, { className: "h-3 w-3", "aria-hidden": "true" }), "~", readMin, " мин"]
                            })
                          ]
                        }),
                        J.jsxs("div", {
                          className: "flex shrink-0 items-center gap-1.5",
                          children: [
                            J.jsxs("div", {
                              className: "inline-flex h-8 items-center rounded-[8px] border p-0.5",
                              style: { borderColor: "var(--border)", backgroundColor: "var(--bg-subtle)" },
                              children: [
                                J.jsx("button", {
                                  type: "button",
                                  disabled: fontSize === "sm",
                                  onClick: () => stepFont(-1),
                                  "aria-label": "Уменьшить шрифт",
                                  title: "Уменьшить шрифт",
                                  className: "h-full cursor-pointer rounded-[6px] px-2 text-[11px] font-bold disabled:cursor-not-allowed disabled:opacity-40",
                                  children: "A−"
                                }),
                                J.jsx("button", {
                                  type: "button",
                                  disabled: fontSize === "lg",
                                  onClick: () => stepFont(1),
                                  "aria-label": "Увеличить шрифт",
                                  title: "Увеличить шрифт",
                                  className: "h-full cursor-pointer rounded-[6px] px-2 text-[11px] font-bold disabled:cursor-not-allowed disabled:opacity-40",
                                  children: "A+"
                                })
                              ]
                            }),
                            J.jsxs(Y.button, {
                              type: "button",
                              onClick: () => onToggleFavorite(String(current.id)),
                              "aria-pressed": isFav,
                              "aria-label": isFav ? "Убрать из избранного" : "В избранное",
                              whileTap: { scale: 0.92 },
                              transition: Ex.tactile,
                              className: "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[8px] border px-2.5 text-xs font-semibold",
                              style: {
                                backgroundColor: isFav ? "var(--review-soft)" : "var(--bg-sheet)",
                                borderColor: isFav ? "var(--review-border)" : "var(--border)",
                                color: isFav ? "var(--review)" : "var(--text-secondary)"
                              },
                              children: [
                                J.jsx(ax, { className: `h-3.5 w-3.5 ${isFav ? "fill-current" : ""}`, "aria-hidden": "true" }),
                                J.jsx("span", { className: "hidden sm:inline", children: isFav ? "В избранном" : "В избранное" })
                              ]
                            }),
                            current.url && J.jsxs("a", {
                              href: current.url,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className: "hidden h-8 items-center gap-1 rounded-[8px] border px-2.5 text-xs font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04] md:inline-flex",
                              style: { borderColor: "var(--border)", color: "var(--text-secondary)" },
                              children: [J.jsx("span", { children: "iJunior" }), J.jsx(xb, { className: "h-3 w-3", "aria-hidden": "true" })]
                            })
                          ]
                        })
                      ]
                    }),

                    J.jsxs("div", {
                      className: "flex-1 px-4 py-5 sm:px-8 sm:py-7",
                      children: [
                        J.jsx("h2", {
                          className: "max-w-[68ch] text-xl font-extrabold leading-snug tracking-tight sm:text-[26px]",
                          children: current.title
                        }),
                        toc.length >= 2 && J.jsxs("div", {
                          className: "my-4 max-w-[74ch] rounded-[12px] border",
                          style: { backgroundColor: "var(--bg-subtle)", borderColor: "var(--border)" },
                          children: [
                            J.jsxs("button", {
                              type: "button",
                              onClick: () => setTocOpen((o) => !o),
                              "aria-expanded": tocOpen,
                              className: "flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-xs font-semibold",
                              style: { color: "var(--text-secondary)" },
                              children: [
                                J.jsxs("span", {
                                  className: "inline-flex items-center gap-2",
                                  children: [
                                    J.jsx(IcList, { className: "h-3.5 w-3.5", style: { color: "var(--accent)" }, "aria-hidden": "true" }),
                                    J.jsxs("span", { children: ["Содержание (", toc.length, ")"] })
                                  ]
                                }),
                                J.jsx(w6, { className: `h-4 w-4 transition-transform ${tocOpen ? "rotate-180" : ""}`, "aria-hidden": "true" })
                              ]
                            }),
                            tocOpen && J.jsx("ul", {
                              className: "space-y-1 border-t px-3.5 py-3",
                              style: { borderColor: "var(--border-subtle)" },
                              children: toc.map((item) =>
                                J.jsx("li", {
                                  className: item.level === 3 ? "pl-3" : "",
                                  children: J.jsx("button", {
                                    type: "button",
                                    onClick: () => {
                                      setTocOpen(false);
                                      proseRef.current?.querySelector(`#${CSS.escape(item.id)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                                    },
                                    className: "cursor-pointer text-left text-[12.5px] font-medium hover:underline",
                                    style: { color: "var(--accent)" },
                                    children: item.text
                                  })
                                }, item.id)
                              )
                            })
                          ]
                        }),
                        codeBlocks.length > 0 && false && J.jsx("div", {
                          className: "mb-4 flex flex-wrap items-center gap-1.5",
                          children: codeBlocks.slice(0, 4).map((txt, idx) =>
                            J.jsx("button", {
                              type: "button",
                              onClick: () => copyCode(txt, idx),
                              className: "inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                              style: {
                                borderColor: "var(--border)",
                                backgroundColor: "var(--bg-subtle)",
                                color: copiedIdx === idx ? "var(--pass)" : "var(--text-secondary)"
                              },
                              children: copiedIdx === idx
                                ? J.jsxs(J.Fragment, { children: [J.jsx(S6, { className: "h-3 w-3", "aria-hidden": "true" }), J.jsx("span", { children: "Скопировано" })] })
                                : J.jsxs(J.Fragment, { children: [J.jsx(hb, { className: "h-3 w-3", "aria-hidden": "true" }), J.jsxs("span", { children: ["Код #", idx + 1] })] })
                            }, idx)
                          )
                        }),
                        J.jsx("div", {
                          ref: proseRef,
                          className: `kb-prose ${fontSizeClass} mt-4`,
                          onClick: (ev) => {
                            const btn = ev.target?.closest?.("[data-kb-copy]");
                            if (!btn) return;
                            const pre = btn.parentElement?.querySelector("pre");
                            if (!pre) return;
                            const txt = pre.textContent ?? "";
                            const markCopied = () => {
                              btn.textContent = "Скопировано";
                              btn.classList.add("is-copied");
                              window.setTimeout(() => {
                                btn.textContent = "Копировать";
                                btn.classList.remove("is-copied");
                              }, 1600);
                            };
                            const fallbackCopy = () => {
                              try {
                                const ta = document.createElement("textarea");
                                ta.value = txt;
                                ta.setAttribute("readonly", "");
                                ta.style.position = "fixed";
                                ta.style.opacity = "0";
                                document.body.appendChild(ta);
                                ta.select();
                                const ok = document.execCommand("copy");
                                ta.remove();
                                if (ok) markCopied();
                              } catch {}
                            };
                            if (navigator.clipboard?.writeText) {
                              navigator.clipboard.writeText(txt).then(markCopied).catch(fallbackCopy);
                            } else {
                              fallbackCopy();
                            }
                          },
                          dangerouslySetInnerHTML: { __html: sanitizedHtml }
                        })
                      ]
                    }),

                    J.jsxs("div", {
                      className: "flex items-center justify-between gap-2 border-t px-4 py-3.5 sm:px-8",
                      style: { borderColor: "var(--border)", backgroundColor: "var(--bg-subtle)" },
                      children: [
                        J.jsxs("button", {
                          type: "button",
                          disabled: currentIdx <= 0,
                          onClick: () => { if (currentIdx > 0) setSelectedId(String(filtered[currentIdx - 1].id)); },
                          className: "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border px-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40",
                          style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)" },
                          children: [J.jsx(c6, { className: "h-3.5 w-3.5", "aria-hidden": "true" }), J.jsx("span", { children: "Назад" })]
                        }),
                        J.jsxs("span", {
                          className: "font-mono text-[11px] tabular-nums",
                          style: { color: "var(--text-muted)" },
                          children: [currentIdx >= 0 ? currentIdx + 1 : 0, " / ", filtered.length]
                        }),
                        J.jsxs("button", {
                          type: "button",
                          disabled: currentIdx < 0 || currentIdx >= filtered.length - 1,
                          onClick: () => { if (currentIdx >= 0 && currentIdx < filtered.length - 1) setSelectedId(String(filtered[currentIdx + 1].id)); },
                          className: "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[9px] border px-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40",
                          style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)" },
                          children: [J.jsx("span", { children: "Далее" }), J.jsx(u6, { className: "h-3.5 w-3.5", "aria-hidden": "true" })]
                        })
                      ]
                    })
                  ]
                }, String(current.id))
              : J.jsxs("div", {
                  className: "flex flex-1 flex-col items-center justify-center px-6 py-20 text-center",
                  children: [
                    J.jsx(f6, { className: "h-10 w-10", style: { color: "var(--text-muted)" }, "aria-hidden": "true" }),
                    J.jsx("p", { className: "mt-3 text-sm font-semibold", children: "Выберите статью из списка" })
                  ]
                }, "kb-empty")
            })
          })
        ]
      })
    ]
  });
}

/* === STEP ROW & MODULE CARD (3 states: todo, inReview, completed) === */
const QA_STEP_META = {
  "Материал": { icon: m6, colorVar: "var(--material)", bgVar: "var(--material-soft)", label: "Материал" },
  "Тест": { icon: sb, colorVar: "var(--quiz)", bgVar: "var(--quiz-soft)", label: "Тест" },
  "Задание": { icon: pb, colorVar: "var(--review)", bgVar: "var(--review-soft)", label: "Задание" }
};

const QaStepRow = v.memo(function ({ step, completed, inReview, note = "", index = 0, onToggleComplete, onToggleReview, onSaveNote }) {
  const meta = QA_STEP_META[step.type];
  const Icon = meta.icon;
  const inputId = `step-check-${step.id}`;
  const [noteOpen, setNoteOpen] = v.useState(false);
  const [draft, setDraft] = v.useState(note);
  v.useEffect(() => {
    if (!noteOpen) setDraft(note);
  }, [note, noteOpen]);
  const hasNote = !!note;
  const commitNote = () => {
    onSaveNote?.(step.id, draft);
    setNoteOpen(false);
  };
  return J.jsxs(Y.div, {
    layout: "position",
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -4 },
    transition: { duration: 0.2, ease: wx, delay: e5(index, 0.015, 0.14) },
    className: "rounded-[10px] transition-colors hover:bg-black/[0.024] dark:hover:bg-white/[0.03]",
    style: {
      backgroundColor: inReview && !completed ? "color-mix(in oklab, var(--review-soft) 55%, transparent)" : undefined
    },
    children: [
      J.jsxs("div", {
        className: "group flex items-center gap-2 px-1.5 py-1 sm:gap-2.5 sm:px-2.5",
        children: [
      J.jsxs("label", {
        htmlFor: inputId,
        className: "relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px]",
        title: completed ? "Снять отметку выполнения" : inReview ? "Отметить выполненным (принято)" : "Отметить выполненным",
        children: [
          J.jsx("input", {
            id: inputId,
            type: "checkbox",
            checked: completed,
            onChange: () => onToggleComplete(step),
            className: "peer sr-only",
            "aria-label": `${completed ? "Выполнено" : inReview ? "На проверке" : "Не выполнено"}: ${step.title}`
          }),
          J.jsx(Y.span, {
            initial: completed ? { scale: 0.7, opacity: 0.9 } : { scale: 0.7, opacity: 0 },
            animate: { scale: completed ? 1.9 : 0.7, opacity: 0 },
            transition: { duration: 0.42, ease: wx },
            className: "pointer-events-none absolute h-[22px] w-[22px] rounded-[7px]",
            style: { border: "2px solid var(--pass-bright)" }
          }, completed ? "r-on" : "r-off"),

          J.jsx(Y.span, {
            initial: false,
            animate: completed
              ? { scale: [1, 1.18, 1], backgroundColor: "var(--pass-bright)", borderColor: "var(--pass-bright)" }
              : inReview
                ? { scale: 1, backgroundColor: "var(--review-soft)", borderColor: "var(--review-bright)" }
                : { scale: 1, backgroundColor: "rgba(0,0,0,0)", borderColor: "var(--border-strong)" },
            transition: { duration: 0.24, ease: wx },
            className: "pointer-events-none relative flex h-[21px] w-[21px] items-center justify-center rounded-[6px] border-[1.75px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
            style: { outlineColor: "var(--accent)" },
            children: completed
              ? J.jsx("svg", {
                  viewBox: "0 0 16 16",
                  className: "h-3.5 w-3.5",
                  fill: "none",
                  "aria-hidden": "true",
                  children: J.jsx(Y.path, {
                    d: "M3.2 8.4L6.6 11.8L12.8 4.4",
                    stroke: "#ffffff",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    initial: false,
                    animate: { pathLength: 1, opacity: 1 },
                    transition: { duration: 0.22, ease: wx }
                  })
                })
              : inReview
                ? J.jsx(db, { className: "h-3 w-3", style: { color: "var(--review)" }, "aria-hidden": "true" })
                : null
          })
        ]
      }),
      J.jsxs("button", {
        type: "button",
        onClick: () => onToggleComplete(step),
        className: "flex min-w-0 flex-1 cursor-pointer flex-col gap-0.5 py-1.5 text-left",
        children: [
          J.jsx("span", {
            className: `text-[13.5px] font-medium leading-snug transition-colors duration-200 sm:text-[14px] ${completed ? "line-through decoration-1" : ""}`,
            style: { color: completed ? "var(--text-muted)" : "var(--text)" },
            children: step.title
          }),
          J.jsxs("div", {
            className: "mt-0.5 flex flex-wrap items-center gap-1.5",
            children: [
              J.jsxs("span", {
                className: "inline-flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[11px] font-semibold",
                style: { backgroundColor: meta.bgVar, color: meta.colorVar, opacity: completed ? 0.72 : 1 },
                children: [J.jsx(Icon, { className: "h-3 w-3", "aria-hidden": "true" }), meta.label]
              }),
              inReview && !completed && J.jsxs("span", {
                className: "inline-flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[11px] font-semibold",
                style: { backgroundColor: "var(--review-soft)", color: "var(--review)" },
                children: [J.jsx(db, { className: "h-3 w-3", "aria-hidden": "true" }), "На проверке"]
              }),
              hasNote && J.jsxs("span", {
                className: "qa-note-preview truncate",
                title: note,
                children: [J.jsx(IcNote, { className: "h-2.5 w-2.5 shrink-0", style: { color: "var(--accent)" }, "aria-hidden": "true" }), J.jsx("span", { className: "truncate", children: note })]
              })
            ]
          })
        ]
      }),
      J.jsxs("div", {
        className: "flex shrink-0 items-center gap-1.5",
        children: [
          J.jsxs("button", {
            type: "button",
            onClick: () => { setDraft(note); setNoteOpen((o) => !o); },
            "aria-expanded": noteOpen,
            "aria-label": hasNote ? `Открыть заметку к уроку «${step.title}»` : `Добавить заметку к уроку «${step.title}»`,
            title: hasNote ? "Редактировать заметку" : "Добавить заметку",
            className: "relative flex h-9 min-w-[36px] cursor-pointer items-center justify-center rounded-[8px] border px-2 text-[11.5px] font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
            style: {
              backgroundColor: noteOpen || hasNote ? "var(--accent-soft)" : "var(--bg-sheet)",
              borderColor: noteOpen || hasNote ? "var(--accent-border)" : "var(--border)",
              color: noteOpen || hasNote ? "var(--accent)" : "var(--text-muted)"
            },
            children: [
              J.jsx(IcNote, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
              hasNote && J.jsx("span", { className: "qa-note-dot", "aria-hidden": "true" })
            ]
          }),
          J.jsxs(Y.button, {
            type: "button",
            whileTap: { scale: 0.92 },
            transition: Ex.snappy,
            onClick: () => onToggleReview(step),
            "aria-pressed": inReview,
            "aria-label": inReview ? `Убрать «${step.title}» с проверки` : `Отметить «${step.title}» на проверке`,
            title: inReview ? "Убрать с проверки" : "Отметить «На проверке»",
            className: "flex h-9 min-w-[36px] cursor-pointer items-center justify-center gap-1 rounded-[8px] border px-2 text-[11.5px] font-semibold transition-colors",
            style: {
              backgroundColor: inReview ? "var(--review-soft)" : "var(--bg-sheet)",
              borderColor: inReview ? "var(--review-border)" : "var(--border)",
              color: inReview ? "var(--review)" : "var(--text-secondary)"
            },
            children: [
              J.jsx(db, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
              J.jsx("span", { className: "hidden sm:inline", children: inReview ? "На проверке" : "На проверку" })
            ]
          }),
          J.jsxs("a", {
            href: step.href,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": `Открыть урок «${step.title}» на iJunior`,
            title: "Открыть на iJunior",
            className: "flex h-9 min-w-[36px] shrink-0 items-center justify-center gap-1 rounded-[8px] border px-2 text-[11.5px] font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
            style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
            children: [
              J.jsx("span", { className: "hidden sm:inline", children: "Открыть" }),
              J.jsx(xb, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
            ]
          })
        ]
      })
        ]
      }),
      noteOpen && J.jsxs("div", {
        className: "qa-note-editor space-y-2",
        children: [
          J.jsx("textarea", {
            value: draft,
            autoFocus: true,
            onChange: (e) => setDraft(e.target.value),
            onKeyDown: (e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); commitNote(); }
              else if (e.key === "Escape") { e.preventDefault(); setDraft(note); setNoteOpen(false); }
            },
            placeholder: "Заметка: ссылка на решение, вопрос ментору или вывод по теме… (Ctrl+Enter — сохранить)",
            "aria-label": `Заметка к уроку «${step.title}»`,
            className: "qa-note-textarea"
          }),
          J.jsxs("div", {
            className: "flex items-center justify-between gap-2",
            children: [
              hasNote
                ? J.jsx("button", {
                    type: "button",
                    onClick: () => { onSaveNote?.(step.id, ""); setDraft(""); setNoteOpen(false); },
                    className: "cursor-pointer text-xs font-semibold hover:underline",
                    style: { color: "var(--danger)" },
                    children: "Удалить"
                  })
                : J.jsx("span", { className: "text-[11px]", style: { color: "var(--text-muted)" }, children: "Сохраняется в облаке" }),
              J.jsxs("div", {
                className: "flex items-center gap-1.5",
                children: [
                  J.jsx("button", {
                    type: "button",
                    onClick: () => { setDraft(note); setNoteOpen(false); },
                    className: "qa-mod-bulkbtn",
                    children: "Отмена"
                  }),
                  J.jsx("button", {
                    type: "button",
                    onClick: commitNote,
                    className: "h-7 cursor-pointer rounded-[7px] px-2.5 text-[11.5px] font-semibold transition-opacity hover:opacity-90",
                    style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
                    children: "Сохранить"
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
});

const QaModuleCard = v.memo(function ({ module: mod, visibleSteps, completedIds, reviewIds, notes, expanded, justCelebrated, onToggleExpand, onToggleComplete, onToggleReview, onSaveNote, onBulkModule }) {
  const total = mod.steps.length;
  const done = mod.steps.reduce((acc, s) => acc + (completedIds[s.id] ? 1 : 0), 0);
  const rev = mod.steps.reduce((acc, s) => acc + (!completedIds[s.id] && reviewIds[s.id] ? 1 : 0), 0);
  const doneRatio = total > 0 ? done / total : 0;
  const totalRatio = total > 0 ? Math.min(1, (done + rev) / total) : 0;
  const pct = Math.round(doneRatio * 100);
  const isDone = done === total && total > 0;
  const allSubmitted = !isDone && done + rev === total && rev > 0;
  const inProg = (done > 0 || rev > 0) && !isDone;
  const numStr = String(mod.order).padStart(2, "0");

  return J.jsxs(Y.article, {
    layout: "position",
    id: mod.id,
    "data-mod-state": isDone ? "done" : allSubmitted ? "review" : inProg ? "progress" : "todo",
    "data-expanded": expanded ? "true" : "false",
    transition: Ex.smooth,
    whileHover: { y: -1 },
    className: `sheet qa-mod-card relative overflow-hidden rounded-[14px] ${justCelebrated ? "module-celebrating" : ""}`,
    style: {
      borderColor: isDone
        ? "color-mix(in oklab, var(--pass-bright) 48%, var(--border))"
        : allSubmitted
          ? "color-mix(in oklab, var(--review-bright) 52%, var(--border))"
          : inProg
            ? "color-mix(in oklab, var(--accent) 42%, var(--border))"
            : "var(--border)"
    },
    children: [
      J.jsxs("button", {
        type: "button",
        onClick: () => onToggleExpand(mod.id),
        "aria-expanded": expanded,
        className: "flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-black/[0.015] dark:hover:bg-white/[0.02] sm:gap-3.5 sm:px-5 sm:py-3.5",
        children: [
          J.jsx(Y.span, {
            animate: { rotate: expanded ? 90 : 0 },
            transition: Ex.snappy,
            className: "flex h-5 w-5 shrink-0 items-center justify-center",
            style: { color: "var(--text-muted)" },
            "aria-hidden": "true",
            children: J.jsx(E6, { className: "h-4 w-4" })
          }),
          J.jsx(Y.div, {
            animate: isDone && justCelebrated ? { scale: [1, 1.25, 0.94, 1], rotate: [0, -8, 6, 0] } : { scale: 1, rotate: 0 },
            transition: Ex.tactile,
            className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] font-mono text-[11.5px] font-semibold tabular-nums",
            style: {
              backgroundColor: isDone ? "var(--pass)" : allSubmitted ? "var(--review-soft)" : inProg ? "var(--accent-soft)" : "var(--bg-subtle)",
              color: isDone ? "var(--accent-contrast)" : allSubmitted ? "var(--review)" : inProg ? "var(--accent)" : "var(--text-secondary)"
            },
            children: isDone
              ? J.jsx(S6, { className: "h-4 w-4 stroke-[2.8]", "aria-hidden": "true" })
              : allSubmitted
                ? J.jsx(db, { className: "h-4 w-4", "aria-hidden": "true" })
                : numStr
          }),
          J.jsxs("div", {
            className: "min-w-0 flex-1",
            children: [
              J.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  J.jsx("span", { className: "min-w-0 flex-1 truncate text-[14.5px] font-bold tracking-tight", children: mod.title }),
                  rev > 0 && J.jsxs("span", {
                    className: "inline-flex shrink-0 items-center gap-1 rounded-[5px] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums",
                    style: { backgroundColor: "var(--review-soft)", color: "var(--review)" },
                    children: [J.jsx(db, { className: "h-3 w-3", "aria-hidden": "true" }), rev]
                  }),
                  J.jsx("span", {
                    className: "hidden shrink-0 rounded-[5px] px-1.5 py-0.5 text-[11px] font-semibold sm:inline-block",
                    style: {
                      backgroundColor: isDone ? "var(--pass-soft)" : allSubmitted ? "var(--review-soft)" : inProg ? "var(--accent-soft)" : "transparent",
                      color: isDone ? "var(--pass)" : allSubmitted ? "var(--review)" : inProg ? "var(--accent)" : "var(--text-muted)"
                    },
                    children: isDone ? "Готово" : allSubmitted ? "На проверке" : inProg ? "В работе" : "Не начат"
                  })
                ]
              }),
              J.jsxs("div", {
                className: "mt-1.5 flex items-center gap-3",
                children: [
                  J.jsxs("div", {
                    className: "qa-progress-track relative h-[5px] flex-1 overflow-hidden rounded-full",
                    style: { backgroundColor: "var(--ring-track)" },
                    role: "progressbar",
                    "aria-valuenow": pct,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "aria-label": `Прогресс модуля ${mod.title}`,
                    children: [
                      rev > 0 && J.jsx(Y.div, {
                        className: "absolute inset-0 origin-left rounded-full",
                        style: { backgroundColor: "var(--review-bright)" },
                        initial: false,
                        animate: { scaleX: totalRatio },
                        transition: { duration: 0.4, ease: wx }
                      }),
                      J.jsx(Y.div, {
                        className: "relative h-full origin-left rounded-full",
                        style: { backgroundColor: isDone ? "var(--pass-bright)" : "var(--accent)" },
                        initial: false,
                        animate: { scaleX: doneRatio },
                        transition: { duration: 0.4, ease: wx }
                      })
                    ]
                  }),
                  J.jsxs("span", {
                    className: "shrink-0 font-mono text-[11.5px] font-medium tabular-nums",
                    style: { color: isDone ? "var(--pass)" : "var(--text-secondary)" },
                    children: [done, "/", total]
                  })
                ]
              })
            ]
          })
        ]
      }),
      J.jsx(s2, {
        initial: false,
        children: expanded && J.jsx(Y.div, {
          initial: { height: 0, opacity: 0 },
          animate: { height: "auto", opacity: 1, transition: { height: { duration: 0.28, ease: wx }, opacity: { duration: 0.2, delay: 0.04 } } },
          exit: { height: 0, opacity: 0, transition: { height: { duration: 0.2, ease: Tx }, opacity: { duration: 0.14 } } },
          className: "overflow-hidden",
          children: J.jsxs("div", {
            className: "border-t px-2 py-2 sm:px-3",
            style: { borderColor: "var(--border-subtle)" },
            children: [
              J.jsxs("div", {
                className: "qa-mod-bulkbar",
                children: [
                  J.jsxs("span", { children: ["Выполнено ", done, " из ", total, rev > 0 ? ` · ${rev} на проверке` : ""] }),
                  J.jsx("button", {
                    type: "button",
                    onClick: () => onBulkModule?.(mod, !isDone),
                    className: "qa-mod-bulkbtn",
                    children: isDone ? "Снять отметки" : "Отметить весь модуль"
                  })
                ]
              }),
              J.jsx("div", {
                className: "flex flex-col divide-y divide-black/[0.03] dark:divide-white/[0.04]",
                children: visibleSteps.map((step, idx) =>
                  J.jsx(QaStepRow, {
                    step,
                    index: idx,
                    completed: !!completedIds[step.id],
                    inReview: !completedIds[step.id] && !!reviewIds[step.id],
                    note: notes?.[step.id] ?? "",
                    onToggleComplete,
                    onToggleReview,
                    onSaveNote
                  }, step.id)
                )
              })
            ]
          })
        }, "content")
      })
    ]
  });
});

/* === SETTINGS & ACCOUNT VIEW === */
function QaSettingsView({
  state,
  remainingSteps,
  reviewCount,
  todayDoneCount,
  todayReviewCount,
  todayTotalCount,
  syncStatus,
  lastSyncAt,
  onUpdateForecast,
  onSetTheme,
  onSetAccent,
  onToggleSound,
  onToggleFx,
  onRequestResetToday,
  onRequestResetAll,
  onExportBackup,
  onImportBackup,
  onForceSync,
  onChangePassword,
  onLogout
}) {
  const importRef = v.useRef(null);
  const fx = state.fxEnabled !== false;
  const spotProps = qaUseSpotlight(fx);
  const [newPass, setNewPass] = v.useState("");
  const [newPass2, setNewPass2] = v.useState("");
  const [passMsg, setPassMsg] = v.useState(null);
  const [savingPass, setSavingPass] = v.useState(false);

  const forecastInfo = qaCalcForecast(remainingSteps, state.forecast, i5.access_info.valid_until);

  const handlePassSubmit = async (ev) => {
    ev.preventDefault();
    setPassMsg(null);
    const p1 = newPass.trim();
    if (p1.length < 4) {
      setPassMsg({ tone: "danger", text: "Пароль должен быть не короче 4 символов." });
      return;
    }
    if (p1 !== newPass2.trim()) {
      setPassMsg({ tone: "danger", text: "Пароли не совпадают." });
      return;
    }
    setSavingPass(true);
    const res = await onChangePassword(p1);
    setSavingPass(false);
    if (res.ok) {
      setNewPass("");
      setNewPass2("");
      setPassMsg({ tone: "pass", text: "Пароль обновлён в Firebase." });
    } else {
      setPassMsg({ tone: "danger", text: res.error || "Ошибка сохранения пароля." });
    }
  };

  const syncMeta = syncStatus === "synced"
    ? { label: "Синхронизировано с Firebase", color: "var(--pass)", bg: "var(--pass-soft)" }
    : syncStatus === "syncing"
      ? { label: "Синхронизация…", color: "var(--accent)", bg: "var(--accent-soft)" }
      : { label: "Офлайн / ошибка сети", color: "var(--review)", bg: "var(--review-soft)" };

  const lastSyncStr = lastSyncAt
    ? new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date(lastSyncAt))
    : null;

  return J.jsxs("section", {
    "aria-label": "Настройки и учётная запись",
    className: "space-y-5",
    children: [
      J.jsxs("div", {
        children: [
          J.jsx("h1", { className: "text-2xl font-extrabold tracking-tight sm:text-[28px]", children: "Настройки" }),
          J.jsx("p", {
            className: "mt-1 text-sm",
            style: { color: "var(--text-secondary)" },
            children: "Параметры прогноза, сброс дневного прогресса, синхронизация и пароль учётной записи."
          })
        ]
      }),

      /* 1. Forecast Settings Card */
      J.jsxs(Y.div, {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.28, ease: wx, delay: 0.03 },
        ...spotProps,
        className: `sheet qa-card rounded-[16px] ${fx ? "qa-spotlight" : ""}`,
        children: [
          J.jsxs("div", {
            className: "flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-start sm:justify-between",
            style: { borderColor: "var(--border-subtle)" },
            children: [
              J.jsxs("div", {
                children: [
                  J.jsxs("div", {
                    className: "flex items-center gap-2 text-base font-bold tracking-tight",
                    children: [
                      J.jsx(v6, { className: "h-4 w-4 shrink-0", style: { color: "var(--accent)" }, "aria-hidden": "true" }),
                      J.jsx("span", { children: "Настройки прогноза финиша" })
                    ]
                  }),
                  J.jsx("p", {
                    className: "mt-1 text-xs leading-relaxed",
                    style: { color: "var(--text-muted)" },
                    children: "На главном экране отображается рассчитанная дата, а темп задаётся здесь."
                  })
                ]
              }),
              J.jsxs("div", {
                className: "shrink-0 rounded-[10px] border px-3.5 py-2 text-left sm:text-right",
                style: { backgroundColor: "var(--bg-subtle)", borderColor: "var(--border)" },
                children: [
                  J.jsx("div", {
                    className: "text-[13px] font-bold",
                    children: forecastInfo.isComplete && reviewCount > 0 ? "Ожидает проверки" : forecastInfo.formattedDate
                  }),
                  !forecastInfo.isComplete && J.jsxs("div", {
                    className: "mt-0.5 text-[11px]",
                    style: { color: "var(--text-secondary)" },
                    children: ["Через ", forecastInfo.daysNeeded, " дн. · ", forecastInfo.remainingHours, " ч"]
                  })
                ]
              })
            ]
          }),

          J.jsxs("div", {
            className: "mt-5 space-y-4",
            children: [
              J.jsxs("div", {
                className: "flex flex-wrap items-center gap-3",
                children: [
                  J.jsx("div", {
                    className: "inline-flex rounded-[10px] border p-1",
                    style: { backgroundColor: "var(--bg-subtle)", borderColor: "var(--border)" },
                    children: ["lessons", "time"].map((m) => {
                      const active = state.forecast.mode === m;
                      return J.jsxs("button", {
                        type: "button",
                        "aria-pressed": active,
                        onClick: () => onUpdateForecast({ mode: m }),
                        className: "relative cursor-pointer rounded-[7px] px-3 py-1.5 text-xs font-semibold",
                        style: { color: active ? "var(--text)" : "var(--text-muted)" },
                        children: [
                          active && J.jsx(Y.span, {
                            layoutId: "settings-forecast-mode",
                            transition: Ex.snappy,
                            className: "absolute inset-0 rounded-[7px] border",
                            style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)" }
                          }),
                          J.jsx("span", { className: "relative z-10", children: m === "lessons" ? "По урокам" : "По времени" })
                        ]
                      }, m);
                    })
                  }),
                  state.forecast.mode === "lessons"
                    ? J.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          J.jsx("input", {
                            "aria-label": "Количество уроков",
                            type: "number",
                            min: 0.5,
                            max: 100,
                            step: 0.5,
                            value: state.forecast.lessonsRate,
                            onChange: (e) => {
                              const v0 = Number(e.target.value);
                              if (Number.isFinite(v0) && v0 > 0) onUpdateForecast({ lessonsRate: Math.min(100, v0) });
                            },
                            className: "qa-input h-10 w-20 rounded-[10px] border font-mono text-sm font-semibold tabular-nums"
                          }),
                          J.jsxs("div", {
                            className: "relative",
                            children: [
                              J.jsxs("select", {
                                "aria-label": "Период уроков",
                                value: state.forecast.lessonsPeriod,
                                onChange: (e) => onUpdateForecast({ lessonsPeriod: e.target.value }),
                                className: "app-select qa-select h-10 cursor-pointer rounded-[10px] border text-xs font-semibold",
                                children: [
                                  J.jsx("option", { value: "week", children: "в неделю" }),
                                  J.jsx("option", { value: "day", children: "в день" })
                                ]
                              }),
                              J.jsx(w6, { className: "pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                            ]
                          })
                        ]
                      })
                    : J.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          J.jsx("input", {
                            "aria-label": "Количество часов",
                            type: "number",
                            min: 0.25,
                            max: 80,
                            step: 0.25,
                            value: state.forecast.hoursRate,
                            onChange: (e) => {
                              const v0 = Number(e.target.value);
                              if (Number.isFinite(v0) && v0 > 0) onUpdateForecast({ hoursRate: Math.min(80, v0) });
                            },
                            className: "qa-input h-10 w-20 rounded-[10px] border font-mono text-sm font-semibold tabular-nums"
                          }),
                          J.jsxs("div", {
                            className: "relative",
                            children: [
                              J.jsxs("select", {
                                "aria-label": "Период часов",
                                value: state.forecast.hoursPeriod,
                                onChange: (e) => onUpdateForecast({ hoursPeriod: e.target.value }),
                                className: "app-select qa-select h-10 cursor-pointer rounded-[10px] border text-xs font-semibold",
                                children: [
                                  J.jsx("option", { value: "day", children: "ч в день" }),
                                  J.jsx("option", { value: "week", children: "ч в неделю" })
                                ]
                              }),
                              J.jsx(w6, { className: "pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                            ]
                          })
                        ]
                      })
                ]
              }),

              J.jsx("div", {
                className: "flex flex-wrap items-center gap-2",
                children: (state.forecast.mode === "lessons"
                  ? [
                      { label: "3 / нед", rate: 3, period: "week" },
                      { label: "5 / нед", rate: 5, period: "week" },
                      { label: "1 / день", rate: 1, period: "day" },
                      { label: "2 / день", rate: 2, period: "day" }
                    ]
                  : [
                      { label: "0.5 ч / дн", rate: 0.5, period: "day" },
                      { label: "1 ч / дн", rate: 1, period: "day" },
                      { label: "2 ч / дн", rate: 2, period: "day" },
                      { label: "10 ч / нед", rate: 10, period: "week" }
                    ]
                ).map((preset) => {
                  const isSel = state.forecast.mode === "lessons"
                    ? state.forecast.lessonsRate === preset.rate && state.forecast.lessonsPeriod === preset.period
                    : state.forecast.hoursRate === preset.rate && state.forecast.hoursPeriod === preset.period;
                  return J.jsx("button", {
                    type: "button",
                    "aria-pressed": isSel,
                    onClick: () => onUpdateForecast(
                      state.forecast.mode === "lessons"
                        ? { lessonsRate: preset.rate, lessonsPeriod: preset.period }
                        : { hoursRate: preset.rate, hoursPeriod: preset.period }
                    ),
                    className: "cursor-pointer rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition-colors",
                    style: {
                      backgroundColor: isSel ? "var(--accent-soft)" : "var(--bg-subtle)",
                      borderColor: isSel ? "var(--accent-border)" : "transparent",
                      color: isSel ? "var(--accent)" : "var(--text-secondary)"
                    },
                    children: preset.label
                  }, preset.label);
                })
              }),

              J.jsxs("label", {
                className: "flex cursor-pointer items-center gap-2.5 text-xs leading-relaxed",
                style: { color: "var(--text-secondary)" },
                children: [
                  J.jsx("input", {
                    type: "checkbox",
                    checked: state.forecast.useTypeWeights,
                    onChange: (e) => onUpdateForecast({ useTypeWeights: e.target.checked }),
                    className: "h-4 w-4 shrink-0 accent-blue-600"
                  }),
                  J.jsxs("span", {
                    children: ["Учитывать длительность по типам (материал ", a5.Материал, " м, тест ", a5.Тест, " м, задание ", a5.Задание, " м)"]
                  })
                ]
              })
            ]
          })
        ]
      }),

      /* 2. Two-column grid: Progress Reset + Appearance */
      J.jsxs("div", {
        className: "grid grid-cols-1 gap-4 lg:grid-cols-2",
        children: [
          J.jsxs("div", {
            ...spotProps,
            className: `sheet qa-card qa-card-hover flex flex-col justify-between gap-4 rounded-[16px] ${fx ? "qa-spotlight" : ""}`,
            children: [
              J.jsxs("div", {
                children: [
                  J.jsxs("div", {
                    className: "flex items-center gap-2 text-base font-bold tracking-tight",
                    children: [
                      J.jsx(E8, { className: "h-4 w-4 shrink-0", style: { color: "var(--review)" }, "aria-hidden": "true" }),
                      J.jsx("span", { children: "Управление прогрессом" })
                    ]
                  }),
                  J.jsxs("p", {
                    className: "mt-2 text-xs leading-relaxed",
                    style: { color: "var(--text-secondary)" },
                    children: [
                      "Сегодня отмечено: ",
                      J.jsx("strong", { className: "font-mono tabular-nums", style: { color: "var(--text)" }, children: todayDoneCount }),
                      " выполнено и ",
                      J.jsx("strong", { className: "font-mono tabular-nums", style: { color: "var(--review)" }, children: todayReviewCount }),
                      " на проверке. Можно отменить только сегодняшние отметки или сбросить трекер к исходному снимку (114 из 367)."
                    ]
                  })
                ]
              }),
              J.jsxs("div", {
                className: "flex flex-col gap-2.5",
                children: [
                  J.jsxs("div", {
                    className: "qa-backup-row",
                    children: [
                      J.jsxs("button", {
                        type: "button",
                        onClick: onExportBackup,
                        className: "inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border px-3 text-xs font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                        style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                        children: [
                          J.jsx(IcDownload, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                          J.jsx("span", { children: "Экспорт JSON" })
                        ]
                      }),
                      J.jsxs("button", {
                        type: "button",
                        onClick: () => importRef.current?.click(),
                        className: "inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border px-3 text-xs font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                        style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                        children: [
                          J.jsx(IcUpload, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                          J.jsx("span", { children: "Импорт JSON" })
                        ]
                      }),
                      J.jsx("input", {
                        ref: importRef,
                        type: "file",
                        accept: "application/json,.json",
                        className: "sr-only",
                        "aria-label": "Импорт резервной копии JSON",
                        onChange: (e) => {
                          const file = e.target.files?.[0];
                          if (file) onImportBackup?.(file);
                          e.target.value = "";
                        }
                      })
                    ]
                  }),
                  J.jsxs("button", {
                    type: "button",
                    disabled: todayTotalCount === 0,
                    onClick: onRequestResetToday,
                    className: "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-4 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                    style: { backgroundColor: "var(--review-soft)", borderColor: "var(--review-border)", color: "var(--review)" },
                    children: [
                      J.jsx(E8, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      J.jsxs("span", { children: ["Сбросить прогресс за сегодня", todayTotalCount > 0 ? ` (${todayTotalCount})` : ""] })
                    ]
                  }),
                  J.jsxs("button", {
                    type: "button",
                    onClick: onRequestResetAll,
                    className: "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-4 text-xs font-semibold transition-colors hover:bg-red-500/10",
                    style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--danger)" },
                    children: [
                      J.jsx(px, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      J.jsx("span", { children: "Сбросить весь прогресс" })
                    ]
                  })
                ]
              })
            ]
          }),

          J.jsxs("div", {
            ...spotProps,
            className: `sheet qa-card qa-card-hover flex flex-col justify-between gap-4 rounded-[16px] ${fx ? "qa-spotlight" : ""}`,
            children: [
              J.jsxs("div", {
                children: [
                  J.jsxs("div", {
                    className: "flex items-center gap-2 text-base font-bold tracking-tight",
                    children: [
                      J.jsx(u8, { className: "h-4 w-4 shrink-0", style: { color: "var(--accent)" }, "aria-hidden": "true" }),
                      J.jsx("span", { children: "Оформление и эффекты" })
                    ]
                  }),
                  J.jsx("p", {
                    className: "mt-2 text-xs leading-relaxed",
                    style: { color: "var(--text-secondary)" },
                    children: "Выберите тему интерфейса. Настройка сохраняется в облаке и применяется на ПК и телефоне."
                  })
                ]
              }),
              J.jsxs("div", {
                className: "space-y-2",
                children: [
                  J.jsx("div", {
                    className: "text-[11.5px] font-semibold",
                    style: { color: "var(--text-muted)" },
                    children: "Цветовой акцент"
                  }),
                  J.jsx("div", {
                    className: "grid grid-cols-4 gap-2",
                    children: [
                      { id: "indigo", label: "Индиго", swatch: "#6366f1" },
                      { id: "emerald", label: "Изумруд", swatch: "#10b981" },
                      { id: "sky", label: "Небо", swatch: "#0ea5e9" },
                      { id: "rose", label: "Коралл", swatch: "#f43f5e" }
                    ].map((pal) => {
                      const active = (state.accent || "indigo") === pal.id;
                      return J.jsxs("button", {
                        type: "button",
                        onClick: () => onSetAccent(pal.id),
                        "aria-pressed": active,
                        className: "flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border px-2 text-[11.5px] font-semibold transition-colors",
                        style: {
                          backgroundColor: active ? "var(--accent-soft)" : "var(--bg-subtle)",
                          borderColor: active ? "var(--accent-border)" : "transparent",
                          color: active ? "var(--accent)" : "var(--text-secondary)"
                        },
                        children: [
                          J.jsx("span", {
                            className: "h-2.5 w-2.5 shrink-0 rounded-full",
                            style: { backgroundColor: pal.swatch }
                          }),
                          J.jsx("span", { className: "truncate", children: pal.label })
                        ]
                      }, pal.id);
                    })
                  })
                ]
              }),
              J.jsx("div", {
                className: "grid grid-cols-3 gap-2.5",
                children: [
                  { id: "light", label: "Светлая", icon: sx },
                  { id: "dark", label: "Тёмная", icon: u8 },
                  { id: "system", label: "Авто", icon: c8 }
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = state.theme === opt.id;
                  return J.jsxs("button", {
                    type: "button",
                    "aria-pressed": active,
                    onClick: () => onSetTheme(opt.id),
                    className: "qa-theme-btn flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border text-xs font-semibold transition-colors",
                    style: {
                      backgroundColor: active ? "var(--accent-soft)" : "var(--bg-subtle)",
                      borderColor: active ? "var(--accent-border)" : "transparent",
                      color: active ? "var(--accent)" : "var(--text-secondary)"
                    },
                    children: [
                      J.jsx(Icon, { className: "h-4 w-4", "aria-hidden": "true" }),
                      J.jsx("span", { children: opt.label })
                    ]
                  }, opt.id);
                })
              }),
              J.jsxs("div", {
                className: "grid grid-cols-2 gap-2.5",
                children: [
                  J.jsxs("button", {
                    type: "button",
                    onClick: onToggleSound,
                    "aria-pressed": state.soundEnabled !== false,
                    className: "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-3 text-xs font-semibold transition-colors",
                    style: {
                      backgroundColor: state.soundEnabled !== false ? "var(--accent-soft)" : "var(--bg-subtle)",
                      borderColor: state.soundEnabled !== false ? "var(--accent-border)" : "var(--border)",
                      color: state.soundEnabled !== false ? "var(--accent)" : "var(--text-secondary)"
                    },
                    children: [
                      J.jsx(state.soundEnabled !== false ? _x : yx, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      J.jsx("span", { className: "truncate", children: state.soundEnabled !== false ? "Звук кликов: ВКЛ" : "Звук кликов: ВЫКЛ" })
                    ]
                  }),
                  J.jsxs("button", {
                    type: "button",
                    onClick: onToggleFx,
                    "aria-pressed": state.fxEnabled !== false,
                    className: "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-3 text-xs font-semibold transition-colors",
                    style: {
                      backgroundColor: state.fxEnabled !== false ? "var(--accent-soft)" : "var(--bg-subtle)",
                      borderColor: state.fxEnabled !== false ? "var(--accent-border)" : "var(--border)",
                      color: state.fxEnabled !== false ? "var(--accent)" : "var(--text-secondary)"
                    },
                    children: [
                      J.jsx(IcSparkles, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      J.jsx("span", { className: "truncate", children: state.fxEnabled !== false ? "Эффекты: ВКЛ" : "Эффекты: ВЫКЛ" })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),

      /* 3. Account, Firebase Sync & Password Card */
      J.jsxs(Y.div, {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.28, ease: wx, delay: 0.14 },
        ...spotProps,
        className: `sheet qa-card rounded-[16px] ${fx ? "qa-spotlight" : ""}`,
        children: [
          J.jsxs("div", {
            className: "flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between",
            style: { borderColor: "var(--border-subtle)" },
            children: [
              J.jsxs("div", {
                children: [
                  J.jsxs("div", {
                    className: "flex items-center gap-2 text-base font-bold tracking-tight",
                    children: [
                      J.jsx(IcCloud, { className: "h-4 w-4 shrink-0", style: { color: "var(--accent)" }, "aria-hidden": "true" }),
                      J.jsx("span", { children: "Учётная запись и синхронизация" })
                    ]
                  }),
                  J.jsxs("div", {
                    className: "mt-2 flex flex-wrap items-center gap-2 text-xs",
                    children: [
                      J.jsxs("span", {
                        className: "inline-flex items-center gap-1.5 rounded-[7px] px-2.5 py-1 font-semibold",
                        style: { backgroundColor: syncMeta.bg, color: syncMeta.color },
                        children: [
                          J.jsx("span", { className: "h-2 w-2 rounded-full", style: { backgroundColor: syncMeta.color } }),
                          syncMeta.label
                        ]
                      }),
                      lastSyncStr && J.jsxs("span", {
                        className: "font-mono text-[11px]",
                        style: { color: "var(--text-muted)" },
                        children: ["Обновлено в ", lastSyncStr]
                      })
                    ]
                  })
                ]
              }),
              J.jsxs("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                  J.jsx("button", {
                    type: "button",
                    onClick: onForceSync,
                    className: "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[9px] border px-3.5 text-xs font-semibold hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                    style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text)" },
                    children: "Синхронизировать"
                  }),
                  J.jsxs("button", {
                    type: "button",
                    onClick: onLogout,
                    className: "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[9px] border px-3.5 text-xs font-semibold hover:bg-red-500/10",
                    style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--danger)" },
                    children: [
                      J.jsx(IcLogOut, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                      J.jsx("span", { children: "Выйти" })
                    ]
                  })
                ]
              })
            ]
          }),

          J.jsxs("form", {
            onSubmit: handlePassSubmit,
            className: "mt-5 space-y-3",
            children: [
              J.jsxs("div", {
                className: "flex items-center gap-1.5 text-xs font-semibold",
                style: { color: "var(--text-secondary)" },
                children: [
                  J.jsx(IcKey, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                  J.jsx("span", { children: "Сменить пароль входа (хранится в Firebase)" })
                ]
              }),
              J.jsxs("div", {
                className: "qa-pass-row",
                children: [
                  J.jsx("input", {
                    type: "password",
                    autoComplete: "new-password",
                    "aria-label": "Новый пароль",
                    value: newPass,
                    onChange: (e) => setNewPass(e.target.value),
                    placeholder: "Новый пароль (от 4 символов)",
                    className: "qa-input h-10 w-full flex-1 rounded-[10px] border text-xs"
                  }),
                  J.jsx("input", {
                    type: "password",
                    autoComplete: "new-password",
                    "aria-label": "Повторите новый пароль",
                    value: newPass2,
                    onChange: (e) => setNewPass2(e.target.value),
                    placeholder: "Повторите пароль",
                    className: "qa-input h-10 w-full flex-1 rounded-[10px] border text-xs"
                  }),
                  J.jsx("button", {
                    type: "submit",
                    disabled: savingPass,
                    className: "h-10 shrink-0 cursor-pointer rounded-[10px] px-5 text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-40",
                    style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
                    children: savingPass ? "Сохранение…" : "Сохранить"
                  })
                ]
              }),
              passMsg && J.jsx("p", {
                role: "alert",
                className: "text-xs font-semibold",
                style: { color: passMsg.tone === "pass" ? "var(--pass)" : "var(--danger)" },
                children: passMsg.text
              })
            ]
          })
        ]
      })
    ]
  });
}

/* === NAVIGATION === */
const QA_NAV_ITEMS = [
  { id: "program", label: "Программа курса", mobileLabel: "Курс", icon: b6 },
  { id: "knowledge", label: "База знаний", mobileLabel: "База", icon: f6 },
  { id: "settings", label: "Настройки", mobileLabel: "Настройки", icon: IcSettings }
];

function QaNav({ activeTab, onChangeTab, kbCount, completedIds, reviewIds, selectedTrack, onSelectTrack, streak, activeToday, syncStatus, theme, onCycleTheme, soundEnabled, onToggleSound }) {
  const mobileHdrRef = v.useRef(null);

  v.useEffect(() => {
    const el = mobileHdrRef.current;
    if (!el) return;
    const syncHeight = () => {
      const h = el.offsetHeight || 0;
      document.documentElement.style.setProperty("--qa-mobile-hdr", `${h}px`);
    };
    syncHeight();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(syncHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  const ThemeIcon = theme === "dark" ? u8 : theme === "light" ? sx : c8;
  const themeLabel = theme === "dark" ? "Тёмная" : theme === "light" ? "Светлая" : "Авто";
  const syncColor = syncStatus === "synced" ? "var(--pass-bright)" : syncStatus === "syncing" ? "var(--accent)" : "var(--review)";
  const syncTitle = syncStatus === "synced" ? "Синхронизировано с Firebase" : syncStatus === "syncing" ? "Сохраняем в Firebase…" : "Нет связи с Firebase";

  return J.jsxs(J.Fragment, {
    children: [
      /* Desktop Sidebar */
      J.jsxs("aside", {
        "aria-label": "Навигация трекера",
        className: "hidden lg:sticky lg:top-0 lg:z-30 lg:flex lg:h-screen lg:w-[258px] lg:shrink-0 lg:flex-col lg:border-r",
        style: { backgroundColor: "var(--bg-rail)", borderColor: "var(--border)" },
        children: [
          J.jsx("div", {
            className: "flex items-center justify-between px-5 pt-5 pb-4",
            children: J.jsxs("button", {
              type: "button",
              onClick: () => { onChangeTab("program"); window.scrollTo({ top: 0, behavior: "smooth" }); },
              className: "flex cursor-pointer items-center gap-2.5 text-left transition-opacity hover:opacity-85",
              children: [
                J.jsx("span", {
                  className: "flex h-8 w-8 items-center justify-center rounded-[10px]",
                  style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
                  children: J.jsx(QaBrandLogo, { size: 17 })
                }),
                J.jsxs("span", {
                  className: "leading-tight",
                  children: [
                    J.jsx("span", { className: "block text-[15px] font-bold tracking-tight", children: "QA Трекер" }),
                    J.jsxs("span", { className: "block text-[11.5px]", style: { color: "var(--text-muted)" }, children: [i5.course_title, ", iJunior"] })
                  ]
                })
              ]
            })
          }),
          J.jsx("nav", {
            "aria-label": "Разделы",
            className: "px-3",
            children: J.jsx("ul", {
              className: "space-y-0.5",
              children: QA_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                const badge = item.id === "knowledge" ? kbCount : 0;
                return J.jsx("li", {
                  children: J.jsxs("button", {
                    type: "button",
                    onClick: () => onChangeTab(item.id),
                    "aria-current": active ? "page" : undefined,
                    className: "relative flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2 text-[13.5px] font-semibold transition-colors",
                    style: { color: active ? "var(--text)" : "var(--text-secondary)" },
                    children: [
                      active && J.jsx(Y.span, {
                        layoutId: "rail-active-nav",
                        transition: Ex.snappy,
                        className: "absolute inset-0 rounded-[10px] border",
                        style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", boxShadow: "0 1px 2px rgba(15, 23, 42, 0.05)" }
                      }),
                      J.jsx(Icon, { className: "relative z-10 h-4 w-4 shrink-0", style: { color: active ? "var(--accent)" : "var(--text-muted)" }, "aria-hidden": "true" }),
                      J.jsx("span", { className: "relative z-10 flex-1 text-left", children: item.label }),
                      badge > 0 && J.jsx("span", {
                        className: "relative z-10 rounded-[6px] px-1.5 py-0.5 font-mono text-[10.5px] font-medium leading-none tabular-nums",
                        style: { backgroundColor: "var(--accent-soft)", color: "var(--accent)" },
                        children: badge
                      })
                    ]
                  })
                }, item.id);
              })
            })
          }),
          J.jsxs("div", {
            className: "mt-5 flex-1 overflow-y-auto border-t px-4 py-4",
            style: { borderColor: "var(--border)" },
            children: [
              J.jsxs("div", {
                className: "mb-2.5 flex items-center justify-between px-1",
                children: [
                  J.jsx("span", { className: "text-[12px] font-semibold", style: { color: "var(--text-muted)" }, children: "Треки программы" }),
                  selectedTrack !== "all" && J.jsx("button", {
                    type: "button",
                    onClick: () => onSelectTrack("all"),
                    className: "cursor-pointer text-[11px] font-semibold hover:underline",
                    style: { color: "var(--accent)" },
                    children: "Сбросить"
                  })
                ]
              }),
              J.jsx("ul", {
                className: "space-y-1",
                children: p5.map((track) => {
                  const trackSteps = c5.filter((m) => m.track === track.name).flatMap((m) => m.steps);
                  const done = trackSteps.reduce((acc, s) => acc + (completedIds[s.id] ? 1 : 0), 0);
                  const rev = trackSteps.reduce((acc, s) => acc + (!completedIds[s.id] && reviewIds[s.id] ? 1 : 0), 0);
                  const doneRatio = track.stepCount > 0 ? done / track.stepCount : 0;
                  const totalRatio = track.stepCount > 0 ? Math.min(1, (done + rev) / track.stepCount) : 0;
                  const pct = Math.round(doneRatio * 100);
                  const active = activeTab === "program" && selectedTrack === track.name;
                  const isDone = pct === 100;
                  return J.jsx("li", {
                    children: J.jsxs("button", {
                      type: "button",
                      "aria-pressed": active,
                      onClick: () => { onChangeTab("program"); onSelectTrack(active ? "all" : track.name); },
                      className: "w-full cursor-pointer rounded-[10px] px-2.5 py-2 text-left transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                      style: { backgroundColor: active ? "var(--accent-soft)" : undefined },
                      children: [
                        J.jsxs("div", {
                          className: "flex items-center justify-between gap-1.5 text-[12.5px] font-medium",
                          children: [
                            J.jsx("span", { className: "truncate", style: { color: active ? "var(--accent)" : "var(--text)" }, children: track.shortName }),
                            J.jsxs("div", {
                              className: "flex shrink-0 items-center gap-1.5",
                              children: [
                                rev > 0 && J.jsxs("span", {
                                  className: "inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold tabular-nums",
                                  title: `На проверке: ${rev}`,
                                  style: { color: "var(--review)" },
                                  children: [J.jsx(db, { className: "h-2.5 w-2.5", "aria-hidden": "true" }), rev]
                                }),
                                J.jsxs("span", { className: "font-mono text-[11px] tabular-nums", style: { color: isDone ? "var(--pass)" : "var(--text-muted)" }, children: [pct, "%"] })
                              ]
                            })
                          ]
                        }),
                        J.jsxs("div", {
                          className: "qa-progress-track relative mt-1.5 h-[4px] overflow-hidden rounded-full",
                          style: { backgroundColor: "var(--ring-track)" },
                          children: [
                            rev > 0 && J.jsx(Y.div, {
                              className: "absolute inset-0 origin-left rounded-full",
                              style: { backgroundColor: "var(--review-bright)" },
                              initial: false,
                              animate: { scaleX: totalRatio },
                              transition: { duration: 0.45, ease: wx }
                            }),
                            J.jsx(Y.div, {
                              className: "relative h-full origin-left rounded-full",
                              style: { backgroundColor: isDone ? "var(--pass-bright)" : "var(--accent)" },
                              initial: false,
                              animate: { scaleX: doneRatio },
                              transition: { duration: 0.45, ease: wx }
                            })
                          ]
                        })
                      ]
                    })
                  }, track.name);
                })
              })
            ]
          }),
          J.jsxs("div", {
            className: "space-y-2 border-t px-3 py-3",
            style: { borderColor: "var(--border)" },
            children: [
              J.jsxs("div", {
                className: "flex items-center gap-1.5",
                children: [
                  J.jsxs("div", {
                    className: "flex flex-1 items-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-[12px] font-semibold",
                    title: "Серия дней подряд",
                    style: {
                      backgroundColor: activeToday ? "var(--review-soft)" : "var(--bg-sheet)",
                      borderColor: activeToday ? "var(--review-border)" : "var(--border)",
                      color: activeToday ? "var(--review)" : "var(--text-secondary)"
                    },
                    children: [
                      J.jsx(Tb, { className: `h-3.5 w-3.5 ${activeToday ? "fill-current qa-flame-anim" : ""}`, "aria-hidden": "true" }),
                      J.jsx("span", { className: "font-mono tabular-nums", children: streak }),
                      J.jsx("span", { className: "text-[11px] font-medium", children: "дн." })
                    ]
                  }),
                  J.jsxs("button", {
                    type: "button",
                    onClick: onCycleTheme,
                    title: `Тема: ${themeLabel}`,
                    className: "flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-[12px] font-semibold transition-colors hover:opacity-85",
                    style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                    children: [
                      J.jsx(ThemeIcon, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                      J.jsx("span", { children: themeLabel })
                    ]
                  }),
                  J.jsx("button", {
                    type: "button",
                    onClick: onToggleSound,
                    title: soundEnabled ? "Выключить звук" : "Включить звук",
                    "aria-label": soundEnabled ? "Выключить звук" : "Включить звук",
                    className: "flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border transition-colors hover:opacity-85",
                    style: {
                      backgroundColor: soundEnabled ? "var(--accent-soft)" : "var(--bg-sheet)",
                      borderColor: soundEnabled ? "var(--accent-border)" : "var(--border)",
                      color: soundEnabled ? "var(--accent)" : "var(--text-muted)"
                    },
                    children: J.jsx(soundEnabled ? _x : yx, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                  })
                ]
              }),
              J.jsxs("button", {
                type: "button",
                onClick: () => onChangeTab("settings"),
                title: syncTitle,
                className: "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors hover:opacity-85",
                style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                children: [
                  J.jsxs("span", {
                    className: "inline-flex items-center gap-1.5 truncate",
                    children: [
                      J.jsx("span", { className: "qa-sync-dot h-2 w-2 shrink-0 rounded-full", style: { backgroundColor: syncColor } }),
                      J.jsx("span", { className: "truncate", children: syncStatus === "synced" ? "Облако подключено" : syncStatus === "syncing" ? "Сохранение…" : "Офлайн" })
                    ]
                  }),
                  J.jsx(IcCloud, { className: "h-3.5 w-3.5 shrink-0", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                ]
              })
            ]
          })
        ]
      }),

      /* Mobile Sticky Header */
      J.jsx("header", {
        ref: mobileHdrRef,
        className: "sticky top-0 z-30 border-b backdrop-blur-md lg:hidden",
        style: { borderColor: "var(--border)", backgroundColor: "color-mix(in oklab, var(--bg) 92%, transparent)" },
        children: J.jsxs("div", {
          className: "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5",
          children: [
            J.jsxs("button", {
              type: "button",
              onClick: () => onChangeTab("program"),
              className: "flex cursor-pointer items-center gap-2",
              children: [
                J.jsx("span", {
                  className: "flex h-7 w-7 items-center justify-center rounded-[8px]",
                  style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
                  children: J.jsx(QaBrandLogo, { size: 14 })
                }),
                J.jsx("span", { className: "text-[14.5px] font-bold tracking-tight", children: "QA Трекер" })
              ]
            }),
            J.jsxs("div", {
              className: "flex items-center gap-1.5",
              children: [
                J.jsxs("div", {
                  className: "flex h-8 items-center gap-1 rounded-[8px] border px-2 text-xs font-semibold",
                  title: "Серия дней подряд",
                  style: {
                    backgroundColor: activeToday ? "var(--review-soft)" : "var(--bg-sheet)",
                    borderColor: activeToday ? "var(--review-border)" : "var(--border)",
                    color: activeToday ? "var(--review)" : "var(--text-secondary)"
                  },
                  children: [
                    J.jsx(Tb, { className: `h-3.5 w-3.5 ${activeToday ? "fill-current qa-flame-anim" : ""}`, "aria-hidden": "true" }),
                    J.jsx("span", { className: "font-mono text-[11px] tabular-nums", children: streak })
                  ]
                }),
                J.jsx("button", {
                  type: "button",
                  onClick: () => onChangeTab("settings"),
                  title: syncTitle,
                  "aria-label": syncTitle,
                  className: "flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border",
                  style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)" },
                  children: J.jsx("span", { className: "qa-sync-dot h-2.5 w-2.5 rounded-full", style: { backgroundColor: syncColor } })
                }),
                J.jsx("button", {
                  type: "button",
                  onClick: onToggleSound,
                  "aria-label": soundEnabled ? "Выключить звук" : "Включить звук",
                  title: soundEnabled ? "Звук включён" : "Звук выключен",
                  className: "flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border",
                  style: {
                    backgroundColor: soundEnabled ? "var(--accent-soft)" : "var(--bg-sheet)",
                    borderColor: soundEnabled ? "var(--accent-border)" : "var(--border)",
                    color: soundEnabled ? "var(--accent)" : "var(--text-muted)"
                  },
                  children: J.jsx(soundEnabled ? _x : yx, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                }),
                J.jsx("button", {
                  type: "button",
                  onClick: onCycleTheme,
                  "aria-label": `Тема: ${themeLabel}`,
                  className: "flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border",
                  style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                  children: J.jsx(ThemeIcon, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                })
              ]
            }),
            J.jsx("nav", {
              "aria-label": "Разделы",
              className: "grid w-full grid-cols-3 gap-1 rounded-[10px] border p-1",
              style: { backgroundColor: "var(--bg-subtle)", borderColor: "var(--border)" },
              children: QA_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return J.jsxs("button", {
                  type: "button",
                  onClick: () => onChangeTab(item.id),
                  "aria-current": active ? "page" : undefined,
                  className: "relative flex cursor-pointer items-center justify-center gap-1.5 rounded-[7px] px-2 py-1.5 text-[12px] font-semibold",
                  style: { color: active ? "var(--text)" : "var(--text-secondary)" },
                  children: [
                    active && J.jsx(Y.span, {
                      layoutId: "mobile-active-nav",
                      transition: Ex.snappy,
                      className: "absolute inset-0 rounded-[7px] border",
                      style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)" }
                    }),
                    J.jsx(Icon, { className: "relative z-10 h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                    J.jsx("span", { className: "relative z-10 truncate", children: item.mobileLabel })
                  ]
                }, item.id);
              })
            })
          ]
        })
      })
    ]
  });
}

/* === TOASTS === */
function QaToasts({ toasts, onDismiss }) {
  return J.jsx("div", {
    "aria-live": "polite",
    "aria-atomic": "false",
    className: "pointer-events-none fixed bottom-4 left-4 right-4 z-50 flex flex-col items-start gap-2 sm:bottom-5 sm:left-auto sm:right-5 sm:w-[340px]",
    children: J.jsx(s2, {
      initial: false,
      children: toasts.map((toast) => {
        const Icon = toast.tone === "celebrate" ? m8 : toast.tone === "success" ? ab : toast.tone === "warning" ? px : n8;
        const color = toast.tone === "celebrate" || toast.tone === "success" ? "var(--pass)" : toast.tone === "warning" ? "var(--review)" : "var(--accent)";
        const bg = toast.tone === "celebrate" || toast.tone === "success" ? "var(--pass-soft)" : toast.tone === "warning" ? "var(--review-soft)" : "var(--accent-soft)";
        return J.jsxs(Y.div, {
          layout: "position",
          initial: { opacity: 0, y: 18, scale: 0.94 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 10, scale: 0.95 },
          transition: Ex.tactile,
          className: "pointer-events-auto flex w-full items-start gap-3 rounded-[14px] border p-3.5 backdrop-blur-md",
          style: {
            backgroundColor: "color-mix(in oklab, var(--bg-sheet) 96%, transparent)",
            borderColor: toast.tone === "celebrate" ? "var(--pass-border)" : "var(--border)",
            boxShadow: "var(--shadow-float)"
          },
          children: [
            J.jsx("div", {
              className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]",
              style: { backgroundColor: bg, color },
              children: J.jsx(Icon, { className: "h-4 w-4", "aria-hidden": "true" })
            }),
            J.jsxs("div", {
              className: "min-w-0 flex-1",
              children: [
                J.jsx("div", { className: "text-[13px] font-bold leading-snug", children: toast.title }),
                toast.description && J.jsx("div", { className: "mt-0.5 text-xs leading-snug", style: { color: "var(--text-secondary)" }, children: toast.description }),
                toast.undoAction && J.jsx("button", {
                  type: "button",
                  onClick: () => { toast.undoAction?.(); onDismiss(toast.id); },
                  className: "mt-1.5 cursor-pointer text-xs font-semibold underline underline-offset-2",
                  style: { color: "var(--accent)" },
                  children: "Отменить"
                })
              ]
            }),
            J.jsx("button", {
              type: "button",
              onClick: () => onDismiss(toast.id),
              "aria-label": "Закрыть уведомление",
              className: "flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/5",
              style: { color: "var(--text-muted)" },
              children: J.jsx(xx, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
            })
          ]
        }, toast.id);
      })
    })
  });
}

/* === PROGRAM TOOLBAR (v9 Clean & Compact — Type select instead of 4 extra pills) === */
const QA_STATUS_FILTERS = [
  { id: "all", label: "Все" },
  { id: "todo", label: "Осталось" },
  { id: "review", label: "На проверке" },
  { id: "done", label: "Сделано" }
];
const QA_TYPE_FILTERS = [
  { id: "all", label: "Все типы" },
  { id: "Материал", label: "Материалы" },
  { id: "Тест", label: "Тесты" },
  { id: "Задание", label: "Задания" }
];

function QaToolbar({ searchQuery, onChangeSearch, searchInputRef, statusFilter, onChangeStatusFilter, typeFilter, onChangeTypeFilter, trackFilter, onChangeTrackFilter, hasFilters, onResetFilters, counts, shownModules, shownSteps, allExpanded, onToggleExpandAll }) {
  return J.jsxs("div", {
    className: "space-y-3 border-b pb-4",
    style: { borderColor: "var(--border)" },
    children: [
      J.jsxs("div", {
        className: "flex flex-col gap-2 md:flex-row md:items-center",
        children: [
          J.jsxs("div", {
            className: "relative flex-1",
            children: [
              J.jsx(rx, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" }),
              J.jsx("input", {
                ref: searchInputRef,
                type: "search",
                value: searchQuery,
                onChange: (e) => onChangeSearch(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Escape") {
                    if (searchQuery) onChangeSearch("");
                    e.currentTarget.blur();
                  }
                },
                placeholder: "Найти модуль или урок…",
                "aria-label": "Поиск по модулям и урокам",
                className: "qa-input h-[38px] w-full rounded-[10px] border pl-9 pr-10 text-sm transition-colors placeholder:opacity-70",
                style: { backgroundColor: "var(--bg-sheet)" }
              }),
              searchQuery
                ? J.jsx("button", {
                    type: "button",
                    onClick: () => onChangeSearch(""),
                    "aria-label": "Очистить поиск",
                    className: "absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10",
                    style: { color: "var(--text-muted)" },
                    children: J.jsx(xx, { className: "h-3.5 w-3.5" })
                  })
                : J.jsx("kbd", {
                    className: "pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-[5px] border px-1.5 py-0.5 font-mono text-[10px] font-medium sm:inline-block",
                    style: { backgroundColor: "var(--bg-subtle)", borderColor: "var(--border)", color: "var(--text-muted)" },
                    children: "/"
                  })
            ]
          }),
          J.jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              J.jsxs("div", {
                className: "relative flex-1 md:w-56 md:flex-none",
                children: [
                  J.jsxs("select", {
                    value: trackFilter,
                    onChange: (e) => onChangeTrackFilter(e.target.value),
                    "aria-label": "Фильтр по треку",
                    className: "app-select qa-select w-full cursor-pointer rounded-[10px] border text-xs font-semibold sm:text-[13px]",
                    style: { backgroundColor: "var(--bg-sheet)" },
                    children: [
                      J.jsxs("option", { value: "all", children: ["Все треки (", p5.length, ")"] }),
                      p5.map((t) => J.jsxs("option", { value: t.name, children: [t.name, " (", t.moduleCount, ")"] }, t.name))
                    ]
                  }),
                  J.jsx(w6, { className: "pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                ]
              }),
              J.jsxs("div", {
                className: "relative flex-1 md:w-36 md:flex-none",
                children: [
                  J.jsx("select", {
                    value: typeFilter,
                    onChange: (e) => onChangeTypeFilter(e.target.value),
                    "aria-label": "Фильтр по типу урока",
                    className: "app-select qa-select w-full cursor-pointer rounded-[10px] border text-xs font-semibold sm:text-[13px]",
                    style: { backgroundColor: "var(--bg-sheet)" },
                    children: QA_TYPE_FILTERS.map((tf) => J.jsx("option", { value: tf.id, children: tf.label }, tf.id))
                  }),
                  J.jsx(w6, { className: "pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2", style: { color: "var(--text-muted)" }, "aria-hidden": "true" })
                ]
              }),
              J.jsx(Y.button, {
                whileTap: { scale: 0.96 },
                transition: Ex.snappy,
                type: "button",
                onClick: onToggleExpandAll,
                title: allExpanded ? "Свернуть все модули" : "Развернуть все модули",
                "aria-label": allExpanded ? "Свернуть все модули" : "Развернуть все модули",
                className: "flex h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border px-3 text-xs font-semibold transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                style: { backgroundColor: "var(--bg-sheet)", borderColor: "var(--border)", color: "var(--text-secondary)" },
                children: allExpanded
                  ? J.jsxs(J.Fragment, { children: [J.jsx(tb, { className: "h-4 w-4", "aria-hidden": "true" }), J.jsx("span", { className: "hidden lg:inline", children: "Свернуть" })] })
                  : J.jsxs(J.Fragment, { children: [J.jsx(rb, { className: "h-4 w-4", "aria-hidden": "true" }), J.jsx("span", { className: "hidden lg:inline", children: "Развернуть" })] })
              })
            ]
          })
        ]
      }),

      J.jsxs("div", {
        className: "flex flex-wrap items-center justify-between gap-2",
        children: [
          J.jsx("div", {
            className: "flex flex-wrap items-center gap-1",
            role: "group",
            "aria-label": "Фильтр по статусу",
            children: QA_STATUS_FILTERS.map((f) => {
              const active = statusFilter === f.id;
              const isReviewTab = f.id === "review";
              return J.jsxs("button", {
                type: "button",
                onClick: () => onChangeStatusFilter(f.id),
                "aria-pressed": active,
                className: "relative flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors",
                style: { color: active ? (isReviewTab ? "var(--review)" : "var(--accent)") : "var(--text-secondary)" },
                children: [
                  active && J.jsx(Y.span, {
                    layoutId: "toolbar-status-pill",
                    transition: Ex.snappy,
                    className: "absolute inset-0 rounded-[8px] border",
                    style: {
                      backgroundColor: isReviewTab ? "var(--review-soft)" : "var(--accent-soft)",
                      borderColor: isReviewTab ? "var(--review-border)" : "var(--accent-border)"
                    }
                  }),
                  isReviewTab && J.jsx(db, { className: "relative z-10 h-3 w-3", "aria-hidden": "true" }),
                  J.jsx("span", { className: "relative z-10", children: f.label }),
                  J.jsx("span", { className: "relative z-10 font-mono text-[10.5px] tabular-nums", style: { opacity: active ? 0.9 : 0.65 }, children: counts[f.id] })
                ]
              }, f.id);
            })
          }),
          J.jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              hasFilters && J.jsxs("button", {
                type: "button",
                onClick: onResetFilters,
                className: "qa-filter-reset",
                children: [J.jsx(xx, { className: "h-3 w-3", "aria-hidden": "true" }), J.jsx("span", { children: "Сбросить" })]
              }),
              J.jsxs("span", {
                className: "font-mono text-[11.5px] tabular-nums",
                style: { color: "var(--text-muted)" },
                children: [shownModules, " мод. · ", shownSteps, " ш."]
              })
            ]
          })
        ]
      })
    ]
  });
}

/* === MAIN APP === */
function QaApp() {
  const [state, setState] = v.useState(() => qaLoadLocalState());
  const [authMode, setAuthMode] = v.useState("loading");
  const [authError, setAuthError] = v.useState("");
  const [authBusy, setAuthBusy] = v.useState(false);
  const [dbPassword, setDbPassword] = v.useState(null);
  const [syncStatus, setSyncStatus] = v.useState("syncing");
  const [lastSyncAt, setLastSyncAt] = v.useState(null);

  const [activeTab, setActiveTab] = v.useState("program");
  const [searchQuery, setSearchQuery] = v.useState("");
  const [statusFilter, setStatusFilter] = v.useState("all");
  const [typeFilter, setTypeFilter] = v.useState("all");
  const [trackFilter, setTrackFilter] = v.useState("all");
  const [expandedIds, setExpandedIds] = v.useState(() => qaInitialExpanded(qaLoadLocalState()));
  const [confirmResetAll, setConfirmResetAll] = v.useState(false);
  const [confirmResetToday, setConfirmResetToday] = v.useState(false);
  const [celebratedModId, setCelebratedModId] = v.useState(null);
  const [toasts, setToasts] = v.useState([]);
  const [xpPopups, setXpPopups] = v.useState([]);
  const [kbCount, setKbCount] = v.useState(QA_KB_DEFAULT_COUNT);

  const searchInputRef = v.useRef(null);
  const cloudReadyRef = v.useRef(false);
  const applyingCloudRef = v.useRef(false);
  const lastCloudRawRef = v.useRef("");
  const saveTimerRef = v.useRef(null);
  const stateRef = v.useRef(state);
  stateRef.current = state;

  const pushToast = v.useCallback((toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, toast.tone === "celebrate" ? 5600 : 4000);
  }, []);

  const spawnXp = v.useCallback((text, tone = "pass") => {
    if (qaReducedMotion()) return;
    const id = `xp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const x = 32 + Math.floor(Math.random() * 36);
    setXpPopups((prev) => [...prev.slice(-4), { id, text, tone, x }]);
    window.setTimeout(() => {
      setXpPopups((prev) => prev.filter((item) => item.id !== id));
    }, 1350);
  }, []);

  const dismissToast = v.useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  v.useEffect(() => {
    const apply = () => {
      const root = document.documentElement;
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const isDark = state.theme === "dark" || (state.theme === "system" && prefersDark);
      root.classList.add("theme-switching");
      root.classList.toggle("dark", isDark);
      root.style.colorScheme = isDark ? "dark" : "light";
      root.dataset.accent = state.accent || "indigo";
      root.dataset.fx = state.fxEnabled === false ? "off" : "on";
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => root.classList.remove("theme-switching"));
      });
    };
    apply();
    if (state.theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", apply);
      return () => mq.removeEventListener("change", apply);
    }
  }, [state.theme, state.accent, state.fxEnabled]);

  v.useEffect(() => {
    qaSaveLocalState(state);
    if (authMode !== "authed" || !cloudReadyRef.current || applyingCloudRef.current) return;
    const raw = JSON.stringify(state);
    if (raw === lastCloudRawRef.current) return;

    setSyncStatus("syncing");
    window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(async () => {
      try {
        const fb = await qaGetFirebase();
        const completedCount = l5.reduce((acc, s) => acc + (state.completedIds[s.id] ? 1 : 0), 0);
        const reviewCount = l5.reduce((acc, s) => acc + (!state.completedIds[s.id] && state.reviewIds[s.id] ? 1 : 0), 0);
        await fb.set(fb.ref(fb.db, "qa_tracker/state"), {
          raw,
          updatedAt: state.updatedAt,
          completedCount,
          reviewCount,
          totalCount: m5,
          clientId: QA_CLIENT_ID
        });
        lastCloudRawRef.current = raw;
        setSyncStatus("synced");
        setLastSyncAt(Date.now());
      } catch (err) {
        console.error("Firebase save error:", err);
        setSyncStatus("error");
      }
    }, 350);
  }, [state, authMode]);

  const checkAuth = v.useCallback(async () => {
    setAuthMode("loading");
    setAuthError("");
    try {
      const fb = await qaGetFirebase();
      const snap = await fb.get(fb.ref(fb.db, "qa_tracker/auth"));
      const existingPass = qaExtractPassword(snap.val());
      setDbPassword(existingPass);
      if (!existingPass) {
        setAuthMode("setup");
        return;
      }
      const savedToken = localStorage.getItem(QA_AUTH_KEY);
      if (savedToken && savedToken === qaHashPass(existingPass)) {
        setAuthMode("authed");
      } else {
        localStorage.removeItem(QA_AUTH_KEY);
        setAuthMode("login");
      }
    } catch (err) {
      console.error("Firebase auth check error:", err);
      const savedToken = localStorage.getItem(QA_AUTH_KEY);
      if (savedToken) {
        setSyncStatus("error");
        setAuthMode("authed");
        pushToast({
          tone: "warning",
          title: "Офлайн-режим",
          description: "Не удалось связаться с Firebase. Изменения сохраняются локально."
        });
      } else {
        const msg = err && err.message ? String(err.message) : "Нет связи с базой данных.";
        setAuthError(msg.includes("permission_denied") || msg.includes("Permission denied")
          ? "Доступ запрещён правилами базы (permission_denied). Опубликуйте JSON-правила ниже в Firebase Realtime Database → Rules."
          : msg);
        setAuthMode("error");
      }
    }
  }, [pushToast]);

  v.useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  v.useEffect(() => {
    if (authMode !== "authed") {
      cloudReadyRef.current = false;
      return;
    }
    let unsubState = null;
    let unsubAuth = null;
    let cancelled = false;

    (async () => {
      try {
        setSyncStatus("syncing");
        const fb = await qaGetFirebase();
        if (cancelled) return;
        const dbStateRef = fb.ref(fb.db, "qa_tracker/state");
        const snap = await fb.get(dbStateRef);
        if (cancelled) return;

        const val = snap.val();
        if (val && typeof val.raw === "string") {
          try {
            const parsed = qaNormalizeState(qaDefaultState(), JSON.parse(val.raw));
            const normalizedRaw = JSON.stringify(parsed);
            applyingCloudRef.current = true;
            lastCloudRawRef.current = normalizedRaw;
            setState(parsed);
            setExpandedIds(qaInitialExpanded(parsed));
            window.setTimeout(() => { applyingCloudRef.current = false; }, 0);
          } catch {}
        } else {
          const cur = stateRef.current;
          const raw = JSON.stringify(cur);
          const completedCount = l5.reduce((acc, s) => acc + (cur.completedIds[s.id] ? 1 : 0), 0);
          const reviewCount = l5.reduce((acc, s) => acc + (!cur.completedIds[s.id] && cur.reviewIds[s.id] ? 1 : 0), 0);
          await fb.set(dbStateRef, {
            raw,
            updatedAt: cur.updatedAt,
            completedCount,
            reviewCount,
            totalCount: m5,
            clientId: QA_CLIENT_ID
          });
          lastCloudRawRef.current = raw;
        }

        cloudReadyRef.current = true;
        setSyncStatus("synced");
        setLastSyncAt(Date.now());

        unsubState = fb.onValue(dbStateRef, (liveSnap) => {
          const d = liveSnap.val();
          if (!d || typeof d.raw !== "string") return;
          if (d.clientId === QA_CLIENT_ID) return;
          if (d.raw === lastCloudRawRef.current) return;
          try {
            const parsed = qaNormalizeState(qaDefaultState(), JSON.parse(d.raw));
            applyingCloudRef.current = true;
            lastCloudRawRef.current = JSON.stringify(parsed);
            setState(parsed);
            setSyncStatus("synced");
            setLastSyncAt(Date.now());
            window.setTimeout(() => { applyingCloudRef.current = false; }, 0);
          } catch {}
        }, () => {
          setSyncStatus("error");
        });

        unsubAuth = fb.onValue(fb.ref(fb.db, "qa_tracker/auth"), (authSnap) => {
          const livePass = qaExtractPassword(authSnap.val());
          if (!livePass) return;
          setDbPassword(livePass);
          const localHash = localStorage.getItem(QA_AUTH_KEY);
          if (localHash && localHash !== qaHashPass(livePass)) {
            localStorage.removeItem(QA_AUTH_KEY);
            setAuthMode("login");
            pushToast({ tone: "info", title: "Пароль изменён", description: "Войдите снова с новым паролем." });
          }
        });
      } catch (err) {
        console.error("Firebase sync init error:", err);
        if (!cancelled) setSyncStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      if (typeof unsubState === "function") unsubState();
      if (typeof unsubAuth === "function") unsubAuth();
    };
  }, [authMode, pushToast]);

  v.useEffect(() => {
    if (authMode !== "authed") return;
    const onKey = (ev) => {
      if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const tag = ev.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector("dialog[open]")) return;
      ev.preventDefault();
      setActiveTab("program");
      window.setTimeout(() => searchInputRef.current?.focus(), 20);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [authMode]);

  const handleSetupPassword = async (password) => {
    setAuthBusy(true);
    setAuthError("");
    try {
      const fb = await qaGetFirebase();
      await fb.set(fb.ref(fb.db, "qa_tracker/auth"), {
        password,
        updatedAt: new Date().toISOString()
      });
      setDbPassword(password);
      localStorage.setItem(QA_AUTH_KEY, qaHashPass(password));
      setAuthMode("authed");
      pushToast({ tone: "success", title: "Пароль создан", description: "Учётная запись защищена и подключена к Firebase." });
    } catch {
      setAuthError("Не удалось сохранить пароль. Проверьте правила доступа в Realtime Database.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (password) => {
    setAuthBusy(true);
    setAuthError("");
    try {
      const fb = await qaGetFirebase();
      const snap = await fb.get(fb.ref(fb.db, "qa_tracker/auth"));
      const freshPass = qaExtractPassword(snap.val()) ?? dbPassword;
      if (freshPass && password === freshPass) {
        setDbPassword(freshPass);
        localStorage.setItem(QA_AUTH_KEY, qaHashPass(freshPass));
        setAuthMode("authed");
      } else {
        setAuthError("Неверный пароль. Попробуйте ещё раз.");
      }
    } catch {
      if (dbPassword && password === dbPassword) {
        localStorage.setItem(QA_AUTH_KEY, qaHashPass(dbPassword));
        setAuthMode("authed");
      } else {
        setAuthError("Ошибка проверки пароля. Проверьте подключение к сети.");
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleChangePassword = async (newPassword) => {
    try {
      const fb = await qaGetFirebase();
      await fb.set(fb.ref(fb.db, "qa_tracker/auth"), {
        password: newPassword,
        updatedAt: new Date().toISOString()
      });
      setDbPassword(newPassword);
      localStorage.setItem(QA_AUTH_KEY, qaHashPass(newPassword));
      pushToast({ tone: "success", title: "Пароль обновлён" });
      return { ok: true };
    } catch {
      return { ok: false, error: "Не удалось обновить пароль в Firebase." };
    }
  };

  const handleLogout = () => {
    window.clearTimeout(saveTimerRef.current);
    localStorage.removeItem(QA_AUTH_KEY);
    cloudReadyRef.current = false;
    setAuthMode("login");
  };

  const handleForceSync = async () => {
    setSyncStatus("syncing");
    try {
      const fb = await qaGetFirebase();
      const cur = stateRef.current;
      const raw = JSON.stringify(cur);
      const completedCount = l5.reduce((acc, s) => acc + (cur.completedIds[s.id] ? 1 : 0), 0);
      const reviewCount = l5.reduce((acc, s) => acc + (!cur.completedIds[s.id] && cur.reviewIds[s.id] ? 1 : 0), 0);
      await fb.set(fb.ref(fb.db, "qa_tracker/state"), {
        raw,
        updatedAt: new Date().toISOString(),
        completedCount,
        reviewCount,
        totalCount: m5,
        clientId: QA_CLIENT_ID
      });
      lastCloudRawRef.current = raw;
      cloudReadyRef.current = true;
      setSyncStatus("synced");
      setLastSyncAt(Date.now());
      pushToast({ tone: "success", title: "Синхронизация выполнена" });
    } catch {
      setSyncStatus("error");
      pushToast({ tone: "warning", title: "Ошибка синхронизации", description: "Проверьте сеть и правила Firebase." });
    }
  };

  const toggleComplete = v.useCallback((step) => {
    const today = qaDateKey();
    const curState = stateRef.current;
    const willComplete = !curState.completedIds[step.id];
    const wasInReview = !!curState.reviewIds[step.id];
    const mod = c5.find((m) => m.id === step.moduleId);
    const modDoneBefore = mod ? mod.steps.filter((s) => !!curState.completedIds[s.id]).length : 0;
    const closedModsBefore = c5.filter((m) => m.steps.every((s) => !!curState.completedIds[s.id])).length;
    const totalDoneBefore = l5.filter((s) => !!curState.completedIds[s.id]).length;

    setState((prev) => {
      const nextCompleted = { ...prev.completedIds };
      const nextReview = { ...prev.reviewIds };
      const todayEntry = prev.activityDates[today] ?? { lessons: 0, reviews: 0 };
      let nextLessons = todayEntry.lessons || 0;
      let nextReviews = todayEntry.reviews || 0;
      if (willComplete) {
        nextCompleted[step.id] = new Date().toISOString();
        if (nextReview[step.id]) {
          delete nextReview[step.id];
          nextReviews = Math.max(0, nextReviews - 1);
        }
        nextLessons += 1;
      } else {
        delete nextCompleted[step.id];
        nextLessons = Math.max(0, nextLessons - 1);
      }
      const nextActivity = { ...prev.activityDates };
      if (nextLessons > 0 || nextReviews > 0) nextActivity[today] = { lessons: nextLessons, reviews: nextReviews };
      else delete nextActivity[today];

      const next = {
        ...prev,
        completedIds: nextCompleted,
        reviewIds: nextReview,
        activityDates: nextActivity,
        updatedAt: new Date().toISOString()
      };
      const curStreak = qaCalcStreak(next);
      if (curStreak > next.bestStreak) next.bestStreak = curStreak;
      return next;
    });

    if (willComplete && mod) {
      if (totalDoneBefore + 1 === m5) {
        if (!qaReducedMotion()) {
          try {
            const colors = ["#6366f1", "#8b5cf6", "#10b981", "#06b6d4", "#f59e0b"];
            const end = Date.now() + 1800;
            const frame = () => {
              ow({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors, scalar: 0.96, disableForReducedMotion: true });
              ow({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors, scalar: 0.96, disableForReducedMotion: true });
              if (Date.now() < end) requestAnimationFrame(frame);
            };
            requestAnimationFrame(frame);
          } catch {}
        }
        setCelebratedModId(mod.id);
        window.setTimeout(() => setCelebratedModId(null), 1000);
        qaPlaySfx("levelup", curState.soundEnabled !== false);
        qaHaptic([16, 40, 24, 40, 32], curState.fxEnabled !== false);
        spawnXp("Курс пройден на 100% ✨", "celebrate");
        pushToast({ tone: "celebrate", title: "Курс полностью пройден", description: "Все 367 уроков и заданий позади." });
      } else if (modDoneBefore + 1 === mod.steps.length) {
        if (!qaReducedMotion()) {
          try {
            const colors = ["#6366f1", "#8b5cf6", "#10b981", "#34d399", "#06b6d4", "#f59e0b"];
            ow({ particleCount: 72, spread: 70, startVelocity: 38, origin: { y: 0.6, x: 0.5 }, colors, ticks: 220, gravity: 0.92, scalar: 1.0, disableForReducedMotion: true });
            window.setTimeout(() => {
              ow({ particleCount: 44, angle: 60, spread: 54, origin: { x: 0.16, y: 0.68 }, colors, ticks: 200, scalar: 0.96, disableForReducedMotion: true });
              ow({ particleCount: 44, angle: 120, spread: 54, origin: { x: 0.84, y: 0.68 }, colors, ticks: 200, scalar: 0.96, disableForReducedMotion: true });
            }, 150);
          } catch {}
        }
        setCelebratedModId(mod.id);
        window.setTimeout(() => setCelebratedModId(null), 1000);
        qaPlaySfx("levelup", curState.soundEnabled !== false);
        qaHaptic([14, 36, 22], curState.fxEnabled !== false);
        spawnXp(`Модуль ${mod.order} закрыт ✨`, "celebrate");
        pushToast({ tone: "celebrate", title: `Модуль ${mod.order} закрыт`, description: `«${mod.title}» — ${closedModsBefore + 1} из ${c5.length} модулей готово.` });
      } else if (wasInReview) {
        qaPlaySfx("done", curState.soundEnabled !== false);
        spawnXp("Принято ✓", "pass");
        pushToast({ tone: "success", title: "Проверка пройдена", description: step.title });
      } else {
        qaPlaySfx("done", curState.soundEnabled !== false);
        qaHaptic(10, curState.fxEnabled !== false);
        spawnXp("+1 шаг ✓", "pass");
      }
    } else if (!willComplete) {
      qaPlaySfx("undo", curState.soundEnabled !== false);
      pushToast({ tone: "info", title: "Отметка снята", description: step.title, undoAction: () => toggleComplete(step) });
    }
  }, [pushToast]);

  const toggleReview = v.useCallback((step) => {
    const today = qaDateKey();
    const curState = stateRef.current;
    const willReview = !curState.reviewIds[step.id];
    const wasCompleted = !!curState.completedIds[step.id];

    setState((prev) => {
      const nextCompleted = { ...prev.completedIds };
      const nextReview = { ...prev.reviewIds };
      const todayEntry = prev.activityDates[today] ?? { lessons: 0, reviews: 0 };
      let nextLessons = todayEntry.lessons || 0;
      let nextReviews = todayEntry.reviews || 0;

      if (willReview) {
        if (nextCompleted[step.id]) {
          delete nextCompleted[step.id];
          nextLessons = Math.max(0, nextLessons - 1);
        }
        nextReview[step.id] = new Date().toISOString();
        nextReviews += 1;
      } else {
        delete nextReview[step.id];
        nextReviews = Math.max(0, nextReviews - 1);
      }

      const nextActivity = { ...prev.activityDates };
      if (nextLessons > 0 || nextReviews > 0) nextActivity[today] = { lessons: nextLessons, reviews: nextReviews };
      else delete nextActivity[today];

      const next = {
        ...prev,
        completedIds: nextCompleted,
        reviewIds: nextReview,
        activityDates: nextActivity,
        updatedAt: new Date().toISOString()
      };
      const curStreak = qaCalcStreak(next);
      if (curStreak > next.bestStreak) next.bestStreak = curStreak;
      return next;
    });

    if (willReview) {
      qaPlaySfx("review", curState.soundEnabled !== false);
      qaHaptic([8, 24, 8], curState.fxEnabled !== false);
      spawnXp("На проверке ◷", "review");
      pushToast({
        tone: "warning",
        title: "Отправлено на проверку",
        description: step.title,
        undoAction: wasCompleted ? () => toggleComplete(step) : () => toggleReview(step)
      });
    } else {
      qaPlaySfx("undo", curState.soundEnabled !== false);
      pushToast({ tone: "info", title: "Снято с проверки", description: step.title, undoAction: () => toggleReview(step) });
    }
  }, [pushToast, toggleComplete]);

  const saveNote = v.useCallback((stepId, text) => {
    const trimmed = String(text ?? "").trim().slice(0, 2000);
    setState((prev) => {
      const nextNotes = { ...(prev.notes || {}) };
      if (trimmed) nextNotes[stepId] = trimmed;
      else delete nextNotes[stepId];
      return { ...prev, notes: nextNotes, updatedAt: new Date().toISOString() };
    });
  }, []);

  const bulkToggleModule = v.useCallback((mod, markDone) => {
    const today = qaDateKey();
    const prevSnapshot = stateRef.current;
    const prevCompleted = { ...prevSnapshot.completedIds };
    const prevReview = { ...prevSnapshot.reviewIds };
    const prevActivity = { ...prevSnapshot.activityDates };
    let delta = 0;

    setState((prev) => {
      const nextCompleted = { ...prev.completedIds };
      const nextReview = { ...prev.reviewIds };
      const todayEntry = prev.activityDates[today] ?? { lessons: 0, reviews: 0 };
      let nextLessons = todayEntry.lessons || 0;
      let nextReviews = todayEntry.reviews || 0;
      const nowIso = new Date().toISOString();

      for (const s of mod.steps) {
        if (markDone) {
          if (!nextCompleted[s.id]) {
            nextCompleted[s.id] = nowIso;
            nextLessons += 1;
            delta += 1;
          }
          if (nextReview[s.id]) {
            delete nextReview[s.id];
            nextReviews = Math.max(0, nextReviews - 1);
          }
        } else {
          if (nextCompleted[s.id]) {
            delete nextCompleted[s.id];
            nextLessons = Math.max(0, nextLessons - 1);
            delta += 1;
          }
        }
      }

      const nextActivity = { ...prev.activityDates };
      if (nextLessons > 0 || nextReviews > 0) nextActivity[today] = { lessons: nextLessons, reviews: nextReviews };
      else delete nextActivity[today];

      const next = { ...prev, completedIds: nextCompleted, reviewIds: nextReview, activityDates: nextActivity, updatedAt: nowIso };
      const curStreak = qaCalcStreak(next);
      if (curStreak > next.bestStreak) next.bestStreak = curStreak;
      return next;
    });

    if (markDone) {
      qaPlaySfx("levelup", prevSnapshot.soundEnabled !== false);
      spawnXp(`Модуль ${mod.order} закрыт ✨`, "celebrate");
    } else {
      qaPlaySfx("undo", prevSnapshot.soundEnabled !== false);
    }

    pushToast({
      tone: markDone ? "success" : "info",
      title: markDone ? `Модуль ${mod.order} отмечен выполненным` : `Отметки модуля ${mod.order} сняты`,
      description: mod.title,
      undoAction: () => {
        setState((prev) => ({
          ...prev,
          completedIds: prevCompleted,
          reviewIds: prevReview,
          activityDates: prevActivity,
          updatedAt: new Date().toISOString()
        }));
      }
    });
  }, [pushToast, spawnXp]);

  const exportBackup = v.useCallback(() => {
    try {
      const payload = JSON.stringify(stateRef.current, null, 2);
      const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `qa-tracker-backup-${qaDateKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      pushToast({ tone: "success", title: "Резервная копия скачана", description: `Файл qa-tracker-backup-${qaDateKey()}.json` });
    } catch {
      pushToast({ tone: "warning", title: "Не удалось экспортировать JSON" });
    }
  }, [pushToast]);

  const importBackup = v.useCallback((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsedRaw = JSON.parse(String(reader.result || ""));
        const normalized = qaNormalizeState(qaDefaultState(), parsedRaw);
        normalized.updatedAt = new Date().toISOString();
        setState(normalized);
        setExpandedIds(qaInitialExpanded(normalized));
        pushToast({ tone: "success", title: "Прогресс импортирован", description: "Данные восстановлены и синхронизируются с Firebase." });
      } catch {
        pushToast({ tone: "warning", title: "Ошибка импорта", description: "Некорректный JSON-файл резервной копии." });
      }
    };
    reader.readAsText(file, "utf-8");
  }, [pushToast]);

  const toggleKbFavorite = v.useCallback((id) => {
    setState((prev) => {
      const nextFavs = { ...prev.kbFavorites };
      if (nextFavs[id]) delete nextFavs[id];
      else nextFavs[id] = true;
      return { ...prev, kbFavorites: nextFavs, updatedAt: new Date().toISOString() };
    });
  }, []);

  const updateForecast = v.useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      forecast: { ...prev.forecast, ...patch },
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const setTheme = v.useCallback((theme) => {
    setState((prev) => ({ ...prev, theme, updatedAt: new Date().toISOString() }));
  }, []);

  const setAccent = v.useCallback((accent) => {
    qaPlaySfx("click", stateRef.current.soundEnabled !== false);
    setState((prev) => ({ ...prev, accent, updatedAt: new Date().toISOString() }));
  }, []);

  const cycleTheme = v.useCallback(() => {
    setState((prev) => {
      const order = ["light", "dark", "system"];
      return { ...prev, theme: order[(order.indexOf(prev.theme) + 1) % order.length], updatedAt: new Date().toISOString() };
    });
  }, []);

  const setKbFontSize = v.useCallback((size) => {
    setState((prev) => ({ ...prev, kbFontSize: size, updatedAt: new Date().toISOString() }));
  }, []);

  const toggleSound = v.useCallback(() => {
    setState((prev) => {
      const nextVal = !(prev.soundEnabled !== false);
      if (nextVal) qaPlaySfx("click", true);
      return { ...prev, soundEnabled: nextVal, updatedAt: new Date().toISOString() };
    });
  }, []);

  const toggleFx = v.useCallback(() => {
    qaPlaySfx("click", stateRef.current.soundEnabled !== false);
    setState((prev) => ({ ...prev, fxEnabled: !(prev.fxEnabled !== false), updatedAt: new Date().toISOString() }));
  }, []);

  const changeTab = v.useCallback((tabId) => {
    qaPlaySfx("click", stateRef.current.soundEnabled !== false);
    setActiveTab(tabId);
  }, []);

  const toggleExpand = v.useCallback((modId) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(modId)) next.delete(modId);
      else next.add(modId);
      return next;
    });
  }, []);

  const jumpToModule = v.useCallback((modId) => {
    setActiveTab("program");
    setSearchQuery("");
    setStatusFilter("all");
    setTypeFilter("all");
    setTrackFilter("all");
    setExpandedIds((prev) => new Set(prev).add(modId));
    window.setTimeout(() => {
      document.getElementById(modId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  const filterOnlyReview = v.useCallback(() => {
    setActiveTab("program");
    setSearchQuery("");
    setTypeFilter("all");
    setTrackFilter("all");
    setStatusFilter("review");
  }, []);

  const resetTodayProgress = v.useCallback(() => {
    const today = qaDateKey();
    let removedTotal = 0;
    setState((prev) => {
      const todayDoneIds = qaGetTodayIds(prev.completedIds);
      const todayRevIds = qaGetTodayIds(prev.reviewIds);
      const act = prev.activityDates[today] ?? { lessons: 0, reviews: 0 };
      removedTotal = Math.max(todayDoneIds.length + todayRevIds.length, (act.lessons || 0) + (act.reviews || 0));

      const nextCompleted = { ...prev.completedIds };
      for (const id of todayDoneIds) delete nextCompleted[id];
      const nextReview = { ...prev.reviewIds };
      for (const id of todayRevIds) delete nextReview[id];

      const nextActivity = { ...prev.activityDates };
      delete nextActivity[today];
      const recalcBest = qaCalcBestStreak(nextActivity);
      return {
        ...prev,
        completedIds: nextCompleted,
        reviewIds: nextReview,
        activityDates: nextActivity,
        bestStreak: Math.min(prev.bestStreak, recalcBest),
        updatedAt: new Date().toISOString()
      };
    });
    pushToast({
      tone: "info",
      title: "Прогресс за сегодня сброшен",
      description: removedTotal > 0 ? `Снято сегодняшних отметок: ${removedTotal}.` : "Сегодняшняя активность очищена."
    });
  }, [pushToast]);

  const resetAllProgress = v.useCallback(() => {
    const fresh = qaDefaultState();
    setState(fresh);
    setExpandedIds(qaInitialExpanded(fresh));
    pushToast({ tone: "info", title: "Прогресс сброшен", description: "Восстановлен исходный снимок курса (114 из 367)." });
  }, [pushToast]);

  const completedCount = v.useMemo(() => l5.reduce((acc, s) => acc + (state.completedIds[s.id] ? 1 : 0), 0), [state.completedIds]);
  const reviewCount = v.useMemo(() => l5.reduce((acc, s) => acc + (!state.completedIds[s.id] && state.reviewIds[s.id] ? 1 : 0), 0), [state.completedIds, state.reviewIds]);
  const remainingSteps = v.useMemo(() => l5.filter((s) => !state.completedIds[s.id] && !state.reviewIds[s.id]), [state.completedIds, state.reviewIds]);
  const nextStep = remainingSteps[0] ?? null;

  const typeStats = v.useMemo(() => {
    const map = {
      "Материал": { done: 0, review: 0, total: 0 },
      "Тест": { done: 0, review: 0, total: 0 },
      "Задание": { done: 0, review: 0, total: 0 }
    };
    for (const s of l5) {
      map[s.type].total += 1;
      if (state.completedIds[s.id]) map[s.type].done += 1;
      else if (state.reviewIds[s.id]) map[s.type].review += 1;
    }
    return map;
  }, [state.completedIds, state.reviewIds]);

  const filterCounts = v.useMemo(() => ({
    all: m5,
    todo: Math.max(0, m5 - completedCount - reviewCount),
    review: reviewCount,
    done: completedCount
  }), [completedCount, reviewCount]);

  const todayKey = qaDateKey();
  const todayDoneIds = v.useMemo(() => qaGetTodayIds(state.completedIds), [state.completedIds]);
  const todayReviewIds = v.useMemo(() => qaGetTodayIds(state.reviewIds), [state.reviewIds]);
  const todayDoneCount = Math.max(todayDoneIds.length, state.activityDates[todayKey]?.lessons ?? 0);
  const todayReviewCount = Math.max(todayReviewIds.length, state.activityDates[todayKey]?.reviews ?? 0);
  const todayTotalCount = todayDoneCount + todayReviewCount;

  const streak = v.useMemo(() => qaCalcStreak(state), [state]);
  const activeToday = qaIsActiveDay(state, todayKey);
  const hasFilters = searchQuery.trim() !== "" || statusFilter !== "all" || typeFilter !== "all" || trackFilter !== "all";

  const filteredModules = v.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return c5.map((mod) => {
      if (trackFilter !== "all" && mod.track !== trackFilter) return null;
      const modMatch = q !== "" && (mod.title.toLowerCase().includes(q) || mod.number.toLowerCase().includes(q) || mod.track.toLowerCase().includes(q));
      const steps = mod.steps.filter((s) => {
        const done = !!state.completedIds[s.id];
        const rev = !done && !!state.reviewIds[s.id];
        if (statusFilter === "todo" && (done || rev)) return false;
        if (statusFilter === "review" && !rev) return false;
        if (statusFilter === "done" && !done) return false;
        if (typeFilter !== "all" && s.type !== typeFilter) return false;
        if (q !== "" && !modMatch && !s.title.toLowerCase().includes(q)) return false;
        return true;
      });
      return steps.length === 0 ? null : { module: mod, steps };
    }).filter((x) => x !== null);
  }, [searchQuery, statusFilter, typeFilter, trackFilter, state.completedIds, state.reviewIds]);

  const shownStepsCount = v.useMemo(() => filteredModules.reduce((acc, x) => acc + x.steps.length, 0), [filteredModules]);

  const groupedTracks = v.useMemo(() => {
    const groups = [];
    for (const item of filteredModules) {
      const last = groups[groups.length - 1];
      if (last && last.track === item.module.track) last.items.push(item);
      else groups.push({ track: item.module.track, items: [item] });
    }
    return groups;
  }, [filteredModules]);

  const allExpanded = filteredModules.length > 0 && filteredModules.every((x) => expandedIds.has(x.module.id));
  const toggleExpandAll = v.useCallback(() => {
    setExpandedIds(allExpanded ? new Set() : new Set(filteredModules.map((x) => x.module.id)));
  }, [allExpanded, filteredModules]);

  const filterKey = `${searchQuery.trim()}|${statusFilter}|${typeFilter}|${trackFilter}`;
  const prevFilterKeyRef = v.useRef(filterKey);
  v.useEffect(() => {
    if (prevFilterKeyRef.current === filterKey) return;
    prevFilterKeyRef.current = filterKey;
    if (hasFilters && filteredModules.length > 0) {
      setExpandedIds(new Set(filteredModules.map((x) => x.module.id)));
    }
  }, [filterKey, hasFilters, filteredModules]);

  if (authMode !== "authed") {
    return J.jsx(l2, {
      reducedMotion: "user",
      children: J.jsxs(J.Fragment, {
        children: [
          J.jsx(QaAuthScreen, {
            mode: authMode,
            errorText: authError,
            busy: authBusy,
            onLogin: handleLogin,
            onSetupPassword: handleSetupPassword,
            onRetry: checkAuth
          }),
          J.jsx(QaToasts, { toasts, onDismiss: dismissToast })
        ]
      })
    });
  }

  return J.jsx(l2, {
    reducedMotion: "user",
    children: J.jsxs("div", {
      id: "top",
      className: "min-h-screen w-full lg:flex",
      children: [
        J.jsx(QaNav, {
          activeTab,
          onChangeTab: changeTab,
          soundEnabled: state.soundEnabled !== false,
          onToggleSound: toggleSound,
          kbCount,
          completedIds: state.completedIds,
          reviewIds: state.reviewIds,
          selectedTrack: trackFilter,
          onSelectTrack: setTrackFilter,
          streak,
          activeToday,
          syncStatus,
          theme: state.theme,
          onCycleTheme: cycleTheme
        }),
        J.jsx("main", {
          className: "w-full min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-7 lg:px-9 lg:py-8",
          children: J.jsxs("div", {
            className: "mx-auto max-w-[1160px] space-y-6",
            children: [
              J.jsxs(s2, {
                mode: "wait",
                children: [
                  activeTab === "program" && J.jsxs(Y.div, {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -6 },
                    transition: { duration: 0.24, ease: wx },
                    className: "space-y-6",
                    children: [
                      J.jsx(QaHero, {
                        state,
                        completedCount,
                        reviewCount,
                        totalCount: m5,
                        remainingSteps,
                        nextStep,
                        typeStats,
                        streak,
                        activeToday,
                        onJumpToModule: jumpToModule,
                        onCompleteNextStep: toggleComplete,
                        onReviewNextStep: toggleReview,
                        onFilterReview: filterOnlyReview,
                        onOpenSettings: () => setActiveTab("settings")
                      }),
                      J.jsx(QaToolbar, {
                        searchQuery,
                        onChangeSearch: setSearchQuery,
                        searchInputRef,
                        statusFilter,
                        onChangeStatusFilter: setStatusFilter,
                        typeFilter,
                        onChangeTypeFilter: setTypeFilter,
                        trackFilter,
                        onChangeTrackFilter: setTrackFilter,
                        hasFilters,
                        onResetFilters: () => { setSearchQuery(""); setStatusFilter("all"); setTypeFilter("all"); setTrackFilter("all"); },
                        counts: filterCounts,
                        shownModules: filteredModules.length,
                        shownSteps: shownStepsCount,
                        allExpanded,
                        onToggleExpandAll: toggleExpandAll
                      }),
                      groupedTracks.length === 0
                        ? J.jsxs("div", {
                            className: "sheet flex flex-col items-center justify-center rounded-[16px] px-6 py-16 text-center",
                            children: [
                              J.jsx(statusFilter === "review" ? db : tx, { className: "h-10 w-10", style: { color: "var(--text-muted)" }, "aria-hidden": "true" }),
                              J.jsx("h2", {
                                className: "mt-3 text-base font-bold",
                                children: statusFilter === "review" ? "Нет уроков на проверке" : "Ничего не найдено"
                              }),
                              J.jsx("p", {
                                className: "mt-1 max-w-sm text-sm",
                                style: { color: "var(--text-secondary)" },
                                children: statusFilter === "review"
                                  ? "Нажмите кнопку с часами «На проверку» рядом с любым уроком, чтобы отслеживать отправленные работы."
                                  : "Измените запрос или сбросьте фильтры, чтобы снова увидеть все 57 модулей."
                              }),
                              J.jsx("button", {
                                type: "button",
                                onClick: () => { setSearchQuery(""); setStatusFilter("all"); setTypeFilter("all"); setTrackFilter("all"); },
                                className: "mt-4 cursor-pointer rounded-[10px] px-4 py-2 text-xs font-semibold",
                                style: { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" },
                                children: "Сбросить фильтры"
                              })
                            ]
                          })
                        : J.jsx("div", {
                            className: "space-y-8",
                            children: groupedTracks.map((group) => {
                              const trackSteps = c5.filter((m) => m.track === group.track).flatMap((m) => m.steps);
                              const trackDone = trackSteps.reduce((acc, s) => acc + (state.completedIds[s.id] ? 1 : 0), 0);
                              const trackRev = trackSteps.reduce((acc, s) => acc + (!state.completedIds[s.id] && state.reviewIds[s.id] ? 1 : 0), 0);
                              return J.jsxs("section", {
                                className: "space-y-2.5",
                                "aria-label": group.track,
                                children: [
                                  J.jsxs("div", {
                                    className: "flex items-baseline justify-between gap-2 px-1",
                                    children: [
                                      J.jsx("h2", { className: "text-[15px] font-bold tracking-tight", children: group.track }),
                                      J.jsxs("div", {
                                        className: "flex items-center gap-2 font-mono text-xs font-medium tabular-nums",
                                        children: [
                                          trackRev > 0 && J.jsxs("span", {
                                            className: "inline-flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[10.5px] font-semibold",
                                            style: { backgroundColor: "var(--review-soft)", color: "var(--review)" },
                                            children: [J.jsx(db, { className: "h-3 w-3", "aria-hidden": "true" }), trackRev]
                                          }),
                                          J.jsxs("span", { style: { color: "var(--text-muted)" }, children: [trackDone, " / ", trackSteps.length] })
                                        ]
                                      })
                                    ]
                                  }),
                                  J.jsx("div", {
                                    className: "space-y-2",
                                    children: group.items.map(({ module: mod, steps }) =>
                                      J.jsx(QaModuleCard, {
                                        module: mod,
                                        visibleSteps: steps,
                                        completedIds: state.completedIds,
                                        reviewIds: state.reviewIds,
                                        notes: state.notes || {},
                                        expanded: expandedIds.has(mod.id),
                                        justCelebrated: celebratedModId === mod.id,
                                        onToggleExpand: toggleExpand,
                                        onToggleComplete: toggleComplete,
                                        onToggleReview: toggleReview,
                                        onSaveNote: saveNote,
                                        onBulkModule: bulkToggleModule
                                      }, mod.id)
                                    )
                                  })
                                ]
                              }, group.track);
                            })
                          })
                    ]
                  }, "tab-program"),

                  activeTab === "knowledge" && J.jsx(Y.div, {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -6 },
                    transition: { duration: 0.24, ease: wx },
                    children: J.jsx(QaKnowledgeBase, {
                      favorites: state.kbFavorites,
                      fontSize: state.kbFontSize,
                      onChangeFontSize: setKbFontSize,
                      onToggleFavorite: toggleKbFavorite,
                      onLoadedCount: setKbCount
                    })
                  }, "tab-knowledge"),

                  activeTab === "settings" && J.jsx(Y.div, {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -6 },
                    transition: { duration: 0.24, ease: wx },
                    children: J.jsx(QaSettingsView, {
                      state,
                      remainingSteps,
                      reviewCount,
                      todayDoneCount,
                      todayReviewCount,
                      todayTotalCount,
                      syncStatus,
                      lastSyncAt,
                      onUpdateForecast: updateForecast,
                      onSetTheme: setTheme,
                      onSetAccent: setAccent,
                      onToggleSound: toggleSound,
                      onToggleFx: toggleFx,
                      onRequestResetToday: () => setConfirmResetToday(true),
                      onRequestResetAll: () => setConfirmResetAll(true),
                      onExportBackup: exportBackup,
                      onImportBackup: importBackup,
                      onForceSync: handleForceSync,
                      onChangePassword: handleChangePassword,
                      onLogout: handleLogout
                    })
                  }, "tab-settings")
                ]
              }),

              J.jsxs("footer", {
                className: "flex flex-wrap items-center justify-between gap-3 border-t pt-5 pb-8 text-xs",
                style: { borderColor: "var(--border)", color: "var(--text-muted)" },
                children: [
                  J.jsxs("div", {
                    children: ["Тариф: ", J.jsx("strong", { style: { color: "var(--text-secondary)" }, children: i5.access_info.plan }), " (доступ до ", i5.access_info.valid_until, ")"]
                  }),
                  J.jsxs("div", {
                    className: "flex flex-wrap items-center gap-4",
                    children: [
                      i5.other_sections?.knowledge_base?.url && J.jsxs("a", {
                        href: i5.other_sections.knowledge_base.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center gap-1 font-semibold hover:underline",
                        children: [J.jsx("span", { children: "База на iJunior" }), J.jsx(xb, { className: "h-3 w-3", "aria-hidden": "true" })]
                      }),
                      i5.other_sections?.chats?.mentor_chat_url && J.jsxs("a", {
                        href: i5.other_sections.chats.mentor_chat_url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center gap-1 font-semibold hover:underline",
                        children: [J.jsx(o8, { className: "h-3 w-3", "aria-hidden": "true" }), J.jsx("span", { children: "Чат с ментором" })]
                      })
                    ]
                  })
                ]
              })
            ]
          })
        }),

        J.jsx(QaConfirmDialog, {
          open: confirmResetToday,
          tone: "warning",
          title: "Сбросить прогресс за сегодня?",
          description: `Будут сняты сегодняшние отметки (выполнено: ${todayDoneCount}, на проверке: ${todayReviewCount}) и очищена активность за текущий день. Весь прошлый прогресс сохранится.`,
          confirmLabel: "Сбросить за сегодня",
          onClose: () => setConfirmResetToday(false),
          onConfirm: resetTodayProgress
        }),

        J.jsx(QaConfirmDialog, {
          open: confirmResetAll,
          tone: "danger",
          title: "Сбросить весь прогресс трекера?",
          description: "Все отметки выполнения, статусы «На проверке», избранные статьи и серия дней будут сброшены к исходному снимку курса (114 из 367), а изменения синхронизируются с Firebase.",
          confirmLabel: "Сбросить всё",
          onClose: () => setConfirmResetAll(false),
          onConfirm: resetAllProgress
        }),

        J.jsx(QaScrollTopBtn, { onClickSfx: () => qaPlaySfx("click", state.soundEnabled !== false) }),
        J.jsx(QaScrollRail, { enabled: state.fxEnabled !== false }),
        J.jsx(QaTapRippleLayer, { enabled: state.fxEnabled !== false }),
        J.jsx(QaFeedbackChips, { popups: xpPopups }),
        J.jsx(QaToasts, { toasts, onDismiss: dismissToast })
      ]
    })
  });
}

Sx.createRoot(document.getElementById("root")).render(
  J.jsx(v.StrictMode, { children: J.jsx(QaApp, {}) })
);
