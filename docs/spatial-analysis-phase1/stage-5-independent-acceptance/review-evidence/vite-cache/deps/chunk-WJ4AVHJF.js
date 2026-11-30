import {
  Exception,
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/org/locationtech/jts/util/NumberUtil.js
var NumberUtil = class {
  static equalsWithTolerance(x1, x2, tolerance) {
    return Math.abs(x1 - x2) <= tolerance;
  }
};

// node_modules/jsts/java/lang/Long.js
var Long = class {
  constructor(high, low) {
    this.low = low || 0;
    this.high = high || 0;
  }
  static toBinaryString(i) {
    let mask;
    let result = "";
    for (mask = 2147483648; mask > 0; mask >>>= 1)
      result += (i.high & mask) === mask ? "1" : "0";
    for (mask = 2147483648; mask > 0; mask >>>= 1)
      result += (i.low & mask) === mask ? "1" : "0";
    return result;
  }
};

// node_modules/jsts/java/lang/Double.js
function Double() {
}
Double.NaN = NaN;
Double.isNaN = (n) => Number.isNaN(n);
Double.isInfinite = (n) => !Number.isFinite(n);
Double.MAX_VALUE = Number.MAX_VALUE;
Double.POSITIVE_INFINITY = Number.POSITIVE_INFINITY;
Double.NEGATIVE_INFINITY = Number.NEGATIVE_INFINITY;
if (typeof Float64Array === "function" && typeof Int32Array === "function")
  (function() {
    const EXP_BIT_MASK = 2146435072;
    const SIGNIF_BIT_MASK = 1048575;
    const f64buf = new Float64Array(1);
    const i32buf = new Int32Array(f64buf.buffer);
    Double.doubleToLongBits = function(value) {
      f64buf[0] = value;
      let low = i32buf[0] | 0;
      let high = i32buf[1] | 0;
      if ((high & EXP_BIT_MASK) === EXP_BIT_MASK && (high & SIGNIF_BIT_MASK) !== 0 && low !== 0) {
        low = 0 | 0;
        high = 2146959360 | 0;
      }
      return new Long(high, low);
    };
    Double.longBitsToDouble = function(bits) {
      i32buf[0] = bits.low;
      i32buf[1] = bits.high;
      return f64buf[0];
    };
  })();
else
  (function() {
    const BIAS = 1023;
    const log2 = Math.log2;
    const floor = Math.floor;
    const pow = Math.pow;
    const MAX_REL_BITS_INTEGER = function() {
      for (let i = 53; i > 0; i--) {
        const bits = pow(2, i) - 1;
        if (floor(log2(bits)) + 1 === i) return bits;
      }
      return 0;
    }();
    Double.doubleToLongBits = function(value) {
      let x, y, f, bits, skip;
      let sign, exp, high, low;
      if (value < 0 || 1 / value === Number.NEGATIVE_INFINITY) {
        sign = 1 << 31;
        value = -value;
      } else {
        sign = 0;
      }
      if (value === 0) {
        low = 0 | 0;
        high = sign;
        return new Long(high, low);
      }
      if (value === Infinity) {
        low = 0 | 0;
        high = sign | 2146435072;
        return new Long(high, low);
      }
      if (value !== value) {
        low = 0 | 0;
        high = 2146959360;
        return new Long(high, low);
      }
      bits = 0;
      low = 0 | 0;
      x = floor(value);
      if (x > 1)
        if (x <= MAX_REL_BITS_INTEGER) {
          bits = floor(log2(x));
          if (bits <= 20) {
            low = 0 | 0;
            high = x << 20 - bits & 1048575;
          } else {
            f = bits - 20;
            y = pow(2, f);
            low = x % y << 32 - f;
            high = x / y & 1048575;
          }
        } else {
          f = x;
          low = 0 | 0;
          for (; ; ) {
            y = f / 2;
            f = floor(y);
            if (f === 0)
              break;
            bits++;
            low >>>= 1;
            low |= (high & 1) << 31;
            high >>>= 1;
            if (y !== f)
              high |= 524288;
          }
        }
      exp = bits + BIAS;
      skip = x === 0;
      x = value - x;
      if (bits < 52 && x !== 0) {
        f = 0;
        for (; ; ) {
          y = x * 2;
          if (y >= 1) {
            x = y - 1;
            if (!skip) {
              f <<= 1;
              f |= 1;
              bits++;
            } else {
              exp--;
              skip = false;
            }
          } else {
            x = y;
            if (!skip) {
              f <<= 1;
              bits++;
            } else if (--exp === 0) {
              bits++;
              skip = false;
            }
          }
          if (bits === 20) {
            high |= f;
            f = 0;
          } else if (bits === 52) {
            low |= f;
            break;
          }
          if (y === 1) {
            if (bits < 20)
              high |= f << 20 - bits;
            else if (bits < 52) low |= f << 52 - bits;
            break;
          }
        }
      }
      high |= exp << 20;
      high |= sign;
      return new Long(high, low);
    };
    Double.longBitsToDouble = function(bits) {
      let i;
      let x, exp, fract;
      const high = bits.high;
      const low = bits.low;
      const sign = high & 1 << 31 ? -1 : 1;
      exp = ((high & 2146435072) >> 20) - BIAS;
      fract = 0;
      x = 1 << 19;
      for (i = 1; i <= 20; i++) {
        if (high & x) fract += pow(2, -i);
        x >>>= 1;
      }
      x = 1 << 31;
      for (i = 21; i <= 52; i++) {
        if (low & x) fract += pow(2, -i);
        x >>>= 1;
      }
      if (exp === -BIAS) {
        if (fract === 0)
          return sign * 0;
        exp = -1022;
      } else if (exp === BIAS + 1) {
        if (fract === 0)
          return sign / 0;
        return NaN;
      } else {
        fract += 1;
      }
      return sign * fract * pow(2, exp);
    };
  })();

// node_modules/jsts/java/lang/Comparable.js
function Comparable() {
}

// node_modules/jsts/java/lang/Cloneable.js
function Clonable() {
}

// node_modules/jsts/java/util/Comparator.js
function Comparator() {
}

// node_modules/jsts/java/io/Serializable.js
function Serializable() {
}

// node_modules/jsts/java/lang/RuntimeException.js
var RuntimeException = class _RuntimeException extends Exception {
  constructor(message) {
    super(message);
    this.name = Object.keys({ RuntimeException: _RuntimeException })[0];
  }
};

// node_modules/jsts/org/locationtech/jts/util/AssertionFailedException.js
var AssertionFailedException = class _AssertionFailedException extends RuntimeException {
  constructor() {
    super();
    _AssertionFailedException.constructor_.apply(this, arguments);
  }
  static constructor_() {
    if (arguments.length === 0) {
      RuntimeException.constructor_.call(this);
    } else if (arguments.length === 1) {
      const message = arguments[0];
      RuntimeException.constructor_.call(this, message);
    }
  }
};

// node_modules/jsts/org/locationtech/jts/util/Assert.js
var Assert = class _Assert {
  static shouldNeverReachHere() {
    if (arguments.length === 0) {
      _Assert.shouldNeverReachHere(null);
    } else if (arguments.length === 1) {
      const message = arguments[0];
      throw new AssertionFailedException("Should never reach here" + (message !== null ? ": " + message : ""));
    }
  }
  static isTrue() {
    if (arguments.length === 1) {
      const assertion = arguments[0];
      _Assert.isTrue(assertion, null);
    } else if (arguments.length === 2) {
      const assertion = arguments[0], message = arguments[1];
      if (!assertion)
        if (message === null)
          throw new AssertionFailedException();
        else
          throw new AssertionFailedException(message);
    }
  }
  static equals() {
    if (arguments.length === 2) {
      const expectedValue = arguments[0], actualValue = arguments[1];
      _Assert.equals(expectedValue, actualValue, null);
    } else if (arguments.length === 3) {
      const expectedValue = arguments[0], actualValue = arguments[1], message = arguments[2];
      if (!actualValue.equals(expectedValue))
        throw new AssertionFailedException("Expected " + expectedValue + " but encountered " + actualValue + (message !== null ? ": " + message : ""));
    }
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Coordinate.js
var kBuf = new ArrayBuffer(8);
var kBufAsF64 = new Float64Array(kBuf);
var kBufAsI32 = new Int32Array(kBuf);
var Coordinate = class _Coordinate {
  constructor() {
    _Coordinate.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.x = null;
    this.y = null;
    this.z = null;
    if (arguments.length === 0) {
      _Coordinate.constructor_.call(this, 0, 0);
    } else if (arguments.length === 1) {
      const c = arguments[0];
      _Coordinate.constructor_.call(this, c.x, c.y, c.getZ());
    } else if (arguments.length === 2) {
      const x = arguments[0], y = arguments[1];
      _Coordinate.constructor_.call(this, x, y, _Coordinate.NULL_ORDINATE);
    } else if (arguments.length === 3) {
      const x = arguments[0], y = arguments[1], z = arguments[2];
      this.x = x;
      this.y = y;
      this.z = z;
    }
  }
  static hashCode(n) {
    kBufAsF64[0] = n;
    return kBufAsI32[0] ^ kBufAsI32[1];
  }
  getM() {
    return Double.NaN;
  }
  setOrdinate(ordinateIndex, value) {
    switch (ordinateIndex) {
      case _Coordinate.X:
        this.x = value;
        break;
      case _Coordinate.Y:
        this.y = value;
        break;
      case _Coordinate.Z:
        this.setZ(value);
        break;
      default:
        throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
    }
  }
  equals2D() {
    if (arguments.length === 1) {
      const other = arguments[0];
      if (this.x !== other.x)
        return false;
      if (this.y !== other.y)
        return false;
      return true;
    } else if (arguments.length === 2) {
      const c = arguments[0], tolerance = arguments[1];
      if (!NumberUtil.equalsWithTolerance(this.x, c.x, tolerance))
        return false;
      if (!NumberUtil.equalsWithTolerance(this.y, c.y, tolerance))
        return false;
      return true;
    }
  }
  setM(m) {
    throw new IllegalArgumentException("Invalid ordinate index: " + _Coordinate.M);
  }
  getZ() {
    return this.z;
  }
  getOrdinate(ordinateIndex) {
    switch (ordinateIndex) {
      case _Coordinate.X:
        return this.x;
      case _Coordinate.Y:
        return this.y;
      case _Coordinate.Z:
        return this.getZ();
    }
    throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
  }
  equals3D(other) {
    return this.x === other.x && this.y === other.y && (this.getZ() === other.getZ() || Double.isNaN(this.getZ()) && Double.isNaN(other.getZ()));
  }
  equals(other) {
    if (!(other instanceof _Coordinate))
      return false;
    return this.equals2D(other);
  }
  equalInZ(c, tolerance) {
    return NumberUtil.equalsWithTolerance(this.getZ(), c.getZ(), tolerance);
  }
  setX(x) {
    this.x = x;
  }
  compareTo(o) {
    const other = o;
    if (this.x < other.x) return -1;
    if (this.x > other.x) return 1;
    if (this.y < other.y) return -1;
    if (this.y > other.y) return 1;
    return 0;
  }
  getX() {
    return this.x;
  }
  setZ(z) {
    this.z = z;
  }
  clone() {
    try {
      const coord = null;
      return coord;
    } catch (e) {
      if (e instanceof CloneNotSupportedException) {
        Assert.shouldNeverReachHere("this shouldn't happen because this class is Cloneable");
        return null;
      } else {
        throw e;
      }
    } finally {
    }
  }
  copy() {
    return new _Coordinate(this);
  }
  toString() {
    return "(" + this.x + ", " + this.y + ", " + this.getZ() + ")";
  }
  distance3D(c) {
    const dx = this.x - c.x;
    const dy = this.y - c.y;
    const dz = this.getZ() - c.getZ();
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
  getY() {
    return this.y;
  }
  setY(y) {
    this.y = y;
  }
  distance(c) {
    const dx = this.x - c.x;
    const dy = this.y - c.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  hashCode() {
    let result = 17;
    result = 37 * result + _Coordinate.hashCode(this.x);
    result = 37 * result + _Coordinate.hashCode(this.y);
    return result;
  }
  setCoordinate(other) {
    this.x = other.x;
    this.y = other.y;
    this.z = other.getZ();
  }
  get interfaces_() {
    return [Comparable, Clonable, Serializable];
  }
};
var DimensionalComparator = class _DimensionalComparator {
  constructor() {
    _DimensionalComparator.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._dimensionsToTest = 2;
    if (arguments.length === 0) {
      _DimensionalComparator.constructor_.call(this, 2);
    } else if (arguments.length === 1) {
      const dimensionsToTest = arguments[0];
      if (dimensionsToTest !== 2 && dimensionsToTest !== 3) throw new IllegalArgumentException("only 2 or 3 dimensions may be specified");
      this._dimensionsToTest = dimensionsToTest;
    }
  }
  static compare(a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    if (Double.isNaN(a)) {
      if (Double.isNaN(b)) return 0;
      return -1;
    }
    if (Double.isNaN(b)) return 1;
    return 0;
  }
  compare(c1, c2) {
    const compX = _DimensionalComparator.compare(c1.x, c2.x);
    if (compX !== 0) return compX;
    const compY = _DimensionalComparator.compare(c1.y, c2.y);
    if (compY !== 0) return compY;
    if (this._dimensionsToTest <= 2) return 0;
    const compZ = _DimensionalComparator.compare(c1.getZ(), c2.getZ());
    return compZ;
  }
  get interfaces_() {
    return [Comparator];
  }
};
Coordinate.DimensionalComparator = DimensionalComparator;
Coordinate.NULL_ORDINATE = Double.NaN;
Coordinate.X = 0;
Coordinate.Y = 1;
Coordinate.Z = 2;
Coordinate.M = 3;

export {
  Double,
  Comparable,
  Clonable,
  Comparator,
  Serializable,
  RuntimeException,
  Assert,
  Coordinate
};
//# sourceMappingURL=chunk-WJ4AVHJF.js.map
