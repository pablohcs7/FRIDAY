package io.friday.fixture.androidnative

import org.junit.Assert.assertEquals
import org.junit.Test

class EstimateTest {
    @Test fun calculatesBoundaryValues() {
        assertEquals(Estimate.Valid(1, 125), estimate("1"))
        assertEquals(Estimate.Valid(999, 124875), estimate("999"))
    }

    @Test fun distinguishesEmptyAndInvalidInput() {
        assertEquals(Estimate.Empty, estimate(""))
        for (value in listOf("0", "1000", "-1", "1.5", "abc", " 2")) {
            assertEquals(value, Estimate.Invalid, estimate(value))
        }
    }
}
