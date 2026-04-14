System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, EventBus, _crd;

  _export("EventBus", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a4cbaFtGbNP2aOiJL/Ttg35", "EventBus", undefined);

      console.log("EventBus.ts loaded");

      _export("EventBus", EventBus = class EventBus {
        static on(event, cb) {
          if (!this.handlers.has(event)) {
            this.handlers.set(event, []);
          }

          this.handlers.get(event).push(cb);
        }

        static emit(event, data) {
          const list = this.handlers.get(event);

          if (list) {
            list.forEach(fn => fn(data));
          }
        }

        static off(event, cb) {
          if (!this.handlers.has(event)) return;

          if (!cb) {
            this.handlers.delete(event);
            return;
          }

          const list = this.handlers.get(event);
          this.handlers.set(event, list.filter(fn => fn !== cb));
        }

        static clear() {
          this.handlers.clear();
        }

      });

      EventBus.handlers = new Map();

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=4f2bd712c408a8dc49a5c631098bfd189884fa4b.js.map