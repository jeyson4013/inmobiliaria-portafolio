package co.inmobiliaria.properties;

import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.hasKey;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import co.inmobiliaria.TestcontainersConfiguration;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

/**
 * Catálogo contra PostgreSQL real (Testcontainers) con los 12 inmuebles de ejemplo:
 * 11 visibles (1 vendido oculto), 5 en arriendo, 4 en El Poblado, 5 destacados disponibles.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Import(TestcontainersConfiguration.class)
class PropertyApiIT {

    private static final String BASE = "/api/v1/properties";

    @Autowired
    MockMvc mvc;

    @Test
    void debeListarConElContratoDelFrontendYOcultarVendidos() throws Exception {
        mvc.perform(get(BASE))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total", is(11)))
                .andExpect(jsonPath("$.page", is(1)))
                .andExpect(jsonPath("$.page_size", is(12)))
                .andExpect(jsonPath("$.items[0].slug", is("apartaestudio-manila-el-poblado")))
                .andExpect(jsonPath("$.items[0]", hasKey("price_cop")))
                .andExpect(jsonPath("$.items[0]", hasKey("property_type")))
                .andExpect(jsonPath("$.items[0]", hasKey("is_featured")))
                .andExpect(jsonPath("$.items[0]", hasKey("admin_fee_cop")))
                .andExpect(jsonPath("$.items[*].status", everyItem(not(is("vendido")))));
    }

    @Test
    void debeFiltrarYOrdenarPorPrecio() throws Exception {
        mvc.perform(get(BASE).param("operation", "arriendo").param("sort_by", "price_asc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total", is(5)))
                .andExpect(jsonPath("$.items[*].price_cop", contains(1900000, 2900000, 3200000, 3800000, 7500000)));
    }

    @Test
    void debeBuscarSinTildes() throws Exception {
        mvc.perform(get(BASE).param("q", "belen"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total", is(2)));
        mvc.perform(get(BASE).param("commune", "El Poblado"))
                .andExpect(jsonPath("$.total", is(4)));
    }

    @Test
    void debeLimitarElTamanoDePaginaYAjustarLaPaginaFueraDeRango() throws Exception {
        mvc.perform(get(BASE).param("page_size", "500"))
                .andExpect(jsonPath("$.page_size", is(50)));
        mvc.perform(get(BASE).param("page", "99").param("page_size", "5"))
                .andExpect(jsonPath("$.page", is(3)))
                .andExpect(jsonPath("$.items.length()", is(1)));
    }

    @Test
    void debeResponder422ConFieldErrorsSiUnFiltroNoEsValido() throws Exception {
        mvc.perform(get(BASE).param("operation", "permuta").param("page", "0"))
                .andExpect(status().is(422))
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
                .andExpect(jsonPath("$.field_errors", hasKey("operation")));
        mvc.perform(get(BASE).param("page", "0"))
                .andExpect(status().is(422))
                .andExpect(jsonPath("$.field_errors", hasKey("page")));
    }

    @Test
    void debeDevolverLaFichaPorSlugOId() throws Exception {
        mvc.perform(get(BASE + "/by-slug/apartamento-provenza-el-poblado"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is("00000000-0000-4000-8000-000000000001")))
                .andExpect(jsonPath("$.address", nullValue()))
                .andExpect(jsonPath("$.images.length()", is(4)));
        mvc.perform(get(BASE + "/00000000-0000-4000-8000-000000000001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.slug", is("apartamento-provenza-el-poblado")));
    }

    @Test
    void debeResponder404SiNoExisteOElIdNoEsValido() throws Exception {
        mvc.perform(get(BASE + "/by-slug/no-existe")).andExpect(status().isNotFound());
        mvc.perform(get(BASE + "/00000000-0000-4000-8000-999999999999")).andExpect(status().isNotFound());
        mvc.perform(get(BASE + "/no-es-un-uuid")).andExpect(status().isNotFound());
    }

    @Test
    void debeDevolverDestacadosDisponiblesDelMasReciente() throws Exception {
        mvc.perform(get(BASE + "/featured").param("limit", "3"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()", is(3)))
                .andExpect(jsonPath("$[*].status", everyItem(is("disponible"))))
                .andExpect(jsonPath("$[0].slug", is("apartaestudio-manila-el-poblado")));
    }
}
