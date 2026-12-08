package co.inmobiliaria.properties.infrastructure;

import co.inmobiliaria.properties.domain.OperationType;
import co.inmobiliaria.shared.domain.CodedEnumAttributeConverter;
import jakarta.persistence.Converter;

/** Guarda {@link OperationType} por su código en la base de datos. */
@Converter(autoApply = true)
public class OperationTypeConverter extends CodedEnumAttributeConverter<OperationType> {

    public OperationTypeConverter() {
        super(OperationType.class);
    }
}
