package co.inmobiliaria.leads;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasKey;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import co.inmobiliaria.TestcontainersConfiguration;
import co.inmobiliaria.leads.infrastructure.LeadRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Import(TestcontainersConfiguration.class)
class LeadApiIT {

    private static final String URL = "/api/v1/leads";
    private static final String PROVENZA_ID = "00000000-0000-4000-8000-000000000001";

    @Autowired
    MockMvc mvc;

    @Autowired
    LeadRepository leads;

    @Test
    void debeRegistrarUnLeadValidoYNormalizarCelularYCorreo() throws Exception {
        String body = """
                {"full_name": "Juana Pérez", "phone": "+57 310 123 4567", "email": "Juana@Correo.co",
                 "message": "Quiero visitarlo", "property_id": "%s", "source": "formulario_detalle",
                 "consent_accepted": true}
                """.formatted(PROVENZA_ID);

        String json = send(body)
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", notNullValue()))
                .andExpect(jsonPath("$.created_at", notNullValue()))
                .andReturn().getResponse().getContentAsString();

        String id = json.replaceAll(".*\"id\"\\s*:\\s*\"([^\"]+)\".*", "$1");
        var saved = leads.findById(java.util.UUID.fromString(id)).orElseThrow();
        assertThat(saved.getPhone()).isEqualTo("3101234567");
        assertThat(saved.getEmail()).isEqualTo("juana@correo.co");
    }

    @Test
    void debeResponder422ConLosCamposQueFallan() throws Exception {
        String body = """
                {"full_name": "J4", "phone": "123", "email": "no-es-correo", "source": "whatsapp", "consent_accepted": false}
                """;
        send(body)
                .andExpect(status().is(422))
                .andExpect(jsonPath("$.field_errors", hasKey("full_name")))
                .andExpect(jsonPath("$.field_errors", hasKey("email")))
                .andExpect(jsonPath("$.field_errors", hasKey("consent_accepted")));
    }

    @Test
    void debeRechazarCelularNoColombianoEInmuebleInexistente() throws Exception {
        send(validBodyWith("\"phone\": \"6041234567\""))
                .andExpect(status().is(422))
                .andExpect(jsonPath("$.field_errors", hasKey("phone")));
        send(validBodyWith("\"property_id\": \"00000000-0000-4000-8000-999999999999\""))
                .andExpect(status().is(422))
                .andExpect(jsonPath("$.field_errors", hasKey("property_id")));
    }

    @Test
    void debeRechazarCamposNoPermitidos() throws Exception {
        send(validBodyWith("\"role\": \"admin\""))
                .andExpect(status().is(422))
                .andExpect(jsonPath("$.field_errors", hasKey("role")));
    }

    @Test
    void debeFingirExitoSinGuardarSiElHoneypotVieneLleno() throws Exception {
        long before = leads.count();
        send(validBodyWith("\"website\": \"http://spam.example\""))
                .andExpect(status().isCreated());
        assertThat(leads.count()).isEqualTo(before);
    }

    private ResultActions send(String body) throws Exception {
        return mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON).content(body));
    }

    /** Cuerpo válido con un campo agregado o reemplazado (el último valor repetido gana en JSON). */
    private static String validBodyWith(String extraField) {
        return """
                {"full_name": "Pedro Gómez", "phone": "3001234567", "email": "pedro@correo.co",
                 "source": "formulario_contacto", "consent_accepted": true, %s}
                """.formatted(extraField);
    }
}
