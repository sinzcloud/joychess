System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, director, BundleManager, SceneManager, _crd;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _reportPossibleCrUseOfBundleManager(extras) {
    _reporterNs.report("BundleManager", "./BundleManager", _context.meta, extras);
  }

  _export("SceneManager", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      director = _cc.director;
    }, function (_unresolved_2) {
      BundleManager = _unresolved_2.BundleManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "1b76bv361lF0atloER1nxeq", "SceneManager", undefined);

      __checkObsolete__(['director']);

      _export("SceneManager", SceneManager = class SceneManager {
        static loadScene(bundleName, sceneName) {
          return _asyncToGenerator(function* () {
            var bundle = yield (_crd && BundleManager === void 0 ? (_reportPossibleCrUseOfBundleManager({
              error: Error()
            }), BundleManager) : BundleManager).load(bundleName);
            return new Promise((resolve, reject) => {
              bundle.loadScene(sceneName, (err, sceneAsset) => {
                if (err) {
                  reject(err);
                  return;
                }

                director.runScene(sceneAsset);
                resolve();
              });
            });
          })();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=bc17bf49d56b55c47ebfc89d2b322f654f63328d.js.map