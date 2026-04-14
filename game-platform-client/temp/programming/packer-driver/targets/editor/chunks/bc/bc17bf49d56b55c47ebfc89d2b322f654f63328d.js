System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, director, BundleManager, SceneManager, _crd;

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
        static async loadScene(bundleName, sceneName) {
          const bundle = await (_crd && BundleManager === void 0 ? (_reportPossibleCrUseOfBundleManager({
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
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=bc17bf49d56b55c47ebfc89d2b322f654f63328d.js.map