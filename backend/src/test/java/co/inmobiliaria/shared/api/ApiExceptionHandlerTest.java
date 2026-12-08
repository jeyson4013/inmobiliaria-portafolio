package co.inmobiliaria.shared.api;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class ApiExceptionHandlerTest {

    @ParameterizedTest
    @CsvSource({
            "fullName, full_name",
            "areaM2, area_m2",
            "consentAccepted, consent_accepted",
            "phone, phone"
    })
    void debeConvertirNombresDeCampoASnakeCase(String java, String json) {
        assertThat(ApiExceptionHandler.toSnakeCase(java)).isEqualTo(json);
    }
}
