System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, assetManager, BundleManager, _crd;

  _export("BundleManager", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      assetManager = _cc.assetManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "08c9b+mMYxDrrKFOhgM1qWh", "BundleManager", undefined);

      __checkObsolete__(['assetManager', 'AssetManager']);

      _export("BundleManager", BundleManager = class BundleManager {
        static load(bundleName) {
          return new Promise((resolve, reject) => {
            if (this.bundles.has(bundleName)) {
              resolve(this.bundles.get(bundleName));
              return;
            }

            assetManager.loadBundle(bundleName, (err, bundle) => {
              if (err) {
                reject(err);
                return;
              }

              this.bundles.set(bundleName, bundle);
              resolve(bundle);
            });
          });
        }

        static get(bundleName) {
          return this.bundles.get(bundleName) || null;
        }

      });

      BundleManager.bundles = new Map();

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=d10c3f9eebabccc678e703b77772d8e758b02131.js.map