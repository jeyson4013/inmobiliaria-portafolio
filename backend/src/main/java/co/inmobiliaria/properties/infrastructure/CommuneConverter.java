package co.inmobiliaria.properties.infrastructure;

import co.inmobiliaria.properties.domain.Commune;
import co.inmobiliaria.shared.domain.CodedEnumAttributeConverter;
import jakarta.persistence.Converter;

/** Guarda {@link Commune} por su código en la base de datos. */
@Converter(autoApply = true)
public class CommuneConverter extends CodedEnumAttributeConverter<Commune> {

    public CommuneConverter() {
        super(Commune.class);
    }
}
