import {
  CoordinateFilter,
  CoordinateSequenceFilter,
  CoordinateSequences,
  Dimension,
  Envelope,
  Geometry,
  GeometryComponentFilter,
  GeometryFilter,
  UnsupportedOperationException,
  hasInterface_default
} from "./chunk-B6GYAJM2.js";
import {
  Assert,
  Coordinate
} from "./chunk-WJ4AVHJF.js";
import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/org/locationtech/jts/algorithm/Length.js
var Length = class {
  static ofLine(pts) {
    const n = pts.size();
    if (n <= 1) return 0;
    let len = 0;
    const p = new Coordinate();
    pts.getCoordinate(0, p);
    let x0 = p.x;
    let y0 = p.y;
    for (let i = 1; i < n; i++) {
      pts.getCoordinate(i, p);
      const x1 = p.x;
      const y1 = p.y;
      const dx = x1 - x0;
      const dy = y1 - y0;
      len += Math.sqrt(dx * dx + dy * dy);
      x0 = x1;
      y0 = y1;
    }
    return len;
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Lineal.js
var Lineal = class {
};

// node_modules/jsts/org/locationtech/jts/geom/LineString.js
var LineString = class _LineString extends Geometry {
  constructor() {
    super();
    _LineString.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._points = null;
    if (arguments.length === 0) {
    } else if (arguments.length === 2) {
      const points = arguments[0], factory = arguments[1];
      Geometry.constructor_.call(this, factory);
      this.init(points);
    }
  }
  computeEnvelopeInternal() {
    if (this.isEmpty())
      return new Envelope();
    return this._points.expandEnvelope(new Envelope());
  }
  isRing() {
    return this.isClosed() && this.isSimple();
  }
  getCoordinates() {
    return this._points.toCoordinateArray();
  }
  copyInternal() {
    return new _LineString(this._points.copy(), this._factory);
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      const otherLineString = other;
      if (this._points.size() !== otherLineString._points.size())
        return false;
      for (let i = 0; i < this._points.size(); i++)
        if (!this.equal(this._points.getCoordinate(i), otherLineString._points.getCoordinate(i), tolerance))
          return false;
      return true;
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  normalize() {
    for (let i = 0; i < Math.trunc(this._points.size() / 2); i++) {
      const j = this._points.size() - 1 - i;
      if (!this._points.getCoordinate(i).equals(this._points.getCoordinate(j))) {
        if (this._points.getCoordinate(i).compareTo(this._points.getCoordinate(j)) > 0) {
          const copy = this._points.copy();
          CoordinateSequences.reverse(copy);
          this._points = copy;
        }
        return null;
      }
    }
  }
  getCoordinate() {
    if (this.isEmpty()) return null;
    return this._points.getCoordinate(0);
  }
  getBoundaryDimension() {
    if (this.isClosed())
      return Dimension.FALSE;
    return 0;
  }
  isClosed() {
    if (this.isEmpty())
      return false;
    return this.getCoordinateN(0).equals2D(this.getCoordinateN(this.getNumPoints() - 1));
  }
  reverseInternal() {
    const seq = this._points.copy();
    CoordinateSequences.reverse(seq);
    return this.getFactory().createLineString(seq);
  }
  getEndPoint() {
    if (this.isEmpty())
      return null;
    return this.getPointN(this.getNumPoints() - 1);
  }
  getTypeCode() {
    return Geometry.TYPECODE_LINESTRING;
  }
  getDimension() {
    return 1;
  }
  getLength() {
    return Length.ofLine(this._points);
  }
  getNumPoints() {
    return this._points.size();
  }
  compareToSameClass() {
    if (arguments.length === 1) {
      const o = arguments[0];
      const line = o;
      let i = 0;
      let j = 0;
      while (i < this._points.size() && j < line._points.size()) {
        const comparison = this._points.getCoordinate(i).compareTo(line._points.getCoordinate(j));
        if (comparison !== 0)
          return comparison;
        i++;
        j++;
      }
      if (i < this._points.size())
        return 1;
      if (j < line._points.size())
        return -1;
      return 0;
    } else if (arguments.length === 2) {
      const o = arguments[0], comp = arguments[1];
      const line = o;
      return comp.compare(this._points, line._points);
    }
  }
  apply() {
    if (hasInterface_default(arguments[0], CoordinateFilter)) {
      const filter = arguments[0];
      for (let i = 0; i < this._points.size(); i++)
        filter.filter(this._points.getCoordinate(i));
    } else if (hasInterface_default(arguments[0], CoordinateSequenceFilter)) {
      const filter = arguments[0];
      if (this._points.size() === 0) return null;
      for (let i = 0; i < this._points.size(); i++) {
        filter.filter(this._points, i);
        if (filter.isDone()) break;
      }
      if (filter.isGeometryChanged()) this.geometryChanged();
    } else if (hasInterface_default(arguments[0], GeometryFilter)) {
      const filter = arguments[0];
      filter.filter(this);
    } else if (hasInterface_default(arguments[0], GeometryComponentFilter)) {
      const filter = arguments[0];
      filter.filter(this);
    }
  }
  getBoundary() {
    throw new UnsupportedOperationException();
  }
  isEquivalentClass(other) {
    return other instanceof _LineString;
  }
  getCoordinateN(n) {
    return this._points.getCoordinate(n);
  }
  getGeometryType() {
    return Geometry.TYPENAME_LINESTRING;
  }
  getCoordinateSequence() {
    return this._points;
  }
  isEmpty() {
    return this._points.size() === 0;
  }
  init(points) {
    if (points === null)
      points = this.getFactory().getCoordinateSequenceFactory().create([]);
    if (points.size() === 1)
      throw new IllegalArgumentException("Invalid number of points in LineString (found " + points.size() + " - must be 0 or >= 2)");
    this._points = points;
  }
  isCoordinate(pt) {
    for (let i = 0; i < this._points.size(); i++)
      if (this._points.getCoordinate(i).equals(pt))
        return true;
    return false;
  }
  getStartPoint() {
    if (this.isEmpty())
      return null;
    return this.getPointN(0);
  }
  getPointN(n) {
    return this.getFactory().createPoint(this._points.getCoordinate(n));
  }
  get interfaces_() {
    return [Lineal];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Puntal.js
var Puntal = class {
};

// node_modules/jsts/org/locationtech/jts/geom/Point.js
var Point = class _Point extends Geometry {
  constructor() {
    super();
    _Point.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._coordinates = null;
    const coordinates = arguments[0], factory = arguments[1];
    Geometry.constructor_.call(this, factory);
    this.init(coordinates);
  }
  computeEnvelopeInternal() {
    if (this.isEmpty())
      return new Envelope();
    const env = new Envelope();
    env.expandToInclude(this._coordinates.getX(0), this._coordinates.getY(0));
    return env;
  }
  getCoordinates() {
    return this.isEmpty() ? [] : [this.getCoordinate()];
  }
  copyInternal() {
    return new _Point(this._coordinates.copy(), this._factory);
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      if (this.isEmpty() && other.isEmpty())
        return true;
      if (this.isEmpty() !== other.isEmpty())
        return false;
      return this.equal(other.getCoordinate(), this.getCoordinate(), tolerance);
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  normalize() {
  }
  getCoordinate() {
    return this._coordinates.size() !== 0 ? this._coordinates.getCoordinate(0) : null;
  }
  getBoundaryDimension() {
    return Dimension.FALSE;
  }
  reverseInternal() {
    return this.getFactory().createPoint(this._coordinates.copy());
  }
  getTypeCode() {
    return Geometry.TYPECODE_POINT;
  }
  getDimension() {
    return 0;
  }
  getNumPoints() {
    return this.isEmpty() ? 0 : 1;
  }
  getX() {
    if (this.getCoordinate() === null)
      throw new IllegalStateException("getX called on empty Point");
    return this.getCoordinate().x;
  }
  compareToSameClass() {
    if (arguments.length === 1) {
      const other = arguments[0];
      const point = other;
      return this.getCoordinate().compareTo(point.getCoordinate());
    } else if (arguments.length === 2) {
      const other = arguments[0], comp = arguments[1];
      const point = other;
      return comp.compare(this._coordinates, point._coordinates);
    }
  }
  apply() {
    if (hasInterface_default(arguments[0], CoordinateFilter)) {
      const filter = arguments[0];
      if (this.isEmpty())
        return null;
      filter.filter(this.getCoordinate());
    } else if (hasInterface_default(arguments[0], CoordinateSequenceFilter)) {
      const filter = arguments[0];
      if (this.isEmpty()) return null;
      filter.filter(this._coordinates, 0);
      if (filter.isGeometryChanged()) this.geometryChanged();
    } else if (hasInterface_default(arguments[0], GeometryFilter)) {
      const filter = arguments[0];
      filter.filter(this);
    } else if (hasInterface_default(arguments[0], GeometryComponentFilter)) {
      const filter = arguments[0];
      filter.filter(this);
    }
  }
  getBoundary() {
    return this.getFactory().createGeometryCollection();
  }
  getGeometryType() {
    return Geometry.TYPENAME_POINT;
  }
  getCoordinateSequence() {
    return this._coordinates;
  }
  getY() {
    if (this.getCoordinate() === null)
      throw new IllegalStateException("getY called on empty Point");
    return this.getCoordinate().y;
  }
  isEmpty() {
    return this._coordinates.size() === 0;
  }
  init(coordinates) {
    if (coordinates === null)
      coordinates = this.getFactory().getCoordinateSequenceFactory().create([]);
    Assert.isTrue(coordinates.size() <= 1);
    this._coordinates = coordinates;
  }
  isSimple() {
    return true;
  }
  get interfaces_() {
    return [Puntal];
  }
};

export {
  Lineal,
  LineString,
  Puntal,
  Point
};
//# sourceMappingURL=chunk-PTXD7GK4.js.map
