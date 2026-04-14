package com.platform.room;

import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RoomManager {

    private final Map<String, Room> rooms = new ConcurrentHashMap<>();
    private final Map<Long, String> userRoomMap = new ConcurrentHashMap<>();

    public Room createRoom(int gameId, Long[] seats) {
        Room room = new Room();
        room.setRoomId("R" + System.currentTimeMillis());
        room.setGameId(gameId);
        room.setSeats(seats);
        room.setStatus("WAITING");

        rooms.put(room.getRoomId(), room);

        for (Long uid : seats) {
            userRoomMap.put(uid, room.getRoomId());
        }

        return room;
    }

    public Room getRoom(String roomId) {
        return rooms.get(roomId);
    }

    public Room getRoomByUid(Long uid) {
        String roomId = userRoomMap.get(uid);
        if (roomId == null) return null;
        return rooms.get(roomId);
    }

    public void removeRoom(String roomId) {
        Room room = rooms.remove(roomId);
        if (room != null) {
            for (Long uid : room.getSeats()) {
                userRoomMap.remove(uid);
            }
        }
    }
}
