// node_modules/jsts/java/lang/Exception.js
var Exception = class _Exception extends Error {
  constructor(message) {
    super(message);
    this.name = Object.keys({ Exception: _Exception })[0];
  }
  toString() {
    return this.message;
  }
};

// node_modules/jsts/java/lang/IllegalArgumentException.js
var IllegalArgumentException = class _IllegalArgumentException extends Exception {
  constructor(message) {
    super(message);
    this.name = Object.keys({ IllegalArgumentException: _IllegalArgumentException })[0];
  }
};

export {
  Exception,
  IllegalArgumentException
};
//# sourceMappingURL=chunk-7GA5KTQE.js.map
