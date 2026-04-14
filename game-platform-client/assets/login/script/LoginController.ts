import { _decorator, Component, Label, Button, EditBox, Prefab, instantiate, Node } from 'cc';
import { SocketManager } from '../../core/net/SocketManager';
import { SceneManager } from '../../core/manager/SceneManager';

const { ccclass, property } = _decorator;

@ccclass('LoginController')
export class LoginController extends Component {

    @property(Label)
    public lblStatus: Label = null!;

    @property(EditBox)
    public txtNickname: EditBox = null!;

    @property(Prefab)
    public loadingPrefab: Prefab = null;

    @property(Node)
    public uiRoot: Node = null!;

    private uid: number = 0;

    start() {
        this.lblStatus.string = '请输入昵称或游客登录';
    }

    private async onLogin() {
        const nickname = this.txtNickname.string ? this.txtNickname.string.trim() : '';
        if (!nickname) {
            this.lblStatus.string = '昵称不能为空';
            return;
        }

        const node = instantiate(this.loadingPrefab); // 实例化
        node.setParent(this.uiRoot, false);                 // 加到当前节点下
        node.setPosition(0, 0, 0);
        node.active = true;

        this.lblStatus.string = `使用昵称 ${nickname} 登录`;
        await this.connectAndEnter();
    }

    private async onGuest() {
        this.lblStatus.string = '游客登录中...';
        await this.connectAndEnter();
    }

    private async connectAndEnter() {
        if (!this.uid) {
            this.uid = Math.floor(Math.random() * 90000) + 1000;
        }

        SocketManager.instance.connect(this.uid);

        try {
            await SceneManager.loadScene('lobby', 'LobbyScene');
        } catch (error) {
            this.lblStatus.string = '无法加载大厅，请稍后重试';
            console.error(error);
        }
    }
}
