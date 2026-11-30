import {
  Distance,
  GeometryCollectionIterator,
  Intersection,
  PointLocation,
  RobustLineIntersector
} from "./chunk-NZRDVBUJ.js";
import {
  Location
} from "./chunk-5GH5T5VT.js";
import {
  LinearRing,
  MultiLineString,
  MultiPolygon
} from "./chunk-3OD4OP54.js";
import {
  LineString,
  Point
} from "./chunk-IWW7W2AO.js";
import {
  ArrayList,
  Arrays,
  Collection,
  Geometry,
  GeometryCollection,
  GeometryComponentFilter,
  Orientation,
  Polygon,
  hasInterface_default
} from "./chunk-4JO4XIGG.js";
import {
  Comparable,
  Coordinate,
  Double,
  Serializable
} from "./chunk-WJ4AVHJF.js";
import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/org/locationtech/jts/algorithm/BoundaryNodeRule.js
var BoundaryNodeRule = class {
  isInBoundary(boundaryCount) {
  }
};
var Mod2BoundaryNodeRule = class {
  isInBoundary(boundaryCount) {
    return boundaryCount % 2 === 1;
  }
  get interfaces_() {
    return [BoundaryNodeRule];
  }
};
var EndPointBoundaryNodeRule = class {
  isInBoundary(boundaryCount) {
    return boundaryCount > 0;
  }
  get interfaces_() {
    return [BoundaryNodeRule];
  }
};
var MultiValentEndPointBoundaryNodeRule = class {
  isInBoundary(boundaryCount) {
    return boundaryCount > 1;
  }
  get interfaces_() {
    return [BoundaryNodeRule];
  }
};
var MonoValentEndPointBoundaryNodeRule = class {
  isInBoundary(boundaryCount) {
    return boundaryCount === 1;
  }
  get interfaces_() {
    return [BoundaryNodeRule];
  }
};
BoundaryNodeRule.Mod2BoundaryNodeRule = Mod2BoundaryNodeRule;
BoundaryNodeRule.EndPointBoundaryNodeRule = EndPointBoundaryNodeRule;
BoundaryNodeRule.MultiValentEndPointBoundaryNodeRule = MultiValentEndPointBoundaryNodeRule;
BoundaryNodeRule.MonoValentEndPointBoundaryNodeRule = MonoValentEndPointBoundaryNodeRule;
BoundaryNodeRule.MOD2_BOUNDARY_RULE = new Mod2BoundaryNodeRule();
BoundaryNodeRule.ENDPOINT_BOUNDARY_RULE = new EndPointBoundaryNodeRule();
BoundaryNodeRule.MULTIVALENT_ENDPOINT_BOUNDARY_RULE = new MultiValentEndPointBoundaryNodeRule();
BoundaryNodeRule.MONOVALENT_ENDPOINT_BOUNDARY_RULE = new MonoValentEndPointBoundaryNodeRule();
BoundaryNodeRule.OGC_SFS_BOUNDARY_RULE = BoundaryNodeRule.MOD2_BOUNDARY_RULE;

// node_modules/jsts/org/locationtech/jts/algorithm/PointLocator.js
var PointLocator = class _PointLocator {
  constructor() {
    _PointLocator.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._boundaryRule = BoundaryNodeRule.OGC_SFS_BOUNDARY_RULE;
    this._isIn = null;
    this._numBoundaries = null;
    if (arguments.length === 0) {
    } else if (arguments.length === 1) {
      const boundaryRule = arguments[0];
      if (boundaryRule === null) throw new IllegalArgumentException("Rule must be non-null");
      this._boundaryRule = boundaryRule;
    }
  }
  locateInPolygonRing(p, ring) {
    if (!ring.getEnvelopeInternal().intersects(p)) return Location.EXTERIOR;
    return PointLocation.locateInRing(p, ring.getCoordinates());
  }
  intersects(p, geom) {
    return this.locate(p, geom) !== Location.EXTERIOR;
  }
  updateLocationInfo(loc) {
    if (loc === Location.INTERIOR) this._isIn = true;
    if (loc === Location.BOUNDARY) this._numBoundaries++;
  }
  computeLocation(p, geom) {
    if (geom instanceof Point)
      this.updateLocationInfo(this.locateOnPoint(p, geom));
    if (geom instanceof LineString) {
      this.updateLocationInfo(this.locateOnLineString(p, geom));
    } else if (geom instanceof Polygon) {
      this.updateLocationInfo(this.locateInPolygon(p, geom));
    } else if (geom instanceof MultiLineString) {
      const ml = geom;
      for (let i = 0; i < ml.getNumGeometries(); i++) {
        const l = ml.getGeometryN(i);
        this.updateLocationInfo(this.locateOnLineString(p, l));
      }
    } else if (geom instanceof MultiPolygon) {
      const mpoly = geom;
      for (let i = 0; i < mpoly.getNumGeometries(); i++) {
        const poly = mpoly.getGeometryN(i);
        this.updateLocationInfo(this.locateInPolygon(p, poly));
      }
    } else if (geom instanceof GeometryCollection) {
      const geomi = new GeometryCollectionIterator(geom);
      while (geomi.hasNext()) {
        const g2 = geomi.next();
        if (g2 !== geom) this.computeLocation(p, g2);
      }
    }
  }
  locateOnPoint(p, pt) {
    const ptCoord = pt.getCoordinate();
    if (ptCoord.equals2D(p)) return Location.INTERIOR;
    return Location.EXTERIOR;
  }
  locateOnLineString(p, l) {
    if (!l.getEnvelopeInternal().intersects(p)) return Location.EXTERIOR;
    const seq = l.getCoordinateSequence();
    if (!l.isClosed()) {
      if (p.equals(seq.getCoordinate(0)) || p.equals(seq.getCoordinate(seq.size() - 1)))
        return Location.BOUNDARY;
    }
    if (PointLocation.isOnLine(p, seq))
      return Location.INTERIOR;
    return Location.EXTERIOR;
  }
  locateInPolygon(p, poly) {
    if (poly.isEmpty()) return Location.EXTERIOR;
    const shell = poly.getExteriorRing();
    const shellLoc = this.locateInPolygonRing(p, shell);
    if (shellLoc === Location.EXTERIOR) return Location.EXTERIOR;
    if (shellLoc === Location.BOUNDARY) return Location.BOUNDARY;
    for (let i = 0; i < poly.getNumInteriorRing(); i++) {
      const hole = poly.getInteriorRingN(i);
      const holeLoc = this.locateInPolygonRing(p, hole);
      if (holeLoc === Location.INTERIOR) return Location.EXTERIOR;
      if (holeLoc === Location.BOUNDARY) return Location.BOUNDARY;
    }
    return Location.INTERIOR;
  }
  locate(p, geom) {
    if (geom.isEmpty()) return Location.EXTERIOR;
    if (geom instanceof LineString)
      return this.locateOnLineString(p, geom);
    else if (geom instanceof Polygon)
      return this.locateInPolygon(p, geom);
    this._isIn = false;
    this._numBoundaries = 0;
    this.computeLocation(p, geom);
    if (this._boundaryRule.isInBoundary(this._numBoundaries)) return Location.BOUNDARY;
    if (this._numBoundaries > 0 || this._isIn) return Location.INTERIOR;
    return Location.EXTERIOR;
  }
};

// node_modules/jsts/org/locationtech/jts/geom/LineSegment.js
var LineSegment = class _LineSegment {
  constructor() {
    _LineSegment.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.p0 = null;
    this.p1 = null;
    if (arguments.length === 0) {
      _LineSegment.constructor_.call(this, new Coordinate(), new Coordinate());
    } else if (arguments.length === 1) {
      const ls = arguments[0];
      _LineSegment.constructor_.call(this, ls.p0, ls.p1);
    } else if (arguments.length === 2) {
      const p0 = arguments[0], p1 = arguments[1];
      this.p0 = p0;
      this.p1 = p1;
    } else if (arguments.length === 4) {
      const x0 = arguments[0], y0 = arguments[1], x1 = arguments[2], y1 = arguments[3];
      _LineSegment.constructor_.call(this, new Coordinate(x0, y0), new Coordinate(x1, y1));
    }
  }
  static midPoint(p0, p1) {
    return new Coordinate((p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
  }
  minX() {
    return Math.min(this.p0.x, this.p1.x);
  }
  orientationIndex() {
    if (arguments[0] instanceof _LineSegment) {
      const seg = arguments[0];
      const orient0 = Orientation.index(this.p0, this.p1, seg.p0);
      const orient1 = Orientation.index(this.p0, this.p1, seg.p1);
      if (orient0 >= 0 && orient1 >= 0) return Math.max(orient0, orient1);
      if (orient0 <= 0 && orient1 <= 0) return Math.max(orient0, orient1);
      return 0;
    } else if (arguments[0] instanceof Coordinate) {
      const p = arguments[0];
      return Orientation.index(this.p0, this.p1, p);
    }
  }
  toGeometry(geomFactory) {
    return geomFactory.createLineString([this.p0, this.p1]);
  }
  isVertical() {
    return this.p0.x === this.p1.x;
  }
  equals(o) {
    if (!(o instanceof _LineSegment))
      return false;
    const other = o;
    return this.p0.equals(other.p0) && this.p1.equals(other.p1);
  }
  intersection(line) {
    const li = new RobustLineIntersector();
    li.computeIntersection(this.p0, this.p1, line.p0, line.p1);
    if (li.hasIntersection()) return li.getIntersection(0);
    return null;
  }
  project() {
    if (arguments[0] instanceof Coordinate) {
      const p = arguments[0];
      if (p.equals(this.p0) || p.equals(this.p1)) return new Coordinate(p);
      const r = this.projectionFactor(p);
      const coord = new Coordinate();
      coord.x = this.p0.x + r * (this.p1.x - this.p0.x);
      coord.y = this.p0.y + r * (this.p1.y - this.p0.y);
      return coord;
    } else if (arguments[0] instanceof _LineSegment) {
      const seg = arguments[0];
      const pf0 = this.projectionFactor(seg.p0);
      const pf1 = this.projectionFactor(seg.p1);
      if (pf0 >= 1 && pf1 >= 1) return null;
      if (pf0 <= 0 && pf1 <= 0) return null;
      let newp0 = this.project(seg.p0);
      if (pf0 < 0) newp0 = this.p0;
      if (pf0 > 1) newp0 = this.p1;
      let newp1 = this.project(seg.p1);
      if (pf1 < 0) newp1 = this.p0;
      if (pf1 > 1) newp1 = this.p1;
      return new _LineSegment(newp0, newp1);
    }
  }
  normalize() {
    if (this.p1.compareTo(this.p0) < 0) this.reverse();
  }
  angle() {
    return Math.atan2(this.p1.y - this.p0.y, this.p1.x - this.p0.x);
  }
  getCoordinate(i) {
    if (i === 0) return this.p0;
    return this.p1;
  }
  distancePerpendicular(p) {
    return Distance.pointToLinePerpendicular(p, this.p0, this.p1);
  }
  minY() {
    return Math.min(this.p0.y, this.p1.y);
  }
  midPoint() {
    return _LineSegment.midPoint(this.p0, this.p1);
  }
  projectionFactor(p) {
    if (p.equals(this.p0)) return 0;
    if (p.equals(this.p1)) return 1;
    const dx = this.p1.x - this.p0.x;
    const dy = this.p1.y - this.p0.y;
    const len = dx * dx + dy * dy;
    if (len <= 0) return Double.NaN;
    const r = ((p.x - this.p0.x) * dx + (p.y - this.p0.y) * dy) / len;
    return r;
  }
  closestPoints(line) {
    const intPt = this.intersection(line);
    if (intPt !== null)
      return [intPt, intPt];
    const closestPt = new Array(2).fill(null);
    let minDistance = Double.MAX_VALUE;
    let dist = null;
    const close00 = this.closestPoint(line.p0);
    minDistance = close00.distance(line.p0);
    closestPt[0] = close00;
    closestPt[1] = line.p0;
    const close01 = this.closestPoint(line.p1);
    dist = close01.distance(line.p1);
    if (dist < minDistance) {
      minDistance = dist;
      closestPt[0] = close01;
      closestPt[1] = line.p1;
    }
    const close10 = line.closestPoint(this.p0);
    dist = close10.distance(this.p0);
    if (dist < minDistance) {
      minDistance = dist;
      closestPt[0] = this.p0;
      closestPt[1] = close10;
    }
    const close11 = line.closestPoint(this.p1);
    dist = close11.distance(this.p1);
    if (dist < minDistance) {
      minDistance = dist;
      closestPt[0] = this.p1;
      closestPt[1] = close11;
    }
    return closestPt;
  }
  closestPoint(p) {
    const factor = this.projectionFactor(p);
    if (factor > 0 && factor < 1)
      return this.project(p);
    const dist0 = this.p0.distance(p);
    const dist1 = this.p1.distance(p);
    if (dist0 < dist1) return this.p0;
    return this.p1;
  }
  maxX() {
    return Math.max(this.p0.x, this.p1.x);
  }
  getLength() {
    return this.p0.distance(this.p1);
  }
  compareTo(o) {
    const other = o;
    const comp0 = this.p0.compareTo(other.p0);
    if (comp0 !== 0) return comp0;
    return this.p1.compareTo(other.p1);
  }
  reverse() {
    const temp = this.p0;
    this.p0 = this.p1;
    this.p1 = temp;
  }
  equalsTopo(other) {
    return this.p0.equals(other.p0) && this.p1.equals(other.p1) || this.p0.equals(other.p1) && this.p1.equals(other.p0);
  }
  lineIntersection(line) {
    const intPt = Intersection.intersection(this.p0, this.p1, line.p0, line.p1);
    return intPt;
  }
  maxY() {
    return Math.max(this.p0.y, this.p1.y);
  }
  pointAlongOffset(segmentLengthFraction, offsetDistance) {
    const segx = this.p0.x + segmentLengthFraction * (this.p1.x - this.p0.x);
    const segy = this.p0.y + segmentLengthFraction * (this.p1.y - this.p0.y);
    const dx = this.p1.x - this.p0.x;
    const dy = this.p1.y - this.p0.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    let ux = 0;
    let uy = 0;
    if (offsetDistance !== 0) {
      if (len <= 0) throw new IllegalStateException("Cannot compute offset from zero-length line segment");
      ux = offsetDistance * dx / len;
      uy = offsetDistance * dy / len;
    }
    const offsetx = segx - uy;
    const offsety = segy + ux;
    const coord = new Coordinate(offsetx, offsety);
    return coord;
  }
  setCoordinates() {
    if (arguments.length === 1) {
      const ls = arguments[0];
      this.setCoordinates(ls.p0, ls.p1);
    } else if (arguments.length === 2) {
      const p0 = arguments[0], p1 = arguments[1];
      this.p0.x = p0.x;
      this.p0.y = p0.y;
      this.p1.x = p1.x;
      this.p1.y = p1.y;
    }
  }
  segmentFraction(inputPt) {
    let segFrac = this.projectionFactor(inputPt);
    if (segFrac < 0) segFrac = 0;
    else if (segFrac > 1 || Double.isNaN(segFrac)) segFrac = 1;
    return segFrac;
  }
  toString() {
    return "LINESTRING( " + this.p0.x + " " + this.p0.y + ", " + this.p1.x + " " + this.p1.y + ")";
  }
  isHorizontal() {
    return this.p0.y === this.p1.y;
  }
  reflect(p) {
    const A = this.p1.getY() - this.p0.getY();
    const B = this.p0.getX() - this.p1.getX();
    const C = this.p0.getY() * (this.p1.getX() - this.p0.getX()) - this.p0.getX() * (this.p1.getY() - this.p0.getY());
    const A2plusB2 = A * A + B * B;
    const A2subB2 = A * A - B * B;
    const x = p.getX();
    const y = p.getY();
    const rx = (-A2subB2 * x - 2 * A * B * y - 2 * A * C) / A2plusB2;
    const ry = (A2subB2 * y - 2 * A * B * x - 2 * B * C) / A2plusB2;
    return new Coordinate(rx, ry);
  }
  distance() {
    if (arguments[0] instanceof _LineSegment) {
      const ls = arguments[0];
      return Distance.segmentToSegment(this.p0, this.p1, ls.p0, ls.p1);
    } else if (arguments[0] instanceof Coordinate) {
      const p = arguments[0];
      return Distance.pointToSegment(p, this.p0, this.p1);
    }
  }
  pointAlong(segmentLengthFraction) {
    const coord = new Coordinate();
    coord.x = this.p0.x + segmentLengthFraction * (this.p1.x - this.p0.x);
    coord.y = this.p0.y + segmentLengthFraction * (this.p1.y - this.p0.y);
    return coord;
  }
  hashCode() {
    let bits0 = Double.doubleToLongBits(this.p0.x);
    bits0 ^= Double.doubleToLongBits(this.p0.y) * 31;
    const hash0 = Math.trunc(bits0) ^ Math.trunc(bits0 >> 32);
    let bits1 = Double.doubleToLongBits(this.p1.x);
    bits1 ^= Double.doubleToLongBits(this.p1.y) * 31;
    const hash1 = Math.trunc(bits1) ^ Math.trunc(bits1 >> 32);
    return hash0 ^ hash1;
  }
  get interfaces_() {
    return [Comparable, Serializable];
  }
};

// node_modules/jsts/org/locationtech/jts/geom/util/LinearComponentExtracter.js
var LinearComponentExtracter = class _LinearComponentExtracter {
  constructor() {
    _LinearComponentExtracter.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._lines = null;
    this._isForcedToLineString = false;
    if (arguments.length === 1) {
      const lines = arguments[0];
      this._lines = lines;
    } else if (arguments.length === 2) {
      const lines = arguments[0], isForcedToLineString = arguments[1];
      this._lines = lines;
      this._isForcedToLineString = isForcedToLineString;
    }
  }
  static getGeometry() {
    if (arguments.length === 1) {
      const geom = arguments[0];
      return geom.getFactory().buildGeometry(_LinearComponentExtracter.getLines(geom));
    } else if (arguments.length === 2) {
      const geom = arguments[0], forceToLineString = arguments[1];
      return geom.getFactory().buildGeometry(_LinearComponentExtracter.getLines(geom, forceToLineString));
    }
  }
  static getLines() {
    if (arguments.length === 1) {
      const geom = arguments[0];
      return _LinearComponentExtracter.getLines(geom, false);
    } else if (arguments.length === 2) {
      if (hasInterface_default(arguments[0], Collection) && hasInterface_default(arguments[1], Collection)) {
        const geoms = arguments[0], lines = arguments[1];
        for (let i = geoms.iterator(); i.hasNext(); ) {
          const g = i.next();
          _LinearComponentExtracter.getLines(g, lines);
        }
        return lines;
      } else if (arguments[0] instanceof Geometry && typeof arguments[1] === "boolean") {
        const geom = arguments[0], forceToLineString = arguments[1];
        const lines = new ArrayList();
        geom.apply(new _LinearComponentExtracter(lines, forceToLineString));
        return lines;
      } else if (arguments[0] instanceof Geometry && hasInterface_default(arguments[1], Collection)) {
        const geom = arguments[0], lines = arguments[1];
        if (geom instanceof LineString)
          lines.add(geom);
        else
          geom.apply(new _LinearComponentExtracter(lines));
        return lines;
      }
    } else if (arguments.length === 3) {
      if (typeof arguments[2] === "boolean" && (hasInterface_default(arguments[0], Collection) && hasInterface_default(arguments[1], Collection))) {
        const geoms = arguments[0], lines = arguments[1], forceToLineString = arguments[2];
        for (let i = geoms.iterator(); i.hasNext(); ) {
          const g = i.next();
          _LinearComponentExtracter.getLines(g, lines, forceToLineString);
        }
        return lines;
      } else if (typeof arguments[2] === "boolean" && (arguments[0] instanceof Geometry && hasInterface_default(arguments[1], Collection))) {
        const geom = arguments[0], lines = arguments[1], forceToLineString = arguments[2];
        geom.apply(new _LinearComponentExtracter(lines, forceToLineString));
        return lines;
      }
    }
  }
  filter(geom) {
    if (this._isForcedToLineString && geom instanceof LinearRing) {
      const line = geom.getFactory().createLineString(geom.getCoordinateSequence());
      this._lines.add(line);
      return null;
    }
    if (geom instanceof LineString) this._lines.add(geom);
  }
  setForceToLineString(isForcedToLineString) {
    this._isForcedToLineString = isForcedToLineString;
  }
  get interfaces_() {
    return [GeometryComponentFilter];
  }
};

// node_modules/jsts/java/util/Collections.js
var Collections = {
  reverseOrder: function() {
    return {
      compare(a, b) {
        return b.compareTo(a);
      }
    };
  },
  min: function(l) {
    Collections.sort(l);
    return l.get(0);
  },
  sort: function(l, c) {
    const a = l.toArray();
    if (c)
      Arrays.sort(a, c);
    else
      Arrays.sort(a);
    const i = l.iterator();
    for (let pos = 0, alen = a.length; pos < alen; pos++) {
      i.next();
      i.set(a[pos]);
    }
  },
  singletonList: function(o) {
    const arrayList = new ArrayList();
    arrayList.add(o);
    return arrayList;
  }
};
var Collections_default = Collections;

export {
  BoundaryNodeRule,
  PointLocator,
  Collections_default,
  LineSegment,
  LinearComponentExtracter
};
//# sourceMappingURL=chunk-DB2JZAAC.js.map
