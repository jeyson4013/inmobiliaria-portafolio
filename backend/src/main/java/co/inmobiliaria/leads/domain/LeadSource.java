package co.inmobiliaria.leads.domain;

import co.inmobiliaria.shared.domain.CodedEnum;

/** Punto de contacto que generó el lead: permite medir qué canal convierte más. */
public enum LeadSource implements CodedEnum {
    FORMULARIO_DETALLE("formulario_detalle"),
    FORMULARIO_CONTACTO("formulario_contacto"),
    WHATSAPP("whatsapp");

    private final String code;

    LeadSource(String code) {
        this.code = code;
    }

    @Override
    public String code() {
        return code;
    }
}
