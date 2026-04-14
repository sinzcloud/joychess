package com.platform.game.ddz;

import com.platform.plugin.GamePlugin;
import com.platform.protocol.Cmd;
import com.platform.protocol.GameMessage;
import com.platform.room.Room;
import com.platform.websocket.MessageRouter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class DdzPlugin implements GamePlugin {

    public static final int GAME_ID = 1;

    private static final int DEFAULT_COUNTDOWN = 20;
    private static final int PASS_RESET_THRESHOLD = 2;

    @Autowired
    private MessageRouter router;

    @Autowired
    private SettlementController settlementController;

    @Override
    public int gameId() {
        return GAME_ID;
    }

    @Override
    public int maxPlayers() {
        return 3;
    }

    @Override
    public void onStart(Room room) {
        try {
            DdzState state = new DdzState();
            room.setGameState(state);
            room.setStatus("PLAYING");
            state.setRound(1);
            state.setMultiple(1);
            state.setCountdown(DEFAULT_COUNTDOWN);
            state.setFinished(false);
            state.setPassCount(0);

            List<Integer> deck = CardUtil.initDeck();
            Collections.shuffle(deck);

            Long[] seats = room.getSeats();
            for (Long uid : seats) {
                state.getCoinChanges().put(uid, 0);
            }

            List<Integer> p1 = new ArrayList<>(deck.subList(0, 17));
            List<Integer> p2 = new ArrayList<>(deck.subList(17, 34));
            List<Integer> p3 = new ArrayList<>(deck.subList(34, 51));
            List<Integer> bottom = new ArrayList<>(deck.subList(51, 54));

            Collections.sort(p1);
            Collections.sort(p2);
            Collections.sort(p3);

            state.getHandCards().put(seats[0], p1);
            state.getHandCards().put(seats[1], p2);
            state.getHandCards().put(seats[2], p3);

            state.setBottomCards(bottom);

            router.send(seats[0], room.getGameId(), Cmd.DEAL, Map.of("hand", p1));
            router.send(seats[1], room.getGameId(), Cmd.DEAL, Map.of("hand", p2));
            router.send(seats[2], room.getGameId(), Cmd.DEAL, Map.of("hand", p3));

            Long landlord = seats[0];
            state.setLandlordUid(landlord);
            state.getHandCards().get(landlord).addAll(bottom);
            Collections.sort(state.getHandCards().get(landlord));

            router.broadcast(room, Cmd.LANDLORD_CONFIRM, Map.of(
                    "uid", landlord,
                    "bottom", bottom,
                    "multiple", state.getMultiple(),
                    "playerList", buildPlayerList(room, state)));

            state.setCurrentTurnUid(landlord);
            broadcastTurn(room, state);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @Override
    public void onMessage(Room room, Long uid, GameMessage msg) {
        DdzState state = (DdzState) room.getGameState();
        if (state == null || state.isFinished()) return;

        try {
            switch (msg.getCmd()) {
                case Cmd.PLAY -> handlePlay(room, state, uid, msg);
                case Cmd.PASS -> handlePass(room, state, uid);
                case Cmd.CALL_SCORE -> handleCallScore(room, state, uid);
                default -> router.send(uid, room.getGameId(), Cmd.ERROR,
                        Map.of("message", "Unsupported cmd: " + msg.getCmd()));
            }
        } catch (Exception e) {
            e.printStackTrace();
            try {
                router.send(uid, room.getGameId(), Cmd.ERROR,
                        Map.of("message", e.getMessage()));
            } catch (Exception ignored) {
            }
        }
    }

    @Override
    public void onPlayerLeave(Room room, Long uid) {
        try {
            router.broadcast(room, Cmd.MATCH_LEAVE, Map.of("uid", uid));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void handleCallScore(Room room, DdzState state, Long uid) throws Exception {
        state.setMultiple(Math.max(state.getMultiple(), 1));
        router.broadcast(room, Cmd.CALL_SCORE, Map.of(
                "uid", uid,
                "score", 1,
                "playerList", buildPlayerList(room, state)));
        broadcastTurn(room, state);
    }

    @SuppressWarnings("unchecked")
    private void handlePlay(Room room, DdzState state, Long uid, GameMessage msg) throws Exception {
        if (!Objects.equals(state.getCurrentTurnUid(), uid)) {
            router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Not your turn"));
            return;
        }

        List<Integer> cards = extractCards(msg.getData());
        if (cards.isEmpty()) {
            router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Empty card list"));
            return;
        }

        List<Integer> hand = state.getHandCards().get(uid);
        if (hand == null) {
            router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Unknown player"));
            return;
        }

        List<Integer> playedCards = new ArrayList<>(cards);
        Collections.sort(playedCards);
        DdzRule.PlayDescriptor candidate = DdzRule.describe(playedCards);
        if (candidate == null) {
            router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Unsupported card type"));
            return;
        }

        DdzRule.PlayDescriptor last = DdzRule.describe(state.getLastPlayCards());
        if (!DdzRule.canBeat(candidate, last)) {
            router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Cannot beat the current hand"));
            return;
        }

        List<Integer> remaining = new ArrayList<>(hand);
        for (Integer card : cards) {
            if (!remaining.remove(card)) {
                router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Card not in hand"));
                return;
            }
        }
        hand.clear();
        hand.addAll(remaining);
        Collections.sort(hand);

        state.setLastPlayCards(new ArrayList<>(playedCards));
        state.setLastPlayUid(uid);
        state.setPassCount(0);
        state.setCountdown(DEFAULT_COUNTDOWN);

        router.broadcast(room, Cmd.PLAY, Map.of(
                "uid", uid,
                "cards", playedCards,
                "handCount", hand.size(),
                "playerList", buildPlayerList(room, state)));

        if (hand.isEmpty()) {
            state.setFinished(true);
            room.setStatus("FINISHED");
            Map<Long, Integer> delta = settlementController.settleCoins(room, state, uid);
            Map<String, Object> gameOverPayload = settlementController.buildGameOverPayload(room, state, uid, delta);
            router.broadcast(room, Cmd.GAME_OVER, gameOverPayload);
            return;
        }

        state.setCurrentTurnUid(nextPlayer(room, uid));
        broadcastTurn(room, state);
    }

    private void handlePass(Room room, DdzState state, Long uid) throws Exception {
        if (!Objects.equals(state.getCurrentTurnUid(), uid)) {
            router.send(uid, room.getGameId(), Cmd.ERROR, Map.of("message", "Not your turn"));
            return;
        }

        state.setPassCount(state.getPassCount() + 1);
        Long nextUid = nextPlayer(room, uid);
        state.setCurrentTurnUid(nextUid);
        state.setCountdown(DEFAULT_COUNTDOWN);

        router.broadcast(room, Cmd.PASS, Map.of(
                "uid", uid,
                "passCount", state.getPassCount(),
                "playerList", buildPlayerList(room, state)));

        if (state.getPassCount() >= PASS_RESET_THRESHOLD && state.getLastPlayUid() != null) {
            Long lastUid = state.getLastPlayUid();
            List<Integer> lastCards = new ArrayList<>(state.getLastPlayCards());
            int nextRound = state.getRound() + 1;
            state.setRound(nextRound);
            state.setLastPlayCards(new ArrayList<>());
            state.setLastPlayUid(null);
            state.setPassCount(0);
            state.setCurrentTurnUid(lastUid);
            router.broadcast(room, Cmd.ROUND_END,
                    settlementController.buildRoundEndPayload(room, state, nextRound, lastUid, lastCards));
        }

        broadcastTurn(room, state);
    }

    private List<Integer> extractCards(Object data) {
        if (data instanceof Map<?, ?> map) {
            return toIntegerList((List<?>) map.get("cards"));
        }
        if (data instanceof List<?> list) {
            return toIntegerList(list);
        }
        return Collections.emptyList();
    }

    private List<Integer> toIntegerList(List<?> source) {
        if (source == null) return Collections.emptyList();
        return source.stream()
                .filter(Objects::nonNull)
                .map(o -> {
                    if (o instanceof Number number) {
                        return number.intValue();
                    }
                    try {
                        return Integer.parseInt(o.toString());
                    } catch (Exception e) {
                        return null;
                    }
                })
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    private void broadcastTurn(Room room, DdzState state) throws Exception {
        router.broadcast(room, Cmd.TURN, Map.of(
                "uid", state.getCurrentTurnUid(),
                "countdown", state.getCountdown(),
                "multiple", state.getMultiple(),
                "round", state.getRound(),
                "playerList", buildPlayerList(room, state)));
    }

    private List<Map<String, Object>> buildPlayerList(Room room, DdzState state) {
        if (room.getSeats() == null) return Collections.emptyList();
        return Arrays.stream(room.getSeats())
                .map(uid -> {
                    Map<String, Object> info = new HashMap<>();
                    List<Integer> hand = state.getHandCards().getOrDefault(uid, Collections.emptyList());
                    info.put("uid", uid);
                    info.put("handCount", hand.size());
                    info.put("isLandlord", Objects.equals(uid, state.getLandlordUid()));
                    info.put("coinChange", state.getCoinChanges().getOrDefault(uid, 0));
                    return info;
                })
                .collect(Collectors.toList());
    }

    private Long nextPlayer(Room room, Long current) {
        Long[] seats = room.getSeats();
        if (current == null || seats == null || seats.length == 0) {
            return null;
        }
        for (int i = 0; i < seats.length; i++) {
            if (Objects.equals(seats[i], current)) {
                return seats[(i + 1) % seats.length];
            }
        }
        return seats[0];
    }
}
