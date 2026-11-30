import {
  azimuthalEquidistant_default
} from "./chunk-XZ7EKIRP.js";
import {
  __commonJS,
  __toESM
} from "./chunk-DC5AMYBS.js";

// node_modules/@turf/jsts/dist/jsts.min.js
var require_jsts_min = __commonJS({
  "node_modules/@turf/jsts/dist/jsts.min.js"(exports, module) {
    !function(t, e) {
      "object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).jsts = e();
    }(exports, function() {
      "use strict";
      function t(t2, e2) {
        (null == e2 || e2 > t2.length) && (e2 = t2.length);
        for (var n2 = 0, i2 = Array(e2); n2 < e2; n2++) i2[n2] = t2[n2];
        return i2;
      }
      function e(t2, e2, n2) {
        return e2 = u(e2), function(t3, e3) {
          if (e3 && ("object" == typeof e3 || "function" == typeof e3)) return e3;
          if (void 0 !== e3) throw new TypeError("Derived constructors may only return object or undefined");
          return function(t4) {
            if (void 0 === t4) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return t4;
          }(t3);
        }(t2, h() ? Reflect.construct(e2, n2 || [], u(t2).constructor) : e2.apply(t2, n2));
      }
      function n(t2, e2) {
        if (!(t2 instanceof e2)) throw new TypeError("Cannot call a class as a function");
      }
      function i(t2, e2, n2) {
        if (h()) return Reflect.construct.apply(null, arguments);
        var i2 = [null];
        i2.push.apply(i2, e2);
        var r2 = new (t2.bind.apply(t2, i2))();
        return n2 && c(r2, n2.prototype), r2;
      }
      function r(t2, e2) {
        for (var n2 = 0; n2 < e2.length; n2++) {
          var i2 = e2[n2];
          i2.enumerable = i2.enumerable || false, i2.configurable = true, "value" in i2 && (i2.writable = true), Object.defineProperty(t2, v(i2.key), i2);
        }
      }
      function s(t2, e2, n2) {
        return e2 && r(t2.prototype, e2), n2 && r(t2, n2), Object.defineProperty(t2, "prototype", { writable: false }), t2;
      }
      function a(t2, e2) {
        var n2 = "undefined" != typeof Symbol && t2[Symbol.iterator] || t2["@@iterator"];
        if (!n2) {
          if (Array.isArray(t2) || (n2 = y(t2)) || e2) {
            n2 && (t2 = n2);
            var i2 = 0, r2 = function() {
            };
            return { s: r2, n: function() {
              return i2 >= t2.length ? { done: true } : { done: false, value: t2[i2++] };
            }, e: function(t3) {
              throw t3;
            }, f: r2 };
          }
          throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }
        var s2, a2 = true, o2 = false;
        return { s: function() {
          n2 = n2.call(t2);
        }, n: function() {
          var t3 = n2.next();
          return a2 = t3.done, t3;
        }, e: function(t3) {
          o2 = true, s2 = t3;
        }, f: function() {
          try {
            a2 || null == n2.return || n2.return();
          } finally {
            if (o2) throw s2;
          }
        } };
      }
      function o() {
        return o = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(t2, e2, n2) {
          var i2 = function(t3, e3) {
            for (; !{}.hasOwnProperty.call(t3, e3) && null !== (t3 = u(t3)); ) ;
            return t3;
          }(t2, e2);
          if (i2) {
            var r2 = Object.getOwnPropertyDescriptor(i2, e2);
            return r2.get ? r2.get.call(arguments.length < 3 ? t2 : n2) : r2.value;
          }
        }, o.apply(null, arguments);
      }
      function u(t2) {
        return u = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t3) {
          return t3.__proto__ || Object.getPrototypeOf(t3);
        }, u(t2);
      }
      function l(t2, e2) {
        if ("function" != typeof e2 && null !== e2) throw new TypeError("Super expression must either be null or a function");
        t2.prototype = Object.create(e2 && e2.prototype, { constructor: { value: t2, writable: true, configurable: true } }), Object.defineProperty(t2, "prototype", { writable: false }), e2 && c(t2, e2);
      }
      function h() {
        try {
          var t2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
          }));
        } catch (t3) {
        }
        return (h = function() {
          return !!t2;
        })();
      }
      function c(t2, e2) {
        return c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t3, e3) {
          return t3.__proto__ = e3, t3;
        }, c(t2, e2);
      }
      function f(t2, e2, n2, i2) {
        var r2 = o(u(1 & i2 ? t2.prototype : t2), e2, n2);
        return 2 & i2 && "function" == typeof r2 ? function(t3) {
          return r2.apply(n2, t3);
        } : r2;
      }
      function g(e2) {
        return function(e3) {
          if (Array.isArray(e3)) return t(e3);
        }(e2) || function(t2) {
          if ("undefined" != typeof Symbol && null != t2[Symbol.iterator] || null != t2["@@iterator"]) return Array.from(t2);
        }(e2) || y(e2) || function() {
          throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }();
      }
      function v(t2) {
        var e2 = function(t3, e3) {
          if ("object" != typeof t3 || !t3) return t3;
          var n2 = t3[Symbol.toPrimitive];
          if (void 0 !== n2) {
            var i2 = n2.call(t3, e3);
            if ("object" != typeof i2) return i2;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return String(t3);
        }(t2, "string");
        return "symbol" == typeof e2 ? e2 : e2 + "";
      }
      function y(e2, n2) {
        if (e2) {
          if ("string" == typeof e2) return t(e2, n2);
          var i2 = {}.toString.call(e2).slice(8, -1);
          return "Object" === i2 && e2.constructor && (i2 = e2.constructor.name), "Map" === i2 || "Set" === i2 ? Array.from(e2) : "Arguments" === i2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i2) ? t(e2, n2) : void 0;
        }
      }
      function d(t2) {
        var e2 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
        return d = function(t3) {
          if (null === t3 || !function(t4) {
            try {
              return -1 !== Function.toString.call(t4).indexOf("[native code]");
            } catch (e3) {
              return "function" == typeof t4;
            }
          }(t3)) return t3;
          if ("function" != typeof t3) throw new TypeError("Super expression must either be null or a function");
          if (void 0 !== e2) {
            if (e2.has(t3)) return e2.get(t3);
            e2.set(t3, n2);
          }
          function n2() {
            return i(t3, arguments, u(this).constructor);
          }
          return n2.prototype = Object.create(t3.prototype, { constructor: { value: n2, enumerable: false, writable: true, configurable: true } }), c(n2, t3);
        }, d(t2);
      }
      var _ = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getEndCapStyle", value: function() {
          return this._endCapStyle;
        } }, { key: "isSingleSided", value: function() {
          return this._isSingleSided;
        } }, { key: "setQuadrantSegments", value: function(e2) {
          this._quadrantSegments = e2, 0 === this._quadrantSegments && (this._joinStyle = t2.JOIN_BEVEL), this._quadrantSegments < 0 && (this._joinStyle = t2.JOIN_MITRE, this._mitreLimit = Math.abs(this._quadrantSegments)), e2 <= 0 && (this._quadrantSegments = 1), this._joinStyle !== t2.JOIN_ROUND && (this._quadrantSegments = t2.DEFAULT_QUADRANT_SEGMENTS);
        } }, { key: "getJoinStyle", value: function() {
          return this._joinStyle;
        } }, { key: "setJoinStyle", value: function(t3) {
          this._joinStyle = t3;
        } }, { key: "setSimplifyFactor", value: function(t3) {
          this._simplifyFactor = t3 < 0 ? 0 : t3;
        } }, { key: "getSimplifyFactor", value: function() {
          return this._simplifyFactor;
        } }, { key: "getQuadrantSegments", value: function() {
          return this._quadrantSegments;
        } }, { key: "setEndCapStyle", value: function(t3) {
          this._endCapStyle = t3;
        } }, { key: "getMitreLimit", value: function() {
          return this._mitreLimit;
        } }, { key: "setMitreLimit", value: function(t3) {
          this._mitreLimit = t3;
        } }, { key: "setSingleSided", value: function(t3) {
          this._isSingleSided = t3;
        } }], [{ key: "constructor_", value: function() {
          if (this._quadrantSegments = t2.DEFAULT_QUADRANT_SEGMENTS, this._endCapStyle = t2.CAP_ROUND, this._joinStyle = t2.JOIN_ROUND, this._mitreLimit = t2.DEFAULT_MITRE_LIMIT, this._isSingleSided = false, this._simplifyFactor = t2.DEFAULT_SIMPLIFY_FACTOR, 0 === arguments.length) ;
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            this.setQuadrantSegments(e2);
          } else if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1];
            this.setQuadrantSegments(n2), this.setEndCapStyle(i2);
          } else if (4 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1], a2 = arguments[2], o2 = arguments[3];
            this.setQuadrantSegments(r2), this.setEndCapStyle(s2), this.setJoinStyle(a2), this.setMitreLimit(o2);
          }
        } }, { key: "bufferDistanceError", value: function(t3) {
          var e2 = Math.PI / 2 / t3;
          return 1 - Math.cos(e2 / 2);
        } }]);
      }();
      _.CAP_ROUND = 1, _.CAP_FLAT = 2, _.CAP_SQUARE = 3, _.JOIN_ROUND = 1, _.JOIN_MITRE = 2, _.JOIN_BEVEL = 3, _.DEFAULT_QUADRANT_SEGMENTS = 8, _.DEFAULT_MITRE_LIMIT = 5, _.DEFAULT_SIMPLIFY_FACTOR = 0.01;
      var p = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ Exception: i2 })[0], r2;
        }
        return l(i2, t2), s(i2, [{ key: "toString", value: function() {
          return this.message;
        } }]);
      }(d(Error)), m = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ IllegalArgumentException: i2 })[0], r2;
        }
        return l(i2, t2), s(i2);
      }(p), k = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "filter", value: function(t2) {
        } }]);
      }();
      function x() {
      }
      function I() {
      }
      function E() {
      }
      var N, T, S, L, C, R, w, O, b = function() {
        return s(function t2() {
          n(this, t2);
        }, null, [{ key: "equalsWithTolerance", value: function(t2, e2, n2) {
          return Math.abs(t2 - e2) <= n2;
        } }]);
      }(), M = function() {
        return s(function t2(e2, i2) {
          n(this, t2), this.low = i2 || 0, this.high = e2 || 0;
        }, null, [{ key: "toBinaryString", value: function(t2) {
          var e2, n2 = "";
          for (e2 = 2147483648; e2 > 0; e2 >>>= 1) n2 += (t2.high & e2) === e2 ? "1" : "0";
          for (e2 = 2147483648; e2 > 0; e2 >>>= 1) n2 += (t2.low & e2) === e2 ? "1" : "0";
          return n2;
        } }]);
      }();
      function A() {
      }
      function P() {
      }
      A.NaN = NaN, A.isNaN = function(t2) {
        return Number.isNaN(t2);
      }, A.isInfinite = function(t2) {
        return !Number.isFinite(t2);
      }, A.MAX_VALUE = Number.MAX_VALUE, A.POSITIVE_INFINITY = Number.POSITIVE_INFINITY, A.NEGATIVE_INFINITY = Number.NEGATIVE_INFINITY, "function" == typeof Float64Array && "function" == typeof Int32Array ? (R = 2146435072, w = new Float64Array(1), O = new Int32Array(w.buffer), A.doubleToLongBits = function(t2) {
        w[0] = t2;
        var e2 = 0 | O[0], n2 = 0 | O[1];
        return (n2 & R) === R && 1048575 & n2 && 0 !== e2 && (e2 = 0, n2 = 2146959360), new M(n2, e2);
      }, A.longBitsToDouble = function(t2) {
        return O[0] = t2.low, O[1] = t2.high, w[0];
      }) : (N = 1023, T = Math.log2, S = Math.floor, L = Math.pow, C = function() {
        for (var t2 = 53; t2 > 0; t2--) {
          var e2 = L(2, t2) - 1;
          if (S(T(e2)) + 1 === t2) return e2;
        }
        return 0;
      }(), A.doubleToLongBits = function(t2) {
        var e2, n2, i2, r2, s2, a2, o2, u2, l2;
        if (t2 < 0 || 1 / t2 === Number.NEGATIVE_INFINITY ? (a2 = 1 << 31, t2 = -t2) : a2 = 0, 0 === t2) return new M(u2 = a2, l2 = 0);
        if (t2 === 1 / 0) return new M(u2 = 2146435072 | a2, l2 = 0);
        if (t2 != t2) return new M(u2 = 2146959360, l2 = 0);
        if (r2 = 0, l2 = 0, (e2 = S(t2)) > 1) if (e2 <= C) (r2 = S(T(e2))) <= 20 ? (l2 = 0, u2 = e2 << 20 - r2 & 1048575) : (l2 = e2 % (n2 = L(2, i2 = r2 - 20)) << 32 - i2, u2 = e2 / n2 & 1048575);
        else for (i2 = e2, l2 = 0; 0 !== (i2 = S(n2 = i2 / 2)); ) r2++, l2 >>>= 1, l2 |= (1 & u2) << 31, u2 >>>= 1, n2 !== i2 && (u2 |= 524288);
        if (o2 = r2 + N, s2 = 0 === e2, e2 = t2 - e2, r2 < 52 && 0 !== e2) for (i2 = 0; ; ) {
          if ((n2 = 2 * e2) >= 1 ? (e2 = n2 - 1, s2 ? (o2--, s2 = false) : (i2 <<= 1, i2 |= 1, r2++)) : (e2 = n2, s2 ? 0 == --o2 && (r2++, s2 = false) : (i2 <<= 1, r2++)), 20 === r2) u2 |= i2, i2 = 0;
          else if (52 === r2) {
            l2 |= i2;
            break;
          }
          if (1 === n2) {
            r2 < 20 ? u2 |= i2 << 20 - r2 : r2 < 52 && (l2 |= i2 << 52 - r2);
            break;
          }
        }
        return u2 |= o2 << 20, new M(u2 |= a2, l2);
      }, A.longBitsToDouble = function(t2) {
        var e2, n2, i2, r2, s2 = t2.high, a2 = t2.low, o2 = s2 & 1 << 31 ? -1 : 1;
        for (i2 = ((2146435072 & s2) >> 20) - N, r2 = 0, n2 = 1 << 19, e2 = 1; e2 <= 20; e2++) s2 & n2 && (r2 += L(2, -e2)), n2 >>>= 1;
        for (n2 = 1 << 31, e2 = 21; e2 <= 52; e2++) a2 & n2 && (r2 += L(2, -e2)), n2 >>>= 1;
        if (-1023 === i2) {
          if (0 === r2) return 0 * o2;
          i2 = -1022;
        } else {
          if (1024 === i2) return 0 === r2 ? o2 / 0 : NaN;
          r2 += 1;
        }
        return o2 * r2 * L(2, i2);
      });
      var D = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ RuntimeException: i2 })[0], r2;
        }
        return l(i2, t2), s(i2);
      }(p), F = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, null, [{ key: "constructor_", value: function() {
          if (0 === arguments.length) D.constructor_.call(this);
          else if (1 === arguments.length) {
            var t3 = arguments[0];
            D.constructor_.call(this, t3);
          }
        } }]);
      }(D), G = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "shouldNeverReachHere", value: function() {
          if (0 === arguments.length) t2.shouldNeverReachHere(null);
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            throw new F("Should never reach here" + (null !== e2 ? ": " + e2 : ""));
          }
        } }, { key: "isTrue", value: function() {
          if (1 === arguments.length) {
            var e2 = arguments[0];
            t2.isTrue(e2, null);
          } else if (2 === arguments.length) {
            var n2 = arguments[1];
            if (!arguments[0]) throw null === n2 ? new F() : new F(n2);
          }
        } }, { key: "equals", value: function() {
          if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            t2.equals(e2, n2, null);
          } else if (3 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1], s2 = arguments[2];
            if (!r2.equals(i2)) throw new F("Expected " + i2 + " but encountered " + r2 + (null !== s2 ? ": " + s2 : ""));
          }
        } }]);
      }(), q = new ArrayBuffer(8), Y = new Float64Array(q), z = new Int32Array(q), X = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getM", value: function() {
          return A.NaN;
        } }, { key: "setOrdinate", value: function(e2, n2) {
          switch (e2) {
            case t2.X:
              this.x = n2;
              break;
            case t2.Y:
              this.y = n2;
              break;
            case t2.Z:
              this.setZ(n2);
              break;
            default:
              throw new m("Invalid ordinate index: " + e2);
          }
        } }, { key: "equals2D", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return this.x === t3.x && this.y === t3.y;
          }
          if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            return !!b.equalsWithTolerance(this.x, e2.x, n2) && !!b.equalsWithTolerance(this.y, e2.y, n2);
          }
        } }, { key: "setM", value: function(e2) {
          throw new m("Invalid ordinate index: " + t2.M);
        } }, { key: "getZ", value: function() {
          return this.z;
        } }, { key: "getOrdinate", value: function(e2) {
          switch (e2) {
            case t2.X:
              return this.x;
            case t2.Y:
              return this.y;
            case t2.Z:
              return this.getZ();
          }
          throw new m("Invalid ordinate index: " + e2);
        } }, { key: "equals3D", value: function(t3) {
          return this.x === t3.x && this.y === t3.y && (this.getZ() === t3.getZ() || A.isNaN(this.getZ()) && A.isNaN(t3.getZ()));
        } }, { key: "equals", value: function(e2) {
          return e2 instanceof t2 && this.equals2D(e2);
        } }, { key: "equalInZ", value: function(t3, e2) {
          return b.equalsWithTolerance(this.getZ(), t3.getZ(), e2);
        } }, { key: "setX", value: function(t3) {
          this.x = t3;
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3;
          return this.x < e2.x ? -1 : this.x > e2.x ? 1 : this.y < e2.y ? -1 : this.y > e2.y ? 1 : 0;
        } }, { key: "getX", value: function() {
          return this.x;
        } }, { key: "setZ", value: function(t3) {
          this.z = t3;
        } }, { key: "clone", value: function() {
          try {
            return null;
          } catch (t3) {
            if (t3 instanceof CloneNotSupportedException) return G.shouldNeverReachHere("this shouldn't happen because this class is Cloneable"), null;
            throw t3;
          }
        } }, { key: "copy", value: function() {
          return new t2(this);
        } }, { key: "toString", value: function() {
          return "(" + this.x + ", " + this.y + ", " + this.getZ() + ")";
        } }, { key: "distance3D", value: function(t3) {
          var e2 = this.x - t3.x, n2 = this.y - t3.y, i2 = this.getZ() - t3.getZ();
          return Math.sqrt(e2 * e2 + n2 * n2 + i2 * i2);
        } }, { key: "getY", value: function() {
          return this.y;
        } }, { key: "setY", value: function(t3) {
          this.y = t3;
        } }, { key: "distance", value: function(t3) {
          var e2 = this.x - t3.x, n2 = this.y - t3.y;
          return Math.sqrt(e2 * e2 + n2 * n2);
        } }, { key: "hashCode", value: function() {
          var e2 = 17;
          return e2 = 37 * (e2 = 37 * e2 + t2.hashCode(this.x)) + t2.hashCode(this.y);
        } }, { key: "setCoordinate", value: function(t3) {
          this.x = t3.x, this.y = t3.y, this.z = t3.getZ();
        } }, { key: "interfaces_", get: function() {
          return [x, I, E];
        } }], [{ key: "constructor_", value: function() {
          if (this.x = null, this.y = null, this.z = null, 0 === arguments.length) t2.constructor_.call(this, 0, 0);
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            t2.constructor_.call(this, e2.x, e2.y, e2.getZ());
          } else if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1];
            t2.constructor_.call(this, n2, i2, t2.NULL_ORDINATE);
          } else if (3 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1], a2 = arguments[2];
            this.x = r2, this.y = s2, this.z = a2;
          }
        } }, { key: "hashCode", value: function(t3) {
          return Y[0] = t3, z[0] ^ z[1];
        } }]);
      }(), B = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "compare", value: function(e2, n2) {
          var i2 = t2.compare(e2.x, n2.x);
          if (0 !== i2) return i2;
          var r2 = t2.compare(e2.y, n2.y);
          return 0 !== r2 ? r2 : this._dimensionsToTest <= 2 ? 0 : t2.compare(e2.getZ(), n2.getZ());
        } }, { key: "interfaces_", get: function() {
          return [P];
        } }], [{ key: "constructor_", value: function() {
          if (this._dimensionsToTest = 2, 0 === arguments.length) t2.constructor_.call(this, 2);
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            if (2 !== e2 && 3 !== e2) throw new m("only 2 or 3 dimensions may be specified");
            this._dimensionsToTest = e2;
          }
        } }, { key: "compare", value: function(t3, e2) {
          return t3 < e2 ? -1 : t3 > e2 ? 1 : A.isNaN(t3) ? A.isNaN(e2) ? 0 : -1 : A.isNaN(e2) ? 1 : 0;
        } }]);
      }();
      X.DimensionalComparator = B, X.NULL_ORDINATE = A.NaN, X.X = 0, X.Y = 1, X.Z = 2, X.M = 3;
      var U = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getArea", value: function() {
          return this.getWidth() * this.getHeight();
        } }, { key: "equals", value: function(e2) {
          if (!(e2 instanceof t2)) return false;
          var n2 = e2;
          return this.isNull() ? n2.isNull() : this._maxx === n2.getMaxX() && this._maxy === n2.getMaxY() && this._minx === n2.getMinX() && this._miny === n2.getMinY();
        } }, { key: "intersection", value: function(e2) {
          if (this.isNull() || e2.isNull() || !this.intersects(e2)) return new t2();
          var n2 = this._minx > e2._minx ? this._minx : e2._minx, i2 = this._miny > e2._miny ? this._miny : e2._miny;
          return new t2(n2, this._maxx < e2._maxx ? this._maxx : e2._maxx, i2, this._maxy < e2._maxy ? this._maxy : e2._maxy);
        } }, { key: "isNull", value: function() {
          return this._maxx < this._minx;
        } }, { key: "getMaxX", value: function() {
          return this._maxx;
        } }, { key: "covers", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              return this.covers(e2.x, e2.y);
            }
            if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              return !this.isNull() && !n2.isNull() && (n2.getMinX() >= this._minx && n2.getMaxX() <= this._maxx && n2.getMinY() >= this._miny && n2.getMaxY() <= this._maxy);
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            return !this.isNull() && (i2 >= this._minx && i2 <= this._maxx && r2 >= this._miny && r2 <= this._maxy);
          }
        } }, { key: "intersects", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof t2) {
              var e2 = arguments[0];
              return !this.isNull() && !e2.isNull() && !(e2._minx > this._maxx || e2._maxx < this._minx || e2._miny > this._maxy || e2._maxy < this._miny);
            }
            if (arguments[0] instanceof X) {
              var n2 = arguments[0];
              return this.intersects(n2.x, n2.y);
            }
          } else if (2 === arguments.length) {
            if (arguments[0] instanceof X && arguments[1] instanceof X) {
              var i2 = arguments[0], r2 = arguments[1];
              return !this.isNull() && (!((i2.x < r2.x ? i2.x : r2.x) > this._maxx) && (!((i2.x > r2.x ? i2.x : r2.x) < this._minx) && (!((i2.y < r2.y ? i2.y : r2.y) > this._maxy) && !((i2.y > r2.y ? i2.y : r2.y) < this._miny))));
            }
            if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
              var s2 = arguments[0], a2 = arguments[1];
              return !this.isNull() && !(s2 > this._maxx || s2 < this._minx || a2 > this._maxy || a2 < this._miny);
            }
          }
        } }, { key: "getMinY", value: function() {
          return this._miny;
        } }, { key: "getDiameter", value: function() {
          if (this.isNull()) return 0;
          var t3 = this.getWidth(), e2 = this.getHeight();
          return Math.sqrt(t3 * t3 + e2 * e2);
        } }, { key: "getMinX", value: function() {
          return this._minx;
        } }, { key: "expandToInclude", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              this.expandToInclude(e2.x, e2.y);
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              if (n2.isNull()) return null;
              this.isNull() ? (this._minx = n2.getMinX(), this._maxx = n2.getMaxX(), this._miny = n2.getMinY(), this._maxy = n2.getMaxY()) : (n2._minx < this._minx && (this._minx = n2._minx), n2._maxx > this._maxx && (this._maxx = n2._maxx), n2._miny < this._miny && (this._miny = n2._miny), n2._maxy > this._maxy && (this._maxy = n2._maxy));
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            this.isNull() ? (this._minx = i2, this._maxx = i2, this._miny = r2, this._maxy = r2) : (i2 < this._minx && (this._minx = i2), i2 > this._maxx && (this._maxx = i2), r2 < this._miny && (this._miny = r2), r2 > this._maxy && (this._maxy = r2));
          }
        } }, { key: "minExtent", value: function() {
          if (this.isNull()) return 0;
          var t3 = this.getWidth(), e2 = this.getHeight();
          return t3 < e2 ? t3 : e2;
        } }, { key: "getWidth", value: function() {
          return this.isNull() ? 0 : this._maxx - this._minx;
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3;
          return this.isNull() ? e2.isNull() ? 0 : -1 : e2.isNull() ? 1 : this._minx < e2._minx ? -1 : this._minx > e2._minx ? 1 : this._miny < e2._miny ? -1 : this._miny > e2._miny ? 1 : this._maxx < e2._maxx ? -1 : this._maxx > e2._maxx ? 1 : this._maxy < e2._maxy ? -1 : this._maxy > e2._maxy ? 1 : 0;
        } }, { key: "translate", value: function(t3, e2) {
          if (this.isNull()) return null;
          this.init(this.getMinX() + t3, this.getMaxX() + t3, this.getMinY() + e2, this.getMaxY() + e2);
        } }, { key: "copy", value: function() {
          return new t2(this);
        } }, { key: "toString", value: function() {
          return "Env[" + this._minx + " : " + this._maxx + ", " + this._miny + " : " + this._maxy + "]";
        } }, { key: "setToNull", value: function() {
          this._minx = 0, this._maxx = -1, this._miny = 0, this._maxy = -1;
        } }, { key: "disjoint", value: function(t3) {
          return !(!this.isNull() && !t3.isNull()) || (t3._minx > this._maxx || t3._maxx < this._minx || t3._miny > this._maxy || t3._maxy < this._miny);
        } }, { key: "getHeight", value: function() {
          return this.isNull() ? 0 : this._maxy - this._miny;
        } }, { key: "maxExtent", value: function() {
          if (this.isNull()) return 0;
          var t3 = this.getWidth(), e2 = this.getHeight();
          return t3 > e2 ? t3 : e2;
        } }, { key: "expandBy", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            this.expandBy(t3, t3);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            if (this.isNull()) return null;
            this._minx -= e2, this._maxx += e2, this._miny -= n2, this._maxy += n2, (this._minx > this._maxx || this._miny > this._maxy) && this.setToNull();
          }
        } }, { key: "contains", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof t2) {
              var e2 = arguments[0];
              return this.covers(e2);
            }
            if (arguments[0] instanceof X) {
              var n2 = arguments[0];
              return this.covers(n2);
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            return this.covers(i2, r2);
          }
        } }, { key: "centre", value: function() {
          return this.isNull() ? null : new X((this.getMinX() + this.getMaxX()) / 2, (this.getMinY() + this.getMaxY()) / 2);
        } }, { key: "init", value: function() {
          if (0 === arguments.length) this.setToNull();
          else if (1 === arguments.length) {
            if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              this.init(e2.x, e2.x, e2.y, e2.y);
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              this._minx = n2._minx, this._maxx = n2._maxx, this._miny = n2._miny, this._maxy = n2._maxy;
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            this.init(i2.x, r2.x, i2.y, r2.y);
          } else if (4 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2], u2 = arguments[3];
            s2 < a2 ? (this._minx = s2, this._maxx = a2) : (this._minx = a2, this._maxx = s2), o2 < u2 ? (this._miny = o2, this._maxy = u2) : (this._miny = u2, this._maxy = o2);
          }
        } }, { key: "getMaxY", value: function() {
          return this._maxy;
        } }, { key: "distance", value: function(t3) {
          if (this.intersects(t3)) return 0;
          var e2 = 0;
          this._maxx < t3._minx ? e2 = t3._minx - this._maxx : this._minx > t3._maxx && (e2 = this._minx - t3._maxx);
          var n2 = 0;
          return this._maxy < t3._miny ? n2 = t3._miny - this._maxy : this._miny > t3._maxy && (n2 = this._miny - t3._maxy), 0 === e2 ? n2 : 0 === n2 ? e2 : Math.sqrt(e2 * e2 + n2 * n2);
        } }, { key: "hashCode", value: function() {
          var t3 = 17;
          return t3 = 37 * (t3 = 37 * (t3 = 37 * (t3 = 37 * t3 + X.hashCode(this._minx)) + X.hashCode(this._maxx)) + X.hashCode(this._miny)) + X.hashCode(this._maxy);
        } }, { key: "interfaces_", get: function() {
          return [x, E];
        } }], [{ key: "constructor_", value: function() {
          if (this._minx = null, this._maxx = null, this._miny = null, this._maxy = null, 0 === arguments.length) this.init();
          else if (1 === arguments.length) {
            if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              this.init(e2.x, e2.x, e2.y, e2.y);
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              this.init(n2);
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            this.init(i2.x, r2.x, i2.y, r2.y);
          } else if (4 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2], u2 = arguments[3];
            this.init(s2, a2, o2, u2);
          }
        } }, { key: "intersects", value: function() {
          if (3 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
            return n2.x >= (t3.x < e2.x ? t3.x : e2.x) && n2.x <= (t3.x > e2.x ? t3.x : e2.x) && n2.y >= (t3.y < e2.y ? t3.y : e2.y) && n2.y <= (t3.y > e2.y ? t3.y : e2.y);
          }
          if (4 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1], s2 = arguments[2], a2 = arguments[3], o2 = Math.min(s2.x, a2.x), u2 = Math.max(s2.x, a2.x), l2 = Math.min(i2.x, r2.x), h2 = Math.max(i2.x, r2.x);
            return !(l2 > u2) && (!(h2 < o2) && (o2 = Math.min(s2.y, a2.y), u2 = Math.max(s2.y, a2.y), l2 = Math.min(i2.y, r2.y), h2 = Math.max(i2.y, r2.y), !(l2 > u2) && !(h2 < o2)));
          }
        } }]);
      }(), V = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "isGeometryCollection", value: function() {
          return this.getTypeCode() === t2.TYPECODE_GEOMETRYCOLLECTION;
        } }, { key: "getFactory", value: function() {
          return this._factory;
        } }, { key: "getGeometryN", value: function(t3) {
          return this;
        } }, { key: "getArea", value: function() {
          return 0;
        } }, { key: "isRectangle", value: function() {
          return false;
        } }, { key: "equalsExact", value: function(t3) {
          return this === t3 || this.equalsExact(t3, 0);
        } }, { key: "geometryChanged", value: function() {
          this.apply(t2.geometryChangedFilter);
        } }, { key: "geometryChangedAction", value: function() {
          this._envelope = null;
        } }, { key: "equalsNorm", value: function(t3) {
          return null !== t3 && this.norm().equalsExact(t3.norm());
        } }, { key: "getLength", value: function() {
          return 0;
        } }, { key: "getNumGeometries", value: function() {
          return 1;
        } }, { key: "compareTo", value: function() {
          var t3;
          if (1 === arguments.length) {
            var e2 = arguments[0];
            return t3 = e2, this.getTypeCode() !== t3.getTypeCode() ? this.getTypeCode() - t3.getTypeCode() : this.isEmpty() && t3.isEmpty() ? 0 : this.isEmpty() ? -1 : t3.isEmpty() ? 1 : this.compareToSameClass(e2);
          }
          if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1];
            return t3 = n2, this.getTypeCode() !== t3.getTypeCode() ? this.getTypeCode() - t3.getTypeCode() : this.isEmpty() && t3.isEmpty() ? 0 : this.isEmpty() ? -1 : t3.isEmpty() ? 1 : this.compareToSameClass(n2, i2);
          }
        } }, { key: "getUserData", value: function() {
          return this._userData;
        } }, { key: "getSRID", value: function() {
          return this._SRID;
        } }, { key: "getEnvelope", value: function() {
          return this.getFactory().toGeometry(this.getEnvelopeInternal());
        } }, { key: "checkNotGeometryCollection", value: function(e2) {
          if (e2.getTypeCode() === t2.TYPECODE_GEOMETRYCOLLECTION) throw new m("This method does not support GeometryCollection arguments");
        } }, { key: "equal", value: function(t3, e2, n2) {
          return 0 === n2 ? t3.equals(e2) : t3.distance(e2) <= n2;
        } }, { key: "norm", value: function() {
          var t3 = this.copy();
          return t3.normalize(), t3;
        } }, { key: "reverse", value: function() {
          var t3 = this.reverseInternal();
          return null != this.envelope && (t3.envelope = this.envelope.copy()), t3.setSRID(this.getSRID()), t3;
        } }, { key: "copy", value: function() {
          var t3 = this.copyInternal();
          return t3.envelope = null == this._envelope ? null : this._envelope.copy(), t3._SRID = this._SRID, t3._userData = this._userData, t3;
        } }, { key: "getPrecisionModel", value: function() {
          return this._factory.getPrecisionModel();
        } }, { key: "getEnvelopeInternal", value: function() {
          return null === this._envelope && (this._envelope = this.computeEnvelopeInternal()), new U(this._envelope);
        } }, { key: "setSRID", value: function(t3) {
          this._SRID = t3;
        } }, { key: "setUserData", value: function(t3) {
          this._userData = t3;
        } }, { key: "compare", value: function(t3, e2) {
          for (var n2 = t3.iterator(), i2 = e2.iterator(); n2.hasNext() && i2.hasNext(); ) {
            var r2 = n2.next(), s2 = i2.next(), a2 = r2.compareTo(s2);
            if (0 !== a2) return a2;
          }
          return n2.hasNext() ? 1 : i2.hasNext() ? -1 : 0;
        } }, { key: "hashCode", value: function() {
          return this.getEnvelopeInternal().hashCode();
        } }, { key: "isEquivalentClass", value: function(t3) {
          return this.getClass() === t3.getClass();
        } }, { key: "isGeometryCollectionOrDerived", value: function() {
          return this.getTypeCode() === t2.TYPECODE_GEOMETRYCOLLECTION || this.getTypeCode() === t2.TYPECODE_MULTIPOINT || this.getTypeCode() === t2.TYPECODE_MULTILINESTRING || this.getTypeCode() === t2.TYPECODE_MULTIPOLYGON;
        } }, { key: "interfaces_", get: function() {
          return [I, x, E];
        } }, { key: "getClass", value: function() {
          return t2;
        } }], [{ key: "hasNonEmptyElements", value: function(t3) {
          for (var e2 = 0; e2 < t3.length; e2++) if (!t3[e2].isEmpty()) return true;
          return false;
        } }, { key: "hasNullElements", value: function(t3) {
          for (var e2 = 0; e2 < t3.length; e2++) if (null === t3[e2]) return true;
          return false;
        } }]);
      }();
      V.constructor_ = function(t2) {
        t2 && (this._envelope = null, this._userData = null, this._factory = t2, this._SRID = t2.getSRID());
      }, V.TYPECODE_POINT = 0, V.TYPECODE_MULTIPOINT = 1, V.TYPECODE_LINESTRING = 2, V.TYPECODE_LINEARRING = 3, V.TYPECODE_MULTILINESTRING = 4, V.TYPECODE_POLYGON = 5, V.TYPECODE_MULTIPOLYGON = 6, V.TYPECODE_GEOMETRYCOLLECTION = 7, V.TYPENAME_POINT = "Point", V.TYPENAME_MULTIPOINT = "MultiPoint", V.TYPENAME_LINESTRING = "LineString", V.TYPENAME_LINEARRING = "LinearRing", V.TYPENAME_MULTILINESTRING = "MultiLineString", V.TYPENAME_POLYGON = "Polygon", V.TYPENAME_MULTIPOLYGON = "MultiPolygon", V.TYPENAME_GEOMETRYCOLLECTION = "GeometryCollection", V.geometryChangedFilter = { get interfaces_() {
        return [k];
      }, filter: function(t2) {
        t2.geometryChangedAction();
      } };
      var H = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "toLocationSymbol", value: function(e2) {
          switch (e2) {
            case t2.EXTERIOR:
              return "e";
            case t2.BOUNDARY:
              return "b";
            case t2.INTERIOR:
              return "i";
            case t2.NONE:
              return "-";
          }
          throw new m("Unknown location value: " + e2);
        } }]);
      }();
      H.INTERIOR = 0, H.BOUNDARY = 1, H.EXTERIOR = 2, H.NONE = -1;
      var Z = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "add", value: function() {
        } }, { key: "addAll", value: function() {
        } }, { key: "isEmpty", value: function() {
        } }, { key: "iterator", value: function() {
        } }, { key: "size", value: function() {
        } }, { key: "toArray", value: function() {
        } }, { key: "remove", value: function() {
        } }]);
      }(), j = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ NoSuchElementException: i2 })[0], r2;
        }
        return l(i2, t2), s(i2);
      }(p), W = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ UnsupportedOperationException: i2 })[0], r2;
        }
        return l(i2, t2), s(i2);
      }(p), K = function(t2) {
        function i2() {
          return n(this, i2), e(this, i2, arguments);
        }
        return l(i2, t2), s(i2, [{ key: "contains", value: function() {
        } }]);
      }(Z), J = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2)).map = /* @__PURE__ */ new Map(), t3 instanceof Z && r2.addAll(t3), r2;
        }
        return l(i2, t2), s(i2, [{ key: "contains", value: function(t3) {
          var e2 = t3.hashCode ? t3.hashCode() : t3;
          return !!this.map.has(e2);
        } }, { key: "add", value: function(t3) {
          var e2 = t3.hashCode ? t3.hashCode() : t3;
          return !this.map.has(e2) && !!this.map.set(e2, t3);
        } }, { key: "addAll", value: function(t3) {
          var e2, n2 = a(t3);
          try {
            for (n2.s(); !(e2 = n2.n()).done; ) {
              var i3 = e2.value;
              this.add(i3);
            }
          } catch (t4) {
            n2.e(t4);
          } finally {
            n2.f();
          }
          return true;
        } }, { key: "remove", value: function() {
          throw new W();
        } }, { key: "size", value: function() {
          return this.map.size;
        } }, { key: "isEmpty", value: function() {
          return 0 === this.map.size;
        } }, { key: "toArray", value: function() {
          return Array.from(this.map.values());
        } }, { key: "iterator", value: function() {
          return new Q(this.map);
        } }, { key: Symbol.iterator, value: function() {
          return this.map;
        } }]);
      }(K), Q = function() {
        return s(function t2(e2) {
          n(this, t2), this.iterator = e2.values();
          var i2 = this.iterator.next(), r2 = i2.done, s2 = i2.value;
          this.done = r2, this.value = s2;
        }, [{ key: "next", value: function() {
          if (this.done) throw new j();
          var t2 = this.value, e2 = this.iterator.next(), n2 = e2.done, i2 = e2.value;
          return this.done = n2, this.value = i2, t2;
        } }, { key: "hasNext", value: function() {
          return !this.done;
        } }, { key: "remove", value: function() {
          throw new W();
        } }]);
      }(), $ = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "opposite", value: function(e2) {
          return e2 === t2.LEFT ? t2.RIGHT : e2 === t2.RIGHT ? t2.LEFT : e2;
        } }]);
      }();
      $.ON = 0, $.LEFT = 1, $.RIGHT = 2;
      var tt = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ EmptyStackException: i2 })[0], r2;
        }
        return l(i2, t2), s(i2);
      }(p), et = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2, [t3])).name = Object.keys({ IndexOutOfBoundsException: i2 })[0], r2;
        }
        return l(i2, t2), s(i2);
      }(p), nt = function(t2) {
        function i2() {
          return n(this, i2), e(this, i2, arguments);
        }
        return l(i2, t2), s(i2, [{ key: "get", value: function() {
        } }, { key: "set", value: function() {
        } }, { key: "isEmpty", value: function() {
        } }]);
      }(Z), it = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), (t3 = e(this, i2)).array = [], t3;
        }
        return l(i2, t2), s(i2, [{ key: "add", value: function(t3) {
          return this.array.push(t3), true;
        } }, { key: "get", value: function(t3) {
          if (t3 < 0 || t3 >= this.size()) throw new et();
          return this.array[t3];
        } }, { key: "push", value: function(t3) {
          return this.array.push(t3), t3;
        } }, { key: "pop", value: function() {
          if (0 === this.array.length) throw new tt();
          return this.array.pop();
        } }, { key: "peek", value: function() {
          if (0 === this.array.length) throw new tt();
          return this.array[this.array.length - 1];
        } }, { key: "empty", value: function() {
          return 0 === this.array.length;
        } }, { key: "isEmpty", value: function() {
          return this.empty();
        } }, { key: "search", value: function(t3) {
          return this.array.indexOf(t3);
        } }, { key: "size", value: function() {
          return this.array.length;
        } }, { key: "toArray", value: function() {
          return this.array.slice();
        } }]);
      }(nt);
      function rt(t2, e2) {
        return t2.interfaces_ && t2.interfaces_.indexOf(e2) > -1;
      }
      var st = function() {
        return s(function t2(e2) {
          n(this, t2), this.str = e2;
        }, [{ key: "append", value: function(t2) {
          this.str += t2;
        } }, { key: "setCharAt", value: function(t2, e2) {
          this.str = this.str.substr(0, t2) + e2 + this.str.substr(t2 + 1);
        } }, { key: "toString", value: function() {
          return this.str;
        } }]);
      }(), at = function() {
        function t2(e2) {
          n(this, t2), this.value = e2;
        }
        return s(t2, [{ key: "intValue", value: function() {
          return this.value;
        } }, { key: "compareTo", value: function(t3) {
          return this.value < t3 ? -1 : this.value > t3 ? 1 : 0;
        } }], [{ key: "compare", value: function(t3, e2) {
          return t3 < e2 ? -1 : t3 > e2 ? 1 : 0;
        } }, { key: "isNan", value: function(t3) {
          return Number.isNaN(t3);
        } }, { key: "valueOf", value: function(e2) {
          return new t2(e2);
        } }]);
      }(), ot = function() {
        return s(function t2() {
          n(this, t2);
        }, null, [{ key: "isWhitespace", value: function(t2) {
          return t2 <= 32 && t2 >= 0 || 127 === t2;
        } }, { key: "toUpperCase", value: function(t2) {
          return t2.toUpperCase();
        } }]);
      }(), ut = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "le", value: function(t3) {
          return this._hi < t3._hi || this._hi === t3._hi && this._lo <= t3._lo;
        } }, { key: "extractSignificantDigits", value: function(e2, n2) {
          var i2 = this.abs(), r2 = t2.magnitude(i2._hi), s2 = t2.TEN.pow(r2);
          (i2 = i2.divide(s2)).gt(t2.TEN) ? (i2 = i2.divide(t2.TEN), r2 += 1) : i2.lt(t2.ONE) && (i2 = i2.multiply(t2.TEN), r2 -= 1);
          for (var a2 = r2 + 1, o2 = new st(), u2 = t2.MAX_PRINT_DIGITS - 1, l2 = 0; l2 <= u2; l2++) {
            e2 && l2 === a2 && o2.append(".");
            var h2 = Math.trunc(i2._hi);
            if (h2 < 0) break;
            var c2 = false, f2 = 0;
            h2 > 9 ? (c2 = true, f2 = "9") : f2 = "0" + h2, o2.append(f2), i2 = i2.subtract(t2.valueOf(h2)).multiply(t2.TEN), c2 && i2.selfAdd(t2.TEN);
            var g2 = true, v2 = t2.magnitude(i2._hi);
            if (v2 < 0 && Math.abs(v2) >= u2 - l2 && (g2 = false), !g2) break;
          }
          return n2[0] = r2, o2.toString();
        } }, { key: "sqr", value: function() {
          return this.multiply(this);
        } }, { key: "doubleValue", value: function() {
          return this._hi + this._lo;
        } }, { key: "subtract", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return this.add(e2.negate());
          }
          if ("number" == typeof arguments[0]) {
            var n2 = arguments[0];
            return this.add(-n2);
          }
        } }, { key: "equals", value: function() {
          if (1 === arguments.length && arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return this._hi === e2._hi && this._lo === e2._lo;
          }
        } }, { key: "isZero", value: function() {
          return 0 === this._hi && 0 === this._lo;
        } }, { key: "selfSubtract", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return this.isNaN() ? this : this.selfAdd(-e2._hi, -e2._lo);
          }
          if ("number" == typeof arguments[0]) {
            var n2 = arguments[0];
            return this.isNaN() ? this : this.selfAdd(-n2, 0);
          }
        } }, { key: "getSpecialNumberString", value: function() {
          return this.isZero() ? "0.0" : this.isNaN() ? "NaN " : null;
        } }, { key: "min", value: function(t3) {
          return this.le(t3) ? this : t3;
        } }, { key: "selfDivide", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof t2) {
              var e2 = arguments[0];
              return this.selfDivide(e2._hi, e2._lo);
            }
            if ("number" == typeof arguments[0]) {
              var n2 = arguments[0];
              return this.selfDivide(n2, 0);
            }
          } else if (2 === arguments.length) {
            var i2, r2, s2, a2, o2 = arguments[0], u2 = arguments[1], l2 = null, h2 = null, c2 = null, f2 = null;
            return s2 = this._hi / o2, f2 = (l2 = (c2 = t2.SPLIT * s2) - (l2 = c2 - s2)) * (h2 = (f2 = t2.SPLIT * o2) - (h2 = f2 - o2)) - (a2 = s2 * o2) + l2 * (r2 = o2 - h2) + (i2 = s2 - l2) * h2 + i2 * r2, f2 = s2 + (c2 = (this._hi - a2 - f2 + this._lo - s2 * u2) / o2), this._hi = f2, this._lo = s2 - f2 + c2, this;
          }
        } }, { key: "dump", value: function() {
          return "DD<" + this._hi + ", " + this._lo + ">";
        } }, { key: "divide", value: function() {
          if (arguments[0] instanceof t2) {
            var e2, n2, i2, r2, s2 = arguments[0], a2 = null, o2 = null, u2 = null, l2 = null;
            return e2 = (i2 = this._hi / s2._hi) - (a2 = (u2 = t2.SPLIT * i2) - (a2 = u2 - i2)), l2 = a2 * (o2 = (l2 = t2.SPLIT * s2._hi) - (o2 = l2 - s2._hi)) - (r2 = i2 * s2._hi) + a2 * (n2 = s2._hi - o2) + e2 * o2 + e2 * n2, new t2(l2 = i2 + (u2 = (this._hi - r2 - l2 + this._lo - i2 * s2._lo) / s2._hi), i2 - l2 + u2);
          }
          if ("number" == typeof arguments[0]) {
            var h2 = arguments[0];
            return A.isNaN(h2) ? t2.createNaN() : t2.copy(this).selfDivide(h2, 0);
          }
        } }, { key: "ge", value: function(t3) {
          return this._hi > t3._hi || this._hi === t3._hi && this._lo >= t3._lo;
        } }, { key: "pow", value: function(e2) {
          if (0 === e2) return t2.valueOf(1);
          var n2 = new t2(this), i2 = t2.valueOf(1), r2 = Math.abs(e2);
          if (r2 > 1) for (; r2 > 0; ) r2 % 2 == 1 && i2.selfMultiply(n2), (r2 /= 2) > 0 && (n2 = n2.sqr());
          else i2 = n2;
          return e2 < 0 ? i2.reciprocal() : i2;
        } }, { key: "ceil", value: function() {
          if (this.isNaN()) return t2.NaN;
          var e2 = Math.ceil(this._hi), n2 = 0;
          return e2 === this._hi && (n2 = Math.ceil(this._lo)), new t2(e2, n2);
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3;
          return this._hi < e2._hi ? -1 : this._hi > e2._hi ? 1 : this._lo < e2._lo ? -1 : this._lo > e2._lo ? 1 : 0;
        } }, { key: "rint", value: function() {
          return this.isNaN() ? this : this.add(0.5).floor();
        } }, { key: "setValue", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return this.init(e2), this;
          }
          if ("number" == typeof arguments[0]) {
            var n2 = arguments[0];
            return this.init(n2), this;
          }
        } }, { key: "max", value: function(t3) {
          return this.ge(t3) ? this : t3;
        } }, { key: "sqrt", value: function() {
          if (this.isZero()) return t2.valueOf(0);
          if (this.isNegative()) return t2.NaN;
          var e2 = 1 / Math.sqrt(this._hi), n2 = this._hi * e2, i2 = t2.valueOf(n2), r2 = this.subtract(i2.sqr())._hi * (0.5 * e2);
          return i2.add(r2);
        } }, { key: "selfAdd", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof t2) {
              var e2 = arguments[0];
              return this.selfAdd(e2._hi, e2._lo);
            }
            if ("number" == typeof arguments[0]) {
              var n2, i2, r2, s2, a2, o2 = arguments[0], u2 = null;
              return u2 = (r2 = this._hi + o2) - (s2 = r2 - this._hi), i2 = (a2 = (u2 = o2 - s2 + (this._hi - u2)) + this._lo) + (r2 - (n2 = r2 + a2)), this._hi = n2 + i2, this._lo = i2 + (n2 - this._hi), this;
            }
          } else if (2 === arguments.length) {
            var l2, h2, c2, f2, g2 = arguments[0], v2 = arguments[1], y2 = null, d2 = null, _2 = null;
            c2 = this._hi + g2, h2 = this._lo + v2, d2 = c2 - (_2 = c2 - this._hi), y2 = h2 - (f2 = h2 - this._lo);
            var p2 = (l2 = c2 + (_2 = (d2 = g2 - _2 + (this._hi - d2)) + h2)) + (_2 = (y2 = v2 - f2 + (this._lo - y2)) + (_2 + (c2 - l2))), m2 = _2 + (l2 - p2);
            return this._hi = p2, this._lo = m2, this;
          }
        } }, { key: "selfMultiply", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof t2) {
              var e2 = arguments[0];
              return this.selfMultiply(e2._hi, e2._lo);
            }
            if ("number" == typeof arguments[0]) {
              var n2 = arguments[0];
              return this.selfMultiply(n2, 0);
            }
          } else if (2 === arguments.length) {
            var i2, r2, s2 = arguments[0], a2 = arguments[1], o2 = null, u2 = null, l2 = null, h2 = null;
            o2 = (l2 = t2.SPLIT * this._hi) - this._hi, h2 = t2.SPLIT * s2, o2 = l2 - o2, i2 = this._hi - o2, u2 = h2 - s2;
            var c2 = (l2 = this._hi * s2) + (h2 = o2 * (u2 = h2 - u2) - l2 + o2 * (r2 = s2 - u2) + i2 * u2 + i2 * r2 + (this._hi * a2 + this._lo * s2)), f2 = h2 + (o2 = l2 - c2);
            return this._hi = c2, this._lo = f2, this;
          }
        } }, { key: "selfSqr", value: function() {
          return this.selfMultiply(this);
        } }, { key: "floor", value: function() {
          if (this.isNaN()) return t2.NaN;
          var e2 = Math.floor(this._hi), n2 = 0;
          return e2 === this._hi && (n2 = Math.floor(this._lo)), new t2(e2, n2);
        } }, { key: "negate", value: function() {
          return this.isNaN() ? this : new t2(-this._hi, -this._lo);
        } }, { key: "clone", value: function() {
          try {
            return null;
          } catch (t3) {
            if (t3 instanceof CloneNotSupportedException) return null;
            throw t3;
          }
        } }, { key: "multiply", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return e2.isNaN() ? t2.createNaN() : t2.copy(this).selfMultiply(e2);
          }
          if ("number" == typeof arguments[0]) {
            var n2 = arguments[0];
            return A.isNaN(n2) ? t2.createNaN() : t2.copy(this).selfMultiply(n2, 0);
          }
        } }, { key: "isNaN", value: function() {
          return A.isNaN(this._hi);
        } }, { key: "intValue", value: function() {
          return Math.trunc(this._hi);
        } }, { key: "toString", value: function() {
          var e2 = t2.magnitude(this._hi);
          return e2 >= -3 && e2 <= 20 ? this.toStandardNotation() : this.toSciNotation();
        } }, { key: "toStandardNotation", value: function() {
          var e2 = this.getSpecialNumberString();
          if (null !== e2) return e2;
          var n2 = new Array(1).fill(null), i2 = this.extractSignificantDigits(true, n2), r2 = n2[0] + 1, s2 = i2;
          if ("." === i2.charAt(0)) s2 = "0" + i2;
          else if (r2 < 0) s2 = "0." + t2.stringOfChar("0", -r2) + i2;
          else if (-1 === i2.indexOf(".")) {
            var a2 = r2 - i2.length;
            s2 = i2 + t2.stringOfChar("0", a2) + ".0";
          }
          return this.isNegative() ? "-" + s2 : s2;
        } }, { key: "reciprocal", value: function() {
          var e2, n2, i2, r2, s2 = null, a2 = null, o2 = null, u2 = null;
          e2 = (i2 = 1 / this._hi) - (s2 = (o2 = t2.SPLIT * i2) - (s2 = o2 - i2)), a2 = (u2 = t2.SPLIT * this._hi) - this._hi;
          var l2 = i2 + (o2 = (1 - (r2 = i2 * this._hi) - (u2 = s2 * (a2 = u2 - a2) - r2 + s2 * (n2 = this._hi - a2) + e2 * a2 + e2 * n2) - i2 * this._lo) / this._hi);
          return new t2(l2, i2 - l2 + o2);
        } }, { key: "toSciNotation", value: function() {
          if (this.isZero()) return t2.SCI_NOT_ZERO;
          var e2 = this.getSpecialNumberString();
          if (null !== e2) return e2;
          var n2 = new Array(1).fill(null), i2 = this.extractSignificantDigits(false, n2), r2 = t2.SCI_NOT_EXPONENT_CHAR + n2[0];
          if ("0" === i2.charAt(0)) throw new IllegalStateException("Found leading zero: " + i2);
          var s2 = "";
          i2.length > 1 && (s2 = i2.substring(1));
          var a2 = i2.charAt(0) + "." + s2;
          return this.isNegative() ? "-" + a2 + r2 : a2 + r2;
        } }, { key: "abs", value: function() {
          return this.isNaN() ? t2.NaN : this.isNegative() ? this.negate() : new t2(this);
        } }, { key: "isPositive", value: function() {
          return this._hi > 0 || 0 === this._hi && this._lo > 0;
        } }, { key: "lt", value: function(t3) {
          return this._hi < t3._hi || this._hi === t3._hi && this._lo < t3._lo;
        } }, { key: "add", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return t2.copy(this).selfAdd(e2);
          }
          if ("number" == typeof arguments[0]) {
            var n2 = arguments[0];
            return t2.copy(this).selfAdd(n2);
          }
        } }, { key: "init", value: function() {
          if (1 === arguments.length) {
            if ("number" == typeof arguments[0]) {
              var e2 = arguments[0];
              this._hi = e2, this._lo = 0;
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              this._hi = n2._hi, this._lo = n2._lo;
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            this._hi = i2, this._lo = r2;
          }
        } }, { key: "gt", value: function(t3) {
          return this._hi > t3._hi || this._hi === t3._hi && this._lo > t3._lo;
        } }, { key: "isNegative", value: function() {
          return this._hi < 0 || 0 === this._hi && this._lo < 0;
        } }, { key: "trunc", value: function() {
          return this.isNaN() ? t2.NaN : this.isPositive() ? this.floor() : this.ceil();
        } }, { key: "signum", value: function() {
          return this._hi > 0 ? 1 : this._hi < 0 ? -1 : this._lo > 0 ? 1 : this._lo < 0 ? -1 : 0;
        } }, { key: "interfaces_", get: function() {
          return [E, x, I];
        } }], [{ key: "constructor_", value: function() {
          if (this._hi = 0, this._lo = 0, 0 === arguments.length) this.init(0);
          else if (1 === arguments.length) {
            if ("number" == typeof arguments[0]) {
              var e2 = arguments[0];
              this.init(e2);
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              this.init(n2);
            } else if ("string" == typeof arguments[0]) {
              var i2 = arguments[0];
              t2.constructor_.call(this, t2.parse(i2));
            }
          } else if (2 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1];
            this.init(r2, s2);
          }
        } }, { key: "determinant", value: function() {
          if ("number" == typeof arguments[3] && "number" == typeof arguments[2] && "number" == typeof arguments[0] && "number" == typeof arguments[1]) {
            var e2 = arguments[0], n2 = arguments[1], i2 = arguments[2], r2 = arguments[3];
            return t2.determinant(t2.valueOf(e2), t2.valueOf(n2), t2.valueOf(i2), t2.valueOf(r2));
          }
          if (arguments[3] instanceof t2 && arguments[2] instanceof t2 && arguments[0] instanceof t2 && arguments[1] instanceof t2) {
            var s2 = arguments[1], a2 = arguments[2], o2 = arguments[3];
            return arguments[0].multiply(o2).selfSubtract(s2.multiply(a2));
          }
        } }, { key: "sqr", value: function(e2) {
          return t2.valueOf(e2).selfMultiply(e2);
        } }, { key: "valueOf", value: function() {
          if ("string" == typeof arguments[0]) {
            var e2 = arguments[0];
            return t2.parse(e2);
          }
          if ("number" == typeof arguments[0]) return new t2(arguments[0]);
        } }, { key: "sqrt", value: function(e2) {
          return t2.valueOf(e2).sqrt();
        } }, { key: "parse", value: function(e2) {
          for (var n2 = 0, i2 = e2.length; ot.isWhitespace(e2.charAt(n2)); ) n2++;
          var r2 = false;
          if (n2 < i2) {
            var s2 = e2.charAt(n2);
            "-" !== s2 && "+" !== s2 || (n2++, "-" === s2 && (r2 = true));
          }
          for (var a2 = new t2(), o2 = 0, u2 = 0, l2 = 0, h2 = false; !(n2 >= i2); ) {
            var c2 = e2.charAt(n2);
            if (n2++, ot.isDigit(c2)) {
              var f2 = c2 - "0";
              a2.selfMultiply(t2.TEN), a2.selfAdd(f2), o2++;
            } else {
              if ("." !== c2) {
                if ("e" === c2 || "E" === c2) {
                  var g2 = e2.substring(n2);
                  try {
                    l2 = at.parseInt(g2);
                  } catch (t3) {
                    throw t3 instanceof NumberFormatException ? new NumberFormatException("Invalid exponent " + g2 + " in string " + e2) : t3;
                  }
                  break;
                }
                throw new NumberFormatException("Unexpected character '" + c2 + "' at position " + n2 + " in string " + e2);
              }
              u2 = o2, h2 = true;
            }
          }
          var v2 = a2;
          h2 || (u2 = o2);
          var y2 = o2 - u2 - l2;
          if (0 === y2) v2 = a2;
          else if (y2 > 0) {
            var d2 = t2.TEN.pow(y2);
            v2 = a2.divide(d2);
          } else if (y2 < 0) {
            var _2 = t2.TEN.pow(-y2);
            v2 = a2.multiply(_2);
          }
          return r2 ? v2.negate() : v2;
        } }, { key: "createNaN", value: function() {
          return new t2(A.NaN, A.NaN);
        } }, { key: "copy", value: function(e2) {
          return new t2(e2);
        } }, { key: "magnitude", value: function(t3) {
          var e2 = Math.abs(t3), n2 = Math.log(e2) / Math.log(10), i2 = Math.trunc(Math.floor(n2));
          return 10 * Math.pow(10, i2) <= e2 && (i2 += 1), i2;
        } }, { key: "stringOfChar", value: function(t3, e2) {
          for (var n2 = new st(), i2 = 0; i2 < e2; i2++) n2.append(t3);
          return n2.toString();
        } }]);
      }();
      ut.PI = new ut(3.141592653589793, 12246467991473532e-32), ut.TWO_PI = new ut(6.283185307179586, 24492935982947064e-32), ut.PI_2 = new ut(1.5707963267948966, 6123233995736766e-32), ut.E = new ut(2.718281828459045, 14456468917292502e-32), ut.NaN = new ut(A.NaN, A.NaN), ut.EPS = 123259516440783e-46, ut.SPLIT = 134217729, ut.MAX_PRINT_DIGITS = 32, ut.TEN = ut.valueOf(10), ut.ONE = ut.valueOf(1), ut.SCI_NOT_EXPONENT_CHAR = "E", ut.SCI_NOT_ZERO = "0.0E0";
      var lt = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "orientationIndex", value: function(e2, n2, i2) {
          var r2 = t2.orientationIndexFilter(e2, n2, i2);
          if (r2 <= 1) return r2;
          var s2 = ut.valueOf(n2.x).selfAdd(-e2.x), a2 = ut.valueOf(n2.y).selfAdd(-e2.y), o2 = ut.valueOf(i2.x).selfAdd(-n2.x), u2 = ut.valueOf(i2.y).selfAdd(-n2.y);
          return s2.selfMultiply(u2).selfSubtract(a2.selfMultiply(o2)).signum();
        } }, { key: "signOfDet2x2", value: function() {
          if (arguments[3] instanceof ut && arguments[2] instanceof ut && arguments[0] instanceof ut && arguments[1] instanceof ut) {
            var t3 = arguments[1], e2 = arguments[2], n2 = arguments[3];
            return arguments[0].multiply(n2).selfSubtract(t3.multiply(e2)).signum();
          }
          if ("number" == typeof arguments[3] && "number" == typeof arguments[2] && "number" == typeof arguments[0] && "number" == typeof arguments[1]) {
            var i2 = arguments[0], r2 = arguments[1], s2 = arguments[2], a2 = arguments[3], o2 = ut.valueOf(i2), u2 = ut.valueOf(r2), l2 = ut.valueOf(s2), h2 = ut.valueOf(a2);
            return o2.multiply(h2).selfSubtract(u2.multiply(l2)).signum();
          }
        } }, { key: "intersection", value: function(t3, e2, n2, i2) {
          var r2 = new ut(t3.y).selfSubtract(e2.y), s2 = new ut(e2.x).selfSubtract(t3.x), a2 = new ut(t3.x).selfMultiply(e2.y).selfSubtract(new ut(e2.x).selfMultiply(t3.y)), o2 = new ut(n2.y).selfSubtract(i2.y), u2 = new ut(i2.x).selfSubtract(n2.x), l2 = new ut(n2.x).selfMultiply(i2.y).selfSubtract(new ut(i2.x).selfMultiply(n2.y)), h2 = s2.multiply(l2).selfSubtract(u2.multiply(a2)), c2 = o2.multiply(a2).selfSubtract(r2.multiply(l2)), f2 = r2.multiply(u2).selfSubtract(o2.multiply(s2)), g2 = h2.selfDivide(f2).doubleValue(), v2 = c2.selfDivide(f2).doubleValue();
          return A.isNaN(g2) || A.isInfinite(g2) || A.isNaN(v2) || A.isInfinite(v2) ? null : new X(g2, v2);
        } }, { key: "orientationIndexFilter", value: function(e2, n2, i2) {
          var r2 = null, s2 = (e2.x - i2.x) * (n2.y - i2.y), a2 = (e2.y - i2.y) * (n2.x - i2.x), o2 = s2 - a2;
          if (s2 > 0) {
            if (a2 <= 0) return t2.signum(o2);
            r2 = s2 + a2;
          } else {
            if (!(s2 < 0)) return t2.signum(o2);
            if (a2 >= 0) return t2.signum(o2);
            r2 = -s2 - a2;
          }
          var u2 = t2.DP_SAFE_EPSILON * r2;
          return o2 >= u2 || -o2 >= u2 ? t2.signum(o2) : 2;
        } }, { key: "signum", value: function(t3) {
          return t3 > 0 ? 1 : t3 < 0 ? -1 : 0;
        } }]);
      }();
      lt.DP_SAFE_EPSILON = 1e-15;
      var ht = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "getM", value: function(t2) {
          if (this.hasM()) {
            var e2 = this.getDimension() - this.getMeasures();
            return this.getOrdinate(t2, e2);
          }
          return A.NaN;
        } }, { key: "setOrdinate", value: function(t2, e2, n2) {
        } }, { key: "getZ", value: function(t2) {
          return this.hasZ() ? this.getOrdinate(t2, 2) : A.NaN;
        } }, { key: "size", value: function() {
        } }, { key: "getOrdinate", value: function(t2, e2) {
        } }, { key: "getCoordinate", value: function() {
        } }, { key: "getCoordinateCopy", value: function(t2) {
        } }, { key: "createCoordinate", value: function() {
        } }, { key: "getDimension", value: function() {
        } }, { key: "hasM", value: function() {
          return this.getMeasures() > 0;
        } }, { key: "getX", value: function(t2) {
        } }, { key: "hasZ", value: function() {
          return this.getDimension() - this.getMeasures() > 2;
        } }, { key: "getMeasures", value: function() {
          return 0;
        } }, { key: "expandEnvelope", value: function(t2) {
        } }, { key: "copy", value: function() {
        } }, { key: "getY", value: function(t2) {
        } }, { key: "toCoordinateArray", value: function() {
        } }, { key: "interfaces_", get: function() {
          return [I];
        } }]);
      }();
      ht.X = 0, ht.Y = 1, ht.Z = 2, ht.M = 3;
      var ct = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "index", value: function(t3, e2, n2) {
          return lt.orientationIndex(t3, e2, n2);
        } }, { key: "isCCW", value: function() {
          if (arguments[0] instanceof Array) {
            var e2 = arguments[0], n2 = e2.length - 1;
            if (n2 < 3) throw new m("Ring has fewer than 4 points, so orientation cannot be determined");
            for (var i2 = e2[0], r2 = 0, s2 = 1; s2 <= n2; s2++) {
              var a2 = e2[s2];
              a2.y > i2.y && (i2 = a2, r2 = s2);
            }
            var o2 = r2;
            do {
              (o2 -= 1) < 0 && (o2 = n2);
            } while (e2[o2].equals2D(i2) && o2 !== r2);
            var u2 = r2;
            do {
              u2 = (u2 + 1) % n2;
            } while (e2[u2].equals2D(i2) && u2 !== r2);
            var l2 = e2[o2], h2 = e2[u2];
            if (l2.equals2D(i2) || h2.equals2D(i2) || l2.equals2D(h2)) return false;
            var c2 = t2.index(l2, i2, h2);
            return 0 === c2 ? l2.x > h2.x : c2 > 0;
          }
          if (rt(arguments[0], ht)) {
            var f2 = arguments[0], g2 = f2.size() - 1;
            if (g2 < 3) throw new m("Ring has fewer than 4 points, so orientation cannot be determined");
            for (var v2 = f2.getCoordinate(0), y2 = 0, d2 = 1; d2 <= g2; d2++) {
              var _2 = f2.getCoordinate(d2);
              _2.y > v2.y && (v2 = _2, y2 = d2);
            }
            var p2 = null, k2 = y2;
            do {
              (k2 -= 1) < 0 && (k2 = g2), p2 = f2.getCoordinate(k2);
            } while (p2.equals2D(v2) && k2 !== y2);
            var x2 = null, I2 = y2;
            do {
              I2 = (I2 + 1) % g2, x2 = f2.getCoordinate(I2);
            } while (x2.equals2D(v2) && I2 !== y2);
            if (p2.equals2D(v2) || x2.equals2D(v2) || p2.equals2D(x2)) return false;
            var E2 = t2.index(p2, v2, x2);
            return 0 === E2 ? p2.x > x2.x : E2 > 0;
          }
        } }]);
      }();
      ct.CLOCKWISE = -1, ct.RIGHT = ct.CLOCKWISE, ct.COUNTERCLOCKWISE = 1, ct.LEFT = ct.COUNTERCLOCKWISE, ct.COLLINEAR = 0, ct.STRAIGHT = ct.COLLINEAR;
      var ft = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getCoordinate", value: function() {
          return this._minCoord;
        } }, { key: "getRightmostSide", value: function(t2, e2) {
          var n2 = this.getRightmostSideOfSegment(t2, e2);
          return n2 < 0 && (n2 = this.getRightmostSideOfSegment(t2, e2 - 1)), n2 < 0 && (this._minCoord = null, this.checkForRightmostCoordinate(t2)), n2;
        } }, { key: "findRightmostEdgeAtVertex", value: function() {
          var t2 = this._minDe.getEdge().getCoordinates();
          G.isTrue(this._minIndex > 0 && this._minIndex < t2.length, "rightmost point expected to be interior vertex of edge");
          var e2 = t2[this._minIndex - 1], n2 = t2[this._minIndex + 1], i2 = ct.index(this._minCoord, n2, e2), r2 = false;
          (e2.y < this._minCoord.y && n2.y < this._minCoord.y && i2 === ct.COUNTERCLOCKWISE || e2.y > this._minCoord.y && n2.y > this._minCoord.y && i2 === ct.CLOCKWISE) && (r2 = true), r2 && (this._minIndex = this._minIndex - 1);
        } }, { key: "getRightmostSideOfSegment", value: function(t2, e2) {
          var n2 = t2.getEdge().getCoordinates();
          if (e2 < 0 || e2 + 1 >= n2.length) return -1;
          if (n2[e2].y === n2[e2 + 1].y) return -1;
          var i2 = $.LEFT;
          return n2[e2].y < n2[e2 + 1].y && (i2 = $.RIGHT), i2;
        } }, { key: "getEdge", value: function() {
          return this._orientedDe;
        } }, { key: "checkForRightmostCoordinate", value: function(t2) {
          for (var e2 = t2.getEdge().getCoordinates(), n2 = 0; n2 < e2.length - 1; n2++) (null === this._minCoord || e2[n2].x > this._minCoord.x) && (this._minDe = t2, this._minIndex = n2, this._minCoord = e2[n2]);
        } }, { key: "findRightmostEdgeAtNode", value: function() {
          var t2 = this._minDe.getNode().getEdges();
          this._minDe = t2.getRightmostEdge(), this._minDe.isForward() || (this._minDe = this._minDe.getSym(), this._minIndex = this._minDe.getEdge().getCoordinates().length - 1);
        } }, { key: "findEdge", value: function(t2) {
          for (var e2 = t2.iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            n2.isForward() && this.checkForRightmostCoordinate(n2);
          }
          G.isTrue(0 !== this._minIndex || this._minCoord.equals(this._minDe.getCoordinate()), "inconsistency in rightmost processing"), 0 === this._minIndex ? this.findRightmostEdgeAtNode() : this.findRightmostEdgeAtVertex(), this._orientedDe = this._minDe, this.getRightmostSide(this._minDe, this._minIndex) === $.LEFT && (this._orientedDe = this._minDe.getSym());
        } }], [{ key: "constructor_", value: function() {
          this._minIndex = -1, this._minCoord = null, this._minDe = null, this._orientedDe = null;
        } }]);
      }(), gt = function(t2) {
        function i2(t3, r2) {
          var s2;
          return n(this, i2), (s2 = e(this, i2, [r2 ? t3 + " [ " + r2 + " ]" : t3])).pt = r2 ? new X(r2) : void 0, s2.name = Object.keys({ TopologyException: i2 })[0], s2;
        }
        return l(i2, t2), s(i2, [{ key: "getCoordinate", value: function() {
          return this.pt;
        } }]);
      }(D), vt = function() {
        return s(function t2() {
          n(this, t2), this.array = [];
        }, [{ key: "addLast", value: function(t2) {
          this.array.push(t2);
        } }, { key: "removeFirst", value: function() {
          return this.array.shift();
        } }, { key: "isEmpty", value: function() {
          return 0 === this.array.length;
        } }]);
      }(), yt = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2)).array = [], t3 instanceof Z && r2.addAll(t3), r2;
        }
        return l(i2, t2), s(i2, [{ key: "interfaces_", get: function() {
          return [nt, Z];
        } }, { key: "ensureCapacity", value: function() {
        } }, { key: "add", value: function(t3) {
          return 1 === arguments.length ? this.array.push(t3) : this.array.splice(arguments[0], 0, arguments[1]), true;
        } }, { key: "clear", value: function() {
          this.array = [];
        } }, { key: "addAll", value: function(t3) {
          var e2, n2 = a(t3);
          try {
            for (n2.s(); !(e2 = n2.n()).done; ) {
              var i3 = e2.value;
              this.array.push(i3);
            }
          } catch (t4) {
            n2.e(t4);
          } finally {
            n2.f();
          }
        } }, { key: "set", value: function(t3, e2) {
          var n2 = this.array[t3];
          return this.array[t3] = e2, n2;
        } }, { key: "iterator", value: function() {
          return new dt(this);
        } }, { key: "get", value: function(t3) {
          if (t3 < 0 || t3 >= this.size()) throw new et();
          return this.array[t3];
        } }, { key: "isEmpty", value: function() {
          return 0 === this.array.length;
        } }, { key: "sort", value: function(t3) {
          t3 ? this.array.sort(function(e2, n2) {
            return t3.compare(e2, n2);
          }) : this.array.sort();
        } }, { key: "size", value: function() {
          return this.array.length;
        } }, { key: "toArray", value: function() {
          return this.array.slice();
        } }, { key: "remove", value: function(t3) {
          for (var e2 = 0, n2 = this.array.length; e2 < n2; e2++) if (this.array[e2] === t3) return !!this.array.splice(e2, 1);
          return false;
        } }, { key: Symbol.iterator, value: function() {
          return this.array.values();
        } }]);
      }(nt), dt = function() {
        return s(function t2(e2) {
          n(this, t2), this.arrayList = e2, this.position = 0;
        }, [{ key: "next", value: function() {
          if (this.position === this.arrayList.size()) throw new j();
          return this.arrayList.get(this.position++);
        } }, { key: "hasNext", value: function() {
          return this.position < this.arrayList.size();
        } }, { key: "set", value: function(t2) {
          return this.arrayList.set(this.position - 1, t2);
        } }, { key: "remove", value: function() {
          this.arrayList.remove(this.arrayList.get(this.position));
        } }]);
      }(), _t = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "clearVisitedEdges", value: function() {
          for (var t2 = this._dirEdgeList.iterator(); t2.hasNext(); ) {
            t2.next().setVisited(false);
          }
        } }, { key: "getRightmostCoordinate", value: function() {
          return this._rightMostCoord;
        } }, { key: "computeNodeDepth", value: function(t2) {
          for (var e2 = null, n2 = t2.getEdges().iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            if (i2.isVisited() || i2.getSym().isVisited()) {
              e2 = i2;
              break;
            }
          }
          if (null === e2) throw new gt("unable to find edge to compute depths at " + t2.getCoordinate());
          t2.getEdges().computeDepths(e2);
          for (var r2 = t2.getEdges().iterator(); r2.hasNext(); ) {
            var s2 = r2.next();
            s2.setVisited(true), this.copySymDepths(s2);
          }
        } }, { key: "computeDepth", value: function(t2) {
          this.clearVisitedEdges();
          var e2 = this._finder.getEdge();
          e2.getNode(), e2.getLabel(), e2.setEdgeDepths($.RIGHT, t2), this.copySymDepths(e2), this.computeDepths(e2);
        } }, { key: "create", value: function(t2) {
          this.addReachable(t2), this._finder.findEdge(this._dirEdgeList), this._rightMostCoord = this._finder.getCoordinate();
        } }, { key: "findResultEdges", value: function() {
          for (var t2 = this._dirEdgeList.iterator(); t2.hasNext(); ) {
            var e2 = t2.next();
            e2.getDepth($.RIGHT) >= 1 && e2.getDepth($.LEFT) <= 0 && !e2.isInteriorAreaEdge() && e2.setInResult(true);
          }
        } }, { key: "computeDepths", value: function(t2) {
          var e2 = new J(), n2 = new vt(), i2 = t2.getNode();
          for (n2.addLast(i2), e2.add(i2), t2.setVisited(true); !n2.isEmpty(); ) {
            var r2 = n2.removeFirst();
            e2.add(r2), this.computeNodeDepth(r2);
            for (var s2 = r2.getEdges().iterator(); s2.hasNext(); ) {
              var a2 = s2.next().getSym();
              if (!a2.isVisited()) {
                var o2 = a2.getNode();
                e2.contains(o2) || (n2.addLast(o2), e2.add(o2));
              }
            }
          }
        } }, { key: "compareTo", value: function(t2) {
          var e2 = t2;
          return this._rightMostCoord.x < e2._rightMostCoord.x ? -1 : this._rightMostCoord.x > e2._rightMostCoord.x ? 1 : 0;
        } }, { key: "getEnvelope", value: function() {
          if (null === this._env) {
            for (var t2 = new U(), e2 = this._dirEdgeList.iterator(); e2.hasNext(); ) for (var n2 = e2.next().getEdge().getCoordinates(), i2 = 0; i2 < n2.length - 1; i2++) t2.expandToInclude(n2[i2]);
            this._env = t2;
          }
          return this._env;
        } }, { key: "addReachable", value: function(t2) {
          var e2 = new it();
          for (e2.add(t2); !e2.empty(); ) {
            var n2 = e2.pop();
            this.add(n2, e2);
          }
        } }, { key: "copySymDepths", value: function(t2) {
          var e2 = t2.getSym();
          e2.setDepth($.LEFT, t2.getDepth($.RIGHT)), e2.setDepth($.RIGHT, t2.getDepth($.LEFT));
        } }, { key: "add", value: function(t2, e2) {
          t2.setVisited(true), this._nodes.add(t2);
          for (var n2 = t2.getEdges().iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            this._dirEdgeList.add(i2);
            var r2 = i2.getSym().getNode();
            r2.isVisited() || e2.push(r2);
          }
        } }, { key: "getNodes", value: function() {
          return this._nodes;
        } }, { key: "getDirectedEdges", value: function() {
          return this._dirEdgeList;
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          this._finder = null, this._dirEdgeList = new yt(), this._nodes = new yt(), this._rightMostCoord = null, this._env = null, this._finder = new ft();
        } }]);
      }(), pt = function() {
        return s(function t2() {
          n(this, t2);
        }, null, [{ key: "intersection", value: function(t2, e2, n2, i2) {
          var r2 = t2.x < e2.x ? t2.x : e2.x, s2 = t2.y < e2.y ? t2.y : e2.y, a2 = t2.x > e2.x ? t2.x : e2.x, o2 = t2.y > e2.y ? t2.y : e2.y, u2 = n2.x < i2.x ? n2.x : i2.x, l2 = n2.y < i2.y ? n2.y : i2.y, h2 = n2.x > i2.x ? n2.x : i2.x, c2 = n2.y > i2.y ? n2.y : i2.y, f2 = ((r2 > u2 ? r2 : u2) + (a2 < h2 ? a2 : h2)) / 2, g2 = ((s2 > l2 ? s2 : l2) + (o2 < c2 ? o2 : c2)) / 2, v2 = t2.x - f2, y2 = t2.y - g2, d2 = e2.x - f2, _2 = e2.y - g2, p2 = n2.x - f2, m2 = n2.y - g2, k2 = i2.x - f2, x2 = i2.y - g2, I2 = y2 - _2, E2 = d2 - v2, N2 = v2 * _2 - d2 * y2, T2 = m2 - x2, S2 = k2 - p2, L2 = p2 * x2 - k2 * m2, C2 = I2 * S2 - T2 * E2, R2 = (E2 * L2 - S2 * N2) / C2, w2 = (T2 * N2 - I2 * L2) / C2;
          return A.isNaN(R2) || A.isInfinite(R2) || A.isNaN(w2) || A.isInfinite(w2) ? null : new X(R2 + f2, w2 + g2);
        } }]);
      }(), mt = function() {
        return s(function t2() {
          n(this, t2);
        }, null, [{ key: "arraycopy", value: function(t2, e2, n2, i2, r2) {
          for (var s2 = 0, a2 = e2; a2 < e2 + r2; a2++) n2[i2 + s2] = t2[a2], s2++;
        } }, { key: "getProperty", value: function(t2) {
          return { "line.separator": "\n" }[t2];
        } }]);
      }(), kt = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "log10", value: function(e2) {
          var n2 = Math.log(e2);
          return A.isInfinite(n2) || A.isNaN(n2) ? n2 : n2 / t2.LOG_10;
        } }, { key: "min", value: function(t3, e2, n2, i2) {
          var r2 = t3;
          return e2 < r2 && (r2 = e2), n2 < r2 && (r2 = n2), i2 < r2 && (r2 = i2), r2;
        } }, { key: "clamp", value: function() {
          if ("number" == typeof arguments[2] && "number" == typeof arguments[0] && "number" == typeof arguments[1]) {
            var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
            return t3 < e2 ? e2 : t3 > n2 ? n2 : t3;
          }
          if (Number.isInteger(arguments[2]) && Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
            var i2 = arguments[0], r2 = arguments[1], s2 = arguments[2];
            return i2 < r2 ? r2 : i2 > s2 ? s2 : i2;
          }
        } }, { key: "wrap", value: function(t3, e2) {
          return t3 < 0 ? e2 - -t3 % e2 : t3 % e2;
        } }, { key: "max", value: function() {
          if (3 === arguments.length) {
            var t3 = arguments[1], e2 = arguments[2], n2 = arguments[0];
            return t3 > n2 && (n2 = t3), e2 > n2 && (n2 = e2), n2;
          }
          if (4 === arguments.length) {
            var i2 = arguments[1], r2 = arguments[2], s2 = arguments[3], a2 = arguments[0];
            return i2 > a2 && (a2 = i2), r2 > a2 && (a2 = r2), s2 > a2 && (a2 = s2), a2;
          }
        } }, { key: "average", value: function(t3, e2) {
          return (t3 + e2) / 2;
        } }]);
      }();
      kt.LOG_10 = Math.log(10);
      var xt = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "segmentToSegment", value: function(e2, n2, i2, r2) {
          if (e2.equals(n2)) return t2.pointToSegment(e2, i2, r2);
          if (i2.equals(r2)) return t2.pointToSegment(r2, e2, n2);
          var s2 = false;
          if (U.intersects(e2, n2, i2, r2)) {
            var a2 = (n2.x - e2.x) * (r2.y - i2.y) - (n2.y - e2.y) * (r2.x - i2.x);
            if (0 === a2) s2 = true;
            else {
              var o2 = (e2.y - i2.y) * (r2.x - i2.x) - (e2.x - i2.x) * (r2.y - i2.y), u2 = ((e2.y - i2.y) * (n2.x - e2.x) - (e2.x - i2.x) * (n2.y - e2.y)) / a2, l2 = o2 / a2;
              (l2 < 0 || l2 > 1 || u2 < 0 || u2 > 1) && (s2 = true);
            }
          } else s2 = true;
          return s2 ? kt.min(t2.pointToSegment(e2, i2, r2), t2.pointToSegment(n2, i2, r2), t2.pointToSegment(i2, e2, n2), t2.pointToSegment(r2, e2, n2)) : 0;
        } }, { key: "pointToSegment", value: function(t3, e2, n2) {
          if (e2.x === n2.x && e2.y === n2.y) return t3.distance(e2);
          var i2 = (n2.x - e2.x) * (n2.x - e2.x) + (n2.y - e2.y) * (n2.y - e2.y), r2 = ((t3.x - e2.x) * (n2.x - e2.x) + (t3.y - e2.y) * (n2.y - e2.y)) / i2;
          if (r2 <= 0) return t3.distance(e2);
          if (r2 >= 1) return t3.distance(n2);
          var s2 = ((e2.y - t3.y) * (n2.x - e2.x) - (e2.x - t3.x) * (n2.y - e2.y)) / i2;
          return Math.abs(s2) * Math.sqrt(i2);
        } }, { key: "pointToLinePerpendicular", value: function(t3, e2, n2) {
          var i2 = (n2.x - e2.x) * (n2.x - e2.x) + (n2.y - e2.y) * (n2.y - e2.y), r2 = ((e2.y - t3.y) * (n2.x - e2.x) - (e2.x - t3.x) * (n2.y - e2.y)) / i2;
          return Math.abs(r2) * Math.sqrt(i2);
        } }, { key: "pointToSegmentString", value: function(e2, n2) {
          if (0 === n2.length) throw new m("Line array must contain at least one vertex");
          for (var i2 = e2.distance(n2[0]), r2 = 0; r2 < n2.length - 1; r2++) {
            var s2 = t2.pointToSegment(e2, n2[r2], n2[r2 + 1]);
            s2 < i2 && (i2 = s2);
          }
          return i2;
        } }]);
      }(), It = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "create", value: function() {
          if (1 === arguments.length) arguments[0] instanceof Array || rt(arguments[0], ht);
          else if (2 === arguments.length) ;
          else if (3 === arguments.length) {
            var t2 = arguments[0], e2 = arguments[1];
            return this.create(t2, e2);
          }
        } }]);
      }(), Et = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "filter", value: function(t2) {
        } }]);
      }(), Nt = function() {
        return s(function t2() {
          n(this, t2);
        }, null, [{ key: "ofLine", value: function(t2) {
          var e2 = t2.size();
          if (e2 <= 1) return 0;
          var n2 = 0, i2 = new X();
          t2.getCoordinate(0, i2);
          for (var r2 = i2.x, s2 = i2.y, a2 = 1; a2 < e2; a2++) {
            t2.getCoordinate(a2, i2);
            var o2 = i2.x, u2 = i2.y, l2 = o2 - r2, h2 = u2 - s2;
            n2 += Math.sqrt(l2 * l2 + h2 * h2), r2 = o2, s2 = u2;
          }
          return n2;
        } }]);
      }(), Tt = s(function t2() {
        n(this, t2);
      }), St = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "copyCoord", value: function(t3, e2, n2, i2) {
          for (var r2 = Math.min(t3.getDimension(), n2.getDimension()), s2 = 0; s2 < r2; s2++) n2.setOrdinate(i2, s2, t3.getOrdinate(e2, s2));
        } }, { key: "isRing", value: function(t3) {
          var e2 = t3.size();
          return 0 === e2 || !(e2 <= 3) && (t3.getOrdinate(0, ht.X) === t3.getOrdinate(e2 - 1, ht.X) && t3.getOrdinate(0, ht.Y) === t3.getOrdinate(e2 - 1, ht.Y));
        } }, { key: "scroll", value: function() {
          if (2 === arguments.length) {
            if (rt(arguments[0], ht) && Number.isInteger(arguments[1])) {
              var e2 = arguments[0], n2 = arguments[1];
              t2.scroll(e2, n2, t2.isRing(e2));
            } else if (rt(arguments[0], ht) && arguments[1] instanceof X) {
              var i2 = arguments[0], r2 = arguments[1], s2 = t2.indexOf(r2, i2);
              if (s2 <= 0) return null;
              t2.scroll(i2, s2);
            }
          } else if (3 === arguments.length) {
            var a2 = arguments[0], o2 = arguments[1], u2 = arguments[2];
            if (o2 <= 0) return null;
            for (var l2 = a2.copy(), h2 = u2 ? a2.size() - 1 : a2.size(), c2 = 0; c2 < h2; c2++) for (var f2 = 0; f2 < a2.getDimension(); f2++) a2.setOrdinate(c2, f2, l2.getOrdinate((o2 + c2) % h2, f2));
            if (u2) for (var g2 = 0; g2 < a2.getDimension(); g2++) a2.setOrdinate(h2, g2, a2.getOrdinate(0, g2));
          }
        } }, { key: "isEqual", value: function(t3, e2) {
          var n2 = t3.size();
          if (n2 !== e2.size()) return false;
          for (var i2 = Math.min(t3.getDimension(), e2.getDimension()), r2 = 0; r2 < n2; r2++) for (var s2 = 0; s2 < i2; s2++) {
            var a2 = t3.getOrdinate(r2, s2), o2 = e2.getOrdinate(r2, s2);
            if (t3.getOrdinate(r2, s2) !== e2.getOrdinate(r2, s2) && (!A.isNaN(a2) || !A.isNaN(o2))) return false;
          }
          return true;
        } }, { key: "minCoordinateIndex", value: function() {
          if (1 === arguments.length) {
            var e2 = arguments[0];
            return t2.minCoordinateIndex(e2, 0, e2.size() - 1);
          }
          if (3 === arguments.length) {
            for (var n2 = arguments[0], i2 = arguments[2], r2 = -1, s2 = null, a2 = arguments[1]; a2 <= i2; a2++) {
              var o2 = n2.getCoordinate(a2);
              (null === s2 || s2.compareTo(o2) > 0) && (s2 = o2, r2 = a2);
            }
            return r2;
          }
        } }, { key: "extend", value: function(e2, n2, i2) {
          var r2 = e2.create(i2, n2.getDimension()), s2 = n2.size();
          if (t2.copy(n2, 0, r2, 0, s2), s2 > 0) for (var a2 = s2; a2 < i2; a2++) t2.copy(n2, s2 - 1, r2, a2, 1);
          return r2;
        } }, { key: "reverse", value: function(e2) {
          for (var n2 = e2.size() - 1, i2 = Math.trunc(n2 / 2), r2 = 0; r2 <= i2; r2++) t2.swap(e2, r2, n2 - r2);
        } }, { key: "swap", value: function(t3, e2, n2) {
          if (e2 === n2) return null;
          for (var i2 = 0; i2 < t3.getDimension(); i2++) {
            var r2 = t3.getOrdinate(e2, i2);
            t3.setOrdinate(e2, i2, t3.getOrdinate(n2, i2)), t3.setOrdinate(n2, i2, r2);
          }
        } }, { key: "copy", value: function(e2, n2, i2, r2, s2) {
          for (var a2 = 0; a2 < s2; a2++) t2.copyCoord(e2, n2 + a2, i2, r2 + a2);
        } }, { key: "ensureValidRing", value: function(e2, n2) {
          var i2 = n2.size();
          return 0 === i2 ? n2 : i2 <= 3 ? t2.createClosedRing(e2, n2, 4) : n2.getOrdinate(0, ht.X) === n2.getOrdinate(i2 - 1, ht.X) && n2.getOrdinate(0, ht.Y) === n2.getOrdinate(i2 - 1, ht.Y) ? n2 : t2.createClosedRing(e2, n2, i2 + 1);
        } }, { key: "indexOf", value: function(t3, e2) {
          for (var n2 = 0; n2 < e2.size(); n2++) if (t3.x === e2.getOrdinate(n2, ht.X) && t3.y === e2.getOrdinate(n2, ht.Y)) return n2;
          return -1;
        } }, { key: "createClosedRing", value: function(e2, n2, i2) {
          var r2 = e2.create(i2, n2.getDimension()), s2 = n2.size();
          t2.copy(n2, 0, r2, 0, s2);
          for (var a2 = s2; a2 < i2; a2++) t2.copy(n2, 0, r2, a2, 1);
          return r2;
        } }, { key: "minCoordinate", value: function(t3) {
          for (var e2 = null, n2 = 0; n2 < t3.size(); n2++) {
            var i2 = t3.getCoordinate(n2);
            (null === e2 || e2.compareTo(i2) > 0) && (e2 = i2);
          }
          return e2;
        } }]);
      }(), Lt = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "toDimensionSymbol", value: function(e2) {
          switch (e2) {
            case t2.FALSE:
              return t2.SYM_FALSE;
            case t2.TRUE:
              return t2.SYM_TRUE;
            case t2.DONTCARE:
              return t2.SYM_DONTCARE;
            case t2.P:
              return t2.SYM_P;
            case t2.L:
              return t2.SYM_L;
            case t2.A:
              return t2.SYM_A;
          }
          throw new m("Unknown dimension value: " + e2);
        } }, { key: "toDimensionValue", value: function(e2) {
          switch (ot.toUpperCase(e2)) {
            case t2.SYM_FALSE:
              return t2.FALSE;
            case t2.SYM_TRUE:
              return t2.TRUE;
            case t2.SYM_DONTCARE:
              return t2.DONTCARE;
            case t2.SYM_P:
              return t2.P;
            case t2.SYM_L:
              return t2.L;
            case t2.SYM_A:
              return t2.A;
          }
          throw new m("Unknown dimension symbol: " + e2);
        } }]);
      }();
      Lt.P = 0, Lt.L = 1, Lt.A = 2, Lt.FALSE = -1, Lt.TRUE = -2, Lt.DONTCARE = -3, Lt.SYM_FALSE = "F", Lt.SYM_TRUE = "T", Lt.SYM_DONTCARE = "*", Lt.SYM_P = "0", Lt.SYM_L = "1", Lt.SYM_A = "2";
      var Ct = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "filter", value: function(t2) {
        } }]);
      }(), Rt = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "filter", value: function(t2, e2) {
        } }, { key: "isDone", value: function() {
        } }, { key: "isGeometryChanged", value: function() {
        } }]);
      }(), wt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "computeEnvelopeInternal", value: function() {
          return this.isEmpty() ? new U() : this._points.expandEnvelope(new U());
        } }, { key: "isRing", value: function() {
          return this.isClosed() && this.isSimple();
        } }, { key: "getCoordinates", value: function() {
          return this._points.toCoordinateArray();
        } }, { key: "copyInternal", value: function() {
          return new i2(this._points.copy(), this._factory);
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            if (!this.isEquivalentClass(t3)) return false;
            var n2 = t3;
            if (this._points.size() !== n2._points.size()) return false;
            for (var r2 = 0; r2 < this._points.size(); r2++) if (!this.equal(this._points.getCoordinate(r2), n2._points.getCoordinate(r2), e2)) return false;
            return true;
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "normalize", value: function() {
          for (var t3 = 0; t3 < Math.trunc(this._points.size() / 2); t3++) {
            var e2 = this._points.size() - 1 - t3;
            if (!this._points.getCoordinate(t3).equals(this._points.getCoordinate(e2))) {
              if (this._points.getCoordinate(t3).compareTo(this._points.getCoordinate(e2)) > 0) {
                var n2 = this._points.copy();
                St.reverse(n2), this._points = n2;
              }
              return null;
            }
          }
        } }, { key: "getCoordinate", value: function() {
          return this.isEmpty() ? null : this._points.getCoordinate(0);
        } }, { key: "getBoundaryDimension", value: function() {
          return this.isClosed() ? Lt.FALSE : 0;
        } }, { key: "isClosed", value: function() {
          return !this.isEmpty() && this.getCoordinateN(0).equals2D(this.getCoordinateN(this.getNumPoints() - 1));
        } }, { key: "reverseInternal", value: function() {
          var t3 = this._points.copy();
          return St.reverse(t3), this.getFactory().createLineString(t3);
        } }, { key: "getEndPoint", value: function() {
          return this.isEmpty() ? null : this.getPointN(this.getNumPoints() - 1);
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_LINESTRING;
        } }, { key: "getDimension", value: function() {
          return 1;
        } }, { key: "getLength", value: function() {
          return Nt.ofLine(this._points);
        } }, { key: "getNumPoints", value: function() {
          return this._points.size();
        } }, { key: "compareToSameClass", value: function() {
          if (1 === arguments.length) {
            for (var t3 = arguments[0], e2 = 0, n2 = 0; e2 < this._points.size() && n2 < t3._points.size(); ) {
              var i3 = this._points.getCoordinate(e2).compareTo(t3._points.getCoordinate(n2));
              if (0 !== i3) return i3;
              e2++, n2++;
            }
            return e2 < this._points.size() ? 1 : n2 < t3._points.size() ? -1 : 0;
          }
          if (2 === arguments.length) {
            var r2 = arguments[0];
            return arguments[1].compare(this._points, r2._points);
          }
        } }, { key: "apply", value: function() {
          if (rt(arguments[0], Et)) for (var t3 = arguments[0], e2 = 0; e2 < this._points.size(); e2++) t3.filter(this._points.getCoordinate(e2));
          else if (rt(arguments[0], Rt)) {
            var n2 = arguments[0];
            if (0 === this._points.size()) return null;
            for (var i3 = 0; i3 < this._points.size() && (n2.filter(this._points, i3), !n2.isDone()); i3++) ;
            n2.isGeometryChanged() && this.geometryChanged();
          } else if (rt(arguments[0], Ct)) {
            arguments[0].filter(this);
          } else if (rt(arguments[0], k)) {
            arguments[0].filter(this);
          }
        } }, { key: "getBoundary", value: function() {
          throw new W();
        } }, { key: "isEquivalentClass", value: function(t3) {
          return t3 instanceof i2;
        } }, { key: "getCoordinateN", value: function(t3) {
          return this._points.getCoordinate(t3);
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_LINESTRING;
        } }, { key: "getCoordinateSequence", value: function() {
          return this._points;
        } }, { key: "isEmpty", value: function() {
          return 0 === this._points.size();
        } }, { key: "init", value: function(t3) {
          if (null === t3 && (t3 = this.getFactory().getCoordinateSequenceFactory().create([])), 1 === t3.size()) throw new m("Invalid number of points in LineString (found " + t3.size() + " - must be 0 or >= 2)");
          this._points = t3;
        } }, { key: "isCoordinate", value: function(t3) {
          for (var e2 = 0; e2 < this._points.size(); e2++) if (this._points.getCoordinate(e2).equals(t3)) return true;
          return false;
        } }, { key: "getStartPoint", value: function() {
          return this.isEmpty() ? null : this.getPointN(0);
        } }, { key: "getPointN", value: function(t3) {
          return this.getFactory().createPoint(this._points.getCoordinate(t3));
        } }, { key: "interfaces_", get: function() {
          return [Tt];
        } }], [{ key: "constructor_", value: function() {
          if (this._points = null, 0 === arguments.length) ;
          else if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            V.constructor_.call(this, e2), this.init(t3);
          }
        } }]);
      }(V), Ot = s(function t2() {
        n(this, t2);
      }), bt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "computeEnvelopeInternal", value: function() {
          if (this.isEmpty()) return new U();
          var t3 = new U();
          return t3.expandToInclude(this._coordinates.getX(0), this._coordinates.getY(0)), t3;
        } }, { key: "getCoordinates", value: function() {
          return this.isEmpty() ? [] : [this.getCoordinate()];
        } }, { key: "copyInternal", value: function() {
          return new i2(this._coordinates.copy(), this._factory);
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            return !!this.isEquivalentClass(t3) && (!(!this.isEmpty() || !t3.isEmpty()) || this.isEmpty() === t3.isEmpty() && this.equal(t3.getCoordinate(), this.getCoordinate(), e2));
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "normalize", value: function() {
        } }, { key: "getCoordinate", value: function() {
          return 0 !== this._coordinates.size() ? this._coordinates.getCoordinate(0) : null;
        } }, { key: "getBoundaryDimension", value: function() {
          return Lt.FALSE;
        } }, { key: "reverseInternal", value: function() {
          return this.getFactory().createPoint(this._coordinates.copy());
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_POINT;
        } }, { key: "getDimension", value: function() {
          return 0;
        } }, { key: "getNumPoints", value: function() {
          return this.isEmpty() ? 0 : 1;
        } }, { key: "getX", value: function() {
          if (null === this.getCoordinate()) throw new IllegalStateException("getX called on empty Point");
          return this.getCoordinate().x;
        } }, { key: "compareToSameClass", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return this.getCoordinate().compareTo(t3.getCoordinate());
          }
          if (2 === arguments.length) {
            var e2 = arguments[0];
            return arguments[1].compare(this._coordinates, e2._coordinates);
          }
        } }, { key: "apply", value: function() {
          if (rt(arguments[0], Et)) {
            var t3 = arguments[0];
            if (this.isEmpty()) return null;
            t3.filter(this.getCoordinate());
          } else if (rt(arguments[0], Rt)) {
            var e2 = arguments[0];
            if (this.isEmpty()) return null;
            e2.filter(this._coordinates, 0), e2.isGeometryChanged() && this.geometryChanged();
          } else if (rt(arguments[0], Ct)) {
            arguments[0].filter(this);
          } else if (rt(arguments[0], k)) {
            arguments[0].filter(this);
          }
        } }, { key: "getBoundary", value: function() {
          return this.getFactory().createGeometryCollection();
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_POINT;
        } }, { key: "getCoordinateSequence", value: function() {
          return this._coordinates;
        } }, { key: "getY", value: function() {
          if (null === this.getCoordinate()) throw new IllegalStateException("getY called on empty Point");
          return this.getCoordinate().y;
        } }, { key: "isEmpty", value: function() {
          return 0 === this._coordinates.size();
        } }, { key: "init", value: function(t3) {
          null === t3 && (t3 = this.getFactory().getCoordinateSequenceFactory().create([])), G.isTrue(t3.size() <= 1), this._coordinates = t3;
        } }, { key: "isSimple", value: function() {
          return true;
        } }, { key: "interfaces_", get: function() {
          return [Ot];
        } }], [{ key: "constructor_", value: function() {
          this._coordinates = null;
          var t3 = arguments[0], e2 = arguments[1];
          V.constructor_.call(this, e2), this.init(t3);
        } }]);
      }(V), Mt = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "ofRing", value: function() {
          if (arguments[0] instanceof Array) {
            var e2 = arguments[0];
            return Math.abs(t2.ofRingSigned(e2));
          }
          if (rt(arguments[0], ht)) {
            var n2 = arguments[0];
            return Math.abs(t2.ofRingSigned(n2));
          }
        } }, { key: "ofRingSigned", value: function() {
          if (arguments[0] instanceof Array) {
            var t3 = arguments[0];
            if (t3.length < 3) return 0;
            for (var e2 = 0, n2 = t3[0].x, i2 = 1; i2 < t3.length - 1; i2++) {
              var r2 = t3[i2].x - n2, s2 = t3[i2 + 1].y;
              e2 += r2 * (t3[i2 - 1].y - s2);
            }
            return e2 / 2;
          }
          if (rt(arguments[0], ht)) {
            var a2 = arguments[0], o2 = a2.size();
            if (o2 < 3) return 0;
            var u2 = new X(), l2 = new X(), h2 = new X();
            a2.getCoordinate(0, l2), a2.getCoordinate(1, h2);
            var c2 = l2.x;
            h2.x -= c2;
            for (var f2 = 0, g2 = 1; g2 < o2 - 1; g2++) u2.y = l2.y, l2.x = h2.x, l2.y = h2.y, a2.getCoordinate(g2 + 1, h2), h2.x -= c2, f2 += l2.x * (u2.y - h2.y);
            return f2 / 2;
          }
        } }]);
      }(), At = function() {
        return s(function t2() {
          n(this, t2);
        }, null, [{ key: "sort", value: function() {
          var t2 = arguments, e2 = arguments[0];
          if (1 === arguments.length) e2.sort(function(t3, e3) {
            return t3.compareTo(e3);
          });
          else if (2 === arguments.length) e2.sort(function(e3, n3) {
            return t2[1].compare(e3, n3);
          });
          else if (3 === arguments.length) {
            var n2 = e2.slice(arguments[1], arguments[2]);
            n2.sort();
            var i2 = e2.slice(0, arguments[1]).concat(n2, e2.slice(arguments[2], e2.length));
            e2.splice(0, e2.length);
            var r2, s2 = a(i2);
            try {
              for (s2.s(); !(r2 = s2.n()).done; ) {
                var o2 = r2.value;
                e2.push(o2);
              }
            } catch (t3) {
              s2.e(t3);
            } finally {
              s2.f();
            }
          } else if (4 === arguments.length) {
            var u2 = e2.slice(arguments[1], arguments[2]);
            u2.sort(function(e3, n3) {
              return t2[3].compare(e3, n3);
            });
            var l2 = e2.slice(0, arguments[1]).concat(u2, e2.slice(arguments[2], e2.length));
            e2.splice(0, e2.length);
            var h2, c2 = a(l2);
            try {
              for (c2.s(); !(h2 = c2.n()).done; ) {
                var f2 = h2.value;
                e2.push(f2);
              }
            } catch (t3) {
              c2.e(t3);
            } finally {
              c2.f();
            }
          }
        } }, { key: "asList", value: function(t2) {
          var e2, n2 = new yt(), i2 = a(t2);
          try {
            for (i2.s(); !(e2 = i2.n()).done; ) {
              var r2 = e2.value;
              n2.add(r2);
            }
          } catch (t3) {
            i2.e(t3);
          } finally {
            i2.f();
          }
          return n2;
        } }, { key: "copyOf", value: function(t2, e2) {
          return t2.slice(0, e2);
        } }]);
      }(), Pt = s(function t2() {
        n(this, t2);
      }), Dt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "computeEnvelopeInternal", value: function() {
          return this._shell.getEnvelopeInternal();
        } }, { key: "getCoordinates", value: function() {
          if (this.isEmpty()) return [];
          for (var t3 = new Array(this.getNumPoints()).fill(null), e2 = -1, n2 = this._shell.getCoordinates(), i3 = 0; i3 < n2.length; i3++) t3[++e2] = n2[i3];
          for (var r2 = 0; r2 < this._holes.length; r2++) for (var s2 = this._holes[r2].getCoordinates(), a2 = 0; a2 < s2.length; a2++) t3[++e2] = s2[a2];
          return t3;
        } }, { key: "getArea", value: function() {
          var t3 = 0;
          t3 += Mt.ofRing(this._shell.getCoordinateSequence());
          for (var e2 = 0; e2 < this._holes.length; e2++) t3 -= Mt.ofRing(this._holes[e2].getCoordinateSequence());
          return t3;
        } }, { key: "copyInternal", value: function() {
          for (var t3 = this._shell.copy(), e2 = new Array(this._holes.length).fill(null), n2 = 0; n2 < this._holes.length; n2++) e2[n2] = this._holes[n2].copy();
          return new i2(t3, e2, this._factory);
        } }, { key: "isRectangle", value: function() {
          if (0 !== this.getNumInteriorRing()) return false;
          if (null === this._shell) return false;
          if (5 !== this._shell.getNumPoints()) return false;
          for (var t3 = this._shell.getCoordinateSequence(), e2 = this.getEnvelopeInternal(), n2 = 0; n2 < 5; n2++) {
            var i3 = t3.getX(n2);
            if (i3 !== e2.getMinX() && i3 !== e2.getMaxX()) return false;
            var r2 = t3.getY(n2);
            if (r2 !== e2.getMinY() && r2 !== e2.getMaxY()) return false;
          }
          for (var s2 = t3.getX(0), a2 = t3.getY(0), o2 = 1; o2 <= 4; o2++) {
            var u2 = t3.getX(o2), l2 = t3.getY(o2);
            if (u2 !== s2 === (l2 !== a2)) return false;
            s2 = u2, a2 = l2;
          }
          return true;
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            if (!this.isEquivalentClass(t3)) return false;
            var n2 = t3, r2 = this._shell, s2 = n2._shell;
            if (!r2.equalsExact(s2, e2)) return false;
            if (this._holes.length !== n2._holes.length) return false;
            for (var a2 = 0; a2 < this._holes.length; a2++) if (!this._holes[a2].equalsExact(n2._holes[a2], e2)) return false;
            return true;
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "normalize", value: function() {
          if (0 === arguments.length) {
            this._shell = this.normalized(this._shell, true);
            for (var t3 = 0; t3 < this._holes.length; t3++) this._holes[t3] = this.normalized(this._holes[t3], false);
            At.sort(this._holes);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            if (e2.isEmpty()) return null;
            var i3 = e2.getCoordinateSequence(), r2 = St.minCoordinateIndex(i3, 0, i3.size() - 2);
            St.scroll(i3, r2, true), ct.isCCW(i3) === n2 && St.reverse(i3);
          }
        } }, { key: "getCoordinate", value: function() {
          return this._shell.getCoordinate();
        } }, { key: "getNumInteriorRing", value: function() {
          return this._holes.length;
        } }, { key: "getBoundaryDimension", value: function() {
          return 1;
        } }, { key: "reverseInternal", value: function() {
          for (var t3 = this.getExteriorRing().reverse(), e2 = new Array(this.getNumInteriorRing()).fill(null), n2 = 0; n2 < e2.length; n2++) e2[n2] = this.getInteriorRingN(n2).reverse();
          return this.getFactory().createPolygon(t3, e2);
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_POLYGON;
        } }, { key: "getDimension", value: function() {
          return 2;
        } }, { key: "getLength", value: function() {
          var t3 = 0;
          t3 += this._shell.getLength();
          for (var e2 = 0; e2 < this._holes.length; e2++) t3 += this._holes[e2].getLength();
          return t3;
        } }, { key: "getNumPoints", value: function() {
          for (var t3 = this._shell.getNumPoints(), e2 = 0; e2 < this._holes.length; e2++) t3 += this._holes[e2].getNumPoints();
          return t3;
        } }, { key: "convexHull", value: function() {
          return this.getExteriorRing().convexHull();
        } }, { key: "normalized", value: function(t3, e2) {
          var n2 = t3.copy();
          return this.normalize(n2, e2), n2;
        } }, { key: "compareToSameClass", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0], e2 = this._shell, n2 = t3._shell;
            return e2.compareToSameClass(n2);
          }
          if (2 === arguments.length) {
            var i3 = arguments[1], r2 = arguments[0], s2 = this._shell, a2 = r2._shell, o2 = s2.compareToSameClass(a2, i3);
            if (0 !== o2) return o2;
            for (var u2 = this.getNumInteriorRing(), l2 = r2.getNumInteriorRing(), h2 = 0; h2 < u2 && h2 < l2; ) {
              var c2 = this.getInteriorRingN(h2), f2 = r2.getInteriorRingN(h2), g2 = c2.compareToSameClass(f2, i3);
              if (0 !== g2) return g2;
              h2++;
            }
            return h2 < u2 ? 1 : h2 < l2 ? -1 : 0;
          }
        } }, { key: "apply", value: function() {
          if (rt(arguments[0], Et)) {
            var t3 = arguments[0];
            this._shell.apply(t3);
            for (var e2 = 0; e2 < this._holes.length; e2++) this._holes[e2].apply(t3);
          } else if (rt(arguments[0], Rt)) {
            var n2 = arguments[0];
            if (this._shell.apply(n2), !n2.isDone()) for (var i3 = 0; i3 < this._holes.length && (this._holes[i3].apply(n2), !n2.isDone()); i3++) ;
            n2.isGeometryChanged() && this.geometryChanged();
          } else if (rt(arguments[0], Ct)) {
            arguments[0].filter(this);
          } else if (rt(arguments[0], k)) {
            var r2 = arguments[0];
            r2.filter(this), this._shell.apply(r2);
            for (var s2 = 0; s2 < this._holes.length; s2++) this._holes[s2].apply(r2);
          }
        } }, { key: "getBoundary", value: function() {
          if (this.isEmpty()) return this.getFactory().createMultiLineString();
          var t3 = new Array(this._holes.length + 1).fill(null);
          t3[0] = this._shell;
          for (var e2 = 0; e2 < this._holes.length; e2++) t3[e2 + 1] = this._holes[e2];
          return t3.length <= 1 ? this.getFactory().createLinearRing(t3[0].getCoordinateSequence()) : this.getFactory().createMultiLineString(t3);
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_POLYGON;
        } }, { key: "getExteriorRing", value: function() {
          return this._shell;
        } }, { key: "isEmpty", value: function() {
          return this._shell.isEmpty();
        } }, { key: "getInteriorRingN", value: function(t3) {
          return this._holes[t3];
        } }, { key: "interfaces_", get: function() {
          return [Pt];
        } }], [{ key: "constructor_", value: function() {
          this._shell = null, this._holes = null;
          var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          if (V.constructor_.call(this, n2), null === t3 && (t3 = this.getFactory().createLinearRing()), null === e2 && (e2 = []), V.hasNullElements(e2)) throw new m("holes must not contain null elements");
          if (t3.isEmpty() && V.hasNonEmptyElements(e2)) throw new m("shell is empty but holes are not");
          this._shell = t3, this._holes = e2;
        } }]);
      }(V), Ft = function(t2) {
        function i2() {
          return n(this, i2), e(this, i2, arguments);
        }
        return l(i2, t2), s(i2);
      }(K), Gt = function(t2) {
        function i2(t3) {
          var r2;
          return n(this, i2), (r2 = e(this, i2)).array = [], t3 instanceof Z && r2.addAll(t3), r2;
        }
        return l(i2, t2), s(i2, [{ key: "contains", value: function(t3) {
          var e2, n2 = a(this.array);
          try {
            for (n2.s(); !(e2 = n2.n()).done; ) {
              if (0 === e2.value.compareTo(t3)) return true;
            }
          } catch (t4) {
            n2.e(t4);
          } finally {
            n2.f();
          }
          return false;
        } }, { key: "add", value: function(t3) {
          if (this.contains(t3)) return false;
          for (var e2 = 0, n2 = this.array.length; e2 < n2; e2++) {
            if (1 === this.array[e2].compareTo(t3)) return !!this.array.splice(e2, 0, t3);
          }
          return this.array.push(t3), true;
        } }, { key: "addAll", value: function(t3) {
          var e2, n2 = a(t3);
          try {
            for (n2.s(); !(e2 = n2.n()).done; ) {
              var i3 = e2.value;
              this.add(i3);
            }
          } catch (t4) {
            n2.e(t4);
          } finally {
            n2.f();
          }
          return true;
        } }, { key: "remove", value: function() {
          throw new W();
        } }, { key: "size", value: function() {
          return this.array.length;
        } }, { key: "isEmpty", value: function() {
          return 0 === this.array.length;
        } }, { key: "toArray", value: function() {
          return this.array.slice();
        } }, { key: "iterator", value: function() {
          return new qt(this.array);
        } }]);
      }(Ft), qt = function() {
        return s(function t2(e2) {
          n(this, t2), this.array = e2, this.position = 0;
        }, [{ key: "next", value: function() {
          if (this.position === this.array.length) throw new j();
          return this.array[this.position++];
        } }, { key: "hasNext", value: function() {
          return this.position < this.array.length;
        } }, { key: "remove", value: function() {
          throw new W();
        } }]);
      }(), Yt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "computeEnvelopeInternal", value: function() {
          for (var t3 = new U(), e2 = 0; e2 < this._geometries.length; e2++) t3.expandToInclude(this._geometries[e2].getEnvelopeInternal());
          return t3;
        } }, { key: "getGeometryN", value: function(t3) {
          return this._geometries[t3];
        } }, { key: "getCoordinates", value: function() {
          for (var t3 = new Array(this.getNumPoints()).fill(null), e2 = -1, n2 = 0; n2 < this._geometries.length; n2++) for (var i3 = this._geometries[n2].getCoordinates(), r2 = 0; r2 < i3.length; r2++) t3[++e2] = i3[r2];
          return t3;
        } }, { key: "getArea", value: function() {
          for (var t3 = 0, e2 = 0; e2 < this._geometries.length; e2++) t3 += this._geometries[e2].getArea();
          return t3;
        } }, { key: "copyInternal", value: function() {
          for (var t3 = new Array(this._geometries.length).fill(null), e2 = 0; e2 < t3.length; e2++) t3[e2] = this._geometries[e2].copy();
          return new i2(t3, this._factory);
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            if (!this.isEquivalentClass(t3)) return false;
            var n2 = t3;
            if (this._geometries.length !== n2._geometries.length) return false;
            for (var r2 = 0; r2 < this._geometries.length; r2++) if (!this._geometries[r2].equalsExact(n2._geometries[r2], e2)) return false;
            return true;
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "normalize", value: function() {
          for (var t3 = 0; t3 < this._geometries.length; t3++) this._geometries[t3].normalize();
          At.sort(this._geometries);
        } }, { key: "getCoordinate", value: function() {
          return this.isEmpty() ? null : this._geometries[0].getCoordinate();
        } }, { key: "getBoundaryDimension", value: function() {
          for (var t3 = Lt.FALSE, e2 = 0; e2 < this._geometries.length; e2++) t3 = Math.max(t3, this._geometries[e2].getBoundaryDimension());
          return t3;
        } }, { key: "reverseInternal", value: function() {
          for (var t3 = this._geometries.length, e2 = new yt(t3), n2 = 0; n2 < t3; n2++) e2.add(this._geometries[n2].reverse());
          return this.getFactory().buildGeometry(e2);
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_GEOMETRYCOLLECTION;
        } }, { key: "getDimension", value: function() {
          for (var t3 = Lt.FALSE, e2 = 0; e2 < this._geometries.length; e2++) t3 = Math.max(t3, this._geometries[e2].getDimension());
          return t3;
        } }, { key: "getLength", value: function() {
          for (var t3 = 0, e2 = 0; e2 < this._geometries.length; e2++) t3 += this._geometries[e2].getLength();
          return t3;
        } }, { key: "getNumPoints", value: function() {
          for (var t3 = 0, e2 = 0; e2 < this._geometries.length; e2++) t3 += this._geometries[e2].getNumPoints();
          return t3;
        } }, { key: "getNumGeometries", value: function() {
          return this._geometries.length;
        } }, { key: "compareToSameClass", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0], e2 = new Gt(At.asList(this._geometries)), n2 = new Gt(At.asList(t3._geometries));
            return this.compare(e2, n2);
          }
          if (2 === arguments.length) {
            for (var i3 = arguments[1], r2 = arguments[0], s2 = this.getNumGeometries(), a2 = r2.getNumGeometries(), o2 = 0; o2 < s2 && o2 < a2; ) {
              var u2 = this.getGeometryN(o2), l2 = r2.getGeometryN(o2), h2 = u2.compareToSameClass(l2, i3);
              if (0 !== h2) return h2;
              o2++;
            }
            return o2 < s2 ? 1 : o2 < a2 ? -1 : 0;
          }
        } }, { key: "apply", value: function() {
          if (rt(arguments[0], Et)) for (var t3 = arguments[0], e2 = 0; e2 < this._geometries.length; e2++) this._geometries[e2].apply(t3);
          else if (rt(arguments[0], Rt)) {
            var n2 = arguments[0];
            if (0 === this._geometries.length) return null;
            for (var i3 = 0; i3 < this._geometries.length && (this._geometries[i3].apply(n2), !n2.isDone()); i3++) ;
            n2.isGeometryChanged() && this.geometryChanged();
          } else if (rt(arguments[0], Ct)) {
            var r2 = arguments[0];
            r2.filter(this);
            for (var s2 = 0; s2 < this._geometries.length; s2++) this._geometries[s2].apply(r2);
          } else if (rt(arguments[0], k)) {
            var a2 = arguments[0];
            a2.filter(this);
            for (var o2 = 0; o2 < this._geometries.length; o2++) this._geometries[o2].apply(a2);
          }
        } }, { key: "getBoundary", value: function() {
          return V.checkNotGeometryCollection(this), G.shouldNeverReachHere(), null;
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_GEOMETRYCOLLECTION;
        } }, { key: "isEmpty", value: function() {
          for (var t3 = 0; t3 < this._geometries.length; t3++) if (!this._geometries[t3].isEmpty()) return false;
          return true;
        } }], [{ key: "constructor_", value: function() {
          if (this._geometries = null, 0 === arguments.length) ;
          else if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            if (V.constructor_.call(this, e2), null === t3 && (t3 = []), V.hasNullElements(t3)) throw new m("geometries must not contain null elements");
            this._geometries = t3;
          }
        } }]);
      }(V), zt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "copyInternal", value: function() {
          for (var t3 = new Array(this._geometries.length).fill(null), e2 = 0; e2 < t3.length; e2++) t3[e2] = this._geometries[e2].copy();
          return new i2(t3, this._factory);
        } }, { key: "isValid", value: function() {
          return true;
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            return !!this.isEquivalentClass(t3) && f(i2, "equalsExact", this, 1).call(this, t3, e2);
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "getCoordinate", value: function() {
          if (1 === arguments.length && Number.isInteger(arguments[0])) {
            var t3 = arguments[0];
            return this._geometries[t3].getCoordinate();
          }
          return f(i2, "getCoordinate", this, 1).apply(this, arguments);
        } }, { key: "getBoundaryDimension", value: function() {
          return Lt.FALSE;
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_MULTIPOINT;
        } }, { key: "getDimension", value: function() {
          return 0;
        } }, { key: "getBoundary", value: function() {
          return this.getFactory().createGeometryCollection();
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_MULTIPOINT;
        } }, { key: "interfaces_", get: function() {
          return [Ot];
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0], e2 = arguments[1];
          Yt.constructor_.call(this, t3, e2);
        } }]);
      }(Yt), Xt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "copyInternal", value: function() {
          return new i2(this._points.copy(), this._factory);
        } }, { key: "getBoundaryDimension", value: function() {
          return Lt.FALSE;
        } }, { key: "isClosed", value: function() {
          return !!this.isEmpty() || f(i2, "isClosed", this, 1).call(this);
        } }, { key: "reverseInternal", value: function() {
          var t3 = this._points.copy();
          return St.reverse(t3), this.getFactory().createLinearRing(t3);
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_LINEARRING;
        } }, { key: "validateConstruction", value: function() {
          if (!this.isEmpty() && !f(i2, "isClosed", this, 1).call(this)) throw new m("Points of LinearRing do not form a closed linestring");
          if (this.getCoordinateSequence().size() >= 1 && this.getCoordinateSequence().size() < i2.MINIMUM_VALID_SIZE) throw new m("Invalid number of points in LinearRing (found " + this.getCoordinateSequence().size() + " - must be 0 or >= 4)");
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_LINEARRING;
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0], e2 = arguments[1];
          wt.constructor_.call(this, t3, e2), this.validateConstruction();
        } }]);
      }(wt);
      Xt.MINIMUM_VALID_SIZE = 4;
      var Bt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "setOrdinate", value: function(t3, e2) {
          switch (t3) {
            case i2.X:
              this.x = e2;
              break;
            case i2.Y:
              this.y = e2;
              break;
            default:
              throw new m("Invalid ordinate index: " + t3);
          }
        } }, { key: "getZ", value: function() {
          return X.NULL_ORDINATE;
        } }, { key: "getOrdinate", value: function(t3) {
          switch (t3) {
            case i2.X:
              return this.x;
            case i2.Y:
              return this.y;
          }
          throw new m("Invalid ordinate index: " + t3);
        } }, { key: "setZ", value: function(t3) {
          throw new m("CoordinateXY dimension 2 does not support z-ordinate");
        } }, { key: "copy", value: function() {
          return new i2(this);
        } }, { key: "toString", value: function() {
          return "(" + this.x + ", " + this.y + ")";
        } }, { key: "setCoordinate", value: function(t3) {
          this.x = t3.x, this.y = t3.y, this.z = t3.getZ();
        } }], [{ key: "constructor_", value: function() {
          if (0 === arguments.length) X.constructor_.call(this);
          else if (1 === arguments.length) {
            if (arguments[0] instanceof i2) {
              var t3 = arguments[0];
              X.constructor_.call(this, t3.x, t3.y);
            } else if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              X.constructor_.call(this, e2.x, e2.y);
            }
          } else if (2 === arguments.length) {
            var n2 = arguments[0], r2 = arguments[1];
            X.constructor_.call(this, n2, r2, X.NULL_ORDINATE);
          }
        } }]);
      }(X);
      Bt.X = 0, Bt.Y = 1, Bt.Z = -1, Bt.M = -1;
      var Ut = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "getM", value: function() {
          return this._m;
        } }, { key: "setOrdinate", value: function(t3, e2) {
          switch (t3) {
            case i2.X:
              this.x = e2;
              break;
            case i2.Y:
              this.y = e2;
              break;
            case i2.M:
              this._m = e2;
              break;
            default:
              throw new m("Invalid ordinate index: " + t3);
          }
        } }, { key: "setM", value: function(t3) {
          this._m = t3;
        } }, { key: "getZ", value: function() {
          return X.NULL_ORDINATE;
        } }, { key: "getOrdinate", value: function(t3) {
          switch (t3) {
            case i2.X:
              return this.x;
            case i2.Y:
              return this.y;
            case i2.M:
              return this._m;
          }
          throw new m("Invalid ordinate index: " + t3);
        } }, { key: "setZ", value: function(t3) {
          throw new m("CoordinateXY dimension 2 does not support z-ordinate");
        } }, { key: "copy", value: function() {
          return new i2(this);
        } }, { key: "toString", value: function() {
          return "(" + this.x + ", " + this.y + " m=" + this.getM() + ")";
        } }, { key: "setCoordinate", value: function(t3) {
          this.x = t3.x, this.y = t3.y, this.z = t3.getZ(), this._m = t3.getM();
        } }], [{ key: "constructor_", value: function() {
          if (this._m = null, 0 === arguments.length) X.constructor_.call(this), this._m = 0;
          else if (1 === arguments.length) {
            if (arguments[0] instanceof i2) {
              var t3 = arguments[0];
              X.constructor_.call(this, t3.x, t3.y), this._m = t3._m;
            } else if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              X.constructor_.call(this, e2.x, e2.y), this._m = this.getM();
            }
          } else if (3 === arguments.length) {
            var n2 = arguments[0], r2 = arguments[1], s2 = arguments[2];
            X.constructor_.call(this, n2, r2, X.NULL_ORDINATE), this._m = s2;
          }
        } }]);
      }(X);
      Ut.X = 0, Ut.Y = 1, Ut.Z = -1, Ut.M = 2;
      var Vt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "getM", value: function() {
          return this._m;
        } }, { key: "setOrdinate", value: function(t3, e2) {
          switch (t3) {
            case X.X:
              this.x = e2;
              break;
            case X.Y:
              this.y = e2;
              break;
            case X.Z:
              this.z = e2;
              break;
            case X.M:
              this._m = e2;
              break;
            default:
              throw new m("Invalid ordinate index: " + t3);
          }
        } }, { key: "setM", value: function(t3) {
          this._m = t3;
        } }, { key: "getOrdinate", value: function(t3) {
          switch (t3) {
            case X.X:
              return this.x;
            case X.Y:
              return this.y;
            case X.Z:
              return this.getZ();
            case X.M:
              return this.getM();
          }
          throw new m("Invalid ordinate index: " + t3);
        } }, { key: "copy", value: function() {
          return new i2(this);
        } }, { key: "toString", value: function() {
          return "(" + this.x + ", " + this.y + ", " + this.getZ() + " m=" + this.getM() + ")";
        } }, { key: "setCoordinate", value: function(t3) {
          this.x = t3.x, this.y = t3.y, this.z = t3.getZ(), this._m = t3.getM();
        } }], [{ key: "constructor_", value: function() {
          if (this._m = null, 0 === arguments.length) X.constructor_.call(this), this._m = 0;
          else if (1 === arguments.length) {
            if (arguments[0] instanceof i2) {
              var t3 = arguments[0];
              X.constructor_.call(this, t3), this._m = t3._m;
            } else if (arguments[0] instanceof X) {
              var e2 = arguments[0];
              X.constructor_.call(this, e2), this._m = this.getM();
            }
          } else if (4 === arguments.length) {
            var n2 = arguments[0], r2 = arguments[1], s2 = arguments[2], a2 = arguments[3];
            X.constructor_.call(this, n2, r2, s2), this._m = a2;
          }
        } }]);
      }(X), Ht = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "measures", value: function(t3) {
          return t3 instanceof Bt ? 0 : t3 instanceof Ut || t3 instanceof Vt ? 1 : 0;
        } }, { key: "dimension", value: function(t3) {
          return t3 instanceof Bt ? 2 : t3 instanceof Ut ? 3 : t3 instanceof Vt ? 4 : 3;
        } }, { key: "create", value: function() {
          if (1 === arguments.length) {
            var e2 = arguments[0];
            return t2.create(e2, 0);
          }
          if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1];
            return 2 === n2 ? new Bt() : 3 === n2 && 0 === i2 ? new X() : 3 === n2 && 1 === i2 ? new Ut() : 4 === n2 && 1 === i2 ? new Vt() : new X();
          }
        } }]);
      }(), Zt = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "getCoordinate", value: function(t3) {
          return this.get(t3);
        } }, { key: "addAll", value: function() {
          if (2 === arguments.length && "boolean" == typeof arguments[1] && rt(arguments[0], Z)) {
            for (var t3 = arguments[1], e2 = false, n2 = arguments[0].iterator(); n2.hasNext(); ) this.add(n2.next(), t3), e2 = true;
            return e2;
          }
          return f(i2, "addAll", this, 1).apply(this, arguments);
        } }, { key: "clone", value: function() {
          for (var t3 = f(i2, "clone", this, 1).call(this), e2 = 0; e2 < this.size(); e2++) t3.add(e2, this.get(e2).clone());
          return t3;
        } }, { key: "toCoordinateArray", value: function() {
          if (0 === arguments.length) return this.toArray(i2.coordArrayType);
          if (1 === arguments.length) {
            if (arguments[0]) return this.toArray(i2.coordArrayType);
            for (var t3 = this.size(), e2 = new Array(t3).fill(null), n2 = 0; n2 < t3; n2++) e2[n2] = this.get(t3 - n2 - 1);
            return e2;
          }
        } }, { key: "add", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return f(i2, "add", this, 1).call(this, t3);
          }
          if (2 === arguments.length) {
            if (arguments[0] instanceof Array && "boolean" == typeof arguments[1]) {
              var e2 = arguments[0], n2 = arguments[1];
              return this.add(e2, n2, true), true;
            }
            if (arguments[0] instanceof X && "boolean" == typeof arguments[1]) {
              var r2 = arguments[0];
              if (!arguments[1] && this.size() >= 1) {
                if (this.get(this.size() - 1).equals2D(r2)) return null;
              }
              f(i2, "add", this, 1).call(this, r2);
            } else if (arguments[0] instanceof Object && "boolean" == typeof arguments[1]) {
              var s2 = arguments[0], a2 = arguments[1];
              return this.add(s2, a2), true;
            }
          } else if (3 === arguments.length) {
            if ("boolean" == typeof arguments[2] && arguments[0] instanceof Array && "boolean" == typeof arguments[1]) {
              var o2 = arguments[0], u2 = arguments[1];
              if (arguments[2]) for (var l2 = 0; l2 < o2.length; l2++) this.add(o2[l2], u2);
              else for (var h2 = o2.length - 1; h2 >= 0; h2--) this.add(o2[h2], u2);
              return true;
            }
            if ("boolean" == typeof arguments[2] && Number.isInteger(arguments[0]) && arguments[1] instanceof X) {
              var c2 = arguments[0], g2 = arguments[1];
              if (!arguments[2]) {
                var v2 = this.size();
                if (v2 > 0) {
                  if (c2 > 0) {
                    if (this.get(c2 - 1).equals2D(g2)) return null;
                  }
                  if (c2 < v2) {
                    if (this.get(c2).equals2D(g2)) return null;
                  }
                }
              }
              f(i2, "add", this, 1).call(this, c2, g2);
            }
          } else if (4 === arguments.length) {
            var y2 = arguments[0], d2 = arguments[1], _2 = arguments[2], p2 = arguments[3], m2 = 1;
            _2 > p2 && (m2 = -1);
            for (var k2 = _2; k2 !== p2; k2 += m2) this.add(y2[k2], d2);
            return true;
          }
        } }, { key: "closeRing", value: function() {
          if (this.size() > 0) {
            var t3 = this.get(0).copy();
            this.add(t3, false);
          }
        } }], [{ key: "constructor_", value: function() {
          if (0 === arguments.length) ;
          else if (1 === arguments.length) {
            var t3 = arguments[0];
            this.ensureCapacity(t3.length), this.add(t3, true);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            this.ensureCapacity(e2.length), this.add(e2, n2);
          }
        } }]);
      }(yt);
      Zt.coordArrayType = new Array(0).fill(null);
      var jt = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "isRing", value: function(t3) {
          return !(t3.length < 4) && !!t3[0].equals2D(t3[t3.length - 1]);
        } }, { key: "ptNotInList", value: function(e2, n2) {
          for (var i2 = 0; i2 < e2.length; i2++) {
            var r2 = e2[i2];
            if (t2.indexOf(r2, n2) < 0) return r2;
          }
          return null;
        } }, { key: "scroll", value: function(e2, n2) {
          var i2 = t2.indexOf(n2, e2);
          if (i2 < 0) return null;
          var r2 = new Array(e2.length).fill(null);
          mt.arraycopy(e2, i2, r2, 0, e2.length - i2), mt.arraycopy(e2, 0, r2, e2.length - i2, i2), mt.arraycopy(r2, 0, e2, 0, e2.length);
        } }, { key: "equals", value: function() {
          if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            if (t3 === e2) return true;
            if (null === t3 || null === e2) return false;
            if (t3.length !== e2.length) return false;
            for (var n2 = 0; n2 < t3.length; n2++) if (!t3[n2].equals(e2[n2])) return false;
            return true;
          }
          if (3 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1], s2 = arguments[2];
            if (i2 === r2) return true;
            if (null === i2 || null === r2) return false;
            if (i2.length !== r2.length) return false;
            for (var a2 = 0; a2 < i2.length; a2++) if (0 !== s2.compare(i2[a2], r2[a2])) return false;
            return true;
          }
        } }, { key: "intersection", value: function(t3, e2) {
          for (var n2 = new Zt(), i2 = 0; i2 < t3.length; i2++) e2.intersects(t3[i2]) && n2.add(t3[i2], true);
          return n2.toCoordinateArray();
        } }, { key: "measures", value: function(t3) {
          if (null === t3 || 0 === t3.length) return 0;
          var e2, n2 = 0, i2 = a(t3);
          try {
            for (i2.s(); !(e2 = i2.n()).done; ) {
              var r2 = e2.value;
              n2 = Math.max(n2, Ht.measures(r2));
            }
          } catch (t4) {
            i2.e(t4);
          } finally {
            i2.f();
          }
          return n2;
        } }, { key: "hasRepeatedPoints", value: function(t3) {
          for (var e2 = 1; e2 < t3.length; e2++) if (t3[e2 - 1].equals(t3[e2])) return true;
          return false;
        } }, { key: "removeRepeatedPoints", value: function(e2) {
          return t2.hasRepeatedPoints(e2) ? new Zt(e2, false).toCoordinateArray() : e2;
        } }, { key: "reverse", value: function(t3) {
          for (var e2 = t3.length - 1, n2 = Math.trunc(e2 / 2), i2 = 0; i2 <= n2; i2++) {
            var r2 = t3[i2];
            t3[i2] = t3[e2 - i2], t3[e2 - i2] = r2;
          }
        } }, { key: "removeNull", value: function(t3) {
          for (var e2 = 0, n2 = 0; n2 < t3.length; n2++) null !== t3[n2] && e2++;
          var i2 = new Array(e2).fill(null);
          if (0 === e2) return i2;
          for (var r2 = 0, s2 = 0; s2 < t3.length; s2++) null !== t3[s2] && (i2[r2++] = t3[s2]);
          return i2;
        } }, { key: "copyDeep", value: function() {
          if (1 === arguments.length) {
            for (var t3 = arguments[0], e2 = new Array(t3.length).fill(null), n2 = 0; n2 < t3.length; n2++) e2[n2] = t3[n2].copy();
            return e2;
          }
          if (5 === arguments.length) for (var i2 = arguments[0], r2 = arguments[1], s2 = arguments[2], a2 = arguments[3], o2 = arguments[4], u2 = 0; u2 < o2; u2++) s2[a2 + u2] = i2[r2 + u2].copy();
        } }, { key: "isEqualReversed", value: function(t3, e2) {
          for (var n2 = 0; n2 < t3.length; n2++) {
            var i2 = t3[n2], r2 = e2[t3.length - n2 - 1];
            if (0 !== i2.compareTo(r2)) return false;
          }
          return true;
        } }, { key: "envelope", value: function(t3) {
          for (var e2 = new U(), n2 = 0; n2 < t3.length; n2++) e2.expandToInclude(t3[n2]);
          return e2;
        } }, { key: "toCoordinateArray", value: function(e2) {
          return e2.toArray(t2.coordArrayType);
        } }, { key: "dimension", value: function(t3) {
          if (null === t3 || 0 === t3.length) return 3;
          var e2, n2 = 0, i2 = a(t3);
          try {
            for (i2.s(); !(e2 = i2.n()).done; ) {
              var r2 = e2.value;
              n2 = Math.max(n2, Ht.dimension(r2));
            }
          } catch (t4) {
            i2.e(t4);
          } finally {
            i2.f();
          }
          return n2;
        } }, { key: "atLeastNCoordinatesOrNothing", value: function(t3, e2) {
          return e2.length >= t3 ? e2 : [];
        } }, { key: "indexOf", value: function(t3, e2) {
          for (var n2 = 0; n2 < e2.length; n2++) if (t3.equals(e2[n2])) return n2;
          return -1;
        } }, { key: "increasingDirection", value: function(t3) {
          for (var e2 = 0; e2 < Math.trunc(t3.length / 2); e2++) {
            var n2 = t3.length - 1 - e2, i2 = t3[e2].compareTo(t3[n2]);
            if (0 !== i2) return i2;
          }
          return 1;
        } }, { key: "compare", value: function(t3, e2) {
          for (var n2 = 0; n2 < t3.length && n2 < e2.length; ) {
            var i2 = t3[n2].compareTo(e2[n2]);
            if (0 !== i2) return i2;
            n2++;
          }
          return n2 < e2.length ? -1 : n2 < t3.length ? 1 : 0;
        } }, { key: "minCoordinate", value: function(t3) {
          for (var e2 = null, n2 = 0; n2 < t3.length; n2++) (null === e2 || e2.compareTo(t3[n2]) > 0) && (e2 = t3[n2]);
          return e2;
        } }, { key: "extract", value: function(t3, e2, n2) {
          e2 = kt.clamp(e2, 0, t3.length);
          var i2 = (n2 = kt.clamp(n2, -1, t3.length)) - e2 + 1;
          n2 < 0 && (i2 = 0), e2 >= t3.length && (i2 = 0), n2 < e2 && (i2 = 0);
          var r2 = new Array(i2).fill(null);
          if (0 === i2) return r2;
          for (var s2 = 0, a2 = e2; a2 <= n2; a2++) r2[s2++] = t3[a2];
          return r2;
        } }]);
      }(), Wt = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "compare", value: function(t2, e2) {
          var n2 = t2, i2 = e2;
          return jt.compare(n2, i2);
        } }, { key: "interfaces_", get: function() {
          return [P];
        } }]);
      }(), Kt = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "compare", value: function(t2, e2) {
          var n2 = t2, i2 = e2;
          if (n2.length < i2.length) return -1;
          if (n2.length > i2.length) return 1;
          if (0 === n2.length) return 0;
          var r2 = jt.compare(n2, i2);
          return jt.isEqualReversed(n2, i2) ? 0 : r2;
        } }, { key: "OLDcompare", value: function(t2, e2) {
          var n2 = t2, i2 = e2;
          if (n2.length < i2.length) return -1;
          if (n2.length > i2.length) return 1;
          if (0 === n2.length) return 0;
          for (var r2 = jt.increasingDirection(n2), s2 = jt.increasingDirection(i2), a2 = r2 > 0 ? 0 : n2.length - 1, o2 = s2 > 0 ? 0 : n2.length - 1, u2 = 0; u2 < n2.length; u2++) {
            var l2 = n2[a2].compareTo(i2[o2]);
            if (0 !== l2) return l2;
            a2 += r2, o2 += s2;
          }
          return 0;
        } }, { key: "interfaces_", get: function() {
          return [P];
        } }]);
      }();
      jt.ForwardComparator = Wt, jt.BidirectionalComparator = Kt, jt.coordArrayType = new Array(0).fill(null);
      var Jt = function() {
        return s(function t2(e2) {
          n(this, t2), this.str = e2;
        }, [{ key: "append", value: function(t2) {
          this.str += t2;
        } }, { key: "setCharAt", value: function(t2, e2) {
          this.str = this.str.substr(0, t2) + e2 + this.str.substr(t2 + 1);
        } }, { key: "toString", value: function() {
          return this.str;
        } }]);
      }(), Qt = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getM", value: function(t3) {
          return this.hasM() ? this._coordinates[t3].getM() : A.NaN;
        } }, { key: "setOrdinate", value: function(t3, e2, n2) {
          switch (e2) {
            case ht.X:
              this._coordinates[t3].x = n2;
              break;
            case ht.Y:
              this._coordinates[t3].y = n2;
              break;
            default:
              this._coordinates[t3].setOrdinate(e2, n2);
          }
        } }, { key: "getZ", value: function(t3) {
          return this.hasZ() ? this._coordinates[t3].getZ() : A.NaN;
        } }, { key: "size", value: function() {
          return this._coordinates.length;
        } }, { key: "getOrdinate", value: function(t3, e2) {
          switch (e2) {
            case ht.X:
              return this._coordinates[t3].x;
            case ht.Y:
              return this._coordinates[t3].y;
            default:
              return this._coordinates[t3].getOrdinate(e2);
          }
        } }, { key: "getCoordinate", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return this._coordinates[t3];
          }
          if (2 === arguments.length) {
            var e2 = arguments[0];
            arguments[1].setCoordinate(this._coordinates[e2]);
          }
        } }, { key: "getCoordinateCopy", value: function(t3) {
          var e2 = this.createCoordinate();
          return e2.setCoordinate(this._coordinates[t3]), e2;
        } }, { key: "createCoordinate", value: function() {
          return Ht.create(this.getDimension(), this.getMeasures());
        } }, { key: "getDimension", value: function() {
          return this._dimension;
        } }, { key: "getX", value: function(t3) {
          return this._coordinates[t3].x;
        } }, { key: "getMeasures", value: function() {
          return this._measures;
        } }, { key: "expandEnvelope", value: function(t3) {
          for (var e2 = 0; e2 < this._coordinates.length; e2++) t3.expandToInclude(this._coordinates[e2]);
          return t3;
        } }, { key: "copy", value: function() {
          for (var e2 = new Array(this.size()).fill(null), n2 = 0; n2 < this._coordinates.length; n2++) {
            var i2 = this.createCoordinate();
            i2.setCoordinate(this._coordinates[n2]), e2[n2] = i2;
          }
          return new t2(e2, this._dimension, this._measures);
        } }, { key: "toString", value: function() {
          if (this._coordinates.length > 0) {
            var t3 = new Jt(17 * this._coordinates.length);
            t3.append("("), t3.append(this._coordinates[0]);
            for (var e2 = 1; e2 < this._coordinates.length; e2++) t3.append(", "), t3.append(this._coordinates[e2]);
            return t3.append(")"), t3.toString();
          }
          return "()";
        } }, { key: "getY", value: function(t3) {
          return this._coordinates[t3].y;
        } }, { key: "toCoordinateArray", value: function() {
          return this._coordinates;
        } }, { key: "interfaces_", get: function() {
          return [ht, E];
        } }], [{ key: "constructor_", value: function() {
          if (this._dimension = 3, this._measures = 0, this._coordinates = null, 1 === arguments.length) {
            if (arguments[0] instanceof Array) {
              var e2 = arguments[0];
              t2.constructor_.call(this, e2, jt.dimension(e2), jt.measures(e2));
            } else if (Number.isInteger(arguments[0])) {
              var n2 = arguments[0];
              this._coordinates = new Array(n2).fill(null);
              for (var i2 = 0; i2 < n2; i2++) this._coordinates[i2] = new X();
            } else if (rt(arguments[0], ht)) {
              var r2 = arguments[0];
              if (null === r2) return this._coordinates = new Array(0).fill(null), null;
              this._dimension = r2.getDimension(), this._measures = r2.getMeasures(), this._coordinates = new Array(r2.size()).fill(null);
              for (var s2 = 0; s2 < this._coordinates.length; s2++) this._coordinates[s2] = r2.getCoordinateCopy(s2);
            }
          } else if (2 === arguments.length) {
            if (arguments[0] instanceof Array && Number.isInteger(arguments[1])) {
              var a2 = arguments[0], o2 = arguments[1];
              t2.constructor_.call(this, a2, o2, jt.measures(a2));
            } else if (Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
              var u2 = arguments[0], l2 = arguments[1];
              this._coordinates = new Array(u2).fill(null), this._dimension = l2;
              for (var h2 = 0; h2 < u2; h2++) this._coordinates[h2] = Ht.create(l2);
            }
          } else if (3 === arguments.length) {
            if (Number.isInteger(arguments[2]) && arguments[0] instanceof Array && Number.isInteger(arguments[1])) {
              var c2 = arguments[0], f2 = arguments[1], g2 = arguments[2];
              this._dimension = f2, this._measures = g2, this._coordinates = null === c2 ? new Array(0).fill(null) : c2;
            } else if (Number.isInteger(arguments[2]) && Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
              var v2 = arguments[0], y2 = arguments[1], d2 = arguments[2];
              this._coordinates = new Array(v2).fill(null), this._dimension = y2, this._measures = d2;
              for (var _2 = 0; _2 < v2; _2++) this._coordinates[_2] = this.createCoordinate();
            }
          }
        } }]);
      }(), $t = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, [{ key: "readResolve", value: function() {
          return t2.instance();
        } }, { key: "create", value: function() {
          if (1 === arguments.length) {
            if (arguments[0] instanceof Array) return new Qt(arguments[0]);
            if (rt(arguments[0], ht)) return new Qt(arguments[0]);
          } else {
            if (2 === arguments.length) {
              var t3 = arguments[1];
              return t3 > 3 && (t3 = 3), t3 < 2 && (t3 = 2), new Qt(arguments[0], t3);
            }
            if (3 === arguments.length) {
              var e2 = arguments[2], n2 = arguments[1] - e2;
              return e2 > 1 && (e2 = 1), n2 > 3 && (n2 = 3), n2 < 2 && (n2 = 2), new Qt(arguments[0], n2 + e2, e2);
            }
          }
        } }, { key: "interfaces_", get: function() {
          return [It, E];
        } }], [{ key: "instance", value: function() {
          return t2.instanceObject;
        } }]);
      }();
      $t.instanceObject = new $t();
      var te = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "copyInternal", value: function() {
          for (var t3 = new Array(this._geometries.length).fill(null), e2 = 0; e2 < t3.length; e2++) t3[e2] = this._geometries[e2].copy();
          return new i2(t3, this._factory);
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            return !!this.isEquivalentClass(t3) && f(i2, "equalsExact", this, 1).call(this, t3, e2);
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "getBoundaryDimension", value: function() {
          return 1;
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_MULTIPOLYGON;
        } }, { key: "getDimension", value: function() {
          return 2;
        } }, { key: "getBoundary", value: function() {
          if (this.isEmpty()) return this.getFactory().createMultiLineString();
          for (var t3 = new yt(), e2 = 0; e2 < this._geometries.length; e2++) for (var n2 = this._geometries[e2].getBoundary(), i3 = 0; i3 < n2.getNumGeometries(); i3++) t3.add(n2.getGeometryN(i3));
          var r2 = new Array(t3.size()).fill(null);
          return this.getFactory().createMultiLineString(t3.toArray(r2));
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_MULTIPOLYGON;
        } }, { key: "interfaces_", get: function() {
          return [Pt];
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0], e2 = arguments[1];
          Yt.constructor_.call(this, t3, e2);
        } }]);
      }(Yt), ee = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "get", value: function() {
        } }, { key: "put", value: function() {
        } }, { key: "size", value: function() {
        } }, { key: "values", value: function() {
        } }, { key: "entrySet", value: function() {
        } }]);
      }(), ne = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), (t3 = e(this, i2)).map = /* @__PURE__ */ new Map(), t3;
        }
        return l(i2, t2), s(i2, [{ key: "get", value: function(t3) {
          return this.map.get(t3) || null;
        } }, { key: "put", value: function(t3, e2) {
          return this.map.set(t3, e2), e2;
        } }, { key: "values", value: function() {
          for (var t3 = new yt(), e2 = this.map.values(), n2 = e2.next(); !n2.done; ) t3.add(n2.value), n2 = e2.next();
          return t3;
        } }, { key: "entrySet", value: function() {
          var t3 = new J();
          return this.map.entries().forEach(function(e2) {
            return t3.add(e2);
          }), t3;
        } }, { key: "size", value: function() {
          return this.map.size();
        } }]);
      }(ee), ie = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "equals", value: function(e2) {
          if (!(e2 instanceof t2)) return false;
          var n2 = e2;
          return this._modelType === n2._modelType && this._scale === n2._scale;
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3, n2 = this.getMaximumSignificantDigits(), i2 = e2.getMaximumSignificantDigits();
          return at.compare(n2, i2);
        } }, { key: "getScale", value: function() {
          return this._scale;
        } }, { key: "isFloating", value: function() {
          return this._modelType === t2.FLOATING || this._modelType === t2.FLOATING_SINGLE;
        } }, { key: "getType", value: function() {
          return this._modelType;
        } }, { key: "toString", value: function() {
          var e2 = "UNKNOWN";
          return this._modelType === t2.FLOATING ? e2 = "Floating" : this._modelType === t2.FLOATING_SINGLE ? e2 = "Floating-Single" : this._modelType === t2.FIXED && (e2 = "Fixed (Scale=" + this.getScale() + ")"), e2;
        } }, { key: "makePrecise", value: function() {
          if ("number" == typeof arguments[0]) {
            var e2 = arguments[0];
            return A.isNaN(e2) || this._modelType === t2.FLOATING_SINGLE ? e2 : this._modelType === t2.FIXED ? Math.round(e2 * this._scale) / this._scale : e2;
          }
          if (arguments[0] instanceof X) {
            var n2 = arguments[0];
            if (this._modelType === t2.FLOATING) return null;
            n2.x = this.makePrecise(n2.x), n2.y = this.makePrecise(n2.y);
          }
        } }, { key: "getMaximumSignificantDigits", value: function() {
          var e2 = 16;
          return this._modelType === t2.FLOATING ? e2 = 16 : this._modelType === t2.FLOATING_SINGLE ? e2 = 6 : this._modelType === t2.FIXED && (e2 = 1 + Math.trunc(Math.ceil(Math.log(this.getScale()) / Math.log(10)))), e2;
        } }, { key: "setScale", value: function(t3) {
          this._scale = Math.abs(t3);
        } }, { key: "interfaces_", get: function() {
          return [E, x];
        } }], [{ key: "constructor_", value: function() {
          if (this._modelType = null, this._scale = null, 0 === arguments.length) this._modelType = t2.FLOATING;
          else if (1 === arguments.length) {
            if (arguments[0] instanceof re) {
              var e2 = arguments[0];
              this._modelType = e2, e2 === t2.FIXED && this.setScale(1);
            } else if ("number" == typeof arguments[0]) {
              var n2 = arguments[0];
              this._modelType = t2.FIXED, this.setScale(n2);
            } else if (arguments[0] instanceof t2) {
              var i2 = arguments[0];
              this._modelType = i2._modelType, this._scale = i2._scale;
            }
          }
        } }, { key: "mostPrecise", value: function(t3, e2) {
          return t3.compareTo(e2) >= 0 ? t3 : e2;
        } }]);
      }(), re = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "readResolve", value: function() {
          return t2.nameToTypeMap.get(this._name);
        } }, { key: "toString", value: function() {
          return this._name;
        } }, { key: "interfaces_", get: function() {
          return [E];
        } }], [{ key: "constructor_", value: function() {
          this._name = null;
          var e2 = arguments[0];
          this._name = e2, t2.nameToTypeMap.put(e2, this);
        } }]);
      }();
      re.nameToTypeMap = new ne(), ie.Type = re, ie.FIXED = new re("FIXED"), ie.FLOATING = new re("FLOATING"), ie.FLOATING_SINGLE = new re("FLOATING SINGLE"), ie.maximumPreciseValue = 9007199254740992;
      var se = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "copyInternal", value: function() {
          for (var t3 = new Array(this._geometries.length).fill(null), e2 = 0; e2 < t3.length; e2++) t3[e2] = this._geometries[e2].copy();
          return new i2(t3, this._factory);
        } }, { key: "equalsExact", value: function() {
          if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof V) {
            var t3 = arguments[0], e2 = arguments[1];
            return !!this.isEquivalentClass(t3) && f(i2, "equalsExact", this, 1).call(this, t3, e2);
          }
          return f(i2, "equalsExact", this, 1).apply(this, arguments);
        } }, { key: "getBoundaryDimension", value: function() {
          return this.isClosed() ? Lt.FALSE : 0;
        } }, { key: "isClosed", value: function() {
          if (this.isEmpty()) return false;
          for (var t3 = 0; t3 < this._geometries.length; t3++) if (!this._geometries[t3].isClosed()) return false;
          return true;
        } }, { key: "getTypeCode", value: function() {
          return V.TYPECODE_MULTILINESTRING;
        } }, { key: "getDimension", value: function() {
          return 1;
        } }, { key: "getBoundary", value: function() {
          throw new W();
        } }, { key: "getGeometryType", value: function() {
          return V.TYPENAME_MULTILINESTRING;
        } }, { key: "interfaces_", get: function() {
          return [Tt];
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0], e2 = arguments[1];
          Yt.constructor_.call(this, t3, e2);
        } }]);
      }(Yt), ae = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "createEmpty", value: function(t3) {
          switch (t3) {
            case -1:
              return this.createGeometryCollection();
            case 0:
              return this.createPoint();
            case 1:
              return this.createLineString();
            case 2:
              return this.createPolygon();
            default:
              throw new m("Invalid dimension: " + t3);
          }
        } }, { key: "toGeometry", value: function(t3) {
          return t3.isNull() ? this.createPoint() : t3.getMinX() === t3.getMaxX() && t3.getMinY() === t3.getMaxY() ? this.createPoint(new X(t3.getMinX(), t3.getMinY())) : t3.getMinX() === t3.getMaxX() || t3.getMinY() === t3.getMaxY() ? this.createLineString([new X(t3.getMinX(), t3.getMinY()), new X(t3.getMaxX(), t3.getMaxY())]) : this.createPolygon(this.createLinearRing([new X(t3.getMinX(), t3.getMinY()), new X(t3.getMinX(), t3.getMaxY()), new X(t3.getMaxX(), t3.getMaxY()), new X(t3.getMaxX(), t3.getMinY()), new X(t3.getMinX(), t3.getMinY())]), null);
        } }, { key: "createLineString", value: function() {
          if (0 === arguments.length) return this.createLineString(this.getCoordinateSequenceFactory().create([]));
          if (1 === arguments.length) {
            if (arguments[0] instanceof Array) {
              var t3 = arguments[0];
              return this.createLineString(null !== t3 ? this.getCoordinateSequenceFactory().create(t3) : null);
            }
            if (rt(arguments[0], ht)) return new wt(arguments[0], this);
          }
        } }, { key: "createMultiLineString", value: function() {
          return 0 === arguments.length ? new se(null, this) : 1 === arguments.length ? new se(arguments[0], this) : void 0;
        } }, { key: "buildGeometry", value: function(e2) {
          for (var n2 = null, i2 = false, r2 = false, s2 = e2.iterator(); s2.hasNext(); ) {
            var a2 = s2.next(), o2 = a2.getTypeCode();
            null === n2 && (n2 = o2), o2 !== n2 && (i2 = true), a2 instanceof Yt && (r2 = true);
          }
          if (null === n2) return this.createGeometryCollection();
          if (i2 || r2) return this.createGeometryCollection(t2.toGeometryArray(e2));
          var u2 = e2.iterator().next();
          if (e2.size() > 1) {
            if (u2 instanceof Dt) return this.createMultiPolygon(t2.toPolygonArray(e2));
            if (u2 instanceof wt) return this.createMultiLineString(t2.toLineStringArray(e2));
            if (u2 instanceof bt) return this.createMultiPoint(t2.toPointArray(e2));
            G.shouldNeverReachHere("Unhandled geometry type: " + u2.getGeometryType());
          }
          return u2;
        } }, { key: "createMultiPointFromCoords", value: function(t3) {
          return this.createMultiPoint(null !== t3 ? this.getCoordinateSequenceFactory().create(t3) : null);
        } }, { key: "createPoint", value: function() {
          if (0 === arguments.length) return this.createPoint(this.getCoordinateSequenceFactory().create([]));
          if (1 === arguments.length) {
            if (arguments[0] instanceof X) {
              var t3 = arguments[0];
              return this.createPoint(null !== t3 ? this.getCoordinateSequenceFactory().create([t3]) : null);
            }
            if (rt(arguments[0], ht)) return new bt(arguments[0], this);
          }
        } }, { key: "getCoordinateSequenceFactory", value: function() {
          return this._coordinateSequenceFactory;
        } }, { key: "createPolygon", value: function() {
          if (0 === arguments.length) return this.createPolygon(null, null);
          if (1 === arguments.length) {
            if (rt(arguments[0], ht)) {
              var t3 = arguments[0];
              return this.createPolygon(this.createLinearRing(t3));
            }
            if (arguments[0] instanceof Array) {
              var e2 = arguments[0];
              return this.createPolygon(this.createLinearRing(e2));
            }
            if (arguments[0] instanceof Xt) {
              var n2 = arguments[0];
              return this.createPolygon(n2, null);
            }
          } else if (2 === arguments.length) {
            return new Dt(arguments[0], arguments[1], this);
          }
        } }, { key: "getSRID", value: function() {
          return this._SRID;
        } }, { key: "createGeometryCollection", value: function() {
          return 0 === arguments.length ? new Yt(null, this) : 1 === arguments.length ? new Yt(arguments[0], this) : void 0;
        } }, { key: "getPrecisionModel", value: function() {
          return this._precisionModel;
        } }, { key: "createLinearRing", value: function() {
          if (0 === arguments.length) return this.createLinearRing(this.getCoordinateSequenceFactory().create([]));
          if (1 === arguments.length) {
            if (arguments[0] instanceof Array) {
              var t3 = arguments[0];
              return this.createLinearRing(null !== t3 ? this.getCoordinateSequenceFactory().create(t3) : null);
            }
            if (rt(arguments[0], ht)) return new Xt(arguments[0], this);
          }
        } }, { key: "createMultiPolygon", value: function() {
          return 0 === arguments.length ? new te(null, this) : 1 === arguments.length ? new te(arguments[0], this) : void 0;
        } }, { key: "createMultiPoint", value: function() {
          if (0 === arguments.length) return new zt(null, this);
          if (1 === arguments.length) {
            if (arguments[0] instanceof Array) return new zt(arguments[0], this);
            if (rt(arguments[0], ht)) {
              var t3 = arguments[0];
              if (null === t3) return this.createMultiPoint(new Array(0).fill(null));
              for (var e2 = new Array(t3.size()).fill(null), n2 = 0; n2 < t3.size(); n2++) {
                var i2 = this.getCoordinateSequenceFactory().create(1, t3.getDimension(), t3.getMeasures());
                St.copy(t3, n2, i2, 0, 1), e2[n2] = this.createPoint(i2);
              }
              return this.createMultiPoint(e2);
            }
          }
        } }, { key: "interfaces_", get: function() {
          return [E];
        } }], [{ key: "constructor_", value: function() {
          if (this._precisionModel = null, this._coordinateSequenceFactory = null, this._SRID = null, 0 === arguments.length) t2.constructor_.call(this, new ie(), 0);
          else if (1 === arguments.length) {
            if (rt(arguments[0], It)) {
              var e2 = arguments[0];
              t2.constructor_.call(this, new ie(), 0, e2);
            } else if (arguments[0] instanceof ie) {
              var n2 = arguments[0];
              t2.constructor_.call(this, n2, 0, t2.getDefaultCoordinateSequenceFactory());
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            t2.constructor_.call(this, i2, r2, t2.getDefaultCoordinateSequenceFactory());
          } else if (3 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2];
            this._precisionModel = s2, this._coordinateSequenceFactory = o2, this._SRID = a2;
          }
        } }, { key: "toMultiPolygonArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "toGeometryArray", value: function(t3) {
          if (null === t3) return null;
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "getDefaultCoordinateSequenceFactory", value: function() {
          return $t.instance();
        } }, { key: "toMultiLineStringArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "toLineStringArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "toMultiPointArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "toLinearRingArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "toPointArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "toPolygonArray", value: function(t3) {
          var e2 = new Array(t3.size()).fill(null);
          return t3.toArray(e2);
        } }, { key: "createPointFromInternalCoord", value: function(t3, e2) {
          return e2.getPrecisionModel().makePrecise(t3), e2.getFactory().createPoint(t3);
        } }]);
      }(), oe = "XY", ue = "XYZ", le = "XYM", he = "XYZM", ce = { POINT: "Point", LINE_STRING: "LineString", LINEAR_RING: "LinearRing", POLYGON: "Polygon", MULTI_POINT: "MultiPoint", MULTI_LINE_STRING: "MultiLineString", MULTI_POLYGON: "MultiPolygon", GEOMETRY_COLLECTION: "GeometryCollection", CIRCLE: "Circle" }, fe = "EMPTY", ge = 1, ve = 2, ye = 3, de = 4, _e = 5, pe = 6;
      for (var me in ce) ce[me].toUpperCase();
      var ke = function() {
        return s(function t2(e2) {
          n(this, t2), this.wkt = e2, this.index_ = -1;
        }, [{ key: "isAlpha_", value: function(t2) {
          return t2 >= "a" && t2 <= "z" || t2 >= "A" && t2 <= "Z";
        } }, { key: "isNumeric_", value: function(t2, e2) {
          return t2 >= "0" && t2 <= "9" || "." == t2 && !(void 0 !== e2 && e2);
        } }, { key: "isWhiteSpace_", value: function(t2) {
          return " " == t2 || "	" == t2 || "\r" == t2 || "\n" == t2;
        } }, { key: "nextChar_", value: function() {
          return this.wkt.charAt(++this.index_);
        } }, { key: "nextToken", value: function() {
          var t2, e2 = this.nextChar_(), n2 = this.index_, i2 = e2;
          if ("(" == e2) t2 = ve;
          else if ("," == e2) t2 = _e;
          else if (")" == e2) t2 = ye;
          else if (this.isNumeric_(e2) || "-" == e2) t2 = de, i2 = this.readNumber_();
          else if (this.isAlpha_(e2)) t2 = ge, i2 = this.readText_();
          else {
            if (this.isWhiteSpace_(e2)) return this.nextToken();
            if ("" !== e2) throw new Error("Unexpected character: " + e2);
            t2 = pe;
          }
          return { position: n2, value: i2, type: t2 };
        } }, { key: "readNumber_", value: function() {
          var t2, e2 = this.index_, n2 = false, i2 = false;
          do {
            "." == t2 ? n2 = true : "e" != t2 && "E" != t2 || (i2 = true), t2 = this.nextChar_();
          } while (this.isNumeric_(t2, n2) || !i2 && ("e" == t2 || "E" == t2) || i2 && ("-" == t2 || "+" == t2));
          return parseFloat(this.wkt.substring(e2, this.index_--));
        } }, { key: "readText_", value: function() {
          var t2, e2 = this.index_;
          do {
            t2 = this.nextChar_();
          } while (this.isAlpha_(t2));
          return this.wkt.substring(e2, this.index_--).toUpperCase();
        } }]);
      }(), xe = function() {
        return s(function t2(e2, i2) {
          n(this, t2), this.lexer_ = e2, this.token_, this.layout_ = oe, this.factory = i2;
        }, [{ key: "consume_", value: function() {
          this.token_ = this.lexer_.nextToken();
        } }, { key: "isTokenType", value: function(t2) {
          return this.token_.type == t2;
        } }, { key: "match", value: function(t2) {
          var e2 = this.isTokenType(t2);
          return e2 && this.consume_(), e2;
        } }, { key: "parse", value: function() {
          return this.consume_(), this.parseGeometry_();
        } }, { key: "parseGeometryLayout_", value: function() {
          var t2 = oe, e2 = this.token_;
          if (this.isTokenType(ge)) {
            var n2 = e2.value;
            "Z" === n2 ? t2 = ue : "M" === n2 ? t2 = le : "ZM" === n2 && (t2 = he), t2 !== oe && this.consume_();
          }
          return t2;
        } }, { key: "parseGeometryCollectionText_", value: function() {
          if (this.match(ve)) {
            var t2 = [];
            do {
              t2.push(this.parseGeometry_());
            } while (this.match(_e));
            if (this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return [];
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parsePointText_", value: function() {
          if (this.match(ve)) {
            var t2 = this.parsePoint_();
            if (this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return null;
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parseLineStringText_", value: function() {
          if (this.match(ve)) {
            var t2 = this.parsePointList_();
            if (this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return [];
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parsePolygonText_", value: function() {
          if (this.match(ve)) {
            var t2 = this.parseLineStringTextList_();
            if (this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return [];
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parseMultiPointText_", value: function() {
          var t2;
          if (this.match(ve)) {
            if (t2 = this.token_.type == ve ? this.parsePointTextList_() : this.parsePointList_(), this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return [];
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parseMultiLineStringText_", value: function() {
          if (this.match(ve)) {
            var t2 = this.parseLineStringTextList_();
            if (this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return [];
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parseMultiPolygonText_", value: function() {
          if (this.match(ve)) {
            var t2 = this.parsePolygonTextList_();
            if (this.match(ye)) return t2;
          } else if (this.isEmptyGeometry_()) return [];
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parsePoint_", value: function() {
          for (var t2 = [], e2 = this.layout_.length, n2 = 0; n2 < e2; ++n2) {
            var i2 = this.token_;
            if (!this.match(de)) break;
            t2.push(i2.value);
          }
          if (t2.length == e2) return t2;
          throw new Error(this.formatErrorMessage_());
        } }, { key: "parsePointList_", value: function() {
          for (var t2 = [this.parsePoint_()]; this.match(_e); ) t2.push(this.parsePoint_());
          return t2;
        } }, { key: "parsePointTextList_", value: function() {
          for (var t2 = [this.parsePointText_()]; this.match(_e); ) t2.push(this.parsePointText_());
          return t2;
        } }, { key: "parseLineStringTextList_", value: function() {
          for (var t2 = [this.parseLineStringText_()]; this.match(_e); ) t2.push(this.parseLineStringText_());
          return t2;
        } }, { key: "parsePolygonTextList_", value: function() {
          for (var t2 = [this.parsePolygonText_()]; this.match(_e); ) t2.push(this.parsePolygonText_());
          return t2;
        } }, { key: "isEmptyGeometry_", value: function() {
          var t2 = this.isTokenType(ge) && this.token_.value == fe;
          return t2 && this.consume_(), t2;
        } }, { key: "formatErrorMessage_", value: function() {
          return "Unexpected `" + this.token_.value + "` at position " + this.token_.position + " in `" + this.lexer_.wkt + "`";
        } }, { key: "parseGeometry_", value: function() {
          var t2 = this.factory, e2 = function(t3) {
            return i(X, g(t3));
          }, n2 = function(n3) {
            var i2 = n3.map(function(n4) {
              return t2.createLinearRing(n4.map(e2));
            });
            return i2.length > 1 ? t2.createPolygon(i2[0], i2.slice(1)) : t2.createPolygon(i2[0]);
          }, r2 = this.token_;
          if (this.match(ge)) {
            var s2 = r2.value;
            if (this.layout_ = this.parseGeometryLayout_(), "GEOMETRYCOLLECTION" == s2) {
              var a2 = this.parseGeometryCollectionText_();
              return t2.createGeometryCollection(a2);
            }
            switch (s2) {
              case "POINT":
                var o2 = this.parsePointText_();
                return o2 ? t2.createPoint(i(X, g(o2))) : t2.createPoint();
              case "LINESTRING":
                var u2 = this.parseLineStringText_().map(e2);
                return t2.createLineString(u2);
              case "LINEARRING":
                var l2 = this.parseLineStringText_().map(e2);
                return t2.createLinearRing(l2);
              case "POLYGON":
                var h2 = this.parsePolygonText_();
                return h2 && 0 !== h2.length ? n2(h2) : t2.createPolygon();
              case "MULTIPOINT":
                var c2 = this.parseMultiPointText_();
                if (!c2 || 0 === c2.length) return t2.createMultiPoint();
                var f2 = c2.map(e2).map(function(e3) {
                  return t2.createPoint(e3);
                });
                return t2.createMultiPoint(f2);
              case "MULTILINESTRING":
                var v2 = this.parseMultiLineStringText_().map(function(n3) {
                  return t2.createLineString(n3.map(e2));
                });
                return t2.createMultiLineString(v2);
              case "MULTIPOLYGON":
                var y2 = this.parseMultiPolygonText_();
                if (!y2 || 0 === y2.length) return t2.createMultiPolygon();
                var d2 = y2.map(n2);
                return t2.createMultiPolygon(d2);
              default:
                throw new Error("Invalid geometry type: " + s2);
            }
          }
          throw new Error(this.formatErrorMessage_());
        } }]);
      }();
      function Ie(t2) {
        if (t2.isEmpty()) return "";
        var e2 = t2.getCoordinate(), n2 = [e2.x, e2.y];
        return void 0 === e2.z || Number.isNaN(e2.z) || n2.push(e2.z), void 0 === e2.m || Number.isNaN(e2.m) || n2.push(e2.m), n2.join(" ");
      }
      function Ee(t2) {
        for (var e2 = t2.getCoordinates().map(function(t3) {
          var e3 = [t3.x, t3.y];
          return void 0 === t3.z || Number.isNaN(t3.z) || e3.push(t3.z), void 0 === t3.m || Number.isNaN(t3.m) || e3.push(t3.m), e3;
        }), n2 = [], i2 = 0, r2 = e2.length; i2 < r2; ++i2) n2.push(e2[i2].join(" "));
        return n2.join(", ");
      }
      function Ne(t2) {
        var e2 = [];
        e2.push("(" + Ee(t2.getExteriorRing()) + ")");
        for (var n2 = 0, i2 = t2.getNumInteriorRing(); n2 < i2; ++n2) e2.push("(" + Ee(t2.getInteriorRingN(n2)) + ")");
        return e2.join(", ");
      }
      var Te = { Point: Ie, LineString: Ee, LinearRing: Ee, Polygon: Ne, MultiPoint: function(t2) {
        for (var e2 = [], n2 = 0, i2 = t2.getNumGeometries(); n2 < i2; ++n2) e2.push("(" + Ie(t2.getGeometryN(n2)) + ")");
        return e2.join(", ");
      }, MultiLineString: function(t2) {
        for (var e2 = [], n2 = 0, i2 = t2.getNumGeometries(); n2 < i2; ++n2) e2.push("(" + Ee(t2.getGeometryN(n2)) + ")");
        return e2.join(", ");
      }, MultiPolygon: function(t2) {
        for (var e2 = [], n2 = 0, i2 = t2.getNumGeometries(); n2 < i2; ++n2) e2.push("(" + Ne(t2.getGeometryN(n2)) + ")");
        return e2.join(", ");
      }, GeometryCollection: function(t2) {
        for (var e2 = [], n2 = 0, i2 = t2.getNumGeometries(); n2 < i2; ++n2) e2.push(Se(t2.getGeometryN(n2)));
        return e2.join(", ");
      } };
      function Se(t2) {
        var e2 = t2.getGeometryType(), n2 = Te[e2];
        e2 = e2.toUpperCase();
        var i2 = function(t3) {
          var e3 = "";
          if (t3.isEmpty()) return e3;
          var n3 = t3.getCoordinate();
          return void 0 === n3.z || Number.isNaN(n3.z) || (e3 += "Z"), void 0 === n3.m || Number.isNaN(n3.m) || (e3 += "M"), e3;
        }(t2);
        return i2.length > 0 && (e2 += " " + i2), t2.isEmpty() ? e2 + " " + fe : e2 + " (" + n2(t2) + ")";
      }
      var Le = function() {
        return s(function t2(e2) {
          n(this, t2), this.geometryFactory = e2 || new ae(), this.precisionModel = this.geometryFactory.getPrecisionModel();
        }, [{ key: "read", value: function(t2) {
          var e2 = new ke(t2);
          return new xe(e2, this.geometryFactory).parse();
        } }, { key: "write", value: function(t2) {
          return Se(t2);
        } }]);
      }(), Ce = function() {
        return s(function t2(e2) {
          n(this, t2), this.parser = new Le(e2);
        }, [{ key: "write", value: function(t2) {
          return this.parser.write(t2);
        } }], [{ key: "toLineString", value: function(t2, e2) {
          if (2 !== arguments.length) throw new Error("Not implemented");
          return "LINESTRING ( " + t2.x + " " + t2.y + ", " + e2.x + " " + e2.y + " )";
        } }]);
      }(), Re = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getIndexAlongSegment", value: function(t3, e2) {
          return this.computeIntLineIndex(), this._intLineIndex[t3][e2];
        } }, { key: "getTopologySummary", value: function() {
          var t3 = new Jt();
          return this.isEndPoint() && t3.append(" endpoint"), this._isProper && t3.append(" proper"), this.isCollinear() && t3.append(" collinear"), t3.toString();
        } }, { key: "computeIntersection", value: function(t3, e2, n2, i2) {
          this._inputLines[0][0] = t3, this._inputLines[0][1] = e2, this._inputLines[1][0] = n2, this._inputLines[1][1] = i2, this._result = this.computeIntersect(t3, e2, n2, i2);
        } }, { key: "getIntersectionNum", value: function() {
          return this._result;
        } }, { key: "computeIntLineIndex", value: function() {
          if (0 === arguments.length) null === this._intLineIndex && (this._intLineIndex = Array(2).fill().map(function() {
            return Array(2);
          }), this.computeIntLineIndex(0), this.computeIntLineIndex(1));
          else if (1 === arguments.length) {
            var t3 = arguments[0];
            this.getEdgeDistance(t3, 0) > this.getEdgeDistance(t3, 1) ? (this._intLineIndex[t3][0] = 0, this._intLineIndex[t3][1] = 1) : (this._intLineIndex[t3][0] = 1, this._intLineIndex[t3][1] = 0);
          }
        } }, { key: "isProper", value: function() {
          return this.hasIntersection() && this._isProper;
        } }, { key: "setPrecisionModel", value: function(t3) {
          this._precisionModel = t3;
        } }, { key: "isInteriorIntersection", value: function() {
          if (0 === arguments.length) return !!this.isInteriorIntersection(0) || !!this.isInteriorIntersection(1);
          if (1 === arguments.length) {
            for (var t3 = arguments[0], e2 = 0; e2 < this._result; e2++) if (!this._intPt[e2].equals2D(this._inputLines[t3][0]) && !this._intPt[e2].equals2D(this._inputLines[t3][1])) return true;
            return false;
          }
        } }, { key: "getIntersection", value: function(t3) {
          return this._intPt[t3];
        } }, { key: "isEndPoint", value: function() {
          return this.hasIntersection() && !this._isProper;
        } }, { key: "hasIntersection", value: function() {
          return this._result !== t2.NO_INTERSECTION;
        } }, { key: "getEdgeDistance", value: function(e2, n2) {
          return t2.computeEdgeDistance(this._intPt[n2], this._inputLines[e2][0], this._inputLines[e2][1]);
        } }, { key: "isCollinear", value: function() {
          return this._result === t2.COLLINEAR_INTERSECTION;
        } }, { key: "toString", value: function() {
          return Ce.toLineString(this._inputLines[0][0], this._inputLines[0][1]) + " - " + Ce.toLineString(this._inputLines[1][0], this._inputLines[1][1]) + this.getTopologySummary();
        } }, { key: "getEndpoint", value: function(t3, e2) {
          return this._inputLines[t3][e2];
        } }, { key: "isIntersection", value: function(t3) {
          for (var e2 = 0; e2 < this._result; e2++) if (this._intPt[e2].equals2D(t3)) return true;
          return false;
        } }, { key: "getIntersectionAlongSegment", value: function(t3, e2) {
          return this.computeIntLineIndex(), this._intPt[this._intLineIndex[t3][e2]];
        } }], [{ key: "constructor_", value: function() {
          this._result = null, this._inputLines = Array(2).fill().map(function() {
            return Array(2);
          }), this._intPt = new Array(2).fill(null), this._intLineIndex = null, this._isProper = null, this._pa = null, this._pb = null, this._precisionModel = null, this._intPt[0] = new X(), this._intPt[1] = new X(), this._pa = this._intPt[0], this._pb = this._intPt[1], this._result = 0;
        } }, { key: "computeEdgeDistance", value: function(t3, e2, n2) {
          var i2 = Math.abs(n2.x - e2.x), r2 = Math.abs(n2.y - e2.y), s2 = -1;
          if (t3.equals(e2)) s2 = 0;
          else if (t3.equals(n2)) s2 = i2 > r2 ? i2 : r2;
          else {
            var a2 = Math.abs(t3.x - e2.x), o2 = Math.abs(t3.y - e2.y);
            0 !== (s2 = i2 > r2 ? a2 : o2) || t3.equals(e2) || (s2 = Math.max(a2, o2));
          }
          return G.isTrue(!(0 === s2 && !t3.equals(e2)), "Bad distance calculation"), s2;
        } }, { key: "nonRobustComputeEdgeDistance", value: function(t3, e2, n2) {
          var i2 = t3.x - e2.x, r2 = t3.y - e2.y, s2 = Math.sqrt(i2 * i2 + r2 * r2);
          return G.isTrue(!(0 === s2 && !t3.equals(e2)), "Invalid distance calculation"), s2;
        } }]);
      }();
      Re.DONT_INTERSECT = 0, Re.DO_INTERSECT = 1, Re.COLLINEAR = 2, Re.NO_INTERSECTION = 0, Re.POINT_INTERSECTION = 1, Re.COLLINEAR_INTERSECTION = 2;
      var we = function(t2) {
        function i2() {
          return n(this, i2), e(this, i2);
        }
        return l(i2, t2), s(i2, [{ key: "isInSegmentEnvelopes", value: function(t3) {
          var e2 = new U(this._inputLines[0][0], this._inputLines[0][1]), n2 = new U(this._inputLines[1][0], this._inputLines[1][1]);
          return e2.contains(t3) && n2.contains(t3);
        } }, { key: "computeIntersection", value: function() {
          if (3 !== arguments.length) return f(i2, "computeIntersection", this, 1).apply(this, arguments);
          var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          if (this._isProper = false, U.intersects(e2, n2, t3) && 0 === ct.index(e2, n2, t3) && 0 === ct.index(n2, e2, t3)) return this._isProper = true, (t3.equals(e2) || t3.equals(n2)) && (this._isProper = false), this._result = Re.POINT_INTERSECTION, null;
          this._result = Re.NO_INTERSECTION;
        } }, { key: "intersection", value: function(t3, e2, n2, r2) {
          var s2 = this.intersectionSafe(t3, e2, n2, r2);
          return this.isInSegmentEnvelopes(s2) || (s2 = new X(i2.nearestEndpoint(t3, e2, n2, r2))), null !== this._precisionModel && this._precisionModel.makePrecise(s2), s2;
        } }, { key: "checkDD", value: function(t3, e2, n2, i3, r2) {
          var s2 = lt.intersection(t3, e2, n2, i3), a2 = this.isInSegmentEnvelopes(s2);
          mt.out.println("DD in env = " + a2 + "  --------------------- " + s2), r2.distance(s2) > 1e-4 && mt.out.println("Distance = " + r2.distance(s2));
        } }, { key: "intersectionSafe", value: function(t3, e2, n2, r2) {
          var s2 = pt.intersection(t3, e2, n2, r2);
          return null === s2 && (s2 = i2.nearestEndpoint(t3, e2, n2, r2)), s2;
        } }, { key: "computeCollinearIntersection", value: function(t3, e2, n2, i3) {
          var r2 = U.intersects(t3, e2, n2), s2 = U.intersects(t3, e2, i3), a2 = U.intersects(n2, i3, t3), o2 = U.intersects(n2, i3, e2);
          return r2 && s2 ? (this._intPt[0] = n2, this._intPt[1] = i3, Re.COLLINEAR_INTERSECTION) : a2 && o2 ? (this._intPt[0] = t3, this._intPt[1] = e2, Re.COLLINEAR_INTERSECTION) : r2 && a2 ? (this._intPt[0] = n2, this._intPt[1] = t3, !n2.equals(t3) || s2 || o2 ? Re.COLLINEAR_INTERSECTION : Re.POINT_INTERSECTION) : r2 && o2 ? (this._intPt[0] = n2, this._intPt[1] = e2, !n2.equals(e2) || s2 || a2 ? Re.COLLINEAR_INTERSECTION : Re.POINT_INTERSECTION) : s2 && a2 ? (this._intPt[0] = i3, this._intPt[1] = t3, !i3.equals(t3) || r2 || o2 ? Re.COLLINEAR_INTERSECTION : Re.POINT_INTERSECTION) : s2 && o2 ? (this._intPt[0] = i3, this._intPt[1] = e2, !i3.equals(e2) || r2 || a2 ? Re.COLLINEAR_INTERSECTION : Re.POINT_INTERSECTION) : Re.NO_INTERSECTION;
        } }, { key: "computeIntersect", value: function(t3, e2, n2, i3) {
          if (this._isProper = false, !U.intersects(t3, e2, n2, i3)) return Re.NO_INTERSECTION;
          var r2 = ct.index(t3, e2, n2), s2 = ct.index(t3, e2, i3);
          if (r2 > 0 && s2 > 0 || r2 < 0 && s2 < 0) return Re.NO_INTERSECTION;
          var a2 = ct.index(n2, i3, t3), o2 = ct.index(n2, i3, e2);
          return a2 > 0 && o2 > 0 || a2 < 0 && o2 < 0 ? Re.NO_INTERSECTION : 0 === r2 && 0 === s2 && 0 === a2 && 0 === o2 ? this.computeCollinearIntersection(t3, e2, n2, i3) : (0 === r2 || 0 === s2 || 0 === a2 || 0 === o2 ? (this._isProper = false, t3.equals2D(n2) || t3.equals2D(i3) ? this._intPt[0] = t3 : e2.equals2D(n2) || e2.equals2D(i3) ? this._intPt[0] = e2 : 0 === r2 ? this._intPt[0] = new X(n2) : 0 === s2 ? this._intPt[0] = new X(i3) : 0 === a2 ? this._intPt[0] = new X(t3) : 0 === o2 && (this._intPt[0] = new X(e2))) : (this._isProper = true, this._intPt[0] = this.intersection(t3, e2, n2, i3)), Re.POINT_INTERSECTION);
        } }], [{ key: "nearestEndpoint", value: function(t3, e2, n2, i3) {
          var r2 = t3, s2 = xt.pointToSegment(t3, n2, i3), a2 = xt.pointToSegment(e2, n2, i3);
          return a2 < s2 && (s2 = a2, r2 = e2), (a2 = xt.pointToSegment(n2, t3, e2)) < s2 && (s2 = a2, r2 = n2), (a2 = xt.pointToSegment(i3, t3, e2)) < s2 && (s2 = a2, r2 = i3), r2;
        } }]);
      }(Re), Oe = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "countSegment", value: function(t3, e2) {
          if (t3.x < this._p.x && e2.x < this._p.x) return null;
          if (this._p.x === e2.x && this._p.y === e2.y) return this._isPointOnSegment = true, null;
          if (t3.y === this._p.y && e2.y === this._p.y) {
            var n2 = t3.x, i2 = e2.x;
            return n2 > i2 && (n2 = e2.x, i2 = t3.x), this._p.x >= n2 && this._p.x <= i2 && (this._isPointOnSegment = true), null;
          }
          if (t3.y > this._p.y && e2.y <= this._p.y || e2.y > this._p.y && t3.y <= this._p.y) {
            var r2 = ct.index(t3, e2, this._p);
            if (r2 === ct.COLLINEAR) return this._isPointOnSegment = true, null;
            e2.y < t3.y && (r2 = -r2), r2 === ct.LEFT && this._crossingCount++;
          }
        } }, { key: "isPointInPolygon", value: function() {
          return this.getLocation() !== H.EXTERIOR;
        } }, { key: "getLocation", value: function() {
          return this._isPointOnSegment ? H.BOUNDARY : this._crossingCount % 2 == 1 ? H.INTERIOR : H.EXTERIOR;
        } }, { key: "isOnSegment", value: function() {
          return this._isPointOnSegment;
        } }], [{ key: "constructor_", value: function() {
          this._p = null, this._crossingCount = 0, this._isPointOnSegment = false;
          var t3 = arguments[0];
          this._p = t3;
        } }, { key: "locatePointInRing", value: function() {
          if (arguments[0] instanceof X && rt(arguments[1], ht)) {
            for (var e2 = arguments[1], n2 = new t2(arguments[0]), i2 = new X(), r2 = new X(), s2 = 1; s2 < e2.size(); s2++) if (e2.getCoordinate(s2, i2), e2.getCoordinate(s2 - 1, r2), n2.countSegment(i2, r2), n2.isOnSegment()) return n2.getLocation();
            return n2.getLocation();
          }
          if (arguments[0] instanceof X && arguments[1] instanceof Array) {
            for (var a2 = arguments[1], o2 = new t2(arguments[0]), u2 = 1; u2 < a2.length; u2++) {
              var l2 = a2[u2], h2 = a2[u2 - 1];
              if (o2.countSegment(l2, h2), o2.isOnSegment()) return o2.getLocation();
            }
            return o2.getLocation();
          }
        } }]);
      }(), be = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "isOnLine", value: function() {
          if (arguments[0] instanceof X && rt(arguments[1], ht)) {
            for (var t3 = arguments[0], e2 = arguments[1], n2 = new we(), i2 = new X(), r2 = new X(), s2 = e2.size(), a2 = 1; a2 < s2; a2++) if (e2.getCoordinate(a2 - 1, i2), e2.getCoordinate(a2, r2), n2.computeIntersection(t3, i2, r2), n2.hasIntersection()) return true;
            return false;
          }
          if (arguments[0] instanceof X && arguments[1] instanceof Array) {
            for (var o2 = arguments[0], u2 = arguments[1], l2 = new we(), h2 = 1; h2 < u2.length; h2++) {
              var c2 = u2[h2 - 1], f2 = u2[h2];
              if (l2.computeIntersection(o2, c2, f2), l2.hasIntersection()) return true;
            }
            return false;
          }
        } }, { key: "locateInRing", value: function(t3, e2) {
          return Oe.locatePointInRing(t3, e2);
        } }, { key: "isInRing", value: function(e2, n2) {
          return t2.locateInRing(e2, n2) !== H.EXTERIOR;
        } }]);
      }(), Me = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "setAllLocations", value: function(t3) {
          for (var e2 = 0; e2 < this.location.length; e2++) this.location[e2] = t3;
        } }, { key: "isNull", value: function() {
          for (var t3 = 0; t3 < this.location.length; t3++) if (this.location[t3] !== H.NONE) return false;
          return true;
        } }, { key: "setAllLocationsIfNull", value: function(t3) {
          for (var e2 = 0; e2 < this.location.length; e2++) this.location[e2] === H.NONE && (this.location[e2] = t3);
        } }, { key: "isLine", value: function() {
          return 1 === this.location.length;
        } }, { key: "merge", value: function(t3) {
          if (t3.location.length > this.location.length) {
            var e2 = new Array(3).fill(null);
            e2[$.ON] = this.location[$.ON], e2[$.LEFT] = H.NONE, e2[$.RIGHT] = H.NONE, this.location = e2;
          }
          for (var n2 = 0; n2 < this.location.length; n2++) this.location[n2] === H.NONE && n2 < t3.location.length && (this.location[n2] = t3.location[n2]);
        } }, { key: "getLocations", value: function() {
          return this.location;
        } }, { key: "flip", value: function() {
          if (this.location.length <= 1) return null;
          var t3 = this.location[$.LEFT];
          this.location[$.LEFT] = this.location[$.RIGHT], this.location[$.RIGHT] = t3;
        } }, { key: "toString", value: function() {
          var t3 = new st();
          return this.location.length > 1 && t3.append(H.toLocationSymbol(this.location[$.LEFT])), t3.append(H.toLocationSymbol(this.location[$.ON])), this.location.length > 1 && t3.append(H.toLocationSymbol(this.location[$.RIGHT])), t3.toString();
        } }, { key: "setLocations", value: function(t3, e2, n2) {
          this.location[$.ON] = t3, this.location[$.LEFT] = e2, this.location[$.RIGHT] = n2;
        } }, { key: "get", value: function(t3) {
          return t3 < this.location.length ? this.location[t3] : H.NONE;
        } }, { key: "isArea", value: function() {
          return this.location.length > 1;
        } }, { key: "isAnyNull", value: function() {
          for (var t3 = 0; t3 < this.location.length; t3++) if (this.location[t3] === H.NONE) return true;
          return false;
        } }, { key: "setLocation", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            this.setLocation($.ON, t3);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            this.location[e2] = n2;
          }
        } }, { key: "init", value: function(t3) {
          this.location = new Array(t3).fill(null), this.setAllLocations(H.NONE);
        } }, { key: "isEqualOnSide", value: function(t3, e2) {
          return this.location[e2] === t3.location[e2];
        } }, { key: "allPositionsEqual", value: function(t3) {
          for (var e2 = 0; e2 < this.location.length; e2++) if (this.location[e2] !== t3) return false;
          return true;
        } }], [{ key: "constructor_", value: function() {
          if (this.location = null, 1 === arguments.length) {
            if (arguments[0] instanceof Array) {
              var e2 = arguments[0];
              this.init(e2.length);
            } else if (Number.isInteger(arguments[0])) {
              var n2 = arguments[0];
              this.init(1), this.location[$.ON] = n2;
            } else if (arguments[0] instanceof t2) {
              var i2 = arguments[0];
              if (this.init(i2.location.length), null !== i2) for (var r2 = 0; r2 < this.location.length; r2++) this.location[r2] = i2.location[r2];
            }
          } else if (3 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2];
            this.init(3), this.location[$.ON] = s2, this.location[$.LEFT] = a2, this.location[$.RIGHT] = o2;
          }
        } }]);
      }(), Ae = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getGeometryCount", value: function() {
          var t3 = 0;
          return this.elt[0].isNull() || t3++, this.elt[1].isNull() || t3++, t3;
        } }, { key: "setAllLocations", value: function(t3, e2) {
          this.elt[t3].setAllLocations(e2);
        } }, { key: "isNull", value: function(t3) {
          return this.elt[t3].isNull();
        } }, { key: "setAllLocationsIfNull", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            this.setAllLocationsIfNull(0, t3), this.setAllLocationsIfNull(1, t3);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            this.elt[e2].setAllLocationsIfNull(n2);
          }
        } }, { key: "isLine", value: function(t3) {
          return this.elt[t3].isLine();
        } }, { key: "merge", value: function(t3) {
          for (var e2 = 0; e2 < 2; e2++) null === this.elt[e2] && null !== t3.elt[e2] ? this.elt[e2] = new Me(t3.elt[e2]) : this.elt[e2].merge(t3.elt[e2]);
        } }, { key: "flip", value: function() {
          this.elt[0].flip(), this.elt[1].flip();
        } }, { key: "getLocation", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return this.elt[t3].get($.ON);
          }
          if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            return this.elt[e2].get(n2);
          }
        } }, { key: "toString", value: function() {
          var t3 = new st();
          return null !== this.elt[0] && (t3.append("A:"), t3.append(this.elt[0].toString())), null !== this.elt[1] && (t3.append(" B:"), t3.append(this.elt[1].toString())), t3.toString();
        } }, { key: "isArea", value: function() {
          if (0 === arguments.length) return this.elt[0].isArea() || this.elt[1].isArea();
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return this.elt[t3].isArea();
          }
        } }, { key: "isAnyNull", value: function(t3) {
          return this.elt[t3].isAnyNull();
        } }, { key: "setLocation", value: function() {
          if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            this.elt[t3].setLocation($.ON, e2);
          } else if (3 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1], r2 = arguments[2];
            this.elt[n2].setLocation(i2, r2);
          }
        } }, { key: "isEqualOnSide", value: function(t3, e2) {
          return this.elt[0].isEqualOnSide(t3.elt[0], e2) && this.elt[1].isEqualOnSide(t3.elt[1], e2);
        } }, { key: "allPositionsEqual", value: function(t3, e2) {
          return this.elt[t3].allPositionsEqual(e2);
        } }, { key: "toLine", value: function(t3) {
          this.elt[t3].isArea() && (this.elt[t3] = new Me(this.elt[t3].location[0]));
        } }], [{ key: "constructor_", value: function() {
          if (this.elt = new Array(2).fill(null), 1 === arguments.length) {
            if (Number.isInteger(arguments[0])) {
              var e2 = arguments[0];
              this.elt[0] = new Me(e2), this.elt[1] = new Me(e2);
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              this.elt[0] = new Me(n2.elt[0]), this.elt[1] = new Me(n2.elt[1]);
            }
          } else if (2 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            this.elt[0] = new Me(H.NONE), this.elt[1] = new Me(H.NONE), this.elt[i2].setLocation(r2);
          } else if (3 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2];
            this.elt[0] = new Me(s2, a2, o2), this.elt[1] = new Me(s2, a2, o2);
          } else if (4 === arguments.length) {
            var u2 = arguments[0], l2 = arguments[1], h2 = arguments[2], c2 = arguments[3];
            this.elt[0] = new Me(H.NONE, H.NONE, H.NONE), this.elt[1] = new Me(H.NONE, H.NONE, H.NONE), this.elt[u2].setLocations(l2, h2, c2);
          }
        } }, { key: "toLineLabel", value: function(e2) {
          for (var n2 = new t2(H.NONE), i2 = 0; i2 < 2; i2++) n2.setLocation(i2, e2.getLocation(i2));
          return n2;
        } }]);
      }(), Pe = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "computeRing", value: function() {
          if (null !== this._ring) return null;
          for (var t2 = new Array(this._pts.size()).fill(null), e2 = 0; e2 < this._pts.size(); e2++) t2[e2] = this._pts.get(e2);
          this._ring = this._geometryFactory.createLinearRing(t2), this._isHole = ct.isCCW(this._ring.getCoordinates());
        } }, { key: "isIsolated", value: function() {
          return 1 === this._label.getGeometryCount();
        } }, { key: "computePoints", value: function(t2) {
          this._startDe = t2;
          var e2 = t2, n2 = true;
          do {
            if (null === e2) throw new gt("Found null DirectedEdge");
            if (e2.getEdgeRing() === this) throw new gt("Directed Edge visited twice during ring-building at " + e2.getCoordinate());
            this._edges.add(e2);
            var i2 = e2.getLabel();
            G.isTrue(i2.isArea()), this.mergeLabel(i2), this.addPoints(e2.getEdge(), e2.isForward(), n2), n2 = false, this.setEdgeRing(e2, this), e2 = this.getNext(e2);
          } while (e2 !== this._startDe);
        } }, { key: "getLinearRing", value: function() {
          return this._ring;
        } }, { key: "getCoordinate", value: function(t2) {
          return this._pts.get(t2);
        } }, { key: "computeMaxNodeDegree", value: function() {
          this._maxNodeDegree = 0;
          var t2 = this._startDe;
          do {
            var e2 = t2.getNode().getEdges().getOutgoingDegree(this);
            e2 > this._maxNodeDegree && (this._maxNodeDegree = e2), t2 = this.getNext(t2);
          } while (t2 !== this._startDe);
          this._maxNodeDegree *= 2;
        } }, { key: "addPoints", value: function(t2, e2, n2) {
          var i2 = t2.getCoordinates();
          if (e2) {
            var r2 = 1;
            n2 && (r2 = 0);
            for (var s2 = r2; s2 < i2.length; s2++) this._pts.add(i2[s2]);
          } else {
            var a2 = i2.length - 2;
            n2 && (a2 = i2.length - 1);
            for (var o2 = a2; o2 >= 0; o2--) this._pts.add(i2[o2]);
          }
        } }, { key: "isHole", value: function() {
          return this._isHole;
        } }, { key: "setInResult", value: function() {
          var t2 = this._startDe;
          do {
            t2.getEdge().setInResult(true), t2 = t2.getNext();
          } while (t2 !== this._startDe);
        } }, { key: "containsPoint", value: function(t2) {
          var e2 = this.getLinearRing();
          if (!e2.getEnvelopeInternal().contains(t2)) return false;
          if (!be.isInRing(t2, e2.getCoordinates())) return false;
          for (var n2 = this._holes.iterator(); n2.hasNext(); ) {
            if (n2.next().containsPoint(t2)) return false;
          }
          return true;
        } }, { key: "addHole", value: function(t2) {
          this._holes.add(t2);
        } }, { key: "isShell", value: function() {
          return null === this._shell;
        } }, { key: "getLabel", value: function() {
          return this._label;
        } }, { key: "getEdges", value: function() {
          return this._edges;
        } }, { key: "getMaxNodeDegree", value: function() {
          return this._maxNodeDegree < 0 && this.computeMaxNodeDegree(), this._maxNodeDegree;
        } }, { key: "getShell", value: function() {
          return this._shell;
        } }, { key: "mergeLabel", value: function() {
          if (1 === arguments.length) {
            var t2 = arguments[0];
            this.mergeLabel(t2, 0), this.mergeLabel(t2, 1);
          } else if (2 === arguments.length) {
            var e2 = arguments[1], n2 = arguments[0].getLocation(e2, $.RIGHT);
            if (n2 === H.NONE) return null;
            if (this._label.getLocation(e2) === H.NONE) return this._label.setLocation(e2, n2), null;
          }
        } }, { key: "setShell", value: function(t2) {
          this._shell = t2, null !== t2 && t2.addHole(this);
        } }, { key: "toPolygon", value: function(t2) {
          for (var e2 = new Array(this._holes.size()).fill(null), n2 = 0; n2 < this._holes.size(); n2++) e2[n2] = this._holes.get(n2).getLinearRing();
          return t2.createPolygon(this.getLinearRing(), e2);
        } }], [{ key: "constructor_", value: function() {
          if (this._startDe = null, this._maxNodeDegree = -1, this._edges = new yt(), this._pts = new yt(), this._label = new Ae(H.NONE), this._ring = null, this._isHole = null, this._shell = null, this._holes = new yt(), this._geometryFactory = null, 0 === arguments.length) ;
          else if (2 === arguments.length) {
            var t2 = arguments[0], e2 = arguments[1];
            this._geometryFactory = e2, this.computePoints(t2), this.computeRing();
          }
        } }]);
      }(), De = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "setEdgeRing", value: function(t3, e2) {
          t3.setMinEdgeRing(e2);
        } }, { key: "getNext", value: function(t3) {
          return t3.getNextMin();
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0], e2 = arguments[1];
          Pe.constructor_.call(this, t3, e2);
        } }]);
      }(Pe), Fe = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "buildMinimalRings", value: function() {
          var t3 = new yt(), e2 = this._startDe;
          do {
            if (null === e2.getMinEdgeRing()) {
              var n2 = new De(e2, this._geometryFactory);
              t3.add(n2);
            }
            e2 = e2.getNext();
          } while (e2 !== this._startDe);
          return t3;
        } }, { key: "setEdgeRing", value: function(t3, e2) {
          t3.setEdgeRing(e2);
        } }, { key: "linkDirectedEdgesForMinimalEdgeRings", value: function() {
          var t3 = this._startDe;
          do {
            t3.getNode().getEdges().linkMinimalDirectedEdges(this), t3 = t3.getNext();
          } while (t3 !== this._startDe);
        } }, { key: "getNext", value: function(t3) {
          return t3.getNext();
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0], e2 = arguments[1];
          Pe.constructor_.call(this, t3, e2);
        } }]);
      }(Pe), Ge = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "setVisited", value: function(t2) {
          this._isVisited = t2;
        } }, { key: "setInResult", value: function(t2) {
          this._isInResult = t2;
        } }, { key: "isCovered", value: function() {
          return this._isCovered;
        } }, { key: "isCoveredSet", value: function() {
          return this._isCoveredSet;
        } }, { key: "setLabel", value: function(t2) {
          this._label = t2;
        } }, { key: "getLabel", value: function() {
          return this._label;
        } }, { key: "setCovered", value: function(t2) {
          this._isCovered = t2, this._isCoveredSet = true;
        } }, { key: "updateIM", value: function(t2) {
          G.isTrue(this._label.getGeometryCount() >= 2, "found partial label"), this.computeIM(t2);
        } }, { key: "isInResult", value: function() {
          return this._isInResult;
        } }, { key: "isVisited", value: function() {
          return this._isVisited;
        } }], [{ key: "constructor_", value: function() {
          if (this._label = null, this._isInResult = false, this._isCovered = false, this._isCoveredSet = false, this._isVisited = false, 0 === arguments.length) ;
          else if (1 === arguments.length) {
            var t2 = arguments[0];
            this._label = t2;
          }
        } }]);
      }(), qe = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "isIncidentEdgeInResult", value: function() {
          for (var t3 = this.getEdges().getEdges().iterator(); t3.hasNext(); ) {
            if (t3.next().getEdge().isInResult()) return true;
          }
          return false;
        } }, { key: "isIsolated", value: function() {
          return 1 === this._label.getGeometryCount();
        } }, { key: "getCoordinate", value: function() {
          return this._coord;
        } }, { key: "print", value: function(t3) {
          t3.println("node " + this._coord + " lbl: " + this._label);
        } }, { key: "computeIM", value: function(t3) {
        } }, { key: "computeMergedLocation", value: function(t3, e2) {
          var n2 = H.NONE;
          if (n2 = this._label.getLocation(e2), !t3.isNull(e2)) {
            var i3 = t3.getLocation(e2);
            n2 !== H.BOUNDARY && (n2 = i3);
          }
          return n2;
        } }, { key: "setLabel", value: function() {
          if (2 !== arguments.length || !Number.isInteger(arguments[1]) || !Number.isInteger(arguments[0])) return f(i2, "setLabel", this, 1).apply(this, arguments);
          var t3 = arguments[0], e2 = arguments[1];
          null === this._label ? this._label = new Ae(t3, e2) : this._label.setLocation(t3, e2);
        } }, { key: "getEdges", value: function() {
          return this._edges;
        } }, { key: "mergeLabel", value: function() {
          if (arguments[0] instanceof i2) {
            var t3 = arguments[0];
            this.mergeLabel(t3._label);
          } else if (arguments[0] instanceof Ae) for (var e2 = arguments[0], n2 = 0; n2 < 2; n2++) {
            var r2 = this.computeMergedLocation(e2, n2);
            this._label.getLocation(n2) === H.NONE && this._label.setLocation(n2, r2);
          }
        } }, { key: "add", value: function(t3) {
          this._edges.insert(t3), t3.setNode(this);
        } }, { key: "setLabelBoundary", value: function(t3) {
          if (null === this._label) return null;
          var e2 = H.NONE;
          null !== this._label && (e2 = this._label.getLocation(t3));
          var n2 = null;
          switch (e2) {
            case H.BOUNDARY:
              n2 = H.INTERIOR;
              break;
            case H.INTERIOR:
            default:
              n2 = H.BOUNDARY;
          }
          this._label.setLocation(t3, n2);
        } }], [{ key: "constructor_", value: function() {
          this._coord = null, this._edges = null;
          var t3 = arguments[0], e2 = arguments[1];
          this._coord = t3, this._edges = e2, this._label = new Ae(0, H.NONE);
        } }]);
      }(Ge), Ye = function(t2) {
        function i2() {
          return n(this, i2), e(this, i2, arguments);
        }
        return l(i2, t2), s(i2);
      }(ee);
      function ze(t2) {
        return null == t2 ? 0 : t2.color;
      }
      function Xe(t2) {
        return null == t2 ? null : t2.parent;
      }
      function Be(t2, e2) {
        null !== t2 && (t2.color = e2);
      }
      function Ue(t2) {
        return null == t2 ? null : t2.left;
      }
      function Ve(t2) {
        return null == t2 ? null : t2.right;
      }
      var He = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), (t3 = e(this, i2)).root_ = null, t3.size_ = 0, t3;
        }
        return l(i2, t2), s(i2, [{ key: "get", value: function(t3) {
          for (var e2 = this.root_; null !== e2; ) {
            var n2 = t3.compareTo(e2.key);
            if (n2 < 0) e2 = e2.left;
            else {
              if (!(n2 > 0)) return e2.value;
              e2 = e2.right;
            }
          }
          return null;
        } }, { key: "put", value: function(t3, e2) {
          if (null === this.root_) return this.root_ = { key: t3, value: e2, left: null, right: null, parent: null, color: 0, getValue: function() {
            return this.value;
          }, getKey: function() {
            return this.key;
          } }, this.size_ = 1, null;
          var n2, i3, r2 = this.root_;
          do {
            if (n2 = r2, (i3 = t3.compareTo(r2.key)) < 0) r2 = r2.left;
            else {
              if (!(i3 > 0)) {
                var s2 = r2.value;
                return r2.value = e2, s2;
              }
              r2 = r2.right;
            }
          } while (null !== r2);
          var a2 = { key: t3, left: null, right: null, value: e2, parent: n2, color: 0, getValue: function() {
            return this.value;
          }, getKey: function() {
            return this.key;
          } };
          return i3 < 0 ? n2.left = a2 : n2.right = a2, this.fixAfterInsertion(a2), this.size_++, null;
        } }, { key: "fixAfterInsertion", value: function(t3) {
          var e2;
          for (t3.color = 1; null != t3 && t3 !== this.root_ && 1 === t3.parent.color; ) Xe(t3) === Ue(Xe(Xe(t3))) ? 1 === ze(e2 = Ve(Xe(Xe(t3)))) ? (Be(Xe(t3), 0), Be(e2, 0), Be(Xe(Xe(t3)), 1), t3 = Xe(Xe(t3))) : (t3 === Ve(Xe(t3)) && (t3 = Xe(t3), this.rotateLeft(t3)), Be(Xe(t3), 0), Be(Xe(Xe(t3)), 1), this.rotateRight(Xe(Xe(t3)))) : 1 === ze(e2 = Ue(Xe(Xe(t3)))) ? (Be(Xe(t3), 0), Be(e2, 0), Be(Xe(Xe(t3)), 1), t3 = Xe(Xe(t3))) : (t3 === Ue(Xe(t3)) && (t3 = Xe(t3), this.rotateRight(t3)), Be(Xe(t3), 0), Be(Xe(Xe(t3)), 1), this.rotateLeft(Xe(Xe(t3))));
          this.root_.color = 0;
        } }, { key: "values", value: function() {
          var t3 = new yt(), e2 = this.getFirstEntry();
          if (null !== e2) for (t3.add(e2.value); null !== (e2 = i2.successor(e2)); ) t3.add(e2.value);
          return t3;
        } }, { key: "entrySet", value: function() {
          var t3 = new J(), e2 = this.getFirstEntry();
          if (null !== e2) for (t3.add(e2); null !== (e2 = i2.successor(e2)); ) t3.add(e2);
          return t3;
        } }, { key: "rotateLeft", value: function(t3) {
          if (null != t3) {
            var e2 = t3.right;
            t3.right = e2.left, null != e2.left && (e2.left.parent = t3), e2.parent = t3.parent, null == t3.parent ? this.root_ = e2 : t3.parent.left === t3 ? t3.parent.left = e2 : t3.parent.right = e2, e2.left = t3, t3.parent = e2;
          }
        } }, { key: "rotateRight", value: function(t3) {
          if (null != t3) {
            var e2 = t3.left;
            t3.left = e2.right, null != e2.right && (e2.right.parent = t3), e2.parent = t3.parent, null == t3.parent ? this.root_ = e2 : t3.parent.right === t3 ? t3.parent.right = e2 : t3.parent.left = e2, e2.right = t3, t3.parent = e2;
          }
        } }, { key: "getFirstEntry", value: function() {
          var t3 = this.root_;
          if (null != t3) for (; null != t3.left; ) t3 = t3.left;
          return t3;
        } }, { key: "size", value: function() {
          return this.size_;
        } }, { key: "containsKey", value: function(t3) {
          for (var e2 = this.root_; null !== e2; ) {
            var n2 = t3.compareTo(e2.key);
            if (n2 < 0) e2 = e2.left;
            else {
              if (!(n2 > 0)) return true;
              e2 = e2.right;
            }
          }
          return false;
        } }], [{ key: "successor", value: function(t3) {
          var e2;
          if (null === t3) return null;
          if (null !== t3.right) {
            for (e2 = t3.right; null !== e2.left; ) e2 = e2.left;
            return e2;
          }
          e2 = t3.parent;
          for (var n2 = t3; null !== e2 && n2 === e2.right; ) n2 = e2, e2 = e2.parent;
          return e2;
        } }]);
      }(Ye), Ze = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "find", value: function(t2) {
          return this.nodeMap.get(t2);
        } }, { key: "addNode", value: function() {
          if (arguments[0] instanceof X) {
            var t2 = arguments[0], e2 = this.nodeMap.get(t2);
            return null === e2 && (e2 = this.nodeFact.createNode(t2), this.nodeMap.put(t2, e2)), e2;
          }
          if (arguments[0] instanceof qe) {
            var n2 = arguments[0], i2 = this.nodeMap.get(n2.getCoordinate());
            return null === i2 ? (this.nodeMap.put(n2.getCoordinate(), n2), n2) : (i2.mergeLabel(n2), i2);
          }
        } }, { key: "print", value: function(t2) {
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            e2.next().print(t2);
          }
        } }, { key: "iterator", value: function() {
          return this.nodeMap.values().iterator();
        } }, { key: "values", value: function() {
          return this.nodeMap.values();
        } }, { key: "getBoundaryNodes", value: function(t2) {
          for (var e2 = new yt(), n2 = this.iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            i2.getLabel().getLocation(t2) === H.BOUNDARY && e2.add(i2);
          }
          return e2;
        } }, { key: "add", value: function(t2) {
          var e2 = t2.getCoordinate();
          this.addNode(e2).add(t2);
        } }], [{ key: "constructor_", value: function() {
          this.nodeMap = new He(), this.nodeFact = null;
          var t2 = arguments[0];
          this.nodeFact = t2;
        } }]);
      }(), je = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "isNorthern", value: function(e2) {
          return e2 === t2.NE || e2 === t2.NW;
        } }, { key: "isOpposite", value: function(t3, e2) {
          return t3 !== e2 && 2 === (t3 - e2 + 4) % 4;
        } }, { key: "commonHalfPlane", value: function(t3, e2) {
          if (t3 === e2) return t3;
          if (2 === (t3 - e2 + 4) % 4) return -1;
          var n2 = t3 < e2 ? t3 : e2;
          return 0 === n2 && 3 === (t3 > e2 ? t3 : e2) ? 3 : n2;
        } }, { key: "isInHalfPlane", value: function(e2, n2) {
          return n2 === t2.SE ? e2 === t2.SE || e2 === t2.SW : e2 === n2 || e2 === n2 + 1;
        } }, { key: "quadrant", value: function() {
          if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
            var e2 = arguments[0], n2 = arguments[1];
            if (0 === e2 && 0 === n2) throw new m("Cannot compute the quadrant for point ( " + e2 + ", " + n2 + " )");
            return e2 >= 0 ? n2 >= 0 ? t2.NE : t2.SE : n2 >= 0 ? t2.NW : t2.SW;
          }
          if (arguments[0] instanceof X && arguments[1] instanceof X) {
            var i2 = arguments[0], r2 = arguments[1];
            if (r2.x === i2.x && r2.y === i2.y) throw new m("Cannot compute the quadrant for two identical points " + i2);
            return r2.x >= i2.x ? r2.y >= i2.y ? t2.NE : t2.SE : r2.y >= i2.y ? t2.NW : t2.SW;
          }
        } }]);
      }();
      je.NE = 0, je.NW = 1, je.SW = 2, je.SE = 3;
      var We = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "compareDirection", value: function(t3) {
          return this._dx === t3._dx && this._dy === t3._dy ? 0 : this._quadrant > t3._quadrant ? 1 : this._quadrant < t3._quadrant ? -1 : ct.index(t3._p0, t3._p1, this._p1);
        } }, { key: "getDy", value: function() {
          return this._dy;
        } }, { key: "getCoordinate", value: function() {
          return this._p0;
        } }, { key: "setNode", value: function(t3) {
          this._node = t3;
        } }, { key: "print", value: function(t3) {
          var e2 = Math.atan2(this._dy, this._dx), n2 = this.getClass().getName(), i2 = n2.lastIndexOf("."), r2 = n2.substring(i2 + 1);
          t3.print("  " + r2 + ": " + this._p0 + " - " + this._p1 + " " + this._quadrant + ":" + e2 + "   " + this._label);
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3;
          return this.compareDirection(e2);
        } }, { key: "getDirectedCoordinate", value: function() {
          return this._p1;
        } }, { key: "getDx", value: function() {
          return this._dx;
        } }, { key: "getLabel", value: function() {
          return this._label;
        } }, { key: "getEdge", value: function() {
          return this._edge;
        } }, { key: "getQuadrant", value: function() {
          return this._quadrant;
        } }, { key: "getNode", value: function() {
          return this._node;
        } }, { key: "toString", value: function() {
          var t3 = Math.atan2(this._dy, this._dx), e2 = this.getClass().getName(), n2 = e2.lastIndexOf(".");
          return "  " + e2.substring(n2 + 1) + ": " + this._p0 + " - " + this._p1 + " " + this._quadrant + ":" + t3 + "   " + this._label;
        } }, { key: "computeLabel", value: function(t3) {
        } }, { key: "init", value: function(t3, e2) {
          this._p0 = t3, this._p1 = e2, this._dx = e2.x - t3.x, this._dy = e2.y - t3.y, this._quadrant = je.quadrant(this._dx, this._dy), G.isTrue(!(0 === this._dx && 0 === this._dy), "EdgeEnd with identical endpoints found");
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          if (this._edge = null, this._label = null, this._node = null, this._p0 = null, this._p1 = null, this._dx = null, this._dy = null, this._quadrant = null, 1 === arguments.length) {
            var e2 = arguments[0];
            this._edge = e2;
          } else if (3 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1], r2 = arguments[2];
            t2.constructor_.call(this, n2, i2, r2, null);
          } else if (4 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2], u2 = arguments[3];
            t2.constructor_.call(this, s2), this.init(a2, o2), this._label = u2;
          }
        } }]);
      }(), Ke = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "getNextMin", value: function() {
          return this._nextMin;
        } }, { key: "getDepth", value: function(t3) {
          return this._depth[t3];
        } }, { key: "setVisited", value: function(t3) {
          this._isVisited = t3;
        } }, { key: "computeDirectedLabel", value: function() {
          this._label = new Ae(this._edge.getLabel()), this._isForward || this._label.flip();
        } }, { key: "getNext", value: function() {
          return this._next;
        } }, { key: "setDepth", value: function(t3, e2) {
          if (-999 !== this._depth[t3] && this._depth[t3] !== e2) throw new gt("assigned depths do not match", this.getCoordinate());
          this._depth[t3] = e2;
        } }, { key: "isInteriorAreaEdge", value: function() {
          for (var t3 = true, e2 = 0; e2 < 2; e2++) this._label.isArea(e2) && this._label.getLocation(e2, $.LEFT) === H.INTERIOR && this._label.getLocation(e2, $.RIGHT) === H.INTERIOR || (t3 = false);
          return t3;
        } }, { key: "setNextMin", value: function(t3) {
          this._nextMin = t3;
        } }, { key: "print", value: function(t3) {
          f(i2, "print", this, 1).call(this, t3), t3.print(" " + this._depth[$.LEFT] + "/" + this._depth[$.RIGHT]), t3.print(" (" + this.getDepthDelta() + ")"), this._isInResult && t3.print(" inResult");
        } }, { key: "setMinEdgeRing", value: function(t3) {
          this._minEdgeRing = t3;
        } }, { key: "isLineEdge", value: function() {
          var t3 = this._label.isLine(0) || this._label.isLine(1), e2 = !this._label.isArea(0) || this._label.allPositionsEqual(0, H.EXTERIOR), n2 = !this._label.isArea(1) || this._label.allPositionsEqual(1, H.EXTERIOR);
          return t3 && e2 && n2;
        } }, { key: "setEdgeRing", value: function(t3) {
          this._edgeRing = t3;
        } }, { key: "getMinEdgeRing", value: function() {
          return this._minEdgeRing;
        } }, { key: "getDepthDelta", value: function() {
          var t3 = this._edge.getDepthDelta();
          return this._isForward || (t3 = -t3), t3;
        } }, { key: "setInResult", value: function(t3) {
          this._isInResult = t3;
        } }, { key: "getSym", value: function() {
          return this._sym;
        } }, { key: "isForward", value: function() {
          return this._isForward;
        } }, { key: "getEdge", value: function() {
          return this._edge;
        } }, { key: "printEdge", value: function(t3) {
          this.print(t3), t3.print(" "), this._isForward ? this._edge.print(t3) : this._edge.printReverse(t3);
        } }, { key: "setSym", value: function(t3) {
          this._sym = t3;
        } }, { key: "setVisitedEdge", value: function(t3) {
          this.setVisited(t3), this._sym.setVisited(t3);
        } }, { key: "setEdgeDepths", value: function(t3, e2) {
          var n2 = this.getEdge().getDepthDelta();
          this._isForward || (n2 = -n2);
          var i3 = 1;
          t3 === $.LEFT && (i3 = -1);
          var r2 = $.opposite(t3), s2 = e2 + n2 * i3;
          this.setDepth(t3, e2), this.setDepth(r2, s2);
        } }, { key: "getEdgeRing", value: function() {
          return this._edgeRing;
        } }, { key: "isInResult", value: function() {
          return this._isInResult;
        } }, { key: "setNext", value: function(t3) {
          this._next = t3;
        } }, { key: "isVisited", value: function() {
          return this._isVisited;
        } }], [{ key: "constructor_", value: function() {
          this._isForward = null, this._isInResult = false, this._isVisited = false, this._sym = null, this._next = null, this._nextMin = null, this._edgeRing = null, this._minEdgeRing = null, this._depth = [0, -999, -999];
          var t3 = arguments[0], e2 = arguments[1];
          if (We.constructor_.call(this, t3), this._isForward = e2, e2) this.init(t3.getCoordinate(0), t3.getCoordinate(1));
          else {
            var n2 = t3.getNumPoints() - 1;
            this.init(t3.getCoordinate(n2), t3.getCoordinate(n2 - 1));
          }
          this.computeDirectedLabel();
        } }, { key: "depthFactor", value: function(t3, e2) {
          return t3 === H.EXTERIOR && e2 === H.INTERIOR ? 1 : t3 === H.INTERIOR && e2 === H.EXTERIOR ? -1 : 0;
        } }]);
      }(We), Je = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "createNode", value: function(t2) {
          return new qe(t2, null);
        } }]);
      }(), Qe = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "printEdges", value: function(t2) {
          t2.println("Edges:");
          for (var e2 = 0; e2 < this._edges.size(); e2++) {
            t2.println("edge " + e2 + ":");
            var n2 = this._edges.get(e2);
            n2.print(t2), n2.eiList.print(t2);
          }
        } }, { key: "find", value: function(t2) {
          return this._nodes.find(t2);
        } }, { key: "addNode", value: function() {
          if (arguments[0] instanceof qe) {
            var t2 = arguments[0];
            return this._nodes.addNode(t2);
          }
          if (arguments[0] instanceof X) {
            var e2 = arguments[0];
            return this._nodes.addNode(e2);
          }
        } }, { key: "getNodeIterator", value: function() {
          return this._nodes.iterator();
        } }, { key: "linkResultDirectedEdges", value: function() {
          for (var t2 = this._nodes.iterator(); t2.hasNext(); ) {
            t2.next().getEdges().linkResultDirectedEdges();
          }
        } }, { key: "debugPrintln", value: function(t2) {
          mt.out.println(t2);
        } }, { key: "isBoundaryNode", value: function(t2, e2) {
          var n2 = this._nodes.find(e2);
          if (null === n2) return false;
          var i2 = n2.getLabel();
          return null !== i2 && i2.getLocation(t2) === H.BOUNDARY;
        } }, { key: "linkAllDirectedEdges", value: function() {
          for (var t2 = this._nodes.iterator(); t2.hasNext(); ) {
            t2.next().getEdges().linkAllDirectedEdges();
          }
        } }, { key: "matchInSameDirection", value: function(t2, e2, n2, i2) {
          return !!t2.equals(n2) && (ct.index(t2, e2, i2) === ct.COLLINEAR && je.quadrant(t2, e2) === je.quadrant(n2, i2));
        } }, { key: "getEdgeEnds", value: function() {
          return this._edgeEndList;
        } }, { key: "debugPrint", value: function(t2) {
          mt.out.print(t2);
        } }, { key: "getEdgeIterator", value: function() {
          return this._edges.iterator();
        } }, { key: "findEdgeInSameDirection", value: function(t2, e2) {
          for (var n2 = 0; n2 < this._edges.size(); n2++) {
            var i2 = this._edges.get(n2), r2 = i2.getCoordinates();
            if (this.matchInSameDirection(t2, e2, r2[0], r2[1])) return i2;
            if (this.matchInSameDirection(t2, e2, r2[r2.length - 1], r2[r2.length - 2])) return i2;
          }
          return null;
        } }, { key: "insertEdge", value: function(t2) {
          this._edges.add(t2);
        } }, { key: "findEdgeEnd", value: function(t2) {
          for (var e2 = this.getEdgeEnds().iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            if (n2.getEdge() === t2) return n2;
          }
          return null;
        } }, { key: "addEdges", value: function(t2) {
          for (var e2 = t2.iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            this._edges.add(n2);
            var i2 = new Ke(n2, true), r2 = new Ke(n2, false);
            i2.setSym(r2), r2.setSym(i2), this.add(i2), this.add(r2);
          }
        } }, { key: "add", value: function(t2) {
          this._nodes.add(t2), this._edgeEndList.add(t2);
        } }, { key: "getNodes", value: function() {
          return this._nodes.values();
        } }, { key: "findEdge", value: function(t2, e2) {
          for (var n2 = 0; n2 < this._edges.size(); n2++) {
            var i2 = this._edges.get(n2), r2 = i2.getCoordinates();
            if (t2.equals(r2[0]) && e2.equals(r2[1])) return i2;
          }
          return null;
        } }], [{ key: "constructor_", value: function() {
          if (this._edges = new yt(), this._nodes = null, this._edgeEndList = new yt(), 0 === arguments.length) this._nodes = new Ze(new Je());
          else if (1 === arguments.length) {
            var t2 = arguments[0];
            this._nodes = new Ze(t2);
          }
        } }, { key: "linkResultDirectedEdges", value: function(t2) {
          for (var e2 = t2.iterator(); e2.hasNext(); ) {
            e2.next().getEdges().linkResultDirectedEdges();
          }
        } }]);
      }(), $e = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "sortShellsAndHoles", value: function(t3, e2, n2) {
          for (var i2 = t3.iterator(); i2.hasNext(); ) {
            var r2 = i2.next();
            r2.isHole() ? n2.add(r2) : e2.add(r2);
          }
        } }, { key: "computePolygons", value: function(t3) {
          for (var e2 = new yt(), n2 = t3.iterator(); n2.hasNext(); ) {
            var i2 = n2.next().toPolygon(this._geometryFactory);
            e2.add(i2);
          }
          return e2;
        } }, { key: "placeFreeHoles", value: function(e2, n2) {
          for (var i2 = n2.iterator(); i2.hasNext(); ) {
            var r2 = i2.next();
            if (null === r2.getShell()) {
              var s2 = t2.findEdgeRingContaining(r2, e2);
              if (null === s2) throw new gt("unable to assign hole to a shell", r2.getCoordinate(0));
              r2.setShell(s2);
            }
          }
        } }, { key: "buildMinimalEdgeRings", value: function(t3, e2, n2) {
          for (var i2 = new yt(), r2 = t3.iterator(); r2.hasNext(); ) {
            var s2 = r2.next();
            if (s2.getMaxNodeDegree() > 2) {
              s2.linkDirectedEdgesForMinimalEdgeRings();
              var a2 = s2.buildMinimalRings(), o2 = this.findShell(a2);
              null !== o2 ? (this.placePolygonHoles(o2, a2), e2.add(o2)) : n2.addAll(a2);
            } else i2.add(s2);
          }
          return i2;
        } }, { key: "buildMaximalEdgeRings", value: function(t3) {
          for (var e2 = new yt(), n2 = t3.iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            if (i2.isInResult() && i2.getLabel().isArea() && null === i2.getEdgeRing()) {
              var r2 = new Fe(i2, this._geometryFactory);
              e2.add(r2), r2.setInResult();
            }
          }
          return e2;
        } }, { key: "placePolygonHoles", value: function(t3, e2) {
          for (var n2 = e2.iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            i2.isHole() && i2.setShell(t3);
          }
        } }, { key: "getPolygons", value: function() {
          return this.computePolygons(this._shellList);
        } }, { key: "findShell", value: function(t3) {
          for (var e2 = 0, n2 = null, i2 = t3.iterator(); i2.hasNext(); ) {
            var r2 = i2.next();
            r2.isHole() || (n2 = r2, e2++);
          }
          return G.isTrue(e2 <= 1, "found two shells in MinimalEdgeRing list"), n2;
        } }, { key: "add", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            this.add(t3.getEdgeEnds(), t3.getNodes());
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            Qe.linkResultDirectedEdges(n2);
            var i2 = this.buildMaximalEdgeRings(e2), r2 = new yt(), s2 = this.buildMinimalEdgeRings(i2, this._shellList, r2);
            this.sortShellsAndHoles(s2, this._shellList, r2), this.placeFreeHoles(this._shellList, r2);
          }
        } }], [{ key: "constructor_", value: function() {
          this._geometryFactory = null, this._shellList = new yt();
          var t3 = arguments[0];
          this._geometryFactory = t3;
        } }, { key: "findEdgeRingContaining", value: function(t3, e2) {
          for (var n2 = t3.getLinearRing(), i2 = n2.getEnvelopeInternal(), r2 = n2.getCoordinateN(0), s2 = null, a2 = null, o2 = e2.iterator(); o2.hasNext(); ) {
            var u2 = o2.next(), l2 = u2.getLinearRing(), h2 = l2.getEnvelopeInternal();
            if (!h2.equals(i2) && h2.contains(i2)) {
              r2 = jt.ptNotInList(n2.getCoordinates(), l2.getCoordinates());
              var c2 = false;
              be.isInRing(r2, l2.getCoordinates()) && (c2 = true), c2 && (null === s2 || a2.contains(h2)) && (a2 = (s2 = u2).getLinearRing().getEnvelopeInternal());
            }
          }
          return s2;
        } }]);
      }(), tn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "getBounds", value: function() {
        } }]);
      }(), en = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getItem", value: function() {
          return this._item;
        } }, { key: "getBounds", value: function() {
          return this._bounds;
        } }, { key: "interfaces_", get: function() {
          return [tn, E];
        } }], [{ key: "constructor_", value: function() {
          this._bounds = null, this._item = null;
          var t2 = arguments[0], e2 = arguments[1];
          this._bounds = t2, this._item = e2;
        } }]);
      }(), nn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "poll", value: function() {
          if (this.isEmpty()) return null;
          var t2 = this._items.get(1);
          return this._items.set(1, this._items.get(this._size)), this._size -= 1, this.reorder(1), t2;
        } }, { key: "size", value: function() {
          return this._size;
        } }, { key: "reorder", value: function(t2) {
          for (var e2 = null, n2 = this._items.get(t2); 2 * t2 <= this._size && ((e2 = 2 * t2) !== this._size && this._items.get(e2 + 1).compareTo(this._items.get(e2)) < 0 && e2++, this._items.get(e2).compareTo(n2) < 0); t2 = e2) this._items.set(t2, this._items.get(e2));
          this._items.set(t2, n2);
        } }, { key: "clear", value: function() {
          this._size = 0, this._items.clear();
        } }, { key: "peek", value: function() {
          return this.isEmpty() ? null : this._items.get(1);
        } }, { key: "isEmpty", value: function() {
          return 0 === this._size;
        } }, { key: "add", value: function(t2) {
          this._items.add(null), this._size += 1;
          var e2 = this._size;
          for (this._items.set(0, t2); t2.compareTo(this._items.get(Math.trunc(e2 / 2))) < 0; e2 /= 2) this._items.set(e2, this._items.get(Math.trunc(e2 / 2)));
          this._items.set(e2, t2);
        } }], [{ key: "constructor_", value: function() {
          this._size = null, this._items = null, this._size = 0, this._items = new yt(), this._items.add(null);
        } }]);
      }(), rn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "insert", value: function(t2, e2) {
        } }, { key: "remove", value: function(t2, e2) {
        } }, { key: "query", value: function() {
        } }]);
      }(), sn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getLevel", value: function() {
          return this._level;
        } }, { key: "size", value: function() {
          return this._childBoundables.size();
        } }, { key: "getChildBoundables", value: function() {
          return this._childBoundables;
        } }, { key: "addChildBoundable", value: function(t2) {
          G.isTrue(null === this._bounds), this._childBoundables.add(t2);
        } }, { key: "isEmpty", value: function() {
          return this._childBoundables.isEmpty();
        } }, { key: "getBounds", value: function() {
          return null === this._bounds && (this._bounds = this.computeBounds()), this._bounds;
        } }, { key: "interfaces_", get: function() {
          return [tn, E];
        } }], [{ key: "constructor_", value: function() {
          if (this._childBoundables = new yt(), this._bounds = null, this._level = null, 0 === arguments.length) ;
          else if (1 === arguments.length) {
            var t2 = arguments[0];
            this._level = t2;
          }
        } }]);
      }(), an = { reverseOrder: function() {
        return { compare: function(t2, e2) {
          return e2.compareTo(t2);
        } };
      }, min: function(t2) {
        return an.sort(t2), t2.get(0);
      }, sort: function(t2, e2) {
        var n2 = t2.toArray();
        e2 ? At.sort(n2, e2) : At.sort(n2);
        for (var i2 = t2.iterator(), r2 = 0, s2 = n2.length; r2 < s2; r2++) i2.next(), i2.set(n2[r2]);
      }, singletonList: function(t2) {
        var e2 = new yt();
        return e2.add(t2), e2;
      } }, on = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "maxDistance", value: function(e2, n2, i2, r2, s2, a2, o2, u2) {
          var l2 = t2.distance(e2, n2, s2, a2);
          return l2 = Math.max(l2, t2.distance(e2, n2, o2, u2)), l2 = Math.max(l2, t2.distance(i2, r2, s2, a2)), l2 = Math.max(l2, t2.distance(i2, r2, o2, u2));
        } }, { key: "distance", value: function(t3, e2, n2, i2) {
          var r2 = n2 - t3, s2 = i2 - e2;
          return Math.sqrt(r2 * r2 + s2 * s2);
        } }, { key: "maximumDistance", value: function(e2, n2) {
          var i2 = Math.min(e2.getMinX(), n2.getMinX()), r2 = Math.min(e2.getMinY(), n2.getMinY()), s2 = Math.max(e2.getMaxX(), n2.getMaxX()), a2 = Math.max(e2.getMaxY(), n2.getMaxY());
          return t2.distance(i2, r2, s2, a2);
        } }, { key: "minMaxDistance", value: function(e2, n2) {
          var i2 = e2.getMinX(), r2 = e2.getMinY(), s2 = e2.getMaxX(), a2 = e2.getMaxY(), o2 = n2.getMinX(), u2 = n2.getMinY(), l2 = n2.getMaxX(), h2 = n2.getMaxY(), c2 = t2.maxDistance(i2, r2, i2, a2, o2, u2, o2, h2);
          return c2 = Math.min(c2, t2.maxDistance(i2, r2, i2, a2, o2, u2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(i2, r2, i2, a2, l2, h2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(i2, r2, i2, a2, l2, h2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(i2, r2, s2, r2, o2, u2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(i2, r2, s2, r2, o2, u2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(i2, r2, s2, r2, l2, h2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(i2, r2, s2, r2, l2, h2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, i2, a2, o2, u2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, i2, a2, o2, u2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, i2, a2, l2, h2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, i2, a2, l2, h2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, s2, r2, o2, u2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, s2, r2, o2, u2, l2, u2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, s2, r2, l2, h2, o2, h2)), c2 = Math.min(c2, t2.maxDistance(s2, a2, s2, r2, l2, h2, l2, u2));
        } }]);
      }(), un = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "maximumDistance", value: function() {
          return on.maximumDistance(this._boundable1.getBounds(), this._boundable2.getBounds());
        } }, { key: "expandToQueue", value: function(e2, n2) {
          var i2 = t2.isComposite(this._boundable1), r2 = t2.isComposite(this._boundable2);
          if (i2 && r2) return t2.area(this._boundable1) > t2.area(this._boundable2) ? (this.expand(this._boundable1, this._boundable2, false, e2, n2), null) : (this.expand(this._boundable2, this._boundable1, true, e2, n2), null);
          if (i2) return this.expand(this._boundable1, this._boundable2, false, e2, n2), null;
          if (r2) return this.expand(this._boundable2, this._boundable1, true, e2, n2), null;
          throw new m("neither boundable is composite");
        } }, { key: "isLeaves", value: function() {
          return !(t2.isComposite(this._boundable1) || t2.isComposite(this._boundable2));
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3;
          return this._distance < e2._distance ? -1 : this._distance > e2._distance ? 1 : 0;
        } }, { key: "expand", value: function(e2, n2, i2, r2, s2) {
          for (var a2 = e2.getChildBoundables().iterator(); a2.hasNext(); ) {
            var o2 = a2.next(), u2 = null;
            (u2 = i2 ? new t2(n2, o2, this._itemDistance) : new t2(o2, n2, this._itemDistance)).getDistance() < s2 && r2.add(u2);
          }
        } }, { key: "getBoundable", value: function(t3) {
          return 0 === t3 ? this._boundable1 : this._boundable2;
        } }, { key: "getDistance", value: function() {
          return this._distance;
        } }, { key: "distance", value: function() {
          return this.isLeaves() ? this._itemDistance.distance(this._boundable1, this._boundable2) : this._boundable1.getBounds().distance(this._boundable2.getBounds());
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          this._boundable1 = null, this._boundable2 = null, this._distance = null, this._itemDistance = null;
          var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          this._boundable1 = t3, this._boundable2 = e2, this._itemDistance = n2, this._distance = this.distance();
        } }, { key: "area", value: function(t3) {
          return t3.getBounds().getArea();
        } }, { key: "isComposite", value: function(t3) {
          return t3 instanceof sn;
        } }]);
      }(), ln = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "visitItem", value: function(t2) {
        } }]);
      }(), hn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "queryInternal", value: function() {
          if (rt(arguments[2], ln) && arguments[0] instanceof Object && arguments[1] instanceof sn) for (var t3 = arguments[0], e2 = arguments[2], n2 = arguments[1].getChildBoundables(), i2 = 0; i2 < n2.size(); i2++) {
            var r2 = n2.get(i2);
            this.getIntersectsOp().intersects(r2.getBounds(), t3) && (r2 instanceof sn ? this.queryInternal(t3, r2, e2) : r2 instanceof en ? e2.visitItem(r2.getItem()) : G.shouldNeverReachHere());
          }
          else if (rt(arguments[2], nt) && arguments[0] instanceof Object && arguments[1] instanceof sn) for (var s2 = arguments[0], a2 = arguments[2], o2 = arguments[1].getChildBoundables(), u2 = 0; u2 < o2.size(); u2++) {
            var l2 = o2.get(u2);
            this.getIntersectsOp().intersects(l2.getBounds(), s2) && (l2 instanceof sn ? this.queryInternal(s2, l2, a2) : l2 instanceof en ? a2.add(l2.getItem()) : G.shouldNeverReachHere());
          }
        } }, { key: "getNodeCapacity", value: function() {
          return this._nodeCapacity;
        } }, { key: "lastNode", value: function(t3) {
          return t3.get(t3.size() - 1);
        } }, { key: "size", value: function() {
          if (0 === arguments.length) return this.isEmpty() ? 0 : (this.build(), this.size(this._root));
          if (1 === arguments.length) {
            for (var t3 = 0, e2 = arguments[0].getChildBoundables().iterator(); e2.hasNext(); ) {
              var n2 = e2.next();
              n2 instanceof sn ? t3 += this.size(n2) : n2 instanceof en && (t3 += 1);
            }
            return t3;
          }
        } }, { key: "removeItem", value: function(t3, e2) {
          for (var n2 = null, i2 = t3.getChildBoundables().iterator(); i2.hasNext(); ) {
            var r2 = i2.next();
            r2 instanceof en && r2.getItem() === e2 && (n2 = r2);
          }
          return null !== n2 && (t3.getChildBoundables().remove(n2), true);
        } }, { key: "itemsTree", value: function() {
          if (0 === arguments.length) {
            this.build();
            var t3 = this.itemsTree(this._root);
            return null === t3 ? new yt() : t3;
          }
          if (1 === arguments.length) {
            for (var e2 = arguments[0], n2 = new yt(), i2 = e2.getChildBoundables().iterator(); i2.hasNext(); ) {
              var r2 = i2.next();
              if (r2 instanceof sn) {
                var s2 = this.itemsTree(r2);
                null !== s2 && n2.add(s2);
              } else r2 instanceof en ? n2.add(r2.getItem()) : G.shouldNeverReachHere();
            }
            return n2.size() <= 0 ? null : n2;
          }
        } }, { key: "insert", value: function(t3, e2) {
          G.isTrue(!this._built, "Cannot insert items into an STR packed R-tree after it has been built."), this._itemBoundables.add(new en(t3, e2));
        } }, { key: "boundablesAtLevel", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0], e2 = new yt();
            return this.boundablesAtLevel(t3, this._root, e2), e2;
          }
          if (3 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1], r2 = arguments[2];
            if (G.isTrue(n2 > -2), i2.getLevel() === n2) return r2.add(i2), null;
            for (var s2 = i2.getChildBoundables().iterator(); s2.hasNext(); ) {
              var a2 = s2.next();
              a2 instanceof sn ? this.boundablesAtLevel(n2, a2, r2) : (G.isTrue(a2 instanceof en), -1 === n2 && r2.add(a2));
            }
            return null;
          }
        } }, { key: "query", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            this.build();
            var e2 = new yt();
            return this.isEmpty() || this.getIntersectsOp().intersects(this._root.getBounds(), t3) && this.queryInternal(t3, this._root, e2), e2;
          }
          if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1];
            if (this.build(), this.isEmpty()) return null;
            this.getIntersectsOp().intersects(this._root.getBounds(), n2) && this.queryInternal(n2, this._root, i2);
          }
        } }, { key: "build", value: function() {
          if (this._built) return null;
          this._root = this._itemBoundables.isEmpty() ? this.createNode(0) : this.createHigherLevels(this._itemBoundables, -1), this._itemBoundables = null, this._built = true;
        } }, { key: "getRoot", value: function() {
          return this.build(), this._root;
        } }, { key: "remove", value: function() {
          if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            return this.build(), !!this.getIntersectsOp().intersects(this._root.getBounds(), t3) && this.remove(t3, this._root, e2);
          }
          if (3 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1], r2 = arguments[2], s2 = this.removeItem(i2, r2);
            if (s2) return true;
            for (var a2 = null, o2 = i2.getChildBoundables().iterator(); o2.hasNext(); ) {
              var u2 = o2.next();
              if (this.getIntersectsOp().intersects(u2.getBounds(), n2) && (u2 instanceof sn && (s2 = this.remove(n2, u2, r2)))) {
                a2 = u2;
                break;
              }
            }
            return null !== a2 && a2.getChildBoundables().isEmpty() && i2.getChildBoundables().remove(a2), s2;
          }
        } }, { key: "createHigherLevels", value: function(t3, e2) {
          G.isTrue(!t3.isEmpty());
          var n2 = this.createParentBoundables(t3, e2 + 1);
          return 1 === n2.size() ? n2.get(0) : this.createHigherLevels(n2, e2 + 1);
        } }, { key: "depth", value: function() {
          if (0 === arguments.length) return this.isEmpty() ? 0 : (this.build(), this.depth(this._root));
          if (1 === arguments.length) {
            for (var t3 = 0, e2 = arguments[0].getChildBoundables().iterator(); e2.hasNext(); ) {
              var n2 = e2.next();
              if (n2 instanceof sn) {
                var i2 = this.depth(n2);
                i2 > t3 && (t3 = i2);
              }
            }
            return t3 + 1;
          }
        } }, { key: "createParentBoundables", value: function(t3, e2) {
          G.isTrue(!t3.isEmpty());
          var n2 = new yt();
          n2.add(this.createNode(e2));
          var i2 = new yt(t3);
          an.sort(i2, this.getComparator());
          for (var r2 = i2.iterator(); r2.hasNext(); ) {
            var s2 = r2.next();
            this.lastNode(n2).getChildBoundables().size() === this.getNodeCapacity() && n2.add(this.createNode(e2)), this.lastNode(n2).addChildBoundable(s2);
          }
          return n2;
        } }, { key: "isEmpty", value: function() {
          return this._built ? this._root.isEmpty() : this._itemBoundables.isEmpty();
        } }, { key: "interfaces_", get: function() {
          return [E];
        } }], [{ key: "constructor_", value: function() {
          if (this._root = null, this._built = false, this._itemBoundables = new yt(), this._nodeCapacity = null, 0 === arguments.length) t2.constructor_.call(this, t2.DEFAULT_NODE_CAPACITY);
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            G.isTrue(e2 > 1, "Node capacity must be greater than 1"), this._nodeCapacity = e2;
          }
        } }, { key: "compareDoubles", value: function(t3, e2) {
          return t3 > e2 ? 1 : t3 < e2 ? -1 : 0;
        } }]);
      }();
      hn.IntersectsOp = function() {
      }, hn.DEFAULT_NODE_CAPACITY = 10;
      var cn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "distance", value: function(t2, e2) {
        } }]);
      }(), fn = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "createParentBoundablesFromVerticalSlices", value: function(t3, e2) {
          G.isTrue(t3.length > 0);
          for (var n2 = new yt(), i3 = 0; i3 < t3.length; i3++) n2.addAll(this.createParentBoundablesFromVerticalSlice(t3[i3], e2));
          return n2;
        } }, { key: "nearestNeighbourK", value: function() {
          if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            return this.nearestNeighbourK(t3, A.POSITIVE_INFINITY, e2);
          }
          if (3 === arguments.length) {
            var n2 = arguments[0], r2 = arguments[2], s2 = arguments[1], a2 = new nn();
            a2.add(n2);
            for (var o2 = new nn(); !a2.isEmpty() && s2 >= 0; ) {
              var u2 = a2.poll(), l2 = u2.getDistance();
              if (l2 >= s2) break;
              if (u2.isLeaves()) if (o2.size() < r2) o2.add(u2);
              else o2.peek().getDistance() > l2 && (o2.poll(), o2.add(u2)), s2 = o2.peek().getDistance();
              else u2.expandToQueue(a2, s2);
            }
            return i2.getItems(o2);
          }
        } }, { key: "createNode", value: function(t3) {
          return new gn(t3);
        } }, { key: "size", value: function() {
          return 0 === arguments.length ? f(i2, "size", this, 1).call(this) : f(i2, "size", this, 1).apply(this, arguments);
        } }, { key: "insert", value: function() {
          if (!(2 === arguments.length && arguments[1] instanceof Object && arguments[0] instanceof U)) return f(i2, "insert", this, 1).apply(this, arguments);
          var t3 = arguments[0], e2 = arguments[1];
          if (t3.isNull()) return null;
          f(i2, "insert", this, 1).call(this, t3, e2);
        } }, { key: "getIntersectsOp", value: function() {
          return i2.intersectsOp;
        } }, { key: "verticalSlices", value: function(t3, e2) {
          for (var n2 = Math.trunc(Math.ceil(t3.size() / e2)), i3 = new Array(e2).fill(null), r2 = t3.iterator(), s2 = 0; s2 < e2; s2++) {
            i3[s2] = new yt();
            for (var a2 = 0; r2.hasNext() && a2 < n2; ) {
              var o2 = r2.next();
              i3[s2].add(o2), a2++;
            }
          }
          return i3;
        } }, { key: "query", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return f(i2, "query", this, 1).call(this, t3);
          }
          if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            f(i2, "query", this, 1).call(this, e2, n2);
          }
        } }, { key: "getComparator", value: function() {
          return i2.yComparator;
        } }, { key: "createParentBoundablesFromVerticalSlice", value: function(t3, e2) {
          return f(i2, "createParentBoundables", this, 1).call(this, t3, e2);
        } }, { key: "remove", value: function() {
          if (2 === arguments.length && arguments[1] instanceof Object && arguments[0] instanceof U) {
            var t3 = arguments[0], e2 = arguments[1];
            return f(i2, "remove", this, 1).call(this, t3, e2);
          }
          return f(i2, "remove", this, 1).apply(this, arguments);
        } }, { key: "depth", value: function() {
          return 0 === arguments.length ? f(i2, "depth", this, 1).call(this) : f(i2, "depth", this, 1).apply(this, arguments);
        } }, { key: "createParentBoundables", value: function(t3, e2) {
          G.isTrue(!t3.isEmpty());
          var n2 = Math.trunc(Math.ceil(t3.size() / this.getNodeCapacity())), r2 = new yt(t3);
          an.sort(r2, i2.xComparator);
          var s2 = this.verticalSlices(r2, Math.trunc(Math.ceil(Math.sqrt(n2))));
          return this.createParentBoundablesFromVerticalSlices(s2, e2);
        } }, { key: "nearestNeighbour", value: function() {
          if (1 === arguments.length) {
            if (rt(arguments[0], cn)) {
              var t3 = arguments[0];
              if (this.isEmpty()) return null;
              var e2 = new un(this.getRoot(), this.getRoot(), t3);
              return this.nearestNeighbour(e2);
            }
            if (arguments[0] instanceof un) {
              var n2 = arguments[0], i3 = A.POSITIVE_INFINITY, r2 = null, s2 = new nn();
              for (s2.add(n2); !s2.isEmpty() && i3 > 0; ) {
                var a2 = s2.poll(), o2 = a2.getDistance();
                if (o2 >= i3) break;
                a2.isLeaves() ? (i3 = o2, r2 = a2) : a2.expandToQueue(s2, i3);
              }
              return null === r2 ? null : [r2.getBoundable(0).getItem(), r2.getBoundable(1).getItem()];
            }
          } else {
            if (2 === arguments.length) {
              var u2 = arguments[0], l2 = arguments[1];
              if (this.isEmpty() || u2.isEmpty()) return null;
              var h2 = new un(this.getRoot(), u2.getRoot(), l2);
              return this.nearestNeighbour(h2);
            }
            if (3 === arguments.length) {
              var c2 = arguments[2], f2 = new en(arguments[0], arguments[1]), g2 = new un(this.getRoot(), f2, c2);
              return this.nearestNeighbour(g2)[0];
            }
            if (4 === arguments.length) {
              var v2 = arguments[2], y2 = arguments[3], d2 = new en(arguments[0], arguments[1]), _2 = new un(this.getRoot(), d2, v2);
              return this.nearestNeighbourK(_2, y2);
            }
          }
        } }, { key: "isWithinDistance", value: function() {
          if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1], n2 = A.POSITIVE_INFINITY, i3 = new nn();
            for (i3.add(t3); !i3.isEmpty(); ) {
              var r2 = i3.poll(), s2 = r2.getDistance();
              if (s2 > e2) return false;
              if (r2.maximumDistance() <= e2) return true;
              if (r2.isLeaves()) {
                if ((n2 = s2) <= e2) return true;
              } else r2.expandToQueue(i3, n2);
            }
            return false;
          }
          if (3 === arguments.length) {
            var a2 = arguments[0], o2 = arguments[1], u2 = arguments[2], l2 = new un(this.getRoot(), a2.getRoot(), o2);
            return this.isWithinDistance(l2, u2);
          }
        } }, { key: "interfaces_", get: function() {
          return [rn, E];
        } }], [{ key: "constructor_", value: function() {
          if (0 === arguments.length) i2.constructor_.call(this, i2.DEFAULT_NODE_CAPACITY);
          else if (1 === arguments.length) {
            var t3 = arguments[0];
            hn.constructor_.call(this, t3);
          }
        } }, { key: "centreX", value: function(t3) {
          return i2.avg(t3.getMinX(), t3.getMaxX());
        } }, { key: "avg", value: function(t3, e2) {
          return (t3 + e2) / 2;
        } }, { key: "getItems", value: function(t3) {
          for (var e2 = new Array(t3.size()).fill(null), n2 = 0; !t3.isEmpty(); ) {
            var i3 = t3.poll();
            e2[n2] = i3.getBoundable(0).getItem(), n2++;
          }
          return e2;
        } }, { key: "centreY", value: function(t3) {
          return i2.avg(t3.getMinY(), t3.getMaxY());
        } }]);
      }(hn), gn = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "computeBounds", value: function() {
          for (var t3 = null, e2 = this.getChildBoundables().iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            null === t3 ? t3 = new U(n2.getBounds()) : t3.expandToInclude(n2.getBounds());
          }
          return t3;
        } }], [{ key: "constructor_", value: function() {
          var t3 = arguments[0];
          sn.constructor_.call(this, t3);
        } }]);
      }(sn);
      fn.STRtreeNode = gn, fn.xComparator = new (function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "interfaces_", get: function() {
          return [P];
        } }, { key: "compare", value: function(t2, e2) {
          return hn.compareDoubles(fn.centreX(t2.getBounds()), fn.centreX(e2.getBounds()));
        } }]);
      }())(), fn.yComparator = new (function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "interfaces_", get: function() {
          return [P];
        } }, { key: "compare", value: function(t2, e2) {
          return hn.compareDoubles(fn.centreY(t2.getBounds()), fn.centreY(e2.getBounds()));
        } }]);
      }())(), fn.intersectsOp = new (function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "interfaces_", get: function() {
          return [IntersectsOp];
        } }, { key: "intersects", value: function(t2, e2) {
          return t2.intersects(e2);
        } }]);
      }())(), fn.DEFAULT_NODE_CAPACITY = 10;
      var vn = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "relativeSign", value: function(t3, e2) {
          return t3 < e2 ? -1 : t3 > e2 ? 1 : 0;
        } }, { key: "compare", value: function(e2, n2, i2) {
          if (n2.equals2D(i2)) return 0;
          var r2 = t2.relativeSign(n2.x, i2.x), s2 = t2.relativeSign(n2.y, i2.y);
          switch (e2) {
            case 0:
              return t2.compareValue(r2, s2);
            case 1:
              return t2.compareValue(s2, r2);
            case 2:
              return t2.compareValue(s2, -r2);
            case 3:
              return t2.compareValue(-r2, s2);
            case 4:
              return t2.compareValue(-r2, -s2);
            case 5:
              return t2.compareValue(-s2, -r2);
            case 6:
              return t2.compareValue(-s2, r2);
            case 7:
              return t2.compareValue(r2, -s2);
          }
          return G.shouldNeverReachHere("invalid octant value"), 0;
        } }, { key: "compareValue", value: function(t3, e2) {
          return t3 < 0 ? -1 : t3 > 0 ? 1 : e2 < 0 ? -1 : e2 > 0 ? 1 : 0;
        } }]);
      }(), yn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getCoordinate", value: function() {
          return this.coord;
        } }, { key: "print", value: function(t2) {
          t2.print(this.coord), t2.print(" seg # = " + this.segmentIndex);
        } }, { key: "compareTo", value: function(t2) {
          var e2 = t2;
          return this.segmentIndex < e2.segmentIndex ? -1 : this.segmentIndex > e2.segmentIndex ? 1 : this.coord.equals2D(e2.coord) ? 0 : this._isInterior ? e2._isInterior ? vn.compare(this._segmentOctant, this.coord, e2.coord) : 1 : -1;
        } }, { key: "isEndPoint", value: function(t2) {
          return 0 === this.segmentIndex && !this._isInterior || this.segmentIndex === t2;
        } }, { key: "toString", value: function() {
          return this.segmentIndex + ":" + this.coord.toString();
        } }, { key: "isInterior", value: function() {
          return this._isInterior;
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          this._segString = null, this.coord = null, this.segmentIndex = null, this._segmentOctant = null, this._isInterior = null;
          var t2 = arguments[0], e2 = arguments[1], n2 = arguments[2], i2 = arguments[3];
          this._segString = t2, this.coord = new X(e2), this.segmentIndex = n2, this._segmentOctant = i2, this._isInterior = !e2.equals2D(t2.getCoordinate(n2));
        } }]);
      }(), dn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "hasNext", value: function() {
        } }, { key: "next", value: function() {
        } }, { key: "remove", value: function() {
        } }]);
      }(), _n = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getSplitCoordinates", value: function() {
          var t2 = new Zt();
          this.addEndpoints();
          for (var e2 = this.iterator(), n2 = e2.next(); e2.hasNext(); ) {
            var i2 = e2.next();
            this.addEdgeCoordinates(n2, i2, t2), n2 = i2;
          }
          return t2.toCoordinateArray();
        } }, { key: "addCollapsedNodes", value: function() {
          var t2 = new yt();
          this.findCollapsesFromInsertedNodes(t2), this.findCollapsesFromExistingVertices(t2);
          for (var e2 = t2.iterator(); e2.hasNext(); ) {
            var n2 = e2.next().intValue();
            this.add(this._edge.getCoordinate(n2), n2);
          }
        } }, { key: "createSplitEdgePts", value: function(t2, e2) {
          var n2 = e2.segmentIndex - t2.segmentIndex + 2;
          if (2 === n2) return [new X(t2.coord), new X(e2.coord)];
          var i2 = this._edge.getCoordinate(e2.segmentIndex), r2 = e2.isInterior() || !e2.coord.equals2D(i2);
          r2 || n2--;
          var s2 = new Array(n2).fill(null), a2 = 0;
          s2[a2++] = new X(t2.coord);
          for (var o2 = t2.segmentIndex + 1; o2 <= e2.segmentIndex; o2++) s2[a2++] = this._edge.getCoordinate(o2);
          return r2 && (s2[a2] = new X(e2.coord)), s2;
        } }, { key: "print", value: function(t2) {
          t2.println("Intersections:");
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            e2.next().print(t2);
          }
        } }, { key: "findCollapsesFromExistingVertices", value: function(t2) {
          for (var e2 = 0; e2 < this._edge.size() - 2; e2++) {
            var n2 = this._edge.getCoordinate(e2);
            this._edge.getCoordinate(e2 + 1);
            var i2 = this._edge.getCoordinate(e2 + 2);
            n2.equals2D(i2) && t2.add(at.valueOf(e2 + 1));
          }
        } }, { key: "addEdgeCoordinates", value: function(t2, e2, n2) {
          var i2 = this.createSplitEdgePts(t2, e2);
          n2.add(i2, false);
        } }, { key: "iterator", value: function() {
          return this._nodeMap.values().iterator();
        } }, { key: "addSplitEdges", value: function(t2) {
          this.addEndpoints(), this.addCollapsedNodes();
          for (var e2 = this.iterator(), n2 = e2.next(); e2.hasNext(); ) {
            var i2 = e2.next(), r2 = this.createSplitEdge(n2, i2);
            t2.add(r2), n2 = i2;
          }
        } }, { key: "findCollapseIndex", value: function(t2, e2, n2) {
          if (!t2.coord.equals2D(e2.coord)) return false;
          var i2 = e2.segmentIndex - t2.segmentIndex;
          return e2.isInterior() || i2--, 1 === i2 && (n2[0] = t2.segmentIndex + 1, true);
        } }, { key: "findCollapsesFromInsertedNodes", value: function(t2) {
          for (var e2 = new Array(1).fill(null), n2 = this.iterator(), i2 = n2.next(); n2.hasNext(); ) {
            var r2 = n2.next();
            this.findCollapseIndex(i2, r2, e2) && t2.add(at.valueOf(e2[0])), i2 = r2;
          }
        } }, { key: "getEdge", value: function() {
          return this._edge;
        } }, { key: "addEndpoints", value: function() {
          var t2 = this._edge.size() - 1;
          this.add(this._edge.getCoordinate(0), 0), this.add(this._edge.getCoordinate(t2), t2);
        } }, { key: "createSplitEdge", value: function(t2, e2) {
          var n2 = this.createSplitEdgePts(t2, e2);
          return new xn(n2, this._edge.getData());
        } }, { key: "add", value: function(t2, e2) {
          var n2 = new yn(this._edge, t2, e2, this._edge.getSegmentOctant(e2)), i2 = this._nodeMap.get(n2);
          return null !== i2 ? (G.isTrue(i2.coord.equals2D(t2), "Found equal nodes with different coordinates"), i2) : (this._nodeMap.put(n2, n2), n2);
        } }, { key: "checkSplitEdgesCorrectness", value: function(t2) {
          var e2 = this._edge.getCoordinates(), n2 = t2.get(0).getCoordinate(0);
          if (!n2.equals2D(e2[0])) throw new D("bad split edge start point at " + n2);
          var i2 = t2.get(t2.size() - 1).getCoordinates(), r2 = i2[i2.length - 1];
          if (!r2.equals2D(e2[e2.length - 1])) throw new D("bad split edge end point at " + r2);
        } }], [{ key: "constructor_", value: function() {
          this._nodeMap = new He(), this._edge = null;
          var t2 = arguments[0];
          this._edge = t2;
        } }]);
      }(), pn = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "octant", value: function() {
          if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
            var e2 = arguments[0], n2 = arguments[1];
            if (0 === e2 && 0 === n2) throw new m("Cannot compute the octant for point ( " + e2 + ", " + n2 + " )");
            var i2 = Math.abs(e2), r2 = Math.abs(n2);
            return e2 >= 0 ? n2 >= 0 ? i2 >= r2 ? 0 : 1 : i2 >= r2 ? 7 : 6 : n2 >= 0 ? i2 >= r2 ? 3 : 2 : i2 >= r2 ? 4 : 5;
          }
          if (arguments[0] instanceof X && arguments[1] instanceof X) {
            var s2 = arguments[0], a2 = arguments[1], o2 = a2.x - s2.x, u2 = a2.y - s2.y;
            if (0 === o2 && 0 === u2) throw new m("Cannot compute the octant for two identical points " + s2);
            return t2.octant(o2, u2);
          }
        } }]);
      }(), mn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "getCoordinates", value: function() {
        } }, { key: "size", value: function() {
        } }, { key: "getCoordinate", value: function(t2) {
        } }, { key: "isClosed", value: function() {
        } }, { key: "setData", value: function(t2) {
        } }, { key: "getData", value: function() {
        } }]);
      }(), kn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "addIntersection", value: function(t2, e2) {
        } }, { key: "interfaces_", get: function() {
          return [mn];
        } }]);
      }(), xn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getCoordinates", value: function() {
          return this._pts;
        } }, { key: "size", value: function() {
          return this._pts.length;
        } }, { key: "getCoordinate", value: function(t3) {
          return this._pts[t3];
        } }, { key: "isClosed", value: function() {
          return this._pts[0].equals(this._pts[this._pts.length - 1]);
        } }, { key: "getSegmentOctant", value: function(t3) {
          return t3 === this._pts.length - 1 ? -1 : this.safeOctant(this.getCoordinate(t3), this.getCoordinate(t3 + 1));
        } }, { key: "setData", value: function(t3) {
          this._data = t3;
        } }, { key: "safeOctant", value: function(t3, e2) {
          return t3.equals2D(e2) ? 0 : pn.octant(t3, e2);
        } }, { key: "getData", value: function() {
          return this._data;
        } }, { key: "addIntersection", value: function() {
          if (2 === arguments.length) {
            var t3 = arguments[0], e2 = arguments[1];
            this.addIntersectionNode(t3, e2);
          } else if (4 === arguments.length) {
            var n2 = arguments[1], i2 = arguments[3], r2 = new X(arguments[0].getIntersection(i2));
            this.addIntersection(r2, n2);
          }
        } }, { key: "toString", value: function() {
          return Ce.toLineString(new Qt(this._pts));
        } }, { key: "getNodeList", value: function() {
          return this._nodeList;
        } }, { key: "addIntersectionNode", value: function(t3, e2) {
          var n2 = e2, i2 = n2 + 1;
          if (i2 < this._pts.length) {
            var r2 = this._pts[i2];
            t3.equals2D(r2) && (n2 = i2);
          }
          return this._nodeList.add(t3, n2);
        } }, { key: "addIntersections", value: function(t3, e2, n2) {
          for (var i2 = 0; i2 < t3.getIntersectionNum(); i2++) this.addIntersection(t3, e2, n2, i2);
        } }, { key: "interfaces_", get: function() {
          return [kn];
        } }], [{ key: "constructor_", value: function() {
          this._nodeList = new _n(this), this._pts = null, this._data = null;
          var t3 = arguments[0], e2 = arguments[1];
          this._pts = t3, this._data = e2;
        } }, { key: "getNodedSubstrings", value: function() {
          if (1 === arguments.length) {
            var e2 = arguments[0], n2 = new yt();
            return t2.getNodedSubstrings(e2, n2), n2;
          }
          if (2 === arguments.length) for (var i2 = arguments[1], r2 = arguments[0].iterator(); r2.hasNext(); ) {
            r2.next().getNodeList().addSplitEdges(i2);
          }
        } }]);
      }(), In = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "minX", value: function() {
          return Math.min(this.p0.x, this.p1.x);
        } }, { key: "orientationIndex", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0], n2 = ct.index(this.p0, this.p1, e2.p0), i2 = ct.index(this.p0, this.p1, e2.p1);
            return n2 >= 0 && i2 >= 0 || n2 <= 0 && i2 <= 0 ? Math.max(n2, i2) : 0;
          }
          if (arguments[0] instanceof X) {
            var r2 = arguments[0];
            return ct.index(this.p0, this.p1, r2);
          }
        } }, { key: "toGeometry", value: function(t3) {
          return t3.createLineString([this.p0, this.p1]);
        } }, { key: "isVertical", value: function() {
          return this.p0.x === this.p1.x;
        } }, { key: "equals", value: function(e2) {
          if (!(e2 instanceof t2)) return false;
          var n2 = e2;
          return this.p0.equals(n2.p0) && this.p1.equals(n2.p1);
        } }, { key: "intersection", value: function(t3) {
          var e2 = new we();
          return e2.computeIntersection(this.p0, this.p1, t3.p0, t3.p1), e2.hasIntersection() ? e2.getIntersection(0) : null;
        } }, { key: "project", value: function() {
          if (arguments[0] instanceof X) {
            var e2 = arguments[0];
            if (e2.equals(this.p0) || e2.equals(this.p1)) return new X(e2);
            var n2 = this.projectionFactor(e2), i2 = new X();
            return i2.x = this.p0.x + n2 * (this.p1.x - this.p0.x), i2.y = this.p0.y + n2 * (this.p1.y - this.p0.y), i2;
          }
          if (arguments[0] instanceof t2) {
            var r2 = arguments[0], s2 = this.projectionFactor(r2.p0), a2 = this.projectionFactor(r2.p1);
            if (s2 >= 1 && a2 >= 1) return null;
            if (s2 <= 0 && a2 <= 0) return null;
            var o2 = this.project(r2.p0);
            s2 < 0 && (o2 = this.p0), s2 > 1 && (o2 = this.p1);
            var u2 = this.project(r2.p1);
            return a2 < 0 && (u2 = this.p0), a2 > 1 && (u2 = this.p1), new t2(o2, u2);
          }
        } }, { key: "normalize", value: function() {
          this.p1.compareTo(this.p0) < 0 && this.reverse();
        } }, { key: "angle", value: function() {
          return Math.atan2(this.p1.y - this.p0.y, this.p1.x - this.p0.x);
        } }, { key: "getCoordinate", value: function(t3) {
          return 0 === t3 ? this.p0 : this.p1;
        } }, { key: "distancePerpendicular", value: function(t3) {
          return xt.pointToLinePerpendicular(t3, this.p0, this.p1);
        } }, { key: "minY", value: function() {
          return Math.min(this.p0.y, this.p1.y);
        } }, { key: "midPoint", value: function() {
          return t2.midPoint(this.p0, this.p1);
        } }, { key: "projectionFactor", value: function(t3) {
          if (t3.equals(this.p0)) return 0;
          if (t3.equals(this.p1)) return 1;
          var e2 = this.p1.x - this.p0.x, n2 = this.p1.y - this.p0.y, i2 = e2 * e2 + n2 * n2;
          return i2 <= 0 ? A.NaN : ((t3.x - this.p0.x) * e2 + (t3.y - this.p0.y) * n2) / i2;
        } }, { key: "closestPoints", value: function(t3) {
          var e2 = this.intersection(t3);
          if (null !== e2) return [e2, e2];
          var n2 = new Array(2).fill(null), i2 = A.MAX_VALUE, r2 = null, s2 = this.closestPoint(t3.p0);
          i2 = s2.distance(t3.p0), n2[0] = s2, n2[1] = t3.p0;
          var a2 = this.closestPoint(t3.p1);
          (r2 = a2.distance(t3.p1)) < i2 && (i2 = r2, n2[0] = a2, n2[1] = t3.p1);
          var o2 = t3.closestPoint(this.p0);
          (r2 = o2.distance(this.p0)) < i2 && (i2 = r2, n2[0] = this.p0, n2[1] = o2);
          var u2 = t3.closestPoint(this.p1);
          return (r2 = u2.distance(this.p1)) < i2 && (i2 = r2, n2[0] = this.p1, n2[1] = u2), n2;
        } }, { key: "closestPoint", value: function(t3) {
          var e2 = this.projectionFactor(t3);
          return e2 > 0 && e2 < 1 ? this.project(t3) : this.p0.distance(t3) < this.p1.distance(t3) ? this.p0 : this.p1;
        } }, { key: "maxX", value: function() {
          return Math.max(this.p0.x, this.p1.x);
        } }, { key: "getLength", value: function() {
          return this.p0.distance(this.p1);
        } }, { key: "compareTo", value: function(t3) {
          var e2 = t3, n2 = this.p0.compareTo(e2.p0);
          return 0 !== n2 ? n2 : this.p1.compareTo(e2.p1);
        } }, { key: "reverse", value: function() {
          var t3 = this.p0;
          this.p0 = this.p1, this.p1 = t3;
        } }, { key: "equalsTopo", value: function(t3) {
          return this.p0.equals(t3.p0) && this.p1.equals(t3.p1) || this.p0.equals(t3.p1) && this.p1.equals(t3.p0);
        } }, { key: "lineIntersection", value: function(t3) {
          return pt.intersection(this.p0, this.p1, t3.p0, t3.p1);
        } }, { key: "maxY", value: function() {
          return Math.max(this.p0.y, this.p1.y);
        } }, { key: "pointAlongOffset", value: function(t3, e2) {
          var n2 = this.p0.x + t3 * (this.p1.x - this.p0.x), i2 = this.p0.y + t3 * (this.p1.y - this.p0.y), r2 = this.p1.x - this.p0.x, s2 = this.p1.y - this.p0.y, a2 = Math.sqrt(r2 * r2 + s2 * s2), o2 = 0, u2 = 0;
          if (0 !== e2) {
            if (a2 <= 0) throw new IllegalStateException("Cannot compute offset from zero-length line segment");
            o2 = e2 * r2 / a2, u2 = e2 * s2 / a2;
          }
          return new X(n2 - u2, i2 + o2);
        } }, { key: "setCoordinates", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            this.setCoordinates(t3.p0, t3.p1);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            this.p0.x = e2.x, this.p0.y = e2.y, this.p1.x = n2.x, this.p1.y = n2.y;
          }
        } }, { key: "segmentFraction", value: function(t3) {
          var e2 = this.projectionFactor(t3);
          return e2 < 0 ? e2 = 0 : (e2 > 1 || A.isNaN(e2)) && (e2 = 1), e2;
        } }, { key: "toString", value: function() {
          return "LINESTRING( " + this.p0.x + " " + this.p0.y + ", " + this.p1.x + " " + this.p1.y + ")";
        } }, { key: "isHorizontal", value: function() {
          return this.p0.y === this.p1.y;
        } }, { key: "reflect", value: function(t3) {
          var e2 = this.p1.getY() - this.p0.getY(), n2 = this.p0.getX() - this.p1.getX(), i2 = this.p0.getY() * (this.p1.getX() - this.p0.getX()) - this.p0.getX() * (this.p1.getY() - this.p0.getY()), r2 = e2 * e2 + n2 * n2, s2 = e2 * e2 - n2 * n2, a2 = t3.getX(), o2 = t3.getY();
          return new X((-s2 * a2 - 2 * e2 * n2 * o2 - 2 * e2 * i2) / r2, (s2 * o2 - 2 * e2 * n2 * a2 - 2 * n2 * i2) / r2);
        } }, { key: "distance", value: function() {
          if (arguments[0] instanceof t2) {
            var e2 = arguments[0];
            return xt.segmentToSegment(this.p0, this.p1, e2.p0, e2.p1);
          }
          if (arguments[0] instanceof X) {
            var n2 = arguments[0];
            return xt.pointToSegment(n2, this.p0, this.p1);
          }
        } }, { key: "pointAlong", value: function(t3) {
          var e2 = new X();
          return e2.x = this.p0.x + t3 * (this.p1.x - this.p0.x), e2.y = this.p0.y + t3 * (this.p1.y - this.p0.y), e2;
        } }, { key: "hashCode", value: function() {
          var t3 = A.doubleToLongBits(this.p0.x);
          t3 ^= 31 * A.doubleToLongBits(this.p0.y);
          var e2 = Math.trunc(t3) ^ Math.trunc(t3 >> 32), n2 = A.doubleToLongBits(this.p1.x);
          return n2 ^= 31 * A.doubleToLongBits(this.p1.y), e2 ^ (Math.trunc(n2) ^ Math.trunc(n2 >> 32));
        } }, { key: "interfaces_", get: function() {
          return [x, E];
        } }], [{ key: "constructor_", value: function() {
          if (this.p0 = null, this.p1 = null, 0 === arguments.length) t2.constructor_.call(this, new X(), new X());
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            t2.constructor_.call(this, e2.p0, e2.p1);
          } else if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1];
            this.p0 = n2, this.p1 = i2;
          } else if (4 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1], a2 = arguments[2], o2 = arguments[3];
            t2.constructor_.call(this, new X(r2, s2), new X(a2, o2));
          }
        } }, { key: "midPoint", value: function(t3, e2) {
          return new X((t3.x + e2.x) / 2, (t3.y + e2.y) / 2);
        } }]);
      }(), En = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "overlap", value: function() {
          if (2 === arguments.length) ;
          else if (4 === arguments.length) {
            var t2 = arguments[1], e2 = arguments[2], n2 = arguments[3];
            arguments[0].getLineSegment(t2, this._overlapSeg1), e2.getLineSegment(n2, this._overlapSeg2), this.overlap(this._overlapSeg1, this._overlapSeg2);
          }
        } }], [{ key: "constructor_", value: function() {
          this._overlapSeg1 = new In(), this._overlapSeg2 = new In();
        } }]);
      }(), Nn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getLineSegment", value: function(t2, e2) {
          e2.p0 = this._pts[t2], e2.p1 = this._pts[t2 + 1];
        } }, { key: "computeSelect", value: function(t2, e2, n2, i2) {
          var r2 = this._pts[e2], s2 = this._pts[n2];
          if (n2 - e2 == 1) return i2.select(this, e2), null;
          if (!t2.intersects(r2, s2)) return null;
          var a2 = Math.trunc((e2 + n2) / 2);
          e2 < a2 && this.computeSelect(t2, e2, a2, i2), a2 < n2 && this.computeSelect(t2, a2, n2, i2);
        } }, { key: "getCoordinates", value: function() {
          for (var t2 = new Array(this._end - this._start + 1).fill(null), e2 = 0, n2 = this._start; n2 <= this._end; n2++) t2[e2++] = this._pts[n2];
          return t2;
        } }, { key: "computeOverlaps", value: function() {
          if (2 === arguments.length) {
            var t2 = arguments[0], e2 = arguments[1];
            this.computeOverlaps(this._start, this._end, t2, t2._start, t2._end, e2);
          } else if (6 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1], r2 = arguments[2], s2 = arguments[3], a2 = arguments[4], o2 = arguments[5];
            if (i2 - n2 == 1 && a2 - s2 == 1) return o2.overlap(this, n2, r2, s2), null;
            if (!this.overlaps(n2, i2, r2, s2, a2)) return null;
            var u2 = Math.trunc((n2 + i2) / 2), l2 = Math.trunc((s2 + a2) / 2);
            n2 < u2 && (s2 < l2 && this.computeOverlaps(n2, u2, r2, s2, l2, o2), l2 < a2 && this.computeOverlaps(n2, u2, r2, l2, a2, o2)), u2 < i2 && (s2 < l2 && this.computeOverlaps(u2, i2, r2, s2, l2, o2), l2 < a2 && this.computeOverlaps(u2, i2, r2, l2, a2, o2));
          }
        } }, { key: "setId", value: function(t2) {
          this._id = t2;
        } }, { key: "select", value: function(t2, e2) {
          this.computeSelect(t2, this._start, this._end, e2);
        } }, { key: "getEnvelope", value: function() {
          if (null === this._env) {
            var t2 = this._pts[this._start], e2 = this._pts[this._end];
            this._env = new U(t2, e2);
          }
          return this._env;
        } }, { key: "overlaps", value: function(t2, e2, n2, i2, r2) {
          return U.intersects(this._pts[t2], this._pts[e2], n2._pts[i2], n2._pts[r2]);
        } }, { key: "getEndIndex", value: function() {
          return this._end;
        } }, { key: "getStartIndex", value: function() {
          return this._start;
        } }, { key: "getContext", value: function() {
          return this._context;
        } }, { key: "getId", value: function() {
          return this._id;
        } }], [{ key: "constructor_", value: function() {
          this._pts = null, this._start = null, this._end = null, this._env = null, this._context = null, this._id = null;
          var t2 = arguments[0], e2 = arguments[1], n2 = arguments[2], i2 = arguments[3];
          this._pts = t2, this._start = e2, this._end = n2, this._context = i2;
        } }]);
      }(), Tn = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "findChainEnd", value: function(t3, e2) {
          for (var n2 = e2; n2 < t3.length - 1 && t3[n2].equals2D(t3[n2 + 1]); ) n2++;
          if (n2 >= t3.length - 1) return t3.length - 1;
          for (var i2 = je.quadrant(t3[n2], t3[n2 + 1]), r2 = e2 + 1; r2 < t3.length; ) {
            if (!t3[r2 - 1].equals2D(t3[r2])) {
              if (je.quadrant(t3[r2 - 1], t3[r2]) !== i2) break;
            }
            r2++;
          }
          return r2 - 1;
        } }, { key: "getChains", value: function() {
          if (1 === arguments.length) {
            var e2 = arguments[0];
            return t2.getChains(e2, null);
          }
          if (2 === arguments.length) {
            var n2 = arguments[0], i2 = arguments[1], r2 = new yt(), s2 = 0;
            do {
              var a2 = t2.findChainEnd(n2, s2), o2 = new Nn(n2, s2, a2, i2);
              r2.add(o2), s2 = a2;
            } while (s2 < n2.length - 1);
            return r2;
          }
        } }]);
      }(), Sn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "computeNodes", value: function(t2) {
        } }, { key: "getNodedSubstrings", value: function() {
        } }]);
      }(), Ln = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "setSegmentIntersector", value: function(t2) {
          this._segInt = t2;
        } }, { key: "interfaces_", get: function() {
          return [Sn];
        } }], [{ key: "constructor_", value: function() {
          if (this._segInt = null, 0 === arguments.length) ;
          else if (1 === arguments.length) {
            var t2 = arguments[0];
            this.setSegmentIntersector(t2);
          }
        } }]);
      }(), Cn = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "getMonotoneChains", value: function() {
          return this._monoChains;
        } }, { key: "getNodedSubstrings", value: function() {
          return xn.getNodedSubstrings(this._nodedSegStrings);
        } }, { key: "getIndex", value: function() {
          return this._index;
        } }, { key: "add", value: function(t3) {
          for (var e2 = Tn.getChains(t3.getCoordinates(), t3).iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            n2.setId(this._idCounter++), this._index.insert(n2.getEnvelope(), n2), this._monoChains.add(n2);
          }
        } }, { key: "computeNodes", value: function(t3) {
          this._nodedSegStrings = t3;
          for (var e2 = t3.iterator(); e2.hasNext(); ) this.add(e2.next());
          this.intersectChains();
        } }, { key: "intersectChains", value: function() {
          for (var t3 = new Rn(this._segInt), e2 = this._monoChains.iterator(); e2.hasNext(); ) for (var n2 = e2.next(), i3 = this._index.query(n2.getEnvelope()).iterator(); i3.hasNext(); ) {
            var r2 = i3.next();
            if (r2.getId() > n2.getId() && (n2.computeOverlaps(r2, t3), this._nOverlaps++), this._segInt.isDone()) return null;
          }
        } }], [{ key: "constructor_", value: function() {
          if (this._monoChains = new yt(), this._index = new fn(), this._idCounter = 0, this._nodedSegStrings = null, this._nOverlaps = 0, 0 === arguments.length) ;
          else if (1 === arguments.length) {
            var t3 = arguments[0];
            Ln.constructor_.call(this, t3);
          }
        } }]);
      }(Ln), Rn = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "overlap", value: function() {
          if (4 !== arguments.length) return f(i2, "overlap", this, 1).apply(this, arguments);
          var t3 = arguments[1], e2 = arguments[2], n2 = arguments[3], r2 = arguments[0].getContext(), s2 = e2.getContext();
          this._si.processIntersections(r2, t3, s2, n2);
        } }], [{ key: "constructor_", value: function() {
          this._si = null;
          var t3 = arguments[0];
          this._si = t3;
        } }]);
      }(En);
      Cn.SegmentOverlapAction = Rn;
      var wn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "isDeletable", value: function(t3, e2, n2, i2) {
          var r2 = this._inputLine[t3], s2 = this._inputLine[e2], a2 = this._inputLine[n2];
          return !!this.isConcave(r2, s2, a2) && (!!this.isShallow(r2, s2, a2, i2) && this.isShallowSampled(r2, s2, t3, n2, i2));
        } }, { key: "deleteShallowConcavities", value: function() {
          for (var e2 = 1, n2 = this.findNextNonDeletedIndex(e2), i2 = this.findNextNonDeletedIndex(n2), r2 = false; i2 < this._inputLine.length; ) {
            var s2 = false;
            this.isDeletable(e2, n2, i2, this._distanceTol) && (this._isDeleted[n2] = t2.DELETE, s2 = true, r2 = true), e2 = s2 ? i2 : n2, n2 = this.findNextNonDeletedIndex(e2), i2 = this.findNextNonDeletedIndex(n2);
          }
          return r2;
        } }, { key: "isShallowConcavity", value: function(t3, e2, n2, i2) {
          return ct.index(t3, e2, n2) === this._angleOrientation && xt.pointToSegment(e2, t3, n2) < i2;
        } }, { key: "isShallowSampled", value: function(e2, n2, i2, r2, s2) {
          var a2 = Math.trunc((r2 - i2) / t2.NUM_PTS_TO_CHECK);
          a2 <= 0 && (a2 = 1);
          for (var o2 = i2; o2 < r2; o2 += a2) if (!this.isShallow(e2, n2, this._inputLine[o2], s2)) return false;
          return true;
        } }, { key: "isConcave", value: function(t3, e2, n2) {
          var i2 = ct.index(t3, e2, n2) === this._angleOrientation;
          return i2;
        } }, { key: "simplify", value: function(t3) {
          this._distanceTol = Math.abs(t3), t3 < 0 && (this._angleOrientation = ct.CLOCKWISE), this._isDeleted = new Array(this._inputLine.length).fill(null);
          var e2 = false;
          do {
            e2 = this.deleteShallowConcavities();
          } while (e2);
          return this.collapseLine();
        } }, { key: "findNextNonDeletedIndex", value: function(e2) {
          for (var n2 = e2 + 1; n2 < this._inputLine.length && this._isDeleted[n2] === t2.DELETE; ) n2++;
          return n2;
        } }, { key: "isShallow", value: function(t3, e2, n2, i2) {
          return xt.pointToSegment(e2, t3, n2) < i2;
        } }, { key: "collapseLine", value: function() {
          for (var e2 = new Zt(), n2 = 0; n2 < this._inputLine.length; n2++) this._isDeleted[n2] !== t2.DELETE && e2.add(this._inputLine[n2]);
          return e2.toCoordinateArray();
        } }], [{ key: "constructor_", value: function() {
          this._inputLine = null, this._distanceTol = null, this._isDeleted = null, this._angleOrientation = ct.COUNTERCLOCKWISE;
          var t3 = arguments[0];
          this._inputLine = t3;
        } }, { key: "simplify", value: function(e2, n2) {
          return new t2(e2).simplify(n2);
        } }]);
      }();
      wn.INIT = 0, wn.DELETE = 1, wn.KEEP = 1, wn.NUM_PTS_TO_CHECK = 10;
      var On = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getCoordinates", value: function() {
          return this._ptList.toArray(t2.COORDINATE_ARRAY_TYPE);
        } }, { key: "setPrecisionModel", value: function(t3) {
          this._precisionModel = t3;
        } }, { key: "addPt", value: function(t3) {
          var e2 = new X(t3);
          if (this._precisionModel.makePrecise(e2), this.isRedundant(e2)) return null;
          this._ptList.add(e2);
        } }, { key: "reverse", value: function() {
        } }, { key: "addPts", value: function(t3, e2) {
          if (e2) for (var n2 = 0; n2 < t3.length; n2++) this.addPt(t3[n2]);
          else for (var i2 = t3.length - 1; i2 >= 0; i2--) this.addPt(t3[i2]);
        } }, { key: "isRedundant", value: function(t3) {
          if (this._ptList.size() < 1) return false;
          var e2 = this._ptList.get(this._ptList.size() - 1);
          return t3.distance(e2) < this._minimimVertexDistance;
        } }, { key: "toString", value: function() {
          return new ae().createLineString(this.getCoordinates()).toString();
        } }, { key: "closeRing", value: function() {
          if (this._ptList.size() < 1) return null;
          var t3 = new X(this._ptList.get(0)), e2 = this._ptList.get(this._ptList.size() - 1);
          if (t3.equals(e2)) return null;
          this._ptList.add(t3);
        } }, { key: "setMinimumVertexDistance", value: function(t3) {
          this._minimimVertexDistance = t3;
        } }], [{ key: "constructor_", value: function() {
          this._ptList = null, this._precisionModel = null, this._minimimVertexDistance = 0, this._ptList = new yt();
        } }]);
      }();
      On.COORDINATE_ARRAY_TYPE = new Array(0).fill(null);
      var bn = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, null, [{ key: "toDegrees", value: function(t3) {
          return 180 * t3 / Math.PI;
        } }, { key: "normalize", value: function(e2) {
          for (; e2 > Math.PI; ) e2 -= t2.PI_TIMES_2;
          for (; e2 <= -Math.PI; ) e2 += t2.PI_TIMES_2;
          return e2;
        } }, { key: "angle", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return Math.atan2(t3.y, t3.x);
          }
          if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1], i2 = n2.x - e2.x, r2 = n2.y - e2.y;
            return Math.atan2(r2, i2);
          }
        } }, { key: "isAcute", value: function(t3, e2, n2) {
          var i2 = t3.x - e2.x, r2 = t3.y - e2.y;
          return i2 * (n2.x - e2.x) + r2 * (n2.y - e2.y) > 0;
        } }, { key: "isObtuse", value: function(t3, e2, n2) {
          var i2 = t3.x - e2.x, r2 = t3.y - e2.y;
          return i2 * (n2.x - e2.x) + r2 * (n2.y - e2.y) < 0;
        } }, { key: "interiorAngle", value: function(e2, n2, i2) {
          var r2 = t2.angle(n2, e2), s2 = t2.angle(n2, i2);
          return Math.abs(s2 - r2);
        } }, { key: "normalizePositive", value: function(e2) {
          if (e2 < 0) {
            for (; e2 < 0; ) e2 += t2.PI_TIMES_2;
            e2 >= t2.PI_TIMES_2 && (e2 = 0);
          } else {
            for (; e2 >= t2.PI_TIMES_2; ) e2 -= t2.PI_TIMES_2;
            e2 < 0 && (e2 = 0);
          }
          return e2;
        } }, { key: "angleBetween", value: function(e2, n2, i2) {
          var r2 = t2.angle(n2, e2), s2 = t2.angle(n2, i2);
          return t2.diff(r2, s2);
        } }, { key: "diff", value: function(t3, e2) {
          var n2 = null;
          return (n2 = t3 < e2 ? e2 - t3 : t3 - e2) > Math.PI && (n2 = 2 * Math.PI - n2), n2;
        } }, { key: "toRadians", value: function(t3) {
          return t3 * Math.PI / 180;
        } }, { key: "getTurn", value: function(e2, n2) {
          var i2 = Math.sin(n2 - e2);
          return i2 > 0 ? t2.COUNTERCLOCKWISE : i2 < 0 ? t2.CLOCKWISE : t2.NONE;
        } }, { key: "angleBetweenOriented", value: function(e2, n2, i2) {
          var r2 = t2.angle(n2, e2), s2 = t2.angle(n2, i2) - r2;
          return s2 <= -Math.PI ? s2 + t2.PI_TIMES_2 : s2 > Math.PI ? s2 - t2.PI_TIMES_2 : s2;
        } }]);
      }();
      bn.PI_TIMES_2 = 2 * Math.PI, bn.PI_OVER_2 = Math.PI / 2, bn.PI_OVER_4 = Math.PI / 4, bn.COUNTERCLOCKWISE = ct.COUNTERCLOCKWISE, bn.CLOCKWISE = ct.CLOCKWISE, bn.NONE = ct.COLLINEAR;
      var Mn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "addNextSegment", value: function(t3, e2) {
          if (this._s0 = this._s1, this._s1 = this._s2, this._s2 = t3, this._seg0.setCoordinates(this._s0, this._s1), this.computeOffsetSegment(this._seg0, this._side, this._distance, this._offset0), this._seg1.setCoordinates(this._s1, this._s2), this.computeOffsetSegment(this._seg1, this._side, this._distance, this._offset1), this._s1.equals(this._s2)) return null;
          var n2 = ct.index(this._s0, this._s1, this._s2), i2 = n2 === ct.CLOCKWISE && this._side === $.LEFT || n2 === ct.COUNTERCLOCKWISE && this._side === $.RIGHT;
          0 === n2 ? this.addCollinear(e2) : i2 ? this.addOutsideTurn(n2, e2) : this.addInsideTurn(n2, e2);
        } }, { key: "addLineEndCap", value: function(t3, e2) {
          var n2 = new In(t3, e2), i2 = new In();
          this.computeOffsetSegment(n2, $.LEFT, this._distance, i2);
          var r2 = new In();
          this.computeOffsetSegment(n2, $.RIGHT, this._distance, r2);
          var s2 = e2.x - t3.x, a2 = e2.y - t3.y, o2 = Math.atan2(a2, s2);
          switch (this._bufParams.getEndCapStyle()) {
            case _.CAP_ROUND:
              this._segList.addPt(i2.p1), this.addDirectedFillet(e2, o2 + Math.PI / 2, o2 - Math.PI / 2, ct.CLOCKWISE, this._distance), this._segList.addPt(r2.p1);
              break;
            case _.CAP_FLAT:
              this._segList.addPt(i2.p1), this._segList.addPt(r2.p1);
              break;
            case _.CAP_SQUARE:
              var u2 = new X();
              u2.x = Math.abs(this._distance) * Math.cos(o2), u2.y = Math.abs(this._distance) * Math.sin(o2);
              var l2 = new X(i2.p1.x + u2.x, i2.p1.y + u2.y), h2 = new X(r2.p1.x + u2.x, r2.p1.y + u2.y);
              this._segList.addPt(l2), this._segList.addPt(h2);
          }
        } }, { key: "getCoordinates", value: function() {
          return this._segList.getCoordinates();
        } }, { key: "addMitreJoin", value: function(t3, e2, n2, i2) {
          var r2 = pt.intersection(e2.p0, e2.p1, n2.p0, n2.p1);
          if (null !== r2 && (i2 <= 0 ? 1 : r2.distance(t3) / Math.abs(i2)) <= this._bufParams.getMitreLimit()) return this._segList.addPt(r2), null;
          this.addLimitedMitreJoin(e2, n2, i2, this._bufParams.getMitreLimit());
        } }, { key: "addOutsideTurn", value: function(e2, n2) {
          if (this._offset0.p1.distance(this._offset1.p0) < this._distance * t2.OFFSET_SEGMENT_SEPARATION_FACTOR) return this._segList.addPt(this._offset0.p1), null;
          this._bufParams.getJoinStyle() === _.JOIN_MITRE ? this.addMitreJoin(this._s1, this._offset0, this._offset1, this._distance) : this._bufParams.getJoinStyle() === _.JOIN_BEVEL ? this.addBevelJoin(this._offset0, this._offset1) : (n2 && this._segList.addPt(this._offset0.p1), this.addCornerFillet(this._s1, this._offset0.p1, this._offset1.p0, e2, this._distance), this._segList.addPt(this._offset1.p0));
        } }, { key: "createSquare", value: function(t3) {
          this._segList.addPt(new X(t3.x + this._distance, t3.y + this._distance)), this._segList.addPt(new X(t3.x + this._distance, t3.y - this._distance)), this._segList.addPt(new X(t3.x - this._distance, t3.y - this._distance)), this._segList.addPt(new X(t3.x - this._distance, t3.y + this._distance)), this._segList.closeRing();
        } }, { key: "addSegments", value: function(t3, e2) {
          this._segList.addPts(t3, e2);
        } }, { key: "addFirstSegment", value: function() {
          this._segList.addPt(this._offset1.p0);
        } }, { key: "addCornerFillet", value: function(t3, e2, n2, i2, r2) {
          var s2 = e2.x - t3.x, a2 = e2.y - t3.y, o2 = Math.atan2(a2, s2), u2 = n2.x - t3.x, l2 = n2.y - t3.y, h2 = Math.atan2(l2, u2);
          i2 === ct.CLOCKWISE ? o2 <= h2 && (o2 += 2 * Math.PI) : o2 >= h2 && (o2 -= 2 * Math.PI), this._segList.addPt(e2), this.addDirectedFillet(t3, o2, h2, i2, r2), this._segList.addPt(n2);
        } }, { key: "addLastSegment", value: function() {
          this._segList.addPt(this._offset1.p1);
        } }, { key: "initSideSegments", value: function(t3, e2, n2) {
          this._s1 = t3, this._s2 = e2, this._side = n2, this._seg1.setCoordinates(t3, e2), this.computeOffsetSegment(this._seg1, n2, this._distance, this._offset1);
        } }, { key: "addLimitedMitreJoin", value: function(t3, e2, n2, i2) {
          var r2 = this._seg0.p1, s2 = bn.angle(r2, this._seg0.p0), a2 = bn.angleBetweenOriented(this._seg0.p0, r2, this._seg1.p1) / 2, o2 = bn.normalize(s2 + a2), u2 = bn.normalize(o2 + Math.PI), l2 = i2 * n2, h2 = n2 - l2 * Math.abs(Math.sin(a2)), c2 = r2.x + l2 * Math.cos(u2), f2 = r2.y + l2 * Math.sin(u2), g2 = new X(c2, f2), v2 = new In(r2, g2), y2 = v2.pointAlongOffset(1, h2), d2 = v2.pointAlongOffset(1, -h2);
          this._side === $.LEFT ? (this._segList.addPt(y2), this._segList.addPt(d2)) : (this._segList.addPt(d2), this._segList.addPt(y2));
        } }, { key: "addDirectedFillet", value: function(t3, e2, n2, i2, r2) {
          var s2 = i2 === ct.CLOCKWISE ? -1 : 1, a2 = Math.abs(e2 - n2), o2 = Math.trunc(a2 / this._filletAngleQuantum + 0.5);
          if (o2 < 1) return null;
          for (var u2 = a2 / o2, l2 = new X(), h2 = 0; h2 < o2; h2++) {
            var c2 = e2 + s2 * h2 * u2;
            l2.x = t3.x + r2 * Math.cos(c2), l2.y = t3.y + r2 * Math.sin(c2), this._segList.addPt(l2);
          }
        } }, { key: "computeOffsetSegment", value: function(t3, e2, n2, i2) {
          var r2 = e2 === $.LEFT ? 1 : -1, s2 = t3.p1.x - t3.p0.x, a2 = t3.p1.y - t3.p0.y, o2 = Math.sqrt(s2 * s2 + a2 * a2), u2 = r2 * n2 * s2 / o2, l2 = r2 * n2 * a2 / o2;
          i2.p0.x = t3.p0.x - l2, i2.p0.y = t3.p0.y + u2, i2.p1.x = t3.p1.x - l2, i2.p1.y = t3.p1.y + u2;
        } }, { key: "addInsideTurn", value: function(e2, n2) {
          if (this._li.computeIntersection(this._offset0.p0, this._offset0.p1, this._offset1.p0, this._offset1.p1), this._li.hasIntersection()) this._segList.addPt(this._li.getIntersection(0));
          else if (this._hasNarrowConcaveAngle = true, this._offset0.p1.distance(this._offset1.p0) < this._distance * t2.INSIDE_TURN_VERTEX_SNAP_DISTANCE_FACTOR) this._segList.addPt(this._offset0.p1);
          else {
            if (this._segList.addPt(this._offset0.p1), this._closingSegLengthFactor > 0) {
              var i2 = new X((this._closingSegLengthFactor * this._offset0.p1.x + this._s1.x) / (this._closingSegLengthFactor + 1), (this._closingSegLengthFactor * this._offset0.p1.y + this._s1.y) / (this._closingSegLengthFactor + 1));
              this._segList.addPt(i2);
              var r2 = new X((this._closingSegLengthFactor * this._offset1.p0.x + this._s1.x) / (this._closingSegLengthFactor + 1), (this._closingSegLengthFactor * this._offset1.p0.y + this._s1.y) / (this._closingSegLengthFactor + 1));
              this._segList.addPt(r2);
            } else this._segList.addPt(this._s1);
            this._segList.addPt(this._offset1.p0);
          }
        } }, { key: "createCircle", value: function(t3) {
          var e2 = new X(t3.x + this._distance, t3.y);
          this._segList.addPt(e2), this.addDirectedFillet(t3, 0, 2 * Math.PI, -1, this._distance), this._segList.closeRing();
        } }, { key: "addBevelJoin", value: function(t3, e2) {
          this._segList.addPt(t3.p1), this._segList.addPt(e2.p0);
        } }, { key: "init", value: function(e2) {
          this._distance = e2, this._maxCurveSegmentError = e2 * (1 - Math.cos(this._filletAngleQuantum / 2)), this._segList = new On(), this._segList.setPrecisionModel(this._precisionModel), this._segList.setMinimumVertexDistance(e2 * t2.CURVE_VERTEX_SNAP_DISTANCE_FACTOR);
        } }, { key: "addCollinear", value: function(t3) {
          this._li.computeIntersection(this._s0, this._s1, this._s1, this._s2), this._li.getIntersectionNum() >= 2 && (this._bufParams.getJoinStyle() === _.JOIN_BEVEL || this._bufParams.getJoinStyle() === _.JOIN_MITRE ? (t3 && this._segList.addPt(this._offset0.p1), this._segList.addPt(this._offset1.p0)) : this.addCornerFillet(this._s1, this._offset0.p1, this._offset1.p0, ct.CLOCKWISE, this._distance));
        } }, { key: "closeRing", value: function() {
          this._segList.closeRing();
        } }, { key: "hasNarrowConcaveAngle", value: function() {
          return this._hasNarrowConcaveAngle;
        } }], [{ key: "constructor_", value: function() {
          this._maxCurveSegmentError = 0, this._filletAngleQuantum = null, this._closingSegLengthFactor = 1, this._segList = null, this._distance = 0, this._precisionModel = null, this._bufParams = null, this._li = null, this._s0 = null, this._s1 = null, this._s2 = null, this._seg0 = new In(), this._seg1 = new In(), this._offset0 = new In(), this._offset1 = new In(), this._side = 0, this._hasNarrowConcaveAngle = false;
          var e2 = arguments[0], n2 = arguments[1], i2 = arguments[2];
          this._precisionModel = e2, this._bufParams = n2, this._li = new we(), this._filletAngleQuantum = Math.PI / 2 / n2.getQuadrantSegments(), n2.getQuadrantSegments() >= 8 && n2.getJoinStyle() === _.JOIN_ROUND && (this._closingSegLengthFactor = t2.MAX_CLOSING_SEG_LEN_FACTOR), this.init(i2);
        } }]);
      }();
      Mn.OFFSET_SEGMENT_SEPARATION_FACTOR = 1e-3, Mn.INSIDE_TURN_VERTEX_SNAP_DISTANCE_FACTOR = 1e-3, Mn.CURVE_VERTEX_SNAP_DISTANCE_FACTOR = 1e-6, Mn.MAX_CLOSING_SEG_LEN_FACTOR = 80;
      var An = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getOffsetCurve", value: function(t3, e2) {
          if (this._distance = e2, 0 === e2) return null;
          var n2 = e2 < 0, i2 = Math.abs(e2), r2 = this.getSegGen(i2);
          t3.length <= 1 ? this.computePointCurve(t3[0], r2) : this.computeOffsetCurve(t3, n2, r2);
          var s2 = r2.getCoordinates();
          return n2 && jt.reverse(s2), s2;
        } }, { key: "computeSingleSidedBufferCurve", value: function(t3, e2, n2) {
          var i2 = this.simplifyTolerance(this._distance);
          if (e2) {
            n2.addSegments(t3, true);
            var r2 = wn.simplify(t3, -i2), s2 = r2.length - 1;
            n2.initSideSegments(r2[s2], r2[s2 - 1], $.LEFT), n2.addFirstSegment();
            for (var a2 = s2 - 2; a2 >= 0; a2--) n2.addNextSegment(r2[a2], true);
          } else {
            n2.addSegments(t3, false);
            var o2 = wn.simplify(t3, i2), u2 = o2.length - 1;
            n2.initSideSegments(o2[0], o2[1], $.LEFT), n2.addFirstSegment();
            for (var l2 = 2; l2 <= u2; l2++) n2.addNextSegment(o2[l2], true);
          }
          n2.addLastSegment(), n2.closeRing();
        } }, { key: "computeRingBufferCurve", value: function(t3, e2, n2) {
          var i2 = this.simplifyTolerance(this._distance);
          e2 === $.RIGHT && (i2 = -i2);
          var r2 = wn.simplify(t3, i2), s2 = r2.length - 1;
          n2.initSideSegments(r2[s2 - 1], r2[0], e2);
          for (var a2 = 1; a2 <= s2; a2++) {
            var o2 = 1 !== a2;
            n2.addNextSegment(r2[a2], o2);
          }
          n2.closeRing();
        } }, { key: "computeLineBufferCurve", value: function(t3, e2) {
          var n2 = this.simplifyTolerance(this._distance), i2 = wn.simplify(t3, n2), r2 = i2.length - 1;
          e2.initSideSegments(i2[0], i2[1], $.LEFT);
          for (var s2 = 2; s2 <= r2; s2++) e2.addNextSegment(i2[s2], true);
          e2.addLastSegment(), e2.addLineEndCap(i2[r2 - 1], i2[r2]);
          var a2 = wn.simplify(t3, -n2), o2 = a2.length - 1;
          e2.initSideSegments(a2[o2], a2[o2 - 1], $.LEFT);
          for (var u2 = o2 - 2; u2 >= 0; u2--) e2.addNextSegment(a2[u2], true);
          e2.addLastSegment(), e2.addLineEndCap(a2[1], a2[0]), e2.closeRing();
        } }, { key: "computePointCurve", value: function(t3, e2) {
          switch (this._bufParams.getEndCapStyle()) {
            case _.CAP_ROUND:
              e2.createCircle(t3);
              break;
            case _.CAP_SQUARE:
              e2.createSquare(t3);
          }
        } }, { key: "getLineCurve", value: function(t3, e2) {
          if (this._distance = e2, this.isLineOffsetEmpty(e2)) return null;
          var n2 = Math.abs(e2), i2 = this.getSegGen(n2);
          if (t3.length <= 1) this.computePointCurve(t3[0], i2);
          else if (this._bufParams.isSingleSided()) {
            var r2 = e2 < 0;
            this.computeSingleSidedBufferCurve(t3, r2, i2);
          } else this.computeLineBufferCurve(t3, i2);
          return i2.getCoordinates();
        } }, { key: "getBufferParameters", value: function() {
          return this._bufParams;
        } }, { key: "simplifyTolerance", value: function(t3) {
          return t3 * this._bufParams.getSimplifyFactor();
        } }, { key: "getRingCurve", value: function(e2, n2, i2) {
          if (this._distance = i2, e2.length <= 2) return this.getLineCurve(e2, i2);
          if (0 === i2) return t2.copyCoordinates(e2);
          var r2 = this.getSegGen(i2);
          return this.computeRingBufferCurve(e2, n2, r2), r2.getCoordinates();
        } }, { key: "computeOffsetCurve", value: function(t3, e2, n2) {
          var i2 = this.simplifyTolerance(this._distance);
          if (e2) {
            var r2 = wn.simplify(t3, -i2), s2 = r2.length - 1;
            n2.initSideSegments(r2[s2], r2[s2 - 1], $.LEFT), n2.addFirstSegment();
            for (var a2 = s2 - 2; a2 >= 0; a2--) n2.addNextSegment(r2[a2], true);
          } else {
            var o2 = wn.simplify(t3, i2), u2 = o2.length - 1;
            n2.initSideSegments(o2[0], o2[1], $.LEFT), n2.addFirstSegment();
            for (var l2 = 2; l2 <= u2; l2++) n2.addNextSegment(o2[l2], true);
          }
          n2.addLastSegment();
        } }, { key: "isLineOffsetEmpty", value: function(t3) {
          return 0 === t3 || t3 < 0 && !this._bufParams.isSingleSided();
        } }, { key: "getSegGen", value: function(t3) {
          return new Mn(this._precisionModel, this._bufParams, t3);
        } }], [{ key: "constructor_", value: function() {
          this._distance = 0, this._precisionModel = null, this._bufParams = null;
          var t3 = arguments[0], e2 = arguments[1];
          this._precisionModel = t3, this._bufParams = e2;
        } }, { key: "copyCoordinates", value: function(t3) {
          for (var e2 = new Array(t3.length).fill(null), n2 = 0; n2 < e2.length; n2++) e2[n2] = new X(t3[n2]);
          return e2;
        } }]);
      }(), Pn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "findStabbedSegments", value: function() {
          if (1 === arguments.length) {
            for (var t2 = arguments[0], e2 = new yt(), n2 = this._subgraphs.iterator(); n2.hasNext(); ) {
              var i2 = n2.next(), r2 = i2.getEnvelope();
              t2.y < r2.getMinY() || t2.y > r2.getMaxY() || this.findStabbedSegments(t2, i2.getDirectedEdges(), e2);
            }
            return e2;
          }
          if (3 === arguments.length) {
            if (rt(arguments[2], nt) && arguments[0] instanceof X && arguments[1] instanceof Ke) for (var s2 = arguments[0], a2 = arguments[1], o2 = arguments[2], u2 = a2.getEdge().getCoordinates(), l2 = 0; l2 < u2.length - 1; l2++) {
              if (this._seg.p0 = u2[l2], this._seg.p1 = u2[l2 + 1], this._seg.p0.y > this._seg.p1.y && this._seg.reverse(), !(Math.max(this._seg.p0.x, this._seg.p1.x) < s2.x || this._seg.isHorizontal() || s2.y < this._seg.p0.y || s2.y > this._seg.p1.y || ct.index(this._seg.p0, this._seg.p1, s2) === ct.RIGHT)) {
                var h2 = a2.getDepth($.LEFT);
                this._seg.p0.equals(u2[l2]) || (h2 = a2.getDepth($.RIGHT));
                var c2 = new Dn(this._seg, h2);
                o2.add(c2);
              }
            }
            else if (rt(arguments[2], nt) && arguments[0] instanceof X && rt(arguments[1], nt)) for (var f2 = arguments[0], g2 = arguments[2], v2 = arguments[1].iterator(); v2.hasNext(); ) {
              var y2 = v2.next();
              y2.isForward() && this.findStabbedSegments(f2, y2, g2);
            }
          }
        } }, { key: "getDepth", value: function(t2) {
          var e2 = this.findStabbedSegments(t2);
          return 0 === e2.size() ? 0 : an.min(e2)._leftDepth;
        } }], [{ key: "constructor_", value: function() {
          this._subgraphs = null, this._seg = new In();
          var t2 = arguments[0];
          this._subgraphs = t2;
        } }]);
      }(), Dn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "compareTo", value: function(t2) {
          var e2 = t2;
          if (this._upwardSeg.minX() >= e2._upwardSeg.maxX()) return 1;
          if (this._upwardSeg.maxX() <= e2._upwardSeg.minX()) return -1;
          var n2 = this._upwardSeg.orientationIndex(e2._upwardSeg);
          return 0 !== n2 || 0 !== (n2 = -1 * e2._upwardSeg.orientationIndex(this._upwardSeg)) ? n2 : this._upwardSeg.compareTo(e2._upwardSeg);
        } }, { key: "compareX", value: function(t2, e2) {
          var n2 = t2.p0.compareTo(e2.p0);
          return 0 !== n2 ? n2 : t2.p1.compareTo(e2.p1);
        } }, { key: "toString", value: function() {
          return this._upwardSeg.toString();
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          this._upwardSeg = null, this._leftDepth = null;
          var t2 = arguments[0], e2 = arguments[1];
          this._upwardSeg = new In(t2), this._leftDepth = e2;
        } }]);
      }();
      Pn.DepthSegment = Dn;
      var Fn = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, null, [{ key: "constructor_", value: function() {
          p.constructor_.call(this, "Projective point not representable on the Cartesian plane.");
        } }]);
      }(p), Gn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getY", value: function() {
          var t3 = this.y / this.w;
          if (A.isNaN(t3) || A.isInfinite(t3)) throw new Fn();
          return t3;
        } }, { key: "getX", value: function() {
          var t3 = this.x / this.w;
          if (A.isNaN(t3) || A.isInfinite(t3)) throw new Fn();
          return t3;
        } }, { key: "getCoordinate", value: function() {
          var t3 = new X();
          return t3.x = this.getX(), t3.y = this.getY(), t3;
        } }], [{ key: "constructor_", value: function() {
          if (this.x = null, this.y = null, this.w = null, 0 === arguments.length) this.x = 0, this.y = 0, this.w = 1;
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            this.x = e2.x, this.y = e2.y, this.w = 1;
          } else if (2 === arguments.length) {
            if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
              var n2 = arguments[0], i2 = arguments[1];
              this.x = n2, this.y = i2, this.w = 1;
            } else if (arguments[0] instanceof t2 && arguments[1] instanceof t2) {
              var r2 = arguments[0], s2 = arguments[1];
              this.x = r2.y * s2.w - s2.y * r2.w, this.y = s2.x * r2.w - r2.x * s2.w, this.w = r2.x * s2.y - s2.x * r2.y;
            } else if (arguments[0] instanceof X && arguments[1] instanceof X) {
              var a2 = arguments[0], o2 = arguments[1];
              this.x = a2.y - o2.y, this.y = o2.x - a2.x, this.w = a2.x * o2.y - o2.x * a2.y;
            }
          } else if (3 === arguments.length) {
            var u2 = arguments[0], l2 = arguments[1], h2 = arguments[2];
            this.x = u2, this.y = l2, this.w = h2;
          } else if (4 === arguments.length) {
            var c2 = arguments[0], f2 = arguments[1], g2 = arguments[2], v2 = arguments[3], y2 = c2.y - f2.y, d2 = f2.x - c2.x, _2 = c2.x * f2.y - f2.x * c2.y, p2 = g2.y - v2.y, m2 = v2.x - g2.x, k2 = g2.x * v2.y - v2.x * g2.y;
            this.x = d2 * k2 - m2 * _2, this.y = p2 * _2 - y2 * k2, this.w = y2 * m2 - p2 * d2;
          }
        } }]);
      }(), qn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "area", value: function() {
          return t2.area(this.p0, this.p1, this.p2);
        } }, { key: "signedArea", value: function() {
          return t2.signedArea(this.p0, this.p1, this.p2);
        } }, { key: "interpolateZ", value: function(e2) {
          if (null === e2) throw new m("Supplied point is null.");
          return t2.interpolateZ(e2, this.p0, this.p1, this.p2);
        } }, { key: "longestSideLength", value: function() {
          return t2.longestSideLength(this.p0, this.p1, this.p2);
        } }, { key: "isAcute", value: function() {
          return t2.isAcute(this.p0, this.p1, this.p2);
        } }, { key: "circumcentre", value: function() {
          return t2.circumcentre(this.p0, this.p1, this.p2);
        } }, { key: "area3D", value: function() {
          return t2.area3D(this.p0, this.p1, this.p2);
        } }, { key: "centroid", value: function() {
          return t2.centroid(this.p0, this.p1, this.p2);
        } }, { key: "inCentre", value: function() {
          return t2.inCentre(this.p0, this.p1, this.p2);
        } }], [{ key: "constructor_", value: function() {
          this.p0 = null, this.p1 = null, this.p2 = null;
          var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          this.p0 = t3, this.p1 = e2, this.p2 = n2;
        } }, { key: "area", value: function(t3, e2, n2) {
          return Math.abs(((n2.x - t3.x) * (e2.y - t3.y) - (e2.x - t3.x) * (n2.y - t3.y)) / 2);
        } }, { key: "signedArea", value: function(t3, e2, n2) {
          return ((n2.x - t3.x) * (e2.y - t3.y) - (e2.x - t3.x) * (n2.y - t3.y)) / 2;
        } }, { key: "det", value: function(t3, e2, n2, i2) {
          return t3 * i2 - e2 * n2;
        } }, { key: "interpolateZ", value: function(t3, e2, n2, i2) {
          var r2 = e2.x, s2 = e2.y, a2 = n2.x - r2, o2 = i2.x - r2, u2 = n2.y - s2, l2 = i2.y - s2, h2 = a2 * l2 - o2 * u2, c2 = t3.x - r2, f2 = t3.y - s2, g2 = (l2 * c2 - o2 * f2) / h2, v2 = (-u2 * c2 + a2 * f2) / h2;
          return e2.getZ() + g2 * (n2.getZ() - e2.getZ()) + v2 * (i2.getZ() - e2.getZ());
        } }, { key: "longestSideLength", value: function(t3, e2, n2) {
          var i2 = t3.distance(e2), r2 = e2.distance(n2), s2 = n2.distance(t3), a2 = i2;
          return r2 > a2 && (a2 = r2), s2 > a2 && (a2 = s2), a2;
        } }, { key: "circumcentreDD", value: function(t3, e2, n2) {
          var i2 = ut.valueOf(t3.x).subtract(n2.x), r2 = ut.valueOf(t3.y).subtract(n2.y), s2 = ut.valueOf(e2.x).subtract(n2.x), a2 = ut.valueOf(e2.y).subtract(n2.y), o2 = ut.determinant(i2, r2, s2, a2).multiply(2), u2 = i2.sqr().add(r2.sqr()), l2 = s2.sqr().add(a2.sqr()), h2 = ut.determinant(r2, u2, a2, l2), c2 = ut.determinant(i2, u2, s2, l2), f2 = ut.valueOf(n2.x).subtract(h2.divide(o2)).doubleValue(), g2 = ut.valueOf(n2.y).add(c2.divide(o2)).doubleValue();
          return new X(f2, g2);
        } }, { key: "isAcute", value: function(t3, e2, n2) {
          return !!bn.isAcute(t3, e2, n2) && (!!bn.isAcute(e2, n2, t3) && !!bn.isAcute(n2, t3, e2));
        } }, { key: "circumcentre", value: function(e2, n2, i2) {
          var r2 = i2.x, s2 = i2.y, a2 = e2.x - r2, o2 = e2.y - s2, u2 = n2.x - r2, l2 = n2.y - s2, h2 = 2 * t2.det(a2, o2, u2, l2), c2 = t2.det(o2, a2 * a2 + o2 * o2, l2, u2 * u2 + l2 * l2), f2 = t2.det(a2, a2 * a2 + o2 * o2, u2, u2 * u2 + l2 * l2);
          return new X(r2 - c2 / h2, s2 + f2 / h2);
        } }, { key: "perpendicularBisector", value: function(t3, e2) {
          var n2 = e2.x - t3.x, i2 = e2.y - t3.y, r2 = new Gn(t3.x + n2 / 2, t3.y + i2 / 2, 1), s2 = new Gn(t3.x - i2 + n2 / 2, t3.y + n2 + i2 / 2, 1);
          return new Gn(r2, s2);
        } }, { key: "angleBisector", value: function(t3, e2, n2) {
          var i2 = e2.distance(t3), r2 = i2 / (i2 + e2.distance(n2)), s2 = n2.x - t3.x, a2 = n2.y - t3.y;
          return new X(t3.x + r2 * s2, t3.y + r2 * a2);
        } }, { key: "area3D", value: function(t3, e2, n2) {
          var i2 = e2.x - t3.x, r2 = e2.y - t3.y, s2 = e2.getZ() - t3.getZ(), a2 = n2.x - t3.x, o2 = n2.y - t3.y, u2 = n2.getZ() - t3.getZ(), l2 = r2 * u2 - s2 * o2, h2 = s2 * a2 - i2 * u2, c2 = i2 * o2 - r2 * a2, f2 = l2 * l2 + h2 * h2 + c2 * c2, g2 = Math.sqrt(f2) / 2;
          return g2;
        } }, { key: "centroid", value: function(t3, e2, n2) {
          var i2 = (t3.x + e2.x + n2.x) / 3, r2 = (t3.y + e2.y + n2.y) / 3;
          return new X(i2, r2);
        } }, { key: "inCentre", value: function(t3, e2, n2) {
          var i2 = e2.distance(n2), r2 = t3.distance(n2), s2 = t3.distance(e2), a2 = i2 + r2 + s2, o2 = (i2 * t3.x + r2 * e2.x + s2 * n2.x) / a2, u2 = (i2 * t3.y + r2 * e2.y + s2 * n2.y) / a2;
          return new X(o2, u2);
        } }]);
      }(), Yn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "addRingSide", value: function(t2, e2, n2, i2, r2) {
          if (0 === e2 && t2.length < Xt.MINIMUM_VALID_SIZE) return null;
          var s2 = i2, a2 = r2;
          t2.length >= Xt.MINIMUM_VALID_SIZE && ct.isCCW(t2) && (s2 = r2, a2 = i2, n2 = $.opposite(n2));
          var o2 = this._curveBuilder.getRingCurve(t2, n2, e2);
          this.addCurve(o2, s2, a2);
        } }, { key: "addRingBothSides", value: function(t2, e2) {
          this.addRingSide(t2, e2, $.LEFT, H.EXTERIOR, H.INTERIOR), this.addRingSide(t2, e2, $.RIGHT, H.INTERIOR, H.EXTERIOR);
        } }, { key: "addPoint", value: function(t2) {
          if (this._distance <= 0) return null;
          var e2 = t2.getCoordinates(), n2 = this._curveBuilder.getLineCurve(e2, this._distance);
          this.addCurve(n2, H.EXTERIOR, H.INTERIOR);
        } }, { key: "addPolygon", value: function(t2) {
          var e2 = this._distance, n2 = $.LEFT;
          this._distance < 0 && (e2 = -this._distance, n2 = $.RIGHT);
          var i2 = t2.getExteriorRing(), r2 = jt.removeRepeatedPoints(i2.getCoordinates());
          if (this._distance < 0 && this.isErodedCompletely(i2, this._distance)) return null;
          if (this._distance <= 0 && r2.length < 3) return null;
          this.addRingSide(r2, e2, n2, H.EXTERIOR, H.INTERIOR);
          for (var s2 = 0; s2 < t2.getNumInteriorRing(); s2++) {
            var a2 = t2.getInteriorRingN(s2), o2 = jt.removeRepeatedPoints(a2.getCoordinates());
            this._distance > 0 && this.isErodedCompletely(a2, -this._distance) || this.addRingSide(o2, e2, $.opposite(n2), H.INTERIOR, H.EXTERIOR);
          }
        } }, { key: "isTriangleErodedCompletely", value: function(t2, e2) {
          var n2 = new qn(t2[0], t2[1], t2[2]), i2 = n2.inCentre();
          return xt.pointToSegment(i2, n2.p0, n2.p1) < Math.abs(e2);
        } }, { key: "addLineString", value: function(t2) {
          if (this._curveBuilder.isLineOffsetEmpty(this._distance)) return null;
          var e2 = jt.removeRepeatedPoints(t2.getCoordinates());
          if (jt.isRing(e2) && !this._curveBuilder.getBufferParameters().isSingleSided()) this.addRingBothSides(e2, this._distance);
          else {
            var n2 = this._curveBuilder.getLineCurve(e2, this._distance);
            this.addCurve(n2, H.EXTERIOR, H.INTERIOR);
          }
        } }, { key: "addCurve", value: function(t2, e2, n2) {
          if (null === t2 || t2.length < 2) return null;
          var i2 = new xn(t2, new Ae(0, H.BOUNDARY, e2, n2));
          this._curveList.add(i2);
        } }, { key: "getCurves", value: function() {
          return this.add(this._inputGeom), this._curveList;
        } }, { key: "add", value: function(t2) {
          if (t2.isEmpty()) return null;
          if (t2 instanceof Dt) this.addPolygon(t2);
          else if (t2 instanceof wt) this.addLineString(t2);
          else if (t2 instanceof bt) this.addPoint(t2);
          else if (t2 instanceof zt) this.addCollection(t2);
          else if (t2 instanceof se) this.addCollection(t2);
          else if (t2 instanceof te) this.addCollection(t2);
          else {
            if (!(t2 instanceof Yt)) throw new W(t2.getGeometryType());
            this.addCollection(t2);
          }
        } }, { key: "isErodedCompletely", value: function(t2, e2) {
          var n2 = t2.getCoordinates();
          if (n2.length < 4) return e2 < 0;
          if (4 === n2.length) return this.isTriangleErodedCompletely(n2, e2);
          var i2 = t2.getEnvelopeInternal(), r2 = Math.min(i2.getHeight(), i2.getWidth());
          return e2 < 0 && 2 * Math.abs(e2) > r2;
        } }, { key: "addCollection", value: function(t2) {
          for (var e2 = 0; e2 < t2.getNumGeometries(); e2++) {
            var n2 = t2.getGeometryN(e2);
            this.add(n2);
          }
        } }], [{ key: "constructor_", value: function() {
          this._inputGeom = null, this._distance = null, this._curveBuilder = null, this._curveList = new yt();
          var t2 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          this._inputGeom = t2, this._distance = e2, this._curveBuilder = n2;
        } }]);
      }(), zn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "locate", value: function(t2) {
        } }]);
      }(), Xn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "next", value: function() {
          if (this._atStart) return this._atStart = false, t2.isAtomic(this._parent) && this._index++, this._parent;
          if (null !== this._subcollectionIterator) {
            if (this._subcollectionIterator.hasNext()) return this._subcollectionIterator.next();
            this._subcollectionIterator = null;
          }
          if (this._index >= this._max) throw new j();
          var e2 = this._parent.getGeometryN(this._index++);
          return e2 instanceof Yt ? (this._subcollectionIterator = new t2(e2), this._subcollectionIterator.next()) : e2;
        } }, { key: "remove", value: function() {
          throw new W(this.getClass().getName());
        } }, { key: "hasNext", value: function() {
          if (this._atStart) return true;
          if (null !== this._subcollectionIterator) {
            if (this._subcollectionIterator.hasNext()) return true;
            this._subcollectionIterator = null;
          }
          return !(this._index >= this._max);
        } }, { key: "interfaces_", get: function() {
          return [dn];
        } }], [{ key: "constructor_", value: function() {
          this._parent = null, this._atStart = null, this._max = null, this._index = null, this._subcollectionIterator = null;
          var t3 = arguments[0];
          this._parent = t3, this._atStart = true, this._index = 0, this._max = t3.getNumGeometries();
        } }, { key: "isAtomic", value: function(t3) {
          return !(t3 instanceof Yt);
        } }]);
      }(), Bn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "locate", value: function(e2) {
          return t2.locate(e2, this._geom);
        } }, { key: "interfaces_", get: function() {
          return [zn];
        } }], [{ key: "constructor_", value: function() {
          this._geom = null;
          var t3 = arguments[0];
          this._geom = t3;
        } }, { key: "locatePointInPolygon", value: function(e2, n2) {
          if (n2.isEmpty()) return H.EXTERIOR;
          var i2 = n2.getExteriorRing(), r2 = t2.locatePointInRing(e2, i2);
          if (r2 !== H.INTERIOR) return r2;
          for (var s2 = 0; s2 < n2.getNumInteriorRing(); s2++) {
            var a2 = n2.getInteriorRingN(s2), o2 = t2.locatePointInRing(e2, a2);
            if (o2 === H.BOUNDARY) return H.BOUNDARY;
            if (o2 === H.INTERIOR) return H.EXTERIOR;
          }
          return H.INTERIOR;
        } }, { key: "locatePointInRing", value: function(t3, e2) {
          return e2.getEnvelopeInternal().intersects(t3) ? be.locateInRing(t3, e2.getCoordinates()) : H.EXTERIOR;
        } }, { key: "containsPointInPolygon", value: function(e2, n2) {
          return H.EXTERIOR !== t2.locatePointInPolygon(e2, n2);
        } }, { key: "locateInGeometry", value: function(e2, n2) {
          if (n2 instanceof Dt) return t2.locatePointInPolygon(e2, n2);
          if (n2 instanceof Yt) for (var i2 = new Xn(n2); i2.hasNext(); ) {
            var r2 = i2.next();
            if (r2 !== n2) {
              var s2 = t2.locateInGeometry(e2, r2);
              if (s2 !== H.EXTERIOR) return s2;
            }
          }
          return H.EXTERIOR;
        } }, { key: "isContained", value: function(e2, n2) {
          return H.EXTERIOR !== t2.locate(e2, n2);
        } }, { key: "locate", value: function(e2, n2) {
          return n2.isEmpty() ? H.EXTERIOR : n2.getEnvelopeInternal().intersects(e2) ? t2.locateInGeometry(e2, n2) : H.EXTERIOR;
        } }]);
      }(), Un = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getNextCW", value: function(t2) {
          this.getEdges();
          var e2 = this._edgeList.indexOf(t2), n2 = e2 - 1;
          return 0 === e2 && (n2 = this._edgeList.size() - 1), this._edgeList.get(n2);
        } }, { key: "propagateSideLabels", value: function(t2) {
          for (var e2 = H.NONE, n2 = this.iterator(); n2.hasNext(); ) {
            var i2 = n2.next().getLabel();
            i2.isArea(t2) && i2.getLocation(t2, $.LEFT) !== H.NONE && (e2 = i2.getLocation(t2, $.LEFT));
          }
          if (e2 === H.NONE) return null;
          for (var r2 = e2, s2 = this.iterator(); s2.hasNext(); ) {
            var a2 = s2.next(), o2 = a2.getLabel();
            if (o2.getLocation(t2, $.ON) === H.NONE && o2.setLocation(t2, $.ON, r2), o2.isArea(t2)) {
              var u2 = o2.getLocation(t2, $.LEFT), l2 = o2.getLocation(t2, $.RIGHT);
              if (l2 !== H.NONE) {
                if (l2 !== r2) throw new gt("side location conflict", a2.getCoordinate());
                u2 === H.NONE && G.shouldNeverReachHere("found single null side (at " + a2.getCoordinate() + ")"), r2 = u2;
              } else G.isTrue(o2.getLocation(t2, $.LEFT) === H.NONE, "found single null side"), o2.setLocation(t2, $.RIGHT, r2), o2.setLocation(t2, $.LEFT, r2);
            }
          }
        } }, { key: "getCoordinate", value: function() {
          var t2 = this.iterator();
          return t2.hasNext() ? t2.next().getCoordinate() : null;
        } }, { key: "print", value: function(t2) {
          mt.out.println("EdgeEndStar:   " + this.getCoordinate());
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            e2.next().print(t2);
          }
        } }, { key: "isAreaLabelsConsistent", value: function(t2) {
          return this.computeEdgeEndLabels(t2.getBoundaryNodeRule()), this.checkAreaLabelsConsistent(0);
        } }, { key: "checkAreaLabelsConsistent", value: function(t2) {
          var e2 = this.getEdges();
          if (e2.size() <= 0) return true;
          var n2 = e2.size() - 1, i2 = e2.get(n2).getLabel().getLocation(t2, $.LEFT);
          G.isTrue(i2 !== H.NONE, "Found unlabelled area edge");
          for (var r2 = i2, s2 = this.iterator(); s2.hasNext(); ) {
            var a2 = s2.next().getLabel();
            G.isTrue(a2.isArea(t2), "Found non-area edge");
            var o2 = a2.getLocation(t2, $.LEFT), u2 = a2.getLocation(t2, $.RIGHT);
            if (o2 === u2) return false;
            if (u2 !== r2) return false;
            r2 = o2;
          }
          return true;
        } }, { key: "findIndex", value: function(t2) {
          this.iterator();
          for (var e2 = 0; e2 < this._edgeList.size(); e2++) {
            if (this._edgeList.get(e2) === t2) return e2;
          }
          return -1;
        } }, { key: "iterator", value: function() {
          return this.getEdges().iterator();
        } }, { key: "getEdges", value: function() {
          return null === this._edgeList && (this._edgeList = new yt(this._edgeMap.values())), this._edgeList;
        } }, { key: "getLocation", value: function(t2, e2, n2) {
          return this._ptInAreaLocation[t2] === H.NONE && (this._ptInAreaLocation[t2] = Bn.locate(e2, n2[t2].getGeometry())), this._ptInAreaLocation[t2];
        } }, { key: "toString", value: function() {
          var t2 = new st();
          t2.append("EdgeEndStar:   " + this.getCoordinate()), t2.append("\n");
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            t2.append(n2), t2.append("\n");
          }
          return t2.toString();
        } }, { key: "computeEdgeEndLabels", value: function(t2) {
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            e2.next().computeLabel(t2);
          }
        } }, { key: "computeLabelling", value: function(t2) {
          this.computeEdgeEndLabels(t2[0].getBoundaryNodeRule()), this.propagateSideLabels(0), this.propagateSideLabels(1);
          for (var e2 = [false, false], n2 = this.iterator(); n2.hasNext(); ) for (var i2 = n2.next().getLabel(), r2 = 0; r2 < 2; r2++) i2.isLine(r2) && i2.getLocation(r2) === H.BOUNDARY && (e2[r2] = true);
          for (var s2 = this.iterator(); s2.hasNext(); ) for (var a2 = s2.next(), o2 = a2.getLabel(), u2 = 0; u2 < 2; u2++) if (o2.isAnyNull(u2)) {
            var l2 = H.NONE;
            if (e2[u2]) l2 = H.EXTERIOR;
            else {
              var h2 = a2.getCoordinate();
              l2 = this.getLocation(u2, h2, t2);
            }
            o2.setAllLocationsIfNull(u2, l2);
          }
        } }, { key: "getDegree", value: function() {
          return this._edgeMap.size();
        } }, { key: "insertEdgeEnd", value: function(t2, e2) {
          this._edgeMap.put(t2, e2), this._edgeList = null;
        } }], [{ key: "constructor_", value: function() {
          this._edgeMap = new He(), this._edgeList = null, this._ptInAreaLocation = [H.NONE, H.NONE];
        } }]);
      }(), Vn = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "linkResultDirectedEdges", value: function() {
          this.getResultAreaEdges();
          for (var t3 = null, e2 = null, n2 = this._SCANNING_FOR_INCOMING, i3 = 0; i3 < this._resultAreaEdgeList.size(); i3++) {
            var r2 = this._resultAreaEdgeList.get(i3), s2 = r2.getSym();
            if (r2.getLabel().isArea()) switch (null === t3 && r2.isInResult() && (t3 = r2), n2) {
              case this._SCANNING_FOR_INCOMING:
                if (!s2.isInResult()) continue;
                e2 = s2, n2 = this._LINKING_TO_OUTGOING;
                break;
              case this._LINKING_TO_OUTGOING:
                if (!r2.isInResult()) continue;
                e2.setNext(r2), n2 = this._SCANNING_FOR_INCOMING;
            }
          }
          if (n2 === this._LINKING_TO_OUTGOING) {
            if (null === t3) throw new gt("no outgoing dirEdge found", this.getCoordinate());
            G.isTrue(t3.isInResult(), "unable to link last incoming dirEdge"), e2.setNext(t3);
          }
        } }, { key: "insert", value: function(t3) {
          var e2 = t3;
          this.insertEdgeEnd(e2, e2);
        } }, { key: "getRightmostEdge", value: function() {
          var t3 = this.getEdges(), e2 = t3.size();
          if (e2 < 1) return null;
          var n2 = t3.get(0);
          if (1 === e2) return n2;
          var i3 = t3.get(e2 - 1), r2 = n2.getQuadrant(), s2 = i3.getQuadrant();
          return je.isNorthern(r2) && je.isNorthern(s2) ? n2 : je.isNorthern(r2) || je.isNorthern(s2) ? 0 !== n2.getDy() ? n2 : 0 !== i3.getDy() ? i3 : (G.shouldNeverReachHere("found two horizontal edges incident on node"), null) : i3;
        } }, { key: "print", value: function(t3) {
          mt.out.println("DirectedEdgeStar: " + this.getCoordinate());
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            var n2 = e2.next();
            t3.print("out "), n2.print(t3), t3.println(), t3.print("in "), n2.getSym().print(t3), t3.println();
          }
        } }, { key: "getResultAreaEdges", value: function() {
          if (null !== this._resultAreaEdgeList) return this._resultAreaEdgeList;
          this._resultAreaEdgeList = new yt();
          for (var t3 = this.iterator(); t3.hasNext(); ) {
            var e2 = t3.next();
            (e2.isInResult() || e2.getSym().isInResult()) && this._resultAreaEdgeList.add(e2);
          }
          return this._resultAreaEdgeList;
        } }, { key: "updateLabelling", value: function(t3) {
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            var n2 = e2.next().getLabel();
            n2.setAllLocationsIfNull(0, t3.getLocation(0)), n2.setAllLocationsIfNull(1, t3.getLocation(1));
          }
        } }, { key: "linkAllDirectedEdges", value: function() {
          this.getEdges();
          for (var t3 = null, e2 = null, n2 = this._edgeList.size() - 1; n2 >= 0; n2--) {
            var i3 = this._edgeList.get(n2), r2 = i3.getSym();
            null === e2 && (e2 = r2), null !== t3 && r2.setNext(t3), t3 = i3;
          }
          e2.setNext(t3);
        } }, { key: "computeDepths", value: function() {
          if (1 === arguments.length) {
            var t3 = arguments[0], e2 = this.findIndex(t3), n2 = t3.getDepth($.LEFT), i3 = t3.getDepth($.RIGHT), r2 = this.computeDepths(e2 + 1, this._edgeList.size(), n2);
            if (this.computeDepths(0, e2, r2) !== i3) throw new gt("depth mismatch at " + t3.getCoordinate());
          } else if (3 === arguments.length) {
            for (var s2 = arguments[1], a2 = arguments[2], o2 = arguments[0]; o2 < s2; o2++) {
              var u2 = this._edgeList.get(o2);
              u2.setEdgeDepths($.RIGHT, a2), a2 = u2.getDepth($.LEFT);
            }
            return a2;
          }
        } }, { key: "mergeSymLabels", value: function() {
          for (var t3 = this.iterator(); t3.hasNext(); ) {
            var e2 = t3.next();
            e2.getLabel().merge(e2.getSym().getLabel());
          }
        } }, { key: "linkMinimalDirectedEdges", value: function(t3) {
          for (var e2 = null, n2 = null, i3 = this._SCANNING_FOR_INCOMING, r2 = this._resultAreaEdgeList.size() - 1; r2 >= 0; r2--) {
            var s2 = this._resultAreaEdgeList.get(r2), a2 = s2.getSym();
            switch (null === e2 && s2.getEdgeRing() === t3 && (e2 = s2), i3) {
              case this._SCANNING_FOR_INCOMING:
                if (a2.getEdgeRing() !== t3) continue;
                n2 = a2, i3 = this._LINKING_TO_OUTGOING;
                break;
              case this._LINKING_TO_OUTGOING:
                if (s2.getEdgeRing() !== t3) continue;
                n2.setNextMin(s2), i3 = this._SCANNING_FOR_INCOMING;
            }
          }
          i3 === this._LINKING_TO_OUTGOING && (G.isTrue(null !== e2, "found null for first outgoing dirEdge"), G.isTrue(e2.getEdgeRing() === t3, "unable to link last incoming dirEdge"), n2.setNextMin(e2));
        } }, { key: "getOutgoingDegree", value: function() {
          if (0 === arguments.length) {
            for (var t3 = 0, e2 = this.iterator(); e2.hasNext(); ) {
              e2.next().isInResult() && t3++;
            }
            return t3;
          }
          if (1 === arguments.length) {
            for (var n2 = arguments[0], i3 = 0, r2 = this.iterator(); r2.hasNext(); ) {
              r2.next().getEdgeRing() === n2 && i3++;
            }
            return i3;
          }
        } }, { key: "getLabel", value: function() {
          return this._label;
        } }, { key: "findCoveredLineEdges", value: function() {
          for (var t3 = H.NONE, e2 = this.iterator(); e2.hasNext(); ) {
            var n2 = e2.next(), i3 = n2.getSym();
            if (!n2.isLineEdge()) {
              if (n2.isInResult()) {
                t3 = H.INTERIOR;
                break;
              }
              if (i3.isInResult()) {
                t3 = H.EXTERIOR;
                break;
              }
            }
          }
          if (t3 === H.NONE) return null;
          for (var r2 = t3, s2 = this.iterator(); s2.hasNext(); ) {
            var a2 = s2.next(), o2 = a2.getSym();
            a2.isLineEdge() ? a2.getEdge().setCovered(r2 === H.INTERIOR) : (a2.isInResult() && (r2 = H.EXTERIOR), o2.isInResult() && (r2 = H.INTERIOR));
          }
        } }, { key: "computeLabelling", value: function(t3) {
          f(i2, "computeLabelling", this, 1).call(this, t3), this._label = new Ae(H.NONE);
          for (var e2 = this.iterator(); e2.hasNext(); ) for (var n2 = e2.next().getEdge().getLabel(), r2 = 0; r2 < 2; r2++) {
            var s2 = n2.getLocation(r2);
            s2 !== H.INTERIOR && s2 !== H.BOUNDARY || this._label.setLocation(r2, H.INTERIOR);
          }
        } }], [{ key: "constructor_", value: function() {
          this._resultAreaEdgeList = null, this._label = null, this._SCANNING_FOR_INCOMING = 1, this._LINKING_TO_OUTGOING = 2;
        } }]);
      }(Un), Hn = function(t2) {
        function i2() {
          return n(this, i2), e(this, i2);
        }
        return l(i2, t2), s(i2, [{ key: "createNode", value: function(t3) {
          return new qe(t3, new Vn());
        } }]);
      }(Je), Zn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "compareTo", value: function(e2) {
          var n2 = e2;
          return t2.compareOriented(this._pts, this._orientation, n2._pts, n2._orientation);
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          this._pts = null, this._orientation = null;
          var e2 = arguments[0];
          this._pts = e2, this._orientation = t2.orientation(e2);
        } }, { key: "orientation", value: function(t3) {
          return 1 === jt.increasingDirection(t3);
        } }, { key: "compareOriented", value: function(t3, e2, n2, i2) {
          for (var r2 = e2 ? 1 : -1, s2 = i2 ? 1 : -1, a2 = e2 ? t3.length : -1, o2 = i2 ? n2.length : -1, u2 = e2 ? 0 : t3.length - 1, l2 = i2 ? 0 : n2.length - 1; ; ) {
            var h2 = t3[u2].compareTo(n2[l2]);
            if (0 !== h2) return h2;
            var c2 = (u2 += r2) === a2, f2 = (l2 += s2) === o2;
            if (c2 && !f2) return -1;
            if (!c2 && f2) return 1;
            if (c2 && f2) return 0;
          }
        } }]);
      }(), jn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "print", value: function(t2) {
          t2.print("MULTILINESTRING ( ");
          for (var e2 = 0; e2 < this._edges.size(); e2++) {
            var n2 = this._edges.get(e2);
            e2 > 0 && t2.print(","), t2.print("(");
            for (var i2 = n2.getCoordinates(), r2 = 0; r2 < i2.length; r2++) r2 > 0 && t2.print(","), t2.print(i2[r2].x + " " + i2[r2].y);
            t2.println(")");
          }
          t2.print(")  ");
        } }, { key: "addAll", value: function(t2) {
          for (var e2 = t2.iterator(); e2.hasNext(); ) this.add(e2.next());
        } }, { key: "findEdgeIndex", value: function(t2) {
          for (var e2 = 0; e2 < this._edges.size(); e2++) if (this._edges.get(e2).equals(t2)) return e2;
          return -1;
        } }, { key: "iterator", value: function() {
          return this._edges.iterator();
        } }, { key: "getEdges", value: function() {
          return this._edges;
        } }, { key: "get", value: function(t2) {
          return this._edges.get(t2);
        } }, { key: "findEqualEdge", value: function(t2) {
          var e2 = new Zn(t2.getCoordinates());
          return this._ocaMap.get(e2);
        } }, { key: "add", value: function(t2) {
          this._edges.add(t2);
          var e2 = new Zn(t2.getCoordinates());
          this._ocaMap.put(e2, t2);
        } }], [{ key: "constructor_", value: function() {
          this._edges = new yt(), this._ocaMap = new He();
        } }]);
      }(), Wn = function() {
        return s(function t2() {
          n(this, t2);
        }, [{ key: "processIntersections", value: function(t2, e2, n2, i2) {
        } }, { key: "isDone", value: function() {
        } }]);
      }(), Kn = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "isTrivialIntersection", value: function(e2, n2, i2, r2) {
          if (e2 === i2 && 1 === this._li.getIntersectionNum()) {
            if (t2.isAdjacentSegments(n2, r2)) return true;
            if (e2.isClosed()) {
              var s2 = e2.size() - 1;
              if (0 === n2 && r2 === s2 || 0 === r2 && n2 === s2) return true;
            }
          }
          return false;
        } }, { key: "getProperIntersectionPoint", value: function() {
          return this._properIntersectionPoint;
        } }, { key: "hasProperInteriorIntersection", value: function() {
          return this._hasProperInterior;
        } }, { key: "getLineIntersector", value: function() {
          return this._li;
        } }, { key: "hasProperIntersection", value: function() {
          return this._hasProper;
        } }, { key: "processIntersections", value: function(t3, e2, n2, i2) {
          if (t3 === n2 && e2 === i2) return null;
          this.numTests++;
          var r2 = t3.getCoordinates()[e2], s2 = t3.getCoordinates()[e2 + 1], a2 = n2.getCoordinates()[i2], o2 = n2.getCoordinates()[i2 + 1];
          this._li.computeIntersection(r2, s2, a2, o2), this._li.hasIntersection() && (this.numIntersections++, this._li.isInteriorIntersection() && (this.numInteriorIntersections++, this._hasInterior = true), this.isTrivialIntersection(t3, e2, n2, i2) || (this._hasIntersection = true, t3.addIntersections(this._li, e2, 0), n2.addIntersections(this._li, i2, 1), this._li.isProper() && (this.numProperIntersections++, this._hasProper = true, this._hasProperInterior = true)));
        } }, { key: "hasIntersection", value: function() {
          return this._hasIntersection;
        } }, { key: "isDone", value: function() {
          return false;
        } }, { key: "hasInteriorIntersection", value: function() {
          return this._hasInterior;
        } }, { key: "interfaces_", get: function() {
          return [Wn];
        } }], [{ key: "constructor_", value: function() {
          this._hasIntersection = false, this._hasProper = false, this._hasProperInterior = false, this._hasInterior = false, this._properIntersectionPoint = null, this._li = null, this._isSelfIntersection = null, this.numIntersections = 0, this.numInteriorIntersections = 0, this.numProperIntersections = 0, this.numTests = 0;
          var t3 = arguments[0];
          this._li = t3;
        } }, { key: "isAdjacentSegments", value: function(t3, e2) {
          return 1 === Math.abs(t3 - e2);
        } }]);
      }(), Jn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getSegmentIndex", value: function() {
          return this.segmentIndex;
        } }, { key: "getCoordinate", value: function() {
          return this.coord;
        } }, { key: "print", value: function(t2) {
          t2.print(this.coord), t2.print(" seg # = " + this.segmentIndex), t2.println(" dist = " + this.dist);
        } }, { key: "compareTo", value: function(t2) {
          var e2 = t2;
          return this.compare(e2.segmentIndex, e2.dist);
        } }, { key: "isEndPoint", value: function(t2) {
          return 0 === this.segmentIndex && 0 === this.dist || this.segmentIndex === t2;
        } }, { key: "toString", value: function() {
          return this.coord + " seg # = " + this.segmentIndex + " dist = " + this.dist;
        } }, { key: "getDistance", value: function() {
          return this.dist;
        } }, { key: "compare", value: function(t2, e2) {
          return this.segmentIndex < t2 ? -1 : this.segmentIndex > t2 ? 1 : this.dist < e2 ? -1 : this.dist > e2 ? 1 : 0;
        } }, { key: "interfaces_", get: function() {
          return [x];
        } }], [{ key: "constructor_", value: function() {
          this.coord = null, this.segmentIndex = null, this.dist = null;
          var t2 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          this.coord = new X(t2), this.segmentIndex = e2, this.dist = n2;
        } }]);
      }(), Qn = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "print", value: function(t2) {
          t2.println("Intersections:");
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            e2.next().print(t2);
          }
        } }, { key: "iterator", value: function() {
          return this._nodeMap.values().iterator();
        } }, { key: "addSplitEdges", value: function(t2) {
          this.addEndpoints();
          for (var e2 = this.iterator(), n2 = e2.next(); e2.hasNext(); ) {
            var i2 = e2.next(), r2 = this.createSplitEdge(n2, i2);
            t2.add(r2), n2 = i2;
          }
        } }, { key: "addEndpoints", value: function() {
          var t2 = this.edge.pts.length - 1;
          this.add(this.edge.pts[0], 0, 0), this.add(this.edge.pts[t2], t2, 0);
        } }, { key: "createSplitEdge", value: function(t2, e2) {
          var n2 = e2.segmentIndex - t2.segmentIndex + 2, i2 = this.edge.pts[e2.segmentIndex], r2 = e2.dist > 0 || !e2.coord.equals2D(i2);
          r2 || n2--;
          var s2 = new Array(n2).fill(null), a2 = 0;
          s2[a2++] = new X(t2.coord);
          for (var o2 = t2.segmentIndex + 1; o2 <= e2.segmentIndex; o2++) s2[a2++] = this.edge.pts[o2];
          return r2 && (s2[a2] = e2.coord), new ri(s2, new Ae(this.edge._label));
        } }, { key: "add", value: function(t2, e2, n2) {
          var i2 = new Jn(t2, e2, n2), r2 = this._nodeMap.get(i2);
          return null !== r2 ? r2 : (this._nodeMap.put(i2, i2), i2);
        } }, { key: "isIntersection", value: function(t2) {
          for (var e2 = this.iterator(); e2.hasNext(); ) {
            if (e2.next().coord.equals(t2)) return true;
          }
          return false;
        } }], [{ key: "constructor_", value: function() {
          this._nodeMap = new He(), this.edge = null;
          var t2 = arguments[0];
          this.edge = t2;
        } }]);
      }(), $n = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "isIntersects", value: function() {
          return !this.isDisjoint();
        } }, { key: "isCovers", value: function() {
          return (t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) || t2.isTrue(this._matrix[H.INTERIOR][H.BOUNDARY]) || t2.isTrue(this._matrix[H.BOUNDARY][H.INTERIOR]) || t2.isTrue(this._matrix[H.BOUNDARY][H.BOUNDARY])) && this._matrix[H.EXTERIOR][H.INTERIOR] === Lt.FALSE && this._matrix[H.EXTERIOR][H.BOUNDARY] === Lt.FALSE;
        } }, { key: "isCoveredBy", value: function() {
          return (t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) || t2.isTrue(this._matrix[H.INTERIOR][H.BOUNDARY]) || t2.isTrue(this._matrix[H.BOUNDARY][H.INTERIOR]) || t2.isTrue(this._matrix[H.BOUNDARY][H.BOUNDARY])) && this._matrix[H.INTERIOR][H.EXTERIOR] === Lt.FALSE && this._matrix[H.BOUNDARY][H.EXTERIOR] === Lt.FALSE;
        } }, { key: "set", value: function() {
          if (1 === arguments.length) for (var t3 = arguments[0], e2 = 0; e2 < t3.length; e2++) {
            var n2 = Math.trunc(e2 / 3), i2 = e2 % 3;
            this._matrix[n2][i2] = Lt.toDimensionValue(t3.charAt(e2));
          }
          else if (3 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1], a2 = arguments[2];
            this._matrix[r2][s2] = a2;
          }
        } }, { key: "isContains", value: function() {
          return t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) && this._matrix[H.EXTERIOR][H.INTERIOR] === Lt.FALSE && this._matrix[H.EXTERIOR][H.BOUNDARY] === Lt.FALSE;
        } }, { key: "setAtLeast", value: function() {
          if (1 === arguments.length) for (var t3 = arguments[0], e2 = 0; e2 < t3.length; e2++) {
            var n2 = Math.trunc(e2 / 3), i2 = e2 % 3;
            this.setAtLeast(n2, i2, Lt.toDimensionValue(t3.charAt(e2)));
          }
          else if (3 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1], a2 = arguments[2];
            this._matrix[r2][s2] < a2 && (this._matrix[r2][s2] = a2);
          }
        } }, { key: "setAtLeastIfValid", value: function(t3, e2, n2) {
          t3 >= 0 && e2 >= 0 && this.setAtLeast(t3, e2, n2);
        } }, { key: "isWithin", value: function() {
          return t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) && this._matrix[H.INTERIOR][H.EXTERIOR] === Lt.FALSE && this._matrix[H.BOUNDARY][H.EXTERIOR] === Lt.FALSE;
        } }, { key: "isTouches", value: function(e2, n2) {
          return e2 > n2 ? this.isTouches(n2, e2) : (e2 === Lt.A && n2 === Lt.A || e2 === Lt.L && n2 === Lt.L || e2 === Lt.L && n2 === Lt.A || e2 === Lt.P && n2 === Lt.A || e2 === Lt.P && n2 === Lt.L) && (this._matrix[H.INTERIOR][H.INTERIOR] === Lt.FALSE && (t2.isTrue(this._matrix[H.INTERIOR][H.BOUNDARY]) || t2.isTrue(this._matrix[H.BOUNDARY][H.INTERIOR]) || t2.isTrue(this._matrix[H.BOUNDARY][H.BOUNDARY])));
        } }, { key: "isOverlaps", value: function(e2, n2) {
          return e2 === Lt.P && n2 === Lt.P || e2 === Lt.A && n2 === Lt.A ? t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) && t2.isTrue(this._matrix[H.INTERIOR][H.EXTERIOR]) && t2.isTrue(this._matrix[H.EXTERIOR][H.INTERIOR]) : e2 === Lt.L && n2 === Lt.L && (1 === this._matrix[H.INTERIOR][H.INTERIOR] && t2.isTrue(this._matrix[H.INTERIOR][H.EXTERIOR]) && t2.isTrue(this._matrix[H.EXTERIOR][H.INTERIOR]));
        } }, { key: "isEquals", value: function(e2, n2) {
          return e2 === n2 && (t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) && this._matrix[H.INTERIOR][H.EXTERIOR] === Lt.FALSE && this._matrix[H.BOUNDARY][H.EXTERIOR] === Lt.FALSE && this._matrix[H.EXTERIOR][H.INTERIOR] === Lt.FALSE && this._matrix[H.EXTERIOR][H.BOUNDARY] === Lt.FALSE);
        } }, { key: "toString", value: function() {
          for (var t3 = new Jt("123456789"), e2 = 0; e2 < 3; e2++) for (var n2 = 0; n2 < 3; n2++) t3.setCharAt(3 * e2 + n2, Lt.toDimensionSymbol(this._matrix[e2][n2]));
          return t3.toString();
        } }, { key: "setAll", value: function(t3) {
          for (var e2 = 0; e2 < 3; e2++) for (var n2 = 0; n2 < 3; n2++) this._matrix[e2][n2] = t3;
        } }, { key: "get", value: function(t3, e2) {
          return this._matrix[t3][e2];
        } }, { key: "transpose", value: function() {
          var t3 = this._matrix[1][0];
          return this._matrix[1][0] = this._matrix[0][1], this._matrix[0][1] = t3, t3 = this._matrix[2][0], this._matrix[2][0] = this._matrix[0][2], this._matrix[0][2] = t3, t3 = this._matrix[2][1], this._matrix[2][1] = this._matrix[1][2], this._matrix[1][2] = t3, this;
        } }, { key: "matches", value: function(e2) {
          if (9 !== e2.length) throw new m("Should be length 9: " + e2);
          for (var n2 = 0; n2 < 3; n2++) for (var i2 = 0; i2 < 3; i2++) if (!t2.matches(this._matrix[n2][i2], e2.charAt(3 * n2 + i2))) return false;
          return true;
        } }, { key: "add", value: function(t3) {
          for (var e2 = 0; e2 < 3; e2++) for (var n2 = 0; n2 < 3; n2++) this.setAtLeast(e2, n2, t3.get(e2, n2));
        } }, { key: "isDisjoint", value: function() {
          return this._matrix[H.INTERIOR][H.INTERIOR] === Lt.FALSE && this._matrix[H.INTERIOR][H.BOUNDARY] === Lt.FALSE && this._matrix[H.BOUNDARY][H.INTERIOR] === Lt.FALSE && this._matrix[H.BOUNDARY][H.BOUNDARY] === Lt.FALSE;
        } }, { key: "isCrosses", value: function(e2, n2) {
          return e2 === Lt.P && n2 === Lt.L || e2 === Lt.P && n2 === Lt.A || e2 === Lt.L && n2 === Lt.A ? t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) && t2.isTrue(this._matrix[H.INTERIOR][H.EXTERIOR]) : e2 === Lt.L && n2 === Lt.P || e2 === Lt.A && n2 === Lt.P || e2 === Lt.A && n2 === Lt.L ? t2.isTrue(this._matrix[H.INTERIOR][H.INTERIOR]) && t2.isTrue(this._matrix[H.EXTERIOR][H.INTERIOR]) : e2 === Lt.L && n2 === Lt.L && 0 === this._matrix[H.INTERIOR][H.INTERIOR];
        } }, { key: "interfaces_", get: function() {
          return [I];
        } }], [{ key: "constructor_", value: function() {
          if (this._matrix = null, 0 === arguments.length) this._matrix = Array(3).fill().map(function() {
            return Array(3);
          }), this.setAll(Lt.FALSE);
          else if (1 === arguments.length) {
            if ("string" == typeof arguments[0]) {
              var e2 = arguments[0];
              t2.constructor_.call(this), this.set(e2);
            } else if (arguments[0] instanceof t2) {
              var n2 = arguments[0];
              t2.constructor_.call(this), this._matrix[H.INTERIOR][H.INTERIOR] = n2._matrix[H.INTERIOR][H.INTERIOR], this._matrix[H.INTERIOR][H.BOUNDARY] = n2._matrix[H.INTERIOR][H.BOUNDARY], this._matrix[H.INTERIOR][H.EXTERIOR] = n2._matrix[H.INTERIOR][H.EXTERIOR], this._matrix[H.BOUNDARY][H.INTERIOR] = n2._matrix[H.BOUNDARY][H.INTERIOR], this._matrix[H.BOUNDARY][H.BOUNDARY] = n2._matrix[H.BOUNDARY][H.BOUNDARY], this._matrix[H.BOUNDARY][H.EXTERIOR] = n2._matrix[H.BOUNDARY][H.EXTERIOR], this._matrix[H.EXTERIOR][H.INTERIOR] = n2._matrix[H.EXTERIOR][H.INTERIOR], this._matrix[H.EXTERIOR][H.BOUNDARY] = n2._matrix[H.EXTERIOR][H.BOUNDARY], this._matrix[H.EXTERIOR][H.EXTERIOR] = n2._matrix[H.EXTERIOR][H.EXTERIOR];
            }
          }
        } }, { key: "matches", value: function() {
          if (Number.isInteger(arguments[0]) && "string" == typeof arguments[1]) {
            var e2 = arguments[0], n2 = arguments[1];
            return n2 === Lt.SYM_DONTCARE || (n2 === Lt.SYM_TRUE && (e2 >= 0 || e2 === Lt.TRUE) || (n2 === Lt.SYM_FALSE && e2 === Lt.FALSE || (n2 === Lt.SYM_P && e2 === Lt.P || (n2 === Lt.SYM_L && e2 === Lt.L || n2 === Lt.SYM_A && e2 === Lt.A))));
          }
          if ("string" == typeof arguments[0] && "string" == typeof arguments[1]) {
            var i2 = arguments[1];
            return new t2(arguments[0]).matches(i2);
          }
        } }, { key: "isTrue", value: function(t3) {
          return t3 >= 0 || t3 === Lt.TRUE;
        } }]);
      }(), ti = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "size", value: function() {
          return this._size;
        } }, { key: "addAll", value: function(t3) {
          return null === t3 || 0 === t3.length ? null : (this.ensureCapacity(this._size + t3.length), mt.arraycopy(t3, 0, this._data, this._size, t3.length), void (this._size += t3.length));
        } }, { key: "ensureCapacity", value: function(t3) {
          if (t3 <= this._data.length) return null;
          var e2 = Math.max(t3, 2 * this._data.length);
          this._data = At.copyOf(this._data, e2);
        } }, { key: "toArray", value: function() {
          var t3 = new Array(this._size).fill(null);
          return mt.arraycopy(this._data, 0, t3, 0, this._size), t3;
        } }, { key: "add", value: function(t3) {
          this.ensureCapacity(this._size + 1), this._data[this._size] = t3, ++this._size;
        } }], [{ key: "constructor_", value: function() {
          if (this._data = null, this._size = 0, 0 === arguments.length) t2.constructor_.call(this, 10);
          else if (1 === arguments.length) {
            var e2 = arguments[0];
            this._data = new Array(e2).fill(null);
          }
        } }]);
      }(), ei = function() {
        function t2() {
          n(this, t2);
        }
        return s(t2, [{ key: "getChainStartIndices", value: function(t3) {
          var e2 = 0, n2 = new ti(Math.trunc(t3.length / 2));
          n2.add(e2);
          do {
            var i2 = this.findChainEnd(t3, e2);
            n2.add(i2), e2 = i2;
          } while (e2 < t3.length - 1);
          return n2.toArray();
        } }, { key: "findChainEnd", value: function(t3, e2) {
          for (var n2 = je.quadrant(t3[e2], t3[e2 + 1]), i2 = e2 + 1; i2 < t3.length; ) {
            if (je.quadrant(t3[i2 - 1], t3[i2]) !== n2) break;
            i2++;
          }
          return i2 - 1;
        } }, { key: "OLDgetChainStartIndices", value: function(e2) {
          var n2 = 0, i2 = new yt();
          i2.add(n2);
          do {
            var r2 = this.findChainEnd(e2, n2);
            i2.add(r2), n2 = r2;
          } while (n2 < e2.length - 1);
          return t2.toIntArray(i2);
        } }], [{ key: "toIntArray", value: function(t3) {
          for (var e2 = new Array(t3.size()).fill(null), n2 = 0; n2 < e2.length; n2++) e2[n2] = t3.get(n2).intValue();
          return e2;
        } }]);
      }(), ni = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "getCoordinates", value: function() {
          return this.pts;
        } }, { key: "getMaxX", value: function(t2) {
          var e2 = this.pts[this.startIndex[t2]].x, n2 = this.pts[this.startIndex[t2 + 1]].x;
          return e2 > n2 ? e2 : n2;
        } }, { key: "getMinX", value: function(t2) {
          var e2 = this.pts[this.startIndex[t2]].x, n2 = this.pts[this.startIndex[t2 + 1]].x;
          return e2 < n2 ? e2 : n2;
        } }, { key: "computeIntersectsForChain", value: function() {
          if (4 === arguments.length) {
            var t2 = arguments[0], e2 = arguments[1], n2 = arguments[2], i2 = arguments[3];
            this.computeIntersectsForChain(this.startIndex[t2], this.startIndex[t2 + 1], e2, e2.startIndex[n2], e2.startIndex[n2 + 1], i2);
          } else if (6 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1], a2 = arguments[2], o2 = arguments[3], u2 = arguments[4], l2 = arguments[5];
            if (s2 - r2 == 1 && u2 - o2 == 1) return l2.addIntersections(this.e, r2, a2.e, o2), null;
            if (!this.overlaps(r2, s2, a2, o2, u2)) return null;
            var h2 = Math.trunc((r2 + s2) / 2), c2 = Math.trunc((o2 + u2) / 2);
            r2 < h2 && (o2 < c2 && this.computeIntersectsForChain(r2, h2, a2, o2, c2, l2), c2 < u2 && this.computeIntersectsForChain(r2, h2, a2, c2, u2, l2)), h2 < s2 && (o2 < c2 && this.computeIntersectsForChain(h2, s2, a2, o2, c2, l2), c2 < u2 && this.computeIntersectsForChain(h2, s2, a2, c2, u2, l2));
          }
        } }, { key: "overlaps", value: function(t2, e2, n2, i2, r2) {
          return U.intersects(this.pts[t2], this.pts[e2], n2.pts[i2], n2.pts[r2]);
        } }, { key: "getStartIndexes", value: function() {
          return this.startIndex;
        } }, { key: "computeIntersects", value: function(t2, e2) {
          for (var n2 = 0; n2 < this.startIndex.length - 1; n2++) for (var i2 = 0; i2 < t2.startIndex.length - 1; i2++) this.computeIntersectsForChain(n2, t2, i2, e2);
        } }], [{ key: "constructor_", value: function() {
          this.e = null, this.pts = null, this.startIndex = null;
          var t2 = arguments[0];
          this.e = t2, this.pts = t2.getCoordinates();
          var e2 = new ei();
          this.startIndex = e2.getChainStartIndices(this.pts);
        } }]);
      }(), ii = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "getDepth", value: function(t3, e2) {
          return this._depth[t3][e2];
        } }, { key: "setDepth", value: function(t3, e2, n2) {
          this._depth[t3][e2] = n2;
        } }, { key: "isNull", value: function() {
          if (0 === arguments.length) {
            for (var e2 = 0; e2 < 2; e2++) for (var n2 = 0; n2 < 3; n2++) if (this._depth[e2][n2] !== t2.NULL_VALUE) return false;
            return true;
          }
          if (1 === arguments.length) {
            var i2 = arguments[0];
            return this._depth[i2][1] === t2.NULL_VALUE;
          }
          if (2 === arguments.length) {
            var r2 = arguments[0], s2 = arguments[1];
            return this._depth[r2][s2] === t2.NULL_VALUE;
          }
        } }, { key: "normalize", value: function() {
          for (var t3 = 0; t3 < 2; t3++) if (!this.isNull(t3)) {
            var e2 = this._depth[t3][1];
            this._depth[t3][2] < e2 && (e2 = this._depth[t3][2]), e2 < 0 && (e2 = 0);
            for (var n2 = 1; n2 < 3; n2++) {
              var i2 = 0;
              this._depth[t3][n2] > e2 && (i2 = 1), this._depth[t3][n2] = i2;
            }
          }
        } }, { key: "getDelta", value: function(t3) {
          return this._depth[t3][$.RIGHT] - this._depth[t3][$.LEFT];
        } }, { key: "getLocation", value: function(t3, e2) {
          return this._depth[t3][e2] <= 0 ? H.EXTERIOR : H.INTERIOR;
        } }, { key: "toString", value: function() {
          return "A: " + this._depth[0][1] + "," + this._depth[0][2] + " B: " + this._depth[1][1] + "," + this._depth[1][2];
        } }, { key: "add", value: function() {
          if (1 === arguments.length) for (var e2 = arguments[0], n2 = 0; n2 < 2; n2++) for (var i2 = 1; i2 < 3; i2++) {
            var r2 = e2.getLocation(n2, i2);
            r2 !== H.EXTERIOR && r2 !== H.INTERIOR || (this.isNull(n2, i2) ? this._depth[n2][i2] = t2.depthAtLocation(r2) : this._depth[n2][i2] += t2.depthAtLocation(r2));
          }
          else if (3 === arguments.length) {
            var s2 = arguments[0], a2 = arguments[1];
            arguments[2] === H.INTERIOR && this._depth[s2][a2]++;
          }
        } }], [{ key: "constructor_", value: function() {
          this._depth = Array(2).fill().map(function() {
            return Array(3);
          });
          for (var e2 = 0; e2 < 2; e2++) for (var n2 = 0; n2 < 3; n2++) this._depth[e2][n2] = t2.NULL_VALUE;
        } }, { key: "depthAtLocation", value: function(e2) {
          return e2 === H.EXTERIOR ? 0 : e2 === H.INTERIOR ? 1 : t2.NULL_VALUE;
        } }]);
      }();
      ii.NULL_VALUE = -1;
      var ri = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "getDepth", value: function() {
          return this._depth;
        } }, { key: "getCollapsedEdge", value: function() {
          var t3 = new Array(2).fill(null);
          return t3[0] = this.pts[0], t3[1] = this.pts[1], new i2(t3, Ae.toLineLabel(this._label));
        } }, { key: "isIsolated", value: function() {
          return this._isIsolated;
        } }, { key: "getCoordinates", value: function() {
          return this.pts;
        } }, { key: "setIsolated", value: function(t3) {
          this._isIsolated = t3;
        } }, { key: "setName", value: function(t3) {
          this._name = t3;
        } }, { key: "equals", value: function(t3) {
          if (!(t3 instanceof i2)) return false;
          var e2 = t3;
          if (this.pts.length !== e2.pts.length) return false;
          for (var n2 = true, r2 = true, s2 = this.pts.length, a2 = 0; a2 < this.pts.length; a2++) if (this.pts[a2].equals2D(e2.pts[a2]) || (n2 = false), this.pts[a2].equals2D(e2.pts[--s2]) || (r2 = false), !n2 && !r2) return false;
          return true;
        } }, { key: "getCoordinate", value: function() {
          if (0 === arguments.length) return this.pts.length > 0 ? this.pts[0] : null;
          if (1 === arguments.length) {
            var t3 = arguments[0];
            return this.pts[t3];
          }
        } }, { key: "print", value: function(t3) {
          t3.print("edge " + this._name + ": "), t3.print("LINESTRING (");
          for (var e2 = 0; e2 < this.pts.length; e2++) e2 > 0 && t3.print(","), t3.print(this.pts[e2].x + " " + this.pts[e2].y);
          t3.print(")  " + this._label + " " + this._depthDelta);
        } }, { key: "computeIM", value: function(t3) {
          i2.updateIM(this._label, t3);
        } }, { key: "isCollapsed", value: function() {
          return !!this._label.isArea() && (3 === this.pts.length && !!this.pts[0].equals(this.pts[2]));
        } }, { key: "isClosed", value: function() {
          return this.pts[0].equals(this.pts[this.pts.length - 1]);
        } }, { key: "getMaximumSegmentIndex", value: function() {
          return this.pts.length - 1;
        } }, { key: "getDepthDelta", value: function() {
          return this._depthDelta;
        } }, { key: "getNumPoints", value: function() {
          return this.pts.length;
        } }, { key: "printReverse", value: function(t3) {
          t3.print("edge " + this._name + ": ");
          for (var e2 = this.pts.length - 1; e2 >= 0; e2--) t3.print(this.pts[e2] + " ");
          t3.println("");
        } }, { key: "getMonotoneChainEdge", value: function() {
          return null === this._mce && (this._mce = new ni(this)), this._mce;
        } }, { key: "getEnvelope", value: function() {
          if (null === this._env) {
            this._env = new U();
            for (var t3 = 0; t3 < this.pts.length; t3++) this._env.expandToInclude(this.pts[t3]);
          }
          return this._env;
        } }, { key: "addIntersection", value: function(t3, e2, n2, i3) {
          var r2 = new X(t3.getIntersection(i3)), s2 = e2, a2 = t3.getEdgeDistance(n2, i3), o2 = s2 + 1;
          if (o2 < this.pts.length) {
            var u2 = this.pts[o2];
            r2.equals2D(u2) && (s2 = o2, a2 = 0);
          }
          this.eiList.add(r2, s2, a2);
        } }, { key: "toString", value: function() {
          var t3 = new Jt();
          t3.append("edge " + this._name + ": "), t3.append("LINESTRING (");
          for (var e2 = 0; e2 < this.pts.length; e2++) e2 > 0 && t3.append(","), t3.append(this.pts[e2].x + " " + this.pts[e2].y);
          return t3.append(")  " + this._label + " " + this._depthDelta), t3.toString();
        } }, { key: "isPointwiseEqual", value: function(t3) {
          if (this.pts.length !== t3.pts.length) return false;
          for (var e2 = 0; e2 < this.pts.length; e2++) if (!this.pts[e2].equals2D(t3.pts[e2])) return false;
          return true;
        } }, { key: "setDepthDelta", value: function(t3) {
          this._depthDelta = t3;
        } }, { key: "getEdgeIntersectionList", value: function() {
          return this.eiList;
        } }, { key: "addIntersections", value: function(t3, e2, n2) {
          for (var i3 = 0; i3 < t3.getIntersectionNum(); i3++) this.addIntersection(t3, e2, n2, i3);
        } }], [{ key: "constructor_", value: function() {
          if (this.pts = null, this._env = null, this.eiList = new Qn(this), this._name = null, this._mce = null, this._isIsolated = true, this._depth = new ii(), this._depthDelta = 0, 1 === arguments.length) {
            var t3 = arguments[0];
            i2.constructor_.call(this, t3, null);
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            this.pts = e2, this._label = n2;
          }
        } }, { key: "updateIM", value: function() {
          if (!(2 === arguments.length && arguments[1] instanceof $n && arguments[0] instanceof Ae)) return f(i2, "updateIM", this).apply(this, arguments);
          var t3 = arguments[0], e2 = arguments[1];
          e2.setAtLeastIfValid(t3.getLocation(0, $.ON), t3.getLocation(1, $.ON), 1), t3.isArea() && (e2.setAtLeastIfValid(t3.getLocation(0, $.LEFT), t3.getLocation(1, $.LEFT), 2), e2.setAtLeastIfValid(t3.getLocation(0, $.RIGHT), t3.getLocation(1, $.RIGHT), 2));
        } }]);
      }(Ge), si = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "setWorkingPrecisionModel", value: function(t3) {
          this._workingPrecisionModel = t3;
        } }, { key: "insertUniqueEdge", value: function(e2) {
          var n2 = this._edgeList.findEqualEdge(e2);
          if (null !== n2) {
            var i2 = n2.getLabel(), r2 = e2.getLabel();
            n2.isPointwiseEqual(e2) || (r2 = new Ae(e2.getLabel())).flip(), i2.merge(r2);
            var s2 = t2.depthDelta(r2), a2 = n2.getDepthDelta() + s2;
            n2.setDepthDelta(a2);
          } else this._edgeList.add(e2), e2.setDepthDelta(t2.depthDelta(e2.getLabel()));
        } }, { key: "buildSubgraphs", value: function(t3, e2) {
          for (var n2 = new yt(), i2 = t3.iterator(); i2.hasNext(); ) {
            var r2 = i2.next(), s2 = r2.getRightmostCoordinate(), a2 = new Pn(n2).getDepth(s2);
            r2.computeDepth(a2), r2.findResultEdges(), n2.add(r2), e2.add(r2.getDirectedEdges(), r2.getNodes());
          }
        } }, { key: "createSubgraphs", value: function(t3) {
          for (var e2 = new yt(), n2 = t3.getNodes().iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            if (!i2.isVisited()) {
              var r2 = new _t();
              r2.create(i2), e2.add(r2);
            }
          }
          return an.sort(e2, an.reverseOrder()), e2;
        } }, { key: "createEmptyResultGeometry", value: function() {
          return this._geomFact.createPolygon();
        } }, { key: "getNoder", value: function(t3) {
          if (null !== this._workingNoder) return this._workingNoder;
          var e2 = new Cn(), n2 = new we();
          return n2.setPrecisionModel(t3), e2.setSegmentIntersector(new Kn(n2)), e2;
        } }, { key: "buffer", value: function(t3, e2) {
          var n2 = this._workingPrecisionModel;
          null === n2 && (n2 = t3.getPrecisionModel()), this._geomFact = t3.getFactory();
          var i2 = new An(n2, this._bufParams), r2 = new Yn(t3, e2, i2).getCurves();
          if (r2.size() <= 0) return this.createEmptyResultGeometry();
          this.computeNodedEdges(r2, n2), this._graph = new Qe(new Hn()), this._graph.addEdges(this._edgeList.getEdges());
          var s2 = this.createSubgraphs(this._graph), a2 = new $e(this._geomFact);
          this.buildSubgraphs(s2, a2);
          var o2 = a2.getPolygons();
          return o2.size() <= 0 ? this.createEmptyResultGeometry() : this._geomFact.buildGeometry(o2);
        } }, { key: "computeNodedEdges", value: function(t3, e2) {
          var n2 = this.getNoder(e2);
          n2.computeNodes(t3);
          for (var i2 = n2.getNodedSubstrings().iterator(); i2.hasNext(); ) {
            var r2 = i2.next(), s2 = r2.getCoordinates();
            if (2 !== s2.length || !s2[0].equals2D(s2[1])) {
              var a2 = r2.getData(), o2 = new ri(r2.getCoordinates(), new Ae(a2));
              this.insertUniqueEdge(o2);
            }
          }
        } }, { key: "setNoder", value: function(t3) {
          this._workingNoder = t3;
        } }], [{ key: "constructor_", value: function() {
          this._bufParams = null, this._workingPrecisionModel = null, this._workingNoder = null, this._geomFact = null, this._graph = null, this._edgeList = new jn();
          var t3 = arguments[0];
          this._bufParams = t3;
        } }, { key: "depthDelta", value: function(t3) {
          var e2 = t3.getLocation(0, $.LEFT), n2 = t3.getLocation(0, $.RIGHT);
          return e2 === H.INTERIOR && n2 === H.EXTERIOR ? 1 : e2 === H.EXTERIOR && n2 === H.INTERIOR ? -1 : 0;
        } }, { key: "convertSegStrings", value: function(t3) {
          for (var e2 = new ae(), n2 = new yt(); t3.hasNext(); ) {
            var i2 = t3.next(), r2 = e2.createLineString(i2.getCoordinates());
            n2.add(r2);
          }
          return e2.buildGeometry(n2);
        } }]);
      }(), ai = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "rescale", value: function() {
          if (rt(arguments[0], Z)) for (var t3 = arguments[0].iterator(); t3.hasNext(); ) {
            var e2 = t3.next();
            this.rescale(e2.getCoordinates());
          }
          else if (arguments[0] instanceof Array) {
            for (var n2 = arguments[0], i2 = 0; i2 < n2.length; i2++) n2[i2].x = n2[i2].x / this._scaleFactor + this._offsetX, n2[i2].y = n2[i2].y / this._scaleFactor + this._offsetY;
            2 === n2.length && n2[0].equals2D(n2[1]) && mt.out.println(n2);
          }
        } }, { key: "scale", value: function() {
          if (rt(arguments[0], Z)) {
            for (var t3 = arguments[0], e2 = new yt(t3.size()), n2 = t3.iterator(); n2.hasNext(); ) {
              var i2 = n2.next();
              e2.add(new xn(this.scale(i2.getCoordinates()), i2.getData()));
            }
            return e2;
          }
          if (arguments[0] instanceof Array) {
            for (var r2 = arguments[0], s2 = new Array(r2.length).fill(null), a2 = 0; a2 < r2.length; a2++) s2[a2] = new X(Math.round((r2[a2].x - this._offsetX) * this._scaleFactor), Math.round((r2[a2].y - this._offsetY) * this._scaleFactor), r2[a2].getZ());
            return jt.removeRepeatedPoints(s2);
          }
        } }, { key: "isIntegerPrecision", value: function() {
          return 1 === this._scaleFactor;
        } }, { key: "getNodedSubstrings", value: function() {
          var t3 = this._noder.getNodedSubstrings();
          return this._isScaled && this.rescale(t3), t3;
        } }, { key: "computeNodes", value: function(t3) {
          var e2 = t3;
          this._isScaled && (e2 = this.scale(t3)), this._noder.computeNodes(e2);
        } }, { key: "interfaces_", get: function() {
          return [Sn];
        } }], [{ key: "constructor_", value: function() {
          if (this._noder = null, this._scaleFactor = null, this._offsetX = null, this._offsetY = null, this._isScaled = false, 2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            t2.constructor_.call(this, e2, n2, 0, 0);
          } else if (4 === arguments.length) {
            var i2 = arguments[0], r2 = arguments[1];
            this._noder = i2, this._scaleFactor = r2, this._isScaled = !this.isIntegerPrecision();
          }
        } }]);
      }(), oi = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "checkEndPtVertexIntersections", value: function() {
          if (0 === arguments.length) for (var t3 = this._segStrings.iterator(); t3.hasNext(); ) {
            var e2 = t3.next().getCoordinates();
            this.checkEndPtVertexIntersections(e2[0], this._segStrings), this.checkEndPtVertexIntersections(e2[e2.length - 1], this._segStrings);
          }
          else if (2 === arguments.length) {
            for (var n2 = arguments[0], i2 = arguments[1].iterator(); i2.hasNext(); ) for (var r2 = i2.next().getCoordinates(), s2 = 1; s2 < r2.length - 1; s2++) if (r2[s2].equals(n2)) throw new D("found endpt/interior pt intersection at index " + s2 + " :pt " + n2);
          }
        } }, { key: "checkInteriorIntersections", value: function() {
          if (0 === arguments.length) for (var t3 = this._segStrings.iterator(); t3.hasNext(); ) for (var e2 = t3.next(), n2 = this._segStrings.iterator(); n2.hasNext(); ) {
            var i2 = n2.next();
            this.checkInteriorIntersections(e2, i2);
          }
          else if (2 === arguments.length) for (var r2 = arguments[0], s2 = arguments[1], a2 = r2.getCoordinates(), o2 = s2.getCoordinates(), u2 = 0; u2 < a2.length - 1; u2++) for (var l2 = 0; l2 < o2.length - 1; l2++) this.checkInteriorIntersections(r2, u2, s2, l2);
          else if (4 === arguments.length) {
            var h2 = arguments[0], c2 = arguments[1], f2 = arguments[2], g2 = arguments[3];
            if (h2 === f2 && c2 === g2) return null;
            var v2 = h2.getCoordinates()[c2], y2 = h2.getCoordinates()[c2 + 1], d2 = f2.getCoordinates()[g2], _2 = f2.getCoordinates()[g2 + 1];
            if (this._li.computeIntersection(v2, y2, d2, _2), this._li.hasIntersection() && (this._li.isProper() || this.hasInteriorIntersection(this._li, v2, y2) || this.hasInteriorIntersection(this._li, d2, _2))) throw new D("found non-noded intersection at " + v2 + "-" + y2 + " and " + d2 + "-" + _2);
          }
        } }, { key: "checkValid", value: function() {
          this.checkEndPtVertexIntersections(), this.checkInteriorIntersections(), this.checkCollapses();
        } }, { key: "checkCollapses", value: function() {
          if (0 === arguments.length) for (var t3 = this._segStrings.iterator(); t3.hasNext(); ) {
            var e2 = t3.next();
            this.checkCollapses(e2);
          }
          else if (1 === arguments.length) for (var n2 = arguments[0].getCoordinates(), i2 = 0; i2 < n2.length - 2; i2++) this.checkCollapse(n2[i2], n2[i2 + 1], n2[i2 + 2]);
        } }, { key: "hasInteriorIntersection", value: function(t3, e2, n2) {
          for (var i2 = 0; i2 < t3.getIntersectionNum(); i2++) {
            var r2 = t3.getIntersection(i2);
            if (!r2.equals(e2) && !r2.equals(n2)) return true;
          }
          return false;
        } }, { key: "checkCollapse", value: function(e2, n2, i2) {
          if (e2.equals(i2)) throw new D("found non-noded collapse at " + t2.fact.createLineString([e2, n2, i2]));
        } }], [{ key: "constructor_", value: function() {
          this._li = new we(), this._segStrings = null;
          var t3 = arguments[0];
          this._segStrings = t3;
        } }]);
      }();
      oi.fact = new ae();
      var ui = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "intersectsScaled", value: function(t3, e2) {
          var n2 = Math.min(t3.x, e2.x), i2 = Math.max(t3.x, e2.x), r2 = Math.min(t3.y, e2.y), s2 = Math.max(t3.y, e2.y), a2 = this._maxx < n2 || this._minx > i2 || this._maxy < r2 || this._miny > s2;
          if (a2) return false;
          var o2 = this.intersectsToleranceSquare(t3, e2);
          return G.isTrue(!(a2 && o2), "Found bad envelope test"), o2;
        } }, { key: "initCorners", value: function(t3) {
          var e2 = 0.5;
          this._minx = t3.x - e2, this._maxx = t3.x + e2, this._miny = t3.y - e2, this._maxy = t3.y + e2, this._corner[0] = new X(this._maxx, this._maxy), this._corner[1] = new X(this._minx, this._maxy), this._corner[2] = new X(this._minx, this._miny), this._corner[3] = new X(this._maxx, this._miny);
        } }, { key: "intersects", value: function(t3, e2) {
          return 1 === this._scaleFactor ? this.intersectsScaled(t3, e2) : (this.copyScaled(t3, this._p0Scaled), this.copyScaled(e2, this._p1Scaled), this.intersectsScaled(this._p0Scaled, this._p1Scaled));
        } }, { key: "scale", value: function(t3) {
          return Math.round(t3 * this._scaleFactor);
        } }, { key: "getCoordinate", value: function() {
          return this._originalPt;
        } }, { key: "copyScaled", value: function(t3, e2) {
          e2.x = this.scale(t3.x), e2.y = this.scale(t3.y);
        } }, { key: "getSafeEnvelope", value: function() {
          if (null === this._safeEnv) {
            var e2 = t2.SAFE_ENV_EXPANSION_FACTOR / this._scaleFactor;
            this._safeEnv = new U(this._originalPt.x - e2, this._originalPt.x + e2, this._originalPt.y - e2, this._originalPt.y + e2);
          }
          return this._safeEnv;
        } }, { key: "intersectsPixelClosure", value: function(t3, e2) {
          return this._li.computeIntersection(t3, e2, this._corner[0], this._corner[1]), !!this._li.hasIntersection() || (this._li.computeIntersection(t3, e2, this._corner[1], this._corner[2]), !!this._li.hasIntersection() || (this._li.computeIntersection(t3, e2, this._corner[2], this._corner[3]), !!this._li.hasIntersection() || (this._li.computeIntersection(t3, e2, this._corner[3], this._corner[0]), !!this._li.hasIntersection())));
        } }, { key: "intersectsToleranceSquare", value: function(t3, e2) {
          var n2 = false, i2 = false;
          return this._li.computeIntersection(t3, e2, this._corner[0], this._corner[1]), !!this._li.isProper() || (this._li.computeIntersection(t3, e2, this._corner[1], this._corner[2]), !!this._li.isProper() || (this._li.hasIntersection() && (n2 = true), this._li.computeIntersection(t3, e2, this._corner[2], this._corner[3]), !!this._li.isProper() || (this._li.hasIntersection() && (i2 = true), this._li.computeIntersection(t3, e2, this._corner[3], this._corner[0]), !!this._li.isProper() || (!(!n2 || !i2) || (!!t3.equals(this._pt) || !!e2.equals(this._pt))))));
        } }, { key: "addSnappedNode", value: function(t3, e2) {
          var n2 = t3.getCoordinate(e2), i2 = t3.getCoordinate(e2 + 1);
          return !!this.intersects(n2, i2) && (t3.addIntersection(this.getCoordinate(), e2), true);
        } }], [{ key: "constructor_", value: function() {
          this._li = null, this._pt = null, this._originalPt = null, this._ptScaled = null, this._p0Scaled = null, this._p1Scaled = null, this._scaleFactor = null, this._minx = null, this._maxx = null, this._miny = null, this._maxy = null, this._corner = new Array(4).fill(null), this._safeEnv = null;
          var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          if (this._originalPt = t3, this._pt = t3, this._scaleFactor = e2, this._li = n2, e2 <= 0) throw new m("Scale factor must be non-zero");
          1 !== e2 && (this._pt = new X(this.scale(t3.x), this.scale(t3.y)), this._p0Scaled = new X(), this._p1Scaled = new X()), this.initCorners(this._pt);
        } }]);
      }();
      ui.SAFE_ENV_EXPANSION_FACTOR = 0.75;
      var li = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "select", value: function() {
          if (1 === arguments.length) ;
          else if (2 === arguments.length) {
            var t2 = arguments[1];
            arguments[0].getLineSegment(t2, this.selectedSegment), this.select(this.selectedSegment);
          }
        } }], [{ key: "constructor_", value: function() {
          this.selectedSegment = new In();
        } }]);
      }(), hi = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "snap", value: function() {
          if (1 === arguments.length) {
            var t2 = arguments[0];
            return this.snap(t2, null, -1);
          }
          if (3 === arguments.length) {
            var e2 = arguments[0], i2 = arguments[1], r2 = arguments[2], a2 = e2.getSafeEnvelope(), o2 = new ci(e2, i2, r2);
            return this._index.query(a2, new (function() {
              return s(function t3() {
                n(this, t3);
              }, [{ key: "interfaces_", get: function() {
                return [ln];
              } }, { key: "visitItem", value: function(t3) {
                t3.select(a2, o2);
              } }]);
            }())()), o2.isNodeAdded();
          }
        } }], [{ key: "constructor_", value: function() {
          this._index = null;
          var t2 = arguments[0];
          this._index = t2;
        } }]);
      }(), ci = function(t2) {
        function i2() {
          var t3;
          return n(this, i2), t3 = e(this, i2), i2.constructor_.apply(t3, arguments), t3;
        }
        return l(i2, t2), s(i2, [{ key: "isNodeAdded", value: function() {
          return this._isNodeAdded;
        } }, { key: "select", value: function() {
          if (!(2 === arguments.length && Number.isInteger(arguments[1]) && arguments[0] instanceof Nn)) return f(i2, "select", this, 1).apply(this, arguments);
          var t3 = arguments[1], e2 = arguments[0].getContext();
          if (this._parentEdge === e2 && (t3 === this._hotPixelVertexIndex || t3 + 1 === this._hotPixelVertexIndex)) return null;
          this._isNodeAdded |= this._hotPixel.addSnappedNode(e2, t3);
        } }], [{ key: "constructor_", value: function() {
          this._hotPixel = null, this._parentEdge = null, this._hotPixelVertexIndex = null, this._isNodeAdded = false;
          var t3 = arguments[0], e2 = arguments[1], n2 = arguments[2];
          this._hotPixel = t3, this._parentEdge = e2, this._hotPixelVertexIndex = n2;
        } }]);
      }(li);
      hi.HotPixelSnapAction = ci;
      var fi = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "processIntersections", value: function(t2, e2, n2, i2) {
          if (t2 === n2 && e2 === i2) return null;
          var r2 = t2.getCoordinates()[e2], s2 = t2.getCoordinates()[e2 + 1], a2 = n2.getCoordinates()[i2], o2 = n2.getCoordinates()[i2 + 1];
          if (this._li.computeIntersection(r2, s2, a2, o2), this._li.hasIntersection() && this._li.isInteriorIntersection()) {
            for (var u2 = 0; u2 < this._li.getIntersectionNum(); u2++) this._interiorIntersections.add(this._li.getIntersection(u2));
            t2.addIntersections(this._li, e2, 0), n2.addIntersections(this._li, i2, 1);
          }
        } }, { key: "isDone", value: function() {
          return false;
        } }, { key: "getInteriorIntersections", value: function() {
          return this._interiorIntersections;
        } }, { key: "interfaces_", get: function() {
          return [Wn];
        } }], [{ key: "constructor_", value: function() {
          this._li = null, this._interiorIntersections = null;
          var t2 = arguments[0];
          this._li = t2, this._interiorIntersections = new yt();
        } }]);
      }(), gi = function() {
        return s(function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }, [{ key: "checkCorrectness", value: function(t2) {
          var e2 = xn.getNodedSubstrings(t2), n2 = new oi(e2);
          try {
            n2.checkValid();
          } catch (t3) {
            if (!(t3 instanceof p)) throw t3;
            t3.printStackTrace();
          }
        } }, { key: "getNodedSubstrings", value: function() {
          return xn.getNodedSubstrings(this._nodedSegStrings);
        } }, { key: "snapRound", value: function(t2, e2) {
          var n2 = this.findInteriorIntersections(t2, e2);
          this.computeIntersectionSnaps(n2), this.computeVertexSnaps(t2);
        } }, { key: "findInteriorIntersections", value: function(t2, e2) {
          var n2 = new fi(e2);
          return this._noder.setSegmentIntersector(n2), this._noder.computeNodes(t2), n2.getInteriorIntersections();
        } }, { key: "computeVertexSnaps", value: function() {
          if (rt(arguments[0], Z)) for (var t2 = arguments[0].iterator(); t2.hasNext(); ) {
            var e2 = t2.next();
            this.computeVertexSnaps(e2);
          }
          else if (arguments[0] instanceof xn) for (var n2 = arguments[0], i2 = n2.getCoordinates(), r2 = 0; r2 < i2.length; r2++) {
            var s2 = new ui(i2[r2], this._scaleFactor, this._li);
            this._pointSnapper.snap(s2, n2, r2) && n2.addIntersection(i2[r2], r2);
          }
        } }, { key: "computeNodes", value: function(t2) {
          this._nodedSegStrings = t2, this._noder = new Cn(), this._pointSnapper = new hi(this._noder.getIndex()), this.snapRound(t2, this._li);
        } }, { key: "computeIntersectionSnaps", value: function(t2) {
          for (var e2 = t2.iterator(); e2.hasNext(); ) {
            var n2 = e2.next(), i2 = new ui(n2, this._scaleFactor, this._li);
            this._pointSnapper.snap(i2);
          }
        } }, { key: "interfaces_", get: function() {
          return [Sn];
        } }], [{ key: "constructor_", value: function() {
          this._pm = null, this._li = null, this._scaleFactor = null, this._noder = null, this._pointSnapper = null, this._nodedSegStrings = null;
          var t2 = arguments[0];
          this._pm = t2, this._li = new we(), this._li.setPrecisionModel(t2), this._scaleFactor = t2.getScale();
        } }]);
      }(), vi = function() {
        function t2() {
          n(this, t2), t2.constructor_.apply(this, arguments);
        }
        return s(t2, [{ key: "bufferFixedPrecision", value: function(t3) {
          var e2 = new ai(new gi(new ie(1)), t3.getScale()), n2 = new si(this._bufParams);
          n2.setWorkingPrecisionModel(t3), n2.setNoder(e2), this._resultGeometry = n2.buffer(this._argGeom, this._distance);
        } }, { key: "bufferReducedPrecision", value: function() {
          if (0 === arguments.length) {
            for (var e2 = t2.MAX_PRECISION_DIGITS; e2 >= 0; e2--) {
              try {
                this.bufferReducedPrecision(e2);
              } catch (t3) {
                if (!(t3 instanceof gt)) throw t3;
                this._saveException = t3;
              }
              if (null !== this._resultGeometry) return null;
            }
            throw this._saveException;
          }
          if (1 === arguments.length) {
            var n2 = arguments[0], i2 = t2.precisionScaleFactor(this._argGeom, this._distance, n2), r2 = new ie(i2);
            this.bufferFixedPrecision(r2);
          }
        } }, { key: "computeGeometry", value: function() {
          if (this.bufferOriginalPrecision(), null !== this._resultGeometry) return null;
          var t3 = this._argGeom.getFactory().getPrecisionModel();
          t3.getType() === ie.FIXED ? this.bufferFixedPrecision(t3) : this.bufferReducedPrecision();
        } }, { key: "setQuadrantSegments", value: function(t3) {
          this._bufParams.setQuadrantSegments(t3);
        } }, { key: "bufferOriginalPrecision", value: function() {
          try {
            var t3 = new si(this._bufParams);
            this._resultGeometry = t3.buffer(this._argGeom, this._distance);
          } catch (t4) {
            if (!(t4 instanceof D)) throw t4;
            this._saveException = t4;
          }
        } }, { key: "getResultGeometry", value: function(t3) {
          return this._distance = t3, this.computeGeometry(), this._resultGeometry;
        } }, { key: "setEndCapStyle", value: function(t3) {
          this._bufParams.setEndCapStyle(t3);
        } }], [{ key: "constructor_", value: function() {
          if (this._argGeom = null, this._distance = null, this._bufParams = new _(), this._resultGeometry = null, this._saveException = null, 1 === arguments.length) {
            var t3 = arguments[0];
            this._argGeom = t3;
          } else if (2 === arguments.length) {
            var e2 = arguments[0], n2 = arguments[1];
            this._argGeom = e2, this._bufParams = n2;
          }
        } }, { key: "bufferOp", value: function() {
          if (2 === arguments.length) {
            var e2 = arguments[1];
            return new t2(arguments[0]).getResultGeometry(e2);
          }
          if (3 === arguments.length) {
            if (Number.isInteger(arguments[2]) && arguments[0] instanceof V && "number" == typeof arguments[1]) {
              var n2 = arguments[1], i2 = arguments[2], r2 = new t2(arguments[0]);
              return r2.setQuadrantSegments(i2), r2.getResultGeometry(n2);
            }
            if (arguments[2] instanceof _ && arguments[0] instanceof V && "number" == typeof arguments[1]) {
              var s2 = arguments[1];
              return new t2(arguments[0], arguments[2]).getResultGeometry(s2);
            }
          } else if (4 === arguments.length) {
            var a2 = arguments[1], o2 = arguments[2], u2 = arguments[3], l2 = new t2(arguments[0]);
            return l2.setQuadrantSegments(o2), l2.setEndCapStyle(u2), l2.getResultGeometry(a2);
          }
        } }, { key: "precisionScaleFactor", value: function(t3, e2, n2) {
          var i2 = t3.getEnvelopeInternal(), r2 = kt.max(Math.abs(i2.getMaxX()), Math.abs(i2.getMaxY()), Math.abs(i2.getMinX()), Math.abs(i2.getMinY())) + 2 * (e2 > 0 ? e2 : 0), s2 = n2 - Math.trunc(Math.log(r2) / Math.log(10) + 1);
          return Math.pow(10, s2);
        } }]);
      }();
      vi.CAP_ROUND = _.CAP_ROUND, vi.CAP_BUTT = _.CAP_FLAT, vi.CAP_FLAT = _.CAP_FLAT, vi.CAP_SQUARE = _.CAP_SQUARE, vi.MAX_PRECISION_DIGITS = 12;
      var yi = ["Point", "MultiPoint", "LineString", "MultiLineString", "Polygon", "MultiPolygon"], di = function() {
        return s(function t2(e2) {
          n(this, t2), this.geometryFactory = e2 || new ae();
        }, [{ key: "read", value: function(t2) {
          var e2, n2 = (e2 = "string" == typeof t2 ? JSON.parse(t2) : t2).type;
          if (!_i[n2]) throw new Error("Unknown GeoJSON type: " + e2.type);
          return -1 !== yi.indexOf(n2) ? _i[n2].call(this, e2.coordinates) : "GeometryCollection" === n2 ? _i[n2].call(this, e2.geometries) : _i[n2].call(this, e2);
        } }, { key: "write", value: function(t2) {
          var e2 = t2.getGeometryType();
          if (!pi[e2]) throw new Error("Geometry is not supported");
          return pi[e2].call(this, t2);
        } }]);
      }(), _i = { Feature: function(t2) {
        var e2 = {};
        for (var n2 in t2) e2[n2] = t2[n2];
        if (t2.geometry) {
          var i2 = t2.geometry.type;
          if (!_i[i2]) throw new Error("Unknown GeoJSON type: " + t2.type);
          e2.geometry = this.read(t2.geometry);
        }
        return t2.bbox && (e2.bbox = _i.bbox.call(this, t2.bbox)), e2;
      }, FeatureCollection: function(t2) {
        var e2 = {};
        if (t2.features) {
          e2.features = [];
          for (var n2 = 0; n2 < t2.features.length; ++n2) e2.features.push(this.read(t2.features[n2]));
        }
        return t2.bbox && (e2.bbox = this.parse.bbox.call(this, t2.bbox)), e2;
      }, coordinates: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2.length; ++n2) {
          var r2 = t2[n2];
          e2.push(i(X, g(r2)));
        }
        return e2;
      }, bbox: function(t2) {
        return this.geometryFactory.createLinearRing([new X(t2[0], t2[1]), new X(t2[2], t2[1]), new X(t2[2], t2[3]), new X(t2[0], t2[3]), new X(t2[0], t2[1])]);
      }, Point: function(t2) {
        var e2 = i(X, g(t2));
        return this.geometryFactory.createPoint(e2);
      }, MultiPoint: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2.length; ++n2) e2.push(_i.Point.call(this, t2[n2]));
        return this.geometryFactory.createMultiPoint(e2);
      }, LineString: function(t2) {
        var e2 = _i.coordinates.call(this, t2);
        return this.geometryFactory.createLineString(e2);
      }, MultiLineString: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2.length; ++n2) e2.push(_i.LineString.call(this, t2[n2]));
        return this.geometryFactory.createMultiLineString(e2);
      }, Polygon: function(t2) {
        for (var e2 = _i.coordinates.call(this, t2[0]), n2 = this.geometryFactory.createLinearRing(e2), i2 = [], r2 = 1; r2 < t2.length; ++r2) {
          var s2 = t2[r2], a2 = _i.coordinates.call(this, s2), o2 = this.geometryFactory.createLinearRing(a2);
          i2.push(o2);
        }
        return this.geometryFactory.createPolygon(n2, i2);
      }, MultiPolygon: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2.length; ++n2) {
          var i2 = t2[n2];
          e2.push(_i.Polygon.call(this, i2));
        }
        return this.geometryFactory.createMultiPolygon(e2);
      }, GeometryCollection: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2.length; ++n2) {
          var i2 = t2[n2];
          e2.push(this.read(i2));
        }
        return this.geometryFactory.createGeometryCollection(e2);
      } }, pi = { coordinate: function(t2) {
        var e2 = [t2.x, t2.y];
        return t2.z && e2.push(t2.z), t2.m && e2.push(t2.m), e2;
      }, Point: function(t2) {
        return { type: "Point", coordinates: pi.coordinate.call(this, t2.getCoordinate()) };
      }, MultiPoint: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2._geometries.length; ++n2) {
          var i2 = t2._geometries[n2], r2 = pi.Point.call(this, i2);
          e2.push(r2.coordinates);
        }
        return { type: "MultiPoint", coordinates: e2 };
      }, LineString: function(t2) {
        for (var e2 = [], n2 = t2.getCoordinates(), i2 = 0; i2 < n2.length; ++i2) {
          var r2 = n2[i2];
          e2.push(pi.coordinate.call(this, r2));
        }
        return { type: "LineString", coordinates: e2 };
      }, MultiLineString: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2._geometries.length; ++n2) {
          var i2 = t2._geometries[n2], r2 = pi.LineString.call(this, i2);
          e2.push(r2.coordinates);
        }
        return { type: "MultiLineString", coordinates: e2 };
      }, Polygon: function(t2) {
        var e2 = [], n2 = pi.LineString.call(this, t2._shell);
        e2.push(n2.coordinates);
        for (var i2 = 0; i2 < t2._holes.length; ++i2) {
          var r2 = t2._holes[i2], s2 = pi.LineString.call(this, r2);
          e2.push(s2.coordinates);
        }
        return { type: "Polygon", coordinates: e2 };
      }, MultiPolygon: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2._geometries.length; ++n2) {
          var i2 = t2._geometries[n2], r2 = pi.Polygon.call(this, i2);
          e2.push(r2.coordinates);
        }
        return { type: "MultiPolygon", coordinates: e2 };
      }, GeometryCollection: function(t2) {
        for (var e2 = [], n2 = 0; n2 < t2._geometries.length; ++n2) {
          var i2 = t2._geometries[n2], r2 = i2.getGeometryType();
          e2.push(pi[r2].call(this, i2));
        }
        return { type: "GeometryCollection", geometries: e2 };
      } };
      return { BufferOp: vi, GeoJSONReader: function() {
        return s(function t2(e2) {
          n(this, t2), this.parser = new di(e2 || new ae());
        }, [{ key: "read", value: function(t2) {
          return this.parser.read(t2);
        } }]);
      }(), GeoJSONWriter: function() {
        return s(function t2() {
          n(this, t2), this.parser = new di(this.geometryFactory);
        }, [{ key: "write", value: function(t2) {
          return this.parser.write(t2);
        } }]);
      }() };
    });
  }
});

// node_modules/@turf/bbox/node_modules/@turf/helpers/dist/esm/index.js
var earthRadius = 63710088e-1;
var factors = {
  centimeters: earthRadius * 100,
  centimetres: earthRadius * 100,
  degrees: 360 / (2 * Math.PI),
  feet: earthRadius * 3.28084,
  inches: earthRadius * 39.37,
  kilometers: earthRadius / 1e3,
  kilometres: earthRadius / 1e3,
  meters: earthRadius,
  metres: earthRadius,
  miles: earthRadius / 1609.344,
  millimeters: earthRadius * 1e3,
  millimetres: earthRadius * 1e3,
  nauticalmiles: earthRadius / 1852,
  radians: 1,
  yards: earthRadius * 1.0936
};

// node_modules/@turf/bbox/node_modules/@turf/meta/dist/esm/index.js
function coordEach(geojson, callback, excludeWrapCoord) {
  if (geojson === null) return;
  var j, k, l, geometry, stopG, coords, geometryMaybeCollection, wrapShrink = 0, coordIndex = 0, isGeometryCollection, type = geojson.type, isFeatureCollection = type === "FeatureCollection", isFeature = type === "Feature", stop = isFeatureCollection ? geojson.features.length : 1;
  for (var featureIndex = 0; featureIndex < stop; featureIndex++) {
    geometryMaybeCollection = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[featureIndex].geometry
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.geometry
    ) : geojson;
    isGeometryCollection = geometryMaybeCollection ? geometryMaybeCollection.type === "GeometryCollection" : false;
    stopG = isGeometryCollection ? geometryMaybeCollection.geometries.length : 1;
    for (var geomIndex = 0; geomIndex < stopG; geomIndex++) {
      var multiFeatureIndex = 0;
      var geometryIndex = 0;
      geometry = isGeometryCollection ? geometryMaybeCollection.geometries[geomIndex] : geometryMaybeCollection;
      if (geometry === null) continue;
      coords = geometry.coordinates;
      var geomType = geometry.type;
      wrapShrink = excludeWrapCoord && (geomType === "Polygon" || geomType === "MultiPolygon") ? 1 : 0;
      switch (geomType) {
        case null:
          break;
        case "Point":
          if (
            // @ts-expect-error: Known type conflict
            callback(
              coords,
              coordIndex,
              featureIndex,
              multiFeatureIndex,
              geometryIndex
            ) === false
          )
            return false;
          coordIndex++;
          multiFeatureIndex++;
          break;
        case "LineString":
        case "MultiPoint":
          for (j = 0; j < coords.length; j++) {
            if (
              // @ts-expect-error: Known type conflict
              callback(
                coords[j],
                coordIndex,
                featureIndex,
                multiFeatureIndex,
                geometryIndex
              ) === false
            )
              return false;
            coordIndex++;
            if (geomType === "MultiPoint") multiFeatureIndex++;
          }
          if (geomType === "LineString") multiFeatureIndex++;
          break;
        case "Polygon":
        case "MultiLineString":
          for (j = 0; j < coords.length; j++) {
            for (k = 0; k < coords[j].length - wrapShrink; k++) {
              if (
                // @ts-expect-error: Known type conflict
                callback(
                  coords[j][k],
                  coordIndex,
                  featureIndex,
                  multiFeatureIndex,
                  geometryIndex
                ) === false
              )
                return false;
              coordIndex++;
            }
            if (geomType === "MultiLineString") multiFeatureIndex++;
            if (geomType === "Polygon") geometryIndex++;
          }
          if (geomType === "Polygon") multiFeatureIndex++;
          break;
        case "MultiPolygon":
          for (j = 0; j < coords.length; j++) {
            geometryIndex = 0;
            for (k = 0; k < coords[j].length; k++) {
              for (l = 0; l < coords[j][k].length - wrapShrink; l++) {
                if (
                  // @ts-expect-error: Known type conflict
                  callback(
                    coords[j][k][l],
                    coordIndex,
                    featureIndex,
                    multiFeatureIndex,
                    geometryIndex
                  ) === false
                )
                  return false;
                coordIndex++;
              }
              geometryIndex++;
            }
            multiFeatureIndex++;
          }
          break;
        case "GeometryCollection":
          for (j = 0; j < geometry.geometries.length; j++)
            if (
              // @ts-expect-error: Known type conflict
              coordEach(geometry.geometries[j], callback, excludeWrapCoord) === false
            )
              return false;
          break;
        default:
          throw new Error("Unknown Geometry Type");
      }
    }
  }
}

// node_modules/@turf/bbox/dist/esm/index.js
function bbox(geojson, options = {}) {
  if (geojson.bbox != null && true !== options.recompute) {
    return geojson.bbox;
  }
  const result = [Infinity, Infinity, -Infinity, -Infinity];
  coordEach(geojson, (coord) => {
    if (result[0] > coord[0]) {
      result[0] = coord[0];
    }
    if (result[1] > coord[1]) {
      result[1] = coord[1];
    }
    if (result[2] < coord[0]) {
      result[2] = coord[0];
    }
    if (result[3] < coord[1]) {
      result[3] = coord[1];
    }
  });
  return result;
}

// node_modules/@turf/center/node_modules/@turf/helpers/dist/esm/index.js
var earthRadius2 = 63710088e-1;
var factors2 = {
  centimeters: earthRadius2 * 100,
  centimetres: earthRadius2 * 100,
  degrees: 360 / (2 * Math.PI),
  feet: earthRadius2 * 3.28084,
  inches: earthRadius2 * 39.37,
  kilometers: earthRadius2 / 1e3,
  kilometres: earthRadius2 / 1e3,
  meters: earthRadius2,
  metres: earthRadius2,
  miles: earthRadius2 / 1609.344,
  millimeters: earthRadius2 * 1e3,
  millimetres: earthRadius2 * 1e3,
  nauticalmiles: earthRadius2 / 1852,
  radians: 1,
  yards: earthRadius2 * 1.0936
};
function feature2(geom, properties, options = {}) {
  const feat = { type: "Feature" };
  if (options.id === 0 || options.id) {
    feat.id = options.id;
  }
  if (options.bbox) {
    feat.bbox = options.bbox;
  }
  feat.properties = properties || {};
  feat.geometry = geom;
  return feat;
}
function point2(coordinates, properties, options = {}) {
  if (!coordinates) {
    throw new Error("coordinates is required");
  }
  if (!Array.isArray(coordinates)) {
    throw new Error("coordinates must be an Array");
  }
  if (coordinates.length < 2) {
    throw new Error("coordinates must be at least 2 numbers long");
  }
  if (!isNumber(coordinates[0]) || !isNumber(coordinates[1])) {
    throw new Error("coordinates must contain numbers");
  }
  const geom = {
    type: "Point",
    coordinates
  };
  return feature2(geom, properties, options);
}
function isNumber(num) {
  return !isNaN(num) && num !== null && !Array.isArray(num);
}

// node_modules/@turf/center/dist/esm/index.js
function center(geojson, options = {}) {
  const ext = bbox(geojson);
  const x = (ext[0] + ext[2]) / 2;
  const y = (ext[1] + ext[3]) / 2;
  return point2([x, y], options.properties, options);
}

// node_modules/@turf/buffer/dist/esm/index.js
var import_jsts = __toESM(require_jsts_min());

// node_modules/@turf/buffer/node_modules/@turf/helpers/dist/esm/index.js
var earthRadius3 = 63710088e-1;
var factors3 = {
  centimeters: earthRadius3 * 100,
  centimetres: earthRadius3 * 100,
  degrees: 360 / (2 * Math.PI),
  feet: earthRadius3 * 3.28084,
  inches: earthRadius3 * 39.37,
  kilometers: earthRadius3 / 1e3,
  kilometres: earthRadius3 / 1e3,
  meters: earthRadius3,
  metres: earthRadius3,
  miles: earthRadius3 / 1609.344,
  millimeters: earthRadius3 * 1e3,
  millimetres: earthRadius3 * 1e3,
  nauticalmiles: earthRadius3 / 1852,
  radians: 1,
  yards: earthRadius3 * 1.0936
};
function feature3(geom, properties, options = {}) {
  const feat = { type: "Feature" };
  if (options.id === 0 || options.id) {
    feat.id = options.id;
  }
  if (options.bbox) {
    feat.bbox = options.bbox;
  }
  feat.properties = properties || {};
  feat.geometry = geom;
  return feat;
}
function featureCollection(features, options = {}) {
  const fc = { type: "FeatureCollection" };
  if (options.id) {
    fc.id = options.id;
  }
  if (options.bbox) {
    fc.bbox = options.bbox;
  }
  fc.features = features;
  return fc;
}
function radiansToLength(radians, units = "kilometers") {
  const factor = factors3[units];
  if (!factor) {
    throw new Error(units + " units is invalid");
  }
  return radians * factor;
}
function lengthToRadians(distance, units = "kilometers") {
  const factor = factors3[units];
  if (!factor) {
    throw new Error(units + " units is invalid");
  }
  return distance / factor;
}

// node_modules/@turf/buffer/node_modules/@turf/meta/dist/esm/index.js
function featureEach(geojson, callback) {
  if (geojson.type === "Feature") {
    callback(geojson, 0);
  } else if (geojson.type === "FeatureCollection") {
    for (var i = 0; i < geojson.features.length; i++) {
      if (callback(geojson.features[i], i) === false) break;
    }
  }
}
function geomEach(geojson, callback) {
  var i, j, g, geometry, stopG, geometryMaybeCollection, isGeometryCollection, featureProperties, featureBBox, featureId, featureIndex = 0, isFeatureCollection = geojson.type === "FeatureCollection", isFeature = geojson.type === "Feature", stop = isFeatureCollection ? geojson.features.length : 1;
  for (i = 0; i < stop; i++) {
    geometryMaybeCollection = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].geometry
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.geometry
    ) : geojson;
    featureProperties = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].properties
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.properties
    ) : {};
    featureBBox = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].bbox
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.bbox
    ) : void 0;
    featureId = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].id
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.id
    ) : void 0;
    isGeometryCollection = geometryMaybeCollection ? geometryMaybeCollection.type === "GeometryCollection" : false;
    stopG = isGeometryCollection ? geometryMaybeCollection.geometries.length : 1;
    for (g = 0; g < stopG; g++) {
      geometry = isGeometryCollection ? geometryMaybeCollection.geometries[g] : geometryMaybeCollection;
      if (geometry === null) {
        if (
          // @ts-expect-error: Known type conflict
          callback(
            // @ts-expect-error: Known type conflict
            null,
            featureIndex,
            featureProperties,
            featureBBox,
            featureId
          ) === false
        )
          return false;
        continue;
      }
      switch (geometry.type) {
        case "Point":
        case "LineString":
        case "MultiPoint":
        case "Polygon":
        case "MultiLineString":
        case "MultiPolygon": {
          if (
            // @ts-expect-error: Known type conflict
            callback(
              geometry,
              featureIndex,
              featureProperties,
              featureBBox,
              featureId
            ) === false
          )
            return false;
          break;
        }
        case "GeometryCollection": {
          for (j = 0; j < geometry.geometries.length; j++) {
            if (
              // @ts-expect-error: Known type conflict
              callback(
                geometry.geometries[j],
                featureIndex,
                featureProperties,
                featureBBox,
                featureId
              ) === false
            )
              return false;
          }
          break;
        }
        default:
          throw new Error("Unknown Geometry Type");
      }
    }
    featureIndex++;
  }
}

// node_modules/@turf/buffer/dist/esm/index.js
var { BufferOp, GeoJSONReader, GeoJSONWriter } = import_jsts.default;
function buffer(geojson, radius, options) {
  options = options || {};
  var units = options.units || "kilometers";
  var steps = options.steps || 8;
  if (!geojson) throw new Error("geojson is required");
  if (typeof options !== "object") throw new Error("options must be an object");
  if (typeof steps !== "number") throw new Error("steps must be an number");
  if (radius === void 0) throw new Error("radius is required");
  if (steps <= 0) throw new Error("steps must be greater than 0");
  var results = [];
  switch (geojson.type) {
    case "GeometryCollection":
      geomEach(geojson, function(geometry) {
        var buffered = bufferFeature(geometry, radius, units, steps);
        if (buffered) results.push(buffered);
      });
      return featureCollection(results);
    case "FeatureCollection":
      featureEach(geojson, function(feature22) {
        var multiBuffered = bufferFeature(feature22, radius, units, steps);
        if (multiBuffered) {
          featureEach(multiBuffered, function(buffered) {
            if (buffered) results.push(buffered);
          });
        }
      });
      return featureCollection(results);
  }
  return bufferFeature(geojson, radius, units, steps);
}
function bufferFeature(geojson, radius, units, steps) {
  var properties = geojson.properties || {};
  var geometry = geojson.type === "Feature" ? geojson.geometry : geojson;
  if (geometry.type === "GeometryCollection") {
    var results = [];
    geomEach(geojson, function(geometry2) {
      var buffered2 = bufferFeature(geometry2, radius, units, steps);
      if (buffered2) results.push(buffered2);
    });
    return featureCollection(results);
  }
  var projection = defineProjection(geometry);
  var projected = {
    type: geometry.type,
    coordinates: projectCoords(geometry.coordinates, projection)
  };
  var reader = new GeoJSONReader();
  var geom = reader.read(projected);
  var distance = radiansToLength(lengthToRadians(radius, units), "meters");
  var buffered = BufferOp.bufferOp(geom, distance, steps);
  var writer = new GeoJSONWriter();
  buffered = writer.write(buffered);
  if (coordsIsNaN(buffered.coordinates)) return void 0;
  var result = {
    type: buffered.type,
    coordinates: unprojectCoords(buffered.coordinates, projection)
  };
  return feature3(result, properties);
}
function coordsIsNaN(coords) {
  if (Array.isArray(coords[0])) return coordsIsNaN(coords[0]);
  return isNaN(coords[0]);
}
function projectCoords(coords, proj) {
  if (typeof coords[0] !== "object") return proj(coords);
  return coords.map(function(coord) {
    return projectCoords(coord, proj);
  });
}
function unprojectCoords(coords, proj) {
  if (typeof coords[0] !== "object") return proj.invert(coords);
  return coords.map(function(coord) {
    return unprojectCoords(coord, proj);
  });
}
function defineProjection(geojson) {
  var coords = center(geojson).geometry.coordinates;
  var rotation = [-coords[0], -coords[1]];
  return azimuthalEquidistant_default().rotate(rotation).scale(earthRadius3);
}
var turf_buffer_default = buffer;
export {
  buffer,
  turf_buffer_default as default
};
//# sourceMappingURL=@turf_buffer.js.map
