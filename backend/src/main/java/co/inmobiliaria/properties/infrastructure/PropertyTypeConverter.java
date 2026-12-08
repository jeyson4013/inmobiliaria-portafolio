package co.inmobiliaria.properties.infrastructure;

import co.inmobiliaria.properties.domain.PropertyType;
import co.inmobiliaria.shared.domain.CodedEnumAttributeConverter;
import jakarta.persistence.Converter;

/** Guarda {@link PropertyType} por su código en la base de datos. */
@Converter(autoApply = true)
public class PropertyTypeConverter extends CodedEnumAttributeConverter<PropertyType> {

    public PropertyTypeConverter() {
        super(PropertyType.class);
    }
}
