package co.inmobiliaria.properties.domain;

import java.util.Set;

import co.inmobiliaria.shared.domain.CodedEnum;

public enum PropertyStatus implements CodedEnum {
    DISPONIBLE("disponible"),
    RESERVADO("reservado"),
    VENDIDO("vendido"),
    ARRENDADO("arrendado");

    /** Estados que se muestran en el catálogo público (vendidos y arrendados se ocultan). */
    public static final Set<PropertyStatus> PUBLIC_CATALOG = Set.of(DISPONIBLE, RESERVADO);

    private final String code;

    PropertyStatus(String code) {
        this.code = code;
    }

    @Override
    public String code() {
        return code;
    }
}
