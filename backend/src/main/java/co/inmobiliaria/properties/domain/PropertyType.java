package co.inmobiliaria.properties.domain;

import co.inmobiliaria.shared.domain.CodedEnum;

public enum PropertyType implements CodedEnum {
    APARTAMENTO("apartamento"),
    APARTAESTUDIO("apartaestudio"),
    PENTHOUSE("penthouse");

    private final String code;

    PropertyType(String code) {
        this.code = code;
    }

    @Override
    public String code() {
        return code;
    }
}
