import {
  IllegalArgumentException
} from "./chunk-7GA5KTQE.js";

// node_modules/jsts/org/locationtech/jts/geom/Location.js
var Location = class _Location {
  static toLocationSymbol(locationValue) {
    switch (locationValue) {
      case _Location.EXTERIOR:
        return "e";
      case _Location.BOUNDARY:
        return "b";
      case _Location.INTERIOR:
        return "i";
      case _Location.NONE:
        return "-";
    }
    throw new IllegalArgumentException("Unknown location value: " + locationValue);
  }
};
Location.INTERIOR = 0;
Location.BOUNDARY = 1;
Location.EXTERIOR = 2;
Location.NONE = -1;

export {
  Location
};
//# sourceMappingURL=chunk-5GH5T5VT.js.map
