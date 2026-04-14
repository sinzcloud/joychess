System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Label, Button, SceneManager, Cmd, EventBus, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, SettlementController;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function changesFromData(value) {
    if (!value) return undefined;
    if (typeof value === 'string') return value;
    if (typeof value === 'number') return "" + value;
    if (Array.isArray(value)) return value.join(', ');
    return JSON.stringify(value);
  }

  function _reportPossibleCrUseOfSceneManager(extras) {
    _reporterNs.report("SceneManager", "../../../core/manager/SceneManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCmd(extras) {
    _reporterNs.report("Cmd", "../../../core/protocol/Cmd", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventBus(extras) {
    _reporterNs.report("EventBus", "../../../core/event/EventBus", _context.meta, extras);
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
      Button = _cc.Button;
    }, function (_unresolved_2) {
      SceneManager = _unresolved_2.SceneManager;
    }, function (_unresolved_3) {
      Cmd = _unresolved_3.Cmd;
    }, function (_unresolved_4) {
      EventBus = _unresolved_4.EventBus;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "0b604FnJsVI+Zh+DG1NAdGU", "SettlementController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Label', 'Button']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("SettlementController", SettlementController = (_dec = ccclass('SettlementController'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Button), _dec5 = property(Button), _dec(_class = (_class2 = class SettlementController extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "lblSummary", _descriptor, this);

          _initializerDefineProperty(this, "lblGold", _descriptor2, this);

          _initializerDefineProperty(this, "btnAgain", _descriptor3, this);

          _initializerDefineProperty(this, "btnLobby", _descriptor4, this);

          this.handlers = [];
        }

        start() {
          this.lblSummary.string = '等待结算数据';
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).GAME_OVER, data => this.onGameOver(data));
          this.registerHandler((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).ROUND_END, data => this.onRoundEnd(data));
          this.btnAgain.node.on(Button.EventType.CLICK, this.onPlayAgain, this);
          this.btnLobby.node.on(Button.EventType.CLICK, this.onReturnLobby, this);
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

        onGameOver(data) {
          var _data$winner;

          var winner = (_data$winner = data == null ? void 0 : data.winner) != null ? _data$winner : '未知';
          var summary = Array.isArray(data == null ? void 0 : data.records) ? data.records.join(' | ') : JSON.stringify(data != null ? data : {});
          this.lblSummary.string = "\u5BF9\u5C40\u7ED3\u675F\uFF0C\u80DC\u8005:" + winner + "\uFF1B" + summary;
          this.fillGold(changesFromData(data == null ? void 0 : data.goldChanges));
        }

        onRoundEnd(data) {
          var _data$winner2;

          var winner = (_data$winner2 = data == null ? void 0 : data.winner) != null ? _data$winner2 : '未知';
          var cards = Array.isArray(data == null ? void 0 : data.cards) ? " \u51FA\u724C=" + data.cards : '';
          this.lblSummary.string = "\u56DE\u5408\u7ED3\u675F\uFF0C\u80DC\u8005:" + winner + cards;
          this.fillGold(changesFromData(data == null ? void 0 : data.goldChanges));
        }

        fillGold(changes) {
          if (this.lblGold) {
            this.lblGold.string = changes ? "\u91D1\u5E01\u53D8\u5316: " + changes : '金币变化待同步';
          }
        }

        onPlayAgain() {
          return _asyncToGenerator(function* () {
            yield (_crd && SceneManager === void 0 ? (_reportPossibleCrUseOfSceneManager({
              error: Error()
            }), SceneManager) : SceneManager).loadScene('ddz', 'DdzScene');
          })();
        }

        onReturnLobby() {
          return _asyncToGenerator(function* () {
            yield (_crd && SceneManager === void 0 ? (_reportPossibleCrUseOfSceneManager({
              error: Error()
            }), SceneManager) : SceneManager).loadScene('lobby', 'LobbyScene');
          })();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lblSummary", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "lblGold", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "btnAgain", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "btnLobby", [_dec5], {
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
//# sourceMappingURL=1f436ca4a741547082ebfc0c2a7343f0b5fe74aa.js.map