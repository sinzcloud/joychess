import { NetMsg } from "./NetMsg";
import { EventBus } from "../event/EventBus";
import { GameState } from "../model/GameState";

export class SocketManager {

    private static _instance: SocketManager;
    public static get instance(): SocketManager {
        if (!this._instance) this._instance = new SocketManager();
        return this._instance;
    }

    private ws: WebSocket | null = null;
    private connected: boolean = false;

    public connect(uid: number) {
        const url = `ws://localhost:8080/ws/game?uid=${uid}`;
        console.log("连接WS:", url);

        this.ws = new WebSocket(url);

        this.ws.onopen = () => {
            this.connected = true;
            console.log("WebSocket连接成功");
        };

        this.ws.onclose = () => {
            this.connected = false;
            console.log("WebSocket断开");
        };

        this.ws.onerror = (e) => {
            console.log("WebSocket错误", e);
        };

        this.ws.onmessage = (evt) => {
            const msg: NetMsg = JSON.parse(evt.data);
            console.log("收到消息:", msg);

            // 缓存关键消息（防止场景切换丢事件）
            if (msg.cmd === "DEAL") GameState.lastDeal = msg.data;
            if (msg.cmd === "LANDLORD_CONFIRM") GameState.lastLandlordConfirm = msg.data;
            if (msg.cmd === "TURN") GameState.lastTurn = msg.data;
            
            EventBus.emit(msg.cmd, msg.data);
        };
    }

    public send(gameId: number, cmd: string, data: any) {
        if (!this.ws || !this.connected) {
            console.log("WebSocket未连接，发送失败:", cmd);
            return;
        }

        const msg: NetMsg = { gameId, cmd, data };
        this.ws.send(JSON.stringify(msg));
    }

    public isConnected(): boolean {
        return this.connected;
    }

    public close() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }
}
