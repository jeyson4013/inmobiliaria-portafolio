package co.inmobiliaria.properties.domain;

import co.inmobiliaria.shared.domain.CodedEnum;

public enum Amenity implements CodedEnum {
    PISCINA("piscina"),
    GIMNASIO("gimnasio"),
    PORTERIA_24H("porteria_24h"),
    ASCENSOR("ascensor"),
    BALCON("balcon"),
    TERRAZA("terraza"),
    ZONA_BBQ("zona_bbq"),
    JUEGOS_INFANTILES("juegos_infantiles"),
    COWORKING("coworking"),
    PARQUEADERO_VISITANTES("parqueadero_visitantes"),
    VISTA_CIUDAD("vista_ciudad"),
    PET_FRIENDLY("pet_friendly");

    private final String code;

    Amenity(String code) {
        this.code = code;
    }

    @Override
    public String code() {
        return code;
    }
}
