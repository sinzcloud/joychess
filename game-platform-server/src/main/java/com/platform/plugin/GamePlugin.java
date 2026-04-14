package com.platform.plugin;

import com.platform.protocol.GameMessage;
import com.platform.room.Room;

public interface GamePlugin {

    int gameId();

    int maxPlayers();

    void onStart(Room room);

    void onMessage(Room room, Long uid, GameMessage msg);

    void onPlayerLeave(Room room, Long uid);
}
