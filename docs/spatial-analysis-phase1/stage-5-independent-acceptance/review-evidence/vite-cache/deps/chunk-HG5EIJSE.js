import {
  LineString,
  Lineal,
  Point,
  Puntal
} from "./chunk-CHXNLKPN.js";
import {
  ArrayList,
  Collection,
  CoordinateSequence,
  CoordinateSequences,
  Dimension,
  Envelope,
  Geometry,
  GeometryCollection,
  Integer,
  NoSuchElementException,
  Polygon,
  Polygonal,
  Set,
  UnsupportedOperationException,
  hasInterface_default
} from "./chunk-QK6UNHOG.js";
import {
  Assert,
  Comparable,
  Comparator,
  Coordinate,
  Double,
  Serializable
} from "./chunk-WJ4AVHJF.js";
import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/org/locationtech/jts/geom/MultiPoint.js
var MultiPoint = class _MultiPoint extends GeometryCollection {
  constructor() {
    super();
    _MultiPoint.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const points = arguments[0], factory = arguments[1];
    GeometryCollection.constructor_.call(this, points, factory);
  }
  copyInternal() {
    const points = new Array(this._geometries.length).fill(null);
    for (let i = 0; i < points.length; i++)
      points[i] = this._geometries[i].copy();
    return new _MultiPoint(points, this._factory);
  }
  isValid() {
    return true;
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      return super.equalsExact.call(this, other, tolerance);
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  getCoordinate() {
    if (arguments.length === 1 && Number.isInteger(arguments[0])) {
      const n = arguments[0];
      return this._geometries[n].getCoordinate();
    } else {
      return super.getCoordinate.apply(this, arguments);
    }
  }
  getBoundaryDimension() {
    return Dimension.FALSE;
  }
  getTypeCode() {
    return Geometry.TYPECODE_MULTIPOINT;
  }
  getDimension() {
    return 0;
  }
  getBoundary() {
    return this.getFactory().createGeometryCollection();
  }
  getGeometryType() {
    return Geometry.TYPENAME_MULTIPOINT;
  }
  get interfaces_() {
    return [Puntal];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/LinearRing.js
var LinearRing = class _LinearRing extends LineString {
  constructor() {
    super();
    _LinearRing.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const points = arguments[0], factory = arguments[1];
    LineString.constructor_.call(this, points, factory);
    this.validateConstruction();
  }
  copyInternal() {
    return new _LinearRing(this._points.copy(), this._factory);
  }
  getBoundaryDimension() {
    return Dimension.FALSE;
  }
  isClosed() {
    if (this.isEmpty())
      return true;
    return super.isClosed.call(this);
  }
  reverseInternal() {
    const seq = this._points.copy();
    CoordinateSequences.reverse(seq);
    return this.getFactory().createLinearRing(seq);
  }
  getTypeCode() {
    return Geometry.TYPECODE_LINEARRING;
  }
  validateConstruction() {
    if (!this.isEmpty() && !super.isClosed.call(this))
      throw new IllegalArgumentException("Points of LinearRing do not form a closed linestring");
    if (this.getCoordinateSequence().size() >= 1 && this.getCoordinateSequence().size() < _LinearRing.MINIMUM_VALID_SIZE)
      throw new IllegalArgumentException("Invalid number of points in LinearRing (found " + this.getCoordinateSequence().size() + " - must be 0 or >= 4)");
  }
  getGeometryType() {
    return Geometry.TYPENAME_LINEARRING;
  }
};
LinearRing.MINIMUM_VALID_SIZE = 4;

// node_modules/jsts/org/locationtech/jts/geom/MultiPolygon.js
var MultiPolygon = class _MultiPolygon extends GeometryCollection {
  constructor() {
    super();
    _MultiPolygon.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const polygons = arguments[0], factory = arguments[1];
    GeometryCollection.constructor_.call(this, polygons, factory);
  }
  copyInternal() {
    const polygons = new Array(this._geometries.length).fill(null);
    for (let i = 0; i < polygons.length; i++)
      polygons[i] = this._geometries[i].copy();
    return new _MultiPolygon(polygons, this._factory);
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      return super.equalsExact.call(this, other, tolerance);
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  getBoundaryDimension() {
    return 1;
  }
  getTypeCode() {
    return Geometry.TYPECODE_MULTIPOLYGON;
  }
  getDimension() {
    return 2;
  }
  getBoundary() {
    if (this.isEmpty())
      return this.getFactory().createMultiLineString();
    const allRings = new ArrayList();
    for (let i = 0; i < this._geometries.length; i++) {
      const polygon = this._geometries[i];
      const rings = polygon.getBoundary();
      for (let j = 0; j < rings.getNumGeometries(); j++)
        allRings.add(rings.getGeometryN(j));
    }
    const allRingsArray = new Array(allRings.size()).fill(null);
    return this.getFactory().createMultiLineString(allRings.toArray(allRingsArray));
  }
  getGeometryType() {
    return Geometry.TYPENAME_MULTIPOLYGON;
  }
  get interfaces_() {
    return [Polygonal];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateSequenceFactory.js
var CoordinateSequenceFactory = class {
  create() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const coordinates = arguments[0];
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordSeq = arguments[0];
      }
    } else if (arguments.length === 2) {
      const size = arguments[0], dimension = arguments[1];
    } else if (arguments.length === 3) {
      const size = arguments[0], dimension = arguments[1], measures = arguments[2];
      return this.create(size, dimension);
    }
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateXY.js
var CoordinateXY = class _CoordinateXY extends Coordinate {
  constructor() {
    super();
    _CoordinateXY.constructor_.apply(this, arguments);
  }
  static constructor_() {
    if (arguments.length === 0) {
      Coordinate.constructor_.call(this);
    } else if (arguments.length === 1) {
      if (arguments[0] instanceof _CoordinateXY) {
        const coord = arguments[0];
        Coordinate.constructor_.call(this, coord.x, coord.y);
      } else if (arguments[0] instanceof Coordinate) {
        const coord = arguments[0];
        Coordinate.constructor_.call(this, coord.x, coord.y);
      }
    } else if (arguments.length === 2) {
      const x = arguments[0], y = arguments[1];
      Coordinate.constructor_.call(this, x, y, Coordinate.NULL_ORDINATE);
    }
  }
  setOrdinate(ordinateIndex, value) {
    switch (ordinateIndex) {
      case _CoordinateXY.X:
        this.x = value;
        break;
      case _CoordinateXY.Y:
        this.y = value;
        break;
      default:
        throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
    }
  }
  getZ() {
    return Coordinate.NULL_ORDINATE;
  }
  getOrdinate(ordinateIndex) {
    switch (ordinateIndex) {
      case _CoordinateXY.X:
        return this.x;
      case _CoordinateXY.Y:
        return this.y;
    }
    throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
  }
  setZ(z) {
    throw new IllegalArgumentException("CoordinateXY dimension 2 does not support z-ordinate");
  }
  copy() {
    return new _CoordinateXY(this);
  }
  toString() {
    return "(" + this.x + ", " + this.y + ")";
  }
  setCoordinate(other) {
    this.x = other.x;
    this.y = other.y;
    this.z = other.getZ();
  }
};
CoordinateXY.X = 0;
CoordinateXY.Y = 1;
CoordinateXY.Z = -1;
CoordinateXY.M = -1;

// node_modules/jsts/org/locationtech/jts/geom/CoordinateXYM.js
var CoordinateXYM = class _CoordinateXYM extends Coordinate {
  constructor() {
    super();
    _CoordinateXYM.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._m = null;
    if (arguments.length === 0) {
      Coordinate.constructor_.call(this);
      this._m = 0;
    } else if (arguments.length === 1) {
      if (arguments[0] instanceof _CoordinateXYM) {
        const coord = arguments[0];
        Coordinate.constructor_.call(this, coord.x, coord.y);
        this._m = coord._m;
      } else if (arguments[0] instanceof Coordinate) {
        const coord = arguments[0];
        Coordinate.constructor_.call(this, coord.x, coord.y);
        this._m = this.getM();
      }
    } else if (arguments.length === 3) {
      const x = arguments[0], y = arguments[1], m = arguments[2];
      Coordinate.constructor_.call(this, x, y, Coordinate.NULL_ORDINATE);
      this._m = m;
    }
  }
  getM() {
    return this._m;
  }
  setOrdinate(ordinateIndex, value) {
    switch (ordinateIndex) {
      case _CoordinateXYM.X:
        this.x = value;
        break;
      case _CoordinateXYM.Y:
        this.y = value;
        break;
      case _CoordinateXYM.M:
        this._m = value;
        break;
      default:
        throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
    }
  }
  setM(m) {
    this._m = m;
  }
  getZ() {
    return Coordinate.NULL_ORDINATE;
  }
  getOrdinate(ordinateIndex) {
    switch (ordinateIndex) {
      case _CoordinateXYM.X:
        return this.x;
      case _CoordinateXYM.Y:
        return this.y;
      case _CoordinateXYM.M:
        return this._m;
    }
    throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
  }
  setZ(z) {
    throw new IllegalArgumentException("CoordinateXY dimension 2 does not support z-ordinate");
  }
  copy() {
    return new _CoordinateXYM(this);
  }
  toString() {
    return "(" + this.x + ", " + this.y + " m=" + this.getM() + ")";
  }
  setCoordinate(other) {
    this.x = other.x;
    this.y = other.y;
    this.z = other.getZ();
    this._m = other.getM();
  }
};
CoordinateXYM.X = 0;
CoordinateXYM.Y = 1;
CoordinateXYM.Z = -1;
CoordinateXYM.M = 2;

// node_modules/jsts/org/locationtech/jts/geom/CoordinateXYZM.js
var CoordinateXYZM = class _CoordinateXYZM extends Coordinate {
  constructor() {
    super();
    _CoordinateXYZM.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._m = null;
    if (arguments.length === 0) {
      Coordinate.constructor_.call(this);
      this._m = 0;
    } else if (arguments.length === 1) {
      if (arguments[0] instanceof _CoordinateXYZM) {
        const coord = arguments[0];
        Coordinate.constructor_.call(this, coord);
        this._m = coord._m;
      } else if (arguments[0] instanceof Coordinate) {
        const coord = arguments[0];
        Coordinate.constructor_.call(this, coord);
        this._m = this.getM();
      }
    } else if (arguments.length === 4) {
      const x = arguments[0], y = arguments[1], z = arguments[2], m = arguments[3];
      Coordinate.constructor_.call(this, x, y, z);
      this._m = m;
    }
  }
  getM() {
    return this._m;
  }
  setOrdinate(ordinateIndex, value) {
    switch (ordinateIndex) {
      case Coordinate.X:
        this.x = value;
        break;
      case Coordinate.Y:
        this.y = value;
        break;
      case Coordinate.Z:
        this.z = value;
        break;
      case Coordinate.M:
        this._m = value;
        break;
      default:
        throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
    }
  }
  setM(m) {
    this._m = m;
  }
  getOrdinate(ordinateIndex) {
    switch (ordinateIndex) {
      case Coordinate.X:
        return this.x;
      case Coordinate.Y:
        return this.y;
      case Coordinate.Z:
        return this.getZ();
      case Coordinate.M:
        return this.getM();
    }
    throw new IllegalArgumentException("Invalid ordinate index: " + ordinateIndex);
  }
  copy() {
    return new _CoordinateXYZM(this);
  }
  toString() {
    return "(" + this.x + ", " + this.y + ", " + this.getZ() + " m=" + this.getM() + ")";
  }
  setCoordinate(other) {
    this.x = other.x;
    this.y = other.y;
    this.z = other.getZ();
    this._m = other.getM();
  }
};

// node_modules/jsts/org/locationtech/jts/geom/Coordinates.js
var Coordinates = class _Coordinates {
  static measures(coordinate) {
    if (coordinate instanceof CoordinateXY)
      return 0;
    else if (coordinate instanceof CoordinateXYM)
      return 1;
    else if (coordinate instanceof CoordinateXYZM)
      return 1;
    else if (coordinate instanceof Coordinate)
      return 0;
    return 0;
  }
  static dimension(coordinate) {
    if (coordinate instanceof CoordinateXY)
      return 2;
    else if (coordinate instanceof CoordinateXYM)
      return 3;
    else if (coordinate instanceof CoordinateXYZM)
      return 4;
    else if (coordinate instanceof Coordinate)
      return 3;
    return 3;
  }
  static create() {
    if (arguments.length === 1) {
      const dimension = arguments[0];
      return _Coordinates.create(dimension, 0);
    } else if (arguments.length === 2) {
      const dimension = arguments[0], measures = arguments[1];
      if (dimension === 2)
        return new CoordinateXY();
      else if (dimension === 3 && measures === 0)
        return new Coordinate();
      else if (dimension === 3 && measures === 1)
        return new CoordinateXYM();
      else if (dimension === 4 && measures === 1)
        return new CoordinateXYZM();
      return new Coordinate();
    }
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateList.js
var CoordinateList = class _CoordinateList extends ArrayList {
  constructor() {
    super();
    _CoordinateList.constructor_.apply(this, arguments);
  }
  static constructor_() {
    if (arguments.length === 0) {
    } else if (arguments.length === 1) {
      const coord = arguments[0];
      this.ensureCapacity(coord.length);
      this.add(coord, true);
    } else if (arguments.length === 2) {
      const coord = arguments[0], allowRepeated = arguments[1];
      this.ensureCapacity(coord.length);
      this.add(coord, allowRepeated);
    }
  }
  getCoordinate(i) {
    return this.get(i);
  }
  addAll() {
    if (arguments.length === 2 && (typeof arguments[1] === "boolean" && hasInterface_default(arguments[0], Collection))) {
      const coll = arguments[0], allowRepeated = arguments[1];
      let isChanged = false;
      for (let i = coll.iterator(); i.hasNext(); ) {
        this.add(i.next(), allowRepeated);
        isChanged = true;
      }
      return isChanged;
    } else {
      return super.addAll.apply(this, arguments);
    }
  }
  clone() {
    const clone = super.clone.call(this);
    for (let i = 0; i < this.size(); i++)
      clone.add(i, this.get(i).clone());
    return clone;
  }
  toCoordinateArray() {
    if (arguments.length === 0) {
      return this.toArray(_CoordinateList.coordArrayType);
    } else if (arguments.length === 1) {
      const isForward = arguments[0];
      if (isForward)
        return this.toArray(_CoordinateList.coordArrayType);
      const size = this.size();
      const pts = new Array(size).fill(null);
      for (let i = 0; i < size; i++)
        pts[i] = this.get(size - i - 1);
      return pts;
    }
  }
  add() {
    if (arguments.length === 1) {
      const coord = arguments[0];
      return super.add.call(this, coord);
    } else if (arguments.length === 2) {
      if (arguments[0] instanceof Array && typeof arguments[1] === "boolean") {
        const coord = arguments[0], allowRepeated = arguments[1];
        this.add(coord, allowRepeated, true);
        return true;
      } else if (arguments[0] instanceof Coordinate && typeof arguments[1] === "boolean") {
        const coord = arguments[0], allowRepeated = arguments[1];
        if (!allowRepeated) {
          if (this.size() >= 1) {
            const last = this.get(this.size() - 1);
            if (last.equals2D(coord)) return null;
          }
        }
        super.add.call(this, coord);
      } else if (arguments[0] instanceof Object && typeof arguments[1] === "boolean") {
        const obj = arguments[0], allowRepeated = arguments[1];
        this.add(obj, allowRepeated);
        return true;
      }
    } else if (arguments.length === 3) {
      if (typeof arguments[2] === "boolean" && (arguments[0] instanceof Array && typeof arguments[1] === "boolean")) {
        const coord = arguments[0], allowRepeated = arguments[1], direction = arguments[2];
        if (direction)
          for (let i = 0; i < coord.length; i++)
            this.add(coord[i], allowRepeated);
        else
          for (let i = coord.length - 1; i >= 0; i--)
            this.add(coord[i], allowRepeated);
        return true;
      } else if (typeof arguments[2] === "boolean" && (Number.isInteger(arguments[0]) && arguments[1] instanceof Coordinate)) {
        const i = arguments[0], coord = arguments[1], allowRepeated = arguments[2];
        if (!allowRepeated) {
          const size = this.size();
          if (size > 0) {
            if (i > 0) {
              const prev = this.get(i - 1);
              if (prev.equals2D(coord)) return null;
            }
            if (i < size) {
              const next = this.get(i);
              if (next.equals2D(coord)) return null;
            }
          }
        }
        super.add.call(this, i, coord);
      }
    } else if (arguments.length === 4) {
      const coord = arguments[0], allowRepeated = arguments[1], start = arguments[2], end = arguments[3];
      let inc = 1;
      if (start > end) inc = -1;
      for (let i = start; i !== end; i += inc)
        this.add(coord[i], allowRepeated);
      return true;
    }
  }
  closeRing() {
    if (this.size() > 0) {
      const duplicate = this.get(0).copy();
      this.add(duplicate, false);
    }
  }
};
CoordinateList.coordArrayType = new Array(0).fill(null);

// node_modules/jsts/org/locationtech/jts/math/MathUtil.js
var MathUtil = class _MathUtil {
  static log10(x) {
    const ln = Math.log(x);
    if (Double.isInfinite(ln)) return ln;
    if (Double.isNaN(ln)) return ln;
    return ln / _MathUtil.LOG_10;
  }
  static min(v1, v2, v3, v4) {
    let min = v1;
    if (v2 < min) min = v2;
    if (v3 < min) min = v3;
    if (v4 < min) min = v4;
    return min;
  }
  static clamp() {
    if (typeof arguments[2] === "number" && (typeof arguments[0] === "number" && typeof arguments[1] === "number")) {
      const x = arguments[0], min = arguments[1], max = arguments[2];
      if (x < min) return min;
      if (x > max) return max;
      return x;
    } else if (Number.isInteger(arguments[2]) && (Number.isInteger(arguments[0]) && Number.isInteger(arguments[1]))) {
      const x = arguments[0], min = arguments[1], max = arguments[2];
      if (x < min) return min;
      if (x > max) return max;
      return x;
    }
  }
  static wrap(index, max) {
    if (index < 0)
      return max - -index % max;
    return index % max;
  }
  static max() {
    if (arguments.length === 3) {
      const v1 = arguments[0], v2 = arguments[1], v3 = arguments[2];
      let max = v1;
      if (v2 > max) max = v2;
      if (v3 > max) max = v3;
      return max;
    } else if (arguments.length === 4) {
      const v1 = arguments[0], v2 = arguments[1], v3 = arguments[2], v4 = arguments[3];
      let max = v1;
      if (v2 > max) max = v2;
      if (v3 > max) max = v3;
      if (v4 > max) max = v4;
      return max;
    }
  }
  static average(x1, x2) {
    return (x1 + x2) / 2;
  }
};
MathUtil.LOG_10 = Math.log(10);

// node_modules/jsts/java/lang/System.js
var System = class {
  static arraycopy(src, srcPos, dest, destPos, len) {
    let c = 0;
    for (let i = srcPos; i < srcPos + len; i++) {
      dest[destPos + c] = src[i];
      c++;
    }
  }
  static getProperty(name) {
    return {
      "line.separator": "\n"
    }[name];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/CoordinateArrays.js
var CoordinateArrays = class _CoordinateArrays {
  static isRing(pts) {
    if (pts.length < 4) return false;
    if (!pts[0].equals2D(pts[pts.length - 1])) return false;
    return true;
  }
  static ptNotInList(testPts, pts) {
    for (let i = 0; i < testPts.length; i++) {
      const testPt = testPts[i];
      if (_CoordinateArrays.indexOf(testPt, pts) < 0) return testPt;
    }
    return null;
  }
  static scroll(coordinates, firstCoordinate) {
    const i = _CoordinateArrays.indexOf(firstCoordinate, coordinates);
    if (i < 0) return null;
    const newCoordinates = new Array(coordinates.length).fill(null);
    System.arraycopy(coordinates, i, newCoordinates, 0, coordinates.length - i);
    System.arraycopy(coordinates, 0, newCoordinates, coordinates.length - i, i);
    System.arraycopy(newCoordinates, 0, coordinates, 0, coordinates.length);
  }
  static equals() {
    if (arguments.length === 2) {
      const coord1 = arguments[0], coord2 = arguments[1];
      if (coord1 === coord2) return true;
      if (coord1 === null || coord2 === null) return false;
      if (coord1.length !== coord2.length) return false;
      for (let i = 0; i < coord1.length; i++)
        if (!coord1[i].equals(coord2[i])) return false;
      return true;
    } else if (arguments.length === 3) {
      const coord1 = arguments[0], coord2 = arguments[1], coordinateComparator = arguments[2];
      if (coord1 === coord2) return true;
      if (coord1 === null || coord2 === null) return false;
      if (coord1.length !== coord2.length) return false;
      for (let i = 0; i < coord1.length; i++)
        if (coordinateComparator.compare(coord1[i], coord2[i]) !== 0) return false;
      return true;
    }
  }
  static intersection(coordinates, env) {
    const coordList = new CoordinateList();
    for (let i = 0; i < coordinates.length; i++)
      if (env.intersects(coordinates[i])) coordList.add(coordinates[i], true);
    return coordList.toCoordinateArray();
  }
  static measures(pts) {
    if (pts === null || pts.length === 0)
      return 0;
    let measures = 0;
    for (const coordinate of pts)
      measures = Math.max(measures, Coordinates.measures(coordinate));
    return measures;
  }
  static hasRepeatedPoints(coord) {
    for (let i = 1; i < coord.length; i++)
      if (coord[i - 1].equals(coord[i]))
        return true;
    return false;
  }
  static removeRepeatedPoints(coord) {
    if (!_CoordinateArrays.hasRepeatedPoints(coord)) return coord;
    const coordList = new CoordinateList(coord, false);
    return coordList.toCoordinateArray();
  }
  static reverse(coord) {
    const last = coord.length - 1;
    const mid = Math.trunc(last / 2);
    for (let i = 0; i <= mid; i++) {
      const tmp = coord[i];
      coord[i] = coord[last - i];
      coord[last - i] = tmp;
    }
  }
  static removeNull(coord) {
    let nonNull = 0;
    for (let i = 0; i < coord.length; i++)
      if (coord[i] !== null) nonNull++;
    const newCoord = new Array(nonNull).fill(null);
    if (nonNull === 0) return newCoord;
    let j = 0;
    for (let i = 0; i < coord.length; i++)
      if (coord[i] !== null) newCoord[j++] = coord[i];
    return newCoord;
  }
  static copyDeep() {
    if (arguments.length === 1) {
      const coordinates = arguments[0];
      const copy = new Array(coordinates.length).fill(null);
      for (let i = 0; i < coordinates.length; i++)
        copy[i] = coordinates[i].copy();
      return copy;
    } else if (arguments.length === 5) {
      const src = arguments[0], srcStart = arguments[1], dest = arguments[2], destStart = arguments[3], length = arguments[4];
      for (let i = 0; i < length; i++)
        dest[destStart + i] = src[srcStart + i].copy();
    }
  }
  static isEqualReversed(pts1, pts2) {
    for (let i = 0; i < pts1.length; i++) {
      const p1 = pts1[i];
      const p2 = pts2[pts1.length - i - 1];
      if (p1.compareTo(p2) !== 0) return false;
    }
    return true;
  }
  static envelope(coordinates) {
    const env = new Envelope();
    for (let i = 0; i < coordinates.length; i++)
      env.expandToInclude(coordinates[i]);
    return env;
  }
  static toCoordinateArray(coordList) {
    return coordList.toArray(_CoordinateArrays.coordArrayType);
  }
  static dimension(pts) {
    if (pts === null || pts.length === 0)
      return 3;
    let dimension = 0;
    for (const coordinate of pts)
      dimension = Math.max(dimension, Coordinates.dimension(coordinate));
    return dimension;
  }
  static atLeastNCoordinatesOrNothing(n, c) {
    return c.length >= n ? c : [];
  }
  static indexOf(coordinate, coordinates) {
    for (let i = 0; i < coordinates.length; i++)
      if (coordinate.equals(coordinates[i]))
        return i;
    return -1;
  }
  static increasingDirection(pts) {
    for (let i = 0; i < Math.trunc(pts.length / 2); i++) {
      const j = pts.length - 1 - i;
      const comp = pts[i].compareTo(pts[j]);
      if (comp !== 0) return comp;
    }
    return 1;
  }
  static compare(pts1, pts2) {
    let i = 0;
    while (i < pts1.length && i < pts2.length) {
      const compare = pts1[i].compareTo(pts2[i]);
      if (compare !== 0) return compare;
      i++;
    }
    if (i < pts2.length) return -1;
    if (i < pts1.length) return 1;
    return 0;
  }
  static minCoordinate(coordinates) {
    let minCoord = null;
    for (let i = 0; i < coordinates.length; i++)
      if (minCoord === null || minCoord.compareTo(coordinates[i]) > 0)
        minCoord = coordinates[i];
    return minCoord;
  }
  static extract(pts, start, end) {
    start = MathUtil.clamp(start, 0, pts.length);
    end = MathUtil.clamp(end, -1, pts.length);
    let npts = end - start + 1;
    if (end < 0) npts = 0;
    if (start >= pts.length) npts = 0;
    if (end < start) npts = 0;
    const extractPts = new Array(npts).fill(null);
    if (npts === 0) return extractPts;
    let iPts = 0;
    for (let i = start; i <= end; i++)
      extractPts[iPts++] = pts[i];
    return extractPts;
  }
};
var ForwardComparator = class {
  compare(o1, o2) {
    const pts1 = o1;
    const pts2 = o2;
    return CoordinateArrays.compare(pts1, pts2);
  }
  get interfaces_() {
    return [Comparator];
  }
};
var BidirectionalComparator = class {
  compare(o1, o2) {
    const pts1 = o1;
    const pts2 = o2;
    if (pts1.length < pts2.length) return -1;
    if (pts1.length > pts2.length) return 1;
    if (pts1.length === 0) return 0;
    const forwardComp = CoordinateArrays.compare(pts1, pts2);
    const isEqualRev = CoordinateArrays.isEqualReversed(pts1, pts2);
    if (isEqualRev) return 0;
    return forwardComp;
  }
  OLDcompare(o1, o2) {
    const pts1 = o1;
    const pts2 = o2;
    if (pts1.length < pts2.length) return -1;
    if (pts1.length > pts2.length) return 1;
    if (pts1.length === 0) return 0;
    const dir1 = CoordinateArrays.increasingDirection(pts1);
    const dir2 = CoordinateArrays.increasingDirection(pts2);
    let i1 = dir1 > 0 ? 0 : pts1.length - 1;
    let i2 = dir2 > 0 ? 0 : pts1.length - 1;
    for (let i = 0; i < pts1.length; i++) {
      const comparePt = pts1[i1].compareTo(pts2[i2]);
      if (comparePt !== 0) return comparePt;
      i1 += dir1;
      i2 += dir2;
    }
    return 0;
  }
  get interfaces_() {
    return [Comparator];
  }
};
CoordinateArrays.ForwardComparator = ForwardComparator;
CoordinateArrays.BidirectionalComparator = BidirectionalComparator;
CoordinateArrays.coordArrayType = new Array(0).fill(null);

// node_modules/jsts/java/lang/StringBuilder.js
var StringBuilder = class {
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

// node_modules/jsts/org/locationtech/jts/geom/impl/CoordinateArraySequence.js
var CoordinateArraySequence = class _CoordinateArraySequence {
  constructor() {
    _CoordinateArraySequence.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._dimension = 3;
    this._measures = 0;
    this._coordinates = null;
    if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const coordinates = arguments[0];
        _CoordinateArraySequence.constructor_.call(this, coordinates, CoordinateArrays.dimension(coordinates), CoordinateArrays.measures(coordinates));
      } else if (Number.isInteger(arguments[0])) {
        const size = arguments[0];
        this._coordinates = new Array(size).fill(null);
        for (let i = 0; i < size; i++)
          this._coordinates[i] = new Coordinate();
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordSeq = arguments[0];
        if (coordSeq === null) {
          this._coordinates = new Array(0).fill(null);
          return null;
        }
        this._dimension = coordSeq.getDimension();
        this._measures = coordSeq.getMeasures();
        this._coordinates = new Array(coordSeq.size()).fill(null);
        for (let i = 0; i < this._coordinates.length; i++)
          this._coordinates[i] = coordSeq.getCoordinateCopy(i);
      }
    } else if (arguments.length === 2) {
      if (arguments[0] instanceof Array && Number.isInteger(arguments[1])) {
        const coordinates = arguments[0], dimension = arguments[1];
        _CoordinateArraySequence.constructor_.call(this, coordinates, dimension, CoordinateArrays.measures(coordinates));
      } else if (Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
        const size = arguments[0], dimension = arguments[1];
        this._coordinates = new Array(size).fill(null);
        this._dimension = dimension;
        for (let i = 0; i < size; i++)
          this._coordinates[i] = Coordinates.create(dimension);
      }
    } else if (arguments.length === 3) {
      if (Number.isInteger(arguments[2]) && (arguments[0] instanceof Array && Number.isInteger(arguments[1]))) {
        const coordinates = arguments[0], dimension = arguments[1], measures = arguments[2];
        this._dimension = dimension;
        this._measures = measures;
        if (coordinates === null)
          this._coordinates = new Array(0).fill(null);
        else
          this._coordinates = coordinates;
      } else if (Number.isInteger(arguments[2]) && (Number.isInteger(arguments[0]) && Number.isInteger(arguments[1]))) {
        const size = arguments[0], dimension = arguments[1], measures = arguments[2];
        this._coordinates = new Array(size).fill(null);
        this._dimension = dimension;
        this._measures = measures;
        for (let i = 0; i < size; i++)
          this._coordinates[i] = this.createCoordinate();
      }
    }
  }
  getM(index) {
    if (this.hasM())
      return this._coordinates[index].getM();
    else
      return Double.NaN;
  }
  setOrdinate(index, ordinateIndex, value) {
    switch (ordinateIndex) {
      case CoordinateSequence.X:
        this._coordinates[index].x = value;
        break;
      case CoordinateSequence.Y:
        this._coordinates[index].y = value;
        break;
      default:
        this._coordinates[index].setOrdinate(ordinateIndex, value);
    }
  }
  getZ(index) {
    if (this.hasZ())
      return this._coordinates[index].getZ();
    else
      return Double.NaN;
  }
  size() {
    return this._coordinates.length;
  }
  getOrdinate(index, ordinateIndex) {
    switch (ordinateIndex) {
      case CoordinateSequence.X:
        return this._coordinates[index].x;
      case CoordinateSequence.Y:
        return this._coordinates[index].y;
      default:
        return this._coordinates[index].getOrdinate(ordinateIndex);
    }
  }
  getCoordinate() {
    if (arguments.length === 1) {
      const i = arguments[0];
      return this._coordinates[i];
    } else if (arguments.length === 2) {
      const index = arguments[0], coord = arguments[1];
      coord.setCoordinate(this._coordinates[index]);
    }
  }
  getCoordinateCopy(i) {
    const copy = this.createCoordinate();
    copy.setCoordinate(this._coordinates[i]);
    return copy;
  }
  createCoordinate() {
    return Coordinates.create(this.getDimension(), this.getMeasures());
  }
  getDimension() {
    return this._dimension;
  }
  getX(index) {
    return this._coordinates[index].x;
  }
  getMeasures() {
    return this._measures;
  }
  expandEnvelope(env) {
    for (let i = 0; i < this._coordinates.length; i++)
      env.expandToInclude(this._coordinates[i]);
    return env;
  }
  copy() {
    const cloneCoordinates = new Array(this.size()).fill(null);
    for (let i = 0; i < this._coordinates.length; i++) {
      const duplicate = this.createCoordinate();
      duplicate.setCoordinate(this._coordinates[i]);
      cloneCoordinates[i] = duplicate;
    }
    return new _CoordinateArraySequence(cloneCoordinates, this._dimension, this._measures);
  }
  toString() {
    if (this._coordinates.length > 0) {
      const strBuilder = new StringBuilder(17 * this._coordinates.length);
      strBuilder.append("(");
      strBuilder.append(this._coordinates[0]);
      for (let i = 1; i < this._coordinates.length; i++) {
        strBuilder.append(", ");
        strBuilder.append(this._coordinates[i]);
      }
      strBuilder.append(")");
      return strBuilder.toString();
    } else {
      return "()";
    }
  }
  getY(index) {
    return this._coordinates[index].y;
  }
  toCoordinateArray() {
    return this._coordinates;
  }
  get interfaces_() {
    return [CoordinateSequence, Serializable];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/impl/CoordinateArraySequenceFactory.js
var CoordinateArraySequenceFactory = class _CoordinateArraySequenceFactory {
  static instance() {
    return _CoordinateArraySequenceFactory.instanceObject;
  }
  readResolve() {
    return _CoordinateArraySequenceFactory.instance();
  }
  create() {
    if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const coordinates = arguments[0];
        return new CoordinateArraySequence(coordinates);
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordSeq = arguments[0];
        return new CoordinateArraySequence(coordSeq);
      }
    } else if (arguments.length === 2) {
      let size = arguments[0], dimension = arguments[1];
      if (dimension > 3) dimension = 3;
      if (dimension < 2) dimension = 2;
      return new CoordinateArraySequence(size, dimension);
    } else if (arguments.length === 3) {
      let size = arguments[0], dimension = arguments[1], measures = arguments[2];
      let spatial = dimension - measures;
      if (measures > 1)
        measures = 1;
      if (spatial > 3)
        spatial = 3;
      if (spatial < 2) spatial = 2;
      return new CoordinateArraySequence(size, spatial + measures, measures);
    }
  }
  get interfaces_() {
    return [CoordinateSequenceFactory, Serializable];
  }
};
CoordinateArraySequenceFactory.instanceObject = new CoordinateArraySequenceFactory();

// node_modules/jsts/java/util/Map.js
var Map2 = class {
  /**
     * Returns the value to which the specified key is mapped, or null if this map
     * contains no mapping for the key.
     * @param {Object} key
     * @return {Object}
     */
  get() {
  }
  /**
     * Associates the specified value with the specified key in this map (optional
     * operation).
     * @param {Object} key
     * @param {Object} value
     * @return {Object}
     */
  put() {
  }
  /**
     * Returns the number of key-value mappings in this map.
     * @return {number}
     */
  size() {
  }
  /**
     * Returns a Collection view of the values contained in this map.
     * @return {javascript.util.Collection}
     */
  values() {
  }
  /**
     * Returns a {@link Set} view of the mappings contained in this map.
     * The set is backed by the map, so changes to the map are
     * reflected in the set, and vice-versa.  If the map is modified
     * while an iteration over the set is in progress (except through
     * the iterator's own <tt>remove</tt> operation, or through the
     * <tt>setValue</tt> operation on a map entry returned by the
     * iterator) the results of the iteration are undefined.  The set
     * supports element removal, which removes the corresponding
     * mapping from the map, via the <tt>Iterator.remove</tt>,
     * <tt>Set.remove</tt>, <tt>removeAll</tt>, <tt>retainAll</tt> and
     * <tt>clear</tt> operations.  It does not support the
     * <tt>add</tt> or <tt>addAll</tt> operations.
     *
     * @return {Set} a set view of the mappings contained in this map
     */
  entrySet() {
  }
};

// node_modules/jsts/java/util/HashSet.js
var HashSet = class extends Set {
  constructor(o) {
    super();
    this.map = /* @__PURE__ */ new Map();
    if (o instanceof Collection)
      this.addAll(o);
  }
  contains(o) {
    const hashCode = o.hashCode ? o.hashCode() : o;
    if (this.map.has(hashCode))
      return true;
    return false;
  }
  add(o) {
    const hashCode = o.hashCode ? o.hashCode() : o;
    if (this.map.has(hashCode))
      return false;
    return !!this.map.set(hashCode, o);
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
    return this.map.size;
  }
  isEmpty() {
    return this.map.size === 0;
  }
  toArray() {
    return Array.from(this.map.values());
  }
  iterator() {
    return new Iterator(this.map);
  }
  [Symbol.iterator]() {
    return this.map;
  }
};
var Iterator = class {
  constructor(map) {
    this.iterator = map.values();
    const { done, value } = this.iterator.next();
    this.done = done;
    this.value = value;
  }
  next() {
    if (this.done)
      throw new NoSuchElementException();
    const current = this.value;
    const { done, value } = this.iterator.next();
    this.done = done;
    this.value = value;
    return current;
  }
  hasNext() {
    return !this.done;
  }
  remove() {
    throw new UnsupportedOperationException();
  }
};

// node_modules/jsts/java/util/HashMap.js
var HashMap = class extends Map2 {
  constructor() {
    super();
    this.map = /* @__PURE__ */ new Map();
  }
  get(key) {
    return this.map.get(key) || null;
  }
  put(key, value) {
    this.map.set(key, value);
    return value;
  }
  values() {
    const arrayList = new ArrayList();
    const it = this.map.values();
    let o = it.next();
    while (!o.done) {
      arrayList.add(o.value);
      o = it.next();
    }
    return arrayList;
  }
  entrySet() {
    const hashSet = new HashSet();
    this.map.entries().forEach((entry) => hashSet.add(entry));
    return hashSet;
  }
  size() {
    return this.map.size();
  }
};

// node_modules/jsts/org/locationtech/jts/geom/PrecisionModel.js
var PrecisionModel = class _PrecisionModel {
  constructor() {
    _PrecisionModel.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._modelType = null;
    this._scale = null;
    if (arguments.length === 0)
      this._modelType = _PrecisionModel.FLOATING;
    else if (arguments.length === 1) {
      if (arguments[0] instanceof Type) {
        const modelType = arguments[0];
        this._modelType = modelType;
        if (modelType === _PrecisionModel.FIXED)
          this.setScale(1);
      } else if (typeof arguments[0] === "number") {
        const scale = arguments[0];
        this._modelType = _PrecisionModel.FIXED;
        this.setScale(scale);
      } else if (arguments[0] instanceof _PrecisionModel) {
        const pm = arguments[0];
        this._modelType = pm._modelType;
        this._scale = pm._scale;
      }
    }
  }
  static mostPrecise(pm1, pm2) {
    if (pm1.compareTo(pm2) >= 0) return pm1;
    return pm2;
  }
  equals(other) {
    if (!(other instanceof _PrecisionModel))
      return false;
    const otherPrecisionModel = other;
    return this._modelType === otherPrecisionModel._modelType && this._scale === otherPrecisionModel._scale;
  }
  compareTo(o) {
    const other = o;
    const sigDigits = this.getMaximumSignificantDigits();
    const otherSigDigits = other.getMaximumSignificantDigits();
    return Integer.compare(sigDigits, otherSigDigits);
  }
  getScale() {
    return this._scale;
  }
  isFloating() {
    return this._modelType === _PrecisionModel.FLOATING || this._modelType === _PrecisionModel.FLOATING_SINGLE;
  }
  getType() {
    return this._modelType;
  }
  toString() {
    let description = "UNKNOWN";
    if (this._modelType === _PrecisionModel.FLOATING)
      description = "Floating";
    else if (this._modelType === _PrecisionModel.FLOATING_SINGLE)
      description = "Floating-Single";
    else if (this._modelType === _PrecisionModel.FIXED)
      description = "Fixed (Scale=" + this.getScale() + ")";
    return description;
  }
  makePrecise() {
    if (typeof arguments[0] === "number") {
      const val = arguments[0];
      if (Double.isNaN(val)) return val;
      if (this._modelType === _PrecisionModel.FLOATING_SINGLE) {
        const floatSingleVal = val;
        return floatSingleVal;
      }
      if (this._modelType === _PrecisionModel.FIXED)
        return Math.round(val * this._scale) / this._scale;
      return val;
    } else if (arguments[0] instanceof Coordinate) {
      const coord = arguments[0];
      if (this._modelType === _PrecisionModel.FLOATING) return null;
      coord.x = this.makePrecise(coord.x);
      coord.y = this.makePrecise(coord.y);
    }
  }
  getMaximumSignificantDigits() {
    let maxSigDigits = 16;
    if (this._modelType === _PrecisionModel.FLOATING)
      maxSigDigits = 16;
    else if (this._modelType === _PrecisionModel.FLOATING_SINGLE)
      maxSigDigits = 6;
    else if (this._modelType === _PrecisionModel.FIXED)
      maxSigDigits = 1 + Math.trunc(Math.ceil(Math.log(this.getScale()) / Math.log(10)));
    return maxSigDigits;
  }
  setScale(scale) {
    this._scale = Math.abs(scale);
  }
  get interfaces_() {
    return [Serializable, Comparable];
  }
};
var Type = class _Type {
  constructor() {
    _Type.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._name = null;
    const name = arguments[0];
    this._name = name;
    _Type.nameToTypeMap.put(name, this);
  }
  readResolve() {
    return _Type.nameToTypeMap.get(this._name);
  }
  toString() {
    return this._name;
  }
  get interfaces_() {
    return [Serializable];
  }
};
Type.nameToTypeMap = new HashMap();
PrecisionModel.Type = Type;
PrecisionModel.FIXED = new Type("FIXED");
PrecisionModel.FLOATING = new Type("FLOATING");
PrecisionModel.FLOATING_SINGLE = new Type("FLOATING SINGLE");
PrecisionModel.maximumPreciseValue = 9007199254740992;

// node_modules/jsts/org/locationtech/jts/geom/MultiLineString.js
var MultiLineString = class _MultiLineString extends GeometryCollection {
  constructor() {
    super();
    _MultiLineString.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const lineStrings = arguments[0], factory = arguments[1];
    GeometryCollection.constructor_.call(this, lineStrings, factory);
  }
  copyInternal() {
    const lineStrings = new Array(this._geometries.length).fill(null);
    for (let i = 0; i < lineStrings.length; i++)
      lineStrings[i] = this._geometries[i].copy();
    return new _MultiLineString(lineStrings, this._factory);
  }
  equalsExact() {
    if (arguments.length === 2 && (typeof arguments[1] === "number" && arguments[0] instanceof Geometry)) {
      const other = arguments[0], tolerance = arguments[1];
      if (!this.isEquivalentClass(other))
        return false;
      return super.equalsExact.call(this, other, tolerance);
    } else {
      return super.equalsExact.apply(this, arguments);
    }
  }
  getBoundaryDimension() {
    if (this.isClosed())
      return Dimension.FALSE;
    return 0;
  }
  isClosed() {
    if (this.isEmpty())
      return false;
    for (let i = 0; i < this._geometries.length; i++)
      if (!this._geometries[i].isClosed())
        return false;
    return true;
  }
  getTypeCode() {
    return Geometry.TYPECODE_MULTILINESTRING;
  }
  getDimension() {
    return 1;
  }
  getBoundary() {
    throw new UnsupportedOperationException();
  }
  getGeometryType() {
    return Geometry.TYPENAME_MULTILINESTRING;
  }
  get interfaces_() {
    return [Lineal];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/GeometryFactory.js
var GeometryFactory = class _GeometryFactory {
  constructor() {
    _GeometryFactory.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._precisionModel = null;
    this._coordinateSequenceFactory = null;
    this._SRID = null;
    if (arguments.length === 0) {
      _GeometryFactory.constructor_.call(this, new PrecisionModel(), 0);
    } else if (arguments.length === 1) {
      if (hasInterface_default(arguments[0], CoordinateSequenceFactory)) {
        const coordinateSequenceFactory = arguments[0];
        _GeometryFactory.constructor_.call(this, new PrecisionModel(), 0, coordinateSequenceFactory);
      } else if (arguments[0] instanceof PrecisionModel) {
        const precisionModel = arguments[0];
        _GeometryFactory.constructor_.call(this, precisionModel, 0, _GeometryFactory.getDefaultCoordinateSequenceFactory());
      }
    } else if (arguments.length === 2) {
      const precisionModel = arguments[0], SRID = arguments[1];
      _GeometryFactory.constructor_.call(this, precisionModel, SRID, _GeometryFactory.getDefaultCoordinateSequenceFactory());
    } else if (arguments.length === 3) {
      const precisionModel = arguments[0], SRID = arguments[1], coordinateSequenceFactory = arguments[2];
      this._precisionModel = precisionModel;
      this._coordinateSequenceFactory = coordinateSequenceFactory;
      this._SRID = SRID;
    }
  }
  static toMultiPolygonArray(multiPolygons) {
    const multiPolygonArray = new Array(multiPolygons.size()).fill(null);
    return multiPolygons.toArray(multiPolygonArray);
  }
  static toGeometryArray(geometries) {
    if (geometries === null) return null;
    const geometryArray = new Array(geometries.size()).fill(null);
    return geometries.toArray(geometryArray);
  }
  static getDefaultCoordinateSequenceFactory() {
    return CoordinateArraySequenceFactory.instance();
  }
  static toMultiLineStringArray(multiLineStrings) {
    const multiLineStringArray = new Array(multiLineStrings.size()).fill(null);
    return multiLineStrings.toArray(multiLineStringArray);
  }
  static toLineStringArray(lineStrings) {
    const lineStringArray = new Array(lineStrings.size()).fill(null);
    return lineStrings.toArray(lineStringArray);
  }
  static toMultiPointArray(multiPoints) {
    const multiPointArray = new Array(multiPoints.size()).fill(null);
    return multiPoints.toArray(multiPointArray);
  }
  static toLinearRingArray(linearRings) {
    const linearRingArray = new Array(linearRings.size()).fill(null);
    return linearRings.toArray(linearRingArray);
  }
  static toPointArray(points) {
    const pointArray = new Array(points.size()).fill(null);
    return points.toArray(pointArray);
  }
  static toPolygonArray(polygons) {
    const polygonArray = new Array(polygons.size()).fill(null);
    return polygons.toArray(polygonArray);
  }
  static createPointFromInternalCoord(coord, exemplar) {
    exemplar.getPrecisionModel().makePrecise(coord);
    return exemplar.getFactory().createPoint(coord);
  }
  createEmpty(dimension) {
    switch (dimension) {
      case -1:
        return this.createGeometryCollection();
      case 0:
        return this.createPoint();
      case 1:
        return this.createLineString();
      case 2:
        return this.createPolygon();
      default:
        throw new IllegalArgumentException("Invalid dimension: " + dimension);
    }
  }
  toGeometry(envelope) {
    if (envelope.isNull())
      return this.createPoint();
    if (envelope.getMinX() === envelope.getMaxX() && envelope.getMinY() === envelope.getMaxY())
      return this.createPoint(new Coordinate(envelope.getMinX(), envelope.getMinY()));
    if (envelope.getMinX() === envelope.getMaxX() || envelope.getMinY() === envelope.getMaxY())
      return this.createLineString([new Coordinate(envelope.getMinX(), envelope.getMinY()), new Coordinate(envelope.getMaxX(), envelope.getMaxY())]);
    return this.createPolygon(this.createLinearRing([new Coordinate(envelope.getMinX(), envelope.getMinY()), new Coordinate(envelope.getMinX(), envelope.getMaxY()), new Coordinate(envelope.getMaxX(), envelope.getMaxY()), new Coordinate(envelope.getMaxX(), envelope.getMinY()), new Coordinate(envelope.getMinX(), envelope.getMinY())]), null);
  }
  createLineString() {
    if (arguments.length === 0)
      return this.createLineString(this.getCoordinateSequenceFactory().create([]));
    else if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const coordinates = arguments[0];
        return this.createLineString(coordinates !== null ? this.getCoordinateSequenceFactory().create(coordinates) : null);
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordinates = arguments[0];
        return new LineString(coordinates, this);
      }
    }
  }
  createMultiLineString() {
    if (arguments.length === 0) {
      return new MultiLineString(null, this);
    } else if (arguments.length === 1) {
      const lineStrings = arguments[0];
      return new MultiLineString(lineStrings, this);
    }
  }
  buildGeometry(geomList) {
    let geomType = null;
    let isHeterogeneous = false;
    let hasGeometryCollection = false;
    for (let i = geomList.iterator(); i.hasNext(); ) {
      const geom = i.next();
      const partType = geom.getTypeCode();
      if (geomType === null)
        geomType = partType;
      if (partType !== geomType)
        isHeterogeneous = true;
      if (geom instanceof GeometryCollection) hasGeometryCollection = true;
    }
    if (geomType === null)
      return this.createGeometryCollection();
    if (isHeterogeneous || hasGeometryCollection)
      return this.createGeometryCollection(_GeometryFactory.toGeometryArray(geomList));
    const geom0 = geomList.iterator().next();
    const isCollection = geomList.size() > 1;
    if (isCollection) {
      if (geom0 instanceof Polygon)
        return this.createMultiPolygon(_GeometryFactory.toPolygonArray(geomList));
      else if (geom0 instanceof LineString)
        return this.createMultiLineString(_GeometryFactory.toLineStringArray(geomList));
      else if (geom0 instanceof Point)
        return this.createMultiPoint(_GeometryFactory.toPointArray(geomList));
      Assert.shouldNeverReachHere("Unhandled geometry type: " + geom0.getGeometryType());
    }
    return geom0;
  }
  createMultiPointFromCoords(coordinates) {
    return this.createMultiPoint(coordinates !== null ? this.getCoordinateSequenceFactory().create(coordinates) : null);
  }
  createPoint() {
    if (arguments.length === 0)
      return this.createPoint(this.getCoordinateSequenceFactory().create([]));
    else if (arguments.length === 1) {
      if (arguments[0] instanceof Coordinate) {
        const coordinate = arguments[0];
        return this.createPoint(coordinate !== null ? this.getCoordinateSequenceFactory().create([coordinate]) : null);
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordinates = arguments[0];
        return new Point(coordinates, this);
      }
    }
  }
  getCoordinateSequenceFactory() {
    return this._coordinateSequenceFactory;
  }
  createPolygon() {
    if (arguments.length === 0) {
      return this.createPolygon(null, null);
    } else if (arguments.length === 1) {
      if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const shell = arguments[0];
        return this.createPolygon(this.createLinearRing(shell));
      } else if (arguments[0] instanceof Array) {
        const shell = arguments[0];
        return this.createPolygon(this.createLinearRing(shell));
      } else if (arguments[0] instanceof LinearRing) {
        const shell = arguments[0];
        return this.createPolygon(shell, null);
      }
    } else if (arguments.length === 2) {
      const shell = arguments[0], holes = arguments[1];
      return new Polygon(shell, holes, this);
    }
  }
  getSRID() {
    return this._SRID;
  }
  createGeometryCollection() {
    if (arguments.length === 0) {
      return new GeometryCollection(null, this);
    } else if (arguments.length === 1) {
      const geometries = arguments[0];
      return new GeometryCollection(geometries, this);
    }
  }
  getPrecisionModel() {
    return this._precisionModel;
  }
  createLinearRing() {
    if (arguments.length === 0)
      return this.createLinearRing(this.getCoordinateSequenceFactory().create([]));
    else if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const coordinates = arguments[0];
        return this.createLinearRing(coordinates !== null ? this.getCoordinateSequenceFactory().create(coordinates) : null);
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordinates = arguments[0];
        return new LinearRing(coordinates, this);
      }
    }
  }
  createMultiPolygon() {
    if (arguments.length === 0) {
      return new MultiPolygon(null, this);
    } else if (arguments.length === 1) {
      const polygons = arguments[0];
      return new MultiPolygon(polygons, this);
    }
  }
  createMultiPoint() {
    if (arguments.length === 0)
      return new MultiPoint(null, this);
    else if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const point = arguments[0];
        return new MultiPoint(point, this);
      } else if (hasInterface_default(arguments[0], CoordinateSequence)) {
        const coordinates = arguments[0];
        if (coordinates === null)
          return this.createMultiPoint(new Array(0).fill(null));
        const points = new Array(coordinates.size()).fill(null);
        for (let i = 0; i < coordinates.size(); i++) {
          const ptSeq = this.getCoordinateSequenceFactory().create(1, coordinates.getDimension(), coordinates.getMeasures());
          CoordinateSequences.copy(coordinates, i, ptSeq, 0, 1);
          points[i] = this.createPoint(ptSeq);
        }
        return this.createMultiPoint(points);
      }
    }
  }
  get interfaces_() {
    return [Serializable];
  }
};

export {
  System,
  MathUtil,
  MultiPoint,
  LinearRing,
  CoordinateArrays,
  StringBuilder,
  MultiPolygon,
  Map2 as Map,
  HashSet,
  HashMap,
  MultiLineString,
  GeometryFactory
};
//# sourceMappingURL=chunk-HG5EIJSE.js.map
