package co.inmobiliaria.properties.infrastructure;

import co.inmobiliaria.properties.domain.Amenity;
import co.inmobiliaria.shared.domain.CodedEnumAttributeConverter;
import jakarta.persistence.Converter;

/** Guarda {@link Amenity} por su código en la base de datos. */
@Converter(autoApply = true)
public class AmenityConverter extends CodedEnumAttributeConverter<Amenity> {

    public AmenityConverter() {
        super(Amenity.class);
    }
}
