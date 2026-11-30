import {
  PointOnGeometryLocator,
  SimplePointInAreaLocator
} from "./chunk-AEDQHWX3.js";
import {
  BoundaryNodeRule,
  Collections_default,
  LineSegment,
  LinearComponentExtracter,
  PointLocator
} from "./chunk-WUOWWKSQ.js";
import {
  PointLocation,
  RayCrossingCounter,
  RobustLineIntersector,
  WKTWriter
} from "./chunk-KTEL3H73.js";
import {
  Location
} from "./chunk-5GH5T5VT.js";
import {
  CoordinateArrays,
  GeometryFactory,
  HashMap,
  HashSet,
  LinearRing,
  Map,
  MultiLineString,
  MultiPoint,
  MultiPolygon,
  StringBuilder,
  System
} from "./chunk-FYFVD7IR.js";
import {
  LineString,
  Point
} from "./chunk-PTXD7GK4.js";
import {
  ArrayList,
  Arrays,
  Dimension,
  Envelope,
  Geometry,
  GeometryCollection,
  List,
  Orientation,
  Polygon,
  Polygonal,
  StringBuffer,
  TreeSet,
  UnsupportedOperationException,
  hasInterface_default
} from "./chunk-B6GYAJM2.js";
import {
  Assert,
  Clonable,
  Comparable,
  Comparator,
  Coordinate,
  Double,
  RuntimeException,
  Serializable
} from "./chunk-WJ4AVHJF.js";
import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";
import "./chunk-DC5AMYBS.js";

// node_modules/jsts/org/locationtech/jts/geomgraph/Position.js
var Position = class _Position {
  static opposite(position) {
    if (position === _Position.LEFT) return _Position.RIGHT;
    if (position === _Position.RIGHT) return _Position.LEFT;
    return position;
  }
};
Position.ON = 0;
Position.LEFT = 1;
Position.RIGHT = 2;

// node_modules/jsts/org/locationtech/jts/geom/TopologyException.js
var TopologyException = class _TopologyException extends RuntimeException {
  constructor(msg, pt) {
    super(pt ? msg + " [ " + pt + " ]" : msg);
    this.pt = pt ? new Coordinate(pt) : void 0;
    this.name = Object.keys({ TopologyException: _TopologyException })[0];
  }
  getCoordinate() {
    return this.pt;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/TopologyLocation.js
var TopologyLocation = class _TopologyLocation {
  constructor() {
    _TopologyLocation.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.location = null;
    if (arguments.length === 1) {
      if (arguments[0] instanceof Array) {
        const location = arguments[0];
        this.init(location.length);
      } else if (Number.isInteger(arguments[0])) {
        const on = arguments[0];
        this.init(1);
        this.location[Position.ON] = on;
      } else if (arguments[0] instanceof _TopologyLocation) {
        const gl = arguments[0];
        this.init(gl.location.length);
        if (gl !== null)
          for (let i = 0; i < this.location.length; i++)
            this.location[i] = gl.location[i];
      }
    } else if (arguments.length === 3) {
      const on = arguments[0], left = arguments[1], right = arguments[2];
      this.init(3);
      this.location[Position.ON] = on;
      this.location[Position.LEFT] = left;
      this.location[Position.RIGHT] = right;
    }
  }
  setAllLocations(locValue) {
    for (let i = 0; i < this.location.length; i++)
      this.location[i] = locValue;
  }
  isNull() {
    for (let i = 0; i < this.location.length; i++)
      if (this.location[i] !== Location.NONE) return false;
    return true;
  }
  setAllLocationsIfNull(locValue) {
    for (let i = 0; i < this.location.length; i++)
      if (this.location[i] === Location.NONE) this.location[i] = locValue;
  }
  isLine() {
    return this.location.length === 1;
  }
  merge(gl) {
    if (gl.location.length > this.location.length) {
      const newLoc = new Array(3).fill(null);
      newLoc[Position.ON] = this.location[Position.ON];
      newLoc[Position.LEFT] = Location.NONE;
      newLoc[Position.RIGHT] = Location.NONE;
      this.location = newLoc;
    }
    for (let i = 0; i < this.location.length; i++)
      if (this.location[i] === Location.NONE && i < gl.location.length) this.location[i] = gl.location[i];
  }
  getLocations() {
    return this.location;
  }
  flip() {
    if (this.location.length <= 1) return null;
    const temp = this.location[Position.LEFT];
    this.location[Position.LEFT] = this.location[Position.RIGHT];
    this.location[Position.RIGHT] = temp;
  }
  toString() {
    const buf = new StringBuffer();
    if (this.location.length > 1) buf.append(Location.toLocationSymbol(this.location[Position.LEFT]));
    buf.append(Location.toLocationSymbol(this.location[Position.ON]));
    if (this.location.length > 1) buf.append(Location.toLocationSymbol(this.location[Position.RIGHT]));
    return buf.toString();
  }
  setLocations(on, left, right) {
    this.location[Position.ON] = on;
    this.location[Position.LEFT] = left;
    this.location[Position.RIGHT] = right;
  }
  get(posIndex) {
    if (posIndex < this.location.length) return this.location[posIndex];
    return Location.NONE;
  }
  isArea() {
    return this.location.length > 1;
  }
  isAnyNull() {
    for (let i = 0; i < this.location.length; i++)
      if (this.location[i] === Location.NONE) return true;
    return false;
  }
  setLocation() {
    if (arguments.length === 1) {
      const locValue = arguments[0];
      this.setLocation(Position.ON, locValue);
    } else if (arguments.length === 2) {
      const locIndex = arguments[0], locValue = arguments[1];
      this.location[locIndex] = locValue;
    }
  }
  init(size) {
    this.location = new Array(size).fill(null);
    this.setAllLocations(Location.NONE);
  }
  isEqualOnSide(le, locIndex) {
    return this.location[locIndex] === le.location[locIndex];
  }
  allPositionsEqual(loc) {
    for (let i = 0; i < this.location.length; i++)
      if (this.location[i] !== loc) return false;
    return true;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/Label.js
var Label = class _Label {
  constructor() {
    _Label.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.elt = new Array(2).fill(null);
    if (arguments.length === 1) {
      if (Number.isInteger(arguments[0])) {
        const onLoc = arguments[0];
        this.elt[0] = new TopologyLocation(onLoc);
        this.elt[1] = new TopologyLocation(onLoc);
      } else if (arguments[0] instanceof _Label) {
        const lbl = arguments[0];
        this.elt[0] = new TopologyLocation(lbl.elt[0]);
        this.elt[1] = new TopologyLocation(lbl.elt[1]);
      }
    } else if (arguments.length === 2) {
      const geomIndex = arguments[0], onLoc = arguments[1];
      this.elt[0] = new TopologyLocation(Location.NONE);
      this.elt[1] = new TopologyLocation(Location.NONE);
      this.elt[geomIndex].setLocation(onLoc);
    } else if (arguments.length === 3) {
      const onLoc = arguments[0], leftLoc = arguments[1], rightLoc = arguments[2];
      this.elt[0] = new TopologyLocation(onLoc, leftLoc, rightLoc);
      this.elt[1] = new TopologyLocation(onLoc, leftLoc, rightLoc);
    } else if (arguments.length === 4) {
      const geomIndex = arguments[0], onLoc = arguments[1], leftLoc = arguments[2], rightLoc = arguments[3];
      this.elt[0] = new TopologyLocation(Location.NONE, Location.NONE, Location.NONE);
      this.elt[1] = new TopologyLocation(Location.NONE, Location.NONE, Location.NONE);
      this.elt[geomIndex].setLocations(onLoc, leftLoc, rightLoc);
    }
  }
  static toLineLabel(label) {
    const lineLabel = new _Label(Location.NONE);
    for (let i = 0; i < 2; i++)
      lineLabel.setLocation(i, label.getLocation(i));
    return lineLabel;
  }
  getGeometryCount() {
    let count = 0;
    if (!this.elt[0].isNull()) count++;
    if (!this.elt[1].isNull()) count++;
    return count;
  }
  setAllLocations(geomIndex, location) {
    this.elt[geomIndex].setAllLocations(location);
  }
  isNull(geomIndex) {
    return this.elt[geomIndex].isNull();
  }
  setAllLocationsIfNull() {
    if (arguments.length === 1) {
      const location = arguments[0];
      this.setAllLocationsIfNull(0, location);
      this.setAllLocationsIfNull(1, location);
    } else if (arguments.length === 2) {
      const geomIndex = arguments[0], location = arguments[1];
      this.elt[geomIndex].setAllLocationsIfNull(location);
    }
  }
  isLine(geomIndex) {
    return this.elt[geomIndex].isLine();
  }
  merge(lbl) {
    for (let i = 0; i < 2; i++)
      if (this.elt[i] === null && lbl.elt[i] !== null)
        this.elt[i] = new TopologyLocation(lbl.elt[i]);
      else
        this.elt[i].merge(lbl.elt[i]);
  }
  flip() {
    this.elt[0].flip();
    this.elt[1].flip();
  }
  getLocation() {
    if (arguments.length === 1) {
      const geomIndex = arguments[0];
      return this.elt[geomIndex].get(Position.ON);
    } else if (arguments.length === 2) {
      const geomIndex = arguments[0], posIndex = arguments[1];
      return this.elt[geomIndex].get(posIndex);
    }
  }
  toString() {
    const buf = new StringBuffer();
    if (this.elt[0] !== null) {
      buf.append("A:");
      buf.append(this.elt[0].toString());
    }
    if (this.elt[1] !== null) {
      buf.append(" B:");
      buf.append(this.elt[1].toString());
    }
    return buf.toString();
  }
  isArea() {
    if (arguments.length === 0) {
      return this.elt[0].isArea() || this.elt[1].isArea();
    } else if (arguments.length === 1) {
      const geomIndex = arguments[0];
      return this.elt[geomIndex].isArea();
    }
  }
  isAnyNull(geomIndex) {
    return this.elt[geomIndex].isAnyNull();
  }
  setLocation() {
    if (arguments.length === 2) {
      const geomIndex = arguments[0], location = arguments[1];
      this.elt[geomIndex].setLocation(Position.ON, location);
    } else if (arguments.length === 3) {
      const geomIndex = arguments[0], posIndex = arguments[1], location = arguments[2];
      this.elt[geomIndex].setLocation(posIndex, location);
    }
  }
  isEqualOnSide(lbl, side) {
    return this.elt[0].isEqualOnSide(lbl.elt[0], side) && this.elt[1].isEqualOnSide(lbl.elt[1], side);
  }
  allPositionsEqual(geomIndex, loc) {
    return this.elt[geomIndex].allPositionsEqual(loc);
  }
  toLine(geomIndex) {
    if (this.elt[geomIndex].isArea()) this.elt[geomIndex] = new TopologyLocation(this.elt[geomIndex].location[0]);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/EdgeRing.js
var EdgeRing = class _EdgeRing {
  constructor() {
    _EdgeRing.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._startDe = null;
    this._maxNodeDegree = -1;
    this._edges = new ArrayList();
    this._pts = new ArrayList();
    this._label = new Label(Location.NONE);
    this._ring = null;
    this._isHole = null;
    this._shell = null;
    this._holes = new ArrayList();
    this._geometryFactory = null;
    if (arguments.length === 0) {
    } else if (arguments.length === 2) {
      const start = arguments[0], geometryFactory = arguments[1];
      this._geometryFactory = geometryFactory;
      this.computePoints(start);
      this.computeRing();
    }
  }
  computeRing() {
    if (this._ring !== null) return null;
    const coord = new Array(this._pts.size()).fill(null);
    for (let i = 0; i < this._pts.size(); i++)
      coord[i] = this._pts.get(i);
    this._ring = this._geometryFactory.createLinearRing(coord);
    this._isHole = Orientation.isCCW(this._ring.getCoordinates());
  }
  isIsolated() {
    return this._label.getGeometryCount() === 1;
  }
  computePoints(start) {
    this._startDe = start;
    let de = start;
    let isFirstEdge = true;
    do {
      if (de === null) throw new TopologyException("Found null DirectedEdge");
      if (de.getEdgeRing() === this) throw new TopologyException("Directed Edge visited twice during ring-building at " + de.getCoordinate());
      this._edges.add(de);
      const label = de.getLabel();
      Assert.isTrue(label.isArea());
      this.mergeLabel(label);
      this.addPoints(de.getEdge(), de.isForward(), isFirstEdge);
      isFirstEdge = false;
      this.setEdgeRing(de, this);
      de = this.getNext(de);
    } while (de !== this._startDe);
  }
  getLinearRing() {
    return this._ring;
  }
  getCoordinate(i) {
    return this._pts.get(i);
  }
  computeMaxNodeDegree() {
    this._maxNodeDegree = 0;
    let de = this._startDe;
    do {
      const node = de.getNode();
      const degree = node.getEdges().getOutgoingDegree(this);
      if (degree > this._maxNodeDegree) this._maxNodeDegree = degree;
      de = this.getNext(de);
    } while (de !== this._startDe);
    this._maxNodeDegree *= 2;
  }
  addPoints(edge, isForward, isFirstEdge) {
    const edgePts = edge.getCoordinates();
    if (isForward) {
      let startIndex = 1;
      if (isFirstEdge) startIndex = 0;
      for (let i = startIndex; i < edgePts.length; i++)
        this._pts.add(edgePts[i]);
    } else {
      let startIndex = edgePts.length - 2;
      if (isFirstEdge) startIndex = edgePts.length - 1;
      for (let i = startIndex; i >= 0; i--)
        this._pts.add(edgePts[i]);
    }
  }
  isHole() {
    return this._isHole;
  }
  setInResult() {
    let de = this._startDe;
    do {
      de.getEdge().setInResult(true);
      de = de.getNext();
    } while (de !== this._startDe);
  }
  containsPoint(p) {
    const shell = this.getLinearRing();
    const env = shell.getEnvelopeInternal();
    if (!env.contains(p)) return false;
    if (!PointLocation.isInRing(p, shell.getCoordinates())) return false;
    for (let i = this._holes.iterator(); i.hasNext(); ) {
      const hole = i.next();
      if (hole.containsPoint(p)) return false;
    }
    return true;
  }
  addHole(ring) {
    this._holes.add(ring);
  }
  isShell() {
    return this._shell === null;
  }
  getLabel() {
    return this._label;
  }
  getEdges() {
    return this._edges;
  }
  getMaxNodeDegree() {
    if (this._maxNodeDegree < 0) this.computeMaxNodeDegree();
    return this._maxNodeDegree;
  }
  getShell() {
    return this._shell;
  }
  mergeLabel() {
    if (arguments.length === 1) {
      const deLabel = arguments[0];
      this.mergeLabel(deLabel, 0);
      this.mergeLabel(deLabel, 1);
    } else if (arguments.length === 2) {
      const deLabel = arguments[0], geomIndex = arguments[1];
      const loc = deLabel.getLocation(geomIndex, Position.RIGHT);
      if (loc === Location.NONE) return null;
      if (this._label.getLocation(geomIndex) === Location.NONE) {
        this._label.setLocation(geomIndex, loc);
        return null;
      }
    }
  }
  setShell(shell) {
    this._shell = shell;
    if (shell !== null) shell.addHole(this);
  }
  toPolygon(geometryFactory) {
    const holeLR = new Array(this._holes.size()).fill(null);
    for (let i = 0; i < this._holes.size(); i++)
      holeLR[i] = this._holes.get(i).getLinearRing();
    const poly = geometryFactory.createPolygon(this.getLinearRing(), holeLR);
    return poly;
  }
};

// node_modules/jsts/org/locationtech/jts/operation/overlay/MinimalEdgeRing.js
var MinimalEdgeRing = class _MinimalEdgeRing extends EdgeRing {
  constructor() {
    super();
    _MinimalEdgeRing.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const start = arguments[0], geometryFactory = arguments[1];
    EdgeRing.constructor_.call(this, start, geometryFactory);
  }
  setEdgeRing(de, er) {
    de.setMinEdgeRing(er);
  }
  getNext(de) {
    return de.getNextMin();
  }
};

// node_modules/jsts/org/locationtech/jts/operation/overlay/MaximalEdgeRing.js
var MaximalEdgeRing = class _MaximalEdgeRing extends EdgeRing {
  constructor() {
    super();
    _MaximalEdgeRing.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const start = arguments[0], geometryFactory = arguments[1];
    EdgeRing.constructor_.call(this, start, geometryFactory);
  }
  buildMinimalRings() {
    const minEdgeRings = new ArrayList();
    let de = this._startDe;
    do {
      if (de.getMinEdgeRing() === null) {
        const minEr = new MinimalEdgeRing(de, this._geometryFactory);
        minEdgeRings.add(minEr);
      }
      de = de.getNext();
    } while (de !== this._startDe);
    return minEdgeRings;
  }
  setEdgeRing(de, er) {
    de.setEdgeRing(er);
  }
  linkDirectedEdgesForMinimalEdgeRings() {
    let de = this._startDe;
    do {
      const node = de.getNode();
      node.getEdges().linkMinimalDirectedEdges(this);
      de = de.getNext();
    } while (de !== this._startDe);
  }
  getNext(de) {
    return de.getNext();
  }
};

// node_modules/jsts/java/util/SortedMap.js
var SortedMap = class extends Map {
};

// node_modules/jsts/java/util/TreeMap.js
var BLACK = 0;
var RED = 1;
function colorOf(p) {
  return p == null ? BLACK : p.color;
}
function parentOf(p) {
  return p == null ? null : p.parent;
}
function setColor(p, c) {
  if (p !== null) p.color = c;
}
function leftOf(p) {
  return p == null ? null : p.left;
}
function rightOf(p) {
  return p == null ? null : p.right;
}
var TreeMap = class _TreeMap extends SortedMap {
  constructor() {
    super();
    this.root_ = null;
    this.size_ = 0;
  }
  get(key) {
    let p = this.root_;
    while (p !== null) {
      const cmp = key.compareTo(p.key);
      if (cmp < 0)
        p = p.left;
      else if (cmp > 0)
        p = p.right;
      else return p.value;
    }
    return null;
  }
  put(key, value) {
    if (this.root_ === null) {
      this.root_ = {
        key,
        value,
        left: null,
        right: null,
        parent: null,
        color: BLACK,
        getValue() {
          return this.value;
        },
        getKey() {
          return this.key;
        }
      };
      this.size_ = 1;
      return null;
    }
    let t = this.root_;
    let parent;
    let cmp;
    do {
      parent = t;
      cmp = key.compareTo(t.key);
      if (cmp < 0) {
        t = t.left;
      } else if (cmp > 0) {
        t = t.right;
      } else {
        const oldValue = t.value;
        t.value = value;
        return oldValue;
      }
    } while (t !== null);
    const e = {
      key,
      left: null,
      right: null,
      value,
      parent,
      color: BLACK,
      getValue() {
        return this.value;
      },
      getKey() {
        return this.key;
      }
    };
    if (cmp < 0)
      parent.left = e;
    else parent.right = e;
    this.fixAfterInsertion(e);
    this.size_++;
    return null;
  }
  /**
   * @param {Object} x
   */
  fixAfterInsertion(x) {
    let y;
    x.color = RED;
    while (x != null && x !== this.root_ && x.parent.color === RED)
      if (parentOf(x) === leftOf(parentOf(parentOf(x)))) {
        y = rightOf(parentOf(parentOf(x)));
        if (colorOf(y) === RED) {
          setColor(parentOf(x), BLACK);
          setColor(y, BLACK);
          setColor(parentOf(parentOf(x)), RED);
          x = parentOf(parentOf(x));
        } else {
          if (x === rightOf(parentOf(x))) {
            x = parentOf(x);
            this.rotateLeft(x);
          }
          setColor(parentOf(x), BLACK);
          setColor(parentOf(parentOf(x)), RED);
          this.rotateRight(parentOf(parentOf(x)));
        }
      } else {
        y = leftOf(parentOf(parentOf(x)));
        if (colorOf(y) === RED) {
          setColor(parentOf(x), BLACK);
          setColor(y, BLACK);
          setColor(parentOf(parentOf(x)), RED);
          x = parentOf(parentOf(x));
        } else {
          if (x === leftOf(parentOf(x))) {
            x = parentOf(x);
            this.rotateRight(x);
          }
          setColor(parentOf(x), BLACK);
          setColor(parentOf(parentOf(x)), RED);
          this.rotateLeft(parentOf(parentOf(x)));
        }
      }
    this.root_.color = BLACK;
  }
  values() {
    const arrayList = new ArrayList();
    let p = this.getFirstEntry();
    if (p !== null) {
      arrayList.add(p.value);
      while ((p = _TreeMap.successor(p)) !== null)
        arrayList.add(p.value);
    }
    return arrayList;
  }
  entrySet() {
    const hashSet = new HashSet();
    let p = this.getFirstEntry();
    if (p !== null) {
      hashSet.add(p);
      while ((p = _TreeMap.successor(p)) !== null)
        hashSet.add(p);
    }
    return hashSet;
  }
  /**
   * @param {Object} p
   */
  rotateLeft(p) {
    if (p != null) {
      const r = p.right;
      p.right = r.left;
      if (r.left != null)
        r.left.parent = p;
      r.parent = p.parent;
      if (p.parent == null)
        this.root_ = r;
      else if (p.parent.left === p)
        p.parent.left = r;
      else
        p.parent.right = r;
      r.left = p;
      p.parent = r;
    }
  }
  /**
   * @param {Object} p
   */
  rotateRight(p) {
    if (p != null) {
      const l = p.left;
      p.left = l.right;
      if (l.right != null)
        l.right.parent = p;
      l.parent = p.parent;
      if (p.parent == null)
        this.root_ = l;
      else if (p.parent.right === p)
        p.parent.right = l;
      else
        p.parent.left = l;
      l.right = p;
      p.parent = l;
    }
  }
  /**
   * @return {Object}
   */
  getFirstEntry() {
    let p = this.root_;
    if (p != null)
      while (p.left != null) p = p.left;
    return p;
  }
  /**
   * @param {Object} t
   * @return {Object}
   * @private
   */
  static successor(t) {
    let p;
    if (t === null) {
      return null;
    } else if (t.right !== null) {
      p = t.right;
      while (p.left !== null)
        p = p.left;
      return p;
    } else {
      p = t.parent;
      let ch = t;
      while (p !== null && ch === p.right) {
        ch = p;
        p = p.parent;
      }
      return p;
    }
  }
  size() {
    return this.size_;
  }
  containsKey(key) {
    let p = this.root_;
    while (p !== null) {
      const cmp = key.compareTo(p.key);
      if (cmp < 0)
        p = p.left;
      else if (cmp > 0)
        p = p.right;
      else return true;
    }
    return false;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/EdgeEndStar.js
var EdgeEndStar = class _EdgeEndStar {
  constructor() {
    _EdgeEndStar.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._edgeMap = new TreeMap();
    this._edgeList = null;
    this._ptInAreaLocation = [Location.NONE, Location.NONE];
  }
  getNextCW(ee) {
    this.getEdges();
    const i = this._edgeList.indexOf(ee);
    let iNextCW = i - 1;
    if (i === 0) iNextCW = this._edgeList.size() - 1;
    return this._edgeList.get(iNextCW);
  }
  propagateSideLabels(geomIndex) {
    let startLoc = Location.NONE;
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      const label = e.getLabel();
      if (label.isArea(geomIndex) && label.getLocation(geomIndex, Position.LEFT) !== Location.NONE) startLoc = label.getLocation(geomIndex, Position.LEFT);
    }
    if (startLoc === Location.NONE) return null;
    let currLoc = startLoc;
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      const label = e.getLabel();
      if (label.getLocation(geomIndex, Position.ON) === Location.NONE) label.setLocation(geomIndex, Position.ON, currLoc);
      if (label.isArea(geomIndex)) {
        const leftLoc = label.getLocation(geomIndex, Position.LEFT);
        const rightLoc = label.getLocation(geomIndex, Position.RIGHT);
        if (rightLoc !== Location.NONE) {
          if (rightLoc !== currLoc) throw new TopologyException("side location conflict", e.getCoordinate());
          if (leftLoc === Location.NONE)
            Assert.shouldNeverReachHere("found single null side (at " + e.getCoordinate() + ")");
          currLoc = leftLoc;
        } else {
          Assert.isTrue(label.getLocation(geomIndex, Position.LEFT) === Location.NONE, "found single null side");
          label.setLocation(geomIndex, Position.RIGHT, currLoc);
          label.setLocation(geomIndex, Position.LEFT, currLoc);
        }
      }
    }
  }
  getCoordinate() {
    const it = this.iterator();
    if (!it.hasNext()) return null;
    const e = it.next();
    return e.getCoordinate();
  }
  print(out) {
    System.out.println("EdgeEndStar:   " + this.getCoordinate());
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      e.print(out);
    }
  }
  isAreaLabelsConsistent(geomGraph) {
    this.computeEdgeEndLabels(geomGraph.getBoundaryNodeRule());
    return this.checkAreaLabelsConsistent(0);
  }
  checkAreaLabelsConsistent(geomIndex) {
    const edges = this.getEdges();
    if (edges.size() <= 0) return true;
    const lastEdgeIndex = edges.size() - 1;
    const startLabel = edges.get(lastEdgeIndex).getLabel();
    const startLoc = startLabel.getLocation(geomIndex, Position.LEFT);
    Assert.isTrue(startLoc !== Location.NONE, "Found unlabelled area edge");
    let currLoc = startLoc;
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      const label = e.getLabel();
      Assert.isTrue(label.isArea(geomIndex), "Found non-area edge");
      const leftLoc = label.getLocation(geomIndex, Position.LEFT);
      const rightLoc = label.getLocation(geomIndex, Position.RIGHT);
      if (leftLoc === rightLoc)
        return false;
      if (rightLoc !== currLoc)
        return false;
      currLoc = leftLoc;
    }
    return true;
  }
  findIndex(eSearch) {
    this.iterator();
    for (let i = 0; i < this._edgeList.size(); i++) {
      const e = this._edgeList.get(i);
      if (e === eSearch) return i;
    }
    return -1;
  }
  iterator() {
    return this.getEdges().iterator();
  }
  getEdges() {
    if (this._edgeList === null)
      this._edgeList = new ArrayList(this._edgeMap.values());
    return this._edgeList;
  }
  getLocation(geomIndex, p, geom) {
    if (this._ptInAreaLocation[geomIndex] === Location.NONE)
      this._ptInAreaLocation[geomIndex] = SimplePointInAreaLocator.locate(p, geom[geomIndex].getGeometry());
    return this._ptInAreaLocation[geomIndex];
  }
  toString() {
    const buf = new StringBuffer();
    buf.append("EdgeEndStar:   " + this.getCoordinate());
    buf.append("\n");
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      buf.append(e);
      buf.append("\n");
    }
    return buf.toString();
  }
  computeEdgeEndLabels(boundaryNodeRule) {
    for (let it = this.iterator(); it.hasNext(); ) {
      const ee = it.next();
      ee.computeLabel(boundaryNodeRule);
    }
  }
  computeLabelling(geomGraph) {
    this.computeEdgeEndLabels(geomGraph[0].getBoundaryNodeRule());
    this.propagateSideLabels(0);
    this.propagateSideLabels(1);
    const hasDimensionalCollapseEdge = [false, false];
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      const label = e.getLabel();
      for (let geomi = 0; geomi < 2; geomi++)
        if (label.isLine(geomi) && label.getLocation(geomi) === Location.BOUNDARY) hasDimensionalCollapseEdge[geomi] = true;
    }
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      const label = e.getLabel();
      for (let geomi = 0; geomi < 2; geomi++)
        if (label.isAnyNull(geomi)) {
          let loc = Location.NONE;
          if (hasDimensionalCollapseEdge[geomi]) {
            loc = Location.EXTERIOR;
          } else {
            const p = e.getCoordinate();
            loc = this.getLocation(geomi, p, geomGraph);
          }
          label.setAllLocationsIfNull(geomi, loc);
        }
    }
  }
  getDegree() {
    return this._edgeMap.size();
  }
  insertEdgeEnd(e, obj) {
    this._edgeMap.put(e, obj);
    this._edgeList = null;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/Quadrant.js
var Quadrant = class _Quadrant {
  static isNorthern(quad) {
    return quad === _Quadrant.NE || quad === _Quadrant.NW;
  }
  static isOpposite(quad1, quad2) {
    if (quad1 === quad2) return false;
    const diff = (quad1 - quad2 + 4) % 4;
    if (diff === 2) return true;
    return false;
  }
  static commonHalfPlane(quad1, quad2) {
    if (quad1 === quad2) return quad1;
    const diff = (quad1 - quad2 + 4) % 4;
    if (diff === 2) return -1;
    const min = quad1 < quad2 ? quad1 : quad2;
    const max = quad1 > quad2 ? quad1 : quad2;
    if (min === 0 && max === 3) return 3;
    return min;
  }
  static isInHalfPlane(quad, halfPlane) {
    if (halfPlane === _Quadrant.SE)
      return quad === _Quadrant.SE || quad === _Quadrant.SW;
    return quad === halfPlane || quad === halfPlane + 1;
  }
  static quadrant() {
    if (typeof arguments[0] === "number" && typeof arguments[1] === "number") {
      const dx = arguments[0], dy = arguments[1];
      if (dx === 0 && dy === 0) throw new IllegalArgumentException("Cannot compute the quadrant for point ( " + dx + ", " + dy + " )");
      if (dx >= 0)
        if (dy >= 0) return _Quadrant.NE;
        else return _Quadrant.SE;
      else if (dy >= 0) return _Quadrant.NW;
      else return _Quadrant.SW;
    } else if (arguments[0] instanceof Coordinate && arguments[1] instanceof Coordinate) {
      const p0 = arguments[0], p1 = arguments[1];
      if (p1.x === p0.x && p1.y === p0.y) throw new IllegalArgumentException("Cannot compute the quadrant for two identical points " + p0);
      if (p1.x >= p0.x)
        if (p1.y >= p0.y) return _Quadrant.NE;
        else return _Quadrant.SE;
      else if (p1.y >= p0.y) return _Quadrant.NW;
      else return _Quadrant.SW;
    }
  }
};
Quadrant.NE = 0;
Quadrant.NW = 1;
Quadrant.SW = 2;
Quadrant.SE = 3;

// node_modules/jsts/org/locationtech/jts/geomgraph/DirectedEdgeStar.js
var DirectedEdgeStar = class _DirectedEdgeStar extends EdgeEndStar {
  constructor() {
    super();
    _DirectedEdgeStar.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._resultAreaEdgeList = null;
    this._label = null;
    this._SCANNING_FOR_INCOMING = 1;
    this._LINKING_TO_OUTGOING = 2;
  }
  linkResultDirectedEdges() {
    this.getResultAreaEdges();
    let firstOut = null;
    let incoming = null;
    let state = this._SCANNING_FOR_INCOMING;
    for (let i = 0; i < this._resultAreaEdgeList.size(); i++) {
      const nextOut = this._resultAreaEdgeList.get(i);
      const nextIn = nextOut.getSym();
      if (!nextOut.getLabel().isArea()) continue;
      if (firstOut === null && nextOut.isInResult()) firstOut = nextOut;
      switch (state) {
        case this._SCANNING_FOR_INCOMING:
          if (!nextIn.isInResult()) continue;
          incoming = nextIn;
          state = this._LINKING_TO_OUTGOING;
          break;
        case this._LINKING_TO_OUTGOING:
          if (!nextOut.isInResult()) continue;
          incoming.setNext(nextOut);
          state = this._SCANNING_FOR_INCOMING;
          break;
      }
    }
    if (state === this._LINKING_TO_OUTGOING) {
      if (firstOut === null) throw new TopologyException("no outgoing dirEdge found", this.getCoordinate());
      Assert.isTrue(firstOut.isInResult(), "unable to link last incoming dirEdge");
      incoming.setNext(firstOut);
    }
  }
  insert(ee) {
    const de = ee;
    this.insertEdgeEnd(de, de);
  }
  getRightmostEdge() {
    const edges = this.getEdges();
    const size = edges.size();
    if (size < 1) return null;
    const de0 = edges.get(0);
    if (size === 1) return de0;
    const deLast = edges.get(size - 1);
    const quad0 = de0.getQuadrant();
    const quad1 = deLast.getQuadrant();
    if (Quadrant.isNorthern(quad0) && Quadrant.isNorthern(quad1)) {
      return de0;
    } else if (!Quadrant.isNorthern(quad0) && !Quadrant.isNorthern(quad1)) {
      return deLast;
    } else {
      const nonHorizontalEdge = null;
      if (de0.getDy() !== 0) return de0;
      else if (deLast.getDy() !== 0) return deLast;
    }
    Assert.shouldNeverReachHere("found two horizontal edges incident on node");
    return null;
  }
  print(out) {
    System.out.println("DirectedEdgeStar: " + this.getCoordinate());
    for (let it = this.iterator(); it.hasNext(); ) {
      const de = it.next();
      out.print("out ");
      de.print(out);
      out.println();
      out.print("in ");
      de.getSym().print(out);
      out.println();
    }
  }
  getResultAreaEdges() {
    if (this._resultAreaEdgeList !== null) return this._resultAreaEdgeList;
    this._resultAreaEdgeList = new ArrayList();
    for (let it = this.iterator(); it.hasNext(); ) {
      const de = it.next();
      if (de.isInResult() || de.getSym().isInResult()) this._resultAreaEdgeList.add(de);
    }
    return this._resultAreaEdgeList;
  }
  updateLabelling(nodeLabel) {
    for (let it = this.iterator(); it.hasNext(); ) {
      const de = it.next();
      const label = de.getLabel();
      label.setAllLocationsIfNull(0, nodeLabel.getLocation(0));
      label.setAllLocationsIfNull(1, nodeLabel.getLocation(1));
    }
  }
  linkAllDirectedEdges() {
    this.getEdges();
    let prevOut = null;
    let firstIn = null;
    for (let i = this._edgeList.size() - 1; i >= 0; i--) {
      const nextOut = this._edgeList.get(i);
      const nextIn = nextOut.getSym();
      if (firstIn === null) firstIn = nextIn;
      if (prevOut !== null) nextIn.setNext(prevOut);
      prevOut = nextOut;
    }
    firstIn.setNext(prevOut);
  }
  computeDepths() {
    if (arguments.length === 1) {
      const de = arguments[0];
      const edgeIndex = this.findIndex(de);
      const startDepth = de.getDepth(Position.LEFT);
      const targetLastDepth = de.getDepth(Position.RIGHT);
      const nextDepth = this.computeDepths(edgeIndex + 1, this._edgeList.size(), startDepth);
      const lastDepth = this.computeDepths(0, edgeIndex, nextDepth);
      if (lastDepth !== targetLastDepth) throw new TopologyException("depth mismatch at " + de.getCoordinate());
    } else if (arguments.length === 3) {
      const startIndex = arguments[0], endIndex = arguments[1], startDepth = arguments[2];
      let currDepth = startDepth;
      for (let i = startIndex; i < endIndex; i++) {
        const nextDe = this._edgeList.get(i);
        nextDe.setEdgeDepths(Position.RIGHT, currDepth);
        currDepth = nextDe.getDepth(Position.LEFT);
      }
      return currDepth;
    }
  }
  mergeSymLabels() {
    for (let it = this.iterator(); it.hasNext(); ) {
      const de = it.next();
      const label = de.getLabel();
      label.merge(de.getSym().getLabel());
    }
  }
  linkMinimalDirectedEdges(er) {
    let firstOut = null;
    let incoming = null;
    let state = this._SCANNING_FOR_INCOMING;
    for (let i = this._resultAreaEdgeList.size() - 1; i >= 0; i--) {
      const nextOut = this._resultAreaEdgeList.get(i);
      const nextIn = nextOut.getSym();
      if (firstOut === null && nextOut.getEdgeRing() === er) firstOut = nextOut;
      switch (state) {
        case this._SCANNING_FOR_INCOMING:
          if (nextIn.getEdgeRing() !== er) continue;
          incoming = nextIn;
          state = this._LINKING_TO_OUTGOING;
          break;
        case this._LINKING_TO_OUTGOING:
          if (nextOut.getEdgeRing() !== er) continue;
          incoming.setNextMin(nextOut);
          state = this._SCANNING_FOR_INCOMING;
          break;
      }
    }
    if (state === this._LINKING_TO_OUTGOING) {
      Assert.isTrue(firstOut !== null, "found null for first outgoing dirEdge");
      Assert.isTrue(firstOut.getEdgeRing() === er, "unable to link last incoming dirEdge");
      incoming.setNextMin(firstOut);
    }
  }
  getOutgoingDegree() {
    if (arguments.length === 0) {
      let degree = 0;
      for (let it = this.iterator(); it.hasNext(); ) {
        const de = it.next();
        if (de.isInResult()) degree++;
      }
      return degree;
    } else if (arguments.length === 1) {
      const er = arguments[0];
      let degree = 0;
      for (let it = this.iterator(); it.hasNext(); ) {
        const de = it.next();
        if (de.getEdgeRing() === er) degree++;
      }
      return degree;
    }
  }
  getLabel() {
    return this._label;
  }
  findCoveredLineEdges() {
    let startLoc = Location.NONE;
    for (let it = this.iterator(); it.hasNext(); ) {
      const nextOut = it.next();
      const nextIn = nextOut.getSym();
      if (!nextOut.isLineEdge()) {
        if (nextOut.isInResult()) {
          startLoc = Location.INTERIOR;
          break;
        }
        if (nextIn.isInResult()) {
          startLoc = Location.EXTERIOR;
          break;
        }
      }
    }
    if (startLoc === Location.NONE) return null;
    let currLoc = startLoc;
    for (let it = this.iterator(); it.hasNext(); ) {
      const nextOut = it.next();
      const nextIn = nextOut.getSym();
      if (nextOut.isLineEdge()) {
        nextOut.getEdge().setCovered(currLoc === Location.INTERIOR);
      } else {
        if (nextOut.isInResult()) currLoc = Location.EXTERIOR;
        if (nextIn.isInResult()) currLoc = Location.INTERIOR;
      }
    }
  }
  computeLabelling(geom) {
    super.computeLabelling.call(this, geom);
    this._label = new Label(Location.NONE);
    for (let it = this.iterator(); it.hasNext(); ) {
      const ee = it.next();
      const e = ee.getEdge();
      const eLabel = e.getLabel();
      for (let i = 0; i < 2; i++) {
        const eLoc = eLabel.getLocation(i);
        if (eLoc === Location.INTERIOR || eLoc === Location.BOUNDARY) this._label.setLocation(i, Location.INTERIOR);
      }
    }
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/GraphComponent.js
var GraphComponent = class _GraphComponent {
  constructor() {
    _GraphComponent.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._label = null;
    this._isInResult = false;
    this._isCovered = false;
    this._isCoveredSet = false;
    this._isVisited = false;
    if (arguments.length === 0) {
    } else if (arguments.length === 1) {
      const label = arguments[0];
      this._label = label;
    }
  }
  setVisited(isVisited) {
    this._isVisited = isVisited;
  }
  setInResult(isInResult) {
    this._isInResult = isInResult;
  }
  isCovered() {
    return this._isCovered;
  }
  isCoveredSet() {
    return this._isCoveredSet;
  }
  setLabel(label) {
    this._label = label;
  }
  getLabel() {
    return this._label;
  }
  setCovered(isCovered) {
    this._isCovered = isCovered;
    this._isCoveredSet = true;
  }
  updateIM(im) {
    Assert.isTrue(this._label.getGeometryCount() >= 2, "found partial label");
    this.computeIM(im);
  }
  isInResult() {
    return this._isInResult;
  }
  isVisited() {
    return this._isVisited;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/Node.js
var Node = class _Node extends GraphComponent {
  constructor() {
    super();
    _Node.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._coord = null;
    this._edges = null;
    const coord = arguments[0], edges = arguments[1];
    this._coord = coord;
    this._edges = edges;
    this._label = new Label(0, Location.NONE);
  }
  isIncidentEdgeInResult() {
    for (let it = this.getEdges().getEdges().iterator(); it.hasNext(); ) {
      const de = it.next();
      if (de.getEdge().isInResult()) return true;
    }
    return false;
  }
  isIsolated() {
    return this._label.getGeometryCount() === 1;
  }
  getCoordinate() {
    return this._coord;
  }
  print(out) {
    out.println("node " + this._coord + " lbl: " + this._label);
  }
  computeIM(im) {
  }
  computeMergedLocation(label2, eltIndex) {
    let loc = Location.NONE;
    loc = this._label.getLocation(eltIndex);
    if (!label2.isNull(eltIndex)) {
      const nLoc = label2.getLocation(eltIndex);
      if (loc !== Location.BOUNDARY) loc = nLoc;
    }
    return loc;
  }
  setLabel() {
    if (arguments.length === 2 && (Number.isInteger(arguments[1]) && Number.isInteger(arguments[0]))) {
      const argIndex = arguments[0], onLocation = arguments[1];
      if (this._label === null)
        this._label = new Label(argIndex, onLocation);
      else this._label.setLocation(argIndex, onLocation);
    } else {
      return super.setLabel.apply(this, arguments);
    }
  }
  getEdges() {
    return this._edges;
  }
  mergeLabel() {
    if (arguments[0] instanceof _Node) {
      const n = arguments[0];
      this.mergeLabel(n._label);
    } else if (arguments[0] instanceof Label) {
      const label2 = arguments[0];
      for (let i = 0; i < 2; i++) {
        const loc = this.computeMergedLocation(label2, i);
        const thisLoc = this._label.getLocation(i);
        if (thisLoc === Location.NONE) this._label.setLocation(i, loc);
      }
    }
  }
  add(e) {
    this._edges.insert(e);
    e.setNode(this);
  }
  setLabelBoundary(argIndex) {
    if (this._label === null) return null;
    let loc = Location.NONE;
    if (this._label !== null) loc = this._label.getLocation(argIndex);
    let newLoc = null;
    switch (loc) {
      case Location.BOUNDARY:
        newLoc = Location.INTERIOR;
        break;
      case Location.INTERIOR:
        newLoc = Location.BOUNDARY;
        break;
      default:
        newLoc = Location.BOUNDARY;
        break;
    }
    this._label.setLocation(argIndex, newLoc);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/NodeFactory.js
var NodeFactory = class {
  createNode(coord) {
    return new Node(coord, null);
  }
};

// node_modules/jsts/org/locationtech/jts/operation/overlay/OverlayNodeFactory.js
var OverlayNodeFactory = class extends NodeFactory {
  constructor() {
    super();
  }
  createNode(coord) {
    return new Node(coord, new DirectedEdgeStar());
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/NodeMap.js
var NodeMap = class _NodeMap {
  constructor() {
    _NodeMap.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.nodeMap = new TreeMap();
    this.nodeFact = null;
    const nodeFact = arguments[0];
    this.nodeFact = nodeFact;
  }
  find(coord) {
    return this.nodeMap.get(coord);
  }
  addNode() {
    if (arguments[0] instanceof Coordinate) {
      const coord = arguments[0];
      let node = this.nodeMap.get(coord);
      if (node === null) {
        node = this.nodeFact.createNode(coord);
        this.nodeMap.put(coord, node);
      }
      return node;
    } else if (arguments[0] instanceof Node) {
      const n = arguments[0];
      const node = this.nodeMap.get(n.getCoordinate());
      if (node === null) {
        this.nodeMap.put(n.getCoordinate(), n);
        return n;
      }
      node.mergeLabel(n);
      return node;
    }
  }
  print(out) {
    for (let it = this.iterator(); it.hasNext(); ) {
      const n = it.next();
      n.print(out);
    }
  }
  iterator() {
    return this.nodeMap.values().iterator();
  }
  values() {
    return this.nodeMap.values();
  }
  getBoundaryNodes(geomIndex) {
    const bdyNodes = new ArrayList();
    for (let i = this.iterator(); i.hasNext(); ) {
      const node = i.next();
      if (node.getLabel().getLocation(geomIndex) === Location.BOUNDARY) bdyNodes.add(node);
    }
    return bdyNodes;
  }
  add(e) {
    const p = e.getCoordinate();
    const n = this.addNode(p);
    n.add(e);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/EdgeEnd.js
var EdgeEnd = class _EdgeEnd {
  constructor() {
    _EdgeEnd.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._edge = null;
    this._label = null;
    this._node = null;
    this._p0 = null;
    this._p1 = null;
    this._dx = null;
    this._dy = null;
    this._quadrant = null;
    if (arguments.length === 1) {
      const edge = arguments[0];
      this._edge = edge;
    } else if (arguments.length === 3) {
      const edge = arguments[0], p0 = arguments[1], p1 = arguments[2];
      _EdgeEnd.constructor_.call(this, edge, p0, p1, null);
    } else if (arguments.length === 4) {
      const edge = arguments[0], p0 = arguments[1], p1 = arguments[2], label = arguments[3];
      _EdgeEnd.constructor_.call(this, edge);
      this.init(p0, p1);
      this._label = label;
    }
  }
  compareDirection(e) {
    if (this._dx === e._dx && this._dy === e._dy) return 0;
    if (this._quadrant > e._quadrant) return 1;
    if (this._quadrant < e._quadrant) return -1;
    return Orientation.index(e._p0, e._p1, this._p1);
  }
  getDy() {
    return this._dy;
  }
  getCoordinate() {
    return this._p0;
  }
  setNode(node) {
    this._node = node;
  }
  print(out) {
    const angle = Math.atan2(this._dy, this._dx);
    const className = this.getClass().getName();
    const lastDotPos = className.lastIndexOf(".");
    const name = className.substring(lastDotPos + 1);
    out.print("  " + name + ": " + this._p0 + " - " + this._p1 + " " + this._quadrant + ":" + angle + "   " + this._label);
  }
  compareTo(obj) {
    const e = obj;
    return this.compareDirection(e);
  }
  getDirectedCoordinate() {
    return this._p1;
  }
  getDx() {
    return this._dx;
  }
  getLabel() {
    return this._label;
  }
  getEdge() {
    return this._edge;
  }
  getQuadrant() {
    return this._quadrant;
  }
  getNode() {
    return this._node;
  }
  toString() {
    const angle = Math.atan2(this._dy, this._dx);
    const className = this.getClass().getName();
    const lastDotPos = className.lastIndexOf(".");
    const name = className.substring(lastDotPos + 1);
    return "  " + name + ": " + this._p0 + " - " + this._p1 + " " + this._quadrant + ":" + angle + "   " + this._label;
  }
  computeLabel(boundaryNodeRule) {
  }
  init(p0, p1) {
    this._p0 = p0;
    this._p1 = p1;
    this._dx = p1.x - p0.x;
    this._dy = p1.y - p0.y;
    this._quadrant = Quadrant.quadrant(this._dx, this._dy);
    Assert.isTrue(!(this._dx === 0 && this._dy === 0), "EdgeEnd with identical endpoints found");
  }
  get interfaces_() {
    return [Comparable];
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/DirectedEdge.js
var DirectedEdge = class _DirectedEdge extends EdgeEnd {
  constructor() {
    super();
    _DirectedEdge.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._isForward = null;
    this._isInResult = false;
    this._isVisited = false;
    this._sym = null;
    this._next = null;
    this._nextMin = null;
    this._edgeRing = null;
    this._minEdgeRing = null;
    this._depth = [0, -999, -999];
    const edge = arguments[0], isForward = arguments[1];
    EdgeEnd.constructor_.call(this, edge);
    this._isForward = isForward;
    if (isForward) {
      this.init(edge.getCoordinate(0), edge.getCoordinate(1));
    } else {
      const n = edge.getNumPoints() - 1;
      this.init(edge.getCoordinate(n), edge.getCoordinate(n - 1));
    }
    this.computeDirectedLabel();
  }
  static depthFactor(currLocation, nextLocation) {
    if (currLocation === Location.EXTERIOR && nextLocation === Location.INTERIOR) return 1;
    else if (currLocation === Location.INTERIOR && nextLocation === Location.EXTERIOR) return -1;
    return 0;
  }
  getNextMin() {
    return this._nextMin;
  }
  getDepth(position) {
    return this._depth[position];
  }
  setVisited(isVisited) {
    this._isVisited = isVisited;
  }
  computeDirectedLabel() {
    this._label = new Label(this._edge.getLabel());
    if (!this._isForward) this._label.flip();
  }
  getNext() {
    return this._next;
  }
  setDepth(position, depthVal) {
    if (this._depth[position] !== -999) {
      if (this._depth[position] !== depthVal) throw new TopologyException("assigned depths do not match", this.getCoordinate());
    }
    this._depth[position] = depthVal;
  }
  isInteriorAreaEdge() {
    let isInteriorAreaEdge = true;
    for (let i = 0; i < 2; i++)
      if (!(this._label.isArea(i) && this._label.getLocation(i, Position.LEFT) === Location.INTERIOR && this._label.getLocation(i, Position.RIGHT) === Location.INTERIOR))
        isInteriorAreaEdge = false;
    return isInteriorAreaEdge;
  }
  setNextMin(nextMin) {
    this._nextMin = nextMin;
  }
  print(out) {
    super.print.call(this, out);
    out.print(" " + this._depth[Position.LEFT] + "/" + this._depth[Position.RIGHT]);
    out.print(" (" + this.getDepthDelta() + ")");
    if (this._isInResult) out.print(" inResult");
  }
  setMinEdgeRing(minEdgeRing) {
    this._minEdgeRing = minEdgeRing;
  }
  isLineEdge() {
    const isLine = this._label.isLine(0) || this._label.isLine(1);
    const isExteriorIfArea0 = !this._label.isArea(0) || this._label.allPositionsEqual(0, Location.EXTERIOR);
    const isExteriorIfArea1 = !this._label.isArea(1) || this._label.allPositionsEqual(1, Location.EXTERIOR);
    return isLine && isExteriorIfArea0 && isExteriorIfArea1;
  }
  setEdgeRing(edgeRing) {
    this._edgeRing = edgeRing;
  }
  getMinEdgeRing() {
    return this._minEdgeRing;
  }
  getDepthDelta() {
    let depthDelta = this._edge.getDepthDelta();
    if (!this._isForward) depthDelta = -depthDelta;
    return depthDelta;
  }
  setInResult(isInResult) {
    this._isInResult = isInResult;
  }
  getSym() {
    return this._sym;
  }
  isForward() {
    return this._isForward;
  }
  getEdge() {
    return this._edge;
  }
  printEdge(out) {
    this.print(out);
    out.print(" ");
    if (this._isForward) this._edge.print(out);
    else this._edge.printReverse(out);
  }
  setSym(de) {
    this._sym = de;
  }
  setVisitedEdge(isVisited) {
    this.setVisited(isVisited);
    this._sym.setVisited(isVisited);
  }
  setEdgeDepths(position, depth) {
    let depthDelta = this.getEdge().getDepthDelta();
    if (!this._isForward) depthDelta = -depthDelta;
    let directionFactor = 1;
    if (position === Position.LEFT) directionFactor = -1;
    const oppositePos = Position.opposite(position);
    const delta = depthDelta * directionFactor;
    const oppositeDepth = depth + delta;
    this.setDepth(position, depth);
    this.setDepth(oppositePos, oppositeDepth);
  }
  getEdgeRing() {
    return this._edgeRing;
  }
  isInResult() {
    return this._isInResult;
  }
  setNext(next) {
    this._next = next;
  }
  isVisited() {
    return this._isVisited;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/PlanarGraph.js
var PlanarGraph = class _PlanarGraph {
  constructor() {
    _PlanarGraph.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._edges = new ArrayList();
    this._nodes = null;
    this._edgeEndList = new ArrayList();
    if (arguments.length === 0) {
      this._nodes = new NodeMap(new NodeFactory());
    } else if (arguments.length === 1) {
      const nodeFact = arguments[0];
      this._nodes = new NodeMap(nodeFact);
    }
  }
  static linkResultDirectedEdges(nodes) {
    for (let nodeit = nodes.iterator(); nodeit.hasNext(); ) {
      const node = nodeit.next();
      node.getEdges().linkResultDirectedEdges();
    }
  }
  printEdges(out) {
    out.println("Edges:");
    for (let i = 0; i < this._edges.size(); i++) {
      out.println("edge " + i + ":");
      const e = this._edges.get(i);
      e.print(out);
      e.eiList.print(out);
    }
  }
  find(coord) {
    return this._nodes.find(coord);
  }
  addNode() {
    if (arguments[0] instanceof Node) {
      const node = arguments[0];
      return this._nodes.addNode(node);
    } else if (arguments[0] instanceof Coordinate) {
      const coord = arguments[0];
      return this._nodes.addNode(coord);
    }
  }
  getNodeIterator() {
    return this._nodes.iterator();
  }
  linkResultDirectedEdges() {
    for (let nodeit = this._nodes.iterator(); nodeit.hasNext(); ) {
      const node = nodeit.next();
      node.getEdges().linkResultDirectedEdges();
    }
  }
  debugPrintln(o) {
    System.out.println(o);
  }
  isBoundaryNode(geomIndex, coord) {
    const node = this._nodes.find(coord);
    if (node === null) return false;
    const label = node.getLabel();
    if (label !== null && label.getLocation(geomIndex) === Location.BOUNDARY) return true;
    return false;
  }
  linkAllDirectedEdges() {
    for (let nodeit = this._nodes.iterator(); nodeit.hasNext(); ) {
      const node = nodeit.next();
      node.getEdges().linkAllDirectedEdges();
    }
  }
  matchInSameDirection(p0, p1, ep0, ep1) {
    if (!p0.equals(ep0)) return false;
    if (Orientation.index(p0, p1, ep1) === Orientation.COLLINEAR && Quadrant.quadrant(p0, p1) === Quadrant.quadrant(ep0, ep1)) return true;
    return false;
  }
  getEdgeEnds() {
    return this._edgeEndList;
  }
  debugPrint(o) {
    System.out.print(o);
  }
  getEdgeIterator() {
    return this._edges.iterator();
  }
  findEdgeInSameDirection(p0, p1) {
    for (let i = 0; i < this._edges.size(); i++) {
      const e = this._edges.get(i);
      const eCoord = e.getCoordinates();
      if (this.matchInSameDirection(p0, p1, eCoord[0], eCoord[1])) return e;
      if (this.matchInSameDirection(p0, p1, eCoord[eCoord.length - 1], eCoord[eCoord.length - 2])) return e;
    }
    return null;
  }
  insertEdge(e) {
    this._edges.add(e);
  }
  findEdgeEnd(e) {
    for (let i = this.getEdgeEnds().iterator(); i.hasNext(); ) {
      const ee = i.next();
      if (ee.getEdge() === e) return ee;
    }
    return null;
  }
  addEdges(edgesToAdd) {
    for (let it = edgesToAdd.iterator(); it.hasNext(); ) {
      const e = it.next();
      this._edges.add(e);
      const de1 = new DirectedEdge(e, true);
      const de2 = new DirectedEdge(e, false);
      de1.setSym(de2);
      de2.setSym(de1);
      this.add(de1);
      this.add(de2);
    }
  }
  add(e) {
    this._nodes.add(e);
    this._edgeEndList.add(e);
  }
  getNodes() {
    return this._nodes.values();
  }
  findEdge(p0, p1) {
    for (let i = 0; i < this._edges.size(); i++) {
      const e = this._edges.get(i);
      const eCoord = e.getCoordinates();
      if (p0.equals(eCoord[0]) && p1.equals(eCoord[1])) return e;
    }
    return null;
  }
};

// node_modules/jsts/org/locationtech/jts/operation/valid/ConnectedInteriorTester.js
var ConnectedInteriorTester = class _ConnectedInteriorTester {
  constructor() {
    _ConnectedInteriorTester.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._geometryFactory = new GeometryFactory();
    this._geomGraph = null;
    this._disconnectedRingcoord = null;
    const geomGraph = arguments[0];
    this._geomGraph = geomGraph;
  }
  static findDifferentPoint(coord, pt) {
    for (let i = 0; i < coord.length; i++)
      if (!coord[i].equals(pt)) return coord[i];
    return null;
  }
  visitInteriorRing(ring, graph) {
    if (ring.isEmpty()) return null;
    const pts = ring.getCoordinates();
    const pt0 = pts[0];
    const pt1 = _ConnectedInteriorTester.findDifferentPoint(pts, pt0);
    const e = graph.findEdgeInSameDirection(pt0, pt1);
    const de = graph.findEdgeEnd(e);
    let intDe = null;
    if (de.getLabel().getLocation(0, Position.RIGHT) === Location.INTERIOR)
      intDe = de;
    else if (de.getSym().getLabel().getLocation(0, Position.RIGHT) === Location.INTERIOR)
      intDe = de.getSym();
    Assert.isTrue(intDe !== null, "unable to find dirEdge with Interior on RHS");
    this.visitLinkedDirectedEdges(intDe);
  }
  visitShellInteriors(g, graph) {
    if (g instanceof Polygon) {
      const p = g;
      this.visitInteriorRing(p.getExteriorRing(), graph);
    }
    if (g instanceof MultiPolygon) {
      const mp = g;
      for (let i = 0; i < mp.getNumGeometries(); i++) {
        const p = mp.getGeometryN(i);
        this.visitInteriorRing(p.getExteriorRing(), graph);
      }
    }
  }
  getCoordinate() {
    return this._disconnectedRingcoord;
  }
  setInteriorEdgesInResult(graph) {
    for (let it = graph.getEdgeEnds().iterator(); it.hasNext(); ) {
      const de = it.next();
      if (de.getLabel().getLocation(0, Position.RIGHT) === Location.INTERIOR)
        de.setInResult(true);
    }
  }
  visitLinkedDirectedEdges(start) {
    const startDe = start;
    let de = start;
    do {
      Assert.isTrue(de !== null, "found null Directed Edge");
      de.setVisited(true);
      de = de.getNext();
    } while (de !== startDe);
  }
  buildEdgeRings(dirEdges) {
    const edgeRings = new ArrayList();
    for (let it = dirEdges.iterator(); it.hasNext(); ) {
      const de = it.next();
      if (de.isInResult() && de.getEdgeRing() === null) {
        const er = new MaximalEdgeRing(de, this._geometryFactory);
        er.linkDirectedEdgesForMinimalEdgeRings();
        const minEdgeRings = er.buildMinimalRings();
        edgeRings.addAll(minEdgeRings);
      }
    }
    return edgeRings;
  }
  hasUnvisitedShellEdge(edgeRings) {
    for (let i = 0; i < edgeRings.size(); i++) {
      const er = edgeRings.get(i);
      if (er.isHole()) continue;
      const edges = er.getEdges();
      let de = edges.get(0);
      if (de.getLabel().getLocation(0, Position.RIGHT) !== Location.INTERIOR) continue;
      for (let j = 0; j < edges.size(); j++) {
        de = edges.get(j);
        if (!de.isVisited()) {
          this._disconnectedRingcoord = de.getCoordinate();
          return true;
        }
      }
    }
    return false;
  }
  isInteriorsConnected() {
    const splitEdges = new ArrayList();
    this._geomGraph.computeSplitEdges(splitEdges);
    const graph = new PlanarGraph(new OverlayNodeFactory());
    graph.addEdges(splitEdges);
    this.setInteriorEdgesInResult(graph);
    graph.linkResultDirectedEdges();
    const edgeRings = this.buildEdgeRings(graph.getEdgeEnds());
    this.visitShellInteriors(this._geomGraph.getGeometry(), graph);
    return !this.hasUnvisitedShellEdge(edgeRings);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/index/MonotoneChain.js
var MonotoneChain = class _MonotoneChain {
  constructor() {
    _MonotoneChain.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.mce = null;
    this.chainIndex = null;
    const mce = arguments[0], chainIndex = arguments[1];
    this.mce = mce;
    this.chainIndex = chainIndex;
  }
  computeIntersections(mc, si) {
    this.mce.computeIntersectsForChain(this.chainIndex, mc.mce, mc.chainIndex, si);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/index/SweepLineEvent.js
var SweepLineEvent = class _SweepLineEvent {
  constructor() {
    _SweepLineEvent.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._label = null;
    this._xValue = null;
    this._eventType = null;
    this._insertEvent = null;
    this._deleteEventIndex = null;
    this._obj = null;
    if (arguments.length === 2) {
      const x = arguments[0], insertEvent = arguments[1];
      this._eventType = _SweepLineEvent.DELETE;
      this._xValue = x;
      this._insertEvent = insertEvent;
    } else if (arguments.length === 3) {
      const label = arguments[0], x = arguments[1], obj = arguments[2];
      this._eventType = _SweepLineEvent.INSERT;
      this._label = label;
      this._xValue = x;
      this._obj = obj;
    }
  }
  isDelete() {
    return this._eventType === _SweepLineEvent.DELETE;
  }
  setDeleteEventIndex(deleteEventIndex) {
    this._deleteEventIndex = deleteEventIndex;
  }
  getObject() {
    return this._obj;
  }
  compareTo(o) {
    const pe = o;
    if (this._xValue < pe._xValue) return -1;
    if (this._xValue > pe._xValue) return 1;
    if (this._eventType < pe._eventType) return -1;
    if (this._eventType > pe._eventType) return 1;
    return 0;
  }
  getInsertEvent() {
    return this._insertEvent;
  }
  isInsert() {
    return this._eventType === _SweepLineEvent.INSERT;
  }
  isSameLabel(ev) {
    if (this._label === null) return false;
    return this._label === ev._label;
  }
  getDeleteEventIndex() {
    return this._deleteEventIndex;
  }
  get interfaces_() {
    return [Comparable];
  }
};
SweepLineEvent.INSERT = 1;
SweepLineEvent.DELETE = 2;

// node_modules/jsts/org/locationtech/jts/geomgraph/index/EdgeSetIntersector.js
var EdgeSetIntersector = class {
};

// node_modules/jsts/org/locationtech/jts/geomgraph/index/SegmentIntersector.js
var SegmentIntersector = class _SegmentIntersector {
  constructor() {
    _SegmentIntersector.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._hasIntersection = false;
    this._hasProper = false;
    this._hasProperInterior = false;
    this._properIntersectionPoint = null;
    this._li = null;
    this._includeProper = null;
    this._recordIsolated = null;
    this._isSelfIntersection = null;
    this._numIntersections = 0;
    this.numTests = 0;
    this._bdyNodes = null;
    this._isDone = false;
    this._isDoneWhenProperInt = false;
    const li = arguments[0], includeProper = arguments[1], recordIsolated = arguments[2];
    this._li = li;
    this._includeProper = includeProper;
    this._recordIsolated = recordIsolated;
  }
  static isAdjacentSegments(i1, i2) {
    return Math.abs(i1 - i2) === 1;
  }
  isTrivialIntersection(e0, segIndex0, e1, segIndex1) {
    if (e0 === e1) {
      if (this._li.getIntersectionNum() === 1) {
        if (_SegmentIntersector.isAdjacentSegments(segIndex0, segIndex1)) return true;
        if (e0.isClosed()) {
          const maxSegIndex = e0.getNumPoints() - 1;
          if (segIndex0 === 0 && segIndex1 === maxSegIndex || segIndex1 === 0 && segIndex0 === maxSegIndex)
            return true;
        }
      }
    }
    return false;
  }
  getProperIntersectionPoint() {
    return this._properIntersectionPoint;
  }
  setIsDoneIfProperInt(isDoneWhenProperInt) {
    this._isDoneWhenProperInt = isDoneWhenProperInt;
  }
  hasProperInteriorIntersection() {
    return this._hasProperInterior;
  }
  isBoundaryPointInternal(li, bdyNodes) {
    for (let i = bdyNodes.iterator(); i.hasNext(); ) {
      const node = i.next();
      const pt = node.getCoordinate();
      if (li.isIntersection(pt)) return true;
    }
    return false;
  }
  hasProperIntersection() {
    return this._hasProper;
  }
  hasIntersection() {
    return this._hasIntersection;
  }
  isDone() {
    return this._isDone;
  }
  isBoundaryPoint(li, bdyNodes) {
    if (bdyNodes === null) return false;
    if (this.isBoundaryPointInternal(li, bdyNodes[0])) return true;
    if (this.isBoundaryPointInternal(li, bdyNodes[1])) return true;
    return false;
  }
  setBoundaryNodes(bdyNodes0, bdyNodes1) {
    this._bdyNodes = new Array(2).fill(null);
    this._bdyNodes[0] = bdyNodes0;
    this._bdyNodes[1] = bdyNodes1;
  }
  addIntersections(e0, segIndex0, e1, segIndex1) {
    if (e0 === e1 && segIndex0 === segIndex1) return null;
    this.numTests++;
    const p00 = e0.getCoordinates()[segIndex0];
    const p01 = e0.getCoordinates()[segIndex0 + 1];
    const p10 = e1.getCoordinates()[segIndex1];
    const p11 = e1.getCoordinates()[segIndex1 + 1];
    this._li.computeIntersection(p00, p01, p10, p11);
    if (this._li.hasIntersection()) {
      if (this._recordIsolated) {
        e0.setIsolated(false);
        e1.setIsolated(false);
      }
      this._numIntersections++;
      if (!this.isTrivialIntersection(e0, segIndex0, e1, segIndex1)) {
        this._hasIntersection = true;
        if (this._includeProper || !this._li.isProper()) {
          e0.addIntersections(this._li, segIndex0, 0);
          e1.addIntersections(this._li, segIndex1, 1);
        }
        if (this._li.isProper()) {
          this._properIntersectionPoint = this._li.getIntersection(0).copy();
          this._hasProper = true;
          if (this._isDoneWhenProperInt)
            this._isDone = true;
          if (!this.isBoundaryPoint(this._li, this._bdyNodes)) this._hasProperInterior = true;
        }
      }
    }
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/index/SimpleMCSweepLineIntersector.js
var SimpleMCSweepLineIntersector = class _SimpleMCSweepLineIntersector extends EdgeSetIntersector {
  constructor() {
    super();
    _SimpleMCSweepLineIntersector.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.events = new ArrayList();
    this.nOverlaps = null;
  }
  prepareEvents() {
    Collections_default.sort(this.events);
    for (let i = 0; i < this.events.size(); i++) {
      const ev = this.events.get(i);
      if (ev.isDelete())
        ev.getInsertEvent().setDeleteEventIndex(i);
    }
  }
  computeIntersections() {
    if (arguments.length === 1) {
      const si = arguments[0];
      this.nOverlaps = 0;
      this.prepareEvents();
      for (let i = 0; i < this.events.size(); i++) {
        const ev = this.events.get(i);
        if (ev.isInsert())
          this.processOverlaps(i, ev.getDeleteEventIndex(), ev, si);
        if (si.isDone())
          break;
      }
    } else if (arguments.length === 3) {
      if (arguments[2] instanceof SegmentIntersector && (hasInterface_default(arguments[0], List) && hasInterface_default(arguments[1], List))) {
        const edges0 = arguments[0], edges1 = arguments[1], si = arguments[2];
        this.addEdges(edges0, edges0);
        this.addEdges(edges1, edges1);
        this.computeIntersections(si);
      } else if (typeof arguments[2] === "boolean" && (hasInterface_default(arguments[0], List) && arguments[1] instanceof SegmentIntersector)) {
        const edges = arguments[0], si = arguments[1], testAllSegments = arguments[2];
        if (testAllSegments) this.addEdges(edges, null);
        else this.addEdges(edges);
        this.computeIntersections(si);
      }
    }
  }
  addEdge(edge, edgeSet) {
    const mce = edge.getMonotoneChainEdge();
    const startIndex = mce.getStartIndexes();
    for (let i = 0; i < startIndex.length - 1; i++) {
      const mc = new MonotoneChain(mce, i);
      const insertEvent = new SweepLineEvent(edgeSet, mce.getMinX(i), mc);
      this.events.add(insertEvent);
      this.events.add(new SweepLineEvent(mce.getMaxX(i), insertEvent));
    }
  }
  processOverlaps(start, end, ev0, si) {
    const mc0 = ev0.getObject();
    for (let i = start; i < end; i++) {
      const ev1 = this.events.get(i);
      if (ev1.isInsert()) {
        const mc1 = ev1.getObject();
        if (!ev0.isSameLabel(ev1)) {
          mc0.computeIntersections(mc1, si);
          this.nOverlaps++;
        }
      }
    }
  }
  addEdges() {
    if (arguments.length === 1) {
      const edges = arguments[0];
      for (let i = edges.iterator(); i.hasNext(); ) {
        const edge = i.next();
        this.addEdge(edge, edge);
      }
    } else if (arguments.length === 2) {
      const edges = arguments[0], edgeSet = arguments[1];
      for (let i = edges.iterator(); i.hasNext(); ) {
        const edge = i.next();
        this.addEdge(edge, edgeSet);
      }
    }
  }
};

// node_modules/jsts/org/locationtech/jts/index/ItemVisitor.js
var ItemVisitor = class {
  visitItem(item) {
  }
};

// node_modules/jsts/org/locationtech/jts/index/intervalrtree/IntervalRTreeNode.js
var IntervalRTreeNode = class _IntervalRTreeNode {
  constructor() {
    _IntervalRTreeNode.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._min = Double.POSITIVE_INFINITY;
    this._max = Double.NEGATIVE_INFINITY;
  }
  getMin() {
    return this._min;
  }
  intersects(queryMin, queryMax) {
    if (this._min > queryMax || this._max < queryMin) return false;
    return true;
  }
  getMax() {
    return this._max;
  }
  toString() {
    return WKTWriter.toLineString(new Coordinate(this._min, 0), new Coordinate(this._max, 0));
  }
};
var NodeComparator = class {
  compare(o1, o2) {
    const n1 = o1;
    const n2 = o2;
    const mid1 = (n1._min + n1._max) / 2;
    const mid2 = (n2._min + n2._max) / 2;
    if (mid1 < mid2) return -1;
    if (mid1 > mid2) return 1;
    return 0;
  }
  get interfaces_() {
    return [Comparator];
  }
};
IntervalRTreeNode.NodeComparator = NodeComparator;

// node_modules/jsts/org/locationtech/jts/index/intervalrtree/IntervalRTreeLeafNode.js
var IntervalRTreeLeafNode = class _IntervalRTreeLeafNode extends IntervalRTreeNode {
  constructor() {
    super();
    _IntervalRTreeLeafNode.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._item = null;
    const min = arguments[0], max = arguments[1], item = arguments[2];
    this._min = min;
    this._max = max;
    this._item = item;
  }
  query(queryMin, queryMax, visitor) {
    if (!this.intersects(queryMin, queryMax)) return null;
    visitor.visitItem(this._item);
  }
};

// node_modules/jsts/org/locationtech/jts/index/intervalrtree/IntervalRTreeBranchNode.js
var IntervalRTreeBranchNode = class _IntervalRTreeBranchNode extends IntervalRTreeNode {
  constructor() {
    super();
    _IntervalRTreeBranchNode.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._node1 = null;
    this._node2 = null;
    const n1 = arguments[0], n2 = arguments[1];
    this._node1 = n1;
    this._node2 = n2;
    this.buildExtent(this._node1, this._node2);
  }
  buildExtent(n1, n2) {
    this._min = Math.min(n1._min, n2._min);
    this._max = Math.max(n1._max, n2._max);
  }
  query(queryMin, queryMax, visitor) {
    if (!this.intersects(queryMin, queryMax))
      return null;
    if (this._node1 !== null) this._node1.query(queryMin, queryMax, visitor);
    if (this._node2 !== null) this._node2.query(queryMin, queryMax, visitor);
  }
};

// node_modules/jsts/org/locationtech/jts/index/intervalrtree/SortedPackedIntervalRTree.js
var SortedPackedIntervalRTree = class _SortedPackedIntervalRTree {
  constructor() {
    _SortedPackedIntervalRTree.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._leaves = new ArrayList();
    this._root = null;
    this._level = 0;
  }
  buildTree() {
    Collections_default.sort(this._leaves, new IntervalRTreeNode.NodeComparator());
    let src = this._leaves;
    let temp = null;
    let dest = new ArrayList();
    while (true) {
      this.buildLevel(src, dest);
      if (dest.size() === 1) return dest.get(0);
      temp = src;
      src = dest;
      dest = temp;
    }
  }
  insert(min, max, item) {
    if (this._root !== null) throw new IllegalStateException("Index cannot be added to once it has been queried");
    this._leaves.add(new IntervalRTreeLeafNode(min, max, item));
  }
  query(min, max, visitor) {
    this.init();
    if (this._root === null) return null;
    this._root.query(min, max, visitor);
  }
  buildRoot() {
    if (this._root !== null) return null;
    this._root = this.buildTree();
  }
  printNode(node) {
    System.out.println(WKTWriter.toLineString(new Coordinate(node._min, this._level), new Coordinate(node._max, this._level)));
  }
  init() {
    if (this._root !== null) return null;
    if (this._leaves.size() === 0) return null;
    this.buildRoot();
  }
  buildLevel(src, dest) {
    this._level++;
    dest.clear();
    for (let i = 0; i < src.size(); i += 2) {
      const n1 = src.get(i);
      const n2 = i + 1 < src.size() ? src.get(i) : null;
      if (n2 === null) {
        dest.add(n1);
      } else {
        const node = new IntervalRTreeBranchNode(src.get(i), src.get(i + 1));
        dest.add(node);
      }
    }
  }
};

// node_modules/jsts/org/locationtech/jts/index/ArrayListVisitor.js
var ArrayListVisitor = class _ArrayListVisitor {
  constructor() {
    _ArrayListVisitor.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._items = new ArrayList();
  }
  visitItem(item) {
    this._items.add(item);
  }
  getItems() {
    return this._items;
  }
  get interfaces_() {
    return [ItemVisitor];
  }
};

// node_modules/jsts/org/locationtech/jts/algorithm/locate/IndexedPointInAreaLocator.js
var IndexedPointInAreaLocator = class _IndexedPointInAreaLocator {
  constructor() {
    _IndexedPointInAreaLocator.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._geom = null;
    this._index = null;
    const g = arguments[0];
    if (!(hasInterface_default(g, Polygonal) || g instanceof LinearRing)) throw new IllegalArgumentException("Argument must be Polygonal or LinearRing");
    this._geom = g;
  }
  locate(p) {
    if (this._index === null) {
      this._index = new IntervalIndexedGeometry(this._geom);
      this._geom = null;
    }
    const rcc = new RayCrossingCounter(p);
    const visitor = new SegmentVisitor(rcc);
    this._index.query(p.y, p.y, visitor);
    return rcc.getLocation();
  }
  get interfaces_() {
    return [PointOnGeometryLocator];
  }
};
var SegmentVisitor = class _SegmentVisitor {
  constructor() {
    _SegmentVisitor.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._counter = null;
    const counter = arguments[0];
    this._counter = counter;
  }
  visitItem(item) {
    const seg = item;
    this._counter.countSegment(seg.getCoordinate(0), seg.getCoordinate(1));
  }
  get interfaces_() {
    return [ItemVisitor];
  }
};
var IntervalIndexedGeometry = class _IntervalIndexedGeometry {
  constructor() {
    _IntervalIndexedGeometry.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._isEmpty = false;
    this._index = new SortedPackedIntervalRTree();
    const geom = arguments[0];
    if (geom.isEmpty()) this._isEmpty = true;
    else this.init(geom);
  }
  init(geom) {
    const lines = LinearComponentExtracter.getLines(geom);
    for (let i = lines.iterator(); i.hasNext(); ) {
      const line = i.next();
      const pts = line.getCoordinates();
      this.addLine(pts);
    }
  }
  addLine(pts) {
    for (let i = 1; i < pts.length; i++) {
      const seg = new LineSegment(pts[i - 1], pts[i]);
      const min = Math.min(seg.p0.y, seg.p1.y);
      const max = Math.max(seg.p0.y, seg.p1.y);
      this._index.insert(min, max, seg);
    }
  }
  query() {
    if (arguments.length === 2) {
      const min = arguments[0], max = arguments[1];
      if (this._isEmpty) return new ArrayList();
      const visitor = new ArrayListVisitor();
      this._index.query(min, max, visitor);
      return visitor.getItems();
    } else if (arguments.length === 3) {
      const min = arguments[0], max = arguments[1], visitor = arguments[2];
      if (this._isEmpty) return null;
      this._index.query(min, max, visitor);
    }
  }
};
IndexedPointInAreaLocator.SegmentVisitor = SegmentVisitor;
IndexedPointInAreaLocator.IntervalIndexedGeometry = IntervalIndexedGeometry;

// node_modules/jsts/org/locationtech/jts/geomgraph/EdgeIntersection.js
var EdgeIntersection = class _EdgeIntersection {
  constructor() {
    _EdgeIntersection.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.coord = null;
    this.segmentIndex = null;
    this.dist = null;
    const coord = arguments[0], segmentIndex = arguments[1], dist = arguments[2];
    this.coord = new Coordinate(coord);
    this.segmentIndex = segmentIndex;
    this.dist = dist;
  }
  getSegmentIndex() {
    return this.segmentIndex;
  }
  getCoordinate() {
    return this.coord;
  }
  print(out) {
    out.print(this.coord);
    out.print(" seg # = " + this.segmentIndex);
    out.println(" dist = " + this.dist);
  }
  compareTo(obj) {
    const other = obj;
    return this.compare(other.segmentIndex, other.dist);
  }
  isEndPoint(maxSegmentIndex) {
    if (this.segmentIndex === 0 && this.dist === 0) return true;
    if (this.segmentIndex === maxSegmentIndex) return true;
    return false;
  }
  toString() {
    return this.coord + " seg # = " + this.segmentIndex + " dist = " + this.dist;
  }
  getDistance() {
    return this.dist;
  }
  compare(segmentIndex, dist) {
    if (this.segmentIndex < segmentIndex) return -1;
    if (this.segmentIndex > segmentIndex) return 1;
    if (this.dist < dist) return -1;
    if (this.dist > dist) return 1;
    return 0;
  }
  get interfaces_() {
    return [Comparable];
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/EdgeIntersectionList.js
var EdgeIntersectionList = class _EdgeIntersectionList {
  constructor() {
    _EdgeIntersectionList.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._nodeMap = new TreeMap();
    this.edge = null;
    const edge = arguments[0];
    this.edge = edge;
  }
  print(out) {
    out.println("Intersections:");
    for (let it = this.iterator(); it.hasNext(); ) {
      const ei = it.next();
      ei.print(out);
    }
  }
  iterator() {
    return this._nodeMap.values().iterator();
  }
  addSplitEdges(edgeList) {
    this.addEndpoints();
    const it = this.iterator();
    let eiPrev = it.next();
    while (it.hasNext()) {
      const ei = it.next();
      const newEdge = this.createSplitEdge(eiPrev, ei);
      edgeList.add(newEdge);
      eiPrev = ei;
    }
  }
  addEndpoints() {
    const maxSegIndex = this.edge.pts.length - 1;
    this.add(this.edge.pts[0], 0, 0);
    this.add(this.edge.pts[maxSegIndex], maxSegIndex, 0);
  }
  createSplitEdge(ei0, ei1) {
    let npts = ei1.segmentIndex - ei0.segmentIndex + 2;
    const lastSegStartPt = this.edge.pts[ei1.segmentIndex];
    const useIntPt1 = ei1.dist > 0 || !ei1.coord.equals2D(lastSegStartPt);
    if (!useIntPt1)
      npts--;
    const pts = new Array(npts).fill(null);
    let ipt = 0;
    pts[ipt++] = new Coordinate(ei0.coord);
    for (let i = ei0.segmentIndex + 1; i <= ei1.segmentIndex; i++)
      pts[ipt++] = this.edge.pts[i];
    if (useIntPt1) pts[ipt] = ei1.coord;
    return new Edge(pts, new Label(this.edge._label));
  }
  add(intPt, segmentIndex, dist) {
    const eiNew = new EdgeIntersection(intPt, segmentIndex, dist);
    const ei = this._nodeMap.get(eiNew);
    if (ei !== null)
      return ei;
    this._nodeMap.put(eiNew, eiNew);
    return eiNew;
  }
  isIntersection(pt) {
    for (let it = this.iterator(); it.hasNext(); ) {
      const ei = it.next();
      if (ei.coord.equals(pt)) return true;
    }
    return false;
  }
};

// node_modules/jsts/org/locationtech/jts/geom/IntersectionMatrix.js
var IntersectionMatrix = class _IntersectionMatrix {
  constructor() {
    _IntersectionMatrix.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._matrix = null;
    if (arguments.length === 0) {
      this._matrix = Array(3).fill().map(() => Array(3));
      this.setAll(Dimension.FALSE);
    } else if (arguments.length === 1) {
      if (typeof arguments[0] === "string") {
        const elements = arguments[0];
        _IntersectionMatrix.constructor_.call(this);
        this.set(elements);
      } else if (arguments[0] instanceof _IntersectionMatrix) {
        const other = arguments[0];
        _IntersectionMatrix.constructor_.call(this);
        this._matrix[Location.INTERIOR][Location.INTERIOR] = other._matrix[Location.INTERIOR][Location.INTERIOR];
        this._matrix[Location.INTERIOR][Location.BOUNDARY] = other._matrix[Location.INTERIOR][Location.BOUNDARY];
        this._matrix[Location.INTERIOR][Location.EXTERIOR] = other._matrix[Location.INTERIOR][Location.EXTERIOR];
        this._matrix[Location.BOUNDARY][Location.INTERIOR] = other._matrix[Location.BOUNDARY][Location.INTERIOR];
        this._matrix[Location.BOUNDARY][Location.BOUNDARY] = other._matrix[Location.BOUNDARY][Location.BOUNDARY];
        this._matrix[Location.BOUNDARY][Location.EXTERIOR] = other._matrix[Location.BOUNDARY][Location.EXTERIOR];
        this._matrix[Location.EXTERIOR][Location.INTERIOR] = other._matrix[Location.EXTERIOR][Location.INTERIOR];
        this._matrix[Location.EXTERIOR][Location.BOUNDARY] = other._matrix[Location.EXTERIOR][Location.BOUNDARY];
        this._matrix[Location.EXTERIOR][Location.EXTERIOR] = other._matrix[Location.EXTERIOR][Location.EXTERIOR];
      }
    }
  }
  static matches() {
    if (Number.isInteger(arguments[0]) && typeof arguments[1] === "string") {
      const actualDimensionValue = arguments[0], requiredDimensionSymbol = arguments[1];
      if (requiredDimensionSymbol === Dimension.SYM_DONTCARE)
        return true;
      if (requiredDimensionSymbol === Dimension.SYM_TRUE && (actualDimensionValue >= 0 || actualDimensionValue === Dimension.TRUE))
        return true;
      if (requiredDimensionSymbol === Dimension.SYM_FALSE && actualDimensionValue === Dimension.FALSE)
        return true;
      if (requiredDimensionSymbol === Dimension.SYM_P && actualDimensionValue === Dimension.P)
        return true;
      if (requiredDimensionSymbol === Dimension.SYM_L && actualDimensionValue === Dimension.L)
        return true;
      if (requiredDimensionSymbol === Dimension.SYM_A && actualDimensionValue === Dimension.A)
        return true;
      return false;
    } else if (typeof arguments[0] === "string" && typeof arguments[1] === "string") {
      const actualDimensionSymbols = arguments[0], requiredDimensionSymbols = arguments[1];
      const m = new _IntersectionMatrix(actualDimensionSymbols);
      return m.matches(requiredDimensionSymbols);
    }
  }
  static isTrue(actualDimensionValue) {
    if (actualDimensionValue >= 0 || actualDimensionValue === Dimension.TRUE)
      return true;
    return false;
  }
  isIntersects() {
    return !this.isDisjoint();
  }
  isCovers() {
    const hasPointInCommon = _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) || _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.BOUNDARY]) || _IntersectionMatrix.isTrue(this._matrix[Location.BOUNDARY][Location.INTERIOR]) || _IntersectionMatrix.isTrue(this._matrix[Location.BOUNDARY][Location.BOUNDARY]);
    return hasPointInCommon && this._matrix[Location.EXTERIOR][Location.INTERIOR] === Dimension.FALSE && this._matrix[Location.EXTERIOR][Location.BOUNDARY] === Dimension.FALSE;
  }
  isCoveredBy() {
    const hasPointInCommon = _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) || _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.BOUNDARY]) || _IntersectionMatrix.isTrue(this._matrix[Location.BOUNDARY][Location.INTERIOR]) || _IntersectionMatrix.isTrue(this._matrix[Location.BOUNDARY][Location.BOUNDARY]);
    return hasPointInCommon && this._matrix[Location.INTERIOR][Location.EXTERIOR] === Dimension.FALSE && this._matrix[Location.BOUNDARY][Location.EXTERIOR] === Dimension.FALSE;
  }
  set() {
    if (arguments.length === 1) {
      const dimensionSymbols = arguments[0];
      for (let i = 0; i < dimensionSymbols.length; i++) {
        const row = Math.trunc(i / 3);
        const col = i % 3;
        this._matrix[row][col] = Dimension.toDimensionValue(dimensionSymbols.charAt(i));
      }
    } else if (arguments.length === 3) {
      const row = arguments[0], column = arguments[1], dimensionValue = arguments[2];
      this._matrix[row][column] = dimensionValue;
    }
  }
  isContains() {
    return _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) && this._matrix[Location.EXTERIOR][Location.INTERIOR] === Dimension.FALSE && this._matrix[Location.EXTERIOR][Location.BOUNDARY] === Dimension.FALSE;
  }
  setAtLeast() {
    if (arguments.length === 1) {
      const minimumDimensionSymbols = arguments[0];
      for (let i = 0; i < minimumDimensionSymbols.length; i++) {
        const row = Math.trunc(i / 3);
        const col = i % 3;
        this.setAtLeast(row, col, Dimension.toDimensionValue(minimumDimensionSymbols.charAt(i)));
      }
    } else if (arguments.length === 3) {
      const row = arguments[0], column = arguments[1], minimumDimensionValue = arguments[2];
      if (this._matrix[row][column] < minimumDimensionValue)
        this._matrix[row][column] = minimumDimensionValue;
    }
  }
  setAtLeastIfValid(row, column, minimumDimensionValue) {
    if (row >= 0 && column >= 0)
      this.setAtLeast(row, column, minimumDimensionValue);
  }
  isWithin() {
    return _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) && this._matrix[Location.INTERIOR][Location.EXTERIOR] === Dimension.FALSE && this._matrix[Location.BOUNDARY][Location.EXTERIOR] === Dimension.FALSE;
  }
  isTouches(dimensionOfGeometryA, dimensionOfGeometryB) {
    if (dimensionOfGeometryA > dimensionOfGeometryB)
      return this.isTouches(dimensionOfGeometryB, dimensionOfGeometryA);
    if (dimensionOfGeometryA === Dimension.A && dimensionOfGeometryB === Dimension.A || dimensionOfGeometryA === Dimension.L && dimensionOfGeometryB === Dimension.L || dimensionOfGeometryA === Dimension.L && dimensionOfGeometryB === Dimension.A || dimensionOfGeometryA === Dimension.P && dimensionOfGeometryB === Dimension.A || dimensionOfGeometryA === Dimension.P && dimensionOfGeometryB === Dimension.L)
      return this._matrix[Location.INTERIOR][Location.INTERIOR] === Dimension.FALSE && (_IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.BOUNDARY]) || _IntersectionMatrix.isTrue(this._matrix[Location.BOUNDARY][Location.INTERIOR]) || _IntersectionMatrix.isTrue(this._matrix[Location.BOUNDARY][Location.BOUNDARY]));
    return false;
  }
  isOverlaps(dimensionOfGeometryA, dimensionOfGeometryB) {
    if (dimensionOfGeometryA === Dimension.P && dimensionOfGeometryB === Dimension.P || dimensionOfGeometryA === Dimension.A && dimensionOfGeometryB === Dimension.A)
      return _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) && _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.EXTERIOR]) && _IntersectionMatrix.isTrue(this._matrix[Location.EXTERIOR][Location.INTERIOR]);
    if (dimensionOfGeometryA === Dimension.L && dimensionOfGeometryB === Dimension.L)
      return this._matrix[Location.INTERIOR][Location.INTERIOR] === 1 && _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.EXTERIOR]) && _IntersectionMatrix.isTrue(this._matrix[Location.EXTERIOR][Location.INTERIOR]);
    return false;
  }
  isEquals(dimensionOfGeometryA, dimensionOfGeometryB) {
    if (dimensionOfGeometryA !== dimensionOfGeometryB)
      return false;
    return _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) && this._matrix[Location.INTERIOR][Location.EXTERIOR] === Dimension.FALSE && this._matrix[Location.BOUNDARY][Location.EXTERIOR] === Dimension.FALSE && this._matrix[Location.EXTERIOR][Location.INTERIOR] === Dimension.FALSE && this._matrix[Location.EXTERIOR][Location.BOUNDARY] === Dimension.FALSE;
  }
  toString() {
    const builder = new StringBuilder("123456789");
    for (let ai = 0; ai < 3; ai++)
      for (let bi = 0; bi < 3; bi++)
        builder.setCharAt(3 * ai + bi, Dimension.toDimensionSymbol(this._matrix[ai][bi]));
    return builder.toString();
  }
  setAll(dimensionValue) {
    for (let ai = 0; ai < 3; ai++)
      for (let bi = 0; bi < 3; bi++)
        this._matrix[ai][bi] = dimensionValue;
  }
  get(row, column) {
    return this._matrix[row][column];
  }
  transpose() {
    let temp = this._matrix[1][0];
    this._matrix[1][0] = this._matrix[0][1];
    this._matrix[0][1] = temp;
    temp = this._matrix[2][0];
    this._matrix[2][0] = this._matrix[0][2];
    this._matrix[0][2] = temp;
    temp = this._matrix[2][1];
    this._matrix[2][1] = this._matrix[1][2];
    this._matrix[1][2] = temp;
    return this;
  }
  matches(requiredDimensionSymbols) {
    if (requiredDimensionSymbols.length !== 9)
      throw new IllegalArgumentException("Should be length 9: " + requiredDimensionSymbols);
    for (let ai = 0; ai < 3; ai++)
      for (let bi = 0; bi < 3; bi++)
        if (!_IntersectionMatrix.matches(this._matrix[ai][bi], requiredDimensionSymbols.charAt(3 * ai + bi)))
          return false;
    return true;
  }
  add(im) {
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        this.setAtLeast(i, j, im.get(i, j));
  }
  isDisjoint() {
    return this._matrix[Location.INTERIOR][Location.INTERIOR] === Dimension.FALSE && this._matrix[Location.INTERIOR][Location.BOUNDARY] === Dimension.FALSE && this._matrix[Location.BOUNDARY][Location.INTERIOR] === Dimension.FALSE && this._matrix[Location.BOUNDARY][Location.BOUNDARY] === Dimension.FALSE;
  }
  isCrosses(dimensionOfGeometryA, dimensionOfGeometryB) {
    if (dimensionOfGeometryA === Dimension.P && dimensionOfGeometryB === Dimension.L || dimensionOfGeometryA === Dimension.P && dimensionOfGeometryB === Dimension.A || dimensionOfGeometryA === Dimension.L && dimensionOfGeometryB === Dimension.A)
      return _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) && _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.EXTERIOR]);
    if (dimensionOfGeometryA === Dimension.L && dimensionOfGeometryB === Dimension.P || dimensionOfGeometryA === Dimension.A && dimensionOfGeometryB === Dimension.P || dimensionOfGeometryA === Dimension.A && dimensionOfGeometryB === Dimension.L)
      return _IntersectionMatrix.isTrue(this._matrix[Location.INTERIOR][Location.INTERIOR]) && _IntersectionMatrix.isTrue(this._matrix[Location.EXTERIOR][Location.INTERIOR]);
    if (dimensionOfGeometryA === Dimension.L && dimensionOfGeometryB === Dimension.L)
      return this._matrix[Location.INTERIOR][Location.INTERIOR] === 0;
    return false;
  }
  get interfaces_() {
    return [Clonable];
  }
};

// node_modules/jsts/org/locationtech/jts/util/IntArrayList.js
var IntArrayList = class _IntArrayList {
  constructor() {
    _IntArrayList.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._data = null;
    this._size = 0;
    if (arguments.length === 0) {
      _IntArrayList.constructor_.call(this, 10);
    } else if (arguments.length === 1) {
      const initialCapacity = arguments[0];
      this._data = new Array(initialCapacity).fill(null);
    }
  }
  size() {
    return this._size;
  }
  addAll(values) {
    if (values === null) return null;
    if (values.length === 0) return null;
    this.ensureCapacity(this._size + values.length);
    System.arraycopy(values, 0, this._data, this._size, values.length);
    this._size += values.length;
  }
  ensureCapacity(capacity) {
    if (capacity <= this._data.length) return null;
    const newLength = Math.max(capacity, this._data.length * 2);
    this._data = Arrays.copyOf(this._data, newLength);
  }
  toArray() {
    const array = new Array(this._size).fill(null);
    System.arraycopy(this._data, 0, array, 0, this._size);
    return array;
  }
  add(value) {
    this.ensureCapacity(this._size + 1);
    this._data[this._size] = value;
    ++this._size;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/index/MonotoneChainIndexer.js
var MonotoneChainIndexer = class _MonotoneChainIndexer {
  static toIntArray(list) {
    const array = new Array(list.size()).fill(null);
    for (let i = 0; i < array.length; i++)
      array[i] = list.get(i).intValue();
    return array;
  }
  getChainStartIndices(pts) {
    let start = 0;
    const startIndexList = new IntArrayList(Math.trunc(pts.length / 2));
    startIndexList.add(start);
    do {
      const last = this.findChainEnd(pts, start);
      startIndexList.add(last);
      start = last;
    } while (start < pts.length - 1);
    return startIndexList.toArray();
  }
  findChainEnd(pts, start) {
    const chainQuad = Quadrant.quadrant(pts[start], pts[start + 1]);
    let last = start + 1;
    while (last < pts.length) {
      const quad = Quadrant.quadrant(pts[last - 1], pts[last]);
      if (quad !== chainQuad) break;
      last++;
    }
    return last - 1;
  }
  OLDgetChainStartIndices(pts) {
    let start = 0;
    const startIndexList = new ArrayList();
    startIndexList.add(start);
    do {
      const last = this.findChainEnd(pts, start);
      startIndexList.add(last);
      start = last;
    } while (start < pts.length - 1);
    const startIndex = _MonotoneChainIndexer.toIntArray(startIndexList);
    return startIndex;
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/index/MonotoneChainEdge.js
var MonotoneChainEdge = class _MonotoneChainEdge {
  constructor() {
    _MonotoneChainEdge.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.e = null;
    this.pts = null;
    this.startIndex = null;
    const e = arguments[0];
    this.e = e;
    this.pts = e.getCoordinates();
    const mcb = new MonotoneChainIndexer();
    this.startIndex = mcb.getChainStartIndices(this.pts);
  }
  getCoordinates() {
    return this.pts;
  }
  getMaxX(chainIndex) {
    const x1 = this.pts[this.startIndex[chainIndex]].x;
    const x2 = this.pts[this.startIndex[chainIndex + 1]].x;
    return x1 > x2 ? x1 : x2;
  }
  getMinX(chainIndex) {
    const x1 = this.pts[this.startIndex[chainIndex]].x;
    const x2 = this.pts[this.startIndex[chainIndex + 1]].x;
    return x1 < x2 ? x1 : x2;
  }
  computeIntersectsForChain() {
    if (arguments.length === 4) {
      const chainIndex0 = arguments[0], mce = arguments[1], chainIndex1 = arguments[2], si = arguments[3];
      this.computeIntersectsForChain(this.startIndex[chainIndex0], this.startIndex[chainIndex0 + 1], mce, mce.startIndex[chainIndex1], mce.startIndex[chainIndex1 + 1], si);
    } else if (arguments.length === 6) {
      const start0 = arguments[0], end0 = arguments[1], mce = arguments[2], start1 = arguments[3], end1 = arguments[4], ei = arguments[5];
      if (end0 - start0 === 1 && end1 - start1 === 1) {
        ei.addIntersections(this.e, start0, mce.e, start1);
        return null;
      }
      if (!this.overlaps(start0, end0, mce, start1, end1)) return null;
      const mid0 = Math.trunc((start0 + end0) / 2);
      const mid1 = Math.trunc((start1 + end1) / 2);
      if (start0 < mid0) {
        if (start1 < mid1) this.computeIntersectsForChain(start0, mid0, mce, start1, mid1, ei);
        if (mid1 < end1) this.computeIntersectsForChain(start0, mid0, mce, mid1, end1, ei);
      }
      if (mid0 < end0) {
        if (start1 < mid1) this.computeIntersectsForChain(mid0, end0, mce, start1, mid1, ei);
        if (mid1 < end1) this.computeIntersectsForChain(mid0, end0, mce, mid1, end1, ei);
      }
    }
  }
  overlaps(start0, end0, mce, start1, end1) {
    return Envelope.intersects(this.pts[start0], this.pts[end0], mce.pts[start1], mce.pts[end1]);
  }
  getStartIndexes() {
    return this.startIndex;
  }
  computeIntersects(mce, si) {
    for (let i = 0; i < this.startIndex.length - 1; i++)
      for (let j = 0; j < mce.startIndex.length - 1; j++)
        this.computeIntersectsForChain(i, mce, j, si);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/Depth.js
var Depth = class _Depth {
  constructor() {
    _Depth.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._depth = Array(2).fill().map(() => Array(3));
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 3; j++)
        this._depth[i][j] = _Depth.NULL_VALUE;
  }
  static depthAtLocation(location) {
    if (location === Location.EXTERIOR) return 0;
    if (location === Location.INTERIOR) return 1;
    return _Depth.NULL_VALUE;
  }
  getDepth(geomIndex, posIndex) {
    return this._depth[geomIndex][posIndex];
  }
  setDepth(geomIndex, posIndex, depthValue) {
    this._depth[geomIndex][posIndex] = depthValue;
  }
  isNull() {
    if (arguments.length === 0) {
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 3; j++)
          if (this._depth[i][j] !== _Depth.NULL_VALUE) return false;
      return true;
    } else if (arguments.length === 1) {
      const geomIndex = arguments[0];
      return this._depth[geomIndex][1] === _Depth.NULL_VALUE;
    } else if (arguments.length === 2) {
      const geomIndex = arguments[0], posIndex = arguments[1];
      return this._depth[geomIndex][posIndex] === _Depth.NULL_VALUE;
    }
  }
  normalize() {
    for (let i = 0; i < 2; i++)
      if (!this.isNull(i)) {
        let minDepth = this._depth[i][1];
        if (this._depth[i][2] < minDepth) minDepth = this._depth[i][2];
        if (minDepth < 0) minDepth = 0;
        for (let j = 1; j < 3; j++) {
          let newValue = 0;
          if (this._depth[i][j] > minDepth) newValue = 1;
          this._depth[i][j] = newValue;
        }
      }
  }
  getDelta(geomIndex) {
    return this._depth[geomIndex][Position.RIGHT] - this._depth[geomIndex][Position.LEFT];
  }
  getLocation(geomIndex, posIndex) {
    if (this._depth[geomIndex][posIndex] <= 0) return Location.EXTERIOR;
    return Location.INTERIOR;
  }
  toString() {
    return "A: " + this._depth[0][1] + "," + this._depth[0][2] + " B: " + this._depth[1][1] + "," + this._depth[1][2];
  }
  add() {
    if (arguments.length === 1) {
      const lbl = arguments[0];
      for (let i = 0; i < 2; i++)
        for (let j = 1; j < 3; j++) {
          const loc = lbl.getLocation(i, j);
          if (loc === Location.EXTERIOR || loc === Location.INTERIOR)
            if (this.isNull(i, j))
              this._depth[i][j] = _Depth.depthAtLocation(loc);
            else this._depth[i][j] += _Depth.depthAtLocation(loc);
        }
    } else if (arguments.length === 3) {
      const geomIndex = arguments[0], posIndex = arguments[1], location = arguments[2];
      if (location === Location.INTERIOR) this._depth[geomIndex][posIndex]++;
    }
  }
};
Depth.NULL_VALUE = -1;

// node_modules/jsts/org/locationtech/jts/geomgraph/Edge.js
var Edge = class _Edge extends GraphComponent {
  constructor() {
    super();
    _Edge.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this.pts = null;
    this._env = null;
    this.eiList = new EdgeIntersectionList(this);
    this._name = null;
    this._mce = null;
    this._isIsolated = true;
    this._depth = new Depth();
    this._depthDelta = 0;
    if (arguments.length === 1) {
      const pts = arguments[0];
      _Edge.constructor_.call(this, pts, null);
    } else if (arguments.length === 2) {
      const pts = arguments[0], label = arguments[1];
      this.pts = pts;
      this._label = label;
    }
  }
  static updateIM() {
    if (arguments.length === 2 && (arguments[1] instanceof IntersectionMatrix && arguments[0] instanceof Label)) {
      const label = arguments[0], im = arguments[1];
      im.setAtLeastIfValid(label.getLocation(0, Position.ON), label.getLocation(1, Position.ON), 1);
      if (label.isArea()) {
        im.setAtLeastIfValid(label.getLocation(0, Position.LEFT), label.getLocation(1, Position.LEFT), 2);
        im.setAtLeastIfValid(label.getLocation(0, Position.RIGHT), label.getLocation(1, Position.RIGHT), 2);
      }
    } else {
      return super.updateIM.apply(this, arguments);
    }
  }
  getDepth() {
    return this._depth;
  }
  getCollapsedEdge() {
    const newPts = new Array(2).fill(null);
    newPts[0] = this.pts[0];
    newPts[1] = this.pts[1];
    const newe = new _Edge(newPts, Label.toLineLabel(this._label));
    return newe;
  }
  isIsolated() {
    return this._isIsolated;
  }
  getCoordinates() {
    return this.pts;
  }
  setIsolated(isIsolated) {
    this._isIsolated = isIsolated;
  }
  setName(name) {
    this._name = name;
  }
  equals(o) {
    if (!(o instanceof _Edge)) return false;
    const e = o;
    if (this.pts.length !== e.pts.length) return false;
    let isEqualForward = true;
    let isEqualReverse = true;
    let iRev = this.pts.length;
    for (let i = 0; i < this.pts.length; i++) {
      if (!this.pts[i].equals2D(e.pts[i]))
        isEqualForward = false;
      if (!this.pts[i].equals2D(e.pts[--iRev]))
        isEqualReverse = false;
      if (!isEqualForward && !isEqualReverse) return false;
    }
    return true;
  }
  getCoordinate() {
    if (arguments.length === 0) {
      if (this.pts.length > 0) return this.pts[0];
      return null;
    } else if (arguments.length === 1) {
      const i = arguments[0];
      return this.pts[i];
    }
  }
  print(out) {
    out.print("edge " + this._name + ": ");
    out.print("LINESTRING (");
    for (let i = 0; i < this.pts.length; i++) {
      if (i > 0) out.print(",");
      out.print(this.pts[i].x + " " + this.pts[i].y);
    }
    out.print(")  " + this._label + " " + this._depthDelta);
  }
  computeIM(im) {
    _Edge.updateIM(this._label, im);
  }
  isCollapsed() {
    if (!this._label.isArea()) return false;
    if (this.pts.length !== 3) return false;
    if (this.pts[0].equals(this.pts[2])) return true;
    return false;
  }
  isClosed() {
    return this.pts[0].equals(this.pts[this.pts.length - 1]);
  }
  getMaximumSegmentIndex() {
    return this.pts.length - 1;
  }
  getDepthDelta() {
    return this._depthDelta;
  }
  getNumPoints() {
    return this.pts.length;
  }
  printReverse(out) {
    out.print("edge " + this._name + ": ");
    for (let i = this.pts.length - 1; i >= 0; i--)
      out.print(this.pts[i] + " ");
    out.println("");
  }
  getMonotoneChainEdge() {
    if (this._mce === null) this._mce = new MonotoneChainEdge(this);
    return this._mce;
  }
  getEnvelope() {
    if (this._env === null) {
      this._env = new Envelope();
      for (let i = 0; i < this.pts.length; i++)
        this._env.expandToInclude(this.pts[i]);
    }
    return this._env;
  }
  addIntersection(li, segmentIndex, geomIndex, intIndex) {
    const intPt = new Coordinate(li.getIntersection(intIndex));
    let normalizedSegmentIndex = segmentIndex;
    let dist = li.getEdgeDistance(geomIndex, intIndex);
    const nextSegIndex = normalizedSegmentIndex + 1;
    if (nextSegIndex < this.pts.length) {
      const nextPt = this.pts[nextSegIndex];
      if (intPt.equals2D(nextPt)) {
        normalizedSegmentIndex = nextSegIndex;
        dist = 0;
      }
    }
    const ei = this.eiList.add(intPt, normalizedSegmentIndex, dist);
  }
  toString() {
    const builder = new StringBuilder();
    builder.append("edge " + this._name + ": ");
    builder.append("LINESTRING (");
    for (let i = 0; i < this.pts.length; i++) {
      if (i > 0) builder.append(",");
      builder.append(this.pts[i].x + " " + this.pts[i].y);
    }
    builder.append(")  " + this._label + " " + this._depthDelta);
    return builder.toString();
  }
  isPointwiseEqual(e) {
    if (this.pts.length !== e.pts.length) return false;
    for (let i = 0; i < this.pts.length; i++)
      if (!this.pts[i].equals2D(e.pts[i]))
        return false;
    return true;
  }
  setDepthDelta(depthDelta) {
    this._depthDelta = depthDelta;
  }
  getEdgeIntersectionList() {
    return this.eiList;
  }
  addIntersections(li, segmentIndex, geomIndex) {
    for (let i = 0; i < li.getIntersectionNum(); i++)
      this.addIntersection(li, segmentIndex, geomIndex, i);
  }
};

// node_modules/jsts/org/locationtech/jts/geomgraph/GeometryGraph.js
var GeometryGraph = class _GeometryGraph extends PlanarGraph {
  constructor() {
    super();
    _GeometryGraph.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._parentGeom = null;
    this._lineEdgeMap = new HashMap();
    this._boundaryNodeRule = null;
    this._useBoundaryDeterminationRule = true;
    this._argIndex = null;
    this._boundaryNodes = null;
    this._hasTooFewPoints = false;
    this._invalidPoint = null;
    this._areaPtLocator = null;
    this._ptLocator = new PointLocator();
    if (arguments.length === 2) {
      const argIndex = arguments[0], parentGeom = arguments[1];
      _GeometryGraph.constructor_.call(this, argIndex, parentGeom, BoundaryNodeRule.OGC_SFS_BOUNDARY_RULE);
    } else if (arguments.length === 3) {
      const argIndex = arguments[0], parentGeom = arguments[1], boundaryNodeRule = arguments[2];
      this._argIndex = argIndex;
      this._parentGeom = parentGeom;
      this._boundaryNodeRule = boundaryNodeRule;
      if (parentGeom !== null)
        this.add(parentGeom);
    }
  }
  static determineBoundary(boundaryNodeRule, boundaryCount) {
    return boundaryNodeRule.isInBoundary(boundaryCount) ? Location.BOUNDARY : Location.INTERIOR;
  }
  insertBoundaryPoint(argIndex, coord) {
    const n = this._nodes.addNode(coord);
    const lbl = n.getLabel();
    let boundaryCount = 1;
    let loc = Location.NONE;
    loc = lbl.getLocation(argIndex, Position.ON);
    if (loc === Location.BOUNDARY) boundaryCount++;
    const newLoc = _GeometryGraph.determineBoundary(this._boundaryNodeRule, boundaryCount);
    lbl.setLocation(argIndex, newLoc);
  }
  computeSelfNodes() {
    if (arguments.length === 2) {
      const li = arguments[0], computeRingSelfNodes = arguments[1];
      return this.computeSelfNodes(li, computeRingSelfNodes, false);
    } else if (arguments.length === 3) {
      const li = arguments[0], computeRingSelfNodes = arguments[1], isDoneIfProperInt = arguments[2];
      const si = new SegmentIntersector(li, true, false);
      si.setIsDoneIfProperInt(isDoneIfProperInt);
      const esi = this.createEdgeSetIntersector();
      const isRings = this._parentGeom instanceof LinearRing || this._parentGeom instanceof Polygon || this._parentGeom instanceof MultiPolygon;
      const computeAllSegments = computeRingSelfNodes || !isRings;
      esi.computeIntersections(this._edges, si, computeAllSegments);
      this.addSelfIntersectionNodes(this._argIndex);
      return si;
    }
  }
  computeSplitEdges(edgelist) {
    for (let i = this._edges.iterator(); i.hasNext(); ) {
      const e = i.next();
      e.eiList.addSplitEdges(edgelist);
    }
  }
  computeEdgeIntersections(g, li, includeProper) {
    const si = new SegmentIntersector(li, includeProper, true);
    si.setBoundaryNodes(this.getBoundaryNodes(), g.getBoundaryNodes());
    const esi = this.createEdgeSetIntersector();
    esi.computeIntersections(this._edges, g._edges, si);
    return si;
  }
  getGeometry() {
    return this._parentGeom;
  }
  getBoundaryNodeRule() {
    return this._boundaryNodeRule;
  }
  hasTooFewPoints() {
    return this._hasTooFewPoints;
  }
  addPoint() {
    if (arguments[0] instanceof Point) {
      const p = arguments[0];
      const coord = p.getCoordinate();
      this.insertPoint(this._argIndex, coord, Location.INTERIOR);
    } else if (arguments[0] instanceof Coordinate) {
      const pt = arguments[0];
      this.insertPoint(this._argIndex, pt, Location.INTERIOR);
    }
  }
  addPolygon(p) {
    this.addPolygonRing(p.getExteriorRing(), Location.EXTERIOR, Location.INTERIOR);
    for (let i = 0; i < p.getNumInteriorRing(); i++) {
      const hole = p.getInteriorRingN(i);
      this.addPolygonRing(hole, Location.INTERIOR, Location.EXTERIOR);
    }
  }
  addEdge(e) {
    this.insertEdge(e);
    const coord = e.getCoordinates();
    this.insertPoint(this._argIndex, coord[0], Location.BOUNDARY);
    this.insertPoint(this._argIndex, coord[coord.length - 1], Location.BOUNDARY);
  }
  addLineString(line) {
    const coord = CoordinateArrays.removeRepeatedPoints(line.getCoordinates());
    if (coord.length < 2) {
      this._hasTooFewPoints = true;
      this._invalidPoint = coord[0];
      return null;
    }
    const e = new Edge(coord, new Label(this._argIndex, Location.INTERIOR));
    this._lineEdgeMap.put(line, e);
    this.insertEdge(e);
    Assert.isTrue(coord.length >= 2, "found LineString with single point");
    this.insertBoundaryPoint(this._argIndex, coord[0]);
    this.insertBoundaryPoint(this._argIndex, coord[coord.length - 1]);
  }
  getInvalidPoint() {
    return this._invalidPoint;
  }
  getBoundaryPoints() {
    const coll = this.getBoundaryNodes();
    const pts = new Array(coll.size()).fill(null);
    let i = 0;
    for (let it = coll.iterator(); it.hasNext(); ) {
      const node = it.next();
      pts[i++] = node.getCoordinate().copy();
    }
    return pts;
  }
  getBoundaryNodes() {
    if (this._boundaryNodes === null) this._boundaryNodes = this._nodes.getBoundaryNodes(this._argIndex);
    return this._boundaryNodes;
  }
  addSelfIntersectionNode(argIndex, coord, loc) {
    if (this.isBoundaryNode(argIndex, coord)) return null;
    if (loc === Location.BOUNDARY && this._useBoundaryDeterminationRule) this.insertBoundaryPoint(argIndex, coord);
    else this.insertPoint(argIndex, coord, loc);
  }
  addPolygonRing(lr, cwLeft, cwRight) {
    if (lr.isEmpty()) return null;
    const coord = CoordinateArrays.removeRepeatedPoints(lr.getCoordinates());
    if (coord.length < 4) {
      this._hasTooFewPoints = true;
      this._invalidPoint = coord[0];
      return null;
    }
    let left = cwLeft;
    let right = cwRight;
    if (Orientation.isCCW(coord)) {
      left = cwRight;
      right = cwLeft;
    }
    const e = new Edge(coord, new Label(this._argIndex, Location.BOUNDARY, left, right));
    this._lineEdgeMap.put(lr, e);
    this.insertEdge(e);
    this.insertPoint(this._argIndex, coord[0], Location.BOUNDARY);
  }
  insertPoint(argIndex, coord, onLocation) {
    const n = this._nodes.addNode(coord);
    const lbl = n.getLabel();
    if (lbl === null)
      n._label = new Label(argIndex, onLocation);
    else lbl.setLocation(argIndex, onLocation);
  }
  createEdgeSetIntersector() {
    return new SimpleMCSweepLineIntersector();
  }
  addSelfIntersectionNodes(argIndex) {
    for (let i = this._edges.iterator(); i.hasNext(); ) {
      const e = i.next();
      const eLoc = e.getLabel().getLocation(argIndex);
      for (let eiIt = e.eiList.iterator(); eiIt.hasNext(); ) {
        const ei = eiIt.next();
        this.addSelfIntersectionNode(argIndex, ei.coord, eLoc);
      }
    }
  }
  add() {
    if (arguments.length === 1 && arguments[0] instanceof Geometry) {
      const g = arguments[0];
      if (g.isEmpty()) return null;
      if (g instanceof MultiPolygon) this._useBoundaryDeterminationRule = false;
      if (g instanceof Polygon) this.addPolygon(g);
      else if (g instanceof LineString) this.addLineString(g);
      else if (g instanceof Point) this.addPoint(g);
      else if (g instanceof MultiPoint) this.addCollection(g);
      else if (g instanceof MultiLineString) this.addCollection(g);
      else if (g instanceof MultiPolygon) this.addCollection(g);
      else if (g instanceof GeometryCollection) this.addCollection(g);
      else throw new UnsupportedOperationException(g.getGeometryType());
    } else {
      return super.add.apply(this, arguments);
    }
  }
  addCollection(gc) {
    for (let i = 0; i < gc.getNumGeometries(); i++) {
      const g = gc.getGeometryN(i);
      this.add(g);
    }
  }
  locate(pt) {
    if (hasInterface_default(this._parentGeom, Polygonal) && this._parentGeom.getNumGeometries() > 50) {
      if (this._areaPtLocator === null)
        this._areaPtLocator = new IndexedPointInAreaLocator(this._parentGeom);
      return this._areaPtLocator.locate(pt);
    }
    return this._ptLocator.locate(pt, this._parentGeom);
  }
  findEdge() {
    if (arguments.length === 1 && arguments[0] instanceof LineString) {
      const line = arguments[0];
      return this._lineEdgeMap.get(line);
    } else {
      return super.findEdge.apply(this, arguments);
    }
  }
};

// node_modules/jsts/org/locationtech/jts/operation/relate/EdgeEndBuilder.js
var EdgeEndBuilder = class {
  createEdgeEndForNext(edge, l, eiCurr, eiNext) {
    const iNext = eiCurr.segmentIndex + 1;
    if (iNext >= edge.getNumPoints() && eiNext === null) return null;
    let pNext = edge.getCoordinate(iNext);
    if (eiNext !== null && eiNext.segmentIndex === eiCurr.segmentIndex) pNext = eiNext.coord;
    const e = new EdgeEnd(edge, eiCurr.coord, pNext, new Label(edge.getLabel()));
    l.add(e);
  }
  createEdgeEndForPrev(edge, l, eiCurr, eiPrev) {
    let iPrev = eiCurr.segmentIndex;
    if (eiCurr.dist === 0) {
      if (iPrev === 0) return null;
      iPrev--;
    }
    let pPrev = edge.getCoordinate(iPrev);
    if (eiPrev !== null && eiPrev.segmentIndex >= iPrev) pPrev = eiPrev.coord;
    const label = new Label(edge.getLabel());
    label.flip();
    const e = new EdgeEnd(edge, eiCurr.coord, pPrev, label);
    l.add(e);
  }
  computeEdgeEnds() {
    if (arguments.length === 1) {
      const edges = arguments[0];
      const l = new ArrayList();
      for (let i = edges; i.hasNext(); ) {
        const e = i.next();
        this.computeEdgeEnds(e, l);
      }
      return l;
    } else if (arguments.length === 2) {
      const edge = arguments[0], l = arguments[1];
      const eiList = edge.getEdgeIntersectionList();
      eiList.addEndpoints();
      const it = eiList.iterator();
      let eiPrev = null;
      let eiCurr = null;
      if (!it.hasNext()) return null;
      let eiNext = it.next();
      do {
        eiPrev = eiCurr;
        eiCurr = eiNext;
        eiNext = null;
        if (it.hasNext()) eiNext = it.next();
        if (eiCurr !== null) {
          this.createEdgeEndForPrev(edge, l, eiCurr, eiPrev);
          this.createEdgeEndForNext(edge, l, eiCurr, eiNext);
        }
      } while (eiCurr !== null);
    }
  }
};

// node_modules/jsts/org/locationtech/jts/operation/relate/EdgeEndBundle.js
var EdgeEndBundle = class _EdgeEndBundle extends EdgeEnd {
  constructor() {
    super();
    _EdgeEndBundle.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._edgeEnds = new ArrayList();
    if (arguments.length === 1) {
      const e = arguments[0];
      _EdgeEndBundle.constructor_.call(this, null, e);
    } else if (arguments.length === 2) {
      const boundaryNodeRule = arguments[0], e = arguments[1];
      EdgeEnd.constructor_.call(this, e.getEdge(), e.getCoordinate(), e.getDirectedCoordinate(), new Label(e.getLabel()));
      this.insert(e);
    }
  }
  insert(e) {
    this._edgeEnds.add(e);
  }
  print(out) {
    out.println("EdgeEndBundle--> Label: " + this._label);
    for (let it = this.iterator(); it.hasNext(); ) {
      const ee = it.next();
      ee.print(out);
      out.println();
    }
  }
  iterator() {
    return this._edgeEnds.iterator();
  }
  getEdgeEnds() {
    return this._edgeEnds;
  }
  computeLabelOn(geomIndex, boundaryNodeRule) {
    let boundaryCount = 0;
    let foundInterior = false;
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      const loc2 = e.getLabel().getLocation(geomIndex);
      if (loc2 === Location.BOUNDARY) boundaryCount++;
      if (loc2 === Location.INTERIOR) foundInterior = true;
    }
    let loc = Location.NONE;
    if (foundInterior) loc = Location.INTERIOR;
    if (boundaryCount > 0)
      loc = GeometryGraph.determineBoundary(boundaryNodeRule, boundaryCount);
    this._label.setLocation(geomIndex, loc);
  }
  computeLabelSide(geomIndex, side) {
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      if (e.getLabel().isArea()) {
        const loc = e.getLabel().getLocation(geomIndex, side);
        if (loc === Location.INTERIOR) {
          this._label.setLocation(geomIndex, side, Location.INTERIOR);
          return null;
        } else if (loc === Location.EXTERIOR) {
          this._label.setLocation(geomIndex, side, Location.EXTERIOR);
        }
      }
    }
  }
  getLabel() {
    return this._label;
  }
  computeLabelSides(geomIndex) {
    this.computeLabelSide(geomIndex, Position.LEFT);
    this.computeLabelSide(geomIndex, Position.RIGHT);
  }
  updateIM(im) {
    Edge.updateIM(this._label, im);
  }
  computeLabel(boundaryNodeRule) {
    let isArea = false;
    for (let it = this.iterator(); it.hasNext(); ) {
      const e = it.next();
      if (e.getLabel().isArea()) isArea = true;
    }
    if (isArea) this._label = new Label(Location.NONE, Location.NONE, Location.NONE);
    else this._label = new Label(Location.NONE);
    for (let i = 0; i < 2; i++) {
      this.computeLabelOn(i, boundaryNodeRule);
      if (isArea) this.computeLabelSides(i);
    }
  }
};

// node_modules/jsts/org/locationtech/jts/operation/relate/EdgeEndBundleStar.js
var EdgeEndBundleStar = class extends EdgeEndStar {
  constructor() {
    super();
  }
  updateIM(im) {
    for (let it = this.iterator(); it.hasNext(); ) {
      const esb = it.next();
      esb.updateIM(im);
    }
  }
  insert(e) {
    let eb = this._edgeMap.get(e);
    if (eb === null) {
      eb = new EdgeEndBundle(e);
      this.insertEdgeEnd(e, eb);
    } else {
      eb.insert(e);
    }
  }
};

// node_modules/jsts/org/locationtech/jts/operation/relate/RelateNode.js
var RelateNode = class _RelateNode extends Node {
  constructor() {
    super();
    _RelateNode.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const coord = arguments[0], edges = arguments[1];
    Node.constructor_.call(this, coord, edges);
  }
  updateIMFromEdges(im) {
    this._edges.updateIM(im);
  }
  computeIM(im) {
    im.setAtLeastIfValid(this._label.getLocation(0), this._label.getLocation(1), 0);
  }
};

// node_modules/jsts/org/locationtech/jts/operation/relate/RelateNodeFactory.js
var RelateNodeFactory = class extends NodeFactory {
  constructor() {
    super();
  }
  createNode(coord) {
    return new RelateNode(coord, new EdgeEndBundleStar());
  }
};

// node_modules/jsts/org/locationtech/jts/operation/relate/RelateNodeGraph.js
var RelateNodeGraph = class _RelateNodeGraph {
  constructor() {
    _RelateNodeGraph.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._nodes = new NodeMap(new RelateNodeFactory());
  }
  insertEdgeEnds(ee) {
    for (let i = ee.iterator(); i.hasNext(); ) {
      const e = i.next();
      this._nodes.add(e);
    }
  }
  getNodeIterator() {
    return this._nodes.iterator();
  }
  copyNodesAndLabels(geomGraph, argIndex) {
    for (let nodeIt = geomGraph.getNodeIterator(); nodeIt.hasNext(); ) {
      const graphNode = nodeIt.next();
      const newNode = this._nodes.addNode(graphNode.getCoordinate());
      newNode.setLabel(argIndex, graphNode.getLabel().getLocation(argIndex));
    }
  }
  build(geomGraph) {
    this.computeIntersectionNodes(geomGraph, 0);
    this.copyNodesAndLabels(geomGraph, 0);
    const eeBuilder = new EdgeEndBuilder();
    const eeList = eeBuilder.computeEdgeEnds(geomGraph.getEdgeIterator());
    this.insertEdgeEnds(eeList);
  }
  computeIntersectionNodes(geomGraph, argIndex) {
    for (let edgeIt = geomGraph.getEdgeIterator(); edgeIt.hasNext(); ) {
      const e = edgeIt.next();
      const eLoc = e.getLabel().getLocation(argIndex);
      for (let eiIt = e.getEdgeIntersectionList().iterator(); eiIt.hasNext(); ) {
        const ei = eiIt.next();
        const n = this._nodes.addNode(ei.coord);
        if (eLoc === Location.BOUNDARY) n.setLabelBoundary(argIndex);
        else if (n.getLabel().isNull(argIndex)) n.setLabel(argIndex, Location.INTERIOR);
      }
    }
  }
};

// node_modules/jsts/org/locationtech/jts/operation/valid/ConsistentAreaTester.js
var ConsistentAreaTester = class _ConsistentAreaTester {
  constructor() {
    _ConsistentAreaTester.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._li = new RobustLineIntersector();
    this._geomGraph = null;
    this._nodeGraph = new RelateNodeGraph();
    this._invalidPoint = null;
    const geomGraph = arguments[0];
    this._geomGraph = geomGraph;
  }
  isNodeEdgeAreaLabelsConsistent() {
    for (let nodeIt = this._nodeGraph.getNodeIterator(); nodeIt.hasNext(); ) {
      const node = nodeIt.next();
      if (!node.getEdges().isAreaLabelsConsistent(this._geomGraph)) {
        this._invalidPoint = node.getCoordinate().copy();
        return false;
      }
    }
    return true;
  }
  getInvalidPoint() {
    return this._invalidPoint;
  }
  hasDuplicateRings() {
    for (let nodeIt = this._nodeGraph.getNodeIterator(); nodeIt.hasNext(); ) {
      const node = nodeIt.next();
      for (let i = node.getEdges().iterator(); i.hasNext(); ) {
        const eeb = i.next();
        if (eeb.getEdgeEnds().size() > 1) {
          this._invalidPoint = eeb.getEdge().getCoordinate(0);
          return true;
        }
      }
    }
    return false;
  }
  isNodeConsistentArea() {
    const intersector = this._geomGraph.computeSelfNodes(this._li, true, true);
    if (intersector.hasProperIntersection()) {
      this._invalidPoint = intersector.getProperIntersectionPoint();
      return false;
    }
    this._nodeGraph.build(this._geomGraph);
    return this.isNodeEdgeAreaLabelsConsistent();
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/Boundable.js
var Boundable = class {
  getBounds() {
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/ItemBoundable.js
var ItemBoundable = class _ItemBoundable {
  constructor() {
    _ItemBoundable.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._bounds = null;
    this._item = null;
    const bounds = arguments[0], item = arguments[1];
    this._bounds = bounds;
    this._item = item;
  }
  getItem() {
    return this._item;
  }
  getBounds() {
    return this._bounds;
  }
  get interfaces_() {
    return [Boundable, Serializable];
  }
};

// node_modules/jsts/org/locationtech/jts/util/PriorityQueue.js
var PriorityQueue = class _PriorityQueue {
  constructor() {
    _PriorityQueue.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._size = null;
    this._items = null;
    this._size = 0;
    this._items = new ArrayList();
    this._items.add(null);
  }
  poll() {
    if (this.isEmpty()) return null;
    const minItem = this._items.get(1);
    this._items.set(1, this._items.get(this._size));
    this._size -= 1;
    this.reorder(1);
    return minItem;
  }
  size() {
    return this._size;
  }
  reorder(hole) {
    let child = null;
    const tmp = this._items.get(hole);
    for (; hole * 2 <= this._size; hole = child) {
      child = hole * 2;
      if (child !== this._size && this._items.get(child + 1).compareTo(this._items.get(child)) < 0) child++;
      if (this._items.get(child).compareTo(tmp) < 0) this._items.set(hole, this._items.get(child));
      else break;
    }
    this._items.set(hole, tmp);
  }
  clear() {
    this._size = 0;
    this._items.clear();
  }
  peek() {
    if (this.isEmpty()) return null;
    const minItem = this._items.get(1);
    return minItem;
  }
  isEmpty() {
    return this._size === 0;
  }
  add(x) {
    this._items.add(null);
    this._size += 1;
    let hole = this._size;
    this._items.set(0, x);
    for (; x.compareTo(this._items.get(Math.trunc(hole / 2))) < 0; hole /= 2)
      this._items.set(hole, this._items.get(Math.trunc(hole / 2)));
    this._items.set(hole, x);
  }
};

// node_modules/jsts/org/locationtech/jts/index/SpatialIndex.js
var SpatialIndex = class {
  insert(itemEnv, item) {
  }
  remove(itemEnv, item) {
  }
  query() {
    if (arguments.length === 1) {
      const searchEnv = arguments[0];
    } else if (arguments.length === 2) {
      const searchEnv = arguments[0], visitor = arguments[1];
    }
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/AbstractNode.js
var AbstractNode = class _AbstractNode {
  constructor() {
    _AbstractNode.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._childBoundables = new ArrayList();
    this._bounds = null;
    this._level = null;
    if (arguments.length === 0) {
    } else if (arguments.length === 1) {
      const level = arguments[0];
      this._level = level;
    }
  }
  getLevel() {
    return this._level;
  }
  size() {
    return this._childBoundables.size();
  }
  getChildBoundables() {
    return this._childBoundables;
  }
  addChildBoundable(childBoundable) {
    Assert.isTrue(this._bounds === null);
    this._childBoundables.add(childBoundable);
  }
  isEmpty() {
    return this._childBoundables.isEmpty();
  }
  getBounds() {
    if (this._bounds === null)
      this._bounds = this.computeBounds();
    return this._bounds;
  }
  get interfaces_() {
    return [Boundable, Serializable];
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/EnvelopeDistance.js
var EnvelopeDistance = class _EnvelopeDistance {
  static maxDistance(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
    let dist = _EnvelopeDistance.distance(ax1, ay1, bx1, by1);
    dist = Math.max(dist, _EnvelopeDistance.distance(ax1, ay1, bx2, by2));
    dist = Math.max(dist, _EnvelopeDistance.distance(ax2, ay2, bx1, by1));
    dist = Math.max(dist, _EnvelopeDistance.distance(ax2, ay2, bx2, by2));
    return dist;
  }
  static distance(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  }
  static maximumDistance(env1, env2) {
    const minx = Math.min(env1.getMinX(), env2.getMinX());
    const miny = Math.min(env1.getMinY(), env2.getMinY());
    const maxx = Math.max(env1.getMaxX(), env2.getMaxX());
    const maxy = Math.max(env1.getMaxY(), env2.getMaxY());
    return _EnvelopeDistance.distance(minx, miny, maxx, maxy);
  }
  static minMaxDistance(a, b) {
    const aminx = a.getMinX();
    const aminy = a.getMinY();
    const amaxx = a.getMaxX();
    const amaxy = a.getMaxY();
    const bminx = b.getMinX();
    const bminy = b.getMinY();
    const bmaxx = b.getMaxX();
    const bmaxy = b.getMaxY();
    let dist = _EnvelopeDistance.maxDistance(aminx, aminy, aminx, amaxy, bminx, bminy, bminx, bmaxy);
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, aminx, amaxy, bminx, bminy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, aminx, amaxy, bmaxx, bmaxy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, aminx, amaxy, bmaxx, bmaxy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, amaxx, aminy, bminx, bminy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, amaxx, aminy, bminx, bminy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, amaxx, aminy, bmaxx, bmaxy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(aminx, aminy, amaxx, aminy, bmaxx, bmaxy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, aminx, amaxy, bminx, bminy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, aminx, amaxy, bminx, bminy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, aminx, amaxy, bmaxx, bmaxy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, aminx, amaxy, bmaxx, bmaxy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, amaxx, aminy, bminx, bminy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, amaxx, aminy, bminx, bminy, bmaxx, bminy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, amaxx, aminy, bmaxx, bmaxy, bminx, bmaxy));
    dist = Math.min(dist, _EnvelopeDistance.maxDistance(amaxx, amaxy, amaxx, aminy, bmaxx, bmaxy, bmaxx, bminy));
    return dist;
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/BoundablePair.js
var BoundablePair = class _BoundablePair {
  constructor() {
    _BoundablePair.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._boundable1 = null;
    this._boundable2 = null;
    this._distance = null;
    this._itemDistance = null;
    const boundable1 = arguments[0], boundable2 = arguments[1], itemDistance = arguments[2];
    this._boundable1 = boundable1;
    this._boundable2 = boundable2;
    this._itemDistance = itemDistance;
    this._distance = this.distance();
  }
  static area(b) {
    return b.getBounds().getArea();
  }
  static isComposite(item) {
    return item instanceof AbstractNode;
  }
  maximumDistance() {
    return EnvelopeDistance.maximumDistance(this._boundable1.getBounds(), this._boundable2.getBounds());
  }
  expandToQueue(priQ, minDistance) {
    const isComp1 = _BoundablePair.isComposite(this._boundable1);
    const isComp2 = _BoundablePair.isComposite(this._boundable2);
    if (isComp1 && isComp2) {
      if (_BoundablePair.area(this._boundable1) > _BoundablePair.area(this._boundable2)) {
        this.expand(this._boundable1, this._boundable2, false, priQ, minDistance);
        return null;
      } else {
        this.expand(this._boundable2, this._boundable1, true, priQ, minDistance);
        return null;
      }
    } else if (isComp1) {
      this.expand(this._boundable1, this._boundable2, false, priQ, minDistance);
      return null;
    } else if (isComp2) {
      this.expand(this._boundable2, this._boundable1, true, priQ, minDistance);
      return null;
    }
    throw new IllegalArgumentException("neither boundable is composite");
  }
  isLeaves() {
    return !(_BoundablePair.isComposite(this._boundable1) || _BoundablePair.isComposite(this._boundable2));
  }
  compareTo(o) {
    const nd = o;
    if (this._distance < nd._distance) return -1;
    if (this._distance > nd._distance) return 1;
    return 0;
  }
  expand(bndComposite, bndOther, isFlipped, priQ, minDistance) {
    const children = bndComposite.getChildBoundables();
    for (let i = children.iterator(); i.hasNext(); ) {
      const child = i.next();
      let bp = null;
      if (isFlipped)
        bp = new _BoundablePair(bndOther, child, this._itemDistance);
      else
        bp = new _BoundablePair(child, bndOther, this._itemDistance);
      if (bp.getDistance() < minDistance)
        priQ.add(bp);
    }
  }
  getBoundable(i) {
    if (i === 0) return this._boundable1;
    return this._boundable2;
  }
  getDistance() {
    return this._distance;
  }
  distance() {
    if (this.isLeaves())
      return this._itemDistance.distance(this._boundable1, this._boundable2);
    return this._boundable1.getBounds().distance(this._boundable2.getBounds());
  }
  get interfaces_() {
    return [Comparable];
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/AbstractSTRtree.js
var AbstractSTRtree = class _AbstractSTRtree {
  constructor() {
    _AbstractSTRtree.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._root = null;
    this._built = false;
    this._itemBoundables = new ArrayList();
    this._nodeCapacity = null;
    if (arguments.length === 0) {
      _AbstractSTRtree.constructor_.call(this, _AbstractSTRtree.DEFAULT_NODE_CAPACITY);
    } else if (arguments.length === 1) {
      const nodeCapacity = arguments[0];
      Assert.isTrue(nodeCapacity > 1, "Node capacity must be greater than 1");
      this._nodeCapacity = nodeCapacity;
    }
  }
  static compareDoubles(a, b) {
    return a > b ? 1 : a < b ? -1 : 0;
  }
  queryInternal() {
    if (hasInterface_default(arguments[2], ItemVisitor) && (arguments[0] instanceof Object && arguments[1] instanceof AbstractNode)) {
      const searchBounds = arguments[0], node = arguments[1], visitor = arguments[2];
      const childBoundables = node.getChildBoundables();
      for (let i = 0; i < childBoundables.size(); i++) {
        const childBoundable = childBoundables.get(i);
        if (!this.getIntersectsOp().intersects(childBoundable.getBounds(), searchBounds))
          continue;
        if (childBoundable instanceof AbstractNode)
          this.queryInternal(searchBounds, childBoundable, visitor);
        else if (childBoundable instanceof ItemBoundable)
          visitor.visitItem(childBoundable.getItem());
        else
          Assert.shouldNeverReachHere();
      }
    } else if (hasInterface_default(arguments[2], List) && (arguments[0] instanceof Object && arguments[1] instanceof AbstractNode)) {
      const searchBounds = arguments[0], node = arguments[1], matches = arguments[2];
      const childBoundables = node.getChildBoundables();
      for (let i = 0; i < childBoundables.size(); i++) {
        const childBoundable = childBoundables.get(i);
        if (!this.getIntersectsOp().intersects(childBoundable.getBounds(), searchBounds))
          continue;
        if (childBoundable instanceof AbstractNode)
          this.queryInternal(searchBounds, childBoundable, matches);
        else if (childBoundable instanceof ItemBoundable)
          matches.add(childBoundable.getItem());
        else
          Assert.shouldNeverReachHere();
      }
    }
  }
  getNodeCapacity() {
    return this._nodeCapacity;
  }
  lastNode(nodes) {
    return nodes.get(nodes.size() - 1);
  }
  size() {
    if (arguments.length === 0) {
      if (this.isEmpty())
        return 0;
      this.build();
      return this.size(this._root);
    } else if (arguments.length === 1) {
      const node = arguments[0];
      let size = 0;
      for (let i = node.getChildBoundables().iterator(); i.hasNext(); ) {
        const childBoundable = i.next();
        if (childBoundable instanceof AbstractNode)
          size += this.size(childBoundable);
        else if (childBoundable instanceof ItemBoundable)
          size += 1;
      }
      return size;
    }
  }
  removeItem(node, item) {
    let childToRemove = null;
    for (let i = node.getChildBoundables().iterator(); i.hasNext(); ) {
      const childBoundable = i.next();
      if (childBoundable instanceof ItemBoundable) {
        if (childBoundable.getItem() === item) childToRemove = childBoundable;
      }
    }
    if (childToRemove !== null) {
      node.getChildBoundables().remove(childToRemove);
      return true;
    }
    return false;
  }
  itemsTree() {
    if (arguments.length === 0) {
      this.build();
      const valuesTree = this.itemsTree(this._root);
      if (valuesTree === null) return new ArrayList();
      return valuesTree;
    } else if (arguments.length === 1) {
      const node = arguments[0];
      const valuesTreeForNode = new ArrayList();
      for (let i = node.getChildBoundables().iterator(); i.hasNext(); ) {
        const childBoundable = i.next();
        if (childBoundable instanceof AbstractNode) {
          const valuesTreeForChild = this.itemsTree(childBoundable);
          if (valuesTreeForChild !== null) valuesTreeForNode.add(valuesTreeForChild);
        } else if (childBoundable instanceof ItemBoundable) {
          valuesTreeForNode.add(childBoundable.getItem());
        } else {
          Assert.shouldNeverReachHere();
        }
      }
      if (valuesTreeForNode.size() <= 0) return null;
      return valuesTreeForNode;
    }
  }
  insert(bounds, item) {
    Assert.isTrue(!this._built, "Cannot insert items into an STR packed R-tree after it has been built.");
    this._itemBoundables.add(new ItemBoundable(bounds, item));
  }
  boundablesAtLevel() {
    if (arguments.length === 1) {
      const level = arguments[0];
      const boundables = new ArrayList();
      this.boundablesAtLevel(level, this._root, boundables);
      return boundables;
    } else if (arguments.length === 3) {
      const level = arguments[0], top = arguments[1], boundables = arguments[2];
      Assert.isTrue(level > -2);
      if (top.getLevel() === level) {
        boundables.add(top);
        return null;
      }
      for (let i = top.getChildBoundables().iterator(); i.hasNext(); ) {
        const boundable = i.next();
        if (boundable instanceof AbstractNode) {
          this.boundablesAtLevel(level, boundable, boundables);
        } else {
          Assert.isTrue(boundable instanceof ItemBoundable);
          if (level === -1)
            boundables.add(boundable);
        }
      }
      return null;
    }
  }
  query() {
    if (arguments.length === 1) {
      const searchBounds = arguments[0];
      this.build();
      const matches = new ArrayList();
      if (this.isEmpty())
        return matches;
      if (this.getIntersectsOp().intersects(this._root.getBounds(), searchBounds))
        this.queryInternal(searchBounds, this._root, matches);
      return matches;
    } else if (arguments.length === 2) {
      const searchBounds = arguments[0], visitor = arguments[1];
      this.build();
      if (this.isEmpty())
        return null;
      if (this.getIntersectsOp().intersects(this._root.getBounds(), searchBounds))
        this.queryInternal(searchBounds, this._root, visitor);
    }
  }
  build() {
    if (this._built) return null;
    this._root = this._itemBoundables.isEmpty() ? this.createNode(0) : this.createHigherLevels(this._itemBoundables, -1);
    this._itemBoundables = null;
    this._built = true;
  }
  getRoot() {
    this.build();
    return this._root;
  }
  remove() {
    if (arguments.length === 2) {
      const searchBounds = arguments[0], item = arguments[1];
      this.build();
      if (this.getIntersectsOp().intersects(this._root.getBounds(), searchBounds))
        return this.remove(searchBounds, this._root, item);
      return false;
    } else if (arguments.length === 3) {
      const searchBounds = arguments[0], node = arguments[1], item = arguments[2];
      let found = this.removeItem(node, item);
      if (found) return true;
      let childToPrune = null;
      for (let i = node.getChildBoundables().iterator(); i.hasNext(); ) {
        const childBoundable = i.next();
        if (!this.getIntersectsOp().intersects(childBoundable.getBounds(), searchBounds))
          continue;
        if (childBoundable instanceof AbstractNode) {
          found = this.remove(searchBounds, childBoundable, item);
          if (found) {
            childToPrune = childBoundable;
            break;
          }
        }
      }
      if (childToPrune !== null) {
        if (childToPrune.getChildBoundables().isEmpty())
          node.getChildBoundables().remove(childToPrune);
      }
      return found;
    }
  }
  createHigherLevels(boundablesOfALevel, level) {
    Assert.isTrue(!boundablesOfALevel.isEmpty());
    const parentBoundables = this.createParentBoundables(boundablesOfALevel, level + 1);
    if (parentBoundables.size() === 1)
      return parentBoundables.get(0);
    return this.createHigherLevels(parentBoundables, level + 1);
  }
  depth() {
    if (arguments.length === 0) {
      if (this.isEmpty())
        return 0;
      this.build();
      return this.depth(this._root);
    } else if (arguments.length === 1) {
      const node = arguments[0];
      let maxChildDepth = 0;
      for (let i = node.getChildBoundables().iterator(); i.hasNext(); ) {
        const childBoundable = i.next();
        if (childBoundable instanceof AbstractNode) {
          const childDepth = this.depth(childBoundable);
          if (childDepth > maxChildDepth) maxChildDepth = childDepth;
        }
      }
      return maxChildDepth + 1;
    }
  }
  createParentBoundables(childBoundables, newLevel) {
    Assert.isTrue(!childBoundables.isEmpty());
    const parentBoundables = new ArrayList();
    parentBoundables.add(this.createNode(newLevel));
    const sortedChildBoundables = new ArrayList(childBoundables);
    Collections_default.sort(sortedChildBoundables, this.getComparator());
    for (let i = sortedChildBoundables.iterator(); i.hasNext(); ) {
      const childBoundable = i.next();
      if (this.lastNode(parentBoundables).getChildBoundables().size() === this.getNodeCapacity())
        parentBoundables.add(this.createNode(newLevel));
      this.lastNode(parentBoundables).addChildBoundable(childBoundable);
    }
    return parentBoundables;
  }
  isEmpty() {
    if (!this._built) return this._itemBoundables.isEmpty();
    return this._root.isEmpty();
  }
  get interfaces_() {
    return [Serializable];
  }
};
function IntersectsOp2() {
}
AbstractSTRtree.IntersectsOp = IntersectsOp2;
AbstractSTRtree.DEFAULT_NODE_CAPACITY = 10;

// node_modules/jsts/org/locationtech/jts/index/strtree/ItemDistance.js
var ItemDistance = class {
  distance(item1, item2) {
  }
};

// node_modules/jsts/org/locationtech/jts/index/strtree/STRtree.js
var STRtree = class _STRtree extends AbstractSTRtree {
  constructor() {
    super();
    _STRtree.constructor_.apply(this, arguments);
  }
  static constructor_() {
    if (arguments.length === 0) {
      _STRtree.constructor_.call(this, _STRtree.DEFAULT_NODE_CAPACITY);
    } else if (arguments.length === 1) {
      const nodeCapacity = arguments[0];
      AbstractSTRtree.constructor_.call(this, nodeCapacity);
    }
  }
  static centreX(e) {
    return _STRtree.avg(e.getMinX(), e.getMaxX());
  }
  static avg(a, b) {
    return (a + b) / 2;
  }
  static getItems(kNearestNeighbors) {
    const items = new Array(kNearestNeighbors.size()).fill(null);
    let count = 0;
    while (!kNearestNeighbors.isEmpty()) {
      const bp = kNearestNeighbors.poll();
      items[count] = bp.getBoundable(0).getItem();
      count++;
    }
    return items;
  }
  static centreY(e) {
    return _STRtree.avg(e.getMinY(), e.getMaxY());
  }
  createParentBoundablesFromVerticalSlices(verticalSlices, newLevel) {
    Assert.isTrue(verticalSlices.length > 0);
    const parentBoundables = new ArrayList();
    for (let i = 0; i < verticalSlices.length; i++)
      parentBoundables.addAll(this.createParentBoundablesFromVerticalSlice(verticalSlices[i], newLevel));
    return parentBoundables;
  }
  nearestNeighbourK() {
    if (arguments.length === 2) {
      const initBndPair = arguments[0], k = arguments[1];
      return this.nearestNeighbourK(initBndPair, Double.POSITIVE_INFINITY, k);
    } else if (arguments.length === 3) {
      const initBndPair = arguments[0], maxDistance = arguments[1], k = arguments[2];
      let distanceLowerBound = maxDistance;
      const priQ = new PriorityQueue();
      priQ.add(initBndPair);
      const kNearestNeighbors = new PriorityQueue();
      while (!priQ.isEmpty() && distanceLowerBound >= 0) {
        const bndPair = priQ.poll();
        const pairDistance = bndPair.getDistance();
        if (pairDistance >= distanceLowerBound)
          break;
        if (bndPair.isLeaves())
          if (kNearestNeighbors.size() < k) {
            kNearestNeighbors.add(bndPair);
          } else {
            const bp1 = kNearestNeighbors.peek();
            if (bp1.getDistance() > pairDistance) {
              kNearestNeighbors.poll();
              kNearestNeighbors.add(bndPair);
            }
            const bp2 = kNearestNeighbors.peek();
            distanceLowerBound = bp2.getDistance();
          }
        else
          bndPair.expandToQueue(priQ, distanceLowerBound);
      }
      return _STRtree.getItems(kNearestNeighbors);
    }
  }
  createNode(level) {
    return new STRtreeNode(level);
  }
  size() {
    if (arguments.length === 0)
      return super.size.call(this);
    else return super.size.apply(this, arguments);
  }
  insert() {
    if (arguments.length === 2 && (arguments[1] instanceof Object && arguments[0] instanceof Envelope)) {
      const itemEnv = arguments[0], item = arguments[1];
      if (itemEnv.isNull())
        return null;
      super.insert.call(this, itemEnv, item);
    } else {
      return super.insert.apply(this, arguments);
    }
  }
  getIntersectsOp() {
    return _STRtree.intersectsOp;
  }
  verticalSlices(childBoundables, sliceCount) {
    const sliceCapacity = Math.trunc(Math.ceil(childBoundables.size() / sliceCount));
    const slices = new Array(sliceCount).fill(null);
    const i = childBoundables.iterator();
    for (let j = 0; j < sliceCount; j++) {
      slices[j] = new ArrayList();
      let boundablesAddedToSlice = 0;
      while (i.hasNext() && boundablesAddedToSlice < sliceCapacity) {
        const childBoundable = i.next();
        slices[j].add(childBoundable);
        boundablesAddedToSlice++;
      }
    }
    return slices;
  }
  query() {
    if (arguments.length === 1) {
      const searchEnv = arguments[0];
      return super.query.call(this, searchEnv);
    } else if (arguments.length === 2) {
      const searchEnv = arguments[0], visitor = arguments[1];
      super.query.call(this, searchEnv, visitor);
    }
  }
  getComparator() {
    return _STRtree.yComparator;
  }
  createParentBoundablesFromVerticalSlice(childBoundables, newLevel) {
    return super.createParentBoundables.call(this, childBoundables, newLevel);
  }
  remove() {
    if (arguments.length === 2 && (arguments[1] instanceof Object && arguments[0] instanceof Envelope)) {
      const itemEnv = arguments[0], item = arguments[1];
      return super.remove.call(this, itemEnv, item);
    } else {
      return super.remove.apply(this, arguments);
    }
  }
  depth() {
    if (arguments.length === 0)
      return super.depth.call(this);
    else return super.depth.apply(this, arguments);
  }
  createParentBoundables(childBoundables, newLevel) {
    Assert.isTrue(!childBoundables.isEmpty());
    const minLeafCount = Math.trunc(Math.ceil(childBoundables.size() / this.getNodeCapacity()));
    const sortedChildBoundables = new ArrayList(childBoundables);
    Collections_default.sort(sortedChildBoundables, _STRtree.xComparator);
    const verticalSlices = this.verticalSlices(sortedChildBoundables, Math.trunc(Math.ceil(Math.sqrt(minLeafCount))));
    return this.createParentBoundablesFromVerticalSlices(verticalSlices, newLevel);
  }
  nearestNeighbour() {
    if (arguments.length === 1) {
      if (hasInterface_default(arguments[0], ItemDistance)) {
        const itemDist = arguments[0];
        if (this.isEmpty()) return null;
        const bp = new BoundablePair(this.getRoot(), this.getRoot(), itemDist);
        return this.nearestNeighbour(bp);
      } else if (arguments[0] instanceof BoundablePair) {
        const initBndPair = arguments[0];
        let distanceLowerBound = Double.POSITIVE_INFINITY;
        let minPair = null;
        const priQ = new PriorityQueue();
        priQ.add(initBndPair);
        while (!priQ.isEmpty() && distanceLowerBound > 0) {
          const bndPair = priQ.poll();
          const pairDistance = bndPair.getDistance();
          if (pairDistance >= distanceLowerBound) break;
          if (bndPair.isLeaves()) {
            distanceLowerBound = pairDistance;
            minPair = bndPair;
          } else {
            bndPair.expandToQueue(priQ, distanceLowerBound);
          }
        }
        if (minPair === null) return null;
        return [minPair.getBoundable(0).getItem(), minPair.getBoundable(1).getItem()];
      }
    } else if (arguments.length === 2) {
      const tree = arguments[0], itemDist = arguments[1];
      if (this.isEmpty() || tree.isEmpty()) return null;
      const bp = new BoundablePair(this.getRoot(), tree.getRoot(), itemDist);
      return this.nearestNeighbour(bp);
    } else if (arguments.length === 3) {
      const env = arguments[0], item = arguments[1], itemDist = arguments[2];
      const bnd = new ItemBoundable(env, item);
      const bp = new BoundablePair(this.getRoot(), bnd, itemDist);
      return this.nearestNeighbour(bp)[0];
    } else if (arguments.length === 4) {
      const env = arguments[0], item = arguments[1], itemDist = arguments[2], k = arguments[3];
      const bnd = new ItemBoundable(env, item);
      const bp = new BoundablePair(this.getRoot(), bnd, itemDist);
      return this.nearestNeighbourK(bp, k);
    }
  }
  isWithinDistance() {
    if (arguments.length === 2) {
      const initBndPair = arguments[0], maxDistance = arguments[1];
      let distanceUpperBound = Double.POSITIVE_INFINITY;
      const priQ = new PriorityQueue();
      priQ.add(initBndPair);
      while (!priQ.isEmpty()) {
        const bndPair = priQ.poll();
        const pairDistance = bndPair.getDistance();
        if (pairDistance > maxDistance) return false;
        if (bndPair.maximumDistance() <= maxDistance) return true;
        if (bndPair.isLeaves()) {
          distanceUpperBound = pairDistance;
          if (distanceUpperBound <= maxDistance) return true;
        } else {
          bndPair.expandToQueue(priQ, distanceUpperBound);
        }
      }
      return false;
    } else if (arguments.length === 3) {
      const tree = arguments[0], itemDist = arguments[1], maxDistance = arguments[2];
      const bp = new BoundablePair(this.getRoot(), tree.getRoot(), itemDist);
      return this.isWithinDistance(bp, maxDistance);
    }
  }
  get interfaces_() {
    return [SpatialIndex, Serializable];
  }
};
var STRtreeNode = class _STRtreeNode extends AbstractNode {
  constructor() {
    super();
    _STRtreeNode.constructor_.apply(this, arguments);
  }
  static constructor_() {
    const level = arguments[0];
    AbstractNode.constructor_.call(this, level);
  }
  computeBounds() {
    let bounds = null;
    for (let i = this.getChildBoundables().iterator(); i.hasNext(); ) {
      const childBoundable = i.next();
      if (bounds === null)
        bounds = new Envelope(childBoundable.getBounds());
      else
        bounds.expandToInclude(childBoundable.getBounds());
    }
    return bounds;
  }
};
STRtree.STRtreeNode = STRtreeNode;
STRtree.xComparator = new class {
  get interfaces_() {
    return [Comparator];
  }
  compare(o1, o2) {
    return AbstractSTRtree.compareDoubles(STRtree.centreX(o1.getBounds()), STRtree.centreX(o2.getBounds()));
  }
}();
STRtree.yComparator = new class {
  get interfaces_() {
    return [Comparator];
  }
  compare(o1, o2) {
    return AbstractSTRtree.compareDoubles(STRtree.centreY(o1.getBounds()), STRtree.centreY(o2.getBounds()));
  }
}();
STRtree.intersectsOp = new class {
  get interfaces_() {
    return [IntersectsOp];
  }
  intersects(aBounds, bBounds) {
    return aBounds.intersects(bBounds);
  }
}();
STRtree.DEFAULT_NODE_CAPACITY = 10;

// node_modules/jsts/org/locationtech/jts/operation/valid/IndexedNestedRingTester.js
var IndexedNestedRingTester = class _IndexedNestedRingTester {
  constructor() {
    _IndexedNestedRingTester.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._graph = null;
    this._rings = new ArrayList();
    this._totalEnv = new Envelope();
    this._index = null;
    this._nestedPt = null;
    const graph = arguments[0];
    this._graph = graph;
  }
  buildIndex() {
    this._index = new STRtree();
    for (let i = 0; i < this._rings.size(); i++) {
      const ring = this._rings.get(i);
      const env = ring.getEnvelopeInternal();
      this._index.insert(env, ring);
    }
  }
  getNestedPoint() {
    return this._nestedPt;
  }
  isNonNested() {
    this.buildIndex();
    for (let i = 0; i < this._rings.size(); i++) {
      const innerRing = this._rings.get(i);
      const innerRingPts = innerRing.getCoordinates();
      const results = this._index.query(innerRing.getEnvelopeInternal());
      for (let j = 0; j < results.size(); j++) {
        const searchRing = results.get(j);
        const searchRingPts = searchRing.getCoordinates();
        if (innerRing === searchRing) continue;
        if (!innerRing.getEnvelopeInternal().intersects(searchRing.getEnvelopeInternal())) continue;
        const innerRingPt = IsValidOp.findPtNotNode(innerRingPts, searchRing, this._graph);
        if (innerRingPt === null) continue;
        const isInside = PointLocation.isInRing(innerRingPt, searchRingPts);
        if (isInside) {
          this._nestedPt = innerRingPt;
          return false;
        }
      }
    }
    return true;
  }
  add(ring) {
    this._rings.add(ring);
    this._totalEnv.expandToInclude(ring.getEnvelopeInternal());
  }
};

// node_modules/jsts/org/locationtech/jts/operation/valid/TopologyValidationError.js
var TopologyValidationError = class _TopologyValidationError {
  constructor() {
    _TopologyValidationError.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._errorType = null;
    this._pt = null;
    if (arguments.length === 1) {
      const errorType = arguments[0];
      _TopologyValidationError.constructor_.call(this, errorType, null);
    } else if (arguments.length === 2) {
      const errorType = arguments[0], pt = arguments[1];
      this._errorType = errorType;
      if (pt !== null) this._pt = pt.copy();
    }
  }
  getErrorType() {
    return this._errorType;
  }
  getMessage() {
    return _TopologyValidationError.errMsg[this._errorType];
  }
  getCoordinate() {
    return this._pt;
  }
  toString() {
    let locStr = "";
    if (this._pt !== null) locStr = " at or near point " + this._pt;
    return this.getMessage() + locStr;
  }
};
TopologyValidationError.ERROR = 0;
TopologyValidationError.REPEATED_POINT = 1;
TopologyValidationError.HOLE_OUTSIDE_SHELL = 2;
TopologyValidationError.NESTED_HOLES = 3;
TopologyValidationError.DISCONNECTED_INTERIOR = 4;
TopologyValidationError.SELF_INTERSECTION = 5;
TopologyValidationError.RING_SELF_INTERSECTION = 6;
TopologyValidationError.NESTED_SHELLS = 7;
TopologyValidationError.DUPLICATE_RINGS = 8;
TopologyValidationError.TOO_FEW_POINTS = 9;
TopologyValidationError.INVALID_COORDINATE = 10;
TopologyValidationError.RING_NOT_CLOSED = 11;
TopologyValidationError.errMsg = ["Topology Validation Error", "Repeated Point", "Hole lies outside shell", "Holes are nested", "Interior is disconnected", "Self-intersection", "Ring Self-intersection", "Nested shells", "Duplicate Rings", "Too few distinct points in geometry component", "Invalid Coordinate", "Ring is not closed"];

// node_modules/jsts/org/locationtech/jts/operation/valid/IsValidOp.js
var IsValidOp = class _IsValidOp {
  constructor() {
    _IsValidOp.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._parentGeometry = null;
    this._isSelfTouchingRingFormingHoleValid = false;
    this._validErr = null;
    const parentGeometry = arguments[0];
    this._parentGeometry = parentGeometry;
  }
  static findPtNotNode(testCoords, searchRing, graph) {
    const searchEdge = graph.findEdge(searchRing);
    const eiList = searchEdge.getEdgeIntersectionList();
    for (let i = 0; i < testCoords.length; i++) {
      const pt = testCoords[i];
      if (!eiList.isIntersection(pt)) return pt;
    }
    return null;
  }
  static isValid() {
    if (arguments[0] instanceof Geometry) {
      const geom = arguments[0];
      const isValidOp = new _IsValidOp(geom);
      return isValidOp.isValid();
    } else if (arguments[0] instanceof Coordinate) {
      const coord = arguments[0];
      if (Double.isNaN(coord.x)) return false;
      if (Double.isInfinite(coord.x)) return false;
      if (Double.isNaN(coord.y)) return false;
      if (Double.isInfinite(coord.y)) return false;
      return true;
    }
  }
  checkInvalidCoordinates() {
    if (arguments[0] instanceof Array) {
      const coords = arguments[0];
      for (let i = 0; i < coords.length; i++)
        if (!_IsValidOp.isValid(coords[i])) {
          this._validErr = new TopologyValidationError(TopologyValidationError.INVALID_COORDINATE, coords[i]);
          return null;
        }
    } else if (arguments[0] instanceof Polygon) {
      const poly = arguments[0];
      this.checkInvalidCoordinates(poly.getExteriorRing().getCoordinates());
      if (this._validErr !== null) return null;
      for (let i = 0; i < poly.getNumInteriorRing(); i++) {
        this.checkInvalidCoordinates(poly.getInteriorRingN(i).getCoordinates());
        if (this._validErr !== null) return null;
      }
    }
  }
  checkHolesNotNested(p, graph) {
    if (p.getNumInteriorRing() <= 0) return null;
    const nestedTester = new IndexedNestedRingTester(graph);
    for (let i = 0; i < p.getNumInteriorRing(); i++) {
      const innerHole = p.getInteriorRingN(i);
      if (innerHole.isEmpty()) continue;
      nestedTester.add(innerHole);
    }
    const isNonNested = nestedTester.isNonNested();
    if (!isNonNested)
      this._validErr = new TopologyValidationError(TopologyValidationError.NESTED_HOLES, nestedTester.getNestedPoint());
  }
  checkConsistentArea(graph) {
    const cat = new ConsistentAreaTester(graph);
    const isValidArea = cat.isNodeConsistentArea();
    if (!isValidArea) {
      this._validErr = new TopologyValidationError(TopologyValidationError.SELF_INTERSECTION, cat.getInvalidPoint());
      return null;
    }
    if (cat.hasDuplicateRings())
      this._validErr = new TopologyValidationError(TopologyValidationError.DUPLICATE_RINGS, cat.getInvalidPoint());
  }
  isValid() {
    this.checkValid(this._parentGeometry);
    return this._validErr === null;
  }
  checkShellInsideHole(shell, hole, graph) {
    const shellPts = shell.getCoordinates();
    const holePts = hole.getCoordinates();
    const shellPt = _IsValidOp.findPtNotNode(shellPts, hole, graph);
    if (shellPt !== null) {
      const insideHole = PointLocation.isInRing(shellPt, holePts);
      if (!insideHole)
        return shellPt;
    }
    const holePt = _IsValidOp.findPtNotNode(holePts, shell, graph);
    if (holePt !== null) {
      const insideShell = PointLocation.isInRing(holePt, shellPts);
      if (insideShell)
        return holePt;
      return null;
    }
    Assert.shouldNeverReachHere("points in shell and hole appear to be equal");
    return null;
  }
  checkNoSelfIntersectingRings(graph) {
    for (let i = graph.getEdgeIterator(); i.hasNext(); ) {
      const e = i.next();
      this.checkNoSelfIntersectingRing(e.getEdgeIntersectionList());
      if (this._validErr !== null) return null;
    }
  }
  checkConnectedInteriors(graph) {
    const cit = new ConnectedInteriorTester(graph);
    if (!cit.isInteriorsConnected()) this._validErr = new TopologyValidationError(TopologyValidationError.DISCONNECTED_INTERIOR, cit.getCoordinate());
  }
  checkNoSelfIntersectingRing(eiList) {
    const nodeSet = new TreeSet();
    let isFirst = true;
    for (let i = eiList.iterator(); i.hasNext(); ) {
      const ei = i.next();
      if (isFirst) {
        isFirst = false;
        continue;
      }
      if (nodeSet.contains(ei.coord)) {
        this._validErr = new TopologyValidationError(TopologyValidationError.RING_SELF_INTERSECTION, ei.coord);
        return null;
      } else {
        nodeSet.add(ei.coord);
      }
    }
  }
  checkHolesInShell(p, graph) {
    if (p.getNumInteriorRing() <= 0) return null;
    const shell = p.getExteriorRing();
    const isShellEmpty = shell.isEmpty();
    const pir = new IndexedPointInAreaLocator(shell);
    for (let i = 0; i < p.getNumInteriorRing(); i++) {
      const hole = p.getInteriorRingN(i);
      let holePt = null;
      if (hole.isEmpty()) continue;
      holePt = _IsValidOp.findPtNotNode(hole.getCoordinates(), shell, graph);
      if (holePt === null) return null;
      const outside = isShellEmpty || Location.EXTERIOR === pir.locate(holePt);
      if (outside) {
        this._validErr = new TopologyValidationError(TopologyValidationError.HOLE_OUTSIDE_SHELL, holePt);
        return null;
      }
    }
  }
  checkTooFewPoints(graph) {
    if (graph.hasTooFewPoints()) {
      this._validErr = new TopologyValidationError(TopologyValidationError.TOO_FEW_POINTS, graph.getInvalidPoint());
      return null;
    }
  }
  getValidationError() {
    this.checkValid(this._parentGeometry);
    return this._validErr;
  }
  checkValid() {
    if (arguments[0] instanceof Point) {
      const g = arguments[0];
      this.checkInvalidCoordinates(g.getCoordinates());
    } else if (arguments[0] instanceof MultiPoint) {
      const g = arguments[0];
      this.checkInvalidCoordinates(g.getCoordinates());
    } else if (arguments[0] instanceof LinearRing) {
      const g = arguments[0];
      this.checkInvalidCoordinates(g.getCoordinates());
      if (this._validErr !== null) return null;
      this.checkClosedRing(g);
      if (this._validErr !== null) return null;
      const graph = new GeometryGraph(0, g);
      this.checkTooFewPoints(graph);
      if (this._validErr !== null) return null;
      const li = new RobustLineIntersector();
      graph.computeSelfNodes(li, true, true);
      this.checkNoSelfIntersectingRings(graph);
    } else if (arguments[0] instanceof LineString) {
      const g = arguments[0];
      this.checkInvalidCoordinates(g.getCoordinates());
      if (this._validErr !== null) return null;
      const graph = new GeometryGraph(0, g);
      this.checkTooFewPoints(graph);
    } else if (arguments[0] instanceof Polygon) {
      const g = arguments[0];
      this.checkInvalidCoordinates(g);
      if (this._validErr !== null) return null;
      this.checkClosedRings(g);
      if (this._validErr !== null) return null;
      const graph = new GeometryGraph(0, g);
      this.checkTooFewPoints(graph);
      if (this._validErr !== null) return null;
      this.checkConsistentArea(graph);
      if (this._validErr !== null) return null;
      if (!this._isSelfTouchingRingFormingHoleValid) {
        this.checkNoSelfIntersectingRings(graph);
        if (this._validErr !== null) return null;
      }
      this.checkHolesInShell(g, graph);
      if (this._validErr !== null) return null;
      this.checkHolesNotNested(g, graph);
      if (this._validErr !== null) return null;
      this.checkConnectedInteriors(graph);
    } else if (arguments[0] instanceof MultiPolygon) {
      const g = arguments[0];
      for (let i = 0; i < g.getNumGeometries(); i++) {
        const p = g.getGeometryN(i);
        this.checkInvalidCoordinates(p);
        if (this._validErr !== null) return null;
        this.checkClosedRings(p);
        if (this._validErr !== null) return null;
      }
      const graph = new GeometryGraph(0, g);
      this.checkTooFewPoints(graph);
      if (this._validErr !== null) return null;
      this.checkConsistentArea(graph);
      if (this._validErr !== null) return null;
      if (!this._isSelfTouchingRingFormingHoleValid) {
        this.checkNoSelfIntersectingRings(graph);
        if (this._validErr !== null) return null;
      }
      for (let i = 0; i < g.getNumGeometries(); i++) {
        const p = g.getGeometryN(i);
        this.checkHolesInShell(p, graph);
        if (this._validErr !== null) return null;
      }
      for (let i = 0; i < g.getNumGeometries(); i++) {
        const p = g.getGeometryN(i);
        this.checkHolesNotNested(p, graph);
        if (this._validErr !== null) return null;
      }
      this.checkShellsNotNested(g, graph);
      if (this._validErr !== null) return null;
      this.checkConnectedInteriors(graph);
    } else if (arguments[0] instanceof GeometryCollection) {
      const gc = arguments[0];
      for (let i = 0; i < gc.getNumGeometries(); i++) {
        const g = gc.getGeometryN(i);
        this.checkValid(g);
        if (this._validErr !== null) return null;
      }
    } else if (arguments[0] instanceof Geometry) {
      const g = arguments[0];
      this._validErr = null;
      if (g.isEmpty()) return null;
      if (g instanceof Point) this.checkValid(g);
      else if (g instanceof MultiPoint) this.checkValid(g);
      else if (g instanceof LinearRing) this.checkValid(g);
      else if (g instanceof LineString) this.checkValid(g);
      else if (g instanceof Polygon) this.checkValid(g);
      else if (g instanceof MultiPolygon) this.checkValid(g);
      else if (g instanceof GeometryCollection) this.checkValid(g);
      else throw new UnsupportedOperationException(g.getGeometryType());
    }
  }
  setSelfTouchingRingFormingHoleValid(isValid) {
    this._isSelfTouchingRingFormingHoleValid = isValid;
  }
  checkShellNotNested(shell, p, graph) {
    const shellPts = shell.getCoordinates();
    const polyShell = p.getExteriorRing();
    if (polyShell.isEmpty()) return null;
    const polyPts = polyShell.getCoordinates();
    const shellPt = _IsValidOp.findPtNotNode(shellPts, polyShell, graph);
    if (shellPt === null) return null;
    const insidePolyShell = PointLocation.isInRing(shellPt, polyPts);
    if (!insidePolyShell) return null;
    if (p.getNumInteriorRing() <= 0) {
      this._validErr = new TopologyValidationError(TopologyValidationError.NESTED_SHELLS, shellPt);
      return null;
    }
    let badNestedPt = null;
    for (let i = 0; i < p.getNumInteriorRing(); i++) {
      const hole = p.getInteriorRingN(i);
      badNestedPt = this.checkShellInsideHole(shell, hole, graph);
      if (badNestedPt === null) return null;
    }
    this._validErr = new TopologyValidationError(TopologyValidationError.NESTED_SHELLS, badNestedPt);
  }
  checkClosedRings(poly) {
    this.checkClosedRing(poly.getExteriorRing());
    if (this._validErr !== null) return null;
    for (let i = 0; i < poly.getNumInteriorRing(); i++) {
      this.checkClosedRing(poly.getInteriorRingN(i));
      if (this._validErr !== null) return null;
    }
  }
  checkClosedRing(ring) {
    if (ring.isEmpty()) return null;
    if (!ring.isClosed()) {
      let pt = null;
      if (ring.getNumPoints() >= 1) pt = ring.getCoordinateN(0);
      this._validErr = new TopologyValidationError(TopologyValidationError.RING_NOT_CLOSED, pt);
    }
  }
  checkShellsNotNested(mp, graph) {
    for (let i = 0; i < mp.getNumGeometries(); i++) {
      const p = mp.getGeometryN(i);
      const shell = p.getExteriorRing();
      for (let j = 0; j < mp.getNumGeometries(); j++) {
        if (i === j) continue;
        const p2 = mp.getGeometryN(j);
        this.checkShellNotNested(shell, p2, graph);
        if (this._validErr !== null) return null;
      }
    }
  }
};
export {
  IsValidOp as default
};
//# sourceMappingURL=jsts_org_locationtech_jts_operation_valid_IsValidOp.js.map
