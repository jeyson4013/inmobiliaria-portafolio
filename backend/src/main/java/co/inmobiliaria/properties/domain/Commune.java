package co.inmobiliaria.properties.domain;

import co.inmobiliaria.shared.domain.CodedEnum;

/** Comunas de Medellín cubiertas hoy. El código es el nombre visible, igual que en el frontend. */
public enum Commune implements CodedEnum {
    EL_POBLADO("El Poblado"),
    LAURELES_ESTADIO("Laureles-Estadio"),
    BELEN("Belén"),
    LA_AMERICA("La América"),
    ROBLEDO("Robledo"),
    BUENOS_AIRES("Buenos Aires");

    private final String code;

    Commune(String code) {
        this.code = code;
    }

    @Override
    public String code() {
        return code;
    }
}
