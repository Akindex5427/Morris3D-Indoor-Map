import {
  Collections_default,
  LineSegment,
  LinearComponentExtracter,
  PointLocator
} from "./chunk-DB2JZAAC.js";
import {
  Distance,
  WKTWriter
} from "./chunk-NZRDVBUJ.js";
import {
  Location
} from "./chunk-5GH5T5VT.js";
import "./chunk-3OD4OP54.js";
import {
  LineString,
  Point
} from "./chunk-IWW7W2AO.js";
import {
  ArrayList,
  Envelope,
  GeometryCollection,
  GeometryFilter,
  List,
  Polygon,
  hasInterface_default
} from "./chunk-4JO4XIGG.js";
import {
  Double
} from "./chunk-WJ4AVHJF.js";
import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";
import "./chunk-DC5AMYBS.js";

// node_modules/jsts/org/locationtech/jts/geom/util/PolygonExtracter.js
var PolygonExtracter = class _PolygonExtracter {
  constructor() {
    _PolygonExtracter.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._comps = null;
    const comps = arguments[0];
    this._comps = comps;
  }
  static getPolygons() {
    if (arguments.length === 1) {
      const geom = arguments[0];
      return _PolygonExtracter.getPolygons(geom, new ArrayList());
    } else if (arguments.length === 2) {
      const geom = arguments[0], list = arguments[1];
      if (geom instanceof Polygon)
        list.add(geom);
      else if (geom instanceof GeometryCollection)
        geom.apply(new _PolygonExtracter(list));
      return list;
    }
  }
  filter(geom) {
    if (geom instanceof Polygon) this._comps.add(geom);
  }
  get interfaces_() {
    return [GeometryFilter];
  }
};

// node_modules/jsts/org/locationtech/jts/operation/distance/GeometryLocation.js
var GeometryLocation = class _GeometryLocation {
  constructor() {
    _GeometryLocation.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._component = null;
    this._segIndex = null;
    this._pt = null;
    if (arguments.length === 2) {
      const component = arguments[0], pt = arguments[1];
      _GeometryLocation.constructor_.call(this, component, _GeometryLocation.INSIDE_AREA, pt);
    } else if (arguments.length === 3) {
      const component = arguments[0], segIndex = arguments[1], pt = arguments[2];
      this._component = component;
      this._segIndex = segIndex;
      this._pt = pt;
    }
  }
  getSegmentIndex() {
    return this._segIndex;
  }
  getCoordinate() {
    return this._pt;
  }
  isInsideArea() {
    return this._segIndex === _GeometryLocation.INSIDE_AREA;
  }
  toString() {
    return this._component.getGeometryType() + "[" + this._segIndex + "]-" + WKTWriter.toPoint(this._pt);
  }
  getGeometryComponent() {
    return this._component;
  }
};
GeometryLocation.INSIDE_AREA = -1;

// node_modules/jsts/org/locationtech/jts/geom/util/PointExtracter.js
var PointExtracter = class _PointExtracter {
  constructor() {
    _PointExtracter.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._pts = null;
    const pts = arguments[0];
    this._pts = pts;
  }
  static getPoints() {
    if (arguments.length === 1) {
      const geom = arguments[0];
      if (geom instanceof Point)
        return Collections_default.singletonList(geom);
      return _PointExtracter.getPoints(geom, new ArrayList());
    } else if (arguments.length === 2) {
      const geom = arguments[0], list = arguments[1];
      if (geom instanceof Point)
        list.add(geom);
      else if (geom instanceof GeometryCollection)
        geom.apply(new _PointExtracter(list));
      return list;
    }
  }
  filter(geom) {
    if (geom instanceof Point) this._pts.add(geom);
  }
  get interfaces_() {
    return [GeometryFilter];
  }
};

// node_modules/jsts/org/locationtech/jts/operation/distance/ConnectedElementLocationFilter.js
var ConnectedElementLocationFilter = class _ConnectedElementLocationFilter {
  constructor() {
    _ConnectedElementLocationFilter.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._locations = null;
    const locations = arguments[0];
    this._locations = locations;
  }
  static getLocations(geom) {
    const locations = new ArrayList();
    geom.apply(new _ConnectedElementLocationFilter(locations));
    return locations;
  }
  filter(geom) {
    if (geom.isEmpty()) return null;
    if (geom instanceof Point || geom instanceof LineString || geom instanceof Polygon) this._locations.add(new GeometryLocation(geom, 0, geom.getCoordinate()));
  }
  get interfaces_() {
    return [GeometryFilter];
  }
};

// node_modules/jsts/org/locationtech/jts/operation/distance/DistanceOp.js
var DistanceOp = class _DistanceOp {
  constructor() {
    _DistanceOp.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._geom = null;
    this._terminateDistance = 0;
    this._ptLocator = new PointLocator();
    this._minDistanceLocation = null;
    this._minDistance = Double.MAX_VALUE;
    if (arguments.length === 2) {
      const g0 = arguments[0], g1 = arguments[1];
      _DistanceOp.constructor_.call(this, g0, g1, 0);
    } else if (arguments.length === 3) {
      const g0 = arguments[0], g1 = arguments[1], terminateDistance = arguments[2];
      this._geom = new Array(2).fill(null);
      this._geom[0] = g0;
      this._geom[1] = g1;
      this._terminateDistance = terminateDistance;
    }
  }
  static distance(g0, g1) {
    const distOp = new _DistanceOp(g0, g1);
    return distOp.distance();
  }
  static isWithinDistance(g0, g1, distance) {
    const envDist = g0.getEnvelopeInternal().distance(g1.getEnvelopeInternal());
    if (envDist > distance) return false;
    const distOp = new _DistanceOp(g0, g1, distance);
    return distOp.distance() <= distance;
  }
  static nearestPoints(g0, g1) {
    const distOp = new _DistanceOp(g0, g1);
    return distOp.nearestPoints();
  }
  computeContainmentDistance() {
    if (arguments.length === 0) {
      const locPtPoly = new Array(2).fill(null);
      this.computeContainmentDistance(0, locPtPoly);
      if (this._minDistance <= this._terminateDistance) return null;
      this.computeContainmentDistance(1, locPtPoly);
    } else if (arguments.length === 2) {
      const polyGeomIndex = arguments[0], locPtPoly = arguments[1];
      const polyGeom = this._geom[polyGeomIndex];
      if (polyGeom.getDimension() < 2) return null;
      const locationsIndex = 1 - polyGeomIndex;
      const polys = PolygonExtracter.getPolygons(polyGeom);
      if (polys.size() > 0) {
        const insideLocs = ConnectedElementLocationFilter.getLocations(this._geom[locationsIndex]);
        this.computeContainmentDistance(insideLocs, polys, locPtPoly);
        if (this._minDistance <= this._terminateDistance) {
          this._minDistanceLocation[locationsIndex] = locPtPoly[0];
          this._minDistanceLocation[polyGeomIndex] = locPtPoly[1];
          return null;
        }
      }
    } else if (arguments.length === 3) {
      if (arguments[2] instanceof Array && (hasInterface_default(arguments[0], List) && hasInterface_default(arguments[1], List))) {
        const locs = arguments[0], polys = arguments[1], locPtPoly = arguments[2];
        for (let i = 0; i < locs.size(); i++) {
          const loc = locs.get(i);
          for (let j = 0; j < polys.size(); j++) {
            this.computeContainmentDistance(loc, polys.get(j), locPtPoly);
            if (this._minDistance <= this._terminateDistance) return null;
          }
        }
      } else if (arguments[2] instanceof Array && (arguments[0] instanceof GeometryLocation && arguments[1] instanceof Polygon)) {
        const ptLoc = arguments[0], poly = arguments[1], locPtPoly = arguments[2];
        const pt = ptLoc.getCoordinate();
        if (Location.EXTERIOR !== this._ptLocator.locate(pt, poly)) {
          this._minDistance = 0;
          locPtPoly[0] = ptLoc;
          locPtPoly[1] = new GeometryLocation(poly, pt);
          return null;
        }
      }
    }
  }
  computeMinDistanceLinesPoints(lines, points, locGeom) {
    for (let i = 0; i < lines.size(); i++) {
      const line = lines.get(i);
      for (let j = 0; j < points.size(); j++) {
        const pt = points.get(j);
        this.computeMinDistance(line, pt, locGeom);
        if (this._minDistance <= this._terminateDistance) return null;
      }
    }
  }
  computeFacetDistance() {
    const locGeom = new Array(2).fill(null);
    const lines0 = LinearComponentExtracter.getLines(this._geom[0]);
    const lines1 = LinearComponentExtracter.getLines(this._geom[1]);
    const pts0 = PointExtracter.getPoints(this._geom[0]);
    const pts1 = PointExtracter.getPoints(this._geom[1]);
    this.computeMinDistanceLines(lines0, lines1, locGeom);
    this.updateMinDistance(locGeom, false);
    if (this._minDistance <= this._terminateDistance) return null;
    locGeom[0] = null;
    locGeom[1] = null;
    this.computeMinDistanceLinesPoints(lines0, pts1, locGeom);
    this.updateMinDistance(locGeom, false);
    if (this._minDistance <= this._terminateDistance) return null;
    locGeom[0] = null;
    locGeom[1] = null;
    this.computeMinDistanceLinesPoints(lines1, pts0, locGeom);
    this.updateMinDistance(locGeom, true);
    if (this._minDistance <= this._terminateDistance) return null;
    locGeom[0] = null;
    locGeom[1] = null;
    this.computeMinDistancePoints(pts0, pts1, locGeom);
    this.updateMinDistance(locGeom, false);
  }
  nearestLocations() {
    this.computeMinDistance();
    return this._minDistanceLocation;
  }
  updateMinDistance(locGeom, flip) {
    if (locGeom[0] === null) return null;
    if (flip) {
      this._minDistanceLocation[0] = locGeom[1];
      this._minDistanceLocation[1] = locGeom[0];
    } else {
      this._minDistanceLocation[0] = locGeom[0];
      this._minDistanceLocation[1] = locGeom[1];
    }
  }
  nearestPoints() {
    this.computeMinDistance();
    const nearestPts = [this._minDistanceLocation[0].getCoordinate(), this._minDistanceLocation[1].getCoordinate()];
    return nearestPts;
  }
  computeMinDistance() {
    if (arguments.length === 0) {
      if (this._minDistanceLocation !== null) return null;
      this._minDistanceLocation = new Array(2).fill(null);
      this.computeContainmentDistance();
      if (this._minDistance <= this._terminateDistance) return null;
      this.computeFacetDistance();
    } else if (arguments.length === 3) {
      if (arguments[2] instanceof Array && (arguments[0] instanceof LineString && arguments[1] instanceof Point)) {
        const line = arguments[0], pt = arguments[1], locGeom = arguments[2];
        if (line.getEnvelopeInternal().distance(pt.getEnvelopeInternal()) > this._minDistance) return null;
        const coord0 = line.getCoordinates();
        const coord = pt.getCoordinate();
        for (let i = 0; i < coord0.length - 1; i++) {
          const dist = Distance.pointToSegment(coord, coord0[i], coord0[i + 1]);
          if (dist < this._minDistance) {
            this._minDistance = dist;
            const seg = new LineSegment(coord0[i], coord0[i + 1]);
            const segClosestPoint = seg.closestPoint(coord);
            locGeom[0] = new GeometryLocation(line, i, segClosestPoint);
            locGeom[1] = new GeometryLocation(pt, 0, coord);
          }
          if (this._minDistance <= this._terminateDistance) return null;
        }
      } else if (arguments[2] instanceof Array && (arguments[0] instanceof LineString && arguments[1] instanceof LineString)) {
        const line0 = arguments[0], line1 = arguments[1], locGeom = arguments[2];
        if (line0.getEnvelopeInternal().distance(line1.getEnvelopeInternal()) > this._minDistance) return null;
        const coord0 = line0.getCoordinates();
        const coord1 = line1.getCoordinates();
        for (let i = 0; i < coord0.length - 1; i++) {
          const segEnv0 = new Envelope(coord0[i], coord0[i + 1]);
          if (segEnv0.distance(line1.getEnvelopeInternal()) > this._minDistance) continue;
          for (let j = 0; j < coord1.length - 1; j++) {
            const segEnv1 = new Envelope(coord1[j], coord1[j + 1]);
            if (segEnv0.distance(segEnv1) > this._minDistance) continue;
            const dist = Distance.segmentToSegment(coord0[i], coord0[i + 1], coord1[j], coord1[j + 1]);
            if (dist < this._minDistance) {
              this._minDistance = dist;
              const seg0 = new LineSegment(coord0[i], coord0[i + 1]);
              const seg1 = new LineSegment(coord1[j], coord1[j + 1]);
              const closestPt = seg0.closestPoints(seg1);
              locGeom[0] = new GeometryLocation(line0, i, closestPt[0]);
              locGeom[1] = new GeometryLocation(line1, j, closestPt[1]);
            }
            if (this._minDistance <= this._terminateDistance) return null;
          }
        }
      }
    }
  }
  computeMinDistancePoints(points0, points1, locGeom) {
    for (let i = 0; i < points0.size(); i++) {
      const pt0 = points0.get(i);
      for (let j = 0; j < points1.size(); j++) {
        const pt1 = points1.get(j);
        const dist = pt0.getCoordinate().distance(pt1.getCoordinate());
        if (dist < this._minDistance) {
          this._minDistance = dist;
          locGeom[0] = new GeometryLocation(pt0, 0, pt0.getCoordinate());
          locGeom[1] = new GeometryLocation(pt1, 0, pt1.getCoordinate());
        }
        if (this._minDistance <= this._terminateDistance) return null;
      }
    }
  }
  distance() {
    if (this._geom[0] === null || this._geom[1] === null) throw new IllegalArgumentException("null geometries are not supported");
    if (this._geom[0].isEmpty() || this._geom[1].isEmpty()) return 0;
    this.computeMinDistance();
    return this._minDistance;
  }
  computeMinDistanceLines(lines0, lines1, locGeom) {
    for (let i = 0; i < lines0.size(); i++) {
      const line0 = lines0.get(i);
      for (let j = 0; j < lines1.size(); j++) {
        const line1 = lines1.get(j);
        this.computeMinDistance(line0, line1, locGeom);
        if (this._minDistance <= this._terminateDistance) return null;
      }
    }
  }
};
export {
  DistanceOp as default
};
//# sourceMappingURL=jsts_org_locationtech_jts_operation_distance_DistanceOp.js.map
