// One current proof per floor. Starting a request replaces its previous proof;
// only that request may publish a result, even when abort is ignored downstream.
export function createSourceVerificationState(publish) {
  const versions = new Map();
  let checks = [];
  const token = floor => {
    const version = (versions.get(floor) || 0) + 1;
    versions.set(floor, version);
    return { floor, version };
  };
  const replace = row => {
    checks = [...checks.filter(check => check.floor !== row.floor), row].sort((a, b) => a.floor - b.floor);
    publish(checks);
  };
  const current = request => versions.get(request.floor) === request.version;
  return {
    reset(floors) {
      const requests = floors.map(token);
      checks = floors.map(floor => ({ floor, state: 'loading', message: `F${floor} source verification is pending.` }));
      publish(checks);
      return requests;
    },
    begin(floor) {
      const request = token(floor);
      replace({ floor, state: 'loading', message: `F${floor} source verification is pending.` });
      return request;
    },
    current,
    settle(request, row) {
      if (!current(request)) return false;
      replace({ ...row, floor: request.floor });
      return true;
    },
    cancel(request) {
      if (!current(request)) return;
      token(request.floor);
      if (checks.find(row => row.floor === request.floor)?.state === 'loading') {
        replace({ floor: request.floor, state: 'error', message: `F${request.floor} verification was interrupted. Revalidation required.` });
      }
    },
  };
}
