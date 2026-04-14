System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Label, Button, EditBox, SocketManager, Cmd, GameId, EventBus, SceneManager, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _crd, ccclass, property, LobbyController;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfSocketManager(extras) {
    _reporterNs.report("SocketManager", "../../core/net/SocketManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCmd(extras) {
    _reporterNs.report("Cmd", "../../core/protocol/Cmd", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameId(extras) {
    _reporterNs.report("GameId", "../../core/protocol/GameId", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventBus(extras) {
    _reporterNs.report("EventBus", "../../core/event/EventBus", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSceneManager(extras) {
    _reporterNs.report("SceneManager", "../../core/manager/SceneManager", _context.meta, extras);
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
      EditBox = _cc.EditBox;
    }, function (_unresolved_2) {
      SocketManager = _unresolved_2.SocketManager;
    }, function (_unresolved_3) {
      Cmd = _unresolved_3.Cmd;
    }, function (_unresolved_4) {
      GameId = _unresolved_4.GameId;
    }, function (_unresolved_5) {
      EventBus = _unresolved_5.EventBus;
    }, function (_unresolved_6) {
      SceneManager = _unresolved_6.SceneManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "bf861+WYoZCK6oM3PPd5/9v", "LobbyController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Label', 'Button', 'EditBox']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("LobbyController", LobbyController = (_dec = ccclass('LobbyController'), _dec2 = property(Label), _dec3 = property(Button), _dec4 = property(Button), _dec5 = property(EditBox), _dec6 = property(Button), _dec(_class = (_class2 = class LobbyController extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "lblStatus", _descriptor, this);

          _initializerDefineProperty(this, "btnMatch", _descriptor2, this);

          _initializerDefineProperty(this, "btnCancel", _descriptor3, this);

          _initializerDefineProperty(this, "txtUsername", _descriptor4, this);

          _initializerDefineProperty(this, "btnSay", _descriptor5, this);

          this.uid = 0;
        }

        start() {
          var _this = this;

          this.uid = Math.floor(Math.random() * 10000) + 1;
          this.lblStatus.string = "大厅 UID=" + this.uid;
          (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).instance.connect(this.uid);
          this.btnMatch.node.on(Button.EventType.CLICK, this.onMatch, this);
          this.btnCancel.node.on(Button.EventType.CLICK, this.onCancel, this);
          this.btnSay.node.on(Button.EventType.CLICK, this.onSay, this);
          (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
            error: Error()
          }), EventBus) : EventBus).on((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).MATCH_WAIT, data => {
            this.lblStatus.string = "\u5339\u914D\u4E2D...(" + data.count + "/3)";
          });
          (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
            error: Error()
          }), EventBus) : EventBus).on((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).MATCH_SUCCESS, /*#__PURE__*/_asyncToGenerator(function* (data) {
            _this.lblStatus.string = "\u5339\u914D\u6210\u529F \u623F\u95F4=" + data.roomId;
            yield (_crd && SceneManager === void 0 ? (_reportPossibleCrUseOfSceneManager({
              error: Error()
            }), SceneManager) : SceneManager).loadScene("ddz", "DdzScene");
          }));
          (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
            error: Error()
          }), EventBus) : EventBus).on((_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).ERROR, data => {
            this.lblStatus.string = "错误：" + JSON.stringify(data);
          });
        }

        onMatch() {
          this.lblStatus.string = "开始匹配...";
          (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).instance.send((_crd && GameId === void 0 ? (_reportPossibleCrUseOfGameId({
            error: Error()
          }), GameId) : GameId).DDZ, (_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).MATCH_JOIN, {});
        }

        onCancel() {
          this.lblStatus.string = "取消匹配";
          (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).instance.send((_crd && GameId === void 0 ? (_reportPossibleCrUseOfGameId({
            error: Error()
          }), GameId) : GameId).DDZ, (_crd && Cmd === void 0 ? (_reportPossibleCrUseOfCmd({
            error: Error()
          }), Cmd) : Cmd).MATCH_LEAVE, {});
        }

        onSay() {
          this.lblStatus.string = "Hello world!" + this.txtUsername.string;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lblStatus", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "btnMatch", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "btnCancel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "txtUsername", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "btnSay", [_dec6], {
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
//# sourceMappingURL=94f8e951411857ccfc60633fdc58e5a8b6d0cfc3.js.map