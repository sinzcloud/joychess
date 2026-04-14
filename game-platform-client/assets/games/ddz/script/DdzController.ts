import { _decorator, Component, Label, Node, Prefab, instantiate, Button } from 'cc';
import { EventBus } from '../../../core/event/EventBus';
import { Cmd } from '../../../core/protocol/Cmd';
import { SocketManager } from '../../../core/net/SocketManager';
import { GameId } from '../../../core/protocol/GameId';
import { CardItem } from './CardItem';
import { GameState } from "../../../core/model/GameState";

const { ccclass, property } = _decorator;

@ccclass('DdzController')
export class DdzController extends Component {

    @property(Label)
    public lblInfo: Label = null!;

    @property(Node)
    public handRoot: Node = null!;

    @property(Prefab)
    public cardPrefab: Prefab = null!;

    @property(Button)
    public btnPlay: Button = null!;

    @property(Button)
    public btnPass: Button = null!;

    @property(Label)
    public lblPlayers: Label | null = null;

    @property(Label)
    public lblCountdown: Label | null = null;

    @property(Label)
    public lblRound: Label | null = null;

    @property(Label)
    public lblResult: Label | null = null;

    private hand: number[] = [];
    private selected: number[] = [];
    private countdownTimer: number | null = null;
    private handlers: { event: string; cb: Function }[] = [];
    private roundNumber: number = 1;

    start() {
        console.log("DdzController start 执行了！");
        this.lblInfo.string = '等待发牌';
        this.updateRoundLabel();

        this.registerHandler(Cmd.DEAL, (data: any) => this.handleDeal(data));
        this.registerHandler(Cmd.TURN, (data: any) => this.handleTurn(data));
        this.registerHandler(Cmd.LANDLORD_CONFIRM, (data: any) => this.handleLandlord(data));
        this.registerHandler(Cmd.ROUND_END, (data: any) => this.handleRoundEnd(data));
        this.registerHandler(Cmd.GAME_OVER, (data: any) => this.handleGameOver(data));
        this.registerHandler(Cmd.RECONNECT, () => this.handleReconnect());

        // 再处理缓存消息（补偿进入场景前丢掉的消息）
        if (GameState.lastDeal) {
            console.log("补偿处理 DEAL");
            this.handleDeal(GameState.lastDeal);
        }

        if (GameState.lastLandlordConfirm) {
            console.log("补偿处理 LANDLORD_CONFIRM");
            this.handleLandlord(GameState.lastLandlordConfirm);
        }

        if (GameState.lastTurn) {
            console.log("补偿处理 TURN");
            this.handleTurn(GameState.lastTurn);
        }

        // this.btnPlay.node.on(Button.EventType.CLICK, this.onPlay, this);
        // this.btnPass.node.on(Button.EventType.CLICK, this.onPass, this);
    }

    private registerHandler(event: string, cb: (data: any) => void) {
        EventBus.on(event, cb);
        this.handlers.push({ event, cb });
    }

    onDestroy() {
        this.stopCountdown();
        this.handlers.forEach(({ event, cb }) => EventBus.off(event, cb));
        this.handlers = [];
    }

    private renderHand() {
        console.log("cardPrefab=", this.cardPrefab);
        console.log("handRoot=", this.handRoot);
        console.log("hand=", this.hand);
        this.handRoot.removeAllChildren();
        this.selected = [];

        this.hand.sort((a, b) => a - b);

        this.hand.forEach((cardId, idx) => {
            const node = instantiate(this.cardPrefab);
            node.setParent(this.handRoot);

            // node.setPosition(idx * 40, 0);

            const item = node.getComponent(CardItem)!;
            item.init(cardId, (cid, isSelected) => {
                if (isSelected) {
                    if (!this.selected.includes(cid)) {
                        this.selected.push(cid);
                    }
                } else {
                    this.selected = this.selected.filter(x => x !== cid);
                }
            });
        });
        console.log("handRoot children count=", this.handRoot.children.length);
        this.lblInfo.string = `手牌张数=${this.hand.length}`;
        this.updatePlayerLabelHint();
    }

    private onPlay() {
        if (this.selected.length <= 0) {
            this.lblInfo.string = '请选择牌';
            return;
        }

        SocketManager.instance.send(GameId.DDZ, Cmd.PLAY, {
            cards: this.selected
        });

        this.lblInfo.string = '出牌: ' + JSON.stringify(this.selected);
        this.selected = [];
    }

    private onPass() {
        SocketManager.instance.send(GameId.DDZ, Cmd.PASS, {});
        this.lblInfo.string = '不要';
        this.selected = [];
    }

    private handleDeal(data: any) {
        this.hand = Array.isArray(data?.hand) ? data.hand : [];
        this.renderHand();
        this.updatePlayerDisplay(data?.playerList);
        this.setResult('');
        this.roundNumber = data?.round ?? this.roundNumber;
        this.updateRoundLabel();
        this.logInfo('开始发牌，等待操作');
        this.setCountdown(data?.timeout ?? 15);
    }

    private handleTurn(data: any) {
        const uid = data?.uid ?? '未知';
        this.logInfo(`轮到玩家: ${uid}`);
        this.setCountdown(data?.timeout ?? 15);
    }

    private handleLandlord(data: any) {
        const uid = data?.uid ?? '未知';
        const extra = Array.isArray(data?.cards) ? ` 底牌 ${JSON.stringify(data.cards)}` : '';
        this.logInfo(`地主确认: ${uid}${extra}`);
        this.setCountdown(data?.timeout ?? 10);
    }

    private handleRoundEnd(data: any) {
        const winner = data?.winner ?? data?.uid ?? '未知';
        const cards = Array.isArray(data?.cards) ? ` 出牌 ${JSON.stringify(data.cards)}` : '';
        this.setResult(`回合结束，胜者: ${winner}${cards}`);
        this.roundNumber = (data?.round ?? this.roundNumber) + 1;
        this.updateRoundLabel();
        this.stopCountdown();
    }

    private handleGameOver(data: any) {
        const summary = data?.summary ?? JSON.stringify(data ?? {});
        this.setResult(`对局结束，结算: ${summary}`);
        this.stopCountdown();
    }

    private handleReconnect() {
        this.logInfo('正在尝试重连...');
        this.setCountdown(undefined);
    }

    private logInfo(message: string) {
        this.lblInfo.string = message;
    }

    private setResult(text: string) {
        if (this.lblResult) {
            this.lblResult.string = text;
        }
    }

    private updatePlayerDisplay(players?: any[]) {
        if (!this.lblPlayers) return;
        if (!Array.isArray(players) || players.length === 0) {
            this.lblPlayers.string = '玩家信息待同步';
            return;
        }
        this.lblPlayers.string = players.map(p => {
            const seat = p.seat ?? p.position ?? '?';
            const nick = p.nickname ?? `玩家${p.uid ?? '??'}`;
            const gold = typeof p.gold === 'number' ? `${p.gold}` : '--';
            return `座位${seat}: ${nick} (${gold}金币)`;
        }).join('\n');
    }

    private updateRoundLabel() {
        if (!this.lblRound) return;
        this.lblRound.string = `第 ${this.roundNumber} 局`;
    }

    private updatePlayerLabelHint() {
        if (!this.lblPlayers) return;
        if (!this.lblPlayers.string || this.lblPlayers.string.length > 0) return;
        this.lblPlayers.string = '玩家信息待同步';
    }

    private setCountdown(seconds?: number) {
        if (!this.lblCountdown) return;
        this.stopCountdown();
        if (typeof seconds !== 'number' || Number.isNaN(seconds)) {
            this.lblCountdown.string = '';
            return;
        }

        let remaining = Math.max(0, Math.floor(seconds));
        this.lblCountdown.string = `倒计时 ${remaining}s`;
        this.countdownTimer = setInterval(() => {
            remaining = Math.max(0, remaining - 1);
            if (this.lblCountdown) {
                this.lblCountdown.string = `倒计时 ${remaining}s`;
            }
            if (remaining <= 0) {
                this.stopCountdown();
                if (this.lblCountdown) {
                    this.lblCountdown.string = '等待操作';
                }
            }
        }, 1000) as unknown as number;
    }

    private stopCountdown() {
        if (this.countdownTimer !== null) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
        }
    }
}
