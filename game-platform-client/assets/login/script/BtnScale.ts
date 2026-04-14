import { _decorator, Component, Node, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BtnScale')
export class BtnScale extends Component {
    @property
    public pressScale: number = 0.95;

    @property
    public duration: number = 0.06;

    private _originScale: Vec3 = new Vec3(1, 1, 1);

    onLoad() {
        // 记录原始缩放（避免按钮本身有缩放时被覆盖）
        this._originScale = this.node.scale.clone();

        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }

    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }

    private onTouchStart() {
        tween(this.node)
            .stop()
            .to(this.duration, {
                scale: new Vec3(
                    this._originScale.x * this.pressScale,
                    this._originScale.y * this.pressScale,
                    this._originScale.z
                )
            })
            .start();
    }

    private onTouchEnd() {
        tween(this.node)
            .stop()
            .to(this.duration, { scale: this._originScale })
            .start();
    }

    private onTouchCancel() {
        tween(this.node)
            .stop()
            .to(this.duration, { scale: this._originScale })
            .start();
    }
}


