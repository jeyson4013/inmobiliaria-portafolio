package co.inmobiliaria.leads.application;

import co.inmobiliaria.leads.domain.LeadSource;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * Cuerpo de {@code POST /api/v1/leads} (ver {@code frontend/src/services/leads/lead.http.ts}).
 * Repite las reglas de {@code lead.schema.ts}: el frontend no es frontera de seguridad.
 * {@code website} es un honeypot: un campo invisible que solo llenan los bots.
 */
public record CreateLeadRequest(
        @NotBlank(message = "Escribe tu nombre completo")
        @Size(min = 3, max = 80, message = "Entre 3 y 80 caracteres")
        @Pattern(regexp = "^[\\p{L}\\s'.-]+$", message = "Solo letras y espacios")
        String fullName,

        @NotBlank(message = "Ingresa un celular colombiano válido (10 dígitos)")
        @Size(max = 20, message = "Número demasiado largo")
        String phone,

        @NotBlank(message = "Ingresa un correo válido")
        @Size(max = 120, message = "Máximo 120 caracteres")
        @Email(message = "Ingresa un correo válido")
        String email,

        @Size(max = 1000, message = "Máximo 1000 caracteres")
        String message,

        @Size(max = 64, message = "Inmueble no válido")
        String propertyId,

        @NotNull(message = "Origen requerido")
        LeadSource source,

        @NotNull(message = "Debes autorizar el tratamiento de tus datos")
        @AssertTrue(message = "Debes autorizar el tratamiento de tus datos")
        Boolean consentAccepted,

        @Size(max = 200)
        String website) {
}
