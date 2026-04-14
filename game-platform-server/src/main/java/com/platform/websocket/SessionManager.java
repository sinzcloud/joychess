package com.platform.websocket;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.WebSocketSession;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class SessionManager {

    private final Map<Long, WebSocketSession> sessions = new ConcurrentHashMap<>();

    public void add(Long uid, WebSocketSession session) {
        sessions.put(uid, session);
    }

    public void remove(Long uid) {
        sessions.remove(uid);
    }

    public WebSocketSession get(Long uid) {
        return sessions.get(uid);
    }
}
