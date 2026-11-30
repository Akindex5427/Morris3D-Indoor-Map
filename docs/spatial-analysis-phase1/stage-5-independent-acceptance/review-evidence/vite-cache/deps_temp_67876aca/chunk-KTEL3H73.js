import {
  Location
} from "./chunk-5GH5T5VT.js";
import {
  GeometryFactory,
  MathUtil,
  StringBuilder,
  System
} from "./chunk-FYFVD7IR.js";
import {
  CGAlgorithmsDD,
  CoordinateSequence,
  Envelope,
  GeometryCollection,
  NoSuchElementException,
  Orientation,
  UnsupportedOperationException,
  hasInterface_default
} from "./chunk-B6GYAJM2.js";
import {
  Assert,
  Coordinate,
  Double
} from "./chunk-WJ4AVHJF.js";
import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/org/locationtech/jts/algorithm/Distance.js
var Distance = class _Distance {
  static segmentToSegment(A, B, C, D) {
    if (A.equals(B)) return _Distance.pointToSegment(A, C, D);
    if (C.equals(D)) return _Distance.pointToSegment(D, A, B);
    let noIntersection = false;
    if (!Envelope.intersects(A, B, C, D)) {
      noIntersection = true;
    } else {
      const denom = (B.x - A.x) * (D.y - C.y) - (B.y - A.y) * (D.x - C.x);
      if (denom === 0) {
        noIntersection = true;
      } else {
        const r_num = (A.y - C.y) * (D.x - C.x) - (A.x - C.x) * (D.y - C.y);
        const s_num = (A.y - C.y) * (B.x - A.x) - (A.x - C.x) * (B.y - A.y);
        const s = s_num / denom;
        const r = r_num / denom;
        if (r < 0 || r > 1 || s < 0 || s > 1)
          noIntersection = true;
      }
    }
    if (noIntersection)
      return MathUtil.min(_Distance.pointToSegment(A, C, D), _Distance.pointToSegment(B, C, D), _Distance.pointToSegment(C, A, B), _Distance.pointToSegment(D, A, B));
    return 0;
  }
  static pointToSegment(p, A, B) {
    if (A.x === B.x && A.y === B.y) return p.distance(A);
    const len2 = (B.x - A.x) * (B.x - A.x) + (B.y - A.y) * (B.y - A.y);
    const r = ((p.x - A.x) * (B.x - A.x) + (p.y - A.y) * (B.y - A.y)) / len2;
    if (r <= 0) return p.distance(A);
    if (r >= 1) return p.distance(B);
    const s = ((A.y - p.y) * (B.x - A.x) - (A.x - p.x) * (B.y - A.y)) / len2;
    return Math.abs(s) * Math.sqrt(len2);
  }
  static pointToLinePerpendicular(p, A, B) {
    const len2 = (B.x - A.x) * (B.x - A.x) + (B.y - A.y) * (B.y - A.y);
    const s = ((A.y - p.y) * (B.x - A.x) - (A.x - p.x) * (B.y - A.y)) / len2;
    return Math.abs(s) * Math.sqrt(len2);
  }
  static pointToSegmentString(p, line) {
    if (line.length === 0) throw new IllegalArgumentException("Line array must contain at least one vertex");
    let minDistance = p.distance(line[0]);
    for (let i = 0; i < line.length - 1; i++) {
      const dist = _Distance.pointToSegment(p, line[i], line[i + 1]);
      if (dist < minDistance)
        minDistance = dist;
    }
    return minDistance;
  }
};

// node_modules/jsts/org/locationtech/jts/algorithm/Intersection.js
var Intersection = class {
  static intersection(p1, p2, q1, q2) {
    const minX0 = p1.x < p2.x ? p1.x : p2.x;
    const minY0 = p1.y < p2.y ? p1.y : p2.y;
    const maxX0 = p1.x > p2.x ? p1.x : p2.x;
    const maxY0 = p1.y > p2.y ? p1.y : p2.y;
    const minX1 = q1.x < q2.x ? q1.x : q2.x;
    const minY1 = q1.y < q2.y ? q1.y : q2.y;
    const maxX1 = q1.x > q2.x ? q1.x : q2.x;
    const maxY1 = q1.y > q2.y ? q1.y : q2.y;
    const intMinX = minX0 > minX1 ? minX0 : minX1;
    const intMaxX = maxX0 < maxX1 ? maxX0 : maxX1;
    const intMinY = minY0 > minY1 ? minY0 : minY1;
    const intMaxY = maxY0 < maxY1 ? maxY0 : maxY1;
    const midx = (intMinX + intMaxX) / 2;
    const midy = (intMinY + intMaxY) / 2;
    const p1x = p1.x - midx;
    const p1y = p1.y - midy;
    const p2x = p2.x - midx;
    const p2y = p2.y - midy;
    const q1x = q1.x - midx;
    const q1y = q1.y - midy;
    const q2x = q2.x - midx;
    const q2y = q2.y - midy;
    const px = p1y - p2y;
    const py = p2x - p1x;
    const pw = p1x * p2y - p2x * p1y;
    const qx = q1y - q2y;
    const qy = q2x - q1x;
    const qw = q1x * q2y - q2x * q1y;
    const x = py * qw - qy * pw;
    const y = qx * pw - px * qw;
    const w = px * qy - qx * py;
    const xInt = x / w;
    const yInt = y / w;
    if (Double.isNaN(xInt) || (Double.isInfinite(xInt) || Double.isNaN(yInt)) || Double.isInfinite(yInt))
      return null;
    return new Coordinate(xInt + midx, yInt + midy);
  }
};

// node_modules/jsts/org/locationtech/jts/io/WKTParser.js
var GeometryLayout = {
  XY: "XY",
  XYZ: "XYZ",
  XYM: "XYM",
  XYZM: "XYZM"
};
var GeometryType = {
  POINT: "Point",
  LINE_STRING: "LineString",
  LINEAR_RING: "LinearRing",
  POLYGON: "Polygon",
  MULTI_POINT: "MultiPoint",
  MULTI_LINE_STRING: "MultiLineString",
  MULTI_POLYGON: "MultiPolygon",
  GEOMETRY_COLLECTION: "GeometryCollection",
  CIRCLE: "Circle"
};
var EMPTY = "EMPTY";
var Z = "Z";
var M = "M";
var ZM = "ZM";
var TokenType = {
  TEXT: 1,
  LEFT_PAREN: 2,
  RIGHT_PAREN: 3,
  NUMBER: 4,
  COMMA: 5,
  EOF: 6
};
var WKTGeometryType = {};
for (const type in GeometryType)
  WKTGeometryType[type] = GeometryType[type].toUpperCase();
var Lexer = class {
  /**
   * @param {string} wkt WKT string.
   */
  constructor(wkt) {
    this.wkt = wkt;
    this.index_ = -1;
  }
  /**
   * @param {string} c Character.
   * @return {boolean} Whether the character is alphabetic.
   * @private
   */
  isAlpha_(c) {
    return c >= "a" && c <= "z" || c >= "A" && c <= "Z";
  }
  /**
   * @param {string} c Character.
   * @param {boolean=} opt_decimal Whether the string number
   *     contains a dot, i.e. is a decimal number.
   * @return {boolean} Whether the character is numeric.
   * @private
   */
  isNumeric_(c, opt_decimal) {
    const decimal = opt_decimal !== void 0 ? opt_decimal : false;
    return c >= "0" && c <= "9" || c == "." && !decimal;
  }
  /**
   * @param {string} c Character.
   * @return {boolean} Whether the character is whitespace.
   * @private
   */
  isWhiteSpace_(c) {
    return c == " " || c == "	" || c == "\r" || c == "\n";
  }
  /**
   * @return {string} Next string character.
   * @private
   */
  nextChar_() {
    return this.wkt.charAt(++this.index_);
  }
  /**
   * Fetch and return the next token.
   * @return {!Token} Next string token.
   */
  nextToken() {
    const c = this.nextChar_();
    const position = this.index_;
    let value = c;
    let type;
    if (c == "(") {
      type = TokenType.LEFT_PAREN;
    } else if (c == ",") {
      type = TokenType.COMMA;
    } else if (c == ")") {
      type = TokenType.RIGHT_PAREN;
    } else if (this.isNumeric_(c) || c == "-") {
      type = TokenType.NUMBER;
      value = this.readNumber_();
    } else if (this.isAlpha_(c)) {
      type = TokenType.TEXT;
      value = this.readText_();
    } else if (this.isWhiteSpace_(c)) {
      return this.nextToken();
    } else if (c === "") {
      type = TokenType.EOF;
    } else {
      throw new Error("Unexpected character: " + c);
    }
    return { position, value, type };
  }
  /**
   * @return {number} Numeric token value.
   * @private
   */
  readNumber_() {
    let c;
    const index = this.index_;
    let decimal = false;
    let scientificNotation = false;
    do {
      if (c == ".")
        decimal = true;
      else if (c == "e" || c == "E")
        scientificNotation = true;
      c = this.nextChar_();
    } while (this.isNumeric_(c, decimal) || // if we haven't detected a scientific number before, 'e' or 'E'
    // hint that we should continue to read
    !scientificNotation && (c == "e" || c == "E") || // once we know that we have a scientific number, both '-' and '+'
    // are allowed
    scientificNotation && (c == "-" || c == "+"));
    return parseFloat(this.wkt.substring(index, this.index_--));
  }
  /**
   * @return {string} String token value.
   * @private
   */
  readText_() {
    let c;
    const index = this.index_;
    do
      c = this.nextChar_();
    while (this.isAlpha_(c));
    return this.wkt.substring(index, this.index_--).toUpperCase();
  }
};
var Parser = class {
  /**
   * @param {Lexer} lexer The lexer.
   */
  constructor(lexer, factory) {
    this.lexer_ = lexer;
    this.token_;
    this.layout_ = GeometryLayout.XY;
    this.factory = factory;
  }
  /**
   * Fetch the next token form the lexer and replace the active token.
   * @private
   */
  consume_() {
    this.token_ = this.lexer_.nextToken();
  }
  /**
   * Tests if the given type matches the type of the current token.
   * @param {TokenType} type Token type.
   * @return {boolean} Whether the token matches the given type.
   */
  isTokenType(type) {
    const isMatch = this.token_.type == type;
    return isMatch;
  }
  /**
   * If the given type matches the current token, consume it.
   * @param {TokenType} type Token type.
   * @return {boolean} Whether the token matches the given type.
   */
  match(type) {
    const isMatch = this.isTokenType(type);
    if (isMatch)
      this.consume_();
    return isMatch;
  }
  /**
   * Try to parse the tokens provided by the lexer.
   * @return {import("../geom/Geometry.js").default} The geometry.
   */
  parse() {
    this.consume_();
    const geometry = this.parseGeometry_();
    return geometry;
  }
  /**
   * Try to parse the dimensional info.
   * @return {import("../geom/GeometryLayout.js").default} The layout.
   * @private
   */
  parseGeometryLayout_() {
    let layout = GeometryLayout.XY;
    const dimToken = this.token_;
    if (this.isTokenType(TokenType.TEXT)) {
      const dimInfo = dimToken.value;
      if (dimInfo === Z)
        layout = GeometryLayout.XYZ;
      else if (dimInfo === M)
        layout = GeometryLayout.XYM;
      else if (dimInfo === ZM)
        layout = GeometryLayout.XYZM;
      if (layout !== GeometryLayout.XY)
        this.consume_();
    }
    return layout;
  }
  /**
   * @return {!Array<import("../geom/Geometry.js").default>} A collection of geometries.
   * @private
   */
  parseGeometryCollectionText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      const geometries = [];
      do
        geometries.push(this.parseGeometry_());
      while (this.match(TokenType.COMMA));
      if (this.match(TokenType.RIGHT_PAREN))
        return geometries;
    } else if (this.isEmptyGeometry_()) {
      return [];
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {Array<number>} All values in a point.
   * @private
   */
  parsePointText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      const coordinates = this.parsePoint_();
      if (this.match(TokenType.RIGHT_PAREN))
        return coordinates;
    } else if (this.isEmptyGeometry_()) {
      return null;
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<!Array<number>>} All points in a linestring.
   * @private
   */
  parseLineStringText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      const coordinates = this.parsePointList_();
      if (this.match(TokenType.RIGHT_PAREN))
        return coordinates;
    } else if (this.isEmptyGeometry_()) {
      return [];
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<!Array<!Array<number>>>} All points in a polygon.
   * @private
   */
  parsePolygonText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      const coordinates = this.parseLineStringTextList_();
      if (this.match(TokenType.RIGHT_PAREN))
        return coordinates;
    } else if (this.isEmptyGeometry_()) {
      return [];
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<!Array<number>>} All points in a multipoint.
   * @private
   */
  parseMultiPointText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      let coordinates;
      if (this.token_.type == TokenType.LEFT_PAREN)
        coordinates = this.parsePointTextList_();
      else
        coordinates = this.parsePointList_();
      if (this.match(TokenType.RIGHT_PAREN))
        return coordinates;
    } else if (this.isEmptyGeometry_()) {
      return [];
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<!Array<!Array<number>>>} All linestring points
   *                                          in a multilinestring.
   * @private
   */
  parseMultiLineStringText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      const coordinates = this.parseLineStringTextList_();
      if (this.match(TokenType.RIGHT_PAREN))
        return coordinates;
    } else if (this.isEmptyGeometry_()) {
      return [];
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<!Array<!Array<!Array<number>>>>} All polygon points in a multipolygon.
   * @private
   */
  parseMultiPolygonText_() {
    if (this.match(TokenType.LEFT_PAREN)) {
      const coordinates = this.parsePolygonTextList_();
      if (this.match(TokenType.RIGHT_PAREN))
        return coordinates;
    } else if (this.isEmptyGeometry_()) {
      return [];
    }
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<number>} A point.
   * @private
   */
  parsePoint_() {
    const coordinates = [];
    const dimensions = this.layout_.length;
    for (let i = 0; i < dimensions; ++i) {
      const token = this.token_;
      if (this.match(TokenType.NUMBER))
        coordinates.push(
          /** @type {number} */
          token.value
        );
      else
        break;
    }
    if (coordinates.length == dimensions)
      return coordinates;
    throw new Error(this.formatErrorMessage_());
  }
  /**
   * @return {!Array<!Array<number>>} An array of points.
   * @private
   */
  parsePointList_() {
    const coordinates = [this.parsePoint_()];
    while (this.match(TokenType.COMMA))
      coordinates.push(this.parsePoint_());
    return coordinates;
  }
  /**
   * @return {!Array<!Array<number>>} An array of points.
   * @private
   */
  parsePointTextList_() {
    const coordinates = [this.parsePointText_()];
    while (this.match(TokenType.COMMA))
      coordinates.push(this.parsePointText_());
    return coordinates;
  }
  /**
   * @return {!Array<!Array<!Array<number>>>} An array of points.
   * @private
   */
  parseLineStringTextList_() {
    const coordinates = [this.parseLineStringText_()];
    while (this.match(TokenType.COMMA))
      coordinates.push(this.parseLineStringText_());
    return coordinates;
  }
  /**
   * @return {!Array<!Array<!Array<!Array<number>>>>} An array of points.
   * @private
   */
  parsePolygonTextList_() {
    const coordinates = [this.parsePolygonText_()];
    while (this.match(TokenType.COMMA))
      coordinates.push(this.parsePolygonText_());
    return coordinates;
  }
  /**
   * @return {boolean} Whether the token implies an empty geometry.
   * @private
   */
  isEmptyGeometry_() {
    const isEmpty = this.isTokenType(TokenType.TEXT) && this.token_.value == EMPTY;
    if (isEmpty)
      this.consume_();
    return isEmpty;
  }
  /**
   * Create an error message for an unexpected token error.
   * @return {string} Error message.
   * @private
   */
  formatErrorMessage_() {
    return "Unexpected `" + this.token_.value + "` at position " + this.token_.position + " in `" + this.lexer_.wkt + "`";
  }
  /**
   * @return {!import("../geom/Geometry.js").default} The geometry.
   * @private
   */
  parseGeometry_() {
    const factory = this.factory;
    const o2c = (ordinates) => new Coordinate(...ordinates);
    const ca2p = (coordinates) => {
      const rings = coordinates.map((a) => factory.createLinearRing(a.map(o2c)));
      if (rings.length > 1)
        return factory.createPolygon(rings[0], rings.slice(1));
      else
        return factory.createPolygon(rings[0]);
    };
    const token = this.token_;
    if (this.match(TokenType.TEXT)) {
      const geomType = token.value;
      this.layout_ = this.parseGeometryLayout_();
      if (geomType == "GEOMETRYCOLLECTION") {
        const geometries = this.parseGeometryCollectionText_();
        return factory.createGeometryCollection(geometries);
      } else {
        switch (geomType) {
          case "POINT": {
            const ordinates = this.parsePointText_();
            if (!ordinates)
              return factory.createPoint();
            return factory.createPoint(new Coordinate(...ordinates));
          }
          case "LINESTRING": {
            const coordinates = this.parseLineStringText_();
            const components = coordinates.map(o2c);
            return factory.createLineString(components);
          }
          case "LINEARRING": {
            const coordinates = this.parseLineStringText_();
            const components = coordinates.map(o2c);
            return factory.createLinearRing(components);
          }
          case "POLYGON": {
            const coordinates = this.parsePolygonText_();
            if (!coordinates || coordinates.length === 0)
              return factory.createPolygon();
            return ca2p(coordinates);
          }
          case "MULTIPOINT": {
            const coordinates = this.parseMultiPointText_();
            if (!coordinates || coordinates.length === 0)
              return factory.createMultiPoint();
            const components = coordinates.map(o2c).map((c) => factory.createPoint(c));
            return factory.createMultiPoint(components);
          }
          case "MULTILINESTRING": {
            const coordinates = this.parseMultiLineStringText_();
            const components = coordinates.map((a) => factory.createLineString(a.map(o2c)));
            return factory.createMultiLineString(components);
          }
          case "MULTIPOLYGON": {
            const coordinates = this.parseMultiPolygonText_();
            if (!coordinates || coordinates.length === 0)
              return factory.createMultiPolygon();
            const polygons = coordinates.map(ca2p);
            return factory.createMultiPolygon(polygons);
          }
          default: {
            throw new Error("Invalid geometry type: " + geomType);
          }
        }
      }
    }
    throw new Error(this.formatErrorMessage_());
  }
};
function encodePointGeometry(geom) {
  if (geom.isEmpty())
    return "";
  const c = geom.getCoordinate();
  const cs = [c.x, c.y];
  if (c.z !== void 0 && !Number.isNaN(c.z))
    cs.push(c.z);
  if (c.m !== void 0 && !Number.isNaN(c.m))
    cs.push(c.m);
  return cs.join(" ");
}
function encodeMultiPointGeometry(geom) {
  const array = [];
  for (let i = 0, ii = geom.getNumGeometries(); i < ii; ++i)
    array.push("(" + encodePointGeometry(geom.getGeometryN(i)) + ")");
  return array.join(", ");
}
function encodeGeometryCollectionGeometry(geom) {
  const array = [];
  for (let i = 0, ii = geom.getNumGeometries(); i < ii; ++i)
    array.push(encode(geom.getGeometryN(i)));
  return array.join(", ");
}
function encodeLineStringGeometry(geom) {
  const coordinates = geom.getCoordinates().map((c) => {
    const a = [c.x, c.y];
    if (c.z !== void 0 && !Number.isNaN(c.z))
      a.push(c.z);
    if (c.m !== void 0 && !Number.isNaN(c.m))
      a.push(c.m);
    return a;
  });
  const array = [];
  for (let i = 0, ii = coordinates.length; i < ii; ++i)
    array.push(coordinates[i].join(" "));
  return array.join(", ");
}
function encodeMultiLineStringGeometry(geom) {
  const array = [];
  for (let i = 0, ii = geom.getNumGeometries(); i < ii; ++i)
    array.push("(" + encodeLineStringGeometry(geom.getGeometryN(i)) + ")");
  return array.join(", ");
}
function encodePolygonGeometry(geom) {
  const array = [];
  array.push("(" + encodeLineStringGeometry(geom.getExteriorRing()) + ")");
  for (let i = 0, ii = geom.getNumInteriorRing(); i < ii; ++i)
    array.push("(" + encodeLineStringGeometry(geom.getInteriorRingN(i)) + ")");
  return array.join(", ");
}
function encodeMultiPolygonGeometry(geom) {
  const array = [];
  for (let i = 0, ii = geom.getNumGeometries(); i < ii; ++i)
    array.push("(" + encodePolygonGeometry(geom.getGeometryN(i)) + ")");
  return array.join(", ");
}
function encodeGeometryLayout(geom) {
  let dimInfo = "";
  if (geom.isEmpty())
    return dimInfo;
  const c = geom.getCoordinate();
  if (c.z !== void 0 && !Number.isNaN(c.z))
    dimInfo += Z;
  if (c.m !== void 0 && !Number.isNaN(c.m))
    dimInfo += M;
  return dimInfo;
}
var GeometryEncoder = {
  "Point": encodePointGeometry,
  "LineString": encodeLineStringGeometry,
  "LinearRing": encodeLineStringGeometry,
  "Polygon": encodePolygonGeometry,
  "MultiPoint": encodeMultiPointGeometry,
  "MultiLineString": encodeMultiLineStringGeometry,
  "MultiPolygon": encodeMultiPolygonGeometry,
  "GeometryCollection": encodeGeometryCollectionGeometry
};
function encode(geom) {
  let type = geom.getGeometryType();
  const geometryEncoder = GeometryEncoder[type];
  type = type.toUpperCase();
  const dimInfo = encodeGeometryLayout(geom);
  if (dimInfo.length > 0)
    type += " " + dimInfo;
  if (geom.isEmpty())
    return type + " " + EMPTY;
  const enc = geometryEncoder(geom);
  return type + " (" + enc + ")";
}
var WKTParser = class {
  /** Create a new parser for WKT
   *
   * @param {GeometryFactory} geometryFactory
   * @return An instance of WKTParser.
   * @private
   */
  constructor(geometryFactory) {
    this.geometryFactory = geometryFactory || new GeometryFactory();
    this.precisionModel = this.geometryFactory.getPrecisionModel();
  }
  /**
   * Deserialize a WKT string and return a geometry. Supports WKT for POINT,
   * MULTIPOINT, LINESTRING, LINEARRING, MULTILINESTRING, POLYGON, MULTIPOLYGON,
   * and GEOMETRYCOLLECTION.
   *
   * @param {String} wkt A WKT string.
   * @return {Geometry} A geometry instance.
   * @private
   */
  read(wkt) {
    const lexer = new Lexer(wkt);
    const parser = new Parser(lexer, this.geometryFactory);
    const geometry = parser.parse();
    return geometry;
  }
  /**
   * Serialize a geometry into a WKT string.
   *
   * @param {Geometry} geometry A feature or array of features.
   * @return {String} The WKT string representation of the input geometries.
   * @private
   */
  write(geometry) {
    return encode(geometry);
  }
};

// node_modules/jsts/org/locationtech/jts/io/WKTWriter.js
var WKTWriter = class {
  /**
   * @param {GeometryFactory} geometryFactory
   */
  constructor(geometryFactory) {
    this.parser = new WKTParser(geometryFactory);
  }
  /**
   * Converts a <code>Geometry</code> to its Well-known Text representation.
   *
   * @param {Geometry} geometry a <code>Geometry</code> to process.
   * @return {string} a <Geometry Tagged Text> string (see the OpenGIS Simple
   *         Features Specification).
   * @memberof module:org/locationtech/jts/io/WKTWriter#
   */
  write(geometry) {
    return this.parser.write(geometry);
  }
  /**
   * Generates the WKT for a <tt>LINESTRING</tt> specified by two
   * {@link Coordinate}s.
   *
   * @param p0 the first coordinate.
   * @param p1 the second coordinate.
   *
   * @return the WKT.
   * @private
   */
  static toLineString(p0, p1) {
    if (arguments.length !== 2) throw new Error("Not implemented");
    return "LINESTRING ( " + p0.x + " " + p0.y + ", " + p1.x + " " + p1.y + " )";
  }
};

// node_modules/jsts/org/locationtech/jts/algorithm/LineIntersector.js
var LineIntersector = class _LineIntersector {
  constructor() {
    _LineIntersector.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._result = null;
    this._inputLines = Array(2).fill().map(() => Array(2));
    this._intPt = new Array(2).fill(null);
    this._intLineIndex = null;
    this._isProper = null;
    this._pa = null;
    this._pb = null;
    this._precisionModel = null;
    this._intPt[0] = new Coordinate();
    this._intPt[1] = new Coordinate();
    this._pa = this._intPt[0];
    this._pb = this._intPt[1];
    this._result = 0;
  }
  static computeEdgeDistance(p, p0, p1) {
    const dx = Math.abs(p1.x - p0.x);
    const dy = Math.abs(p1.y - p0.y);
    let dist = -1;
    if (p.equals(p0)) {
      dist = 0;
    } else if (p.equals(p1)) {
      if (dx > dy) dist = dx;
      else dist = dy;
    } else {
      const pdx = Math.abs(p.x - p0.x);
      const pdy = Math.abs(p.y - p0.y);
      if (dx > dy) dist = pdx;
      else dist = pdy;
      if (dist === 0 && !p.equals(p0))
        dist = Math.max(pdx, pdy);
    }
    Assert.isTrue(!(dist === 0 && !p.equals(p0)), "Bad distance calculation");
    return dist;
  }
  static nonRobustComputeEdgeDistance(p, p1, p2) {
    const dx = p.x - p1.x;
    const dy = p.y - p1.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    Assert.isTrue(!(dist === 0 && !p.equals(p1)), "Invalid distance calculation");
    return dist;
  }
  getIndexAlongSegment(segmentIndex, intIndex) {
    this.computeIntLineIndex();
    return this._intLineIndex[segmentIndex][intIndex];
  }
  getTopologySummary() {
    const catBuilder = new StringBuilder();
    if (this.isEndPoint()) catBuilder.append(" endpoint");
    if (this._isProper) catBuilder.append(" proper");
    if (this.isCollinear()) catBuilder.append(" collinear");
    return catBuilder.toString();
  }
  computeIntersection(p1, p2, p3, p4) {
    this._inputLines[0][0] = p1;
    this._inputLines[0][1] = p2;
    this._inputLines[1][0] = p3;
    this._inputLines[1][1] = p4;
    this._result = this.computeIntersect(p1, p2, p3, p4);
  }
  getIntersectionNum() {
    return this._result;
  }
  computeIntLineIndex() {
    if (arguments.length === 0) {
      if (this._intLineIndex === null) {
        this._intLineIndex = Array(2).fill().map(() => Array(2));
        this.computeIntLineIndex(0);
        this.computeIntLineIndex(1);
      }
    } else if (arguments.length === 1) {
      const segmentIndex = arguments[0];
      const dist0 = this.getEdgeDistance(segmentIndex, 0);
      const dist1 = this.getEdgeDistance(segmentIndex, 1);
      if (dist0 > dist1) {
        this._intLineIndex[segmentIndex][0] = 0;
        this._intLineIndex[segmentIndex][1] = 1;
      } else {
        this._intLineIndex[segmentIndex][0] = 1;
        this._intLineIndex[segmentIndex][1] = 0;
      }
    }
  }
  isProper() {
    return this.hasIntersection() && this._isProper;
  }
  setPrecisionModel(precisionModel) {
    this._precisionModel = precisionModel;
  }
  isInteriorIntersection() {
    if (arguments.length === 0) {
      if (this.isInteriorIntersection(0)) return true;
      if (this.isInteriorIntersection(1)) return true;
      return false;
    } else if (arguments.length === 1) {
      const inputLineIndex = arguments[0];
      for (let i = 0; i < this._result; i++)
        if (!(this._intPt[i].equals2D(this._inputLines[inputLineIndex][0]) || this._intPt[i].equals2D(this._inputLines[inputLineIndex][1])))
          return true;
      return false;
    }
  }
  getIntersection(intIndex) {
    return this._intPt[intIndex];
  }
  isEndPoint() {
    return this.hasIntersection() && !this._isProper;
  }
  hasIntersection() {
    return this._result !== _LineIntersector.NO_INTERSECTION;
  }
  getEdgeDistance(segmentIndex, intIndex) {
    const dist = _LineIntersector.computeEdgeDistance(this._intPt[intIndex], this._inputLines[segmentIndex][0], this._inputLines[segmentIndex][1]);
    return dist;
  }
  isCollinear() {
    return this._result === _LineIntersector.COLLINEAR_INTERSECTION;
  }
  toString() {
    return WKTWriter.toLineString(this._inputLines[0][0], this._inputLines[0][1]) + " - " + WKTWriter.toLineString(this._inputLines[1][0], this._inputLines[1][1]) + this.getTopologySummary();
  }
  getEndpoint(segmentIndex, ptIndex) {
    return this._inputLines[segmentIndex][ptIndex];
  }
  isIntersection(pt) {
    for (let i = 0; i < this._result; i++)
      if (this._intPt[i].equals2D(pt))
        return true;
    return false;
  }
  getIntersectionAlongSegment(segmentIndex, intIndex) {
    this.computeIntLineIndex();
    return this._intPt[this._intLineIndex[segmentIndex][intIndex]];
  }
};
LineIntersector.DONT_INTERSECT = 0;
LineIntersector.DO_INTERSECT = 1;
LineIntersector.COLLINEAR = 2;
LineIntersector.NO_INTERSECTION = 0;
LineIntersector.POINT_INTERSECTION = 1;
LineIntersector.COLLINEAR_INTERSECTION = 2;

// node_modules/jsts/org/locationtech/jts/algorithm/RobustLineIntersector.js
var RobustLineIntersector = class _RobustLineIntersector extends LineIntersector {
  constructor() {
    super();
  }
  static nearestEndpoint(p1, p2, q1, q2) {
    let nearestPt = p1;
    let minDist = Distance.pointToSegment(p1, q1, q2);
    let dist = Distance.pointToSegment(p2, q1, q2);
    if (dist < minDist) {
      minDist = dist;
      nearestPt = p2;
    }
    dist = Distance.pointToSegment(q1, p1, p2);
    if (dist < minDist) {
      minDist = dist;
      nearestPt = q1;
    }
    dist = Distance.pointToSegment(q2, p1, p2);
    if (dist < minDist) {
      minDist = dist;
      nearestPt = q2;
    }
    return nearestPt;
  }
  isInSegmentEnvelopes(intPt) {
    const env0 = new Envelope(this._inputLines[0][0], this._inputLines[0][1]);
    const env1 = new Envelope(this._inputLines[1][0], this._inputLines[1][1]);
    return env0.contains(intPt) && env1.contains(intPt);
  }
  computeIntersection() {
    if (arguments.length === 3) {
      const p = arguments[0], p1 = arguments[1], p2 = arguments[2];
      this._isProper = false;
      if (Envelope.intersects(p1, p2, p)) {
        if (Orientation.index(p1, p2, p) === 0 && Orientation.index(p2, p1, p) === 0) {
          this._isProper = true;
          if (p.equals(p1) || p.equals(p2))
            this._isProper = false;
          this._result = LineIntersector.POINT_INTERSECTION;
          return null;
        }
      }
      this._result = LineIntersector.NO_INTERSECTION;
    } else {
      return super.computeIntersection.apply(this, arguments);
    }
  }
  intersection(p1, p2, q1, q2) {
    let intPt = this.intersectionSafe(p1, p2, q1, q2);
    if (!this.isInSegmentEnvelopes(intPt))
      intPt = new Coordinate(_RobustLineIntersector.nearestEndpoint(p1, p2, q1, q2));
    if (this._precisionModel !== null)
      this._precisionModel.makePrecise(intPt);
    return intPt;
  }
  checkDD(p1, p2, q1, q2, intPt) {
    const intPtDD = CGAlgorithmsDD.intersection(p1, p2, q1, q2);
    const isIn = this.isInSegmentEnvelopes(intPtDD);
    System.out.println("DD in env = " + isIn + "  --------------------- " + intPtDD);
    if (intPt.distance(intPtDD) > 1e-4)
      System.out.println("Distance = " + intPt.distance(intPtDD));
  }
  intersectionSafe(p1, p2, q1, q2) {
    let intPt = Intersection.intersection(p1, p2, q1, q2);
    if (intPt === null) intPt = _RobustLineIntersector.nearestEndpoint(p1, p2, q1, q2);
    return intPt;
  }
  computeCollinearIntersection(p1, p2, q1, q2) {
    const p1q1p2 = Envelope.intersects(p1, p2, q1);
    const p1q2p2 = Envelope.intersects(p1, p2, q2);
    const q1p1q2 = Envelope.intersects(q1, q2, p1);
    const q1p2q2 = Envelope.intersects(q1, q2, p2);
    if (p1q1p2 && p1q2p2) {
      this._intPt[0] = q1;
      this._intPt[1] = q2;
      return LineIntersector.COLLINEAR_INTERSECTION;
    }
    if (q1p1q2 && q1p2q2) {
      this._intPt[0] = p1;
      this._intPt[1] = p2;
      return LineIntersector.COLLINEAR_INTERSECTION;
    }
    if (p1q1p2 && q1p1q2) {
      this._intPt[0] = q1;
      this._intPt[1] = p1;
      return q1.equals(p1) && !p1q2p2 && !q1p2q2 ? LineIntersector.POINT_INTERSECTION : LineIntersector.COLLINEAR_INTERSECTION;
    }
    if (p1q1p2 && q1p2q2) {
      this._intPt[0] = q1;
      this._intPt[1] = p2;
      return q1.equals(p2) && !p1q2p2 && !q1p1q2 ? LineIntersector.POINT_INTERSECTION : LineIntersector.COLLINEAR_INTERSECTION;
    }
    if (p1q2p2 && q1p1q2) {
      this._intPt[0] = q2;
      this._intPt[1] = p1;
      return q2.equals(p1) && !p1q1p2 && !q1p2q2 ? LineIntersector.POINT_INTERSECTION : LineIntersector.COLLINEAR_INTERSECTION;
    }
    if (p1q2p2 && q1p2q2) {
      this._intPt[0] = q2;
      this._intPt[1] = p2;
      return q2.equals(p2) && !p1q1p2 && !q1p1q2 ? LineIntersector.POINT_INTERSECTION : LineIntersector.COLLINEAR_INTERSECTION;
    }
    return LineIntersector.NO_INTERSECTION;
  }
  computeIntersect(p1, p2, q1, q2) {
    this._isProper = false;
    if (!Envelope.intersects(p1, p2, q1, q2)) return LineIntersector.NO_INTERSECTION;
    const Pq1 = Orientation.index(p1, p2, q1);
    const Pq2 = Orientation.index(p1, p2, q2);
    if (Pq1 > 0 && Pq2 > 0 || Pq1 < 0 && Pq2 < 0)
      return LineIntersector.NO_INTERSECTION;
    const Qp1 = Orientation.index(q1, q2, p1);
    const Qp2 = Orientation.index(q1, q2, p2);
    if (Qp1 > 0 && Qp2 > 0 || Qp1 < 0 && Qp2 < 0)
      return LineIntersector.NO_INTERSECTION;
    const collinear = Pq1 === 0 && Pq2 === 0 && Qp1 === 0 && Qp2 === 0;
    if (collinear)
      return this.computeCollinearIntersection(p1, p2, q1, q2);
    if (Pq1 === 0 || Pq2 === 0 || Qp1 === 0 || Qp2 === 0) {
      this._isProper = false;
      if (p1.equals2D(q1) || p1.equals2D(q2))
        this._intPt[0] = p1;
      else if (p2.equals2D(q1) || p2.equals2D(q2))
        this._intPt[0] = p2;
      else if (Pq1 === 0)
        this._intPt[0] = new Coordinate(q1);
      else if (Pq2 === 0)
        this._intPt[0] = new Coordinate(q2);
      else if (Qp1 === 0)
        this._intPt[0] = new Coordinate(p1);
      else if (Qp2 === 0)
        this._intPt[0] = new Coordinate(p2);
    } else {
      this._isProper = true;
      this._intPt[0] = this.intersection(p1, p2, q1, q2);
    }
    return LineIntersector.POINT_INTERSECTION;
  }
};

// node_modules/jsts/org/locationtech/jts/algorithm/RayCrossingCounter.js
var RayCrossingCounter = class _RayCrossingCounter {
  constructor() {
    _RayCrossingCounter.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._p = null;
    this._crossingCount = 0;
    this._isPointOnSegment = false;
    const p = arguments[0];
    this._p = p;
  }
  static locatePointInRing() {
    if (arguments[0] instanceof Coordinate && hasInterface_default(arguments[1], CoordinateSequence)) {
      const p = arguments[0], ring = arguments[1];
      const counter = new _RayCrossingCounter(p);
      const p1 = new Coordinate();
      const p2 = new Coordinate();
      for (let i = 1; i < ring.size(); i++) {
        ring.getCoordinate(i, p1);
        ring.getCoordinate(i - 1, p2);
        counter.countSegment(p1, p2);
        if (counter.isOnSegment()) return counter.getLocation();
      }
      return counter.getLocation();
    } else if (arguments[0] instanceof Coordinate && arguments[1] instanceof Array) {
      const p = arguments[0], ring = arguments[1];
      const counter = new _RayCrossingCounter(p);
      for (let i = 1; i < ring.length; i++) {
        const p1 = ring[i];
        const p2 = ring[i - 1];
        counter.countSegment(p1, p2);
        if (counter.isOnSegment()) return counter.getLocation();
      }
      return counter.getLocation();
    }
  }
  countSegment(p1, p2) {
    if (p1.x < this._p.x && p2.x < this._p.x) return null;
    if (this._p.x === p2.x && this._p.y === p2.y) {
      this._isPointOnSegment = true;
      return null;
    }
    if (p1.y === this._p.y && p2.y === this._p.y) {
      let minx = p1.x;
      let maxx = p2.x;
      if (minx > maxx) {
        minx = p2.x;
        maxx = p1.x;
      }
      if (this._p.x >= minx && this._p.x <= maxx)
        this._isPointOnSegment = true;
      return null;
    }
    if (p1.y > this._p.y && p2.y <= this._p.y || p2.y > this._p.y && p1.y <= this._p.y) {
      let orient = Orientation.index(p1, p2, this._p);
      if (orient === Orientation.COLLINEAR) {
        this._isPointOnSegment = true;
        return null;
      }
      if (p2.y < p1.y)
        orient = -orient;
      if (orient === Orientation.LEFT)
        this._crossingCount++;
    }
  }
  isPointInPolygon() {
    return this.getLocation() !== Location.EXTERIOR;
  }
  getLocation() {
    if (this._isPointOnSegment) return Location.BOUNDARY;
    if (this._crossingCount % 2 === 1)
      return Location.INTERIOR;
    return Location.EXTERIOR;
  }
  isOnSegment() {
    return this._isPointOnSegment;
  }
};

// node_modules/jsts/org/locationtech/jts/algorithm/PointLocation.js
var PointLocation = class _PointLocation {
  static isOnLine() {
    if (arguments[0] instanceof Coordinate && hasInterface_default(arguments[1], CoordinateSequence)) {
      const p = arguments[0], line = arguments[1];
      const lineIntersector = new RobustLineIntersector();
      const p0 = new Coordinate();
      const p1 = new Coordinate();
      const n = line.size();
      for (let i = 1; i < n; i++) {
        line.getCoordinate(i - 1, p0);
        line.getCoordinate(i, p1);
        lineIntersector.computeIntersection(p, p0, p1);
        if (lineIntersector.hasIntersection())
          return true;
      }
      return false;
    } else if (arguments[0] instanceof Coordinate && arguments[1] instanceof Array) {
      const p = arguments[0], line = arguments[1];
      const lineIntersector = new RobustLineIntersector();
      for (let i = 1; i < line.length; i++) {
        const p0 = line[i - 1];
        const p1 = line[i];
        lineIntersector.computeIntersection(p, p0, p1);
        if (lineIntersector.hasIntersection())
          return true;
      }
      return false;
    }
  }
  static locateInRing(p, ring) {
    return RayCrossingCounter.locatePointInRing(p, ring);
  }
  static isInRing(p, ring) {
    return _PointLocation.locateInRing(p, ring) !== Location.EXTERIOR;
  }
};

// node_modules/jsts/java/util/Iterator.js
var Iterator = class {
  /**
     * Returns true if the iteration has more elements.
     * @return {boolean}
     */
  hasNext() {
  }
  /**
     * Returns the next element in the iteration.
     * @return {Object}
     */
  next() {
  }
  /**
     * Removes from the underlying collection the last element returned by the
     * iterator (optional operation).
     */
  remove() {
  }
};

// node_modules/jsts/org/locationtech/jts/geom/GeometryCollectionIterator.js
var GeometryCollectionIterator = class _GeometryCollectionIterator {
  constructor() {
    _GeometryCollectionIterator.constructor_.apply(this, arguments);
  }
  static constructor_() {
    this._parent = null;
    this._atStart = null;
    this._max = null;
    this._index = null;
    this._subcollectionIterator = null;
    const parent = arguments[0];
    this._parent = parent;
    this._atStart = true;
    this._index = 0;
    this._max = parent.getNumGeometries();
  }
  static isAtomic(geom) {
    return !(geom instanceof GeometryCollection);
  }
  next() {
    if (this._atStart) {
      this._atStart = false;
      if (_GeometryCollectionIterator.isAtomic(this._parent)) this._index++;
      return this._parent;
    }
    if (this._subcollectionIterator !== null)
      if (this._subcollectionIterator.hasNext())
        return this._subcollectionIterator.next();
      else
        this._subcollectionIterator = null;
    if (this._index >= this._max)
      throw new NoSuchElementException();
    const obj = this._parent.getGeometryN(this._index++);
    if (obj instanceof GeometryCollection) {
      this._subcollectionIterator = new _GeometryCollectionIterator(obj);
      return this._subcollectionIterator.next();
    }
    return obj;
  }
  remove() {
    throw new UnsupportedOperationException(this.getClass().getName());
  }
  hasNext() {
    if (this._atStart)
      return true;
    if (this._subcollectionIterator !== null) {
      if (this._subcollectionIterator.hasNext())
        return true;
      this._subcollectionIterator = null;
    }
    if (this._index >= this._max)
      return false;
    return true;
  }
  get interfaces_() {
    return [Iterator];
  }
};

export {
  Intersection,
  Distance,
  WKTWriter,
  RobustLineIntersector,
  RayCrossingCounter,
  PointLocation,
  GeometryCollectionIterator
};
//# sourceMappingURL=chunk-KTEL3H73.js.map
