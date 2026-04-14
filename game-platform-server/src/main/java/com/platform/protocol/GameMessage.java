package com.platform.protocol;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GameMessage {

    private Integer gameId; // 1=斗地主
    private String cmd;
    private Object data;
}
