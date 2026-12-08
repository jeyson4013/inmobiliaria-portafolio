package co.inmobiliaria.leads.application;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;

class PhoneNormalizerTest {

    @ParameterizedTest
    @CsvSource({
            "3001234567, 3001234567",
            "'300 123 4567', 3001234567",
            "'300-123-4567', 3001234567",
            "'(300) 123.4567', 3001234567",
            "+573001234567, 3001234567",
            "'+57 300 123 4567', 3001234567",
            "573001234567, 3001234567"
    })
    void debeNormalizarCelularesColombianosValidos(String raw, String expected) {
        assertThat(PhoneNormalizer.normalize(raw)).contains(expected);
    }

    @ParameterizedTest
    @NullAndEmptySource
    @ValueSource(strings = {"2001234567", "300123456", "30012345678", "6041234567", "+1 300 123 4567", "abc"})
    void debeRechazarNumerosQueNoSonCelularesColombianos(String raw) {
        assertThat(PhoneNormalizer.normalize(raw)).isEmpty();
    }
}
