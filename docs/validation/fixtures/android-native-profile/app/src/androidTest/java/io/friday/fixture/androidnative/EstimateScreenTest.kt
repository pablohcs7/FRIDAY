package io.friday.fixture.androidnative

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertContentDescriptionEquals
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertTextContains
import androidx.compose.ui.test.junit4.v2.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTextClearance
import org.junit.Rule
import org.junit.Test

class EstimateScreenTest {
    @get:Rule val rule = createAndroidComposeRule<MainActivity>()

    @Test fun emptyIncreaseAndClear() {
        rule.onNodeWithTag("empty-state").assertIsDisplayed()
        rule.onNodeWithTag("quantity-field").assertContentDescriptionEquals("Quantidade de peças")
        rule.onNodeWithTag("decrease-button").assertIsNotEnabled()
        rule.onNodeWithTag("clear-button").assertIsNotEnabled()
        rule.onNodeWithTag("increase-button").performClick()
        rule.onNodeWithTag("total-state").assertTextContains("1,25", substring = true)
        rule.onNodeWithTag("decrease-button").assertIsNotEnabled()
        rule.onNodeWithTag("clear-button").performClick()
        rule.onNodeWithTag("empty-state").assertIsDisplayed()
    }

    @Test fun invalidInputAndLimits() {
        val field = rule.onNodeWithTag("quantity-field")
        field.performTextInput("abc")
        rule.onNodeWithTag("error-state").assertIsDisplayed()
        rule.onNodeWithTag("increase-button").assertIsNotEnabled()
        field.performTextClearance()
        field.performTextInput("999")
        rule.onNodeWithTag("total-state").assertTextContains("1.248,75", substring = true)
        rule.onNodeWithTag("increase-button").assertIsNotEnabled()
        rule.onNodeWithTag("decrease-button").assertIsEnabled()
    }

    @Test fun restoresSmallInputAfterActivityRecreation() {
        rule.onNodeWithTag("quantity-field").performTextInput("12")
        rule.activityRule.scenario.recreate()
        rule.onNodeWithTag("quantity-field").assertTextContains("12", substring = true)
        rule.onNodeWithTag("total-state").assertTextContains("15,00", substring = true)
    }
}
