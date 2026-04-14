package com.platform.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platform.protocol.GameMessage;
import com.platform.room.Room;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

import java.util.HashMap;
import java.util.Map;

@Component
public class MessageRouter {

    @Autowired
    private SessionManager sessionManager;

    private final ObjectMapper mapper = new ObjectMapper();

    public void send(Long uid, int gameId, String cmd, Object data) throws Exception {
        WebSocketSession session = sessionManager.get(uid);
        if (session == null) return;

        GameMessage msg = new GameMessage(gameId, cmd, data);
        String payload = mapper.writeValueAsString(msg);
        System.out.println("[Router][SEND] uid=" + uid + " cmd=" + cmd + " payload=" + payload);
        session.sendMessage(new TextMessage(payload));
    }

    public void broadcast(Room room, String cmd, Object data) throws Exception {
        Object mergedData = mergeRoomContext(room, data);
        for (Long uid : room.getSeats()) {
            send(uid, room.getGameId(), cmd, mergedData);
        }
    }

//    private Object mergeRoomContext(Room room, Object data) {
//        Map<String, Object> payload = new HashMap<>();
//        if (data instanceof Map<?, ?> map) {
//            payload.putAll(map);
//        } else if (data != null) {
//            payload.put("payload", data);
//        }
//        payload.put("roomId", room.getRoomId());
//        payload.put("status", room.getStatus());
//        return payload;
//    }

    private Object mergeRoomContext(Room room, Object data) {
        Map<String, Object> payload = new HashMap<>();

        if (data instanceof Map<?, ?> map) {
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                payload.put(String.valueOf(entry.getKey()), entry.getValue());
            }
        } else if (data != null) {
            payload.put("payload", data);
        }

        payload.put("roomId", room.getRoomId());
        payload.put("status", room.getStatus());
        return payload;
    }

    public static Map<String, Object> safeCastToStringObjectMap(Map<?, ?> map) {
        Map<String, Object> result = new HashMap<>();
        for (Map.Entry<?, ?> entry : map.entrySet()) {
            result.put(String.valueOf(entry.getKey()), entry.getValue());
        }
        return result;
    }
}
