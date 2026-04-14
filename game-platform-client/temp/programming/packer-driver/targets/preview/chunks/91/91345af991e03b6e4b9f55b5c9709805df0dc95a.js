System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Label, Node, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, CardItem;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Label = _cc.Label;
      Node = _cc.Node;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "1d7ed3AQxpLYJhcw98E+us8", "CardItem", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Label', 'Node']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("CardItem", CardItem = (_dec = ccclass('CardItem'), _dec2 = property(Label), _dec(_class = (_class2 = class CardItem extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "lblValue", _descriptor, this);

          this.cardId = 0;
          this.selected = false;
          this.callback = null;
        }

        init(cardId, cb) {
          this.cardId = cardId;
          this.callback = cb;
          this.lblValue.string = cardId.toString();
          this.node.on(Node.EventType.TOUCH_END, this.onClick, this);
        }

        onClick() {
          this.selected = !this.selected;

          if (this.selected) {
            this.node.setPosition(this.node.position.x, 30);
          } else {
            this.node.setPosition(this.node.position.x, 0);
          }

          if (this.callback) {
            this.callback(this.cardId, this.selected);
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lblValue", [_dec2], {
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
//# sourceMappingURL=91345af991e03b6e4b9f55b5c9709805df0dc95a.js.map