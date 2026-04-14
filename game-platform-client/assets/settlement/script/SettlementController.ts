import { _decorator, Component, Label, Button } from 'cc';
import { SceneManager } from '../../core/manager/SceneManager';
import { Cmd } from '../../core/protocol/Cmd';
import { EventBus } from '../../core/event/EventBus';

const { ccclass, property } = _decorator;

@ccclass('SettlementController')
export class SettlementController extends Component {

    @property(Label)
    public lblSummary: Label = null!;

    @property(Label)
    public lblGold: Label | null = null;

    @property(Button)
    public btnAgain: Button = null!;

    @property(Button)
    public btnLobby: Button = null!;

    private handlers: { event: string; cb: Function }[] = [];

    start() {
        this.lblSummary.string = '等待结算数据';
        this.registerHandler(Cmd.GAME_OVER, (data: any) => this.onGameOver(data));
        this.registerHandler(Cmd.ROUND_END, (data: any) => this.onRoundEnd(data));

        this.btnAgain.node.on(Button.EventType.CLICK, this.onPlayAgain, this);
        this.btnLobby.node.on(Button.EventType.CLICK, this.onReturnLobby, this);
    }

    private registerHandler(event: string, cb: (data: any) => void) {
        EventBus.on(event, cb);
        this.handlers.push({ event, cb });
    }

    onDestroy() {
        this.handlers.forEach(({ event, cb }) => EventBus.off(event, cb));
        this.handlers = [];
    }

    private onGameOver(data: any) {
        const winner = data?.winner ?? '未知';
        const summary = Array.isArray(data?.records) ? data.records.join(' | ') : JSON.stringify(data ?? {});
        this.lblSummary.string = `对局结束，胜者:${winner}；${summary}`;
        this.fillGold(changesFromData(data?.goldChanges));
    }

    private onRoundEnd(data: any) {
        const winner = data?.winner ?? '未知';
        const cards = Array.isArray(data?.cards) ? ` 出牌=${data.cards}` : '';
        this.lblSummary.string = `回合结束，胜者:${winner}${cards}`;
        this.fillGold(changesFromData(data?.goldChanges));
    }

    private fillGold(changes?: string) {
        if (this.lblGold) {
            this.lblGold.string = changes ? `金币变化: ${changes}` : '金币变化待同步';
        }
    }

    private async onPlayAgain() {
        await SceneManager.loadScene('ddz', 'DdzScene');
    }

    private async onReturnLobby() {
        await SceneManager.loadScene('lobby', 'LobbyScene');
    }
}

function changesFromData(value: any): string | undefined {
    if (!value) return undefined;
    if (typeof value === 'string') return value;
    if (typeof value === 'number') return `${value}`;
    if (Array.isArray(value)) return value.join(', ');
    return JSON.stringify(value);
}
