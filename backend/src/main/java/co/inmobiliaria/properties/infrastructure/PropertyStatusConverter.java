package co.inmobiliaria.properties.infrastructure;

import co.inmobiliaria.properties.domain.PropertyStatus;
import co.inmobiliaria.shared.domain.CodedEnumAttributeConverter;
import jakarta.persistence.Converter;

/** Guarda {@link PropertyStatus} por su código en la base de datos. */
@Converter(autoApply = true)
public class PropertyStatusConverter extends CodedEnumAttributeConverter<PropertyStatus> {

    public PropertyStatusConverter() {
        super(PropertyStatus.class);
    }
}
