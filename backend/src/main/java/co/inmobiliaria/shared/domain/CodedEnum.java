package co.inmobiliaria.shared.domain;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Enum con un código público estable (el que viaja en el JSON, en la URL y en la base de datos).
 * Ejemplo: {@code OperationType.VENTA.code() = "venta"}. Así el nombre Java puede cambiar sin romper el contrato.
 */
public interface CodedEnum {

    @JsonValue
    String code();

    static <E extends Enum<E> & CodedEnum> E fromCode(Class<E> type, String code) {
        for (E constant : type.getEnumConstants()) {
            if (constant.code().equals(code)) {
                return constant;
            }
        }
        throw new IllegalArgumentException("Valor no válido para " + type.getSimpleName());
    }
}
