System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, Cmd, _crd;

  _export("Cmd", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7c52auzzaBIe795EKYYTvFu", "Cmd", undefined);

      _export("Cmd", Cmd = class Cmd {});

      Cmd.MATCH_JOIN = "MATCH_JOIN";
      Cmd.MATCH_LEAVE = "MATCH_LEAVE";
      Cmd.MATCH_WAIT = "MATCH_WAIT";
      Cmd.MATCH_SUCCESS = "MATCH_SUCCESS";
      Cmd.DEAL = "DEAL";
      Cmd.TURN = "TURN";
      Cmd.LANDLORD_CONFIRM = "LANDLORD_CONFIRM";
      Cmd.PLAY = "PLAY";
      Cmd.PASS = "PASS";
      Cmd.ROUND_END = "ROUND_END";
      Cmd.GAME_OVER = "GAME_OVER";
      Cmd.RECONNECT = "RECONNECT";
      Cmd.ERROR = "ERROR";

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=6f5832624a20615d72f6460d46ad8b62d1c0af69.js.map