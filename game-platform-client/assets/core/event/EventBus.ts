console.log("EventBus.ts loaded");

export class EventBus {

    private static handlers: Map<string, Function[]> = new Map();

    public static on(event: string, cb: Function) {
        if (!this.handlers.has(event)) {
            this.handlers.set(event, []);
        }
        this.handlers.get(event)!.push(cb);
    }

    public static emit(event: string, data?: any) {
        const list = this.handlers.get(event);
        if (list) {
            list.forEach(fn => fn(data));
        }
    }

    public static off(event: string, cb?: Function) {
        if (!this.handlers.has(event)) return;

        if (!cb) {
            this.handlers.delete(event);
            return;
        }

        const list = this.handlers.get(event)!;
        this.handlers.set(event, list.filter(fn => fn !== cb));
    }

    public static clear() {
        this.handlers.clear();
    }
}
