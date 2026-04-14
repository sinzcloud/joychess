import { director } from "cc";
import { BundleManager } from "./BundleManager";

export class SceneManager {

    public static async loadScene(bundleName: string, sceneName: string) {
        const bundle = await BundleManager.load(bundleName);

        return new Promise<void>((resolve, reject) => {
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
}
