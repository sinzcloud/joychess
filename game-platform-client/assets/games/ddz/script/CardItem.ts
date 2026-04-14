import { _decorator, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CardItem')
export class CardItem extends Component {

    @property(Label)
    public lblValue: Label = null!;

    private cardId: number = 0;
    private selected: boolean = false;
    private callback: ((cardId: number, selected: boolean) => void) | null = null;

    public init(cardId: number, cb: (cardId: number, selected: boolean) => void) {
        this.cardId = cardId;
        this.callback = cb;
        this.lblValue.string = cardId.toString();

        this.node.on(Node.EventType.TOUCH_END, this.onClick, this);
    }

    private onClick() {
        this.selected = !this.selected;

        if (this.selected) {
            this.node.setPosition(this.node.position.x, 30);
        } else {
            this.node.setPosition(this.node.position.x, 0);
        }

        if (this.callback) {
            this.callback(this.cardId, this.selected);
        }
    }
}
