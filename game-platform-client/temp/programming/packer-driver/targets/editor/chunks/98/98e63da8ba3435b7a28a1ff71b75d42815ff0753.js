System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, EventBus, GameState, SocketManager, _crd;

  function _reportPossibleCrUseOfNetMsg(extras) {
    _reporterNs.report("NetMsg", "./NetMsg", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventBus(extras) {
    _reporterNs.report("EventBus", "../event/EventBus", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameState(extras) {
    _reporterNs.report("GameState", "../model/GameState", _context.meta, extras);
  }

  _export("SocketManager", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      EventBus = _unresolved_2.EventBus;
    }, function (_unresolved_3) {
      GameState = _unresolved_3.GameState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "28effv1Ay5JF4Z8y7OQllXU", "SocketManager", undefined);

      _export("SocketManager", SocketManager = class SocketManager {
        constructor() {
          this.ws = null;
          this.connected = false;
        }

        static get instance() {
          if (!this._instance) this._instance = new SocketManager();
          return this._instance;
        }

        connect(uid) {
          const url = `ws://localhost:8080/ws/game?uid=${uid}`;
          console.log("连接WS:", url);
          this.ws = new WebSocket(url);

          this.ws.onopen = () => {
            this.connected = true;
            console.log("WebSocket连接成功");
          };

          this.ws.onclose = () => {
            this.connected = false;
            console.log("WebSocket断开");
          };

          this.ws.onerror = e => {
            console.log("WebSocket错误", e);
          };

          this.ws.onmessage = evt => {
            const msg = JSON.parse(evt.data);
            console.log("收到消息:", msg); // 缓存关键消息（防止场景切换丢事件）

            if (msg.cmd === "DEAL") (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).lastDeal = msg.data;
            if (msg.cmd === "LANDLORD_CONFIRM") (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).lastLandlordConfirm = msg.data;
            if (msg.cmd === "TURN") (_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).lastTurn = msg.data;
            (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
              error: Error()
            }), EventBus) : EventBus).emit(msg.cmd, msg.data);
          };
        }

        send(gameId, cmd, data) {
          if (!this.ws || !this.connected) {
            console.log("WebSocket未连接，发送失败:", cmd);
            return;
          }

          const msg = {
            gameId,
            cmd,
            data
          };
          this.ws.send(JSON.stringify(msg));
        }

        isConnected() {
          return this.connected;
        }

        close() {
          if (this.ws) {
            this.ws.close();
            this.ws = null;
          }
        }

      });

      SocketManager._instance = void 0;

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=98e63da8ba3435b7a28a1ff71b75d42815ff0753.js.map