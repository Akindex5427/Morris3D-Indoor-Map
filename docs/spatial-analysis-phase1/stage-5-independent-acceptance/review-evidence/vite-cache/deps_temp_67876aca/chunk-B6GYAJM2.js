import {
  Assert,
  Clonable,
  Comparable,
  Coordinate,
  Double,
  Serializable
} from "./chunk-WJ4AVHJF.js";
import {
  Exception,
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/hasInterface.js
function hasInterface_default(o, i) {
  return o.interfaces_ && o.interfaces_.indexOf(i) > -1;
}

// node_modules/jsts/org/locationtech/jts/geom/Envelope.js
var Envelope = class _Envelope {
  constructor() {
    _Envelope.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._minx = null;
    this._maxx = null;
    this._miny = null;
    this._maxy = null;
    if (arguments.length === 0) {
      this.init();
    } else if (arguments.length === 1) {
      if (arguments[0] instanceof Coordinate) {
        const p = arguments[0];
        this.init(p.x, p.x, p.y, p.y);
      } else if (arguments[0] instanceof _Envelope) {
        const env = arguments[0];
        this.init(env);
      }
    } else if (arguments.length === 2) {
      const p1 = arguments[0], p2 = arguments[1];
      this.init(p1.x, p2.x, p1.y, p2.y);
    } else if (arguments.length === 4) {
      const x1 = arguments[0], x2 = arguments[1], y1 = arguments[2], y2 = arguments[3];
      this.init(x1, x2, y1, y2);
    }
  }
  static intersects() {
    if (arguments.length === 3) {
      const p1 = arguments[0], p2 = arguments[1], q = arguments[2];
      if (q.x >= (p1.x < p2.x ? p1.x : p2.x) && q.x <= (p1.x > p2.x ? p1.x : p2.x) && (q.y >= (p1.y < p2.y ? p1.y : p2.y) && q.y <= (p1.y > p2.y ? p1.y : p2.y)))
        return true;
      return false;
    } else if (arguments.length === 4) {
      const p1 = arguments[0], p2 = arguments[1], q1 = arguments[2], q2 = arguments[3];
      let minq = Math.min(q1.x, q2.x);
      let maxq = Math.max(q1.x, q2.x);
      let minp = Math.min(p1.x, p2.x);
      let maxp = Math.max(p1.x, p2.x);
      if (minp > maxq) return false;
      if (maxp < minq) return false;
      minq = Math.min(q1.y, q2.y);
      maxq = Math.max(q1.y, q2.y);
      minp = Math.min(p1.y, p2.y);
      maxp = Math.max(p1.y, p2.y);
      if (minp > maxq) return false;
      if (maxp < minq) return false;
      return true;
    }
  }
  getArea() {
    return this.getWidth() * this.getHeight();
  }
  equals(other) {
    if (!(other instanceof _Envelope))
      return false;
    const otherEnvelope = other;
    if (this.isNull())
      return otherEnvelope.isNull();
    return this._maxx === otherEnvelope.getMaxX() && this._maxy === otherEnvelope.getMaxY() && this._minx === otherEnvelope.getMinX() && this._miny === otherEnvelope.getMinY();
  }
  intersection(env) {
    if (this.isNull() || env.isNull() || !this.intersects(env)) return new _Envelope();
    const intMinX = this._minx > env._minx ? this._minx : env._minx;
    const intMinY = this._miny > env._miny ? this._miny : env._miny;
    const intMaxX = this._maxx < env._maxx ? this._maxx : env._maxx;
    const intMaxY = this._maxy < env._maxy ? this._maxy : env._maxy;
    return new _Envelope(intMinX, intMaxX, intMinY, intMaxY);
  }
  isNull() {
    return this._maxx < this._minx;
  }
  getMaxX() {
    return this._maxx;
  }
  covers() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof Coordinate) {
        const p = arguments[0];
        return this.covers(p.x, p.y);
      } else if (arguments[0] instanceof _Envelope) {
        const other = arguments[0];
        if (this.isNull() || other.isNull())
          return false;
        return other.getMinX() >= this._minx && other.getMaxX() <= this._maxx && other.getMinY() >= this._miny && other.getMaxY() <= this._maxy;
      }
    } else if (arguments.length === 2) {
      const x = arguments[0], y = arguments[1];
      if (this.isNull()) return false;
      return x >= this._minx && x <= this._maxx && y >= this._miny && y <= this._maxy;
    }
  }
  intersects() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof _Envelope) {
        const other = arguments[0];
        if (this.isNull() || other.isNull())
          return false;
        return !(other._minx > this._maxx || other._maxx < this._minx || other._miny > this._maxy || other._maxy < this._miny);
      } else if (arguments[0] instanceof Coordinate) {
        const p = arguments[0];
        return this.intersects(p.x, p.y);
      }
    } else if (arguments.length === 2) {
      if (arguments[0] instanceof Coordinate && arguments[1] instanceof Coordinate) {
        const a = arguments[0], b = arguments[1];
        if (this.isNull())
          return false;
        const envminx = a.x < b.x ? a.x : b.x;
        if (envminx > this._maxx) return false;
        const envmaxx = a.x > b.x ? a.x : b.x;
        if (envmaxx < this._minx) return false;
        const envminy = a.y < b.y ? a.y : b.y;
        if (envminy > this._maxy) return false;
        const envmaxy = a.y > b.y ? a.y : b.y;
        if (envmaxy < this._miny) return false;
        return true;
      } else if (typeof arguments[0] === "number" && typeof arguments[1] === "number") {
        const x = arguments[0], y = arguments[1];
        if (this.isNull()) return false;
        return !(x > this._maxx || x < this._minx || y > this._maxy || y < this._miny);
      }
    }
  }
  getMinY() {
    return this._miny;
  }
  getDiameter() {
    if (this.isNull())
      return 0;
    const w = this.getWidth();
    const h = this.getHeight();
    return Math.sqrt(w * w + h * h);
  }
  getMinX() {
    return this._minx;
  }
  expandToInclude() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof Coordinate) {
        const p = arguments[0];
        this.expandToInclude(p.x, p.y);
      } else if (arguments[0] instanceof _Envelope) {
        const other = arguments[0];
        if (other.isNull())
          return null;
        if (this.isNull()) {
          this._minx = other.getMinX();
          this._maxx = other.getMaxX();
          this._miny = other.getMinY();
          this._maxy = other.getMaxY();
        } else {
          if (other._minx < this._minx)
            this._minx = other._minx;
          if (other._maxx > this._maxx)
            this._maxx = other._maxx;
          if (other._miny < this._miny)
            this._miny = other._miny;
          if (other._maxy > this._maxy)
            this._maxy = other._maxy;
        }
      }
    } else if (arguments.length === 2) {
      const x = arguments[0], y = arguments[1];
      if (this.isNull()) {
        this._minx = x;
        this._maxx = x;
        this._miny = y;
        this._maxy = y;
      } else {
        if (x < this._minx)
          this._minx = x;
        if (x > this._maxx)
          this._maxx = x;
        if (y < this._miny)
          this._miny = y;
        if (y > this._maxy)
          this._maxy = y;
      }
    }
  }
  minExtent() {
    if (this.isNull()) return 0;
    const w = this.getWidth();
    const h = this.getHeight();
    if (w < h) return w;
    return h;
  }
  getWidth() {
    if (this.isNull())
      return 0;
    return this._maxx - this._minx;
  }
  compareTo(o) {
    const env = o;
    if (this.isNull()) {
      if (env.isNull()) return 0;
      return -1;
    } else {
      if (env.isNull()) return 1;
    }
    if (this._minx < env._minx) return -1;
    if (this._minx > env._minx) return 1;
    if (this._miny < env._miny) return -1;
    if (this._miny > env._miny) return 1;
    if (this._maxx < env._maxx) return -1;
    if (this._maxx > env._maxx) return 1;
    if (this._maxy < env._maxy) return -1;
    if (this._maxy > env._maxy) return 1;
    return 0;
  }
  translate(transX, transY) {
    if (this.isNull())
      return null;
    this.init(this.getMinX() + transX, this.getMaxX() + transX, this.getMinY() + transY, this.getMaxY() + transY);
  }
  copy() {
    return new _Envelope(this);
  }
  toString() {
    return "Env[" + this._minx + " : " + this._maxx + ", " + this._miny + " : " + this._maxy + "]";
  }
  setToNull() {
    this._minx = 0;
    this._maxx = -1;
    this._miny = 0;
    this._maxy = -1;
  }
  disjoint(other) {
    if (this.isNull() || other.isNull())
      return true;
    return other._minx > this._maxx || other._maxx < this._minx || other._miny > this._maxy || other._maxy < this._miny;
  }
  getHeight() {
    if (this.isNull())
      return 0;
    return this._maxy - this._miny;
  }
  maxExtent() {
    if (this.isNull()) return 0;
    const w = this.getWidth();
    const h = this.getHeight();
    if (w > h) return w;
    return h;
  }
  expandBy() {
    if (arguments.length === 1) {
      const distance = arguments[0];
      this.expandBy(distance, distance);
    } else if (arguments.length === 2) {
      const deltaX = arguments[0], deltaY = arguments[1];
      if (this.isNull()) return null;
      this._minx -= deltaX;
      this._maxx += deltaX;
      this._miny -= deltaY;
      this._maxy += deltaY;
      if (this._minx > this._maxx || this._miny > this._maxy) this.setToNull();
    }
  }
  contains() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof _Envelope) {
        const other = arguments[0];
        return this.covers(other);
      } else if (arguments[0] instanceof Coordinate) {
        const p = arguments[0];
        return this.covers(p);
      }
    } else if (arguments.length === 2) {
      const x = arguments[0], y = arguments[1];
      return this.covers(x, y);
    }
  }
  centre() {
    if (this.isNull()) return null;
    return new Coordinate((this.getMinX() + this.getMaxX()) / 2, (this.getMinY() + this.getMaxY()) / 2);
  }
  init() {
    if (arguments.length === 0) {
      this.setToNull();
    } else if (arguments.length === 1) {
      if (arguments[0] instanceof Coordinate) {
        const p = arguments[0];
        this.init(p.x, p.x, p.y, p.y);
      } else if (arguments[0] instanceof _Envelope) {
        const env = arguments[0];
        this._minx = env._minx;
        this._maxx = env._maxx;
        this._miny = env._miny;
        this._maxy = env._maxy;
      }
    } else if (arguments.length === 2) {
      const p1 = arguments[0], p2 = arguments[1];
      this.init(p1.x, p2.x, p1.y, p2.y);
    } else if (arguments.length === 4) {
      const x1 = arguments[0], x2 = arguments[1], y1 = arguments[2], y2 = arguments[3];
      if (x1 < x2) {
        this._minx = x1;
        this._maxx = x2;
      } else {
        this._minx = x2;
        this._maxx = x1;
      }
      if (y1 < y2) {
        this._miny = y1;
        this._maxy = y2;
      } else {
        this._miny = y2;
        this._maxy = y1;
      }
    }
  }
  getMaxY() {
    return this._maxy;
  }
  distance(env) {
    if (this.intersects(env)) return 0;
    let dx = 0;
    if (this._maxx < env._minx) dx = env._minx - this._maxx;
    else if (this._minx > env._maxx) dx = this._minx - env._maxx;
    let dy = 0;
    if (this._maxy < env._miny) dy = env._miny - this._maxy;
    else if (this._miny > env._maxy) dy = this._miny - env._maxy;
    if (dx === 0) return dy;
    if (dy === 0) return dx;
    return Math.sqrt(dx * dx + dy * dy);
  }
  hashCode() {
    let result = 17;
    result = 37 * result + Coordinate.hashCode(this._minx);
    result = 37 * result + Coordinate.hashCode(this._maxx);
    result = 37 * result + Coordinate.hashCode(this._miny);
    result = 37 * result + Coordinate.hashCode(this._maxy);
    return result;
  }
  get interfaces_() {
    return [Comparable, Serializable];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/GeometryComponentFilter.js
var GeometryComponentFilter = class {
  filter(geom) {
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Geometry.js
var Geometry = class _Geometry {
  constructor() {
    _Geometry.constructor_.apply(this, arguments);
  }
  isGeometryCollection() {
    return this.getTypeCode() === _Geometry.TYPECODE_GEOMETRYCOLLECTION;
  }
  getFactory() {
    return this._factory;
  }
  getGeometryN(n) {
    return this;
  }
  getArea() {
    return 0;
  }
  isRectangle() {
    return false;
  }
  equalsExact(other) {
    return this === other || this.equalsExact(other, 0);
  }
  geometryChanged() {
    this.apply(_Geometry.geometryChangedFilter);
  }
  geometryChangedAction() {
    this._envelope = null;
  }
  equalsNorm(g) {
    if (g === null) return false;
    return this.norm().equalsExact(g.norm());
  }
  getLength() {
    return 0;
  }
  getNumGeometries() {
    return 1;
  }
  compareTo() {
    let other;
    if (arguments.length === 1) {
      const o = arguments[0];
      other = o;
      if (this.getTypeCode() !== other.getTypeCode()) return this.getTypeCode() - other.getTypeCode();
      if (this.isEmpty() && other.isEmpty()) return 0;
      if (this.isEmpty()) return -1;
      if (other.isEmpty()) return 1;
      return this.compareToSameClass(o);
    } else if (arguments.length === 2) {
      const o = arguments[0];
      const comp = arguments[1];
      other = o;
      if (this.getTypeCode() !== other.getTypeCode()) return this.getTypeCode() - other.getTypeCode();
      if (this.isEmpty() && other.isEmpty()) return 0;
      if (this.isEmpty()) return -1;
      if (other.isEmpty()) return 1;
      return this.compareToSameClass(o, comp);
    }
  }
  getUserData() {
    return this._userData;
  }
  getSRID() {
    return this._SRID;
  }
  getEnvelope() {
    return this.getFactory().toGeometry(this.getEnvelopeInternal());
  }
  checkNotGeometryCollection(g) {
    if (g.getTypeCode() === _Geometry.TYPECODE_GEOMETRYCOLLECTION) throw new IllegalArgumentException("This method does not support GeometryCollection arguments");
  }
  equal(a, b, tolerance) {
    if (tolerance === 0) return a.equals(b);
    return a.distance(b) <= tolerance;
  }
  norm() {
    const copy = this.copy();
    copy.normalize();
    return copy;
  }
  reverse() {
    const res = this.reverseInternal();
    if (this.envelope != null) res.envelope = this.envelope.copy();
    res.setSRID(this.getSRID());
    return res;
  }
  copy() {
    const copy = this.copyInternal();
    copy.envelope = this._envelope == null ? null : this._envelope.copy();
    copy._SRID = this._SRID;
    copy._userData = this._userData;
    return copy;
  }
  getPrecisionModel() {
    return this._factory.getPrecisionModel();
  }
  getEnvelopeInternal() {
    if (this._envelope === null) this._envelope = this.computeEnvelopeInternal();
    return new Envelope(this._envelope);
  }
  setSRID(SRID) {
    this._SRID = SRID;
  }
  setUserData(userData) {
    this._userData = userData;
  }
  compare(a, b) {
    const i = a.iterator();
    const j = b.iterator();
    while (i.hasNext() && j.hasNext()) {
      const aElement = i.next();
      const bElement = j.next();
      const comparison = aElement.compareTo(bElement);
      if (comparison !== 0) return comparison;
    }
    if (i.hasNext()) return 1;
    if (j.hasNext()) return -1;
    return 0;
  }
  hashCode() {
    return this.getEnvelopeInternal().hashCode();
  }
  isEquivalentClass(other) {
    return this.getClass() === other.getClass();
  }
  isGeometryCollectionOrDerived() {
    if (this.getTypeCode() === _Geometry.TYPECODE_GEOMETRYCOLLECTION || this.getTypeCode() === _Geometry.TYPECODE_MULTIPOINT || this.getTypeCode() === _Geometry.TYPECODE_MULTILINESTRING || this.getTypeCode() === _Geometry.TYPECODE_MULTIPOLYGON) return true;
    return false;
  }
  get interfaces_() {
    return [Clonable, Comparable, Serializable];
  }
  getClass() {
    return _Geometry;
  }
  static hasNonEmptyElements(geometries) {
    for (let i = 0; i < geometries.length; i++)
      if (!geometries[i].isEmpty()) return true;
    return false;
  }
  static hasNullElements(array) {
    for (let i = 0; i < array.length; i++)
      if (array[i] === null) return true;
    return false;
  }
};
Geometry.constructor_ = function(factory) {
  if (!factory) return;
  this._envelope = null;
  this._userData = null;
  this._factory = factory;
  this._SRID = factory.getSRID();
};
Geometry.TYPECODE_POINT = 0;
Geometry.TYPECODE_MULTIPOINT = 1;
Geometry.TYPECODE_LINESTRING = 2;
Geometry.TYPECODE_LINEARRING = 3;
Geometry.TYPECODE_MULTILINESTRING = 4;
Geometry.TYPECODE_POLYGON = 5;
Geometry.TYPECODE_MULTIPOLYGON = 6;
Geometry.TYPECODE_GEOMETRYCOLLECTION = 7;
Geometry.TYPENAME_POINT = "Point";
Geometry.TYPENAME_MULTIPOINT = "MultiPoint";
Geometry.TYPENAME_LINESTRING = "LineString";
Geometry.TYPENAME_LINEARRING = "LinearRing";
Geometry.TYPENAME_MULTILINESTRING = "MultiLineString";
Geometry.TYPENAME_POLYGON = "Polygon";
Geometry.TYPENAME_MULTIPOLYGON = "MultiPolygon";
Geometry.TYPENAME_GEOMETRYCOLLECTION = "GeometryCollection";
Geometry.geometryChangedFilter = {
  get interfaces_() {
    return [GeometryComponentFilter];
  },
  filter(geom) {
    geom.geometryChangedAction();
  }
};

// node_modules/jsts/java/util/Collection.js
var Collection = class {
  /**
     * Ensures that this collection contains the specified element (optional
     * operation).
     * @param {Object} e
     * @return {boolean}
     */
  add() {
  }
  /**
     * Appends all of the elements in the specified collection to the end of this
     * list, in the order that they are returned by the specified collection's
     * iterator (optional operation).
     * @param {javascript.util.Collection} c
     * @return {boolean}
     */
  addAll() {
  }
  /**
     * Returns true if this collection contains no elements.
     * @return {boolean}
     */
  isEmpty() {
  }
  /**
     * Returns an iterator over the elements in this collection.
     * @return {javascript.util.Iterator}
     */
  iterator() {
  }
  /**
     * Returns an iterator over the elements in this collection.
     * @return {number}
     */
  size() {
  }
  /**
     * Returns an array containing all of the elements in this collection.
     * @return {Array}
     */
  toArray() {
  }
  /**
     * Removes a single instance of the specified element from this collection if it
     * is present. (optional)
     * @param {Object} e
     * @return {boolean}
     */
  remove() {
  }
};

// node_modules/jsts/java/util/List.js
var List = class extends Collection {
  /**
     * Returns the element at the specified position in this list.
     * @param {number} index
     * @return {Object}
     */
  get() {
  }
  /**
     * Replaces the element at the specified position in this list with the
     * specified element (optional operation).
     * @param {number} index
     * @param {Object} e
     * @return {Object}
     */
  set() {
  }
  /**
     * Returns true if this collection contains no elements.
     * @return {boolean}
     */
  isEmpty() {
  }
};

// node_modules/jsts/java/lang/IndexOutOfBoundsException.js
var IndexOutOfBoundsException = class _IndexOutOfBoundsException extends Exception {
  constructor(message) {
    super(message);
    this.name = Object.keys({ IndexOutOfBoundsException: _IndexOutOfBoundsException })[0];
  }
};

// node_modules/jsts/java/util/NoSuchElementException.js
var NoSuchElementException = class _NoSuchElementException extends Exception {
  constructor(message) {
    super(message);
    this.name = Object.keys({ NoSuchElementException: _NoSuchElementException })[0];
  }
};

// node_modules/jsts/java/util/ArrayList.js
var ArrayList = class extends List {
  constructor(o) {
    super();
    this.array = [];
    if (o instanceof Collection) this.addAll(o);
  }
  get interfaces_() {
    return [List, Collection];
  }
  ensureCapacity() {
  }
  add(e) {
    if (arguments.length === 1)
      this.array.push(e);
    else
      this.array.splice(arguments[0], 0, arguments[1]);
    return true;
  }
  clear() {
    this.array = [];
  }
  addAll(c) {
    for (const e of c)
      this.array.push(e);
  }
  set(index, element) {
    const oldElement = this.array[index];
    this.array[index] = element;
    return oldElement;
  }
  iterator() {
    return new Iterator(this);
  }
  get(index) {
    if (index < 0 || index >= this.size())
      throw new IndexOutOfBoundsException();
    return this.array[index];
  }
  isEmpty() {
    return this.array.length === 0;
  }
  sort(comparator) {
    if (comparator)
      this.array.sort((a, b) => comparator.compare(a, b));
    else this.array.sort();
  }
  size() {
    return this.array.length;
  }
  toArray() {
    return this.array.slice();
  }
  remove(o) {
    for (let i = 0, len = this.array.length; i < len; i++)
      if (this.array[i] === o)
        return !!this.array.splice(i, 1);
    return false;
  }
  [Symbol.iterator]() {
    return this.array.values();
  }
};
var Iterator = class {
  constructor(arrayList) {
    this.arrayList = arrayList;
    this.position = 0;
  }
  next() {
    if (this.position === this.arrayList.size())
      throw new NoSuchElementException();
    return this.arrayList.get(this.position++);
  }
  hasNext() {
    return this.position < this.arrayList.size();
  }
  set(element) {
    return this.arrayList.set(this.position - 1, element);
  }
  remove() {
    this.arrayList.remove(this.arrayList.get(this.position));
  }
};

// node_modules/jsts/java/lang/StringBuffer.js
var StringBuffer = class {
  constructor(str) {
    this.str = str;
  }
  append(e) {
    this.str += e;
  }
  setCharAt(i, c) {
    this.str = this.str.substr(0, i) + c + this.str.substr(i + 1);
  }
  toString() {
    return this.str;
  }
};

// node_modules/jsts/java/lang/Integer.js
var Integer = class _Integer {
  constructor(value) {
    this.value = value;
  }
  intValue() {
    return this.value;
  }
  compareTo(o) {
    if (this.value < o)
      return -1;
    if (this.value > o)
      return 1;
    return 0;
  }
  static compare(x, y) {
    if (x < y)
      return -1;
    if (x > y)
      return 1;
    return 0;
  }
  static isNan(n) {
    return Number.isNaN(n);
  }
  static valueOf(value) {
    return new _Integer(value);
  }
};

// node_modules/jsts/java/lang/Character.js
var Character = class {
  static isWhitespace(c) {
    return c <= 32 && c >= 0 || c === 127;
  }
  static toUpperCase(c) {
    return c.toUpperCase();
  }
};

// node_modules/jsts/org/locationtech/jts/math/DD.js
var DD = class _DD {
  constructor() {
    _DD.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._hi = 0;
    this._lo = 0;
    if (arguments.length === 0) {
      this.init(0);
    } else if (arguments.length === 1) {
      if (typeof arguments[0] === "number") {
        const x = arguments[0];
        this.init(x);
      } else if (arguments[0] instanceof _DD) {
        const dd = arguments[0];
        this.init(dd);
      } else if (typeof arguments[0] === "string") {
        const str = arguments[0];
        _DD.constructor_.call(this, _DD.parse(str));
      }
    } else if (arguments.length === 2) {
      const hi = arguments[0], lo = arguments[1];
      this.init(hi, lo);
    }
  }
  static determinant() {
    if (typeof arguments[3] === "number" && (typeof arguments[2] === "number" && (typeof arguments[0] === "number" && typeof arguments[1] === "number"))) {
      const x1 = arguments[0], y1 = arguments[1], x2 = arguments[2], y2 = arguments[3];
      return _DD.determinant(_DD.valueOf(x1), _DD.valueOf(y1), _DD.valueOf(x2), _DD.valueOf(y2));
    } else if (arguments[3] instanceof _DD && (arguments[2] instanceof _DD && (arguments[0] instanceof _DD && arguments[1] instanceof _DD))) {
      const x1 = arguments[0], y1 = arguments[1], x2 = arguments[2], y2 = arguments[3];
      const det = x1.multiply(y2).selfSubtract(y1.multiply(x2));
      return det;
    }
  }
  static sqr(x) {
    return _DD.valueOf(x).selfMultiply(x);
  }
  static valueOf() {
    if (typeof arguments[0] === "string") {
      const str = arguments[0];
      return _DD.parse(str);
    } else if (typeof arguments[0] === "number") {
      const x = arguments[0];
      return new _DD(x);
    }
  }
  static sqrt(x) {
    return _DD.valueOf(x).sqrt();
  }
  static parse(str) {
    let i = 0;
    const strlen = str.length;
    while (Character.isWhitespace(str.charAt(i))) i++;
    let isNegative = false;
    if (i < strlen) {
      const signCh = str.charAt(i);
      if (signCh === "-" || signCh === "+") {
        i++;
        if (signCh === "-") isNegative = true;
      }
    }
    const val = new _DD();
    let numDigits = 0;
    let numBeforeDec = 0;
    let exp = 0;
    let hasDecimalChar = false;
    while (true) {
      if (i >= strlen) break;
      const ch = str.charAt(i);
      i++;
      if (Character.isDigit(ch)) {
        const d = ch - "0";
        val.selfMultiply(_DD.TEN);
        val.selfAdd(d);
        numDigits++;
        continue;
      }
      if (ch === ".") {
        numBeforeDec = numDigits;
        hasDecimalChar = true;
        continue;
      }
      if (ch === "e" || ch === "E") {
        const expStr = str.substring(i);
        try {
          exp = Integer.parseInt(expStr);
        } catch (ex) {
          if (ex instanceof NumberFormatException)
            throw new NumberFormatException("Invalid exponent " + expStr + " in string " + str);
          else throw ex;
        } finally {
        }
        break;
      }
      throw new NumberFormatException("Unexpected character '" + ch + "' at position " + i + " in string " + str);
    }
    let val2 = val;
    if (!hasDecimalChar) numBeforeDec = numDigits;
    const numDecPlaces = numDigits - numBeforeDec - exp;
    if (numDecPlaces === 0) {
      val2 = val;
    } else if (numDecPlaces > 0) {
      const scale = _DD.TEN.pow(numDecPlaces);
      val2 = val.divide(scale);
    } else if (numDecPlaces < 0) {
      const scale = _DD.TEN.pow(-numDecPlaces);
      val2 = val.multiply(scale);
    }
    if (isNegative)
      return val2.negate();
    return val2;
  }
  static createNaN() {
    return new _DD(Double.NaN, Double.NaN);
  }
  static copy(dd) {
    return new _DD(dd);
  }
  static magnitude(x) {
    const xAbs = Math.abs(x);
    const xLog10 = Math.log(xAbs) / Math.log(10);
    let xMag = Math.trunc(Math.floor(xLog10));
    const xApprox = Math.pow(10, xMag);
    if (xApprox * 10 <= xAbs) xMag += 1;
    return xMag;
  }
  static stringOfChar(ch, len) {
    const buf = new StringBuffer();
    for (let i = 0; i < len; i++)
      buf.append(ch);
    return buf.toString();
  }
  le(y) {
    return this._hi < y._hi || this._hi === y._hi && this._lo <= y._lo;
  }
  extractSignificantDigits(insertDecimalPoint, magnitude) {
    let y = this.abs();
    let mag = _DD.magnitude(y._hi);
    const scale = _DD.TEN.pow(mag);
    y = y.divide(scale);
    if (y.gt(_DD.TEN)) {
      y = y.divide(_DD.TEN);
      mag += 1;
    } else if (y.lt(_DD.ONE)) {
      y = y.multiply(_DD.TEN);
      mag -= 1;
    }
    const decimalPointPos = mag + 1;
    const buf = new StringBuffer();
    const numDigits = _DD.MAX_PRINT_DIGITS - 1;
    for (let i = 0; i <= numDigits; i++) {
      if (insertDecimalPoint && i === decimalPointPos)
        buf.append(".");
      const digit = Math.trunc(y._hi);
      if (digit < 0 || digit > 9) {
      }
      if (digit < 0)
        break;
      let rebiasBy10 = false;
      let digitChar = 0;
      if (digit > 9) {
        rebiasBy10 = true;
        digitChar = "9";
      } else {
        digitChar = "0" + digit;
      }
      buf.append(digitChar);
      y = y.subtract(_DD.valueOf(digit)).multiply(_DD.TEN);
      if (rebiasBy10) y.selfAdd(_DD.TEN);
      let continueExtractingDigits = true;
      const remMag = _DD.magnitude(y._hi);
      if (remMag < 0 && Math.abs(remMag) >= numDigits - i) continueExtractingDigits = false;
      if (!continueExtractingDigits) break;
    }
    magnitude[0] = mag;
    return buf.toString();
  }
  sqr() {
    return this.multiply(this);
  }
  doubleValue() {
    return this._hi + this._lo;
  }
  subtract() {
    if (arguments[0] instanceof _DD) {
      const y = arguments[0];
      return this.add(y.negate());
    } else if (typeof arguments[0] === "number") {
      const y = arguments[0];
      return this.add(-y);
    }
  }
  equals() {
    if (arguments.length === 1 && arguments[0] instanceof _DD) {
      const y = arguments[0];
      return this._hi === y._hi && this._lo === y._lo;
    }
  }
  isZero() {
    return this._hi === 0 && this._lo === 0;
  }
  selfSubtract() {
    if (arguments[0] instanceof _DD) {
      const y = arguments[0];
      if (this.isNaN()) return this;
      return this.selfAdd(-y._hi, -y._lo);
    } else if (typeof arguments[0] === "number") {
      const y = arguments[0];
      if (this.isNaN()) return this;
      return this.selfAdd(-y, 0);
    }
  }
  getSpecialNumberString() {
    if (this.isZero()) return "0.0";
    if (this.isNaN()) return "NaN ";
    return null;
  }
  min(x) {
    if (this.le(x))
      return this;
    else
      return x;
  }
  selfDivide() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof _DD) {
        const y = arguments[0];
        return this.selfDivide(y._hi, y._lo);
      } else if (typeof arguments[0] === "number") {
        const y = arguments[0];
        return this.selfDivide(y, 0);
      }
    } else if (arguments.length === 2) {
      const yhi = arguments[0], ylo = arguments[1];
      let hc = null, tc = null, hy = null, ty = null, C = null, c = null, U = null, u = null;
      C = this._hi / yhi;
      c = _DD.SPLIT * C;
      hc = c - C;
      u = _DD.SPLIT * yhi;
      hc = c - hc;
      tc = C - hc;
      hy = u - yhi;
      U = C * yhi;
      hy = u - hy;
      ty = yhi - hy;
      u = hc * hy - U + hc * ty + tc * hy + tc * ty;
      c = (this._hi - U - u + this._lo - C * ylo) / yhi;
      u = C + c;
      this._hi = u;
      this._lo = C - u + c;
      return this;
    }
  }
  dump() {
    return "DD<" + this._hi + ", " + this._lo + ">";
  }
  divide() {
    if (arguments[0] instanceof _DD) {
      const y = arguments[0];
      let hc = null, tc = null, hy = null, ty = null, C = null, c = null, U = null, u = null;
      C = this._hi / y._hi;
      c = _DD.SPLIT * C;
      hc = c - C;
      u = _DD.SPLIT * y._hi;
      hc = c - hc;
      tc = C - hc;
      hy = u - y._hi;
      U = C * y._hi;
      hy = u - hy;
      ty = y._hi - hy;
      u = hc * hy - U + hc * ty + tc * hy + tc * ty;
      c = (this._hi - U - u + this._lo - C * y._lo) / y._hi;
      u = C + c;
      const zhi = u;
      const zlo = C - u + c;
      return new _DD(zhi, zlo);
    } else if (typeof arguments[0] === "number") {
      const y = arguments[0];
      if (Double.isNaN(y)) return _DD.createNaN();
      return _DD.copy(this).selfDivide(y, 0);
    }
  }
  ge(y) {
    return this._hi > y._hi || this._hi === y._hi && this._lo >= y._lo;
  }
  pow(exp) {
    if (exp === 0) return _DD.valueOf(1);
    let r = new _DD(this);
    let s = _DD.valueOf(1);
    let n = Math.abs(exp);
    if (n > 1)
      while (n > 0) {
        if (n % 2 === 1)
          s.selfMultiply(r);
        n /= 2;
        if (n > 0) r = r.sqr();
      }
    else
      s = r;
    if (exp < 0) return s.reciprocal();
    return s;
  }
  ceil() {
    if (this.isNaN()) return _DD.NaN;
    const fhi = Math.ceil(this._hi);
    let flo = 0;
    if (fhi === this._hi)
      flo = Math.ceil(this._lo);
    return new _DD(fhi, flo);
  }
  compareTo(o) {
    const other = o;
    if (this._hi < other._hi) return -1;
    if (this._hi > other._hi) return 1;
    if (this._lo < other._lo) return -1;
    if (this._lo > other._lo) return 1;
    return 0;
  }
  rint() {
    if (this.isNaN()) return this;
    const plus5 = this.add(0.5);
    return plus5.floor();
  }
  setValue() {
    if (arguments[0] instanceof _DD) {
      const value = arguments[0];
      this.init(value);
      return this;
    } else if (typeof arguments[0] === "number") {
      const value = arguments[0];
      this.init(value);
      return this;
    }
  }
  max(x) {
    if (this.ge(x))
      return this;
    else
      return x;
  }
  sqrt() {
    if (this.isZero()) return _DD.valueOf(0);
    if (this.isNegative())
      return _DD.NaN;
    const x = 1 / Math.sqrt(this._hi);
    const ax = this._hi * x;
    const axdd = _DD.valueOf(ax);
    const diffSq = this.subtract(axdd.sqr());
    const d2 = diffSq._hi * (x * 0.5);
    return axdd.add(d2);
  }
  selfAdd() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof _DD) {
        const y = arguments[0];
        return this.selfAdd(y._hi, y._lo);
      } else if (typeof arguments[0] === "number") {
        const y = arguments[0];
        let H = null, h = null, S = null, s = null, e = null, f = null;
        S = this._hi + y;
        e = S - this._hi;
        s = S - e;
        s = y - e + (this._hi - s);
        f = s + this._lo;
        H = S + f;
        h = f + (S - H);
        this._hi = H + h;
        this._lo = h + (H - this._hi);
        return this;
      }
    } else if (arguments.length === 2) {
      const yhi = arguments[0], ylo = arguments[1];
      let H = null, h = null, T = null, t = null, S = null, s = null, e = null, f = null;
      S = this._hi + yhi;
      T = this._lo + ylo;
      e = S - this._hi;
      f = T - this._lo;
      s = S - e;
      t = T - f;
      s = yhi - e + (this._hi - s);
      t = ylo - f + (this._lo - t);
      e = s + T;
      H = S + e;
      h = e + (S - H);
      e = t + h;
      const zhi = H + e;
      const zlo = e + (H - zhi);
      this._hi = zhi;
      this._lo = zlo;
      return this;
    }
  }
  selfMultiply() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof _DD) {
        const y = arguments[0];
        return this.selfMultiply(y._hi, y._lo);
      } else if (typeof arguments[0] === "number") {
        const y = arguments[0];
        return this.selfMultiply(y, 0);
      }
    } else if (arguments.length === 2) {
      const yhi = arguments[0], ylo = arguments[1];
      let hx = null, tx = null, hy = null, ty = null, C = null, c = null;
      C = _DD.SPLIT * this._hi;
      hx = C - this._hi;
      c = _DD.SPLIT * yhi;
      hx = C - hx;
      tx = this._hi - hx;
      hy = c - yhi;
      C = this._hi * yhi;
      hy = c - hy;
      ty = yhi - hy;
      c = hx * hy - C + hx * ty + tx * hy + tx * ty + (this._hi * ylo + this._lo * yhi);
      const zhi = C + c;
      hx = C - zhi;
      const zlo = c + hx;
      this._hi = zhi;
      this._lo = zlo;
      return this;
    }
  }
  selfSqr() {
    return this.selfMultiply(this);
  }
  floor() {
    if (this.isNaN()) return _DD.NaN;
    const fhi = Math.floor(this._hi);
    let flo = 0;
    if (fhi === this._hi)
      flo = Math.floor(this._lo);
    return new _DD(fhi, flo);
  }
  negate() {
    if (this.isNaN()) return this;
    return new _DD(-this._hi, -this._lo);
  }
  clone() {
    try {
      return null;
    } catch (ex) {
      if (ex instanceof CloneNotSupportedException)
        return null;
      else throw ex;
    } finally {
    }
  }
  multiply() {
    if (arguments[0] instanceof _DD) {
      const y = arguments[0];
      if (y.isNaN()) return _DD.createNaN();
      return _DD.copy(this).selfMultiply(y);
    } else if (typeof arguments[0] === "number") {
      const y = arguments[0];
      if (Double.isNaN(y)) return _DD.createNaN();
      return _DD.copy(this).selfMultiply(y, 0);
    }
  }
  isNaN() {
    return Double.isNaN(this._hi);
  }
  intValue() {
    return Math.trunc(this._hi);
  }
  toString() {
    const mag = _DD.magnitude(this._hi);
    if (mag >= -3 && mag <= 20) return this.toStandardNotation();
    return this.toSciNotation();
  }
  toStandardNotation() {
    const specialStr = this.getSpecialNumberString();
    if (specialStr !== null) return specialStr;
    const magnitude = new Array(1).fill(null);
    const sigDigits = this.extractSignificantDigits(true, magnitude);
    const decimalPointPos = magnitude[0] + 1;
    let num = sigDigits;
    if (sigDigits.charAt(0) === ".") {
      num = "0" + sigDigits;
    } else if (decimalPointPos < 0) {
      num = "0." + _DD.stringOfChar("0", -decimalPointPos) + sigDigits;
    } else if (sigDigits.indexOf(".") === -1) {
      const numZeroes = decimalPointPos - sigDigits.length;
      const zeroes = _DD.stringOfChar("0", numZeroes);
      num = sigDigits + zeroes + ".0";
    }
    if (this.isNegative()) return "-" + num;
    return num;
  }
  reciprocal() {
    let hc = null, tc = null, hy = null, ty = null, C = null, c = null, U = null, u = null;
    C = 1 / this._hi;
    c = _DD.SPLIT * C;
    hc = c - C;
    u = _DD.SPLIT * this._hi;
    hc = c - hc;
    tc = C - hc;
    hy = u - this._hi;
    U = C * this._hi;
    hy = u - hy;
    ty = this._hi - hy;
    u = hc * hy - U + hc * ty + tc * hy + tc * ty;
    c = (1 - U - u - C * this._lo) / this._hi;
    const zhi = C + c;
    const zlo = C - zhi + c;
    return new _DD(zhi, zlo);
  }
  toSciNotation() {
    if (this.isZero()) return _DD.SCI_NOT_ZERO;
    const specialStr = this.getSpecialNumberString();
    if (specialStr !== null) return specialStr;
    const magnitude = new Array(1).fill(null);
    const digits = this.extractSignificantDigits(false, magnitude);
    const expStr = _DD.SCI_NOT_EXPONENT_CHAR + magnitude[0];
    if (digits.charAt(0) === "0")
      throw new IllegalStateException("Found leading zero: " + digits);
    let trailingDigits = "";
    if (digits.length > 1) trailingDigits = digits.substring(1);
    const digitsWithDecimal = digits.charAt(0) + "." + trailingDigits;
    if (this.isNegative()) return "-" + digitsWithDecimal + expStr;
    return digitsWithDecimal + expStr;
  }
  abs() {
    if (this.isNaN()) return _DD.NaN;
    if (this.isNegative()) return this.negate();
    return new _DD(this);
  }
  isPositive() {
    return this._hi > 0 || this._hi === 0 && this._lo > 0;
  }
  lt(y) {
    return this._hi < y._hi || this._hi === y._hi && this._lo < y._lo;
  }
  add() {
    if (arguments[0] instanceof _DD) {
      const y = arguments[0];
      return _DD.copy(this).selfAdd(y);
    } else if (typeof arguments[0] === "number") {
      const y = arguments[0];
      return _DD.copy(this).selfAdd(y);
    }
  }
  init() {
    if (arguments.length === 1) {
      if (typeof arguments[0] === "number") {
        const x = arguments[0];
        this._hi = x;
        this._lo = 0;
      } else if (arguments[0] instanceof _DD) {
        const dd = arguments[0];
        this._hi = dd._hi;
        this._lo = dd._lo;
      }
    } else if (arguments.length === 2) {
      const hi = arguments[0], lo = arguments[1];
      this._hi = hi;
      this._lo = lo;
    }
  }
  gt(y) {
    return this._hi > y._hi || this._hi === y._hi && this._lo > y._lo;
  }
  isNegative() {
    return this._hi < 0 || this._hi === 0 && this._lo < 0;
  }
  trunc() {
    if (this.isNaN()) return _DD.NaN;
    if (this.isPositive()) return this.floor();
    else return this.ceil();
  }
  signum() {
    if (this._hi > 0) return 1;
    if (this._hi < 0) return -1;
    if (this._lo > 0) return 1;
    if (this._lo < 0) return -1;
    return 0;
  }
  get interfaces_() {
    return [Serializable, Comparable, Clonable];
  }
};
DD.PI = new DD(3.141592653589793, 12246467991473532e-32);
DD.TWO_PI = new DD(6.283185307179586, 24492935982947064e-32);
DD.PI_2 = new DD(1.5707963267948966, 6123233995736766e-32);
DD.E = new DD(2.718281828459045, 14456468917292502e-32);
DD.NaN = new DD(Double.NaN, Double.NaN);
DD.EPS = 123259516440783e-46;
DD.SPLIT = 134217729;
DD.MAX_PRINT_DIGITS = 32;
DD.TEN = DD.valueOf(10);
DD.ONE = DD.valueOf(1);
DD.SCI_NOT_EXPONENT_CHAR = "E";
DD.SCI_NOT_ZERO = "0.0E0";

// node_modules/jsts/org/locationtech/jts/algorithm/CGAlgorithmsDD.js
var CGAlgorithmsDD = class _CGAlgorithmsDD {
  static orientationIndex(p1, p2, q) {
    const index = _CGAlgorithmsDD.orientationIndexFilter(p1, p2, q);
    if (index <= 1) return index;
    const dx1 = DD.valueOf(p2.x).selfAdd(-p1.x);
    const dy1 = DD.valueOf(p2.y).selfAdd(-p1.y);
    const dx2 = DD.valueOf(q.x).selfAdd(-p2.x);
    const dy2 = DD.valueOf(q.y).selfAdd(-p2.y);
    return dx1.selfMultiply(dy2).selfSubtract(dy1.selfMultiply(dx2)).signum();
  }
  static signOfDet2x2() {
    if (arguments[3] instanceof DD && (arguments[2] instanceof DD && (arguments[0] instanceof DD && arguments[1] instanceof DD))) {
      const x1 = arguments[0], y1 = arguments[1], x2 = arguments[2], y2 = arguments[3];
      const det = x1.multiply(y2).selfSubtract(y1.multiply(x2));
      return det.signum();
    } else if (typeof arguments[3] === "number" && (typeof arguments[2] === "number" && (typeof arguments[0] === "number" && typeof arguments[1] === "number"))) {
      const dx1 = arguments[0], dy1 = arguments[1], dx2 = arguments[2], dy2 = arguments[3];
      const x1 = DD.valueOf(dx1);
      const y1 = DD.valueOf(dy1);
      const x2 = DD.valueOf(dx2);
      const y2 = DD.valueOf(dy2);
      const det = x1.multiply(y2).selfSubtract(y1.multiply(x2));
      return det.signum();
    }
  }
  static intersection(p1, p2, q1, q2) {
    const px = new DD(p1.y).selfSubtract(p2.y);
    const py = new DD(p2.x).selfSubtract(p1.x);
    const pw = new DD(p1.x).selfMultiply(p2.y).selfSubtract(new DD(p2.x).selfMultiply(p1.y));
    const qx = new DD(q1.y).selfSubtract(q2.y);
    const qy = new DD(q2.x).selfSubtract(q1.x);
    const qw = new DD(q1.x).selfMultiply(q2.y).selfSubtract(new DD(q2.x).selfMultiply(q1.y));
    const x = py.multiply(qw).selfSubtract(qy.multiply(pw));
    const y = qx.multiply(pw).selfSubtract(px.multiply(qw));
    const w = px.multiply(qy).selfSubtract(qx.multiply(py));
    const xInt = x.selfDivide(w).doubleValue();
    const yInt = y.selfDivide(w).doubleValue();
    if (Double.isNaN(xInt) || (Double.isInfinite(xInt) || Double.isNaN(yInt)) || Double.isInfinite(yInt))
      return null;
    return new Coordinate(xInt, yInt);
  }
  static orientationIndexFilter(pa, pb, pc) {
    let detsum = null;
    const detleft = (pa.x - pc.x) * (pb.y - pc.y);
    const detright = (pa.y - pc.y) * (pb.x - pc.x);
    const det = detleft - detright;
    if (detleft > 0)
      if (detright <= 0)
        return _CGAlgorithmsDD.signum(det);
      else
        detsum = detleft + detright;
    else if (detleft < 0)
      if (detright >= 0)
        return _CGAlgorithmsDD.signum(det);
      else
        detsum = -detleft - detright;
    else
      return _CGAlgorithmsDD.signum(det);
    const errbound = _CGAlgorithmsDD.DP_SAFE_EPSILON * detsum;
    if (det >= errbound || -det >= errbound)
      return _CGAlgorithmsDD.signum(det);
    return 2;
  }
  static signum(x) {
    if (x > 0) return 1;
    if (x < 0) return -1;
    return 0;
  }
};
CGAlgorithmsDD.DP_SAFE_EPSILON = 1e-15;

// node_modules/jsts/org/locationtech/jts/geom/CoordinateSequence.js
var CoordinateSequence = class {
  getM(index) {
    if (this.hasM()) {
      const mIndex = this.getDimension() - this.getMeasures();
      return this.getOrdinate(index, mIndex);
    } else {
      return Double.NaN;
    }
  }
  setOrdinate(index, ordinateIndex, value) {
  }
  getZ(index) {
    if (this.hasZ())
      return this.getOrdinate(index, 2);
    else
      return Double.NaN;
  }
  size() {
  }
  getOrdinate(index, ordinateIndex) {
  }
  getCoordinate() {
    if (arguments.length === 1) {
      const i = arguments[0];
    } else if (arguments.length === 2) {
      const index = arguments[0], coord = arguments[1];
    }
  }
  getCoordinateCopy(i) {
  }
  createCoordinate() {
  }
  getDimension() {
  }
  hasM() {
    return this.getMeasures() > 0;
  }
  getX(index) {
  }
  hasZ() {
    return this.getDimension() - this.getMeasures() > 2;
  }
  getMeasures() {
    return 0;
  }
  expandEnvelope(env) {
  }
  copy() {
  }
  getY(index) {
  }
  toCoordinateArray() {
  }
  get interfaces_() {
    return [Clonable];
  }
};
CoordinateSequence.X = 0;
CoordinateSequence.Y = 1;
CoordinateSequence.Z = 2;
CoordinateSequence.M = 3;

// node_modules/jsts/org/locationtech/jts/algorithm/Orientation.js
var Orientation = class _Orientation {
  static index(p1, p2, q) {
    return CGAlgorithmsDD.orientationIndex(p1, p2, q);
  }
  static isCCW() {
    if (arguments[0] instanceof Array) {
      const ring = arguments[0];
      const nPts = ring.length - 1;
      if (nPts < 3) throw new IllegalArgumentException("Ring has fewer than 4 points, so orientation cannot be determined");
      let hiPt = ring[0];
      let hiIndex = 0;
      for (let i = 1; i <= nPts; i++) {
        const p = ring[i];
        if (p.y > hiPt.y) {
          hiPt = p;
          hiIndex = i;
        }
      }
      let iPrev = hiIndex;
      do {
        iPrev = iPrev - 1;
        if (iPrev < 0) iPrev = nPts;
      } while (ring[iPrev].equals2D(hiPt) && iPrev !== hiIndex);
      let iNext = hiIndex;
      do
        iNext = (iNext + 1) % nPts;
      while (ring[iNext].equals2D(hiPt) && iNext !== hiIndex);
      const prev = ring[iPrev];
      const next = ring[iNext];
      if (prev.equals2D(hiPt) || next.equals2D(hiPt) || prev.equals2D(next)) return false;
      const disc = _Orientation.index(prev, hiPt, next);
      let isCCW = null;
      if (disc === 0)
        isCCW = prev.x > next.x;
      else
        isCCW = disc > 0;
      return isCCW;
    } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
      const ring = arguments[0];
      const nPts = ring.size() - 1;
      if (nPts < 3) throw new IllegalArgumentException("Ring has fewer than 4 points, so orientation cannot be determined");
      let hiPt = ring.getCoordinate(0);
      let hiIndex = 0;
      for (let i = 1; i <= nPts; i++) {
        const p = ring.getCoordinate(i);
        if (p.y > hiPt.y) {
          hiPt = p;
          hiIndex = i;
        }
      }
      let prev = null;
      let iPrev = hiIndex;
      do {
        iPrev = iPrev - 1;
        if (iPrev < 0) iPrev = nPts;
        prev = ring.getCoordinate(iPrev);
      } while (prev.equals2D(hiPt) && iPrev !== hiIndex);
      let next = null;
      let iNext = hiIndex;
      do {
        iNext = (iNext + 1) % nPts;
        next = ring.getCoordinate(iNext);
      } while (next.equals2D(hiPt) && iNext !== hiIndex);
      if (prev.equals2D(hiPt) || next.equals2D(hiPt) || prev.equals2D(next)) return false;
      const disc = _Orientation.index(prev, hiPt, next);
      let isCCW = null;
      if (disc === 0)
        isCCW = prev.x > next.x;
      else
        isCCW = disc > 0;
      return isCCW;
    }
  }
};
Orientation.CLOCKWISE = -1;
Orientation.RIGHT = Orientation.CLOCKWISE;
Orientation.COUNTERCLOCKWISE = 1;
Orientation.LEFT = Orientation.COUNTERCLOCKWISE;
Orientation.COLLINEAR = 0;
Orientation.STRAIGHT = Orientation.COLLINEAR;

// node_modules/jsts/org/locationtech/jts/algorithm/Area.js
var Area = class _Area {
  static ofRing() {
    if (arguments[0] instanceof Array) {
      const ring = arguments[0];
      return Math.abs(_Area.ofRingSigned(ring));
    } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
      const ring = arguments[0];
      return Math.abs(_Area.ofRingSigned(ring));
    }
  }
  static ofRingSigned() {
    if (arguments[0] instanceof Array) {
      const ring = arguments[0];
      if (ring.length < 3) return 0;
      let sum = 0;
      const x0 = ring[0].x;
      for (let i = 1; i < ring.length - 1; i++) {
        const x = ring[i].x - x0;
        const y1 = ring[i + 1].y;
        const y2 = ring[i - 1].y;
        sum += x * (y2 - y1);
      }
      return sum / 2;
    } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
      const ring = arguments[0];
      const n = ring.size();
      if (n < 3) return 0;
      const p0 = new Coordinate();
      const p1 = new Coordinate();
      const p2 = new Coordinate();
      ring.getCoordinate(0, p1);
      ring.getCoordinate(1, p2);
      const x0 = p1.x;
      p2.x -= x0;
      let sum = 0;
      for (let i = 1; i < n - 1; i++) {
        p0.y = p1.y;
        p1.x = p2.x;
        p1.y = p2.y;
        ring.getCoordinate(i + 1, p2);
        p2.x -= x0;
        sum += p1.x * (p0.y - p2.y);
      }
      return sum / 2;
    }
  }
};

// node_modules/jsts/java/util/Arrays.js
var Arrays = class {
  static sort() {
    const a = arguments[0];
    if (arguments.length === 1) {
      a.sort((a2, b) => a2.compareTo(b));
    } else if (arguments.length === 2) {
      a.sort((a2, b) => arguments[1].compare(a2, b));
    } else if (arguments.length === 3) {
      const t = a.slice(arguments[1], arguments[2]);
      t.sort();
      const r = a.slice(0, arguments[1]).concat(t, a.slice(arguments[2], a.length));
      a.splice(0, a.length);
      for (const e of r)
        a.push(e);
    } else if (arguments.length === 4) {
      const t = a.slice(arguments[1], arguments[2]);
      t.sort((a2, b) => arguments[3].compare(a2, b));
      const r = a.slice(0, arguments[1]).concat(t, a.slice(arguments[2], a.length));
      a.splice(0, a.length);
      for (const e of r)
        a.push(e);
    }
  }
  /**
   * @param {Array} array
   * @return {ArrayList}
   */
  static asList(array) {
    const arrayList = new ArrayList();
    for (const e of array)
      arrayList.add(e);
    return arrayList;
  }
  static copyOf(original, newLength) {
    return original.slice(0, newLength);
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateFilter.js
var CoordinateFilter = class {
  filter(coord) {
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateSequences.js
var CoordinateSequences = class _CoordinateSequences {
  static copyCoord(src, srcPos, dest, destPos) {
    const minDim = Math.min(src.getDimension(), dest.getDimension());
    for (let dim = 0; dim < minDim; dim++)
      dest.setOrdinate(destPos, dim, src.getOrdinate(srcPos, dim));
  }
  static isRing(seq) {
    const n = seq.size();
    if (n === 0) return true;
    if (n <= 3) return false;
    return seq.getOrdinate(0, CoordinateSequence.X) === seq.getOrdinate(n - 1, CoordinateSequence.X) && seq.getOrdinate(0, CoordinateSequence.Y) === seq.getOrdinate(n - 1, CoordinateSequence.Y);
  }
  static scroll() {
    if (arguments.length === 2) {
      if (hasInterface_default(arguments[0], CoordinateSequence) && Number.isInteger(arguments[1])) {
        const seq = arguments[0], indexOfFirstCoordinate = arguments[1];
        _CoordinateSequences.scroll(seq, indexOfFirstCoordinate, _CoordinateSequences.isRing(seq));
      } else if (hasInterface_default(arguments[0], CoordinateSequence) && arguments[1] instanceof Coordinate) {
        const seq = arguments[0], firstCoordinate = arguments[1];
        const i = _CoordinateSequences.indexOf(firstCoordinate, seq);
        if (i <= 0) return null;
        _CoordinateSequences.scroll(seq, i);
      }
    } else if (arguments.length === 3) {
      const seq = arguments[0], indexOfFirstCoordinate = arguments[1], ensureRing = arguments[2];
      const i = indexOfFirstCoordinate;
      if (i <= 0) return null;
      const copy = seq.copy();
      const last = ensureRing ? seq.size() - 1 : seq.size();
      for (let j = 0; j < last; j++)
        for (let k = 0; k < seq.getDimension(); k++) seq.setOrdinate(j, k, copy.getOrdinate((indexOfFirstCoordinate + j) % last, k));
      if (ensureRing)
        for (let k = 0; k < seq.getDimension(); k++) seq.setOrdinate(last, k, seq.getOrdinate(0, k));
    }
  }
  static isEqual(cs1, cs2) {
    const cs1Size = cs1.size();
    const cs2Size = cs2.size();
    if (cs1Size !== cs2Size) return false;
    const dim = Math.min(cs1.getDimension(), cs2.getDimension());
    for (let i = 0; i < cs1Size; i++)
      for (let d = 0; d < dim; d++) {
        const v1 = cs1.getOrdinate(i, d);
        const v2 = cs2.getOrdinate(i, d);
        if (cs1.getOrdinate(i, d) === cs2.getOrdinate(i, d)) continue;
        if (Double.isNaN(v1) && Double.isNaN(v2)) continue;
        return false;
      }
    return true;
  }
  static minCoordinateIndex() {
    if (arguments.length === 1) {
      const seq = arguments[0];
      return _CoordinateSequences.minCoordinateIndex(seq, 0, seq.size() - 1);
    } else if (arguments.length === 3) {
      const seq = arguments[0], from = arguments[1], to = arguments[2];
      let minCoordIndex = -1;
      let minCoord = null;
      for (let i = from; i <= to; i++) {
        const testCoord = seq.getCoordinate(i);
        if (minCoord === null || minCoord.compareTo(testCoord) > 0) {
          minCoord = testCoord;
          minCoordIndex = i;
        }
      }
      return minCoordIndex;
    }
  }
  static extend(fact, seq, size) {
    const newseq = fact.create(size, seq.getDimension());
    const n = seq.size();
    _CoordinateSequences.copy(seq, 0, newseq, 0, n);
    if (n > 0)
      for (let i = n; i < size; i++) _CoordinateSequences.copy(seq, n - 1, newseq, i, 1);
    return newseq;
  }
  static reverse(seq) {
    const last = seq.size() - 1;
    const mid = Math.trunc(last / 2);
    for (let i = 0; i <= mid; i++)
      _CoordinateSequences.swap(seq, i, last - i);
  }
  static swap(seq, i, j) {
    if (i === j) return null;
    for (let dim = 0; dim < seq.getDimension(); dim++) {
      const tmp = seq.getOrdinate(i, dim);
      seq.setOrdinate(i, dim, seq.getOrdinate(j, dim));
      seq.setOrdinate(j, dim, tmp);
    }
  }
  static copy(src, srcPos, dest, destPos, length) {
    for (let i = 0; i < length; i++)
      _CoordinateSequences.copyCoord(src, srcPos + i, dest, destPos + i);
  }
  static ensureValidRing(fact, seq) {
    const n = seq.size();
    if (n === 0) return seq;
    if (n <= 3) return _CoordinateSequences.createClosedRing(fact, seq, 4);
    const isClosed = seq.getOrdinate(0, CoordinateSequence.X) === seq.getOrdinate(n - 1, CoordinateSequence.X) && seq.getOrdinate(0, CoordinateSequence.Y) === seq.getOrdinate(n - 1, CoordinateSequence.Y);
    if (isClosed) return seq;
    return _CoordinateSequences.createClosedRing(fact, seq, n + 1);
  }
  static indexOf(coordinate, seq) {
    for (let i = 0; i < seq.size(); i++)
      if (coordinate.x === seq.getOrdinate(i, CoordinateSequence.X) && coordinate.y === seq.getOrdinate(i, CoordinateSequence.Y))
        return i;
    return -1;
  }
  static createClosedRing(fact, seq, size) {
    const newseq = fact.create(size, seq.getDimension());
    const n = seq.size();
    _CoordinateSequences.copy(seq, 0, newseq, 0, n);
    for (let i = n; i < size; i++) _CoordinateSequences.copy(seq, 0, newseq, i, 1);
    return newseq;
  }
  static minCoordinate(seq) {
    let minCoord = null;
    for (let i = 0; i < seq.size(); i++) {
      const testCoord = seq.getCoordinate(i);
      if (minCoord === null || minCoord.compareTo(testCoord) > 0)
        minCoord = testCoord;
    }
    return minCoord;
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Polygonal.js
var Polygonal = class {
};

// node_modules/jsts/org/locationtech/jts/geom/GeometryFilter.js
var GeometryFilter = class {
  filter(geom) {
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateSequenceFilter.js
var CoordinateSequenceFilter = class {
  filter(seq, i) {
  }
  isDone() {
  }
  isGeometryChanged() {
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Polygon.js
var Polygon = class _Polygon extends Geometry {
  constructor() {
    super();
    _Polygon.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._shell = null;
    this._holes = null;
    let shell = arguments[0], holes = arguments[1], factory = arguments[2];
    Geometry.constructor_.call(this, factory);
    if (shell === null)
      shell = this.getFactory().createLinearRing();
    if (holes === null)
      holes = [];
    if (Geometry.hasNullElements(holes))
      throw new IllegalArgumentException("holes must not contain null elements");
    if (shell.isEmpty() && Geometry.hasNonEmptyElements(holes))
      throw new IllegalArgumentException("shell is empty but holes are not");
    this._shell = shell;
    this._holes = holes;
  }
  computeEnvelopeInternal() {
    return this._shell.getEnvelopeInternal();
  }
  getCoordinates() {
    if (this.isEmpty())
      return [];
    const coordinates = new Array(this.getNumPoints()).fill(null);
    let k = -1;
    const shellCoordinates = this._shell.getCoordinates();
    for (let x = 0; x < shellCoordinates.length; x++) {
      k++;
      coordinates[k] = shellCoordinates[x];
    }
    for (let i = 0; i < this._holes.length; i++) {
      const childCoordinates = this._holes[i].getCoordinates();
      for (let j = 0; j < childCoordinates.length; j++) {
        k++;
        coordinates[k] = childCoordinates[j];
      }
    }
    return coordinates;
  }
  getArea() {
    let area = 0;
    area += Area.ofRing(this._shell.getCoordinateSequence());
    for (let i = 0; i < this._holes.length; i++)
      area -= Area.ofRing(this._holes[i].getCoordinateSequence());
    return area;
  }
  copyInternal() {
    const shellCopy = this._shell.copy();
    const holeCopies = new Array(this._holes.length).fill(null);
    for (let i = 0; i < this._holes.length; i++)
      holeCopies[i] = this._holes[i].copy();
    return new _Polygon(shellCopy, holeCopies, this._factory);
  }
  isRectangle() {
    if (this.getNumInteriorRing() !== 0) return false;
    if (this._shell === null) return false;
    if (this._shell.getNumPoints() !== 5) return false;
    const seq = this._shell.getCoordinateSequence();
    const env = this.getEnvelopeInternal();
    for (let i = 0; i < 5; i++) {
      const x = seq.getX(i);
      if (!(x === env.getMinX() || x === env.getMaxX())) return false;
      const y = seq.getY(i);
      if (!(y === env.getMinY() || y === env.getMaxY())) return false;
    }
    let prevX = seq.getX(0);
    let prevY = seq.getY(0);
    for (let i = 1; i <= 4; i++) {
      const x = seq.getX(i);
      const y = seq.getY(i);
      const xChanged = x !== prevX;
      const yChanged = y !== prevY;
      if (xChanged === yChanged) return false;
      prevX = x;
      prevY = y;
    }
    return true;
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      const otherPolygon = other;
      const thisShell = this._shell;
      const otherPolygonShell = otherPolygon._shell;
      if (!thisShell.equalsExact(otherPolygonShell, tolerance))
        return false;
      if (this._holes.length !== otherPolygon._holes.length)
        return false;
      for (let i = 0; i < this._holes.length; i++)
        if (!this._holes[i].equalsExact(otherPolygon._holes[i], tolerance))
          return false;
      return true;
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  normalize() {
    if (arguments.length === 0) {
      this._shell = this.normalized(this._shell, true);
      for (let i = 0; i < this._holes.length; i++)
        this._holes[i] = this.normalized(this._holes[i], false);
      Arrays.sort(this._holes);
    } else if (arguments.length === 2) {
      const ring = arguments[0], clockwise = arguments[1];
      if (ring.isEmpty())
        return null;
      const seq = ring.getCoordinateSequence();
      const minCoordinateIndex = CoordinateSequences.minCoordinateIndex(seq, 0, seq.size() - 2);
      CoordinateSequences.scroll(seq, minCoordinateIndex, true);
      if (Orientation.isCCW(seq) === clockwise) CoordinateSequences.reverse(seq);
    }
  }
  getCoordinate() {
    return this._shell.getCoordinate();
  }
  getNumInteriorRing() {
    return this._holes.length;
  }
  getBoundaryDimension() {
    return 1;
  }
  reverseInternal() {
    const shell = this.getExteriorRing().reverse();
    const holes = new Array(this.getNumInteriorRing()).fill(null);
    for (let i = 0; i < holes.length; i++)
      holes[i] = this.getInteriorRingN(i).reverse();
    return this.getFactory().createPolygon(shell, holes);
  }
  getTypeCode() {
    return Geometry.TYPECODE_POLYGON;
  }
  getDimension() {
    return 2;
  }
  getLength() {
    let len = 0;
    len += this._shell.getLength();
    for (let i = 0; i < this._holes.length; i++)
      len += this._holes[i].getLength();
    return len;
  }
  getNumPoints() {
    let numPoints = this._shell.getNumPoints();
    for (let i = 0; i < this._holes.length; i++)
      numPoints += this._holes[i].getNumPoints();
    return numPoints;
  }
  convexHull() {
    return this.getExteriorRing().convexHull();
  }
  normalized(ring, clockwise) {
    const res = ring.copy();
    this.normalize(res, clockwise);
    return res;
  }
  compareToSameClass() {
    if (arguments.length === 1) {
      const o = arguments[0];
      const thisShell = this._shell;
      const otherShell = o._shell;
      return thisShell.compareToSameClass(otherShell);
    } else if (arguments.length === 2) {
      const o = arguments[0], comp = arguments[1];
      const poly = o;
      const thisShell = this._shell;
      const otherShell = poly._shell;
      const shellComp = thisShell.compareToSameClass(otherShell, comp);
      if (shellComp !== 0) return shellComp;
      const nHole1 = this.getNumInteriorRing();
      const nHole2 = poly.getNumInteriorRing();
      let i = 0;
      while (i < nHole1 && i < nHole2) {
        const thisHole = this.getInteriorRingN(i);
        const otherHole = poly.getInteriorRingN(i);
        const holeComp = thisHole.compareToSameClass(otherHole, comp);
        if (holeComp !== 0) return holeComp;
        i++;
      }
      if (i < nHole1) return 1;
      if (i < nHole2) return -1;
      return 0;
    }
  }
  apply() {
    if (hasInterface_default(arguments[0], CoordinateFilter)) {
      const filter = arguments[0];
      this._shell.apply(filter);
      for (let i = 0; i < this._holes.length; i++)
        this._holes[i].apply(filter);
    } else if (hasInterface_default(arguments[0], CoordinateSequenceFilter)) {
      const filter = arguments[0];
      this._shell.apply(filter);
      if (!filter.isDone())
        for (let i = 0; i < this._holes.length; i++) {
          this._holes[i].apply(filter);
          if (filter.isDone()) break;
        }
      if (filter.isGeometryChanged()) this.geometryChanged();
    } else if (hasInterface_default(arguments[0], GeometryFilter)) {
      const filter = arguments[0];
      filter.filter(this);
    } else if (hasInterface_default(arguments[0], GeometryComponentFilter)) {
      const filter = arguments[0];
      filter.filter(this);
      this._shell.apply(filter);
      for (let i = 0; i < this._holes.length; i++)
        this._holes[i].apply(filter);
    }
  }
  getBoundary() {
    if (this.isEmpty())
      return this.getFactory().createMultiLineString();
    const rings = new Array(this._holes.length + 1).fill(null);
    rings[0] = this._shell;
    for (let i = 0; i < this._holes.length; i++)
      rings[i + 1] = this._holes[i];
    if (rings.length <= 1) return this.getFactory().createLinearRing(rings[0].getCoordinateSequence());
    return this.getFactory().createMultiLineString(rings);
  }
  getGeometryType() {
    return Geometry.TYPENAME_POLYGON;
  }
  getExteriorRing() {
    return this._shell;
  }
  isEmpty() {
    return this._shell.isEmpty();
  }
  getInteriorRingN(n) {
    return this._holes[n];
  }
  get interfaces_() {
    return [Polygonal];
  }
};

// node_modules/jsts/java/lang/UnsupportedOperationException.js
var UnsupportedOperationException = class _UnsupportedOperationException extends Exception {
  constructor(message) {
    super(message);
    this.name = Object.keys({ UnsupportedOperationException: _UnsupportedOperationException })[0];
  }
};

// node_modules/jsts/java/util/Set.js
var Set = class extends Collection {
  /**
   * Returns true if this set contains the specified element. More formally,
   * returns true if and only if this set contains an element e such that (o==null ?
   * e==null : o.equals(e)).
   * @param {Object} e
   * @return {boolean}
   */
  contains() {
  }
};

// node_modules/jsts/java/util/SortedSet.js
var SortedSet = class extends Set {
};

// node_modules/jsts/java/util/TreeSet.js
var TreeSet = class extends SortedSet {
  constructor(o) {
    super();
    this.array = [];
    if (o instanceof Collection)
      this.addAll(o);
  }
  contains(o) {
    for (const e of this.array)
      if (e.compareTo(o) === 0)
        return true;
    return false;
  }
  add(o) {
    if (this.contains(o))
      return false;
    for (let i = 0, len = this.array.length; i < len; i++) {
      const e = this.array[i];
      if (e.compareTo(o) === 1)
        return !!this.array.splice(i, 0, o);
    }
    this.array.push(o);
    return true;
  }
  addAll(c) {
    for (const e of c)
      this.add(e);
    return true;
  }
  remove() {
    throw new UnsupportedOperationException();
  }
  size() {
    return this.array.length;
  }
  isEmpty() {
    return this.array.length === 0;
  }
  toArray() {
    return this.array.slice();
  }
  iterator() {
    return new Iterator2(this.array);
  }
};
var Iterator2 = class {
  constructor(array) {
    this.array = array;
    this.position = 0;
  }
  next() {
    if (this.position === this.array.length)
      throw new NoSuchElementException();
    return this.array[this.position++];
  }
  hasNext() {
    return this.position < this.array.length;
  }
  remove() {
    throw new UnsupportedOperationException();
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Dimension.js
var Dimension = class _Dimension {
  static toDimensionSymbol(dimensionValue) {
    switch (dimensionValue) {
      case _Dimension.FALSE:
        return _Dimension.SYM_FALSE;
      case _Dimension.TRUE:
        return _Dimension.SYM_TRUE;
      case _Dimension.DONTCARE:
        return _Dimension.SYM_DONTCARE;
      case _Dimension.P:
        return _Dimension.SYM_P;
      case _Dimension.L:
        return _Dimension.SYM_L;
      case _Dimension.A:
        return _Dimension.SYM_A;
    }
    throw new IllegalArgumentException("Unknown dimension value: " + dimensionValue);
  }
  static toDimensionValue(dimensionSymbol) {
    switch (Character.toUpperCase(dimensionSymbol)) {
      case _Dimension.SYM_FALSE:
        return _Dimension.FALSE;
      case _Dimension.SYM_TRUE:
        return _Dimension.TRUE;
      case _Dimension.SYM_DONTCARE:
        return _Dimension.DONTCARE;
      case _Dimension.SYM_P:
        return _Dimension.P;
      case _Dimension.SYM_L:
        return _Dimension.L;
      case _Dimension.SYM_A:
        return _Dimension.A;
    }
    throw new IllegalArgumentException("Unknown dimension symbol: " + dimensionSymbol);
  }
};
Dimension.P = 0;
Dimension.L = 1;
Dimension.A = 2;
Dimension.FALSE = -1;
Dimension.TRUE = -2;
Dimension.DONTCARE = -3;
Dimension.SYM_FALSE = "F";
Dimension.SYM_TRUE = "T";
Dimension.SYM_DONTCARE = "*";
Dimension.SYM_P = "0";
Dimension.SYM_L = "1";
Dimension.SYM_A = "2";

// node_modules/jsts/org/locationtech/jts/geom/GeometryCollection.js
var GeometryCollection = class _GeometryCollection extends Geometry {
  constructor() {
    super();
    _GeometryCollection.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._geometries = null;
    if (arguments.length === 0) {
    } else if (arguments.length === 2) {
      let geometries = arguments[0], factory = arguments[1];
      Geometry.constructor_.call(this, factory);
      if (geometries === null)
        geometries = [];
      if (Geometry.hasNullElements(geometries))
        throw new IllegalArgumentException("geometries must not contain null elements");
      this._geometries = geometries;
    }
  }
  computeEnvelopeInternal() {
    const envelope = new Envelope();
    for (let i = 0; i < this._geometries.length; i++)
      envelope.expandToInclude(this._geometries[i].getEnvelopeInternal());
    return envelope;
  }
  getGeometryN(n) {
    return this._geometries[n];
  }
  getCoordinates() {
    const coordinates = new Array(this.getNumPoints()).fill(null);
    let k = -1;
    for (let i = 0; i < this._geometries.length; i++) {
      const childCoordinates = this._geometries[i].getCoordinates();
      for (let j = 0; j < childCoordinates.length; j++) {
        k++;
        coordinates[k] = childCoordinates[j];
      }
    }
    return coordinates;
  }
  getArea() {
    let area = 0;
    for (let i = 0; i < this._geometries.length; i++)
      area += this._geometries[i].getArea();
    return area;
  }
  copyInternal() {
    const geometries = new Array(this._geometries.length).fill(null);
    for (let i = 0; i < geometries.length; i++)
      geometries[i] = this._geometries[i].copy();
    return new _GeometryCollection(geometries, this._factory);
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      const otherCollection = other;
      if (this._geometries.length !== otherCollection._geometries.length)
        return false;
      for (let i = 0; i < this._geometries.length; i++)
        if (!this._geometries[i].equalsExact(otherCollection._geometries[i], tolerance))
          return false;
      return true;
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  normalize() {
    for (let i = 0; i < this._geometries.length; i++)
      this._geometries[i].normalize();
    Arrays.sort(this._geometries);
  }
  getCoordinate() {
    if (this.isEmpty()) return null;
    return this._geometries[0].getCoordinate();
  }
  getBoundaryDimension() {
    let dimension = Dimension.FALSE;
    for (let i = 0; i < this._geometries.length; i++)
      dimension = Math.max(dimension, this._geometries[i].getBoundaryDimension());
    return dimension;
  }
  reverseInternal() {
    const numGeometries = this._geometries.length;
    const reversed = new ArrayList(numGeometries);
    for (let i = 0; i < numGeometries; i++)
      reversed.add(this._geometries[i].reverse());
    return this.getFactory().buildGeometry(reversed);
  }
  getTypeCode() {
    return Geometry.TYPECODE_GEOMETRYCOLLECTION;
  }
  getDimension() {
    let dimension = Dimension.FALSE;
    for (let i = 0; i < this._geometries.length; i++)
      dimension = Math.max(dimension, this._geometries[i].getDimension());
    return dimension;
  }
  getLength() {
    let sum = 0;
    for (let i = 0; i < this._geometries.length; i++)
      sum += this._geometries[i].getLength();
    return sum;
  }
  getNumPoints() {
    let numPoints = 0;
    for (let i = 0; i < this._geometries.length; i++)
      numPoints += this._geometries[i].getNumPoints();
    return numPoints;
  }
  getNumGeometries() {
    return this._geometries.length;
  }
  compareToSameClass() {
    if (arguments.length === 1) {
      const o = arguments[0];
      const theseElements = new TreeSet(Arrays.asList(this._geometries));
      const otherElements = new TreeSet(Arrays.asList(o._geometries));
      return this.compare(theseElements, otherElements);
    } else if (arguments.length === 2) {
      const o = arguments[0], comp = arguments[1];
      const gc = o;
      const n1 = this.getNumGeometries();
      const n2 = gc.getNumGeometries();
      let i = 0;
      while (i < n1 && i < n2) {
        const thisGeom = this.getGeometryN(i);
        const otherGeom = gc.getGeometryN(i);
        const holeComp = thisGeom.compareToSameClass(otherGeom, comp);
        if (holeComp !== 0) return holeComp;
        i++;
      }
      if (i < n1) return 1;
      if (i < n2) return -1;
      return 0;
    }
  }
  apply() {
    if (hasInterface_default(arguments[0], CoordinateFilter)) {
      const filter = arguments[0];
      for (let i = 0; i < this._geometries.length; i++)
        this._geometries[i].apply(filter);
    } else if (hasInterface_default(arguments[0], CoordinateSequenceFilter)) {
      const filter = arguments[0];
      if (this._geometries.length === 0) return null;
      for (let i = 0; i < this._geometries.length; i++) {
        this._geometries[i].apply(filter);
        if (filter.isDone())
          break;
      }
      if (filter.isGeometryChanged()) this.geometryChanged();
    } else if (hasInterface_default(arguments[0], GeometryFilter)) {
      const filter = arguments[0];
      filter.filter(this);
      for (let i = 0; i < this._geometries.length; i++)
        this._geometries[i].apply(filter);
    } else if (hasInterface_default(arguments[0], GeometryComponentFilter)) {
      const filter = arguments[0];
      filter.filter(this);
      for (let i = 0; i < this._geometries.length; i++)
        this._geometries[i].apply(filter);
    }
  }
  getBoundary() {
    Geometry.checkNotGeometryCollection(this);
    Assert.shouldNeverReachHere();
    return null;
  }
  getGeometryType() {
    return Geometry.TYPENAME_GEOMETRYCOLLECTION;
  }
  isEmpty() {
    for (let i = 0; i < this._geometries.length; i++)
      if (!this._geometries[i].isEmpty())
        return false;
    return true;
  }
};

export {
  hasInterface_default,
  CoordinateSequence,
  GeometryComponentFilter,
  Envelope,
  Geometry,
  Collection,
  List,
  NoSuchElementException,
  ArrayList,
  Arrays,
  CoordinateFilter,
  StringBuffer,
  Integer,
  CGAlgorithmsDD,
  Orientation,
  CoordinateSequences,
  Polygonal,
  GeometryFilter,
  CoordinateSequenceFilter,
  Polygon,
  UnsupportedOperationException,
  Set,
  TreeSet,
  Dimension,
  GeometryCollection
};
//# sourceMappingURL=chunk-B6GYAJM2.js.map
