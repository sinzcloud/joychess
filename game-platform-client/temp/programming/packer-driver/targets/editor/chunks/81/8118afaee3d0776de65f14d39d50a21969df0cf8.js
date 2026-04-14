System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Label, EditBox, Prefab, instantiate, Node, SocketManager, SceneManager, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, LoginController;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfSocketManager(extras) {
    _reporterNs.report("SocketManager", "../../core/net/SocketManager", _context.meta, extras);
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
      EditBox = _cc.EditBox;
      Prefab = _cc.Prefab;
      instantiate = _cc.instantiate;
      Node = _cc.Node;
    }, function (_unresolved_2) {
      SocketManager = _unresolved_2.SocketManager;
    }, function (_unresolved_3) {
      SceneManager = _unresolved_3.SceneManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "e56acTvXXdHj5bl3IAG94rU", "LoginController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Label', 'Button', 'EditBox', 'Prefab', 'instantiate', 'Node']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("LoginController", LoginController = (_dec = ccclass('LoginController'), _dec2 = property(Label), _dec3 = property(EditBox), _dec4 = property(Prefab), _dec5 = property(Node), _dec(_class = (_class2 = class LoginController extends Component {
        constructor(...args) {
          super(...args);

          _initializerDefineProperty(this, "lblStatus", _descriptor, this);

          _initializerDefineProperty(this, "txtNickname", _descriptor2, this);

          _initializerDefineProperty(this, "loadingPrefab", _descriptor3, this);

          _initializerDefineProperty(this, "uiRoot", _descriptor4, this);

          this.uid = 0;
        }

        start() {
          this.lblStatus.string = '请输入昵称或游客登录';
        }

        async onLogin() {
          const nickname = this.txtNickname.string ? this.txtNickname.string.trim() : '';

          if (!nickname) {
            this.lblStatus.string = '昵称不能为空';
            return;
          }

          const node = instantiate(this.loadingPrefab); // 实例化

          node.setParent(this.uiRoot, false); // 加到当前节点下

          node.setPosition(0, 0, 0);
          node.active = true;
          this.lblStatus.string = `使用昵称 ${nickname} 登录`;
          await this.connectAndEnter();
        }

        async onGuest() {
          this.lblStatus.string = '游客登录中...';
          await this.connectAndEnter();
        }

        async connectAndEnter() {
          if (!this.uid) {
            this.uid = Math.floor(Math.random() * 90000) + 1000;
          }

          (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).instance.connect(this.uid);

          try {
            await (_crd && SceneManager === void 0 ? (_reportPossibleCrUseOfSceneManager({
              error: Error()
            }), SceneManager) : SceneManager).loadScene('lobby', 'LobbyScene');
          } catch (error) {
            this.lblStatus.string = '无法加载大厅，请稍后重试';
            console.error(error);
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lblStatus", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "txtNickname", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "loadingPrefab", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "uiRoot", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=8118afaee3d0776de65f14d39d50a21969df0cf8.js.map