package co.inmobiliaria.shared.api;

import java.util.List;
import java.util.Map;

/**
 * Error de validación detectado en un servicio (reglas que Bean Validation no puede expresar, por ejemplo
 * normalizar el celular o verificar que el inmueble exista). Se responde como 422 con {@code field_errors}.
 * Las claves van en snake_case, igual que en el JSON.
 */
public class FieldValidationException extends RuntimeException {

    private final transient Map<String, List<String>> fieldErrors;

    public FieldValidationException(String field, String message) {
        this(Map.of(field, List.of(message)));
    }

    public FieldValidationException(Map<String, List<String>> fieldErrors) {
        super("Datos no válidos");
        this.fieldErrors = Map.copyOf(fieldErrors);
    }

    public Map<String, List<String>> fieldErrors() {
        return fieldErrors;
    }
}
