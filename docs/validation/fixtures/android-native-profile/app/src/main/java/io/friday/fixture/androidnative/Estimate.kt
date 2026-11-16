package io.friday.fixture.androidnative

private const val MAX_QUANTITY = 999
const val UNIT_PRICE_CENTS = 125

sealed interface Estimate {
    data object Empty : Estimate
    data object Invalid : Estimate
    data class Valid(val quantity: Int, val totalCents: Int) : Estimate
}

fun estimate(raw: String): Estimate {
    if (raw.isEmpty()) return Estimate.Empty
    if (raw.length > 3 || raw.any { it !in '0'..'9' }) return Estimate.Invalid
    val quantity = raw.toIntOrNull() ?: return Estimate.Invalid
    if (quantity !in 1..MAX_QUANTITY) return Estimate.Invalid
    return Estimate.Valid(quantity, quantity * UNIT_PRICE_CENTS)
}
