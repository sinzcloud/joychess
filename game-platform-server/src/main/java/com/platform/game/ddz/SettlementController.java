package com.platform.game.ddz;

import com.platform.room.Room;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
public class SettlementController {

    private static final int BASE_SCORE = 100;

    public Map<String, Object> buildRoundEndPayload(Room room, DdzState state,
                                                   int nextRound,
                                                   Long lastPlayUid,
                                                   List<Integer> lastPlayCards) {
        Map<String, Object> payload = new HashMap<>();
        payload.put("nextRound", nextRound);
        payload.put("lastPlayUid", lastPlayUid);
        payload.put("lastPlayCards", lastPlayCards == null ? Collections.emptyList() : lastPlayCards);
        payload.put("multiple", state.getMultiple());
        payload.put("playerList", createPlayerSummary(room, state));
        return payload;
    }

    public Map<String, Object> buildGameOverPayload(Room room, DdzState state, Long winnerUid, Map<Long, Integer> delta) {
        Map<String, Object> payload = new HashMap<>();
        payload.put("winner", winnerUid);
        payload.put("round", state.getRound());
        payload.put("multiple", state.getMultiple());
        payload.put("coins", new HashMap<>(delta));
        payload.put("playerList", createPlayerSummary(room, state));
        return payload;
    }

    public Map<Long, Integer> settleCoins(Room room, DdzState state, Long winnerUid) {
        Map<Long, Integer> delta = new HashMap<>();
        int amount = BASE_SCORE * state.getMultiple();
        Long landlord = state.getLandlordUid();
        boolean landlordWins = Objects.equals(winnerUid, landlord);

        for (Long uid : room.getSeats()) {
            delta.put(uid, 0);
        }

        if (landlordWins) {
            for (Long uid : room.getSeats()) {
                if (Objects.equals(uid, winnerUid)) {
                    delta.put(uid, amount * 2);
                } else {
                    delta.put(uid, -amount);
                }
            }
        } else {
            for (Long uid : room.getSeats()) {
                if (Objects.equals(uid, winnerUid)) {
                    delta.put(uid, amount);
                } else if (Objects.equals(uid, landlord)) {
                    delta.put(uid, -amount * 2);
                } else {
                    delta.put(uid, 0);
                }
            }
        }

        delta.forEach((uid, value) -> state.getCoinChanges().merge(uid, value, Integer::sum));
        return delta;
    }

    private List<Map<String, Object>> createPlayerSummary(Room room, DdzState state) {
        return Arrays.stream(room.getSeats())
                .map(uid -> {
                    Map<String, Object> info = new HashMap<>();
                    info.put("uid", uid);
                    info.put("handCount", state.getHandCards().getOrDefault(uid, Collections.emptyList()).size());
                    info.put("coinChange", state.getCoinChanges().getOrDefault(uid, 0));
                    info.put("isLandlord", Objects.equals(uid, state.getLandlordUid()));
                    return info;
                })
                .collect(Collectors.toList());
    }
}
