import { _decorator, Component, Label, Button, EditBox } from 'cc';
import { SocketManager } from '../../core/net/SocketManager';
import { Cmd } from '../../core/protocol/Cmd';
import { GameId } from '../../core/protocol/GameId';
import { EventBus } from '../../core/event/EventBus';
import { SceneManager } from '../../core/manager/SceneManager';

const { ccclass, property } = _decorator;

@ccclass('LobbyController')
export class LobbyController extends Component {

    @property(Label)
    public lblStatus: Label = null!;

    @property(Button)
    public btnMatch: Button = null!;

    @property(Button)
    public btnCancel: Button = null!;

    @property(EditBox)
    public txtUsername: EditBox = null!;

    @property(Button)
    public btnSay: Button = null!;

    private uid: number = 0;

    start() {
        this.uid = Math.floor(Math.random() * 10000) + 1;
        this.lblStatus.string = "大厅 UID=" + this.uid;

        SocketManager.instance.connect(this.uid);

        this.btnMatch.node.on(Button.EventType.CLICK, this.onMatch, this);
        this.btnCancel.node.on(Button.EventType.CLICK, this.onCancel, this);
        this.btnSay.node.on(Button.EventType.CLICK, this.onSay, this);

        EventBus.on(Cmd.MATCH_WAIT, (data) => {
            this.lblStatus.string = `匹配中...(${data.count}/3)`;
        });

        EventBus.on(Cmd.MATCH_SUCCESS, async (data) => {
            this.lblStatus.string = `匹配成功 房间=${data.roomId}`;
            await SceneManager.loadScene("ddz", "DdzScene");
        });

        EventBus.on(Cmd.ERROR, (data) => {
            this.lblStatus.string = "错误：" + JSON.stringify(data);
        });
    }

    private onMatch() {
        this.lblStatus.string = "开始匹配...";
        SocketManager.instance.send(GameId.DDZ, Cmd.MATCH_JOIN, {});
    }

    private onCancel() {
        this.lblStatus.string = "取消匹配";
        SocketManager.instance.send(GameId.DDZ, Cmd.MATCH_LEAVE, {});
    }

    private onSay() {
        this.lblStatus.string = "Hello world!" + this.txtUsername.string;
    }
}
