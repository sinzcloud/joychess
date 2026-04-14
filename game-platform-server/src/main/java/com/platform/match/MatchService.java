package com.platform.match;

import com.platform.plugin.GamePlugin;
import com.platform.plugin.PluginManager;
import com.platform.protocol.Cmd;
import com.platform.room.Room;
import com.platform.room.RoomManager;
import com.platform.websocket.MessageRouter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;

@Service
public class MatchService {

    private final Map<Integer, Queue<Long>> queues = new ConcurrentHashMap<>();

    @Autowired
    private PluginManager pluginManager;

    @Autowired
    private RoomManager roomManager;

    @Autowired
    private MessageRouter router;

    public synchronized void joinMatch(int gameId, Long uid) throws Exception {
        queues.putIfAbsent(gameId, new ConcurrentLinkedQueue<>());
        Queue<Long> queue = queues.get(gameId);

        if (queue.contains(uid)) return;
        queue.add(uid);

        GamePlugin plugin = pluginManager.get(gameId);
        if (plugin == null) return;

        if (queue.size() >= plugin.maxPlayers()) {

            Long[] seats = new Long[plugin.maxPlayers()];
            for (int i = 0; i < plugin.maxPlayers(); i++) {
                seats[i] = queue.poll();
            }

            Room room = roomManager.createRoom(gameId, seats);

            router.broadcast(room, Cmd.MATCH_SUCCESS,
                    Map.of("playerList", buildPlayerList(room), "round", 1));

            plugin.onStart(room);

        } else {
            router.send(uid, gameId, Cmd.MATCH_WAIT, Map.of("count", queue.size()));
        }
    }

    public void leaveMatch(int gameId, Long uid) {
        Queue<Long> queue = queues.get(gameId);
        if (queue != null) queue.remove(uid);
    }

    private List<Map<String, Object>> buildPlayerList(Room room) {
        return Arrays.stream(room.getSeats())
                .map(uid -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("uid", uid);
                    m.put("status", room.getStatus());
                    m.put("handCount", 0);
                    return m;
                })
                .toList();
    }
}
