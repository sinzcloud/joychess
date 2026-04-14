package com.platform.room;

import lombok.Data;

@Data
public class Room {

    private String roomId;

    private int gameId;

    private Long[] seats;

    private String status;

    private Object gameState;
}
