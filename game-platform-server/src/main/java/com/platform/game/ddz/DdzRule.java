package com.platform.game.ddz;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

/**
 * 斗地主出牌规则工具类（简化版）
 *
 * <p>牌面大小约定：
 * <pre>
 * 3~10 -> 3~10
 * 11  -> J
 * 12  -> Q
 * 13  -> K
 * 14  -> A
 * 15  -> 2
 * 16  -> 小王
 * 17  -> 大王
 * </pre>
 *
 * <h2>斗地主常见牌型大全（完整列表）</h2>
 *
 * <h3>1. 基础牌型</h3>
 * <ul>
 *   <li>单张（Single）：任意一张牌</li>
 *   <li>对子（Pair）：两张点数相同的牌</li>
 *   <li>三张（Triple）：三张点数相同的牌</li>
 * </ul>
 *
 * <h3>2. 带牌牌型</h3>
 * <ul>
 *   <li>三带一（Triple + Single）：三张相同 + 一张单牌</li>
 *   <li>三带二（Triple + Pair）：三张相同 + 一对</li>
 *   <li>四带二（Four + Two Singles）：四张相同 + 两张单牌</li>
 *   <li>四带两对（Four + Two Pairs）：四张相同 + 两对</li>
 * </ul>
 *
 * <h3>3. 顺子/连牌牌型</h3>
 * <ul>
 *   <li>顺子（Straight）：>=5张连续点数（不能包含2、小王、大王）</li>
 *   <li>连对（Consecutive Pairs）：>=3对连续对子（不能包含2、小王、大王）</li>
 *   <li>飞机（Plane）：>=2个连续三张（如 333444）</li>
 *   <li>飞机带单（Plane + Singles）：飞机 + 相同数量的单牌</li>
 *   <li>飞机带对（Plane + Pairs）：飞机 + 相同数量的对子</li>
 * </ul>
 *
 * <h3>4. 炸弹类牌型</h3>
 * <ul>
 *   <li>炸弹（Bomb）：四张相同点数</li>
 *   <li>王炸（Rocket）：小王 + 大王（16 + 17）</li>
 * </ul>
 *
 * <h2>本类当前支持的牌型</h2>
 * <ul>
 *   <li>单张（SINGLE）</li>
 *   <li>对子（PAIR）</li>
 *   <li>顺子（STRAIGHT）</li>
 *   <li>炸弹（BOMB）</li>
 * </ul>
 *
 * <h2>未支持的牌型（后续可扩展）</h2>
 * <ul>
 *   <li>三张 / 三带一 / 三带二</li>
 *   <li>连对</li>
 *   <li>飞机系列</li>
 *   <li>四带二 / 四带两对</li>
 *   <li>王炸</li>
 * </ul>
 *
 * <h2>比较规则（核心）</h2>
 * <ul>
 *   <li>如果上一手为空，则当前出牌永远合法</li>
 *   <li>炸弹可以压制任何非炸弹牌型</li>
 *   <li>同类型同长度牌型，比较 weight（权重）</li>
 * </ul>
 *
 * 注意：
 * <ul>
 *   <li>斗地主比较时，顺子的权重通常取最大牌点</li>
 *   <li>2、小王、大王不能参与顺子</li>
 * </ul>
 */
public final class DdzRule {

    private DdzRule() {
    }

    public enum ComboType {
        SINGLE, PAIR, STRAIGHT, BOMB
    }

    public record PlayDescriptor(ComboType type, int weight, int size) {
    }

    public static PlayDescriptor describe(List<Integer> cards) {
        if (cards == null || cards.isEmpty()) return null;

        List<Integer> normalized = new ArrayList<>(cards);
        Collections.sort(normalized);

        if (isBomb(normalized)) {
            return new PlayDescriptor(ComboType.BOMB, normalized.get(0), normalized.size());
        }

        if (normalized.size() == 1) {
            return new PlayDescriptor(ComboType.SINGLE, normalized.get(0), 1);
        }

        if (normalized.size() == 2 && Objects.equals(normalized.get(0), normalized.get(1))) {
            return new PlayDescriptor(ComboType.PAIR, normalized.get(0), 2);
        }

        if (isStraight(normalized)) {
            return new PlayDescriptor(ComboType.STRAIGHT, normalized.get(normalized.size() - 1), normalized.size());
        }

        return null;
    }

    public static boolean canBeat(PlayDescriptor current, PlayDescriptor previous) {
        if (current == null) return false;
        if (previous == null) return true;

        if (current.type() == ComboType.BOMB && previous.type() != ComboType.BOMB) {
            return true;
        }

        return current.type() == previous.type()
                && current.size() == previous.size()
                && current.weight() > previous.weight();
    }

    private static boolean isBomb(List<Integer> sorted) {
        if (sorted.size() != 4) return false;
        int card = sorted.get(0);
        for (Integer value : sorted) {
            if (!Objects.equals(value, card)) return false;
        }
        return true;
    }

    private static boolean isStraight(List<Integer> sorted) {
        if (sorted.size() < 5) return false;
        if (sorted.get(sorted.size() - 1) > 14) return false; // 2 and jokers not allowed

        Set<Integer> distinct = new HashSet<>(sorted);
        if (distinct.size() != sorted.size()) return false;

        for (int i = 1; i < sorted.size(); i++) {
            if (sorted.get(i) - sorted.get(i - 1) != 1) return false;
        }

        return true;
    }
}
