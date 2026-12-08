package co.inmobiliaria.properties.domain;

import co.inmobiliaria.shared.domain.CodedEnum;

public enum OperationType implements CodedEnum {
    VENTA("venta"),
    ARRIENDO("arriendo");

    private final String code;

    OperationType(String code) {
        this.code = code;
    }

    @Override
    public String code() {
        return code;
    }
}
