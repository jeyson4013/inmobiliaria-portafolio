package co.inmobiliaria.leads.application;

import java.util.Optional;
import java.util.regex.Pattern;

/**
 * Celulares colombianos. Misma regla que {@code normalizeColombianPhone} del frontend ({@code lead.schema.ts}):
 * quita espacios, guiones, paréntesis y puntos, y el indicativo +57; el resultado debe ser 3 + 9 dígitos.
 */
public final class PhoneNormalizer {

    private static final Pattern SEPARATORS = Pattern.compile("[\\s\\-().]");
    private static final Pattern COUNTRY_CODE = Pattern.compile("^(\\+?57)(?=3\\d{9}$)");
    private static final Pattern COLOMBIAN_MOBILE = Pattern.compile("^3\\d{9}$");

    private PhoneNormalizer() {
    }

    /** Devuelve el celular en 10 dígitos, o vacío si no es un celular colombiano válido. */
    public static Optional<String> normalize(String raw) {
        if (raw == null) {
            return Optional.empty();
        }
        String digits = SEPARATORS.matcher(raw.trim()).replaceAll("");
        digits = COUNTRY_CODE.matcher(digits).replaceFirst("");
        return COLOMBIAN_MOBILE.matcher(digits).matches() ? Optional.of(digits) : Optional.empty();
    }
}
