System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, GameState, _crd;

  _export("GameState", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "00870o2/GZKnodBFR0HfzES", "GameState", undefined);

      _export("GameState", GameState = class GameState {});

      GameState.lastDeal = null;
      GameState.lastLandlordConfirm = null;
      GameState.lastTurn = null;
      GameState.roomId = "";

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=b8784895497abbceacb5eac0fd29d24417ef8b88.js.map