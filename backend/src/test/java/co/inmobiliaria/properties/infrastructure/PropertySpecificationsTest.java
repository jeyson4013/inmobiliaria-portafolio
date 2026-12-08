package co.inmobiliaria.properties.infrastructure;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class PropertySpecificationsTest {

    @Test
    void debeQuitarTildesYMayusculasComoUnaccentLower() {
        assertThat(PropertySpecifications.normalize("  Belén ")).isEqualTo("belen");
        assertThat(PropertySpecifications.normalize("LA AMÉRICA")).isEqualTo("la america");
    }

    @Test
    void debeEscaparComodinesDeLikeEscritosPorElUsuario() {
        assertThat(PropertySpecifications.escapeLike("100%_real\\")).isEqualTo("100\\%\\_real\\\\");
    }
}
