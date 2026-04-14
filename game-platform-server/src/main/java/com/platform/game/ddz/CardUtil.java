package com.platform.game.ddz;

import java.util.ArrayList;
import java.util.List;

public class CardUtil {

    /**
     * 斗地主牌值对照表（value -> 牌面）
     *
     *  3  -> 3
     *  4  -> 4
     *  5  -> 5
     *  6  -> 6
     *  7  -> 7
     *  8  -> 8
     *  9  -> 9
     *  10 -> 10
     *  11 -> J
     *  12 -> Q
     *  13 -> K
     *  14 -> A
     *  15 -> 2
     *  16 -> 小王（Black Joker）
     *  17 -> 大王（Red Joker）
     *
     * 注意：
     * - 这里的 value 只表示牌面大小，不包含花色
     * - 3 最小，17 最大（大王）
     */
    public static List<Integer> initDeck() {
        List<Integer> deck = new ArrayList<>();

        // 普通牌：3 ~ 2（共 13 种牌面，每种 4 张）
        for (int v = 3; v <= 15; v++) {
            for (int i = 0; i < 4; i++) {
                deck.add(v);
            }
        }

        // 王：各 1 张
        deck.add(16); // 小王
        deck.add(17); // 大王

        return deck;
    }
}
