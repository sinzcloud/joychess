package com.platform.game.ddz;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class DdzRuleTest {

    @Test
    void shouldRecognizeSingleOrPair() {
        DdzRule.PlayDescriptor single = DdzRule.describe(List.of(5));
        assertNotNull(single);
        assertEquals(DdzRule.ComboType.SINGLE, single.type());

        DdzRule.PlayDescriptor pair = DdzRule.describe(List.of(7, 7));
        assertNotNull(pair);
        assertEquals(DdzRule.ComboType.PAIR, pair.type());
    }

    @Test
    void shouldRecognizeStraight() {
        DdzRule.PlayDescriptor straight = DdzRule.describe(List.of(3, 4, 5, 6, 7));
        assertNotNull(straight);
        assertEquals(DdzRule.ComboType.STRAIGHT, straight.type());
        assertEquals(7, straight.weight());
        assertEquals(5, straight.size());
    }

    @Test
    void shouldRecognizeBomb() {
        DdzRule.PlayDescriptor bomb = DdzRule.describe(List.of(9, 9, 9, 9));
        assertNotNull(bomb);
        assertEquals(DdzRule.ComboType.BOMB, bomb.type());
        assertEquals(9, bomb.weight());
    }

    @Test
    void shouldCompareCombos() {
        DdzRule.PlayDescriptor lowSingle = DdzRule.describe(List.of(6));
        DdzRule.PlayDescriptor highSingle = DdzRule.describe(List.of(8));
        assertTrue(DdzRule.canBeat(highSingle, lowSingle));

        DdzRule.PlayDescriptor bomb = DdzRule.describe(List.of(5, 5, 5, 5));
        assertTrue(DdzRule.canBeat(bomb, highSingle));
        assertFalse(DdzRule.canBeat(highSingle, bomb));

        DdzRule.PlayDescriptor straight = DdzRule.describe(List.of(3, 4, 5, 6, 7));
        assertFalse(DdzRule.canBeat(straight, lowSingle));
    }
}
