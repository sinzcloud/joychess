import { assetManager, AssetManager } from "cc";

export class BundleManager {

    private static bundles: Map<string, AssetManager.Bundle> = new Map();

    public static load(bundleName: string): Promise<AssetManager.Bundle> {
        return new Promise((resolve, reject) => {

            if (this.bundles.has(bundleName)) {
                resolve(this.bundles.get(bundleName)!);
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

    public static get(bundleName: string): AssetManager.Bundle | null {
        return this.bundles.get(bundleName) || null;
    }
}
