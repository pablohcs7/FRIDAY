package io.friday.fixture.androidnative

import android.os.Bundle
import android.content.res.Configuration
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.unit.dp
import java.text.NumberFormat
import java.util.Locale

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    EstimateScreen()
                }
            }
        }
    }
}

@Composable
fun EstimateScreen() {
    var quantityText by rememberSaveable { mutableStateOf("") }
    val result = estimate(quantityText)
    val quantity = (result as? Estimate.Valid)?.quantity
    val compact = LocalConfiguration.current.orientation == Configuration.ORIENTATION_LANDSCAPE

    Column(
        modifier = Modifier.fillMaxWidth().statusBarsPadding().navigationBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(start = 24.dp, end = 24.dp, top = if (compact) 24.dp else 40.dp, bottom = 24.dp),
        verticalArrangement = Arrangement.spacedBy(if (compact) 8.dp else 16.dp),
    ) {
        Text("Estimativa de peças", style = MaterialTheme.typography.headlineMedium)
        Text("Valor fictício: R$ 1,25 por peça. Nenhum dado é salvo após fechar o app.")
        OutlinedTextField(
            value = quantityText,
            onValueChange = { quantityText = it.take(8) },
            modifier = Modifier.fillMaxWidth().testTag("quantity-field")
                .semantics { contentDescription = "Quantidade de peças" },
            label = { Text("Quantidade") },
            isError = result is Estimate.Invalid,
            supportingText = {
                if (result is Estimate.Invalid) Text("Informe um número inteiro de 1 a 999.")
            },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
        )
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            OutlinedButton(
                onClick = { quantityText = (quantity!! - 1).toString() },
                enabled = quantity != null && quantity > 1,
                modifier = Modifier.testTag("decrease-button"),
            ) { Text("Diminuir") }
            Button(
                onClick = { quantityText = ((quantity ?: 0) + 1).toString() },
                enabled = quantity == null && result is Estimate.Empty || quantity != null && quantity < 999,
                modifier = Modifier.testTag("increase-button"),
            ) { Text("Aumentar") }
        }
        when (result) {
            Estimate.Empty -> Text("Informe a quantidade para ver o total.", modifier = Modifier.testTag("empty-state"))
            Estimate.Invalid -> Text("Verifique a quantidade.", modifier = Modifier.testTag("error-state"))
            is Estimate.Valid -> Text(
                "Total: ${NumberFormat.getCurrencyInstance(Locale.forLanguageTag("pt-BR")).format(result.totalCents / 100.0)}",
                style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.testTag("total-state"),
            )
        }
        OutlinedButton(
            onClick = { quantityText = "" },
            enabled = quantityText.isNotEmpty(),
            modifier = Modifier.testTag("clear-button"),
        ) { Text("Limpar") }
    }
}
