package com.platform.protocol;

public final class Cmd {

    // 加入匹配队列（玩家点击“开始匹配”触发）
    public static final String MATCH_JOIN = "MATCH_JOIN";

    // 离开匹配队列（玩家取消匹配触发）
    public static final String MATCH_LEAVE = "MATCH_LEAVE";

    // 匹配等待中（服务端推送当前匹配人数/进度）
    public static final String MATCH_WAIT = "MATCH_WAIT";

    // 匹配成功（服务端推送房间信息，客户端进入游戏房间）
    public static final String MATCH_SUCCESS = "MATCH_SUCCESS";

    // 发牌（服务端推送玩家初始手牌）
    public static final String DEAL = "DEAL";

    // 叫分/抢地主（服务端通知当前玩家叫分，或推送叫分结果）
    public static final String CALL_SCORE = "CALL_SCORE";

    // 地主确认（服务端确定地主，并推送底牌、倍数、玩家信息）
    public static final String LANDLORD_CONFIRM = "LANDLORD_CONFIRM";

    // 回合通知（服务端推送轮到哪个玩家出牌，含倒计时）
    public static final String TURN = "TURN";

    // 出牌（客户端请求出牌 / 服务端广播出牌结果）
    public static final String PLAY = "PLAY";

    // 不要/过牌（客户端请求PASS / 服务端广播PASS结果）
    public static final String PASS = "PASS";

    // 一轮结束（通常指一轮出牌结束：连续PASS后重新开始）
    public static final String ROUND_END = "ROUND_END";

    // 游戏结束（对局结束，推送胜负结果与结算信息）
    public static final String GAME_OVER = "GAME_OVER";

    // 错误消息（非法操作、参数错误、出牌不合法等）
    public static final String ERROR = "ERROR";

    // 心跳请求（客户端定时发送，保持连接活跃）
    public static final String PING = "PING";

    // 心跳响应（服务端回复PING，确认连接正常）
    public static final String PONG = "PONG";

    private Cmd() {
    }
}
