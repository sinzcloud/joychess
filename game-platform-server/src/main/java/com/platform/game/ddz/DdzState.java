package com.platform.game.ddz;

import lombok.Data;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
public class DdzState {

    private Map<Long, List<Integer>> handCards = new HashMap<>();

    private List<Integer> bottomCards = new ArrayList<>();

    private Long landlordUid;

    private Long currentTurnUid;

    private List<Integer> lastPlayCards = new ArrayList<>();

    private Long lastPlayUid;

    private int passCount = 0;

    private int countdown = 20;

    private int multiple = 1;

    private int round = 1;

    private Map<Long, Integer> coinChanges = new HashMap<>();

    private boolean finished = false;
}
