package com.platform.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platform.match.MatchService;
import com.platform.plugin.GamePlugin;
import com.platform.plugin.PluginManager;
import com.platform.protocol.Cmd;
import com.platform.protocol.GameMessage;
import com.platform.room.Room;
import com.platform.room.RoomManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;

@Component
public class GameWebSocketHandler extends TextWebSocketHandler {

    @Autowired
    private SessionManager sessionManager;

    @Autowired
    private MatchService matchService;

    @Autowired
    private RoomManager roomManager;

    @Autowired
    private PluginManager pluginManager;

    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        Long uid = getUid(session);
        sessionManager.add(uid, session);
        System.out.println("[WS][OPEN] uid=" + uid);
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        Long uid = getUid(session);
        sessionManager.remove(uid);
        System.out.println("[WS][CLOSE] uid=" + uid);
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        Long uid = getUid(session);

        GameMessage msg = mapper.readValue(message.getPayload(), GameMessage.class);
        System.out.println("[WS][RECV] uid=" + uid + " cmd=" + msg.getCmd());
        int gameId = msg.getGameId();

        if (Cmd.MATCH_JOIN.equals(msg.getCmd())) {
            matchService.joinMatch(gameId, uid);
            return;
        }

        if (Cmd.MATCH_LEAVE.equals(msg.getCmd())) {
            matchService.leaveMatch(gameId, uid);
            return;
        }

        Room room = roomManager.getRoomByUid(uid);
        if (room == null) return;

        GamePlugin plugin = pluginManager.get(room.getGameId());
        if (plugin == null) return;

        plugin.onMessage(room, uid, msg);
    }

    private Long getUid(WebSocketSession session) {
        String query = session.getUri().getQuery();
        if (query == null) return 0L;
        return Long.parseLong(query.split("=")[1]);
    }
}
