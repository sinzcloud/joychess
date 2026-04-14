System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Label, Node, Prefab, instantiate, Button, EventBus, Cmd, SocketManager, GameId, CardItem, GameState, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _crd, ccclass, property, DdzController;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfEventBus(extras) {
    _reporterNs.report("EventBus", "../../../core/event/EventBus", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCmd(extras) {
    _reporterNs.report("Cmd", "../../../core/protocol/Cmd", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSocketManager(extras) {
    _reporterNs.report("SocketManager", "../../../core/net/SocketManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameId(extras) {
    _reporterNs.report("GameId", "../../../core/protocol/GameId", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCardItem(extras) {
    _reporterNs.report("CardItem", "./CardItem", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameState(extras) {
    _reporterNs.report("GameState", "../../../core/model/GameState", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Label = _cc.Label;
      Node = _cc.Node;
      Prefab = _cc.Prefab;
      instantiate = _cc.instantiate;
      Button = _cc.Button;
    }, function (_unresolved_2) {
      EventBus = _unresolved_2.EventBus;
    }, function (_unresolved_3) {
      Cmd = _unresolved_3.Cmd;
    }, function (_unresolved_4) {
      SocketManager = _unresolved_4.SocketManager;
    }, function (_unresolved_5) {
      GameId = _unresolved_5.GameId;
    }, function (_unresolved_6) {
      CardItem = _unresolved_6.CardItem;
    }, function (_unresolved_7) {
      GameState = _unresolved_7.GameState;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f9cb5XJbvxGV6OEd6jSJyDB", "DdzController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Label', 'Node', 'Prefab', 'instantiate', 'Button']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("DdzController", DdzController = (_dec = ccclass('DdzController'), _dec2 = property(Label), _dec3 = property(Node), _dec4 = property(Prefab), _dec5 = property(Button), _dec6 = property(Button), _dec7 = property(Label), _dec8 = property(Label), _dec9 = property(Label), _dec10 = property(Label), _dec(_class = (_class2 = class DdzController extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "lblInfo", _descriptor, this);

          _initializerDefineProperty(this, "handRoot", _descriptor2, this);

          _initializerDefineProperty(this, "cardPrefab", _descriptor3, this);

          _initializerDefineProperty(this, "btnPlay", _descriptor4, this);

          _initializerDefineProperty(this, "btnPass", _descriptor5, this);

          _initializerDefineProperty(this, "lblPlayers", _descriptor6, this);

          _initializerDefineProperty(this, "lblCountdown", _descriptor7, this);

          _initializerDefineProperty(this, "lblRound", _descriptor8, this);

          _initializerDefineProperty(this, "lblResult", _descriptor9, this);

          this.hand = [];
          this.selected = [];
          this.countdownTimer = null;
          this.handlers = [];
          this.roundNumber = 1;
        }

        start() {
          console.log("DdzController start 执行了！");
          this.lblInfo.string = '等待发牌';
          this.updateRoundLabel();
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).DEAL, data => this.handleDeal(data));
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).TURN, data => this.handleTurn(data));
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).LANDLORD_CONFIRM, data => this.handleLandlord(data));
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).ROUND_END, data => this.handleRoundEnd(data));
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).GAME_OVER, data => this.handleGameOver(data));
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).RECONNECT, () => this.handleReconnect()); // 再处理缓存消息（补偿进入场景前丢掉的消息）

          if ((_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).lastDeal) {
            console.log("补偿处理 DEAL");
            this.handleDeal((_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).lastDeal);
          }

          if ((_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).lastLandlordConfirm) {
            console.log("补偿处理 LANDLORD_CONFIRM");
            this.handleLandlord((_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).lastLandlordConfirm);
          }

          if ((_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
            error: Error()
          }), GameState) : GameState).lastTurn) {
            console.log("补偿处理 TURN");
            this.handleTurn((_crd && GameState === void 0 ? (_reportPossibleCrUseOfGameState({
              error: Error()
            }), GameState) : GameState).lastTurn);
          } // this.btnPlay.node.on(Button.EventType.CLICK, this.onPlay, this);
          // this.btnPass.node.on(Button.EventType.CLICK, this.onPass, this);

        }

        registerHandler(event, cb) {
          (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
            error: Error()
          }), EventBus) : EventBus).on(event, cb);
          this.handlers.push({
            event,
            cb
          });
        }

        onDestroy() {
          this.stopCountdown();
          this.handlers.forEach(_ref => {
            var {
              event,
              cb
            } = _ref;
            return (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
              error: Error()
            }), EventBus) : EventBus).off(event, cb);
          });
          this.handlers = [];
        }

        renderHand() {
          console.log("cardPrefab=", this.cardPrefab);
          console.log("handRoot=", this.handRoot);
          console.log("hand=", this.hand);
          this.handRoot.removeAllChildren();
          this.selected = [];
          this.hand.sort((a, b) => a - b);
          this.hand.forEach((cardId, idx) => {
            var node = instantiate(this.cardPrefab);
            node.setParent(this.handRoot); // node.setPosition(idx * 40, 0);

            var item = node.getComponent(_crd && CardItem === void 0 ? (_reportPossibleCrUseOfCardItem({
              error: Error()
            }), CardItem) : CardItem);
            item.init(cardId, (cid, isSelected) => {
              if (isSelected) {
                if (!this.selected.includes(cid)) {
                  this.selected.push(cid);
                }
              } else {
                this.selected = this.selected.filter(x => x !== cid);
              }
            });
          });
          console.log("handRoot children count=", this.handRoot.children.length);
          this.lblInfo.string = "\u624B\u724C\u5F20\u6570=" + this.hand.length;
          this.updatePlayerLabelHint();
        }

        onPlay() {
          if (this.selected.length <= 0) {
            this.lblInfo.string = '请选择牌';
            return;
          }

          (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).instance.send((_crd && GameId === void 0 ? (_reportPossibleCrUseOfGameId({
            error: Error()
          }), GameId) : GameId).DDZ, (_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).PLAY, {
            cards: this.selected
          });
          this.lblInfo.string = '出牌: ' + JSON.stringify(this.selected);
          this.selected = [];
        }

        onPass() {
          (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).instance.send((_crd && GameId === void 0 ? (_reportPossibleCrUseOfGameId({
            error: Error()
          }), GameId) : GameId).DDZ, (_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).PASS, {});
          this.lblInfo.string = '不要';
          this.selected = [];
        }

        handleDeal(data) {
          var _data$round, _data$timeout;

          this.hand = Array.isArray(data == null ? void 0 : data.hand) ? data.hand : [];
          this.renderHand();
          this.updatePlayerDisplay(data == null ? void 0 : data.playerList);
          this.setResult('');
          this.roundNumber = (_data$round = data == null ? void 0 : data.round) != null ? _data$round : this.roundNumber;
          this.updateRoundLabel();
          this.logInfo('开始发牌，等待操作');
          this.setCountdown((_data$timeout = data == null ? void 0 : data.timeout) != null ? _data$timeout : 15);
        }

        handleTurn(data) {
          var _data$uid, _data$timeout2;

          var uid = (_data$uid = data == null ? void 0 : data.uid) != null ? _data$uid : '未知';
          this.logInfo("\u8F6E\u5230\u73A9\u5BB6: " + uid);
          this.setCountdown((_data$timeout2 = data == null ? void 0 : data.timeout) != null ? _data$timeout2 : 15);
        }

        handleLandlord(data) {
          var _data$uid2, _data$timeout3;

          var uid = (_data$uid2 = data == null ? void 0 : data.uid) != null ? _data$uid2 : '未知';
          var extra = Array.isArray(data == null ? void 0 : data.cards) ? " \u5E95\u724C " + JSON.stringify(data.cards) : '';
          this.logInfo("\u5730\u4E3B\u786E\u8BA4: " + uid + extra);
          this.setCountdown((_data$timeout3 = data == null ? void 0 : data.timeout) != null ? _data$timeout3 : 10);
        }

        handleRoundEnd(data) {
          var _ref2, _data$winner, _data$round2;

          var winner = (_ref2 = (_data$winner = data == null ? void 0 : data.winner) != null ? _data$winner : data == null ? void 0 : data.uid) != null ? _ref2 : '未知';
          var cards = Array.isArray(data == null ? void 0 : data.cards) ? " \u51FA\u724C " + JSON.stringify(data.cards) : '';
          this.setResult("\u56DE\u5408\u7ED3\u675F\uFF0C\u80DC\u8005: " + winner + cards);
          this.roundNumber = ((_data$round2 = data == null ? void 0 : data.round) != null ? _data$round2 : this.roundNumber) + 1;
          this.updateRoundLabel();
          this.stopCountdown();
        }

        handleGameOver(data) {
          var _data$summary;

          var summary = (_data$summary = data == null ? void 0 : data.summary) != null ? _data$summary : JSON.stringify(data != null ? data : {});
          this.setResult("\u5BF9\u5C40\u7ED3\u675F\uFF0C\u7ED3\u7B97: " + summary);
          this.stopCountdown();
        }

        handleReconnect() {
          this.logInfo('正在尝试重连...');
          this.setCountdown(undefined);
        }

        logInfo(message) {
          this.lblInfo.string = message;
        }

        setResult(text) {
          if (this.lblResult) {
            this.lblResult.string = text;
          }
        }

        updatePlayerDisplay(players) {
          if (!this.lblPlayers) return;

          if (!Array.isArray(players) || players.length === 0) {
            this.lblPlayers.string = '玩家信息待同步';
            return;
          }

          this.lblPlayers.string = players.map(p => {
            var _ref3, _p$seat, _p$nickname, _p$uid;

            var seat = (_ref3 = (_p$seat = p.seat) != null ? _p$seat : p.position) != null ? _ref3 : '?';
            var nick = (_p$nickname = p.nickname) != null ? _p$nickname : "\u73A9\u5BB6" + ((_p$uid = p.uid) != null ? _p$uid : '??');
            var gold = typeof p.gold === 'number' ? "" + p.gold : '--';
            return "\u5EA7\u4F4D" + seat + ": " + nick + " (" + gold + "\u91D1\u5E01)";
          }).join('\n');
        }

        updateRoundLabel() {
          if (!this.lblRound) return;
          this.lblRound.string = "\u7B2C " + this.roundNumber + " \u5C40";
        }

        updatePlayerLabelHint() {
          if (!this.lblPlayers) return;
          if (!this.lblPlayers.string || this.lblPlayers.string.length > 0) return;
          this.lblPlayers.string = '玩家信息待同步';
        }

        setCountdown(seconds) {
          if (!this.lblCountdown) return;
          this.stopCountdown();

          if (typeof seconds !== 'number' || Number.isNaN(seconds)) {
            this.lblCountdown.string = '';
            return;
          }

          var remaining = Math.max(0, Math.floor(seconds));
          this.lblCountdown.string = "\u5012\u8BA1\u65F6 " + remaining + "s";
          this.countdownTimer = setInterval(() => {
            remaining = Math.max(0, remaining - 1);

            if (this.lblCountdown) {
              this.lblCountdown.string = "\u5012\u8BA1\u65F6 " + remaining + "s";
            }

            if (remaining <= 0) {
              this.stopCountdown();

              if (this.lblCountdown) {
                this.lblCountdown.string = '等待操作';
              }
            }
          }, 1000);
        }

        stopCountdown() {
          if (this.countdownTimer !== null) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lblInfo", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "handRoot", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "cardPrefab", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "btnPlay", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "btnPass", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "lblPlayers", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "lblCountdown", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "lblRound", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "lblResult", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ae0fc4b8c81d6a9f15d1d412004403037bd7abf1.js.map